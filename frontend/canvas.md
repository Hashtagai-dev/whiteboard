# The board editor

```
BoardPage                     loads the board, joins the room, owns the editor instance
├── TopBar                    title (rename), presence avatars, Share, Export, menu
├── Toolbar                   tools with shortcuts: V select · H hand · R rect · O ellipse · D diamond · A arrow · L line · P pen · T text · N note · I image · F frame · E eraser
├── StylePanel                stroke, fill, width, style (solid/dashed), roughness, opacity, font, text align — for the selection or the next shape
├── CanvasHost                the two canvases + the text editor overlay; pointer/keyboard → the active tool
│   ├── StaticLayer           shapes (culled, cached)
│   ├── InteractiveLayer      selection, handles, guides, remote cursors and selections
│   └── TextEditorOverlay     positioned <textarea> while editing text
├── ContextMenu               cut/copy/paste, z-order, group, lock, align, copy as PNG
├── ZoomControls              zoom −/+, reset, zoom to fit, minimap toggle
├── CommentsLayer             comment pins + thread popovers
└── A11yOutline               visually hidden list of shapes (type, label, position) for screen readers
```

## The editor core (plain TypeScript in `packages/scene` + `packages/geometry`)

- **`Editor`** holds:
  - the scene;
  - the camera (`examples/geometry.ts`);
  - the selection;
  - the active tool;
  - the history;
  - the outbox.
- It exposes signals for the Angular panels (selection, tool, zoom) but the canvas reads it
  directly.
- **Tools** are state machines: `SelectTool` (idle → pointing shape → translating | pointing
  handle → resizing/rotating | pointing canvas → brushing), `DrawShapeTool`, `ArrowTool` (with
  binding), `PenTool`, `TextTool`, `HandTool`, `EraserTool`. Each handles `pointerDown/Move/Up`,
  `keyDown`, `cancel`.
- **`applyChange`** is the only way to modify shapes (`bump` + the history + the outbox).
- **Layer order:**
  - new shapes get `keyBetween(lastIndex, null)`;
  - "bring forward" = between the next two;
  - paste = `keysBetween`.

## Interactions

- **Pan:**
  - space + drag, the middle mouse, two-finger trackpad scroll, the hand tool.
- **Zoom:**
  - ctrl/⌘ + wheel or pinch → `zoomAt` the pointer;
  - shortcuts `⌘+`, `⌘−`, `⇧1` fit, `⇧2` selection.
- **Snapping:** to the other shapes' edges/centres within 5 screen px (guides on the
  interactive layer); hold ⌘ to disable.
- **Arrow binding:**
  - an end near a shape binds to it (highlight);
  - moving or resizing the shape recomputes the arrow's points (the intersection of the line
    to the shape's focus point with its outline, plus a gap).
- **Touch/pen:** a pen draws, a finger pans (setting); pressure is passed to perfect-freehand.
