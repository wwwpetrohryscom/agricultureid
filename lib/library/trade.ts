import { readMarketing, type Quality, type Contract } from './marketing';
import type { Plan } from './planner';
import type { SeasonRecord } from './rotation';
import {
  type Book,
  currencies,
  hectares,
  rounded,
  readBooks,
  incomes,
} from './accounts';
import { numberIn } from './operations';

export type Lot = {
  id: string;
  field: string;
  day: string;
  name: string;
  crop: string;
  gross: number;
  loss: number;
  moisture: number | null;
  grade: string;
  bin: string;
};
export const kinds = ['Silo', 'Warehouse', 'Elevator', 'Other'] as const;
export type Bin = {
  id: string;
  name: string;
  kind: (typeof kinds)[number];
  capacity: number;
};
export type Move = {
  id: string;
  day: string;
  lot: string;
  from: string;
  to: string;
  quantity: number;
  loss: boolean;
};
export type Payment = { id: string; day: string; amount: number };
export type Sale = {
  contract?: string;
  id: string;
  lot: string;
  bin: string;
  buyer: string;
  day: string;
  due: string;
  quantity: number;
  price: number;
  currency: string;
  payments: Payment[];
};
export type Cash = {
  id: string;
  day: string;
  label: string;
  inflow: boolean;
  currency: string;
  amount: number;
  planned: boolean;
};
export type Opening = { currency: string; amount: number };
export type Trade = {
  quality?: Quality[];
  contracts?: Contract[];
  lots: Lot[];
  bins: Bin[];
  moves: Move[];
  sales: Sale[];
  cash: Cash[];
  openings: Opening[];
};
export const emptyTrade = (): Trade => ({
  lots: [],
  bins: [],
  moves: [],
  sales: [],
  cash: [],
  openings: [],
});
export const tradeKeys = [
  'lots',
  'bins',
  'moves',
  'sales',
  'cash',
  'openings',
] as const;
export const yearOf = (day: string) => Number(day.slice(0, 4));
const kg = (t: number) => Math.round(t * 1000);
export const netTonnes = (lot: Pick<Lot, 'gross' | 'loss'>) =>
  (kg(lot.gross) - kg(lot.loss)) / 1000;
export const weightSum = (weights: number[]) =>
  weights.reduce((s, n) => s + kg(n), 0) / 1000;
export function invoice(s: Sale) {
  const total = rounded(s.quantity * s.price, s.currency);
  const paid = rounded(
    s.payments.reduce((v, p) => v + p.amount, 0),
    s.currency,
  );
  return { total, paid, due: rounded(total - paid, s.currency) };
}
export function saleState(s: Sale, today: string) {
  const { due, paid } = invoice(s);
  return !due
    ? 'Paid'
    : s.due < today
      ? 'Overdue'
      : paid
        ? 'Part paid'
        : 'Unpaid';
}
function check(ok: unknown, message: string): asserts ok {
  if (!ok) throw Error(message);
}
const nonempty = (s: string) =>
  typeof s === 'string' && !!s.trim() && s.length <= 80;
const validWeight = (n: number) =>
  numberIn(n, 1e8, 0.001) && kg(n) / 1000 === n;
const validMoney = (n: number, c: string) =>
  numberIn(n) && n > 0 && rounded(n, c) === n;
const validKey = (s: string) =>
  typeof s === 'string' && /^[a-z0-9-]{1,125}$/.test(s);
const key = (lot: string, bin: string) => lot + '/' + bin;

