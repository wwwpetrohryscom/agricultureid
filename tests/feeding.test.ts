import { it, expect, describe } from 'vitest';
import {
  feedBalance,
  onHand,
  unitCosts,
  type Feeding,
  products,
  animals,
} from '@/lib/library/feeding';
import { exportBackup, importBackup } from '@/lib/library/backup';
import { readPlan, removeField } from '@/lib/library/planner';
import { referenceValues } from '@/lib/feed-values';
import { livestockSorted } from '@/lib/content/registry';

const herd = {
  id: 'a',
  animal: 'cattle',
  heads: 10,
  breed: '',
  name: 'North',
  target: 6,
};
const lot = {
  id: 'grain',
  name: 'G1',
  node: 556,
  opening: 1100,
  place: '',
  dm: 80,
  protein: 10,
  price: 200,
  currency: 'EUR',
  moves: [
    {
      id: 'm',
      quantity: 100,
      day: '2026-01-05',
      kind: 'out' as const,
      note: '',
    },
  ],
};
const line = { id: 'r', group: 'a', lot: 'grain', kg: 5 };
const farm: Feeding = {
  days: 20,
  groups: [herd, { ...herd, id: 'b', name: 'South', heads: 5 }],
  lots: [lot],
  lines: [line, { ...line, id: 's', group: 'b' }],
};
function parse(change: Partial<Feeding> = {}) {
  return readPlan(
    JSON.stringify({ tasks: [], fields: [], feeding: { ...farm, ...change } }),
  );
}
describe('Feed planning', () => {
  it('retains the measured basis and distinguishes a missing sample from zero', () => {
    expect(products.length).toBe(116);
    expect(new Set(animals)).toEqual(
      new Set(livestockSorted().map((a) => a.slug)),
    );
    expect(referenceValues[13883]).toMatchObject({
      dm: 32.5,
      cp: 6.9,
      fibre: 20.2,
      energy: 18.8,
    });
    for (const p of products) {
      const v = referenceValues[p.node]!;
      expect(v.sample).toBeTruthy();
      expect(v.cp).toBeGreaterThan(0);
      for (const n of [v.dm, v.cp, v.fibre, v.energy])
        if (n !== null) expect(n > 0 && n <= 100).toBe(true);
    }
    expect(referenceValues[237]?.dm).toBeNull();
  });
  it('aggregates shared lots and calculates full days without consuming inventory', () => {
    const r = feedBalance(parse().feeding!);
    expect(r.lots[0]).toMatchObject({
      daily: 75,
      available: 1000,
      cover: 13,
      need: 1500,
      short: 500,
    });
    expect(r.groups[0]).toMatchObject({ dm: 4, delta: -2, cp: 0.4 });
    expect(r.groups[0]?.costs.get('EUR')).toBe(1);
    expect(onHand(lot)).toBe(1000);
    expect(unitCosts(200, 80, 10)).toEqual({ tonne: 250, perProtein: 2.5 });
    expect(unitCosts(0, 20, 0)).toEqual({ tonne: 0, perProtein: null });
    expect(() => unitCosts(-1, 20, 5)).toThrow();
  });
  it('separates currencies and unknown analysis and prices', () => {
    const r = feedBalance(
      parse({
        lots: [
          lot,
          {
            ...lot,
            id: 'hay',
            node: 275,
            name: 'H',
            protein: null,
            currency: 'USD',
            moves: [],
          },
          { ...lot, id: 'h', node: 275, name: 'H2', price: null, moves: [] },
        ],
        lines: [
          line,
          { ...line, id: 'y', lot: 'hay' },
          { ...line, id: 'z', lot: 'h' },
        ],
      }).feeding!,
    );
    expect(r.groups[0]?.cp).toBeNull();
    expect(r.groups[0]?.unpriced).toBe(1);
    expect([...r.groups[0]!.costs.keys()]).toEqual(['EUR', 'USD']);
    expect(r.groups[1]!.lines).toHaveLength(0);
  });
  it('rejects broken references, duplicate allocations, unsafe quantities and unsupported links', () => {
    for (const bad of [
      { days: 0 },
      { lots: [] },
      { groups: [] },
      { lines: [line, { ...line, id: 'v' }] },
      { lots: [{ ...lot, dm: 0 }] },
      { lots: [{ ...lot, opening: 50 }] },
      { lots: [{ ...lot, node: 999999 }] },
      { groups: [{ ...herd, heads: 1.2 }] },
      { lines: [{ ...line, kg: -1 }] },
      { groups: [{ ...herd, animal: 'horses' }], lines: [line] },
    ])
      expect(() => parse(bad)).toThrow();
  });
  it('preserves independent feed records across field removal and backup v8', () => {
    const plan = parse();
    expect(removeField(plan, 'none').feeding).toEqual(farm);
    const snapshot = exportBackup({
      farm: JSON.stringify(plan),
      library: null,
    });
    expect(snapshot.version).toBe(8);
    expect(importBackup(JSON.stringify(snapshot), new Set()).plan).toEqual(
      plan,
    );
    expect(() =>
      importBackup(JSON.stringify({ ...snapshot, version: 7 }), new Set()),
    ).toThrow();
  });
});
