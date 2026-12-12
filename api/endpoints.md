# Endpoints

## REST (`/api/v1`, session)

| Method & path | Notes |
|---|---|
| `GET /boards?folder=&q=&cursor=` · `POST /boards` · `PATCH /boards/:id` · `DELETE /boards/:id` (trash) | |
| `POST /boards/:id/duplicate` | |
| `GET /boards/:id` | Metadata + your role |
| `POST /boards/:id/room-token` | A short-lived token (60 s) to join the collab room with your role |
| `GET /boards/:id/snapshot` | For read-only viewers and the embed (cached, ETag) |
| `POST /boards/:id/files` | `{ fileId (sha256), mime, size }` → a signed upload URL (or `exists`) |
| `GET /files/:boardId/:fileId` | 302 to a signed URL |
| `POST /boards/:id/shares` · `DELETE /boards/:id/shares/:shareId` | View/edit links |
| `GET /s/:token` | Resolve a share → board id + access + a room token |
| `POST /boards/:id/export` | `{ format: 'pdf'\|'png', scale, frameId? }` → a job → download URL |
| `GET/POST/PATCH /boards/:id/comments` | |

## Collab (WebSocket `wss://collab…/rooms/:boardId`)

| Message | Direction | Notes |
|---|---|---|
| `join { token, clientId }` | → | Server checks the token → `welcome { snapshot, seq, users }` |
| `update { shapes }` | ↔ | Changed shapes; the server validates, reconciles, relays, appends to `board_updates` |
| `presence { cursor, selection, viewport, name, colour }` | ↔ | Throttled; not stored |
| `user_joined` / `user_left` | ← | |
| `error { code }` | ← | `FORBIDDEN`, `INVALID_SHAPE`, `RATE_LIMITED`, `ROOM_FULL` |
