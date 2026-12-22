import { Group, MeshStandardMaterial } from "three";
import { shape, scene } from "../core/scene";
import { move } from "../systems/collision";
const smooth = new Map();
function limb(parent, c, x, y, z, w, h, d, k = "ball") {
  if (!smooth.has(c))
    smooth.set(c, new MeshStandardMaterial({ color: c, roughness: 0.63 }));
  return shape(
    parent,
    smooth.get(c),
    x,
    y,
    z,
    w,
    k === "capsule" ? h / 2 : h,
    d,
    k,
  );
}
export function person(color = 0xff5228) {
  const p = new Group(),
    root = new Group(),
    dark = 0x14243b,
    skin = 0xc58154,
    limbs = [];
  scene.add(p);
  p.add(root);
  const part = (...a) => limb(root, ...a);
  part(color, 0, 1.19, 0, 0.54, 0.63, 0.345, "tapered");
  part(color, 0, 1.44, 0, 0.56, 0.22, 0.36);
  part(dark, 0, 0.91, 0, 0.42, 0.31, 0.33);
  part(skin, 0, 1.55, 0, 0.19, 0.23, 0.19, "capsule");
  part(skin, 0, 1.753, -0.01, 0.375, 0.439, 0.395);
  part(0x322431, 0, 1.83, 0.052, 0.401, 0.35, 0.36);
  part(dark, 0, 1.926, 0, 0.438, 0.23, 0.45);
  part(color, 0, 1.91, -0.2, 0.437, 0.047, 0.33);
  part(0xffcc58, 0, 2.04, 0, 0.065, 0.04, 0.06);
  part(dark, 0, 1.78, -0.203, 0.1, 0.025, 0.02);
  part(0xffc745, 0, 1.3, 0.166, 0.25, 0.055, 0.02);
  for (let s of [-1, 1]) {
    part(0x122033, 0.094 * s, 1.77, -0.185, 0.175, 0.116, 0.055);
    part(skin, s * 0.19, 1.74, 0, 0.066, 0.097, 0.065);
    for (let arm of [false, true]) {
      const upper = new Group(),
        lower = new Group();
      root.add(upper);
      upper.add(lower);
      upper.position.set(s * (arm ? 0.267 : 0.112), arm ? 1.412 : 0.91, 0);
      lower.position.y = arm ? -0.31 : -0.403;
      limb(
        upper,
        arm ? color : dark,
        0,
        arm ? -0.148 : -0.19,
        0,
        arm ? 0.162 : 0.205,
        arm ? 0.41 : 0.54,
        arm ? 0.17 : 0.219,
        "capsule",
      );
      limb(
        lower,
        arm ? skin : 0x233a5a,
        0,
        arm ? -0.141 : -0.19,
        0,
        0.138,
        arm ? 0.357 : 0.47,
        0.16,
        "capsule",
      );
      limb(
        lower,
        arm ? skin : 0xfffaf0,
        0,
        arm ? -0.32 : -0.422,
        arm ? 0 : -0.06,
        0.166,
        0.15,
        arm ? 0.16 : 0.326,
      );
      limbs.push({ upper, lower, s, arm });
    }
  }
  let phase = 0;
  p.walk = (d) => {
    phase += d * 1.69;
    root.position.y = d ? Math.abs(Math.sin(phase)) * 0.051 : 0;
    root.rotation.x = 0;
    for (let { upper, lower, s, arm } of limbs) {
      const u = d ? Math.sin(phase) * s : 0;
      upper.rotation.x = u * (arm ? -0.56 : 0.65);
      upper.rotation.z = arm ? s * 0.105 : 0;
      lower.rotation.x = arm
        ? 0.18 + Math.abs(u) * 0.55
        : -Math.max(0, u) * 0.69;
    }
  };
  p.ride = (lean, car = false) => {
    root.position.y = 0;
    root.rotation.x = 0;
    for (let { upper, lower, s, arm } of limbs) {
      upper.rotation.x = arm ? 1.12 : 1.36;
      upper.rotation.z = s * (arm ? 0.1 : 0.23);
      lower.rotation.x = arm ? 0.29 : -1.68;
    }
  };
  return p;
}
export function walk(p, k, yaw, dt) {
  const x = +!!k.KeyD - !!k.KeyA,
    z = +!!k.KeyS - !!k.KeyW;
  const dist = (k.ShiftLeft || k.ShiftRight ? 12 : 6) * dt;
  if (x || z) p.rotation.y = yaw + Math.atan2(-x, -z);
  p.walk(x || z ? dist : 0);
  move(
    p,
    x || z ? -Math.sin(p.rotation.y) * dist : 0,
    x || z ? -Math.cos(p.rotation.y) * dist : 0,
    0.38,
    dt,
  );
}
