'use client';
import { useEffect, useMemo, useState } from 'react';
import {
  gapPath,
  gapHash,
  gapCsv,
  initialGap,
  parseGap,
  compareGaps,
  type GapQuery,
} from '@/lib/calendars/gap';
import { supplyPath, supplyHash } from '@/lib/calendars/supply';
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
export function SupplyGapExplorer({ choices }: { choices: Choice[] }) {
  const [query, setQuery] = useState<GapQuery>(initialGap);
  const [ready, setReady] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const [copy, setCopy] = useState('');
  const { crop, annual } = query;
  const choice = choices.find((c) => c.crop === crop)!;
  useEffect(() => {
    function read() {
      const parsed = parseGap(location.hash, choices);
      setQuery(parsed ?? initialGap);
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
    () => (data?.rows ? compareGaps(data.rows, query) : undefined),
    [data, query],
  );
  function choose(next: GapQuery) {
    history.replaceState(
      history.state,
      '',
      location.pathname + location.search + gapHash(next),
    );
    setQuery(next);
    setInvalid(false);
    setCopy('');
  }
  const codes = result?.codes ?? [];
  const selected = result?.selected;
  const state = {
    crop,
    origins: codes,
    annual,
    interval: result?.interval,
    candidate: selected?.code,
  };
  const records = [
    ...(result?.entries.map((e) => e.row) ?? []),
    ...(selected?.records ?? []),
  ];
  async function share() {
    const url = location.origin + gapPath + gapHash(state);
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
      aria-label="Harvest gaps"
      className="mt-6 min-w-0 overflow-hidden rounded-card border border-ink-200 bg-white"
    >
      <div className="space-y-4 bg-olive-50 p-4 sm:p-6">
        <div className="grid items-start gap-4 md:grid-cols-3">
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
          <label className={label}>
            Focus on a gap
            <select
              className={select}
              disabled={!result || !result.covered || !result.gaps.length}
              value={result?.interval ?? 0}
              onChange={(e) =>
                choose({
                  ...state,
                  interval: Number(e.target.value) || undefined,
                  candidate: undefined,
                })
              }
            >
              <option value={0}>All gaps</option>
              {!!result?.covered &&
                result.gaps.map((g, i) => (
                  <option key={g} value={i + 1}>
                    {g}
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
              aria-label={'Remove ' + o.name}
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
              onChange={(e) =>
                choose({ crop, origins: codes, annual: e.target.checked })
              }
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
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <h2 className="font-serif text-2xl font-bold text-forest-950">
                  {choice.name} · {365 - result.covered} days without a recorded
                  harvest
                </h2>
                <p className="mt-1 text-sm text-ink-700">
                  {result.covered
                    ? result.gaps.join(' · ') ||
                      'The starting origins cover the entire calendar.'
                    : 'No usable harvest dates for the starting origins. Choose another country or check the full-year setting.'}
                </p>
              </div>
              {selected ? (
                <label className={label}>
                  Compare another origin
                  <select
                    className={select}
                    value={selected.code}
                    onChange={(e) =>
                      choose({ ...state, candidate: e.target.value })
                    }
                  >
                    {result.ranked.map((r) => (
                      <option key={r.code} value={r.code}>
                        {r.name} ·{' '}
                        {r.active.size
                          ? '+' + r.score + ' days'
                          : 'No usable dates'}
                      </option>
                    ))}
                  </select>
                  <span className="block font-normal text-ink-700">
                    Ranked by extra days{' '}
                    {result.interval ? 'in this gap' : 'across all gaps'}, then
                    by annual gain.
                  </span>
                </label>
              ) : (
                <p>
                  No other origin in the records for this crop.{' '}
                  {codes.length > 1
                    ? 'Remove a starting country to compare it.'
                    : ''}
                </p>
              )}
            </div>
            {selected && !selected.active.size && (
              <p>
                No usable harvest dates for {selected.name}. Its contribution is
                unknown.
              </p>
            )}
            <div role="status" className="space-y-4">
              {selected && result.interval && (
                <p className="font-semibold text-forest-900">
                  {selected.name} ·{' '}
                  {selected.active.size
                    ? selected.score +
                      ' of ' +
                      result.target.size +
                      ' days added'
                    : 'Unknown coverage'}{' '}
                  in {result.gaps[result.interval - 1]}
                </p>
              )}
              <div className="grid grid-cols-3 gap-2 text-xs sm:text-sm">
                {[
                  ['Starting days', result.covered, '#204b3a'],
                  [
                    'Days added',
                    selected?.active.size ? '+' + selected.extra.size : '—',
                    '#19789a',
                  ],
                  ['Still open', 365 - result.total, '#ebc584'],
                ].map(([title, value, color]) => (
                  <div
                    key={title}
                    className="rounded-lg border border-ink-200 px-2 py-3 sm:px-4"
                  >
                    <span
                      className="mr-1 inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: String(color) }}
                    />
                    {title}
                    <strong className="mt-1 block font-serif text-2xl sm:text-3xl">
                      {value}
                    </strong>
                  </div>
                ))}
              </div>
              <div
                className="grid grid-cols-4 gap-x-1 gap-y-3 sm:grid-cols-6 lg:grid-cols-12"
                aria-hidden="true"
              >
                {result.monthly.map((m, i) => {
                  const start = result.monthly
                    .slice(0, i)
                    .reduce((n, x) => n + x.length, 0);
                  const colors = m.counts.map((n, j) =>
                    n
                      ? '#204b3a'
                      : selected?.extra.has(start + j)
                        ? '#19789a'
                        : '#ebc584',
                  );
                  return (
                    <div
                      key={m.name}
                      className="text-center text-xs text-ink-700"
                      data-month={m.name}
                    >
                      {m.name}
                      <div
                        className="my-1 h-7 rounded-sm"
                        style={{
                          background:
                            'linear-gradient(to right,' +
                            colors
                              .map(
                                (c, d) =>
                                  c +
                                  ' ' +
                                  (100 * d) / m.length +
                                  '% ' +
                                  (100 * (d + 1)) / m.length +
                                  '%',
                              )
                              .join(',') +
                            ')',
                        }}
                      />
                      {colors.filter((c) => c !== '#ebc584').length}/{m.length}
                    </div>
                  );
                })}
              </div>
              <p className="font-semibold text-forest-950">
                Annual coverage · {result.total} of 365 days
              </p>
              {selected && !!selected.active.size && (
                <p>
                  <strong>{selected.name} adds</strong> ·{' '}
                  {result.added.join(', ') || 'No additional dates'}
                </p>
              )}
              <p>
                <strong>Remaining gaps</strong> ·{' '}
                {result.remaining.join(', ') || 'None'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {selected && codes.length < 6 && (
                <button
                  className="rounded-lg bg-forest-800 px-3 py-2 text-sm font-semibold text-white hover:bg-forest-950"
                  onClick={() =>
                    choose({ crop, annual, origins: [...codes, selected.code] })
                  }
                >
                  Add {selected.name} to starting origins
                </button>
              )}
              <button className={button} onClick={share}>
                Copy link
              </button>
              {selected && (
                <button
                  className={button}
                  onClick={() =>
                    download(crop + '-gaps', gapCsv(query, result))
                  }
                >
                  Rankings CSV
                </button>
              )}
              <button
                className={button}
                onClick={() =>
                  download(crop + '-sources', seasonsCsv(crop, records))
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
                Check {records.length} local records ·{' '}
                {result.excluded + (selected?.excluded ?? 0)} full-year excluded
                · {result.missing + (selected?.missing ?? 0)} missing
              </summary>
              <ul className="mt-3 divide-y divide-ink-200">
                {records.map((r) => (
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
                  supplyPath +
                  supplyHash({
                    crop,
                    annual,
                    origins:
                      selected && codes.length < 6
                        ? [...codes, selected.code]
                        : codes,
                  })
                }
              >
                Daily calendar for{' '}
                {selected && codes.length < 6
                  ? 'all selected countries'
                  : 'starting origins'}{' '}
                →
              </SiteLink>
              <SiteLink className={link} href={'/crop-calendars/' + crop}>
                All {choice.name.toLowerCase()} records →
              </SiteLink>
              <button className={link} onClick={() => choose(initialGap)}>
                Reset to cucumber example
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
