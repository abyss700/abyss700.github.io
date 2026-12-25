export type RobotCompanionCopy = {
  buttonLabel: string;
  dragLine: string;
  shakenLine: string;
  collisionLine: string;
  scaredLine: string;
  gamePrompt: string;
  gameYes: string;
  gameLater: string;
  gameTitle: string;
  gameInstruction: string;
  gameCloseLabel: string;
  gameProgress: string;
  gameSuccess: string;
  gameOver: string;
  gameAgain: string;
  gameControlsLabel: string;
  gameUp: string;
  gameDown: string;
  gameLeft: string;
  gameRight: string;
};

export function renderRobotCompanion(copy: RobotCompanionCopy): string {
  return `<div class="robot-companion is-hidden" id="robotCompanion" aria-hidden="true" inert>
    <div class="robot-thought" id="robotThought">
      <span class="robot-thought-text" id="robotThoughtText" role="status" aria-live="polite" aria-atomic="true"></span>
      <div class="robot-offer-actions" id="robotGameOffer" hidden>
        <button class="robot-offer-button is-primary" id="robotGameYes" type="button">${copy.gameYes}</button>
        <button class="robot-offer-button" id="robotGameLater" type="button">${copy.gameLater}</button>
      </div>
    </div>
    <div class="robot-hearts" aria-hidden="true"><span>♥</span><span>♥</span><span>♥</span></div>
    <button class="robot-button" id="robotButton" type="button" aria-label="${copy.buttonLabel}">
      <svg class="robot-illustration" viewBox="0 0 64 78" aria-hidden="true">
        <ellipse cx="32" cy="72" rx="18" ry="3" class="robot-shadow"/>
        <defs>
          <radialGradient id="robotGhostFill" cx="36%" cy="16%" r="92%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity=".98"/>
            <stop offset="32%" stop-color="#dce8f8" stop-opacity=".96"/>
            <stop offset="72%" stop-color="#8fa9cc" stop-opacity=".9"/>
            <stop offset="100%" stop-color="#627b9f" stop-opacity=".8"/>
          </linearGradient>
          <filter id="robotGhostBlur" x="-30%" y="-25%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3"/>
          </filter>
        </defs>
        <g class="robot-ghost">
          <path d="M11 33c-7 0-9 9-4 13 3 2 6 1 8-1m38-12c7 0 9 9 4 13-3 2-6 1-8-1M22 58c-3 4-4 8-2 11 3-1 5-4 6-7m16-4c3 4 4 8 2 11-3-1-5-4-6-7" class="robot-ghost-limbs"/>
          <path d="M32 5C18.5 5 8 16.2 8 31v21c0 3 3.4 4.7 5.8 2.8l2.2-1.7c1.4-1.1 3.4-.8 4.5.7l2 2.8c1.4 2 4.3 2.1 5.8.2l1.6-2c1.2-1.5 3.3-1.5 4.5 0l1.7 2c1.5 1.9 4.3 1.8 5.7-.2l2.1-2.9c1.1-1.5 3.1-1.8 4.6-.7l2.1 1.7c2.4 1.9 5.8.2 5.8-2.8V31C56 16.2 45.5 5 32 5Z" class="robot-ghost-aura"/>
          <path d="M32 5C18.5 5 8 16.2 8 31v21c0 3 3.4 4.7 5.8 2.8l2.2-1.7c1.4-1.1 3.4-.8 4.5.7l2 2.8c1.4 2 4.3 2.1 5.8.2l1.6-2c1.2-1.5 3.3-1.5 4.5 0l1.7 2c1.5 1.9 4.3 1.8 5.7-.2l2.1-2.9c1.1-1.5 3.1-1.8 4.6-.7l2.1 1.7c2.4 1.9 5.8.2 5.8-2.8V31C56 16.2 45.5 5 32 5Z" class="robot-ghost-body"/>
          <path d="M10 29C11.3 15.6 20.4 7 32 7" class="robot-ghost-soft-highlight"/>
          <g class="robot-ghost-face">
            <g class="robot-ghost-eyes">
              <g class="robot-ghost-eye-blink">
                <ellipse cx="23" cy="32" rx="2.4" ry="3.3" class="robot-ghost-eye"/>
                <ellipse cx="41" cy="32" rx="2.4" ry="3.3" class="robot-ghost-eye"/>
                <circle cx="23.8" cy="31" r=".7" class="robot-ghost-eye-glint"/>
                <circle cx="41.8" cy="31" r=".7" class="robot-ghost-eye-glint"/>
              </g>
            </g>
          </g>
        </g>
      </svg>
    </button>
  </div>
  <div class="robot-game-backdrop" id="robotGameBackdrop" hidden>
    <section class="robot-game-dialog" role="dialog" aria-modal="true" aria-labelledby="robotGameTitle" aria-describedby="robotGameInstruction">
      <button class="robot-game-close" id="robotGameClose" type="button" aria-label="${copy.gameCloseLabel}">×</button>
      <p class="robot-game-eyebrow">ABYSS / MINI GAME</p>
      <h2 class="robot-game-title" id="robotGameTitle">${copy.gameTitle}</h2>
      <p class="robot-game-instruction" id="robotGameInstruction">${copy.gameInstruction}</p>
      <p class="robot-game-score" id="robotGameScore" role="status" aria-live="polite"></p>
      <div class="robot-game-board" id="robotGameBoard" role="img" aria-label="${copy.gameTitle}"></div>
      <div class="robot-game-controls" role="group" aria-label="${copy.gameControlsLabel}">
        <button class="robot-game-control" type="button" data-direction="up" aria-label="${copy.gameUp}">↑</button>
        <button class="robot-game-control" type="button" data-direction="left" aria-label="${copy.gameLeft}">←</button>
        <button class="robot-game-control" type="button" data-direction="down" aria-label="${copy.gameDown}">↓</button>
        <button class="robot-game-control" type="button" data-direction="right" aria-label="${copy.gameRight}">→</button>
      </div>
      <p class="robot-game-result" id="robotGameResult" role="status" aria-live="polite"></p>
      <button class="robot-game-again" id="robotGameAgain" type="button" hidden>${copy.gameAgain}</button>
    </section>
  </div>`;
}

