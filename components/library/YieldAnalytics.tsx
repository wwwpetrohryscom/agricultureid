'use client';
import { useState } from 'react';
import {
  num,
  yieldStats,
  groupedYields,
  measured,
  percent,
} from '@/lib/library/accounts';
import type { Plan } from '@/lib/library/planner';
import { control, panel, title, btn } from './PlanForms';
import { hint, line } from './AccountForms';
import { Figures } from './Budget';

export function YieldAnalytics({
  plan,
  field,
  cropName,
}: {
  plan: Plan;
  field: string;
  cropName: (slug: string) => string;
}) {
  const [chosen, setChosen] = useState(''),
    [selected, setSelected] = useState<number>();
  const [metric, setMetric] = useState('average');
  const records = (plan.seasons ?? []).filter(
    (s) => s.status === 'recorded' && s.crop && (!field || s.field === field),
  );
  const crops = [...new Set(records.map((s) => s.crop))].sort((a, b) =>
    cropName(a).localeCompare(cropName(b)),
  );
  const crop = crops.includes(chosen)
    ? chosen
    : (records.find((s) => s.yieldTonnes !== null)?.crop ?? crops[0] ?? '');
  const filtered = records.filter((r) => r.crop === crop);
  const rows = measured(filtered, plan.fields, plan.books ?? []).sort(
    (a, b) => b.year - a.year || a.slot - b.slot,
  );
  const summary = yieldStats(rows),
    groups = groupedYields(rows);
  const numbers = groups.map((g) =>
    metric === 'average' ? g.average! : g.tonnes,
  );
  const max = numbers.reduce((prev, value) => Math.max(prev, value), 0);
  const last = groups.at(-1),
    prev = groups.at(-2);
  const change =
    prev?.average && last?.average != null
      ? ((last.average - prev.average) * 100) / prev.average
      : null;
  const display = rows.filter((s) => !selected || s.year === selected);
  return (
    <>
      {crops.length > 0 && (
        <div className="mt-4 grid min-w-0 gap-3 text-sm font-semibold sm:grid-cols-2">
          <label className="min-w-0">
            Crop
            <select
              className={control}
              value={crop}
              onChange={(e) => {
                setChosen(e.target.value);
                setSelected(undefined);
              }}
            >
              {crops.map((c) => (
                <option key={c} value={c}>
                  {cropName(c)}
                </option>
              ))}
            </select>
          </label>
          <label className="min-w-0">
            Chart measure
            <select
              className={control}
              value={metric}
              onChange={(e) => setMetric(e.target.value)}
            >
              <option value="average">Weighted yield (t/ha)</option>
              <option value="tonnes">Estimated production (t)</option>
            </select>
          </label>
        </div>
      )}
      {rows.length ? (
        <>
          <Figures
            items={[
              ['Weighted yield', num(summary.average!) + ' t/ha'],
              ['Est. production', num(summary.tonnes) + ' t'],
              ['Harvested area', num(summary.ha) + ' ha'],
              ['Harvests', String(summary.count)],
            ]}
          />
          <section aria-label="Yield trend" className={panel + ' mt-4'}>
            <div className={line}>
              <h3 className={title}>
                {cropName(crop)} · {metric === 'average' ? 't/ha' : 'tonnes'}
              </h3>
              {prev && last && (
                <p className={hint}>
                  Yield {last.year} vs {prev.year} ·{' '}
                  {change === null
                    ? 'no percentage from a zero base'
                    : (change > 0 ? '+' : '') + percent(change)}
                </p>
              )}
            </div>
            <p className={hint + ' mt-2'}>
              Select a year to inspect its field records below. Select it again
              to see all years.
            </p>
            <div className="mt-3 space-y-1">
              {groups.map((g, i) => (
                <button
                  type="button"
                  className={
                    'grid min-h-12 w-full grid-cols-[3rem_minmax(0,1fr)_minmax(4rem,auto)] items-center gap-2 rounded-lg px-2 text-sm font-semibold hover:bg-forest-50 ' +
                    (selected === g.year
                      ? 'bg-forest-50 ring-1 ring-forest-600'
                      : '')
                  }
                  key={g.year}
                  onClick={() =>
                    setSelected(selected === g.year ? undefined : g.year)
                  }
                  aria-pressed={selected === g.year}
                  aria-label={
                    'Inspect ' +
                    g.year +
                    ', ' +
                    num(numbers[i]!) +
                    (metric === 'average' ? ' t/ha' : ' t')
                  }
                >
                  <span>{g.year}</span>
                  <span className="h-5 overflow-hidden rounded-md bg-forest-50">
                    <span
                      className={
                        'block h-full rounded-md ' +
                        (selected === g.year
                          ? 'bg-forest-900'
                          : 'bg-forest-600')
                      }
                      style={{
                        width: (max ? (100 * numbers[i]!) / max : 0) + '%',
                      }}
                    />
                  </span>
                  <span className="break-all text-right tabular-nums">
                    {num(numbers[i]!)}
                  </span>
                </button>
              ))}
            </div>
          </section>
          <div className={panel + ' mt-4'}>
            <div className={line}>
              <h3 className={title}>Harvests · {selected ?? 'All years'}</h3>
              {selected && (
                <button className={btn} onClick={() => setSelected(undefined)}>
                  Show all years
                </button>
              )}
            </div>
            <ul className="mt-2 divide-y divide-ink-100">
              {display.map((r) => (
                <li className={line + ' py-3'} key={r.id}>
                  <div className="min-w-0 break-words">
                    <strong>
                      {plan.fields.find((f) => f.id === r.field)?.name}
                    </strong>
                    <p className={hint}>
                      {r.year} · #{r.slot} · {num(r.ha)} ha
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold">{num(r.yieldTonnes)} t/ha</p>
                    <p className={hint}>{num(r.tonnes)} t estimated</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </>
      ) : (
        <div className={panel + ' mt-4'}>
          <h3 className={title}>Add your first measured yield</h3>
          <p className={hint + ' mt-2'}>
            Record the crop, harvest year and yield in tonnes per hectare in My
            Field History.
          </p>
        </div>
      )}
      <p className={hint + ' mt-4'}>
        Estimated production = recorded yield × field area. Weighted yield
        divides total estimated tonnes by harvested hectares. Each harvest
        counts once, using the budget area for that year or the current field
        area if no budget exists. Planned seasons and fallow are excluded.{' '}
        {filtered.length - rows.length} records without yield excluded. A
        measured zero counts.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <a className={btn} href="#history">
          Field history →
        </a>
        <a href="#reports" className={btn}>
          Reports →
        </a>
      </div>
    </>
  );
}
