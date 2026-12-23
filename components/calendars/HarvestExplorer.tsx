'use client';
import { useEffect, useState } from 'react';
import {
  explorerPath,
  fullYear,
  initialSelection,
  recordsFor,
  type CalendarSelection,
  type HarvestRecord,
} from '@/lib/calendars/explorer';
import { seasonsCsv } from '@/lib/calendars/timeline';
import { Band } from './SeasonBand';

const select =
  'block mt-1 w-full min-w-0 max-w-full rounded-lg border border-ink-300 bg-white px-2 py-2 text-base font-normal text-forest-950';
const action =
  'rounded-md border border-forest-700 px-3 py-2 text-sm font-medium text-forest-800 hover:bg-olive-50';
const monthNames =
  'January February March April May June July August September October November December'.split(
    ' ',
  );
const step = 12;
type Load = { code: string; rows: HarvestRecord[]; failed?: boolean };
export function HarvestExplorer({
  countries,
}: {
  countries: { code: string; name: string }[];
}) {
  const [code, setCode] = useState('');
  const [data, setData] = useState<Load>();
  const [attempt, retry] = useState(0);
  const [filters, setFilters] = useState(initialSelection);
  const [limit, setLimit] = useState(step);
  const ready = !!code && data?.code === code && !data.failed;
  const rows = ready ? data.rows : [];
  const matches = recordsFor(rows, filters);
  const places = Array.from(new Set(rows.map((r) => r.place))).sort((a, b) =>
    a.localeCompare(b, 'en', { numeric: true }),
  );
  const crops = Array.from(new Map(rows.map((r) => [r.crop, r.name])));
  const count = new Set(matches.map((r) => r.crop)).size;
  const operation = filters.operation === 'sow' ? 'Planting' : 'Harvest';
  const annual = matches.filter((r) => fullYear(r[filters.operation])).length;
  const missing = rows.filter(
    (r) =>
      (!filters.crop || filters.crop === r.crop) &&
      (!filters.place || filters.place === r.place) &&
      !r[filters.operation],
  ).length;
  function update(values: Partial<CalendarSelection>) {
    setFilters((current) => ({ ...current, ...values }));
    setLimit(step);
  }
  function choose(next: string, sample?: number) {
    setCode(next);
    update(
      sample === undefined
        ? { crop: '', place: '' }
        : { ...initialSelection, month: sample },
    );
  }
  useEffect(() => {
    if (!code) return;
    const ctrl = new AbortController();
    fetch(explorerPath + '/records/' + code + '.json', { signal: ctrl.signal })
      .then(async (res) => {
        if (!res.ok) throw new Error('Calendar unavailable');
        const next: HarvestRecord[] = await res.json();
        if (
          !Array.isArray(next) ||
          !next.length ||
          !next.every((r) => r.code === code && r.id && r.crop)
        )
          throw new Error('Unexpected calendar');
        if (!ctrl.signal.aborted) setData({ code, rows: next });
      })
      .catch(() => {
        if (!ctrl.signal.aborted) setData({ code, rows: [], failed: true });
      });
    return () => ctrl.abort();
  }, [code, attempt]);
  function download() {
    const url = URL.createObjectURL(
      new Blob(['\uFEFF', seasonsCsv('', matches)], {
        type: 'text/csv;charset=utf-8',
      }),
    );
    const a = document.createElement('a');
    a.href = url;
    a.download =
      [code, filters.operation, monthNames[filters.month] ?? 'all-months'].join(
        '-',
      ) + '.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <div id="explorer" className="mt-6 [@media(scripting:none)]:hidden">
      <div className="rounded-card border border-olive-200 bg-olive-50/60 p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-2xl font-bold text-forest-950">
            Find a crop window
          </h2>
          <button
            type="button"
            className="text-sm font-semibold text-forest-800 underline underline-offset-4"
            onClick={() => {
              choose('');
              update(initialSelection);
            }}
          >
            Reset filters
          </button>
        </div>
        <div className="mt-4 grid min-w-0 gap-4 text-sm font-medium text-forest-950 md:grid-cols-3">
          <label className="min-w-0">
            Country
            <select
              value={code}
              onChange={(e) => choose(e.target.value)}
              className={select}
            >
              <option value="">Select a country</option>
              {countries.map((c) => (
                <option value={c.code} key={c.code}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label className="min-w-0">
            Month
            <select
              className={select}
              value={filters.month}
              onChange={(e) => update({ month: Number(e.target.value) })}
            >
              <option value={-1}>All months</option>
              {monthNames.map((m, i) => (
                <option value={i} key={m}>
                  {m}
                </option>
              ))}
            </select>
          </label>
          <label className="min-w-0">
            Activity
            <select
              className={select}
              value={filters.operation}
              onChange={(e) =>
                update({
                  operation: e.target.value === 'sow' ? 'sow' : 'harvest',
                })
              }
            >
              <option value="harvest">Harvest</option>
              <option value="sow">Planting or sowing</option>
            </select>
          </label>
        </div>
        {ready && (
          <div className="mt-4 grid min-w-0 gap-4 text-sm font-medium text-forest-950 md:grid-cols-2">
            <label className="min-w-0">
              Crop
              <select
                className={select}
                value={filters.crop}
                onChange={(e) => update({ crop: e.target.value })}
              >
                <option value="">All crops</option>
                {crops.map(([id, n]) => (
                  <option value={id} key={id}>
                    {n}
                  </option>
                ))}
              </select>
            </label>
            <label className="min-w-0">
              State or growing zone
              <select
                className={select}
                value={filters.place}
                onChange={(e) => update({ place: e.target.value })}
              >
                <option value="">All states and zones</option>
                {places.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
          </div>
        )}
        <label className="mt-4 flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            className="h-4 w-4 accent-forest-800"
            checked={filters.seasonalOnly}
            onChange={(e) => update({ seasonalOnly: e.target.checked })}
          />
          Hide full-year windows
        </label>
        {!code && (
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-olive-200 pt-4">
            <span className="text-sm text-ink-700">Try a harvest</span>
            {(
              [
                ['USA', 9, 'US · October'],
                ['EGY', 3, 'Egypt · April'],
                ['NPL', 11, 'Nepal · December'],
              ] as const
            ).map(([id, m, text]) => (
              <button
                type="button"
                key={id}
                className={action + ' bg-white'}
                onClick={() => choose(id, m)}
              >
                {text}
              </button>
            ))}
          </div>
        )}
      </div>
      <div
        role="status"
        aria-live="polite"
        className="mt-4 text-sm leading-6 text-ink-700"
      >
        {!code ? (
          'Choose a country to see crops and local dates.'
        ) : ready ? (
          <>
            <strong className="text-lg text-forest-950">
              {count} {count === 1 ? 'crop' : 'crops'} · {matches.length}{' '}
              {matches.length === 1 ? 'record' : 'records'}
            </strong>
            <p>
              {operation} · {monthNames[filters.month] ?? 'All months'} ·{' '}
              {rows[0]?.country}
            </p>
            {annual > 0 && (
              <p>
                Full-year entries included · {annual}. These do not identify a
                peak.
              </p>
            )}
            {missing > 0 && (
              <p>
                Excluded for missing {operation.toLowerCase()} dates · {missing}
              </p>
            )}
            {!matches.length && (
              <p>
                No matching dates. Try another month, remove a filter or switch
                activity.
              </p>
            )}
          </>
        ) : data?.code === code && data.failed ? (
          'The calendar could not be loaded.'
        ) : (
          'Loading calendar…'
        )}
      </div>
      {code && data?.code === code && data.failed && (
        <button
          type="button"
          className={action}
          onClick={() => {
            setData(undefined);
            retry((n) => n + 1);
          }}
        >
          Retry
        </button>
      )}
      {matches.length > 0 && (
        <>
          <button
            type="button"
            className="mt-3 rounded-lg bg-forest-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-forest-950"
            onClick={download}
          >
            Download matches (CSV)
          </button>
          <ul
            className="mt-4 grid gap-3 md:grid-cols-2"
            aria-label="Matching calendar records"
          >
            {matches.slice(0, limit).map((r) => (
              <li
                key={r.id}
                className="min-w-0 rounded-card border border-ink-200 p-4"
              >
                <h3 className="font-serif text-xl font-bold text-forest-950">
                  <a
                    href={'/crop-calendars/' + r.crop + '#' + r.id}
                    className="underline decoration-olive-400 underline-offset-4"
                  >
                    {r.name}
                  </a>
                </h3>
                <p className="mt-1 break-words text-sm text-ink-700">
                  {r.place}
                </p>
                {r.season &&
                  r.season.toLowerCase() !== r.name.toLowerCase() && (
                    <p className="mt-1 text-sm text-ink-700">{r.season}</p>
                  )}
                <div
                  className="mt-3 grid grid-cols-12 text-center text-xs"
                  aria-hidden="true"
                >
                  {monthNames.map((m, i) => (
                    <span
                      className={
                        filters.month === i
                          ? 'rounded bg-forest-800 py-1 text-white'
                          : 'py-1 text-ink-600'
                      }
                      key={m}
                    >
                      {m[0]}
                    </span>
                  ))}
                </div>
                <Band label={operation} window={r[filters.operation]} />
                <p className="mt-3 text-xs text-ink-600">
                  {r.agency} · {r.vintage}
                </p>
              </li>
            ))}
          </ul>
          {matches.length > limit && (
            <button
              type="button"
              className={action + ' mt-4'}
              onClick={() => setLimit((n) => n + step)}
            >
              Show more ({matches.length - limit} remaining)
            </button>
          )}
        </>
      )}
    </div>
  );
}
