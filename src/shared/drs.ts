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
  /** Optional margin cutoff for non-obvious calls (defaults to BALL_DIAMETER). */
  maxMargin?: number;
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
export function isObviousCase(verdict: LbwVerdict, maxMargin = BALL_DIAMETER): boolean {
  if (verdict.truth === 'UMPIRES_CALL') return false;
  if (verdict.batFirst || verdict.batAfterPad) {
    return verdict.batFirst && verdict.minMargin >= maxMargin;
  }
  return verdict.minMargin >= maxMargin;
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
    verdict.missesBody ||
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
  if (isObviousCase(verdict, input.maxMargin ?? BALL_DIAMETER)) {
    return {
      reviewed: false,
      reviewingTeam: null,
      banner: null,
      overturned: false,
      nextDrsState,
    };
  }

  const rng = mulberry32(hashSeed(seed, 202));

  // Batter reviews on OUT calls; Bowler reviews on NOT_OUT calls (shared 1/1 per over)
  const reviewingTeam: 'batting' | 'fielding' = decision === 'OUT' ? 'batting' : 'fielding';
  const reviewsLeft = Math.min(drsState.battingReviews, drsState.fieldingReviews);

  if (reviewsLeft <= 0 || rng() >= 0.4) {
    return {
      reviewed: false,
      reviewingTeam: null,
      banner: null,
      overturned: false,
      nextDrsState,
    };
  }

  if (verdict.truth === 'UMPIRES_CALL') {
    // ICC rule: Umpire's call retains the review (1 -> 1)
    return {
      reviewed: true,
      reviewingTeam,
      banner: "Umpire's call",
      overturned: false,
      nextDrsState,
    };
  }

  const overturned = verdict.truth !== decision;
  if (overturned) {
    // Successful review: retain review (1 -> 1)
    return {
      reviewed: true,
      reviewingTeam,
      banner: 'Decision overturned',
      overturned: true,
      nextDrsState,
    };
  }

  // Decision stands: shared over review is burnt (1 -> 0)
  nextDrsState.battingReviews = 0;
  nextDrsState.fieldingReviews = 0;
  return {
    reviewed: true,
    reviewingTeam,
    banner: 'Decision stands',
    overturned: false,
    nextDrsState,
  };
}
