import { proxy } from "./core/detail";
import { fly, approach } from "./entities/flight";
import { shots, effects } from "./systems/stunts";
import "./style.css";
import { scene, renderer, lighting, batch } from "./core/scene";
import { camera, follow, yaw, align } from "./core/camera";
import { input, keys } from "./core/input";
import { sound, engine } from "./core/audio";
import { town } from "./world/town";
import { person, walk } from "./entities/player";
import { vehicle, cars } from "./entities/vehicleFactory";
import { drive, reset } from "./entities/vehicleController";
import { race, cruise } from "./entities/aiRacers";
import { pedestrians } from "./entities/npcSystem";
import { scatter, collect } from "./systems/collectibles";
import { lap } from "./systems/lapTimer";
import { blocks, inside } from "./systems/collision";
import { hud, menu } from "./ui/hud";

town();
batch();
scatter();
const p = person(),
  people = pedestrians();
p.position.set(0, 0, 117);
vehicle("Bavaria M5-R Competition", -7.5, 113.6, Math.PI - 0.18, 0x2268ed);
vehicle("Apex Chiron-X", -2.5, 113.6, Math.PI - 0.09, 0xff4419);
vehicle("Imperial Ghost-V12", 2.5, 113, Math.PI + 0.13, 0x283352);
vehicle("Bavaria RR-1000 Superbike", 7.5, 114, Math.PI + 0.46, 0x16bddd);
vehicle("GopiAirlines", -161, -213, -Math.PI / 2, 0xffffff);
vehicle("Bullet-350 Cruiser", -99, 111, 1, 0x21735b);
vehicle("Bullet-350 Cruiser", -39, -40, 2, 0x953221);
vehicle("Street 850", 86, 74, 0, 0xf85b14);
vehicle("Summit SUV", 29, -38, 1.3, 0xe1daca);
vehicle("Vortex Muscle", -21, 40, -1.5, 0xfab119);
vehicle("Street 850", 18, 143, -2, 0xe5fb26);

vehicle("City Sedan", 27, 45, Math.PI / 2, 0x3585ff);
vehicle("City Sedan", -67, 112, 0, 0x9749f3);
vehicle("F1 Car", -10, -93, -Math.PI / 2, 0xffbc16);
const traffic = [
  vehicle("City Sedan", -147, 20, Math.PI, 0x12c6a9),
  vehicle("City Sedan", 153, 70, Math.PI, 0xff9427),
];
traffic[0].route = [
  [-147, 127],
  [147, 127],
  [147, -27],
  [-147, -27],
];
traffic[1].route = [
  [153, 133],
  [-153, 133],
  [-153, -33],
  [153, -33],
];
traffic.forEach((v) => (v.next = 0));
const racers = [
  vehicle("F1 Car", -55, -90, -Math.PI / 2, 0xf52b55),
  vehicle("F1 Car", 55, -96, -Math.PI / 2, 0x03cfce),
];
racers.forEach((v, i) => {
  v.ai = true;
  v.s = i ? 155 : 45;
});
for (const car of cars) if (!car.jet) car.detail = proxy(car);
let active = null,
  paused = false,
  mode = 0,
  t = 0;
