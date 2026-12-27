import { it, expect, describe } from 'vitest';
import {
  type Book,
  type Entry,
  totals,
  byCurrency,
  updateBook,
} from '@/lib/library/accounts';
import { type Plan, readPlan, removeField } from '@/lib/library/planner';
import { type Run } from '@/lib/library/fieldwork';
import {
  balances,
  fieldResult,
  pricedFuel,
  rollup,
} from '@/lib/library/finance';
import { exportBackup, importBackup } from '@/lib/library/backup';
import { buildReport } from '@/lib/library/reports';

const row = (id: string, category: string, price: number): Entry => ({
  id,
  category,
  quantity: 1,
  unit: 'total',
  price,
  label: category,
});
const book: Book = {
  field: 'one',
  year: 2026,
  currency: 'EUR',
  ha: 10,
  inputs: [
    {
      id: 'p',
      label: 'Urea',
      product: 'urea',
      rate: 100,
      n: 46,
      k: 0,
      p: 0,
      price: 600,
    },
  ],
  entries: [row('cost', 'Labour', 300), row('sale', 'Crop sale', 1200)],
  targets: [row('t', 'Labour', 250), row('income', 'Crop sale', 1500)],
};
const season = {
  id: 's',
  field: 'one',
  year: 2026,
  crop: 'wheat',
  yieldTonnes: 4,
  slot: 1,
  status: 'recorded' as const,
  notes: '',
  sow: '',
  harvest: '',
};
const plan: Plan = {
  fields: [
    { id: 'one', name: 'North', unit: 'ha', area: 20, crop: 'wheat', soil: '' },
  ],
  tasks: [],
  books: [book],
  seasons: [season],
};
describe('Browser-only farm costs and planning', () => {
  it('keeps entered amounts separate from estimates and uses the frozen area', () => {
    const r = fieldResult(book, [
      season,
      { ...season, id: 'x', slot: 2, status: 'planned' },
    ]);
    expect(r).toMatchObject({
      actual: { cost: 300, revenue: 1200, net: 900, margin: 75 },
      planned: { cost: 850, revenue: 1500, net: 650 },
      perHa: 30,
      tonnes: 40,
      perTonne: 7.5,
    });
    expect(r.rows.find((a) => a.category === 'Labour')?.variance).toBe(50);
    expect(r.rows.find((a) => a.category === 'Crop sale')?.variance).toBe(-300);
    expect(totals(book).cost).toBe(900);
  });
  it('uses a manual category once for actuals and replaces a plan estimate even with explicit zero', () => {
    const b = {
      ...book,
      entries: [
        ...book.entries,
        row('f', 'Fertilizer', 220),
        row('z', 'Fertilizer', 300),
      ],
      targets: [row('tf', 'Fertilizer', 0)],
    };
    expect(balances(b).find((r) => r.category === 'Fertilizer')).toMatchObject({
      actual: 520,
      planned: 0,
      variance: 520,
      estimated: false,
    });
    expect(totals(b).cost).toBe(820);
    expect(byCurrency([b])[0]).toMatchObject({ cost: 820, fertilizer: 0 });
    expect(fieldResult(b, []).planned.cost).toBe(0);
  });
  it('does not imply a sale, profit, loss or unit cost when inputs are missing', () => {
    for (const yields of [
      [season, { ...season, slot: 2, crop: 'rice' }],
      [{ ...season, yieldTonnes: null }],
      [{ ...season, yieldTonnes: 0 }],
      [],
    ]) {
      const r = fieldResult(
        { ...book, entries: [row('c', 'Fuel', 0)] },
        yields,
      );
      expect(r.perTonne).toBeNull();
      expect(r.actual).toEqual({
        cost: 0,
        revenue: null,
        net: null,
        margin: null,
      });
    }
    expect(fieldResult(book, [season, { ...season, slot: 2 }]).perTonne).toBe(
      3.75,
    );
  });
  it('weights field costs by booked area and isolates currencies and target-only fields', () => {
    const rows = [
      book,
      { ...book, ha: 2 },
      { ...book, currency: 'USD' },
      { ...book, entries: [] },
    ].map((b) => fieldResult(b, []));
    expect(rollup(rows, 'EUR')).toMatchObject({
      costArea: 12,
      perHa: 50,
      incomplete: 1,
      count: 3,
      actual: { cost: 600, net: null, margin: null },
    });
    expect(rollup(rows, 'GBP').perHa).toBeNull();
    expect(rollup(rows, 'USD').actual.cost).toBe(300);
  });
  it('prices only matching use, excludes purchases, and detects existing fuel expenses', () => {
    const r: Run = {
      kind: 'Tillage',
      day: '2026-03-16',
      id: 'r',
      machine: 'm',
      field: 'one',
      ha: 10,
      hours: 3,
      litres: 30,
      price: 1.75,
      currency: 'EUR',
      note: '',
      fuel: 'Diesel',
    };
    expect(
      pricedFuel(
        [
          r,
          { ...r, price: null },
          { ...r, currency: 'USD' },
          { ...r, kind: 'Purchase' },
          { ...r, field: 'two' },
          { ...r, day: '2025-03-16' },
        ],
        book,
      ),
    ).toEqual({ amount: 52.5, count: 1, skipped: 2, entered: false });
    expect(
      pricedFuel([r], { ...book, entries: [row('fu', 'Fuel', 1)] }).entered,
    ).toBe(true);
  });
  it('rounds each line before aggregating and preserves separate zero decimal currencies', () => {
    const b = {
      ...book,
      entries: [row('a', 'Fuel', 1.005), row('b', 'Fuel', 1.005)],
    };
    expect(fieldResult(b, []).actual.cost).toBe(2.02);
    expect(fieldResult({ ...b, currency: 'JPY' }, []).actual.cost).toBe(2);
  });
  it('retains a target-only budget through version 5 restore and removes it with its field', () => {
    const b = { ...book, inputs: [], entries: [] };
    const updated = updateBook(plan, b);
    const file = exportBackup({ farm: JSON.stringify(updated), library: null });
    expect(file.version).toBe(5);
    const restored = importBackup(
      JSON.stringify(file),
      new Set(['/crops/wheat']),
    ).plan;
    expect(restored.books).toEqual([b]);
    expect(removeField(restored, 'one').books).toEqual([]);
    expect(updateBook(restored, { ...b, targets: [] }).books).toEqual([]);
    expect(() =>
      importBackup(
        JSON.stringify({ ...file, version: 4 }),
        new Set(['/crops/wheat']),
      ),
    ).toThrow();
  });
  it('rejects invalid targets and collisions before replacing local data', () => {
    for (const targets of [
      null,
      'bad',
      [row('cost', 'Fuel', 50)],
      [row('t', 'Labour', -1)],
      [row('t', 'Unknown', 50)],
      [row('t', 'Seed', 1e12), row('tt', 'Seed', 1)],
    ])
      expect(() =>
        readPlan(JSON.stringify({ ...plan, books: [{ ...book, targets }] })),
      ).toThrow();
  });
  it('exports auditable amounts and honours report filters', () => {
    const report = buildReport(plan, 'one', 2026, String, '2026-12-27');
    const cells = (name: string) =>
      report.sheets.find((s) => s.title === name)?.rows;
    expect(cells('Actual costs')?.[0]).toEqual([
      'North',
      2026,
      'EUR',
      10,
      300,
      30,
      40,
      7.5,
      1200,
      900,
      75,
    ]);
    expect(cells('Plan vs actual')).toContainEqual([
      'North',
      2026,
      'EUR',
      'Cost',
      'Labour',
      'Target',
      250,
      300,
      50,
    ]);
    expect(cells('Budget targets')).toHaveLength(2);
    expect(
      buildReport(plan, 'one', 2025, String, '2026-12-27').sheets.some(
        (s) => s.title === 'Budget targets',
      ),
    ).toBe(false);
  });
});
