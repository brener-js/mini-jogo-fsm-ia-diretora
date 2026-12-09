export const PHASE_CALM = 'CALMO';
export const PHASE_INTENSE = 'INTENSO';
export const PHASE_RELAX = 'PAUSA';

const PHASE_SETTINGS = {
  [PHASE_CALM]: { enemyRadius: 12, enemySpeed: 80 },
  [PHASE_INTENSE]: { enemyRadius: 20, enemySpeed: 135 },
  [PHASE_RELAX]: { enemyRadius: 10, enemySpeed: 55 }
};

/**
 * IA Diretora simples que controla o ritmo do jogo entre fases de
 * calma, intensidade e pausa, ajustando tamanho e velocidade do inimigo.
 */
export class AIDirector {
  constructor() {
    this.phase = PHASE_CALM;
    this.phaseTimer = 0;
  }

  getSettings() {
    return {
      phase: this.phase,
      ...PHASE_SETTINGS[this.phase]
    };
  }

  update(elapsedSeconds, score) {
    this.phaseTimer += elapsedSeconds;

    if (this.phase === PHASE_CALM && (score >= 40 || this.phaseTimer >= 8)) {
      this.phase = PHASE_INTENSE;
      this.phaseTimer = 0;
      return;
    }

    if (this.phase === PHASE_INTENSE && this.phaseTimer >= 10) {
      this.phase = PHASE_RELAX;
      this.phaseTimer = 0;
      return;
    }

    if (this.phase === PHASE_RELAX && this.phaseTimer >= 5) {
      this.phase = PHASE_CALM;
      this.phaseTimer = 0;
    }
  }

  reset() {
    this.phase = PHASE_CALM;
    this.phaseTimer = 0;
  }
}
