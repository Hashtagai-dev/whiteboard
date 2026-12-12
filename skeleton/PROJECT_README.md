# <Product name>

<One sentence: who draws together on this board and for what.>

## Run locally

```bash
pnpm install
docker compose -f infra/docker-compose.yml up -d
pnpm db:migrate && pnpm db:seed
pnpm dev
```

## Map

| Folder | What it is |
|---|---|
| `apps/web` | Dashboard and the board editor |
| `apps/collab` | Real-time rooms |
| `apps/api` | Boards, sharing, files |
| `packages/scene` | The scene model, merging, history |
| `packages/geometry` | Camera, hit testing, binding |
| `packages/render` | Canvas and SVG rendering |
| `specs/` | What we build and why |

Each folder has its own README. Read it before changing that folder.

## Rules

- Scene is data; rendering is pure.
- Page coordinates; camera maps to screen.
- Per-shape merge with version + nonce; fractional z-order.
- Undo per person.
- Pages compose components. Every screen has loading, empty, error and content states.
