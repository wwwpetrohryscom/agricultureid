import { it, expect, describe } from 'vitest';
import {
  type Plan,
  readPlan,
  realDate,
  removeField,
} from '@/lib/library/planner';
import {
  type Trade,
  emptyTrade,
  withTrade,
  monthly,
  stock,
  flowLines,
  invoice,
  saleState,
} from '@/lib/library/trade';
import { buildReport } from '@/lib/library/reports';
import { exportBackup, importBackup } from '@/lib/library/backup';
import { totals, measured } from '@/lib/library/accounts';
import { hasFarm } from '@/lib/library/operations';
const plan: Plan = {
  fields: [
    { id: 'one', name: 'Test', area: 10, unit: 'ha', crop: 'wheat', soil: '' },
    {
      id: 'two',
      name: 'Second',
      area: 20,
      unit: 'ha',
      crop: 'maize',
      soil: '',
    },
  ],
  tasks: [],
};
const lot = {
  id: 'a',
  name: 'Winter',
  field: 'one',
  day: '2025-12-10',
  crop: 'wheat',
  gross: 52,
  loss: 2,
  moisture: 15,
  grade: 'Class 2',
  bin: 's',
};
const sale = {
  id: 'i',
  lot: 'a',
  bin: 'e',
  quantity: 15,
  price: 200,
  buyer: 'Mill',
  day: '2025-12-20',
  due: '2026-01-15',
  currency: 'EUR',
  payments: [
    { id: 'p', day: '2025-12-21', amount: 500 },
    { id: 'q', day: '2026-01-02', amount: 1500 },
  ],
};
const trade: Trade = {
  ...emptyTrade(),
  bins: [
    { id: 's', name: 'Home', capacity: 60, kind: 'Silo' },
    { id: 'e', name: 'East', capacity: 20, kind: 'Elevator' },
  ],
  lots: [lot],
  moves: [
    {
      id: 'm',
      day: '2025-12-15',
      lot: 'a',
      from: 's',
      to: 'e',
      quantity: 20,
      loss: false,
    },
    {
      id: 'n',
      day: '2025-12-16',
      lot: 'a',
      from: 'e',
      to: '',
      quantity: 1,
      loss: true,
    },
  ],
  sales: [sale],
  openings: [{ currency: 'EUR', amount: 5000 }],
  cash: [
    {
      id: 'fuel',
      label: 'Fuel',
      day: '2025-12-11',
      planned: false,
      amount: 300,
      inflow: false,
      currency: 'EUR',
    },
    {
      id: 'rent',
      label: 'Rent',
      day: '2026-02-01',
      planned: true,
      amount: 400,
      inflow: false,
      currency: 'EUR',
    },
  ],
};
const apply = (t: Trade = trade, p: Plan = plan) => withTrade(p, t, realDate);
const asOf = '2026-03-16';
describe('Harvest to cash', () => {
  it('accounts for harvest loss, transfers, storage loss and deliveries once', () => {
    const p = apply(),
      s = stock(p.trade!);
    expect(s.total).toBe(34);
    expect(s.used('s')).toBe(30);
    expect(s.at('a', 'e')).toBe(4);
    expect(measured(p.seasons!, p.fields, p.books!)[0]).toMatchObject({
      tonnes: 50,
      yieldTonnes: 5,
    });
    expect(totals(p.books![0]!).revenue).toBe(3000);
    expect(p.books?.[0]?.year).toBe(2025);
    expect(readPlan(JSON.stringify(p))).toEqual(p);
  });
  it('replays dated records, including after edits, without duplicating derived entries', () => {
    const p = apply({ ...trade, sales: [{ ...sale, quantity: 12 }] }, apply());
    expect(p.books![0]!.entries).toHaveLength(1);
    expect(totals(p.books![0]!).revenue).toBe(2400);
    expect(stock(p.trade!).total).toBe(37);
    const next = apply({ ...trade, sales: [] }, p);
    expect(next.books).toBeUndefined();
    expect(stock(next.trade!).total).toBe(49);
    expect(apply(emptyTrade(), next)).toEqual(plan);
  });
  it('handles sub-tonne quantities exactly down to one kg', () => {
    const p = apply({
      ...trade,
      lots: [{ ...lot, gross: 0.3, loss: 0.1 }],
      moves: [],
      sales: [{ ...sale, bin: 's', payments: [], quantity: 0.2 }],
    });
    expect(stock(p.trade!).total).toBe(0);
  });
  it('rejects chronological stock errors, capacity violations, missing references and overpayments', () => {
    const invalid: Trade[] = [
      { ...trade, bins: [trade.bins[0]!] },
      { ...trade, moves: [{ ...trade.moves[0]!, day: '2025-12-09' }] },
      { ...trade, moves: [{ ...trade.moves[0]!, quantity: 21 }] },
      { ...trade, moves: [{ ...trade.moves[0]!, day: '2025-12-21' }] },
      { ...trade, sales: [{ ...sale, quantity: 20 }] },
      { ...trade, sales: [{ ...sale, price: 50 }] },
      {
        ...trade,
        sales: [
          { ...sale, payments: [{ id: 'z', amount: 1, day: '2025-12-01' }] },
        ],
      },
      { ...trade, sales: [{ ...sale, due: '2025-12-01' }] },
      { ...trade, lots: [{ ...lot, loss: 52 }] },
      { ...trade, lots: [{ ...lot, moisture: 101 }] },
      { ...trade, lots: [{ ...lot, field: 'gone' }] },
      { ...trade, lots: [{ ...lot, day: '2025-02-29' }] },
      {
        ...trade,
        sales: [
          { ...sale, payments: [{ id: 'i', day: '2026-01-02', amount: 3 }] },
        ],
      },
      { ...trade, cash: [{ ...trade.cash[0]!, amount: 1.123 }] },
      {
        ...trade,
        openings: [
          { currency: 'EUR', amount: 0 },
          { currency: 'EUR', amount: 2 },
        ],
      },
    ];
    for (const t of invalid)
      expect(() => readPlan(JSON.stringify({ ...plan, trade: t }))).toThrow();
  });
  it('combines multiple loads but leaves existing field history in control', () => {
    const t = {
      ...trade,
      lots: [lot, { ...lot, id: 'b', bin: '', gross: 12 }],
    };
    const p = apply(t);
    expect(p.seasons).toHaveLength(1);
    expect(p.seasons?.[0]?.yieldTonnes).toBe(6);
    const original = {
      ...p.seasons![0]!,
      tracked: undefined,
      id: 'manual',
      yieldTonnes: 7,
    };
    const updated = apply(t, { ...plan, seasons: [original] });
    expect(updated.seasons).toEqual([original]);
  });
  it('keeps the harvest budget separate from dated receipts and carries balances between years', () => {
    const p = apply();
    expect(invoice(sale)).toEqual({ total: 3000, paid: 2000, due: 1000 });
    expect(saleState(sale, asOf)).toBe('Overdue');
    expect(saleState(sale, '2026-01-03')).toBe('Part paid');
    expect(monthly(p, 2025, 'EUR', asOf)).toMatchObject({
      opening: 5000,
      balance: 5200,
      incoming: 500,
      outgoing: 300,
      forecast: 5200,
    });
    const year = monthly(p, 2026, 'EUR', asOf);
    expect(year).toMatchObject({
      opening: 5200,
      balance: 6700,
      forecast: 7300,
      overdue: 1000,
      incoming: 1500,
    });
    expect(year.rows[0]).toMatchObject({
      balance: 6700,
      forecast: 7700,
      plannedIn: 1000,
    });
    expect(monthly(p, 2027, 'EUR', asOf)).toMatchObject({
      opening: 6700,
      forecast: 7300,
    });
    expect(monthly(p, 2026, 'USD', asOf).balance).toBe(0);
    expect(flowLines(p)).toHaveLength(5);
  });
  it('removes the receivable after settlement without changing revenue', () => {
    const full = {
      ...sale,
      payments: [
        ...sale.payments,
        { id: 'paid', day: '2026-03-20', amount: 1000 },
      ],
    };
    const p = apply({ ...trade, sales: [full] });
    expect(saleState(full, '2026-04-01')).toBe('Paid');
    expect(totals(p.books![0]!).revenue).toBe(3000);
    expect(monthly(p, 2026, 'EUR', '2026-04-01')).toMatchObject({
      balance: 7700,
      forecast: 7300,
      overdue: 0,
    });
  });
  it('links only dated manual entries and prevents currency changes', () => {
    const entry = {
      id: 'seed',
      label: 'Seed',
      category: 'Seed',
      price: 220,
      quantity: 1,
      unit: 'total',
      paidOn: '2026-02-01',
    };
    const p = apply(trade, {
      ...plan,
      books: [
        {
          field: 'one',
          year: 2025,
          ha: 10,
          currency: 'EUR',
          inputs: [],
          entries: [entry, { ...entry, id: 'two', paidOn: undefined }],
        },
      ],
    });
    expect(monthly(p, 2026, 'EUR', asOf).outgoing).toBe(220);
    expect(() =>
      apply({ ...trade, sales: [{ ...sale, currency: 'USD' }] }, p),
    ).toThrow(/currency/);
    expect(() =>
      readPlan(JSON.stringify(p).replace('2026-02-01', '2026-02-35')),
    ).toThrow();
  });
  it('preserves trade-only records, protects linked fields and validates crop references on restore', () => {
    const p = apply(),
      file = exportBackup({ farm: JSON.stringify(p), library: null });
    expect(file.version).toBe(6);
    expect(
      importBackup(
        JSON.stringify(file),
        new Set(['/crops/wheat', '/crops/maize']),
      ).plan,
    ).toEqual(p);
    expect(() =>
      importBackup(JSON.stringify(file), new Set(['/crops/wheat'])),
    ).toThrow();
    expect(() => removeField(p, 'one')).toThrow();
    expect(removeField(p, 'two').trade).toEqual(p.trade);
    expect(
      hasFarm({
        fields: [],
        tasks: [],
        trade: { ...emptyTrade(), bins: trade.bins },
      }),
    ).toBe(true);
  });
  it('scopes reports by event date, includes carry forward and omits unrelated fields', () => {
    const p = apply();
    const sheet = (field: string, year: number | null, name: string) =>
      buildReport(p, field, year, String, asOf).sheets.find(
        (s) => s.title === name,
      );
    expect(sheet('', null, 'Stock by lot')?.rows).toHaveLength(2);
    expect(sheet('', 2026, 'Monthly cash flow')?.rows[0]).toEqual([
      '2026-01',
      'EUR',
      5200,
      1500,
      0,
      6700,
      1000,
      0,
      7700,
    ]);
    expect(sheet('one', 2025, 'Crop sales')?.rows[0]?.[10]).toBe(1000);
    expect(sheet('one', 2026, 'Crop sales')).toBeUndefined();
    expect(sheet('one', 2026, 'Cash log')?.rows).toHaveLength(2);
    expect(sheet('two', null, 'Cash log')).toBeUndefined();
    expect(sheet('two', null, 'Monthly cash flow')).toBeUndefined();
  });
});
