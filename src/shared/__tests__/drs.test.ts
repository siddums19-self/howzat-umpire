import { describe, expect, it } from 'vitest';
import { BALL_DIAMETER } from '../constants';
import { createInitialDrsState, resolveDRS } from '../drs';
import { scoreDecision } from '../scoring';
import { LbwVerdict } from '../types';

function makeVerdict(overrides: Partial<LbwVerdict> = {}): LbwVerdict {
  return {
    truth: 'OUT',
    pitching: 'in_line',
    impact: 'in_line',
    wickets: 'hitting',
    batFirst: false,
    batAfterPad: false,
    shotOffered: true,
    reason: 'OUT',
    minMargin: 0.02, // marginal (not obvious)
    ...overrides,
  };
}

describe('DRS Engine (Section 11 & 17)', () => {
  it('never reviews on timeout (decision === null)', () => {
    const res = resolveDRS({
      seed: 123,
      decision: null,
      verdict: makeVerdict(),
      drsState: createInitialDrsState(),
    });
    expect(res.reviewed).toBe(false);
  });

  it('never reviews obvious cases (minMargin >= BALL_DIAMETER)', () => {
    for (let i = 0; i < 50; i++) {
      const res = resolveDRS({
        seed: i + 1,
        decision: 'OUT',
        verdict: makeVerdict({ minMargin: BALL_DIAMETER + 0.01 }),
        drsState: createInitialDrsState(),
      });
      expect(res.reviewed).toBe(false);
    }
  });

  it('only bowler reviews NOT_OUT ~40% (no batsman reviews on OUT)', () => {
    let batReviews = 0;
    let fieldReviews = 0;
    const trials = 1000;

    for (let i = 0; i < trials; i++) {
      const r1 = resolveDRS({
        seed: i * 17 + 1,
        decision: 'OUT',
        verdict: makeVerdict({ truth: 'OUT', minMargin: 0.02 }),
        drsState: createInitialDrsState(),
      });
      if (r1.reviewed) batReviews++;

      const r2 = resolveDRS({
        seed: i * 17 + 2,
        decision: 'NOT_OUT',
        verdict: makeVerdict({ truth: 'NOT_OUT', minMargin: 0.02 }),
        drsState: createInitialDrsState(),
      });
      if (r2.reviewed) fieldReviews++;
    }

    expect(batReviews).toBe(0);
    expect(fieldReviews / trials).toBeGreaterThan(0.33);
    expect(fieldReviews / trials).toBeLessThan(0.47);
  });

  it('retains bowler review on successful overturn, loses on unsuccessful or UMPIRES_CALL', () => {
    let triggerSeed = 1;
    for (let s = 1; s < 100; s++) {
      const test = resolveDRS({
        seed: s,
        decision: 'NOT_OUT',
        verdict: makeVerdict({ truth: 'OUT' }),
        drsState: createInitialDrsState(),
      });
      if (test.reviewed) {
        triggerSeed = s;
        break;
      }
    }

    // Successful overturn -> retains review (1 -> 1) and the umpire loses 2 points
    const success = resolveDRS({
      seed: triggerSeed,
      decision: 'NOT_OUT',
      verdict: makeVerdict({ truth: 'OUT' }),
      drsState: createInitialDrsState(),
    });
    expect(success.overturned).toBe(true);
    expect(success.nextDrsState.fieldingReviews).toBe(1);
    expect(scoreDecision('NOT_OUT', 1.2, 'OUT', success).points).toBe(-2);

    // Umpire's call -> loses review (1 -> 0), decision stands
    const uc = resolveDRS({
      seed: triggerSeed,
      decision: 'NOT_OUT',
      verdict: makeVerdict({ truth: 'UMPIRES_CALL' }),
      drsState: createInitialDrsState(),
    });
    expect(uc.overturned).toBe(false);
    expect(uc.banner).toBe("Umpire's call");
    expect(uc.nextDrsState.fieldingReviews).toBe(0);

    // Cannot review again in same over when reviews == 0
    const noMore = resolveDRS({
      seed: triggerSeed,
      decision: 'NOT_OUT',
      verdict: makeVerdict({ truth: 'OUT' }),
      drsState: uc.nextDrsState,
    });
    expect(noMore.reviewed).toBe(false);
  });
});
