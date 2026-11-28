import { describe, expect, it } from 'vitest';
import { resolveDRS, createInitialDrsState } from '../drs';
import { BOWLER_POOL, generateDelivery } from '../generator';
import { scoreDecision, scoreStreakBall } from '../scoring';

describe('lbw_wides mode', () => {
  it('generates WIDE, FAIR (non-body-hit), and LBW (body-hit) deliveries', () => {
    let sawWide = false;
    let sawFair = false;
    let sawLbw = false;

    for (let i = 1; i <= 120; i++) {
      const gen = generateDelivery({
        seed: 5000 + i,
        bowler: BOWLER_POOL[i % BOWLER_POOL.length],
        bowlingSide: i % 2 === 0 ? 'over' : 'around',
        batsmanHand: i % 3 === 0 ? 'left' : 'right',
        conditions: 'day',
        pitch: 'flat',
        format: 'limited',
        difficulty: 'realistic',
        callMode: 'lbw_wides',
      });

      if (gen.verdict.missesBody) {
        if (gen.verdict.isWide) {
          sawWide = true;
          expect(gen.verdict.truth).toBe('WIDE');
        } else {
          sawFair = true;
          expect(['FAIR', 'UMPIRES_CALL']).toContain(gen.verdict.truth);
        }
      } else {
        sawLbw = true;
        expect(['OUT', 'NOT_OUT', 'UMPIRES_CALL']).toContain(gen.verdict.truth);
      }
    }

    expect(sawWide).toBe(true);
    expect(sawFair).toBe(true);
    expect(sawLbw).toBe(true);
  });

  it('scores WIDE and FAIR calls and skips DRS on non-body-hit deliveries', () => {
    const resWide = scoreDecision('WIDE', 2.0, 'WIDE');
    expect(resWide.correct).toBe(true);
    expect(resWide.points).toBe(5);

    const resWrongFair = scoreDecision('FAIR', 2.0, 'WIDE');
    expect(resWrongFair.correct).toBe(false);
    expect(resWrongFair.points).toBe(0);

    expect(scoreStreakBall(5, 1)).toBe(5);
    expect(scoreStreakBall(5, 4)).toBe(8);

    const drs = resolveDRS({
      seed: 123,
      decision: 'WIDE',
      verdict: {
        truth: 'WIDE',
        pitching: 'outside_off',
        impact: 'outside_off',
        wickets: 'missing',
        batFirst: false,
        batAfterPad: false,
        shotOffered: false,
        reason: 'WIDE',
        minMargin: 0.15,
        missesBody: true,
        isWide: true,
      },
      drsState: createInitialDrsState(),
    });
    expect(drs.reviewed).toBe(false);
  });
});
