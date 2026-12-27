import { type SeedRow, seedNeeds, readSeeds } from './operations';
import type { Field, Plan } from './planner';
export const hectares = (f: Field) =>
  f.area * (f.unit === 'ac' ? 0.40468564224 : 1);
import type { SeasonRecord } from './rotation';
export const currencies = [
  'USD',
  'EUR',
  'UAH',
  'GBP',
  'CAD',
  'AUD',
  'NZD',
  'PLN',
  'RON',
  'CHF',
  'CZK',
  'SEK',
  'NOK',
  'DKK',
  'TRY',
  'INR',
  'PKR',
  'BDT',
  'BRL',
  'ARS',
  'MXN',
  'PEN',
  'CNY',
  'ZAR',
  'KES',
  'GHS',
  'NGN',
  'EGP',
  'IDR',
  'PHP',
  'THB',
  'MYR',
  'KZT',
  'ILS',
  'AED',
  'SAR',
  'JPY',
  'KRW',
  'VND',
  'UGX',
  'CLP',
  'COP',
];
export const costs = [
  'Seed',
  'Fertilizer',
  'Fuel',
  'Crop protection',
  'Labour',
  'Machinery',
  'Irrigation',
  'Land rent',
  'Storage',
  'Transport',
  'Other cost',
];
export const incomes = ['Crop sale', 'Other income'];
export type Application = {
  id: string;
  product: string;
  rate: number;
  price: number;
  n: number | null;
  p: number | null;
  k: number | null;
  label: string;
};
export type Entry = {
  sale?: true;
  paidOn?: string;
  id: string;
  category: string;
  label: string;
  quantity: number;
  price: number;
  unit: string;
};
export type Book = {
  field: string;
  year: number;
  currency: string;
  ha: number;
  inputs: Application[];
  entries: Entry[];
  targets?: Entry[];
  seeds?: SeedRow[];
};
export const units = ['total', 't', 'kg', 'ha', 'hours', 'units'];
export const num = (n: number) =>
  n.toLocaleString('en', { maximumFractionDigits: 4 });
export const precision = (currency: string) =>
  ['KRW', 'JPY', 'VND', 'UGX', 'CLP'].includes(currency) ? 0 : 2;
export const money = (n: number | null, currency: string) =>
  n === null
    ? '—'
    : new Intl.NumberFormat('en', {
        style: 'currency',
        currency,
        currencyDisplay: 'code',
        maximumFractionDigits: precision(currency),
        minimumFractionDigits: precision(currency),
      }).format(n);
export const percent = (n: number | null) =>
  n === null ? '—' : n.toLocaleString('en', { maximumFractionDigits: 2 }) + '%';
export function rounded(n: number, code: string) {
  const scale = 10 ** precision(code);
  return Math.round((n + Number.EPSILON * n) * scale) / scale;
}
const amount = (n: unknown): n is number =>
  typeof n === 'number' && Number.isFinite(n) && n >= 0 && n <= 1e12;
const validLabel = (s: string) =>
  typeof s === 'string' && s.trim().length > 0 && s.length <= 120;
