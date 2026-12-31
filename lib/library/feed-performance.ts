import type { Feeding, Production, Recipe, Quote, Delivery } from './feeding';
import { outputUnits } from './feeding';
import { forecast, mixTotals, plusDays } from './feed-planning';
import type { Cell, Report, Sheet } from './reports';

export function compareMix(data: Feeding, recipe: Recipe) {
  const r = mixTotals(data, recipe);
  const pair =
    !r.unpriced && r.costs.size === 1 ? [...r.costs.entries()][0] : undefined;
  const cost = pair?.[1] ?? null;
  return {
    ...r,
    recipe,
    currency: pair?.[0],
    cost,
    perDryTonne: cost === null ? null : (cost * 1000) / r.dm,
    periodCost: cost === null ? null : cost * r.group.heads * data.days,
  };
}
export function purchasePlan(data: Feeding, today: string) {
  const result = forecast(data, today);
  const pending = result.deliveries
    .filter((d): d is Delivery & { quote: Quote } => !!d.quote)
    .map((d) => ({
      ...d,
      orderBy: plusDays(d.day, -d.quote.lead),
      total: (d.kg * d.quote.price) / 1000,
    }));
  const totals = new Map<string, number>();
  for (const d of pending)
    totals.set(d.quote.currency, (totals.get(d.quote.currency) ?? 0) + d.total);
  return { ...result, pending, totals };
}
// Each output has its own unit. Match the numerator and denominator on the
// same group-days, including zero output if intake was measured.
export function performance(records: Production[]) {
  const rows = new Map<
    string,
    {
      group: string;
      kind: Production['kind'];
      days: number;
      heads: number;
      output: number;
      matched: number;
      paired: number;
      dry: number;
    }
  >();
  for (const r of records) {
    const key = r.group + ':' + r.kind;
    const v = rows.get(key) ?? {
      group: r.group,
      kind: r.kind,
      days: 0,
      heads: 0,
      output: 0,
      matched: 0,
      paired: 0,
      dry: 0,
    };
    v.days++;
    v.heads += r.heads;
    v.output += r.quantity;
    if (r.intake !== null) {
      v.matched++;
      v.paired += r.quantity;
      v.dry += r.intake;
    }
    rows.set(key, v);
  }
  return [...rows.values()].map((v) => ({
    ...v,
    perHead: v.output / v.heads,
    efficiency: v.dry ? v.paired / v.dry : null,
    inverse: v.paired ? v.dry / v.paired : null,
  }));
}
export function productionIn(
  data: Feeding,
  from: string,
  to: string,
  group = '',
  kind = '',
) {
  return (data.production ?? [])
    .filter(
      (r) =>
        r.day >= from &&
        r.day <= to &&
        (!group || r.group === group) &&
        (!kind || r.kind === kind),
    )
    .sort((a, b) => b.day.localeCompare(a.day));
}
export function feedReport(
  data: Feeding,
  date: string,
  from: string,
  to: string,
): Report {
  const { stock, deliveries, end } = purchasePlan(data, date);
  const group = new Map(data.groups.map((g) => [g.id, g.name])),
    lot = new Map(data.lots.map((l) => [l.id, l.name]));
  const records = productionIn(data, from, to);
  const sheets: Sheet[] = [];
  function add(title: string, columns: string[], rows: Cell[][]) {
    if (rows.length) sheets.push({ title, columns, rows });
  }
  add(
    'Group allocations per day',
    ['Group', 'Heads', 'Lot', 'kg/head', 'kg/group'],
    data.lines.map((r) => [
      group.get(r.group)!,
      data.groups.find((g) => g.id === r.group)!.heads,
      lot.get(r.lot)!,
      r.kg,
      r.kg * data.groups.find((g) => g.id === r.group)!.heads,
    ]),
  );
  add(
    'Stock outlook through ' + end + ' (kg as fed)',
    [
      'Lot',
      'On hand',
      'Daily',
      'Expected',
      'First gap',
      'Short',
      'Closing',
      'DM %',
      'CP % DM',
    ],
    stock.map((r) => [
      r.lot.name,
      r.available,
      r.daily,
      r.expected,
      r.gaps[0]?.day ?? null,
      r.missing,
      r.closing,
      r.lot.dm,
      r.lot.protein,
    ]),
  );
  add(
    'Pending deliveries including overdue loads',
    [
      'Lot',
      'Expected',
      'kg',
      'Order by',
      'Currency',
      'Per tonne',
      'Quote total',
    ],
    deliveries.map((d) => [
      lot.get(d.lot)!,
      d.day,
      d.kg,
      d.quote ? plusDays(d.day, -d.quote.lead) : null,
      d.quote?.currency ?? null,
      d.quote?.price ?? null,
      d.quote ? (d.kg * d.quote.price) / 1000 : null,
    ]),
  );
  add(
    'Confirmed movements in period',
    [
      'Lot',
      'Day',
      'Direction',
      'kg',
      'Currency',
      'Quoted per tonne',
      'Quote total',
    ],
    data.lots.flatMap((l) =>
      l.moves
        .filter((m) => m.day >= from && m.day <= to)
        .map((m) => [
          l.name,
          m.day,
          m.kind,
          m.quantity,
          m.quote?.currency ?? null,
          m.quote?.price ?? null,
          m.quote ? (m.quantity * m.quote.price) / 1000 : null,
        ]),
    ),
  );
  add(
    'Saved mixes per head per day',
    ['Mix', 'Group', 'Fresh kg', 'DM kg', 'CP kg', 'Currency', 'Cost'],
    (data.recipes ?? []).map((r) => {
      const m = compareMix(data, r);
      return [
        r.name,
        m.group.name,
        m.kg,
        m.dm,
        m.cp,
        m.currency ?? null,
        m.cost,
      ];
    }),
  );
  add(
    'Production in period',
    ['Day', 'Group', 'Heads', 'Product', 'Output', 'Intake kg DM'],
    records.map((r) => [
      r.day,
      group.get(r.group)!,
      r.heads,
      outputUnits[r.kind],
      r.quantity,
      r.intake,
    ]),
  );
  add(
    'Efficiency on matched days',
    [
      'Group',
      'Product',
      'Days',
      'Matched',
      'Output matched',
      'Intake kg DM',
      'Output/kg DM',
      'kg DM/unit',
    ],
    performance(records).map((r) => [
      group.get(r.group)!,
      outputUnits[r.kind],
      r.days,
      r.matched,
      r.paired,
      r.matched ? r.dry : null,
      r.efficiency,
      r.inverse,
    ]),
  );
  return {
    scope:
      'Feed and livestock · Current plan on ' +
      date +
      ' · Movements and production ' +
      from +
      ' to ' +
      to,
    date,
    sheets,
  };
}
export function feedCsv(sheet: Sheet) {
  const cell = (v: Cell) => {
    if (typeof v === 'number') return String(Number(v.toFixed(8)));
    const raw = v ?? '';
    const safe = /^[\s\u0000-\u001f]*[=+\-@＝＋－＠]/.test(raw)
      ? "'" + raw
      : raw;
    return '"' + safe.replaceAll('"', '""') + '"';
  };
  return (
    '\uFEFF' +
    [sheet.columns, ...sheet.rows]
      .map((row) => row.map(cell).join(','))
      .join('\r\n') +
    '\r\n'
  );
}
