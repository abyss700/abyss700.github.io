type TrailPoint = {
  x: number;
  y: number;
  time: number;
};
type CursorBounds = {
  x: number;
  y: number;
  width: number;
  height: number;
};
export function initCursor(): void {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const savedPosition = sessionStorage.getItem("abyss-cursor-position");
  sessionStorage.removeItem("abyss-cursor-position");
  const coordinates = savedPosition?.split(",").map(Number);
  const initialX = coordinates && Number.isFinite(coordinates[0]) && coordinates[0] >= 0 && coordinates[0] <= window.innerWidth
    ? coordinates[0]
    : null;
  const initialY = coordinates && Number.isFinite(coordinates[1]) && coordinates[1] >= 0 && coordinates[1] <= window.innerHeight
    ? coordinates[1]
    : null;
  const hasSavedPosition = initialX !== null && initialY !== null;
  const trail = document.createElement("canvas");
  trail.className = "cursor-trail";
  trail.setAttribute("aria-hidden", "true");
  const context = trail.getContext("2d");
  if (!context) throw new Error("Could not create a canvas context for the custom cursor.");
  const box = document.createElement("span");
  box.className = "cursor-box";
  box.setAttribute("aria-hidden", "true");
  for (let index = 0; index < 4; index++) box.append(document.createElement("i"));
  const arrow = document.createElement("span");
  arrow.className = "cursor-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.innerHTML = `<svg viewBox="0 0 32 32"><path class="cursor-arrow-top" d="M2.5 2.5 28 13.5 15 17Z"/><path class="cursor-arrow-bottom" d="M2.5 2.5 15 17l-3.2 12Z"/><path class="cursor-arrow-edge" d="M2.5 2.5 28 13.5 15 17l-3.2 12Z"/></svg>`;
  document.body.append(trail, box, arrow);

  const points: TrailPoint[] = [];
  const bounds: CursorBounds = { x: 0, y: 0, width: 46, height: 46 };
  let x = initialX ?? 0;
  let y = initialY ?? 0;
  let previousX = x;
  let tilt = 0;
  let angle = 0;
  let active = hasSavedPosition;
  let pressed = false;
  let frame = 0;
  let lastFrameTime = 0;

  const resizeTrail = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    trail.width = Math.round(window.innerWidth * ratio);
    trail.height = Math.round(window.innerHeight * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  };
  if (active) {
    bounds.x = x - bounds.width / 2;
    bounds.y = y - bounds.height / 2;
    root.classList.add("cursor-active");
  }
  const scheduleFrame = () => {
    if (!frame) frame = window.requestAnimationFrame(render);
  };
  const trackPointer = (clientX: number, clientY: number, addTrailPoint: boolean) => {
    x = clientX;
    y = clientY;
    if (!active) {
      active = true;
      previousX = x;
      bounds.x = x - bounds.width / 2;
      bounds.y = y - bounds.height / 2;
      root.classList.add("cursor-active");
    }
    if (addTrailPoint && !reducedMotion) points.push({ x, y, time: performance.now() });
    scheduleFrame();
  };
  const drawTrail = (now: number) => {
    for (let index = points.length - 1; index >= 0; index--) {
      if (now - points[index].time > 420) points.splice(index, 1);
    }
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    context.lineCap = "round";
    context.shadowColor = "rgba(230, 233, 239, .72)";
    context.shadowBlur = 14;
    for (let index = 1; index < points.length; index++) {
      const start = points[index - 1];
      const end = points[index];
      const opacity = 1 - (now - end.time) / 420;
      const shade = 132 + Math.round(112 * opacity);
      context.strokeStyle = `rgba(${shade}, ${shade}, ${shade}, ${opacity})`;
      context.lineWidth = 9 * opacity;
      context.beginPath();
      context.moveTo(start.x, start.y);
      context.lineTo(end.x, end.y);
      context.stroke();
    }
    if (points.length > 1) {
      const end = points[points.length - 1];
      const start = points[points.length - 2];
      const speed = Math.hypot(end.x - start.x, end.y - start.y) / Math.max(end.time - start.time, 1);
      const fade = Math.max(0, 1 - (now - end.time) / 180);
      const intensity = Math.min(1, Math.max(0, (speed - .3) / 1.2)) * fade;
      if (intensity > .01) {
        context.save();
        context.globalCompositeOperation = "screen";
        const glow = context.createRadialGradient(x, y + 20, 0, x, y + 20, 42);
        glow.addColorStop(0, `rgba(225, 233, 255, ${.28 * intensity})`);
        glow.addColorStop(.45, `rgba(177, 195, 239, ${.12 * intensity})`);
        glow.addColorStop(1, "rgba(177, 195, 239, 0)");
        context.fillStyle = glow;
        context.beginPath();
        context.ellipse(x, y + 20, 38, 24, 0, 0, Math.PI * 2);
        context.fill();
        context.restore();
      }
    }
  };
  function render(now: number): void {
    frame = 0;
    const elapsed = lastFrameTime ? Math.min((now - lastFrameTime) / 1000, .05) : 1 / 60;
    lastFrameTime = now;
    const target = document.elementFromPoint(x, y)?.closest("a, button, [role='button'], [role='switch'], input, select, textarea");
    root.classList.toggle("cursor-link", Boolean(target));
    const goal: CursorBounds = {
      x: x - (pressed ? 14 : 23),
      y: y - (pressed ? 14 : 23),
      width: pressed ? 28 : 46,
      height: pressed ? 28 : 46
    };
    if (reducedMotion) {
      angle = Math.round(angle / 180) * 180;
    } else {
      angle = (angle + 44 * elapsed) % 360;
    }
    const startWidth = bounds.width;
    const startHeight = bounds.height;
    const easing = reducedMotion ? 1 : 1 - Math.exp(-elapsed / .03);
    bounds.width += (goal.width - bounds.width) * easing;
    bounds.height += (goal.height - bounds.height) * easing;
    bounds.x = x - bounds.width / 2;
    bounds.y = y - bounds.height / 2;
    box.style.width = `${bounds.width}px`;
    box.style.height = `${bounds.height}px`;
    box.style.transform = `translate3d(${bounds.x}px, ${bounds.y}px, 0)`;
    box.style.rotate = `${angle}deg`;
    const horizontalSpeed = x - previousX;
    const targetTilt = reducedMotion ? 0 : Math.max(-28, Math.min(28, horizontalSpeed * 1.6));
    tilt += (targetTilt - tilt) * .18;
    arrow.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${tilt}deg)`;
    previousX = x;
    if (!reducedMotion) drawTrail(now);
    const easingPending = Math.abs(bounds.width - startWidth) + Math.abs(bounds.height - startHeight) > .3;
    if (easingPending || (active && !reducedMotion) || (!reducedMotion && points.length > 1)) scheduleFrame();
  }
  const hide = () => {
    active = false;
    pressed = false;
    points.length = 0;
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
    lastFrameTime = 0;
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    root.classList.remove("cursor-active", "cursor-link", "cursor-pressed");
  };
  const burst = () => {
    const pulse = document.createElement("span");
    pulse.className = "cursor-pulse";
    pulse.style.left = `${x}px`;
    pulse.style.top = `${y}px`;
    document.body.append(pulse);
    pulse.animate(
      [{ opacity: .85, transform: "translate(-50%, -50%) scale(.2)" }, { opacity: 0, transform: "translate(-50%, -50%) scale(1.8)" }],
      { duration: 500, easing: "ease-out" }
    ).onfinish = () => pulse.remove();
    const tokens = ["<", "/", ">", "{", "}", ";", "#", "()"];
    tokens.forEach((token, index) => {
      const glyph = document.createElement("span");
      glyph.className = "cursor-glyph";
      glyph.textContent = token;
      glyph.style.left = `${x}px`;
      glyph.style.top = `${y}px`;
      document.body.append(glyph);
      const direction = index / tokens.length * Math.PI * 2;
      const distance = 42 + Math.random() * 26;
      const offsetX = Math.cos(direction) * distance;
      const offsetY = Math.sin(direction) * distance;
      glyph.animate(
        [
          { opacity: 1, transform: "translate(-50%, -50%) scale(1)" },
          { opacity: 0, transform: `translate(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px)) rotate(${index % 2 ? 110 : -110}deg) scale(.55)` }
        ],
        { duration: 650, easing: "cubic-bezier(.2,.8,.4,1)" }
      ).onfinish = () => glyph.remove();
    });
  };

  resizeTrail();
  window.addEventListener("resize", () => {
    resizeTrail();
    scheduleFrame();
  }, { passive: true });
  window.addEventListener("scroll", scheduleFrame, { passive: true });
  window.addEventListener("pointerover", event => {
    if (event.pointerType === "mouse") trackPointer(event.clientX, event.clientY, false);
  }, { passive: true });
  window.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse") return;
    trackPointer(event.clientX, event.clientY, true);
  }, { passive: true });
  window.addEventListener("pointerdown", event => {
    if (event.pointerType !== "mouse") return;
    trackPointer(event.clientX, event.clientY, false);
    sessionStorage.setItem("abyss-cursor-position", `${x},${y}`);
    pressed = true;
    root.classList.add("cursor-pressed");
    if (!reducedMotion) burst();
    scheduleFrame();
  }, { passive: true });
  window.addEventListener("pointerup", event => {
    if (event.pointerType !== "mouse") return;
    trackPointer(event.clientX, event.clientY, false);
    pressed = false;
    root.classList.remove("cursor-pressed");
    scheduleFrame();
  }, { passive: true });
  window.addEventListener("pointercancel", hide, { passive: true });
  window.addEventListener("pointerout", event => {
    if (event.pointerType === "mouse" && !event.relatedTarget) hide();
  }, { passive: true });
  window.addEventListener("blur", hide);
  window.addEventListener("keydown", hide);
  window.addEventListener("pagehide", () => {
    if (active) sessionStorage.setItem("abyss-cursor-position", `${x},${y}`);
  });
  if (active) scheduleFrame();
}
