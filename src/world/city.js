import { b, sign, lamps } from "../core/scene";
import { windows } from "../core/surfaces";
import { solid } from "../systems/collision";
import { tree } from "./props";
import { Vector3 } from "three";
const ivory = 0xfff3db,
  steel = 0x263b54;
function facade(x, z, w, h, name, c) {
  solid(windows, x, h / 2, z, w, h, 18);
  for (let s of [-1, 1]) b(c, x + s * w * 0.5, h / 2, z, 2, h + 1, 20);
  for (let y = 0; y <= h; y += 5) b(ivory, x, y, z, w + 2, 0.55, 19);
  b(steel, x, h + 1.6, z + 9, w + 2, 3.5, 1);
  sign(name, x, h + 1.6, z + 9.6, w, 3, "#12314b");
  b(c, x, 4, z + 11, 14, 0.55, 6);
  for (let s of [-1, 1]) b(ivory, x + s * 6, 2, z + 13, 0.48, 4, 0.48, "round");
  b(0x244059, x, 1.8, z + 9.3, 6, 3.6, 0.4);
}
function beam(a, d, width) {
  const A = new Vector3(...a),
    D = new Vector3(...d),
    mid = A.clone().lerp(D, 0.5);
  const m = b(0x574444, mid.x, mid.y, mid.z, width, A.distanceTo(D), width);
  m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), D.sub(A).normalize());
}
function monument() {
  const z = 168;
  b(0xe6d6b9, 0, 0.03, z, 68, 0.06, 68, "round");
  const levels = [
    [0, 12],
    [5, 10],
    [10, 8],
    [15, 6.5],
    [20, 5],
    [25, 4],
    [30, 3],
    [36, 2],
    [42, 1.6],
    [48, 1.1],
    [54, 0.75],
    [60, 0.45],
  ];
  for (let i = 1; i < levels.length; i++) {
    const [y, r] = levels[i],
      [low, l] = levels[i - 1];
    const corner = (j, h, s) => [
      j === 0 || j === 3 ? -s : s,
      h,
      z + (j < 2 ? -s : s),
    ];
    for (let j = 0; j < 4; j++) {
      const a = corner(j, low, l),
        c = corner(j, y, r),
        d = corner((j + 1) % 4, y, r);
      beam(a, c, 0.53);
      beam(c, d, 0.33);
      if (i > 2) {
        beam(a, d, 0.22);
        beam(c, corner((j + 1) % 4, low, l), 0.22);
      } else
        for (let k of [-1, 1])
          beam(a, [c[0] * 0.76, y, z + (c[2] - z) * 0.76], 0.24);
    }
    if ([15, 30, 54].includes(y)) {
      b(steel, 0, y, z, r * 2 + 3, 1, r * 2 + 3);
      b(lamps, 0, y + 0.62, z, r * 2 + 3, 0.25, r * 2 + 3);
    }
  }
  b(steel, 0, 64, z, 0.36, 9, 0.36);
  b(lamps, 0, 69, z, 1, 1, 1, "ball");
  for (let s of [-1, 1]) {
    b(ivory, s * 22, 0.6, z, 10, 1.2, 10, "round");
    b(0x28ceef, s * 22, 1.24, z, 9, 0.12, 9, "round");
    for (let i = -2; i <= 2; i++)
      b(0x99eeff, s * 22 + i, 2, z, 0.36, 7 - Math.abs(i) * 2, 0.36, "ball");
    for (let i = 0; i < 8; i++) tree(s * 32, 144 + i * 7, i);
  }
}
export function city() {
  facade(-39, -54, 29, 10, "CHAPA INTERIORS", 0xbc7342);
  facade(0, -54, 20, 55, "GOPI THE GREAT", steel);
  facade(38, -54, 32, 15, "JBREC", 0xb74f37);
  for (let s of [-1, 1])
    for (let i = 0; i < 3; i++)
      b(ivory, 38 + s * (8 + i * 3), 5, -44, 1, 10, 1, "round");
  monument();
  // East access avenue, apron and runway 09/27
  b(0x454c59, 213, 0.03, -33, 13, 0.06, 351);
  b(0x828895, -185, 0.04, -172, 95, 0.07, 80);
  b(0x363e50, 0, 0.022, -213, 482, 0.042, 27);
  for (let x = -232; x < 238; x += 8) {
    b(ivory, x, 0.055, -213, 4, 0.02, 0.35);
    for (let s of [-1, 1])
      b(lamps, x, 0.25, -213 + s * 13, 0.5, 0.42, 0.5, "ball");
  }
  for (let s of [-1, 1])
    for (let j = -5; j <= 5; j++)
      b(ivory, s * 222, 0.055, -213 + j * 2, 13, 0.02, 1);
  facade(-199, -159, 48, 10, "GopiAirlines International", steel);
  solid(0x687d90, -198, 7, -104, 50, 14, 32);
  b(ivory, -198, 14, -104, 53, 1, 35);
  b(steel, -198, 6, -87.9, 41, 12, 0.4);
  sign("HANGAR  01", -198, 12, -87.5, 22, 3);
  b(ivory, -160, 12, -157, 5, 24, 5, "round");
  b(steel, -160, 24, -157, 12, 3, 12, "round");
  b(windows, -160, 27, -157, 11, 4, 11, "round");
  b(ivory, -160, 29, -157, 13, 1, 13, "round");
  b(lamps, -160, 32, -157, 0.5, 6, 0.5);
}
