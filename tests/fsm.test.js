import { describe, expect, test } from '@jest/globals';
import { EnemyFSM, STATE_CHASE, STATE_FLEE } from '../src/ai/fsm.js';

describe('Maquina de Estados Finitos (EnemyFSM)', () => {
  test('inicia em CHASE e muda para FLEE ao pegar uma bolinha laranja', () => {
    const fsm = new EnemyFSM(5);
    expect(fsm.state).toBe(STATE_CHASE);

    fsm.triggerPowerPellet();
    expect(fsm.state).toBe(STATE_FLEE);
    expect(fsm.fleeTimer).toBe(5);
  });

  test('volta para CHASE quando o tempo de FLEE termina', () => {
    const fsm = new EnemyFSM(3);
    fsm.triggerPowerPellet();

    fsm.update(2);
    expect(fsm.state).toBe(STATE_FLEE);

    fsm.update(1.5);
    expect(fsm.state).toBe(STATE_CHASE);
    expect(fsm.fleeTimer).toBe(0);
  });
});
