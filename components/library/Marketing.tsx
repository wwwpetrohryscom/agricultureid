'use client';
import Link from 'next/link';
import { useState } from 'react';
import {
  type Quality,
  type Contract,
  drying,
  fulfillment,
} from '@/lib/library/marketing';
import { netTonnes, weightSum } from '@/lib/library/trade';
import { replaceById } from '@/lib/library/planner';
import { money, num } from '@/lib/library/accounts';
import {
  type Desk,
  weight,
  amount,
  Select,
  Input,
  Currency,
  newest,
} from './TradeControls';
import { btn, primary, panel, title, id } from './PlanForms';
import { hint, line, note, Quantity } from './AccountForms';
import { RecordForm, RowActions, asText, ProfileSelect } from './RecordTools';
import { Figures } from './Budget';

const optional = (v: string) => (v.trim() ? amount(v) : null);
const measure = (n: number | null, suffix: string) =>
  n === null ? '—' : num(n) + suffix;
function options(d: Desk): [string, string][] {
  return [...d.t.lots]
    .sort(newest)
    .map((l) => [
      l.id,
      l.name + ' · ' + d.crop(l.crop) + ' · ' + d.name(l.field) + ' · ' + l.day,
    ]);
}
type Editor<T> = { d: Desk; row?: T; cancel: () => void };
function Sample({
  d,
  row,
  cancel,
  initial,
}: Editor<Quality> & { initial: string }) {
  const { t, today } = d;
  const [lot, choose] = useState(row?.lot || initial || options(d)[0]![0]);
  const source = t.lots.find((l) => l.id === lot);
  const [day, date] = useState(row?.day ?? today);
  const [moisture, m] = useState(asText(row?.moisture ?? source?.moisture)),
    [target, to] = useState(asText(row?.target));
  const [protein, p] = useState(asText(row?.protein)),
    [density, dens] = useState(asText(row?.density)),
    [impurities, imp] = useState(asText(row?.impurities)),
    [lab, ref] = useState(row?.lab ?? '');
  if (!source)
    return (
      <button className={btn} onClick={cancel}>
        Lot no longer available · Close
      </button>
    );
  const net = netTonnes(source);
  const estimate = drying(net, amount(moisture), optional(target));
  return (
    <RecordForm
      heading={row ? 'Edit grain test' : 'New grain test'}
      submit="Save grain test"
      cancel={cancel}
      commit={() => {
        if (day > today) return 'Use a sampling date up to today.';
        const test = {
          id: row?.id ?? id(),
          lot,
          day,
          lab: lab.trim(),
          moisture: amount(moisture),
          target: optional(target),
          protein: optional(protein),
          density: optional(density),
          impurities: optional(impurities),
        };
        const error = d.commit(
          { ...t, quality: replaceById(t.quality ?? [], test) },
          'Grain test saved. Stock is unchanged.',
        );
        if (error) return error;
        cancel();
      }}
    >
      <Select
        label="Harvest lot"
        value={lot}
        change={(s) => {
          choose(s);
          m(asText(t.lots.find((l) => l.id === s)?.moisture));
        }}
        options={options(d)}
        disabled={!!row}
      />
      <Input label="Sample date" date value={day} max={today} change={date} />
      <Quantity label="Sample moisture (%)" value={moisture} change={m} />
      <Quantity
        label="Drying target (%) · optional"
        value={target}
        change={to}
      />
      <div className={note}>
        <strong>{weight(net)} at harvest</strong>
        {estimate ? (
          <p>
            Estimated after drying · {weight(estimate.after)} · Water removed ·{' '}
            {weight(estimate.water)}
          </p>
        ) : (
          <p>
            {target
              ? 'Check moisture and target values.'
              : 'Enter a target for a water-only drying estimate.'}
          </p>
        )}
        <p className={hint}>
          Use wet-basis percentages. Verify the starting moisture copied from
          the lot. This estimate uses the original net harvest weight.
        </p>
      </div>
      <Quantity label="Protein (%) · optional" value={protein} change={p} />
      <Quantity
        label="Test weight (kg/hL) · optional"
        value={density}
        change={dens}
      />
      <Quantity
        label="Impurities (%) · optional"
        value={impurities}
        change={imp}
      />
      <Input label="Sample reference · optional" value={lab} change={ref} />
    </RecordForm>
  );
}
export function QualityLog({ d }: { d: Desk }) {
  const { t } = d;
  const [filter, pick] = useState('');
  const [row, edit] = useState<Quality | null>();
  const all = t.quality ?? [];
  const tests = all.filter((q) => !filter || q.lot === filter).sort(newest);
  const untested = t.lots.filter((l) => !all.some((q) => q.lot === l.id));
  return (
    <>
      <section className={panel}>
        <div className={line}>
          <h3 className={title}>Grain tests · {tests.length}</h3>
          {t.lots.length > 0 && row === undefined && (
            <button
              className={primary}
              onClick={() => {
                edit(null);
                d.notice('');
              }}
            >
              + Add grain test
            </button>
          )}
        </div>
        {!t.lots.length ? (
          <>
            <p className={hint + ' mt-2'}>
              Start with a harvest lot to attach its first sample.
            </p>
            <a className={btn + ' mt-3'} href="#harvest-tracker">
              Add harvest →
            </a>
          </>
        ) : (
          <div className="mt-3 grid items-end gap-3 sm:grid-cols-2">
            <Select
              label="Filter by lot"
              value={filter}
              change={pick}
              options={[['', 'All lots'], ...options(d)]}
            />
            <p className={hint}>
              Lots without tests · {untested.length} of {t.lots.length}
            </p>
          </div>
        )}
        <p className={hint + ' mt-3'}>
          Drying estimates assume constant dry matter. They exclude handling
          losses and buyer deductions. Record any measured loss in{' '}
          <a className="underline" href="#grain-storage">
            Grain Storage
          </a>
          .
        </p>
        <details className="mt-2 text-sm">
          <summary className="cursor-pointer font-semibold">
            How is dry weight estimated?
          </summary>
          <p className="mt-2">
            Net harvest × (100 − sample moisture) ÷ (100 − target moisture). We
            round to the nearest kilogram. A separate sample does not overwrite
            your intake reading.
          </p>
          <Link
            href="/tools/grain-moisture-shrink"
            className="inline-block py-3 underline"
          >
            Grain moisture shrink calculator →
          </Link>
        </details>
      </section>
      {row !== undefined && (
        <Sample
          d={d}
          initial={filter}
          row={row ?? undefined}
          cancel={() => edit(undefined)}
        />
      )}
      {tests.map((q) => {
        const lot = t.lots.find((l) => l.id === q.lot)!;
        const estimate = drying(netTonnes(lot), q.moisture, q.target);
        return (
          <article className={panel} key={q.id}>
            <div className={line}>
              <h3 className={title}>
                {lot.name} · {d.crop(lot.crop)}
              </h3>
              <span className={hint}>{q.day}</span>
            </div>
            <p className={hint}>
              {d.name(lot.field)} · {weight(netTonnes(lot))} at harvest{' '}
              {q.lab && ' · ' + q.lab}
            </p>
            <Figures
              items={[
                ['Moisture', measure(q.moisture, '%')],
                ['Protein', measure(q.protein, '%')],
                ['Test weight', measure(q.density, ' kg/hL')],
                ['Impurities', measure(q.impurities, '%')],
              ]}
            />
            {estimate && (
              <div className="mt-3 rounded-xl bg-sky-50 p-3 text-sm text-sky-950">
                <strong>
                  {weight(estimate.after)} at {q.target}% moisture
                </strong>
                <p>Estimated water removed · {weight(estimate.water)}</p>
              </div>
            )}
            {row === undefined && (
              <div className="mt-3">
                <RowActions
                  name={'grain test ' + lot.name + ' ' + q.day}
                  edit={() => {
                    edit(q);
                    d.notice('');
                  }}
                  remove={() =>
                    d.commit(
                      { ...t, quality: all.filter((s) => s.id !== q.id) },
                      'Grain test removed.',
                    )
                  }
                />
              </div>
            )}
          </article>
        );
      })}
    </>
  );
}

