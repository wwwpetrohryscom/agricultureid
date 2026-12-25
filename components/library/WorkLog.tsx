'use client';
import { useState } from 'react';
import {
  todayKey,
  replaceById,
  realDate,
  type Plan,
  hectares,
} from '@/lib/library/planner';
import { money, num, currencies } from '@/lib/library/accounts';
import { decimal } from '@/lib/comparison/nutrient-cost';
import {
  activities,
  activityTotals,
  byDay,
  costOf,
  equipment,
  fuels,
  isWork,
  serviceInfo,
  type Run,
  type Machine,
} from '@/lib/library/fieldwork';
import { id, primary, btn, control, title, panel } from './PlanForms';
import { line, hint, note, Quantity } from './AccountForms';
import { asText, RecordForm, RowActions, retry } from './RecordTools';
import { Figures } from './Budget';

type Props = { plan: Plan; save: (p: Plan) => boolean };
type Edit = { item: Run } | { add: Run['kind']; machine?: string };
function Pick<T extends string>({
  name,
  items,
  value,
  change,
}: {
  name: string;
  items: readonly T[];
  value: T;
  change: (n: T) => void;
}) {
  return (
    <label>
      {name}
      <select
        className={control}
        value={value}
        onChange={(e) => change(e.target.value as T)}
      >
        {items.map((v) => (
          <option key={v}>{v}</option>
        ))}
      </select>
    </label>
  );
}
const display = (n: number | null) => (n === null ? '—' : num(n));
function Costs({ groups }: { groups: [string, Map<string, number>][] }) {
  return (
    <>
      {groups.map(([name, group]) =>
        [...group].map(([c, total]) => (
          <div className={line + ' mt-2 text-sm'} key={name + c}>
            <span>{name}</span>
            <strong>{money(total, c)}</strong>
          </div>
        )),
      )}
    </>
  );
}
function MachineForm({
  plan,
  save,
  existing,
  close,
}: Props & { existing?: Machine; close: () => void }) {
  const [name, setName] = useState(existing?.name ?? ''),
    [kind, setKind] = useState<Machine['kind']>(existing?.kind ?? 'Tractor'),
    [meter, setMeter] = useState(String(existing?.meter ?? 0)),
    [interval, setInterval] = useState(asText(existing?.interval)),
    [fuel, setFuel] = useState<Machine['fuel']>(existing?.fuel ?? 'Diesel');
  function commit() {
    const m = decimal(meter),
      period = decimal(interval);
    if (
      !name.trim() ||
      m === null ||
      m > 1e8 ||
      (interval.trim() && (!period || period < 0.0001 || period > 1e8))
    )
      return 'Enter a name, a non-negative opening reading and a positive interval or leave the interval blank.';
    if (
      plan.machines?.some(
        (x) =>
          x.id !== existing?.id &&
          x.name.toLowerCase() === name.trim().toLowerCase(),
      )
    )
      return 'Use a distinct machine name or include its fleet number.';
    const item = {
      id: existing?.id ?? id(),
      name: name.trim(),
      kind,
      meter: m,
      interval: period,
      fuel,
    };
    if (!save({ ...plan, machines: replaceById(plan.machines ?? [], item) }))
      return retry;
    close();
  }
  return (
    <RecordForm
      heading={existing ? 'Edit machine' : 'Add a machine'}
      submit="Save machine"
      cancel={close}
      commit={commit}
    >
      <label>
        Machine name
        <input
          className={control}
          maxLength={90}
          placeholder="Tractor 01"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <Pick
        name="Equipment type"
        items={equipment}
        value={kind}
        change={setKind}
      />
      <Pick name="Default fuel" items={fuels} value={fuel} change={setFuel} />
      <Quantity label="Opening meter (h)" value={meter} change={setMeter} />
      <Quantity
        label="Service interval (h, optional)"
        value={interval}
        change={setInterval}
      />
      <p className={note}>
        Start with the meter reading before your first logged job. Recorded
        hours add to it. Service resets the interval at the end of the service
        day.
      </p>
    </RecordForm>
  );
}

