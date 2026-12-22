import { texture, windows } from "./surfaces";
import * as T from "three";
export const scene = new T.Scene(),
  world = new T.Group(),
  renderer = new T.WebGLRenderer({ antialias: true });
document.body.append(renderer.domElement);
scene.add(world);
renderer.toneMapping = T.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.93;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
const sky = new T.HemisphereLight(0xfffaff, 0xffdeb0, 2),
  sun = new T.DirectionalLight(0xfff2da, 2);
scene.add(sky, sun, sun.target);
sun.castShadow = true;
sun.shadow.mapSize.set(1536, 1536);
Object.assign(sun.shadow.camera, {
  left: -48,
  right: 48,
  top: 48,
  bottom: -48,
  near: 1,
  far: 180,
});
sun.shadow.normalBias = 0.055;
sun.shadow.bias = -0.00025;
const pools = Array.from({ length: 3 }, () => {
  const light = new T.PointLight(0xffdd8d, 0, 16, 1.5);
  scene.add(light);
  return light;
});
const env = texture(512, 256, (g) => {
  const grad = g.createLinearGradient(0, 0, 0, 256);
  ["#5297cf", "#fff", "#9ed6fa", "#ffffff", "#516171", "#bbaa88"].forEach(
    (c, i) => grad.addColorStop([0, 0.29, 0.46, 0.5, 0.53, 1][i], c),
  );
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 256);
  g.fillStyle = "#ffffff";
  g.fillRect(45, 65, 154, 23);
  g.fillRect(320, 96, 84, 14);
});
env.mapping = T.EquirectangularReflectionMapping;
scene.environment = env;
const skies = [0x77ccff, 0xff9d73, 0x101c3b].map((c) => new T.Color(c)),
  suns = [0xfff1da, 0xff8555, 0xb0c8ff].map((c) => new T.Color(c));
let darkness = 0,
  height = 65;
export function lighting(p, mode, dt) {
  const f = 1 - Math.exp(-dt * 2.3);
  darkness += ((mode === 2 ? 1 : 0) - darkness) * f;
  scene.background.lerp(skies[mode], f);
  scene.fog.color.copy(scene.background);
  scene.environmentIntensity = 0.72 - 0.51 * darkness;
  sky.intensity += ([1.35, 1.03, 0.36][mode] - sky.intensity) * f;
  sun.intensity += ([2.2, 1.6, 0.42][mode] - sun.intensity) * f;
  sun.color.lerp(suns[mode], f);
  sun.target.position.set(p.x, 0, p.z);
  height += ((mode === 1 ? 22 : 65) - height) * f;
  sun.position.set(p.x + 42, height, p.z + 31);
  lamps.emissiveIntensity = darkness * 2;
  windows.emissiveIntensity = darkness * 3.4;
  const nearestZ = [-22, 58, 138].sort(
    (a, b) => Math.abs(a - p.z) - Math.abs(b - p.z),
  )[0];
  pools.forEach((light, i) => {
    light.position.set(
      -178.2 +
        40 * Math.min(9, Math.max(0, Math.round((p.x + 178.2) / 40) + i - 1)),
      5,
      nearestZ,
    );
    light.intensity = 37 * darkness;
  });
}
scene.background = skies[0].clone();
scene.fog = new T.FogExp2(0, 0.0048);
const geo = {
  capsule: new T.CapsuleGeometry(0.5, 1, 4, 10),
  tapered: new T.CylinderGeometry(0.5, 0.35, 1, 10),
  box: new T.BoxGeometry(),
  round: new T.CylinderGeometry(0.5, 0.5, 1, 12),
  cone: new T.ConeGeometry(0.5, 1, 7),
  rock: new T.DodecahedronGeometry(0.5),
  ball: new T.SphereGeometry(0.5, 10, 7),
};
const mats = new Map();
export const lamps = new T.MeshStandardMaterial({
  color: 0xfff1bc,
  emissive: 0xffcb66,
});
export function shape(parent, c, x, y, z, w, h, d, k = "box") {
  if (!mats.has(c))
    mats.set(
      c,
      c.isMaterial
        ? c
        : new T.MeshStandardMaterial({ color: c, flatShading: true }),
    );
  const m = new T.Mesh(geo[k], mats.get(c));
  m.scale.set(w, h, d);
  m.position.set(x, y, z);
  m.receiveShadow = true;
  m.castShadow = h > 0.08;
  parent.add(m);
  return m;
}
export const b = (...args) => shape(world, ...args);
export function batch() {
  world.updateMatrixWorld();
  const sets = new Map(),
    paint = new T.MeshStandardMaterial({ flatShading: true });
  for (const m of world.children) {
    const key = [
      m.geometry.id,
      m.material.transparent || m.material === lamps || m.material.map
        ? m.material.id
        : 0,
      m.castShadow,
      Math.floor(m.position.x / 120),
      Math.floor(m.position.z / 120),
    ].join();
    if (!sets.has(key)) sets.set(key, []);
    sets.get(key).push(m);
  }
  for (const a of sets.values()) {
    if (a.length < 2) continue;
    const f = a[0],
      mesh = new T.InstancedMesh(
        f.geometry,
        f.material === lamps || f.material.map ? f.material : paint,
        a.length,
      );
    mesh.castShadow = f.castShadow;
    mesh.receiveShadow = true;
    a.forEach((m, i) => {
      mesh.setMatrixAt(i, m.matrix);
      if (mesh.material === paint) mesh.setColorAt(i, m.material.color);
      world.remove(m);
    });
    world.add(mesh);
  }
}
export function sign(label, x, y, z, w, h, color = "#132942") {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 512, 128);
  ctx.fillStyle = "white";
  ctx.font = "900 84px Arial";
  ctx.textAlign = "center";
  ctx.fillText(label, 256, 94, 480);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  b(new T.MeshBasicMaterial({ map }), x, y, z, w, h, 0.12);
}
