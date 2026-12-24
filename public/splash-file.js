(() => {
  if (window.location.protocol !== "file:") return;
  document.documentElement.classList.remove("no-js");
  const scene = document.getElementById("scene");
  const flower = document.getElementById("flowerWrap");
  const titleWrap = document.getElementById("abyssWrap");
  const clickFlash = document.getElementById("clickFlash");
  const hearts = document.getElementById("heartParticles");
  const title = document.getElementById("abyss");
  const enterButton = document.getElementById("enterButton");
  if (!scene || !flower || !titleWrap || !clickFlash || !hearts || !title || !enterButton) {
    throw new Error("Required splash elements are missing.");
  }
  let gesture = null;
  function fitTitle() {
    const measure = document.createElement("canvas").getContext("2d");
    if (!measure) throw new Error("Could not create a title sizing context.");
    const maxSize = window.innerWidth <= 420 ? 54 : 74;
    measure.font = `800 ${maxSize}px Outfit`;
    const available = Math.max(180, window.innerWidth - 64);
    const textWidth = measure.measureText("abyss").width + maxSize * .03;
    title.style.fontSize = `${textWidth > available ? Math.max(38, maxSize * available / textWidth) : maxSize}px`;
  }
  function createHeart(x, y, size, delay) {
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
    hearts.appendChild(heart);
  }
  function burstHearts(x, y) {
    for (let i = 0; i < 12; i++) {
      const size = 15 + Math.random() * 5;
      createHeart(x, y - size / 2, size, i * .08 + Math.random() * .04);
    }
  }
  function finishGesture(showBurst) {
    const activeGesture = gesture;
    gesture = null;
    if (showBurst && activeGesture && !activeGesture.moved && performance.now() - activeGesture.startedAt < 250) {
      burstHearts(activeGesture.startX, activeGesture.startY);
    }
  }
  fitTitle();
  window.addEventListener("resize", fitTitle);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTitle);
  window.setTimeout(() => {
    titleWrap.classList.add("show");
  }, 3350);
  function explainLocalNavigation(event) {
    event.preventDefault();
    window.alert("Tam səhifələmə üçün start.bat faylını aç. index.html-i birbaşa açanda səhifə keçidləri işləmir.");
  }
  enterButton.addEventListener("click", explainLocalNavigation);
  window.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.repeat) explainLocalNavigation(event);
  });
  window.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse") return;
    const { clientX, clientY, pointerId, buttons } = event;
    const now = performance.now();
    if (gesture && gesture.pointerId === pointerId) {
      if (Math.hypot(clientX - gesture.startX, clientY - gesture.startY) > 5) gesture.moved = true;
      if (gesture.moved && (buttons & 1) && now - gesture.lastHeartAt > 75) {
        createHeart(clientX, clientY, 10 + Math.random() * 4, 0);
        gesture.lastHeartAt = now;
      }
    }
  }, { passive: true });
  window.addEventListener("pointerdown", event => {
    clickFlash.style.left = `${event.clientX}px`;
    clickFlash.style.top = `${event.clientY}px`;
    clickFlash.classList.remove("play");
    void clickFlash.offsetWidth;
    clickFlash.classList.add("play");
    if (event.pointerType === "mouse") {
      finishGesture(false);
      gesture = {
        startX: event.clientX,
        startY: event.clientY,
        pointerId: event.pointerId,
        startedAt: performance.now(),
        lastHeartAt: 0,
        moved: false
      };
    } else burstHearts(event.clientX, event.clientY);
    if (typeof scene.animate === "function") {
      scene.animate([
        { filter: "brightness(1)" },
        { filter: "brightness(1.05)" },
        { filter: "brightness(1)" }
      ], { duration: 620, easing: "ease-out" });
    }
  }, { passive: true });
  window.addEventListener("pointerup", event => {
    if (gesture && gesture.pointerId === event.pointerId) finishGesture(true);
  }, { passive: true });
  window.addEventListener("pointercancel", event => {
    if (gesture && gesture.pointerId === event.pointerId) finishGesture(false);
  }, { passive: true });
  window.addEventListener("blur", () => {
    finishGesture(false);
  });
})();
