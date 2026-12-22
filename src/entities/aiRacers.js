import { point, length } from "../world/raceTrack";
export function race(v, speed, lane, dt) {
  if (!v.ai) return;
  v.s = (v.s + dt * speed) % length;
  const { x, z, a } = point(v.s, lane);
  v.position.set(x, 0, z);
  v.rotation.y = a;
  v.speed = speed;
  for (const w of v.wheels) w.rotation.x -= (speed * dt) / 0.42;
}

// Travel the outer ring in opposite directions. Taking the wheel ends autopilot.
export function cruise(v, dt) {
  if (!v.route) return;
  const target = v.route[v.next],
    dx = target[0] - v.position.x,
    dz = target[1] - v.position.z;
  const d = Math.hypot(dx, dz);
  if (d < 0.3) {
    v.next = (v.next + 1) % 4;
    return;
  }
  v.speed = Math.min(12, 5 + d * 0.6);
  const step = Math.min(d, v.speed * dt);
  v.position.x += (dx / d) * step;
  v.position.z += (dz / d) * step;
  const a = Math.atan2(-dx, -dz) - v.rotation.y;
  v.rotation.y += Math.atan2(Math.sin(a), Math.cos(a)) * dt * 9;
  for (const wheel of v.wheels) wheel.rotation.x -= step / 0.42;
}
