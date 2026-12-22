import { best, time } from "../systems/lapTimer";
import { coins, cash } from "../systems/collectibles";
import { onTrack } from "../world/raceTrack";
import { yaw } from "../core/camera";
const $ = (s) => document.getElementById(s);
document.body.insertAdjacentHTML(
  "beforeend",
  `
<header><div class="logo"><i>GO</i>SIMULATOR</div>
<div class="bar"><b id="funds"></b><strong id="coins"></strong></div>
<div id="zone"></div><div id="lap"></div></header>
<button id="shots" data-key="KeyQ">SHOTS</button>
<div id="air"><button data-key="ShiftLeft">+ THR</button><button data-key="ControlLeft">− THR</button><button data-key="KeyG">LAND</button></div>
<nav><button data-key="Slash" title="Controls">?</button><button data-key="KeyT" id="sun" title="Lighting">☀</button><button data-key="KeyM" title="Touch controls">✥</button><button data-key="Escape" title="Pause">Ⅱ</button></nav>
<canvas id="map" width="300" height="300"></canvas>
<aside id="speed"></aside><footer id="tip"></footer>
<div id="touch"><section><button data-key="KeyW">▲</button><br><button data-key="KeyA">◀</button><button data-key="KeyS">▼</button><button data-key="KeyD">▶</button></section>
<section><button data-key="KeyR">R</button><button data-key="KeyL">L</button><button data-key="KeyH">H</button><br><button data-key="ShiftLeft">Run</button><button data-key="Space">↑</button><button data-key="KeyE">E</button></section></div>
<main><article><small>GO SIMULATOR &nbsp; / &nbsp; FREE ROAM</small><h1 id="title">Paused</h1>
<p><b>W A S D</b> Move or steer &nbsp; • &nbsp; <b>Shift</b> Sprint</p>
<p><b>Space</b> Jump / brake &nbsp; • &nbsp; <b>E</b> Enter / exit</p>
<p><b>L</b> Lights &nbsp; • &nbsp; <b>H</b> Horn &nbsp; • &nbsp; <b>R</b> Reset</p>
<p><b>T</b> Time of day &nbsp; • &nbsp; <b>M</b> Touch controls</p>
<p>Click to lock the camera or drag to orbit. Esc pauses.</p>
<p><b>Q</b> Bike wheelie + $75 • <b>1–7</b> Travel on foot</p>
<p><b>Jet</b> Shift / Ctrl throttle, W / S pitch, A / D bank, G assisted landing. Lift off above 83 km/h.</p>
<div class="travel"><button data-key="Digit1">1 Villa</button><button data-key="Digit2">2 Airport</button><button data-key="Digit3">3 Circuit</button><button data-key="Digit4">4 Plaza</button><button data-key="Digit5">5 Showroom</button><button data-key="Digit6">6 RR-1000</button><button data-key="Digit7">7 Bullet</button></div>
<p>Head north to the red circuit. Drive the yellow F1 east across the grid and stay on the loop.</p>
<button data-key="Escape">Resume ▶</button></article></main>`,
);
if (matchMedia("(pointer:coarse)").matches)
  document.body.classList.add("mobile");
