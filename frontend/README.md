# frontend/

**Read when:** building the board editor.

| File | What it covers |
|---|---|
| `canvas.md` | The editor's component tree, render loop, tools |
| `pages.md` | Dashboard, board, share screens with their states |
| `design/README.md` | Visual rules |
| `examples/geometry.ts` | Camera (page ↔ screen), zoom at the pointer, rotated hit testing, bounds, marquee, segment distance |
| `examples/reconcile.ts` | Per-shape merge: version + nonce, tombstones, editing shapes kept local |
| `examples/z-order.ts` | Fractional indexes for layer order (tested with 3,000 random inserts) |
