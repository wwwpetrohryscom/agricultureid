import type { Plan } from './planner';
import { hectares } from './planner';
import {
  byCurrency,
  totals,
  inputTotals,
  incomes,
  rounded,
  measured,
  groupedYields,
} from './accounts';
import { seasonOrder } from './rotation';

export type Cell = string | number | null;
export type Sheet = { title: string; columns: string[]; rows: Cell[][] };
export type Report = { scope: string; date: string; sheets: Sheet[] };
export function buildReport(
  plan: Plan,
  field: string,
  year: number | null,
  cropName: (slug: string) => string,
  date: string,
  includeNotes = false,
): Report {
  const fields = plan.fields.filter((f) => !field || field === f.id);
  const names = new Map(fields.map((f) => [f.id, f.name]));
  const included = (f: string, y: number) =>
    (!field || f === field) && (!year || year === y);
  const books = (plan.books ?? [])
    .filter((b) => included(b.field, b.year))
    .sort((a, b) => a.year - b.year);
  const records = (plan.seasons ?? [])
    .filter((s) => included(s.field, s.year))
    .sort(seasonOrder);
  const tasks = plan.tasks
    .filter((t) => included(t.field, Number(t.day.slice(0, 4))))
    .sort((a, b) => a.day.localeCompare(b.day));
  const yields = measured(records, fields, books);
  const data = new Map(yields.map((r) => [r.id, r]));
  const fieldName = (id: string) => names.get(id) ?? 'General';
  const scope =
    (field ? fieldName(field) : 'All fields') + ' · ' + (year ?? 'All years');
  const sheets: Sheet[] = [];
  function table(title: string, columns: string[], rows: Cell[][]) {
    sheets.push({ title, columns, rows });
  }
  table(
    'Summary',
    [
      'Currency',
      'Income',
      'Fertilizer cost',
      'Other costs',
      'Costs',
      'Net result',
    ],
    byCurrency(books).map((g) => [
      g.currency,
      g.revenue,
      g.fertilizer,
      rounded(g.cost - g.fertilizer, g.currency),
      g.cost,
      g.profit,
    ]),
  );
  table(
    'Field budgets',
    [
      'Field',
      'Year',
      'Area ha',
      'Currency',
      'Income',
      'Costs',
      'Net result',
      'Net per ha',
      'Margin %',
      'Return on cost %',
    ],
    books.map((b) => {
      const t = totals(b);
      return [
        fieldName(b.field),
        b.year,
        b.ha,
        b.currency,
        t.revenue,
        t.cost,
        t.profit,
        t.perHa,
        t.margin,
        t.roi,
      ];
    }),
  );
  table(
    'Fertilizers',
    [
      'Field',
      'Year',
      'Fertilizer',
      'kg/ha',
      'Product kg',
      'N kg',
      'P₂O₅ kg',
      'K₂O kg',
      'Currency',
      'Price/t',
      'Cost',
    ],
    books.flatMap((b) =>
      b.inputs.map((r) => {
        const t = inputTotals(r, b);
        return [
          fieldName(b.field),
          b.year,
          r.label,
          r.rate,
          t.kg,
          t.n,
          t.p,
          t.k,
          b.currency,
          r.price,
          t.cost,
        ];
      }),
    ),
  );
  table(
    'Other entries',
    [
      'Field',
      'Year',
      'Type',
      'Category',
      'Entry',
      'Quantity',
      'Unit',
      'Unit price',
      'Currency',
      'Amount',
    ],
    books.flatMap((b) =>
      b.entries.map((r) => [
        fieldName(b.field),
        b.year,
        incomes.includes(r.category) ? 'Income' : 'Cost',
        r.category,
        r.label,
        r.quantity,
        r.unit,
        r.price,
        b.currency,
        rounded(r.price * r.quantity, b.currency),
      ]),
    ),
  );
  table(
    'Yield by crop',
    [
      'Crop',
      'Year',
      'Harvests',
      'Harvested ha',
      'Estimated t',
      'Weighted t/ha',
    ],
    groupedYields(yields).map((g) => [
      cropName(g.crop),
      g.year,
      g.count,
      g.ha,
      g.tonnes,
      g.average,
    ]),
  );
  table(
    'Seasons',
    [
      'Field',
      'Year',
      'Order',
      'Crop',
      'Status',
      'Sowing',
      'Harvest',
      'Yield t/ha',
      'Est. t',
      ...(includeNotes ? ['Notes'] : []),
    ],
    records.map((s) => [
      fieldName(s.field),
      s.year,
      s.slot,
      s.crop ? cropName(s.crop) : 'Fallow',
      s.status,
      s.sow,
      s.harvest,
      s.yieldTonnes,
      data.get(s.id)?.tonnes ?? null,
      ...(includeNotes ? [s.notes] : []),
    ]),
  );
  table(
    'Tasks',
    ['Field', 'Date', 'Activity', 'Task', 'Status'],
    tasks.map((t) => [
      fieldName(t.field),
      t.day,
      t.kind,
      t.label,
      t.done ? 'Done' : 'Open',
    ]),
  );
  table(
    'Fields',
    ['Field', 'Current crop', 'Area', 'Unit', 'Current ha'],
    fields.map((f) => [
      f.name,
      f.crop ? cropName(f.crop) : '',
      f.area,
      f.unit,
      hectares(f),
    ]),
  );
  table(
    'About',
    ['Report', 'Details'],
    [
      ['AgricultureID', scope],
      ['Generated', date],
      [
        'Period',
        'Seasons and budgets use harvest year. Tasks use task date. Fields show current details.',
      ],
      [
        'Budget',
        'Income entered less planned fertilizer and other costs. No exchange rate applied.',
      ],
      [
        'Ratios',
        'Margin = net / income. Return on cost = net / costs. Percentage points are displayed.',
      ],
      [
        'Harvests',
        'Yield × budget area for that year, or current field area. Each measured crop counts once. Weighted yield = total tonnes / harvested hectares.',
      ],
      [
        'Missing data',
        'Blank numeric cells are unknown or undefined. Zero is a measured value. Only recorded yields contribute to production.',
      ],
      [
        'Privacy',
        includeNotes
          ? 'Includes season notes. Keep this file private.'
          : 'Season notes omitted. Field names, entry labels and task titles are included.',
      ],
    ],
  );
  return { scope, date, sheets };
}
