'use client';
import { useEffect, useMemo, useState } from 'react';
import {
  availability,
  availabilityCsv,
  availabilityPath,
  initialWindow,
  monthDay,
  parseWindow,
  windowHash,
  type RequestWindow,
} from '@/lib/calendars/availability';
import { days, months } from '@/lib/calendars/timeline';
import { seasonExplorerPath } from '@/lib/calendars/overlap';
import type { HarvestRecord } from '@/lib/calendars/explorer';
import { SiteLink } from '@/components/navigation/SiteLink';

type Choice = {
  crop: string;
  name: string;
  countries: number;
  records: number;
};
const select =
  'block min-w-0 w-full rounded-lg border border-ink-300 bg-white p-2 text-base font-normal text-forest-950';
const button =
  'rounded-lg border border-forest-700 bg-white px-3 py-2 text-sm font-medium text-forest-800 hover:bg-olive-50';
const link = 'font-medium text-forest-800 underline underline-offset-4';
const presets = [
  { label: 'Wheat · Jul 24–30', request: initialWindow },
  {
    label: 'Tomato · January',
    request: { ...initialWindow, crop: 'tomato', from: '01-01', to: '01-31' },
  },
  {
    label: 'Watermelon · Dec 20–Jan 10',
    request: {
      ...initialWindow,
      crop: 'watermelon',
      from: '12-20',
      to: '01-10',
    },
  },
];

function DateFields({
  label,
  value,
  update,
}: {
  label: string;
  value: string;
  update: (date: string) => void;
}) {
  const month = Number(value.slice(0, 2)),
    day = Number(value.slice(3));
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1">{label}</legend>
      <div className="grid grid-cols-2 gap-1">
        <select
          className={select}
          aria-label={label + ' month'}
          value={month}
          onChange={(e) => update(monthDay(Number(e.target.value), day))}
        >
          {months.map((m, i) => (
            <option key={m} value={i + 1}>
              {m}
            </option>
          ))}
        </select>
        <select
          className={select}
          aria-label={label + ' day'}
          value={day}
          onChange={(e) => update(monthDay(month, Number(e.target.value)))}
        >
          {Array.from({ length: days[month - 1]! }, (_, i) => (
            <option key={i} value={i + 1}>
              {i + 1}
            </option>
          ))}
        </select>
      </div>
    </fieldset>
  );
}

