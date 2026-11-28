import { DECISION_TIME_LIMIT, FAST_DECISION_THRESHOLD } from './constants';
import { LbwTruth, UmpireDecision } from './types';

export interface ScoreResult {
  points: number;
  correct: boolean;
  timedOut: boolean;
  /** DRS adjustment included in `points`: +2 review stood, -2 overturned, else 0. */
  reviewAdjust: number;
}

/** Bonus when a DRS review is taken and the umpire's decision stands. */
export const REVIEW_STANDS_BONUS = 2;
/** Penalty when a DRS review overturns the umpire's decision. */
export const REVIEW_OVERTURNED_PENALTY = 2;

/** The parts of a DRS outcome that affect scoring. */
export interface ReviewResult {
  reviewed: boolean;
  overturned: boolean;
}

/**
 * Computes points for an umpire's decision (Section 10, with review adjustments):
 * - Correct within first 3.0s: 5 points; between 3.0s and 5.0s: 3 points
 * - Wrong or no decision in 5.0s: 0 points
 * - On UMPIRES_CALL, either OUT or NOT_OUT counts as correct.
 * - Reviewed and the decision stands (incl. umpire's call): +2 extra.
 * - Reviewed and the decision is overturned: -2 (the decision was wrong).
 */
export function scoreDecision(
  decision: UmpireDecision | null,
  decisionTimeSec: number,
  truth: LbwTruth,
  review: ReviewResult | null = null
): ScoreResult {
  if (decision === null || decisionTimeSec > DECISION_TIME_LIMIT || decisionTimeSec < 0) {
    return { points: 0, correct: false, timedOut: decision === null, reviewAdjust: 0 };
  }

  if (review?.reviewed && review.overturned) {
    return { points: -REVIEW_OVERTURNED_PENALTY, correct: false, timedOut: false, reviewAdjust: -REVIEW_OVERTURNED_PENALTY };
  }

  const isCorrect =
    truth === 'UMPIRES_CALL'
      ? decision === 'OUT' || decision === 'NOT_OUT'
      : decision === truth;
  if (!isCorrect) {
    return { points: 0, correct: false, timedOut: false, reviewAdjust: 0 };
  }

  const base = decisionTimeSec <= FAST_DECISION_THRESHOLD ? 5 : 3;
  const reviewAdjust = review?.reviewed ? REVIEW_STANDS_BONUS : 0;
  return { points: base + reviewAdjust, correct: true, timedOut: false, reviewAdjust };
}

/**
 * Computes streak-mode points with a streak multiplier (1x up to 3x).
 */
export function scoreStreakBall(basePoints: number, currentStreak: number): number {
  if (basePoints <= 0) return 0;
  const mult = Math.min(3, 1 + Math.floor(Math.max(0, currentStreak - 1) / 3) * 0.5);
  return Math.round(basePoints * mult);
}
