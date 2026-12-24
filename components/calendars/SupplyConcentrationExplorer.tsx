'use client';
import { useEffect, useMemo, useState } from 'react';
import {
  concentrate,
  initialConcentration,
  concentrationHash,
  parseConcentration,
  concentrationPath,
  countrySharesCsv,
  concentrationDaysCsv,
  concentrationMonthsCsv,
  type ConcentrationQuery,
} from '@/lib/calendars/concentration';
import { dateRanges } from '@/lib/calendars/overlap';
import { resiliencePath } from '@/lib/calendars/resilience';
import { supplyHash } from '@/lib/calendars/supply';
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

const score = (n: number | null) =>
  n === null ? 'N/A' : n.toLocaleString('en-US');
const keyColors = { Lost: '#b45328', Retained: '#19755b', Open: '#e3e7df' };
function dayCount(n: number) {
  return n + (n === 1 ? ' day' : ' days');
}
function intervals(values: number[]) {
  return dateRanges(values).join(', ') || 'None';
}
export function SupplyConcentrationExplorer({
  choices,
}: {
  choices: Choice[];
}) {
  const [query, setQuery] = useState<ConcentrationQuery>(initialConcentration);
  const [ready, setReady] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const [copy, setCopy] = useState('');
  const { crop, annual } = query;
  const choice = choices.find((c) => c.crop === crop)!;
  useEffect(() => {
    function read() {
      const parsed = parseConcentration(
        location.hash.startsWith('#zone-check') ? '' : location.hash,
        choices,
      );
      setQuery(parsed ?? initialConcentration);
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
    () => (data?.rows ? concentrate(data.rows, query) : undefined),
    [data, query],
  );
  function choose(next: ConcentrationQuery) {
    history.replaceState(
      history.state,
      '',
      location.pathname + location.search + concentrationHash(next),
    );
    setQuery(next);
    setInvalid(false);
    setCopy('');
  }
  const codes = result?.codes ?? [];
  const focus = result?.selected;
  const state = {
    crop,
    annual,

    origins: codes,
    focus: result?.selected?.code,
  };
  async function share() {
    const url = location.origin + concentrationPath + concentrationHash(state);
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
      aria-label="Harvest concentration"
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
            Add a country · {codes.length}/6
            <select
              className={select}
              disabled={
                !result ||
                codes.length >= 6 ||
                codes.length === choice.countries
              }
              value=""
              onChange={(e) =>
                choose({
                  crop,
                  annual,

                  origins: [...codes, e.target.value],
                })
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
        {!query.origins && result && (
          <p className="text-sm">
            Starting with up to four countries in alphabetical order. Adjust the
            list below.
          </p>
        )}
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <strong>Selected countries</strong>
          {result?.countries.map((o) => (
            <button
              type="button"
              className={button + ' rounded-full'}
              key={o.code}
              disabled={codes.length === 1}
              aria-label={'Remove ' + o.name + ' from selected origins'}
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

            <div aria-live="polite" className="space-y-3">
              <h2 className="font-serif text-2xl font-bold text-forest-950">
                {choice.name} · Calendar concentration
              </h2>
              <dl className="grid gap-3 rounded-xl bg-forest-950 p-4 text-white sm:grid-cols-3 sm:p-5">
                {(
                  [
                    ['Covered days', result.covered + ' / 365'],
                    ['Single-country days', result.single],
                    ['Concentration index', score(result.score)],
                  ] as const
                ).map(([label, num]) => (
                  <div key={label}>
                    <dt className="text-sm">{label}</dt>
                    <dd
                      className="mt-1 text-3xl font-semibold tabular-nums"
                      data-metric={label}
                    >
                      {num}
                    </dd>
                  </div>
                ))}
              </dl>
              {result.covered ? (
                <p className="text-sm">
                  Each covered day is split equally between countries in
                  harvest. Four equal shares score 2,500. One country alone
                  scores 10,000. Gaps are outside the calculation.
                </p>
              ) : (
                <p role="status">
                  No harvest dates are included. Shares and index are
                  unavailable. Try another country or include full-year records.
                </p>
              )}
              {result.countries.some((c) => !c.count) && (
                <p className="rounded-lg bg-olive-50 p-3 text-sm">
                  No included harvest dates for{' '}
                  {result.countries
                    .filter((c) => !c.count)
                    .map((c) => c.name)
                    .join(', ')}
                  . Check the records below for missing or excluded windows.
                </p>
              )}
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-forest-950">
                Share of covered days
              </h3>
              <p className="text-sm text-ink-700">
                Select a country to see which dates would be lost without it.
                Shares refer to calendar dates only. They cannot tell us how
                much a country produces or exports.
              </p>
              <div
                className="grid gap-2 sm:grid-cols-2"
                role="group"
                aria-label="Country to exclude"
              >
                {result.ranked.map((c) => (
                  <button
                    type="button"
                    key={c.code}
                    data-origin={c.code}
                    aria-pressed={c.code === focus?.code}
                    onClick={() => choose({ ...state, focus: c.code })}
                    className={
                      'min-w-0 space-y-2 rounded-xl border p-3 text-left text-sm hover:bg-olive-50 ' +
                      (c.code === focus?.code
                        ? 'border-forest-800 bg-olive-50 ring-1 ring-forest-800'
                        : 'border-ink-200')
                    }
                  >
                    <span className="flex flex-wrap justify-between gap-1 font-semibold text-forest-950">
                      <span>{c.name}</span>
                      <span>
                        {c.share === null ? 'N/A' : c.share.toFixed(1) + '%'}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="block h-2 overflow-hidden rounded-full bg-ink-200"
                    >
                      <span
                        className="block h-full rounded-full bg-forest-700"
                        style={{ width: (c.share ?? 0) + '%' }}
                      />
                    </span>
                    <span className="block text-ink-700">
                      {dayCount(c.count)} in harvest · {c.only.length} alone
                    </span>
                  </button>
                ))}
              </div>
            </div>
            {focus && (
              <>
                <div
                  className="space-y-2 border-l-4 border-forest-700 bg-olive-50 p-4"
                  aria-live="polite"
                  data-focus={focus.code}
                >
                  <h3 className="font-serif text-xl font-bold text-forest-950">
                    Without {focus.name}
                  </h3>
                  <p>
                    <b>{dayCount(focus.after.covered)} left</b> ·{' '}
                    {dayCount(focus.only.length)} lost · Index{' '}
                    {score(focus.after.score)}
                  </p>
                  <p className="text-sm">
                    <b>Dates lost</b> · {intervals(focus.only)}
                  </p>
                  <p className="text-sm">
                    <b>Existing gaps</b> · {result.gaps.join(', ') || 'None'}
                  </p>
                  <p className="text-sm">
                    <b>{focus.name} harvest</b> ·{' '}
                    {focus.ranges.join(', ') || 'No included dates'}
                    {focus.count > 0 &&
                      ' · ' +
                        focus.weighted.toFixed(2) +
                        ' days after splitting overlaps'}
                  </p>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-forest-950">
                    Monthly coverage without {focus.name}
                  </h3>
                  <p className="text-sm">
                    Each strip runs from the first to the last day of the month.
                    Index values show the original selection followed by the
                    remaining countries. N/A means no covered days.
                  </p>
                  <ul className="flex flex-wrap gap-3 text-sm">
                    {Object.entries(keyColors).map(([k, bg]) => (
                      <li key={k} className="flex items-center gap-2">
                        <span
                          className="inline-block h-3 w-3 rounded-sm"
                          style={{ background: bg }}
                        />
                        {k}
                      </li>
                    ))}
                  </ul>
                  <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {result.months.map((m) => (
                      <li
                        key={m.name}
                        className="min-w-0 space-y-2 rounded-lg border border-ink-200 p-3 text-sm"
                      >
                        <div className="flex flex-wrap justify-between gap-1">
                          <b>{m.name}</b>
                          <span>
                            {m.after.covered} retained · {m.lost} lost · {m.gap}{' '}
                            open
                          </span>
                        </div>
                        <div
                          aria-hidden="true"
                          className="flex h-4 overflow-hidden rounded"
                        >
                          {m.dates.map((list, i) => {
                            const k = !list.length
                              ? 'Open'
                              : list.length === 1 && list[0] === focus.code
                                ? 'Lost'
                                : 'Retained';
                            return (
                              <span
                                key={i}
                                className="flex-1"
                                title={
                                  m.name +
                                  ' ' +
                                  (i + 1) +
                                  ' · ' +
                                  (list.join(', ') || 'Open')
                                }
                                style={{ background: keyColors[k] }}
                              />
                            );
                          })}
                        </div>
                        <p className="text-ink-700">
                          Index {score(m.score)} → {score(m.after.score)}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}
            <div className="flex flex-wrap gap-3">
              <button className={button} onClick={share}>
                Copy link
              </button>
              <button
                className={button}
                onClick={() =>
                  download(crop + '-shares', countrySharesCsv(state, result))
                }
              >
                Shares CSV
              </button>
              <button
                className={button}
                onClick={() =>
                  download(crop + '-daily', concentrationDaysCsv(state, result))
                }
              >
                Daily CSV
              </button>
              <button
                className={button}
                onClick={() =>
                  download(
                    crop + '-months',
                    concentrationMonthsCsv(state, result),
                  )
                }
              >
                Monthly CSV
              </button>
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
                Check {result.records.length} local{' '}
                {result.records.length === 1 ? 'record' : 'records'} ·{' '}
                {result.excluded} full-year excluded · {result.missing} missing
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
                  resiliencePath + supplyHash({ crop, annual, origins: codes })
                }
              >
                Test replacing one country →
              </SiteLink>
              <SiteLink className={link} href={'/crop-calendars/' + crop}>
                All {choice.name.toLowerCase()} records →
              </SiteLink>
              <button
                className={link}
                onClick={() => choose(initialConcentration)}
              >
                Reset to cucumber example
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