// One movement history for all lots. Use integer kilograms. On each date, receive
// loads, apply transfers/losses in entry order, then dispatch sold grain.
export function stock(t: Trade) {
  const amounts = new Map<string, number>(),
    totals = new Map<string, number>();
  const bins = new Map(t.bins.map((b) => [b.id, b]));
  const inventory = new Map(t.lots.map((l) => [l.id, l]));
  const events = [
    ...t.lots.map((l) => ({
      day: l.day,
      lot: l.id,
      from: null,
      to: l.bin,
      n: kg(netTonnes(l)),
    })),
    ...t.moves.map((m) => ({
      day: m.day,
      lot: m.lot,
      from: m.from,
      to: m.loss ? null : m.to,
      n: kg(m.quantity),
    })),
    ...t.sales.map((s) => ({
      day: s.day,
      lot: s.lot,
      from: s.bin,
      to: null,
      n: kg(s.quantity),
    })),
  ].sort((a, b) => a.day.localeCompare(b.day));
  for (const event of events) {
    const { lot, from, to, n, day } = event;
    const source = inventory.get(lot);
    check(
      source,
      'This lot has linked transfers or sales. Remove those first.',
    );
    check(day >= source.day, 'Movement or sale cannot precede harvest.');
    function change(bin: string, delta: number) {
      const pos = key(lot, bin);
      const amount = (amounts.get(pos) ?? 0) + delta;
      check(
        amount >= 0,
        'Insufficient stock at this location on ' +
          day +
          '. Check later movements and sales too.',
      );
      amounts.set(pos, amount);
      const total = (totals.get(bin) ?? 0) + delta;
      const b = bins.get(bin);
      check(
        !bin || b,
        'This location is still used by a lot, movement or sale.',
      );
      check(
        !b || total <= kg(b.capacity),
        'Capacity exceeded at ' + b?.name + ' on ' + day + '.',
      );
      totals.set(bin, total);
    }
    if (from !== null) change(from, -n);
    if (to !== null) change(to, n);
  }
  const positions = [...amounts]
    .filter(([, n]) => n > 0)
    .map(([k, n]) => {
      const [lot, bin] = k.split('/');
      return { lot: inventory.get(lot!)!, bin: bin!, tonnes: n / 1000 };
    });
  return {
    positions,
    at: (lot: string, bin: string) => (amounts.get(key(lot, bin)) ?? 0) / 1000,
    used: (bin: string) => (totals.get(bin) ?? 0) / 1000,
    total: weightSum(positions.map((p) => p.tonnes)),
  };
}

type IsDate = (s: string) => boolean;
function readTrade(input: Trade, plan: Plan, date: IsDate): Trade {
  const ids = new Set<string>();
  const fields = new Set(plan.fields.map((f) => f.id));
  const names = new Set<string>();
  function unique(id: string) {
    check(validKey(id) && !ids.has(id), 'Invalid or duplicate record ID.');
    ids.add(id);
  }
  for (const k of tradeKeys)
    check(Array.isArray(input?.[k]), 'Invalid harvest data.');
  const bins = input.bins.map(({ id, name, kind, capacity }) => {
    unique(id);
    check(
      nonempty(name) && kinds.includes(kind) && validWeight(capacity),
      'Enter a name and a positive storage capacity in tonnes.',
    );
    const key = name.trim().toLowerCase();
    check(!names.has(key), 'Choose a different storage name.');
    names.add(key);
    return { id, name, kind, capacity };
  });
  const lots = input.lots.map(
    ({ id, name, field, day, crop, gross, loss, moisture, grade, bin }) => {
      unique(id);
      check(
        fields.has(field) &&
          validKey(crop) &&
          nonempty(name) &&
          date(day) &&
          typeof bin === 'string',
        'Choose a field, crop, harvest date and lot name.',
      );
      check(
        validWeight(gross) && (loss === 0 || validWeight(loss)) && loss < gross,
        'Enter tonnes to three decimal places. Loss must be smaller than gross weight.',
      );
      check(
        (moisture === null || numberIn(moisture, 100)) &&
          typeof grade === 'string' &&
          grade.length <= 80,
        'Check the grade and moisture (0–100%).',
      );
      return { id, field, day, name, crop, gross, loss, moisture, grade, bin };
    },
  );
  const moves = input.moves.map(
    ({ id, lot, day, quantity, from, to, loss }) => {
      unique(id);
      check(
        validKey(lot) &&
          date(day) &&
          validWeight(quantity) &&
          typeof from === 'string' &&
          typeof to === 'string' &&
          typeof loss === 'boolean' &&
          (loss ? to === '' : to !== from),
        'Select different locations and enter a positive weight to three decimals.',
      );
      return { id, day, lot, from, to, quantity, loss };
    },
  );
  const sales = input.sales.map(
    ({
      id,
      day,
      due,
      buyer,
      quantity,
      price,
      bin,
      currency,
      lot,
      payments,
      contract,
    }) => {
      unique(id);
      check(
        validKey(lot) &&
          typeof bin === 'string' &&
          date(day) &&
          date(due) &&
          due >= day &&
          nonempty(buyer),
        'Choose a lot, enter a buyer and set a due date on or after the sale.',
      );
      check(
        validWeight(quantity) &&
          numberIn(price) &&
          currencies.includes(currency) &&
          validMoney(rounded(quantity * price, currency), currency) &&
          Array.isArray(payments),
        'Check tonnes (up to three decimals), price and currency. Invoice total must be positive.',
      );
      const sale = {
        ...(contract !== undefined ? { contract } : {}),
        id,
        lot,
        bin,
        buyer,
        day,
        due,
        quantity,
        price,
        currency,
        payments: payments.map(({ id, day: received, amount }) => {
          unique(id);
          check(
            date(received) && received >= day && validMoney(amount, currency),
            'Payments require a positive amount in currency units and a date on or after the sale.',
          );
          return { id, day: received, amount };
        }),
      };
      check(invoice(sale).due >= 0, 'Payments exceed the invoice total.');
      return sale;
    },
  );
  const cash = input.cash.map(
    ({ id, day, label, amount, inflow, currency, planned }) => {
      unique(id);
      check(
        date(day) &&
          nonempty(label) &&
          currencies.includes(currency) &&
          validMoney(amount, currency) &&
          typeof planned === 'boolean' &&
          typeof inflow === 'boolean',
        'Enter a label, date and positive amount using the currency’s precision.',
      );
      return { id, day, label, inflow, currency, amount, planned };
    },
  );
  const seen = new Set<string>();
  const openings = input.openings.map(({ amount, currency }) => {
    check(
      currencies.includes(currency) &&
        !seen.has(currency) &&
        typeof amount === 'number' &&
        numberIn(Math.abs(amount)) &&
        rounded(amount, currency) === amount,
      'Invalid opening balance.',
    );
    seen.add(currency);
    return { currency, amount };
  });
  const trade = { bins, lots, moves, sales, cash, openings };
  readMarketing(input, trade, date, unique);
  stock(trade);
  return trade;
}

