import { onTrack } from "../world/raceTrack";
export let best = 0,
  time = 0;
try {
  best = Number(localStorage.goBest) || 0;
} catch {}
let gate = 0,
  lastX = null;
export function lap(v, dt) {
  if (!v?.f || !onTrack(v.position)) {
    time = gate = 0;
    lastX = null;
    return;
  }
  const { x, z } = v.position;
  if (gate) time += dt;
  if (gate === 1 && x > 131) gate++;
  if (gate === 2 && z < -164 && x < 0) gate++;
  if (gate === 3 && x < -131) gate++;
  if (z > -102 && lastX !== null && lastX < 0 && x >= 0) {
    if (gate === 4) {
      best = best ? Math.min(best, time) : time;
      try {
        localStorage.goBest = best;
      } catch {}
    }
    gate = 1;
    time = 0.001;
  }
  lastX = x;
}
