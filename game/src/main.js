// Twin Lanterns: game state, input, markers, timer, hints and scoring.
import { LEVELS, PANEL_HEIGHT, PANEL_WIDTH } from "./levels.js";
import { drawHarborScene } from "./scene-harbor.js";
import { drawMarketScene } from "./scene-market.js";
import { drawGardenScene } from "./scene-garden.js";
import {
  playFoundChime,
  playHintSparkle,
  playTimeWarning,
  playWinFanfare,
  playWrongBuzz,
  setSoundEnabled,
} from "./audio.js";

const SCENE_PAINTERS = [drawHarborScene, drawMarketScene, drawGardenScene];
const WRONG_CLICK_SECONDS = 5;
const HINTS_PER_SCENE = 3;

const els = {
  left: document.getElementById("panel-left"),
  right: document.getElementById("panel-right"),
  remaining: document.getElementById("remaining-count"),
  remainingNote: document.getElementById("remaining-note"),
  found: document.getElementById("found-count"),
  dots: document.getElementById("progress-dots"),
  score: document.getElementById("score-value"),
  combo: document.getElementById("combo-note"),
  time: document.getElementById("time-value"),
  timeFill: document.getElementById("time-fill"),
  message: document.getElementById("message"),
  hint: document.getElementById("hint-button"),
  hintCount: document.getElementById("hint-count"),
  restart: document.getElementById("restart-button"),
  sound: document.getElementById("sound-button"),
  tabs: [...document.querySelectorAll("#level-tabs .tab")],
  overlay: document.getElementById("overlay"),
  overlayKicker: document.getElementById("overlay-kicker"),
  overlayTitle: document.getElementById("overlay-title"),
  overlayText: document.getElementById("overlay-text"),
  overlayStats: document.getElementById("overlay-stats"),
  next: document.getElementById("next-button"),
  again: document.getElementById("again-button"),
};

const state = {
  levelIndex: 0,
  found: new Set(),
  score: 0,
  combo: 0,
  bestCombo: 0,
  mistakes: 0,
  hintsLeft: HINTS_PER_SCENE,
  hintsUsed: 0,
  secondsLeft: LEVELS[0].seconds,
  playing: true,
  finished: false,
  hintUntil: 0,
  hintTarget: null,
  wrongMarks: [],
  floaters: [],
  ring: { x: PANEL_WIDTH / 2, y: PANEL_HEIGHT / 2, panel: 0, visible: false },
  lastTickSecond: -1,
  shotMode: false,
};

function currentLevel() {
  return LEVELS[state.levelIndex];
}

function remainingCount() {
  return currentLevel().differences.length - state.found.size;
}

function formatTime(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

function setMessage(text, kind = "") {
  els.message.textContent = text;
  els.message.className = kind;
}

function startLevel(index, keepScore = false) {
  state.levelIndex = index;
  state.found = new Set();
  state.combo = 0;
  state.bestCombo = 0;
  state.mistakes = 0;
  state.hintsLeft = HINTS_PER_SCENE;
  state.hintsUsed = 0;
  state.secondsLeft = currentLevel().seconds;
  state.playing = true;
  state.finished = false;
  state.hintTarget = null;
  state.wrongMarks = [];
  state.floaters = [];
  state.lastTickSecond = -1;
  if (!keepScore) state.score = 0;
  els.overlay.hidden = true;
  els.tabs.forEach((tab, i) => tab.classList.toggle("active", i === index));
  setMessage(`${currentLevel().name} — ${currentLevel().intro}`);
  refreshHud();
}

function refreshHud() {
  const level = currentLevel();
  const remaining = remainingCount();
  els.remaining.textContent = String(remaining);
  els.remainingNote.textContent =
    remaining === 0 ? "scene complete — nicely spotted" : remaining === 1 ? "one last difference hiding" : "still hiding in the pair";
  els.found.textContent = `${state.found.size} / ${level.differences.length}`;
  els.dots.innerHTML = level.differences
    .map((diff) => `<i class="${state.found.has(diff.id) ? "on" : ""}"></i>`)
    .join("");
  els.score.textContent = state.score.toLocaleString("en-US");
  els.combo.textContent = state.combo > 1 ? `combo x${state.combo} — keep the streak` : "find one to start a combo";
  els.time.textContent = formatTime(state.secondsLeft);
  const fraction = Math.max(0, Math.min(1, state.secondsLeft / level.seconds));
  els.timeFill.style.width = `${fraction * 100}%`;
  els.timeFill.classList.toggle("low", state.secondsLeft <= 30);
  els.hintCount.textContent = String(state.hintsLeft);
  els.hint.disabled = state.hintsLeft <= 0 || !state.playing;
}

function drawMarkers(ctx, now) {
  for (const diff of currentLevel().differences) {
    if (!state.found.has(diff.id)) continue;
    const pulse = 1 + Math.sin(now / 320 + diff.x) * 0.05;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, diff.r * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = "#2ee6c8";
    ctx.lineWidth = 5;
    ctx.shadowColor = "rgba(46, 230, 200, 0.9)";
    ctx.shadowBlur = 12;
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, diff.r * pulse + 5, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255, 247, 232, 0.85)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(diff.x + diff.r * 0.72, diff.y - diff.r * 0.72, 11, 0, Math.PI * 2);
    ctx.fillStyle = "#2ee6c8";
    ctx.fill();
    ctx.strokeStyle = "#0b3d34";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(diff.x + diff.r * 0.72 - 5, diff.y - diff.r * 0.72);
    ctx.lineTo(diff.x + diff.r * 0.72 - 1, diff.y - diff.r * 0.72 + 4);
    ctx.lineTo(diff.x + diff.r * 0.72 + 6, diff.y - diff.r * 0.72 - 5);
    ctx.stroke();
  }
}

