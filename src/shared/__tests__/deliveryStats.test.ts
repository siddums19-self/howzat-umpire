import { describe, expect, it } from 'vitest';
import { computeDeliveryStats } from '../deliveryStats';
import { BOWLER_POOL, generateDelivery } from '../generator';

describe('Delivery stats (speed / swing / seam / spin degrees)', () => {
  it('includes M. Siddu as a right-arm seamer', () => {
    const b = BOWLER_POOL.find((x) => x.name === 'M. Siddu');
    expect(b).toBeDefined();
    expect(b!.arm).toBe('right');
    expect(b!.isSpinner).toBe(false);
  });

  it('reports speeds within each bowler type range and finite, plausible angles', () => {
    for (let i = 0; i < 60; i++) {
      const bowler = BOWLER_POOL[i % BOWLER_POOL.length];
      const d = generateDelivery({
        seed: 1000 + i,
        bowler,
        bowlingSide: i % 2 ? 'over' : 'around',
        batsmanHand: i % 3 ? 'right' : 'left',
        conditions: 'overcast',
        pitch: 'green',
        format: 'test',
        difficulty: 'realistic',
      });
      const s = computeDeliveryStats(d.params, d.simulation);
      // stock balls sit in the bowler's range; slower balls / cutters are deliberately slower
      const changeOfPace = ['Slower ball', 'Off-cutter', 'Leg-cutter'].includes(d.params.variation ?? '');
      if (bowler.style === 'fast' && !changeOfPace) expect(s.speedKmh).toBeGreaterThan(130);
      if (bowler.isSpinner) {
        expect(s.speedKmh).toBeLessThanOrEqual(95);
        expect(s.speedKmh).toBeGreaterThanOrEqual(78);
        expect(s.pitchLabel).toBe('Spin');
      } else {
        expect(s.airLabel).toBe('Swing');
      }
      expect(Number.isFinite(s.airDeg)).toBe(true);
      expect(Math.abs(s.airDeg)).toBeLessThan(15);
      expect(Math.abs(s.pitchDeg)).toBeLessThan(25);
      // full tosses never pitch, so they report no movement off the pitch
      if (d.simulation.bouncePos == null) {
        expect(s.fullToss).toBe(true);
        expect(s.pitchDeg).toBe(0);
      }
    }
  });

  it('is deterministic for the same seed', () => {
    const opts = {
      seed: 77,
      bowler: BOWLER_POOL[0],
      bowlingSide: 'over' as const,
      batsmanHand: 'right' as const,
      conditions: 'day' as const,
      pitch: 'flat' as const,
      format: 'test' as const,
      difficulty: 'realistic' as const,
    };
    const a = generateDelivery(opts);
    const b = generateDelivery(opts);
    expect(computeDeliveryStats(a.params, a.simulation)).toEqual(computeDeliveryStats(b.params, b.simulation));
  });
});

describe('Bowler types, variations and lengths', () => {
  it('labels every bowler type and gives each its own repertoire (~20% specials)', async () => {
    const { bowlerTypeLabel, pickVariation } = await import('../bowling');
    const { mulberry32 } = await import('../prng');
    const labels = BOWLER_POOL.map((b) => bowlerTypeLabel(b));
    expect(labels).toContain('Right-arm leg-spin');
    expect(labels).toContain('Left-arm wrist spin (chinaman)');
    expect(labels).toContain('Right-arm off-spin');
    expect(labels).toContain('Left-arm orthodox spin');
    expect(labels).toContain('Right-arm medium-fast');
    expect(labels).toContain('Right-arm fast-medium');
    const offie = BOWLER_POOL.find((b) => b.style === 'off_spin' && b.arm === 'right')!;
    const rng = mulberry32(5);
    let specials = 0;
    const names = new Set<string>();
    for (let i = 0; i < 2000; i++) {
      const v = pickVariation(offie, rng, 'realistic');
      if (v.special) specials++;
      names.add(v.name);
    }
    expect(specials / 2000).toBeGreaterThan(0.17);
    expect(specials / 2000).toBeLessThan(0.23);
    expect(names).toContain('Off-break');
    expect(names).toContain('Doosra');
    expect(names).toContain('Top-spinner');
  });

  it('a doosra turns the opposite way to an off-break', () => {
    const offie = BOWLER_POOL.find((b) => b.style === 'off_spin' && b.arm === 'right')!;
    let doosra = 0;
    let offBreak = 0;
    for (let i = 0; i < 400 && (doosra === 0 || offBreak === 0); i++) {
      const d = generateDelivery({ seed: 300 + i, bowler: offie, bowlingSide: 'over', batsmanHand: 'right', conditions: 'day', pitch: 'dusty', format: 'test', difficulty: 'realistic' });
      if (d.params.variation === 'Doosra' && d.params.spinDeviation !== 0) doosra = Math.sign(d.params.spinDeviation);
      if (d.params.variation === 'Off-break' && d.params.spinDeviation !== 0) offBreak = Math.sign(d.params.spinDeviation);
    }
    expect(doosra).not.toBe(0);
    expect(offBreak).not.toBe(0);
    expect(doosra).toBe(-offBreak);
  });

  it('Realistic lengths are varied: yorkers through to short balls', () => {
    const counts: Record<string, number> = {};
    for (let i = 0; i < 300; i++) {
      const b = BOWLER_POOL[i % BOWLER_POOL.length];
      const d = generateDelivery({ seed: 9000 + i, bowler: b, bowlingSide: 'over', batsmanHand: 'right', conditions: 'day', pitch: 'flat', format: 'test', difficulty: 'realistic' });
      counts[d.params.lengthLabel!] = (counts[d.params.lengthLabel!] ?? 0) + 1;
    }
    for (const k of ['Yorker', 'Full', 'Good length', 'Back of a length']) expect(counts[k] ?? 0).toBeGreaterThan(10);
    expect((counts['Good length'] ?? 0) + (counts['Back of a length'] ?? 0) + (counts['Short'] ?? 0)).toBeGreaterThan(110);
  });
});
