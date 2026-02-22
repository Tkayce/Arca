import {Vector3} from '../store/useMeasure';

// We're assuming points lie on a horizontal plane; we ignore the y coordinate
// and work in 2D (x,z) for area and width/breadth calculations.

function to2D(p: Vector3): {x: number; y: number} {
  return {x: p.x, y: p.z};
}

// Shoelace formula for polygon area (absolute value)
export function computeArea(points: Vector3[]): number {
  if (points.length < 3) return 0;
  const pts = points.map(to2D);
  let sum = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    sum += a.x * b.y - b.x * a.y;
  }
  return Math.abs(sum) / 2;
}

// Compute convex hull using Andrew's monotone chain algorithm
function convexHull(points: {x: number; y: number}[]) {
  const pts = points.slice().sort((a, b) => (a.x === b.x ? a.y - b.y : a.x - b.x));
  if (pts.length <= 1) return pts;
  const lower: {x: number; y: number}[] = [];
  for (const p of pts) {
    while (
      lower.length >= 2 &&
      cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0
    ) {
      lower.pop();
    }
    lower.push(p);
  }
  const upper: {x: number; y: number}[] = [];
  for (let i = pts.length - 1; i >= 0; i--) {
    const p = pts[i];
    while (
      upper.length >= 2 &&
      cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0
    ) {
      upper.pop();
    }
    upper.push(p);
  }
  upper.pop();
  lower.pop();
  return lower.concat(upper);
}

function cross(a: {x: number; y: number}, b: {x: number; y: number}, c: {x: number; y: number}) {
  return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
}

// width/breadth: compute min/max projection lengths along hull edges
export function computeWidthBreadth(points: Vector3[]): {width: number; breadth: number} {
  const pts2d = points.map(to2D);
  if (pts2d.length < 2) return {width: 0, breadth: 0};
  const hull = convexHull(pts2d);
  if (hull.length < 2) return {width: 0, breadth: 0};
  let minWidth = Infinity;
  let minBreadth = Infinity;

  // For each edge of hull, project all points and measure extents
  for (let i = 0; i < hull.length; i++) {
    const a = hull[i];
    const b = hull[(i + 1) % hull.length];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy);
    const ux = dx / len;
    const uy = dy / len;
    // perpendicular vector
    const vx = -uy;
    const vy = ux;

    let minProj = Infinity;
    let maxProj = -Infinity;
    let minPerp = Infinity;
    let maxPerp = -Infinity;

    for (const p of hull) {
      const proj = p.x * ux + p.y * uy;
      const perp = p.x * vx + p.y * vy;
      minProj = Math.min(minProj, proj);
      maxProj = Math.max(maxProj, proj);
      minPerp = Math.min(minPerp, perp);
      maxPerp = Math.max(maxPerp, perp);
    }
    const width = maxProj - minProj;
    const breadth = maxPerp - minPerp;
    minWidth = Math.min(minWidth, width);
    minBreadth = Math.min(minBreadth, breadth);
  }
  // return the two smallest extents found as width/breadth
  return {width: minWidth === Infinity ? 0 : minWidth, breadth: minBreadth === Infinity ? 0 : minBreadth};
}
