import { renderer } from "./scene";
import { orbit } from "./camera";
import { unlock } from "./audio";
export const keys = {};
export function input(action) {
  const canvas = renderer.domElement;
  const clear = () => Object.keys(keys).forEach((k) => (keys[k] = false));
  addEventListener("pointerdown", unlock);
  addEventListener("keydown", (e) => {
    if (e.code.startsWith("Arrow") || e.code === "Space") e.preventDefault();
    if (e.repeat) return;
    unlock();
    keys[e.code] = true;
    action(e.code);
  });
  addEventListener("keyup", (e) => (keys[e.code] = false));
  addEventListener("blur", () => {
    clear();
    action("Pause");
  });
  let drag = null,
    x,
    y;
  canvas.onpointerdown = (e) => {
    drag = e.pointerId;
    x = e.clientX;
    y = e.clientY;
    canvas.setPointerCapture(drag);
  };
  canvas.onpointerup = () => (drag = null);
  canvas.onclick = (e) => {
    if (
      e.pointerType === "mouse" &&
      !document.pointerLockElement &&
      !document.body.classList.contains("paused")
    ) {
      try {
        canvas.requestPointerLock?.()?.catch(() => {});
      } catch {}
    }
  };
  document.addEventListener("pointerlockchange", () => {
    if (
      !document.pointerLockElement &&
      !document.body.classList.contains("paused")
    )
      action("Pause");
  });
  addEventListener("pointermove", (e) => {
    if (document.pointerLockElement) orbit(e.movementX, e.movementY);
    else if (e.pointerId === drag) {
      orbit(e.clientX - x, e.clientY - y);
      x = e.clientX;
      y = e.clientY;
    }
  });
  for (const el of document.querySelectorAll("[data-key]")) {
    const code = el.dataset.key;
    el.onpointerdown = (e) => {
      el.setPointerCapture(e.pointerId);
      keys[code] = true;
      action(code);
    };
    el.onlostpointercapture = () => (keys[code] = false);
  }
}
