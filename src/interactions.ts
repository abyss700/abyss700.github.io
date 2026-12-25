import { initCursor } from "./cursor";
type HeartGesture = {
  startX: number;
  startY: number;
  pointerId: number;
  startedAt: number;
  lastHeartAt: number;
  moved: boolean;
};
type InteractionOptions = {
  hearts?: boolean;
};
function requireElement<T extends HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Required interaction element ${selector} is missing.`);
  return element;
}
export function initInteractions({ hearts = true }: InteractionOptions = {}): void {
  initCursor();
  const scene = requireElement<HTMLElement>("#scene");
  const clickFlash = requireElement<HTMLElement>("#clickFlash");
  const heartParticles = requireElement<HTMLElement>("#heartParticles");
  function fitTitle(): void {
    const title = document.getElementById("abyss");
    if (!title) return;
    const available = Math.max(180, window.innerWidth - 64);
    const maxSize = window.innerWidth <= 420 ? 54 : 74;
    const context = document.createElement("canvas").getContext("2d");
    if (!context) throw new Error("Could not create a canvas context to size the title.");
    let size = maxSize;
    context.font = `800 ${size}px Outfit`;
    const width = context.measureText("abyss").width + size * .03;
    if (width > available) size = Math.max(38, size * available / width);
    title.style.fontSize = `${size}px`;
  }
  function createHeart(x: number, y: number, size: number, delay: number): void {
    const heart = document.createElement("span");
    heart.className = "click-heart";
    heart.textContent = "♥";
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    heart.style.setProperty("--dx", `${Math.random() * 50 - 25}px`);
    heart.style.setProperty("--dy", `${-135 - Math.random() * 55}px`);
    heart.style.setProperty("--size", `${size}px`);
    heart.style.setProperty("--rotation", `${Math.random() * 40 - 20}deg`);
    heart.style.setProperty("--delay", `${delay}s`);
    heart.addEventListener("animationend", () => heart.remove(), { once: true });
    heartParticles.appendChild(heart);
  }
  function riseHearts(x: number, y: number): void {
    for (let i = 0; i < 12; i++) {
      const size = 15 + Math.random() * 5;
      createHeart(x, y - size / 2, size, i * .08 + Math.random() * .04);
    }
  }
  function finishHeartGesture(showClickBurst: boolean, gesture: HeartGesture | null): void {
    if (heartGesture !== gesture) return;
    heartGesture = null;
    if (showClickBurst && gesture && !gesture.moved && performance.now() - gesture.startedAt < 250) {
      riseHearts(gesture.startX, gesture.startY);
    }
  }
  let heartGesture: HeartGesture | null = null;
  fitTitle();
  if (document.fonts?.ready) void document.fonts.ready.then(fitTitle);
  window.addEventListener("resize", fitTitle);
  window.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse") return;
    const { clientX, clientY, pointerId, buttons } = event;
    const now = performance.now();
    if (heartGesture && heartGesture.pointerId === pointerId) {
      if (Math.hypot(clientX - heartGesture.startX, clientY - heartGesture.startY) > 5) heartGesture.moved = true;
      if (heartGesture.moved && (buttons & 1) && now - heartGesture.lastHeartAt > 75) {
        createHeart(clientX, clientY, 10 + Math.random() * 4, 0);
        heartGesture.lastHeartAt = now;
      }
    }
  }, { passive: true });
  window.addEventListener("pointerdown", event => {
    if (event.target instanceof Element && event.target.closest("#robotCompanion")) return;
    const { clientX, clientY, pointerId, pointerType } = event;
    clickFlash.style.left = `${clientX}px`;
    clickFlash.style.top = `${clientY}px`;
    clickFlash.classList.remove("play");
    void clickFlash.offsetWidth;
    clickFlash.classList.add("play");
    if (hearts) {
      if (pointerType === "mouse") {
        finishHeartGesture(false, heartGesture);
        heartGesture = { startX: clientX, startY: clientY, pointerId, startedAt: performance.now(), lastHeartAt: 0, moved: false };
      } else riseHearts(clientX, clientY);
    }
    scene.animate([
      { filter: "brightness(1)" },
      { filter: "brightness(1.05)" },
      { filter: "brightness(1)" }
    ], { duration: 620, easing: "ease-out" });
  }, { passive: true });
  window.addEventListener("pointerup", event => {
    if (heartGesture?.pointerId === event.pointerId) finishHeartGesture(true, heartGesture);
  }, { passive: true });
  window.addEventListener("pointercancel", event => {
    if (heartGesture?.pointerId === event.pointerId) finishHeartGesture(false, heartGesture);
  }, { passive: true });
  window.addEventListener("blur", () => finishHeartGesture(false, heartGesture));
}
