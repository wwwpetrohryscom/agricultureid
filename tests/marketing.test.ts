import { describe, it, expect } from 'vitest';
import { type Plan, realDate, readPlan } from '@/lib/library/planner';
import {
  type Trade,
  emptyTrade,
  withTrade,
  stock,
  flowLines,
} from '@/lib/library/trade';
import { drying, fulfillment } from '@/lib/library/marketing';
import { profitability } from '@/lib/library/profitability';
import { buildReport } from '@/lib/library/reports';
import { exportBackup, importBackup } from '@/lib/library/backup';
const field = {
  id: 'w',
  area: 10,
  unit: 'ha' as const,
  name: 'North',
  crop: 'wheat',
  soil: '',
};
const cost = {
  id: 'r',
  label: 'Rent',
  category: 'Land rent',
  quantity: 1,
  unit: 'total',
  price: 4000,
};
const b = {
  field: 'w',
  year: 2025,
  currency: 'EUR',
  ha: 10,
  entries: [cost],
  inputs: [],
};
const base: Plan = { fields: [field], tasks: [], books: [b] };
const lot = {
  id: 'l',
  field: 'w',
  name: 'A',
  crop: 'wheat',
  day: '2025-08-03',
  gross: 52,
  loss: 2,
  bin: '',
  grade: 'A',
  moisture: 20,
};
const quality = {
  id: 'q',
  lot: 'l',
  day: lot.day,
  moisture: 20,
  target: 14,
  protein: 12,
  density: 78,
  impurities: 1,
  lab: 'Sample 42',
};
const contract = {
  id: 'c',
  reference: 'Q-42',
  crop: 'wheat',
  buyer: 'Mill',
  day: '2025-06-15',
  due: '2026-01-03',
  quantity: 25,
  price: 200,
  currency: 'EUR',
};
const sale = {
  id: 's',
  lot: 'l',
  contract: 'c',
  quantity: 10,
  price: 200,
  day: '2026-01-02',
  due: '2026-01-10',
  buyer: 'Mill',
  currency: 'EUR',
  bin: '',
  payments: [],
};
const trade: Trade = {
  ...emptyTrade(),
  lots: [lot],
  quality: [quality],
  contracts: [contract],
  sales: [sale],
};
const apply = (patch: Partial<Trade> = {}, p = base) =>
  withTrade(p, { ...trade, ...patch }, realDate);
