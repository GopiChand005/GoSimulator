import { b, sign } from "../core/scene";
import { solid } from "../systems/collision";
const colors = [0xff8064, 0x28b9ae, 0xffbf43, 0x9987ef, 0x459be6];
export function shop(x, z, i) {
  const c = colors[i % 5];
  solid(c, x, 3, z, 17, 6, 14);
  b(0xfffaee, x, 6, z, 18, 0.48, 15);
  b(0x234c67, x, 2, z + 7.06, 15, 3.8, 0.15);
  for (let n = -7; n <= 7; n++)
    b(n % 2 ? c : 0xffffff, x + n, 4, z + 7.8, 1, 0.26, 1.9).rotation.x = 0.22;
  for (let n of [-6, -1, 1, 6]) b(0xfffbef, x + n, 2, z + 7.2, 0.16, 4, 0.15);
  sign(
    ["MANGO", "CAFE", "BANK", "ARCADE", "MOTORS"][i % 5],
    x,
    5.1,
    z + 7.16,
    7,
    1.45,
  );
}
export function house(x, z, i) {
  solid(colors[i % 5], x, 2.3, z, 13, 4.6, 11);
  b(0x445371, x, 6, z, 20, 3.3, 18, "cone").rotation.y = 0.35;
  b(0x925539, x, 1.5, z + 5.6, 2, 3, 0.2);
  for (let j of [-4, 4]) {
    b(0xffffff, x + j, 2.5, z + 5.65, 3, 2.5, 0.25);
    b(0x326282, x + j, 2.5, z + 5.8, 2.6, 2.1, 0.1);
  }
  for (let j = -9; j <= 9; j++)
    if (Math.abs(j) > 1) b(0xfff4dd, x + j, 0.68, z + 10, 0.64, 1.36, 0.16);
  b(0xfff4dd, x, 0.72, z + 10, 19, 0.22, 0.12);
}
export function tower(x, z, h) {
  solid(0x386384, x, h / 2, z, 17, h, 16);
  for (let i = 3; i < h; i += 3) b(0x8abfd6, x, i, z, 17.2, 0.64, 16.2);
  for (let j = -8; j <= 8; j += 4) b(0xdce5ea, x + j, h / 2, z, 0.4, h, 16.4);
  b(0xe8eef2, x, h, z, 18, 0.8, 17);
}
