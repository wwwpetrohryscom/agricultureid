'use client';
import { useState } from 'react';
import {
  type Feeding,
  type Recipe,
  type Delivery,
  suitable,
} from '@/lib/library/feeding';
import {
  applyRecipe,
  forecast,
  margin,
  mixTotals,
  receive,
} from '@/lib/library/feed-planning';
import { money, num } from '@/lib/library/accounts';
import {
  todayKey,
  replaceById,
  monthGrid,
  nextMonth,
} from '@/lib/library/planner';
import {
  grid,
  box,
  muted,
  actions,
  input,
  N,
  Currency,
  Text,
  Remove,
  Summary,
} from './FeedForms';
import { btn, control, id, primary, title } from './PlanForms';
type Props = {
  data: Feeding;
  commit: (updates: Partial<Feeding>, message: string) => void;
};
const accent = 'rounded-xl bg-forest-900 p-4 text-forest-50 break-words';
const warn = 'rounded-xl bg-amber-50 p-3 text-sm text-amber-950';
const link = 'font-semibold text-forest-800 underline underline-offset-4';
function Confirm({
  caption,
  detail,
  run,
}: {
  caption: string;
  detail: string;
  run: () => void;
}) {
  const [open, set] = useState(false);
  return open ? (
    <div className={warn}>
      <p>{detail}</p>
      <div className={actions + ' mt-2'}>
        <button
          className={primary}
          onClick={() => {
            run();
            set(false);
          }}
        >
          Confirm {caption.toLowerCase()}
        </button>
        <button className={btn} onClick={() => set(false)}>
          Cancel
        </button>
      </div>
    </div>
  ) : (
    <button className={primary} onClick={() => set(true)}>
      {caption}
    </button>
  );
}
function begin() {
  document.getElementById('feed-editor')?.scrollIntoView({ block: 'start' });
}
function MixNumbers({ data, r }: { data: Feeding; r: Recipe }) {
  const m = mixTotals(data, r);
  return (
    <>
      <Summary
        items={[
          ['As fed / head', num(m.kg) + ' kg'],
          ['Dry matter / head', num(m.dm) + ' kg'],
          ['DM in mix', num(m.dryPercent) + '%'],
          [
            'Crude protein / DM',
            m.proteinPercent === null ? 'Unknown' : num(m.proteinPercent) + '%',
          ],
        ]}
      />
      <p className={muted}>
        {num(m.kg * m.group.heads)} kg as fed for {m.group.heads} head per day ·{' '}
        {m.cp === null
          ? 'Missing protein analysis'
          : num(m.cp) + ' kg crude protein / head'}
        {m.delta !== null
          ? ' · ' +
            num(Math.abs(m.delta)) +
            ' kg DM ' +
            (m.delta < 0 ? 'below' : 'above') +
            ' target / head'
          : ''}
      </p>
      <div
        className="flex h-3 overflow-hidden rounded-full bg-forest-50"
        aria-hidden="true"
      >
        {r.items.map((row, i) => (
          <div
            key={row.lot}
            className={
              ['bg-forest-800', 'bg-olive-500', 'bg-amber-500', 'bg-teal-500'][
                i % 4
              ]
            }
            style={{ width: (row.kg / m.kg) * 100 + '%' }}
          />
        ))}
      </div>
      <ul className="space-y-1 text-sm">
        {r.items.map((item) => (
          <li key={item.lot} className="flex flex-wrap justify-between gap-1">
            <span>
              {data.lots.find((l) => l.id === item.lot)?.name} ·{' '}
              {num((item.kg / m.kg) * 100)}%
            </span>
            <b>{num(item.kg * m.group.heads)} kg / group</b>
          </li>
        ))}
      </ul>
      {m.unpriced > 0 ? (
        <p className={warn}>Price all ingredients to see full cost.</p>
      ) : (
        Array.from(m.costs, ([c, v]) => (
          <p className="text-sm font-bold text-forest-800" key={c}>
            {money(v, c)} / head · {money(v * m.group.heads, c)} / group per day
          </p>
        ))
      )}
    </>
  );
}
function Mixes({ data, commit }: Props) {
  const { recipes = [], lots, groups } = data;
  const [edit, set] = useState<Recipe>();
  const [selected, select] = useState(groups[0]?.id);
  const group = groups.find((g) => g.id === selected) ?? groups[0]!;
  const options = lots.filter((l) => suitable(l, group));
  const [rows, update] = useState([
    { lot: '', kg: '' },
    { lot: '', kg: '' },
  ]);
  const items = rows.map(({ lot, kg }) => ({ lot, kg: Number(kg) }));
  const valid =
    items.every(
      (i) => options.some((l) => l.id === i.lot) && i.kg > 0 && i.kg <= 10000,
    ) && new Set(items.map((i) => i.lot)).size === items.length;
  function load(r?: Recipe) {
    set(r);
    select(r?.group ?? groups[0]!.id);
    update(
      r
        ? r.items.map((i) => ({ lot: i.lot, kg: String(i.kg) }))
        : [
            { lot: '', kg: '' },
            { lot: '', kg: '' },
          ],
    );
    begin();
  }
  return (
    <>
      <form
        className={box}
        key={edit?.id ?? 'new'}
        onSubmit={(e) => {
          e.preventDefault();
          const recipe = {
            group: group.id,
            id: edit?.id ?? id(),
            name: input(e.currentTarget, 'name'),
            items,
          };
          commit(
            { recipes: replaceById(recipes, recipe) },
            'Mix saved. Apply it to update the daily balance.',
          );
        }}
      >
        <h3 className={title}>{edit ? 'Edit mix' : 'Create a feed mix'}</h3>
        <div className={grid}>
          <Text caption="Mix name" name="name" required value={edit?.name} />
          <label>
            Group
            <select
              className={control}
              value={group.id}
              onChange={(e) => {
                select(e.target.value);
                update([
                  { lot: '', kg: '' },
                  { lot: '', kg: '' },
                ]);
              }}
            >
              {groups.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name} · {g.heads} head
                </option>
              ))}
            </select>
          </label>
        </div>
        <p className={muted}>
          Enter daily as-fed weights per head. Listed products match the species
          in the directory. Verify custom feeds, processing and the complete
          ration with an animal nutritionist.
        </p>
        {options.length < 2 ? (
          <p className={warn}>
            This group needs two compatible lots.{' '}
            <a className={link} href="#feed-inventory">
              Add a lot →
            </a>
          </p>
        ) : (
          <>
            {rows.map((row, i) => (
              <div
                key={i}
                className="grid min-w-0 items-end gap-2 rounded-xl bg-parchment-50 p-3 text-sm font-semibold sm:grid-cols-[1fr_1fr_auto]"
              >
                <label className="min-w-0">
                  Ingredient {i + 1}
                  <select
                    className={control}
                    required
                    value={row.lot}
                    onChange={(e) =>
                      update(
                        rows.map((x, j) =>
                          i === j ? { ...row, lot: e.target.value } : x,
                        ),
                      )
                    }
                  >
                    <option value="">Select a lot</option>
                    {options.map((l) => (
                      <option
                        value={l.id}
                        key={l.id}
                        disabled={rows.some(
                          (v, j) => j !== i && v.lot === l.id,
                        )}
                      >
                        {l.name} · {l.dm}% DM
                      </option>
                    ))}
                  </select>
                </label>
                <label className="min-w-0">
                  Kg / head / day · {i + 1}
                  <input
                    type="number"
                    step="0.0001"
                    min="0.0001"
                    max="10000"
                    inputMode="decimal"
                    required
                    className={control}
                    value={row.kg}
                    onChange={(e) =>
                      update(
                        rows.map((x, j) =>
                          i === j ? { ...row, kg: e.target.value } : x,
                        ),
                      )
                    }
                  />
                </label>
                {rows.length > 2 && (
                  <button
                    type="button"
                    className={btn}
                    aria-label={'Remove ingredient ' + (i + 1)}
                    onClick={() => update(rows.filter((_, j) => j !== i))}
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            {rows.length < Math.min(40, options.length) && (
              <button
                type="button"
                className={btn}
                onClick={() => update([...rows, { lot: '', kg: '' }])}
              >
                + Add ingredient
              </button>
            )}
            {valid && (
              <div aria-live="polite">
                <MixNumbers
                  data={data}
                  r={{ name: '', id: '', group: group.id, items }}
                />
              </div>
            )}
            <p className={muted}>
              Recipes use current lot analyses and prices. Saving or editing a
              recipe leaves active allocations unchanged.
            </p>
            <button className={primary}>Save mix</button>
          </>
        )}
        {edit && (
          <button className={btn} type="button" onClick={() => load()}>
            Cancel edit
          </button>
        )}
      </form>
      {recipes.map((r) => (
        <article key={r.id} className={box}>
          <h3 className={title}>
            {r.name} · {groups.find((g) => g.id === r.group)?.name}
          </h3>
          <MixNumbers data={data} r={r} />
          <div className={actions}>
            <Confirm
              caption="Apply mix"
              detail="Replace all daily allocations for this group with these weights? Other groups and physical stock stay unchanged."
              run={() =>
                commit(
                  { lines: applyRecipe(data, r, id) },
                  'Daily allocations replaced. Review Balance or Calendar for stock coverage.',
                )
              }
            />
            <button className={btn} onClick={() => load(r)}>
              Edit mix
            </button>
            <Remove
              name={r.name}
              run={() =>
                commit(
                  { recipes: recipes.filter((x) => x.id !== r.id) },
                  'Recipe removed. Allocations retained.',
                )
              }
            />
          </div>
        </article>
      ))}
    </>
  );
}
export function Period({ data, commit }: Props) {
  return (
    <form
      className={actions + ' mt-4 text-sm font-semibold'}
      onSubmit={(e) => {
        e.preventDefault();
        commit(
          { days: Number(input(e.currentTarget, 'days')) },
          'Feed planning period updated.',
        );
      }}
    >
      <N
        name="days"
        caption="Planning period (days)"
        step={1}
        value={data.days}
        min={1}
        max={3650}
      />
      <button className={btn}>Update period</button>
    </form>
  );
}
function Economics({ data, commit }: Props) {
  const { groups, enterprises = [] } = data;
  const [selected, select] = useState(groups[0]!.id);
  const group = groups.find((g) => g.id === selected) ?? groups[0]!;
  const saved = enterprises.find((e) => e.group === group.id);
  const plan = forecast(data, todayKey()).groups.find(
    (g) => g.group.id === group.id,
  )!;
  return (
    <>
      <form
        className={box}
        onSubmit={(e) => {
          e.preventDefault();
          const f = e.currentTarget;
          const budget = {
            id: saved?.id ?? id(),
            group: group.id,
            unit: input(f, 'unit'),
            quantity: Number(input(f, 'quantity')),
            price: Number(input(f, 'price')),
            other: Number(input(f, 'other')),
            currency: input(f, 'currency'),
          };
          commit(
            { enterprises: replaceById(enterprises, budget) },
            'Daily group budget saved.',
          );
        }}
      >
        <h3 className={title}>Daily production budget</h3>
        <label className="block text-sm font-semibold">
          Group
          <select
            value={group.id}
            onChange={(e) => select(e.target.value)}
            className={control}
          >
            {groups.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name} · {g.heads} head
              </option>
            ))}
          </select>
        </label>
        <p className={muted}>
          Use daily totals for the whole group. For example, enter litres of
          milk sold per day and price per litre. Include only costs outside the
          feed allocation in other costs.
        </p>
        <div className={grid} key={group.id}>
          <Text
            name="unit"
            caption="Output unit"
            required
            value={saved?.unit}
          />
          <N
            name="quantity"
            caption="Units sold / group / day"
            value={saved?.quantity}
            min={0.0001}
            step={0.0001}
          />
          <N
            name="price"
            caption="Price per unit"
            value={saved?.price}
            step={0.0001}
          />
          <N
            name="other"
            caption="Other costs / group / day"
            value={saved?.other}
            step={0.01}
          />
          <Currency
            initial={saved?.currency ?? Array.from(plan.costs.keys())[0]}
          />
        </div>
        <button className={primary}>Save budget</button>
      </form>
      <Period data={data} commit={commit} />
      <p className={muted + ' mt-3'}>
        Margin = expected sales − allocated feed − other entered costs. Assumes
        full supply and constant daily output. No automatic cash flow entries.
      </p>
      <Margins data={data} commit={commit} />
    </>
  );
}
function Margins({ data, commit }: Props) {
  const { groups } = forecast(data, todayKey());
  return (
    <>
      {groups.map((plan) => {
        const m = margin(plan, data);
        const name = plan.group.name;
        if (!m.budget)
          return (
            <div key={plan.group.id} className={box}>
              <h3 className={title}>{name}</h3>
              <p className={warn}>{m.problem}</p>
              <a href="#feed-balance" className={link}>
                Check allocations →
              </a>
              {data.enterprises?.some((b) => b.group === plan.group.id) && (
                <Remove
                  name={name + ' budget'}
                  run={() =>
                    commit(
                      {
                        enterprises: data.enterprises?.filter(
                          (x) => x.group !== plan.group.id,
                        ),
                      },
                      'Budget removed.',
                    )
                  }
                />
              )}
            </div>
          );
        const { budget: b } = m;
        const moneyOf = (n: number) => money(n, b.currency);
        return (
          <article className={box} key={b.id}>
            <h3 className={title}>
              {name} · {num(b.quantity)} {b.unit} per day
            </h3>
            <Summary
              items={[
                ['Sales / day', moneyOf(m.revenue)],
                ['Feed / day', moneyOf(m.feed)],
                ['Other / day', moneyOf(b.other)],
                ['Daily margin', moneyOf(m.net)],
                ['Margin / head', moneyOf(m.perHead)],
                ['Break-even / ' + b.unit, moneyOf(m.breakEven)],
                ['Cost / day', moneyOf(m.cost)],
                ['Margin · ' + data.days + ' days', moneyOf(m.period)],
              ]}
            />
            <Remove
              name={name + ' budget'}
              run={() =>
                commit(
                  {
                    enterprises: data.enterprises?.filter((x) => x.id !== b.id),
                  },
                  'Budget removed.',
                )
              }
            />
          </article>
        );
      })}
    </>
  );
}
type Outlook = ReturnType<typeof forecast>;
function Month({ outlook, today }: { outlook: Outlook; today: string }) {
  const [month, show] = useState(today.slice(0, 7));
  return (
    <div className={box}>
      <div className="flex items-center justify-between gap-1">
        <button
          className={btn}
          aria-label="Previous month"
          onClick={() => show(nextMonth(month, -1))}
        >
          ←
        </button>
        <button
          className={btn}
          title="Return to current month"
          onClick={() => show(today.slice(0, 7))}
        >
          {month}
        </button>
        <button
          className={btn}
          aria-label="Next month"
          onClick={() => show(nextMonth(month, 1))}
        >
          →
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs">
        {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((day) => (
          <b key={day}>{day}</b>
        ))}
        {monthGrid(month).map((day, i) => {
          if (!day) return <span key={i} />;
          const incoming = outlook.deliveries.filter((d) => d.day === day);
          const short = outlook.gaps.filter(
            (g) => g.day <= day && day <= g.through,
          );
          return (
            <span
              key={day}
              className={
                'rounded-md py-2 ' +
                (day === today ? 'ring-2 ring-forest-700' : '') +
                (short.length
                  ? 'bg-amber-100 text-amber-950'
                  : incoming.length
                    ? 'bg-forest-100 text-forest-900'
                    : day < today || day > outlook.end
                      ? 'text-ink-500'
                      : 'bg-parchment-50')
              }
              title={day}
            >
              {Number(day.slice(-2))}
              <b className="block h-4">
                {incoming.length > 0 && <span aria-label="Delivery">+</span>}
                {short.length > 0 && <span aria-label="Shortage">!</span>}
              </b>
            </span>
          );
        })}
      </div>
      <p className={muted}>
        + Expected load · ! Uncovered demand · Ring marks today. Forecast
        through {outlook.end}.
      </p>
    </div>
  );
}
function Calendar({ data, commit }: Props) {
  const [edit, set] = useState<Delivery>();
  const today = todayKey(),
    outlook = forecast(data, today);
  const { deliveries } = outlook;
  return (
    <>
      <Period data={data} commit={commit} />
      <form
        className={box}
        key={edit?.id ?? 'new'}
        onSubmit={(e) => {
          e.preventDefault();
          const f = e.currentTarget;
          const d = {
            ...(edit?.quote ? { quote: edit.quote } : {}),
            id: edit?.id ?? id(),
            lot: input(f, 'lot'),
            day: input(f, 'day'),
            kg: Number(input(f, 'kg')),
            note: input(f, 'note'),
          };
          commit(
            { deliveries: replaceById(deliveries, d) },
            'Delivery scheduled. Stock changes when received.',
          );
        }}
      >
        <h3 className={title}>{edit ? 'Edit delivery' : 'Plan a delivery'}</h3>
        <div className={grid}>
          <label>
            Feed lot
            <select className={control} name="lot" defaultValue={edit?.lot}>
              {data.lots.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Expected date
            <input
              className={control}
              type="date"
              name="day"
              required
              min={today}
              defaultValue={edit?.day ?? today}
            />
          </label>
          <N
            name="kg"
            caption="Expected weight (kg)"
            min={0.001}
            value={edit?.kg}
          />
          <Text name="note" caption="Delivery note" value={edit?.note} />
        </div>
        <button className={primary}>Save delivery</button>
        {edit && (
          <button type="button" className={btn} onClick={() => set(undefined)}>
            Cancel edit
          </button>
        )}
      </form>
      <Month outlook={outlook} today={today} />
      <div className={box}>
        <h3 className={title}>Delivery schedule</h3>
        <p className={muted}>
          A load is available before feeding on its expected date. Overdue loads
          stay outside the forecast. Confirm a receipt only once, here, to add
          the full load to inventory today.
        </p>
        {!deliveries.length && <p>No expected deliveries yet.</p>}
        {deliveries.map((d) => (
          <div className="space-y-2 border-t border-ink-100 pt-3" key={d.id}>
            <b>
              {d.day} · {data.lots.find((l) => l.id === d.lot)?.name} ·{' '}
              {num(d.kg)} kg
            </b>
            <p className={muted}>
              {d.day < today
                ? 'Overdue'
                : d.day > outlook.end
                  ? 'Outside period'
                  : 'Expected'}{' '}
              {d.note}{' '}
              {d.quote && (
                <>
                  {' '}
                  · Quoted{' '}
                  {money((d.quote.price * d.kg) / 1000, d.quote.currency)}{' '}
                  <a className={link} href="#feed-purchase-planner">
                    Review quote
                  </a>
                </>
              )}
            </p>
            <div className={actions}>
              {d.day <= today && (
                <Confirm
                  caption="Receive delivery"
                  detail={
                    'Record ' +
                    num(d.kg) +
                    ' kg in stock today and close this delivery?'
                  }
                  run={() =>
                    commit(
                      receive(data, d, today, id()),
                      'Delivery received in inventory.',
                    )
                  }
                />
              )}
              <button
                className={btn}
                onClick={() => {
                  set(d);
                  begin();
                }}
              >
                Edit delivery
              </button>
              <Remove
                name={'delivery ' + d.day}
                run={() =>
                  commit(
                    { deliveries: deliveries.filter((x) => x.id !== d.id) },
                    'Delivery removed.',
                  )
                }
              />
            </div>
          </div>
        ))}
      </div>
      <Coverage outlook={outlook} />
    </>
  );
}
function Coverage({ outlook }: { outlook: Outlook }) {
  return (
    <div className={box}>
      <h3 className={title}>Stock outlook through {outlook.end}</h3>
      <p className={muted}>
        All weights in kg as fed. The forecast starts with current stock today.
        Later deliveries cannot cover earlier gaps. Record actual usage
        separately in{' '}
        <a className={link} href="#feed-inventory">
          Feed lots
        </a>
        .
      </p>
      {!outlook.stock.some((s) => s.daily > 0) && (
        <a href="#feed-balance" className={link}>
          Set daily allocations to forecast shortages →
        </a>
      )}
      {outlook.stock.map((s) => {
        const percent = s.need
          ? Math.max(0, 100 - (100 * s.missing) / s.need)
          : 0;
        return (
          <div
            key={s.lot.id}
            className="space-y-2 border-t border-ink-100 pt-3"
          >
            <div className="flex flex-wrap justify-between gap-2">
              <strong>{s.lot.name}</strong>
              <span>
                {s.daily ? num(s.daily) + ' kg / day' : 'Unallocated'}
              </span>
            </div>
            {s.daily > 0 && (
              <>
                <div
                  className="h-2 overflow-hidden rounded-full bg-amber-200"
                  aria-hidden="true"
                >
                  <div
                    className="h-full bg-forest-700"
                    style={{ width: percent + '%' }}
                  />
                </div>
                <p className={muted}>
                  {num(percent)}% of demand covered on time · {num(s.need)} kg
                  needed
                </p>
              </>
            )}
            <p className={muted}>
              Opening {num(s.available)} · Expected {num(s.expected)} · Closing{' '}
              {num(s.closing)}
            </p>
            {s.gaps.map((g) => (
              <p className={warn} key={g.day}>
                {g.day}
                {g.day !== g.through ? ' to ' + g.through : ''} · Short by{' '}
                {num(g.kg)} kg
              </p>
            ))}
          </div>
        );
      })}
    </div>
  );
}
function Overview({ data, commit }: Props) {
  const today = todayKey(),
    outlook = forecast(data, today);
  const { groups, stock, gaps, deliveries } = outlook;
  const daily = stock.reduce((n, r) => n + r.daily, 0);
  const idle = groups.filter((g) => !g.lines.length);
  const missing = stock.filter((r) => r.missing > 0);
  return (
    <>
      <div className={accent + ' mt-4'}>
        <p className="text-sm font-semibold">
          Today to {outlook.end} · {data.days} days
        </p>
        <h3 className="mt-2 font-serif text-2xl font-bold text-white">
          {gaps.length
            ? 'First gap · ' + gaps[0]!.day
            : daily
              ? 'Allocated demand covered'
              : 'Build your feed plan'}
        </h3>
        <p className="mt-2 text-sm">
          {gaps.length
            ? gaps[0]!.lot.name +
              ' · ' +
              num(gaps[0]!.kg) +
              ' kg missing in the first interval'
            : daily
              ? 'Includes expected deliveries on their planned dates.'
              : 'Start with a group, add feed lots, then set daily allocations.'}
        </p>
        <div className={actions + ' mt-4'}>
          <a
            href={daily ? '#feed-planning-calendar' : '#livestock'}
            className={btn}
          >
            {daily ? 'Review deliveries →' : 'Add livestock →'}
          </a>
          <a href="#feed-mix" className={btn}>
            Build a mix →
          </a>
        </div>
      </div>
      <Summary
        items={[
          ['Head', num(groups.reduce((n, r) => n + r.group.heads, 0))],
          ['As fed / day', num(daily) + ' kg'],
          [
            'Dry matter / day',
            num(groups.reduce((n, r) => n + r.dm * r.group.heads, 0)) + ' kg',
          ],
          ['Lots at risk', missing.length + ' / ' + stock.length],
        ]}
      />
      {idle.length > 0 && (
        <p className={warn}>
          Groups without allocations ·{' '}
          {idle.map((g) => g.group.name).join(', ')}.{' '}
          <a className={link} href="#feed-balance">
            Set demand →
          </a>
        </p>
      )}
      <Period data={data} commit={commit} />
      <div className={box}>
        <h3 className={title}>Group margins per day</h3>
        <p className={muted}>
          Assumes full supply. Only entered costs are included.
        </p>
        {groups.map((g) => {
          const m = margin(g, data);
          return (
            <div
              key={g.group.id}
              className="flex flex-wrap justify-between gap-2 border-t border-ink-100 pt-2 text-sm"
            >
              <b>
                {g.group.name} · {g.group.heads}
              </b>
              <span>
                {m.budget ? money(m.net, m.budget.currency) : m.problem}
              </span>
            </div>
          );
        })}
        <a className={link} href="#livestock-economics">
          Review budgets →
        </a>
      </div>
      <div className={box}>
        <h3 className={title}>Pending deliveries · {deliveries.length}</h3>
        {deliveries.slice(0, 4).map((d) => (
          <p className={muted} key={d.id}>
            {d.day < today ? 'Overdue · ' : ''}
            {d.day} · {data.lots.find((l) => l.id === d.lot)?.name} ·{' '}
            {num(d.kg)} kg
          </p>
        ))}
        <a className={link} href="#feed-planning-calendar">
          Plan or receive a load →
        </a>
      </div>
      <div className={actions}>
        <a className={btn} href="#feed-purchase-planner">
          Plan purchases →
        </a>
        <a className={btn} href="#livestock-production">
          Record production →
        </a>
        <a className={btn} href="#farm-feed-reports">
          Get feed reports →
        </a>
      </div>
      <Coverage outlook={outlook} />
    </>
  );
}
export function FeedPlanning({
  data,
  view,
  commit,
  revision,
}: { view: string; revision: number } & Props) {
  const props = { data, commit };
  if (view === 'feed-dashboard') return <Overview key={revision} {...props} />;
  if (
    !['feed-mix', 'feed-planning-calendar', 'livestock-economics'].includes(
      view,
    )
  )
    return null;
  const calendar = view === 'feed-planning-calendar';
  if (
    (!data.groups.length && !calendar) ||
    (!data.lots.length && view !== 'livestock-economics')
  )
    return (
      <div className={box}>
        <h3 className={title}>Start your plan</h3>
        <p>
          {calendar
            ? 'Create a lot first. Use zero opening weight for a new delivery.'
            : 'Choose an animal group and its feed lots to begin.'}
        </p>
        <div className={actions}>
          <a className={primary} href="#livestock">
            Add livestock →
          </a>
          <a className={btn} href="#feed-inventory">
            Add a lot →
          </a>
        </div>
      </div>
    );
  if (calendar) return <Calendar key={revision} {...props} />;
  if (view === 'feed-mix') return <Mixes key={revision} {...props} />;
  return <Economics key={revision} {...props} />;
}
