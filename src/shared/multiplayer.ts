import { CallMode, CameraView, Conditions, MatchFormat, PitchType } from './types';

export interface MpPlayerSummary {
  id: string;
  name: string;
  isBot: boolean;
  disconnected: boolean;
  points: number;
  correct: number;
  ballsJudged: number;
  totalDecisionTime: number;
}

export type MpGameMode = 'overs' | 'time_attack';

export interface MpRoomSettings {
  conditions: Conditions;
  pitch: PitchType;
  format: MatchFormat;
  overs: 1 | 3 | 5;
  camera: CameraView;
  callMode?: CallMode;
  /** Default 'overs'. 'time_attack' is available in private rooms only. */
  mode?: MpGameMode;
  /** Time Attack window in minutes (3 or 5). */
  durationMin?: 3 | 5;
}

export function normalizeRoomCode(raw: string): string {
  return raw.toUpperCase().replace(/\s/g, '');
}

const ROOM_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

export function generateRoomCode(rng: () => number = Math.random): string {
  let out = '';
  for (let i = 0; i < 6; i++) {
    out += ROOM_CHARS[Math.floor(rng() * ROOM_CHARS.length)];
  }
  return out;
}

/**
 * Ranks players by:
 * 1. Points (descending)
 * 2. Accuracy % (descending)
 * 3. Average decision time (ascending)
 */
export function rankPlayers<T extends MpPlayerSummary>(players: readonly T[]): T[] {
  return [...players].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    const accA = a.ballsJudged > 0 ? a.correct / a.ballsJudged : 0;
    const accB = b.ballsJudged > 0 ? b.correct / b.ballsJudged : 0;
    if (Math.abs(accB - accA) > 1e-6) return accB - accA;
    const avgA = a.ballsJudged > 0 ? a.totalDecisionTime / a.ballsJudged : Infinity;
    const avgB = b.ballsJudged > 0 ? b.totalDecisionTime / b.ballsJudged : Infinity;
    return avgA - avgB;
  });
}
