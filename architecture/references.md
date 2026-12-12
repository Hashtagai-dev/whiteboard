# References

What was studied to write this Blueprint, and what was taken. No code was copied.

| Source | Taken |
|---|---|
| [excalidraw/excalidraw](https://github.com/excalidraw/excalidraw) | Shape model with `version`/`versionNonce`, reconciliation and tombstones, fractional indexing, static/interactive canvas layers, rough.js hand-drawn style, arrow bindings, end-to-end encrypted rooms |
| [tldraw/tldraw](https://github.com/tldraw/tldraw) | Tool state machines, camera, shape utils per type, per-user undo with marks, frames, signals-based store |
| [Yjs](https://github.com/yjs/yjs) | CRDT alternative, awareness protocol for presence, undo manager scoped to the local origin |
| Figma: "How Figma's multiplayer technology works" | Per-property last-writer-wins with a server, fractional indexing for order |
| [perfect-freehand](https://github.com/steveruizok/perfect-freehand), [rough.js](https://github.com/rough-stuff/rough) | Pressure strokes, hand-drawn rendering |
