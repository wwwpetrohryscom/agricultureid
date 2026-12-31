'use client';
import { fulfillment } from '@/lib/library/marketing';
import { useRef, useState } from 'react';
import {
  type Sale,
  type Payment,
  type Cash,
  invoice,
  saleState,
  monthly,
  yearOf,
  flowLines,
} from '@/lib/library/trade';
import {
  type Entry,
  type Book,
  money,
  rounded,
  num,
  incomes,
  updateBook,
} from '@/lib/library/accounts';
import { replaceById } from '@/lib/library/planner';
import {
  type Desk,
  weight,
  amount,
  newest,
  Select,
  Input,
  Currency,
} from './TradeControls';
import { btn, primary, panel, title, id } from './PlanForms';
import { hint, line, note, Quantity } from './AccountForms';
import { RecordForm, RowActions, asText, retry } from './RecordTools';
import { Figures } from './Budget';

function SaleForm({
  d,
  row,
  cancel,
  selection,
}: {
  d: Desk;
  row?: Sale;
  cancel: () => void;
  selection: string;
}) {
  const { t, inventory, today, plan } = d;
  const positions = inventory.positions.map((p) => p.lot.id + '/' + p.bin);
  const pre = t.contracts?.find((c) => c.id === d.contract);
  const match =
    pre &&
    inventory.positions.find(
      (p) =>
        p.lot.crop === pre.crop &&
        !(plan.books ?? []).some(
          (b) =>
            b.field === p.lot.field &&
            b.year === yearOf(p.lot.day) &&
            b.currency !== pre.currency,
        ),
    );
  const [linked, link] = useState(
    row?.contract ?? (!row && match ? d.contract : ''),
  );
  const [source, setSource] = useState(
    row
      ? row.lot + '/' + row.bin
      : match
        ? match.lot.id + '/' + match.bin
        : positions.includes(selection)
          ? selection
          : positions[0]!,
  );
  const [day, setDay] = useState(row?.day ?? today),
    [due, setDue] = useState(row?.due ?? today);
  const [buyer, setBuyer] = useState(row?.buyer ?? ''),
    [quantity, setQuantity] = useState(asText(row?.quantity)),
    [price, setPrice] = useState(asText(row?.price));
  const [currency, setCurrency] = useState(
    row?.currency ?? plan.books?.at(-1)?.currency ?? 'USD',
  );
  const [initial, setInitial] = useState('');
  const sourceLot = (value: string) =>
    t.lots.find((l) => l.id === value.split('/')[0])!;
  const l = sourceLot(source),
    bin = source.split('/')[1]!;
  const available = inventory.at(l.id, bin) + (row?.quantity ?? 0);
  const year = yearOf(l.day);
  const book = plan.books?.find((b) => b.field === l.field && b.year === year);
  const choices = (t.contracts ?? []).filter(
    (c) =>
      c.crop === l.crop &&
      (!book || book.currency === c.currency) &&
      (row?.contract === c.id || fulfillment(c, t.sales, today).left > 0),
  );
  const contract = choices.find((c) => c.id === linked);
  const code = book?.currency ?? contract?.currency ?? currency;
  const remaining = contract
    ? fulfillment(
        contract,
        t.sales.filter((s) => s.id !== row?.id),
        today,
      ).left
    : 0;
  const rate = contract?.price ?? amount(price);
  const total = rounded(rate * amount(quantity), code);
  const prior =
    book?.entries.filter((e) => !e.sale && e.category === 'Crop sale') ?? [];
  const [confirmed, confirm] = useState(false);
  return (
    <RecordForm
      heading={row ? 'Edit sale' : 'New crop sale'}
      submit="Save sale"
      cancel={cancel}
      commit={() => {
        if (day > today)
          return 'Use a sale date up to today. The payment due date can be later.';
        if (!row && prior.length && !confirmed)
          return 'Check the manual sales listed below before adding an invoice.';
        const sale = {
          id: row?.id ?? id(),
          lot: l.id,
          bin,
          buyer: contract?.buyer ?? buyer.trim(),
          ...(contract ? { contract: contract.id } : {}),
          quantity: amount(quantity),
          price: rate,
          day,
          due,
          currency: code,
          payments:
            row?.payments ??
            (initial.trim() && amount(initial) !== 0
              ? [{ id: id(), day, amount: amount(initial) }]
              : []),
        };
        const error = d.commit(
          { ...t, sales: replaceById(t.sales, sale) },
          'Sale saved. Stock and field income updated.',
        );
        if (error) return error;
        cancel();
      }}
    >
      <Select
        label="Stock lot and location"
        value={source}
        disabled={!!row}
        change={(s) => {
          setSource(s);
          const next = sourceLot(s);
          if (
            contract &&
            (next.crop !== contract.crop ||
              plan.books?.some(
                (b) =>
                  b.field === next.field &&
                  b.year === yearOf(next.day) &&
                  b.currency !== contract.currency,
              ))
          )
            link('');
          confirm(false);
        }}
        options={(row ? [source] : positions).map((p) => {
          const lot = sourceLot(p),
            place = p.split('/')[1]!;
          return [
            p,
            lot.name +
              ' · ' +
              d.place(place) +
              ' · ' +
              d.crop(lot.crop) +
              ' · ' +
              d.name(lot.field) +
              ' · ' +
              lot.day,
          ];
        })}
      />
      {!!t.contracts?.length && (
        <Select
          label="Sales contract"
          value={contract?.id ?? ''}
          change={link}
          options={[
            ['', 'No contract'],
            ...choices.map((c): [string, string] => [
              c.id,
              c.reference + ' · ' + c.buyer,
            ]),
          ]}
        />
      )}
      {contract ? (
        <div className={note}>
          <strong>
            {contract.buyer} · {money(contract.price, code)}/t
          </strong>
          <p>
            {weight(remaining)} to deliver · Due {contract.due}
          </p>
          {day > contract.due && <p>Delivery is after the deadline.</p>}
        </div>
      ) : (
        <>
          <Input label="Buyer" value={buyer} change={setBuyer} />
          {!!t.contracts?.length && (
            <p className={note}>
              Only open contracts for this crop and budget currency are
              available. Choose a contract to apply its buyer and price.
            </p>
          )}
        </>
      )}
      <Input
        label="Sale date"
        date
        value={day}
        max={today}
        change={(s) => {
          if (day === due) setDue(s);
          setDay(s);
        }}
      />
      <Input label="Payment due" date value={due} change={setDue} />
      <Quantity label="Tonnes sold" value={quantity} change={setQuantity} />
      {!contract && (
        <Quantity label="Price per tonne" value={price} change={setPrice} />
      )}
      <Currency
        value={code}
        disabled={!!book || !!contract}
        change={setCurrency}
      />
      {!row && (
        <Quantity
          label="Paid on sale date · optional"
          value={initial}
          change={setInitial}
        />
      )}
      <div className={note}>
        <p>
          {weight(Number(available.toFixed(3)))} available · Invoice{' '}
          {money(Number.isFinite(total) ? total : null, code)}
        </p>
        <p className={hint}>
          Full income goes to {d.name(l.field)} for harvest year {year}. Only
          payments enter actual cash flow.{' '}
          {book && 'The field budget fixes the currency.'}
        </p>
      </div>
      {!row && !!prior.length && (
        <label className="rounded-xl bg-amber-50 p-3 text-amber-900 sm:col-span-2">
          Manual sales already in this budget ·{' '}
          {prior
            .map(
              (e) =>
                e.label +
                ' ' +
                money(rounded(e.price * e.quantity, code), code),
            )
            .join(', ')}
          <span className="mt-2 flex min-h-11 items-center gap-2">
            <input
              type="checkbox"
              className="h-5 w-5 shrink-0"
              checked={confirmed}
              onChange={(e) => confirm(e.target.checked)}
            />
            This sale is separate from those entries.
          </span>
        </label>
      )}
    </RecordForm>
  );
}
type Receipt = { sale: Sale; payment?: Payment };
function PaymentForm({
  d,
  edit,
  cancel,
}: {
  d: Desk;
  edit: Receipt;
  cancel: () => void;
}) {
  const { sale, payment } = edit;
  const remaining = rounded(
    invoice(sale).due + (payment?.amount ?? 0),
    sale.currency,
  );
  const [day, setDay] = useState(payment?.day ?? d.today),
    [value, setValue] = useState(asText(payment?.amount ?? remaining));
  return (
    <RecordForm
      heading={'Payment · ' + sale.buyer}
      submit="Save payment"
      cancel={cancel}
      commit={() => {
        if (day > d.today) return 'Use a payment date up to today.';
        const next = {
          ...sale,
          payments: replaceById(sale.payments, {
            id: payment?.id ?? id(),
            day,
            amount: amount(value),
          }),
        };
        const error = d.commit(
          { ...d.t, sales: replaceById(d.t.sales, next) },
          'Payment saved. Cash flow updated.',
        );
        if (error) return error;
        cancel();
      }}
    >
      <Input
        label="Payment date"
        date
        max={d.today}
        value={day}
        change={setDay}
      />
      <Quantity label="Amount received" value={value} change={setValue} />
      <p className={note}>
        Up to {money(remaining, sale.currency)} · Enter only the amount received
        on this date.
      </p>
    </RecordForm>
  );
}
export function Sales({
  d,
  selection,
  clear,
}: {
  d: Desk;
  selection: string;
  clear: () => void;
}) {
  const { t, today, inventory } = d;
  const requested = t.contracts?.find((c) => c.id === d.contract);
  const pending = requested && fulfillment(requested, t.sales, today).left > 0;
  const canFill =
    pending &&
    inventory.positions.some(
      (p) =>
        p.lot.crop === requested.crop &&
        !d.plan.books?.some(
          (b) =>
            b.field === p.lot.field &&
            b.year === yearOf(p.lot.day) &&
            b.currency !== requested.currency,
        ),
    );
  const [row, setRow] = useState<Sale | null | undefined>(() =>
    canFill || (selection && inventory.positions.length) ? null : undefined,
  );
  const [receipt, setReceipt] = useState<Receipt>(),
    [filter, setFilter] = useState(''),
    [query, setQuery] = useState(requested?.reference ?? '');
  const busy = row !== undefined || !!receipt;
  function cancel() {
    setReceipt(undefined);
    setRow(undefined);
    clear();
    setFilter('');
    setQuery('');
  }
  const lot = (s: Sale) => t.lots.find((r) => r.id === s.lot)!;
  const sales = t.sales
    .filter(
      (s) =>
        (!filter || saleState(s, today) === filter) &&
        [
          t.contracts?.find((c) => c.id === s.contract)?.reference ?? '',
          s.buyer,
          lot(s).name,
          d.crop(lot(s).crop),
          d.name(lot(s).field),
        ]
          .join(' ')
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    )
    .sort(newest);
  return (
    <>
      <section className={panel}>
        <div className={line}>
          <h3 className={title}>Sales ledger · {sales.length}</h3>
          {!busy && !!inventory.positions.length && (
            <button
              className={primary}
              onClick={() => {
                d.notice('');
                setRow(null);
              }}
            >
              + Add sale
            </button>
          )}
        </div>
        {pending && !canFill && (
          <p className={hint + ' mt-3'}>
            No matching {d.crop(requested.crop)} stock for {requested.reference}{' '}
            in {requested.currency}. Check lots and field currency.
          </p>
        )}
        {!inventory.positions.length && (
          <div className="mt-3">
            <p className={hint}>No stock available to sell.</p>
            <a className={btn + ' mt-2'} href="#harvest-tracker">
              Add a harvest →
            </a>
          </div>
        )}
        {!!t.sales.length && (
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <Input
              label="Find buyer, lot, crop or field"
              value={query}
              change={setQuery}
            />
            <Select
              label="Payment status"
              value={filter}
              change={setFilter}
              options={[
                ['', 'All statuses'],
                ...['Unpaid', 'Part paid', 'Overdue', 'Paid'].map(
                  (s): [string, string] => [s, s],
                ),
              ]}
            />
          </div>
        )}
        {[...new Set(sales.map((s) => s.currency))].map((code) => {
          const group = sales.filter((s) => s.currency === code);
          const total = (key: 'paid' | 'due' | 'total', rows = group) =>
            money(
              rounded(
                rows.reduce((v, s) => v + invoice(s)[key], 0),
                code,
              ),
              code,
            );
          return (
            <Figures
              key={code}
              items={[
                [code + ' invoiced', total('total')],
                ['Payments', total('paid')],
                ['Outstanding', total('due')],
                [
                  'Overdue',
                  total(
                    'due',
                    group.filter((s) => saleState(s, today) === 'Overdue'),
                  ),
                ],
              ]}
            />
          );
        })}
        <p className={hint + ' mt-2'}>
          Sales reduce stock immediately. Enter partial payments on the invoice.
          The remaining balance appears in the forecast on its due date.
        </p>
      </section>
      {row !== undefined && (
        <SaleForm
          d={d}
          row={row ?? undefined}
          selection={selection}
          cancel={cancel}
        />
      )}
      {receipt && <PaymentForm d={d} edit={receipt} cancel={cancel} />}
      {sales.map((s) => {
        const l = lot(s),
          state = saleState(s, today),
          fmt = (v: number) => money(v, s.currency);
        const { total, paid, due } = invoice(s);
        return (
          <article className={panel} key={s.id}>
            <div className={line}>
              <h3 className={title}>{s.buyer}</h3>
              <span
                className={
                  'rounded-md px-3 py-1 text-sm font-bold ' +
                  (state === 'Overdue'
                    ? 'bg-amber-50 text-amber-900'
                    : 'bg-forest-50 text-forest-900')
                }
              >
                {state}
              </span>
            </div>
            <p className={hint}>
              {s.contract &&
                'Contract ' +
                  t.contracts?.find((c) => c.id === s.contract)?.reference +
                  ' · '}
              {s.day} · {l.name} · {d.crop(l.crop)} · {d.name(l.field)} ·{' '}
              {d.place(s.bin)}
            </p>
            <p className="mt-2 font-semibold">
              {weight(s.quantity)} × {num(s.price)} {s.currency}/t ={' '}
              {fmt(total)}
            </p>
            <p className={hint}>
              Paid {fmt(paid)} · Balance {fmt(due)} · Due {s.due}
            </p>
            <div className="my-3 h-2 overflow-hidden rounded-full bg-ink-100">
              <div
                className="h-full bg-forest-700"
                style={{ width: (paid / total) * 100 + '%' }}
              />
            </div>
            {!busy && (
              <div className={line}>
                {due > 0 && (
                  <button
                    className={primary}
                    onClick={() => setReceipt({ sale: s })}
                  >
                    + Record payment
                  </button>
                )}
                {s.payments.length ? (
                  <button className={btn} onClick={() => setRow(s)}>
                    Edit sale
                  </button>
                ) : (
                  <RowActions
                    name={s.buyer}
                    edit={() => setRow(s)}
                    warning="This returns grain to stock and removes linked income."
                    remove={() => {
                      d.commit(
                        { ...t, sales: t.sales.filter((r) => r.id !== s.id) },
                        'Sale removed. Grain returned to stock.',
                      );
                    }}
                  />
                )}
              </div>
            )}
            {!!s.payments.length && (
              <p className={hint + ' mt-3'}>
                Remove all payments before deleting this sale.
              </p>
            )}
            {[...s.payments].sort(newest).map((p) => (
              <div
                key={p.id}
                className={line + ' mt-2 border-t border-ink-100 pt-2'}
              >
                <span className="text-sm">
                  {p.day} · {fmt(p.amount)}
                </span>
                {!busy && (
                  <RowActions
                    name={'payment ' + p.day}
                    edit={() => setReceipt({ sale: s, payment: p })}
                    remove={() => {
                      d.commit(
                        {
                          ...t,
                          sales: replaceById(t.sales, {
                            ...s,
                            payments: s.payments.filter((r) => r.id !== p.id),
                          }),
                        },
                        'Payment removed. Cash flow updated.',
                      );
                    }}
                  />
                )}
              </div>
            ))}
          </article>
        );
      })}
    </>
  );
}

