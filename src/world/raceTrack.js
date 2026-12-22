import { b, sign, lamps } from "../core/scene";
import { pad, ramp } from "./props";
export const length = 400 + 80 * Math.PI;
export function point(s, offset = 0) {
  s = (s + length) % length;
  let a = 0,
    x,
    z,
    r = 40 + offset;
  if (s < 200) {
    x = s - 100;
    z = r;
  } else if (s < length / 2) {
    a = (s - 200) / 40;
    x = 100 + r * Math.sin(a);
    z = r * Math.cos(a);
  } else if (s < length / 2 + 200) {
    x = 100 - (s - length / 2);
    z = -r;
    a = Math.PI;
  } else {
    a = Math.PI + (s - length / 2 - 200) / 40;
    x = -100 + r * Math.sin(a);
    z = r * Math.cos(a);
  }
  return { x, z: z - 133, a: -Math.PI / 2 + a };
}
export const onTrack = (p) =>
  Math.abs(Math.hypot(Math.max(0, Math.abs(p.x) - 100), p.z + 133) - 40) < 9;
export function track() {
  for (let i = 0; i < 326; i++) {
    let s = (i * length) / 326;
    for (let lane of [-8, 0, 8]) {
      const { x, z, a } = point(s, lane);
      b(
        lane ? (i % 2 ? 0xffffff : 0xe53940) : 0x34394a,
        x,
        lane ? 0.074 : 0.035,
        z,
        lane ? 1 : 16,
        0.05,
        lane ? 2.44 : 2.6,
      ).rotation.y = a;
    }
  }
  for (let i = -8; i < 8; i++)
    for (let j = 0; j < 2; j++)
      b((i + j) % 2 ? 0xffffff : 0x151722, j, 0.082, -93 + i + 0.5, 1, 0.02, 1);
  for (let z of [-102, -84]) b(0x263349, 0, 4, z, 0.68, 8, 0.68);
  b(0x263349, 0, 8, -93, 0.85, 2, 19);
  for (let i = -2; i <= 2; i++)
    b(0x22ff78, -0.5, 8, -93 + i * 2, 1, 1.1, 1.1, "ball");
  for (let i = 0; i < 8; i++) {
    b(0x34455d, 46, i * 0.52, -82 + i, 45, 0.6, 1.1);
    for (let j = 0; j < 26; j++)
      b(
        (j + i) % 3 ? 0xe44343 : 0xffffff,
        25 + j * 1.65,
        i * 0.52 + 0.5,
        -82 + i,
        1.45,
        0.56,
        0.7,
      );
  }
  b(0xe6f2fd, 46, 8, -78, 46, 0.4, 10);
  for (let x of [25, 67]) b(0x263349, x, 4, -74, 0.3, 8, 0.3);
  b(0x56576b, -37, 0.02, -107, 90, 0.04, 11);
  b(0x242f46, -40, 2, -119, 60, 4, 8);
  for (let i = -69; i <= -9; i += 10) b(0xe14338, i, 2, -113, 0.8, 4, 6);
  b(0xffffff, -39, 4.2, -116, 62, 0.5, 14);
  sign("GO  /  PIT LANE", -40, 5, -108, 14, 2);
  ramp(159, -105);
  pad(-118, -80);
  pad(68, -93);
}