const grade = (n: unknown) => n === null || (amount(n) && n <= 100);
export function readBooks(
  input: unknown,
  ids: Set<string>,
): Book[] | undefined {
  if (input === undefined) return undefined;
  if (!Array.isArray(input)) throw Error('Invalid accounts');
  const taken = new Set<string>(),
    keys = new Set<string>();
  function check(id: string) {
    if (
      typeof id !== 'string' ||
      !/^[a-z0-9-]{1,150}$/.test(id) ||
      keys.has(id)
    )
      throw Error('Invalid row');
    keys.add(id);
  }
  return input.map((book: Book) => {
    const { field, year, currency, ha } = book;
    if (
      !ids.has(field) ||
      !Number.isInteger(year) ||
      year < 1000 ||
      year > 9999 ||
      !currencies.includes(currency) ||
      !amount(ha) ||
      ha <= 0 ||
      !Array.isArray(book.inputs) ||
      !Array.isArray(book.entries) ||
      taken.has(field + '/' + year)
    )
      throw Error('Invalid budget');
    taken.add(field + '/' + year);
    const inputs = book.inputs.map(
      ({ id, product, rate, price, n, p, k, label }) => {
        check(id);
        if (
          typeof product !== 'string' ||
          !/^[a-z0-9-]{1,150}$/.test(product) ||
          !amount(rate) ||
          !rate ||
          !amount(price) ||
          !grade(n) ||
          !grade(p) ||
          !grade(k) ||
          !validLabel(label)
        )
          throw Error('Invalid fertilizer');
        return { id, product, rate, price, n, p, k, label };
      },
    );
    function readRows(rows: Entry[]) {
      if (!Array.isArray(rows)) throw Error('Invalid entries');
      return rows.map(
        ({ id, category, label, quantity, price, unit, sale, paidOn }) => {
          check(id);
          if (
            (sale !== undefined && sale !== true) ||
            (paidOn !== undefined && typeof paidOn !== 'string') ||
            ![...costs, ...incomes].includes(category) ||
            !units.includes(unit) ||
            !amount(quantity) ||
            quantity <= 0 ||
            !amount(price) ||
            !validLabel(label) ||
            (unit === 'total' && quantity !== 1)
          )
            throw Error('Invalid entry');
          return {
            id,
            category,
            label,
            quantity,
            price,
            unit,
            ...(sale ? { sale: true as const } : {}),
            ...(paidOn !== undefined ? { paidOn } : {}),
          };
        },
      );
    }
    const entries = readRows(book.entries);
    const targets = readRows(book.targets === undefined ? [] : book.targets);
    if (targets.some((t) => t.sale || t.paidOn !== undefined))
      throw Error('Invalid target');
    const seeds = readSeeds(book.seeds, ha, check);
    if (!entries.length && !inputs.length && !seeds.length && !targets.length)
      throw Error('Empty budget');
    const result = {
      field,
      year,
      currency,
      ha,
      inputs,
      entries,
      ...(targets.length ? { targets } : {}),
      ...(seeds.length ? { seeds } : {}),
    };
    const summary = totals(result);
    if (
      ![
        summary.revenue,
        summary.cost,
        summary.seed + summary.fertilizer,
        targets.reduce(
          (s, t) => s + rounded(t.quantity * t.price, currency),
          0,
        ) +
          (targets.some((e) => e.category === 'Seed') ? 0 : summary.seed) +
          (targets.some((e) => e.category === 'Fertilizer')
            ? 0
            : summary.fertilizer),
      ].every((n) => amount(n))
    )
      throw Error('Total outside supported range');
    return result;
  });
}
export function updateBook(plan: Plan, book: Book): Plan {
  const books = (plan.books ?? []).filter(
    (b) => b.field !== book.field || b.year !== book.year,
  );
  if (
    book.entries.length ||
    book.inputs.length ||
    book.seeds?.length ||
    book.targets?.length
  )
    books.push(book);
  return { ...plan, books };
}
export function inputTotals(
  row: Application,
  b: Pick<Book, 'ha' | 'currency'>,
) {
  const kg = row.rate * b.ha;
  const nutrient = (grade: number | null) =>
    grade === null ? null : (kg * grade) / 100;
  return {
    kg,
    cost: rounded((kg / 1000) * row.price, b.currency),
    n: nutrient(row.n),
    p: nutrient(row.p),
    k: nutrient(row.k),
  };
}
export function totals(book: Book) {
  const rows = book.inputs.map((a) => inputTotals(a, book));
  const round = (n: number) => rounded(n, book.currency);
  const fertilizer = round(rows.reduce((sum, r) => sum + r.cost, 0));
  const seed = round(
    (book.seeds ?? []).reduce(
      (n, s) => n + round(seedNeeds(s, book.ha).cost),
      0,
    ),
  );
  const sum = (income: boolean) =>
    round(
      book.entries
        .filter((r) => incomes.includes(r.category) === income)
        .reduce((n, r) => n + round(r.quantity * r.price), 0),
    );
  const revenue = sum(true),
    other = sum(false),
    includedSeed = book.entries.some((e) => e.category === 'Seed') ? 0 : seed,
    includedFertilizer = book.entries.some((e) => e.category === 'Fertilizer')
      ? 0
      : fertilizer,
    cost = round(includedFertilizer + other + includedSeed);
  const profit = round(revenue - cost);
  function weight(k: 'n' | 'p' | 'k' | 'kg') {
    if (rows.some((r) => r[k] === null)) return null;
    return rows.reduce((v, r) => v + (r[k] ?? 0), 0);
  }
  return {
    fertilizer,
    seed,
    other,
    includedSeed,
    includedFertilizer,
    cost,
    revenue,
    profit,
    perHa: profit / book.ha,
    margin: revenue ? (profit / revenue) * 100 : null,
    roi: cost ? (profit / cost) * 100 : null,
    kg: weight('kg') ?? 0,
    n: weight('n'),
    p: weight('p'),
    k: weight('k'),
  };
}
export function byCurrency(books: Book[]) {
  const groups = new Map<
    string,
    {
      currency: string;
      revenue: number;
      cost: number;
      profit: number;
      fertilizer: number;
      seed: number;
    }
  >();
  for (const book of books) {
    const { currency } = book,
      t = totals(book),
      g = groups.get(currency) ?? {
        currency,
        revenue: 0,
        cost: 0,
        profit: 0,
        fertilizer: 0,
        seed: 0,
      };
    for (const k of [
      'revenue',
      'cost',
      'profit',
      'fertilizer',
      'seed',
    ] as const)
      g[k] = rounded(
        g[k] +
          (k === 'seed'
            ? t.includedSeed
            : k === 'fertilizer'
              ? t.includedFertilizer
              : t[k]),
        currency,
      );
    groups.set(currency, g);
  }
  return Array.from(groups.values());
}
export type YieldRow = SeasonRecord & {
  ha: number;
  tonnes: number;
  yieldTonnes: number;
};
export function measured(
  records: SeasonRecord[],
  fields: Field[],
  books: Book[],
): YieldRow[] {
  const areas = new Map(fields.map((f) => [f.id, hectares(f)]));
  const snapshots = new Map(books.map((b) => [b.field + '/' + b.year, b.ha]));
  return records.flatMap((s) => {
    const ha = snapshots.get(s.field + '/' + s.year) ?? areas.get(s.field);
    return s.status === 'recorded' && s.crop && s.yieldTonnes !== null && ha
      ? [{ ...s, ha, yieldTonnes: s.yieldTonnes, tonnes: s.yieldTonnes * ha }]
      : [];
  });
}
export function yieldStats(rows: YieldRow[]) {
  const ha = rows.reduce((sum, r) => sum + r.ha, 0),
    tonnes = rows.reduce((sum, r) => sum + r.tonnes, 0);
  return { ha, tonnes, average: ha ? tonnes / ha : null, count: rows.length };
}
export function groupedYields(rows: YieldRow[]) {
  const groups = new Map<string, YieldRow[]>();
  for (const row of rows) {
    const key = row.crop + '/' + row.year;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(row);
  }
  return [...groups.values()]
    .map((g) => ({ crop: g[0]!.crop, year: g[0]!.year, ...yieldStats(g) }))
    .sort((a, b) => a.crop.localeCompare(b.crop) || a.year - b.year);
}
