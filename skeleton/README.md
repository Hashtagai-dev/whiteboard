# skeleton/

The folder tree of the **project you will create**, with the README of each folder at the same
path (`skeleton/apps/api/README.md` → `apps/api/README.md`). `PROJECT_README.md` becomes the
root `README.md`. Skill: `folder-readmes`.

The default stack is shown. For other stacks, keep the same folders and rules
(`start/stack.md` maps them).

```
<project>/
├── README.md                    ← PROJECT_README.md
├── apps/
│   ├── web/                     Angular 20+ (or React)
│   │   └── src/app/
│   │       ├── core/  layout/  shared/ui/
│   │       └── features/        auth, boards (dashboard), board (editor), share, settings
│   ├── collab/                  WebSocket server: rooms, presence, relay, persistence
│   └── api/                     REST: boards, folders, sharing, files, export
├── packages/
│   ├── scene/                   shapes, applyChange, reconcile, z-order, history (no DOM)
│   ├── geometry/                camera, hit testing, bounds, arrow binding, snapping
│   ├── render/                  canvas renderer per shape type, export to SVG/PNG
│   └── shared/
├── e2e/
├── infra/
└── specs/
```
