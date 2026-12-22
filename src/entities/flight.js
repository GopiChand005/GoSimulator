import { Vector3, CubicBezierCurve3, MathUtils } from "three";
const clamp = MathUtils.clamp;
export function approach(v) {
  if (v.path || v.position.y < 1) return;
  const start = v.position.clone(),
    a = v.rotation.y;
  const ahead = start
    .clone()
    .add(new Vector3(-32 * Math.sin(a), 7, -32 * Math.cos(a)));
  ahead.x = clamp(ahead.x, -246, 246);
  ahead.z = clamp(ahead.z, -245, 245);
  v.path = new CubicBezierCurve3(
    start,
    ahead,
    new Vector3(-244, 14, -213),
    new Vector3(-119, 0, -213),
  );
  v.progress = 0;
  v.duration = Math.max(6, v.path.getLength() / 39);
}
export function fly(v, k, dt) {
  const p = v.position,
    body = v.body;
  const turn = Number(!!k.KeyA) - Number(!!k.KeyD);
  const pitch =
    Number(!!(k.KeyW || k.ArrowUp)) - Number(!!(k.KeyS || k.ArrowDown));
  const power =
    Number(!!(k.ShiftLeft || k.ShiftRight)) -
    Number(!!(k.ControlLeft || k.ControlRight));
  if (v.path) {
    v.progress = Math.min(1, v.progress + dt / v.duration);
    const tangent = v.path.getTangentAt(v.progress);
    p.copy(v.path.getPointAt(v.progress));
    const delta = Math.atan2(-tangent.x, -tangent.z) - v.rotation.y;
    const angle = Math.atan2(Math.sin(delta), Math.cos(delta));
    v.rotation.y += angle * dt * 6;
    body.rotation.z += (clamp(angle, -0.45, 0.45) - body.rotation.z) * dt * 4;
    body.rotation.x += (tangent.y - body.rotation.x) * dt * 4;
    v.speed = v.path.getLength() / v.duration;
    if (v.progress === 1) {
      v.path = null;
      v.throttle = 0;
      v.speed = 21;
      v.rotation.y = -Math.PI / 2;
      body.rotation.set(0, 0, 0);
    }
    return;
  }
  v.throttle = clamp((v.throttle || 0) + power * dt * 0.61, 0, 1);
  v.speed += clamp(
    v.throttle * 66 - v.speed,
    -(k.Space ? 27 : 10) * dt,
    13 * dt,
  );
  if (k.Space) {
    v.throttle = 0;
    v.speed = Math.max(0, v.speed - dt * 17);
  }
  const airborne = p.y > 0.01;
  const bank = airborne ? 0.79 * turn : 0;
  body.rotation.z += (bank - body.rotation.z) * dt * 3.6;
  const lift = v.speed >= 23;
  body.rotation.x +=
    ((lift ? (airborne ? pitch : Math.max(0, pitch)) * 0.41 : 0) -
      body.rotation.x) *
    dt *
    3.1;
  v.rotation.y +=
    dt *
    (airborne
      ? body.rotation.z * 1.32
      : turn * 1.24 * Math.min(1, v.speed / 5));
  p.y = clamp(
    p.y + dt * (v.speed * Math.sin(body.rotation.x) - (lift ? 0 : 7)),
    0,
    116,
  );
  p.x -= Math.sin(v.rotation.y) * dt * v.speed;
  p.z -= Math.cos(v.rotation.y) * dt * v.speed;
  if (Math.abs(p.x) > 244 || Math.abs(p.z) > 244) {
    if (airborne) {
      if (Math.abs(p.x) > 244) v.rotation.y *= -1;
      if (Math.abs(p.z) > 244) v.rotation.y = Math.PI - v.rotation.y;
    } else {
      v.speed = v.throttle = 0;
    }
    p.x = clamp(p.x, -244, 244);
    p.z = clamp(p.z, -244, 244);
  }
  if (!airborne)
    for (const w of v.wheels) w.rotation.x -= (v.speed * dt) / 0.42;
}
