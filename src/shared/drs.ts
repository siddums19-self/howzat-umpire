import { BALL_DIAMETER } from './constants';
import { hashSeed, mulberry32 } from './prng';
import { LbwVerdict, UmpireDecision } from './types';

export interface DrsState {
  battingReviews: number;
  fieldingReviews: number;
}

export interface DrsInput {
  seed: number;
  decision: UmpireDecision | null;
  verdict: LbwVerdict;
  drsState: DrsState;
}

export interface DrsOutcome {
  reviewed: boolean;
  reviewingTeam: 'batting' | 'fielding' | null;
  banner: 'Decision stands' | 'Decision overturned' | "Umpire's call" | null;
  overturned: boolean;
  nextDrsState: DrsState;
}

export function createInitialDrsState(): DrsState {
  return { battingReviews: 1, fieldingReviews: 1 };
}

/**
 * Checks if a delivery is an "obvious" case that a team would never review.
 */
export function isObviousCase(verdict: LbwVerdict): boolean {
  if (verdict.truth === 'UMPIRES_CALL') return false;
  if (verdict.batFirst || verdict.batAfterPad) {
    return verdict.batFirst && verdict.minMargin >= BALL_DIAMETER;
  }
  return verdict.minMargin >= BALL_DIAMETER;
}

/**
 * Deterministic DRS trigger & resolution (Section 11).
 */
export function resolveDRS(input: DrsInput): DrsOutcome {
  const { seed, decision, verdict, drsState } = input;
  const nextDrsState: DrsState = { ...drsState };

  // No timeout review, and no LBW DRS on Wide / Fair non-pad deliveries
  if (
    decision === null ||
    decision === 'WIDE' ||
    decision === 'FAIR' ||
    verdict.truth === 'WIDE' ||
    verdict.truth === 'FAIR'
  ) {
    return {
      reviewed: false,
      reviewingTeam: null,
      banner: null,
      overturned: false,
      nextDrsState,
    };
  }

  // Never review obvious cases
  if (isObviousCase(verdict)) {
    return {
      reviewed: false,
      reviewingTeam: null,
      banner: null,
      overturned: false,
      nextDrsState,
    };
  }

  const rng = mulberry32(hashSeed(seed, decision === 'OUT' ? 101 : 202));

  if (decision === 'OUT') {
    if (drsState.battingReviews <= 0 || rng() >= 0.35) {
      return {
        reviewed: false,
        reviewingTeam: null,
        banner: null,
        overturned: false,
        nextDrsState,
      };
    }

    // Batsman reviews OUT
    if (verdict.truth === 'UMPIRES_CALL') {
      nextDrsState.battingReviews = Math.max(0, nextDrsState.battingReviews - 1);
      return {
        reviewed: true,
        reviewingTeam: 'batting',
        banner: "Umpire's call",
        overturned: false,
        nextDrsState,
      };
    }

    if (verdict.truth === 'NOT_OUT') {
      // Successful review: keep review!
      return {
        reviewed: true,
        reviewingTeam: 'batting',
        banner: 'Decision overturned',
        overturned: true,
        nextDrsState,
      };
    }

    // Unsuccessful review: lose review
    nextDrsState.battingReviews = Math.max(0, nextDrsState.battingReviews - 1);
    return {
      reviewed: true,
      reviewingTeam: 'batting',
      banner: 'Decision stands',
      overturned: false,
      nextDrsState,
    };
  }

  // decision === 'NOT_OUT': Fielding side reviews with ~40% probability
  if (drsState.fieldingReviews <= 0 || rng() >= 0.4) {
    return {
      reviewed: false,
      reviewingTeam: null,
      banner: null,
      overturned: false,
      nextDrsState,
    };
  }

  if (verdict.truth === 'UMPIRES_CALL') {
    nextDrsState.fieldingReviews = Math.max(0, nextDrsState.fieldingReviews - 1);
    return {
      reviewed: true,
      reviewingTeam: 'fielding',
      banner: "Umpire's call",
      overturned: false,
      nextDrsState,
    };
  }

  if (verdict.truth === 'OUT') {
    // Successful review: keep review!
    return {
      reviewed: true,
      reviewingTeam: 'fielding',
      banner: 'Decision overturned',
      overturned: true,
      nextDrsState,
    };
  }

  nextDrsState.fieldingReviews = Math.max(0, nextDrsState.fieldingReviews - 1);
  return {
    reviewed: true,
    reviewingTeam: 'fielding',
    banner: 'Decision stands',
    overturned: false,
    nextDrsState,
  };
}
