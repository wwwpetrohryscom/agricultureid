import type { Plan } from './planner';
import { rounded } from './accounts';
import { fieldResult, rollup } from './finance';
import {
  netTonnes,
  invoice,
  weightSum,
  yearOf,
  type Lot,
  type Sale,
} from './trade';

function grouped<T>(rows: T[], key: (r: T) => string) {
  const groups = new Map<string, T[]>();
  for (const r of rows) {
    const k = key(r);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k)!.push(r);
  }
  return groups;
}
export function profitability(
  plan: Plan,
  year: number,
  currency: string,
  field = '',
) {
  const match = (id: string) => !field || id === field;
  const fields = (plan.books ?? [])
    .filter((b) => b.year === year && b.currency === currency && match(b.field))
    .map((b) => fieldResult(b, plan.seasons ?? []));
  const total = rollup(fields, currency);
  const round = (n: number) => rounded(n, currency);
  const source = (plan.trade?.lots ?? []).filter(
    (l) => yearOf(l.day) === year && match(l.field),
  );
  const missing = source.filter(
    (l) => !plan.books?.some((b) => b.field === l.field && b.year === year),
  );
  const byField = grouped(source, (l) => l.field);
  const sales = grouped(
    (plan.trade?.sales ?? []).filter((s) => s.currency === currency),
    (s) => s.lot,
  );
  const losses = grouped(
    (plan.trade?.moves ?? []).filter((m) => m.loss),
    (m) => m.lot,
  );
  function result(cost: number | null, sold: number, income: number) {
    const net = cost === null || !sold ? null : round(income - cost);
    return {
      sold,
      income: sold ? income : null,
      cost,
      net,
      margin: net !== null && income ? (net / income) * 100 : null,
      perTonne: net !== null && sold ? net / sold : null,
    };
  }
  const lots = fields.flatMap(({ book, actual }) => {
    const rows = byField.get(book.field) ?? [];
    const harvested = weightSum(rows.map(netTonnes));
    const history = (plan.seasons ?? []).filter(
      (r) =>
        r.status === 'recorded' &&
        r.field === book.field &&
        r.year === year &&
        r.crop,
    );
    const complete =
      history.every((r) => r.yieldTonnes !== null) &&
      (!history.length ||
        [
          ...new Set([
            ...history.map((r) => r.crop),
            ...rows.map((r) => r.crop),
          ]),
        ].every((crop) => {
          const recorded = history
            .filter((r) => r.crop === crop)
            .reduce((n, r) => n + (r.yieldTonnes ?? 0) * book.ha, 0);
          return (
            Math.abs(
              recorded -
                weightSum(rows.filter((l) => l.crop === crop).map(netTonnes)),
            ) < 0.00051
          );
        }));
    // Use cumulative proportions so penny rounding doesn't create extra field costs.
    let running = 0,
      previous = 0;
    return rows.map((lot: Lot) => {
      const tonnes = netTonnes(lot);
      running = weightSum([running, tonnes]);
      const toHere =
        actual.cost !== null && complete
          ? round((actual.cost * running) / harvested)
          : null;
      const assigned = toHere === null ? null : round(toHere - previous);
      previous = toHere ?? 0;
      const deliveries: Sale[] = sales.get(lot.id) ?? [];
      const sold = weightSum(deliveries.map((s) => s.quantity));
      const available = weightSum([
        tonnes,
        ...(losses.get(lot.id) ?? []).map((m) => -m.quantity),
      ]);
      const income = round(
        deliveries.reduce((sum, s) => sum + invoice(s).total, 0),
      );
      const cost =
        assigned !== null && available && sold
          ? round((assigned * sold) / available)
          : null;
      return {
        lot,
        tonnes,
        assigned,
        complete,
        available,
        ...result(cost, sold, income),
      };
    });
  });
  const crops = Array.from(
    grouped(lots, (r) => r.lot.crop),
    ([crop, all]) => {
      const rows = all.filter((r) => r.sold);
      const sold = weightSum(rows.map((r) => r.sold)),
        income = round(rows.reduce((n, r) => n + r.income!, 0));
      const cost =
        rows.length && rows.every((r) => r.cost !== null)
          ? round(rows.reduce((n, r) => n + r.cost!, 0))
          : null;
      return {
        crop,
        tonnes: weightSum(all.map((r) => r.tonnes)),
        ...result(cost, sold, income),
      };
    },
  );
  return { fields, total, lots, crops, missing };
}
