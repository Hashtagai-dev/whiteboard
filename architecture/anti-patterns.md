# Anti-patterns

| Don't | Why it breaks | Do instead |
|---|---|---|
| Re-rendering every shape on every pointer move | Jank with many shapes | Static layer cached; only the interactive layer redraws during drags; cull to the viewport |
| Running the canvas inside Angular change detection | Every mousemove triggers app-wide checks | `runOutsideAngular` / zoneless + requestAnimationFrame loop; signals only for UI panels |
| Storing shape positions in screen pixels | Breaks on zoom and other screens | Page coordinates + camera |
| Last-write-wins on the whole board | Lost work when two people edit | Per-shape version + nonce; tombstones |
| Re-numbering z-indexes | Concurrent reorders conflict | Fractional indexes (`examples/z-order.ts`) |
| Undo stack of snapshots | Memory blowup; undoes others' work | Inverse patches of own changes (`decisions/003`) |
| Sending presence on every pointer event | Floods the server | Throttle to 20–30 Hz; interpolate on receivers |
| Arrows storing absolute end points only | They detach when shapes move | Bindings to shape ids; recompute on change |
| Text rendered with the DOM over the canvas permanently | Out of sync on zoom/pan | DOM textarea only while editing; canvas text otherwise |
| One giant `BoardComponent` | Unreadable | `BoardPage` composes `Toolbar`, `StylePanel`, `CanvasHost` (renderer), `SelectionOverlay`, `PresenceLayer`, `ZoomControls`, `ContextMenu`, `ShareDialog` |
| A full-page spinner while a board loads | Slow-feeling | Render the board skeleton (canvas grid + toolbar) immediately, shapes as soon as the snapshot arrives; images fade in |