function nearest() {
  return cars
    .filter((v) => v.position.distanceTo(p.position) < (v.jet ? 12 : 4.6))
    .sort(
      (a, b) =>
        a.position.distanceToSquared(p.position) -
        b.position.distanceToSquared(p.position),
    )[0];
}
function interact() {
  if (active) {
    const v = active;
    if (v.jet && (v.position.y > 0.02 || v.path)) return;
    v.throttle = v.cool = v.pop = v.boost = 0;
    v.body.position.y = 0;
    v.body.rotation.set(0, 0, 0);
    scene.attach(p);
    p.scale.setScalar(1);
    p.rotation.order = "YXZ";
    p.rotation.y = v.rotation.y;
    for (const n of [1, -1, 0]) {
      p.position.copy(v.position);
      p.position.x += Math.cos(v.rotation.y) * 2.4 * n;
      p.position.z -= Math.sin(v.rotation.y) * 2.4 * n;
      if (
        Math.max(Math.abs(p.position.x), Math.abs(p.position.z)) < 248.6 &&
        !blocks.some((a) => inside(p.position, a, 0.4) && a.top > p.position.y)
      )
        break;
    }
    if (racers.includes(v)) {
      v.ai = true;
      v.vy = 0;
      v.body.rotation.set(0, 0, 0);
    }
    v.speed = 0;
    p.visible = true;
    p.rotation.x = p.rotation.z = 0;
    p.walk(0);
    p.vy = 0;
    active = null;
  } else {
    active = nearest();
    if (!active) return;
    active.route = null;
    active.ai = false;
    active.heading = active.rotation.y;
    p.visible = !active.jet && !active.f;
    if (p.visible) {
      active.body.add(p);
      p.position.set(
        active.bike ? 0 : -0.42,
        active.bike ? 0.165 : 0.01,
        active.bike ? 0.32 : 0.25,
      );
      p.rotation.set(active.bike ? 0.23 : 0, 0, 0, "YXZ");
      p.scale.setScalar(active.bike ? 1 : 0.71);
      p.ride();
    }
    align(active.rotation.y);
  }
}
input((code) => {
  if (["Escape", "Slash", "Pause"].includes(code)) {
    paused = code === "Pause" || !paused;
    menu(paused, code === "Slash");
    engine(null);
    return;
  }
  if (paused && code.startsWith("Digit") && !active) {
    paused = false;
    menu(false, false);
  }
  if (paused) return;
  if (code.startsWith("Digit") && !active) {
    const dest = {
      Digit1: [0, 117, -0.12],
      Digit2: [-156, -204, 0.38],
      Digit3: [-10, -89, 0],
      Digit4: [0, 221, 0, -0.39],
      Digit5: [-37, -37, 0],
      Digit6: [7.5, 117, 0],
      Digit7: [-99, 114, 0],
    }[code];
    if (dest) {
      p.position.set(dest[0], 0, dest[1]);
      p.vy = 0;
      p.rotation.y = dest[2];
      align(dest[2], dest[3] ?? 0.14);
    }
  }
  if (code === "KeyQ" && active?.bike) shots(active);
  if (code === "KeyG" && active?.jet) approach(active);
  if (code === "KeyE") interact();
  if (code === "KeyT") {
    mode = (mode + 1) % 3;
    cars.forEach((v) => (v.manual = null));
  }
  if (code === "KeyM") document.body.classList.toggle("mobile");
  if (code === "Space" && !active && !p.vy) {
    p.vy = 9;
    sound("jump");
  }
  if (code === "KeyH" && active) sound("horn");
  if (code === "KeyL" && active) active.manual = !active.light.visible;
  if (code === "KeyR") {
    if (active) {
      reset(active);
      align(active.rotation.y);
      lap(null, 0);
    } else {
      p.position.set(0, 0, 117);
      p.vy = 0;
      align(-0.12);
    }
  }
});
function step(dt) {
  if (active) {
    if (active.jet) fly(active, keys, dt);
    else {
      drive(active, keys, dt);
      if (p.visible) {
        const steer = Number(!!keys.KeyA) - Number(!!keys.KeyD);
        p.rotation.z += (-steer * 0.105 - p.rotation.z) * dt * 7;
        p.rotation.x +=
          ((active.bike
            ? 0.23 + 0.14 * Math.min(1, Math.abs(active.speed) / 45)
            : 0.025) -
            p.rotation.x) *
          dt *
          6;
      }
    }
  } else walk(p, keys, yaw, dt);
  people(dt, (active || p).position);
  traffic.forEach((v) => cruise(v, dt));
  race(racers[0], 37, 3, dt);
  race(racers[1], 41, -3, dt);
  lap(active, dt);
  t += dt;
}
let last = performance.now(),
  ui = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (paused) return;
  for (let left = dt; left > 0; left -= 1 / 90) step(Math.min(left, 1 / 90));
  const o = active || p;
  for (const v of cars) {
    v.detail?.(o.position);
    v.light.visible = (v.manual ?? mode === 2) && v === active;
    v.lens.emissiveIntensity +=
      (((v.manual ?? mode === 2) ? 2 : 0) - v.lens.emissiveIntensity) * dt * 6;
  }
  engine(active);
  lighting(o.position, mode, dt);
  effects(active, t);
  collect(o.position, t);
  follow(o, dt);
  if (now >= ui) {
    hud(o.position, active, nearest(), mode);
    ui = now + 70;
  }
  renderer.render(scene, camera);
}
requestAnimationFrame(frame);
