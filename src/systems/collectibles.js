import { Group } from "three";
import { scene, shape } from "../core/scene";
import { sound } from "../core/audio";
const loot = [];
export let cash = 0,
  coins = 0;
export function scatter() {
  function add(x, z, y = 0, money = false) {
    const m = new Group();
    scene.add(m);
    m.position.set(x, y + 1, z);
    m.userData = { y, money };
    if (money) {
      shape(m, 0x008359, 0, 0, 0, 1.13, 0.51, 0.68);
      shape(m, 0x62ef99, 0, 0.26, 0, 1.16, 0.08, 0.7);
      shape(m, 0xfff1bf, 0, 0, 0, 0.3, 0.64, 0.74);
    } else {
      shape(m, 0xffae0b, 0, 0, 0, 1.03, 0.21, 1.03, "round").rotation.x =
        Math.PI / 2;
      for (let s of [-1, 1])
        shape(m, 0xffed68, 0, 0, 0.12 * s, 0.43, 0.54, 0.08).rotation.z = 0.7;
    }
    loot.push(m);
  }
  for (let i = -180; i <= 180; i += 15) {
    add(i, 130);
    add(i, 50);
    add(i, -30);
  }
  for (let i = 0; i < 9; i++) {
    add(-60, 118 - i * 22);
    add(-134 + i * 7, 104, 0, i % 3 === 0);
  }
  for (let x of [82, 105, 128, 0, 42, 159]) {
    const z = x === 0 || x === 42 ? 45 : x === 159 ? -105 : 91;
    add(x, z, x === 42 || x === 0 || x === 105 ? 3 : 2);
    add(x, z - 5, x === 42 || x === 0 || x === 105 ? 5.5 : 3.6, true);
  }
  add(42, 29, 6.25, true);
  add(0, 29, 6.25, true);
  add(-14, 121);
  add(14, 121);
  add(-2, 82, 0, true);
  for (let i = -90; i <= 90; i += 18) add(i, -173);
}
export function collect(p, t) {
  for (let m of loot) {
    if (!m.visible) continue;
    m.rotation.y = t * 2.4;
    m.position.y = m.userData.y + 1 + 0.16 * Math.sin(t * 3 + m.position.x);
    if (
      Math.hypot(
        p.x - m.position.x,
        p.z - m.position.z,
        p.y + 1 - m.position.y,
      ) < 2
    ) {
      m.visible = false;
      if (m.userData.money) cash += 100;
      else coins++;
      sound("coin");
    }
  }
}
export function reward(n) {
  cash += n;
}
