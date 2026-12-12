# features/board

The board editor. Its structure is in the Blueprint's `frontend/canvas.md`.

```
board/
├── board.routes.ts
├── board.page.ts            joins the room, creates the Editor, wires the panels
└── components/
    ├── top-bar/  toolbar/  style-panel/  zoom-controls/  context-menu/
    ├── canvas-host/         static + interactive canvases, text overlay (runs outside change detection)
    ├── presence-avatars/  comments-layer/  share-dialog/  export-dialog/
    └── a11y-outline/
```

**Rule:** components read editor state through signals; only tools change the scene, through
`applyChange`.
