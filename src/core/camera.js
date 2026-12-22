import { PerspectiveCamera, Vector3 } from "three";
import { renderer } from "./scene";
import { blocks } from "../systems/collision";
export const camera = new PerspectiveCamera(62, 1, 0.09, 430);
function resize() {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(1.25, devicePixelRatio));
  renderer.setSize(innerWidth, innerHeight);
}
addEventListener("resize", resize);
resize();
export let yaw = -0.12;
let pitch = 0.14,
  free = 0;
export function orbit(x, y) {
  yaw -= x * 0.004;
  pitch = Math.max(-0.47, Math.min(1.14, pitch + y * 0.004));
  free = 1.65;
}
export function align(a, elevation = 0.23) {
  yaw = a;
  pitch = elevation;
  free = 0;
}
const target = new Vector3(),
  dir = new Vector3();
export function follow(o, dt) {
  free -= dt;
  if (o.wheels && free <= 0) {
    const diff = o.rotation.y - yaw;
    yaw += Math.atan2(Math.sin(diff), Math.cos(diff)) * (1 - Math.exp(-dt * 7));
  }
  target.copy(o.position);
  target.y += o.jet ? 3 : o.wheels ? 1.35 : 1.54;
  dir.set(
    Math.sin(yaw) * Math.cos(pitch),
    Math.sin(pitch),
    Math.cos(yaw) * Math.cos(pitch),
  );
  let d = o.jet
    ? Math.max(32, 29 / camera.aspect)
    : o.wheels
      ? 8 + Math.abs(o.speed) * 0.035
      : 9;
  for (let t = 0.45; !o.jet && t < d; t += 0.3)
    if (
      blocks.some(
        (a) =>
          target.y + t * dir.y < a.top &&
          Math.abs(target.x + t * dir.x - a.x) < a.w + 0.18 &&
          Math.abs(target.z + t * dir.z - a.z) < a.d + 0.18,
      )
    ) {
      d = t - 0.24;
      break;
    }
  camera.position.copy(target).addScaledVector(dir, d);
  camera.position.y = Math.max(0.4, camera.position.y);
  if (pitch < 0)
    target.y += Math.max(0, camera.position.y - (target.y + dir.y * d));
  camera.lookAt(target);
}
