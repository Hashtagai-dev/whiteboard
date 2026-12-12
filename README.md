# Blueprint: whiteboard

A shared drawing board for sketches, diagrams and workshops:
- an **infinite canvas** with **pan and zoom** (mouse, trackpad, touch, pen);
- **shapes**: rectangles, ellipses, diamonds, lines, **arrows that stay attached** to shapes,
  **freehand** (pressure-sensitive), text, sticky notes, images, **frames**;
- select, move, resize, rotate, group, align, distribute, lock, **layers** (bring to front);
- **real-time collaboration**: live cursors and selections, everyone edits at once, no
  conflicts;
- **undo/redo per person** (undo only your own changes);
- **export** PNG, SVG, PDF; copy/paste between boards; templates and libraries;
- **sharing links** (view / edit), boards in folders, comments.

> **You are the agent.** Read `start/how-to-work.md` once. It says how to read this Blueprint
> without wasting tokens, what you may decide alone and how to verify.

## Start here

| The request is… | Read, in this order |
|---|---|
| **A new whiteboard app** | `start/questionnaire.md` (ask) → `start/spec-driven.md` → `start/stack.md` → `architecture/` → `skeleton/README.md` → `frontend/` → `backend/` → `data/` |
| Rendering, performance | `architecture/decisions/001-rendering.md` → `frontend/canvas.md` |
| Pan, zoom, hit testing, selection | `frontend/examples/geometry.ts` |
| Real-time collaboration, merging | `architecture/decisions/002-collaboration.md` → `frontend/examples/reconcile.ts` |
| Layer order (bring to front) | `frontend/examples/z-order.ts` |
| Undo/redo | `architecture/decisions/003-history.md` |
| Saving, sharing, export | `backend/` → `api/endpoints.md` |

Always read `architecture/overview.md` and `architecture/anti-patterns.md` first.

## Map

```
whiteboard/
├── start/          how to work · questionnaire · stack choices · spec-driven process
├── architecture/   overview · anti-patterns · security · references · decisions/
├── data/           data model + PostgreSQL schema
├── api/            endpoints · real-time
├── backend/        module structure · one README per module · examples of the hard parts
├── frontend/       screens with their components and states · design
├── infra/          processes, environments, deploy
├── skeleton/       the folder tree of the project you will create, with a README per folder
├── guides/         shared engineering guides (UI states, queues, data fetching, components…)
├── skills/         tasks the agent can run (installed into .claude/skills)
└── workflows/      new project · launch checklist
```

## Non-negotiable rules

1. **The scene is data; rendering is a pure function of it.** Tools change shapes through one `applyChange` path that bumps versions; renderers never mutate.
2. **Shapes live in page coordinates; the camera maps to the screen.** Never store screen pixels.
3. **Every shape merges independently** (version + nonce, tombstones for deletes); order uses fractional indexes, so concurrent edits never overwrite each other.
4. **Undo is per person and only reverts that person's changes.**
5. **60 fps with thousands of shapes:** cull off-screen shapes, cache static layers, render interactive state (selection, cursors) on a separate layer.
6. **Keyboard and screen-reader access:** every tool has a shortcut; shapes are reachable with Tab; a text outline of the board exists.
7. **Every screen has loading, empty, error and content states** (`guides/ui-states.md`).
8. **Componentize every screen and write human-readable code** (`guides/components.md`):
   - a page composes;
   - repeated items and named UI concepts are components;
   - full names, small functions, no clever one-liners.
9. **If no stack is requested**, use the defaults in `start/stack.md`.
