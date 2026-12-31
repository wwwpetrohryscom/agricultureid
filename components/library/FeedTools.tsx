'use client';
import { useState } from 'react';
import {
  type Feeding,
  type Production,
  type Delivery,
  outputUnits,
} from '@/lib/library/feeding';
import {
  compareMix,
  feedCsv,
  feedReport,
  performance,
  productionIn,
  purchasePlan,
} from '@/lib/library/feed-performance';
import { plusDays } from '@/lib/library/feed-planning';
import { num, money } from '@/lib/library/accounts';
import { todayKey, replaceById } from '@/lib/library/planner';
import {
  grid,
  box,
  muted,
  actions,
  input,
  optional,
  N,
  Text,
  Remove,
  Summary,
  Currency,
} from './FeedForms';
import { btn, control, id, primary, title } from './PlanForms';
import { Period } from './FeedPlanning';

type Props = {
  data: Feeding;
  commit: (updates: Partial<Feeding>, msg: string) => void;
};
const link = 'font-semibold text-forest-800 underline underline-offset-4',
  alert = 'rounded-lg bg-amber-50 p-3 text-sm text-amber-950';
const unit = (n: number | null, s = '') => (n === null ? '—' : num(n) + s);
const products = Object.entries(outputUnits).map(([v, t]) => (
  <option value={v} key={v}>
    {t}
  </option>
));
function MixCompare({ data }: Props) {
  const recipes = data.recipes ?? [];
  const count = new Map<string, number>();
  recipes.forEach((r) => count.set(r.group, (count.get(r.group) ?? 0) + 1));
  const groups = data.groups.filter((g) => (count.get(g.id) ?? 0) > 1);
  const first = (group: string) =>
    recipes
      .filter((r) => r.group === group)
      .slice(0, 2)
      .map((r) => r.id);
  const [group, select] = useState(groups[0]?.id ?? '');
  const [ids, set] = useState(() => first(group));
  const rows = recipes.filter((r) => r.group === group);
  const selected = ids
    .flatMap((i) => rows.filter((r) => r.id === i))
    .map((r) => compareMix(data, r));
  if (!groups.length)
    return (
      <div className={box}>
        <h3 className={title}>Save two mixes for the same group</h3>
        <p>
          Give each version a distinct name. You can compare them without
          changing your daily allocations.
        </p>
        <a className={link} href="#feed-mix">
          Create a mix →
        </a>
      </div>
    );
  const a = selected[0],
    currency = a?.currency;
  const priced = !!currency && selected.every((r) => r.currency === currency);
  return (
    <>
      <div className={box}>
        <label className="block text-sm font-semibold">
          Compare for
          <select
            className={control}
            value={group}
            onChange={(e) => {
              select(e.target.value);
              set(first(e.target.value));
            }}
          >
            {groups.map((g) => (
              <option value={g.id} key={g.id}>
                {g.name}
              </option>
            ))}
          </select>
        </label>
        <fieldset>
          <legend>Choose 2–4 mixes · First selected is the baseline</legend>
          <div className={grid}>
            {rows.map((r) => (
              <label
                key={r.id}
                className="flex items-center gap-2 rounded-lg border border-forest-100 p-3"
              >
                <input
                  type="checkbox"
                  checked={ids.includes(r.id)}
                  disabled={ids.length >= 4 && !ids.includes(r.id)}
                  onChange={(e) =>
                    set(
                      e.target.checked
                        ? [...ids, r.id]
                        : ids.filter((i) => i !== r.id),
                    )
                  }
                />
                <span className="min-w-0 break-words">{r.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <p className={muted}>
          Daily quantities per head. DM is dry matter. CP is crude protein.
          Group costs cover {data.days} days at current lot prices. A dash means
          information is missing.
        </p>
        <a className={link} href="#feed-mix">
          Manage saved mixes →
        </a>
      </div>
      {selected.length < 2 ? (
        <p role="status" className={alert}>
          Select another mix.
        </p>
      ) : (
        <>
          {!priced && (
            <p className={alert}>
              Cost differences require all lots to have prices in one shared
              currency.
            </p>
          )}
          <div className="grid gap-3 lg:grid-cols-2">
            {selected.map((r, i) => (
              <section className={box} key={r.recipe.id}>
                <p className={muted}>
                  {i ? 'Alternative ' + i : 'Baseline'} · {r.group.heads} head
                </p>
                <h3 className={title}>{r.recipe.name}</h3>
                <dl className="divide-y divide-forest-100 text-sm">
                  {[
                    ['As fed', num(r.kg) + ' kg'],
                    ['Dry matter', num(r.dm) + ' kg'],
                    ['CP on DM', unit(r.proteinPercent, '%')],
                    ['CP weight', unit(r.cp, ' kg')],
                    ['Cost / head', money(r.cost, r.currency ?? 'USD')],
                    [
                      'Cost / dry tonne',
                      money(r.perDryTonne, r.currency ?? 'USD'),
                    ],
                    [
                      'Group · ' + data.days + ' days',
                      money(r.periodCost, r.currency ?? 'USD'),
                    ],
                  ].map(([k, v]) => (
                    <div
                      className="flex flex-wrap justify-between gap-2 py-2"
                      key={k}
                    >
                      <dt>{k}</dt>
                      <dd className="font-bold">{v}</dd>
                    </div>
                  ))}
                </dl>
                {i > 0 && a && (
                  <p className="rounded-lg bg-forest-50 p-3 text-sm">
                    Change from baseline · {num(r.dm - a.dm)} kg DM/head/day
                    {priced && r.periodCost !== null && a.periodCost !== null
                      ? ' · ' +
                        money(r.periodCost - a.periodCost, currency) +
                        ' for the group'
                      : ''}
                  </p>
                )}
              </section>
            ))}
          </div>
        </>
      )}
    </>
  );
}
function Purchases({ data, commit }: Props) {
  const today = todayKey(),
    p = purchasePlan(data, today);
  const [edit, choose] = useState<Delivery>();
  const [lotId, setLot] = useState(p.gaps[0]?.lot.id ?? data.lots[0]?.id);
  const row = p.stock.find((s) => s.lot.id === lotId);
  const [lead, setLead] = useState('0'),
    [when, setWhen] = useState(row?.gaps[0]?.day ?? today);
  const [price, setPrice] = useState(String(row?.lot.price ?? '')),
    [kg, setKg] = useState(
      row?.missing ? String(Math.ceil(row.missing * 1000) / 1000) : '',
    );
  function setup(lot: string, d?: Delivery) {
    const current = p.stock.find((s) => s.lot.id === lot);
    choose(d);
    setLot(lot);
    setLead(String(d?.quote?.lead ?? 0));
    setWhen(d?.day ?? current?.gaps[0]?.day ?? today);
    setPrice(String(d?.quote?.price ?? current?.lot.price ?? ''));
    setKg(
      d
        ? String(d.kg)
        : current?.missing
          ? String(Math.ceil(current.missing * 1000) / 1000)
          : '',
    );
  }
  if (!row)
    return (
      <div className={box}>
        <p>Start with a feed lot. A new lot can open at zero.</p>
        <a href="#feed-inventory" className={link}>
          Add a lot →
        </a>
      </div>
    );
  const order =
    when &&
    lead !== '' &&
    Number.isInteger(+lead) &&
    +lead >= 0 &&
    +lead <= 3650 &&
    /^\d{4}-\d\d-\d\d$/.test(when)
      ? plusDays(when, -Number(lead))
      : '';
  return (
    <>
      <Period data={data} commit={commit} />
      <form
        className={box}
        id="purchase"
        onSubmit={(e) => {
          e.preventDefault();
          const f = e.currentTarget;
          const d = {
            id: edit?.id ?? id(),
            lot: row.lot.id,
            day: when,
            kg: Number(kg),
            note: input(f, 'note'),
            quote: {
              price: Number(price),
              currency: input(f, 'currency'),
              lead: Number(lead),
            },
          };
          commit(
            { deliveries: replaceById(data.deliveries ?? [], d) },
            'Purchase scheduled in the calendar. No order was sent.',
          );
        }}
      >
        <h3 className={title}>{edit ? 'Edit quote' : 'Plan a purchase'}</h3>
        <label className="block text-sm font-semibold">
          Lot to purchase
          <select
            className={control}
            value={row.lot.id}
            disabled={!!edit}
            onChange={(e) => setup(e.target.value)}
          >
            {p.stock.map((s) => (
              <option key={s.lot.id} value={s.lot.id}>
                {s.lot.name} · {s.gaps[0]?.day ?? 'Covered'}
              </option>
            ))}
          </select>
        </label>
        <Summary
          items={[
            ['On hand', num(row.available) + ' kg'],
            ['Scheduled', num(row.expected) + ' kg'],
            ['Uncovered', num(row.missing) + ' kg'],
            ['First gap', row.gaps[0]?.day ?? 'None'],
          ]}
        />
        <p className={muted}>
          The current forecast includes scheduled loads through {p.end}. A new
          quote starts with the uncovered amount, rounded up to a gram, due
          before feeding on the first gap day. Adjust for safety stock and
          weekends.
        </p>
        <div className={grid} key={row.lot.id + (edit?.id ?? '')}>
          <label>
            Purchase weight (kg)
            <input
              className={control}
              required
              type="number"
              step="0.001"
              min="0.001"
              max="1000000000"
              value={kg}
              onChange={(e) => setKg(e.target.value)}
            />
          </label>
          <label>
            Delivered price / tonne
            <input
              className={control}
              required
              type="number"
              min="0"
              max="1000000000"
              step="0.001"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </label>
          <Currency initial={edit?.quote?.currency ?? row.lot.currency} />
          <label>
            Due date
            <input
              className={control}
              required
              type="date"
              min={today}
              value={when}
              onChange={(e) => setWhen(e.target.value)}
            />
          </label>
          <label>
            Lead time (calendar days)
            <input
              className={control}
              required
              type="number"
              min="0"
              max="3650"
              step="1"
              value={lead}
              onChange={(e) => setLead(e.target.value)}
            />
          </label>
          <Text
            name="note"
            caption="Supplier alias or note"
            value={edit?.note}
          />
        </div>
        <p className="font-semibold">
          Quote total ·{' '}
          {price !== '' && +price >= 0 && +kg > 0
            ? num((+kg * +price) / 1000)
            : '—'}{' '}
          in selected currency · Order by {order || '—'}
        </p>
        {order && order < today && (
          <p className={alert}>
            The lead time starts in the past. Check availability or arrange an
            earlier source.
          </p>
        )}
        {row.gaps[0] && when > row.gaps[0].day && (
          <p className={alert}>
            This arrival would miss the first uncovered day.
          </p>
        )}
        <p className={muted}>
          Saving schedules a delivery. Contact the supplier separately.
          Receiving a load updates weight and keeps the quote on the movement.
          Lot prices stay unchanged.
        </p>
        <div className={actions}>
          <button className={primary}>Save purchase</button>
          {edit && (
            <button
              type="button"
              className={btn}
              onClick={() => setup(row.lot.id)}
            >
              Cancel edit
            </button>
          )}
          <a className={link} href="#feed-planning-calendar">
            Calendar & receipts →
          </a>
        </div>
      </form>
      <div className={box}>
        <h3 className={title}>Pending purchases · All dates</h3>
        {p.pending.length ? (
          [...p.totals].map(([c, v]) => (
            <strong className="block" key={c}>
              {money(v, c)}
            </strong>
          ))
        ) : (
          <p>No open quotes.</p>
        )}
        {p.pending.map((d) => (
          <div className="space-y-2 border-t pt-3" key={d.id}>
            <b>
              {data.lots.find((l) => l.id === d.lot)?.name} ·{' '}
              {money(d.total, d.quote.currency)}
            </b>
            <p>
              {num(d.kg)} kg · Order by {d.orderBy} · Due {d.day}{' '}
              {d.day < today ? '(overdue)' : ''} · {d.note}
            </p>
            <div className={actions}>
              <button
                className={btn}
                onClick={() => {
                  setup(d.lot, d);
                  document
                    .getElementById('purchase')
                    ?.scrollIntoView({ block: 'center' });
                }}
              >
                Edit purchase
              </button>
              <Remove
                name={'purchase ' + d.day}
                run={() =>
                  commit(
                    { deliveries: p.deliveries.filter((r) => r.id !== d.id) },
                    'Purchase and planned delivery removed.',
                  )
                }
              />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
function ProductionLog({ data, commit }: Props) {
  const today = todayKey(),
    records = data.production ?? [];
  const [edit, choose] = useState<Production>(),
    [key, setGroup] = useState(data.groups[0]?.id),
    [limit, more] = useState(15);
  const group = data.groups.find((g) => g.id === key) ?? data.groups[0];
  if (!group)
    return (
      <div className={box}>
        <p>Production is logged against an animal group.</p>
        <a className={link} href="#livestock">
          Create a group →
        </a>
      </div>
    );
  const history = productionIn(data, '', today);
  return (
    <>
      <form
        id="production-log"
        className={box}
        key={edit?.id ?? 'new'}
        onSubmit={(e) => {
          e.preventDefault();
          const f = e.currentTarget;
          const record: Production = {
            id: edit?.id ?? id(),
            group: group.id,
            day: input(f, 'day'),
            kind: input(f, 'kind') as Production['kind'],
            heads: Number(input(f, 'heads')),
            quantity: Number(input(f, 'quantity')),
            intake: optional(f, 'intake'),
            note: input(f, 'note'),
          };
          commit(
            { production: replaceById(records, record) },
            'Production saved. Stock is unchanged.',
          );
        }}
      >
        <h3 className={title}>
          {edit ? 'Edit production' : 'Daily production'}
        </h3>
        <p className={muted}>
          Enter one total per group, day and product. For gain, record the
          increase in live weight. A zero output is a measured result.
        </p>
        <div className={grid}>
          <label>
            Production group
            <select
              className={control}
              value={group.id}
              onChange={(e) => setGroup(e.target.value)}
            >
              {data.groups.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Production date
            <input
              type="date"
              name="day"
              required
              className={control}
              max={today}
              defaultValue={edit?.day ?? today}
            />
          </label>
          <N
            key={group.id}
            name="heads"
            value={edit?.group === group.id ? edit.heads : group.heads}
            min={1}
            max={1e7}
            step={1}
            caption="Contributing animals"
          />
          <label>
            Output type
            <select className={control} name="kind" defaultValue={edit?.kind}>
              {products}
            </select>
          </label>
          <N
            caption="Total output (group)"
            name="quantity"
            value={edit?.quantity}
          />
          <N
            caption="Consumed dry matter (kg, optional)"
            name="intake"
            min={0.001}
            value={edit?.intake}
            optional
          />
          <Text name="note" caption="Record note" value={edit?.note} />
        </div>
        <p className={muted}>
          Use measured group intake after refusals. Leave blank when unknown.
          This log does not deduct stock. Record lot withdrawals in{' '}
          <a className={link} href="#feed-inventory">
            My Feed Inventory
          </a>
          .
        </p>
        <div className={actions}>
          <button className={primary}>Save production</button>
          {edit && (
            <button
              type="button"
              className={btn}
              onClick={() => choose(undefined)}
            >
              Cancel edit
            </button>
          )}
          <a className={link} href="#feed-efficiency">
            Check efficiency →
          </a>
        </div>
      </form>
      <div className={box}>
        <h3 className={title}>Production history · {history.length}</h3>
        {history.slice(0, limit).map((r) => (
          <div key={r.id} className="space-y-2 border-t pt-3">
            <strong>
              {r.day} · {data.groups.find((g) => g.id === r.group)?.name}
            </strong>
            <p>
              {outputUnits[r.kind]} · {num(r.quantity)} ·{' '}
              {num(r.quantity / r.heads)} per head · {unit(r.intake, ' kg DM')}{' '}
              {r.note}
            </p>
            <div className={actions}>
              <button
                className={btn}
                onClick={() => {
                  choose(r);
                  setGroup(r.group);
                  document
                    .getElementById('production-log')
                    ?.scrollIntoView({ block: 'center' });
                }}
              >
                Edit production
              </button>
              <Remove
                name={'production ' + r.day}
                run={() =>
                  commit(
                    { production: records.filter((v) => v.id !== r.id) },
                    'Production record removed.',
                  )
                }
              />
            </div>
          </div>
        ))}
        {limit < history.length && (
          <button className={btn} onClick={() => more(limit + 15)}>
            Show more records
          </button>
        )}
      </div>
    </>
  );
}
function Results({ data, reports }: { data: Feeding; reports: boolean }) {
  const today = todayKey();
  const [start, from] = useState(plusDays(today, -29)),
    [end, to] = useState(today),
    [group, filter] = useState(''),
    [kind, output] = useState('');
  const valid = !!start && !!end && start <= end && end <= today;
  const lines = performance(productionIn(data, start, end, group, kind));
  return (
    <>
      <div className={box}>
        <h3 className={title}>
          {reports ? 'Report period' : 'Measured performance'}
        </h3>
        <div className={grid}>
          <label>
            From
            <input
              type="date"
              className={control}
              value={start}
              max={end || today}
              onChange={(e) => from(e.target.value)}
            />
          </label>
          <label>
            Through
            <input
              type="date"
              className={control}
              value={end}
              max={today}
              min={start}
              onChange={(e) => to(e.target.value)}
            />
          </label>
          {!reports && (
            <>
              <label>
                Animal group
                <select
                  value={group}
                  className={control}
                  onChange={(e) => filter(e.target.value)}
                >
                  <option value="">All groups</option>
                  {data.groups.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Product
                <select
                  value={kind}
                  className={control}
                  onChange={(e) => output(e.target.value)}
                >
                  <option value="">All products</option>
                  {products}
                </select>
              </label>
            </>
          )}
        </div>
        <div className={actions}>
          {[7, 30, 90].map((days) => (
            <button
              key={days}
              className={btn}
              onClick={() => {
                from(plusDays(today, 1 - days));
                to(today);
              }}
            >
              Last {days} days
            </button>
          ))}
        </div>
        <p className={muted}>
          {reports
            ? 'Dates filter confirmed movements and production. Stocks, mixes and open deliveries reflect the current plan. Quotes remain separate from actual expenses. Notes and supplier aliases are excluded.'
            : 'Ratios use total output and measured intake on matching days only. Output per animal-day includes every logged day. Products are kept separate. Avoid adding intake across co-products.'}
        </p>
        {!valid && (
          <p role="alert" className={alert}>
            Select a valid period ending no later than today.
          </p>
        )}
      </div>
      {valid &&
        (reports ? (
          <Downloads data={data} start={start} end={end} today={today} />
        ) : (
          <>
            {!lines.length && (
              <p className={box}>No production in this selection.</p>
            )}
            {lines.map((row) => (
              <section className={box} key={row.group + row.kind}>
                <h3 className={title}>
                  {data.groups.find((g) => g.id === row.group)?.name} ·{' '}
                  {outputUnits[row.kind]}
                </h3>
                <p className={muted}>
                  {row.matched} of {row.days} days matched · {num(row.output)}{' '}
                  total · {num(row.perHead)} per animal-day
                </p>
                <Summary
                  items={[
                    ['Matched output', row.matched ? num(row.paired) : '—'],
                    ['Matched kg DM', row.matched ? num(row.dry) : '—'],
                    ['Output / kg DM', unit(row.efficiency)],
                    ['Kg DM / unit', unit(row.inverse)],
                  ]}
                />
                {!row.matched ? (
                  <p className={alert}>
                    Add measured intake to calculate efficiency.
                  </p>
                ) : !row.paired ? (
                  <p>Zero output. Dry matter per unit is undefined.</p>
                ) : null}
              </section>
            ))}
            <div className={actions + ' mt-4'}>
              <a className={primary} href="#livestock-production">
                Record production
              </a>
              <a href="#farm-feed-reports" className={btn}>
                Feed reports →
              </a>
            </div>
          </>
        ))}
    </>
  );
}
function Downloads({
  data,
  start,
  end,
  today,
}: {
  data: Feeding;
  start: string;
  end: string;
  today: string;
}) {
  const [status, set] = useState(''),
    [busy, wait] = useState(false);
  const report = feedReport(data, today, start, end);
  async function save(index?: number) {
    wait(true);
    set('Preparing file…');
    try {
      const sheet = index === undefined ? undefined : report.sheets[index];
      const blob = sheet
        ? new Blob([feedCsv(sheet)], { type: 'text/csv;charset=utf-8' })
        : await (await import('@/lib/library/farm-pdf')).farmPdf(report);
      const a = document.createElement('a'),
        url = URL.createObjectURL(blob);
      a.href = url;
      a.download =
        'agricultureid-feed-' +
        start +
        '-' +
        end +
        (sheet
          ? '-' + sheet.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.csv'
          : '.pdf');
      document.body.appendChild(a);
      try {
        a.click();
      } finally {
        a.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 60000);
      }
      set('File prepared. Check your downloads.');
    } catch {
      set('Could not generate the file. Try a shorter period or a CSV.');
    } finally {
      wait(false);
    }
  }
  return (
    <div className={box}>
      {!report.sheets.length ? (
        <p>Add feed lots or production records to create a report.</p>
      ) : (
        <>
          <button className={primary} disabled={busy} onClick={() => save()}>
            Download PDF
          </button>
          <p role="status">{status}</p>
          <h3 className={title}>CSV by table</h3>
          {report.sheets.map((sheet, i) => (
            <div
              className="flex flex-wrap items-center justify-between gap-2 border-t py-2"
              key={sheet.title}
            >
              <span>
                {sheet.title} · {sheet.rows.length}
              </span>
              <button
                className={btn}
                aria-label={'Download CSV · ' + sheet.title}
                disabled={busy}
                onClick={() => save(i)}
              >
                Download CSV
              </button>
            </div>
          ))}
          <p className={muted}>
            DM = dry matter · CP = crude protein. Missing values are blank in
            CSV and shown as dashes in PDF. Downloads include group and lot
            names. Keep them private.
          </p>
        </>
      )}
      <div className={actions}>
        <a className={link} href="#livestock-production">
          Production
        </a>
        <a className={link} href="#feed-dashboard">
          Feed overview
        </a>
        <a className={link} href="#backup">
          Back up editable records
        </a>
      </div>
    </div>
  );
}
export function FeedTools({ view, ...props }: Props & { view: string }) {
  if (view === 'feed-mix-comparison') return <MixCompare {...props} />;
  if (view === 'feed-purchase-planner') return <Purchases {...props} />;
  if (view === 'livestock-production') return <ProductionLog {...props} />;
  if (view === 'feed-efficiency' || view === 'farm-feed-reports')
    return <Results data={props.data} reports={view === 'farm-feed-reports'} />;
  return null;
}
