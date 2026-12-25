export type RobotCompanionCopy = {
  buttonLabel: string;
  welcomeLine: string;
  dragLine: string;
  shakenLine: string;
  collisionLines: string[];
  allWallsLine: string;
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
  const ghostPath = "M50 7C29 7 14 23 14 45v4c-5 3-8 7-8 13 0 5 3 9 8 11v5c0 3 2 5 5 4 4-1 6-4 9-5 4 0 8 2 12 7 3 4 7 9 10 11 3-2 7-7 10-11 4-5 8-7 12-7 3 1 5 4 9 5 3 1 5-1 5-4v-5c5-2 8-6 8-11 0-6-3-10-8-13v-4C86 23 71 7 50 7Z";
  return `<div class="robot-companion is-hidden" id="robotCompanion" data-face="normal" aria-hidden="true" inert>
    <div class="robot-thought" id="robotThought">
      <span class="robot-thought-text" id="robotThoughtText" role="status" aria-live="polite" aria-atomic="true"></span>
      <div class="robot-offer-actions" id="robotGameOffer" hidden>
        <button class="robot-offer-button is-primary" id="robotGameYes" type="button">${copy.gameYes}</button>
        <button class="robot-offer-button" id="robotGameLater" type="button">${copy.gameLater}</button>
      </div>
    </div>
    <div class="robot-hearts" aria-hidden="true"><span>♥</span><span>♥</span><span>♥</span></div>
    <button class="robot-button" id="robotButton" type="button" aria-label="${copy.buttonLabel}">
      <svg class="robot-illustration" viewBox="0 0 100 120" aria-hidden="true">
        <ellipse cx="50" cy="106" rx="26" ry="2.5" class="robot-shadow"/>
        <defs>
          <radialGradient id="robotGhostFill" cx="33%" cy="18%" r="86%">
            <stop offset="0%" stop-color="#fff" stop-opacity=".99"/>
            <stop offset="30%" stop-color="#f8f8fb" stop-opacity=".99"/>
            <stop offset="68%" stop-color="#e2e3e8" stop-opacity=".98"/>
            <stop offset="100%" stop-color="#b8bbc4" stop-opacity=".96"/>
          </linearGradient>
          <filter id="robotGhostBlur" x="-30%" y="-25%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.5"/>
          </filter>
        </defs>
        <g class="robot-ghost">
            <g class="robot-ghost-shape" transform="translate(0 -6)">
              <path d="${ghostPath}" class="robot-ghost-aura"/>
              <path d="${ghostPath}" class="robot-ghost-body"/>
              <path d="M20 40C22 23 33 12 48 10" class="robot-ghost-soft-highlight"/>
              <g class="robot-ghost-face">
                <g class="robot-ghost-eyes">
                  <g class="robot-ghost-normal-eyes">
                    <ellipse cx="36" cy="52" rx="6" ry="9" class="robot-ghost-eye"/>
                    <ellipse cx="64" cy="52" rx="6" ry="9" class="robot-ghost-eye"/>
                    <circle cx="33" cy="47" r="1.2" class="robot-ghost-eye-highlight"/>
                    <circle cx="67" cy="47" r="1.2" class="robot-ghost-eye-highlight"/>
                  </g>
                  <g class="robot-ghost-smile-eyes">
                    <path d="m29 54 7-7 7 7m14 0 7-7 7 7" class="robot-ghost-smile-eye"/>
                  </g>
                  <g class="robot-ghost-fear-eyes">
                    <ellipse cx="36" cy="52" rx="7" ry="10" class="robot-ghost-eye"/>
                    <ellipse cx="64" cy="52" rx="7" ry="10" class="robot-ghost-eye"/>
                    <path d="M29 42q7-4 14 0m14 0q7-4 14 0" class="robot-ghost-expression-line"/>
                    <ellipse cx="50" cy="72" rx="3" ry="4" class="robot-ghost-expression-mouth"/>
                  </g>
                  <g class="robot-ghost-pain-eyes">
                    <path d="m30 48 11 11m0-11L30 59m28-11 11 11m0-11L58 59M45 72q2-3 5 0t5 0" class="robot-ghost-expression-line"/>
                  </g>
                  <g class="robot-ghost-annoyed-eyes">
                    <ellipse cx="36" cy="54" rx="5" ry="7" class="robot-ghost-eye"/>
                    <ellipse cx="64" cy="54" rx="5" ry="7" class="robot-ghost-eye"/>
                    <path d="m28 46 14 5m30-5-14 5M46 73h8" class="robot-ghost-expression-line"/>
                  </g>
                  <g class="robot-ghost-curious-eyes">
                    <ellipse cx="36" cy="52" rx="5" ry="8" class="robot-ghost-eye"/>
                    <ellipse cx="64" cy="51" rx="7" ry="10" class="robot-ghost-eye"/>
                    <path d="M29 42q7-5 14-1" class="robot-ghost-expression-line"/>
                    <ellipse cx="50" cy="72" rx="2.5" ry="3" class="robot-ghost-expression-mouth"/>
                  </g>
                  <g class="robot-ghost-spirals">
                    <g class="robot-ghost-spiral-eye">
                      <path d="M36 44c-5 0-9 4-9 9 0 5 4 9 9 9 5 0 9-4 9-9 0-4-3-7-7-7-4 0-7 3-7 7 0 3 2 5 5 5 2 0 4-2 4-4 0-2-1-3-3-3" class="robot-ghost-spiral"/>
                    </g>
                    <g class="robot-ghost-spiral-eye" transform="translate(100 0) scale(-1 1)">
                      <path d="M36 44c-5 0-9 4-9 9 0 5 4 9 9 9 5 0 9-4 9-9 0-4-3-7-7-7-4 0-7 3-7 7 0 3 2 5 5 5 2 0 4-2 4-4 0-2-1-3-3-3" class="robot-ghost-spiral"/>
                    </g>
                </g>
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
  const thought = required<HTMLElement>("#robotThought");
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
  const savedCorner = localStorage.getItem("abyss-robot-pinned-corner");
  let pinnedCorner: RobotCorner | null = isRobotCorner(savedCorner) ? savedCorner : null;
  const boardSize = 16;
  type Direction = "up" | "down" | "left" | "right";
  type CellPosition = { x: number; y: number };
  type RobotCorner = "top-left" | "top-right" | "bottom-left" | "bottom-right";
  type RobotWall = "left" | "right" | "top" | "bottom";
  type DragState = {
    pointerId: number;
    offsetX: number;
    offsetY: number;
    startX: number;
    startY: number;
    moved: boolean;
    grabbed: boolean;
    grabStartedAt: number | null;
    lastX: number;
    lastY: number;
    lastMoveX: number;
    lastMoveY: number;
    lastMoveAt: number;
    shakeCount: number;
    dizzy: boolean;
  };
  function isRobotCorner(value: string | null): value is RobotCorner {
    return value === "top-left" || value === "top-right" || value === "bottom-left" || value === "bottom-right";
  }
  let thoughtTimer = 0;
  let idleTimer = 0;
  let animationTimer = 0;
  let bumpTimer = 0;
  let dizzyTimer = 0;
  let frameTime = 0;
  let collisionAt = 0;
  let roamFrame = 0;
  let gameTimer = 0;
  let collisionLineIndex = 0;
  let suppressNextClick = false;
  let offerShownForIdle = false;
  let welcomeShown = window.sessionStorage.getItem("abyss-robot-welcome-shown") === "true";
  let gameOpen = false;
  let gameEnded = false;
  let score = 0;
  let snake: CellPosition[] = [];
  let direction: Direction = "right";
  let nextDirection: Direction = "right";
  let food: CellPosition | null = null;
  const wallHits = new Set<RobotWall>();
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
  const cornerPosition = (corner: RobotCorner) => {
    const bounds = screenBounds();
    return {
      x: corner.endsWith("left") ? bounds.minX : bounds.maxX,
      y: corner.startsWith("top") ? bounds.minY : bounds.maxY
    };
  };
  const findCorner = (positionX: number, positionY: number): RobotCorner | null => {
    const bounds = screenBounds();
    const corners: Array<{ corner: RobotCorner; x: number; y: number }> = [
      { corner: "top-left", x: bounds.minX, y: bounds.minY },
      { corner: "top-right", x: bounds.maxX, y: bounds.minY },
      { corner: "bottom-left", x: bounds.minX, y: bounds.maxY },
      { corner: "bottom-right", x: bounds.maxX, y: bounds.maxY }
    ];
    let nearest: RobotCorner | null = null;
    let nearestDistance = 72;
    for (const corner of corners) {
      const distance = Math.hypot(positionX - corner.x, positionY - corner.y);
      if (distance <= nearestDistance) {
        nearest = corner.corner;
        nearestDistance = distance;
      }
    }
    return nearest;
  };
  const escapeDirections: Array<[number, number]> = [
    [0, -1], [1, 0], [0, 1], [-1, 0],
    [.707, -.707], [.707, .707], [-.707, .707], [-.707, -.707]
  ];
  const grabHoldDuration = 340;
  const grabTolerance = 18;
  const initialBounds = roamBounds();
  const initialXInset = Math.min(40, (initialBounds.maxX - initialBounds.minX) / 2);
  const initialYInset = Math.min(40, (initialBounds.maxY - initialBounds.minY) / 2);
  const initialPosition = pinnedCorner
    ? cornerPosition(pinnedCorner)
    : {
      x: initialBounds.minX + initialXInset + Math.random() * Math.max(0, initialBounds.maxX - initialBounds.minX - initialXInset * 2),
      y: initialBounds.minY + initialYInset + Math.random() * Math.max(0, initialBounds.maxY - initialBounds.minY - initialYInset * 2)
    };
  let x = initialPosition.x;
  let y = initialPosition.y;
  let targetX = x;
  let targetY = y;
  let pointerX = -1000;
  let pointerY = -1000;
  let hasPointer = false;

  function setPosition(nextX: number, nextY: number): void {
    x = nextX;
    y = nextY;
    companion.classList.toggle("is-right-side", x + dimensions().width / 2 > window.innerWidth / 2);
    companion.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }

  function chooseDestination(): void {
    const bounds = roamBounds();
    targetX = bounds.minX + Math.random() * Math.max(0, bounds.maxX - bounds.minX);
    targetY = bounds.minY + Math.random() * Math.max(0, bounds.maxY - bounds.minY);
  }

  function clearThought(): void {
    window.clearTimeout(thoughtTimer);
    thoughtText.textContent = "";
    gameOffer.hidden = true;
    companion.classList.remove("is-speaking", "is-game-offer");
    restoreThought();
  }

  function restoreThought(): void {
    thought.classList.remove("is-floating-offer", "is-floating-right", "is-floating-near-top");
    thought.style.removeProperty("left");
    thought.style.removeProperty("top");
    if (thought.parentElement !== companion) companion.insertBefore(thought, companion.firstChild);
  }

  function showThought(message: string): void {
    window.clearTimeout(thoughtTimer);
    restoreThought();
    thoughtText.textContent = message;
    gameOffer.hidden = true;
    companion.classList.remove("is-game-offer");
    companion.classList.add("is-speaking");
    thoughtTimer = window.setTimeout(() => companion.classList.remove("is-speaking"), 15000);
  }

  function updateFace(): void {
    const face = companion.classList.contains("is-dizzy") ? "dizzy"
      : companion.classList.contains("is-celebrating") ? "happy"
        : companion.classList.contains("is-scared") ? "scared"
          : companion.classList.contains("is-bumped") ? "pain"
            : companion.classList.contains("is-evading") ? "annoyed"
              : companion.classList.contains("is-curious") ? "curious"
                : "normal";
    if (companion.dataset.face !== face) companion.dataset.face = face;
  }

  function showDizzyReaction(): void {
    companion.classList.add("is-dizzy");
    updateFace();
    window.clearTimeout(dizzyTimer);
    dizzyTimer = window.setTimeout(() => {
      companion.classList.remove("is-dizzy");
      updateFace();
    }, 1800);
    showThought(copy.shakenLine);
  }

  function showGameOffer(): void {
    window.clearTimeout(thoughtTimer);
    const bounds = thought.getBoundingClientRect();
    const left = Math.max(12, Math.min(bounds.left, window.innerWidth - bounds.width - 12));
    const top = Math.max(12, Math.min(bounds.top, window.innerHeight - bounds.height - 12));
    root.appendChild(thought);
    thought.classList.add("is-floating-offer");
    thought.classList.toggle("is-floating-right", companion.classList.contains("is-right-side"));
    thought.classList.toggle("is-floating-near-top", companion.classList.contains("is-near-top"));
    thought.style.left = `${left}px`;
    thought.style.top = `${top}px`;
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
      offerShownForIdle = false;
      companion.classList.remove("is-dizzy");
      updateFace();
      clearThought();
      window.cancelAnimationFrame(roamFrame);
      return;
    }
    scheduleIdleOffer();
    if (!welcomeShown) {
      welcomeShown = true;
      window.sessionStorage.setItem("abyss-robot-welcome-shown", "true");
      showThought(copy.welcomeLine);
    }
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
    updateFace();
  }

  function bump(axis: "horizontal" | "vertical", wall: RobotWall): void {
    const now = performance.now();
    if (now - collisionAt < 850) return;
    collisionAt = now;
    companion.classList.remove("is-bumped");
    companion.dataset.squish = axis;
    void companion.offsetWidth;
    companion.classList.add("is-bumped");
    updateFace();
    window.clearTimeout(bumpTimer);
    bumpTimer = window.setTimeout(() => {
      companion.classList.remove("is-bumped");
      delete companion.dataset.squish;
      updateFace();
    }, 560);
    wallHits.add(wall);
    if (wallHits.size === 4) {
      wallHits.clear();
      showThought(copy.allWallsLine);
      return;
    }
    const line = copy.collisionLines[collisionLineIndex % copy.collisionLines.length];
    if (!line) throw new Error("The robot companion needs at least one wall reaction.");
    collisionLineIndex += 1;
    showThought(line);
  }

  function onPointerMove(event: PointerEvent): void {
    if (!drag || drag.pointerId !== event.pointerId || !drag.grabbed) return;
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
      const horizontalHit = horizontalOverflow >= verticalOverflow;
      const wall: RobotWall = horizontalHit
        ? requestedX < bounds.minX ? "left" : "right"
        : requestedY < bounds.minY ? "top" : "bottom";
      bump(horizontalHit ? "horizontal" : "vertical", wall);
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
    pinnedCorner = findCorner(x, y);
    if (pinnedCorner) {
      localStorage.setItem("abyss-robot-pinned-corner", pinnedCorner);
      const position = cornerPosition(pinnedCorner);
      setPosition(position.x, position.y);
    } else {
      localStorage.removeItem("abyss-robot-pinned-corner");
    }
    if (!wasDizzy && !companion.classList.contains("is-scared") && performance.now() - collisionAt > 850) {
      showThought(copy.dragLine);
    }
    if (!pinnedCorner) chooseDestination();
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
      grabbed: event.pointerType !== "mouse" || pinnedCorner !== null,
      grabStartedAt: null,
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
    updateFace();
    window.clearTimeout(animationTimer);
    animationTimer = window.setTimeout(() => {
      companion.classList.remove("is-celebrating");
      updateFace();
    }, 1100);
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
      hasPointer = true;
    }
    if (isRobotInterface(event.target)) return;
    const now = performance.now();
    if (now - lastPointerActivity < 900) return;
    lastPointerActivity = now;
    registerActivity();
  }, { passive: true });
  window.addEventListener("pointerdown", event => {
    if (event.pointerType !== "mouse") return;
    pointerX = event.clientX;
    pointerY = event.clientY;
    hasPointer = true;
  }, { passive: true });
  window.addEventListener("pointerout", event => {
    if (event.pointerType === "mouse" && !event.relatedTarget) hasPointer = false;
  }, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) window.clearTimeout(idleTimer);
    else registerActivity();
  });

  function roam(now: number): void {
    if (!frameTime) frameTime = now;
    const elapsed = Math.min((now - frameTime) / 1000, .05);
    frameTime = now;
    if ((!drag || !drag.grabbed) && !pinnedCorner && !gameOpen) {
      const bounds = roamBounds();
      const size = dimensions();
      const centerX = x + size.width / 2;
      const centerY = y + size.height / 2;
      let evading = false;
      let curious = false;
      const buttonBounds = button.getBoundingClientRect();
      const buttonCenterX = (buttonBounds.left + buttonBounds.right) / 2;
      const buttonCenterY = (buttonBounds.top + buttonBounds.bottom) / 2;
      const pointerOverButton = hasPointer
        && pointerX >= buttonBounds.left
        && pointerX <= buttonBounds.right
        && pointerY >= buttonBounds.top
        && pointerY <= buttonBounds.bottom;
      if (drag && !drag.grabbed) {
        const closeToCenter = hasPointer
          && Math.hypot(pointerX - buttonCenterX, pointerY - buttonCenterY) <= grabTolerance;
        if (closeToCenter) {
          if (drag.grabStartedAt === null) drag.grabStartedAt = now;
          if (now - drag.grabStartedAt >= grabHoldDuration) {
            drag.grabbed = true;
            drag.grabStartedAt = null;
            drag.offsetX = pointerX - x;
            drag.offsetY = pointerY - y;
            drag.startX = pointerX;
            drag.startY = pointerY;
            drag.lastX = pointerX;
            drag.lastY = pointerY;
          }
        } else {
          drag.grabStartedAt = null;
        }
      }
      if (pointerOverButton) {
        curious = true;
      } else if (hasPointer && !companion.classList.contains("is-game-offer")) {
        const awayX = centerX - pointerX;
        const awayY = centerY - pointerY;
        const distance = Math.hypot(awayX, awayY);
        if (distance < 165) {
          const directDirection: [number, number] = distance > 1
            ? [awayX / distance, awayY / distance]
            : [1, 0];
          let bestDistance = distance;
          targetX = x;
          targetY = y;
          for (const [directionX, directionY] of [directDirection, ...escapeDirections]) {
            const candidateX = Math.max(bounds.minX, Math.min(bounds.maxX, x + directionX * 210));
            const candidateY = Math.max(bounds.minY, Math.min(bounds.maxY, y + directionY * 210));
            const candidateDistance = Math.hypot(candidateX + size.width / 2 - pointerX, candidateY + size.height / 2 - pointerY);
            if (candidateDistance > bestDistance) {
              bestDistance = candidateDistance;
              targetX = candidateX;
              targetY = candidateY;
            }
          }
          evading = true;
        } else if (distance < 280) {
          curious = true;
        }
      }
      const wasEvading = companion.classList.contains("is-evading");
      companion.classList.toggle("is-evading", evading);
      companion.classList.toggle("is-curious", curious);
      updateFace();
      if (!evading && wasEvading) chooseDestination();
      if (Math.hypot(targetX - x, targetY - y) < 2) chooseDestination();
      const dx = targetX - x;
      const dy = targetY - y;
      const distance = Math.hypot(dx, dy);
      const speed = evading ? 240 : 58;
      const step = Math.min(distance, speed * elapsed);
      if (distance > 0) {
        setPosition(x + dx / distance * step, y + dy / distance * step);
      }
      companion.classList.add("is-walking");
    } else {
      companion.classList.remove("is-walking");
    }
    setScaredState();
    roamFrame = requestAnimationFrame(roam);
  }

  setPosition(x, y);
  if (!pinnedCorner) chooseDestination();
  resetGame();
  window.addEventListener("resize", () => {
    const bounds = screenBounds();
    if (pinnedCorner) {
      const position = cornerPosition(pinnedCorner);
      setPosition(position.x, position.y);
    } else {
      setPosition(Math.max(bounds.minX, Math.min(x, bounds.maxX)), Math.max(bounds.minY, Math.min(y, bounds.maxY)));
    }
    setScaredState();
    if (!pinnedCorner) chooseDestination();
  });
  return setVisible;
}
