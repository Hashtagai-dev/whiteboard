# 002: Real-time collaboration

**Status:** accepted

- **Merge model:**
  - per-shape versions (`examples/reconcile.ts`): every local change `bump`s the shape; remote
    shapes `reconcile` (the higher version wins, ties by the lower nonce);
  - deletions are tombstones;
  - shapes being edited locally keep the local copy until the gesture ends.
- **Order:** the fractional `index` per shape (`examples/z-order.ts`); concurrent reorders touch
  different shapes and both survive.
- **Protocol** (JSON over WebSocket, versioned):
  - `join { boardId, token }` → `snapshot { shapes, files }`;
  - `update { shapes }` (changed only, batched 50 ms; a drag sends at the gesture end plus
    every 100 ms while dragging);
  - `presence { cursor, selection, viewport }` (20–30 Hz, volatile: not stored);
  - `leave`.
- **Server:**
  - relays the updates to the others in the room;
  - keeps the room scene in memory, reconciling the same way;
  - persists (`decisions/` in `backend/`) every 2 s and when the room empties.
  - **Scaling:** one room lives on one server process (route by board id: consistent hashing,
    or Durable Objects).
- **Reconnect:**
  - resend the shapes changed while offline (the outbox persists in IndexedDB);
  - request a fresh snapshot;
  - reconcile.
- **Alternative:** Yjs (one Y.Map per shape). Pick it if offline-first (Q6 = a) or rich text in
  shapes is needed.
