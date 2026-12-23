import { describe, expect, it } from 'vitest';
import {
  formatIstTime,
  getDailyChallenge,
  getIstDateKey,
  prevIstDateKey,
} from '../dailyChallenge';

describe('dailyChallenge', () => {
  it('computes IST date keys and previous date keys across month/year boundaries', () => {
    // 2026-12-05T19:00:00Z = 2026-12-06 00:30 IST
    expect(getIstDateKey(new Date('2026-12-05T19:00:00Z'))).toBe('2026-12-06');
    expect(prevIstDateKey('2026-03-01')).toBe('2026-02-28');
    expect(prevIstDateKey('2026-01-01')).toBe('2025-12-31');
  });

  it('formats IST time cleanly without IST suffix', () => {
    // 2026-12-05T08:35:00Z = 2:05 PM IST
    expect(formatIstTime('2026-12-05T08:35:00Z')).toBe('2:05 PM');
  });

  it('generates deterministic valid specs across hand-picked and regular days', () => {
    const sampleDates = [
      '2026-12-01',
      '2026-12-05',
      '2026-12-10',
      '2026-12-15',
      '2026-12-20',
      '2026-12-25',
      '2026-12-30',
      '2027-01-05',
      '2027-02-14',
      '2027-03-20',
    ];
    for (const d of sampleDates) {
      const a = getDailyChallenge(d);
      const b = getDailyChallenge(d);
      expect(a).toEqual(b);
      expect(a.dateKey).toBe(d);
      expect(a.title.length).toBeGreaterThan(0);
      expect(a.description.length).toBeGreaterThan(0);
      expect(a.goalValue).toBeGreaterThan(0);
      expect(a.maxBalls).toBeGreaterThan(0);
      expect(['green', 'dusty', 'bouncy', 'flat']).toContain(a.pitch);
      expect(['day', 'night', 'overcast']).toContain(a.conditions);
    }
  });

  it('cycles through all 30 regular and 24 hand-picked challenges with zero overlap or back-to-back repeats', () => {
    const regularTitles: string[] = [];
    const hpTitles: string[] = [];
    const allDays: string[] = [];
    const start = Date.UTC(2026, 0, 1);

    for (let i = 0; i < 400; i++) {
      const dateKey = new Date(start + i * 86_400_000).toISOString().slice(0, 10);
      const dayOfMonth = Number(dateKey.slice(8, 10));
      const spec = getDailyChallenge(dateKey);
      allDays.push(spec.title);
      if (i > 0) {
        expect(spec.title).not.toBe(allDays[i - 1]);
      }
      if (dayOfMonth % 5 === 0 && dayOfMonth >= 5 && dayOfMonth <= 30) {
        hpTitles.push(spec.title);
      } else {
        regularTitles.push(spec.title);
      }
    }

    const firstRegCycle = new Set(regularTitles.slice(0, 30));
    const secondRegCycle = new Set(regularTitles.slice(30, 60));
    const firstHpCycle = new Set(hpTitles.slice(0, 24));

    expect(firstRegCycle.size).toBe(30);
    expect(secondRegCycle.size).toBe(30);
    expect(firstHpCycle.size).toBe(24);
    // Strict separation between regular and hand-picked pools
    for (const title of firstHpCycle) {
      expect(firstRegCycle.has(title)).toBe(false);
    }
    // No repeat across the regular cycle boundary
    expect(regularTitles[30]).not.toBe(regularTitles[29]);
    // No repeat across the hand-picked cycle boundary
    expect(hpTitles[24]).not.toBe(hpTitles[23]);
  });
});
