'use client';
import { useState } from 'react';
import { replaceById, realDate, todayKey } from '@/lib/library/planner';
import { num } from '@/lib/library/accounts';
import {
  categories,
  stockUnits,
  ledger,
  quantityOK,
  targetPath,
  type StockItem,
  type Movement,
  type Category,
  type StockUnit,
} from '@/lib/library/operations';
import { decimal } from '@/lib/comparison/nutrient-cost';
import { primary, btn, panel, title, id, control } from './PlanForms';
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

const rangeError =
  'This change would make the balance negative or exceed 1 billion units. Check earlier movements and dates.';
const invalidQuantity =
  'Use quantities from 0 to 1 billion with up to four decimal places.';
type Change = { item: string; move?: string; kind?: Movement['kind'] };
type EditProps = { commit: (item: StockItem) => boolean; cancel: () => void };
function ItemForm({
  existing,
  items,
  profiles,
  commit,
  cancel,
}: EditProps &
  Pick<RecordsProps, 'profiles'> & {
    existing?: StockItem;
    items: StockItem[];
  }) {
  const [category, setCategory] = useState<Category>(
      existing?.category ?? 'Seed',
    ),
    [unit, setUnit] = useState<StockUnit>(existing?.unit ?? 'kg');
  const [label, setLabel] = useState(existing?.label ?? ''),
    [target, setTarget] = useState(existing?.target ?? '');
  const [qty, setQty] = useState(asText(existing?.opening ?? 0)),
    [limit, setLimit] = useState(asText(existing?.minimum));
  const locked = !!existing?.moves.length;
  return (
    <RecordForm
      heading={existing ? 'Edit stock item' : 'New stock item'}
      submit="Save item"
      cancel={cancel}
      commit={() => {
        if (!label.trim()) return 'Enter an item name or lot reference.';
        if (
          items.some(
            (i) =>
              i.id !== existing?.id &&
              i.label.toLowerCase() === label.trim().toLowerCase(),
          )
        )
          return 'Use a distinct item name or add a lot number so movements are easy to identify.';
        const opening = decimal(qty),
          minimum = decimal(limit);
        if (!quantityOK(opening) || (limit.trim() && !quantityOK(minimum)))
          return invalidQuantity;
        const item: StockItem = {
          id: existing?.id ?? id(),
          category,
          unit,
          target,
          label: label.trim(),
          opening,
          minimum,
          moves: existing?.moves ?? [],
        };
        if (!ledger(item).valid) return rangeError;
        if (!commit(item)) return retry;
      }}
    >
      <label>
        Item name or lot
        <input
          className={control}
          maxLength={120}
          value={label}
          onChange={(e) => setLabel(e.target.value)}
        />
      </label>
      <label>
        Category
        <select
          className={control}
          value={category}
          disabled={locked}
          onChange={(e) => {
            setCategory(e.target.value as Category);
            setTarget('');
          }}
        >
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      {category !== 'Other' && (
        <ProfileSelect
          profiles={profiles}
          kind={category === 'Fertilizer' ? 'Fertilizer' : 'Crop'}
          value={target}
          change={setTarget}
          optional
        />
      )}
      <label>
        Unit
        <select
          className={control}
          value={unit}
          disabled={locked}
          onChange={(e) => setUnit(e.target.value as StockUnit)}
        >
          {stockUnits.map((u) => (
            <option key={u}>{u}</option>
          ))}
        </select>
      </label>
      <Quantity label="Opening balance" value={qty} change={setQty} />
      <Quantity
        label="Low stock at (optional)"
        value={limit}
        change={setLimit}
      />
      <div className={note}>
        Opening balance is the quantity before the first movement.{' '}
        {category === 'Seed' &&
          'Link a crop and use kg or t to compare with the seed plan. '}
        {locked
          ? 'Unit and category are fixed while this item has movements.'
          : 'A low stock alert appears at or below your threshold.'}
      </div>
    </RecordForm>
  );
}
function MovementForm({
  item,
  action,
  cancel,
  commit,
}: EditProps & { item: StockItem; action: Change }) {
  const existing = item.moves.find((m) => m.id === action.move);
  const [day, setDay] = useState(existing?.day ?? todayKey()),
    [qty, setQty] = useState(asText(existing?.quantity)),
    [memo, setMemo] = useState(existing?.note ?? '');
  const kind = existing?.kind ?? action.kind!;
  return (
    <RecordForm
      heading={
        (existing
          ? 'Edit movement'
          : kind === 'in'
            ? 'Receive stock'
            : 'Use stock') +
        ' · ' +
        item.label
      }
      submit="Save movement"
      cancel={cancel}
      commit={() => {
        const quantity = decimal(qty);
        if (!realDate(day) || day > todayKey())
          return 'Choose a movement date up to today.';
        if (!quantityOK(quantity) || !quantity)
          return 'Enter a positive quantity with up to four decimal places.';
        const row: Movement = {
          id: existing?.id ?? id(),
          day,
          kind,
          quantity,
          note: memo.trim(),
        };
        const updated = { ...item, moves: replaceById(item.moves, row) };
        if (!ledger(updated).valid) return rangeError;
        if (!commit(updated)) return retry;
      }}
    >
      <label>
        Movement date
        <input
          type="date"
          className={control}
          max={todayKey()}
          value={day}
          onChange={(e) => setDay(e.target.value)}
        />
      </label>
      <Quantity
        label={(kind === 'in' ? 'Received' : 'Used') + ' (' + item.unit + ')'}
        value={qty}
        change={setQty}
      />
      <label className="sm:col-span-2">
        Movement note (optional)
        <input
          className={control}
          maxLength={180}
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
        />
      </label>
      <div className={note}>
        On hand · {num(ledger(item).onHand)} {item.unit}. Movements are ordered
        by date, then entry order. Expenses and sales are recorded separately in
        My Farm Economics.
      </div>
    </RecordForm>
  );
}
export function Inventory({
  plan,
  save,
  profiles,
  showAll,
}: RecordsProps & { showAll: () => void }) {
  const items = plan.stock ?? [],
    [action, setAction] = useState<Change>(),
    [status, setStatus] = useState(''),
    [query, setQuery] = useState(''),
    [category, setCategory] = useState(''),
    [lowOnly, setLowOnly] = useState(false);
  const lookup = new Map(profiles.map((p) => [p.path, p.title]));
  const summaries = items.map((item) => ({
    item,
    ...ledger(item),
    link: targetPath(item),
  }));
  const low = summaries.filter((i) => i.low).length;
  const itemsShown = summaries.filter(
    ({ item, low, link }) =>
      (!lowOnly || low) &&
      (!category || category === item.category) &&
      [item.label, item.category, lookup.get(link)]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const selected = items.find((i) => i.id === action?.item);
  function reset() {
    setCategory('');
    setQuery('');
    setLowOnly(false);
  }
  function open(next: Change) {
    setStatus('');
    setAction(next);
  }
  const cancel = () => setAction(undefined);
  function commit(item: StockItem) {
    if (!save({ ...plan, stock: replaceById(items, item) })) return false;
    if (action?.kind === undefined) reset();
    cancel();
    setStatus(
      item.label +
        ' saved · ' +
        num(ledger(item).onHand) +
        ' ' +
        item.unit +
        ' on hand.',
    );
    return true;
  }
  function remove(item: StockItem, move?: Movement) {
    const edited = {
      ...item,
      moves: item.moves.filter((m) => m.id !== move?.id),
    };
    if (move && !ledger(edited).valid) {
      setStatus(rangeError);
      return;
    }
    const stock = move
      ? replaceById(items, edited)
      : items.filter((s) => s.id !== item.id);
    if (save({ ...plan, stock })) {
      cancel();
      setStatus(move ? 'Movement removed.' : 'Item and its movements removed.');
      if (!stock.length) reset();
    }
  }
  return (
    <>
      <Figures
        items={[
          ['Stock items', String(items.length)],
          ['Low stock', String(low)],
          ['Out of stock', String(summaries.filter((r) => !r.onHand).length)],
          ['Movements', num(items.reduce((n, i) => n + i.moves.length, 0))],
        ]}
      />
      <div className={line + ' mt-4'}>
        {!action && (
          <button className={primary} onClick={() => open({ item: '' })}>
            + Add item
          </button>
        )}
        <a className={btn} href="#seed-plan">
          Seed plan →
        </a>
        <a href="#reports" className={btn} onClick={showAll}>
          Full report →
        </a>
      </div>
      {action &&
        (action.kind && selected ? (
          <MovementForm
            key={selected.id + action.kind + action.move}
            item={selected}
            action={action}
            cancel={cancel}
            commit={commit}
          />
        ) : (
          <ItemForm
            key={action.item}
            items={items}
            existing={selected}
            profiles={profiles}
            cancel={cancel}
            commit={commit}
          />
        ))}
      <p className={hint + ' mt-3 break-words'} role="status">
        {status}
      </p>
      {!items.length ? (
        <div className={panel + ' mt-3'}>
          <h3 className={title}>Start with what you have</h3>
          <p className={hint + ' mt-2'}>
            Create a separate item for each product or batch. Record receipts
            and usage as they happen, even if you have no fields yet.
          </p>
        </div>
      ) : (
        <>
          <div className="mt-4 flex flex-wrap items-end gap-3 text-sm font-semibold">
            <label className="min-w-0 flex-1 basis-44">
              Search inventory
              <input
                type="search"
                className={control}
                placeholder="Item or crop"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <label>
              Filter by category
              <select
                value={category}
                className={control}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">All categories</option>
                {categories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <label className="flex min-h-12 items-center gap-2">
              <input
                className="h-5 w-5 accent-forest-800"
                type="checkbox"
                checked={lowOnly}
                onChange={(e) => setLowOnly(e.target.checked)}
              />
              Low stock only
            </label>
          </div>
          {!itemsShown.length && (
            <p className={hint + ' mt-4'}>
              No matching items.{' '}
              <button className={btn} onClick={reset}>
                Clear filters
              </button>
            </p>
          )}
          {itemsShown.map(({ item, link, onHand, history, low }) => (
            <article key={item.id} className={panel + ' mt-4'}>
              <div className={line}>
                <div className="min-w-0 break-words">
                  <span className={hint}>
                    {item.category}{' '}
                    {link && (
                      <a href={link} className="font-semibold underline">
                        · {lookup.get(link)}
                      </a>
                    )}
                  </span>
                  <h3 className={title}>{item.label}</h3>
                </div>
                <div
                  className={
                    'min-w-0 break-words rounded-xl px-3 py-2 ' +
                    (low
                      ? 'bg-amber-50 text-amber-900'
                      : 'bg-forest-50 text-forest-900')
                  }
                >
                  <span className="block text-xs font-semibold">
                    {low ? 'Low stock' : 'On hand'}
                  </span>
                  <strong className="text-xl">
                    {num(onHand)} {item.unit}
                  </strong>
                </div>
              </div>
              <p className={hint + ' mt-2'}>
                Opening {num(item.opening)} {item.unit}
                {item.minimum !== null
                  ? ' · Low at ' + num(item.minimum) + ' ' + item.unit
                  : ''}
              </p>
              <div className={line + ' mt-3'}>
                <div className={line}>
                  <button
                    className={primary}
                    aria-label={'Receive ' + item.label}
                    onClick={() => open({ item: item.id, kind: 'in' })}
                  >
                    Receive
                  </button>
                  <button
                    className={btn}
                    aria-label={'Use ' + item.label}
                    onClick={() => open({ item: item.id, kind: 'out' })}
                  >
                    Use
                  </button>
                </div>
                <RowActions
                  name={item.label}
                  warning="This also removes its movement history."
                  edit={() => open({ item: item.id })}
                  remove={() => remove(item)}
                />
              </div>
              <details className="mt-2 border-t border-ink-100 text-sm">
                <summary className="cursor-pointer py-3 font-semibold text-forest-800">
                  Movement history ({history.length})
                </summary>
                {!history.length && <p className={hint}>No movements yet.</p>}
                {history.reverse().map((m) => (
                  <div
                    key={m.id}
                    className={line + ' border-t border-ink-100 py-2'}
                  >
                    <div className="min-w-0 break-words">
                      <p>
                        {m.day} ·{' '}
                        <strong>
                          {m.kind === 'in' ? '+' : '−'}
                          {num(m.quantity)} {item.unit}
                        </strong>{' '}
                        · Balance {num(m.balance)} {item.unit}
                      </p>
                      <p className={hint}>{m.note}</p>
                    </div>
                    <RowActions
                      name={
                        (m.kind === 'in' ? 'receipt' : 'usage') +
                        ' ' +
                        m.day +
                        ' ' +
                        item.label
                      }
                      edit={() =>
                        open({ item: item.id, kind: m.kind, move: m.id })
                      }
                      remove={() => remove(item, m)}
                    />
                  </div>
                ))}
              </details>
            </article>
          ))}
        </>
      )}
    </>
  );
}
