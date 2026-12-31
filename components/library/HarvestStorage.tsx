'use client';
import { useState } from 'react';
import {
  type Lot,
  type Bin,
  type Move,
  kinds,
  netTonnes,
  weightSum,
  yearOf,
} from '@/lib/library/trade';
import { hectares, measured, num } from '@/lib/library/accounts';
import { replaceById } from '@/lib/library/planner';
import {
  type Desk,
  weight,
  amount,
  newest,
  Select,
  Input,
  fieldOptions,
  binOptions,
} from './TradeControls';
import { btn, control, primary, panel, title, id } from './PlanForms';
import { hint, line, note, Quantity } from './AccountForms';
import { RecordForm, RowActions, asText, ProfileSelect } from './RecordTools';
import { Figures } from './Budget';

function LotForm({
  d,
  row,
  cancel,
}: {
  d: Desk;
  row?: Lot;
  cancel: () => void;
}) {
  const { plan, t, today } = d;
  const [field, setField] = useState(
    row?.field || d.field || plan.fields[0]!.id,
  );
  const find = (k: string) => plan.fields.find((f) => f.id === k)!;
  const [crop, setCrop] = useState(row?.crop || find(field).crop);
  const [day, setDay] = useState(row?.day ?? today),
    [name, setName] = useState(row?.name ?? '');
  const [gross, setGross] = useState(asText(row?.gross)),
    [loss, setLoss] = useState(asText(row?.loss ?? 0));
  const [moisture, setMoisture] = useState(asText(row?.moisture)),
    [grade, setGrade] = useState(row?.grade ?? '');
  const [bin, setBin] = useState(row?.bin ?? '');
  const linked =
    row &&
    (t.sales.some((s) => s.lot === row.id) ||
      t.moves.some((m) => m.lot === row.id));
  const year = yearOf(day);
  const manual = (plan.seasons ?? []).filter(
    (s) => !s.tracked && s.field === field && s.status === 'recorded' && s.crop,
  );
  const history = measured(manual, plan.fields, plan.books ?? []).filter(
    (s) => s.tonnes > 0,
  );
  const net = netTonnes({ gross: amount(gross), loss: amount(loss) });
  const ha =
    plan.books?.find((b) => b.field === field && b.year === year)?.ha ??
    hectares(find(field));
  const tracked = t.lots.filter(
    (l) =>
      l.field === field &&
      l.crop === crop &&
      yearOf(l.day) === year &&
      l.id !== row?.id,
  );
  const aggregate = weightSum([...tracked.map(netTonnes), net]);
  const useHistory = manual.some((s) => s.crop === crop && s.year === year);
  return (
    <RecordForm
      heading={row ? 'Edit harvest' : 'New harvest'}
      submit="Save harvest"
      cancel={cancel}
      commit={() => {
        if (day > today) return 'Choose a harvest date up to today.';
        const lot = {
          id: row?.id ?? id(),
          name: name.trim(),
          field,
          crop,
          day,
          bin,
          gross: amount(gross),
          loss: amount(loss),
          moisture: moisture.trim() ? amount(moisture) : null,
          grade: grade.trim(),
        };
        const error = d.commit(
          { ...t, lots: replaceById(t.lots, lot) },
          'Harvest saved. Storage updated.',
        );
        if (error) return error;
        d.select(field);
        cancel();
      }}
    >
      <Select
        label="Harvest field"
        disabled={!!linked}
        value={field}
        change={(k) => {
          setField(k);
          setCrop(find(k).crop);
        }}
        options={fieldOptions(d)}
      />
      <Input
        label="Harvest date"
        date
        value={day}
        max={today}
        change={setDay}
      />
      {!row && !!history.length && (
        <div className={note}>
          <p className={hint}>
            Use a recorded harvest as the starting weight. Adjust for partial
            loads.
          </p>
          {history.map((s) => (
            <button
              type="button"
              className={btn + ' mr-2 mt-2'}
              key={s.id}
              onClick={() => {
                setCrop(s.crop);
                setDay(s.harvest || String(s.year) + '-01-01');
                setGross(String(Number(s.tonnes.toFixed(3))));
                setLoss('0');
                setName(
                  (d.crop(s.crop) + ' ' + s.year + ' #' + s.slot).slice(0, 80),
                );
              }}
            >
              {d.crop(s.crop)} · {s.year} #{s.slot} · {weight(s.tonnes)}
            </button>
          ))}
        </div>
      )}
      {linked ? (
        <p className={note}>
          Field and crop are locked while this lot has sales or movements.{' '}
          {d.crop(crop)}
        </p>
      ) : (
        <ProfileSelect
          profiles={d.profiles}
          kind="Crop"
          value={crop}
          change={setCrop}
        />
      )}
      <Input label="Lot name" value={name} change={setName} />
      <Quantity label="Gross weight (t)" value={gross} change={setGross} />
      <Quantity label="Harvest loss (t)" value={loss} change={setLoss} />
      <Quantity
        label="Moisture (%) · optional"
        value={moisture}
        change={setMoisture}
      />
      <Input
        label="Quality or grade · optional"
        value={grade}
        change={setGrade}
      />
      <Select
        label="Initial location"
        value={bin}
        change={setBin}
        options={binOptions(d)}
      />
      <p className={hint}>
        Use unassigned stock for direct sales or move it to storage later.
        Weights accept up to three decimals.
      </p>
      <div className={note} aria-live="polite">
        {net > 0
          ? 'Net harvest · ' +
            weight(net) +
            ' · ' +
            num(aggregate / ha) +
            ' t/ha across these lots'
          : 'Net harvest = gross weight minus harvest loss.'}
        <p className={hint}>
          Moisture is recorded separately.{' '}
          {useHistory
            ? 'Field History already has a manual record for this crop and year. Its yield stays unchanged.'
            : 'Net tonnes for this crop, field and calendar year update Field History automatically.'}
        </p>
      </div>
    </RecordForm>
  );
}
export function Harvest({ d }: { d: Desk }) {
  const [edit, setEdit] = useState<Lot | null>(),
    [year, setYear] = useState(''),
    [crop, setCrop] = useState('');
  const { plan, t, inventory } = d;
  if (!plan.fields.length)
    return (
      <section className={panel}>
        <h3 className={title}>Start with a field</h3>
        <a className={primary + ' mt-3'} href="#fields">
          Add a field →
        </a>
      </section>
    );
  const lots = t.lots
    .filter(
      (l) =>
        (!d.field || l.field === d.field) &&
        (!year || l.day.startsWith(year)) &&
        (!crop || l.crop === crop),
    )
    .sort(newest);
  const gross = weightSum(lots.map((l) => l.gross)),
    loss = weightSum(lots.map((l) => l.loss));
  const years = [...new Set(t.lots.map((l) => l.day.slice(0, 4)))]
    .sort()
    .reverse();
  const crops = [...new Set(t.lots.map((l) => l.crop))];
  const remainder = (k: string) =>
    weightSum(
      inventory.positions.filter((p) => p.lot.id === k).map((p) => p.tonnes),
    );
  return (
    <>
      <section className={panel}>
        <div className={line}>
          <h3 className={title}>Harvest lots · {lots.length}</h3>
          {edit === undefined && (
            <button
              className={primary}
              onClick={() => {
                d.notice('');
                setEdit(null);
              }}
            >
              + Add harvest
            </button>
          )}
        </div>
        {!!t.lots.length && (
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            <Select
              label="Field"
              value={d.field}
              change={d.select}
              options={[['', 'All fields'], ...fieldOptions(d)]}
            />
            <Select
              label="Harvest year"
              value={year}
              change={setYear}
              options={[
                ['', 'All years'],
                ...years.map((y): [string, string] => [y, y]),
              ]}
            />
            <Select
              label="Filter crop"
              value={crop}
              change={setCrop}
              options={[
                ['', 'All crops'],
                ...crops.map((c): [string, string] => [c, d.crop(c)]),
              ]}
            />
          </div>
        )}
        <Figures
          items={[
            ['Gross weight', weight(gross)],
            ['Harvest loss', weight(loss)],
            ['Net harvest', weight(weightSum(lots.map(netTonnes)))],
            [
              'Still in stock',
              weight(weightSum(lots.map((l) => remainder(l.id)))),
            ],
          ]}
        />
        <p className={hint + ' mt-2'}>
          Each lot adds its net weight to stock. Transfers, storage losses and
          sales update the remaining balance.
        </p>
      </section>
      {edit !== undefined && (
        <LotForm
          d={d}
          row={edit ?? undefined}
          cancel={() => {
            setEdit(undefined);
            setYear('');
            setCrop('');
          }}
        />
      )}
      {!lots.length && (
        <p className={hint}>
          No lots for this selection. Add a harvest or change the filters.
        </p>
      )}
      <div className="grid gap-3 md:grid-cols-2">
        {lots.map((l) => (
          <article key={l.id} className={panel}>
            <div className={line}>
              <h4 className={title}>{l.name}</h4>
              <strong>{weight(netTonnes(l))} net</strong>
            </div>
            <p className={hint}>
              {d.crop(l.crop)} · {d.name(l.field)} · {l.day}
            </p>
            <p className={hint}>
              {weight(l.gross)} gross · {weight(l.loss)} loss
              {l.moisture !== null
                ? ' · ' + num(l.moisture) + '% moisture'
                : ''}
              {l.grade ? ' · ' + l.grade : ''}
            </p>
            <p className="mt-2 text-sm font-semibold">
              Received at {d.place(l.bin)} · {weight(remainder(l.id))} left
            </p>
            {edit === undefined && (
              <div className={line + ' mt-3'}>
                <RowActions
                  name={l.name}
                  edit={() => setEdit(l)}
                  remove={() => {
                    d.commit(
                      { ...t, lots: t.lots.filter((a) => a.id !== l.id) },
                      'Harvest deleted.',
                    );
                  }}
                  warning="Remove linked grain tests, sales and movements first."
                />
                <a href="#grain-quality" className={btn}>
                  Grain quality →
                </a>
                <a href="#grain-storage" className={btn}>
                  View storage →
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
      <a href="#history" className={btn}>
        Field history →
      </a>
    </>
  );
}
function BinForm({
  d,
  row,
  cancel,
}: {
  d: Desk;
  row?: Bin;
  cancel: () => void;
}) {
  const [name, setName] = useState(row?.name ?? ''),
    [kind, setKind] = useState<Bin['kind']>(row?.kind ?? 'Silo'),
    [capacity, setCapacity] = useState(asText(row?.capacity));
  return (
    <RecordForm
      heading={row ? 'Edit location' : 'New storage location'}
      submit="Save location"
      cancel={cancel}
      commit={() => {
        const bin = {
          id: row?.id ?? id(),
          kind,
          capacity: amount(capacity),
          name: name.trim(),
        };
        const error = d.commit(
          { ...d.t, bins: replaceById(d.t.bins, bin) },
          'Storage location saved.',
        );
        if (error) return error;
        cancel();
      }}
    >
      <Input label="Location name" value={name} change={setName} />
      <label>
        Location type
        <select
          className={control}
          value={kind}
          onChange={(e) => setKind(e.target.value as Bin['kind'])}
        >
          {kinds.map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
      </label>
      <Quantity label="Capacity (t)" value={capacity} change={setCapacity} />
    </RecordForm>
  );
}
type Movement = { lot: string; from: string; loss: boolean; row?: Move };
function Transfer({
  d,
  edit,
  cancel,
}: {
  d: Desk;
  edit: Movement;
  cancel: () => void;
}) {
  const { lot, from, loss, row } = edit;
  const name = d.t.lots.find((l) => l.id === lot)!.name;
  const [day, setDay] = useState(row?.day ?? d.today),
    [to, setTo] = useState(row?.to ?? (from ? '' : (d.t.bins[0]?.id ?? '')));
  const [qty, setQty] = useState(asText(row?.quantity));
  return (
    <RecordForm
      heading={(loss ? 'Storage loss · ' : 'Transfer · ') + name}
      submit={loss ? 'Save loss' : 'Save transfer'}
      cancel={cancel}
      commit={() => {
        if (day > d.today) return 'Use a movement date up to today.';
        const move = {
          id: row?.id ?? id(),
          lot,
          day,
          quantity: amount(qty),
          from,
          to: loss ? '' : to,
          loss,
        };
        const error = d.commit(
          { ...d.t, moves: replaceById(d.t.moves, move) },
          loss ? 'Loss recorded.' : 'Transfer saved.',
        );
        if (error) return error;
        cancel();
      }}
    >
      <p className={note}>
        {d.place(from)} · {weight(d.inventory.at(lot, from))} on hand now.
        Earlier changes must leave enough for later sales.
      </p>
      <Input
        label="Movement date"
        date
        value={day}
        change={setDay}
        max={d.today}
      />
      <Quantity label="Weight (t)" value={qty} change={setQty} />
      {!loss && (
        <Select
          label="Destination"
          value={to}
          change={setTo}
          options={binOptions(d).filter(([k]) => k !== from)}
        />
      )}
    </RecordForm>
  );
}

export function Storage({ d }: { d: Desk }) {
  const { t, inventory } = d;
  const [bin, setBin] = useState<Bin | null>(),
    [move, setMove] = useState<Movement>();
  const busy = bin !== undefined || !!move;
  const capacity = weightSum(t.bins.map((b) => b.capacity));
  const stores = [
    ...t.bins,
    {
      id: '',
      name: 'Unassigned',
      kind: 'Awaiting allocation',
      capacity: 0,
    } as const,
  ];
  return (
    <>
      <section className={panel}>
        <div className={line}>
          <h3 className={title}>Stock on hand</h3>
          {!busy && (
            <button
              className={primary}
              onClick={() => {
                d.notice('');
                setBin(null);
              }}
            >
              + Add location
            </button>
          )}
        </div>
        <Figures
          items={[
            ['All stock', weight(inventory.total)],
            ['Unassigned', weight(inventory.used(''))],
            [
              'Free capacity',
              weight(
                weightSum(t.bins.map((b) => b.capacity - inventory.used(b.id))),
              ),
            ],
            [
              'Storage loss',
              weight(
                weightSum(t.moves.filter((m) => m.loss).map((m) => m.quantity)),
              ),
            ],
          ]}
        />
        <p className={hint + ' mt-2'}>
          {weight(capacity)} total capacity. Unassigned stock is outside
          storage. On each date, harvests enter first, then transfers and losses
          in entry order, then sales.
        </p>
        {!t.lots.length && (
          <a href="#harvest-tracker" className={btn + ' mt-3'}>
            Record your first harvest →
          </a>
        )}
      </section>
      {bin !== undefined && (
        <BinForm
          d={d}
          row={bin ?? undefined}
          cancel={() => setBin(undefined)}
        />
      )}
      {move && <Transfer d={d} edit={move} cancel={() => setMove(undefined)} />}
      <div className="grid items-start gap-3 lg:grid-cols-2">
        {stores.map((b) => {
          const used = inventory.used(b.id);
          if (!b.id && !used && t.bins.length) return null;
          return (
            <section className={panel} key={b.id}>
              <div className={line}>
                <h3 className={title}>{b.name}</h3>
                <span className={hint}>{b.kind}</span>
              </div>
              <p className="my-2 font-semibold">
                {weight(used)}
                {b.capacity > 0
                  ? ' / ' +
                    weight(b.capacity) +
                    ' · ' +
                    num((100 * used) / b.capacity) +
                    '% full'
                  : ''}
              </p>
              {!!b.capacity && (
                <>
                  <div className="mb-3 h-2 overflow-hidden rounded-full bg-ink-100">
                    <div
                      className={
                        'h-full rounded-full ' +
                        (used >= b.capacity * 0.9
                          ? 'bg-amber-500'
                          : 'bg-forest-700')
                      }
                      style={{ width: (used / b.capacity) * 100 + '%' }}
                    />
                  </div>
                  {!busy && (
                    <RowActions
                      name={b.name}
                      edit={() => setBin(b as Bin)}
                      remove={() => {
                        d.commit(
                          { ...t, bins: t.bins.filter((a) => a.id !== b.id) },
                          'Location deleted.',
                        );
                      }}
                    />
                  )}
                </>
              )}
              {inventory.positions
                .filter((p) => p.bin === b.id)
                .map(({ lot, tonnes }) => (
                  <div
                    key={lot.id}
                    className="mt-4 border-t border-ink-100 pt-3"
                  >
                    <div className={line}>
                      <strong>{lot.name}</strong>
                      <strong>{weight(tonnes)}</strong>
                    </div>
                    <p className={hint}>
                      {d.crop(lot.crop)} · {d.name(lot.field)} · {lot.day}
                      {lot.grade ? ' · ' + lot.grade : ''}
                    </p>
                    {!busy && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {!!t.bins.length && (
                          <button
                            className={btn}
                            onClick={() =>
                              setMove({ lot: lot.id, from: b.id, loss: false })
                            }
                          >
                            Transfer
                          </button>
                        )}
                        <button
                          className={btn}
                          onClick={() =>
                            setMove({ lot: lot.id, from: b.id, loss: true })
                          }
                        >
                          Record loss
                        </button>
                        <a
                          href="#crop-sales"
                          className={btn}
                          onClick={() => d.sell(lot.id, b.id)}
                        >
                          Sell →
                        </a>
                      </div>
                    )}
                  </div>
                ))}
            </section>
          );
        })}
      </div>
      {!!t.moves.length && (
        <section className={panel}>
          <h3 className={title}>Movement history</h3>
          {[...t.moves].sort(newest).map((m) => {
            const label =
              t.lots.find((l) => l.id === m.lot)!.name + ' · ' + m.day;
            return (
              <div
                key={m.id}
                className={line + ' mt-3 border-t border-ink-100 pt-3'}
              >
                <div>
                  <strong>
                    {label} · {weight(m.quantity)}
                  </strong>
                  <p className={hint}>
                    {d.place(m.from)} →{' '}
                    {m.loss ? 'Storage loss' : d.place(m.to)}
                  </p>
                </div>
                {!busy && (
                  <RowActions
                    name={label}
                    edit={() => setMove({ ...m, row: m })}
                    remove={() => {
                      d.commit(
                        { ...t, moves: t.moves.filter((r) => r.id !== m.id) },
                        'Movement removed.',
                      );
                    }}
                  />
                )}
              </div>
            );
          })}
        </section>
      )}
    </>
  );
}
