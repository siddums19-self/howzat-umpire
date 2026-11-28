import {
  AIR_DENSITY,
  BALL_CROSS_AREA,
  BALL_DEAD_MAX_DELAY,
  BALL_DEAD_MIN_DELAY,
  BALL_DEAD_SPEED_THRESHOLD,
  BALL_MASS,
  BALL_RADIUS,
  DRAG_COEFF,
  GRAVITY,
  PHYSICS_DT,
  PITCH_LENGTH,
} from './constants';
import { DeliveryParams, SimulationResult, TrajectorySample, Vec3 } from './types';

function cloneVec3(v: Vec3): Vec3 {
  return { x: v.x, y: v.y, z: v.z };
}

function stepAirDrag(vel: Vec3, dt: number): { ax: number; ay: number; az: number } {
  const speed = Math.hypot(vel.x, vel.y, vel.z);
  if (speed < 1e-6) return { ax: 0, ay: -GRAVITY, az: 0 };
  const dragMag = (0.5 * AIR_DENSITY * DRAG_COEFF * BALL_CROSS_AREA * speed) / BALL_MASS;
  void dt;
  return {
    ax: -dragMag * vel.x,
    ay: -GRAVITY - dragMag * vel.y,
    az: -dragMag * vel.z,
  };
}

/**
 * Deterministic 240 Hz fixed-timestep ball physics simulation.
 * Produces identical trajectories on client, replay, DRS, and server.
 */
