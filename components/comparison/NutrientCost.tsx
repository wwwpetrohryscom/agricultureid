'use client';
import { useState } from 'react';
import {
  bases,
  costFor,
  labelPercent,
  type Basis,
} from '@/lib/comparison/nutrient-cost';
type Product = { id: string; title: string; grade?: string | null };
type Inputs = { price?: string; mass?: string } & Partial<
  Record<Basis, string>
>;
const box =
  'mt-1 w-full min-w-0 rounded-lg border border-ink-200 bg-white px-2.5 py-3 text-base font-normal text-ink-900';
const number = (n: number) =>
  new Intl.NumberFormat('en', {
    maximumSignificantDigits: 6,
    minimumFractionDigits: 2,
  }).format(n);
export function NutrientCost({ products }: { products: Product[] }) {
  const [basis, setBasis] = useState<Basis>('N');
  const [currency, setCurrency] = useState('USD');
  const [quotes, setQuotes] = useState<Record<string, Inputs>>({});
  const rows = products.map((item) => {
    const fields = quotes[item.id] ?? {};
    const share = fields[basis] ?? labelPercent(item.grade, basis);
    const values = {
      price: fields.price ?? '',
      mass: fields.mass ?? '50',
      share,
    };
    return {
      ...item,
      fields,
      values,
      ...costFor(values.price, values.mass, share),
    };
  });
  const valid = rows.flatMap((row) =>
    row.unit === undefined ? [] : [row.unit],
  );
  const min = valid.length >= 2 ? Math.min(...valid) : undefined;
  return (
    <section className="mt-7" aria-labelledby="cost-heading">
      <h2
        id="cost-heading"
        className="font-serif text-2xl font-bold text-forest-950"
      >
        Cost per kg of nutrient
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-ink-700">
        Enter your price for each pack or lot. Adjust the starting weight of 50
        kg and typical percentages to match the label. For a metric tonne use
        1000 kg. Use a point or comma for decimals and leave out thousands
        separators. Prices stay on this page.
      </p>
      <div className="my-4 flex flex-wrap items-end gap-3">
        <label className="min-w-28 text-sm font-semibold">
          Nutrient
          <select
            className={box}
            value={basis}
            onChange={(e) => setBasis(e.target.value as Basis)}
          >
            {bases.map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <label className="min-w-28 text-sm font-semibold">
          Currency
          <select
            className={box}
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
          >
            {[
              'USD',
              'EUR',
              'UAH',
              'GBP',
              'CAD',
              'AUD',
              'BRL',
              'INR',
              'PLN',
              'Local',
            ].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="min-h-11 text-sm font-semibold text-forest-800 underline"
          onClick={() => setQuotes({})}
        >
          Reset inputs
        </button>
      </div>
      <p className="mb-3 text-sm text-ink-600">
        Use one currency throughout. Changing the currency label does not
        convert values.
      </p>
      <div className="grid gap-3 md:grid-cols-2">
        {rows.map((row) => {
          const input = (key: keyof Inputs, label: string, value: string) => (
            <label className="min-w-0 text-xs font-semibold text-ink-700">
              {label}
              <input
                type="text"
                inputMode="decimal"
                aria-label={row.title + ' ' + label}
                maxLength={14}
                autoComplete="off"
                className={box}
                placeholder="Enter"
                value={value}
                onChange={(e) => {
                  const v = e.target.value;
                  setQuotes((current) => ({
                    ...current,
                    [row.id]: { ...current[row.id], [key]: v },
                  }));
                }}
              />
            </label>
          );
          return (
            <article
              key={row.id}
              className="min-w-0 rounded-2xl border border-ink-100 bg-white p-4"
              data-product={row.id}
            >
              <h3 className="font-serif text-xl font-bold text-forest-950">
                {row.title}
              </h3>
              <div className="my-3 grid grid-cols-3 gap-2">
                {input('price', 'Price', row.values.price)}
                {input('mass', 'Mass (kg)', row.values.mass)}
                {input(basis, basis + ' (%)', row.values.share)}
              </div>
              <div
                className="rounded-xl bg-forest-50 p-3 text-sm text-forest-900"
                role="status"
              >
                {row.nutrientKg !== undefined && (
                  <p>
                    {number(row.nutrientKg)} kg {basis} in this lot
                  </p>
                )}
                {row.unit !== undefined ? (
                  <>
                    <p className="mt-1 break-words text-lg font-bold tabular-nums">
                      {number(row.unit)} {currency} / kg {basis}
                    </p>
                    {row.unit === min && (
                      <p className="mt-1 font-semibold">
                        Lowest cost among entered quotes
                      </p>
                    )}
                  </>
                ) : (
                  <p>{row.hint}</p>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <details className="mt-3 rounded-xl bg-parchment-100 px-4 py-3 text-sm leading-6">
        <summary className="cursor-pointer font-semibold">
          How to read this calculation
        </summary>
        <p className="mt-2">
          Divide the lot price by the nutrient mass in kg (lot weight × label
          percentage ÷ 100). A 50 kg bag at 46% N contains 23 kg N. A price of
          23 gives a cost of 1 per kg N.
        </p>
        <p className="mt-2">
          P₂O₅ and K₂O are label equivalents. Each calculation assigns the
          entire price to the chosen nutrient. Do not add these costs across
          nutrients. Availability, field response and the value of other
          nutrients can differ. A blank field needs a verified label value. A
          zero grade is excluded.
        </p>
      </details>
    </section>
  );
}
