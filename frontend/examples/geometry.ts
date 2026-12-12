// Reference: hit testing and selection for rotated shapes. Shapes are stored in "page" coordinates
// (x, y = top-left before rotation, angle in radians around the centre); the camera maps page <-> screen.
export interface Point { x: number; y: number }
export interface Box { x: number; y: number; width: number; height: number; angle: number }
export interface Camera { x: number; y: number; zoom: number }        // page point at the screen's top-left

export const screenToPage = (point: Point, camera: Camera): Point => ({ x: point.x / camera.zoom + camera.x, y: point.y / camera.zoom + camera.y });
export const pageToScreen = (point: Point, camera: Camera): Point => ({ x: (point.x - camera.x) * camera.zoom, y: (point.y - camera.y) * camera.zoom });

/** Zoom around the pointer, so the point under the cursor stays put. */
export function zoomAt(camera: Camera, screenPoint: Point, nextZoom: number): Camera {
  const zoom = Math.min(8, Math.max(0.1, nextZoom));
  const anchor = screenToPage(screenPoint, camera);
  return { zoom, x: anchor.x - screenPoint.x / zoom, y: anchor.y - screenPoint.y / zoom };
}

function rotate(point: Point, centre: Point, angle: number): Point {
  const cos = Math.cos(angle), sin = Math.sin(angle);
  const dx = point.x - centre.x, dy = point.y - centre.y;
  return { x: centre.x + dx * cos - dy * sin, y: centre.y + dx * sin + dy * cos };
}

const centreOf = (box: Box): Point => ({ x: box.x + box.width / 2, y: box.y + box.height / 2 });

/** Is the page point inside the (rotated) box, with a tolerance in page units for thin shapes? */
export function hitBox(box: Box, point: Point, tolerance = 0): boolean {
  const local = rotate(point, centreOf(box), -box.angle);  // undo the rotation, then test the plain rectangle
  return local.x >= box.x - tolerance && local.x <= box.x + box.width + tolerance
      && local.y >= box.y - tolerance && local.y <= box.y + box.height + tolerance;
}

/** The axis-aligned bounds of a rotated box (for culling, marquee selection and "zoom to fit"). */
export function bounds(box: Box): { minX: number; minY: number; maxX: number; maxY: number } {
  const centre = centreOf(box);
  const corners = [
    { x: box.x, y: box.y }, { x: box.x + box.width, y: box.y },
    { x: box.x + box.width, y: box.y + box.height }, { x: box.x, y: box.y + box.height },
  ].map((corner) => rotate(corner, centre, box.angle));
  return {
    minX: Math.min(...corners.map((c) => c.x)), minY: Math.min(...corners.map((c) => c.y)),
    maxX: Math.max(...corners.map((c) => c.x)), maxY: Math.max(...corners.map((c) => c.y)),
  };
}

/** Marquee selection: shapes whose bounds are fully inside the dragged rectangle. */
export function insideMarquee(box: Box, from: Point, to: Point): boolean {
  const b = bounds(box);
  return b.minX >= Math.min(from.x, to.x) && b.maxX <= Math.max(from.x, to.x)
      && b.minY >= Math.min(from.y, to.y) && b.maxY <= Math.max(from.y, to.y);
}

/** Distance from a point to a segment: hit testing for lines, arrows and freehand strokes. */
export function distanceToSegment(point: Point, a: Point, b: Point): number {
  const dx = b.x - a.x, dy = b.y - a.y;
  const lengthSquared = dx * dx + dy * dy;
  const t = lengthSquared === 0 ? 0 : Math.max(0, Math.min(1, ((point.x - a.x) * dx + (point.y - a.y) * dy) / lengthSquared));
  return Math.hypot(point.x - (a.x + t * dx), point.y - (a.y + t * dy));
}
