# features/

| Folder | Routes | Owns |
|---|---|---|
| `boards/` | `/` | Boards and folders |
| `board/` | `/b/:id` | The editor |
| `share/` | `/s/:token` | Shared view / edit links |
| `settings/` | `/settings/*` | Profile, team, libraries |

Each feature has:
- `<feature>.routes.ts`;
- `pages/` (routed screens: data + four states);
- `components/` (presentational);
- `<feature>.service.ts`.

A feature never imports another feature.
