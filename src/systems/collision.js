import { b } from "../core/scene";
export const blocks = [],
  ramps = [],
  pads = [];
export function solid(c, x, y, z, w, h, d) {
  blocks.push({ x, z, w: w / 2, d: d / 2, top: y + h / 2 });
  return b(c, x, y, z, w, h, d);
}
export const inside = (p, a, r = 0) =>
  Math.abs(p.x - a.x) < a.w + r && Math.abs(p.z - a.z) < a.d + r;
export function move(o, dx, dz, r, dt) {
  const p = o.position;
  let hit = false;
  for (const axis of ["x", "z"]) {
    const old = p[axis];
    p[axis] += axis === "x" ? dx : dz;
    if (
      Math.abs(p[axis]) > 249 - r ||
      blocks.some((a) => inside(p, a, r) && p.y < a.top - 0.08)
    ) {
      hit = true;
      p[axis] = old;
    }
  }
  let floor = 0;
  for (const a of blocks)
    if (inside(p, a, r) && p.y >= a.top - 0.08) floor = Math.max(floor, a.top);
  for (const a of ramps)
    if (inside(p, a)) floor = Math.max(floor, ((a.z + 6 - p.z) * a.h) / 12);
  o.vy = (o.vy || 0) - 23 * dt;
  p.y += o.vy * dt;
  if (p.y <= floor) {
    p.y = floor;
    o.vy = 0;
  }
  if (o.ramp && floor < o.ramp - 0.5 && dz < 0)
    o.vy = Math.min(16, (-dz / dt) * 0.48);
  o.ramp = ramps.some((a) => inside(p, a)) ? floor : 0;
  return hit;
}
