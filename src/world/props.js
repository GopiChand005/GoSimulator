import { b, lamps } from "../core/scene";
import { ramps, pads } from "../systems/collision";
export function tree(x, z, i = 0) {
  b(0x89553d, x, 1.6, z, 0.59, 3.2, 0.59, "round");
  for (let n = 0; n < 2; n++)
    b(
      [0x26966b, 0x65bf52, 0x39ad74][Math.floor(Math.abs(i + n)) % 3],
      x,
      3.7 + n * 1.55,
      z,
      4 - n,
      4,
      4 - n,
      i % 2 ? "rock" : "cone",
    );
}
export function lamp(x, z) {
  b(0x34435b, x, 2.7, z, 0.18, 5.4, 0.18);
  b(0x34435b, x + 1, 5.4, z, 2.2, 0.2, 0.32);
  b(lamps, x + 1.8, 5.22, z, 0.95, 0.24, 0.5);
}
export function bench(x, z) {
  for (let i of [-1, 1]) b(0x32435b, x + i, 0.35, z, 0.16, 0.7, 0.7);
  b(0xbf7345, x, 0.72, z, 2.8, 0.15, 0.85);
  b(0xbf7345, x, 1.12, z - 0.4, 2.8, 0.72, 0.15);
}
export function ramp(x, z, h = 4) {
  ramps.push({ x, z, h, w: 4, d: 6 });
  for (let i of [-1, 0, 1])
    b(
      i ? 0xff963a : 0x404960,
      x + i * 3.85,
      h / 2 - 0.1,
      z,
      i ? 0.3 : 7.5,
      0.2,
      Math.hypot(12, h),
    ).rotation.x = Math.atan(h / 12);
  for (let i = 0; i < 6; i++)
    b(
      0x384158,
      x,
      ((i + 0.5) * h) / 12,
      z + 5 - 2 * i,
      7.9,
      ((i + 0.5) * h) / 6,
      2,
    );
  pad(x, z + 13);
}
export function pad(x, z) {
  pads.push({ x, z, w: 3, d: 3 });
  b(0x00cbbc, x, 0.065, z, 6, 0.04, 6);
  for (let j of [-1, 1])
    for (let i of [-1, 1])
      b(0xffffff, x + i, 0.1, z + j, 2.5, 0.03, 0.48).rotation.y = -i * 0.55;
}
