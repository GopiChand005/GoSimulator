import * as T from "three";
export function texture(w, h, draw, x = 1, y = 1) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.repeat.set(x, y);
  t.anisotropy = 4;
  return t;
}
function grain(color, n) {
  return (g, w, h) => {
    g.fillStyle = color;
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < n; i++) {
      g.fillStyle = i % 2 ? "#ffffff15" : "#13262a17";
      g.fillRect(
        Math.random() * w,
        Math.random() * h,
        Math.random() * 5 + 1,
        2,
      );
    }
  };
}
export const grass = new T.MeshStandardMaterial({
  map: texture(512, 512, grain("#88bb65", 19000), 32, 32),
});
export const road = new T.MeshStandardMaterial({
  map: texture(
    512,
    512,
    (g, w, h) => {
      grain("#454957", 23000)(g, w, h);
      g.fillStyle = "#ede6d3";
      for (let i of [14, 492]) g.fillRect(0, i, 512, 5);
      g.fillStyle = "#f2ca72";
      g.fillRect(90, 253, 260, 6);
    },
    36,
    1,
  ),
});
const panes = texture(
  256,
  256,
  (g) => {
    g.fillStyle = "#182f49";
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++) {
        g.fillStyle = ["#58839c", "#79a9bb", "#385473", "#7db2c9"][
          (i * j + i + j) % 4
        ];
        g.fillRect(i * 64 + 2, j * 64 + 3, 60, 54);
      }
  },
  2,
  3,
);
export const windows = new T.MeshStandardMaterial({
  map: panes,
  emissiveMap: panes,
  emissive: 0xffcd82,
  emissiveIntensity: 0,
});
export function label(str, bg = "#09233c", ink = "white") {
  return new T.MeshBasicMaterial({
    map: texture(1024, 144, (g) => {
      g.fillStyle = bg;
      g.fillRect(0, 0, 1024, 144);
      g.fillStyle = ink;
      g.font = "900 110px Arial";
      g.textAlign = "center";
      g.fillText(str, 512, 110, 980);
    }),
  });
}
