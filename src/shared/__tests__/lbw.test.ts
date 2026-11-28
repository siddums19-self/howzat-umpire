import { describe, expect, it } from 'vitest';
import { BALL_RADIUS, HALF_STUMP_WIDTH, STUMP_HEIGHT } from '../constants';
import { evaluateLBW } from '../lbw';
import { scoreDecision } from '../scoring';
import { DeliveryParams, SimulationResult } from '../types';

function makeBaseParams(overrides: Partial<DeliveryParams> = {}): DeliveryParams {
  return {
    seed: 1,
    bowler: { name: 'R. Kalyan', arm: 'right', style: 'fast', isSpinner: false },
    bowlingSide: 'over',
    batsmanHand: 'right',
    shot: 'forward_defence',
    conditions: 'day',
    pitch: 'flat',
    format: 'test',
    difficulty: 'realistic',
    releasePos: { x: -0.3, y: 2.0, z: 19.0 },
    releaseVel: { x: 0, y: -3, z: -38 },
    swingAccel: 0,
    lateSwingFactor: 0,
    seamDeviation: 0,
    spinDeviation: 0,
    driftAccel: 0,
    spinRpm: 1000,
    restitution: 0.72,
    paceRetention: 0.88,
    padTarget: { x: 0, y: 0.35, z: 1.6 },
    batFirst: false,
    batAfterPad: false,
    hasEdge: false,
    edgeDeflection: { x: 0, y: 0, z: 0 },
    appealIntensity: 0.7,
    ...overrides,
  };
}

function makeBaseSim(overrides: Partial<SimulationResult> = {}): SimulationResult {
  return {
    samples: [],
    naturalSamples: [],
    predictedSamples: [],
    bouncePos: { x: 0, y: BALL_RADIUS, z: 6.0 },
    bounceTime: 0.34,
    impactPos: { x: 0, y: 0.35, z: 1.6 },
    impactTime: 0.46,
    ballDeadTime: 1.2,
    stumpsPos: { x: 0, y: 0.35, z: 0 },
    batFirst: false,
    batAfterPad: false,
    ...overrides,
  };
}

describe('LBW Decision Engine (Section 5)', () => {
  it('1. Bat first -> NOT OUT', () => {
    const params = makeBaseParams({ batFirst: true });
    const sim = makeBaseSim({ batFirst: true });
    const verdict = evaluateLBW(sim, params);
    expect(verdict.truth).toBe('NOT_OUT');
    expect(verdict.batFirst).toBe(true);
  });

  it('2. Pad first then bat -> still LBW-eligible (OUT if hitting)', () => {
    const params = makeBaseParams({ batFirst: false, batAfterPad: true });
    const sim = makeBaseSim({ batFirst: false, batAfterPad: true });
    const verdict = evaluateLBW(sim, params);
    expect(verdict.truth).toBe('OUT');
    expect(verdict.batAfterPad).toBe(true);
  });

  it('3. Pitched outside leg (right-hander, x > +HALF_STUMP_WIDTH) -> NOT OUT', () => {
    const params = makeBaseParams({ batsmanHand: 'right' });
    const sim = makeBaseSim({
      bouncePos: { x: HALF_STUMP_WIDTH + 0.05, y: BALL_RADIUS, z: 6.0 },
    });
    const verdict = evaluateLBW(sim, params);
    expect(verdict.truth).toBe('NOT_OUT');
    expect(verdict.pitching).toBe('outside_leg');
  });

  it('3b. Pitched outside leg (left-hander, x < -HALF_STUMP_WIDTH) -> NOT OUT', () => {
    const params = makeBaseParams({ batsmanHand: 'left' });
    const sim = makeBaseSim({
      bouncePos: { x: -HALF_STUMP_WIDTH - 0.05, y: BALL_RADIUS, z: 6.0 },
    });
    const verdict = evaluateLBW(sim, params);
    expect(verdict.truth).toBe('NOT_OUT');
    expect(verdict.pitching).toBe('outside_leg');
  });

  it('4. Full toss (bouncePos = null) -> allowed, OUT if in line and hitting', () => {
    const params = makeBaseParams();
    const sim = makeBaseSim({ bouncePos: null, bounceTime: null });
    const verdict = evaluateLBW(sim, params);
    expect(verdict.pitching).toBe('full_toss');
    expect(verdict.truth).toBe('OUT');
  });

  it('4b. Pitched outside off, in line at impact, hitting -> OUT, and the reason says so', () => {
    const sim = makeBaseSim({ bouncePos: { x: -(HALF_STUMP_WIDTH + 0.1), y: BALL_RADIUS, z: 6.0 } });
    const v = evaluateLBW(sim, makeBaseParams());
    expect(v.truth).toBe('OUT');
    expect(v.pitching).toBe('outside_off');
    expect(v.reason).toContain('pitched outside off');
  });

  it('5. Impact outside off with shot offered -> NOT OUT', () => {
    const params = makeBaseParams({ batsmanHand: 'right', shot: 'forward_defence' });
    const sim = makeBaseSim({
      impactPos: { x: -(HALF_STUMP_WIDTH + BALL_RADIUS + 0.02), y: 0.35, z: 1.6 },
    });
    const verdict = evaluateLBW(sim, params);
    expect(verdict.impact).toBe('outside_off');
    expect(verdict.truth).toBe('NOT_OUT');
  });

  it('6. Impact outside off with NO shot offered -> OUT if hitting', () => {
    const params = makeBaseParams({ batsmanHand: 'right', shot: 'no_shot' });
    const sim = makeBaseSim({
      impactPos: { x: -(HALF_STUMP_WIDTH + BALL_RADIUS + 0.02), y: 0.35, z: 1.6 },
    });
    const verdict = evaluateLBW(sim, params);
    expect(verdict.impact).toBe('outside_off');
    expect(verdict.shotOffered).toBe(false);
    expect(verdict.truth).toBe('OUT');
  });

  it('7. Impact outside leg -> NOT OUT even with no shot offered', () => {
    const params = makeBaseParams({ batsmanHand: 'right', shot: 'no_shot' });
    const sim = makeBaseSim({
      impactPos: { x: HALF_STUMP_WIDTH + BALL_RADIUS + 0.02, y: 0.35, z: 1.6 },
    });
    const verdict = evaluateLBW(sim, params);
    expect(verdict.impact).toBe('outside_leg');
    expect(verdict.truth).toBe('NOT_OUT');
  });

  it('8. Wickets missing (too high or too wide) -> NOT OUT', () => {
    const params = makeBaseParams();
    const simHigh = makeBaseSim({
      stumpsPos: { x: 0, y: STUMP_HEIGHT + BALL_RADIUS + 0.02, z: 0 },
    });
    expect(evaluateLBW(simHigh, params).truth).toBe('NOT_OUT');
    expect(evaluateLBW(simHigh, params).wickets).toBe('missing');

    const simWide = makeBaseSim({
      stumpsPos: { x: HALF_STUMP_WIDTH + BALL_RADIUS + 0.02, y: 0.35, z: 0 },
    });
    expect(evaluateLBW(simWide, params).truth).toBe('NOT_OUT');
    expect(evaluateLBW(simWide, params).wickets).toBe('missing');
  });

  it('9. Umpire call on wickets (< 50% hitting)', () => {
    const params = makeBaseParams();
    const sim = makeBaseSim({
      stumpsPos: { x: HALF_STUMP_WIDTH + BALL_RADIUS * 0.5, y: 0.35, z: 0 },
    });
    const verdict = evaluateLBW(sim, params);
    expect(verdict.wickets).toBe('umpires_call');
    expect(verdict.truth).toBe('UMPIRES_CALL');
  });

  it('10. Umpire call on impact (< 50% inside stump line)', () => {
    const params = makeBaseParams({ batsmanHand: 'right', shot: 'forward_defence' });
    const sim = makeBaseSim({
      impactPos: { x: -(HALF_STUMP_WIDTH + BALL_RADIUS * 0.5), y: 0.35, z: 1.6 },
    });
    const verdict = evaluateLBW(sim, params);
    expect(verdict.impact).toBe('umpires_call');
    expect(verdict.truth).toBe('UMPIRES_CALL');
  });
});

