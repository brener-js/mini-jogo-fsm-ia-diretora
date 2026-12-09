export const STATE_CHASE = 'CHASE';
export const STATE_FLEE = 'FLEE';

/**
 * Máquina de Estados Finitos para o inimigo:
 * - CHASE: persegue o jogador.
 * - FLEE: foge do jogador enquanto durar o efeito do poder.
 */
export class EnemyFSM {
  constructor(fleeDurationSec = 5) {
    this.state = STATE_CHASE;
    this.fleeDurationSec = fleeDurationSec;
    this.fleeTimer = 0;
  }

  triggerPowerPellet() {
    this.state = STATE_FLEE;
    this.fleeTimer = this.fleeDurationSec;
  }

  update(elapsedSeconds) {
    if (this.state === STATE_FLEE) {
      this.fleeTimer -= elapsedSeconds;
      if (this.fleeTimer <= 0) {
        this.fleeTimer = 0;
        this.state = STATE_CHASE;
      }
    }
  }

  reset() {
    this.state = STATE_CHASE;
    this.fleeTimer = 0;
  }
}
