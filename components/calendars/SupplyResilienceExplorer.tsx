'use client';
import { useEffect, useMemo, useState } from 'react';
import {
  resilience,
  initialResilience,
  resilienceHash,
  parseResilience,
  resiliencePath,
  recoveryCsv,
  scenarioCsv,
  type ResilienceQuery,
} from '@/lib/calendars/resilience';
import { dateRanges } from '@/lib/calendars/overlap';
import { gapPath, gapHash } from '@/lib/calendars/gap';
import { download } from './download';
import { fullYear } from '@/lib/calendars/explorer';
import { seasonsCsv } from '@/lib/calendars/timeline';
import { SiteLink } from '@/components/navigation/SiteLink';
import { useCropRecords, type Choice } from './useCropRecords';

const link = 'font-medium text-forest-800 underline underline-offset-4';
const select =
  'block w-full min-w-0 rounded-lg border border-ink-300 bg-white p-2 text-base text-forest-950';
const button =
  'rounded-lg border border-forest-700 bg-white px-3 py-2 text-sm font-medium text-forest-800 hover:bg-olive-50';
const colors = {
  Retained: '#174b39',
  Restored: '#12749a',
  Exposed: '#bd4b2b',
  New: '#947126',
  Open: '#e4e6df',
};
export function SupplyResilienceExplorer({ choices }: { choices: Choice[] }) {
  const [query, setQuery] = useState<ResilienceQuery>(initialResilience);
  const [ready, setReady] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const [copy, setCopy] = useState('');
  const { crop, annual } = query;
  const choice = choices.find((c) => c.crop === crop)!;
  useEffect(() => {
    function read() {
      const parsed = parseResilience(location.hash, choices);
      setQuery(parsed ?? initialResilience);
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
    () => (data?.rows ? resilience(data.rows, query) : undefined),
    [data, query],
  );
  function choose(next: ResilienceQuery) {
    history.replaceState(
      history.state,
      '',
      location.pathname + location.search + resilienceHash(next),
    );
    setQuery(next);
    setInvalid(false);
    setCopy('');
  }
  const codes = result?.codes ?? [];
  const selected = result?.selected;
  const state = {
    crop,
    annual,
    origins: codes,
    remove: result?.removed.code,
    replacement: selected?.code ?? 'none',
  };
  async function share() {
    const url = location.origin + resiliencePath + resilienceHash(state);
    try {
      await navigator.clipboard.writeText(url);
      setCopy('Link copied');
    } catch {
      setCopy(url);
    }
  }
  const label = 'block min-w-0 space-y-1 text-sm font-semibold text-forest-900';
  return (
    <section
      aria-label="Harvest resilience"
      className="mt-6 min-w-0 overflow-hidden rounded-card border border-ink-200 bg-white"
    >
      <div className="space-y-4 bg-olive-50 p-4 sm:p-6">
        <div className="grid items-start gap-4 sm:grid-cols-2">
          <label className={label}>
            Crop
            <select
              className={select}
              disabled={!ready}
              value={crop}
              onChange={(e) => choose({ crop: e.target.value, annual })}
            >
              {choices.map((c) => (
                <option key={c.crop} value={c.crop}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label className={label}>
            Add a starting origin · {codes.length}/6
            <select
              className={select}
              disabled={
                !result ||
                codes.length >= 6 ||
                codes.length === choice.countries
              }
              value=""
              onChange={(e) =>
                choose({ crop, annual, origins: [...codes, e.target.value] })
              }
            >
              <option disabled value="">
                {codes.length === choice.countries
                  ? 'All selected'
                  : codes.length >= 6
                    ? 'Remove an origin first'
                    : 'Choose a country'}
              </option>
              {result?.options
                .filter((o) => !codes.includes(o.code))
                .map((o) => (
                  <option value={o.code} key={o.code}>
                    {o.name}
                  </option>
                ))}
            </select>
          </label>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <strong>Starting origins</strong>
          {result?.countries.map((o) => (
            <button
              type="button"
              className={button + ' rounded-full'}
              key={o.code}
              disabled={codes.length === 1}
              aria-label={'Remove ' + o.name + ' from starting origins'}
              onClick={() =>
                choose({
                  crop,
                  annual,
                  origins: codes.filter((c) => c !== o.code),
                })
              }
            >
              {o.name}
              {codes.length > 1 ? ' ×' : ''}
            </button>
          ))}
          <label className="flex items-center gap-2 py-1 md:ml-auto">
            <input
              type="checkbox"
              className="h-4 w-4 accent-forest-900"
              checked={annual}
              onChange={(e) => choose({ ...state, annual: e.target.checked })}
              disabled={!result}
            />
            Include full-year records
          </label>
        </div>
      </div>
      <div className="space-y-5 p-4 sm:p-6">
        {!data ? (
          <p role="status">Loading harvest windows…</p>
        ) : !result ? (
          <div role="alert">
            Could not load {choice.name} records.{' '}
            <button className={button} onClick={reload}>
              Retry
            </button>
          </div>
        ) : (
          <>
            {(invalid || result.invalid) && (
              <p role="alert">
                Part of this selection is unavailable. Check the displayed
                choices before sharing.
              </p>
            )}
            <h2 className="font-serif text-2xl font-bold text-forest-950">
              {choice.name} · What if {result.removed.name} drops out?
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              <label className={label}>
                Test the loss of
                <select
                  className={select}
                  value={result.removed.code}
                  onChange={(e) =>
                    choose({
                      ...state,
                      remove: e.target.value,
                      replacement: undefined,
                    })
                  }
                >
                  {result.risks.map((r) => (
                    <option key={r.code} value={r.code}>
                      {r.name} ·{' '}
                      {r.count
                        ? r.unique.size + ' days at risk'
                        : 'No usable dates'}
                    </option>
                  ))}
                </select>
              </label>
              <label className={label}>
                Replacement country
                <select
                  className={select}
                  disabled={!result.ranked.length}
                  value={selected?.code ?? 'none'}
                  onChange={(e) =>
                    choose({ ...state, replacement: e.target.value })
                  }
                >
                  <option value="none">Without replacement</option>
                  {result.ranked.map((r) => (
                    <option key={r.code} value={r.code}>
                      {r.name} ·{' '}
                      {r.active.size
                        ? r.restored.size + ' restored'
                        : 'No usable dates'}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <p className="text-sm text-ink-700">
              {result.ranked.length
                ? 'Alternatives are ranked by dates restored, then by new dates elsewhere in the year.'
                : codes.length === 1
                  ? 'Only one origin is recorded for this crop.'
                  : 'All recorded origins are selected. Remove a starting origin to test it as a replacement.'}
            </p>
            {(!result.removed.count || (selected && !selected.active.size)) && (
              <p className="rounded-lg bg-olive-50 p-3 text-sm">
                No usable harvest dates for{' '}
                {[
                  !result.removed.count && result.removed.name,
                  selected && !selected.active.size && selected.name,
                ]
                  .filter(Boolean)
                  .join(' or ')}
                . Their contribution is unknown. Check full-year and missing
                records below.
              </p>
            )}
            <div className="space-y-4" role="status">
              <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
                {[
                  ['Starting days', result.covered],
                  [
                    'Days at risk',
                    result.removed.count ? result.lost.size : '—',
                  ],
                  [
                    'Days restored',
                    selected && !selected.active.size
                      ? '—'
                      : result.restored.size,
                  ],
                  ['Still lost', result.exposed.size],
                ].map(([title, value], i) => (
                  <div
                    key={title}
                    className={
                      'rounded-lg border border-ink-200 p-3 text-sm ' +
                      (i === 3
                        ? 'bg-[#fff4ed] text-[#91391c]'
                        : 'text-forest-950')
                    }
                  >
                    {title}
                    <strong className="mt-1 block font-serif text-3xl">
                      {value}
                    </strong>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-base font-semibold text-forest-950">
                  Revised calendar · {result.total} of 365 days
                </p>
                <p className="text-sm text-ink-700">
                  {result.removed.retained} retained + {result.restored.size}{' '}
                  restored + {result.extra.size} new
                </p>
              </div>
              <div
                className="grid grid-cols-4 gap-x-1 gap-y-3 sm:grid-cols-6 lg:grid-cols-12"
                aria-hidden="true"
              >
                {result.months.map((m) => (
                  <div
                    key={m.name}
                    className="text-center text-xs text-ink-700"
                    data-month={m.name}
                  >
                    {m.name}
                    <div
                      className="my-1 h-8 rounded-sm"
                      style={{
                        background:
                          'linear-gradient(to right,' +
                          m.dates
                            .map(
                              (state, d) =>
                                colors[state] +
                                ' ' +
                                (100 * d) / m.dates.length +
                                '% ' +
                                (100 * (d + 1)) / m.dates.length +
                                '%',
                            )
                            .join(',') +
                          ')',
                      }}
                    />
                    {
                      m.dates.filter((v) => v !== 'Exposed' && v !== 'Open')
                        .length
                    }
                    /{m.dates.length}
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-ink-700">
                {Object.entries(colors).map(([name, value]) => (
                  <span key={name}>
                    <span
                      className="mr-1 inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: value }}
                    />
                    {name === 'Open'
                      ? 'Already open'
                      : name === 'Exposed'
                        ? 'Still lost'
                        : name}
                  </span>
                ))}
              </div>
              <div className="space-y-2 text-sm">
                {!result.lost.size && !!result.removed.count && (
                  <p>
                    All recorded dates for {result.removed.name} also occur in
                    another starting country.
                  </p>
                )}
                <p>
                  <strong>Dates at risk</strong> ·{' '}
                  {dateRanges(result.lost).join(', ') ||
                    (result.removed.count ? 'None' : 'Unknown')}
                </p>
                {selected && (
                  <p>
                    <strong>Restored by {selected.name}</strong> ·{' '}
                    {dateRanges(result.restored).join(', ') ||
                      (selected.active.size ? 'None' : 'Unknown')}
                  </p>
                )}
                <p>
                  <strong>Still missing from the original</strong> ·{' '}
                  {dateRanges(result.exposed).join(', ') || 'None'}
                </p>
                {!!result.extra.size && (
                  <p>
                    <strong>New dates elsewhere</strong> ·{' '}
                    {dateRanges(result.extra).join(', ')}
                  </p>
                )}
              </div>
            </div>
            <details className="rounded-lg border border-ink-200 p-3 text-sm">
              <summary className="cursor-pointer font-semibold text-forest-900">
                Test each starting origin
              </summary>
              <p className="mt-2">
                Select a country to see its highest-ranked alternative. Each
                test starts with the same group.
              </p>
              <div className="mt-3 grid gap-2 md:grid-cols-2">
                {result.risks.map((c) => (
                  <button
                    key={c.code}
                    className={button + ' text-left'}
                    aria-pressed={c.code === result.removed.code}
                    onClick={() =>
                      choose({
                        ...state,
                        remove: c.code,
                        replacement: undefined,
                      })
                    }
                  >
                    <strong className="block">{c.name}</strong>
                    {c.count
                      ? c.unique.size +
                        ' days lost · ' +
                        c.retained +
                        ' retained'
                      : 'No usable dates'}
                  </button>
                ))}
              </div>
            </details>
            <div className="flex flex-wrap gap-2">
              <button
                className="rounded-lg bg-forest-800 px-3 py-2 text-sm font-semibold text-white hover:bg-forest-950"
                onClick={share}
              >
                Copy link
              </button>
              <button
                className={button}
                onClick={() =>
                  download(crop + '-resilience', scenarioCsv(query, result))
                }
              >
                Daily CSV
              </button>
              {!!result.ranked.length && (
                <button
                  className={button}
                  onClick={() =>
                    download(crop + '-alternatives', recoveryCsv(query, result))
                  }
                >
                  Alternatives CSV
                </button>
              )}
              <button
                className={button}
                onClick={() =>
                  download(crop + '-sources', seasonsCsv(crop, result.records))
                }
              >
                Records CSV
              </button>
            </div>
            {copy && (
              <p className="break-all text-sm" role="status">
                {copy}
              </p>
            )}
            <details className="rounded-lg border border-ink-200 p-3 text-sm">
              <summary className="cursor-pointer font-semibold text-forest-900">
                Check {result.records.length} local records ·{' '}
                {result.excluded + (selected?.excluded ?? 0)} full-year excluded
                · {result.missing + (selected?.missing ?? 0)} missing
              </summary>
              <ul className="mt-3 divide-y divide-ink-200">
                {result.records.map((r) => (
                  <li className="grid gap-1 py-2 sm:grid-cols-2" key={r.id}>
                    <SiteLink
                      className={link}
                      href={'/crop-calendars/' + crop + '#' + r.id}
                    >
                      {r.country} · {r.place} · {r.season}
                    </SiteLink>
                    <span>
                      {r.harvest
                        ? r.harvest.begin +
                          ' – ' +
                          r.harvest.end +
                          (!annual && fullYear(r.harvest) ? ' (excluded)' : '')
                        : 'Missing harvest'}{' '}
                      · {r.agency} {r.vintage}
                    </span>
                  </li>
                ))}
              </ul>
            </details>
            <div className="flex flex-wrap gap-4 text-sm">
              <SiteLink
                className={link}
                href={
                  gapPath +
                  gapHash({
                    crop,
                    annual,
                    origins: codes,
                    candidate: selected?.code,
                  })
                }
              >
                Check gaps in the starting group →
              </SiteLink>
              <SiteLink className={link} href={'/crop-calendars/' + crop}>
                All {choice.name.toLowerCase()} records →
              </SiteLink>
              <button
                className={link}
                onClick={() => choose(initialResilience)}
              >
                Reset to onion example
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
