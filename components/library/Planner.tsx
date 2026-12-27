'use client';
import { HarvestYear } from './HarvestYear';
import { useContext, useEffect, useState, useRef } from 'react';
import {
  hectares,
  monthGrid,
  nextMonth,
  todayKey,
  removeField,
  replaceById,
  type Job,
  type Field,
  type Season,
} from '@/lib/library/planner';
import { Dashboard } from './Dashboard';
import { Business, isTool, type Tool } from './Business';
import { Seasons } from './Seasons';
import { CalendarExport } from './CalendarExport';
import { usePlan } from './usePlan';
import type { FarmProfile } from './Farm';
import {
  FieldForm,
  JobForm,
  primary,
  btn,
  control,
  title,
  panel,
} from './PlanForms';
const fmt = (n: number) =>
  n.toLocaleString('en', { maximumSignificantDigits: 7 });
const dateText = (key: string, short = false) =>
  new Date(key + 'T12:00:00Z').toLocaleDateString('en', {
    timeZone: 'UTC',
    month: short ? 'short' : 'long',
    year: 'numeric',
    day: short ? 'numeric' : undefined,
  });
const headline = 'font-serif text-2xl font-bold text-forest-950';
const bar = 'flex flex-wrap items-center justify-between gap-2';
const small = 'text-sm leading-6 text-ink-600';
const link = 'font-semibold text-forest-800 underline underline-offset-4';
function useToday() {
  const [today, setToday] = useState(() => todayKey());
  useEffect(() => {
    const update = () => setToday(todayKey());
    const timer = window.setInterval(update, 60000);
    window.addEventListener('focus', update);
    return () => {
      clearInterval(timer);
      window.removeEventListener('focus', update);
    };
  }, []);
  return today;
}
function Reference({ profile }: { profile: FarmProfile }) {
  const [rows, setRows] = useState<Season[]>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [selected, setSelected] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    setFailed(false);
    fetch('/my-agricultureid/seasons.json', {
      signal: controller.signal,
      referrerPolicy: 'no-referrer',
    })
      .then(async (r) => {
        if (!r.ok) throw Error();
        const data: Season[] = await r.json();
        if (!controller.signal.aborted)
          setRows(data.filter((s) => '/crops/' + s.crop === profile.path));
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [attempt, profile.path]);
  const row = selected !== '' ? rows?.[Number(selected)] : undefined;
  return (
    <div className="mt-4 rounded-xl bg-forest-50 p-4 text-sm">
      <div className={bar}>
        <h4 className="font-semibold text-forest-950">
          {profile.title} · usual season
        </h4>
        <a className={link} href={profile.calendar}>
          Full crop calendar →
        </a>
      </div>
      {failed ? (
        <button
          className={btn + ' mt-2'}
          onClick={() => setAttempt((a) => a + 1)}
        >
          Retry seasonal dates
        </button>
      ) : !rows ? (
        <p role="status">Loading seasonal dates…</p>
      ) : (
        <label className="mt-2 block">
          Region and season
          <select
            className={control}
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
          >
            <option value="">Choose a published record</option>
            {rows.map((r, i) => (
              <option key={i} value={i}>
                {r.place} · {r.sow || r.harvest} (#{i + 1})
              </option>
            ))}
          </select>
        </label>
      )}
      {row && (
        <div className="mt-3 space-y-1 break-words">
          <p className="font-semibold">{row.place}</p>
          <p>Sowing · {row.sow || 'No dates published'}</p>
          <p>Harvest · {row.harvest || 'No dates published'}</p>
          <p className={small}>{row.source}</p>
        </div>
      )}
      <p className="mt-2 text-xs leading-5 text-ink-600">
        These published windows are for reference. Set your own dates in the
        calendar.
      </p>
    </div>
  );
}
type Props = {
  view: Tool | 'fields' | 'calendar' | 'farm' | 'history' | 'rotation';
  profiles: FarmProfile[];
};
export function Planner({ view, profiles }: Props) {
  const { plan, ready, save, error, changed } = usePlan();
  const { fields, tasks } = plan;
  const today = useToday();
  const [month, setMonth] = useState(today.slice(0, 7));
  const [day, setDay] = useState('');
  const { requested, request } = useContext(HarvestYear);
  const [filter, setFilter] = useState(requested ?? '');
  useEffect(() => {
    if (requested && isTool(view)) {
      setFilter(requested);
      request?.('');
    }
  }, [requested, request, view]);
  const [openOnly, setOpenOnly] = useState(false);
  const [draft, setDraft] = useState<Job>();
  const [edit, setEdit] = useState<string>();
  const [deleting, setDeleting] = useState('');
  const [notice, setNotice] = useState('');
  const forms = useRef<HTMLDivElement>(null);
  const field = fields.find((f) => f.id === filter);
  const editing = fields.find((f) => f.id === edit);
  const sorted = [...tasks].sort(
    (a, b) => a.day.localeCompare(b.day) || a.label.localeCompare(b.label),
  );
  const pending = sorted.filter((t) => !t.done);
  const overdue = pending.filter((t) => t.day < today);
  const total = fields.reduce((n, f) => n + hectares(f), 0);
  const lookup = new Map(profiles.map((p) => [p.path, p]));
  const currentCrop = field ? lookup.get('/crops/' + field.crop) : undefined;
  const visible = sorted.filter(
    (t) => (!field || field.id === t.field) && (!openOnly || !t.done),
  );
  const monthly = visible.filter((t) => t.day.startsWith(month + '-'));
  const agenda = day ? monthly.filter((t) => t.day === day) : monthly;
  const byField = (f: Field) => pending.filter((t) => t.field === f.id);
  function reset() {
    setDraft(undefined);
    setEdit(undefined);
    setDeleting('');
  }
  useEffect(() => {
    setDraft(undefined);
    setEdit(undefined);
    setDeleting('');
    setNotice('');
  }, [view]);
  useEffect(() => {
    if (changed) {
      setDraft(undefined);
      setEdit(undefined);
      setDeleting('');
      setFilter('');
      setNotice(
        'Plan updated in another tab. Check the latest details before editing.',
      );
    }
  }, [changed]);
  useEffect(() => {
    if (draft || edit !== undefined || error)
      forms.current?.scrollIntoView({ block: 'nearest' });
  }, [draft, edit, error]);
  function jump(target: string) {
    setMonth(target.slice(0, 7));
    setDay(target);
    setOpenOnly(false);
    setNotice('');
  }
  function showMonth(m: string) {
    setMonth(m);
    setDay('');
    setNotice('');
  }
  function openCalendar(f: Field) {
    setFilter(f.id);
    showMonth((byField(f)[0]?.day ?? today).slice(0, 7));
    setOpenOnly(false);
    window.location.hash = 'calendar';
  }
  function newTask() {
    reset();
    setNotice('');
    setDraft({
      id: '',
      day: day || (month === today.slice(0, 7) ? today : month + '-01'),
      label: '',
      field: field?.id ?? '',
      kind: 'Sowing',
      done: false,
    });
  }
  function confirmDelete(type: 'field' | 'task', key: string, label: string) {
    const count =
      type === 'field' ? tasks.filter((t) => t.field === key).length : 0;
    const records =
      type === 'field'
        ? (plan.seasons?.filter((s) => s.field === key).length ?? 0)
        : 0;
    const accounts =
      type === 'field' ? plan.books?.filter((b) => b.field === key).length : 0;
    if (type === 'field' && plan.trade?.lots.some((l) => l.field === key))
      return (
        <a className={btn} href="#harvest-tracker">
          Remove harvest lots before deleting →
        </a>
      );
    return deleting !== key ? (
      <button
        type="button"
        className={btn + ' text-red-800'}
        aria-label={'Delete ' + label}
        onClick={() => {
          reset();
          setDeleting(key);
        }}
      >
        Delete
      </button>
    ) : (
      <div className="w-full rounded-xl bg-amber-50 p-3 text-sm text-ink-900">
        <p className="mb-2 break-words">
          Delete {label}?{' '}
          {type === 'field' && plan.tests?.some((t) => t.field === key) && (
            <strong>
              Linked soil tests will also be deleted. Save a backup first.{' '}
            </strong>
          )}
          {type === 'field' &&
            (plan.runs?.some((r) => r.field === key) ||
              plan.boundaries?.some((b) => b.field === key)) && (
              <strong>
                Any boundary will be deleted. Work and fuel records will remain
                without this field.{' '}
              </strong>
            )}
          {!!accounts && (
            <strong>
              Removing this field also deletes its seed, fertilizer, income and
              cost records for {accounts} budget year(s). Save a backup
              first.{' '}
            </strong>
          )}
          {records > 0 && (
            <strong>
              All {records} linked history and rotation entries will be deleted.
              Save a backup first.{' '}
            </strong>
          )}
          {count > 0 ? 'Linked tasks will move to General. ' : ''}This cannot be
          undone.
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            className="min-h-11 rounded-lg bg-red-800 px-3 font-semibold text-white"
            onClick={() => {
              const next =
                type === 'field'
                  ? removeField(plan, key)
                  : { ...plan, tasks: tasks.filter((t) => t.id !== key) };
              if (save(next)) {
                if (type === 'field' && filter === key) setFilter('');
                reset();
                setNotice(
                  type === 'field' ? 'Field deleted.' : 'Task deleted.',
                );
              }
            }}
          >
            Confirm delete
          </button>
          <button className={btn} onClick={() => setDeleting('')}>
            Cancel
          </button>
        </div>
      </div>
    );
  }
  const totals = (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {[
        [fields.length, 'Fields'],
        [fmt(total) + ' ha', 'Total area'],
        [pending.length, 'Open tasks'],
        [overdue.length, 'Overdue'],
      ].map(([n, name]) => (
        <div
          key={name}
          className={
            'min-w-0 rounded-xl p-3 ' +
            (name === 'Overdue' && overdue.length
              ? 'bg-amber-50 text-amber-900'
              : 'bg-forest-50 text-forest-900')
          }
        >
          <p className="break-words font-serif text-xl font-bold">{n}</p>
          <p className="text-sm">{name}</p>
        </div>
      ))}
    </div>
  );
  if (!ready)
    return (
      <p className={small + ' my-4'} role={error ? 'alert' : 'status'}>
        {error || 'Opening your plan…'}
      </p>
    );
  if (isTool(view))
    return (
      <>
        {error && (
          <p role="alert" className="my-3 rounded-xl bg-amber-50 p-3 text-sm">
            {error}
          </p>
        )}
        {notice && (
          <p role="status" className={small + ' mt-3'}>
            {notice}
          </p>
        )}
        <Business
          key={changed}
          view={view}
          profiles={profiles}
          plan={plan}
          save={save}
          field={field?.id ?? ''}
          select={setFilter}
          year={Number(today.slice(0, 4))}
        />
      </>
    );
  if (view === 'farm')
    return (
      <Dashboard
        key={changed}
        plan={plan}
        save={save}
        profiles={profiles}
        today={today}
        pending={pending}
        totals={totals}
        error={error}
      />
    );
  if (view === 'history' || view === 'rotation') {
    const active = field ?? fields[0];
    const history = view === 'history';
    return (
      <section
        className="mt-5 min-w-0"
        aria-label={history ? 'My Field History' : 'My Crop Rotation'}
      >
        <h2 className={headline}>
          {history ? 'My Field History' : 'My Crop Rotation'}
        </h2>
        <p className={small + ' mt-2'}>
          {history
            ? 'Review crops, actual yields and completed work for each field.'
            : 'Plan crops and fallow seasons by harvest year. Compare them with past records.'}
        </p>
        {error && (
          <p role="alert" className="my-3 rounded-xl bg-amber-50 p-3 text-sm">
            {error}
          </p>
        )}
        {notice && (
          <p role="status" className="my-3 rounded-xl bg-forest-50 p-3 text-sm">
            {notice}
          </p>
        )}
        {active ? (
          <Seasons
            key={view + ':' + active.id + ':' + changed}
            field={active}
            plan={plan}
            profiles={profiles}
            history={history}
            year={Number(today.slice(0, 4))}
            select={setFilter}
            save={save}
          />
        ) : (
          <div className={panel + ' mt-4'}>
            <h3 className={title}>Add your first field</h3>
            <p className={small + ' my-2'}>
              Give it a name and area, or restore a backup from another browser.
            </p>
            <div className="flex flex-wrap gap-2">
              <a className={primary} href="#fields">
                My Fields →
              </a>
              <a className={btn} href="#backup">
                Restore a backup →
              </a>
            </div>
          </div>
        )}
      </section>
    );
  }
  const fieldsView = view === 'fields';
  return (
    <section
      className="mt-5 min-w-0"
      aria-label={fieldsView ? 'My Fields' : 'My Farm Calendar'}
    >
      <div className={bar}>
        <h2 className={headline}>
          {fieldsView ? 'My Fields' : 'My Farm Calendar'}
        </h2>
        {edit === undefined &&
          !draft &&
          (fieldsView ? (
            <button
              className={primary}
              onClick={() => {
                reset();
                setEdit('');
                setNotice('');
              }}
            >
              + Add field
            </button>
          ) : (
            <button className={primary} onClick={newTask}>
              + Add task
            </button>
          ))}
      </div>
      <p className={small + ' mb-4 mt-2'}>
        {fieldsView
          ? 'Record each field once. Total area is shown in hectares.'
          : 'Plan work by date. Select a day to see its tasks or add one.'}{' '}
        Saved only in this browser.
      </p>
      <div ref={forms}>
        {notice && (
          <p
            role="status"
            className="my-3 rounded-xl bg-forest-50 p-3 text-sm text-forest-900"
          >
            {notice}
          </p>
        )}
        {error && (
          <p role="alert" className="my-3 rounded-xl bg-amber-50 p-3 text-sm">
            {error}
          </p>
        )}
        {fieldsView && edit !== undefined && (
          <FieldForm
            key={edit}
            existing={editing}
            profiles={profiles}
            others={fields}
            cancel={reset}
            save={(f, added) => {
              if (
                save({
                  ...plan,
                  fields: replaceById(fields, f),
                  tasks: [...tasks, ...added],
                })
              ) {
                reset();
                setNotice(
                  added.length
                    ? 'Field saved. Added ' +
                        added.length +
                        ' calendar ' +
                        (added.length === 1 ? 'task.' : 'tasks.')
                    : 'Field saved.',
                );
              }
            }}
          />
        )}
        {!fieldsView && draft && (
          <JobForm
            key={draft.id}
            initial={draft}
            fields={fields}
            cancel={reset}
            save={(t) => {
              if (save({ ...plan, tasks: replaceById(tasks, t) })) {
                reset();
                jump(t.day);
                if (field && t.field !== field.id) setFilter('');
                setNotice('Task saved.');
              }
            }}
          />
        )}
      </div>
      {fieldsView ? (
        <div className="mt-4 space-y-4">
          {totals}
          {!fields.length && edit === undefined && (
            <div className={panel}>
              <h3 className={title}>Start with one field</h3>
              <p className={small + ' mt-2'}>
                Give it a name and area. You can choose a crop and soil now or
                fill them in later.
              </p>
              <a
                className={link + ' mt-3 inline-flex min-h-11 items-center'}
                href="#calendar"
              >
                Plan a task without a field →
              </a>
            </div>
          )}
          <div className="grid gap-3 md:grid-cols-2">
            {fields.map((f) => {
              const crop = lookup.get('/crops/' + f.crop),
                soil = lookup.get('/soils/' + f.soil),
                next = byField(f)[0];
              return (
                <article key={f.id} className={panel + ' flex flex-col gap-3'}>
                  <div className={bar}>
                    <h3 className={title + ' min-w-0 break-words'}>{f.name}</h3>
                    <span className="break-words rounded-lg bg-forest-50 px-3 py-1 text-sm font-bold text-forest-800">
                      {fmt(f.area)} {f.unit}
                    </span>
                  </div>
                  <dl className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <dt className="text-ink-500">Crop</dt>
                      <dd className="mt-1">
                        {crop ? (
                          <a className={link} href={crop.path}>
                            {crop.title}
                          </a>
                        ) : (
                          'Unassigned'
                        )}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-ink-500">Soil</dt>
                      <dd className="mt-1">
                        {soil ? (
                          <a className={link} href={soil.path}>
                            {soil.title}
                          </a>
                        ) : (
                          'Unspecified'
                        )}
                      </dd>
                    </div>
                  </dl>
                  <p className={small + ' break-words'}>
                    {next
                      ? 'Next · ' +
                        dateText(next.day, true) +
                        ' · ' +
                        next.label
                      : 'No open tasks'}
                  </p>
                  {crop?.calendar && (
                    <a href={crop.calendar} className={link + ' text-sm'}>
                      {crop.title} calendar ↗
                    </a>
                  )}
                  {edit === undefined && (
                    <div className="mt-auto flex flex-wrap gap-2 border-t border-ink-100 pt-3">
                      <button
                        className={primary}
                        aria-label={'Calendar for ' + f.name}
                        onClick={() => openCalendar(f)}
                      >
                        Calendar →
                      </button>
                      <button
                        className={btn}
                        aria-label={'Edit ' + f.name}
                        onClick={() => {
                          reset();
                          setEdit(f.id);
                          setNotice('');
                        }}
                      >
                        Edit
                      </button>
                      {confirmDelete('field', f.id, f.name)}
                      <div className="flex w-full flex-wrap gap-x-4">
                        <a
                          className={
                            link + ' inline-flex min-h-11 items-center text-sm'
                          }
                          href="#history"
                          aria-label={'History for ' + f.name}
                          onClick={() => setFilter(f.id)}
                        >
                          History →
                        </a>
                        <a
                          className={
                            link + ' inline-flex min-h-11 items-center text-sm'
                          }
                          href="#rotation"
                          aria-label={'Rotation for ' + f.name}
                          onClick={() => setFilter(f.id)}
                        >
                          Rotation →
                        </a>
                        <a
                          className={
                            link + ' inline-flex min-h-11 items-center text-sm'
                          }
                          href="#fertilizer-plan"
                          aria-label={'Fertilizer plan for ' + f.name}
                          onClick={() => setFilter(f.id)}
                        >
                          Fertilizer →
                        </a>
                        <a
                          className={
                            link + ' inline-flex min-h-11 items-center text-sm'
                          }
                          href="#economics"
                          aria-label={'Budget for ' + f.name}
                          onClick={() => setFilter(f.id)}
                        >
                          Budget →
                        </a>
                        {(
                          [
                            ['harvest-tracker', 'Harvest'],
                            ['costs', 'Costs'],
                            ['budget-planner', 'Budget planner'],
                            ['analytics', 'Analytics'],
                            ['farm-map', 'Map'],
                            ['field-operations', 'Operations'],
                            ['seed-plan', 'Seed plan'],
                            ['soil-tests', 'Soil tests'],
                          ] as const
                        ).map(([tab, label]) => (
                          <a
                            key={tab}
                            href={'#' + tab}
                            aria-label={label + ' for ' + f.name}
                            className={
                              link +
                              ' inline-flex min-h-11 items-center text-sm'
                            }
                            onClick={() => setFilter(f.id)}
                          >
                            {label} →
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      ) : (
        <>
          <div className="mt-4 flex flex-wrap items-end gap-3 text-sm font-semibold">
            <label className="min-w-0 flex-1 basis-48">
              Filter by field
              <select
                className={control}
                value={field?.id ?? ''}
                onChange={(e) => {
                  setFilter(e.target.value);
                  setDay('');
                  setDeleting('');
                }}
              >
                <option value="">All fields and general tasks</option>
                {fields.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex min-h-12 items-center gap-2">
              <input
                className="h-5 w-5 accent-forest-800"
                type="checkbox"
                checked={openOnly}
                onChange={(e) => setOpenOnly(e.target.checked)}
              />
              Open tasks only
            </label>
            <a href="#fields" className={btn}>
              My Fields →
            </a>
            <CalendarExport
              tasks={visible}
              fields={fields}
              field={field}
              month={month}
              openOnly={openOnly}
            />
          </div>
          <div className="mt-4 grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
            <div className={panel + ' !px-2 sm:!px-4'}>
              <div className={bar}>
                <button
                  className={btn + ' min-w-11'}
                  aria-label="Previous month"
                  onClick={() => showMonth(nextMonth(month, -1))}
                >
                  ‹
                </button>
                <h3
                  aria-live="polite"
                  className="text-center font-serif text-lg font-bold text-forest-950"
                >
                  {dateText(month + '-01')}
                </h3>
                <button
                  className={btn + ' min-w-11'}
                  aria-label="Next month"
                  onClick={() => showMonth(nextMonth(month, 1))}
                >
                  ›
                </button>
              </div>
              <div className="mt-3 grid grid-cols-7 gap-0.5 text-center text-sm">
                {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((w) => (
                  <span
                    className="py-2 text-xs font-semibold text-ink-600"
                    key={w}
                  >
                    {w}
                  </span>
                ))}
                {monthGrid(month).map((d, i) => {
                  if (!d) return <span key={i} />;
                  const entries = monthly.filter((t) => t.day === d);
                  const hasPending = entries.some((t) => !t.done);
                  return (
                    <button
                      key={d}
                      aria-label={
                        dateText(d, true) + ' · ' + entries.length + ' tasks'
                      }
                      aria-current={d === today ? 'date' : undefined}
                      aria-pressed={day === d}
                      onClick={() => {
                        setDay(day === d ? '' : d);
                        setNotice('');
                        setDeleting('');
                      }}
                      className={
                        'flex min-h-12 flex-col items-center justify-center rounded-lg border font-semibold ' +
                        (d === day
                          ? 'border-forest-900 bg-forest-900 text-white'
                          : (d === today
                              ? 'border-forest-600 '
                              : 'border-transparent ') +
                            (entries.length
                              ? 'bg-forest-50 text-forest-900'
                              : 'text-ink-700 hover:bg-forest-50'))
                      }
                    >
                      {Number(d.slice(8))}
                      <span
                        className={
                          'mt-1 h-1.5 w-1.5 rounded-full ' +
                          (!entries.length
                            ? ''
                            : day === d
                              ? 'bg-white'
                              : hasPending
                                ? d < today
                                  ? 'bg-amber-600'
                                  : 'bg-forest-700'
                                : 'bg-ink-300')
                        }
                      />
                    </button>
                  );
                })}
              </div>
              <div className="mt-3 flex flex-wrap justify-between gap-2">
                <button className={btn} onClick={() => jump(today)}>
                  Today
                </button>
                <button className={btn} onClick={() => setDay('')}>
                  Whole month
                </button>
              </div>
              <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-ink-600">
                <span>
                  <span className="text-forest-700">●</span> Open
                </span>
                <span>
                  <span className="text-amber-600">●</span> Overdue
                </span>
                <span>
                  <span className="text-ink-400">●</span> Complete
                </span>
              </p>
            </div>
            <div className="min-w-0">
              <section className={panel} aria-label="Agenda">
                <div className={bar}>
                  <h3 className={title}>
                    {day ? dateText(day, true) : 'Month agenda'} ·{' '}
                    {agenda.length}
                  </h3>
                  {!draft && (
                    <button className={btn} onClick={newTask}>
                      {day ? 'Plan this day' : 'Plan a task'}
                    </button>
                  )}
                </div>
                {!agenda.length && (
                  <p className={small + ' mt-3'}>
                    No matching tasks {day ? 'on this date' : 'this month'}.
                  </p>
                )}
                <ul className="mt-2 divide-y divide-ink-100">
                  {agenda.map((t) => (
                    <li key={t.id} className="py-3">
                      <label className="flex min-h-11 items-start gap-3">
                        <input
                          type="checkbox"
                          className="mt-1 h-5 w-5 shrink-0 accent-forest-800"
                          checked={t.done}
                          disabled={!!draft}
                          aria-label={'Complete ' + t.label}
                          onChange={() => {
                            if (
                              save({
                                ...plan,
                                tasks: replaceById(tasks, {
                                  ...t,
                                  done: !t.done,
                                }),
                              })
                            ) {
                              setDeleting('');
                              setNotice(
                                t.done ? 'Task reopened.' : 'Task completed.',
                              );
                            }
                          }}
                        />
                        <span className="min-w-0 break-words">
                          <span
                            className={
                              'block font-semibold ' +
                              (t.done
                                ? 'text-ink-500 line-through'
                                : 'text-forest-950')
                            }
                          >
                            {t.label}
                          </span>
                          <span className={small}>
                            {fields.find((f) => f.id === t.field)?.name ??
                              'General'}
                            {t.label !== t.kind ? ' · ' + t.kind : ''}
                          </span>
                        </span>
                      </label>
                      <div className={bar + ' mt-1 text-sm'}>
                        <time
                          dateTime={t.day}
                          className={
                            !t.done && t.day < today
                              ? 'font-semibold text-amber-900'
                              : 'text-ink-700'
                          }
                        >
                          {dateText(t.day, true)}
                          {t.done
                            ? ' · Done'
                            : t.day < today
                              ? ' · Overdue'
                              : ''}
                        </time>
                        {!draft && (
                          <div className="flex flex-wrap gap-1">
                            <button
                              className={btn}
                              aria-label={'Edit ' + t.label}
                              onClick={() => {
                                reset();
                                setNotice('');
                                setDraft(t);
                              }}
                            >
                              Edit
                            </button>
                            {confirmDelete('task', t.id, t.label)}
                          </div>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
              {currentCrop?.calendar && (
                <Reference key={currentCrop.path} profile={currentCrop} />
              )}
              {field && currentCrop && !currentCrop.calendar && (
                <p className={small + ' mt-3'}>
                  No published seasonal calendar for {currentCrop.title}. You
                  can still add your own dates.
                </p>
              )}
            </div>
          </div>
          {visible.some((t) => !t.done && !t.day.startsWith(month + '-')) && (
            <div className={panel + ' mt-4'}>
              <h3 className={title}>Open tasks in other months</h3>
              <ul className="divide-y divide-ink-100">
                {visible
                  .filter((t) => !t.done && !t.day.startsWith(month + '-'))
                  .map((t) => (
                    <li key={t.id}>
                      <button
                        className={
                          bar + ' min-h-12 w-full py-2 text-left text-sm'
                        }
                        onClick={() => jump(t.day)}
                      >
                        <span className="min-w-0 break-words">
                          {t.label} ·{' '}
                          {fields.find((f) => f.id === t.field)?.name ||
                            'General'}
                        </span>
                        <span className={link}>{dateText(t.day, true)} →</span>
                      </button>
                    </li>
                  ))}
              </ul>
            </div>
          )}
        </>
      )}
    </section>
  );
}