// Rebuild linked sales and yield rows from the physical ledger. Manual history
// wins for a field/crop/year, including when a stored load is only part of it.
export function withTrade(plan: Plan, input: Trade, date: IsDate): Plan {
  const trade = readTrade(input, plan, date);
  const fields = new Map(plan.fields.map((f) => [f.id, f]));
  const lots = new Map(trade.lots.map((l) => [l.id, l]));
  const books = new Map<string, Book>();
  for (const b of plan.books ?? []) {
    const entries = b.entries.filter((e) => !e.sale);
    books.set(b.field + '/' + b.year, { ...b, entries });
  }
  for (const s of trade.sales) {
    const l = lots.get(s.lot)!,
      year = yearOf(l.day),
      field = l.field;
    const k = field + '/' + year;
    const b = books.get(k) ?? {
      field,
      year,
      currency: s.currency,
      ha: hectares(fields.get(field)!),
      inputs: [],
      entries: [],
    };
    check(
      b.currency === s.currency,
      'Use the currency already set for this field and harvest year.',
    );
    const entry = {
      id: 'sale-' + s.id,
      sale: true as const,
      category: 'Crop sale',
      quantity: s.quantity,
      price: s.price,
      unit: 't',
      label: (l.name + ' · ' + s.buyer).slice(0, 120),
    };
    books.set(k, { ...b, entries: [...b.entries, entry] });
  }
  const remaining = [...books.values()].filter(
    (b) =>
      b.inputs.length ||
      b.entries.length ||
      b.targets?.length ||
      b.seeds?.length,
  );
  const checked = readBooks(remaining, new Set(fields.keys()))!;
  const history = (plan.seasons ?? []).filter((s) => !s.tracked);
  const existing = new Set(
    history
      .filter((s) => s.status === 'recorded')
      .map((s) => [s.field, s.year, s.crop].join('/')),
  );
  const groups = new Map<string, Lot[]>();
  for (const l of trade.lots) {
    const k = [l.field, yearOf(l.day), l.crop].join('/');
    if (existing.has(k)) continue;
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k)!.push(l);
  }
  const occupied = new Set(
    history.map((s) => [s.field, s.year, s.slot].join('/')),
  );
  const usedIds = new Set(history.map((s) => s.id));
  for (const group of groups.values()) {
    const first = group[0]!,
      { field, crop } = first,
      year = yearOf(first.day);
    const harvest = group.reduce((d, l) => (d > l.day ? d : l.day), first.day);
    let slot = 1;
    while (occupied.has([field, year, slot].join('/'))) slot++;
    const id = 'tracked-' + first.id;
    check(
      slot <= 12 && !usedIds.has(id),
      'Check the twelve history slots for this field and year.',
    );
    occupied.add([field, year, slot].join('/'));
    const ha =
      books.get(field + '/' + year)?.ha ?? hectares(fields.get(field)!);
    const yieldTonnes = weightSum(group.map(netTonnes)) / ha;
    check(Number.isFinite(yieldTonnes), 'Check field area.');
    const record: SeasonRecord = {
      id,
      tracked: true,
      field,
      crop,
      year,
      harvest,
      slot,
      status: 'recorded',
      yieldTonnes,
      sow: '',
      notes: '',
    };
    history.push(record);
  }
  const next = { ...plan };
  if (checked.length) next.books = checked;
  else delete next.books;
  if (history.length) next.seasons = history;
  else delete next.seasons;
  if (tradeKeys.some((k) => trade[k].length) || trade.contracts?.length)
    next.trade = trade;
  else delete next.trade;
  return next;
}
export function attachTrade(
  plan: Plan,
  input: Trade | undefined,
  date: IsDate,
) {
  for (const b of plan.books ?? [])
    for (const e of b.entries) {
      if (e.paidOn !== undefined)
        check(!e.sale && date(e.paidOn), 'Invalid payment date.');
    }
  const linked = (plan.books ?? []).flatMap((b) =>
    b.entries.filter((e) => e.sale),
  );
  const tracked = (plan.seasons ?? []).filter((s) => s.tracked);
  if (input === undefined) {
    check(!linked.length && !tracked.length, 'Missing harvest records.');
    return plan;
  }
  const next = withTrade(plan, input, date);
  const ids = new Set((next.trade?.sales ?? []).map((s) => 'sale-' + s.id));
  check(
    linked.every((e) => ids.has(e.id)) &&
      tracked.every((s) => input.lots.some((l) => 'tracked-' + l.id === s.id)),
    'Missing linked record.',
  );
  return next;
}
export type FlowLine = {
  day: string;
  label: string;
  amount: number;
  currency: string;
  inflow: boolean;
  planned: boolean;
  source: string;
  field: string;
};
export function flowLines(plan: Plan): FlowLine[] {
  const t = plan.trade ?? emptyTrade();
  const lines: FlowLine[] = t.cash.map((c) => ({
    ...c,
    field: '',
    source: 'Cash log',
  }));
  const lots = new Map(t.lots.map((l) => [l.id, l]));
  for (const s of t.sales) {
    const lot = lots.get(s.lot)!;
    const common = {
      currency: s.currency,
      label: s.buyer + ' · ' + lot.name,
      field: lot.field,
      inflow: true,
    };
    for (const p of s.payments)
      lines.push({
        ...common,
        day: p.day,
        amount: p.amount,
        planned: false,
        source: 'Payment',
      });
    const { due } = invoice(s);
    if (due)
      lines.push({
        ...common,
        day: s.due,
        amount: due,
        planned: true,
        source: 'Receivable',
      });
  }
  for (const b of plan.books ?? [])
    for (const e of b.entries)
      if (e.paidOn && !e.sale)
        lines.push({
          day: e.paidOn,
          label: e.label,
          amount: rounded(e.quantity * e.price, b.currency),
          field: b.field,
          planned: false,
          inflow: incomes.includes(e.category),
          currency: b.currency,
          source: 'Economics',
        });
  return lines.sort((a, b) => a.day.localeCompare(b.day));
}
export function monthly(
  plan: Plan,
  year: number,
  currency: string,
  today: string,
) {
  const start =
    plan.trade?.openings.find((o) => o.currency === currency)?.amount ?? 0;
  const lines = flowLines(plan).filter((r) => r.currency === currency);
  const sum = (x: number) => rounded(x, currency);
  let opening = start,
    expected = start,
    overdue = 0;
  const rows = Array.from({ length: 12 }, (_, i) => ({
    month: year + '-' + String(i + 1).padStart(2, '0'),
    incoming: 0,
    outgoing: 0,
    plannedIn: 0,
    plannedOut: 0,
    balance: 0,
    forecast: 0,
  }));
  for (const line of lines) {
    const { amount, inflow, planned, day } = line;
    const signed = inflow ? amount : -amount;
    const late = planned && day < today;
    if (late && line.source === 'Receivable') overdue = sum(overdue + amount);
    // Outstanding items remain visible in their due month and carry into
    // forecast balances until settled. They never enter actual cash by age.
    const y = yearOf(day);
    if (y < year) {
      if (!planned) opening = sum(opening + signed);
      expected = sum(expected + signed);
    }
    if (y !== year) continue;
    const row = rows[Number(day.slice(5, 7)) - 1]!;
    const k = planned
      ? inflow
        ? 'plannedIn'
        : 'plannedOut'
      : inflow
        ? 'incoming'
        : 'outgoing';
    row[k] = sum(row[k] + amount);
  }
  let balance = opening,
    forecast = expected,
    incoming = 0,
    outgoing = 0;
  for (const r of rows) {
    incoming = sum(incoming + r.incoming);
    outgoing = sum(outgoing + r.outgoing);
    balance = sum(balance + r.incoming - r.outgoing);
    forecast = sum(
      forecast + r.incoming - r.outgoing + r.plannedIn - r.plannedOut,
    );
    r.balance = balance;
    r.forecast = forecast;
  }
  return {
    rows,
    opening,
    expected,
    incoming,
    outgoing,
    balance,
    forecast,
    overdue,
    start,
    lines: lines.filter((r) => yearOf(r.day) === year),
  };
}
