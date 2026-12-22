import { grass, road } from "../core/surfaces";
import { city } from "./city";
import { b, sign } from "../core/scene";
import { home } from "./myHouse";
import { track } from "./raceTrack";
import { lamp, tree, bench, ramp } from "./props";
import { house, shop, tower } from "./buildings";
export function town() {
  b(grass, 0, -0.5, 0, 500, 1, 500);
  for (let i = 0; i < 60; i++) {
    const a = i * 2.4,
      x = Math.sin(a),
      z = Math.cos(a);
    b(
      i % 2 ? 0x6199ab : 0x739aa8,
      x * 375,
      0,
      z * 375,
      105,
      70 + (i % 7) * 12,
      105,
      "cone",
    );
    b(0xffffff, x * 165, 130 + (i % 6) * 5, z * 165, 26, 7, 14, "rock");
  }
  for (let z of [-30, 50, 130]) {
    b(0xc9ced3, 0, 0.003, z, 400, 0.01, 21);
    b(road, 0, 0.02, z, 500, 0.02, 14);
    for (let x = -180; x <= 180; x += 40) {
      lamp(x, z + 8);
      tree(x + 5, z + 12, x / 40 + 5);
    }
  }
  for (let x of [-150, -60, 60, 150]) {
    b(0x535967, x, 0.032, 65, 14, 0.01, 270);
    for (let s of [-1, 1]) b(0xc9ced3, x + 8.5 * s, 0.001, 65, 3, 0.005, 270);
    for (let i = -65; i < 200; i += 10)
      if ([-30, 50, 130].every((z) => Math.abs(i - z) > 8))
        b(0xffefac, x, 0.045, i, 0.18, 0.01, 4);
    for (let z of [-30, 50, 130]) {
      for (let j = -5; j <= 5; j += 2)
        b(0xffffff, x + j, 0.054, z + 6, 1, 0.01, 2.6);
      b(0x404459, x + 8, 1.6, z + 8, 0.12, 3.2, 0.12);
      sign("STOP", x + 8, 3, z + 8, 1.6, 0.8, "#ce342e");
    }
  }
  for (let i = 0; i < 5; i++) {
    shop(-42 + 21 * i, 29, i);
    tower(-44 + i * 22, -6, 16 + (i % 3) * 9);
    bench(-42 + 21 * i, 40);
  }
  for (let i = 0; i < 3; i++)
    for (let j of [0, 1, 2]) {
      house(-130 + i * 25, 1 + j * 77, i + j);
      tree(-122 + i * 25, 1 + j * 77, i + j);
      house(80 + i * 25, 160, i + j);
    }
  for (let i = 0; i < 6; i++)
    tower(83 + (i % 3) * 23, Math.floor(i / 3) * 26, 15 + i * 3);
  b(0xffdda2, -105, 0.035, 104, 68, 0.02, 4);
  b(0xffdda2, -105, 0.035, 104, 4, 0.02, 38);
  for (let i = -3; i <= 3; i++) {
    tree(-105 + i * 9, 115, i);
    tree(-105 + i * 9, 94, i);
    bench(-105 + i * 9, 108);
  }
  b(0xffffff, -105, 0.45, 104, 10, 0.9, 10, "round");
  b(0x33caff, -105, 0.92, 104, 9, 0.1, 9, "round");
  b(0xe0ebec, -105, 2, 104, 1, 4, 1, "round");
  b(0x46dfff, -105, 4, 104, 3, 0.5, 3, "round");
  for (let x of [82, 105, 128]) ramp(x, 91, x === 105 ? 6 : 4);
  ramp(0, 45, 6);
  ramp(42, 45, 6);
  for (let i = 0; i < 95; i++) {
    tree(-190 + i * 4, 239, i);
    if (i > 29) tree(i % 2 ? 190 : -190, -188 + i * 4, i);
  }
  sign("F1   ↑", -49, 3, -51, 6, 2);
  b(0x30475a, -49, 1, -51, 0.2, 3, 0.2);
  city();
  home();
  track();
}
