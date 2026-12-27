'use client';
import { useState } from 'react';
import { money, num, percent } from '@/lib/library/accounts';
import { difference, fieldResult, rollup } from '@/lib/library/finance';
import type { Plan } from '@/lib/library/planner';
import { hint, line } from './AccountForms';
import { control, panel, title } from './PlanForms';
export function Comparison({
  actual,
  planned,
  currency,
  labels = ['Actual', 'Plan'],
}: {
  actual: number | null;
  planned: number | null;
  currency: string;
  labels?: [string, string];
}) {
  const max = Math.max(actual ?? 0, planned ?? 0);
  return (
    <div className="space-y-2 py-2">
      {[actual, planned].map((n, i) => (
        <div key={i}>
          <div className={line + ' mb-1 text-sm'}>
            <span>{labels[i]}</span>
            <strong>{money(n, currency)}</strong>
          </div>
          <div
            aria-hidden="true"
            className="h-2 overflow-hidden rounded-full bg-ink-100"
          >
            <div
              className={
                'h-full rounded-full ' + (i ? 'bg-amber-500' : 'bg-forest-700')
              }
              style={{ width: (n && max ? (n / max) * 100 : 0) + '%' }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
export function SeasonChart({
  plan,
  field,
  year,
  baseline,
  compare = false,
}: {
  compare?: boolean;
  plan: Plan;
  field: string;
  year: number;
  baseline: number;
}) {
  const [preferred, setPreferred] = useState('');
  const relevant = (plan.books ?? []).filter(
    (b) =>
      (!field || b.field === field) && (b.year === year || b.year === baseline),
  );
  const codes = [
    ...new Set(
      relevant
        .sort((a, b) => Number(b.year === year) - Number(a.year === year))
        .map((b) => b.currency),
    ),
  ];
  const code = codes.includes(preferred) ? preferred : (codes[0] ?? 'USD');
  function group(y: number) {
    return rollup(
      relevant
        .filter((b) => b.year === y && b.currency === code)
        .map((b) => fieldResult(b, plan.seasons ?? [])),
      code,
    );
  }
  const now = group(year),
    before = group(baseline);
  const fmt = (n: number | null) => money(n, code);
  const [mode, setMode] = useState<'Plan' | 'Season'>(
    compare ? 'Season' : 'Plan',
  );
  const target = mode === 'Plan' ? now.planned : before.actual;
  const labels: [string, string] = [
    mode === 'Plan' ? 'Actual' : String(year),
    mode === 'Plan' ? 'Plan' : String(baseline),
  ];
  const change = difference(now.actual.net, target.net, code);
  return (
    <section className={panel + ' [overflow-wrap:anywhere]'}>
      <div className={line}>
        <h4 className={title}>Season performance</h4>
        {codes.length > 1 && (
          <label className="text-sm font-semibold">
            Currency
            <select
              className={control}
              value={code}
              onChange={(e) => setPreferred(e.target.value)}
            >
              {codes.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
        )}
      </div>
      {!relevant.length ? (
        <p className={hint + ' mt-3'}>
          Add a cost, income or plan to see your spending and compare seasons.
        </p>
      ) : (
        <>
          <div className="my-3 flex flex-wrap gap-1 rounded-xl bg-forest-50 p-1">
            {(['Plan', 'Season'] as const).map((m) => (
              <button
                key={m}
                className={
                  'min-h-11 flex-1 rounded-lg px-2 text-sm font-semibold ' +
                  (mode === m ? 'bg-forest-800 text-white' : 'text-forest-900')
                }
                aria-pressed={mode === m}
                onClick={() => setMode(m)}
              >
                {m === 'Plan' ? 'Plan vs actual' : 'Compare ' + baseline}
              </button>
            ))}
          </div>
          <p className={hint}>
            Actual net · {year} · {now.count}{' '}
            {now.count === 1 ? 'field' : 'fields'}
          </p>
          <strong
            className={
              'block font-serif text-2xl ' +
              (now.actual.net !== null && now.actual.net < 0
                ? 'text-amber-900'
                : 'text-forest-900')
            }
          >
            {fmt(now.actual.net)}
          </strong>
          <p className={hint}>
            {labels[1]} net {fmt(target.net)} · Change {fmt(change)}
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <strong>Costs</strong>
              <Comparison
                currency={code}
                actual={now.actual.cost}
                planned={target.cost}
                labels={labels}
              />
            </div>
            <div>
              <strong>Income</strong>
              <Comparison
                currency={code}
                actual={now.actual.revenue}
                planned={target.revenue}
                labels={labels}
              />
            </div>
          </div>
          <p className={hint}>
            Cost per ha {fmt(now.perHa)} · {num(now.costArea)} ha with costs ·
            Margin {percent(now.actual.margin)}
          </p>
          {mode === 'Season' ? (
            <p className={hint + ' mt-1'}>
              {baseline} cost per ha {fmt(before.perHa)} ·{' '}
              {num(before.costArea)} ha with costs · Margin{' '}
              {percent(before.actual.margin)}
            </p>
          ) : (
            now.costDelta !== null && (
              <p className={hint + ' mt-1'}>
                {now.costDelta === 0
                  ? 'Costs match the plan'
                  : fmt(Math.abs(now.costDelta)) +
                    (now.costDelta > 0
                      ? ' over budget'
                      : ' left in the cost budget')}
              </p>
            )
          )}
          <p className={hint + ' mt-2'}>
            Actuals include entered figures only. A dash means insufficient
            data.{' '}
            {mode === 'Season' &&
              baseline +
                ' includes ' +
                before.count +
                (before.count === 1 ? ' field. ' : ' fields. ')}
            {(now.incomplete > 0 ||
              (mode === 'Season' && before.incomplete > 0)) &&
              'Some fields lack costs or income. Net and margin require both costs and income for every field in the group.'}
          </p>
        </>
      )}
    </section>
  );
}