describe('Scoring (Section 10)', () => {
  it('awards 5 pts within 3.0s, 3 pts between 3.0s and 5.0s, 0 pts on wrong or timeout', () => {
    expect(scoreDecision('OUT', 2.4, 'OUT').points).toBe(5);
    expect(scoreDecision('OUT', 3.0, 'OUT').points).toBe(5);
    expect(scoreDecision('OUT', 3.1, 'OUT').points).toBe(3);
    expect(scoreDecision('OUT', 5.0, 'OUT').points).toBe(3);
    expect(scoreDecision('OUT', 5.01, 'OUT').points).toBe(0);
    expect(scoreDecision(null, 5.0, 'OUT').points).toBe(0);
    expect(scoreDecision('NOT_OUT', 1.5, 'OUT').points).toBe(0);
    // UMPIRES_CALL: either answer counts as correct
    expect(scoreDecision('OUT', 2.0, 'UMPIRES_CALL').points).toBe(5);
    expect(scoreDecision('NOT_OUT', 3.5, 'UMPIRES_CALL').points).toBe(3);
  });

  it('DRS: +2 when a review is taken and the decision stands, -2 when it is overturned', () => {
    const stood = { reviewed: true, overturned: false };
    const overturned = { reviewed: true, overturned: true };
    const none = { reviewed: false, overturned: false };
    // decision stands: fast 5+2, slow 3+2, and umpire's call also stands
    expect(scoreDecision('OUT', 2.0, 'OUT', stood)).toMatchObject({ points: 7, correct: true, reviewAdjust: 2 });
    expect(scoreDecision('NOT_OUT', 4.0, 'NOT_OUT', stood)).toMatchObject({ points: 5, reviewAdjust: 2 });
    expect(scoreDecision('OUT', 2.0, 'UMPIRES_CALL', stood).points).toBe(7);
    // overturned: -2 instead of 0
    expect(scoreDecision('OUT', 1.5, 'NOT_OUT', overturned)).toMatchObject({ points: -2, correct: false, reviewAdjust: -2 });
    expect(scoreDecision('NOT_OUT', 4.5, 'OUT', overturned).points).toBe(-2);
    // no review: unchanged
    expect(scoreDecision('OUT', 2.0, 'OUT', none).points).toBe(5);
    expect(scoreDecision('NOT_OUT', 2.0, 'OUT', none).points).toBe(0);
    // timeouts are never reviewed or penalised
    expect(scoreDecision(null, 5.0, 'OUT', overturned).points).toBe(0);
  });
});
