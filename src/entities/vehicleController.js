import { move, inside, pads, ramps } from "../systems/collision";
export function reset(v) {
  const [x, z, a] = v.spawn;
  v.position.set(x, 0, z);
  v.rotation.y = a;
  v.speed = v.vy = v.boost = v.ramp = 0;
  v.heading = a;
  v.throttle = v.cool = v.pop = 0;
  v.path = null;
  v.body.position.y = 0;
  v.body.rotation.set(0, 0, 0);
}
export function drive(v, k, dt) {
  v.cool = Math.max(0, (v.cool || 0) - dt);
  v.pop = Math.max(0, (v.pop || 0) - dt);
  if (v.hyper)
    v.wing.position.y +=
      ((v.speed > 25 ? 1.27 : 0.91) - v.wing.position.y) * dt * 4;
  const steer = +!!k.KeyA - !!k.KeyD,
    gas = +!!k.KeyW - !!k.KeyS;
  if (pads.some((a) => inside(v.position, a))) v.boost = 1;
  v.boost = Math.max(0, (v.boost || 0) - dt);
  const accel = v.f ? 34 : v.bike ? 25 : 18;
  v.speed += gas * (gas * v.speed < 0 ? 40 : accel) * dt;
  if (!gas || k.Space) v.speed *= Math.exp(-(k.Space ? 3 : 0.54) * dt);
  v.speed = Math.max(
    -14,
    Math.min(v.max * (v.boost ? 1.3 : 1), v.speed + (v.boost ? 42 * dt : 0)),
  );
  const s = v.speed,
    turn = steer * Math.min(1, Math.abs(s) / 5) * Math.sign(s);
  v.rotation.y += turn * (v.bike ? 2.65 : v.f ? 2.28 : 1.9) * dt;
  v.heading ??= v.rotation.y;
  v.heading +=
    (v.rotation.y - v.heading) *
    (1 - Math.exp(-dt * (v.f ? 22 : k.Space ? 3 : 8)));
  v.body.rotation.z +=
    ((v.bike ? 0.43 : 0.036) * turn - v.body.rotation.z) * dt * 9;
  const ramp = ramps.find((a) => inside(v.position, a));
  v.body.rotation.x +=
    ((v.pop
      ? 0.85 * Math.sin((Math.PI * v.pop) / 1.22)
      : ramp
        ? Math.atan(ramp.h / 12) * Math.cos(v.rotation.y)
        : 0) -
      v.body.rotation.x) *
    dt *
    10;
  if (v.bike)
    v.body.position.y =
      0.88 * Math.sin(Math.max(0, v.body.rotation.x)) +
      0.44 * (1 - Math.cos(v.body.rotation.x));
  if (
    move(
      v,
      -Math.sin(v.heading) * s * dt,
      -Math.cos(v.heading) * s * dt,
      v.bike ? 0.65 : 1.22,
      dt,
    )
  )
    v.speed *= -0.14;
  for (const w of v.wheels) w.rotation.x -= (s * dt) / 0.42;
}
