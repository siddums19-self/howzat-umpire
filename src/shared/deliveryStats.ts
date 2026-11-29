import { DeliveryParams, SimulationResult, TrajectorySample } from './types';

/**
 * Broadcast-style numbers for a delivery (pure, deterministic):
 *  - release speed (km/h)
 *  - movement in the air (swing for seamers, drift for spinners), in degrees
 *  - movement off the pitch (seam for seamers, turn for spinners), in degrees
 * Angles are the change in horizontal direction of travel, signed + toward the
 * batsman's leg side (so "in-swing/in-cutter/off-break to a right-hander" is +).
 */
export interface DeliveryStats {
  speedKmh: number;
  airLabel: 'Swing' | 'Drift';
  airDeg: number;
  pitchLabel: 'Seam' | 'Spin';
  pitchDeg: number;
  /** Vertical rise angle off the pitch in degrees (0 on full toss). */
  bounceDeg: number;
  fullToss: boolean;
}

function heading(v: { x: number; z: number }): number {
  // angle of travel in the horizontal plane relative to straight down the pitch (-z)
  return (Math.atan2(v.x, -v.z) * 180) / Math.PI;
}

function sampleAt(samples: TrajectorySample[], t: number): TrajectorySample {
  let best = samples[0];
  for (const s of samples) {
    if (s.t <= t) best = s;
    else break;
  }
  return best;
}

export function computeDeliveryStats(params: DeliveryParams, sim: SimulationResult): DeliveryStats {
  const v = params.releaseVel;
  const speedKmh = Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z) * 3.6;
  const legSign = params.batsmanHand === 'right' ? 1 : -1;
  const start = heading(sim.samples[1]?.vel ?? v);
  const spin = params.bowler.isSpinner;

  let airDeg: number;
  let pitchDeg = 0;
  let bounceDeg = 0;
  const fullToss = sim.bounceTime == null || sim.bouncePos == null;
  if (fullToss) {
    airDeg = heading(sampleAt(sim.samples, sim.impactTime - 0.005).vel) - start;
  } else {
    const bt = sim.bounceTime as number;
    const vIn = sampleAt(sim.samples, bt - 1e-4).vel;
    const before = heading(vIn);
    airDeg = before - start;
    // exact direction change at the bounce (same impulse the physics applies), so it
    // is right even for half-volleys that reach the pad a moment after pitching
    const pr = params.paceRetention;
    const after = heading({ x: vIn.x * pr + params.seamDeviation + params.spinDeviation, z: vIn.z * pr });
    pitchDeg = after - before;
    bounceDeg = (Math.atan2(Math.abs(vIn.y) * params.restitution, -vIn.z * pr) * 180) / Math.PI;
  }
  const round = (x: number) => Math.round(x * 10) / 10 || 0;
  return {
    speedKmh: round(speedKmh),
    airLabel: spin ? 'Drift' : 'Swing',
    airDeg: round(airDeg * legSign),
    pitchLabel: spin ? 'Spin' : 'Seam',
    pitchDeg: round(pitchDeg * legSign),
    bounceDeg: round(bounceDeg),
    fullToss,
  };
}

/** e.g. "2.4° in" / "1.1° away" relative to the batsman. */
export function formatMovement(deg: number): string {
  const a = Math.abs(deg);
  if (a < 0.1) return '0.0°';
  return `${a.toFixed(1)}° ${deg > 0 ? 'in' : 'away'}`;
}
