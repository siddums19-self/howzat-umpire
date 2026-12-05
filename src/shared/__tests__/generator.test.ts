import { describe, expect, it } from 'vitest';
import { BOWLER_POOL, generateDelivery, planOver, targetForBall } from '../generator';
import { hashSeed } from '../prng';

describe('Outcome-first Delivery Generator (Section 4 & 17)', () => {
  it('produces identical deliveries for the same seed', () => {
    const plan = planOver(12345);
    const d1 = generateDelivery({
      seed: 98765,
      bowler: plan.bowler,
      bowlingSide: plan.initialSide,
      batsmanHand: plan.batsmanHand,
      conditions: 'overcast',
      pitch: 'green',
      format: 'test',
      difficulty: 'realistic',
    });
    const d2 = generateDelivery({
      seed: 98765,
      bowler: plan.bowler,
      bowlingSide: plan.initialSide,
      batsmanHand: plan.batsmanHand,
      conditions: 'overcast',
      pitch: 'green',
      format: 'test',
      difficulty: 'realistic',
    });

    expect(d1.params).toEqual(d2.params);
    expect(d1.verdict).toEqual(d2.verdict);
    expect(d1.simulation.impactPos).toEqual(d2.simulation.impactPos);
  });

  it('over 100 balls on Easy: every ball hits pad, 40-60% OUT/NOT_OUT balance, zero UMPIRES_CALL', () => {
    let outCount = 0;
    let notOutCount = 0;
    let ucCount = 0;

    for (let i = 1; i <= 100; i++) {
      const seed = hashSeed(55555, i);
      const plan = planOver(hashSeed(seed, 1));
      const d = generateDelivery({
        seed,
        bowler: plan.bowler,
        bowlingSide: plan.initialSide,
        batsmanHand: plan.batsmanHand,
        conditions: 'day',
        pitch: 'flat',
        format: 'limited',
        difficulty: 'easy',
      });

      expect(d.simulation.impactTime).toBeGreaterThan(0.2);
      if (d.verdict.truth === 'OUT') outCount++;
      else if (d.verdict.truth === 'NOT_OUT') notOutCount++;
      else ucCount++;
    }

    expect(ucCount).toBe(0);
    expect(outCount).toBeGreaterThanOrEqual(40);
    expect(outCount).toBeLessThanOrEqual(60);
    expect(notOutCount).toBeGreaterThanOrEqual(40);
    expect(notOutCount).toBeLessThanOrEqual(60);
  });

  it('over 100 balls on Realistic: every ball hits pad, balanced OUT/NOT_OUT, ~15-20% UMPIRES_CALL', () => {
    let outCount = 0;
    let notOutCount = 0;
    let ucCount = 0;

    // 17 overs x 6 = 102 balls through the same per-over planning the game uses
    for (let over = 1; over <= 17; over++) {
      const plan = planOver(hashSeed(77777, over));
      for (let ball = 1; ball <= 6; ball++) {
        const seed = hashSeed(77777, over, ball);
        const d = generateDelivery({
          seed,
          bowler: plan.bowler,
          bowlingSide: plan.initialSide,
          batsmanHand: plan.batsmanHand,
          conditions: 'overcast',
          pitch: 'dusty',
          format: 'test',
          difficulty: 'realistic',
          forcedTarget: targetForBall(plan, ball, 'realistic'),
        });

        expect(d.simulation.impactTime).toBeGreaterThan(0.2);
        if (d.verdict.truth === 'OUT') outCount++;
        else if (d.verdict.truth === 'NOT_OUT') notOutCount++;
        else ucCount++;
      }
    }

    const total = outCount + notOutCount;
    const outRatio = outCount / total;
    expect(outRatio).toBeGreaterThanOrEqual(0.4);
    expect(outRatio).toBeLessThanOrEqual(0.6);
    expect(ucCount).toBeGreaterThanOrEqual(5);
    expect(ucCount).toBeLessThanOrEqual(30);
  });

  it('mid-over bowling side switch occurs in ~25% of overs on balls 2..6', () => {
    let switches = 0;
    const n = 400;
    for (let i = 0; i < n; i++) {
      const plan = planOver(hashSeed(10101, i));
      if (plan.switchAtBall !== null) {
        switches++;
        expect(plan.switchAtBall).toBeGreaterThanOrEqual(2);
        expect(plan.switchAtBall).toBeLessThanOrEqual(6);
      }
    }
    const rate = switches / n;
    expect(rate).toBeGreaterThan(0.18);
    expect(rate).toBeLessThan(0.32);
  });

  it('dusty pitch spinners never bounce near the bowler and respect non-Day-4/5 turn cap', () => {
    const spinners = BOWLER_POOL.filter((b) => b.isSpinner);
    for (let i = 0; i < 120; i++) {
      const d = generateDelivery({
        seed: hashSeed(54321, i),
        bowler: spinners[i % spinners.length],
        bowlingSide: i % 2 === 0 ? 'over' : 'around',
        batsmanHand: i % 3 === 0 ? 'left' : 'right',
        conditions: 'night',
        pitch: 'dusty',
        format: 'limited',
        difficulty: 'realistic',
        callMode: 'lbw_wides',
      });
      if (d.simulation.bouncePos) {
        expect(d.simulation.bouncePos.z).toBeLessThanOrEqual(6.5);
      }
      expect(Math.abs(d.params.spinDeviation)).toBeLessThanOrEqual(2.35 + 1e-6);
    }
  });
});
