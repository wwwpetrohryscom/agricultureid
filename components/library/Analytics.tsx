'use client';
import { useState } from 'react';
import {
  groupedYields,
  measured,
  money,
  num,
  percent,
} from '@/lib/library/accounts';
import { activityTotals } from '@/lib/library/fieldwork';
import { fieldResult, type FieldResult } from '@/lib/library/finance';
import type { Plan } from '@/lib/library/planner';
import { hint, line } from './AccountForms';
import { btn, control, panel, title } from './PlanForms';
import { SeasonChart } from './FinanceCharts';
import { Figures } from './Budget';

const metrics = {
  perHa: ['Cost per ha', (f: FieldResult) => f.perHa],
  perTonne: ['Cost per tonne', (f: FieldResult) => f.perTonne],
  net: [
    'Net per ha',
    (f: FieldResult) =>
      f.actual.net === null ? null : f.actual.net / f.book.ha,
  ],
} as const;
function rate(n: number | null, unit: string) {
  return n === null ? '—' : num(n) + ' ' + unit;
}
export function Analytics({
  plan,
  field,
  year,
  years,
  cropName,
  select,
}: {
  plan: Plan;
  field: string;
  year: number;
  years: number[];
  cropName: (slug: string) => string;
  select: (id: string) => void;
}) {
  const [compare, setCompare] = useState<number>();
  const baseline = !compare || compare === year ? year - 1 : compare;
  const [metric, setMetric] = useState<keyof typeof metrics>('net');
  const [label, value] = metrics[metric];
  const names = new Map(plan.fields.map((f) => [f.id, f.name]));
  const books = (plan.books ?? []).filter((b) => !field || b.field === field);
  const records = (plan.seasons ?? []).filter(
    (s) => !field || s.field === field,
  );
  const results = books
    .filter((b) => b.year === year)
    .map((b) => fieldResult(b, records));
  const codes = [...new Set(results.map((r) => r.book.currency))];
  const harvests = groupedYields(measured(records, plan.fields, books));
  const crops = [
    ...new Set(
      harvests
        .filter((h) => h.year === year || h.year === baseline)
        .map((h) => h.crop),
    ),
  ];
  const runs = (plan.runs ?? []).filter(
    (r) => r.machine && (!field || r.field === field),
  );
  const machines = (plan.machines ?? []).filter((m) =>
    runs.some(
      (r) =>
        r.machine === m.id &&
        [year, baseline].includes(Number(r.day.slice(0, 4))),
    ),
  );
  return (
    <div className="mt-4 min-w-0 space-y-4 [overflow-wrap:anywhere]">
      <div className={line}>
        <label className="flex items-center gap-2 whitespace-nowrap text-sm font-semibold">
          Compare with
          <select
            className={control + ' !mt-0'}
            value={baseline}
            onChange={(e) => setCompare(Number(e.target.value))}
          >
            {[...new Set([...years, baseline])]
              .filter((y) => y !== year)
              .map((y) => (
                <option key={y}>{y}</option>
              ))}
          </select>
        </label>
        <a className={btn} href="#reports">
          Export reports →
        </a>
      </div>
      <SeasonChart
        key={year + ':' + baseline}
        plan={plan}
        field={field}
        year={year}
        baseline={baseline}
        compare
      />
      <section className={panel}>
        <div className={line}>
          <h3 className={title}>Field performance · {year}</h3>
          <label className="min-w-0 text-sm font-semibold">
            Rank by
            <select
              className={control}
              value={metric}
              onChange={(e) =>
                setMetric(e.target.value as keyof typeof metrics)
              }
            >
              {Object.entries(metrics).map(([k, [v]]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p className={hint + ' mt-2'}>
          Actual entries only. Lowest costs or highest net first, within each
          currency. Cost per tonne needs a single crop and complete recorded
          yields.
        </p>
        {!results.length && (
          <a className={btn + ' mt-3'} href="#costs">
            Add actual costs →
          </a>
        )}
        {codes.map((code) => {
          const group = results
            .filter((f) => f.book.currency === code)
            .sort((a, b) => {
              const x = value(a),
                y = value(b);
              return x === null
                ? Number(y !== null)
                : y === null
                  ? -1
                  : metric === 'net'
                    ? y - x
                    : x - y;
            });
          const fmt = (n: number | null) => money(n, code);
          return (
            <div key={code} className="mt-4">
              <h4 className="font-bold text-forest-900">
                {code} · {label}
              </h4>
              {group.map((f) => (
                <div
                  key={f.book.field}
                  className="mt-2 border-t border-ink-100 pt-3"
                >
                  <div className={line}>
                    <a
                      className="inline-flex min-h-11 items-center font-semibold underline"
                      href="#costs"
                      onClick={() => select(f.book.field)}
                    >
                      {names.get(f.book.field)} →
                    </a>
                    <strong>{fmt(value(f))}</strong>
                  </div>
                  <p className={hint}>
                    {num(f.book.ha)} ha ·{' '}
                    {f.mixed
                      ? 'Multiple crops'
                      : f.crop
                        ? cropName(f.crop)
                        : 'No recorded crop'}{' '}
                    · Net {fmt(f.actual.net)} · Margin{' '}
                    {percent(f.actual.margin)}
                  </p>
                </div>
              ))}
            </div>
          );
        })}
      </section>
      <section className={panel}>
        <div className={line}>
          <h3 className={title}>Crop performance</h3>
          <a className={btn} href="#yields">
            Yield analytics →
          </a>
        </div>
        <p className={hint + ' mt-2'}>
          Harvested tonnes divided by harvested hectares. Each recorded harvest
          with a yield contributes its area once. Costs cover only fields with a
          single crop, complete yields and entered costs.
        </p>
        {!crops.length && (
          <a className={btn + ' mt-3'} href="#history">
            Record a harvest →
          </a>
        )}
        {crops.map((c) => {
          const at = (y: number) =>
            harvests.find((h) => h.crop === c && h.year === y);
          const now = at(year),
            before = at(baseline);
          return (
            <div className="mt-4 border-t border-ink-100 pt-4" key={c}>
              <strong>{cropName(c)}</strong>
              <Figures
                items={[
                  [String(year) + ' yield', rate(now?.average ?? null, 't/ha')],
                  [
                    String(baseline) + ' yield',
                    rate(before?.average ?? null, 't/ha'),
                  ],
                  ['Harvested area', rate(now?.ha ?? null, 'ha')],
                  ['Production', rate(now?.tonnes ?? null, 't')],
                ]}
              />
              {codes.map((code) => {
                const group = results.filter(
                  (f) =>
                    f.book.currency === code &&
                    f.crop === c &&
                    f.tonnes !== null &&
                    f.actual.cost !== null,
                );
                if (!group.length) return null;
                const tonnes = group.reduce((n, f) => n + f.tonnes!, 0),
                  cost = group.reduce((n, f) => n + f.actual.cost!, 0);
                return (
                  <p key={code} className={hint + ' mt-2'}>
                    {year} · {num(tonnes)} t with costs ·{' '}
                    {money(tonnes ? cost / tonnes : null, code)} per tonne
                  </p>
                );
              })}
            </div>
          );
        })}
      </section>
      <section className={panel}>
        <div className={line}>
          <h3 className={title}>Machine efficiency</h3>
          <a href="#field-operations" className={btn}>
            Field operations →
          </a>
        </div>
        <p className={hint + ' mt-2'}>
          Calendar years. Fuel rates use only logged use paired with hours or
          worked area. Repeat passes add area. Purchases are excluded. Compare
          similar tasks and conditions.
        </p>
        {!machines.length && (
          <p className={hint + ' mt-3'}>
            No machine records for this selection.
          </p>
        )}
        {machines.map((m) => {
          const at = (y: number) =>
            activityTotals(
              runs.filter(
                (r) => r.machine === m.id && Number(r.day.slice(0, 4)) === y,
              ),
            );
          const now = at(year),
            before = at(baseline);
          return (
            <div className="mt-4 border-t border-ink-100 pt-4" key={m.id}>
              <strong>
                {m.name} · {m.kind}
              </strong>
              <Figures
                items={[
                  [year + ' fuel / area', rate(now.perHa, 'L/ha')],
                  [baseline + ' fuel / area', rate(before.perHa, 'L/ha')],
                  [year + ' fuel / hour', rate(now.perHour, 'L/h')],
                  [baseline + ' fuel / hour', rate(before.perHour, 'L/h')],
                ]}
              />
              <p className={hint + ' mt-2'}>
                {year} · {num(now.hours)} h · {num(now.ha)} ha worked ·{' '}
                {num(now.used)} L logged
              </p>
              {[...now.costs].map(([code, n]) => (
                <p key={code} className={hint}>
                  Priced fuel use · {money(n, code)}
                </p>
              ))}
              {[...now.service].map(([code, n]) => (
                <p key={code} className={hint}>
                  Service · {money(n, code)}
                </p>
              ))}
            </div>
          );
        })}
      </section>
    </div>
  );
}
