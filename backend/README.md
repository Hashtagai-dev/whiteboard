# backend/

**Read when:** building the API, the collab server or the jobs.

```
apps/api/src/modules/   boards, folders, sharing, files, export, comments (+ auth, teams)
apps/collab/src/
├── server.ts           WebSocket upgrade, auth by room token
├── room.ts             in-memory scene, members, reconcile, relay, persistence timer
├── validate.ts         shape validation (packages/scene schemas)
└── persistence.ts      append board_updates, load snapshot + updates
```

- **Rooms:**
  - one process owns a room (route by board id);
  - the room is loaded on the first join (`snapshot` + the `board_updates` after `seq`);
  - updates are batched to the database every 2 s;
  - unloaded 60 s after the last member leaves.
- **Compaction job:** `compact_board(board)` (`data/schema.sql`) for boards with > 500 updates
  or idle for 10 min; purges tombstones older than 30 days (`purgeTombstones`).
- **Thumbnails:** headless render of the snapshot (the same `packages/render` in Node with
  `@napi-rs/canvas`) after changes, debounced 1 min.

The frontend examples (`frontend/examples/`) are shared through `packages/scene` and
`packages/geometry`, so the server reconciles exactly like the clients.
