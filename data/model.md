# Data model

```
teams 1─* folders 1─* boards 1─1 board_snapshots
boards 1─* board_updates (log since the snapshot) · board_files · board_shares · comments
```

| Entity | Key fields | Rules |
|---|---|---|
| **boards** | `team_id`, `folder_id`, `title`, `thumbnail_key`, `created_by`, `updated_at`, `deleted_at` | |
| **board_snapshots** | `board_id`, `shapes` jsonb (map id → shape), `seq`, `updated_at` | Compacted from updates |
| **board_updates** | `board_id`, `seq`, `shapes` jsonb (changed shapes), `user_id`, `at` | Append-only until compaction |
| **board_files** | `board_id`, `file_id`, `storage_key`, `mime`, `size` | Images referenced by shapes |
| **board_shares** | `board_id`, `token_hash`, `access` view/edit, `expires_at`, `revoked_at` | |
| **comments** | `board_id`, `anchor` (shape id or page point), `body`, `resolved` | |