export function menu(paused, help) {
  document.body.classList.toggle("paused", paused);
  $("title").textContent = help ? "Controls" : "Paused";
  if (paused && document.pointerLockElement) document.exitPointerLock();
}
const ctx = $("map").getContext("2d");
function map(p) {
  ctx.setTransform(0.56, 0, 0, 0.56, 150, 150);
  ctx.fillStyle = "#152a38";
  ctx.fillRect(-280, -280, 560, 560);
  ctx.fillStyle = "#527183";
  for (let x of [-150, -60, 60, 150]) ctx.fillRect(x - 7, -70, 14, 270);
  for (let z of [-30, 50, 130]) ctx.fillRect(-200, z - 7, 400, 14);
  ctx.strokeStyle = "#ff7158";
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.roundRect(-140, -173, 280, 80, 40);
  ctx.stroke();
  ctx.fillStyle = "#7cdd86";
  ctx.fillRect(-135, 87, 60, 33);
  ctx.fillStyle = "#ffdb56";
  ctx.fillRect(-10, 92, 20, 16);
  ctx.font = "bold 28px Arial";
  ctx.fillStyle = "#effaff";
  ctx.fillText("N", -10, -182);
  ctx.fillText("F1", -18, -122);
  ctx.fillStyle = "#89dcff";
  ctx.fillRect(-229, -224, 460, 21);
  ctx.fillText("✈", -172, -186);
  ctx.fillStyle = "#ffe2ac";
  ctx.fillText("◆", -12, 179);
  ctx.translate(p.x, p.z);
  ctx.rotate(-yaw);
  ctx.fillStyle = "#49ffe3";
  ctx.strokeStyle = "#10252f";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, -24);
  ctx.lineTo(16, 15);
  ctx.lineTo(0, 9);
  ctx.lineTo(-16, 15);
  ctx.closePath();
  ctx.stroke();
  ctx.fill();
}
export function hud(p, v, near, mode) {
  $("funds").textContent = "$ " + cash;
  $("coins").textContent = "⬢  " + coins;
  $("sun").textContent = ["☀", "◒", "☾"][mode];
  $("zone").textContent =
    "◆  " +
    (p.z < -185 || (p.x < -154 && p.z < -69)
      ? "GopiAirlines International"
      : p.z > 139 && Math.abs(p.x) < 37
        ? "Eiffel Plaza"
        : p.z < -35 && p.z > -69 && Math.abs(p.x) < 55
          ? p.x < -19
            ? "CHAPA INTERIORS"
            : p.x > 20
              ? "JBREC"
              : "GOPI THE GREAT"
          : p.z < -70
            ? "F1 Circuit"
            : p.z > 59 && p.z < 141
              ? Math.abs(p.x) < 51
                ? "My House"
                : p.x > 0
                  ? "Stunt Park"
                  : p.z > 87
                    ? "Central Park"
                    : "West Hills"
              : p.z > 140 || p.x < -60
                ? "Neighbourhood"
                : "Town Centre");
  $("lap").textContent =
    v?.f && onTrack(p)
      ? (time ? time.toFixed(2) + " s" : "Cross the grid →") +
        "  /  BEST " +
        (best ? best.toFixed(2) : "—")
      : "";
  $("speed").innerHTML = v
    ? "<em>" +
      Math.round(Math.abs(v.speed) * 3.6) +
      "</em> KM/H<br>" +
      v.type +
      (v.boost ? " • BOOST" : "")
    : "";
  $("tip").innerHTML = v
    ? Math.abs(v.speed) < 1
      ? "<kbd>E</kbd> Exit vehicle"
      : ""
    : near
      ? "<kbd>E</kbd> Drive " + near.type
      : "<kbd>WASD</kbd> Move &nbsp; <kbd>?</kbd> Controls";
  $("shots").hidden = !v?.bike;
  $("shots").textContent =
    v?.pop > 0
      ? "SHOTS  +$75"
      : v?.cool > 0
        ? "READY IN " + Math.ceil(v.cool)
        : "SHOTS  •  Q";
  $("air").hidden = !v?.jet;
  if (v?.jet) {
    $("speed").innerHTML +=
      "<br> ALT " +
      p.y.toFixed(1) +
      " m   •   THR " +
      Math.round((v.throttle || 0) * 100) +
      "%";
    $("tip").textContent = v.path
      ? "Approach • Runway 09"
      : p.y > 0.1
        ? "A/D Bank • G Land"
        : v.speed >= 23
          ? "W  •  Lift off"
          : "Shift  •  Throttle up";
  } else if (near?.jet && !v) $("tip").textContent = "E  •  Board GopiAirlines";
  if (
    !v &&
    near &&
    p.z > 109 &&
    p.z < 121 &&
    Math.abs(p.x) < 12 &&
    innerWidth > 710
  )
    $("tip").innerHTML += " &nbsp; <kbd>1–7</kbd> Travel";
  map(p);
}
