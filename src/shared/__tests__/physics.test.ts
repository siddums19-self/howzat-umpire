import { describe, expect, it } from 'vitest';
import { BALL_DEAD_MAX_DELAY, BALL_DEAD_MIN_DELAY } from '../constants';
import { createPhase1Delivery } from '../phase1Delivery';
import { simulateDelivery } from '../physics';

describe('Ball Physics Simulation (Section 4)', () => {
  it('is 100% deterministic for the same seed', () => {
    const p1 = createPhase1Delivery(424242, 'realistic');
    const p2 = createPhase1Delivery(424242, 'realistic');
    const s1 = simulateDelivery(p1);
    const s2 = simulateDelivery(p2);

    expect(s1.samples.length).toBe(s2.samples.length);
    expect(s1.impactPos).toEqual(s2.impactPos);
    expect(s1.stumpsPos).toEqual(s2.stumpsPos);
    expect(s1.ballDeadTime).toBe(s2.ballDeadTime);
  });

  it('always hits pad and declares ball dead 0.6s-1.0s after impact', () => {
    for (let i = 1; i <= 20; i++) {
      const params = createPhase1Delivery(i * 1337, 'realistic');
      const sim = simulateDelivery(params);
      expect(sim.impactTime).toBeGreaterThan(0.2);
      const deadDelay = sim.ballDeadTime - sim.impactTime;
      expect(deadDelay).toBeGreaterThanOrEqual(BALL_DEAD_MIN_DELAY - 0.01);
      expect(deadDelay).toBeLessThanOrEqual(BALL_DEAD_MAX_DELAY + 0.02);
    }
  });
});