function EntryForm({
  plan,
  save,
  edit,
  initialField = '',
  close,
  finish,
}: Props & {
  edit: Edit;
  initialField?: string;
  close: () => void;
  finish: (r: Run) => void;
}) {
  const existing = 'item' in edit ? edit.item : undefined;
  const initial = 'add' in edit ? edit.add : edit.item.kind;
  const work = isWork({ kind: initial }),
    service = initial === 'Service',
    purchase = initial === 'Purchase';
  const pick =
    existing?.field ??
    (purchase || service
      ? ''
      : initialField || (work ? (plan.fields[0]?.id ?? '') : ''));
  const first = plan.fields.find((f) => f.id === pick);
  const selected =
    existing?.machine ?? ('add' in edit ? edit.machine : '') ?? '';
  const [kind, setKind] = useState(initial),
    [day, setDay] = useState(existing?.day ?? todayKey()),
    [field, setField] = useState(pick),
    [machine, setMachine] = useState(selected);
  const [fuel, setFuel] = useState<Machine['fuel']>(
    existing?.fuel ??
      plan.machines?.find((m) => m.id === selected)?.fuel ??
      'Diesel',
  );
  const [area, setArea] = useState(
      existing
        ? asText(existing.ha)
        : first
          ? String(Number(hectares(first).toFixed(4)))
          : '',
    ),
    [duration, setDuration] = useState(asText(existing?.hours)),
    [volume, setVolume] = useState(asText(existing?.litres)),
    [unit, setUnit] = useState(asText(existing?.price)),
    [details, setDetails] = useState(existing?.note ?? '');
  const [currency, setCurrency] = useState(
    existing?.currency ??
      plan.runs?.at(-1)?.currency ??
      plan.books?.at(-1)?.currency ??
      'USD',
  );
  const ha = decimal(area),
    hours = decimal(duration),
    litres = decimal(volume),
    price = decimal(unit);
  const row: Run = {
    id: existing?.id ?? '',
    day,
    kind,
    field,
    machine,
    fuel,
    ha,
    hours,
    litres,
    price,
    currency,
    note: details.trim(),
  };
  const action = work
    ? 'operation'
    : service
      ? 'service'
      : purchase
        ? 'purchase'
        : 'fuel use';
  function commit() {
    if (!realDate(day) || day > todayKey())
      return 'Enter a valid date up to today. Use the calendar for planned work.';
    if (work && !field && (!existing || existing.field))
      return 'Choose a field.';
    if ((work || area.trim()) && (!ha || ha < 0.0001 || ha > 1e8))
      return 'Enter the area worked in hectares.';
    if (duration.trim() && (!hours || hours < 0.0001 || hours > 24))
      return 'Enter up to 24 positive hours per record or leave hours blank.';
    if (
      !service &&
      (!work || volume.trim() || unit.trim()) &&
      (!litres || litres < 0.0001 || litres > 1e8)
    )
      return 'Enter a positive number of litres. Leave both fuel and price blank for work without fuel.';
    if (
      unit.trim() &&
      (price === null || price > 1e9 || (costOf(row) ?? 0) > 1e12)
    )
      return 'Enter a valid non-negative cost or leave it blank.';
    if (service && !machine) return 'Choose a machine.';
    const item = { ...row, id: existing?.id ?? id() };
    if (!save({ ...plan, runs: replaceById(plan.runs ?? [], item) }))
      return retry;
    finish(item);
  }
  const showJob = work || (!purchase && !service);
  return (
    <RecordForm
      heading={(existing ? 'Edit ' : 'Log ') + action}
      submit={'Save ' + action}
      cancel={close}
      commit={commit}
    >
      <label>
        Date
        <input
          type="date"
          max={todayKey()}
          className={control}
          value={day}
          onChange={(e) => setDay(e.target.value)}
        />
      </label>
      {work && (
        <Pick
          name="Operation"
          items={activities}
          value={kind as (typeof activities)[number]}
          change={setKind}
        />
      )}
      {showJob && (
        <label>
          Field
          <select
            className={control}
            value={field}
            onChange={(e) => {
              const f = plan.fields.find((f) => f.id === e.target.value);
              setField(e.target.value);
              setArea(f ? String(Number(hectares(f).toFixed(4))) : '');
            }}
          >
            {(!work || existing?.field === '') && (
              <option value="">Unassigned</option>
            )}
            {plan.fields.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>
        </label>
      )}
      {!purchase && (
        <label>
          Machine
          <select
            className={control}
            value={machine}
            onChange={(e) => {
              setMachine(e.target.value);
              const m = plan.machines?.find((m) => m.id === e.target.value);
              if (m && !existing) setFuel(m.fuel);
            }}
          >
            {!service && <option value="">No machine</option>}
            {plan.machines?.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </label>
      )}
      {showJob && (
        <>
          <Quantity
            label={work ? 'Area worked (ha)' : 'Area worked (ha, optional)'}
            value={area}
            change={setArea}
          />
          <Quantity
            label="Hours (optional)"
            value={duration}
            change={setDuration}
          />
          <p className={hint + ' sm:col-span-2'}>
            Adjust area for a partial pass. With a machine selected, logged
            hours advance its meter.
          </p>
        </>
      )}
      {!service && (
        <>
          <Pick name="Fuel type" items={fuels} value={fuel} change={setFuel} />
          <Quantity
            label={
              purchase
                ? 'Litres bought'
                : work
                  ? 'Litres used (optional)'
                  : 'Litres used'
            }
            value={volume}
            change={setVolume}
          />
        </>
      )}
      <Quantity
        label={
          service ? 'Service cost (optional)' : 'Price per litre (optional)'
        }
        value={unit}
        change={setUnit}
      />
      <Pick
        name="Currency"
        items={currencies}
        value={currency}
        change={setCurrency}
      />
      <label className="sm:col-span-2">
        Note (optional)
        <input
          maxLength={180}
          className={control}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />
      </label>
      {(litres && litres > 0) || service ? (
        <div className={note} aria-live="polite">
          {price === null ? 'Cost unknown' : money(costOf(row), currency)}
          {litres && ha ? ' · ' + num(litres / ha) + ' L/ha' : ''}
          {litres && hours ? ' · ' + num(litres / hours) + ' L/h' : ''}
        </div>
      ) : null}
    </RecordForm>
  );
}
function EntryCard({
  row: r,
  plan,
  edit,
  remove,
}: {
  row: Run;
  plan: Plan;
  edit: () => void;
  remove: () => void;
}) {
  const m = plan.machines?.find((m) => m.id === r.machine),
    f = plan.fields.find((f) => f.id === r.field);
  const label = r.kind + ' · ' + r.day;
  return (
    <article className={panel + ' mt-3 break-words'}>
      <div className={line}>
        <h4 className="font-bold text-forest-950">{label}</h4>
        {r.price !== null && <strong>{money(costOf(r), r.currency)}</strong>}
      </div>
      <p className={hint}>
        {[
          f?.name ?? (isWork(r) ? 'Unassigned field' : ''),
          m?.name,
          r.ha ? num(r.ha) + ' ha' : '',
          r.hours ? num(r.hours) + ' h' : '',
        ]
          .filter(Boolean)
          .join(' · ')}
      </p>
      {r.litres !== null && (
        <p className="my-1 text-sm font-semibold">
          {num(r.litres)} L {r.fuel}
          {r.ha ? ' · ' + num(r.litres / r.ha) + ' L/ha' : ''}
          {r.hours ? ' · ' + num(r.litres / r.hours) + ' L/h' : ''}
          {r.price === null ? ' · Unpriced' : ''}
        </p>
      )}
      {r.note && <p className={hint}>{r.note}</p>}
      <div className={line + ' mt-2'}>
        <span className={hint}>
          {isWork(r)
            ? 'Field operation'
            : r.kind === 'Service'
              ? 'Maintenance'
              : 'Fuel record'}
        </span>
        <RowActions
          name={label}
          edit={edit}
          remove={remove}
          warning={
            isWork(r)
              ? 'This removes the operation, its fuel and its logged hours everywhere.'
              : 'This also updates any linked machine.'
          }
        />
      </div>
    </article>
  );
}

export function Fleet({ plan, save }: Props) {
  const [draft, setDraft] = useState<Machine | 'new'>(),
    [service, setService] = useState<Edit>(),
    [dueOnly, setDueOnly] = useState(false);
  const machines = plan.machines ?? [],
    runs = plan.runs ?? [];
  const fleet = machines.map((m) => ({ m, ...serviceInfo(m, runs) }));
  const due = fleet.filter((s) => s.due);
  if (draft)
    return (
      <MachineForm
        plan={plan}
        save={save}
        existing={draft === 'new' ? undefined : draft}
        close={() => {
          setDraft(undefined);
          setDueOnly(false);
        }}
      />
    );
  if (service)
    return (
      <EntryForm
        plan={plan}
        save={save}
        edit={service}
        close={() => setService(undefined)}
        finish={() => {
          setService(undefined);
          setDueOnly(false);
        }}
      />
    );
  return (
    <div className="mt-4">
      <div className={line}>
        <button className={primary} onClick={() => setDraft('new')}>
          + Add machine
        </button>
        <label className="flex min-h-11 items-center gap-2 text-sm">
          <input
            type="checkbox"
            className="h-5 w-5 accent-forest-800"
            checked={dueOnly}
            onChange={(e) => setDueOnly(e.target.checked)}
          />
          Service due ({due.length})
        </label>
      </div>
      <p className={hint + ' mt-2'}>
        Log hours once in{' '}
        <a className="underline" href="#field-operations">
          Field operations
        </a>{' '}
        or{' '}
        <a className="underline" href="#fuel-tracker">
          Fuel tracker
        </a>
        . Estimated meter = opening reading + logged hours. Service costs stay
        separate from field budgets.
      </p>
      {(!machines.length || (dueOnly && !due.length)) && (
        <p className={panel + ' mt-4'}>
          {machines.length
            ? 'No machines due for service.'
            : 'Add your first machine to track hours and maintenance.'}
        </p>
      )}
      <div className="mt-4 grid items-start gap-4 lg:grid-cols-2">
        {(dueOnly ? due : fleet).map(({ m, left, last, due, meter, hours }) => {
          const linked = runs.filter((r) => r.machine === m.id).sort(byDay);
          const totals = activityTotals(linked);
          return (
            <article key={m.id} className={panel + ' break-words'}>
              <div className={line}>
                <h3 className={title}>{m.name}</h3>
                <span className={hint}>
                  {m.kind} · {m.fuel}
                </span>
              </div>
              <Figures
                items={[
                  ['Meter', num(meter) + ' h'],
                  ['Logged', num(hours) + ' h'],
                  ['Fuel used', num(totals.used) + ' L'],
                  ['L/h', display(totals.perHour)],
                ]}
              />
              <div
                className={
                  'my-3 rounded-xl p-3 text-sm ' +
                  (due
                    ? 'bg-amber-50 text-amber-950'
                    : 'bg-forest-50 text-forest-900')
                }
              >
                <strong>
                  {left === null
                    ? 'No service interval'
                    : due
                      ? 'Service due' +
                        (left ? ' · ' + num(-left) + ' h overdue' : '')
                      : 'Service in ' + num(left) + ' h'}
                </strong>
                <p>
                  {last ? 'Last service · ' + last.day : 'No service logged'}
                  {m.interval ? ' · Every ' + num(m.interval) + ' h' : ''}
                </p>
              </div>
              <Costs
                groups={[
                  ['Service costs', totals.service],
                  ['Fuel used', totals.costs],
                ]}
              />
              <div className={line + ' mt-3'}>
                <button
                  className={btn}
                  aria-label={'Log service for ' + m.name}
                  onClick={() => setService({ add: 'Service', machine: m.id })}
                >
                  Log service
                </button>
                {!linked.length ? (
                  <RowActions
                    name={m.name}
                    edit={() => setDraft(m)}
                    remove={() =>
                      save({
                        ...plan,
                        machines: machines.filter((v) => v.id !== m.id),
                      })
                    }
                  />
                ) : (
                  <button
                    className={btn}
                    aria-label={'Edit ' + m.name}
                    onClick={() => setDraft(m)}
                  >
                    Edit
                  </button>
                )}
              </div>
              {!!linked.length && (
                <details className="mt-3">
                  <summary className="cursor-pointer py-3 font-semibold">
                    Activity history ({linked.length})
                  </summary>
                  <p className={hint}>
                    Remove or reassign all linked records before deleting this
                    machine.
                  </p>
                  {linked.map((r) => (
                    <EntryCard
                      key={r.id}
                      plan={plan}
                      row={r}
                      edit={() => setService({ item: r })}
                      remove={() =>
                        save({
                          ...plan,
                          runs: runs.filter((x) => x.id !== r.id),
                        })
                      }
                    />
                  ))}
                </details>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
export function Log({
  plan,
  save,
  fuelView,
  initialField,
}: Props & { fuelView: boolean; initialField: string }) {
  const [draft, setDraft] = useState<Edit>(),
    [field, setField] = useState(fuelView ? '' : initialField),
    [machine, setMachine] = useState(''),
    [month, setMonth] = useState(''),
    [kind, setKind] = useState(''),
    [notice, setNotice] = useState('');
  const source = (plan.runs ?? []).filter((r) =>
    fuelView ? r.litres !== null : isWork(r),
  );
  const filtered = source
    .filter(
      (r) =>
        (!field || r.field === field) &&
        (!machine || r.machine === machine) &&
        r.day.startsWith(month) &&
        (!kind || (fuelView ? r.fuel : r.kind) === kind),
    )
    .sort(byDay);
  const stats = activityTotals(filtered);
  function clear() {
    setField('');
    setMachine('');
    setMonth('');
    setKind('');
  }
  if (draft)
    return (
      <EntryForm
        plan={plan}
        save={save}
        edit={draft}
        initialField={field}
        close={() => setDraft(undefined)}
        finish={(r) => {
          if (
            !filtered.some((x) => x.id === r.id) ||
            (field && field !== r.field) ||
            (machine && machine !== r.machine) ||
            !r.day.startsWith(month) ||
            (kind && kind !== (fuelView ? r.fuel : r.kind))
          )
            clear();
          setNotice(
            r.kind +
              ' saved.' +
              (fuelView && !r.litres
                ? ' The operation remains in Field operations.'
                : ''),
          );
          setDraft(undefined);
        }}
      />
    );
  return (
    <div className="mt-4">
      <div className={line}>
        {fuelView ? (
          <div className="flex flex-wrap gap-2">
            <button
              className={primary}
              onClick={() => setDraft({ add: 'Fuel use' })}
            >
              + Log fuel use
            </button>
            <button
              className={btn}
              onClick={() => setDraft({ add: 'Purchase' })}
            >
              + Log purchase
            </button>
          </div>
        ) : plan.fields.length ? (
          <button
            className={primary}
            onClick={() => setDraft({ add: 'Tillage' })}
          >
            + Log operation
          </button>
        ) : (
          <a className={primary} href="#fields">
            Add a field first →
          </a>
        )}
        <a href="#machinery" className={btn}>
          My Machinery →
        </a>
      </div>
      {notice && (
        <p role="status" className={hint + ' mt-2'}>
          {notice}
        </p>
      )}
      <section className={panel + ' mt-4'} aria-label="Activity totals">
        <div className="grid gap-3 text-sm font-semibold sm:grid-cols-2 lg:grid-cols-4 [&_label]:min-w-0">
          <label>
            Field
            <select
              className={control}
              value={field}
              onChange={(e) => setField(e.target.value)}
            >
              <option value="">All fields</option>
              {plan.fields.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Machine
            <select
              className={control}
              value={machine}
              onChange={(e) => setMachine(e.target.value)}
            >
              <option value="">All machines</option>
              {plan.machines?.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            {fuelView ? 'Fuel type' : 'Operation'}
            <select
              className={control}
              value={kind}
              onChange={(e) => setKind(e.target.value)}
            >
              <option value="">All types</option>
              {(fuelView ? fuels : activities).map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </label>
          <label>
            Month
            <input
              type="month"
              placeholder="YYYY-MM"
              className={control}
              value={month}
              onChange={(e) => setMonth(e.target.value)}
            />
          </label>
        </div>
        <div className={line + ' mt-3'}>
          <h3 className={title}>
            {filtered.length} {filtered.length === 1 ? 'record' : 'records'}
          </h3>
          {!!(field || machine || month || kind) && (
            <button className={btn} onClick={clear}>
              Clear filters
            </button>
          )}
        </div>
        <Figures
          items={[
            fuelView
              ? ['Purchased', num(stats.bought) + ' L']
              : ['Area worked', num(stats.ha) + ' ha'],
            ['Fuel used', num(stats.used) + ' L'],
            ['L/ha', display(stats.perHa)],
            fuelView
              ? ['L/h', display(stats.perHour)]
              : ['Hours', num(stats.hours)],
          ]}
        />
        <Costs
          groups={[
            ['Purchases', stats.purchases],
            ['Fuel used', stats.costs],
          ]}
        />
        <p className={hint + ' mt-3'}>
          {fuelView
            ? 'Purchases are farm-wide. Field or machine filters show use only. '
            : 'Each pass counts towards area worked. '}
          Rates use only entries with both litres and area or hours.{' '}
          {stats.unknown
            ? stats.unknown + ' unpriced records excluded from costs. '
            : ''}
          Record costs separately in{' '}
          <a className="underline" href="#economics">
            My Farm Economics
          </a>{' '}
          if needed. Avoid counting both purchases and usage.
        </p>
      </section>
      {!filtered.length ? (
        <p className={hint + ' mt-4'}>
          {source.length
            ? 'No matching records. Try clearing filters.'
            : fuelView
              ? 'Add fuel use here or log litres during field work.'
              : 'Your completed field work will appear here.'}
        </p>
      ) : (
        <div className="grid items-start gap-x-4 md:grid-cols-2">
          {filtered.map((r) => (
            <EntryCard
              key={r.id}
              row={r}
              plan={plan}
              edit={() => setDraft({ item: r })}
              remove={() => {
                if (
                  save({
                    ...plan,
                    runs: plan.runs?.filter((x) => x.id !== r.id),
                  })
                )
                  setNotice('Record deleted.');
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
