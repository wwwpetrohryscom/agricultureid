'use client';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import {
  type Plan,
  realDate,
  todayKey,
  replaceById,
} from '@/lib/library/planner';
import { currencies, money, num } from '@/lib/library/accounts';
import {
  type FeedLot,
  type Herd,
  type Feeding,
  type Allocation,
  animals,
  products,
  onHand,
  readFeeding,
  feedBalance,
  emptyFeeding,
  suitable,
  unitCosts,
} from '@/lib/library/feeding';
import { referenceValues } from '@/lib/feed-values';
import { id, primary, btn, panel, title, control } from './PlanForms';
import { Nutrition } from '@/components/feeds/Nutrition';

const grid =
  'mt-3 grid min-w-0 gap-3 text-sm font-semibold sm:grid-cols-2 lg:grid-cols-3 [&_label]:min-w-0';
const box = panel + ' mt-4 space-y-3 break-words';
const muted = 'text-sm leading-6 text-ink-600';
const actions = 'flex flex-wrap items-end gap-2';
const label = (s: string) =>
  s.replace(/-/g, ' ').replace(/^./, (x) => x.toUpperCase());

function input(form: HTMLFormElement, name: string) {
  return (form.elements.namedItem(name) as HTMLInputElement).value.trim();
}
function optional(form: HTMLFormElement, name: string) {
  return input(form, name) === '' ? null : Number(input(form, name));
}
function N({
  name,
  value,
  caption,
  min = 0,
  max = 1e9,
  step = 0.001,
  optional = false,
}: {
  name: string;
  value?: number | null;
  caption: string;
  min?: number;
  max?: number;
  step?: number;
  optional?: boolean;
}) {
  return (
    <label>
      {caption}
      <input
        className={control}
        name={name}
        type="number"
        inputMode={step === 1 ? 'numeric' : 'decimal'}
        min={min}
        max={max}
        step={step}
        defaultValue={value ?? ''}
        required={!optional}
      />
    </label>
  );
}
function Currency({ initial }: { initial?: string }) {
  return (
    <label>
      Currency
      <select
        name="currency"
        defaultValue={initial ?? 'USD'}
        className={control}
      >
        {currencies.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>
    </label>
  );
}
function Text({
  name,
  value,
  caption,
  required = false,
}: {
  name: string;
  value?: string;
  caption: string;
  required?: boolean;
}) {
  return (
    <label>
      {caption}
      <input
        name={name}
        maxLength={100}
        defaultValue={value}
        required={required}
        className={control}
      />
    </label>
  );
}
function Remove({ name, run }: { name: string; run: () => void }) {
  const [confirm, set] = useState(false);
  return confirm ? (
    <div className={actions}>
      <button
        className={btn + ' text-red-800'}
        onClick={() => {
          run();
          set(false);
        }}
      >
        Confirm removal
      </button>
      <button className={btn} onClick={() => set(false)}>
        Keep
      </button>
    </div>
  ) : (
    <button
      className={btn}
      aria-label={'Remove ' + name}
      onClick={() => set(true)}
    >
      Remove
    </button>
  );
}
function Summary({ items }: { items: [string, string][] }) {
  return (
    <dl className="my-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
      {items.map(([k, v]) => (
        <div key={k} className="min-w-0 rounded-lg bg-forest-50 p-3">
          <dt className="text-xs text-ink-600">{k}</dt>
          <dd className="mt-1 break-words font-bold text-forest-950">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
type Props = {
  view: string;
  plan: Plan;
  save: (p: Plan) => boolean;
  cropName: (s: string) => string;
};
export default function FeedDesk({ view, plan, save, cropName }: Props) {
  const data = plan.feeding ?? emptyFeeding(),
    { groups, lots, lines, days } = data;
  const balance = feedBalance(data);
  const [message, setMessage] = useState('');
  const [problem, setProblem] = useState('');
  const [editing, edit] = useState('');
  const [revision, reset] = useState(0);
  const [moving, move] = useState('');
  const [groupId, chooseGroup] = useState('');
  const selectedGroup = groups.find((g) => g.id === groupId) ?? groups[0];
  const [node, setNode] = useState(
    () =>
      products.find(
        (f) =>
          String(f.node) === new URLSearchParams(location.search).get('feed'),
      )?.node ?? 0,
  );
  const product = products.find((f) => f.node === node);
  const group = groups.find((g) => g.id === editing),
    lot = lots.find((l) => l.id === editing),
    line = lines.find((r) => r.id === editing);
  function begin(key = '', feed = 0, herd = '') {
    setMessage('');
    setProblem('');
    edit(key);
    setNode(feed);
    chooseGroup(herd);
    reset((n) => n + 1);
    move('');
    document.getElementById('feed-editor')?.scrollIntoView({ block: 'start' });
  }
  function commit(change: Partial<Feeding>, msg: string) {
    try {
      const feeding = readFeeding({ ...data, ...change }, realDate);
      if (save({ ...plan, feeding })) {
        begin();
        setMessage(msg);
        return;
      }
      setProblem('Could not save. Check the browser storage message above.');
    } catch (e) {
      setProblem(e instanceof Error ? e.message : 'Check the entered values.');
    }
    setMessage('');
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const key = editing || id();
    if (view === 'livestock') {
      const next: Herd = {
        id: key,
        name: input(f, 'name'),
        animal: input(f, 'animal'),
        breed: input(f, 'breed'),
        heads: Number(input(f, 'heads')),
        target: optional(f, 'target'),
      };
      commit({ groups: replaceById(groups, next) }, 'Livestock group saved.');
    } else if (view === 'feed-inventory') {
      const next: FeedLot = {
        id: key,
        name: input(f, 'name'),
        node,
        opening: Number(input(f, 'opening')),
        place: input(f, 'place'),
        dm: Number(input(f, 'dm')),
        protein: optional(f, 'protein'),
        currency: input(f, 'currency'),
        price: optional(f, 'price'),
        moves: lot?.moves ?? [],
      };
      commit({ lots: replaceById(lots, next) }, 'Feed lot saved.');
    } else if (selectedGroup) {
      const next: Allocation = {
        id: key,
        group: selectedGroup.id,
        lot: input(f, 'lot'),
        kg: Number(input(f, 'kg')),
      };
      commit({ lines: replaceById(lines, next) }, 'Daily allocation saved.');
    }
  }
  const buttons = (text: string) => (
    <div className={actions}>
      <button className={primary}>{text}</button>
      {editing && (
        <button type="button" onClick={() => begin()} className={btn}>
          Cancel edit
        </button>
      )}
    </div>
  );
  const eligible = lots.filter(
    (l) => selectedGroup && suitable(l, selectedGroup),
  );

  const notice = problem ? (
    <p className="mt-3 rounded-lg bg-amber-50 p-3 text-amber-950" role="alert">
      {problem}
    </p>
  ) : message ? (
    <p className="mt-3 text-sm font-semibold text-forest-800" role="status">
      {message}
    </p>
  ) : null;
  return (
    <div className="mt-4 min-w-0">
      <nav aria-label="Feed workflow" className={actions}>
        {[
          ['livestock', 'Livestock'],
          ['feed-inventory', 'Feed lots'],
          ['feed-balance', 'Balance'],
          ['feed-cost-calculator', 'Costs'],
        ].map(([k, s]) => (
          <a key={k} href={'#' + k} className={view === k ? primary : btn}>
            {s}
          </a>
        ))}
        <Link href="/feed-crops" className={btn}>
          Feed directory ↗
        </Link>
      </nav>
      <div id="feed-editor" className="scroll-mt-24">
        {notice}
      </div>
      {view === 'livestock' && (
        <>
          <form key={revision} onSubmit={submit} className={box}>
            <h3 className={title}>
              {group ? 'Edit group' : 'Add a livestock group'}
            </h3>
            <div className={grid}>
              <Text
                caption="Group name"
                name="name"
                value={group?.name}
                required
              />
              <label>
                Animal group
                <select
                  name="animal"
                  className={control}
                  defaultValue={group?.animal}
                >
                  {animals.map((s) => (
                    <option key={s} value={s}>
                      {label(s)}
                    </option>
                  ))}
                </select>
              </label>
              <Text
                name="breed"
                caption="Breed or stage (optional)"
                value={group?.breed}
              />
              <N
                name="heads"
                caption="Head count"
                min={1}
                max={10000000}
                step={1}
                value={group?.heads}
              />
              <N
                name="target"
                caption="Target kg DM / head / day (optional)"
                min={0.0001}
                max={10000}
                step={0.0001}
                optional
                value={group?.target}
              />
              {buttons('Save group')}
            </div>
            <p className={muted}>
              DM means dry matter. Use a target set with your nutritionist.
              Leave it blank if unknown.
            </p>
          </form>
          {groups.map((g) => (
            <article key={g.id} className={box}>
              <h3 className={title}>{g.name}</h3>
              <p>
                {label(g.animal)} · {num(g.heads)} head{' '}
                {g.breed && '· ' + g.breed}
              </p>
              <p>
                {g.target === null
                  ? 'No DM target'
                  : num(g.heads * g.target) + ' kg DM / day for this group'}
              </p>
              <div className={actions}>
                <button className={btn} onClick={() => begin(g.id)}>
                  Edit group
                </button>
                <Remove
                  name={g.name}
                  run={() =>
                    commit(
                      { groups: groups.filter((x) => x.id !== g.id) },
                      'Group removed.',
                    )
                  }
                />
                <Link className={btn} href={'/livestock/' + g.animal}>
                  Animal profile ↗
                </Link>
                {products.some((f) => f.animals.includes(g.animal)) && (
                  <Link className={btn} href={'/feed-crops?animal=' + g.animal}>
                    Explore feeds ↗
                  </Link>
                )}
              </div>
            </article>
          ))}
        </>
      )}
      {view === 'feed-inventory' && (
        <>
          <form className={box} key={revision} onSubmit={submit}>
            <h3 className={title}>{lot ? 'Edit lot' : 'Add a feed lot'}</h3>
            <div className={grid}>
              <label>
                Feed product
                <select
                  value={node}
                  className={control}
                  onChange={(e) => setNode(Number(e.target.value))}
                >
                  <option value={0}>Custom feed</option>
                  {[...products]
                    .sort((a, b) => a.crop.localeCompare(b.crop))
                    .map((f) => (
                      <option key={f.node} value={f.node}>
                        {cropName(f.crop)} · {f.form}
                      </option>
                    ))}
                </select>
              </label>
              <Text caption="Lot name" name="name" required value={lot?.name} />
              <Text
                caption="Store or source (optional)"
                name="place"
                value={lot?.place}
              />
              <N
                caption="Opening weight (kg as fed)"
                name="opening"
                value={lot?.opening}
              />
              <N
                caption="Price / tonne as fed (optional)"
                name="price"
                optional
                value={lot?.price}
                step={0.01}
              />
              <Currency initial={lot?.currency} />
            </div>
            {product && (
              <div className="max-w-xl">
                <Nutrition feed={product} compact />
                <p className={muted}>{product.check}</p>
                <button
                  type="button"
                  className={btn + ' mt-2'}
                  onClick={(e) => {
                    const f = e.currentTarget.form!,
                      ref = referenceValues[node];
                    for (const [name, value] of [
                      ['dm', ref?.dm],
                      ['protein', ref?.cp],
                    ] as const)
                      (f.elements.namedItem(name) as HTMLInputElement).value =
                        value == null ? '' : String(value);
                  }}
                >
                  Use reference values
                </button>
              </div>
            )}
            <div className={grid} key={node}>
              <N
                name="dm"
                caption="Dry matter (% as fed)"
                min={0.01}
                max={100}
                value={node === lot?.node ? lot?.dm : null}
              />
              <N
                name="protein"
                caption="Crude protein (% DM, optional)"
                max={100}
                optional
                value={node === lot?.node ? lot?.protein : null}
              />
              {buttons('Save feed lot')}
            </div>
            <p className={muted}>
              Use measured values when available. A reference is an estimate. A
              blank price is unknown. Enter zero only for an explicitly free
              lot.
            </p>
          </form>
          {balance.lots.map(({ lot: l, available, daily }) => {
            const f = products.find((p) => p.node === l.node);
            function change(moves: FeedLot['moves']) {
              commit(
                { lots: replaceById(lots, { ...l, moves }) },
                'Feed stock updated.',
              );
            }
            return (
              <article className={box} key={l.id}>
                <h3 className={title}>{l.name}</h3>
                <p className={muted}>
                  {f ? cropName(f.crop) + ' · ' + f.form : 'Custom feed'}{' '}
                  {l.place && '· ' + l.place}
                </p>
                <Summary
                  items={[
                    ['Available', num(available) + ' kg'],
                    ['Dry matter', num((available * l.dm) / 100) + ' kg'],
                    ['Planned / day', num(daily) + ' kg'],
                    [
                      'Stock value',
                      money(
                        l.price === null ? null : (available * l.price) / 1000,
                        l.currency,
                      ),
                    ],
                  ]}
                />
                <p className={muted}>
                  {num(l.dm)}% DM ·{' '}
                  {l.protein === null
                    ? 'Protein unknown'
                    : num(l.protein) + '% crude protein (DM)'}{' '}
                  ·{' '}
                  {l.price === null
                    ? 'Unpriced'
                    : money(l.price, l.currency) + ' / t'}
                </p>
                <div className={actions}>
                  <button
                    className={primary}
                    onClick={() => move(moving === l.id ? '' : l.id)}
                  >
                    Record movement
                  </button>
                  <button className={btn} onClick={() => begin(l.id, l.node)}>
                    Edit lot
                  </button>
                  <Remove
                    name={l.name}
                    run={() =>
                      commit(
                        { lots: lots.filter((x) => x.id !== l.id) },
                        'Lot and movement history removed.',
                      )
                    }
                  />
                </div>
                {moving === l.id && (
                  <form
                    className={grid}
                    onSubmit={(e) => {
                      e.preventDefault();
                      const form = e.currentTarget;
                      change([
                        ...l.moves,
                        {
                          id: id(),
                          day: input(form, 'day'),
                          kind: input(form, 'kind') === 'in' ? 'in' : 'out',
                          quantity: Number(input(form, 'quantity')),
                          note: input(form, 'note'),
                        },
                      ]);
                    }}
                  >
                    <label>
                      Movement
                      <select className={control} name="kind">
                        <option value="out">Used or lost</option>
                        <option value="in">Received</option>
                      </select>
                    </label>
                    <label>
                      Date
                      <input
                        className={control}
                        name="day"
                        type="date"
                        required
                        max={todayKey()}
                        defaultValue={todayKey()}
                      />
                    </label>
                    <N
                      name="quantity"
                      caption="Weight (kg as fed)"
                      min={0.001}
                    />
                    <Text name="note" caption="Note (optional)" />
                    <div className={actions}>
                      <button className={primary}>Save movement</button>
                    </div>
                  </form>
                )}
                {!!l.moves.length && (
                  <details>
                    <summary className="cursor-pointer">
                      Movement history ({l.moves.length})
                    </summary>
                    {[...l.moves]
                      .sort((a, b) => b.day.localeCompare(a.day))
                      .map((m) => (
                        <div
                          key={m.id}
                          className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t py-2 text-sm"
                        >
                          <span>
                            {m.day} · {m.kind === 'in' ? '+' : '−'}
                            {num(m.quantity)} kg · {m.note}
                          </span>
                          <Remove
                            name={'movement ' + m.day}
                            run={() =>
                              change(l.moves.filter((x) => x.id !== m.id))
                            }
                          />
                        </div>
                      ))}
                  </details>
                )}
              </article>
            );
          })}
        </>
      )}
      {view === 'feed-cost-calculator' && <CostForm lots={lots} />}
      {(view === 'feed-balance' || view === 'feed-cost-calculator') && (
        <>
          <form
            key={days}
            className={box}
            onSubmit={(e) => {
              e.preventDefault();
              commit(
                { days: Number(input(e.currentTarget, 'days')) },
                'Planning period saved.',
              );
            }}
          >
            <div className={actions}>
              <N
                caption="Planning period (days)"
                name="days"
                step={1}
                min={1}
                max={3650}
                value={days}
              />
              <button className={btn}>Update period</button>
            </div>
            <p className={muted}>
              Plans use today’s stock and fixed daily quantities. Record actual
              use in Feed Inventory. A plan never deducts feed or posts
              expenses.
            </p>
          </form>
          {(!groups.length || !lots.length) && (
            <div className={box}>
              <h3 className={title}>Start a feeding plan</h3>
              <p>
                Add a livestock group and at least one feed lot. No field is
                required.
              </p>
              <div className={actions}>
                {!groups.length && (
                  <a href="#livestock" className={btn}>
                    Add livestock →
                  </a>
                )}
                {!lots.length && (
                  <a href="#feed-inventory" className={btn}>
                    Add feed →
                  </a>
                )}
              </div>
            </div>
          )}
          {view === 'feed-balance' && groups.length > 0 && lots.length > 0 && (
            <form className={box} key={revision} onSubmit={submit}>
              <h3 className={title}>
                {line ? 'Edit daily allocation' : 'Plan daily use'}
              </h3>
              <p className={muted}>
                Only products linked to the selected species and your custom
                feeds appear here. These are planning records, not feeding
                recommendations. Confirm suitability and rates with a qualified
                nutritionist.
              </p>
              <div className={grid}>
                <label>
                  Livestock group
                  <select
                    className={control}
                    value={selectedGroup?.id}
                    onChange={(e) => chooseGroup(e.target.value)}
                  >
                    {groups.map((g) => (
                      <option value={g.id} key={g.id}>
                        {g.name}
                      </option>
                    ))}
                  </select>
                </label>
                {eligible.length ? (
                  <>
                    <label>
                      Feed lot
                      <select
                        key={selectedGroup?.id}
                        name="lot"
                        className={control}
                        defaultValue={line?.lot}
                      >
                        {eligible.map((l) => (
                          <option key={l.id} value={l.id}>
                            {l.name}
                          </option>
                        ))}
                      </select>
                    </label>
                    <N
                      caption="As-fed kg / head / day"
                      min={0.0001}
                      step={0.0001}
                      max={10000}
                      name="kg"
                      value={line?.kg}
                    />
                    {buttons('Save allocation')}
                  </>
                ) : (
                  <p>
                    No matching lots. Check the group or{' '}
                    <a href="#feed-inventory" className="underline">
                      add a feed lot
                    </a>
                    .
                  </p>
                )}
              </div>
            </form>
          )}
          {view === 'feed-balance' && balance.lots.length > 0 && (
            <section className={box}>
              <h3 className={title}>Stock coverage · {days} days</h3>
              <p className={muted}>
                Total demand across groups, in kilograms as fed. A surplus in
                one feed does not offset another product.
              </p>
              {balance.lots.map(
                ({ lot: l, available, daily, need, short, cover }) => (
                  <div key={l.id} className="border-t pt-3">
                    <h4 className="font-bold">
                      {l.name} ·{' '}
                      {cover === null
                        ? 'Unallocated'
                        : num(cover) + ' full days'}
                    </h4>
                    <Summary
                      items={[
                        ['On hand', num(available) + ' kg'],
                        ['Daily use', num(daily) + ' kg'],
                        ['Planned', num(need) + ' kg'],
                        [
                          short ? 'Shortfall' : 'Remaining',
                          num(short || available - need) + ' kg',
                        ],
                      ]}
                    />
                    {short > 0 && (
                      <p className="font-semibold text-amber-900">
                        Short by {num(short)} kg · {num((short * l.dm) / 100)}{' '}
                        kg DM{' '}
                        {l.price !== null
                          ? '· ' +
                            money((short * l.price) / 1000, l.currency) +
                            ' at recorded price'
                          : ''}
                      </p>
                    )}
                  </div>
                ),
              )}
            </section>
          )}
          {balance.groups.map(
            ({ group: g, lines: items, dm, cp, delta, costs, unpriced }) => (
              <article className={box} key={g.id}>
                <h3 className={title}>
                  {g.name} · {g.heads} head
                </h3>
                {!items.length ? (
                  <p>
                    No daily allocation.{' '}
                    <a href="#feed-balance" className="underline">
                      Plan feed use →
                    </a>
                  </p>
                ) : (
                  <>
                    <Summary
                      items={[
                        ['DM / head / day', num(dm) + ' kg'],
                        [
                          'Target / head',
                          g.target === null ? '—' : num(g.target) + ' kg',
                        ],
                        ['Group DM / day', num(g.heads * dm) + ' kg'],
                        [
                          'Protein / head / day',
                          cp === null ? 'Unknown' : num(cp) + ' kg',
                        ],
                      ]}
                    />
                    {delta !== null && (
                      <p>
                        {Math.abs(delta) < 1e-8
                          ? 'At your DM target'
                          : num(Math.abs(delta)) +
                            ' kg DM ' +
                            (delta < 0 ? 'below' : 'above') +
                            ' target per head each day'}
                      </p>
                    )}
                    {items.map((r) => (
                      <div
                        className="flex flex-wrap items-center justify-between gap-2 border-t pt-2"
                        key={r.id}
                      >
                        <p>
                          {lots.find((l) => l.id === r.lot)?.name} · {num(r.kg)}{' '}
                          kg/head/day
                        </p>
                        {view === 'feed-balance' && (
                          <div className={actions}>
                            <button
                              className={btn}
                              onClick={() => begin(r.id, 0, g.id)}
                            >
                              Edit allocation
                            </button>
                            <Remove
                              name="allocation"
                              run={() =>
                                commit(
                                  { lines: lines.filter((x) => x.id !== r.id) },
                                  'Allocation removed.',
                                )
                              }
                            />
                          </div>
                        )}
                      </div>
                    ))}
                    {!!unpriced && (
                      <p className="text-amber-900">
                        {unpriced} unpriced. Cost totals exclude these feeds.
                      </p>
                    )}
                    {[...costs].map(([code, n]) => (
                      <p
                        key={code}
                        className="rounded-lg bg-forest-50 p-3 text-sm"
                      >
                        {money(n, code)} / head / day ·{' '}
                        {money(n * g.heads, code)} / group / day ·{' '}
                        <strong>
                          {money(n * g.heads * days, code)} for {days} days
                        </strong>
                      </p>
                    ))}
                  </>
                )}
              </article>
            ),
          )}
          {view === 'feed-cost-calculator' && (
            <a href="#feed-balance" className={btn + ' mt-4'}>
              Manage daily allocations →
            </a>
          )}
        </>
      )}
    </div>
  );
}

function CostForm({ lots }: { lots: FeedLot[] }) {
  const [selected, select] = useState('');
  const lot = lots.find((l) => l.id === selected);
  const [result, set] = useState<[string, string][]>([]);
  return (
    <form
      className={box}
      onChange={() => set([])}
      onSubmit={(e) => {
        e.preventDefault();
        const f = e.currentTarget;
        const code = input(f, 'currency'),
          cost = Number(input(f, 'price')),
          dm = Number(input(f, 'dm')),
          cp = optional(f, 'protein'),
          kg = Number(input(f, 'weight'));
        const { tonne, perProtein } = unitCosts(cost, dm, cp);
        set([
          ['Lot cost', money((cost * kg) / 1000, code)],
          ['Dry weight', num((kg * dm) / 100) + ' kg'],
          ['Cost / t DM', money(tonne, code)],
          ['Cost / kg crude protein', money(perProtein, code)],
        ]);
      }}
    >
      <h3 className={title}>Price a feed lot</h3>
      <label>
        Load a lot
        <select
          className={control}
          value={selected}
          onChange={(e) => select(e.target.value)}
        >
          <option value="">Enter a quote</option>
          {lots.map((l) => (
            <option key={l.id} value={l.id}>
              {l.name}
            </option>
          ))}
        </select>
      </label>
      <div key={selected} className={grid}>
        <N
          name="price"
          caption="Delivered price / tonne as fed"
          value={lot?.price}
          step={0.01}
        />
        <Currency initial={lot?.currency} />
        <N
          name="dm"
          caption="Dry matter (% as fed)"
          value={lot?.dm}
          min={0.01}
          max={100}
        />
        <N
          name="protein"
          caption="Crude protein (% DM, optional)"
          value={lot?.protein}
          max={100}
          optional
        />
        <N
          name="weight"
          caption="Weight (kg as fed)"
          min={0.001}
          value={lot ? onHand(lot) || undefined : 1000}
        />
        <div className={actions}>
          <button className={primary}>Calculate cost</button>
        </div>
      </div>
      <div aria-live="polite">
        {result.length > 0 && <Summary items={result} />}
      </div>
      <p className={muted}>
        The quote is temporary. It does not change inventory. Cost per kg of
        crude protein divides feed cost by protein mass and excludes
        digestibility. Compare the same currency.
      </p>
    </form>
  );
}
