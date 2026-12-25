import { it, expect, describe } from 'vitest';
import { strFromU8, unzipSync } from 'fflate';
import {
  totals,
  byCurrency,
  inputTotals,
  groupedYields,
  measured,
  updateBook,
  type Book,
} from '@/lib/library/accounts';
import { readPlan, removeField, type Plan } from '@/lib/library/planner';
import { exportBackup, importBackup } from '@/lib/library/backup';
import { buildReport } from '@/lib/library/reports';
import { workbook } from '@/lib/library/workbook';
import { labelPercent } from '@/lib/comparison/nutrient-cost';
const input = {
  id: 'a',
  product: 'urea',
  rate: 120,
  n: 46,
  p: 0,
  k: 0,
  price: 500,
  label: 'Urea',
};
const book: Book = {
  field: 'north',
  ha: 10,
  year: 2026,
  currency: 'EUR',
  inputs: [input],
  entries: [
    {
      id: 'b',
      category: 'Seed',
      unit: 'total',
      quantity: 1,
      price: 400,
      label: 'Seed',
    },
    {
      id: 'c',
      category: 'Crop sale',
      quantity: 50,
      unit: 't',
      price: 200,
      label: 'Wheat',
    },
  ],
};
const season = {
  field: 'north',
  year: 2026,
  id: 's',
  crop: 'wheat',
  status: 'recorded' as const,
  sow: '',
  harvest: '',
  notes: 'private note',
  yieldTonnes: 5,
  slot: 1,
};
const plan: Plan = {
  fields: [
    {
      id: 'north',
      name: '=1+2',
      area: 15,
      unit: 'ha',
      soil: '',
      crop: 'wheat',
    },
    {
      id: 'south',
      name: 'South',
      area: 30,
      unit: 'ha',
      soil: '',
      crop: 'wheat',
    },
  ],
  tasks: [],
  seasons: [
    season,
    { ...season, id: 't', field: 'south', yieldTonnes: 1 },
    { ...season, id: 'z', year: 2025, yieldTonnes: 0 },
    { ...season, id: 'none', year: 2024, yieldTonnes: null },
    { ...season, id: 'next', year: 2027, status: 'planned', yieldTonnes: null },
  ],
  books: [book],
};
describe('Farm business records', () => {
  it('uses only unambiguous product label values', () => {
    expect(labelPercent('46-0-0', 'N')).toBe('46');
    expect(labelPercent('Variable', 'N')).toBe('');
    expect(labelPercent('18-46-0', 'P₂O₅')).toBe('46');
    expect(inputTotals(input, book)).toEqual({
      kg: 1200,
      cost: 600,
      n: 552,
      p: 0,
      k: 0,
    });
  });
  it('keeps unknown nutrient totals distinct from a declared zero', () => {
    const t = totals({
      ...book,
      inputs: [input, { ...input, id: 'd', p: null }],
    });
    expect(t).toMatchObject({ p: null, k: 0, n: 1104, kg: 2400 });
  });
  it('counts planned fertilizer once, differentiates margin and return on cost', () => {
    expect(totals(book)).toMatchObject({
      cost: 1000,
      other: 400,
      fertilizer: 600,
      revenue: 10000,
      profit: 9000,
      perHa: 900,
      margin: 90,
      roi: 900,
    });
    const empty = { ...book, entries: [], inputs: [] };
    expect(totals(empty)).toMatchObject({ margin: null, roi: null });
    expect(totals({ ...book, entries: [] })).toMatchObject({
      profit: -600,
      margin: null,
      roi: -100,
    });
  });
  it('separates currencies and replaces the same field/year instead of duplicating it', () => {
    const next = updateBook(plan, { ...book, entries: [] });
    expect(next.books).toHaveLength(1);
    expect(
      byCurrency([book, { ...book, field: 'south', currency: 'UAH' }]),
    ).toHaveLength(2);
    expect(byCurrency([book, { ...book, field: 'south' }])[0]?.profit).toBe(
      18000,
    );
    expect(
      updateBook(next, { ...book, inputs: [], entries: [] }).books,
    ).toEqual([]);
  });
  it('weights yields by area, preserving past budget area and measured zeros', () => {
    const table = groupedYields(
      measured(plan.seasons!, plan.fields, plan.books!),
    );
    expect(table).toEqual([
      { year: 2025, crop: 'wheat', count: 1, ha: 15, tonnes: 0, average: 0 },
      { year: 2026, crop: 'wheat', count: 2, ha: 40, tonnes: 80, average: 2 },
    ]);
  });
  it('removes associated budgets on deletion and rejects invalid imports', () => {
    expect(removeField(plan, 'north').books).toEqual([]);
    const invalid = [
      { ...book, field: 'invalid' },
      { ...book, currency: 'XSS' },
      { ...book, inputs: [{ ...input, n: 101 }] },
      { ...book, ha: 0 },
      { ...book, inputs: [{ ...input, rate: -1 }] },
    ];
    for (const row of invalid)
      expect(() =>
        readPlan(JSON.stringify({ ...plan, books: [row] })),
      ).toThrow();
    expect(() =>
      readPlan(JSON.stringify({ ...plan, books: [book, book] })),
    ).toThrow();
  });
  it('uses v2 only for financial data and keeps v1 compatible', () => {
    const profiles = new Set(['/crops/wheat', '/fertilizers/urea']);
    for (const [data, version] of [
      [plan, 2],
      [{ ...plan, books: undefined }, 1],
    ] as const) {
      const copy = exportBackup({ farm: JSON.stringify(data), library: null });
      expect(copy.version).toBe(version);
      expect(importBackup(JSON.stringify(copy), profiles).plan).toEqual(data);
    }
    const copy = exportBackup({ farm: JSON.stringify(plan), library: null });
    expect(() =>
      importBackup(JSON.stringify(copy), new Set(['/crops/wheat'])),
    ).toThrow();
    expect(() =>
      importBackup(JSON.stringify({ ...copy, version: 1 }), profiles),
    ).toThrow();
  });
  it('scopes every sheet, excludes season notes by default and stores labels as literal text', async () => {
    const report = buildReport(plan, 'north', 2026, (s) => s, '2026-12-25');
    expect(report.sheets).toHaveLength(9);
    expect(JSON.stringify(report)).not.toMatch(/South|private note/);
    expect(report.sheets[4]?.rows[0]).toEqual(['wheat', 2026, 1, 10, 50, 5]);
    const parts = unzipSync(
      new Uint8Array(await workbook(report).arrayBuffer()),
    );
    const xml = strFromU8(parts['xl/worksheets/sheet8.xml']!);
    expect(xml).toContain('=1+2');
    expect(xml).not.toContain('<f>');
    expect(
      JSON.stringify(buildReport(plan, '', null, (s) => s, '2026-12-25', true)),
    ).toContain('private note');
  });
});
