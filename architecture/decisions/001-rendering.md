# 001: Rendering with Canvas 2D in layers

**Status:** accepted

- **Two canvases:**
  - **static**: the shapes, redrawn when the scene or the camera changes;
  - **interactive**: selection boxes, handles, snapping guides, remote cursors and
    selections, redrawn every frame while something moves.
- **Culling:** draw only shapes whose `bounds` (`examples/geometry.ts`) intersect the viewport
  (with a margin). Keep a spatial index (an R-tree, e.g. `rbush`) for hit testing and culling
  above ~2,000 shapes.
- **Caching:** each shape's drawing is cached to an offscreen canvas at the current zoom
  bucket (e.g. 0.25, 0.5, 1, 2, 4); invalidated by `version` or the zoom bucket.
- **Device pixel ratio:** the canvas size is the CSS size × `devicePixelRatio`; scale the
  context once.
- **Render loop:** one `requestAnimationFrame` that redraws only when the scene/camera is dirty.
- **Text:**
  - measured with `measureText` and cached;
  - edited in a positioned `<textarea>` with the same font, size × zoom and rotation;
  - fonts loaded before the first render (`document.fonts.load`).
- **Export:**
  - **SVG:** the same shape renderers write SVG elements;
  - **PNG:** render to an offscreen canvas at the chosen scale;
  - **PDF** from the SVG.
