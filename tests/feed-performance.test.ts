import { describe, it, expect } from 'vitest';
import {
  feedReport,
  feedCsv,
  performance,
  productionIn,
  purchasePlan,
  compareMix,
} from '@/lib/library/feed-performance';
import { receive } from '@/lib/library/feed-planning';
import {
  readFeeding,
  onHand,
  type Feeding,
  type Production,
} from '@/lib/library/feeding';
import { exportBackup, importBackup } from '@/lib/library/backup';
import { realDate } from '@/lib/library/planner';
const day = '2028-02-28';
const base = {
  id: 'a',
  node: 0,
  opening: 100,
  dm: 50,
  protein: 10,
  price: 200,
  currency: 'EUR',
  moves: [],
  place: '',
  name: 'Wet',
};
const recipe = {
  id: 'r',
  group: 'g',
  name: 'Mix',
  items: [
    { lot: 'a', kg: 5 },
    { lot: 'b', kg: 2 },
  ],
};
const order = {
  id: 'o',
  lot: 'a',
  kg: 200,
  day: '2028-03-01',
  quote: { price: 150, currency: 'EUR', lead: 2 },
  note: 'Private',
};
const row: Production = {
  id: 'p',
  group: 'g',
  heads: 10,
  day,
  kind: 'milk',
  quantity: 120,
  intake: 100,
  note: 'Private',
};
const data: Feeding = {
  days: 5,
  lots: [
    base,
    { ...base, id: 'b', name: 'Dry', opening: 300, dm: 90, protein: 20 },
  ],
  groups: [
    {
      id: 'g',
      heads: 10,
      animal: 'cattle',
      target: null,
      name: 'Group',
      breed: '',
    },
  ],
  recipes: [recipe],
  lines: recipe.items.map((i) => ({ ...i, group: 'g', id: 'line' + i.lot })),
  deliveries: [order],
  production: [
    row,
    { ...row, day: '2028-02-29', id: 'q', quantity: 90, intake: 60 },
    { ...row, id: 'z', day: '2028-03-01', intake: null },
  ],
};
const read = (extra: Partial<Feeding> = {}) =>
  readFeeding({ ...data, ...extra }, realDate)!;
describe('Feed purchases and measured results', () => {
  it('quotes a leap day crossing in distinct currencies and respects arrival timing', () => {
    const plan = purchasePlan(
      read({
        deliveries: [
          order,
          { ...order, id: 'next', quote: { ...order.quote, currency: 'USD' } },
        ],
      }),
      day,
    );
    expect(plan.pending[0]?.orderBy).toBe(day);
    expect([...plan.totals]).toEqual([
      ['EUR', 30],
      ['USD', 30],
    ]);
    expect(plan.gaps).toHaveLength(0);
    expect(
      purchasePlan(read({ deliveries: [{ ...order, day: '2028-03-02' }] }), day)
        .gaps[0]?.kg,
    ).toBe(50);
    expect(plan.stock[0]?.available).toBe(100);
  });
  it('moves a quote to receipt history once and keeps the lot price', () => {
    const after = read(receive(data, order, order.day, 'receipt'));
    expect(after.deliveries).toBeUndefined();
    expect(after.lots[0]!.moves[0]!.quote).toEqual(order.quote);
    expect(after.lots[0]!.price).toBe(200);
    expect(onHand(after.lots[0]!)).toBe(300);
    expect(() => receive(after, order, order.day, 'again')).toThrow();
  });
  it('compares costs for one group without combining currencies or inventing prices', () => {
    const mix = compareMix(data, recipe);
    expect(mix.periodCost).toBeCloseTo(70);
    expect(mix.perDryTonne).toBeCloseTo(1400 / 4.3);
    for (const change of [{ price: null }, { currency: 'USD' }])
      expect(
        compareMix(
          read({ lots: [{ ...base, ...change }, data.lots[1]!] }),
          recipe,
        ).cost,
      ).toBeNull();
  });
  it('matches periods, weights the ratio and separates products and groups', () => {
    const rows = productionIn(data, day, '2028-03-01', 'g', 'milk');
    const result = performance([
      ...rows,
      { ...row, kind: 'eggs', quantity: 0 },
      { ...row, group: 'other', intake: null },
    ]);
    expect(result).toHaveLength(3);
    expect(result[0]).toMatchObject({
      days: 3,
      matched: 2,
      paired: 210,
      output: 330,
      efficiency: 1.3125,
      perHead: 11,
    });
    expect(result[1]).toMatchObject({ efficiency: 0, inverse: null });
    expect(result[2]?.efficiency).toBeNull();
    expect(productionIn(data, day, day)).toEqual([row]);
  });
  it('validates linked groups, production uniqueness, weights and quoted terms', () => {
    for (const r of [
      { ...row, intake: 0 },
      { ...row, heads: 1.5 },
      { ...row, day: '2028-02-30' },
      { ...row, quantity: -1 },
      { ...row, group: 'x' },
      { ...row, kind: 'eggs' as const, quantity: 1.1 },
    ])
      expect(() => read({ production: [r] })).toThrow();
    expect(() =>
      read({ production: [row, { ...row, id: 'other' }] }),
    ).toThrow();
    for (const change of [{ currency: 'XYZ' }, { lead: 1.5 }, { price: -1 }])
      expect(() =>
        read({
          deliveries: [{ ...order, quote: { ...order.quote, ...change } }],
        }),
      ).toThrow();
  });
  it('round trips new records and rejects a downgraded backup', () => {
    const file = exportBackup({
      library: null,
      farm: JSON.stringify({ fields: [], tasks: [], feeding: data }),
    });
    expect(file.version).toBe(10);
    expect(importBackup(JSON.stringify(file), new Set()).plan.feeding).toEqual(
      data,
    );
    expect(() =>
      importBackup(JSON.stringify({ ...file, version: 9 }), new Set()),
    ).toThrow();
  });
  it('keeps private notes out of reports, blanks unknown and quotes CSV formulas', () => {
    const report = feedReport(read(), day, day, day);
    expect(JSON.stringify(report)).not.toContain('Private');
    for (const sheet of report.sheets)
      for (const r of sheet.rows) expect(r).toHaveLength(sheet.columns.length);
    const csv = feedCsv({
      title: 't',
      columns: ['Label', 'Value', 'Unknown'],
      rows: [
        [' =SUM("a",2)', 0, null],
        ['@name', 4, null],
      ],
    });
    expect(csv).toContain('"\' =SUM(""a"",2)",0,""');
    expect(csv).toContain('"\'@name",4,""');
  });
});
