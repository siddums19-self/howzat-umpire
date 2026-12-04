import { BatsmanHand, BowlerProfile, Difficulty } from './types';

/**
 * Bowler types and their repertoire (pure, deterministic given an rng).
 *
 * Every type bowls its stock ball ~80% of the time and one of its "special"
 * deliveries ~20% of the time (doosra, googly, top-spinner, cutters, ...).
 */

export function bowlerTypeLabel(b: BowlerProfile): string {
  const arm = b.arm === 'right' ? 'Right-arm' : 'Left-arm';
  switch (b.style) {
    case 'fast':
      return `${arm} fast`;
    case 'fast_medium':
      return `${arm} fast-medium`;
    case 'medium_fast':
      return `${arm} medium-fast`;
    case 'off_spin':
      return b.arm === 'right' ? 'Right-arm off-spin' : 'Left-arm orthodox spin';
    case 'leg_spin':
      return b.arm === 'right' ? 'Right-arm leg-spin' : 'Left-arm wrist spin (chinaman)';
  }
}

/** How a variation modifies the stock delivery. */
export interface Variation {
  key: string;
  name: string;
  special: boolean;
  speedMult: number;
  /** multiplies the stock turn; negative = turns the other way */
  turnMult: number;
  driftMult: number;
  /** swing: multiplier on stock swing magnitude, and optional forced direction relative to the batsman (+1 in / -1 away) */
  swingMult: number;
  swingDir?: 1 | -1;
  lateSwing?: number;
  /** seam: multiplier, optional forced direction relative to the batsman (+1 in / -1 away) */
  seamMult: number;
  seamDir?: 1 | -1;
  bounceDelta: number;
  paceRetentionDelta: number;
  /** forces a length bucket */
  length?: LengthKey;
}

const V = (v: Partial<Variation> & { key: string; name: string }): Variation => ({
  special: true,
  speedMult: 1,
  turnMult: 1,
  driftMult: 1,
  swingMult: 1,
  seamMult: 1,
  bounceDelta: 0,
  paceRetentionDelta: 0,
  ...v,
});

const STOCK = {
  offBreak: V({ key: 'off_break', name: 'Off-break', special: false }),
  leftArmBreak: V({ key: 'stock_turn', name: 'Stock (turns away)', special: false }),
  legBreak: V({ key: 'leg_break', name: 'Leg-break', special: false }),
  chinaman: V({ key: 'chinaman', name: 'Chinaman', special: false }),
  seam: V({ key: 'stock', name: 'Stock ball', special: false }),
};

/** Specials, per bowler type */
const SPECIALS: Record<string, Variation[]> = {
  off_spin_right: [
    V({ key: 'doosra', name: 'Doosra', turnMult: -0.85, driftMult: -0.6 }),
    V({ key: 'top_spinner', name: 'Top-spinner', turnMult: 0.12, driftMult: 0.3, bounceDelta: 0.07, speedMult: 0.97 }),
    V({ key: 'arm_ball', name: 'Arm ball', turnMult: 0.05, driftMult: -1.4, speedMult: 1.08, bounceDelta: -0.04, paceRetentionDelta: 0.04 }),
    V({ key: 'carrom_ball', name: 'Carrom ball', turnMult: -0.7, driftMult: 0.2, speedMult: 1.04 }),
  ],
  off_spin_left: [
    V({ key: 'arm_ball', name: 'Arm ball', turnMult: 0.05, driftMult: -1.4, speedMult: 1.08, bounceDelta: -0.04, paceRetentionDelta: 0.04 }),
    V({ key: 'top_spinner', name: 'Top-spinner', turnMult: 0.12, driftMult: 0.3, bounceDelta: 0.07, speedMult: 0.97 }),
    V({ key: 'quicker_one', name: 'Quicker one', turnMult: 0.4, speedMult: 1.12, bounceDelta: -0.03, paceRetentionDelta: 0.04 }),
  ],
  leg_spin_right: [
    V({ key: 'googly', name: 'Googly', turnMult: -0.9, driftMult: -0.5 }),
    V({ key: 'top_spinner', name: 'Top-spinner', turnMult: 0.12, driftMult: 0.2, bounceDelta: 0.08, speedMult: 0.97 }),
    V({ key: 'flipper', name: 'Flipper', turnMult: 0.1, driftMult: 0, speedMult: 1.1, bounceDelta: -0.1, paceRetentionDelta: 0.06 }),
    V({ key: 'slider', name: 'Slider', turnMult: 0.15, driftMult: 0.4, speedMult: 1.06, bounceDelta: -0.05, paceRetentionDelta: 0.04 }),
  ],
  leg_spin_left: [
    V({ key: 'wrong_un', name: "Wrong'un", turnMult: -0.9, driftMult: -0.5 }),
    V({ key: 'top_spinner', name: 'Top-spinner', turnMult: 0.12, driftMult: 0.2, bounceDelta: 0.08, speedMult: 0.97 }),
    V({ key: 'flipper', name: 'Flipper', turnMult: 0.1, driftMult: 0, speedMult: 1.1, bounceDelta: -0.1, paceRetentionDelta: 0.06 }),
  ],
  pace: [
    V({ key: 'inswinging_yorker', name: 'Inswinging yorker', swingMult: 1.2, swingDir: 1, length: 'yorker', speedMult: 1.02 }),
    V({ key: 'off_cutter', name: 'Off-cutter', speedMult: 0.88, swingMult: 0.3, seamMult: 1.8, seamDir: 1 }),
    V({ key: 'leg_cutter', name: 'Leg-cutter', speedMult: 0.88, swingMult: 0.3, seamMult: 1.8, seamDir: -1 }),
    V({ key: 'slower_ball', name: 'Slower ball', speedMult: 0.8, swingMult: 0.5, seamMult: 0.6, bounceDelta: -0.03 }),
    V({ key: 'reverse_swing', name: 'Reverse swing', swingMult: 1.3, lateSwing: 0.8, swingDir: 1 }),
  ],
};

