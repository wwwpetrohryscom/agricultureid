'use client';
import { useEffect, useMemo, useState } from 'react';
import {
  dailyCsv,
  initialSupply,
  parseSupply,
  supplyCalendar,
  supplyHash,
  supplyPath,
  type SupplyQuery,
} from '@/lib/calendars/supply';
import { seasonsCsv } from '@/lib/calendars/timeline';
import { SiteLink } from '@/components/navigation/SiteLink';
import { useCropRecords, type Choice } from './useCropRecords';

const link = 'font-medium text-forest-800 underline underline-offset-4';
const select =
  'block w-full min-w-0 rounded-lg border border-ink-300 bg-white p-2 text-base text-forest-950';
const button =
  'rounded-lg border border-forest-700 bg-white px-3 py-2 text-sm font-medium text-forest-800 hover:bg-olive-50';
const examples = [
  { label: 'Sunflower', query: initialSupply },
  {
    label: 'Potato',
    query: { crop: 'potato', origins: ['MMR', 'NER', 'ERI'], annual: false },
  },
  {
    label: 'Rice',
    query: { crop: 'rice', origins: ['EGY', 'PAK'], annual: false },
  },
];
function download(name: string, text: string) {
  const href = URL.createObjectURL(
    new Blob(['\uFEFF', text], { type: 'text/csv;charset=utf-8' }),
  );
  const a = document.createElement('a');
  a.href = href;
  a.download = name + '.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(href), 1000);
}
export function CropSupplyCalendar({ choices }: { choices: Choice[] }) {
  const [query, setQuery] = useState<SupplyQuery>(initialSupply);
  const [ready, setReady] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const [copy, setCopy] = useState('');
  const { crop, annual } = query;
  const choice = choices.find((c) => c.crop === crop)!;
  useEffect(() => {
    function read() {
      const parsed = parseSupply(location.hash, choices);
      setQuery(parsed ?? initialSupply);
      setInvalid(!parsed);
      setReady(true);
      setCopy('');
    }
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, [choices]);
  const { data, reload } = useCropRecords(choice, ready);
  const result = useMemo(
    () => (data?.rows ? supplyCalendar(data.rows, query) : undefined),
    [data, query],
  );
  function choose(next: SupplyQuery) {
    history.replaceState(
      history.state,
      '',
      location.pathname + location.search + supplyHash(next),
    );
    setQuery(next);
    setInvalid(false);
    setCopy('');
  }
  function pick(origins: string[]) {
    choose({ ...query, origins });
  }
  const codes = result?.codes ?? [];
  const hash = supplyHash({ ...query, origins: codes });
  async function share() {
    const url = location.origin + supplyPath + hash;
    try {
      await navigator.clipboard.writeText(url);
      setCopy('Link copied');
    } catch {
      setCopy(url);
    }
  }
  const noDates = result?.covered === 0;
  return (
    <section
      aria-label="Harvest coverage"
      className="mt-6 min-w-0 overflow-hidden rounded-card border border-ink-200 bg-white"
    >
      <div className="space-y-4 bg-olive-50 p-4 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <label className="min-w-0 text-sm font-semibold text-forest-900">
            Crop
            <select
              className={select + ' mt-1'}
              value={crop}
              disabled={!ready}
              onChange={(e) => choose({ crop: e.target.value, annual })}
            >
              {choices.map((c) => (
                <option key={c.crop} value={c.crop}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label className="min-w-0 text-sm font-semibold text-forest-900">
            Add an origin · up to 6
            <select
              className={select + ' mt-1'}
              value=""
              disabled={
                !result ||
                codes.length >= 6 ||
                codes.length === choice.countries
              }
              onChange={(e) => {
                if (e.target.value) pick([...codes, e.target.value]);
              }}
            >
              <option value="">
                {codes.length === choice.countries
                  ? 'All origins selected'
                  : codes.length >= 6
                    ? 'Remove an origin first'
                    : 'Select country'}
              </option>
              {result?.options
                .filter((o) => !codes.includes(o.code))
                .map((o) => (
                  <option key={o.code} value={o.code}>
                    {o.name}
                  </option>
                ))}
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm font-medium text-forest-900 lg:mt-5">
            <input
              type="checkbox"
              className="h-5 w-5 accent-forest-800"
              checked={annual}
              onChange={(e) =>
                choose({
                  ...query,
                  origins: codes.length ? codes : query.origins,
                  annual: e.target.checked,
                })
              }
            />
            Include full-year records
          </label>
        </div>
        {result && (
          <div className="flex flex-wrap gap-2">
            {result.countries.map((c) => (
              <button
                type="button"
                key={c.code}
                className="rounded-full bg-forest-800 px-4 py-2 text-sm font-medium text-white hover:bg-forest-950"
                aria-label={
                  (codes.length > 1 ? 'Remove ' : 'Selected ') + c.name
                }
                disabled={codes.length === 1}
                onClick={() => pick(codes.filter((code) => code !== c.code))}
              >
                {c.name}
                {codes.length > 1 && <span aria-hidden="true">　×</span>}
              </button>
            ))}
          </div>
        )}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          Examples{' '}
          {examples.map((e) => (
            <button
              type="button"
              key={e.label}
              className={link}
              onClick={() => choose(e.query)}
            >
              {e.label}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-5 p-4 sm:p-6">
        {invalid && (
          <p role="alert">
            This selection is invalid. Showing the sunflower example.
          </p>
        )}
        {result?.invalid && (
          <p role="alert">
            Some origins are unavailable for this crop. Showing the first
            available origins.
          </p>
        )}
        {!data ? (
          <p role="status">Loading harvest windows…</p>
        ) : !result ? (
          <p role="alert">
            Could not load {choice.name} records.{' '}
            <button className={button} onClick={reload}>
              Retry
            </button>
          </p>
        ) : (
          <>
            <div aria-live="polite">
              <h2 className="font-serif text-2xl font-bold text-forest-950">
                {choice.name} · {codes.length}{' '}
                {codes.length === 1 ? 'origin' : 'origins'}
              </h2>
              <p className="mt-1 text-sm text-ink-700">
                {result.entries.length} local records · {result.excluded}{' '}
                full-year excluded · {result.missing} missing harvest dates
              </p>
              {noDates ? (
                <p className="mt-3 rounded-lg bg-clay-50 p-3">
                  No usable harvest dates in this selection.{' '}
                  {result.excluded > 0
                    ? 'Include full-year records or change origins.'
                    : 'Try another origin or crop.'}
                </p>
              ) : (
                <div className="mt-4 grid grid-cols-3 gap-2 text-sm text-ink-700">
                  {[
                    [result.covered, 'Covered days'],
                    [result.shared, 'Overlap days'],
                    [365 - result.covered, 'Gap days'],
                  ].map(([n, label]) => (
                    <p
                      key={label}
                      className="rounded-lg bg-olive-50 p-2 sm:p-4"
                    >
                      <strong className="block font-serif text-2xl text-forest-950 sm:text-3xl">
                        {n}
                      </strong>
                      {label}
                    </p>
                  ))}
                </div>
              )}
            </div>
            {!noDates && (
              <>
                <div>
                  <h3 className="font-semibold text-forest-950">
                    Daily harvest coverage
                  </h3>
                  <p className="mt-1 text-sm text-ink-700">
                    Each strip runs from the first to the last day of the month.
                    Overlap days are included in coverage.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-4 text-xs">
                    {['One origin', 'Two or more', 'Gap'].map((name, i) => (
                      <span key={name} className="flex items-center gap-1">
                        <span
                          className={
                            'inline-block h-3 w-3 rounded-sm ' +
                            ['bg-olive-500', 'bg-forest-900', 'bg-ink-100'][i]
                          }
                        />
                        {name}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
                    {result.monthly.map((m) => (
                      <div key={m.name} data-month={m.name}>
                        <div className="flex flex-wrap justify-between gap-1 text-sm">
                          <strong>{m.name}</strong>
                          <span>
                            {m.covered}/{m.length}
                          </span>
                        </div>
                        <div
                          className="my-1 flex h-4 overflow-hidden rounded"
                          aria-hidden="true"
                        >
                          {m.counts.map((n, i) => (
                            <span
                              key={i}
                              className={
                                'flex-1 ' +
                                (n > 1
                                  ? 'bg-forest-900'
                                  : n
                                    ? 'bg-olive-500'
                                    : 'bg-ink-100')
                              }
                            />
                          ))}
                        </div>
                        <p className="text-xs text-ink-700">
                          {m.overlap} overlap · {m.gap} gap
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid gap-3 text-sm sm:grid-cols-2">
                  <p className="rounded-lg bg-clay-50 p-3">
                    <strong className="block text-clay-900">
                      Uncovered dates
                    </strong>
                    {result.gaps.join(' · ') || 'None'}
                  </p>
                  <p className="rounded-lg bg-olive-50 p-3">
                    <strong className="block text-forest-950">
                      Overlapping dates
                    </strong>
                    {result.overlap.join(' · ') || 'None'}
                  </p>
                </div>
              </>
            )}
            <div>
              <h3 className="font-semibold text-forest-950">
                Check local records
              </h3>
              <p className="mt-1 text-sm text-ink-700">
                Usual field harvest windows cannot establish stock levels or
                shipment dates.
              </p>
              {result.countries.map((c) => (
                <details
                  key={c.code}
                  className="mt-2 border-b border-ink-200 py-2 text-sm"
                >
                  <summary className="cursor-pointer font-semibold text-forest-900">
                    {c.name} ·{' '}
                    {c.count ? c.count + ' days' : 'No included dates'}{' '}
                    <span className="font-normal text-ink-700">
                      {c.ranges.join(' · ')}
                    </span>
                  </summary>
                  <ul className="mt-2 divide-y divide-ink-100">
                    {c.entries.map(({ row: r, status }) => (
                      <li key={r.id} className="grid gap-1 py-2 sm:grid-cols-2">
                        <SiteLink
                          className={link}
                          href={'/crop-calendars/' + crop + '#' + r.id}
                        >
                          {r.place}
                          {r.season ? ' · ' + r.season : ''}
                        </SiteLink>
                        <span>
                          {r.harvest
                            ? r.harvest.begin + ' – ' + r.harvest.end + ' · '
                            : ''}
                          {status} · {r.agency} {r.vintage}
                        </span>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              <button className={button} onClick={share}>
                Copy link
              </button>
              {!noDates && (
                <button
                  className={button}
                  onClick={() =>
                    download(crop + '-coverage', dailyCsv(query, result))
                  }
                >
                  Daily CSV
                </button>
              )}
              <button
                className={button}
                onClick={() =>
                  download(
                    crop + '-records',
                    seasonsCsv(
                      crop,
                      result.entries.map((e) => e.row),
                      {
                        headers: ['Coverage status'],
                        values: (i) => [result.entries[i]!.status],
                      },
                    ),
                  )
                }
              >
                Records CSV
              </button>
            </div>
            {copy && (
              <p role="status" className="break-all text-sm">
                {copy}
              </p>
            )}
            <SiteLink
              href={'/crop-calendars/' + crop}
              className={link + ' inline-block'}
            >
              All {choice.name.toLowerCase()} dates and sources →
            </SiteLink>
          </>
        )}
      </div>
    </section>
  );
}
