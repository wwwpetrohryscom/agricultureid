'use client';
import { useEffect, useState } from 'react';
import {
  seasonExplorerPath,
  sharedDates,
  overlapRanges,
} from '@/lib/calendars/overlap';
import { months, seasonsCsv } from '@/lib/calendars/timeline';
import type { HarvestRecord as Row } from '@/lib/calendars/explorer';
import { Band } from './SeasonBand';

type Choice = {
  crop: string;
  name: string;
  countries: number;
  records: number;
};
type Selection = { crop: string; a?: string; b?: string };
type Loaded = { rows: Row[]; left: Row; right?: Row; invalid: boolean };
const select =
  'block w-full min-w-0 max-w-full mt-1 rounded-lg border border-ink-300 bg-white p-2 pr-8 text-ellipsis text-base font-normal text-forest-950';
const button =
  'rounded-lg border border-forest-700 bg-white px-3 py-2 text-sm font-medium text-forest-800 hover:bg-olive-50';
const examples = [
  {
    crop: 'okra',
    a: 'fao-okra-npl-npl002',
    b: 'fao-okra-jor-jor001',
    caption: 'Okra · Nepal & Jordan',
  },
  {
    crop: 'avocado',
    a: 'fao-avocado-chl-chl003',
    b: 'fao-avocado-tls-tls003',
    caption: 'Avocado · Chile & Timor-Leste',
  },
  {
    crop: 'rye',
    a: 'fao-rye-egy-egy001',
    b: 'fao-rye-chl-chl003',
    caption: 'Rye · Egypt & Chile',
  },
];
function Metric({
  left,
  right,
  operation,
}: {
  left: Row;
  right: Row;
  operation: 'sow' | 'harvest';
}) {
  const a = left[operation],
    b = right[operation],
    result = sharedDates(a, b);
  return (
    <div className="min-w-0 rounded-lg bg-white p-4">
      <h3 className="text-sm font-semibold text-ink-700">
        {operation === 'sow' ? 'Planting' : 'Harvest'} overlap
      </h3>
      <p className="mt-1 font-serif text-3xl font-bold text-forest-950">
        {result
          ? result.count + (result.count === 1 ? ' day' : ' days')
          : 'Unknown'}
      </p>
      <p className="mt-1 text-sm">
        {!result
          ? 'A date range is missing.'
          : result.count === 0
            ? 'No dates in common'
            : overlapRanges(a, b)?.join(' and ')}
      </p>
      {result?.annual && (
        <p className="mt-1 text-xs text-ink-700">
          Includes a full-year window. No peak can be inferred.
        </p>
      )}
    </div>
  );
}
// Keep the season visible first when several rows share a long zone name.
function optionLabel(r: Row) {
  const season = r.season?.match(/season [0-9]+$/i)?.[0];
  if (season) return season + ' · ' + r.place;
  return r.season && r.season.toLowerCase() !== r.name.toLowerCase()
    ? r.place + ' · ' + r.season
    : r.place;
}
function RecordCard({
  rows,
  side,
  record,
  onSelect,
}: {
  rows: Row[];
  side: string;
  record: Row;
  onSelect: (r: Row) => void;
}) {
  const countries = Array.from(new Map(rows.map((r) => [r.code, r.country])));
  const local = rows.filter((r) => r.code === record.code);
  return (
    <fieldset className="min-w-0 rounded-card border border-ink-200 bg-white p-4">
      <legend className="px-1 text-sm font-semibold text-forest-800">
        {side}
      </legend>
      <label className="block min-w-0 text-sm font-medium">
        Country
        <select
          className={select}
          value={record.code}
          onChange={(e) =>
            onSelect(rows.find((r) => r.code === e.target.value)!)
          }
        >
          {countries.map(([k, n]) => (
            <option key={k} value={k}>
              {n}
            </option>
          ))}
        </select>
      </label>
      <label className="mt-3 block min-w-0 text-sm font-medium">
        State or zone and season
        <select
          className={select}
          value={record.id}
          onChange={(e) =>
            onSelect(local.find((r) => r.id === e.target.value)!)
          }
        >
          {local.map((r) => (
            <option key={r.id} value={r.id}>
              {optionLabel(r)}
            </option>
          ))}
        </select>
      </label>
      <p className="mt-3 break-words text-sm text-ink-700">
        {record.place}
        {record.season ? ' · ' + record.season : ''}
      </p>
      <div
        aria-hidden="true"
        className="mt-4 grid grid-cols-12 text-center text-xs"
      >
        {months.map((m) => (
          <span key={m}>{m[0]}</span>
        ))}
      </div>
      <Band label="Planting" window={record.sow} />
      <Band label="Harvest" window={record.harvest} />
      <p className="mt-4 text-xs leading-5 text-ink-700">
        {record.agency} · {record.vintage} ·{' '}
        <a
          className="text-forest-800 underline underline-offset-2"
          href={'/crop-calendars/' + record.crop + '#' + record.id}
        >
          Source row
        </a>
      </p>
    </fieldset>
  );
}

