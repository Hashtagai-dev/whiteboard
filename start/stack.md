# Stack: what can be used, and when

## Default: Angular + Canvas 2D + Node WebSocket server

| Part | Choice | Notes |
|---|---|---|
| Web shell | **Angular 20+**: standalone, zoneless, signals | Toolbars, panels, dialogs; the canvas runs **outside change detection** |
| Rendering | **Canvas 2D** (static + interactive layers) | `decisions/001`; SVG for export |
| Hand-drawn look | **rough.js** (optional) | Seeded per shape so it doesn't wobble on rerender |
| Freehand | **perfect-freehand** (pressure → outline polygon) | |
| Scene | `packages/scene` (plain TypeScript, no framework) | Shared with the server for validation |
| Collaboration | Own WebSocket server (`ws` / uWebSockets.js) with per-shape reconcile | Or **Yjs** (`y-websocket`) as a CRDT if you need offline-first and rich text |
| API | **NestJS** | |
| DB | **PostgreSQL 16** (board snapshots as JSONB + update log) | |
| Files | S3 / R2 (images) | |

## Track B: React

tldraw's SDK (React; check its license for production use) or Excalidraw's npm package
(MIT) embedded, extended with your own tools. Fastest to a working product; less control.

## Other options

| Option | When |
|---|---|
| WebGL (PixiJS) | Very large boards (100k+ objects) or heavy effects |
| Liveblocks / PartyKit / Cloudflare Durable Objects | Managed rooms instead of running `collab` |
| Automerge | CRDT with history, local-first |

## Not recommended

| Option | Why |
|---|---|
| One DOM element per shape | Slow beyond a few hundred shapes |
| Sending the whole scene on every change | Bandwidth and conflicts |
| Integer z-index re-numbered on every reorder | Concurrent reorders overwrite each other |
| Global undo stack shared by everyone | Undoes other people's work |