function drawHintRing(ctx, now) {
  if (!state.hintTarget || now > state.hintUntil) return;
  const diff = state.hintTarget;
  const wave = (now % 900) / 900;
  for (const grow of [0, 16]) {
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, diff.r + 8 + wave * 14 + grow, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255, 179, 64, ${0.95 - wave * 0.7})`;
    ctx.lineWidth = 5;
    ctx.setLineDash([12, 9]);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.beginPath();
  ctx.arc(diff.x, diff.y - diff.r - 22, 7, 0, Math.PI * 2);
  ctx.fillStyle = "#ffb340";
  ctx.fill();
  ctx.strokeStyle = "rgba(20, 10, 0, 0.8)";
  ctx.lineWidth = 2.5;
  ctx.stroke();
}

function drawWrongMarks(ctx, panel, now) {
  state.wrongMarks = state.wrongMarks.filter((mark) => now - mark.at < 750);
  for (const mark of state.wrongMarks) {
    if (mark.panel !== panel) continue;
    const age = (now - mark.at) / 750;
    ctx.strokeStyle = `rgba(255, 93, 115, ${1 - age})`;
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    const s = 15 + age * 8;
    ctx.beginPath();
    ctx.moveTo(mark.x - s, mark.y - s);
    ctx.lineTo(mark.x + s, mark.y + s);
    ctx.moveTo(mark.x + s, mark.y - s);
    ctx.lineTo(mark.x - s, mark.y + s);
    ctx.stroke();
  }
}

function drawFloaters(ctx, panel, now) {
  state.floaters = state.floaters.filter((item) => now - item.at < 1300);
  ctx.font = "900 26px Trebuchet MS, sans-serif";
  ctx.textAlign = "center";
  for (const item of state.floaters) {
    if (item.panel !== panel) continue;
    const age = (now - item.at) / 1300;
    ctx.globalAlpha = 1 - age;
    ctx.fillStyle = "#ffe27a";
    ctx.strokeStyle = "rgba(40, 20, 0, 0.85)";
    ctx.lineWidth = 5;
    const y = item.y - 34 - age * 42;
    ctx.strokeText(item.text, item.x, y);
    ctx.fillText(item.text, item.x, y);
    ctx.globalAlpha = 1;
  }
}

function drawKeyboardRing(ctx, panel) {
  if (!state.ring.visible || state.ring.panel !== panel) return;
  ctx.beginPath();
  ctx.arc(state.ring.x, state.ring.y, 26, 0, Math.PI * 2);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 3.5;
  ctx.setLineDash([8, 6]);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.arc(state.ring.x, state.ring.y, 4, 0, Math.PI * 2);
  ctx.fillStyle = "#ffb340";
  ctx.fill();
}

function renderPanel(canvas, altered, panel, now) {
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, PANEL_WIDTH, PANEL_HEIGHT);
  SCENE_PAINTERS[state.levelIndex](ctx, altered);
  drawHintRing(ctx, now);
  drawMarkers(ctx, now);
  drawWrongMarks(ctx, panel, now);
  drawFloaters(ctx, panel, now);
  drawKeyboardRing(ctx, panel);
}

function render(now) {
  renderPanel(els.left, false, 0, now);
  renderPanel(els.right, true, 1, now);
}

function finishScene(won) {
  state.playing = false;
  state.finished = true;
  const level = currentLevel();
  if (won) {
    const timeBonus = Math.round(state.secondsLeft) * 5;
    state.score += timeBonus;
    playWinFanfare();
    els.overlayKicker.textContent = `${level.name} complete`;
    els.overlayTitle.textContent = "Every difference found";
    els.overlayText.textContent =
      `You spotted all ${level.differences.length} changes with ${formatTime(state.secondsLeft)} to spare. ` +
      `Time bonus +${timeBonus}. ${state.levelIndex < LEVELS.length - 1 ? "The next scene hides even more." : "That was the hardest scene — twin-lantern master."}`;
  } else {
    els.overlayKicker.textContent = "Time up";
    els.overlayTitle.textContent = `${remainingCount()} still hiding`;
    els.overlayText.textContent =
      `The lanterns dimmed on ${level.name}. You found ${state.found.size} of ${level.differences.length}. ` +
      "Try again and sweep each picture corner by corner.";
  }
  els.overlayStats.innerHTML =
    `<div><b>${state.score.toLocaleString("en-US")}</b><span>score</span></div>` +
    `<div><b>${state.found.size}/${level.differences.length}</b><span>found</span></div>` +
    `<div><b>x${Math.max(1, state.bestCombo)}</b><span>best combo</span></div>` +
    `<div><b>${state.mistakes}</b><span>mistakes</span></div>`;
  els.next.textContent = state.levelIndex < LEVELS.length - 1 ? "Next scene" : "Back to Harbor Dawn";
  els.overlay.hidden = false;
  refreshHud();
}

function markAt(x, y, panel) {
  if (!state.playing) return;
  const hit = currentLevel().differences.find(
    (diff) => !state.found.has(diff.id) && Math.hypot(diff.x - x, diff.y - y) <= diff.r + 8,
  );
  const now = performance.now();
  if (hit) {
    state.found.add(hit.id);
    state.combo += 1;
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    const points = 100 + (state.combo - 1) * 25;
    state.score += points;
    if (state.hintTarget && state.hintTarget.id === hit.id) state.hintTarget = null;
    state.floaters.push({ x: hit.x, y: hit.y, panel, at: now, text: `+${points}` });
    playFoundChime(state.combo);
    const left = remainingCount();
    setMessage(
      left === 0 ? `Found: ${hit.label}. That was the last one.` : `Found: ${hit.label}. ${left} remaining.`,
      "good",
    );
    refreshHud();
    if (left === 0) finishScene(true);
    return;
  }
  const already = currentLevel().differences.some(
    (diff) => state.found.has(diff.id) && Math.hypot(diff.x - x, diff.y - y) <= diff.r + 8,
  );
  if (already) {
    setMessage("Already marked — that lantern is lit. Keep hunting.");
    return;
  }
  state.combo = 0;
  state.mistakes += 1;
  state.secondsLeft = Math.max(0, state.secondsLeft - WRONG_CLICK_SECONDS);
  state.score = Math.max(0, state.score - 30);
  state.wrongMarks.push({ x, y, panel, at: now });
  playWrongBuzz();
  setMessage(`Not a difference. Minus ${WRONG_CLICK_SECONDS} seconds — ${remainingCount()} still remaining.`, "bad");
  refreshHud();
  if (state.secondsLeft <= 0) finishScene(false);
}

function useHint() {
  if (!state.playing || state.hintsLeft <= 0) return;
  const open = currentLevel().differences.filter((diff) => !state.found.has(diff.id));
  if (!open.length) return;
  state.hintTarget = open[Math.floor(Math.random() * open.length)];
  state.hintUntil = performance.now() + 2600;
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 50);
  playHintSparkle();
  setMessage(`Hint used: a golden ring circles one of the ${remainingCount()} remaining differences.`);
  refreshHud();
}

function panelPoint(event, canvas) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * PANEL_WIDTH,
    y: ((event.clientY - rect.top) / rect.height) * PANEL_HEIGHT,
  };
}

function bindPanel(canvas, panel) {
  canvas.addEventListener("pointerdown", (event) => {
    const point = panelPoint(event, canvas);
    state.ring = { x: point.x, y: point.y, panel, visible: false };
    markAt(point.x, point.y, panel);
  });
  canvas.addEventListener("focus", () => {
    state.ring.panel = panel;
    state.ring.visible = true;
  });
}

function handleKeys(event) {
  const step = event.shiftKey ? 42 : 18;
  const key = event.key.toLowerCase();
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(key)) event.preventDefault();
  if (key === "arrowleft") state.ring.x = Math.max(10, state.ring.x - step);
  else if (key === "arrowright") state.ring.x = Math.min(PANEL_WIDTH - 10, state.ring.x + step);
  else if (key === "arrowup") state.ring.y = Math.max(10, state.ring.y - step);
  else if (key === "arrowdown") state.ring.y = Math.min(PANEL_HEIGHT - 10, state.ring.y + step);
  else if (key === "tab") {
    state.ring.panel = state.ring.panel === 0 ? 1 : 0;
    state.ring.visible = true;
    return;
  } else if (key === "enter" || key === " ") {
    markAt(state.ring.x, state.ring.y, state.ring.panel);
    return;
  } else if (key === "h") return useHint();
  else if (key === "r") return startLevel(state.levelIndex);
  else if (["1", "2", "3"].includes(key)) return startLevel(Number(key) - 1);
  else return;
  state.ring.visible = true;
}

let previousFrame = performance.now();
function frame(now) {
  const elapsed = Math.min(0.1, (now - previousFrame) / 1000);
  previousFrame = now;
  if (state.playing && !state.shotMode) {
    state.secondsLeft = Math.max(0, state.secondsLeft - elapsed);
    const whole = Math.ceil(state.secondsLeft);
    if (whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      if (whole <= 10 && whole > 0) playTimeWarning();
      refreshHud();
    }
    if (state.secondsLeft <= 0) finishScene(false);
  }
  render(now);
  requestAnimationFrame(frame);
}

function applyShotMode(name) {
  // Deterministic poses so the maker can photograph real states of the game.
  state.shotMode = true;
  if (name === "cover") {
    startLevel(1);
    ["roof-cat", "awning", "big-lantern", "apples"].forEach((id) => state.found.add(id));
    state.score = 1450;
    state.combo = 4;
    state.bestCombo = 4;
    state.secondsLeft = 132;
    setMessage("Found: the great lantern changed colour. 5 remaining.", "good");
  } else if (name === "harbor") {
    startLevel(0);
    ["flag", "lighthouse-window"].forEach((id) => state.found.add(id));
    state.score = 625;
    state.combo = 2;
    state.secondsLeft = 154;
    setMessage("Found: the lighthouse window went dark. 5 remaining.", "good");
  } else if (name === "garden") {
    startLevel(2);
    ["planet-ring", "owl", "butterfly", "mushroom", "bench-book"].forEach((id) => state.found.add(id));
    state.score = 1980;
    state.combo = 5;
    state.bestCombo = 5;
    state.secondsLeft = 171;
    state.hintsLeft = 2;
    state.hintTarget = currentLevel().differences.find((diff) => diff.id === "fountain-orb");
    state.hintUntil = performance.now() + 60000;
    setMessage("Hint used: a golden ring circles one of the 6 remaining differences.");
  } else if (name === "win") {
    startLevel(0);
    currentLevel().differences.forEach((diff) => state.found.add(diff.id));
    state.score = 2200;
    state.bestCombo = 7;
    state.secondsLeft = 96;
    setMessage("Found: the jumping fish is gone. That was the last one.", "good");
    finishScene(true);
  }
  refreshHud();
}

bindPanel(els.left, 0);
bindPanel(els.right, 1);
document.addEventListener("keydown", handleKeys);
els.tabs.forEach((tab) => tab.addEventListener("click", () => startLevel(Number(tab.dataset.level))));
els.hint.addEventListener("click", useHint);
els.restart.addEventListener("click", () => startLevel(state.levelIndex));
els.again.addEventListener("click", () => startLevel(state.levelIndex));
els.next.addEventListener("click", () => {
  const nextIndex = state.levelIndex < LEVELS.length - 1 ? state.levelIndex + 1 : 0;
  startLevel(nextIndex, true);
});
els.sound.addEventListener("click", () => {
  const on = els.sound.getAttribute("aria-pressed") !== "true";
  els.sound.setAttribute("aria-pressed", String(on));
  els.sound.textContent = on ? "Sound on" : "Sound off";
  setSoundEnabled(on);
});

const shot = new URLSearchParams(window.location.search).get("shot");
if (shot) applyShotMode(shot);
else startLevel(0);
requestAnimationFrame(frame);