export function simulateDelivery(params: DeliveryParams): SimulationResult {
  const samples: TrajectorySample[] = [];
  const pos = cloneVec3(params.releasePos);
  const vel = cloneVec3(params.releaseVel);

  let t = 0;
  let bounced = false;
  let bouncePos: Vec3 | null = null;
  let bounceTime: number | null = null;

  let impacted = false;
  let impactPos: Vec3 = cloneVec3(params.padTarget);
  let impactTime = 0;
  let preImpactVel: Vec3 = cloneVec3(vel);
  let edgeApplied = false;

  let ballDeadTime = 0;
  let deadRecorded = false;

  const maxSimTime = 5.0;
  const maxSteps = Math.ceil(maxSimTime / PHYSICS_DT);

  samples.push({ t, pos: cloneVec3(pos), vel: cloneVec3(vel) });

  for (let step = 0; step < maxSteps; step++) {
    const prevPos = cloneVec3(pos);
    const prevT = t;

    // Apply bat edge slightly before pad if batFirst, or at pad if batAfterPad
    if (!edgeApplied && params.hasEdge && params.batFirst && pos.z <= params.padTarget.z + 0.35) {
      vel.x += params.edgeDeflection.x;
      vel.y += params.edgeDeflection.y;
      vel.z += params.edgeDeflection.z;
      edgeApplied = true;
    }

    // Compute accelerations
    const drag = stepAirDrag(vel, PHYSICS_DT);
    let ax = drag.ax;
    const ay = drag.ay;
    const az = drag.az;

    if (!impacted && !bounced) {
      // Swing (pacers) + drift (spinners) act only in the air, building through the
      // flight (late swing / dip), and stop once the ball has pitched.
      const prog = Math.min(1, Math.max(0, (params.releasePos.z - pos.z) / Math.max(1, params.releasePos.z - params.padTarget.z)));
      const swingMult = 0.4 + 1.2 * prog * prog * (1 + params.lateSwingFactor);
      const driftMult = 0.5 + 1.0 * prog * prog;
      ax += params.swingAccel * swingMult + params.driftAccel * driftMult;
    }

    // Symplectic Euler integration
    vel.x += ax * PHYSICS_DT;
    vel.y += ay * PHYSICS_DT;
    vel.z += az * PHYSICS_DT;

    pos.x += vel.x * PHYSICS_DT;
    pos.y += vel.y * PHYSICS_DT;
    pos.z += vel.z * PHYSICS_DT;
    t += PHYSICS_DT;

    // Ground / pitch bounce
    if (pos.y <= BALL_RADIUS) {
      pos.y = BALL_RADIUS;
      if (vel.y < 0) {
        if (!bounced && !impacted && pos.z > 0.2 && pos.z < PITCH_LENGTH) {
          bounced = true;
          bouncePos = cloneVec3(pos);
          bounceTime = t;
          vel.y = Math.abs(vel.y) * params.restitution;
          vel.z *= params.paceRetention;
          vel.x = vel.x * params.paceRetention + params.seamDeviation + params.spinDeviation;
        } else {
          // Post-impact or secondary bounce
          vel.y = Math.abs(vel.y) * 0.45;
          vel.x *= 0.85;
          vel.z *= 0.85;
        }
      }
      // Rolling friction on ground
      if (impacted) {
        vel.x *= 1 - 2.8 * PHYSICS_DT;
        vel.z *= 1 - 2.8 * PHYSICS_DT;
      }
    }

    // Check pad impact (deliveries that miss the body pass cleanly to the keeper)
    if (!impacted && !params.missesBody && pos.z <= params.padTarget.z) {
      const denom = prevPos.z - pos.z;
      const alpha = denom > 1e-6 ? (prevPos.z - params.padTarget.z) / denom : 1;
      impactTime = prevT + alpha * PHYSICS_DT;
      impactPos = {
        x: prevPos.x + alpha * (pos.x - prevPos.x),
        y: Math.max(BALL_RADIUS, prevPos.y + alpha * (pos.y - prevPos.y)),
        z: params.padTarget.z,
      };
      preImpactVel = cloneVec3(vel);
      impacted = true;

      // Deflect off pad so ball rolls and settles
      const deflectSign = impactPos.x >= 0 ? 1 : -1;
      vel.x = deflectSign * (1.8 + Math.abs(vel.x) * 0.4);
      vel.y = Math.max(0.8, Math.abs(vel.y) * 0.25);
      vel.z = Math.abs(vel.z) * 0.14 + 0.8;

      if (!edgeApplied && params.hasEdge && params.batAfterPad) {
        vel.x += params.edgeDeflection.x;
        vel.y += params.edgeDeflection.y;
        edgeApplied = true;
      }
    } else if (!impacted && params.missesBody && pos.z <= 0) {
      const denom = prevPos.z - pos.z;
      const alpha = denom > 1e-6 ? prevPos.z / denom : 1;
      impactTime = prevT + alpha * PHYSICS_DT;
      impactPos = {
        x: prevPos.x + alpha * (pos.x - prevPos.x),
        y: Math.max(BALL_RADIUS, prevPos.y + alpha * (pos.y - prevPos.y)),
        z: 0,
      };
      preImpactVel = cloneVec3(vel);
      impacted = true;
      ballDeadTime = impactTime + 0.35;
      deadRecorded = true;
    }

    // Downsample stored trajectory slightly? Keep 120Hz (every 2nd step) or all 240Hz;
    // 5s * 240 = 1200 samples, very small in memory (~40 KB). Keep every 2nd step (120Hz) for compactness.
    if (step % 2 === 0 || impacted) {
      samples.push({ t, pos: cloneVec3(pos), vel: cloneVec3(vel) });
    }

    if (impacted && !deadRecorded) {
      const elapsedSinceImpact = t - impactTime;
      const speed = Math.hypot(vel.x, vel.y, vel.z);
      if (
        (elapsedSinceImpact >= BALL_DEAD_MIN_DELAY && speed <= BALL_DEAD_SPEED_THRESHOLD) ||
        elapsedSinceImpact >= BALL_DEAD_MAX_DELAY
      ) {
        ballDeadTime = t;
        deadRecorded = true;
        // Simulate a tiny bit more for visual settle, then stop
        if (elapsedSinceImpact >= BALL_DEAD_MAX_DELAY) {
          break;
        }
      }
    }

    if (deadRecorded && t >= ballDeadTime + 0.25) {
      break;
    }
  }

  if (!deadRecorded) {
    ballDeadTime = impactTime + BALL_DEAD_MAX_DELAY;
  }

  // Compute predicted path from impactPos to stumps plane (z = 0)
  const predictedSamples: TrajectorySample[] = [];
  const pPos = cloneVec3(impactPos);
  const pVel = cloneVec3(preImpactVel);
  let pt = impactTime;
  // A ball that has already pitched just carries on (no more swing, no second turn);
  // a full toss keeps swinging until it would pitch, then deviates once.
  let pBounced = bounced;
  let stumpsPos: Vec3 = { x: pPos.x, y: pPos.y, z: 0 };
  let stumpsFound = false;

  predictedSamples.push({ t: pt, pos: cloneVec3(pPos), vel: cloneVec3(pVel) });

  for (let step = 0; step < 480; step++) {
    const prevP = cloneVec3(pPos);
    const drag = stepAirDrag(pVel, PHYSICS_DT);
    const ax = drag.ax + (pBounced ? 0 : params.swingAccel * (1.6 + 1.2 * params.lateSwingFactor) + params.driftAccel * 1.5);

    pVel.x += ax * PHYSICS_DT;
    pVel.y += drag.ay * PHYSICS_DT;
    pVel.z += drag.az * PHYSICS_DT;

    pPos.x += pVel.x * PHYSICS_DT;
    pPos.y += pVel.y * PHYSICS_DT;
    pPos.z += pVel.z * PHYSICS_DT;
    pt += PHYSICS_DT;

    if (pPos.y <= BALL_RADIUS) {
      pPos.y = BALL_RADIUS;
      if (pVel.y < 0) {
        pVel.y = Math.abs(pVel.y) * params.restitution;
        pVel.z *= params.paceRetention;
        pVel.x = pVel.x * params.paceRetention + (pBounced ? 0 : params.seamDeviation + params.spinDeviation);
        pBounced = true;
      }
    }

    if (pPos.z <= 0) {
      const denom = prevP.z - pPos.z;
      const alpha = denom > 1e-6 ? prevP.z / denom : 1;
      stumpsPos = {
        x: prevP.x + alpha * (pPos.x - prevP.x),
        y: Math.max(BALL_RADIUS, prevP.y + alpha * (pPos.y - prevP.y)),
        z: 0,
      };
      predictedSamples.push({ t: pt, pos: cloneVec3(stumpsPos), vel: cloneVec3(pVel) });
      stumpsFound = true;
      break;
    }

    if (step % 2 === 0) {
      predictedSamples.push({ t: pt, pos: cloneVec3(pPos), vel: cloneVec3(pVel) });
    }
  }

  if (!stumpsFound) {
    stumpsPos = cloneVec3(pPos);
  }

  // Compute natural path (no swing, drift, seam, or spin) up to impactTime
  const naturalSamples: TrajectorySample[] = [];
  const nPos = cloneVec3(params.releasePos);
  const nVel = cloneVec3(params.releaseVel);
  let nt = 0;
  let nBounced = false;
  naturalSamples.push({ t: nt, pos: cloneVec3(nPos), vel: cloneVec3(nVel) });

  for (let step = 0; step < maxSteps; step++) {
    const drag = stepAirDrag(nVel, PHYSICS_DT);
    nVel.x += drag.ax * PHYSICS_DT;
    nVel.y += drag.ay * PHYSICS_DT;
    nVel.z += drag.az * PHYSICS_DT;

    nPos.x += nVel.x * PHYSICS_DT;
    nPos.y += nVel.y * PHYSICS_DT;
    nPos.z += nVel.z * PHYSICS_DT;
    nt += PHYSICS_DT;

    if (nPos.y <= BALL_RADIUS) {
      nPos.y = BALL_RADIUS;
      if (nVel.y < 0 && !nBounced) {
        nBounced = true;
        nVel.y = Math.abs(nVel.y) * params.restitution;
        nVel.z *= params.paceRetention;
        nVel.x *= params.paceRetention;
      }
    }

    if (step % 2 === 0) {
      naturalSamples.push({ t: nt, pos: cloneVec3(nPos), vel: cloneVec3(nVel) });
    }

    if (nPos.z <= params.padTarget.z || nt >= impactTime) {
      naturalSamples.push({ t: nt, pos: cloneVec3(nPos), vel: cloneVec3(nVel) });
      break;
    }
  }

  return {
    samples,
    naturalSamples,
    predictedSamples,
    bouncePos,
    bounceTime,
    impactPos,
    impactTime,
    ballDeadTime,
    stumpsPos,
    batFirst: params.batFirst,
    batAfterPad: params.batAfterPad,
  };
}
