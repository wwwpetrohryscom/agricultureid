import { describe, expect, it } from 'vitest';
import {
  ledger,
  seedNeeds,
  previousSample,
  seedCoverage,
  quantityOK,
  hasFarm,
  type StockItem,
  type SoilTest,
  type SeedRow,
} from '@/lib/library/operations';
import { readPlan, removeField, type Plan } from '@/lib/library/planner';
import {
  byCurrency,
  totals,
  updateBook,
  type Book,
} from '@/lib/library/accounts';
import { importBackup, exportBackup } from '@/lib/library/backup';
import { buildReport } from '@/lib/library/reports';
import { getFormula } from '@/lib/tools/formulas';
const seed: SeedRow = {
  id: 'w',
  label: 'Лот 4',
  crop: 'wheat',
  price: 12,
  bag: 25,
  mode: 'stand',
  plants: 300,
  germ: 90,
  estab: 80,
  tsw: 36,
};
const book: Book = {
  year: 2026,
  currency: 'UAH',
  field: 'one',
  ha: 10,
  inputs: [],
  entries: [],
  seeds: [seed],
};
const stock: StockItem = {
  id: 'bin',
  category: 'Seed',
  unit: 't',
  target: 'wheat',
  label: '=1+2',
  opening: 1,
  minimum: 0.9,
  moves: [
    {
      id: 'a',
      kind: 'in',
      day: '2026-03-10',
      quantity: 0.2,
      note: 'private delivery',
    },
    { id: 'b', kind: 'out', day: '2026-03-11', quantity: 0.3, note: '' },
  ],
};
const test: SoilTest = {
  id: 't',
  field: 'one',
  day: '2026-03-05',
  depth: 20,
  method: 'Lab 1 water',
  ph: 6.4,
  organic: 3,
  n: null,
  p: 0,
  k: 151,
};
const old = { ...test, id: 's', day: '2025-03-04', ph: 6 };
const plan: Plan = {
  fields: [
    { id: 'one', area: 11, unit: 'ha', name: 'West', soil: '', crop: 'wheat' },
  ],
  tasks: [],
  stock: [stock],
  tests: [old, test],
  books: [book],
};
const profiles = new Set(['/crops/wheat']);
const snapshot = (p: Plan) =>
  exportBackup({ farm: JSON.stringify(p), library: null });