export function initRobotCompanion(root: HTMLElement, copy: RobotCompanionCopy): (visible: boolean) => void {
  const required = <T extends Element>(selector: string): T => {
    const element = root.querySelector<T>(selector);
    if (!element) throw new Error(`The robot companion element '${selector}' could not be initialized.`);
    return element;
  };
  const companion = required<HTMLElement>("#robotCompanion");
  const button = required<HTMLButtonElement>("#robotButton");
  const eyeBlink = required<SVGGElement>(".robot-ghost-eye-blink");
  const thoughtText = required<HTMLElement>("#robotThoughtText");
  const gameOffer = required<HTMLDivElement>("#robotGameOffer");
  const gameYes = required<HTMLButtonElement>("#robotGameYes");
  const gameLater = required<HTMLButtonElement>("#robotGameLater");
  const gameBackdrop = required<HTMLDivElement>("#robotGameBackdrop");
  const gameClose = required<HTMLButtonElement>("#robotGameClose");
  const gameBoard = required<HTMLDivElement>("#robotGameBoard");
  const gameControls = required<HTMLDivElement>(".robot-game-controls");
  const gameScore = required<HTMLElement>("#robotGameScore");
  const gameResult = required<HTMLElement>("#robotGameResult");
  const gameAgain = required<HTMLButtonElement>("#robotGameAgain");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const boardSize = 16;
  type Direction = "up" | "down" | "left" | "right";
  type CellPosition = { x: number; y: number };
  type DragState = {
    pointerId: number;
    offsetX: number;
    offsetY: number;
    startX: number;
    startY: number;
    moved: boolean;
    lastX: number;
    lastY: number;
    lastMoveX: number;
    lastMoveY: number;
    lastMoveAt: number;
    shakeCount: number;
    dizzy: boolean;
  };
  let thoughtTimer = 0;
  let idleTimer = 0;
  let animationTimer = 0;
  let bumpTimer = 0;
  let dizzyTimer = 0;
  let blinkTimer = 0;
  let frameTime = 0;
  let pauseUntil = performance.now() + 900;
  let collisionAt = 0;
  let roamFrame = 0;
  let gameTimer = 0;
  let suppressNextClick = false;
  let offerShownForIdle = false;
  let gameOpen = false;
  let gameEnded = false;
  let score = 0;
  let snake: CellPosition[] = [];
  let direction: Direction = "right";
  let nextDirection: Direction = "right";
  let food: CellPosition | null = null;
  const gameCells: HTMLSpanElement[] = [];
  for (let index = 0; index < boardSize * boardSize; index += 1) {
    const cell = document.createElement("span");
    cell.className = "robot-game-cell";
    cell.setAttribute("aria-hidden", "true");
    gameBoard.append(cell);
    gameCells.push(cell);
  }
  let drag: DragState | null = null;
  const dimensions = () => ({
    width: companion.offsetWidth,
    height: companion.offsetHeight
  });
  const screenBounds = () => {
    const size = dimensions();
    return {
      minX: 8,
      minY: 8,
      maxX: Math.max(8, window.innerWidth - size.width - 8),
      maxY: Math.max(8, window.innerHeight - size.height - 8)
    };
  };
  const roamBounds = () => {
    const bounds = screenBounds();
    return { ...bounds, minY: Math.min(88, bounds.maxY) };
  };
  let x = screenBounds().minX;
  let y = screenBounds().maxY;
  let targetX = x;
  let targetY = y;
  let velocityX = 0;
  let velocityY = 0;
  let pointerX = -1000;
  let pointerY = -1000;

  function setPosition(nextX: number, nextY: number): void {
    x = nextX;
    y = nextY;
    companion.classList.toggle("is-right-side", x + dimensions().width / 2 > window.innerWidth / 2);
    companion.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    companion.style.setProperty("--ghost-lean", `${Math.max(-18, Math.min(18, velocityX * .12))}deg`);
  }

  function chooseDestination(now = performance.now()): void {
    const bounds = roamBounds();
    targetX = bounds.minX + Math.random() * Math.max(0, bounds.maxX - bounds.minX);
    targetY = bounds.minY + Math.random() * Math.max(0, bounds.maxY - bounds.minY);
    pauseUntil = now + 250 + Math.random() * 300;
  }

  function clearThought(): void {
    window.clearTimeout(thoughtTimer);
    thoughtText.textContent = "";
    gameOffer.hidden = true;
    companion.classList.remove("is-speaking", "is-game-offer");
  }

  function showThought(message: string): void {
    window.clearTimeout(thoughtTimer);
    thoughtText.textContent = message;
    gameOffer.hidden = true;
    companion.classList.remove("is-game-offer");
    companion.classList.add("is-speaking");
    thoughtTimer = window.setTimeout(() => companion.classList.remove("is-speaking"), 15000);
  }

  function scheduleGhostBlink(): void {
    if (prefersReducedMotion || companion.classList.contains("is-hidden")) return;
    blinkTimer = window.setTimeout(() => {
      eyeBlink.classList.add("is-blinking");
      window.setTimeout(() => eyeBlink.classList.remove("is-blinking"), 110);
      scheduleGhostBlink();
    }, 2600 + Math.random() * 3000);
  }

  function showDizzyReaction(): void {
    companion.classList.add("is-dizzy");
    window.clearTimeout(dizzyTimer);
    dizzyTimer = window.setTimeout(() => companion.classList.remove("is-dizzy"), 1800);
    showThought(copy.shakenLine);
  }

  function showGameOffer(): void {
    window.clearTimeout(thoughtTimer);
    thoughtText.textContent = copy.gamePrompt;
    gameOffer.hidden = false;
    companion.classList.add("is-speaking", "is-game-offer");
  }

  function scheduleIdleOffer(): void {
    window.clearTimeout(idleTimer);
    if (document.hidden || gameOpen || companion.classList.contains("is-hidden")) return;
    idleTimer = window.setTimeout(() => {
      if (document.hidden || gameOpen || offerShownForIdle) return;
      offerShownForIdle = true;
      showGameOffer();
    }, 20000);
  }

  function registerActivity(): void {
    if (gameOpen || companion.classList.contains("is-game-offer")) return;
    offerShownForIdle = false;
    scheduleIdleOffer();
  }

  function setVisible(visible: boolean): void {
    companion.classList.toggle("is-hidden", !visible);
    companion.setAttribute("aria-hidden", String(!visible));
    companion.inert = !visible;
    if (!visible) {
      window.clearTimeout(idleTimer);
      window.clearTimeout(dizzyTimer);
      window.clearTimeout(blinkTimer);
      offerShownForIdle = false;
      companion.classList.remove("is-dizzy");
      eyeBlink.classList.remove("is-blinking");
      clearThought();
      velocityX = 0;
      velocityY = 0;
      window.cancelAnimationFrame(roamFrame);
      return;
    }
    scheduleIdleOffer();
    scheduleGhostBlink();
    if (!prefersReducedMotion) roamFrame = window.requestAnimationFrame(roam);
  }

  function setScaredState(): void {
    companion.classList.toggle("is-near-top", y < 112);
    if (y <= 48 && !companion.classList.contains("is-scared")) {
      companion.classList.add("is-scared");
      showThought(copy.scaredLine);
    } else if (y >= 72 && companion.classList.contains("is-scared")) {
      companion.classList.remove("is-scared");
    }
  }

  function bump(axis: "horizontal" | "vertical"): void {
    const now = performance.now();
    if (now - collisionAt < 850) return;
    collisionAt = now;
    companion.classList.remove("is-bumped");
    companion.dataset.squish = axis;
    void companion.offsetWidth;
    companion.classList.add("is-bumped");
    window.clearTimeout(bumpTimer);
    bumpTimer = window.setTimeout(() => {
      companion.classList.remove("is-bumped");
      delete companion.dataset.squish;
    }, 560);
    showThought(copy.collisionLine);
  }

  function onPointerMove(event: PointerEvent): void {
    if (!drag || drag.pointerId !== event.pointerId) return;
    const requestedX = event.clientX - drag.offsetX;
    const requestedY = event.clientY - drag.offsetY;
    const bounds = screenBounds();
    const hitHorizontalWall = requestedX < bounds.minX || requestedX > bounds.maxX;
    const hitVerticalWall = requestedY < bounds.minY || requestedY > bounds.maxY;
    if (!drag.moved && Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) > 5) {
      drag.moved = true;
      companion.classList.add("is-dragging");
    }
    if (!drag.moved) {
      drag.lastX = event.clientX;
      drag.lastY = event.clientY;
      return;
    }
    const movementX = event.clientX - drag.lastX;
    const movementY = event.clientY - drag.lastY;
    const now = performance.now();
    if (now - drag.lastMoveAt > 800) drag.shakeCount = 0;
    if (Math.abs(movementX) > 5) {
      if (drag.lastMoveX * movementX < 0) drag.shakeCount += 1;
      drag.lastMoveX = movementX;
    }
    if (Math.abs(movementY) > 5) {
      if (drag.lastMoveY * movementY < 0) drag.shakeCount += 1;
      drag.lastMoveY = movementY;
    }
    drag.lastX = event.clientX;
    drag.lastY = event.clientY;
    drag.lastMoveAt = now;
    if (drag.shakeCount >= 3 && !drag.dizzy) {
      drag.dizzy = true;
      showDizzyReaction();
    }
    setPosition(
      Math.max(bounds.minX, Math.min(bounds.maxX, requestedX)),
      Math.max(bounds.minY, Math.min(bounds.maxY, requestedY))
    );
    if (hitHorizontalWall || hitVerticalWall) {
      const horizontalOverflow = Math.max(bounds.minX - requestedX, requestedX - bounds.maxX, 0);
      const verticalOverflow = Math.max(bounds.minY - requestedY, requestedY - bounds.maxY, 0);
      bump(horizontalOverflow >= verticalOverflow ? "horizontal" : "vertical");
    }
    setScaredState();
  }

  function finishDrag(event: PointerEvent): void {
    if (!drag || drag.pointerId !== event.pointerId) return;
    const wasDragged = drag.moved;
    const wasDizzy = drag.dizzy;
    drag = null;
    companion.classList.remove("is-dragging");
    if (!wasDragged) return;
    suppressNextClick = true;
    window.setTimeout(() => { suppressNextClick = false; }, 0);
    if (!wasDizzy && !companion.classList.contains("is-scared") && performance.now() - collisionAt > 850) {
      showThought(copy.dragLine);
    }
    velocityX = 0;
    velocityY = 0;
    chooseDestination();
  }

  function updateGameScore(): void {
    gameScore.textContent = copy.gameProgress.replace("{count}", String(score));
  }

  function renderGameBoard(): void {
    for (const cell of gameCells) cell.classList.remove("is-snake", "is-snake-head", "is-food");
    for (let index = 0; index < snake.length; index += 1) {
      const segment = snake[index];
      if (!segment) throw new Error("The snake is missing a segment.");
      const cell = gameCells[segment.y * boardSize + segment.x];
      if (!cell) throw new Error("The snake moved outside its game board.");
      cell.classList.add(index === 0 ? "is-snake-head" : "is-snake");
    }
    if (food) {
      const foodCell = gameCells[food.y * boardSize + food.x];
      if (!foodCell) throw new Error("The food is outside the game board.");
      foodCell.classList.add("is-food");
    }
  }

  function placeFood(): CellPosition | null {
    const emptyCells: CellPosition[] = [];
    for (let row = 0; row < boardSize; row += 1) {
      for (let column = 0; column < boardSize; column += 1) {
        if (!snake.some(segment => segment.x === column && segment.y === row)) {
          emptyCells.push({ x: column, y: row });
        }
      }
    }
    if (emptyCells.length === 0) return null;
    return emptyCells[Math.floor(Math.random() * emptyCells.length)] ?? null;
  }

  function oppositeDirection(first: Direction, second: Direction): boolean {
    return (first === "up" && second === "down")
      || (first === "down" && second === "up")
      || (first === "left" && second === "right")
      || (first === "right" && second === "left");
  }

  function queueDirection(next: Direction): void {
    if (!oppositeDirection(nextDirection, next)) nextDirection = next;
  }

  function finishGame(won: boolean): void {
    gameEnded = true;
    window.clearInterval(gameTimer);
    gameTimer = 0;
    gameResult.textContent = won ? copy.gameSuccess : copy.gameOver;
    gameAgain.hidden = false;
  }

  function stepGame(): void {
    if (!gameOpen || gameEnded || !food) return;
    direction = nextDirection;
    const head = snake[0];
    if (!head) throw new Error("The snake has no head.");
    const nextHead = {
      x: head.x + (direction === "right" ? 1 : direction === "left" ? -1 : 0),
      y: head.y + (direction === "down" ? 1 : direction === "up" ? -1 : 0)
    };
    const eatsFood = nextHead.x === food.x && nextHead.y === food.y;
    const collisionBody = eatsFood ? snake : snake.slice(0, -1);
    if (
      nextHead.x < 0
      || nextHead.y < 0
      || nextHead.x >= boardSize
      || nextHead.y >= boardSize
      || collisionBody.some(segment => segment.x === nextHead.x && segment.y === nextHead.y)
    ) {
      finishGame(false);
      return;
    }
    snake.unshift(nextHead);
    if (eatsFood) {
      score += 1;
      updateGameScore();
      food = placeFood();
      if (!food) {
        renderGameBoard();
        finishGame(true);
        return;
      }
    } else {
      snake.pop();
    }
    renderGameBoard();
  }

  function resetGame(): void {
    window.clearInterval(gameTimer);
    gameTimer = 0;
    score = 0;
    gameEnded = false;
    direction = "right";
    nextDirection = "right";
    snake = [
      { x: 7, y: 8 },
      { x: 6, y: 8 },
      { x: 5, y: 8 }
    ];
    food = placeFood();
    gameResult.textContent = "";
    gameAgain.hidden = true;
    updateGameScore();
    renderGameBoard();
  }

  function startGame(): void {
    resetGame();
    gameTimer = window.setInterval(stepGame, 150);
  }

  function openGame(): void {
    window.clearTimeout(idleTimer);
    clearThought();
    gameOpen = true;
    gameBackdrop.hidden = false;
    startGame();
    gameClose.focus();
  }

  function closeGame(): void {
    if (!gameOpen) return;
    gameOpen = false;
    window.clearInterval(gameTimer);
    gameTimer = 0;
    gameBackdrop.hidden = true;
    button.focus();
    registerActivity();
  }

  button.addEventListener("pointerdown", event => {
    if (event.button !== 0) return;
    registerActivity();
    const rect = companion.getBoundingClientRect();
    drag = {
      pointerId: event.pointerId,
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top,
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
      lastX: event.clientX,
      lastY: event.clientY,
      lastMoveX: 0,
      lastMoveY: 0,
      lastMoveAt: performance.now(),
      shakeCount: 0,
      dizzy: false
    };
    button.setPointerCapture(event.pointerId);
  });
  button.addEventListener("pointermove", onPointerMove);
  button.addEventListener("pointerup", finishDrag);
  button.addEventListener("pointercancel", event => {
    if (drag?.pointerId === event.pointerId) {
      drag = null;
      companion.classList.remove("is-dragging");
    }
  });
  button.addEventListener("click", event => {
    if (suppressNextClick) {
      event.preventDefault();
      suppressNextClick = false;
      return;
    }
    clearThought();
    companion.classList.remove("is-celebrating");
    void companion.offsetWidth;
    companion.classList.add("is-celebrating");
    window.clearTimeout(animationTimer);
    animationTimer = window.setTimeout(() => companion.classList.remove("is-celebrating"), 1100);
  });

  gameYes.addEventListener("click", openGame);
  gameLater.addEventListener("click", clearThought);
  gameClose.addEventListener("click", closeGame);
  gameBackdrop.addEventListener("click", event => {
    if (event.target === gameBackdrop) closeGame();
  });
  gameBackdrop.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeGame();
    }
  });
  gameControls.addEventListener("click", event => {
    if (!(event.target instanceof Element)) return;
    const control = event.target.closest<HTMLButtonElement>("[data-direction]");
    if (!control || !gameControls.contains(control)) return;
    const next = control.dataset.direction;
    if (next === "up" || next === "down" || next === "left" || next === "right") {
      queueDirection(next);
    }
  });
  window.addEventListener("keydown", event => {
    if (!gameOpen) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeGame();
      return;
    }
    const keyDirections: Record<string, Direction> = {
      ArrowUp: "up",
      ArrowDown: "down",
      ArrowLeft: "left",
      ArrowRight: "right",
      w: "up",
      s: "down",
      a: "left",
      d: "right"
    };
    const next = keyDirections[event.key] ?? keyDirections[event.key.toLowerCase()];
    if (!next) return;
    event.preventDefault();
    queueDirection(next);
  });
  gameAgain.addEventListener("click", () => {
    startGame();
    gameClose.focus();
  });

  function isRobotInterface(target: EventTarget | null): boolean {
    return target instanceof Element && Boolean(target.closest("#robotCompanion, #robotGameBackdrop"));
  }
  const handleActivity = (event: Event) => {
    if (!isRobotInterface(event.target)) registerActivity();
  };
  window.addEventListener("pointerdown", handleActivity, { passive: true });
  window.addEventListener("keydown", handleActivity);
  window.addEventListener("scroll", handleActivity, true);
  window.addEventListener("touchstart", handleActivity, { passive: true });
  let lastPointerActivity = 0;
  window.addEventListener("pointermove", event => {
    if (event.pointerType === "mouse") {
      pointerX = event.clientX;
      pointerY = event.clientY;
    }
    if (isRobotInterface(event.target)) return;
    const now = performance.now();
    if (now - lastPointerActivity < 900) return;
    lastPointerActivity = now;
    registerActivity();
  }, { passive: true });
  document.documentElement.addEventListener("mouseleave", () => {
    pointerX = -1000;
    pointerY = -1000;
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) window.clearTimeout(idleTimer);
    else registerActivity();
  });

  function roam(now: number): void {
    if (!frameTime) frameTime = now;
    const elapsed = Math.min((now - frameTime) / 1000, .05);
    frameTime = now;
    if (!drag && !gameOpen && !companion.classList.contains("is-game-offer")) {
      if (now >= pauseUntil) {
        const dx = targetX - x;
        const dy = targetY - y;
        const distance = Math.hypot(dx, dy);
        if (distance < 10) {
          setPosition(targetX, targetY);
          velocityX = 0;
          velocityY = 0;
          companion.classList.remove("is-walking");
          chooseDestination(now);
        } else {
          let desiredX = dx / distance * 72;
          let desiredY = dy / distance * 72;
          const centerX = x + dimensions().width / 2;
          const centerY = y + dimensions().height / 2;
          const awayX = centerX - pointerX;
          const awayY = centerY - pointerY;
          const pointerDistance = Math.hypot(awayX, awayY);
          if (pointerDistance < 150 && pointerDistance > 0) {
            const push = (150 - pointerDistance) / 150 * 110;
            desiredX += awayX / pointerDistance * push;
            desiredY += awayY / pointerDistance * push;
          }
          const easing = 1 - Math.exp(-4.5 * elapsed);
          velocityX += (desiredX - velocityX) * easing;
          velocityY += (desiredY - velocityY) * easing;
          const speed = Math.hypot(velocityX, velocityY);
          const step = Math.min(distance, speed * elapsed);
          if (speed > 0) {
            const bounds = screenBounds();
            const nextX = Math.max(bounds.minX, Math.min(bounds.maxX, x + velocityX / speed * step));
            const nextY = Math.max(bounds.minY, Math.min(bounds.maxY, y + velocityY / speed * step));
            if (nextX === bounds.minX || nextX === bounds.maxX) velocityX *= -.28;
            if (nextY === bounds.minY || nextY === bounds.maxY) velocityY *= -.28;
            setPosition(nextX, nextY);
          }
          companion.classList.add("is-walking");
        }
      } else {
        velocityX *= Math.exp(-5 * elapsed);
        velocityY *= Math.exp(-5 * elapsed);
        companion.classList.remove("is-walking");
      }
    } else {
      companion.classList.remove("is-walking");
    }
    setScaredState();
    roamFrame = requestAnimationFrame(roam);
  }

  setPosition(x, y);
  chooseDestination();
  resetGame();
  window.addEventListener("resize", () => {
    const bounds = screenBounds();
    setPosition(Math.max(bounds.minX, Math.min(x, bounds.maxX)), Math.max(bounds.minY, Math.min(y, bounds.maxY)));
    setScaredState();
    chooseDestination();
  });
  return setVisible;
}
