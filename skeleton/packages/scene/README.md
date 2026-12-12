# packages/scene

The scene model, framework-free, shared by the web app and the collab server.

| File | Does |
|---|---|
| `shapes/` | One file per shape type: type, defaults, validation |
| `apply-change.ts` | The only mutation path: bump, history, outbox |
| `reconcile.ts` | From the Blueprint's `frontend/examples/reconcile.ts` |
| `z-order.ts` | From `frontend/examples/z-order.ts` |
| `history.ts` | Per-person undo/redo (`decisions/003`) |
