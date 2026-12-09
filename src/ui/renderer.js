import { STATE_FLEE } from '../ai/fsm.js';

export function renderGame(ctx, state) {
  const { width, height, pellets, player, enemy, fsm, gameOver, won } = state;

  ctx.fillStyle = '#111827';
  ctx.fillRect(0, 0, width, height);

  for (const pellet of pellets) {
    if (pellet.eaten) {
      continue;
    }
    ctx.beginPath();
    ctx.fillStyle = pellet.power ? '#f59e0b' : '#fde68a';
    ctx.arc(pellet.x, pellet.y, pellet.power ? 8 : 3.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.beginPath();
  ctx.fillStyle = fsm.state === STATE_FLEE ? '#3b82f6' : '#ef4444';
  ctx.arc(enemy.x, enemy.y, enemy.radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.fillStyle = '#22c55e';
  ctx.arc(player.x, player.y, 13, 0, Math.PI * 2);
  ctx.fill();

  if (gameOver || won) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(won ? 'Voce venceu!' : 'Fim de jogo!', width / 2, height / 2);
  }
}
