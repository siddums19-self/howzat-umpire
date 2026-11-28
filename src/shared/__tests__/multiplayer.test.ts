import { describe, expect, it } from 'vitest';
import { generateRoomCode, MpPlayerSummary, normalizeRoomCode, rankPlayers } from '../multiplayer';

describe('Multiplayer Helpers (Section 14 & 17)', () => {
  it('normalizes room codes by uppercasing and stripping spaces', () => {
    expect(normalizeRoomCode('ab 12 cd')).toBe('AB12CD');
    expect(normalizeRoomCode(' x9k 2p1 ')).toBe('X9K2P1');
  });

  it('generates 6-character uppercase alphanumeric room codes', () => {
    for (let i = 0; i < 20; i++) {
      const code = generateRoomCode();
      expect(code).toMatch(/^[A-Z0-9]{6}$/);
    }
  });

  it('ranks players by points desc, accuracy desc, avgDecisionTime asc', () => {
    const players: MpPlayerSummary[] = [
      { id: '1', name: 'Slow', isBot: false, disconnected: false, points: 10, correct: 2, ballsJudged: 2, totalDecisionTime: 4.0 },
      { id: '2', name: 'Fast', isBot: false, disconnected: false, points: 10, correct: 2, ballsJudged: 2, totalDecisionTime: 2.5 },
      { id: '3', name: 'LowAcc', isBot: false, disconnected: false, points: 10, correct: 2, ballsJudged: 4, totalDecisionTime: 2.0 },
      { id: '4', name: 'Leader', isBot: false, disconnected: false, points: 15, correct: 3, ballsJudged: 3, totalDecisionTime: 3.0 },
    ];
    const ranked = rankPlayers(players);
    expect(ranked.map((p) => p.name)).toEqual(['Leader', 'Fast', 'Slow', 'LowAcc']);
  });
});
