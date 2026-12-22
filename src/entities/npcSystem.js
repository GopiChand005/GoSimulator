import { proxy } from "../core/detail";
import { person } from "./player";
import { move } from "../systems/collision";
export function pedestrians() {
  const people = Array.from({ length: 12 }, (_, i) => {
    const p = person([0x12aabb, 0xffcc32, 0x934acf, 0xf75566][i % 4]);
    p.base = [0, 0, -105, 102][i % 4];
    p.range = i % 4 === 2 ? 29 : 35;
    p.position.set(
      p.base - 24 + Math.floor(i / 4) * 23,
      0,
      [42, 59, 103, 139][i % 4],
    );
    p.s = i % 3 === 0 ? -1 : 1;
    p.speed = 1.3 + i * 0.06;
    p.detail = proxy(p);
    return p;
  });
  return (dt, focus) =>
    people.forEach((p) => {
      const d = p.speed * dt;
      if (
        move(p, p.s * d, 0, 0.35, dt) ||
        (p.position.x - p.base) * p.s > p.range
      )
        p.s *= -1;
      p.rotation.y = (-p.s * Math.PI) / 2;
      p.detail(focus, 38);
      p.walk(d);
    });
}
