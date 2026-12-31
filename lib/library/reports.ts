import {
  netTonnes,
  invoice,
  monthly,
  yearOf,
  flowLines,
  stock as grainStock,
  saleState,
} from './trade';
import { drying, fulfillment } from './marketing';
import { profitability } from './profitability';
import { fieldResult } from './finance';
import { geometry } from './boundaries';
import { serviceInfo, costOf, byDay, isWork } from './fieldwork';
import { seedNeeds, ledger } from './operations';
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
  movementNotes = false,
  finance = plan.books?.some((b) => b.targets?.length) ?? false,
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
  const seeds = books.flatMap((b) =>
    (b.seeds ?? []).map((row) => ({ row, b })),
  );
  const samples = (plan.tests ?? [])
    .filter((t) => included(t.field, Number(t.day.slice(0, 4))))
    .sort((a, b) => a.day.localeCompare(b.day));
  // Stock is farm-wide. It cannot be attributed to individual fields or harvest years.
  const stock = !field && !year ? (plan.stock ?? []) : [];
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
      ...(seeds.length ? ['Seed plan cost'] : []),
    ],
    byCurrency(books).map((g) => [
      g.currency,
      g.revenue,
      g.fertilizer,
      rounded(g.cost - g.fertilizer - g.seed, g.currency),
      g.cost,
      g.profit,
      ...(seeds.length ? [g.seed] : []),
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
  if (seeds.length)
    table(
      'Seed plans',
      [
        'Field',
        'Year',
        'Crop',
        'Lot',
        'kg/ha',
        'Seed kg',
        'Bag kg',
        'Bags',
        'Currency',
        'Price/kg',
        'Cost',
      ],
      seeds.map(({ row, b }) => {
        const t = seedNeeds(row, b.ha);
        return [
          fieldName(b.field),
          b.year,
          cropName(row.crop),
          row.label,
          t.rate,
          t.kg,
          row.bag,
          t.bags,
          b.currency,
          row.price,
          rounded(t.cost, b.currency),
        ];
      }),
    );
  if (samples.length)
    table(
      'Soil tests',
      [
        'Field',
        'Date',
        'Depth cm',
        'Method',
        'pH',
        'Organic %',
        'NO3-N mg/kg',
        'P mg/kg',
        'K mg/kg',
      ],
      samples.map((t) => [
        fieldName(t.field),
        t.day,
        t.depth,
        t.method,
        t.ph,
        t.organic,
        t.n,
        t.p,
        t.k,
      ]),
    );
  if (stock.length) {
    table(
      'Inventory',
      [
        'Item',
        'Category',
        'Profile',
        'Unit',
        'Opening',
        'On hand',
        'Low at',
        'Status',
      ],
      stock.map((item) => {
        const { onHand, low } = ledger(item);
        return [
          item.label,
          item.category,
          item.target
            ? item.category === 'Fertilizer'
              ? item.target
              : cropName(item.target)
            : '',
          item.unit,
          item.opening,
          onHand,
          item.minimum,
          onHand === 0 ? 'Empty' : low ? 'Low' : 'In stock',
        ];
      }),
    );
    table(
      'Stock movements',
      [
        'Item',
        'Date',
        'Type',
        'Quantity',
        'Unit',
        'Balance',
        ...(movementNotes ? ['Notes'] : []),
      ],
      stock.flatMap((item) =>
        ledger(item).history.map((m) => [
          item.label,
          m.day,
          m.kind === 'in' ? 'Received' : 'Used',
          m.quantity,
          item.unit,
          m.balance,
          ...(movementNotes ? [m.note] : []),
        ]),
      ),
    );
  }
  const mapped = (plan.boundaries ?? []).filter((b) => names.has(b.field));
  if (mapped.length)
    table(
      'Field boundaries',
      ['Field', 'Corners', 'Mapped ha', 'Perimeter (m)'],
      mapped.map((b) => {
        const g = geometry(b.points);
        return [fieldName(b.field), b.points.length, g.ha, g.perimeter];
      }),
    );
  const fleet = plan.machines ?? [],
    fleetNames = new Map(fleet.map((m) => [m.id, m.name]));
  const runs = (plan.runs ?? [])
    .filter((r) => included(r.field, Number(r.day.slice(0, 4))))
    .sort(byDay);
  if (!field && !year && fleet.length)
    table(
      'Machinery',
      [
        'Machine',
        'Type',
        'Fuel',
        'Opening h',
        'Logged h',
        'Meter h',
        'Service interval h',
        'Last service',
        'Hours to service',
      ],
      fleet.map((m) => {
        const info = serviceInfo(m, plan.runs ?? []);
        return [
          m.name,
          m.kind,
          m.fuel,
          m.meter,
          info.hours,
          info.meter,
          m.interval,
          info.last?.day ?? null,
          info.left,
        ];
      }),
    );
  const machineName = (id: string) => fleetNames.get(id) ?? '';
  const work = runs.filter(isWork);
  if (work.length)
    table(
      'Field operations',
      ['Date', 'Field', 'Operation', 'Machine', 'Area ha', 'Hours', 'Fuel L'],
      work.map((r) => [
        r.day,
        fieldName(r.field),
        r.kind,
        machineName(r.machine),
        r.ha,
        r.hours,
        r.litres,
      ]),
    );
  const services = runs.filter((r) => r.kind === 'Service');
  if (services.length)
    table(
      'Service history',
      ['Date', 'Machine', 'Currency', 'Cost'],
      services.map((r) => [
        r.day,
        machineName(r.machine),
        r.currency,
        costOf(r),
      ]),
    );
  const fuel = runs.filter((r) => r.litres !== null);
  if (fuel.length)
    table(
      'Fuel tracker',
      [
        'Date',
        'Field',
        'Machine',
        'Source',
        'Fuel',
        'Litres',
        'L/ha',
        'L/h',
        'Currency',
        'Price/L',
        'Cost',
      ],
      fuel.map((r) => [
        r.day,
        fieldName(r.field),
        machineName(r.machine),
        r.kind,
        r.fuel,
        r.litres,
        r.ha ? r.litres! / r.ha : null,
        r.hours ? r.litres! / r.hours : null,
        r.currency,
        r.price,
        costOf(r),
      ]),
    );
  if (finance && books.length) {
    const results = books.map((b) => fieldResult(b, records));
    table(
      'Actual costs',
      [
        'Field',
        'Year',
        'Currency',
        'Area ha',
        'Costs',
        'Per ha',
        'Harvest t',
        'Per tonne',
        'Income',
        'Net',
        'Margin %',
      ],
      results.map((r) => [
        fieldName(r.book.field),
        r.book.year,
        r.book.currency,
        r.book.ha,
        r.actual.cost,
        r.perHa,
        r.tonnes,
        r.perTonne,
        r.actual.revenue,
        r.actual.net,
        r.actual.margin,
      ]),
    );
    table(
      'Plan vs actual',
      [
        'Field',
        'Year',
        'Currency',
        'Type',
        'Category',
        'Plan source',
        'Plan',
        'Actual',
        'Actual minus plan',
      ],
      results.flatMap((r) =>
        r.rows.map((row) => [
          fieldName(r.book.field),
          r.book.year,
          r.book.currency,
          row.income ? 'Income' : 'Cost',
          row.category,
          row.estimated ? 'Estimate' : row.planned !== null ? 'Target' : null,
          row.planned,
          row.actual,
          row.variance,
        ]),
      ),
    );
    const targets = books.flatMap((b) =>
      (b.targets ?? []).map((t) => [
        fieldName(b.field),
        b.year,
        b.currency,
        t.category,
        t.label,
        t.quantity,
        t.unit,
        t.price,
        rounded(t.quantity * t.price, b.currency),
      ]),
    );
    if (targets.length)
      table(
        'Budget targets',
        [
          'Field',
          'Year',
          'Currency',
          'Category',
          'Label',
          'Quantity',
          'Unit',
          'Unit price',
          'Amount',
        ],
        targets,
      );
  }
  const trade = plan.trade;
  const lines = flowLines(plan);
  const showDate = (day: string) => !year || yearOf(day) === year;
  const showField = (id: string) => !field || id === field;
  if (trade) {
    const t = trade;
    const lookup = new Map(t.lots.map((l) => [l.id, l]));
    const bins = new Map(t.bins.map((b) => [b.id, b.name]));
    const location = (id: string) => bins.get(id) ?? 'Unassigned';
    const lots = t.lots.filter((l) => showField(l.field) && showDate(l.day));
    const samples = (t.quality ?? []).filter(
      (q) => showField(lookup.get(q.lot)!.field) && showDate(q.day),
    );
    if (samples.length)
      table(
        'Grain quality',
        [
          'Field',
          'Lot',
          'Date',
          'Sample',
          'Moisture %',
          'Protein %',
          'kg/hL',
          'Impurities %',
          'Target %',
          'Est. dry t',
          'Water t',
        ],
        samples.map((q) => {
          const l = lookup.get(q.lot)!;
          const estimate = drying(netTonnes(l), q.moisture, q.target);
          return [
            fieldName(l.field),
            l.name,
            q.day,
            q.lab,
            q.moisture,
            q.protein,
            q.density,
            q.impurities,
            q.target,
            estimate?.after ?? null,
            estimate?.water ?? null,
          ];
        }),
      );
    const commitments = (t.contracts ?? []).filter(
      (c) => !field && showDate(c.due),
    );
    if (commitments.length)
      table(
        'Sales contracts',
        [
          'Reference',
          'Buyer',
          'Crop',
          'Signed',
          'Deliver by',
          'Currency',
          'Price / t',
          'Target t',
          'Delivered t',
          'Left t',
          'Status',
        ],
        commitments.map((c) => {
          const r = fulfillment(c, t.sales, date);
          return [
            c.reference,
            c.buyer,
            cropName(c.crop),
            c.day,
            c.due,
            c.currency,
            c.price,
            c.quantity,
            r.delivered,
            r.left,
            r.status,
          ];
        }),
      );
    if (lots.length) {
      const groups = [
        ...new Set(books.map((b) => b.year + '/' + b.currency)),
      ].map((k) => {
        const [yr, code] = k.split('/');
        return {
          yr: Number(yr),
          code: code!,
          result: profitability(plan, Number(yr), code!, field),
        };
      });
      const lotResults = groups.flatMap(({ yr, code, result }) =>
        result.lots.map((r) => [
          fieldName(r.lot.field),
          r.lot.name,
          yr,
          code,
          r.sold,
          r.income,
          r.cost,
          r.net,
          r.margin === null ? null : Number(r.margin.toFixed(2)),
        ]),
      );
      if (lotResults.length)
        table(
          'Lot profitability',
          [
            'Field',
            'Lot',
            'Harvest',
            'Currency',
            'Sold t',
            'Sold income',
            'Est. sold cost',
            'Est. result',
            'Margin %',
          ],
          lotResults,
        );
      const cropResults = groups.flatMap(({ yr, code, result }) =>
        result.crops.map((r) => [
          cropName(r.crop),
          yr,
          code,
          r.sold,
          r.income,
          r.cost,
          r.net,
          r.margin === null ? null : Number(r.margin.toFixed(2)),
        ]),
      );
      if (cropResults.length)
        table(
          'Crop profitability',
          [
            'Crop',
            'Harvest',
            'Currency',
            'Sold t',
            'Sold income',
            'Est. sold cost',
            'Est. result',
            'Margin %',
          ],
          cropResults,
        );
    }
    if (lots.length)
      table(
        'Harvest lots',
        [
          'Field',
          'Harvest',
          'Crop',
          'Lot',
          'Received at',
          'Gross t',
          'Loss t',
          'Net t',
          'Moisture %',
          'Grade',
        ],
        lots.map((l) => [
          fieldName(l.field),
          l.day,
          cropName(l.crop),
          l.name,
          location(l.bin),
          l.gross,
          l.loss,
          netTonnes(l),
          l.moisture,
          l.grade,
        ]),
      );
    if (!year) {
      const inventory = grainStock(t);
      if (!field && t.bins.length)
        table(
          'Grain storage',
          ['Location', 'Type', 'Capacity t', 'Used t', 'Free t'],
          t.bins.map((b) => [
            b.name,
            b.kind,
            b.capacity,
            inventory.used(b.id),
            Number((b.capacity - inventory.used(b.id)).toFixed(3)),
          ]),
        );
      const positions = inventory.positions.filter((p) =>
        showField(p.lot.field),
      );
      if (positions.length)
        table(
          'Stock by lot',
          ['Field', 'Lot', 'Harvest', 'Crop', 'Location', 'Stock t'],
          positions.map((p) => [
            fieldName(p.lot.field),
            p.lot.name,
            p.lot.day,
            cropName(p.lot.crop),
            location(p.bin),
            p.tonnes,
          ]),
        );
    }
    const moves = t.moves.filter(
      (m) => showDate(m.day) && showField(lookup.get(m.lot)!.field),
    );
    if (moves.length)
      table(
        'Grain movements',
        ['Field', 'Lot', 'Day', 'From', 'To', 'Tonnes'],
        moves.map((m) => {
          const l = lookup.get(m.lot)!;
          return [
            fieldName(l.field),
            l.name,
            m.day,
            location(m.from),
            m.loss ? 'Loss' : location(m.to),
            m.quantity,
          ];
        }),
      );
    const sales = t.sales.filter(
      (s) => showField(lookup.get(s.lot)!.field) && showDate(s.day),
    );
    if (sales.length)
      table(
        'Crop sales',
        [
          'Field',
          'Lot',
          'Buyer',
          'Day',
          'Due',
          'Tonnes',
          'Currency',
          'Price per t',
          'Invoice',
          'Paid',
          'Balance',
          'Status',
          'Contract',
        ],
        sales.map((s) => {
          const l = lookup.get(s.lot)!,
            r = invoice(s);
          return [
            fieldName(l.field),
            l.name,
            s.buyer,
            s.day,
            s.due,
            s.quantity,
            s.currency,
            s.price,
            r.total,
            r.paid,
            r.due,
            saleState(s, date),
            t.contracts?.find((c) => c.id === s.contract)?.reference ?? '',
          ];
        }),
      );
  }
  const visible = lines.filter((l) => showField(l.field) && showDate(l.day));
  if (visible.length)
    table(
      'Cash log',
      [
        'Field',
        'Date',
        'Label',
        'Source',
        'Status',
        'Direction',
        'Currency',
        'Amount',
      ],
      visible.map((l) => [
        l.field ? fieldName(l.field) : 'Farm',
        l.day,
        l.label,
        l.source,
        l.planned ? 'Planned' : 'Actual',
        l.inflow ? 'In' : 'Out',
        l.currency,
        l.amount,
      ]),
    );
  if (!field && (lines.length || trade?.openings.length)) {
    const currencies = new Set([
      ...lines.map((l) => l.currency),
      ...(trade?.openings ?? []).map((o) => o.currency),
    ]);
    const periods = year
      ? [year]
      : [...new Set([yearOf(date), ...lines.map((l) => yearOf(l.day))])].sort();
    const monthlyRows: Cell[][] = [];
    for (const c of currencies)
      for (const y of periods) {
        const summary = monthly(plan, y, c, date);
        let balance = summary.opening;
        for (const r of summary.rows) {
          monthlyRows.push([
            r.month,
            c,
            balance,
            r.incoming,
            r.outgoing,
            r.balance,
            r.plannedIn,
            r.plannedOut,
            r.forecast,
          ]);
          balance = r.balance;
        }
      }
    table(
      'Monthly cash flow',
      [
        'Month',
        'Currency',
        'Opening',
        'Cash in',
        'Cash out',
        'Closing',
        'Planned in',
        'Planned out',
        'Projected close',
      ],
      monthlyRows,
    );
  }
  table(
    'About',
    ['Report', 'Details'],
    [
      ['AgricultureID', scope],
      ['Generated', date],
      ...(trade || lines.length
        ? [
            [
              'Harvest and sales',
              'Inventory is current. Movements, deliveries and cash use their event dates. Invoice balances include all payments. Income is counted once in harvest-year economics.',
            ],
            [
              'Cash flow',
              'Actual cash uses payment dates. Forecast carries open balances and planned cash. The all-years view shows years with events plus the report year.',
            ],
          ]
        : []),
      ...(finance && books.length
        ? [
            [
              'Actual costs',
              'Entered expenses only. Per tonne requires complete single-crop recorded yields and positive production. Net needs both costs and income.',
            ],
            [
              'Plan vs actual',
              'Manual targets override the corresponding seed or fertilizer estimate. Positive cost differences are above plan. A blank indicates unavailable data.',
            ],
          ]
        : []),
      ...(mapped.length
        ? [['Map', 'Current boundary estimates. Coordinates omitted.']]
        : []),
      ...(runs.length || (fleet.length && !field && !year)
        ? [
            [
              'Operations',
              'Filtered by work date. Notes omitted. Each pass counts. Fuel from field operations is repeated for reference in Fuel tracker. Purchases, usage and service costs are separate from budgets.',
            ],
          ]
        : []),
      [
        'Period',
        'Seasons and budgets use harvest year. Tasks use task date. Fields show current details.',
      ],
      [
        'Budget',
        'Economics uses entered costs plus seed and fertilizer estimates for categories with no actual entry. Currencies are separate.',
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
      ...(samples.length
        ? [
            [
              'Soil',
              'Depth is measured from the surface. Nutrient units are mg/kg. Compare only equivalent lab methods.',
            ],
          ]
        : []),
      ...(stock.length
        ? [
            [
              'Inventory',
              'All fields and all years only. Plans do not change physical stock. ' +
                (movementNotes
                  ? 'Includes movement notes.'
                  : 'Movement notes omitted.'),
            ],
          ]
        : []),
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
