import { MeshStandardMaterial } from "three";
import { b, sign } from "../core/scene";
import { solid } from "../systems/collision";
import { tree, bench } from "./props";
export function home() {
  const rail = new MeshStandardMaterial({
    color: 0x6defff,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  b(0x939499, 0, 0.045, 115, 25, 0.08, 16);
  for (let i = -10; i <= 10; i += 5) b(0xffffff, i, 0.092, 113, 0.1, 0.01, 6);
  b(0xfff5ed, -2, 4.41, 106, 17, 0.28, 3.8);
  b(rail, -2, 5.12, 107.85, 17, 1.21, 0.08);
  b(0x1f3045, -2, 5.75, 107.85, 17, 0.085, 0.13);
  for (let x = -10; x < 7; x += 2)
    b(0x243448, x, 5.12, 107.85, 0.07, 1.25, 0.07);
  const white = 0xfff8e6,
    wood = 0xc67947,
    glass = 0x286181;
  b(0xc4cbd0, -2, 0.018, 113, 18, 0.036, 22);
  solid(0x314156, 0, 2, 97, 22, 4, 12);
  solid(white, 6, 2, 105, 10, 4, 4);
  for (let x of [-10, 0.6]) solid(white, x, 2, 105, 0.6, 4, 4);
  b(wood, -4.6, 2, 103.1, 10, 3.95, 0.2);
  for (let i = 0; i < 10; i++)
    b(0x904725, -4.6, i * 0.39, 103.23, 10, 0.04, 0.1);
  b(white, 0, 4.15, 100, 23, 0.5, 16);
  b(wood, 4, 2, 107.1, 2.2, 4, 0.25);
  b(0xffdf86, 4.8, 2, 107.3, 0.09, 0.95, 0.1);
  b(glass, 8, 2, 107.1, 4, 2.9, 0.22);
  solid(white, -2, 6.3, 99, 18, 4, 12);
  b(glass, -2, 6.2, 105.1, 16, 3, 0.2);
  for (let i = -10; i <= 6; i += 2) b(0x263648, i, 6.2, 105.25, 0.14, 3, 0.15);
  for (let i = -10; i < -6; i += 0.48) b(wood, i, 6.2, 105.5, 0.29, 4, 0.5);
  b(0x263648, -2, 8.42, 99, 19, 0.3, 14);
  b(white, 9, 5.8, 103, 4, 3, 5);
  sign("MY HOUSE", 8.8, 5.85, 105.64, 4.9, 1.38, "#137875");
  b(0xf4dcc1, 0, 0.025, 82, 24, 0.05, 15);
  b(0x20cced, -2, 0.06, 82, 15, 0.04, 10);
  for (let s of [-1, 1]) {
    bench(9, 82 + s * 3);
    tree(s * 14, 107, s);
    tree(s * 14, 82);
  }
  for (let x of [9, 11, 13, 15])
    b(0x4caa64, x, 0.7, 111, 2.4, 1.6, 2.4, "rock");
}
