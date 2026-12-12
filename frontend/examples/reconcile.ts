// Reference: merging shapes from several people editing the same board at once (Excalidraw-style).
// Each shape carries a `version` (incremented on every local change) and a random `versionNonce`.
// The higher version wins; on a tie, the lower nonce wins, so every client picks the same shape
// without asking the server. Deleted shapes stay as "tombstones" so a late edit cannot resurrect them.
export interface Shape {
  id: string;
  version: number;
  versionNonce: number;
  isDeleted: boolean;
  updatedAt: number;
  [property: string]: unknown;
}

export function winner(local: Shape, remote: Shape): Shape {
  if (remote.version !== local.version) return remote.version > local.version ? remote : local;
  return remote.versionNonce < local.versionNonce ? remote : local;
}

/**
 * Merges remote shapes into the local scene. Shapes the user is touching right now (dragging,
 * typing into) keep the local copy so the cursor doesn't jump; they are sent when the gesture ends.
 */
export function reconcile(local: Map<string, Shape>, remote: Shape[], editingIds: ReadonlySet<string> = new Set()): Map<string, Shape> {
  const merged = new Map(local);
  for (const remoteShape of remote) {
    const localShape = merged.get(remoteShape.id);
    if (!localShape) { merged.set(remoteShape.id, remoteShape); continue; }
    if (editingIds.has(remoteShape.id)) continue;
    merged.set(remoteShape.id, winner(localShape, remoteShape));
  }
  return merged;
}

/** Every local change goes through here: bump the version and pick a new nonce. */
export function bump<T extends Shape>(shape: T, changes: Partial<T>, now = Date.now()): T {
  return { ...shape, ...changes, version: shape.version + 1, versionNonce: Math.floor(Math.random() * 2 ** 31), updatedAt: now };
}

/** Tombstones older than this can be removed by the server once every client has seen them. */
export function purgeTombstones(shapes: Shape[], olderThanMs: number, now = Date.now()): Shape[] {
  return shapes.filter((shape) => !shape.isDeleted || now - shape.updatedAt < olderThanMs);
}
