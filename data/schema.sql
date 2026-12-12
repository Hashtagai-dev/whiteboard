-- whiteboard: PostgreSQL 16 reference schema.
CREATE EXTENSION IF NOT EXISTS citext;

CREATE OR REPLACE FUNCTION gen_uuid_v7() RETURNS uuid AS $$
  SELECT encode(set_bit(set_bit(overlay(uuid_send(gen_random_uuid()) PLACING
    substring(int8send(floor(extract(epoch FROM clock_timestamp()) * 1000)::bigint) FROM 3)
    FROM 1 FOR 6), 52, 1), 53, 1), 'hex')::uuid;
$$ LANGUAGE sql VOLATILE;

CREATE TABLE teams (id uuid PRIMARY KEY DEFAULT gen_uuid_v7(), name text NOT NULL);
CREATE TABLE users (
  id       uuid PRIMARY KEY DEFAULT gen_uuid_v7(),
  team_id  uuid NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  email    citext NOT NULL UNIQUE,
  name     text NOT NULL
);

CREATE TABLE folders (
  id        uuid PRIMARY KEY DEFAULT gen_uuid_v7(),
  team_id   uuid NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  parent_id uuid REFERENCES folders(id) ON DELETE CASCADE,
  name      text NOT NULL
);

CREATE TABLE boards (
  id             uuid PRIMARY KEY DEFAULT gen_uuid_v7(),
  team_id        uuid NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  folder_id      uuid REFERENCES folders(id) ON DELETE SET NULL,
  title          text NOT NULL DEFAULT 'Untitled',
  thumbnail_key  text,
  created_by     uuid REFERENCES users(id) ON DELETE SET NULL,
  created_at     timestamptz NOT NULL DEFAULT now(),
  updated_at     timestamptz NOT NULL DEFAULT now(),
  deleted_at     timestamptz
);
CREATE INDEX boards_team_idx ON boards (team_id, updated_at DESC) WHERE deleted_at IS NULL;

-- The compacted scene. `seq` is the last update folded in.
CREATE TABLE board_snapshots (
  board_id    uuid PRIMARY KEY REFERENCES boards(id) ON DELETE CASCADE,
  shapes      jsonb NOT NULL DEFAULT '{}',          -- { "<shapeId>": { …shape… } }
  seq         bigint NOT NULL DEFAULT 0,
  updated_at  timestamptz NOT NULL DEFAULT now()
);

-- Updates since the snapshot (the collab server appends; a job compacts).
CREATE TABLE board_updates (
  board_id  uuid NOT NULL REFERENCES boards(id) ON DELETE CASCADE,
  seq       bigint NOT NULL,
  shapes    jsonb NOT NULL,                         -- array of changed shapes
  user_id   uuid REFERENCES users(id) ON DELETE SET NULL,
  at        timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (board_id, seq)
);

-- Merges one shape with the same rule as the clients: higher version wins, tie → lower nonce.
CREATE OR REPLACE FUNCTION shape_winner(current jsonb, incoming jsonb) RETURNS jsonb AS $$
  SELECT CASE
    WHEN current IS NULL THEN incoming
    WHEN (incoming->>'version')::int > (current->>'version')::int THEN incoming
    WHEN (incoming->>'version')::int < (current->>'version')::int THEN current
    WHEN (incoming->>'versionNonce')::bigint < (current->>'versionNonce')::bigint THEN incoming
    ELSE current
  END;
$$ LANGUAGE sql IMMUTABLE;

-- Folds all updates after the snapshot's seq into it (idempotent; run by boards.snapshot).
CREATE OR REPLACE FUNCTION compact_board(p_board uuid) RETURNS bigint AS $$
DECLARE snap board_snapshots; upd record; shape jsonb; merged jsonb; last_seq bigint;
BEGIN
  INSERT INTO board_snapshots (board_id) VALUES (p_board) ON CONFLICT DO NOTHING;
  SELECT * INTO snap FROM board_snapshots WHERE board_id = p_board FOR UPDATE;
  merged := snap.shapes; last_seq := snap.seq;
  FOR upd IN SELECT * FROM board_updates WHERE board_id = p_board AND seq > snap.seq ORDER BY seq LOOP
    FOR shape IN SELECT * FROM jsonb_array_elements(upd.shapes) LOOP
      merged := jsonb_set(merged, ARRAY[shape->>'id'], shape_winner(merged->(shape->>'id'), shape));
    END LOOP;
    last_seq := upd.seq;
  END LOOP;
  UPDATE board_snapshots SET shapes = merged, seq = last_seq, updated_at = now() WHERE board_id = p_board;
  DELETE FROM board_updates WHERE board_id = p_board AND seq <= last_seq;
  RETURN last_seq;
END $$ LANGUAGE plpgsql;

CREATE TABLE board_files (
  board_id     uuid NOT NULL REFERENCES boards(id) ON DELETE CASCADE,
  file_id      text NOT NULL,                        -- content hash, referenced by image shapes
  storage_key  text NOT NULL,
  mime         text NOT NULL CHECK (mime IN ('image/png','image/jpeg','image/webp','image/gif','image/svg+xml')),
  size_bytes   int NOT NULL CHECK (size_bytes <= 20 * 1024 * 1024),
  PRIMARY KEY (board_id, file_id)
);

CREATE TABLE board_members (
  board_id  uuid NOT NULL REFERENCES boards(id) ON DELETE CASCADE,
  user_id   uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role      text NOT NULL CHECK (role IN ('owner','editor','viewer')),
  PRIMARY KEY (board_id, user_id)
);

CREATE TABLE board_shares (
  id          uuid PRIMARY KEY DEFAULT gen_uuid_v7(),
  board_id    uuid NOT NULL REFERENCES boards(id) ON DELETE CASCADE,
  token_hash  char(64) NOT NULL UNIQUE,
  access      text NOT NULL CHECK (access IN ('view','edit')),
  expires_at  timestamptz,
  revoked_at  timestamptz
);

CREATE TABLE comments (
  id          uuid PRIMARY KEY DEFAULT gen_uuid_v7(),
  board_id    uuid NOT NULL REFERENCES boards(id) ON DELETE CASCADE,
  parent_id   uuid REFERENCES comments(id) ON DELETE CASCADE,
  shape_id    text,                                  -- anchored to a shape, or…
  page_x      double precision, page_y double precision,   -- …to a point
  body        text NOT NULL CHECK (length(body) <= 5000),
  author_id   uuid REFERENCES users(id) ON DELETE SET NULL,
  resolved    boolean NOT NULL DEFAULT false,
  created_at  timestamptz NOT NULL DEFAULT now(),
  CHECK (shape_id IS NOT NULL OR (page_x IS NOT NULL AND page_y IS NOT NULL))
);
