---
name: collab-fuzz
description: Run a convergence fuzz test for whiteboard collaboration - simulated clients making random concurrent edits, reorders, deletes and undos with random network delays and reconnects, then checking that all scenes (and the server snapshot) are identical.
---

# Collaboration convergence fuzz test

1. **Set up N simulated clients** (3–5) using `packages/scene` directly (no browser), plus an
   in-process room with the same reconcile code as `apps/collab`.
2. **Random operations per client:**
   - create;
   - move/resize;
   - change the style;
   - delete;
   - reorder (`keyBetween`);
   - group;
   - undo/redo;
   - "start editing" (local-only for a few steps).
3. **The network:**
   - random delays (0–500 ms);
   - reordering;
   - drops with a resend;
   - disconnect/reconnect with offline edits.
4. **After the run:**
   - deliver everything;
   - every client and the room have **identical** scenes (deep-equal by id);
   - the render order is identical;
   - no deleted shape came back.
5. **Also:** compact the room via `compact_board` and compare with the room's in-memory scene.
6. Use a seeded random generator; print the seed on failure; keep the failing seeds as
   regression tests.
