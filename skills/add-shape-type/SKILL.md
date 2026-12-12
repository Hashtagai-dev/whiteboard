---
name: add-shape-type
description: Add a new shape or tool to the whiteboard (e.g. star, table, embed, code block, mind-map node) - scene type and validation, renderer for canvas and SVG, hit testing and bounds, the tool state machine, style panel options, binding/snapping behaviour, collaboration and tests.
---

# Add a shape type

1. **Model** (`packages/scene`):
   - the type data with defaults;
   - a validation schema (the size limits);
   - the migration for older boards if the fields change later.
2. **Geometry:**
   - `bounds` and `hitTest` (outline vs filled; tolerance in screen px / zoom);
   - can arrows bind to it (an outline function)?
   - snapping points.
3. **Render:**
   - a canvas renderer + an SVG renderer (export) — the same visual;
   - cached by version and zoom bucket;
   - a dark theme.
4. **Tool:**
   - a state machine (create by click or drag);
   - a keyboard shortcut;
   - a toolbar button with a tooltip;
   - the `StylePanel` options it supports.
5. **Collaboration:** nothing special if it goes through `applyChange`; check large payloads
   (throttle or chunk).
6. **Accessibility:** an outline entry (a type name + label text).
7. **Tests:**
   - hit test at the rotated angles;
   - SVG export snapshot;
   - two-client convergence with this shape;
   - undo/redo.
