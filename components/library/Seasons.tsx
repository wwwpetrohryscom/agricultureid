'use client';
import { useEffect, useRef, useState } from 'react';
import { replaceById, type Plan, type Field } from '@/lib/library/planner';
import {
  missingDates,
  repeats,
  seasonOrder,
  type SeasonRecord,
} from '@/lib/library/rotation';
import { SeasonForm } from './SeasonForm';
import type { FarmProfile } from './Farm';
import { btn, control, primary, panel, title, id } from './PlanForms';
const hint = 'text-sm leading-6 text-ink-600';
const bar = 'flex flex-wrap items-center justify-between gap-2';
const link =
  'inline-flex min-h-11 items-center text-sm font-semibold text-forest-800 underline underline-offset-4';
type Props = {
  plan: Plan;
  profiles: FarmProfile[];
  field: Field;
  select: (id: string) => void;
  history: boolean;
  year: number;
  save: (plan: Plan) => boolean;
};
export function Seasons({
  plan,
  profiles,
  field,
  select,
  history,
  year,
  save,
}: Props) {
  const [first, setFirst] = useState(year - 1);
  const [selectedYear, setYear] = useState('');
  const [draft, setDraft] = useState<SeasonRecord>();
  const [deleting, setDeleting] = useState('');
  const [notice, setNotice] = useState('');
  const form = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (draft) form.current?.scrollIntoView({ block: 'nearest' });
  }, [draft]);
  const seasons = plan.seasons ?? [];
  const rows = seasons.filter((s) => s.field === field.id).sort(seasonOrder);
  const records = rows.filter((s) => s.status === 'recorded');
  const completed = plan.tasks
    .filter((t) => t.field === field.id && t.done)
    .sort((a, b) => b.day.localeCompare(a.day));
  const years = Array.from(
    new Set([
      ...records.map((r) => r.year),
      ...completed.map((t) => Number(t.day.slice(0, 4))),
    ]),
  ).sort((a, b) => b - a);
  const crops = profiles.filter((c) => c.path.startsWith('/crops/'));
  const dict = new Map(crops.map((p) => [p.path.slice(7), p]));
  const flags = repeats(rows, (c) =>
    dict.get(c)?.family?.split(' (')[0]?.trim(),
  );
  const name = (row: SeasonRecord) =>
    row.crop ? (dict.get(row.crop)?.title ?? row.crop) : 'Fallow';
  const reset = () => {
    setDraft(undefined);
    setDeleting('');
    setNotice('');
  };
  const begin = (y: number) => {
    reset();
    const taken = new Set(rows.filter((r) => r.year === y).map((r) => r.slot));
    const last = Math.max(0, ...taken);
    let slot = last < 12 ? last + 1 : 1;
    while (slot < 12 && taken.has(slot)) slot++;
    setDraft({
      id: '',
      year: y,
      field: field.id,
      slot,
      crop: history && field.crop ? field.crop : 'choose',
      status: history ? 'recorded' : 'planned',
      sow: '',
      harvest: '',
      yieldTonnes: null,
      notes: '',
    });
  };
  const go = (n: number) => setFirst(Math.max(1000, Math.min(n, 9995)));
  const shown = Array.from({ length: 5 }, (_, i) => first + i);
  const upcoming = rows.filter((s) => s.status === 'planned');
  const inView = rows.filter((r) => shown.includes(r.year));
  const recordedYear = years.includes(Number(selectedYear)) ? selectedYear : '';
  function renderRow(s: SeasonRecord) {
    const planned = s.status === 'planned';
    const label = name(s) + ' ' + s.year + ' #' + s.slot;
    const family = dict.get(s.crop)?.family;
    const missing = missingDates(s, plan.tasks);
    return (
      <article className={panel} key={s.id}>
        <div className={bar}>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-forest-700">
              {s.year} · {planned ? 'Planned' : 'Recorded'} · #{s.slot}
            </p>
            <h4 className={title + ' mt-1 break-words'}>{name(s)}</h4>
          </div>
          {s.yieldTonnes !== null && (
            <span className="rounded-lg bg-forest-50 px-3 py-2 font-semibold text-forest-900">
              {s.yieldTonnes.toLocaleString('en', {
                maximumSignificantDigits: 8,
              })}{' '}
              t/ha
            </span>
          )}
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-700">
          {family && <span>{family}</span>}
          {s.sow && (
            <span>
              Sown{planned ? ' (plan)' : ''} · <time>{s.sow}</time>
            </span>
          )}
          {s.harvest && (
            <span>
              Harvest · <time>{s.harvest}</time>
            </span>
          )}
          {flags.has(s.id) && (
            <span className="rounded-lg bg-amber-50 px-2 py-1 font-semibold text-amber-900">
              {flags.get(s.id)} as previous entry
            </span>
          )}
        </div>
        {s.notes && (
          <p className="mt-2 whitespace-pre-wrap break-words text-sm text-ink-700">
            {s.notes}
          </p>
        )}
        {s.tracked ? (
          <a className={btn + ' mt-3'} href="#harvest-tracker">
            Manage harvest lots →
          </a>
        ) : (
          !draft && (
            <div className="mt-3 flex flex-wrap gap-2 border-t border-ink-100 pt-3">
              {planned && (
                <button
                  className={primary}
                  onClick={() => {
                    reset();
                    setDraft({ ...s, status: 'recorded' });
                  }}
                >
                  Record results
                </button>
              )}
              {missing.length > 0 && (
                <button
                  className={btn}
                  onClick={() => {
                    const additions = missing.map((m) => ({
                      ...m,
                      id: id(),
                      field: field.id,
                      done: false,
                      label: (m.kind + ' · ' + name(s)).slice(0, 120),
                    }));
                    if (save({ ...plan, tasks: [...plan.tasks, ...additions] }))
                      setNotice(
                        'Copied ' +
                          additions.length +
                          ' date' +
                          (additions.length === 1 ? '' : 's') +
                          ' to My Farm Calendar. Edit copied tasks separately.',
                      );
                  }}
                >
                  Copy dates to calendar ({missing.length})
                </button>
              )}
              <button
                aria-label={'Edit ' + label}
                className={btn}
                onClick={() => {
                  reset();
                  setDraft(s);
                }}
              >
                Edit
              </button>
              <button
                aria-label={'Delete ' + label}
                className={btn + ' text-red-800'}
                onClick={() => {
                  reset();
                  setDeleting(s.id);
                }}
              >
                Delete
              </button>
            </div>
          )
        )}
        {planned && (s.sow || s.harvest) && (
          <p className={hint + ' mt-2'}>
            {missing.length
              ? 'Copies only dates without a matching task for this field and activity.'
              : 'Matching calendar tasks exist.'}{' '}
            Copied tasks are independent.
          </p>
        )}
        {deleting === s.id && (
          <div className="mt-3 rounded-xl bg-amber-50 p-3 text-sm">
            <p>Delete {label}? Calendar tasks will stay.</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                className={btn + ' text-red-800'}
                onClick={() => {
                  if (
                    save({
                      ...plan,
                      seasons: seasons.filter((r) => r.id !== s.id),
                    })
                  ) {
                    reset();
                    setNotice('Season deleted.');
                  }
                }}
              >
                Confirm delete
              </button>
              <button className={btn} onClick={reset}>
                Cancel
              </button>
            </div>
          </div>
        )}
      </article>
    );
  }
  return (
    <>
      <div className="mt-4 flex flex-wrap items-end gap-3">
        <label className="min-w-0 flex-1 basis-52 text-sm font-semibold">
          Field
          <select
            className={control}
            value={field.id}
            onChange={(e) => select(e.target.value)}
          >
            {plan.fields.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>
        </label>
        {history && (
          <label className="min-w-0 text-sm font-semibold">
            Year
            <select
              className={control}
              value={recordedYear}
              onChange={(e) => setYear(e.target.value)}
            >
              <option value="">All years</option>
              {years.map((y) => (
                <option key={y}>{y}</option>
              ))}
            </select>
          </label>
        )}
        {!draft && (
          <button
            className={primary}
            onClick={() =>
              begin(
                history
                  ? Number(recordedYear) || year
                  : Math.min(
                      9999,
                      Math.max(first, Math.min(year + 1, first + 4)),
                    ),
              )
            }
          >
            {history ? '+ Add record' : '+ Plan season'}
          </button>
        )}
      </div>
      <div className={bar + ' mt-2'}>
        <p className={hint}>
          {records.length} recorded · {upcoming.length} planned ·{' '}
          {completed.length} completed tasks
        </p>
        <a href={history ? '#rotation' : '#history'} className={link}>
          {history ? 'My Crop Rotation →' : 'My Field History →'}
        </a>
      </div>
      <div ref={form}>
        {draft && (
          <SeasonForm
            initial={draft}
            existing={!!draft.id}
            rows={rows}
            crops={crops}
            close={reset}
            save={(row) => {
              if (save({ ...plan, seasons: replaceById(seasons, row) })) {
                reset();
                if (history) setYear(String(row.year));
                else if (!shown.includes(row.year)) go(row.year - 1);
                setNotice(
                  row.status === 'recorded'
                    ? 'Season saved to My Field History.'
                    : 'Season saved to My Crop Rotation.',
                );
              }
            }}
          />
        )}
      </div>
      {notice && (
        <p className="my-3 rounded-xl bg-forest-50 p-3 text-sm" role="status">
          {notice}
        </p>
      )}
      {history ? (
        <div className="mt-3 space-y-5">
          {years.length === 0 && (
            <div className={panel}>
              <h3 className={title}>Start your field log</h3>
              <p className={hint + ' mt-2'}>
                Record a harvest or a fallow season. Checked tasks appear here
                automatically by task date. No yield is assumed.
              </p>
            </div>
          )}
          {years
            .filter((y) => !recordedYear || String(y) === recordedYear)
            .map((y) => {
              const jobs = completed.filter((t) => t.day.startsWith(y + '-'));
              return (
                <section
                  key={y}
                  aria-label={'History ' + y}
                  className="space-y-3"
                >
                  <h3 className={title + ' border-b border-forest-100 pb-2'}>
                    {y}
                  </h3>
                  {records.filter((r) => r.year === y).map(renderRow)}
                  {jobs.length > 0 && (
                    <div className={panel}>
                      <h4 className="font-semibold text-forest-900">
                        Completed tasks · {jobs.length}
                      </h4>
                      <ul className="mt-2 divide-y divide-ink-100">
                        {jobs.map((t) => (
                          <li key={t.id} className={bar + ' py-2 text-sm'}>
                            <span className="min-w-0 break-words">
                              ✓ {t.label}
                            </span>
                            <time dateTime={t.day}>{t.day}</time>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </section>
              );
            })}
        </div>
      ) : (
        <>
          <section className={panel + ' mt-3'} aria-label="Five-year rotation">
            <div className={bar}>
              <h3 className={title}>
                {first} – {first + 4}
              </h3>
              <div className="flex flex-wrap gap-1">
                <button
                  className={btn}
                  aria-label="Previous five years"
                  disabled={first === 1000}
                  onClick={() => go(first - 5)}
                >
                  ← 5
                </button>
                <button className={btn} onClick={() => go(year - 1)}>
                  This year
                </button>
                <button
                  className={btn}
                  aria-label="Next five years"
                  disabled={first === 9995}
                  onClick={() => go(first + 5)}
                >
                  5 →
                </button>
              </div>
            </div>
            <ol className="mt-3 grid gap-2 lg:grid-cols-5">
              {shown.map((y) => {
                const slots = rows.filter((s) => s.year === y);
                return (
                  <li
                    key={y}
                    className={
                      'flex min-w-0 flex-col gap-2 rounded-xl border p-3 ' +
                      (y === year
                        ? 'border-forest-600 bg-forest-50'
                        : 'border-ink-100')
                    }
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1 text-sm font-bold text-forest-950">
                      <span>{y}</span>
                      {year === y && <span className="text-xs">Current</span>}
                    </div>
                    {!slots.length && <p className={hint}>Unassigned</p>}
                    {slots.map((row) => (
                      <div
                        key={row.id}
                        className="min-w-0 break-words border-t border-forest-100 pt-2 text-sm"
                      >
                        <p className="font-semibold">{name(row)}</p>
                        <p className="mt-1 text-xs text-ink-600">
                          {row.status === 'planned' ? 'Planned' : 'Recorded'} ·
                          #{row.slot}
                        </p>
                        {flags.has(row.id) && (
                          <span className="mt-2 inline-block rounded-md bg-amber-100 px-1.5 py-1 text-xs font-semibold text-amber-900">
                            {flags.get(row.id)}
                          </span>
                        )}
                      </div>
                    ))}
                    {!draft && slots.length < 12 && (
                      <button
                        className={btn + ' mt-auto w-full'}
                        aria-label={'Plan a crop for ' + y}
                        onClick={() => begin(y)}
                      >
                        + Plan
                      </button>
                    )}
                  </li>
                );
              })}
            </ol>
            <p className={hint + ' mt-3'}>
              Harvest year sets the order, including winter crops. Amber labels
              flag a repeated crop or botanical family in adjacent entries
              within the same year or consecutive years. Fallow and missing
              years break the comparison. These are review prompts only.
            </p>
          </section>
          <div className="mt-4 space-y-3">{inView.map(renderRow)}</div>
          {upcoming.some((r) => !shown.includes(r.year)) && (
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
              Other planned years{' '}
              {Array.from(
                new Set(
                  upcoming
                    .filter((r) => !shown.includes(r.year))
                    .map((r) => r.year),
                ),
              ).map((y) => (
                <button className={btn} key={y} onClick={() => go(y - 1)}>
                  {y}
                </button>
              ))}
            </div>
          )}
        </>
      )}
      <div className={bar + ' mt-4'}>
        <a href="#calendar" className={link}>
          My Farm Calendar →
        </a>
        <a href="#backup" className={link}>
          Backup &amp; Restore →
        </a>
      </div>
    </>
  );
}