type CashEdit = {
  entry?: Cash;
  settle?: boolean;
  incoming?: boolean;
  planned?: boolean;
};
function CashForm({
  d,
  edit,
  code,
  close,
}: {
  d: Desk;
  edit: CashEdit;
  code: string;
  close: (day?: string) => void;
}) {
  const row = edit.entry;
  const [day, setDay] = useState(edit.settle ? d.today : (row?.day ?? d.today)),
    [label, setLabel] = useState(row?.label ?? '');
  const [value, setValue] = useState(asText(row?.amount)),
    [inflow, setInflow] = useState(row?.inflow ?? edit.incoming ?? false);
  const [planned, setPlanned] = useState(
    edit.settle ? false : (row?.planned ?? edit.planned ?? false),
  );
  return (
    <RecordForm
      heading={
        edit.settle
          ? 'Confirm settlement'
          : row
            ? 'Edit cash entry'
            : 'New cash entry'
      }
      submit="Save cash entry"
      cancel={() => close()}
      commit={() => {
        if (!planned && day > d.today)
          return 'Choose a past or current date, or mark the entry as planned.';
        const entry = {
          id: row?.id ?? id(),
          label: label.trim(),
          amount: amount(value),
          currency: code,
          day,
          inflow,
          planned,
        };
        const error = d.commit(
          { ...d.t, cash: replaceById(d.t.cash, entry) },
          planned ? 'Forecast updated.' : 'Cash entry saved.',
        );
        if (error) return error;
        close(day);
      }}
    >
      <Select
        label="Direction"
        value={inflow ? 'in' : 'out'}
        change={(s) => setInflow(s === 'in')}
        options={[
          ['in', 'Money in'],
          ['out', 'Money out'],
        ]}
      />
      <Select
        label="Status"
        value={planned ? 'plan' : 'paid'}
        change={(s) => setPlanned(s === 'plan')}
        options={[
          ['paid', 'Actual'],
          ['plan', 'Planned'],
        ]}
      />
      <Input
        label="Cash date"
        date
        value={day}
        change={setDay}
        max={planned ? undefined : d.today}
      />
      <Input label="Description" value={label} change={setLabel} />
      <Quantity
        label={'Amount (' + code + ')'}
        value={value}
        change={setValue}
      />
      <p className={note}>
        Use for other cash movements only. Record buyer payments in Crop Sales
        and date existing costs below. Cash-only entries do not change field
        profit.
      </p>
    </RecordForm>
  );
}
type Link = { b: Book; e: Entry };
function MarkPaid({
  d,
  link,
  close,
}: {
  d: Desk;
  link: Link;
  close: (day?: string) => void;
}) {
  const { b, e } = link;
  const [day, setDay] = useState(e.paidOn ?? d.today);
  return (
    <RecordForm
      heading={'Date payment · ' + e.label}
      submit="Apply date"
      cancel={() => close()}
      commit={() => {
        if (!day || day > d.today) return 'Use a payment date up to today.';
        const next = {
          ...b,
          entries: replaceById(b.entries, { ...e, paidOn: day }),
        };
        if (!d.save(updateBook(d.plan, next))) return retry;
        close(day);
        d.notice(
          'Payment date saved. Changes in Economics also update cash flow.',
        );
      }}
    >
      <Input label="Paid on" date max={d.today} value={day} change={setDay} />
      <p className={note}>
        Use the full amount ·{' '}
        {money(rounded(e.price * e.quantity, b.currency), b.currency)}. This
        links the existing entry to the cash log.
      </p>
    </RecordForm>
  );
}
export function CashFlow({ d }: { d: Desk }) {
  const { plan, t, today } = d;
  const [year, setYear] = useState(yearOf(today)),
    [code, setCode] = useState(
      t.sales.at(-1)?.currency ??
        t.cash.at(-1)?.currency ??
        plan.books?.at(-1)?.currency ??
        t.openings[0]?.currency ??
        'USD',
    );
  const [edit, setEdit] = useState<CashEdit>(),
    [opening, setOpening] = useState<string>(),
    [link, setLink] = useState<Link>();
  const [month, setMonth] = useState('');
  const busy = !!edit || opening !== undefined || !!link;
  const data = monthly(plan, year, code, today);
  const log = useRef<HTMLElement>(null);
  const peak = Math.max(
    1,
    ...data.rows.flatMap((r) => [r.incoming, r.outgoing]),
  );
  const chooseMonth = (m: string) => {
    setMonth(m === month ? '' : m);
    log.current?.focus({ preventScroll: true });
    log.current?.scrollIntoView({ block: 'start' });
  };
  const years = [
    ...new Set([
      year,
      ...Array.from({ length: 31 }, (_, i) => yearOf(today) + 10 - i),
      ...flowLines(plan).map((r) => yearOf(r.day)),
    ]),
  ].sort((a, b) => b - a);
  const fmt = (n: number) => money(rounded(n, code), code);
  const movements = t.cash
    .filter(
      (c) =>
        yearOf(c.day) === year &&
        c.currency === code &&
        c.day.startsWith(month),
    )
    .sort(newest);
  const linked = (plan.books ?? [])
    .filter((b) => b.currency === code)
    .flatMap((b) => b.entries.filter((e) => !e.sale).map((e) => ({ b, e })));
  const outstanding = t.sales.filter(
    (s) => s.currency === code && invoice(s).due > 0,
  );
  const close = (day?: string) => {
    setEdit(undefined);
    setOpening(undefined);
    setLink(undefined);
    if (day) {
      setYear(yearOf(day));
      setMonth('');
    }
  };
  const tip = (text: string) => {
    d.notice('');
    setOpening(text);
  };
  return (
    <>
      <section className={panel}>
        <div className={line}>
          <h3 className={title}>Annual cash position</h3>
          <div className="flex min-w-0 flex-wrap gap-2">
            <Select
              label="Calendar year"
              disabled={busy}
              value={String(year)}
              change={(s) => {
                setYear(Number(s));
                setMonth('');
              }}
              options={years.map((y) => [String(y), String(y)])}
            />
            <Currency disabled={busy} value={code} change={setCode} />
          </div>
        </div>
        <Figures
          items={[
            ['Opening balance', fmt(data.opening)],
            ['Cash in', fmt(data.incoming)],
            ['Cash out', fmt(data.outgoing)],
            ['Closing balance', fmt(data.balance)],
          ]}
        />
        <div className="mt-3 rounded-xl bg-forest-50 p-4 text-forest-950">
          <div className={line}>
            <strong>Projected close · {year}</strong>
            <strong className="font-serif text-xl">{fmt(data.forecast)}</strong>
          </div>
          <p className={hint}>
            Includes outstanding invoices and planned movements from all years
            through December. Late items carry forward until settled.
          </p>
          {data.overdue > 0 && (
            <a
              href="#crop-sales"
              className="mt-2 inline-flex min-h-11 items-center font-semibold text-amber-900 underline"
            >
              Overdue across all years · {fmt(data.overdue)} →
            </a>
          )}
        </div>
        <p className={hint + ' mt-3'}>
          Starting amount before your first {code} entry · {fmt(data.start)}.
          Annual opening balances carry forward actual transactions only. Switch
          currency to review other accounts.
        </p>
        {!busy && (
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              className={primary}
              onClick={() => setEdit({ incoming: true })}
            >
              + Money in
            </button>
            <button
              className={btn}
              onClick={() => setEdit({ incoming: false })}
            >
              + Money out
            </button>
            <button className={btn} onClick={() => setEdit({ planned: true })}>
              + Plan cash
            </button>
            <button className={btn} onClick={() => tip(String(data.start))}>
              Set starting balance
            </button>
          </div>
        )}
      </section>
      {opening !== undefined && (
        <RecordForm
          heading={'Starting balance · ' + code}
          submit="Save balance"
          cancel={() => close()}
          commit={() => {
            const value = opening.trim();
            const n = value.startsWith('-')
              ? -amount(value.slice(1))
              : amount(value);
            const entries = t.openings.filter((o) => o.currency !== code);
            const error = d.commit(
              {
                ...t,
                openings:
                  n === 0
                    ? entries
                    : [...entries, { currency: code, amount: n }],
              },
              'Starting balance updated for all years.',
            );
            if (error) return error;
            close();
          }}
        >
          <Quantity
            label="Starting balance"
            value={opening}
            change={setOpening}
          />
          <p className={note}>
            Before the first transaction in this currency, across all years. Use
            a minus sign for an overdraft.
          </p>
        </RecordForm>
      )}
      {edit && <CashForm d={d} edit={edit} close={close} code={code} />}
      {link && <MarkPaid d={d} link={link} close={close} />}
      <section className={panel}>
        <h3 className={title}>Payments from Economics</h3>
        <p className={hint}>
          All years · {code}. Undated entries stay out of cash flow. Mark an
          entry only after the full amount has been paid. Editing its amount or
          deleting it also updates cash flow.
        </p>
        {!!linked.length ? (
          <details className="mt-3">
            <summary className="cursor-pointer py-3 font-semibold">
              {linked.filter((r) => !r.e.paidOn).length} undated · Review{' '}
              {linked.length} entries
            </summary>
            {linked.map(({ b, e }) => (
              <div
                key={e.id}
                className={line + ' border-t border-ink-100 py-2'}
              >
                <div>
                  <strong>
                    {e.label} · {fmt(e.quantity * e.price)}
                  </strong>
                  <p className={hint}>
                    {d.name(b.field)} · {b.year} ·{' '}
                    {incomes.includes(e.category) ? 'In' : 'Out'} ·{' '}
                    {e.paidOn ?? 'Undated'}
                  </p>
                </div>
                {!busy && (
                  <div className="flex flex-wrap gap-2">
                    <button className={btn} onClick={() => setLink({ b, e })}>
                      {e.paidOn ? 'Edit date' : 'Mark paid'}
                    </button>
                    {e.paidOn && (
                      <button
                        className={btn}
                        onClick={() => {
                          const next = { ...e };
                          delete next.paidOn;
                          if (
                            d.save(
                              updateBook(plan, {
                                ...b,
                                entries: replaceById(b.entries, next),
                              }),
                            )
                          )
                            d.notice('Date cleared. Entry kept in Economics.');
                        }}
                      >
                        Clear date
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </details>
        ) : (
          <a href="#costs" className={btn + ' mt-3'}>
            Add field entries →
          </a>
        )}
      </section>
      <section className={panel}>
        <h3 className={title}>Monthly cash flow · {code}</h3>
        <p className={hint}>
          Choose a month to filter the log. Projected balances include unpaid
          and planned amounts.
        </p>
        {(data.incoming > 0 || data.outgoing > 0) && (
          <div className="my-4 rounded-xl bg-forest-50 p-3" aria-hidden="true">
            <div className="mb-3 flex flex-wrap gap-4 text-xs font-semibold">
              <span>
                <span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-forest-700" />
                Actual in
              </span>
              <span>
                <span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-amber-500" />
                Actual out
              </span>
            </div>
            <div className="grid grid-cols-12 gap-1">
              {data.rows.map((r, i) => (
                <div key={r.month} className="min-w-0 text-center">
                  <div className="flex h-24 items-end justify-center gap-px border-b border-forest-200">
                    {[r.incoming, r.outgoing].map((v, j) => (
                      <div
                        key={j}
                        className={
                          'w-1/3 max-w-4 rounded-t-sm ' +
                          (j ? 'bg-amber-500' : 'bg-forest-700')
                        }
                        style={{
                          height: (v / peak) * 100 + '%',
                          minHeight: v ? '2px' : 0,
                        }}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-ink-600">
                    {'JFMAMJJASOND'[i]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="mt-2 hidden grid-cols-6 gap-2 border-b py-2 text-sm font-bold md:grid">
          {['Month', 'In', 'Out', 'Net', 'Balance', 'Projected'].map((h) => (
            <span key={h}>{h}</span>
          ))}
        </div>
        {data.rows.map((r, i) => {
          const name = new Date(2020, i, 1).toLocaleString('en', {
            month: 'short',
          });
          return (
            <button
              key={r.month}
              className={
                'grid min-h-12 w-full grid-cols-3 items-center gap-2 border-b border-ink-100 px-1 py-3 text-left text-sm hover:bg-forest-50 md:grid-cols-6 ' +
                (month === r.month ? 'bg-forest-50' : '')
              }
              aria-pressed={month === r.month}
              onClick={() => chooseMonth(r.month)}
            >
              <strong className="text-forest-800 underline">{name}</strong>
              {[
                r.incoming,
                r.outgoing,
                r.incoming - r.outgoing,
                r.balance,
                r.forecast,
              ].map((n, j) => (
                <span className={n < 0 ? 'text-amber-900' : ''} key={j}>
                  <span className="block text-xs text-ink-600 md:hidden">
                    {['In', 'Out', 'Net', 'Balance', 'Projected'][j]}
                  </span>
                  {num(rounded(n, code))}
                </span>
              ))}
            </button>
          );
        })}
      </section>
      <section tabIndex={-1} ref={log} className={panel + ' scroll-mt-16'}>
        <div className={line}>
          <h3 className={title}>Cash log · {month || year}</h3>
          {month && (
            <button className={btn} onClick={() => setMonth('')}>
              All months
            </button>
          )}
        </div>
        {data.lines
          .filter((r) => r.source !== 'Cash log' && r.day.startsWith(month))
          .map((r, i) => (
            <div className={line + ' border-b border-ink-100 py-3'} key={i}>
              <div>
                <strong>{r.label}</strong>
                <p className={hint}>
                  {r.day} · {r.source} ·{' '}
                  {r.planned ? 'Expected' : r.inflow ? 'Received' : 'Paid'}
                </p>
              </div>
              <strong>{fmt(r.inflow ? r.amount : -r.amount)}</strong>
            </div>
          ))}
        {movements.map((c) => (
          <div className={line + ' border-b border-ink-100 py-3'} key={c.id}>
            <div>
              <strong>
                {c.label} · {fmt(c.inflow ? c.amount : -c.amount)}
              </strong>
              <p className={hint}>
                {c.day} ·{' '}
                {c.planned ? 'Planned' : c.inflow ? 'Received' : 'Paid'}
              </p>
            </div>
            {!busy && (
              <div className="flex flex-wrap gap-2">
                {c.planned && (
                  <button
                    className={btn}
                    onClick={() => setEdit({ entry: c, settle: true })}
                  >
                    Settle
                  </button>
                )}
                <RowActions
                  name={c.label}
                  edit={() => setEdit({ entry: c })}
                  remove={() => {
                    d.commit(
                      { ...t, cash: t.cash.filter((r) => r.id !== c.id) },
                      'Cash entry deleted.',
                    );
                  }}
                />
              </div>
            )}
          </div>
        ))}
        {!data.lines.some((l) => l.day.startsWith(month)) && (
          <p className={hint + ' mt-3'}>No entries for this period.</p>
        )}
        <a href="#crop-sales" className={btn + ' mt-3'}>
          Manage invoices · {outstanding.length} open →
        </a>
      </section>
    </>
  );
}
