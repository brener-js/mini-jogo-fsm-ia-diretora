import { describe, expect, test } from '@jest/globals';
import {
  AIDirector,
  PHASE_CALM,
  PHASE_INTENSE,
  PHASE_RELAX
} from '../src/ai/director.js';

describe('IA Diretora (AIDirector)', () => {
  test('inicia na fase CALMO com inimigo de tamanho e velocidade padrão', () => {
    const director = new AIDirector();
    const settings = director.getSettings();

    expect(settings.phase).toBe(PHASE_CALM);
    expect(settings.enemyRadius).toBe(12);
    expect(settings.enemySpeed).toBe(80);
  });

  test('muda para INTENSO quando a pontuação sobe para 40+ ou passa 8s no modo CALMO e aumenta tamanho e velocidade', () => {
    const director = new AIDirector();
    director.update(1, 50);

    const settings = director.getSettings();
    expect(settings.phase).toBe(PHASE_INTENSE);
    expect(settings.enemyRadius).toBeGreaterThan(12);
    expect(settings.enemySpeed).toBeGreaterThan(80);
  });

  test('alterna para PAUSA após periodo de 10s intenso e retorna para CALMO', () => {
    const director = new AIDirector();
    director.update(1, 50);
    expect(director.phase).toBe(PHASE_INTENSE);

    director.update(10, 50);
    expect(director.phase).toBe(PHASE_RELAX);

    director.update(5, 50);
    expect(director.phase).toBe(PHASE_CALM);
  });
});