export function pickVariation(b: BowlerProfile, rng: () => number, difficulty: Difficulty): Variation {
  const specialChance = difficulty === 'easy' ? 0.12 : 0.2;
  const special = rng() < specialChance;
  let stock: Variation;
  let specials: Variation[];
  if (b.style === 'off_spin') {
    stock = b.arm === 'right' ? STOCK.offBreak : STOCK.leftArmBreak;
    specials = SPECIALS[b.arm === 'right' ? 'off_spin_right' : 'off_spin_left'];
  } else if (b.style === 'leg_spin') {
    stock = b.arm === 'right' ? STOCK.legBreak : STOCK.chinaman;
    specials = SPECIALS[b.arm === 'right' ? 'leg_spin_right' : 'leg_spin_left'];
  } else {
    stock = STOCK.seam;
    specials = SPECIALS.pace;
  }
  if (!special) return stock;
  return specials[Math.floor(rng() * specials.length) % specials.length];
}

/** Direction (in world x) of "into the batsman" i.e. toward his legs from off. */
export function intoBatsmanSign(hand: BatsmanHand): number {
  return hand === 'right' ? 1 : -1;
}

// ---------------------------------------------------------------------------
// Line & length
// ---------------------------------------------------------------------------
export type LengthKey = 'yorker' | 'full' | 'good' | 'back_of_length' | 'short';

export const LENGTH_LABEL: Record<LengthKey, string> = {
  yorker: 'Yorker',
  full: 'Full',
  good: 'Good length',
  back_of_length: 'Back of a length',
  short: 'Short',
};

/** Pitching distance from the batsman's stumps (m) for each bucket. */
export function lengthRange(key: LengthKey, spinner: boolean): [number, number] {
  if (spinner) {
    switch (key) {
      case 'yorker':
        return [1.55, 1.9];
      case 'full':
        return [1.9, 3.0];
      case 'good':
        return [3.0, 4.6];
      case 'back_of_length':
      case 'short':
        return [4.4, 5.2];
    }
  }
  switch (key) {
    case 'yorker':
      return [1.55, 1.95];
    case 'full':
      return [1.95, 3.4];
    case 'good':
      return [3.4, 6.0];
    case 'back_of_length':
      return [6.0, 7.6];
    case 'short':
      return [7.6, 9.2];
  }
}

export function pickLength(spinner: boolean, rng: () => number, difficulty: Difficulty): LengthKey {
  const r = rng();
  if (difficulty === 'easy') return r < 0.35 ? 'full' : r < 0.85 ? 'good' : 'back_of_length';
  if (spinner) return r < 0.06 ? 'yorker' : r < 0.31 ? 'full' : r < 0.77 ? 'good' : 'back_of_length';
  return r < 0.08 ? 'yorker' : r < 0.33 ? 'full' : r < 0.67 ? 'good' : r < 0.9 ? 'back_of_length' : 'short';
}
