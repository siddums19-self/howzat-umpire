import { PITCH_LENGTH } from './constants';
import { mulberry32, randBool, randRange } from './prng';
import { DeliveryParams, Difficulty } from './types';

/**
 * Phase 1 basic seeded pacer delivery builder.
 * Will be replaced/upgraded by the full outcome-first DeliveryGenerator in Phase 2.
 */
export function createPhase1Delivery(seed: number, difficulty: Difficulty = 'realistic'): DeliveryParams {
  const rng = mulberry32(seed);
  const wantOut = randBool(rng, 0.5);

  const speedKmh = randRange(rng, 138, 148);
  const speedMs = speedKmh / 3.6;

  // Release from right-arm over the wicket (x ~ -0.35, y ~ 2.05, z ~ 19.0)
  const releasePos = {
    x: randRange(rng, -0.45, -0.25),
    y: randRange(rng, 1.98, 2.12),
    z: PITCH_LENGTH - 1.1,
  };

  // Target pad at z ~ 1.65
  const padZ = randRange(rng, 1.45, 1.85);
  const padX = wantOut
    ? randRange(rng, -0.07, 0.07)
    : randBool(rng, 0.5)
      ? randRange(rng, -0.26, -0.14)
      : randRange(rng, 0.14, 0.25);
  const padY = wantOut ? randRange(rng, 0.22, 0.48) : randRange(rng, 0.42, 0.72);

  // Approximate time of flight
  const distZ = releasePos.z - padZ;
  const approxT = distZ / speedMs;

  // Bounce around z ~ 5.0 - 7.5 m
  const bounceZ = randRange(rng, 4.8, 7.2);
  const tToBounce = (releasePos.z - bounceZ) / speedMs;
  const vyRelease = -(releasePos.y - 0.036) / tToBounce - 0.5 * 9.81 * tToBounce;
  const vx = (padX - releasePos.x) / approxT;

  return {
    seed,
    bowler: {
      name: 'R. Kalyan',
      arm: 'right',
      style: 'fast',
      isSpinner: false,
    },
    bowlingSide: 'over',
    batsmanHand: 'right',
    shot: wantOut ? 'forward_defence' : 'flick_miss',
    conditions: 'day',
    pitch: 'flat',
    format: 'test',
    difficulty,
    releasePos,
    releaseVel: {
      x: vx,
      y: vyRelease,
      z: -speedMs,
    },
    swingAccel: randRange(rng, -0.6, 0.6),
    lateSwingFactor: 0.2,
    seamDeviation: randRange(rng, -0.25, 0.25),
    spinDeviation: 0,
    driftAccel: 0,
    spinRpm: 1200,
    restitution: 0.72,
    paceRetention: 0.88,
    padTarget: { x: padX, y: padY, z: padZ },
    batFirst: false,
    batAfterPad: false,
    hasEdge: false,
    edgeDeflection: { x: 0, y: 0, z: 0 },
    appealIntensity: rng(),
  };
}
