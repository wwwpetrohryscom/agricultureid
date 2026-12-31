'use client';
import { useState } from 'react';
import { money, percent, num } from '@/lib/library/accounts';
import { profitability } from '@/lib/library/profitability';
import { yearOf } from '@/lib/library/trade';
import { useHarvestYear } from './HarvestYear';
import { type Desk, weight, Select } from './TradeControls';
import { Figures } from './Budget';
import { title, btn, panel } from './PlanForms';
import { hint, line } from './AccountForms';

const modes = ['Field', 'Crop', 'Lot'] as const;
export function Profitability({ d }: { d: Desk }) {
  const { plan } = d;
  const now = yearOf(d.today);
  const { chosen, choose, selected } = useHarvestYear(now);
  const [filter, pick] = useState(''),
    [code, setCode] = useState(''),
    [mode, switchMode] = useState<(typeof modes)[number]>('Field');
  const books = plan.books ?? [];
  const years = [
    ...new Set([
      chosen,
      now,
      ...books.map((b) => b.year),
      ...d.t.lots.map((l) => yearOf(l.day)),
    ]),
  ].sort((a, b) => b - a);
  const year =
    selected || !books.length || books.some((b) => b.year === now)
      ? chosen
      : Math.max(...books.map((b) => b.year));
  const currencies = [
    ...new Set(books.filter((b) => b.year === year).map((b) => b.currency)),
  ];
  const currency = currencies.includes(code) ? code : (currencies[0] ?? '');
  const names = new Set(
    books
      .filter((b) => b.year === year && b.currency === currency)
      .map((b) => b.field),
  );
  const field = names.has(filter) ? filter : '';
  const { fields, total, lots, crops, missing } = profitability(
    plan,
    year,
    currency,
    field,
  );
  const fmt = (n: number | null) => money(n, currency);
  const values = (
    r: (typeof crops)[number] | (typeof lots)[number],
  ): [string, string][] => [
    ['Net harvest', weight(r.tonnes)],
    ['Sold', weight(r.sold)],
    ['Invoiced', fmt(r.income)],
    ['Cost of sales', fmt(r.cost)],
    ['Sold result', fmt(r.net)],
    ['Margin', percent(r.margin)],
    ['Per sold t', fmt(r.perTonne)],
  ];
  const items =
    mode === 'Field'
      ? fields.map((f) => ({
          key: f.book.field,
          name: d.name(f.book.field),
          detail:
            num(f.book.ha) +
            ' ha · ' +
            (f.crop
              ? d.crop(f.crop)
              : f.mixed
                ? 'Multiple crops'
                : 'Field budget'),
          net: f.actual.net,
          stats: [
            ['Revenue', fmt(f.actual.revenue)],
            ['Cost', fmt(f.actual.cost)],
            ['Result', fmt(f.actual.net)],
            ['Margin', percent(f.actual.margin)],
            [
              'Result / ha',
              fmt(f.actual.net === null ? null : f.actual.net / f.book.ha),
            ],
            ['Cost / t', fmt(f.perTonne)],
          ] as [string, string][],
        }))
      : mode === 'Crop'
        ? crops.map((c) => ({
            key: c.crop,
            name: d.crop(c.crop),
            detail: 'Linked sales · ' + year,
            net: c.net,
            stats: values(c),
          }))
        : lots.map((r) => ({
            key: r.lot.id,
            name: r.lot.name,
            detail:
              d.crop(r.lot.crop) +
              ' · ' +
              d.name(r.lot.field) +
              ' · ' +
              r.lot.day,
            net: r.net,
            stats: [
              ...values(r),
              ['Full lot cost', fmt(r.assigned)] as [string, string],
            ],
          }));
  items.sort((a, b) =>
    a.net === null
      ? b.net === null
        ? 0
        : 1
      : b.net === null
        ? -1
        : b.net - a.net,
  );
  const largest = Math.max(1, ...items.map((r) => Math.abs(r.net ?? 0)));
  return (
    <>
      <section className={panel}>
        <div className="grid gap-3 sm:grid-cols-3">
          <Select
            label="Harvest year"
            value={String(year)}
            change={(s) => {
              choose(Number(s));
              pick('');
            }}
            options={years.map((y) => [String(y), String(y)])}
          />
          {!!currency && (
            <>
              <Select
                label="Currency"
                value={currency}
                change={(s) => {
                  setCode(s);
                  pick('');
                }}
                options={currencies.map((s) => [s, s])}
              />
              <Select
                label="Field filter"
                value={field}
                change={pick}
                options={[
                  ['', 'All fields'],
                  ...plan.fields
                    .filter((f) => names.has(f.id))
                    .map((f): [string, string] => [f.id, f.name]),
                ]}
              />
            </>
          )}
        </div>
        {fields.length > 0 && (
          <>
            <h3 className={title + ' mt-5'}>
              Field results · {year} · {currency}
            </h3>
            <Figures
              items={[
                ['Recorded income', fmt(total.actual.revenue)],
                ['Recorded costs', fmt(total.actual.cost)],
                ['Field result', fmt(total.actual.net)],
                ['Margin', percent(total.actual.margin)],
              ]}
            />
            {total.incomplete > 0 && (
              <p className="mt-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-950">
                Missing income or expenses for {total.incomplete} field budgets.
                Enter the missing values to calculate the combined result.
              </p>
            )}
          </>
        )}
        {!!missing.length && (
          <p className={hint + ' mt-3'}>
            Lots without a field budget or currency · {missing.length}. Add
            costs for their harvest year.
          </p>
        )}
        <div
          className="mt-4 grid grid-cols-3 gap-1 rounded-xl bg-forest-50 p-1"
          role="group"
          aria-label="Compare results by"
        >
          {modes.map((m) => (
            <button
              key={m}
              aria-pressed={mode === m}
              className={
                'min-h-11 rounded-lg text-sm font-bold ' +
                (mode === m ? 'bg-forest-900 text-white' : 'text-forest-800')
              }
              onClick={() => switchMode(m)}
            >
              {m}
            </button>
          ))}
        </div>
        <p className={hint + ' mt-3'}>
          {mode === 'Field'
            ? 'Income less expenses for each harvest year. Includes manual entries and invoiced sales. Excludes estimated inputs and cash timing.'
            : 'Estimated result for sold grain only. Costs are allocated by net tonnes. Manual income stays at field level. Unsold grain has no assumed price.'}{' '}
          A dash means information is missing.
        </p>
        {mode !== 'Field' && (
          <details className="mt-2 text-sm">
            <summary className="cursor-pointer py-2 font-semibold">
              How is the sold result calculated?
            </summary>
            <p>
              Each lot takes a share of recorded field costs proportional to its
              net harvest weight, including on mixed-crop fields. This is an
              estimate. We divide the lot cost by tonnes remaining after storage
              losses and apply it only to tonnes sold. Linked invoice revenue
              less that share gives the sold result. Missing costs or
              disagreement with recorded harvest weights prevent allocation.
            </p>
          </details>
        )}
        {mode !== 'Field' && lots.some((r) => !r.complete) && (
          <p className="mt-2 text-sm text-amber-900">
            Check lot weights against Field History before allocating costs.
          </p>
        )}
      </section>
      {!items.length && (
        <div className={panel}>
          <h3 className={title}>
            No {mode.toLowerCase()} results for this selection
          </h3>
          <p className={hint + ' mt-2'}>
            Add a field budget, enter actual costs and record harvest lots and
            sales to compare them.
          </p>
        </div>
      )}
      {items.map((r) => (
        <article key={r.key} className={panel}>
          <div className={line}>
            <h3 className={title}>{r.name}</h3>
            <span className={hint}>{r.detail}</span>
          </div>
          {r.net !== null && (
            <div
              className="relative mt-3 h-2 rounded-full bg-ink-100"
              aria-hidden="true"
            >
              <div className="absolute -top-1 left-1/2 h-4 w-px bg-ink-400" />
              <div
                className={
                  'absolute h-2 rounded-full ' +
                  (r.net < 0
                    ? 'right-1/2 bg-amber-600'
                    : 'left-1/2 bg-forest-700')
                }
                style={{ width: (50 * Math.abs(r.net)) / largest + '%' }}
              />
            </div>
          )}
          <Figures items={r.stats} />
        </article>
      ))}
      <div className="flex flex-wrap gap-2">
        <a href="#costs" className={btn}>
          Enter costs →
        </a>
        <a href="#history" className={btn}>
          Field history →
        </a>
        <a href="#crop-sales" className={btn}>
          Linked sales →
        </a>
      </div>
    </>
  );
}
