import * as T from "three";
import { scene, shape } from "../core/scene";
import { label } from "../core/surfaces";
export const cars = [];
const dark = 0x121b2b,
  white = 0xfff9ed,
  chrome = new T.MeshStandardMaterial({
    color: 0xebf6ff,
    metalness: 0.88,
    roughness: 0.19,
  }),
  glass = new T.MeshStandardMaterial({
    color: 0x1a314e,
    metalness: 0.9,
    roughness: 0.1,
    envMapIntensity: 0.32,
  });
const red = new T.MeshStandardMaterial({ color: 0xff1536, emissive: 0xf61025 });
const tire = new T.TorusGeometry(0.322, 0.101, 8, 24);
function profile(parent, mat, points, width, bevel = 0.06) {
  const path = new T.Shape(points.map(([x, y]) => new T.Vector2(x, y)));
  const geo = new T.ExtrudeGeometry(path, {
    depth: width,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 3,
  });
  geo.translate(0, 0, -width / 2);
  geo.rotateY(-Math.PI / 2);
  const m = new T.Mesh(geo, mat);
  parent.add(m);
  m.castShadow = m.receiveShadow = true;
  return m;
}
export function vehicle(type, x, z, yaw, color) {
  const v = new T.Group(),
    body = new T.Group(),
    wheels = [];
  const retro = type.includes("Bullet"),
    bike = retro || /RR-1000|Street/.test(type),
    f = type === "F1 Car",
    jet = type === "GopiAirlines",
    hyper = type.includes("Apex"),
    lux = type.includes("Imperial"),
    m5 = type.includes("M5"),
    suv = type.includes("SUV"),
    muscle = type.includes("Muscle");
  const paint = new T.MeshStandardMaterial({
      color,
      metalness: 0.65,
      roughness: 0.25,
    }),
    lens = new T.MeshStandardMaterial({ color: white, emissive: 0xc0faff });
  const part = (...a) => shape(body, ...a);
  scene.add(v);
  v.add(body);
  v.position.set(x, 0, z);
  v.rotation.y = yaw;
  const length = lux ? 2.82 : hyper ? 2.42 : 2.37,
    axle = bike ? 0.88 : lux ? 1.83 : f ? 1.7 : 1.51;
  const light = new T.SpotLight(0xffe9b1, 145, 39, 0.53, 0.55, 1.36);
  light.position.set(0, 1.2, bike ? -1.25 : -length - 0.1);
  light.target.position.set(0, 0, -15);
  v.add(light, light.target);
  Object.assign(v, {
    type,
    body,
    wheels,
    bike,
    retro,
    jet,
    f,
    hyper,
    lux,
    m5,
    light,
    lens,
    speed: 0,
    spawn: [x, z, yaw],
    max: jet
      ? 66
      : f
        ? 80
        : hyper
          ? 101
          : retro
            ? 34
            : bike
              ? 68
              : m5
                ? 67
                : lux
                  ? 53
                  : suv
                    ? 39
                    : muscle
                      ? 59
                      : 41,
  });
  cars.push(v);
  if (jet) {
    airliner(part, body, wheels);
    return v;
  }
  for (let s of [-1, 1])
    for (let side of bike ? [0] : [-1, 1]) {
      const w = new T.Group();
      body.add(w);
      w.position.set(side * (f ? 1.1 : 0.986), 0.44, s * axle);
      wheels.push(w);
      const ring = new T.Mesh(
        tire,
        new T.MeshStandardMaterial({ color: 0x11151c, roughness: 0.83 }),
      );
      ring.rotation.y = Math.PI / 2;
      ring.scale.z = f ? 2.6 : bike ? 1.1 : 1.75;
      ring.castShadow = true;
      w.add(ring);
      const width = bike ? 0.11 : f ? 0.45 : 0.32;
      for (let [diam, d, c] of [
        [0.51, width, dark],
        [0.17, width + 0.045, chrome],
        [0.08, width + 0.075, paint],
      ])
        shape(w, c, 0, 0, 0, diam, d, diam, "round").rotation.z = Math.PI / 2;
      for (let j = 0; j < 4; j++)
        shape(
          w,
          retro ? chrome : 0x8896a9,
          0,
          0,
          0,
          width + 0.02,
          0.5,
          0.036,
        ).rotation.x = (j * Math.PI) / 4;
    }
  if (bike) {
    profile(
      body,
      paint,
      [
        [-0.67, 0.57],
        [-0.48, 1.05],
        [0.02, 0.98],
        [0.72, 1.11],
        [0.8, 1],
        [0.23, 0.73],
        [0.18, 0.38],
        [-0.46, 0.35],
      ],
      0.32,
    );
    part(dark, 0, 0.59, 0, 0.55, 0.58, 0.56, "round").rotation.z = Math.PI / 2;
    part(paint, 0, 1.055, -0.36, 0.65, 0.52, 0.94, "ball").rotation.x = -0.15;
    part(dark, 0, 1.006, 0.27, 0.54, 0.19, 1, "ball");
    for (let s of [-1, 1]) {
      part(
        chrome,
        s * 0.164,
        0.853,
        -0.78,
        0.065,
        1.09,
        0.065,
        "round",
      ).rotation.x = 0.23;
      part(
        chrome,
        s * 0.264,
        0.47,
        0.51,
        0.145,
        0.9,
        0.145,
        "round",
      ).rotation.x = 1.28;
      part(dark, s * 0.152, 0.46, 0.56, 0.07, 0.79, 0.09).rotation.x = 1.6;
    }
    part(dark, 0, 1.36, -0.67, 1.04, 0.068, 0.07);
    if (retro) {
      part(chrome, 0, 1.29, -0.86, 0.456, 0.28, 0.456, "round").rotation.x =
        Math.PI / 2;
      part(lens, 0, 1.29, -1.02, 0.38, 0.075, 0.38, "round").rotation.x =
        Math.PI / 2;
    } else {
      part(paint, 0, 1.17, -0.88, 0.57, 0.44, 0.62, "ball");
      part(glass, 0, 1.39, -0.84, 0.51, 0.47, 0.13, "ball").rotation.x = 0.5;
      for (let s of [-1, 1])
        part(
          lens,
          s * 0.131,
          1.19,
          -1.143,
          s > 0 ? 0.22 : 0.155,
          s > 0 ? 0.095 : 0.17,
          0.08,
          "ball",
        ).rotation.z = 0.24 * s;
    }
    part(red, 0, 1.046, 0.82, 0.39, 0.084, 0.1);
  } else if (f) {
    profile(
      body,
      paint,
      [
        [-2.35, 0.34],
        [-2.28, 0.53],
        [-0.36, 0.96],
        [0.4, 0.88],
        [0.81, 1.42],
        [1.66, 0.81],
        [2, 0.33],
      ],
      0.52,
    );
    part(dark, 0, 0.29, 0, 1.84, 0.14, 3.92);
    part(paint, 0, 0.61, 0.32, 1.87, 0.68, 2.52, "ball");
    part(dark, 0, 0.97, -0.06, 0.68, 0.26, 1.09, "ball");
    part(white, 0, 1.14, -0.12, 0.53, 0.55, 0.56, "ball");
    part(glass, 0, 1.16, -0.29, 0.53, 0.21, 0.29, "ball");
    for (let s of [-1, 1]) {
      part(paint, 0, 0.4 + s * 0.1, -2.24, 2.31, 0.078, 0.5);
      part(dark, s * 1.09, 1.24, 1.91, 0.09, 0.5, 0.57);
    }
    part(dark, 0, 0.88, 1.88, 0.2, 1, 0.22);
    part(paint, 0, 1.4, 1.9, 2.23, 0.16, 0.53);
    part(red, 0, 0.62, 2, 0.25, 0.2, 0.1);
  } else {
    const L = length,
      h = hyper ? 0.83 : suv ? 1.32 : lux ? 1.14 : 1.018,
      roof = h + (hyper ? 0.45 : suv ? 0.76 : 0.62);
    // Trace the lower edge around the two wheel openings before closing the silhouette.
    const outline = [[-L, 0.39]];
    for (let c of [-axle, axle])
      for (let j = 0; j <= 12; j++)
        outline.push([
          c - 0.528 * Math.cos((j * Math.PI) / 12),
          0.38 + 0.53 * Math.sin((j * Math.PI) / 12),
        ]);
    outline.push(
      [L, 0.39],
      [L, h - 0.18],
      [L - 0.27, h],
      [0.75, h + 0.035],
      [-1.51, h],
      [-L, hyper ? 0.556 : h - 0.165],
    );
    profile(body, paint, outline, 2.02, 0.05);
    profile(
      body,
      glass,
      [
        [-1.36, h - 0.01],
        [-0.54, roof],
        [suv ? 1.68 : lux ? 1.14 : 0.71, roof],
        [suv ? 1.93 : 1.64, h],
      ],
      1.72,
      0.067,
    );
    profile(
      body,
      hyper ? glass : lux ? chrome : paint,
      [
        [-0.57, roof],
        [suv ? 1.68 : lux ? 1.1 : 0.74, roof],
        [suv ? 1.66 : lux ? 1.09 : 0.74, roof + 0.05],
        [-0.51, roof + 0.05],
      ],
      1.63,
      0.035,
    );
    part(dark, 0, 0.315, 0, 1.96, 0.14, 2.13);
    part(dark, 0, 0.405, -L - 0.06, 1.92, 0.14, 0.07);
    for (let s of [-1, 1]) {
      part(paint, s * 1.04, h + 0.11, -0.82, 0.3, 0.13, 0.23, "ball");
      part(chrome, s * 1.072, 0.43, 0, 0.035, 0.057, 1.91);
      part(
        lens,
        s * 0.758,
        hyper ? 0.533 : h - 0.23,
        -L - 0.056,
        0.5,
        0.08,
        0.046,
      ).rotation.z = s * 0.074;
      part(red, s * 0.69, h - 0.26, L + 0.054, 0.64, 0.096, 0.045);
      if (!hyper)
        part(
          lux ? chrome : dark,
          s * 0.934,
          (h + roof) / 2,
          0.24,
          0.05,
          roof - h,
          0.1,
        );
      if (m5 || muscle)
        for (let j of [0.61, 0.806])
          part(
            chrome,
            j * s,
            0.339,
            L,
            0.146,
            0.235,
            0.146,
            "round",
          ).rotation.x = Math.PI / 2;
      if (hyper) {
        part(glass, s * 1.072, 0.69, 0.535, 0.074, 0.558, 0.81, "ball");
        const arc = new T.Mesh(
          new T.TorusGeometry(0.459, 0.041, 6, 25, 4.2),
          chrome,
        );
        arc.rotation.order = "YXZ";
        arc.rotation.y = Math.PI / 2;
        arc.rotation.z = 1.02;
        arc.position.set(s * 1.108, 0.895, 0.52);
        body.add(arc);
      }
    }
    if (hyper || muscle || m5)
      v.wing = part(dark, 0, h + 0.08, L - 0.157, 2, 0.083, 0.26);
    if (m5) {
      for (let s of [-1, 1]) {
        part(chrome, s * 0.253, 0.649, -L - 0.061, 0.48, 0.336, 0.083, "ball");
        part(dark, s * 0.253, 0.649, -L - 0.092, 0.415, 0.287, 0.08, "ball");
      }
      part(white, 0, 0.91, -L + 0.035, 0.17, 0.05, 0.17, "round");
      part(0x196ce2, 0, 0.94, -L + 0.035, 0.115, 0.02, 0.115, "round");
      part(label("M5"), 0.72, 0.887, L + 0.061, 0.33, 0.124, 0.024);
    } else {
      part(
        dark,
        0,
        hyper ? 0.447 : 0.684,
        -L - 0.055,
        lux ? 0.98 : 1.02,
        lux ? 0.68 : hyper ? 0.19 : 0.348,
        0.073,
      );
      if (lux) {
        for (let i = -6; i <= 6; i++)
          part(chrome, i * 0.072, 0.692, -L - 0.1, 0.032, 0.64, 0.045);
        part(chrome, 0, 1.21, -L + 0.19, 0.047, 0.29, 0.047, "round");
        for (let s of [-1, 1])
          part(
            chrome,
            0.048 * s,
            1.338,
            -L + 0.19,
            0.044,
            0.153,
            0.07,
            "ball",
          ).rotation.z = -s * 0.73;
        part(chrome, 0, h + 0.043, -1.98, 1.16, 0.06, 1.38);
      }
    }
    part(
      label("GO  •  01", "#fff5cf", "#183345"),
      0,
      0.58,
      L + 0.072,
      0.524,
      0.163,
      0.021,
    );
  }
  return v;
}
function airliner(part, body, wheels) {
  const blue = 0x1548a5,
    aqua = 0x12c6cf;
  part(white, 0, 2.66, 0, 3.51, 16, 3.51, "round").rotation.x = Math.PI / 2;
  part(white, 0, 2.66, -8, 3.5, 3.5, 6, "ball");
  part(white, 0, 2.86, 8, 3.48, 3.06, 8, "ball");
  part(glass, 0, 3.16, -10.22, 2.36, 0.66, 1.11, "ball");
  profile(
    body,
    new T.MeshStandardMaterial({ color: blue }),
    [
      [6, 3],
      [10, 7.44],
      [11.53, 7.5],
      [10.58, 3],
    ],
    0.3,
  );
  const logo = label("GopiAirlines", "#fff9ed", "#124898");
  for (let s of [-1, 1]) {
    const board = new T.Mesh(new T.PlaneGeometry(11.85, 1.18), logo);
    board.position.set(s * 1.781, 3.03, -0.59);
    board.rotation.y = (s * Math.PI) / 2;
    body.add(board);
    for (let j = -7; j <= 7; j++)
      part(blue, s * 1.704, 2.12, j, 0.15, 0.32, 0.245, "ball");
    part(aqua, s * 1.616, 1.976, 0, 0.12, 0.09, 15.97);
    part(white, s * 6.28, 2.06, 1.18, 13.11, 0.34, 3.46).rotation.y = -0.32 * s;
    part(blue, s * 12.43, 2.56, 3.21, 0.23, 1.49, 2).rotation.z = -s * 0.3;
    part(blue, s * 2.85, 3.5, 9.19, 6.17, 0.24, 1.73).rotation.y = -0.29 * s;
    part(blue, s * 4.6, 1.32, -1, 1.64, 3.34, 1.64, "round").rotation.x =
      Math.PI / 2;
    part(chrome, s * 4.6, 1.32, -2.67, 1.66, 0.22, 1.66, "round").rotation.x =
      Math.PI / 2;
    part(dark, s * 4.6, 1.32, -2.82, 1.36, 0.16, 1.36, "round").rotation.x =
      Math.PI / 2;
  }
  for (let x of [-1.97, 0, 1.97]) {
    const z = x ? 2 : -7;
    part(chrome, x, 1, z, 0.16, 1.64, 0.16, "round");
    const w = new T.Group();
    w.position.set(x, 0.43, z);
    body.add(w);
    wheels.push(w);
    shape(w, dark, 0, 0, 0, 0.84, 0.55, 0.84, "round").rotation.z = Math.PI / 2;
  }
}
