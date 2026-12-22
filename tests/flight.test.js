import test from "node:test";
import assert from "node:assert/strict";
import { Group } from "three";
import { fly, approach } from "../src/entities/flight.js";
function airplane() {
  const v = Object.assign(new Group(), {
    speed: 0,
    wheels: [],
    body: new Group(),
  });
  v.position.set(-161, 0, -213);
  v.rotation.y = -Math.PI / 2;
  return v;
}
function run(v, keys, seconds, hz = 90) {
  for (let i = 0; i < seconds * hz; i++) fly(v, keys, 1 / hz);
}
for (const fps of [30, 60, 90]) {
  test("Takeoff, bank, approach and stop at " + fps + " Hz", () => {
    const v = airplane();
    run(v, { KeyW: true }, 1, fps);
    assert.equal(v.position.y, 0);
    run(v, { ShiftLeft: true, KeyW: true }, 3, fps);
    assert(v.speed > 23 && v.position.y > 2);
    run(v, { KeyD: true }, 1, fps);
    assert(v.rotation.y < -Math.PI / 2);
    approach(v);
    run(v, {}, 25, fps);
    assert(!v.path);
    assert.equal(v.speed, 0);
    assert.equal(v.position.y, 0);
    assert(Math.abs(v.position.z + 213) < 0.05);
    assert(Math.abs(v.position.x) < 230);
  });
}
test("Manual pitch down and brake", () => {
  const v = airplane();
  run(v, { KeyW: true, ShiftLeft: true }, 3);
  run(v, { KeyS: true }, 1.8);
  run(v, { Space: true, ControlLeft: true }, 2);
  assert.equal(v.position.y, 0);
  assert.equal(v.speed, 0);
});
