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
type PinnedCorner = "top-left" | "top-right" | "bottom-left" | "bottom-right";

function isPinnedCorner(value: string | null): value is PinnedCorner {
  return value === "top-left" || value === "top-right" || value === "bottom-left" || value === "bottom-right";
}

export function initCursor(): void {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const savedPosition = sessionStorage.getItem("abyss-cursor-position");
  sessionStorage.removeItem("abyss-cursor-position");
  const savedCorner = localStorage.getItem("abyss-cursor-pinned-corner");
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
  let angle = 0;
  let active = hasSavedPosition;
  let pressed = false;
  let pinnedCorner: PinnedCorner | null = isPinnedCorner(savedCorner) ? savedCorner : null;
  let draggingGhost = false;
  let movedGhost = false;
  let suppressNextClick = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let hoveredTarget: Element | null = null;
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
  const getPinnedBounds = (corner: PinnedCorner): CursorBounds => {
    const inset = 14;
    return {
      x: corner.endsWith("left") ? inset : window.innerWidth - bounds.width - inset,
      y: corner.startsWith("top") ? inset : window.innerHeight - bounds.height - inset,
      width: bounds.width,
      height: bounds.height
    };
  };
  const findPinnedCorner = (pointerX: number, pointerY: number): PinnedCorner | null => {
    const inset = 14 + bounds.width / 2;
    const farX = window.innerWidth - inset;
    const farY = window.innerHeight - inset;
    const corners: Array<{ corner: PinnedCorner; x: number; y: number }> = [
      { corner: "top-left", x: inset, y: inset },
      { corner: "top-right", x: farX, y: inset },
      { corner: "bottom-left", x: inset, y: farY },
      { corner: "bottom-right", x: farX, y: farY }
    ];
    let nearest: PinnedCorner | null = null;
    let nearestDistance = 72;
    for (const corner of corners) {
      const distance = Math.hypot(pointerX - corner.x, pointerY - corner.y);
      if (distance <= nearestDistance) {
        nearest = corner.corner;
        nearestDistance = distance;
      }
    }
    return nearest;
  };
  const trackPointer = (clientX: number, clientY: number, addTrailPoint: boolean) => {
    x = clientX;
    y = clientY;
    if (!active) {
      active = true;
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
    if (points.length > 1) {
      const end = points[points.length - 1];
      const start = points[points.length - 2];
      const speed = Math.hypot(end.x - start.x, end.y - start.y) / Math.max(end.time - start.time, 1);
      const fade = Math.max(0, 1 - (now - end.time) / 160);
      const intensity = Math.min(1, Math.max(0, (speed - .3) / 1.2)) * fade;
      if (intensity > .01) {
        const glow = context.createRadialGradient(x, y + 15, 0, x, y + 15, 30);
        glow.addColorStop(0, `rgba(255, 255, 255, ${.14 * intensity})`);
        glow.addColorStop(.5, `rgba(235, 238, 245, ${.055 * intensity})`);
        glow.addColorStop(1, "rgba(235, 238, 245, 0)");
        context.fillStyle = glow;
        context.beginPath();
        context.ellipse(x, y + 15, 26, 17, 0, 0, Math.PI * 2);
        context.fill();
      }
    }
  };
  function render(now: number): void {
    frame = 0;
    const elapsed = lastFrameTime ? Math.min((now - lastFrameTime) / 1000, .05) : 1 / 60;
    lastFrameTime = now;
    const target = document.elementFromPoint(x, y)?.closest("a, button, [role='button'], [role='switch'], input, select, textarea") ?? null;
    if (target !== hoveredTarget) {
      hoveredTarget = target;
      root.classList.toggle("cursor-link", Boolean(target));
      const style = target && !pinnedCorner ? window.getComputedStyle(target) : null;
      box.style.setProperty("--cursor-radius-top-left", style?.borderTopLeftRadius ?? "7px");
      box.style.setProperty("--cursor-radius-top-right", style?.borderTopRightRadius ?? "7px");
      box.style.setProperty("--cursor-radius-bottom-right", style?.borderBottomRightRadius ?? "7px");
      box.style.setProperty("--cursor-radius-bottom-left", style?.borderBottomLeftRadius ?? "7px");
    }
    const targetRect = pinnedCorner ? null : target?.getBoundingClientRect();
    const targetBounds = targetRect && targetRect.width > 0 && targetRect.height > 0 ? targetRect : null;
    const padding = targetBounds ? 6 : 0;
    const size = pressed && !targetBounds && !pinnedCorner ? 28 : 46;
    const goal: CursorBounds = pinnedCorner
      ? getPinnedBounds(pinnedCorner)
      : targetBounds
      ? {
          x: targetBounds.left - padding,
          y: targetBounds.top - padding,
          width: targetBounds.width + padding * 2,
          height: targetBounds.height + padding * 2
        }
      : {
          x: x - size / 2,
          y: y - size / 2,
          width: size,
          height: size
        };
    if (pinnedCorner) {
      angle = 0;
    } else if (reducedMotion) {
      angle = targetBounds ? 0 : Math.round(angle / 180) * 180;
    } else if (targetBounds) {
      angle = 0;
    } else {
      angle = (angle + 84 * elapsed) % 360;
    }
    const startWidth = bounds.width;
    const startHeight = bounds.height;
    const easing = reducedMotion ? 1 : 1 - Math.exp(-elapsed / .03);
    bounds.width += (goal.width - bounds.width) * easing;
    bounds.height += (goal.height - bounds.height) * easing;
    bounds.x += (goal.x - bounds.x) * easing;
    bounds.y += (goal.y - bounds.y) * easing;
    box.style.width = `${bounds.width}px`;
    box.style.height = `${bounds.height}px`;
    box.style.transform = `translate3d(${bounds.x}px, ${bounds.y}px, 0) rotate(${angle}deg)`;
    arrow.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    if (!reducedMotion) drawTrail(now);
    const easingPending = Math.abs(bounds.width - startWidth) + Math.abs(bounds.height - startHeight) > .3;
    if (easingPending || (active && !reducedMotion) || (!reducedMotion && points.length > 1)) scheduleFrame();
  }
  const hide = () => {
    active = false;
    pressed = false;
    draggingGhost = false;
    movedGhost = false;
    hoveredTarget = null;
    bounds.width = 46;
    bounds.height = 46;
    box.style.setProperty("--cursor-radius-top-left", "7px");
    box.style.setProperty("--cursor-radius-top-right", "7px");
    box.style.setProperty("--cursor-radius-bottom-right", "7px");
    box.style.setProperty("--cursor-radius-bottom-left", "7px");
    points.length = 0;
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
    lastFrameTime = 0;
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    root.classList.remove("cursor-active", "cursor-link", "cursor-pressed", "cursor-dragging");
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
    if (draggingGhost && Math.hypot(event.clientX - dragStartX, event.clientY - dragStartY) > 10) {
      movedGhost = true;
      if (pinnedCorner) {
        pinnedCorner = null;
        localStorage.removeItem("abyss-cursor-pinned-corner");
      }
      root.classList.add("cursor-dragging");
      event.preventDefault();
    }
    trackPointer(event.clientX, event.clientY, true);
  }, { passive: false });
  window.addEventListener("pointerdown", event => {
    if (event.pointerType !== "mouse") return;
    trackPointer(event.clientX, event.clientY, false);
    const insideGhost = event.clientX >= bounds.x
      && event.clientX <= bounds.x + bounds.width
      && event.clientY >= bounds.y
      && event.clientY <= bounds.y + bounds.height;
    draggingGhost = insideGhost;
    movedGhost = false;
    dragStartX = event.clientX;
    dragStartY = event.clientY;
    sessionStorage.setItem("abyss-cursor-position", `${x},${y}`);
    pressed = true;
    root.classList.add("cursor-pressed");
    scheduleFrame();
  }, { passive: true });
  window.addEventListener("pointerup", event => {
    if (event.pointerType !== "mouse") return;
    trackPointer(event.clientX, event.clientY, false);
    if (draggingGhost && movedGhost) {
      const corner = findPinnedCorner(event.clientX, event.clientY);
      if (corner) {
        pinnedCorner = corner;
        localStorage.setItem("abyss-cursor-pinned-corner", corner);
      }
      suppressNextClick = true;
      window.setTimeout(() => {
        suppressNextClick = false;
      }, 0);
    }
    draggingGhost = false;
    movedGhost = false;
    root.classList.remove("cursor-dragging");
    pressed = false;
    root.classList.remove("cursor-pressed");
    scheduleFrame();
  }, { passive: true });
  window.addEventListener("click", event => {
    if (!suppressNextClick) return;
    suppressNextClick = false;
    event.preventDefault();
    event.stopPropagation();
  }, true);
  window.addEventListener("pointercancel", hide, { passive: true });
  root.addEventListener("pointerleave", event => {
    if (event.pointerType === "mouse") hide();
  }, { passive: true });
  window.addEventListener("blur", hide);
  window.addEventListener("keydown", hide);
  window.addEventListener("pagehide", () => {
    if (active) sessionStorage.setItem("abyss-cursor-position", `${x},${y}`);
  });
  if (active) scheduleFrame();
}
