import { describe, it, expect } from 'vitest';
import { feedStudies, feedArticles } from '@/lib/feed-studies';
import { referenceValues } from '@/lib/feed-values';
import {
  forecast,
  mixTotals,
  applyRecipe,
  receive,
  margin,
} from '@/lib/library/feed-planning';
import { readFeeding, type Feeding } from '@/lib/library/feeding';
import { realDate } from '@/lib/library/planner';
import { exportBackup, importBackup } from '@/lib/library/backup';
const day = '2028-02-28';
const lot = {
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
const b = { ...lot, id: 'b', name: 'Dry', opening: 300, dm: 90, protein: 20 };
const recipe = {
  id: 'r',
  group: 'g',
  name: 'Winter',
  items: [
    { lot: 'a', kg: 5 },
    { lot: 'b', kg: 2 },
  ],
};
const load = { id: 't', lot: 'a', day: '2028-03-02', kg: 200, note: 'North' };
const data: Feeding = {
  days: 5,
  lots: [lot, b],
  groups: [
    {
      id: 'g',
      heads: 10,
      animal: 'cattle',
      target: 5,
      name: 'Dairy',
      breed: '',
    },
  ],
  recipes: [recipe],
  lines: recipe.items.map((i) => ({ ...i, group: 'g', id: 'line' + i.lot })),
  deliveries: [load],
  enterprises: [
    {
      id: 'e',
      group: 'g',
      unit: 'L',
      price: 1,
      quantity: 100,
      other: 30,
      currency: 'EUR',
    },
  ],
};
const read = (extra: Partial<Feeding>) =>
  readFeeding({ ...data, ...extra }, realDate)!;
describe('Connected feed plans', () => {
  it('weights protein on DM and retains other groups when applying', () => {
    const m = mixTotals(data, recipe);
    expect(m.kg).toBe(7);
    expect(m.dm).toBeCloseTo(4.3);
    expect(m.cp).toBeCloseTo(0.61);
    expect(m.proteinPercent).toBeCloseTo(14.186);
    expect(m.costs.get('EUR')).toBeCloseTo(1.4);
    expect(
      mixTotals({ ...data, lots: [lot, { ...b, protein: null }] }, recipe)
        .proteinPercent,
    ).toBeNull();
    const other = { id: 'z', group: 'other', lot: 'b', kg: 1 };
    const lines = applyRecipe(
      { ...data, lines: [...data.lines, other] },
      recipe,
      () => 'new',
    );
    expect(lines).toHaveLength(3);
    expect(lines[0]).toEqual(other);
  });
  it('reports the actual gap before a late load over leap day', () => {
    const o = forecast(read({}), day);
    expect(o.gaps[0]).toMatchObject({
      day: '2028-03-01',
      through: '2028-03-01',
      kg: 50,
    });
    expect(o.stock[0]).toMatchObject({
      closing: 100,
      missing: 50,
      expected: 200,
    });
    expect(
      forecast(read({ deliveries: [{ ...load, day: '2028-03-01' }] }), day)
        .gaps,
    ).toHaveLength(0);
  });
  it('excludes overdue and out-of-period receipts and books a confirmed delivery once', () => {
    const f = read({
      deliveries: [
        { ...load, day: '2028-02-27' },
        { ...load, id: 'next', day: '2028-03-04' },
      ],
    });
    expect(forecast(f, day).stock[0]?.expected).toBe(0);
    expect(() => receive(data, load, day, 'receipt')).toThrow();
    const posted = read(receive(data, load, load.day, 'receipt'));
    expect(posted.deliveries).toBeUndefined();
    expect(forecast(posted, load.day).stock[0]?.available).toBe(300);
    expect(() => receive(posted, load, load.day, 'repeat')).toThrow();
  });
  it('keeps negative margins and refuses to combine currencies or unpriced stock', () => {
    const estimate = (d: Feeding) => margin(forecast(d, day).groups[0]!, d);
    expect(estimate(data)).toMatchObject({
      feed: 14,
      net: 56,
      period: 280,
      breakEven: 0.44,
      perHead: 5.6,
    });
    expect(
      estimate(
        read({ enterprises: [{ ...data.enterprises![0]!, other: 100 }] }),
      ).net,
    ).toBe(-14);
    for (const price of [null, 10])
      expect(
        estimate(read({ lots: [lot, { ...b, currency: 'USD', price }] }))
          .budget,
      ).toBeUndefined();
    expect(estimate(read({ lines: [] })).budget).toBeUndefined();
  });
  it('validates references, dates and backup version 9', () => {
    for (const bad of [
      { groups: [], lines: [] },
      { lots: [lot], lines: [] },
      { recipes: [{ ...recipe, items: [recipe.items[0]!, recipe.items[0]!] }] },
      { deliveries: [{ ...load, day: '2028-02-30' }] },
      { deliveries: [{ ...load, kg: -1 }] },
      { enterprises: [{ ...data.enterprises![0]!, quantity: 0 }] },
    ])
      expect(() => read(bad)).toThrow();
    const file = exportBackup({
      library: null,
      farm: JSON.stringify({ fields: [], tasks: [], feeding: data }),
    });
    expect(file.version).toBe(9);
    expect(importBackup(JSON.stringify(file), new Set()).plan.feeding).toEqual(
      data,
    );
    expect(() =>
      importBackup(JSON.stringify({ ...file, version: 8 }), new Set()),
    ).toThrow();
  });
  it('keeps all twenty comparisons and eight stories connected to comparable samples', () => {
    expect(new Set(feedStudies.map((s) => s.slug)).size).toBe(20);
    expect(new Set(feedStudies.map((s) => s.article))).toEqual(
      new Set(Object.keys(feedArticles)),
    );
    for (const s of feedStudies) {
      expect(s.a).not.toBe(s.b);
      for (const n of [s.a, s.b])
        expect(referenceValues[n]?.dm).toBeGreaterThan(0);
    }
  });
});
