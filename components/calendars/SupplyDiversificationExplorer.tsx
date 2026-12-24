'use client';
import { useEffect, useMemo, useState } from 'react';
import {
  diversify,
  initialDiversification,
  diversificationHash,
  parseDiversification,
  diversificationPath,
  combinationsCsv,
  diversityCsv,
  type DiversificationQuery,
} from '@/lib/calendars/diversification';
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
const colors = {
  'Three or more': '#174b39',
  'Other covered': '#3483a3',
  Lost: '#c4552a',
  Open: '#e4e6df',
};
function dayCount(n: number) {
  return n + (n === 1 ? ' day' : ' days');
}
function intervals(values: number[]) {
  return dateRanges(values).join(', ') || 'None';
}
export function SupplyDiversificationExplorer({
  choices,
}: {
  choices: Choice[];
}) {
  const [query, setQuery] = useState<DiversificationQuery>(
    initialDiversification,
  );
  const [ready, setReady] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const [copy, setCopy] = useState('');
  const { crop, annual } = query;
  const choice = choices.find((c) => c.crop === crop)!;
  useEffect(() => {
    function read() {
      const parsed = parseDiversification(location.hash, choices);
      setQuery(parsed ?? initialDiversification);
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
    () => (data?.rows ? diversify(data.rows, query) : undefined),
    [data, query],
  );
  function choose(next: DiversificationQuery) {
    history.replaceState(
      history.state,
      '',
      location.pathname + location.search + diversificationHash(next),
    );
    setQuery(next);
    setInvalid(false);
    setCopy('');
  }
  const codes = result?.codes ?? [];
  const state = {
    crop,
    annual,
    target: query.target,
    origins: codes,
    drop: result?.selected?.drop,
  };
  async function share() {
    const url =
      location.origin + diversificationPath + diversificationHash(state);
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
      aria-label="Harvest diversification"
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
              onChange={(e) =>
                choose({ crop: e.target.value, annual, target: query.target })
              }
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
                  target: query.target,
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
                  target: query.target,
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

            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-serif text-2xl font-bold text-forest-950">
                {choice.name} · Harvest coverage
              </h2>
              <span className="text-sm text-ink-700">
                {result.codes.length} selected · {result.groups.length} possible{' '}
                {result.groups.length === 1 ? 'group' : 'groups'}
              </span>
            </div>
            {result.countries.some((c) => !c.count) && (
              <p className="rounded-lg bg-olive-50 p-3 text-sm" role="status">
                No included harvest dates for{' '}
                {result.names(
                  result.countries.filter((c) => !c.count).map((c) => c.code),
                )}
                . Check missing dates and full-year exclusions below. Actual
                harvest activity is unknown.
              </p>
            )}
            <div className="grid gap-3 sm:grid-cols-2">
              <label className={label}>
                Remove two countries
                <select
                  className={select}
                  disabled={!result.selected}
                  value={result.selected?.bits ?? ''}
                  onChange={(e) =>
                    choose({
                      ...state,
                      drop: result.pairs.find(
                        (p) => p.bits === Number(e.target.value),
                      )!.drop,
                    })
                  }
                >
                  {!result.selected && (
                    <option value="">Two countries required</option>
                  )}
                  {result.pairs.map((p) => (
                    <option key={p.bits} value={p.bits}>
                      {result.names(p.drop)} · {p.count} left
                    </option>
                  ))}
                </select>
              </label>
              <div className={label}>
                <label htmlFor="harvest-target">
                  Harvest target · {dayCount(query.target)}
                </label>
                <div className="flex items-center gap-2">
                  <button
                    className={button}
                    aria-label="Decrease target by one day"
                    disabled={query.target === 1}
                    onClick={() =>
                      choose({ ...state, target: query.target - 1 })
                    }
                  >
                    −
                  </button>
                  <input
                    id="harvest-target"
                    aria-valuetext={dayCount(query.target)}
                    type="range"
                    min="1"
                    max="365"
                    value={query.target}
                    className="block h-10 w-full min-w-0 accent-forest-800"
                    onChange={(e) =>
                      choose({ ...state, target: e.target.valueAsNumber })
                    }
                  />
                  <button
                    className={button}
                    aria-label="Increase target by one day"
                    disabled={query.target === 365}
                    onClick={() =>
                      choose({ ...state, target: query.target + 1 })
                    }
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
            <div
              role="status"
              aria-label="Harvest counts"
              aria-live="polite"
              className="grid grid-cols-2 gap-3 text-sm md:grid-cols-4"
            >
              {[
                ['Starting days', result.covered],
                ['Left after removal', result.selected?.count ?? '—'],
                ['Lost to this pair', result.selected?.lost ?? '—'],
                ['At least 3 origins', result.stable.length],
              ].map(([name, value]) => (
                <div
                  key={name}
                  className="rounded-lg border border-ink-200 p-3"
                >
                  <span>{name}</span>
                  <strong className="mt-1 block font-serif text-3xl text-forest-900">
                    {value}
                  </strong>
                </div>
              ))}
            </div>
            {result.selected ? (
              <p className="text-sm leading-6">
                After removing <b>{result.names(result.selected.drop)}</b>, the
                group includes{' '}
                {result.selected.keep.length
                  ? result.names(result.selected.keep)
                  : 'no remaining countries'}
                . Across {result.pairs.length} possible{' '}
                {result.pairs.length === 1 ? 'pair' : 'pairs'}, remaining
                coverage ranges from{' '}
                <b>
                  {result.pairs[0]!.count} to {result.pairs.at(-1)!.count} days
                </b>
                .
              </p>
            ) : (
              <p>
                Only one selected country. The pair test needs two, and at least
                three must be selected for any country to remain.
              </p>
            )}
            <figure>
              <div className="grid grid-cols-3 gap-x-2 gap-y-4 sm:grid-cols-6 lg:grid-cols-12">
                {result.months.map((m) => (
                  <div
                    data-month={m.name}
                    key={m.name}
                    className="min-w-0 text-center text-xs"
                  >
                    <strong>{m.name}</strong>
                    <div
                      className="my-1 flex h-10 overflow-hidden rounded-md"
                      aria-hidden="true"
                    >
                      {m.dates.map((t, i) => (
                        <span
                          key={i}
                          style={{ backgroundColor: colors[t] }}
                          className="flex-1"
                        />
                      ))}
                    </div>
                    {m.covered - m.dates.filter((t) => t === 'Lost').length}/
                    {m.length}
                  </div>
                ))}
              </div>
              <figcaption className="mt-4 text-sm">
                <div className="flex flex-wrap gap-x-5 gap-y-1">
                  {Object.entries(colors).map(([label, color]) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-1"
                    >
                      <span
                        className="h-3 w-3 rounded-sm"
                        style={{ backgroundColor: color }}
                      />
                      {
                        (
                          {
                            'Three or more': '3+ countries',
                            'Other covered': 'Other retained',
                            Lost: 'Lost to this pair',
                            Open: 'Already open',
                          } as Record<string, string>
                        )[label]
                      }
                    </span>
                  ))}
                </div>
                <p className="mt-2 text-xs">
                  Each bar runs from the first to the last day of the month.
                  Counts show remaining days out of all calendar days.
                </p>
              </figcaption>
            </figure>
            <dl className="space-y-2 text-sm leading-6">
              {result.selected && (
                <div>
                  <dt className="inline font-semibold">Dates lost · </dt>
                  <dd className="inline">{intervals(result.lostDates)}</dd>
                </div>
              )}
              <div>
                <dt className="inline font-semibold">
                  Survive every pair loss ·{' '}
                </dt>
                <dd className="inline">
                  {codes.length < 2
                    ? 'Select another country'
                    : intervals(result.stable)}
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold">Open before removal · </dt>
                <dd className="inline">{result.gaps.join(', ') || 'None'}</dd>
              </div>
            </dl>
            <section className="space-y-2 rounded-xl bg-olive-50 p-4 text-sm leading-6">
              <h3 className="font-serif text-xl font-bold text-forest-950">
                How few countries can reach {dayCount(query.target)}?
              </h3>
              {result.sufficient ? (
                <p>
                  <b>
                    {result.sufficient.keep.length} of {codes.length}
                  </b>{' '}
                  · {result.names(result.sufficient.keep)} ·{' '}
                  {dayCount(result.sufficient.count)}.
                </p>
              ) : (
                <p>
                  This group falls {dayCount(query.target - result.covered)}{' '}
                  short. Try adding a country or lowering the target.
                </p>
              )}
              {result.exact && (
                <p>
                  To keep{' '}
                  {result.covered === 1
                    ? 'the original date'
                    : 'all ' + result.covered + ' original dates'}
                  , the minimum is <b>{result.exact.keep.length}</b>. One option
                  is {result.names(result.exact.keep).replace(/\.$/, '')}.
                </p>
              )}
              <p>
                All combinations use the starting countries before removal.
                Dates can be spread across the year. For the same group size,
                the longest calendar appears first.
              </p>
              <details>
                <summary className="cursor-pointer font-semibold text-forest-900">
                  {result.groups.length === 1
                    ? 'View the only combination'
                    : 'Compare all ' + result.groups.length + ' combinations'}
                </summary>
                <ol className="mt-3 divide-y divide-ink-200">
                  {result.groups.map((g) => (
                    <li key={g.bits} className="py-2">
                      <b>{result.names(g.keep)}</b> · {dayCount(g.count)}{' '}
                      {g.count >= query.target ? ' · Meets target' : ''}
                      <div className="text-xs">
                        Lost dates · {intervals(result.lostDays(g.bits))}
                      </div>
                    </li>
                  ))}
                </ol>
              </details>
            </section>
            <p className="text-sm">
              Each country counts once per day. Three countries in harvest
              protect a date against any two exclusions. This measures calendar
              overlap only. Availability also depends on quantities, storage and
              trade.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className={button} onClick={share}>
                Copy link
              </button>
              <button
                className={button}
                onClick={() =>
                  download(
                    crop + '-diversification',
                    diversityCsv(query, result),
                  )
                }
              >
                Daily CSV
              </button>
              <button
                className={button}
                onClick={() =>
                  download(
                    crop + '-combinations',
                    combinationsCsv(query, result),
                  )
                }
              >
                Combinations CSV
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
                onClick={() => choose(initialDiversification)}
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