export function HarvestAvailability({ choices }: { choices: Choice[] }) {
  const [query, setQuery] = useState<RequestWindow>(initialWindow);
  const [ready, setReady] = useState(false);
  const [warning, setWarning] = useState(false);
  const [share, setShare] = useState('');
  const [retry, setRetry] = useState(0);
  const [loaded, setLoaded] = useState<{
    key: string;
    rows?: HarvestRecord[];
  }>();
  const choice = choices.find((c) => c.crop === query.crop)!;
  const { crop, from, to, full, seasonal } = query;
  const month = Number(from.slice(0, 2));
  const whole = from === monthDay(month, 1) && to === monthDay(month, 31);
  useEffect(() => {
    function read() {
      const parsed = parseWindow(location.hash, choices);
      setQuery(parsed ?? initialWindow);
      setWarning(!parsed);
      setShare('');
      setReady(true);
    }
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, [choices]);
  function choose(change: Partial<RequestWindow>, reset = false) {
    const next = { ...query, ...change };
    history.replaceState(
      history.state,
      '',
      location.pathname + location.search + (reset ? '' : windowHash(next)),
    );
    setQuery(next);
    setWarning(false);
    setShare('');
  }
  useEffect(() => {
    if (!ready) return;
    const controller = new AbortController();
    fetch(seasonExplorerPath + '/records/' + crop + '.json', {
      signal: controller.signal,
    })
      .then(async (res) => {
        if (!res.ok) throw Error();
        const rows: HarvestRecord[] = await res.json();
        if (
          !Array.isArray(rows) ||
          rows.length !== choice.records ||
          !rows.every(
            (r) => r.crop === crop && r.id && r.code && r.country && r.place,
          )
        )
          throw Error();
        if (!controller.signal.aborted) setLoaded({ key: crop, rows });
      })
      .catch(() => {
        if (!controller.signal.aborted) setLoaded({ key: crop });
      });
    return () => controller.abort();
  }, [crop, ready, retry, choice.records]);
  const data = loaded?.key === crop ? loaded : undefined;
  const result = useMemo(
    () => (data?.rows ? availability(data.rows, query) : undefined),
    [data, query],
  );
  function download() {
    if (!result) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(
      new Blob(['\uFEFF', availabilityCsv(query, result)], {
        type: 'text/csv;charset=utf-8',
      }),
    );
    a.download =
      [
        crop,
        'harvest',
        from,
        to,
        full ? 'full' : 'any',
        seasonal ? 'seasonal' : 'all',
      ].join('-') + '.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  async function copy() {
    const address = location.origin + availabilityPath + windowHash(query);
    const previous = location.href;
    try {
      await navigator.clipboard.writeText(address);
      if (location.href === previous) setShare('Link copied');
    } catch {
      if (location.href === previous) setShare(address);
    }
  }
  return (
    <section
      id="availability"
      aria-label="Harvest date finder"
      className="mt-5 min-w-0"
    >
      <div className="rounded-card border border-ink-200 bg-olive-50 p-4 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm font-semibold text-forest-950">
            Try a period
          </span>
          {presets.map((p) => (
            <button
              type="button"
              className={button}
              key={p.label}
              onClick={() => choose(p.request)}
            >
              {p.label}
            </button>
          ))}
          <button
            type="button"
            className="ml-auto px-2 py-2 text-sm underline underline-offset-4"
            onClick={() => choose(initialWindow, true)}
          >
            Reset
          </button>
        </div>
        {warning && (
          <p role="alert" className="mb-3">
            This link contains an invalid crop or date. Showing wheat for July
            24–30.
          </p>
        )}
        <div className="grid min-w-0 gap-3 text-sm font-semibold text-forest-950 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <label className="min-w-0">
            Crop
            <select
              className={select + ' mt-1'}
              value={crop}
              onChange={(e) => choose({ crop: e.target.value })}
            >
              {choices.map((c) => (
                <option key={c.crop} value={c.crop}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label className="min-w-0">
            Whole month
            <select
              className={select + ' mt-1'}
              value={whole ? month : 0}
              onChange={(e) => {
                const m = Number(e.target.value);
                if (m) choose({ from: monthDay(m, 1), to: monthDay(m, 31) });
              }}
            >
              <option value="0" disabled>
                Custom dates
              </option>
              {months.map((m, i) => (
                <option key={m} value={i + 1}>
                  {m}
                </option>
              ))}
            </select>
          </label>
          <DateFields
            label="From"
            value={from}
            update={(from) => choose({ from })}
          />
          <DateFields
            label="Through"
            value={to}
            update={(to) => choose({ to })}
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm text-forest-950">
          <label className="flex items-center gap-2">
            <input
              className="h-4 w-4 shrink-0 accent-forest-800"
              type="checkbox"
              checked={full}
              onChange={(e) => choose({ full: e.target.checked })}
            />
            Require every day in one local record
          </label>
          <label className="flex items-center gap-2">
            <input
              className="h-4 w-4 shrink-0 accent-forest-800"
              type="checkbox"
              checked={seasonal}
              onChange={(e) => choose({ seasonal: e.target.checked })}
            />
            Hide full-year harvests
          </label>
        </div>
      </div>
      {!data ? (
        <p role="status" className="my-4">
          {ready
            ? 'Loading ' + choice.name + '…'
            : 'Choose a period or browse the examples below.'}
        </p>
      ) : !result ? (
        <div role="alert" className="my-4">
          Could not load {choice.name} records.{' '}
          <button
            className={button}
            type="button"
            onClick={() => {
              setLoaded(undefined);
              setRetry((v) => v + 1);
            }}
          >
            Retry
          </button>
        </div>
      ) : (
        <div key={windowHash(query)} data-result={crop} className="mt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div aria-live="polite" aria-atomic="true">
              <h2 className="font-serif text-2xl font-bold text-forest-950">
                {choice.name} · {result.period.begin}
                {from !== to && ' – ' + result.period.end}
                {to < from && ' (crosses New Year)'}
              </h2>
              <p className="mt-1 text-sm text-ink-700">
                <strong>
                  {result.groups.length} of {choice.countries}{' '}
                  {choice.countries === 1 ? 'country' : 'countries'}
                </strong>{' '}
                · {result.matches.length} of {choice.records}{' '}
                {choice.records === 1 ? 'record' : 'records'} · {result.length}{' '}
                {result.length === 1 ? 'day' : 'days'} requested
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={copy} className={button}>
                Copy link
              </button>
              <button
                type="button"
                disabled={!result.matches.length}
                onClick={download}
                className="rounded-lg bg-forest-800 px-3 py-2 text-sm font-medium text-white hover:bg-forest-950 disabled:opacity-50"
              >
                Download CSV
              </button>
            </div>
          </div>
          {share && (
            <p className="mt-2 break-all text-sm" role="status">
              {share}
            </p>
          )}
          <p className="mt-3 text-sm text-ink-700">
            Missing harvest dates in {result.missing}{' '}
            {result.missing === 1 ? 'record' : 'records'} · {result.annual}{' '}
            full-year {result.annual === 1 ? 'record' : 'records'}{' '}
            {seasonal ? 'hidden' : 'included'}. Usual field dates only. Market
            supply and current crop progress may differ.
          </p>
          {!result.groups.length ? (
            <p className="my-5 rounded-lg border border-ink-200 p-4">
              No matching harvest records. Try other dates or loosen the
              filters.
            </p>
          ) : (
            <div className="mt-4 rounded-card border border-ink-200 bg-white">
              <p className="rounded-t-card bg-forest-950 px-4 py-3 text-sm font-medium text-white">
                Days covered by the best single record · Open a country for
                local dates
              </p>
              {result.groups.map((g) => (
                <details
                  key={g.code}
                  data-country={g.code}
                  className="border-t border-ink-100"
                >
                  <summary className="cursor-pointer rounded-lg px-4 py-3 text-forest-950 hover:bg-olive-50">
                    <span className="inline-grid w-[88%] grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 align-middle md:w-[96%] md:grid-cols-[1.4fr_2fr_7rem_6rem]">
                      <strong>{g.name}</strong>
                      <span
                        aria-hidden="true"
                        className="col-span-2 row-start-2 h-2 overflow-hidden rounded-full bg-ink-100 md:col-span-1 md:col-start-2 md:row-start-1"
                      >
                        <span
                          className={
                            'block h-full rounded-full ' +
                            (g.best === result.length
                              ? 'bg-forest-700'
                              : 'bg-amber-500')
                          }
                          style={{
                            width: (100 * g.best) / result.length + '%',
                          }}
                        />
                      </span>
                      <span className="text-right text-sm tabular-nums">
                        {g.best} / {result.length}{' '}
                        {result.length === 1 ? 'day' : 'days'}
                      </span>
                      <span className="hidden text-right text-sm text-ink-700 md:inline">
                        {g.matches.length}{' '}
                        {g.matches.length === 1 ? 'record' : 'records'}
                      </span>
                    </span>
                  </summary>
                  <ul className="divide-y divide-ink-100 bg-olive-50 px-4 text-sm leading-6">
                    {g.matches.map(({ record: r, ranges, covered, annual }) => (
                      <li
                        key={r.id}
                        className="grid gap-x-4 py-3 md:grid-cols-2"
                      >
                        <div>
                          <SiteLink
                            href={'/crop-calendars/' + crop + '#' + r.id}
                            className={link}
                          >
                            {r.place}
                          </SiteLink>
                          <p>
                            {r.season} · {r.agency} · {r.vintage}
                          </p>
                        </div>
                        <div>
                          <p>
                            <strong>
                              {covered} {covered === 1 ? 'day' : 'days'} in
                              range
                            </strong>{' '}
                            · {ranges}
                          </p>
                          <p>
                            Harvest {r.harvest?.begin} – {r.harvest?.end}
                            {annual ? ' · Full year' : ''}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          )}
          <p className="mt-4 text-sm">
            <SiteLink className={link} href={'/crop-calendars/' + crop}>
              All {choice.name.toLowerCase()} calendar records →
            </SiteLink>
          </p>
        </div>
      )}
    </section>
  );
}
