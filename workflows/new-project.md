# Workflow: new project from this Blueprint

1. **Questionnaire** (`start/questionnaire.md`). Record the answers in
   `specs/000-foundation/spec.md`.
2. **Foundation:**
   - Pick the stack (`start/stack.md`).
   - Scaffold with the official generators.
   - Copy the skeleton READMEs (skill `folder-readmes`).
   - Set up lint, format, tests, CI and docker compose.
3. **Data:** migrations from `data/schema.sql`, plus a seed with realistic sample data.
4. **Slices, in order.** Each one is a spec, then tasks, then verification (`start/spec-driven.md`):
   1. Canvas with pan/zoom + rectangles/ellipses + select/move/resize (single user, local storage).
   2. All shape types: lines, arrows, freehand, text, images; rotate, group, align, z-order.
   3. Save to the server + dashboard + thumbnails.
   4. Real-time collaboration: rooms, reconcile, presence.
   5. Undo/redo per person.
   6. Arrow binding + snapping + frames.
   7. Export PNG/SVG/PDF, copy/paste, libraries.
   8. Sharing links, comments, permissions, accessibility pass.
5. **Verify each slice:**
   - lint, test, build;
   - open every screen in its four states;
   - test permissions with a second user.
6. Then `launch-checklist.md`.
