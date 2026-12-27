import {
  type Book,
  type Entry,
  costs,
  incomes,
  rounded,
  totals,
} from './accounts';
import { activityTotals, isUsage, type Run } from './fieldwork';
import type { SeasonRecord } from './rotation';

// Missing rows are distinct from an explicit zero price.
export function balances(book: Book) {
  const estimates = totals(book);
  function amount(entries: Entry[], category: string) {
    const found = entries.filter((e) => e.category === category);
    return found.length
      ? rounded(
          found.reduce(
            (sum, e) => sum + rounded(e.quantity * e.price, book.currency),
            0,
          ),
          book.currency,
        )
      : null;
  }
  return [...costs, ...incomes]
    .map((category) => {
      const target = amount(book.targets ?? [], category);
      const estimate =
        category === 'Seed' && book.seeds?.length
          ? estimates.seed
          : category === 'Fertilizer' && book.inputs.length
            ? estimates.fertilizer
            : null;
      const actual = amount(book.entries, category);
      const planned = target ?? estimate;
      return {
        category,
        actual,
        planned,
        income: incomes.includes(category),
        estimated: target === null && estimate !== null,
        variance:
          actual === null || planned === null
            ? null
            : rounded(actual - planned, book.currency),
      };
    })
    .filter((r) => r.actual !== null || r.planned !== null);
}
export type Balance = ReturnType<typeof balances>[number];
export function summary(
  rows: Balance[],
  currency: string,
  key: 'planned' | 'actual',
) {
  function sum(income: boolean) {
    const valid = rows.filter((r) => r.income === income && r[key] !== null);
    return valid.length
      ? rounded(
          valid.reduce((s, r) => s + r[key]!, 0),
          currency,
        )
      : null;
  }
  const cost = sum(false),
    revenue = sum(true);
  const net =
    cost === null || revenue === null
      ? null
      : rounded(revenue - cost, currency);
  return {
    cost,
    revenue,
    net,
    margin: net !== null && revenue ? (net / revenue) * 100 : null,
  };
}
export function difference(
  actual: number | null,
  target: number | null,
  currency: string,
) {
  return actual === null || target === null
    ? null
    : rounded(actual - target, currency);
}
export function fieldResult(book: Book, records: SeasonRecord[]) {
  const rows = balances(book),
    actual = summary(rows, book.currency, 'actual'),
    planned = summary(rows, book.currency, 'planned');
  const harvests = records.filter(
    (r) =>
      r.field === book.field &&
      r.year === book.year &&
      r.crop &&
      r.status === 'recorded',
  );
  const crops = new Set(harvests.map((r) => r.crop));
  const crop = crops.size === 1 ? harvests[0]!.crop : null;
  const tonnes =
    crop && harvests.every((r) => r.yieldTonnes !== null)
      ? harvests.reduce((s, r) => s + r.yieldTonnes! * book.ha, 0)
      : null;
  const perHa = actual.cost === null ? null : actual.cost / book.ha;
  const perTonne = actual.cost !== null && tonnes ? actual.cost / tonnes : null;
  return {
    book,
    rows,
    actual,
    planned,
    perHa,
    perTonne,
    tonnes,
    crop,
    mixed: crops.size > 1,
  };
}
export type FieldResult = ReturnType<typeof fieldResult>;
export function rollup(fields: FieldResult[], currency: string) {
  const group = fields.filter((r) => r.book.currency === currency);
  const rows = group.flatMap((r) => r.rows);
  const actual = summary(rows, currency, 'actual'),
    planned = summary(rows, currency, 'planned');
  const costArea = group.reduce(
    (sum, f) => sum + (f.actual.cost !== null ? f.book.ha : 0),
    0,
  );
  const incomplete = group.filter((r) => r.actual.net === null).length;
  // Do not infer a farm profit by pairing revenue from one field with expenses from another.
  if (incomplete) {
    actual.net = null;
    actual.margin = null;
  }
  if (group.some((r) => r.planned.net === null)) {
    planned.net = null;
    planned.margin = null;
  }
  const costDelta = difference(actual.cost, planned.cost, currency);
  return {
    actual,
    planned,
    costArea,
    perHa: actual.cost !== null && costArea ? actual.cost / costArea : null,
    costDelta,
    incomplete,
    count: group.length,
  };
}
export function pricedFuel(runs: Run[], book: Book) {
  const use = runs.filter(
    (r) =>
      r.field === book.field &&
      Number(r.day.slice(0, 4)) === book.year &&
      isUsage(r),
  );
  const priced = use.filter(
    (r) => r.currency === book.currency && r.price !== null,
  );
  return {
    amount: activityTotals(priced).costs.get(book.currency) ?? null,
    count: priced.length,
    skipped: use.length - priced.length,
    entered: book.entries.some((e) => e.category === 'Fuel'),
  };
}
