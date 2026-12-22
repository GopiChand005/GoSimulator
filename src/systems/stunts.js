import { scene, shape } from "../core/scene";
import { MeshBasicMaterial } from "three";
import { reward } from "./collectibles";
import { sound } from "../core/audio";
const sparks = Array.from({ length: 24 }, (_, i) => {
  const m = shape(
    scene,
    new MeshBasicMaterial({
      color: i % 3 === 0 ? 0x9691a2 : i % 2 ? 0xff6721 : 0xffdc44,
    }),
    0,
    0,
    0,
    0.1,
    0.1,
    0.1,
    "rock",
  );
  m.visible = false;
  m.castShadow = false;
  return m;
});
export function shots(v) {
  if (!v.bike || v.cool > 0) return;
  v.cool = 3;
  v.pop = 1.22;
  v.boost = 0.55;
  v.speed = Math.max(v.speed, 9);
  sound("pop");
  reward(75);
}
export function effects(v, t) {
  sparks.forEach((m, i) => {
    m.visible = !!(v?.pop > 0.23);
    if (!m.visible) return;
    const age = (t * 2.4 + i * 0.123) % 1;
    m.position
      .set(
        0.26 + age * Math.sin(i * 25) * 0.35,
        0.45 + age * age,
        0.83 + age * 3,
      )
      .applyQuaternion(v.quaternion)
      .add(v.position);
    m.scale.setScalar((1 - age) * 0.39);
  });
}
