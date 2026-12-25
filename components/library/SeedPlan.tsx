'use client';
import { useState } from 'react';
import { hectares, replaceById, type Field } from '@/lib/library/planner';
import {
  num,
  money,
  rounded,
  currencies,
  totals,
  updateBook,
  type Book,
} from '@/lib/library/accounts';
import {
  readSeeds,
  seedNeeds,
  seedCoverage,
  type SeedRow,
} from '@/lib/library/operations';
import { decimal } from '@/lib/comparison/nutrient-cost';
import { btn, primary, panel, title, id, control } from './PlanForms';
import { hint, line, note, Quantity } from './AccountForms';
import {
  RecordForm,
  RowActions,
  ProfileSelect,
  asText,
  retry,
  type RecordsProps,
} from './RecordTools';
import { Figures } from './Budget';

function Editor({
  existing,
  book,
  initial,
  profiles,
  cropName,
  save,
  cancel,
}: Pick<RecordsProps, 'profiles'> & {
  existing?: SeedRow;
  initial: string;
  book: Book;
  cropName: (slug: string) => string;
  save: (s: SeedRow) => boolean;
  cancel: () => void;
}) {
  const stand = existing?.mode === 'stand' ? existing : undefined;
  const [crop, setCrop] = useState(existing?.crop ?? initial),
    [method, setMethod] = useState<SeedRow['mode']>(existing?.mode ?? 'rate');
  const [label, setLabel] = useState(existing?.label ?? ''),
    [rate, setRate] = useState(
      existing?.mode === 'rate' ? String(existing.rate) : '',
    );
  const [plants, setPlants] = useState(asText(stand?.plants)),
    [germ, setGerm] = useState(asText(stand?.germ)),
    [estab, setEstab] = useState(asText(stand?.estab)),
    [tsw, setTsw] = useState(asText(stand?.tsw));
  const [price, setPrice] = useState(asText(existing?.price)),
    [bag, setBag] = useState(asText(existing?.bag));
  const [basis, setBasis] = useState('kg');
  const bagSize = decimal(bag),
    unitPrice = decimal(price);
  function calculate(): SeedRow | undefined {
    if (
      !crop ||
      unitPrice === null ||
      (bag.trim() && !bagSize) ||
      (basis === 'bag' && !bagSize)
    )
      return;
    const base = {
      crop,
      id: existing?.id ?? 'preview',
      label: label.trim() || cropName(crop),
      price: basis === 'kg' ? unitPrice : unitPrice / bagSize!,
      bag: bagSize,
    };
    const draft: SeedRow =
      method === 'rate'
        ? { ...base, mode: 'rate', rate: decimal(rate) ?? 0 }
        : {
            ...base,
            mode: 'stand',
            plants: decimal(plants) ?? 0,
            germ: decimal(germ) ?? 0,
            estab: decimal(estab) ?? 0,
            tsw: decimal(tsw) ?? 0,
          };
    try {
      return readSeeds([draft], book.ha, () => {})[0];
    } catch {
      return;
    }
  }
  const row = calculate(),
    r = row && seedNeeds(row, book.ha);
  return (
    <RecordForm
      heading={existing ? 'Edit seed plan' : 'New seed plan'}
      submit="Save seed plan"
      cancel={cancel}
      commit={() => {
        if (!crop) return 'Choose a crop.';
        if (!row)
          return 'Check the rate or stand inputs, price and bag size. Percentages must be above 0 and at most 100. Use 0 for free seed.';
        if (!save({ ...row, id: existing?.id ?? id() }))
          return 'Check amounts and available browser storage.';
      }}
    >
      <ProfileSelect
        kind="Crop"
        profiles={profiles}
        value={crop}
        change={setCrop}
      />
      <label>
        Variety or lot (optional)
        <input
          className={control}
          maxLength={120}
          value={label}
          onChange={(e) => setLabel(e.target.value)}
        />
      </label>
      <label className="sm:col-span-2">
        Calculation method
        <select
          className={control}
          value={method}
          onChange={(e) =>
            setMethod(e.target.value === 'rate' ? 'rate' : 'stand')
          }
        >
          <option value="rate">Known seed rate (kg/ha)</option>
          <option value="stand">Target plant population</option>
        </select>
      </label>
      {method === 'rate' ? (
        <div className="sm:col-span-2">
          <Quantity label="Seed rate (kg/ha)" change={setRate} value={rate} />
        </div>
      ) : (
        <>
          <Quantity
            label="Target plants/m²"
            change={setPlants}
            value={plants}
          />
          <Quantity
            label="Thousand-seed weight (g)"
            value={tsw}
            change={setTsw}
          />
          <Quantity label="Germination (%)" value={germ} change={setGerm} />
          <Quantity
            label="Field establishment (%)"
            value={estab}
            change={setEstab}
          />
          <p className={hint + ' sm:col-span-2'}>
            Establishment is the share of germinated seeds that establish. If
            your field emergence already includes germination, use 100 for
            germination.
          </p>
        </>
      )}
      <Quantity
        label={'Bag size (kg)' + (basis === 'kg' ? ' (optional)' : '')}
        value={bag}
        change={setBag}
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
            value={basis}
            className={control}
            onChange={(e) => {
              setPrice('');
              setBasis(e.target.value);
            }}
          >
            <option value="kg">kg</option>
            <option value="bag">bag</option>
          </select>
        </label>
      </div>
      <div aria-live="polite" className={note}>
        {r ? (
          <>
            <p>
              {num(r.kg)} kg · {num(r.rate)} kg/ha ·{' '}
              {money(rounded(r.cost, book.currency), book.currency)}
            </p>
            {r.seeds !== null && <p>{num(r.seeds)} seeds/m²</p>}
            {r.bags !== null && (
              <p className={hint}>
                Buying whole bags would require {num(r.bags)} at a total of{' '}
                {money(r.bags * row!.bag! * row!.price, book.currency)}. Only
                the seed used is costed in the field budget.
              </p>
            )}
          </>
        ) : (
          'Enter a rate or stand inputs and a price. Use 0 for free seed.'
        )}
      </div>
      {book.entries.some((e) => e.category === 'Seed') && (
        <p className="text-amber-900 sm:col-span-2">
          You already have manual seed costs. Remove any duplicate amount from
          Economics.
        </p>
      )}
    </RecordForm>
  );
}
export function SeedPlan({
  field,
  year,
  plan,
  profiles,
  save,
  cropName,
}: RecordsProps & {
  field: Field;
  year: number;
  cropName: (slug: string) => string;
}) {
  const [editing, setEditing] = useState<string>(),
    [status, setStatus] = useState('');
  const current = plan.books?.find(
    (b) => b.field === field.id && b.year === year,
  );
  const [currency, setCurrency] = useState(
    current?.currency ?? plan.books?.[0]?.currency ?? 'USD',
  );
  const book: Book = current ?? {
    field: field.id,
    year,
    ha: hectares(field),
    entries: [],
    inputs: [],
    currency,
  };
  const rows = book.seeds ?? [],
    cost = totals(book).seed;
  const initial =
    plan.seasons?.find((s) => s.field === field.id && s.year === year && s.crop)
      ?.crop || field.crop;
  const kg = rows.reduce((n, r) => n + seedNeeds(r, book.ha).kg, 0);
  const coverage = seedCoverage(plan, year);
  function commit(seeds: SeedRow[]) {
    const next = { ...book, seeds };
    if (totals(next).cost > 1e12 || !save(updateBook(plan, next))) {
      setStatus(retry);
      return false;
    }
    setStatus('Seed plan and budget updated.');
    setEditing(undefined);
    return true;
  }
  return (
    <>
      <div className={line + ' mt-3'}>
        <div className="min-w-0 flex-1 basis-52">
          <strong>
            {num(book.ha)} ha · {year}
          </strong>
          <p className={hint}>
            {current
              ? 'This budget uses a fixed area and currency.'
              : 'The first entry saves the current area and currency for this field and year.'}{' '}
            Each row covers this area.
          </p>
          {current && current.ha !== hectares(field) && (
            <p className="text-sm text-amber-900">
              Field area now {num(hectares(field))} ha.
            </p>
          )}
        </div>
        <label className="text-sm font-semibold">
          Currency
          <select
            className={control}
            value={book.currency}
            disabled={!!current || editing !== undefined}
            onChange={(e) => setCurrency(e.target.value)}
          >
            {currencies.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>
      <Figures
        items={[
          ['Seed needed', num(kg) + ' kg'],
          ['Seed cost', money(cost, book.currency)],
          ['Cost per ha', money(cost / book.ha, book.currency)],
          ['Plans', String(rows.length)],
        ]}
      />
      <div className={line + ' mt-4'}>
        {editing === undefined && (
          <button
            className={primary}
            onClick={() => {
              setEditing('');
              setStatus('');
            }}
          >
            + Add seed plan
          </button>
        )}
        <a className={btn} href="#economics">
          View budget →
        </a>
        <a href="#inventory" className={btn}>
          Inventory →
        </a>
      </div>
      {editing !== undefined && (
        <Editor
          key={editing}
          existing={rows.find((s) => s.id === editing)}
          initial={initial}
          book={book}
          profiles={profiles}
          cropName={cropName}
          cancel={() => setEditing(undefined)}
          save={(s) => commit(replaceById(rows, s))}
        />
      )}
      <p role="status" className={hint + ' mt-2'}>
        {status}
      </p>
      <div className={panel + ' mt-3'}>
        <h3 className={title}>Planned seed</h3>
        {!rows.length && (
          <p className={hint + ' mt-2'}>
            Enter a rate from your seed label or calculate one from your stand
            target. No stock is withdrawn automatically.
          </p>
        )}
        {rows.map((s) => {
          const r = seedNeeds(s, book.ha);
          return (
            <div
              className={line + ' border-b border-ink-100 py-3 last:border-0'}
              key={s.id}
            >
              <div className="min-w-0 break-words">
                <a
                  className="font-semibold underline"
                  href={'/crops/' + s.crop}
                >
                  {cropName(s.crop)}
                </a>
                {s.label !== cropName(s.crop) && <> · {s.label}</>}
                <p>
                  {num(r.kg)} kg ·{' '}
                  {money(rounded(r.cost, book.currency), book.currency)}
                </p>
                <p className={hint}>
                  {num(r.rate)} kg/ha
                  {r.seeds !== null ? ' · ' + num(r.seeds) + ' seeds/m²' : ''}
                  {r.bags
                    ? ' · ' + num(r.bags) + ' × ' + num(s.bag!) + ' kg bags'
                    : ''}
                </p>
              </div>
              <RowActions
                name={s.label}
                edit={() => {
                  setEditing(s.id);
                  setStatus('');
                }}
                remove={() => commit(rows.filter((t) => s.id !== t.id))}
              />
            </div>
          );
        })}
      </div>
      {coverage.length > 0 && (
        <div className={panel + ' mt-4'}>
          <h3 className={title}>Seed balance · all fields · {year}</h3>
          <p className={hint + ' mt-1'}>
            Full-year plans compared with current linked seed in kg or tonnes.
            Check lots and past sowings before buying. Plans do not reserve
            stock.
          </p>
          {coverage.map((r) => (
            <div key={r.crop} className={line + ' mt-3 text-sm'}>
              <strong>{cropName(r.crop)}</strong>
              <span>
                Planned {num(r.kg)} kg ·{' '}
                {r.stock === null
                  ? 'No linked stock'
                  : 'On hand ' + num(r.stock) + ' kg'}
              </span>
              <span
                className={
                  r.short
                    ? 'font-semibold text-amber-900'
                    : 'font-semibold text-forest-800'
                }
              >
                {r.short === null
                  ? '—'
                  : r.short
                    ? num(r.short) + ' kg short'
                    : 'Covered'}
              </span>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
