'use client';
import { useEffect, useRef, useState } from 'react';
import { type Field, type Plan, replaceById } from '@/lib/library/planner';
import {
  type Book,
  type Entry,
  currencies,
  hectares,
  incomes,
  measured,
  money,
  num,
  percent,
  rounded,
  updateBook,
} from '@/lib/library/accounts';
import { type Balance, fieldResult, pricedFuel } from '@/lib/library/finance';
import { btn, control, primary, panel, title, id } from './PlanForms';
import { EntryForm, hint, line } from './AccountForms';
import { RowActions, retry } from './RecordTools';
import { Figures } from './Budget';
import { Comparison } from './FinanceCharts';

function Category({
  row,
  currency,
  total,
  planned,
}: {
  row: Balance;
  currency: string;
  total: number | null;
  planned: boolean;
}) {
  const { category, actual, variance, income, estimated } = row;
  const share = total && actual !== null ? (actual / total) * 100 : null;
  const over = variance !== null && variance > 0;
  return (
    <div className="mt-4 border-t border-ink-100 pt-4">
      <div className={line}>
        <strong>{category}</strong>
        {planned ? (
          <span
            className={
              'rounded-md px-2 py-1 text-sm font-semibold ' +
              ((variance !== null && (income ? variance < 0 : over)) ||
              (!income && row.planned === null)
                ? 'bg-amber-50 text-amber-900'
                : 'bg-forest-50 text-forest-900')
            }
          >
            {variance === null
              ? actual === null
                ? 'No actual yet'
                : 'Unplanned'
              : variance === 0
                ? 'On plan'
                : money(Math.abs(variance), currency) +
                  (over ? ' above plan' : ' below plan')}
          </span>
        ) : (
          <strong>{money(actual, currency)}</strong>
        )}
      </div>
      {planned ? (
        <>
          <Comparison
            actual={actual}
            planned={row.planned}
            currency={currency}
          />
          {estimated && (
            <p className={hint}>
              Estimate from{' '}
              <a
                className="underline"
                href={category === 'Seed' ? '#seed-plan' : '#fertilizer-plan'}
              >
                your {category.toLowerCase()} plan
              </a>
            </p>
          )}
        </>
      ) : (
        <div className="mt-1 flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-ink-100">
            <div
              className="h-full rounded-full bg-forest-700"
              style={{ width: (share ?? 0) + '%' }}
            />
          </div>
          <span className="text-sm">{percent(share)}</span>
        </div>
      )}
    </div>
  );
}
type Editor = { income: boolean; entry?: Entry };
export function Finance({
  plan,
  save,
  field,
  year,
  planned,
  cropName,
}: {
  plan: Plan;
  save: (p: Plan) => boolean;
  field: Field;
  year: number;
  planned: boolean;
  cropName: (slug: string) => string;
}) {
  const books = plan.books ?? [];
  const find = (y: number) =>
    books.find((b) => b.field === field.id && b.year === y);
  const existing = find(year),
    previous = find(year - 1);
  const [currency, setCurrency] = useState(
    existing?.currency ?? previous?.currency ?? 'USD',
  );
  const [editor, setEditor] = useState<Editor>(),
    [status, setStatus] = useState('');
  const form = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (editor) {
      form.current?.scrollIntoView({ block: 'nearest' });
      form.current?.querySelector('select')?.focus({ preventScroll: true });
    }
  }, [editor]);
  const book: Book = existing ?? {
    field: field.id,
    year,
    currency,
    ha: hectares(field),
    inputs: [],
    entries: [],
  };
  const key = planned ? 'targets' : 'entries',
    entries = book[key] ?? [];
  const {
    actual,
    planned: target,
    perHa,
    perTonne,
    tonnes,
    rows,
    mixed,
  } = fieldResult(book, plan.seasons ?? []);
  const fuel = pricedFuel(plan.runs ?? [], book);
  const fmt = (n: number | null) => money(n, book.currency);
  const harvests = measured(plan.seasons ?? [], plan.fields, books).filter(
    (r) => r.field === field.id && r.year === year,
  );
  function edit(next?: Editor) {
    setEditor(next);
    setStatus('');
  }
  function commit(list: Entry[], notice: string) {
    const next = { ...book, [key]: list };
    if (!save(updateBook(plan, next))) {
      setStatus(retry + ' Verify quantities and totals up to one trillion.');
      return;
    }
    setCurrency(book.currency);
    setEditor(undefined);
    setStatus(notice);
  }
  const categories = rows
    .filter((r) => planned || (!r.income && r.actual !== null))
    .sort(
      (a, b) =>
        Number(a.income) - Number(b.income) ||
        (b.actual ?? b.planned ?? 0) - (a.actual ?? a.planned ?? 0),
    );
  const remaining =
    target.cost === null || actual.cost === null
      ? null
      : rounded(target.cost - actual.cost, book.currency);
  return (
    <div className="mt-4 min-w-0 space-y-4 [overflow-wrap:anywhere]">
      <section className={panel}>
        <div className={line}>
          <div>
            <h3 className={title}>
              {field.name} · {year}
            </h3>
            <p className={hint}>
              {num(book.ha)} ha ·{' '}
              {existing
                ? 'Saved area and currency for this season'
                : 'First save fixes area and currency for this season'}
              {book.ha !== hectares(field) &&
                ' · Current field area ' + num(hectares(field)) + ' ha'}
            </p>
          </div>
          {existing ? (
            <strong>{book.currency}</strong>
          ) : (
            <label className="text-sm font-semibold">
              Currency
              <select
                className={control}
                disabled={!!editor}
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
              >
                {currencies.map((code) => (
                  <option key={code}>{code}</option>
                ))}
              </select>
            </label>
          )}
        </div>
        <Figures
          items={
            planned
              ? [
                  ['Planned costs', fmt(target.cost)],
                  ['Planned income', fmt(target.revenue)],
                  ['Planned net', fmt(target.net)],
                  [
                    remaining !== null && remaining < 0
                      ? 'Over budget'
                      : 'Cost budget left',
                    fmt(remaining === null ? null : Math.abs(remaining)),
                  ],
                ]
              : [
                  ['Actual costs', fmt(actual.cost)],
                  ['Cost per ha', fmt(perHa)],
                  ['Cost per tonne', fmt(perTonne)],
                  ['Actual net', fmt(actual.net)],
                ]
          }
        />
        <p className={hint + ' mt-3'}>
          {planned
            ? 'Seed and fertilizer plans supply live estimates. A manual target replaces its whole category. Delete all targets in that category to use the estimate again.'
            : mixed
              ? 'Multiple crops recorded. The field’s costs cannot be assigned to one crop.'
              : tonnes === null
                ? 'For cost per tonne, record yields for every harvest of a single crop in My Field History.'
                : 'Recorded harvest · ' +
                  num(tonnes) +
                  ' t.' +
                  (!tonnes
                    ? ' Cost per tonne needs a positive harvest.'
                    : '')}{' '}
          A dash means data is missing or a ratio is unavailable. Net requires
          both income and costs.
        </p>
        {!editor && (
          <div className="mt-4 flex flex-wrap gap-2">
            <button className={primary} onClick={() => edit({ income: false })}>
              {planned ? '+ Plan cost' : '+ Add actual cost'}
            </button>
            <button className={btn} onClick={() => edit({ income: true })}>
              {planned ? '+ Plan income' : '+ Add actual income'}
            </button>
            <a className={btn} href={planned ? '#costs' : '#budget-planner'}>
              {planned ? 'Actual costs' : 'Plan budget'} →
            </a>
          </div>
        )}
        <div ref={form}>
          {editor && (
            <EntryForm
              book={book}
              planned={planned}
              income={editor.income}
              existing={editor.entry}
              cropName={cropName}
              harvests={harvests}
              save={(e) =>
                commit(
                  replaceById(entries, e),
                  planned ? 'Target saved.' : 'Actual entry saved.',
                )
              }
              cancel={() => edit()}
            />
          )}
        </div>
        <p role="status" className="mt-2 text-sm font-semibold">
          {status}
        </p>
        {planned &&
          !editor &&
          !entries.length &&
          !!previous?.targets?.length &&
          previous.currency === book.currency && (
            <div className="mt-3 rounded-xl bg-forest-50 p-3">
              <p className={hint + ' mb-2'}>
                Reuse {previous.targets.length} manual targets at the same
                quantities and prices. Check the area and rates after copying.
              </p>
              <button
                className={btn}
                onClick={() =>
                  commit(
                    previous.targets!.map((e) => ({ ...e, id: id() })),
                    'Targets copied. Review each quantity and price.',
                  )
                }
              >
                Copy targets from {year - 1}
              </button>
            </div>
          )}
        {!planned && !editor && (fuel.count > 0 || fuel.skipped > 0) && (
          <div className="mt-3 rounded-xl bg-forest-50 p-3">
            <strong>Fuel used · {year} calendar year</strong>
            <p className={hint + ' my-2'}>
              {fmt(fuel.amount)} from {fuel.count} priced uses on this field.
              Excludes purchases and {fuel.skipped} uses without a matching
              price or currency.{' '}
              {fuel.entered
                ? 'Fuel is already entered. Review the amount below.'
                : 'Save a one-time amount. Later fuel log changes will not update it.'}
            </p>
            {!fuel.entered && fuel.amount !== null && (
              <button
                className={btn}
                onClick={() =>
                  commit(
                    [
                      ...entries,
                      {
                        id: id(),
                        label: 'Fuel use · ' + year,
                        category: 'Fuel',
                        price: fuel.amount!,
                        quantity: 1,
                        unit: 'total',
                      },
                    ],
                    'Fuel cost saved.',
                  )
                }
              >
                Record fuel use
              </button>
            )}
          </div>
        )}
      </section>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className={panel}>
          <h3 className={title}>
            {planned ? 'Plan vs actual' : 'Where costs go'}
          </h3>
          {planned ? (
            <>
              <p className={hint + ' mt-2'}>
                Actual income {fmt(actual.revenue)} · Costs {fmt(actual.cost)} ·
                Net {fmt(actual.net)}
              </p>
            </>
          ) : (
            <p className={hint + ' mt-2'}>
              Income {fmt(actual.revenue)} · Net margin {percent(actual.margin)}
            </p>
          )}
          {!categories.length && (
            <p className={hint + ' mt-4'}>
              {planned
                ? 'Add a target to start comparing spending and income.'
                : 'Add your first expense to see the breakdown.'}
            </p>
          )}
          {categories.map((row) => (
            <Category
              key={row.category}
              row={row}
              currency={book.currency}
              total={actual.cost}
              planned={planned}
            />
          ))}
        </section>
        <section className={panel}>
          <h3 className={title}>
            {planned ? 'Manual targets' : 'Actual entries'} · {entries.length}
          </h3>
          <p className={hint + ' mt-2'}>
            {planned
              ? 'Quantities and prices apply to this whole field.'
              : 'These entries are shared with My Farm Economics. Check older entries and remove any estimates from actuals.'}
          </p>
          {entries.map((e) => (
            <div key={e.id} className="mt-3 border-t border-ink-100 pt-3">
              <div className={line}>
                <strong>{e.label}</strong>
                <strong>
                  {fmt(rounded(e.quantity * e.price, book.currency))}
                </strong>
              </div>
              <p className={hint + ' mb-2'}>
                {incomes.includes(e.category) ? 'Income' : 'Cost'} ·{' '}
                {e.category} · {num(e.quantity)} {e.unit} × {num(e.price)}{' '}
                {book.currency}
              </p>
              {e.paidOn && (
                <p className={hint}>
                  Paid {e.paidOn} ·{' '}
                  <a href="#cash-flow" className="underline">
                    Cash flow
                  </a>
                </p>
              )}
              {e.sale ? (
                <a href="#crop-sales" className={btn}>
                  Manage sale →
                </a>
              ) : (
                !editor && (
                  <RowActions
                    name={e.label}
                    edit={() =>
                      edit({ income: incomes.includes(e.category), entry: e })
                    }
                    remove={() =>
                      commit(
                        entries.filter((row) => row.id !== e.id),
                        'Entry removed.',
                      )
                    }
                  />
                )
              )}
            </div>
          ))}
        </section>
      </div>
      <div className="flex flex-wrap gap-2">
        <a className={btn} href="#analytics">
          Farm analytics →
        </a>
        <a className={btn} href="#reports">
          Export reports →
        </a>
        <a className={btn} href="#history">
          Field history →
        </a>
      </div>
    </div>
  );
}