export function CropComparisonExplorer({ choices }: { choices: Choice[] }) {
  const [request, setRequest] = useState<Selection>({ crop: '' });
  const [loaded, setLoaded] = useState<Loaded>();
  const [error, setError] = useState('');
  const [share, setShare] = useState('');
  const active = choices.find((c) => c.crop === request.crop);
  function choose(next: Selection) {
    setShare('');
    setError('');
    setLoaded(undefined);
    setRequest({ ...next });
  }
  useEffect(() => {
    function read() {
      const params = new URLSearchParams(location.hash.slice(1));
      const crop = params.get('crop') ?? '';
      if (!crop) return;
      if (!choices.some((c) => c.crop === crop)) {
        choose({ crop: '' });
        setError('This crop is unavailable. Select a crop below.');
        return;
      }
      choose({
        crop,
        a: params.get('a') ?? undefined,
        b: params.get('b') ?? undefined,
      });
    }
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, [choices]);
  useEffect(() => {
    if (!active) return;
    const controller = new AbortController();
    fetch(seasonExplorerPath + '/records/' + active.crop + '.json', {
      signal: controller.signal,
    })
      .then(async (res) => {
        if (!res.ok) throw Error();
        const rows: Row[] = await res.json();
        if (
          !Array.isArray(rows) ||
          rows.length !== active.records ||
          !rows.every((r) => r.id && r.code && r.crop === active.crop)
        )
          throw Error();
        const left = rows.find((r) => r.id === request.a) ?? rows[0]!;
        const right =
          rows.find((r) => r.id === request.b) ??
          rows.find((r) => r.code !== left.code) ??
          rows.find((r) => r.id !== left.id);
        const invalid = !!(
          (request.a && left.id !== request.a) ||
          (request.b && right?.id !== request.b)
        );
        if (!controller.signal.aborted)
          setLoaded({ left, right, rows, invalid });
      })
      .catch(() => {
        if (!controller.signal.aborted)
          setError(
            'Could not load this crop. Check your connection and try again.',
          );
      });
    return () => controller.abort();
  }, [active, request]);
  function change(side: 'left' | 'right', row: Row) {
    if (!loaded) return;
    setLoaded({ ...loaded, [side]: row, invalid: false });
    setShare('');
  }
  const { left, right, rows } = loaded ?? {};
  const distinct = right && left && left.id !== right.id;
  function download() {
    if (!left || !right || !distinct) return;
    const extra = (['sow', 'harvest'] as const).map(
      (key) => sharedDates(left[key], right[key])?.count ?? 'Unknown',
    );
    const csv = seasonsCsv('', [left, right])
      .split('\r\n')
      .map(
        (line, i) =>
          line +
          ',' +
          (i === 0
            ? 'Shared planting days,Shared harvest days'
            : extra.join(',')),
      )
      .join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(
      new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }),
    );
    a.download =
      [left.crop, left.code, right.code, 'seasons'].join('-') + '.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  async function copy() {
    if (!left || !right) return;
    const url =
      location.origin +
      seasonExplorerPath +
      '#' +
      new URLSearchParams({ crop: left.crop, a: left.id, b: right.id });
    try {
      await navigator.clipboard.writeText(url);
      setShare('Link copied');
    } catch {
      setShare(url);
    }
  }
  return (
    <section
      id="comparison"
      aria-label="Compare crop seasons"
      className="mt-6 min-w-0 rounded-card border border-olive-200 bg-olive-50/60 p-4 text-forest-950 sm:p-6 [@media(scripting:none)]:hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-serif text-2xl font-bold">Choose a crop</h2>
        <button
          type="button"
          className="text-sm font-semibold underline underline-offset-4"
          onClick={() => {
            choose({ crop: '' });
            if (location.hash)
              history.replaceState(
                history.state,
                '',
                location.pathname + location.search,
              );
          }}
        >
          Reset
        </button>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-4">
        <select
          aria-label="Crop"
          className={select + ' md:w-80'}
          value={request.crop}
          onChange={(e) => choose({ crop: e.target.value })}
        >
          <option value="">Select a crop</option>
          {choices.map((c) => (
            <option key={c.crop} value={c.crop}>
              {c.name} · {c.countries}{' '}
              {c.countries === 1 ? 'country' : 'countries'}
            </option>
          ))}
        </select>
        {active && (
          <p className="text-sm">
            {active.records} {active.records === 1 ? 'record' : 'records'} ·{' '}
            {active.countries === 1
              ? 'One country available'
              : active.countries + ' countries'}
          </p>
        )}
      </div>
      {!request.crop && (
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-olive-200 pt-4">
          <span className="text-sm">Try a comparison</span>
          {examples.map((e) => (
            <button
              type="button"
              className={button}
              key={e.crop}
              onClick={() => choose(e)}
            >
              {e.caption}
            </button>
          ))}
        </div>
      )}
      {error && (
        <div className="mt-4" role="alert">
          {error}{' '}
          {active && (
            <button
              type="button"
              className={button}
              onClick={() => choose(request)}
            >
              Retry
            </button>
          )}
        </div>
      )}
      {active && !loaded && !error && (
        <p role="status" className="mt-4">
          Loading calendar…
        </p>
      )}
      {loaded?.invalid && (
        <p role="alert" className="mt-4">
          A linked record is unavailable. Showing available examples instead.
        </p>
      )}
      {rows && left && (
        <>
          <div className="mt-5 grid min-w-0 gap-4 md:grid-cols-2">
            <RecordCard
              side="First record"
              record={left}
              rows={rows}
              onSelect={(r) => change('left', r)}
            />
            {right && (
              <RecordCard
                side="Second record"
                record={right}
                rows={rows}
                onSelect={(r) => change('right', r)}
              />
            )}
          </div>
          <div className="mt-4" role="status" aria-live="polite">
            {!right ? (
              <p>
                Only one record is available for this crop.{' '}
                <a className="underline" href={'/crop-calendars/' + left.crop}>
                  View the calendar
                </a>
                .
              </p>
            ) : !distinct ? (
              <p>
                Choose a different country, zone or season for the second
                record.
              </p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                <Metric left={left} right={right} operation="sow" />
                <Metric left={left} right={right} operation="harvest" />
              </div>
            )}
          </div>
          {distinct && (
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                className="rounded-lg bg-forest-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-forest-950"
                type="button"
                onClick={download}
              >
                Download comparison (CSV)
              </button>
              <button className={button} type="button" onClick={copy}>
                Copy comparison link
              </button>
              {share && (
                <span className="min-w-0 break-all text-sm" role="status">
                  {share}
                </span>
              )}
            </div>
          )}
        </>
      )}
    </section>
  );
}
