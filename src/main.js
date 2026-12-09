import { AIDirector, PHASE_INTENSE, PHASE_RELAX } from './ai/director.js';
import { EnemyFSM, STATE_FLEE } from './ai/fsm.js';
import { renderGame } from './ui/renderer.js';

const WIDTH = 640;
const HEIGHT = 420;
const PLAYER_SPEED = 190;
const ENEMY_START = { x: WIDTH - 60, y: HEIGHT / 2 };

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
canvas.width = WIDTH;
canvas.height = HEIGHT;

const scoreEl = document.getElementById('score-value');
const stateEl = document.getElementById('fsm-state-value');
const directorEl = document.getElementById('director-phase-value');
const restartBtn = document.getElementById('restart-btn');

const keys = new Set();
let state = null;
let lastTime = performance.now();

function createPellets() {
  const pellets = [];
  for (let y = 40; y <= HEIGHT - 40; y += 68) {
    for (let x = 45; x <= WIDTH - 45; x += 78) {
      const isPower =
        (x === 45 && y === 40) || (x > WIDTH - 100 && y > HEIGHT - 100);
      pellets.push({ x, y, power: isPower, eaten: false });
    }
  }
  return pellets;
}

function isNear(a, b, radius) {
  return Math.hypot(a.x - b.x, a.y - b.y) < radius;
}

function keepInsideArena(position, margin) {
  position.x = Math.max(margin, Math.min(WIDTH - margin, position.x));
  position.y = Math.max(margin, Math.min(HEIGHT - margin, position.y));
}

function resetGame() {
  const director = new AIDirector();
  const initial = director.getSettings();

  state = {
    width: WIDTH,
    height: HEIGHT,
    player: { x: 80, y: HEIGHT / 2 },
    enemy: { x: ENEMY_START.x, y: ENEMY_START.y, radius: initial.enemyRadius },
    pellets: createPellets(),
    fsm: new EnemyFSM(5),
    director,
    score: 0,
    gameOver: false,
    won: false
  };
  updateHud();
}

function updateHud() {
  scoreEl.textContent = String(state.score);
  stateEl.textContent = state.fsm.state;
  stateEl.className = state.fsm.state === STATE_FLEE ? 'badge-flee' : 'badge-chase';

  const phase = state.director.phase;
  directorEl.textContent = phase;
  if (phase === PHASE_INTENSE) {
    directorEl.className = 'badge-chase';
  } else if (phase === PHASE_RELAX) {
    directorEl.className = 'badge-flee';
  } else {
    directorEl.className = 'badge-calm';
  }
}

function update(elapsedSeconds) {
  if (state.gameOver || state.won) {
    return;
  }

  if (keys.has('ArrowUp') || keys.has('KeyW')) state.player.y -= PLAYER_SPEED * elapsedSeconds;
  if (keys.has('ArrowDown') || keys.has('KeyS')) state.player.y += PLAYER_SPEED * elapsedSeconds;
  if (keys.has('ArrowLeft') || keys.has('KeyA')) state.player.x -= PLAYER_SPEED * elapsedSeconds;
  if (keys.has('ArrowRight') || keys.has('KeyD')) state.player.x += PLAYER_SPEED * elapsedSeconds;
  keepInsideArena(state.player, 15);

  state.fsm.update(elapsedSeconds);
  state.director.update(elapsedSeconds, state.score);

  const settings = state.director.getSettings();
  state.enemy.radius = settings.enemyRadius;

  for (const pellet of state.pellets) {
    if (!pellet.eaten && isNear(state.player, pellet, 18)) {
      pellet.eaten = true;
      state.score += pellet.power ? 50 : 10;
      if (pellet.power) {
        state.fsm.triggerPowerPellet();
      }
    }
  }

  if (state.pellets.every((p) => p.eaten)) {
    state.won = true;
  }

  const direction = state.fsm.state === STATE_FLEE ? -1 : 1;
  const step = settings.enemySpeed * elapsedSeconds;

  if (state.player.x > state.enemy.x) state.enemy.x += step * direction;
  else if (state.player.x < state.enemy.x) state.enemy.x -= step * direction;

  if (state.player.y > state.enemy.y) state.enemy.y += step * direction;
  else if (state.player.y < state.enemy.y) state.enemy.y -= step * direction;

  keepInsideArena(state.enemy, state.enemy.radius);

  if (isNear(state.enemy, state.player, state.enemy.radius + 12)) {
    if (state.fsm.state === STATE_FLEE) {
      state.score += 100;
      state.enemy.x = ENEMY_START.x;
      state.enemy.y = ENEMY_START.y;
    } else {
      state.gameOver = true;
    }
  }

  updateHud();
}

function loop(now) {
  const elapsedSeconds = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  update(elapsedSeconds);
  renderGame(ctx, state);
  requestAnimationFrame(loop);
}

window.addEventListener('keydown', (e) => keys.add(e.code));
window.addEventListener('keyup', (e) => keys.delete(e.code));
restartBtn.addEventListener('click', resetGame);

resetGame();
requestAnimationFrame(loop);