const asOf = '2026-02-01';
describe('Quality tests, commitments and profitability', () => {
  it('keeps dry matter constant and rounds only at one kg', () => {
    expect(drying(50, 20, 14)).toEqual({ after: 46.512, water: 3.488 });
    expect(drying(10, 12, 12)).toEqual({ after: 10, water: 0 });
    expect(drying(100, 0, 0)?.after).toBe(100);
    expect(drying(50, 100, 14)).toBeNull();
    expect(drying(50, 10, 14)).toBeNull();
    expect(drying(50, 14, null)).toBeNull();
  });
  it('prevents bad sample values and orphan tests', () => {
    for (const patch of [
      { lot: 'absent' },
      { day: '2025-08-02' },
      { density: 0 },
      { moisture: 100 },
      { protein: 101 },
      { impurities: -1 },
      { target: 21 },
      { target: NaN },
    ])
      expect(() => apply({ quality: [{ ...quality, ...patch }] })).toThrow();
    expect(() => apply({ lots: [], sales: [] })).toThrow(/test/);
  });
  it('allows a contract before harvest without creating income, cash or stock', () => {
    const p = withTrade(
      { tasks: [], fields: [] },
      { ...emptyTrade(), contracts: [contract] },
      realDate,
    );
    expect(p.books).toBeUndefined();
    expect(stock(p.trade!).total).toBe(0);
    expect(flowLines(p)).toEqual([]);
    expect(readPlan(JSON.stringify(p))).toEqual(p);
  });
  it('links deliveries once and recalculates after edits', () => {
    const p = apply();
    expect(stock(p.trade!).total).toBe(40);
    expect(p.books![0]!.entries.length).toBe(2);
    expect(fulfillment(contract, p.trade!.sales, asOf)).toMatchObject({
      left: 15,
      status: 'Overdue',
      value: 5000,
    });
    const edited = apply({ sales: [] }, p);
    expect(stock(edited.trade!).total).toBe(50);
    expect(edited.books![0]!.entries.length).toBe(1);
    expect(
      fulfillment(contract, edited.trade!.sales, contract.due).status,
    ).toBe('Open');
  });
  it('distinguishes partial deliveries and late completion', () => {
    const rows = [sale, { ...sale, id: 's2', quantity: 15, day: '2026-01-05' }];
    expect(fulfillment(contract, [sale], sale.day).status).toBe(
      'Part delivered',
    );
    expect(
      fulfillment(contract, apply({ sales: rows }).trade!.sales, asOf),
    ).toMatchObject({ left: 0, late: true, status: 'Completed late' });
  });
  it('rejects broken delivery links, mismatched terms and over-delivery', () => {
    for (const patch of [
      { buyer: 'Other' },
      { price: 199 },
      { crop: 'maize' },
      { currency: 'USD' },
      { day: '2026-01-03' },
      { quantity: 9.999 },
      { quantity: 10.0001 },
      { price: 0 },
    ])
      expect(() => apply({ contracts: [{ ...contract, ...patch }] })).toThrow();
    expect(() => apply({ contracts: [] })).toThrow(/Unlink/);
    expect(() =>
      apply({
        contracts: [contract, { ...contract, id: 'c2', reference: 'q-42 ' }],
      }),
    ).toThrow(/unique/);
  });
  it('preserves v7 and older backups and validates crop references', () => {
    const p = apply();
    const backup = exportBackup({ farm: JSON.stringify(p), library: null });
    expect(backup.version).toBe(7);
    const profiles = new Set(['/crops/wheat']);
    expect(importBackup(JSON.stringify(backup), profiles).plan).toEqual(p);
    const old = apply({ contracts: [], quality: [], sales: [] });
    expect(
      exportBackup({ farm: JSON.stringify(old), library: null }).version,
    ).toBe(6);
    expect(() =>
      importBackup(JSON.stringify({ ...backup, version: 6 }), profiles),
    ).toThrow();
    const bad = {
      ...backup,
      plan: {
        ...base,
        trade: {
          ...emptyTrade(),
          contracts: [{ ...contract, crop: 'missing' }],
        },
      },
    };
    expect(() => importBackup(JSON.stringify(bad), profiles)).toThrow(
      /Unknown/,
    );
  });
  it('uses harvest-year revenue, allocates costs to sold weight and keeps currency scopes separate', () => {
    const p = apply();
    const a = profitability(p, 2025, 'EUR');
    expect(a.total.actual.net).toBe(-2000);
    expect(a.lots[0]).toMatchObject({
      cost: 800,
      assigned: 4000,
      income: 2000,
      net: 1200,
      margin: 60,
      perTonne: 120,
    });
    expect(a.crops[0]?.net).toBe(1200);
    expect(profitability(p, 2025, 'USD').lots).toHaveLength(0);
    expect(profitability(p, 2026, 'EUR').fields).toHaveLength(0);
  });
  it('reconciles multiple lots and retains storage loss in sold cost', () => {
    const p = apply({
      lots: [lot, { ...lot, id: 'b', gross: 12 }],
      moves: [
        {
          id: 'm',
          lot: 'l',
          loss: true,
          day: lot.day,
          from: '',
          to: '',
          quantity: 10,
        },
      ],
    });
    const a = profitability(p, 2025, 'EUR');
    expect(a.lots.map((l) => l.assigned)).toEqual([3333.33, 666.67]);
    expect(a.lots[0]?.cost).toBe(833.33);
    expect(a.lots[1]?.net).toBeNull();
    expect(a.crops[0]?.net).toBe(1166.67);
  });
  it('withholds profit for missing costs or incomplete harvest, preserves entered zero', () => {
    const calc = (p: Plan) =>
      profitability(apply({}, p), 2025, 'EUR').lots[0]?.net;
    expect(calc({ ...base, books: [] })).toBeNull();
    expect(
      calc({ ...base, books: [{ ...b, entries: [{ ...cost, price: 0 }] }] }),
    ).toBe(2000);
    expect(
      calc({
        ...base,
        seasons: [
          {
            id: 'h',
            field: 'w',
            year: 2025,
            slot: 1,
            status: 'recorded',
            yieldTonnes: 6,
            notes: '',
            crop: 'wheat',
            sow: '',
            harvest: '',
          },
        ],
      }),
    ).toBeNull();
  });
  it('scopes tests, commitments and results independently in reports', () => {
    const rows = (field: string, y: number | null, name: string) =>
      buildReport(apply(), field, y, String, asOf).sheets.find(
        (s) => s.title === name,
      )?.rows;
    expect(rows('w', 2025, 'Grain quality')?.[0]?.[9]).toBe(46.512);
    expect(rows('w', 2025, 'Lot profitability')?.[0]?.[7]).toBe(1200);
    expect(rows('', 2026, 'Sales contracts')?.[0]?.[9]).toBe(15);
    expect(rows('w', null, 'Sales contracts')).toBeUndefined();
    expect(rows('', 2025, 'Sales contracts')).toBeUndefined();
  });
});
