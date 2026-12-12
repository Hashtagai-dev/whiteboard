# Overview

```
 pointer / keyboard ──► tool state machine (select, draw, text, hand…) ──► applyChange(changes)
                                                                              │ bump version, nonce
                                                    scene (Map<id, Shape>) ◄──┤ history (per person)
                                                        │                      └─► outbox ──► collab server ──► other clients
                                                        ▼                                         │            (reconcile)
 renderer: static layer (culled, cached) + interactive layer (selection, handles, cursors)   persistence (snapshot + log)
```

## Concepts

| Concept | Meaning |
|---|---|
| **Shape** | `{ id, type, x, y, width, height, angle, style, index, version, versionNonce, isDeleted, groupIds, frameId, locked, … }` + type data (points, text, fileId, bindings) |
| **Scene** | All shapes of a board, keyed by id; the render order is by `index` (fractional) |
| **Camera** | `{ x, y, zoom }`: page ↔ screen (`examples/geometry.ts`) |
| **Tool** | A state machine for pointer events (idle → pointing → dragging…) that produces changes |
| **Change** | A set of shape patches applied atomically (one undo step) |
| **Binding** | An arrow end attached to a shape (with a gap and a focus point); moving the shape recomputes the arrow |
| **Presence** | Per user: cursor (page coordinates), selection, viewport, name, colour |
| **Room** | The live session of a board on the collab server |

## The data flow

1. A tool calls `applyChange` → the shapes get `bump`ed (`examples/reconcile.ts`), the history
   records the inverse, and the outbox queues the changed shapes.
2. The outbox sends the batches every 50 ms (or at the end of a gesture for drags).
3. The server relays them to the room and persists them.
4. Other clients `reconcile`; their renderer redraws the affected region.