const parse = (p: unknown) => readPlan(JSON.stringify(p));
describe('linked field records', () => {
  it('uses the seed rate calculator and keeps bag rounding out of the cost', () => {
    const r = seedNeeds(seed, 10);
    expect(r.seeds).toBeCloseTo(
      getFormula('seed-rate-count')!.compute({
        plants: 300,
        germ: 90,
        estab: 80,
      }) as number,
    );
    expect(r.rate).toBeCloseTo(150);
    expect(r.kg).toBeCloseTo(1500);
    expect(r.bags).toBe(60);
    expect(seedNeeds({ ...seed, mode: 'rate', rate: 151 }, 10)).toMatchObject({
      kg: 1510,
      bags: 61,
      cost: 18120,
    });
    expect(totals(book)).toMatchObject({
      seed: 18000,
      cost: 18000,
      other: 0,
      profit: -18000,
      perHa: -1800,
    });
  });
  it('retains a budget while any seed remains and keeps separate currencies', () => {
    expect(updateBook(plan, book).books).toEqual([book]);
    expect(updateBook(plan, { ...book, seeds: [] }).books).toEqual([]);
    const grouped = byCurrency([
      book,
      { ...book, field: 'two', currency: 'EUR' },
    ]);
    expect(grouped.map((g) => [g.seed, g.currency])).toEqual([
      [18000, 'UAH'],
      [18000, 'EUR'],
    ]);
  });
  it('compares the total annual plan against linked mass units only', () => {
    const extra = {
      ...stock,
      id: 'extra',
      moves: [],
      unit: 'kg' as const,
      opening: 30,
    };
    const comparison = seedCoverage(
      {
        ...plan,
        stock: [
          stock,
          extra,
          { ...stock, id: 'other', unit: 'units' },
          { ...stock, id: 'grain', category: 'Harvest' },
        ],
      },
      2026,
    )[0]!;
    expect(comparison.stock).toBe(930);
    expect(comparison.short).toBeCloseTo(570);
    expect(seedCoverage(plan, 2025)).toEqual([]);
    expect(seedCoverage({ ...plan, stock: [] }, 2026)[0]?.short).toBeNull();
  });
  it('validates chronological balances even when the final balance is positive', () => {
    expect(ledger(stock)).toMatchObject({
      onHand: 0.9,
      low: true,
      valid: true,
    });
    expect(quantityOK(0.12345)).toBe(false);
    const invalid = {
      ...stock,
      opening: 0,
      moves: [
        stock.moves[0],
        { ...stock.moves[1], day: '2026-03-09', quantity: 0.1 },
      ],
    };
    expect(() => parse({ ...plan, stock: [invalid] })).toThrow();
    expect(() =>
      parse({
        ...plan,
        stock: [{ ...stock, moves: [...stock.moves, stock.moves[1]] }],
      }),
    ).toThrow();
  });
  it('retains inventory without fields and deletes linked records together', () => {
    const empty = removeField(plan, 'one');
    expect(hasFarm(empty)).toBe(true);
    expect(parse(empty)).toEqual({ fields: [], tasks: [], stock: [stock] });
    expect(
      importBackup(JSON.stringify(snapshot(empty)), profiles).plan.stock,
    ).toEqual([stock]);
  });
  it('does not compare different depths, fields, methods or same-day tests', () => {
    const sample = { ...test, day: '2026-02-01' };
    const others = [
      { ...sample, field: 'two' },
      { ...sample, method: 'Lab 2' },
      { ...sample, depth: 10 },
      test,
    ];
    expect(previousSample(others, test)).toBeUndefined();
    expect(previousSample([...others, old], test)).toEqual(old);
    expect(
      previousSample([{ ...old, method: '' }], { ...test, method: '' }),
    ).toBeUndefined();
  });
  it('rejects invalid measurements and corrupt financial inputs', () => {
    for (const bad of [
      { ph: 15 },
      { depth: 0 },
      { n: -1 },
      { organic: 101 },
      { field: 'none' },
      { day: '2026-02-29' },
      { ph: null, organic: null, p: null, k: null },
    ])
      expect(() => parse({ ...plan, tests: [{ ...test, ...bad }] })).toThrow();
    for (const bad of [
      { mode: 'bad' },
      { germ: 0 },
      { tsw: -30 },
      { price: -1 },
      { estab: 101 },
      { id: 'A B' },
      { bag: 0 },
    ])
      expect(() =>
        parse({ ...plan, books: [{ ...book, seeds: [{ ...seed, ...bad }] }] }),
      ).toThrow();
  });
  it('round trips the expanded format, rejecting downgrades and broken links', () => {
    const file = snapshot(plan);
    expect(file.version).toBe(3);
    expect(importBackup(JSON.stringify(file), profiles).plan).toEqual(plan);
    expect(() =>
      importBackup(JSON.stringify({ ...file, version: 2 }), profiles),
    ).toThrow();
    expect(() =>
      importBackup(
        JSON.stringify(
          snapshot({ ...plan, stock: [{ ...stock, target: 'unknown' }] }),
        ),
        profiles,
      ),
    ).toThrow();
    expect(() =>
      importBackup(
        JSON.stringify(
          snapshot({
            ...plan,
            books: [{ ...book, seeds: [{ ...seed, crop: 'missing' }] }],
          }),
        ),
        profiles,
      ),
    ).toThrow();
  });
  it('scopes soil by sample date, keeps stock farm-wide and hides notes by default', () => {
    const all = buildReport(plan, '', null, (s) => s, '2026-12-01');
    expect(all.sheets).toHaveLength(13);
    expect(all.sheets[0]?.rows[0]).toEqual([
      'UAH',
      0,
      0,
      0,
      18000,
      -18000,
      18000,
    ]);
    expect(JSON.stringify(all)).not.toContain('private delivery');
    expect(
      JSON.stringify(
        buildReport(plan, '', null, (s) => s, '2026-12-01', false, true),
      ),
    ).toContain('private delivery');
    for (const r of [
      buildReport(plan, 'one', null, (s) => s, '2026-12-01'),
      buildReport(plan, '', 2026, (s) => s, '2026-12-01'),
    ])
      expect(JSON.stringify(r)).not.toContain('=1+2');
    const scoped = buildReport(plan, 'one', 2025, (s) => s, '2026-12-01');
    expect(
      scoped.sheets.find((s) => s.title === 'Soil tests')!.rows,
    ).toHaveLength(1);
    expect(scoped.sheets.find((s) => s.title === 'Seed plans')).toBeUndefined();
  });
});
