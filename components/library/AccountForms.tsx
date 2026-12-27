'use client';
import { useState } from 'react';
import { decimal, labelPercent } from '@/lib/comparison/nutrient-cost';
import {
  costs,
  incomes,
  units,
  money,
  num,
  inputTotals,
  rounded,
  type Book,
  type Application,
  type Entry,
  type YieldRow,
} from '@/lib/library/accounts';
import type { FarmProfile } from './Farm';
import { useLibrary } from './LibraryControls';
import { primary, btn, title, control, id } from './PlanForms';
export const hint = 'text-sm font-normal leading-6 text-ink-600';
export const line = 'flex flex-wrap items-center justify-between gap-2';
export const box =
  'mt-4 grid min-w-0 grid-cols-1 gap-4 rounded-2xl border border-forest-200 bg-forest-50 p-4 text-sm font-semibold text-forest-900 sm:grid-cols-2 sm:p-5 [&_label]:min-w-0';
export const note =
  'min-w-0 break-words rounded-xl bg-white p-3 leading-6 sm:col-span-2';
export function Buttons({
  text,
  cancel,
  error,
}: {
  text: string;
  cancel: () => void;
  error: string;
}) {
  return (
    <div className="sm:col-span-2">
      {error && (
        <p role="alert" className="mb-3 text-red-800">
          {error}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <button className={primary}>{text}</button>
        <button type="button" className={btn} onClick={cancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}
export function Quantity({
  label,
  value,
  change,
  placeholder,
}: {
  label: string;
  value: string;
  change: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label>
      {label}
      <input
        className={control}
        inputMode="decimal"
        maxLength={18}
        placeholder={placeholder}
        value={value}
        onChange={(e) => change(e.target.value)}
      />
    </label>
  );
}
type Props<T> = {
  book: Book;
  existing?: T;
  cancel: () => void;
  save: (r: T) => void;
};
export function InputForm({
  book,
  existing,
  products,
  cancel,
  save,
}: Props<Application> & { products: FarmProfile[] }) {
  const favorite = new Set(useLibrary().saved.map((s) => s.path));
  const options = [...products].sort(
    (a, b) =>
      Number(favorite.has(b.path)) - Number(favorite.has(a.path)) ||
      a.title.localeCompare(b.title),
  );
  const [product, setProduct] = useState(existing?.product ?? '');
  const selected = products.find((p) => p.path === '/fertilizers/' + product);
  const [rate, setRate] = useState(String(existing?.rate ?? '')),
    [price, setPrice] = useState(String(existing?.price ?? ''));
  const [basis, setBasis] = useState('1000');
  const [n, setN] = useState(String(existing?.n ?? '')),
    [p, setP] = useState(String(existing?.p ?? '')),
    [k, setK] = useState(String(existing?.k ?? ''));
  const [error, setError] = useState('');
  const kg = decimal(rate),
    cost = decimal(price);
  const grade = (v: string) => (v.trim() ? decimal(v) : null);
  const invalid = [n, p, k].some(
    (v) => v.trim() && (decimal(v) === null || Number(decimal(v)) > 100),
  );
  const row = {
    id: existing?.id ?? '',
    label: selected?.title ?? '',
    product,
    rate: kg ?? 0,
    price: (cost ?? 0) * (1000 / Number(basis)),
    n: grade(n),
    p: grade(p),
    k: grade(k),
  };
  const result = inputTotals(row, book);
  function change(slug: string) {
    const a = products.find((p) => p.path === '/fertilizers/' + slug)?.analysis;
    setProduct(slug);
    setN(labelPercent(a, 'N'));
    setP(labelPercent(a, 'P₂O₅'));
    setK(labelPercent(a, 'K₂O'));
    setError('');
  }
  return (
    <form
      className={box}
      autoComplete="off"
      onSubmit={(e) => {
        e.preventDefault();
        if (!selected) return setError('Choose a fertilizer.');
        if (!kg || cost === null || kg > 1e12 || row.price > 1e12)
          return setError(
            'Enter a positive rate and a non-negative price. Use 0 for a free product.',
          );
        if (invalid)
          return setError(
            'Use percentages between 0 and 100 or leave missing values blank.',
          );
        save({ ...row, id: existing?.id ?? id() });
      }}
    >
      <h3 className={title + ' sm:col-span-2'}>
        {existing ? 'Edit fertilizer' : 'New fertilizer application'}
      </h3>
      <label className="sm:col-span-2">
        Fertilizer
        <select
          autoFocus
          className={control}
          value={product}
          onChange={(e) => change(e.target.value)}
        >
          <option value="">Choose a product</option>
          {options.map((p) => (
            <option key={p.path} value={p.path.split('/')[2]}>
              {p.title}
              {favorite.has(p.path) ? ' · Saved' : ''}
            </option>
          ))}
        </select>
      </label>
      {selected && (
        <p className={hint + ' sm:col-span-2'}>
          Catalogue analysis · {selected.analysis || 'Check product label'}.
          Verify the percentages on your bag. Enter your own application rate.
        </p>
      )}
      <Quantity
        label="Product rate (kg/ha)"
        value={rate}
        change={setRate}
        placeholder="e.g. 120"
      />
      <div className="grid min-w-0 grid-cols-2 gap-2">
        <Quantity
          label={'Price (' + book.currency + ')'}
          value={price}
          change={setPrice}
        />
        <label>
          Per
          <select
            className={control}
            value={basis}
            onChange={(e) => {
              setPrice('');
              setBasis(e.target.value);
            }}
          >
            {[1000, 1, 25, 50].map((v) => (
              <option key={v} value={v}>
                {v === 1000 ? 'tonne' : v + ' kg'}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="grid min-w-0 grid-cols-3 gap-2 sm:col-span-2">
        <Quantity label="N (%)" value={n} change={setN} />
        <Quantity label="P₂O₅ (%)" value={p} change={setP} />
        <Quantity label="K₂O (%)" value={k} change={setK} />
      </div>
      <p className={hint + ' sm:col-span-2'}>
        Use mass percentages. Blanks mean unknown. Enter 0 only for a known
        zero. Rates apply to the entire budget area.
      </p>
      <div className={note} aria-live="polite">
        {kg ? (
          <>
            <p>
              {num(result.kg)} kg product ·{' '}
              {money(cost === null ? null : result.cost, book.currency)}
            </p>
            {!invalid && <p className={hint}>{nutrients(result)}</p>}
          </>
        ) : (
          <>Enter a rate to preview product and nutrient totals.</>
        )}
      </div>
      <Buttons text="Save fertilizer" cancel={cancel} error={error} />
    </form>
  );
}
export function nutrients(row: {
  n: number | null;
  p: number | null;
  k: number | null;
}) {
  const kg = (v: number | null) => (v === null ? '—' : num(v) + ' kg');
  return 'N ' + kg(row.n) + ' · P₂O₅ ' + kg(row.p) + ' · K₂O ' + kg(row.k);
}
export function EntryForm({
  book,
  existing,
  cancel,
  save,
  income,
  planned = false,
  harvests,
  cropName,
}: Props<Entry> & {
  income: boolean;
  planned?: boolean;
  harvests: YieldRow[];
  cropName: (s: string) => string;
}) {
  const categories = income ? incomes : costs;
  const [category, setCategory] = useState(
    existing?.category ?? categories[0]!,
  );
  const [label, setLabel] = useState(existing?.label ?? '');
  const [unit, setUnit] = useState(existing?.unit ?? 'total');
  const [quantity, setQuantity] = useState(String(existing?.quantity ?? 1)),
    [price, setPrice] = useState(String(existing?.price ?? ''));
  const [error, setError] = useState('');
  const qty = unit === 'total' ? 1 : decimal(quantity);
  const amount = decimal(price);
  return (
    <form
      autoComplete="off"
      className={box}
      onSubmit={(e) => {
        e.preventDefault();
        if (!qty || amount === null || qty > 1e12 || amount > 1e12)
          return setError(
            'Enter a positive quantity and a non-negative amount.',
          );
        save({
          id: existing?.id ?? id(),
          ...(existing?.paidOn ? { paidOn: existing.paidOn } : {}),
          category,
          label: label.trim() || category,
          quantity: qty,
          price: amount,
          unit,
        });
      }}
    >
      <h3 className={title + ' sm:col-span-2'}>
        {existing ? 'Edit ' : 'New '}
        {planned && 'planned '}
        {income ? 'income' : 'cost'}
      </h3>
      {!planned && income && harvests.some((s) => s.tonnes > 0) && (
        <div className="sm:col-span-2">
          <p className={hint}>
            Use a recorded harvest as the starting quantity. Adjust it to the
            amount sold.
          </p>
          <div className="mt-1 flex flex-wrap gap-2">
            {harvests
              .filter((s) => s.tonnes > 0)
              .map((r) => (
                <button
                  type="button"
                  className={btn}
                  key={r.id}
                  onClick={() => {
                    setCategory('Crop sale');
                    setLabel(cropName(r.crop) + ' #' + r.slot);
                    setUnit('t');
                    setQuantity(String(Number(r.tonnes.toFixed(8))));
                    setPrice('');
                  }}
                >
                  Use {cropName(r.crop)} #{r.slot} · {num(r.tonnes)} t
                </button>
              ))}
          </div>
        </div>
      )}
      <label>
        Category
        <select
          autoFocus
          className={control}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <label>
        Entry name (optional)
        <input
          className={control}
          maxLength={120}
          value={label}
          placeholder={category}
          onChange={(e) => setLabel(e.target.value)}
        />
      </label>
      <label>
        Unit
        <select
          className={control}
          value={unit}
          onChange={(e) => {
            setUnit(e.target.value);
            setQuantity(e.target.value === 'ha' ? String(book.ha) : '1');
            setPrice('');
          }}
        >
          {units.map((v) => (
            <option value={v} key={v}>
              {v === 'total' ? 'Total amount' : v}
            </option>
          ))}
        </select>
      </label>
      {unit !== 'total' && (
        <Quantity
          label={'Quantity (' + unit + ')'}
          value={quantity}
          change={setQuantity}
        />
      )}
      <Quantity
        label={
          (unit === 'total' ? 'Amount' : 'Unit price') +
          ' (' +
          book.currency +
          ')'
        }
        value={price}
        change={setPrice}
      />
      <div className={note} aria-live="polite">
        {income ? 'Income' : 'Cost'} ·{' '}
        {money(
          qty && amount !== null ? rounded(qty * amount, book.currency) : null,
          book.currency,
        )}
        {!income && (
          <p className={hint}>
            {planned
              ? 'A seed or fertilizer target replaces the full estimate for that category.'
              : 'Enter incurred costs. A seed or fertilizer entry replaces the full category estimate in Economics.'}
          </p>
        )}
      </div>
      <Buttons
        text={planned ? 'Save target' : 'Save entry'}
        cancel={cancel}
        error={error}
      />
    </form>
  );
}