function Terms({ d, row, cancel }: Editor<Contract>) {
  const { t, today } = d;
  const [reference, ref] = useState(row?.reference ?? ''),
    [buyer, who] = useState(row?.buyer ?? ''),
    [crop, choose] = useState(row?.crop ?? t.lots.at(-1)?.crop ?? '');
  const [day, date] = useState(row?.day ?? today),
    [due, deadline] = useState(row?.due ?? today);
  const [quantity, qty] = useState(asText(row?.quantity)),
    [price, setPrice] = useState(asText(row?.price)),
    [currency, code] = useState(
      row?.currency ?? d.plan.books?.at(-1)?.currency ?? 'USD',
    );
  const total = amount(price) * amount(quantity);
  return (
    <RecordForm
      heading={row ? 'Edit sales contract' : 'New sales contract'}
      submit="Save contract"
      cancel={cancel}
      commit={() => {
        if (day > today) return 'Use a signing date up to today.';
        const item = {
          id: row?.id ?? id(),
          reference: reference.trim(),
          buyer: buyer.trim(),
          crop,
          day,
          due,
          quantity: amount(quantity),
          currency,
          price: amount(price),
        };
        const error = d.commit(
          { ...t, contracts: replaceById(t.contracts ?? [], item) },
          'Contract saved. Record each delivery in Crop Sales.',
        );
        if (error) return error;
        cancel();
      }}
    >
      <Input label="Contract reference" value={reference} change={ref} />
      <Input label="Buyer" value={buyer} change={who} />
      <ProfileSelect
        kind="Crop"
        profiles={d.profiles}
        value={crop}
        change={choose}
      />
      <Currency value={currency} change={code} />
      <Input label="Signed on" value={day} date change={date} max={today} />
      <Input label="Deliver by" value={due} date change={deadline} />
      <Quantity label="Contract tonnes" value={quantity} change={qty} />
      <Quantity label="Price per tonne" value={price} change={setPrice} />
      <div className={note}>
        Contract value ·{' '}
        {money(Number.isFinite(total) ? total : null, currency)}
        <p className={hint}>
          Use the harvest budget currency. Delivery dates come from linked
          sales. Terms must match any existing deliveries.
        </p>
      </div>
    </RecordForm>
  );
}
export function Contracts({ d }: { d: Desk }) {
  const { t, today } = d;
  const [row, edit] = useState<Contract | null>(),
    [filter, pick] = useState(''),
    [query, search] = useState('');
  const all = t.contracts ?? [];
  const rows = all
    .map((c) => ({ c, ...fulfillment(c, t.sales, today) }))
    .sort(
      (a, b) =>
        Number(!a.left) - Number(!b.left) || a.c.due.localeCompare(b.c.due),
    );
  const filtered = rows.filter(
    ({ c, status, left }) =>
      (!filter ||
        (filter === 'open'
          ? left > 0
          : filter === 'done'
            ? !left
            : status === 'Overdue')) &&
      [c.reference, c.buyer, d.crop(c.crop)]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const clear = () => {
    edit(undefined);
    pick('');
    search('');
  };
  return (
    <>
      <section className={panel}>
        <div className={line}>
          <h3 className={title}>Delivery schedule · {filtered.length}</h3>
          {row === undefined && (
            <button
              className={primary}
              onClick={() => {
                edit(null);
                d.notice('');
              }}
            >
              + Add contract
            </button>
          )}
        </div>
        <p className={hint + ' mt-2'}>
          Keep a local record of agreed terms. Saving a contract does not
          reserve stock, book revenue or create a payment.
        </p>
        {!!rows.length && (
          <>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <Select
                label="Delivery status"
                value={filter}
                change={pick}
                options={[
                  ['', 'All contracts'],
                  ['open', 'Still to deliver'],
                  ['late', 'Overdue'],
                  ['done', 'Completed'],
                ]}
              />
              <Input
                label="Find reference, buyer or crop"
                value={query}
                change={search}
              />
            </div>
            <p className={hint + ' mt-3'}>
              {weight(weightSum(filtered.map((r) => r.left)))} still to deliver
              · {filtered.filter((r) => r.status === 'Overdue').length} overdue
            </p>
          </>
        )}
      </section>
      {row !== undefined && (
        <Terms d={d} row={row ?? undefined} cancel={clear} />
      )}
      {filtered.map(
        ({ c, status, left, delivered, value, deliveries, late }) => {
          const percent = Math.round((100 * delivered) / c.quantity);
          return (
            <article key={c.id} className={panel}>
              <div className={line}>
                <h3 className={title}>
                  {c.reference} · {d.crop(c.crop)}
                </h3>
                <strong
                  className={
                    'rounded-lg px-2 py-1 text-sm ' +
                    (status === 'Overdue'
                      ? 'bg-amber-100 text-amber-900'
                      : 'bg-forest-50 text-forest-800')
                  }
                >
                  {status}
                </strong>
              </div>
              <p className={hint + ' mt-2'}>
                {c.buyer} · Signed {c.day} · Deliver by {c.due}
              </p>
              <div className="my-4">
                <div className={line + ' text-sm'}>
                  <span>
                    {weight(delivered)} of {weight(c.quantity)} delivered
                  </span>
                  <strong>{weight(left)} remaining</strong>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-ink-100">
                  <div
                    className="h-full bg-forest-700"
                    style={{ width: (100 * delivered) / c.quantity + '%' }}
                  />
                </div>
              </div>
              <p className="font-semibold">
                {money(c.price, c.currency)}/t · {money(value, c.currency)}{' '}
                total
              </p>
              <p className={hint}>
                {left ? Math.min(percent, 99) : 100}% delivered ·{' '}
                {money(left * c.price, c.currency)} still to deliver
              </p>
              {!!deliveries.length && (
                <details className="mt-3 text-sm">
                  <summary className="cursor-pointer py-2 font-semibold">
                    {deliveries.length} linked deliveries{' '}
                    {late ? ' · Includes late delivery' : ''}
                  </summary>
                  {deliveries.map((s) => (
                    <p key={s.id} className="py-1">
                      {s.day} · {t.lots.find((l) => l.id === s.lot)?.name} ·{' '}
                      {weight(s.quantity)}
                    </p>
                  ))}
                </details>
              )}
              <div className={line + ' mt-3'}>
                <a
                  href="#crop-sales"
                  className={btn}
                  onClick={() => d.deliver(c.id)}
                >
                  {left ? 'Record delivery →' : 'View sales →'}
                </a>
                {row === undefined && (
                  <RowActions
                    name={c.reference}
                    edit={() => {
                      edit(c);
                      d.notice('');
                    }}
                    remove={() =>
                      d.commit(
                        { ...t, contracts: all.filter((s) => s.id !== c.id) },
                        'Contract removed.',
                      )
                    }
                  />
                )}
              </div>
            </article>
          );
        },
      )}
    </>
  );
}
