# 003: Undo/redo per person

**Status:** accepted

- **The history stores the inverse patches of the local changes only** (never the remote
  changes).
- `applyChange(patches)` records:
  - `{ before: { id → the properties changed, previous values }, after: … }`;
  - consecutive changes in one gesture (drag) are merged into one entry.
- **Undo:**
  1. Apply `before` **as a new change** (bump the versions, sync like any edit).
  2. For each shape, skip the properties a remote user has changed since (compare with
     `after`): undo never overwrites others' newer work.
- **Redo:** the mirror; cleared by a new local change.
- **Selection** is restored with the undo (local only).
- **Limit:** 100 entries per board session; not persisted across reloads.
