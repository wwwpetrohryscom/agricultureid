'use client';
import { useEffect, useRef, useState } from 'react';
import {
  type Book,
  type Entry,
  type Application,
  inputTotals,
  incomes,
  measured,
  byCurrency,
  currencies,
  money,
  num,
  percent,
  rounded,
  totals,
  updateBook,
} from '@/lib/library/accounts';
import { hectares, type Field, type Plan } from '@/lib/library/planner';
import type { FarmProfile } from './Farm';
import { panel, primary, title, control, btn } from './PlanForms';
import { hint, line, nutrients, InputForm, EntryForm } from './AccountForms';
export function Figures({ items }: { items: [string, string][] }) {
  return (
    <dl className="mt-4 grid min-w-0 grid-cols-2 gap-2 lg:grid-cols-4">
      {items.map(([label, value]) => (
        <div
          key={label}
          className={
            'min-w-0 rounded-xl p-3 ' +
            (value.includes('-') && /\d/.test(value)
              ? 'bg-amber-50 text-amber-900'
              : 'bg-forest-50 text-forest-900')
          }
        >
          <dt className="text-sm">{label}</dt>
          <dd className="mt-1 break-words font-serif text-base font-bold [overflow-wrap:anywhere] sm:text-xl">
            {value.replace(/\u00a0/g, ' ')}
          </dd>
        </div>
      ))}
    </dl>
  );
}
export function Budget({
  field,
  year,
  plan,
  profiles,
  save,
  inputs,
  cropName,
}: {
  field: Field;
  year: number;
  plan: Plan;
  profiles: FarmProfile[];
  save: (p: Plan) => boolean;
  inputs: boolean;
  cropName: (s: string) => string;
}) {
  const books = plan.books ?? [];
  const current = books.find((b) => b.field === field.id && b.year === year);
  const [code, setCurrency] = useState(
    current?.currency ?? books[0]?.currency ?? 'USD',
  );
  const book: Book = current ?? {
    field: field.id,
    year,
    currency: code,
    ha: hectares(field),
    inputs: [],
    entries: [],
  };
  const fmt = (n: number | null) => money(n, book.currency);
  const t = totals(book);
  const [mode, setMode] = useState<'cost' | 'income' | 'product'>();
  const [edit, setEdit] = useState(''),
    [deleting, setDeleting] = useState(''),
    [status, setStatus] = useState('');
  const form = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (mode) form.current?.scrollIntoView({ block: 'nearest' });
  }, [mode]);
  const produce = measured(plan.seasons ?? [], plan.fields, books).filter(
    (r) => r.year === year && r.field === field.id,
  );
  const products = profiles.filter((p) => p.path.startsWith('/fertilizers/'));
  const all = byCurrency(books.filter((b) => b.year === year));
  const rows = inputs ? book.inputs : book.entries;
  function cancel() {
    setMode(undefined);
    setEdit('');
    setDeleting('');
    setStatus('');
  }
  function commit(b: Book, message: string) {
    const result = totals(b);
    if (
      b.ha > 1e12 ||
      !Number.isFinite(result.cost + result.revenue) ||
      Math.max(result.cost, result.revenue) > 1e12
    ) {
      setStatus('The total is too large. Check the units and amounts.');
      return;
    }
    if (save(updateBook(plan, b))) {
      cancel();
      setStatus(message);
    }
  }
  function add(row: Entry | Application) {
    const next = { ...book };
    if ('product' in row)
      next.inputs = edit
        ? book.inputs.map((r) => (r.id === edit ? row : r))
        : [...book.inputs, row];
    else
      next.entries = edit
        ? book.entries.map((r) => (r.id === edit ? row : r))
        : [...book.entries, row];
    commit(
      next,
      'product' in row ? 'Fertilizer estimate saved.' : 'Entry saved.',
    );
  }
  return (
    <>
      <div className={line + ' mt-3'}>
        <div className="min-w-0">
          <p className="break-words font-semibold text-forest-950">
            {num(book.ha)} ha ·{' '}
            {field.crop
              ? cropName(field.crop) + ' (current crop)'
              : 'No current crop'}
          </p>
          <p className={hint}>
            {current
              ? 'Area and currency are fixed for this field and year while it has entries.'
              : 'The first entry saves the current area and currency for this field and year.'}
          </p>
          {current && current.ha !== hectares(field) && (
            <p className="text-sm text-amber-900">
              Field area now {num(hectares(field))} ha. This budget uses{' '}
              {num(book.ha)} ha.
            </p>
          )}
        </div>
        <label className="min-w-28 text-sm font-semibold">
          Currency
          <select
            className={control}
            disabled={!!current || !!mode}
            value={book.currency}
            onChange={(e) => setCurrency(e.target.value)}
          >
            {currencies.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>
      {inputs ? (
        <>
          <Figures
            items={[
              ['Product required', num(t.kg) + ' kg'],
              ['Product cost', fmt(t.fertilizer)],
              ['Cost per ha', fmt(t.fertilizer / book.ha)],
              ['Applications', String(rows.length)],
            ]}
          />
          <p className="mt-3 break-words text-sm font-semibold">
            {nutrients(t)}
          </p>
          <p className={hint}>
            Nutrient totals use the product label. A dash means at least one
            entry has no value for that nutrient. P₂O₅ and K₂O are on the oxide
            basis.
          </p>
        </>
      ) : (
        <>
          <Figures
            items={[
              ['Income', fmt(t.revenue)],
              ['Costs', fmt(t.cost)],
              ['Net result', fmt(t.profit)],
              ['Net per ha', fmt(t.perHa)],
            ]}
          />
          <div className="mt-3 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
            {[
              ['Fertilizer estimate used', fmt(t.includedFertilizer)],
              ...(book.seeds?.length
                ? [['Seed estimate used', fmt(t.includedSeed)]]
                : []),
              ['Entered costs', fmt(t.other)],
              ['Profit margin', percent(t.margin)],
              ['Return on cost', percent(t.roi)],
            ].map(([key, v]) => (
              <div
                className="break-words border-l-2 border-forest-100 pl-2"
                key={key}
              >
                <p className="text-ink-600">{key}</p>
                <p className="font-semibold">{v}</p>
              </div>
            ))}
          </div>
          <p className={hint + ' mt-3'}>
            Economics subtracts entered costs from income. It also uses the seed
            and fertilizer estimates until you enter a cost for the
            corresponding category. Check older seed entries for partial
            amounts.{' '}
            <a className="font-semibold underline" href="#costs">
              See actual costs only
            </a>
            . Margin divides this result by income. Return on cost divides it by
            costs. A dash indicates a zero denominator.
          </p>
        </>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        {!mode &&
          (inputs ? (
            <button
              className={primary}
              onClick={() => {
                cancel();
                setMode('product');
              }}
            >
              + Add fertilizer
            </button>
          ) : (
            <>
              <button
                className={primary}
                onClick={() => {
                  cancel();
                  setMode('income');
                }}
              >
                + Add income
              </button>
              <button
                className={btn}
                onClick={() => {
                  cancel();
                  setMode('cost');
                }}
              >
                + Add cost
              </button>
            </>
          ))}
        <a className={btn} href={inputs ? '#economics' : '#fertilizer-plan'}>
          {inputs ? 'View budget →' : 'Fertilizer plan →'}
        </a>
        <a href="#reports" className={btn}>
          Reports →
        </a>
      </div>
      <div ref={form}>
        {mode === 'product' ? (
          <InputForm
            book={book}
            existing={book.inputs.find((r) => r.id === edit)}
            save={add}
            cancel={cancel}
            products={products}
          />
        ) : mode ? (
          <EntryForm
            book={book}
            existing={book.entries.find((r) => r.id === edit)}
            save={add}
            cancel={cancel}
            income={mode === 'income'}
            harvests={produce}
            cropName={cropName}
          />
        ) : null}
      </div>
      {status && (
        <p role="status" className="mt-3 rounded-xl bg-forest-50 p-3 text-sm">
          {status}
        </p>
      )}
      <div className={panel + ' mt-4'}>
        <h3 className={title}>
          {inputs ? 'Planned applications' : 'Income and costs'}
        </h3>
        {!inputs && !!book.seeds?.length && (
          <div className={line + ' mt-3 border-b border-ink-100 py-2 text-sm'}>
            <a className="font-semibold underline" href="#seed-plan">
              Seed plan · {book.seeds.length}
            </a>
            <strong>{fmt(t.seed)}</strong>
          </div>
        )}
        {!inputs &&
          !!book.seeds?.length &&
          book.entries.some((e) => e.category === 'Seed') && (
            <p className="mt-2 text-sm text-amber-900">
              Only manual seed costs count here. Check that they cover all seed
              for this field.
            </p>
          )}
        {!inputs && !!book.inputs.length && (
          <div className={line + ' mt-3 border-b border-ink-100 py-2 text-sm'}>
            <a
              className="min-w-0 font-semibold underline"
              href="#fertilizer-plan"
            >
              Fertilizer plan · {book.inputs.length}{' '}
              {book.inputs.length === 1 ? 'application' : 'applications'}
            </a>
            <strong>{fmt(t.fertilizer)}</strong>
          </div>
        )}
        {!rows.length && (
          <p className={hint + ' mt-2'}>
            {inputs
              ? 'Add a product, your rate in kg/ha and a price. The total will appear in My Farm Economics.'
              : 'Add sales and other costs. Recorded yields only count as income when you add a sale.'}
          </p>
        )}
        <ul className="divide-y divide-ink-100">
          {rows.map((row) => {
            const item = 'product' in row ? inputTotals(row, book) : null;
            const income = 'category' in row && incomes.includes(row.category);
            return (
              <li className="py-3" key={row.id}>
                <div className={line}>
                  <div className="min-w-0 break-words">
                    <h4 className="font-semibold text-forest-900">
                      {'product' in row ? (
                        <a
                          href={'/fertilizers/' + row.product}
                          className="underline underline-offset-2"
                        >
                          {row.label}
                        </a>
                      ) : (
                        row.label
                      )}
                    </h4>
                    {'product' in row && item ? (
                      <>
                        <p className={hint}>
                          {num(row.rate)} kg/ha · {num(item.kg)} kg ·{' '}
                          {fmt(row.price)} / t
                        </p>
                        <p className={hint}>{nutrients(item)}</p>
                      </>
                    ) : 'category' in row ? (
                      <p className={hint}>
                        {income ? 'Income' : 'Cost'} · {row.category}
                        {row.paidOn ? ' · Paid ' + row.paidOn : ''}
                        {row.unit !== 'total'
                          ? ' · ' +
                            num(row.quantity) +
                            ' ' +
                            row.unit +
                            ' × ' +
                            fmt(row.price)
                          : ''}
                      </p>
                    ) : null}
                  </div>
                  <strong
                    className={
                      'break-words ' +
                      (income ? 'text-forest-800' : 'text-ink-900')
                    }
                  >
                    {fmt(
                      item?.cost ??
                        ('quantity' in row
                          ? rounded(row.quantity * row.price, book.currency)
                          : 0),
                    )}
                  </strong>
                  {'category' in row && row.sale ? (
                    <a href="#crop-sales" className={btn}>
                      Manage sale →
                    </a>
                  ) : (
                    !mode && (
                      <div className="flex flex-wrap gap-2">
                        <button
                          className={btn}
                          aria-label={'Edit ' + row.label}
                          onClick={() => {
                            cancel();
                            setEdit(row.id);
                            setMode(
                              inputs ? 'product' : income ? 'income' : 'cost',
                            );
                          }}
                        >
                          Edit
                        </button>
                        <button
                          className={btn + ' text-red-800'}
                          aria-label={'Delete ' + row.label}
                          onClick={() => setDeleting(row.id)}
                        >
                          Delete
                        </button>
                      </div>
                    )
                  )}
                </div>
                {deleting === row.id && (
                  <div className="mt-2 rounded-lg bg-amber-50 p-3 text-sm">
                    <p className="mb-2 break-words">
                      Remove {row.label} and recalculate this budget?
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        className={btn + ' text-red-800'}
                        onClick={() =>
                          commit(
                            {
                              ...book,
                              entries: book.entries.filter(
                                (r) => r.id !== row.id,
                              ),
                              inputs: book.inputs.filter(
                                (r) => r.id !== row.id,
                              ),
                            },
                            'Entry removed.',
                          )
                        }
                      >
                        Confirm delete
                      </button>
                      <button className={btn} onClick={cancel}>
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
      {!inputs && all.length > 0 && (
        <div className={panel + ' mt-4'}>
          <h3 className={title}>All fields · {year}</h3>
          <p className={hint}>
            Separate totals for each currency. No exchange rate is applied.
          </p>
          {all.map((g) => (
            <Figures
              key={g.currency}
              items={[
                ['Income', money(g.revenue, g.currency)],
                ['Costs', money(g.cost, g.currency)],
                ['Net result', money(g.profit, g.currency)],
                [
                  'Fertilizer share of costs',
                  percent(g.cost ? (g.fertilizer / g.cost) * 100 : null),
                ],
              ]}
            />
          ))}
        </div>
      )}
    </>
  );
}
