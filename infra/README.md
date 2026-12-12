# infra/

General rules are in `guides/deploy.md`.

| Process | Notes |
|---|---|
| `web` | SPA |
| `api` | REST |
| `collab` | WebSocket rooms; **sticky by board id** (consistent hashing at the load balancer, or a room directory in Redis) |
| `worker` | Compaction, thumbnails, exports, file cleanup |

- **Local:** `docker compose` with `postgres:16`, `minio`, `redis` (room directory, rate
  limits); two browser profiles for collaboration testing.
- **Collab deployments:**
  - drain: stop accepting joins, persist the rooms, close with a "reconnect" code;
  - clients reconnect to the new owner with a backoff.
- **Monitoring:**
  - rooms open;
  - members per room;
  - the update rate;
  - the persistence lag;
  - reconcile conflicts;
  - client fps (sampled).
- **Backups:** the database point-in-time recovery; the snapshots table is the source of truth
  (+ updates).
