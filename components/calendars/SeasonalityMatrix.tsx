'use client';
import { useEffect, useRef, useState, useMemo } from 'react';
import {
  buildMatrix,
  initialMatrix,
  included,
  matrixCsv,
  matrixHash,
  matrixPath,
  type Selection,
  type MatrixRow,
} from '@/lib/calendars/matrix';
import { months } from '@/lib/calendars/timeline';
import {
  type HarvestRecord,
  fullYear,
  explorerPath,
} from '@/lib/calendars/explorer';
import { seasonExplorerPath } from '@/lib/calendars/overlap';
type Choice = { name: string; key: string };
type Lists = Record<Selection['by'], Choice[]>;
type Detail = { row: MatrixRow; month: number };
const action =
  'rounded-lg border border-forest-700 bg-white px-3 py-2 text-sm font-medium text-forest-800 hover:bg-olive-50 disabled:opacity-40';
const link = 'font-medium text-forest-800 underline underline-offset-4';
const select =
  'block mt-1 min-w-0 w-full rounded-lg border border-ink-300 bg-white p-2 text-base font-normal text-forest-950';
const size = 10;
const activity = (s: Selection) => (s.op === 'sow' ? 'Planting' : 'Harvest');
function Records({
  detail,
  query,
  done,
}: {
  detail: Detail;
  query: Selection;
  done: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  const { row, month } = detail;
  const records = row.cells[month]!;
  const right = records[1];
  const first = records[0]!;
  return (
    <dialog
      ref={ref}
      aria-labelledby="selected-month"
      onCancel={done}
      className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-xl rounded-card bg-white text-forest-950 shadow-xl backdrop:bg-forest-950/50"
    >
      <div className="sticky top-0 z-10 flex items-start justify-between gap-2 border-b border-ink-200 bg-white p-4">
        <div>
          <p className="text-sm">
            {months[month]} · {activity(query)} · {records.length}{' '}
            {records.length === 1 ? 'record' : 'records'}
          </p>
          <h3
            id="selected-month"
            className="mt-1 break-words font-serif text-xl font-bold"
          >
            {first.name} · {first.country}
          </h3>
        </div>
        <button type="button" className={action} onClick={done}>
          Close
        </button>
      </div>
      <div className="px-4 pb-5">
        <p className="my-4 text-sm">
          Each entry shows its entire local period, including dates outside{' '}
          {months[month]}.
        </p>
        {right && (
          <a
            className={link}
            href={
              seasonExplorerPath +
              '#' +
              new URLSearchParams({ crop: row.crop, a: first.id, b: right.id })
            }
          >
            Compare the first two records →
          </a>
        )}
        <ul className="divide-y divide-ink-200">
          {records.map((r) => {
            const w = r[query.op]!;
            return (
              <li key={r.id} className="py-4 text-sm leading-6">
                <strong className="block text-base">
                  {w.begin} – {w.end}
                  {fullYear(w) ? ' · Full year' : ''}
                </strong>
                {r.place}
                {r.season ? ' · ' + r.season : ''}
                <p>
                  {r.agency} · {r.vintage} ·{' '}
                  <a
                    className={link}
                    href={'/crop-calendars/' + r.crop + '#' + r.id}
                  >
                    Source row
                  </a>
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </dialog>
  );
}
function shade(n: number, op: Selection['op']) {
  if (!n) return 'bg-ink-50 text-ink-600';
  if (op === 'sow')
    return n < 3
      ? 'bg-[#dce9d3] text-forest-950'
      : n < 6
        ? 'bg-[#95c3a5] text-forest-950'
        : 'bg-forest-800 text-white';
  return n < 3
    ? 'bg-[#fce6c8] text-[#65310b]'
    : n < 6
      ? 'bg-[#ecb270] text-[#482507]'
      : 'bg-[#984516] text-white';
}
export function SeasonalityMatrix({ choices }: { choices: Lists }) {
  const [query, setQuery] = useState<Selection>(initialMatrix);
  const [page, setPage] = useState(0);
  const [loaded, setLoaded] = useState<{
    url: string;
    records: HarvestRecord[];
  }>();
  const [failed, setFailed] = useState(false);
  const [warning, setWarning] = useState('');
  const [retry, setRetry] = useState(0);
  const [share, setShare] = useState('');
  const [detail, setDetail] = useState<Detail>();
  const start = useRef<HTMLDivElement>(null);
  const { by, key, op, seasonal } = query;
  const active = choices[by].find((c) => c.key === key)!;
  const url =
    (by === 'crop' ? seasonExplorerPath : explorerPath) +
    '/records/' +
    key +
    '.json';
  function choose(next: Selection) {
    const hash = next === initialMatrix ? '' : matrixHash(next);
    if (location.hash !== hash)
      history.replaceState(
        history.state,
        '',
        location.pathname + location.search + hash,
      );
    setQuery(next);
    setDetail(undefined);
    setWarning('');
    setPage(0);
    setShare('');
  }
  useEffect(() => {
    function read() {
      const p = new URLSearchParams(location.hash.slice(1));
      const axis = p.has('country') ? 'country' : 'crop';
      const value = p.get(axis);
      if (value === null) {
        if (!location.hash) choose(initialMatrix);
        return;
      }
      if (!choices[axis].some((c) => c.key === value)) {
        choose(initialMatrix);
        setWarning('This selection is unavailable. Showing cotton instead.');
        return;
      }
      choose({
        by: axis,
        key: value,
        op: p.get('activity') === 'planting' ? 'sow' : 'harvest',
        seasonal: p.get('seasonal') === '1',
      });
    }
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, [choices]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    const controller = new AbortController();
    setFailed(false);
    setLoaded(undefined);
    fetch(url, { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) throw Error();
        const data: HarvestRecord[] = await res.json();
        if (
          !Array.isArray(data) ||
          !data.length ||
          !data.every(
            (r) =>
              r.id &&
              r.code &&
              r.name &&
              (by === 'crop' ? r.crop : r.code) === key,
          )
        )
          throw Error();
        if (!controller.signal.aborted) setLoaded({ url, records: data });
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [url, by, key, retry, ready]);
  const rows = useMemo(
    () => (loaded?.url === url ? buildMatrix(loaded.records, query) : []),
    [query, url, loaded],
  );
  const pages = Math.ceil(rows.length / size);
  const count = rows.reduce((n, r) => n + included(r, seasonal), 0);
  const missing = rows.reduce((n, r) => n + r.missing, 0);
  const annual = rows.reduce((n, r) => n + r.annual, 0);
  function download() {
    const target = document.createElement('a');
    target.href = URL.createObjectURL(
      new Blob(['\uFEFF', matrixCsv(rows, query)], {
        type: 'text/csv;charset=utf-8',
      }),
    );
    target.download = [
      key,
      activity(query).toLowerCase(),
      seasonal ? 'seasonal' : 'all',
      'matrix.csv',
    ].join('-');
    target.click();
    setTimeout(() => URL.revokeObjectURL(target.href), 1000);
  }
  async function copy() {
    const address = location.origin + matrixPath + matrixHash(query);
    try {
      await navigator.clipboard.writeText(address);
      setShare('Link copied');
    } catch {
      setShare(address);
    }
  }
  function move(n: number) {
    setPage(n);
    start.current?.focus({ preventScroll: true });
    start.current?.scrollIntoView({ block: 'start' });
  }
  return (
    <section
      id="matrix"
      aria-label="Monthly seasonality"
      className="mt-6 min-w-0 rounded-card border border-olive-200 bg-olive-50/60 p-3 text-forest-950 sm:p-6 [@media(scripting:none)]:hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-serif text-2xl font-bold">Explore the year</h2>
        <button
          type="button"
          className={link + ' text-sm'}
          onClick={() => {
            choose(initialMatrix);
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
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <label className="min-w-0 text-sm font-semibold">
          Compare
          <select
            className={select}
            value={by}
            onChange={(e) =>
              choose({
                ...query,
                ...(e.target.value === 'crop'
                  ? { by: 'crop', key: 'cotton' }
                  : { by: 'country', key: 'CHL' }),
              })
            }
          >
            <option value="crop">Countries for one crop</option>
            <option value="country">Crops in one country</option>
          </select>
        </label>
        <label className="min-w-0 text-sm font-semibold">
          {by === 'crop' ? 'Crop' : 'Country'}
          <select
            className={select}
            value={key}
            onChange={(e) => choose({ ...query, key: e.target.value })}
          >
            {choices[by].map((c) => (
              <option key={c.key} value={c.key}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label className="min-w-0 text-sm font-semibold">
          Activity
          <select
            className={select}
            value={op}
            onChange={(e) =>
              choose({
                ...query,
                op: e.target.value === 'sow' ? 'sow' : 'harvest',
              })
            }
          >
            <option value="harvest">Harvest</option>
            <option value="sow">Planting</option>
          </select>
        </label>
      </div>
      <div className="my-4 flex flex-wrap items-center justify-between gap-3 text-sm">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            className="size-4 accent-forest-800"
            checked={seasonal}
            onChange={(e) => choose({ ...query, seasonal: e.target.checked })}
          />
          Exclude full-year periods
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={download}
            disabled={!rows.length}
            className="rounded-lg bg-forest-800 px-3 py-2 font-semibold text-white hover:bg-forest-950 disabled:opacity-40"
          >
            Download matrix (CSV)
          </button>
          <button type="button" onClick={copy} className={action}>
            Copy view link
          </button>
        </div>
      </div>
      {share && (
        <p role="status" className="my-2 break-all text-sm">
          {share}
        </p>
      )}
      {warning && <p role="alert">{warning}</p>}
      {failed ? (
        <p role="alert">
          Could not load the records.{' '}
          <button
            className={link}
            type="button"
            onClick={() => setRetry(retry + 1)}
          >
            Retry
          </button>
        </p>
      ) : !rows.length ? (
        <p role="status">Loading dates…</p>
      ) : (
        <>
          <div
            ref={start}
            tabIndex={-1}
            className="scroll-mt-24 border-t border-olive-200 pt-4 outline-none"
          >
            <h3 className="font-serif text-xl font-bold">
              {active.name} · {activity(query)}
            </h3>
            <p role="status" className="mt-1 text-sm leading-6">
              {rows.length}{' '}
              {by === 'crop'
                ? rows.length === 1
                  ? 'country'
                  : 'countries'
                : rows.length === 1
                  ? 'crop'
                  : 'crops'}{' '}
              · {count} of {count + missing + (seasonal ? annual : 0)} used ·{' '}
              {missing} with dates missing · {annual} full-year{' '}
              {annual === 1 ? 'period' : 'periods'}
              {seasonal ? ' excluded' : ''}
            </p>
            <p className="my-2 text-sm">
              Select a count for local dates. Each record counts once in every
              month it touches.
            </p>
            <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
              {[1, 3, 6].map((n, i) => (
                <span className="inline-flex items-center gap-1" key={n}>
                  <span className={'h-3 w-5 rounded-sm ' + shade(n, op)} />
                  {['1–2', '3–5', '6+'][i]}
                </span>
              ))}
              <span>0 No match</span>
              <span>? Dates missing</span>
              <span>– All excluded</span>
            </div>
            <div
              aria-hidden="true"
              className="hidden grid-cols-[minmax(0,3fr)_repeat(12,minmax(0,1fr))] gap-1 text-center text-xs font-semibold md:grid"
            >
              <span className="text-left">
                {by === 'crop' ? 'Country' : 'Crop'}
              </span>
              {months.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
            {rows.slice(page * size, (page + 1) * size).map((r) => (
              <div
                key={r.code + r.crop}
                data-matrix-row={by === 'crop' ? r.code : r.crop}
                className="mt-2 grid grid-cols-6 items-stretch gap-1 border-t border-olive-200 pt-3 md:mt-1 md:grid-cols-[minmax(0,3fr)_repeat(12,minmax(0,1fr))] md:border-none md:pt-0"
              >
                <h4 className="col-span-6 self-center break-words pb-1 text-sm font-semibold leading-5 md:col-span-1 md:pb-0">
                  {r.name}
                </h4>
                {r.cells.map((cell, i) => {
                  const n = cell.length,
                    blank = included(r, seasonal)
                      ? '0'
                      : r.missing === r.total
                        ? '?'
                        : '–';
                  const label =
                    months[i] +
                    ' · ' +
                    r.name +
                    ' · ' +
                    (n
                      ? n + (n === 1 ? ' record' : ' records')
                      : blank === '?'
                        ? 'Dates missing'
                        : blank === '–'
                          ? 'Excluded'
                          : 'No match');
                  const style =
                    'flex min-h-10 min-w-0 flex-col items-center justify-center rounded-md text-sm font-semibold tabular-nums ' +
                    shade(n, op);
                  const body = (
                    <>
                      <span className="text-[10px] font-normal md:hidden">
                        {months[i]}
                      </span>
                      <span>{n || blank}</span>
                    </>
                  );
                  return n ? (
                    <button
                      key={i}
                      type="button"
                      aria-label={label}
                      aria-haspopup="dialog"
                      className={
                        style +
                        ' hover:ring-2 hover:ring-forest-800 focus-visible:ring-2 focus-visible:ring-forest-800'
                      }
                      onClick={() => setDetail({ row: r, month: i })}
                    >
                      {body}
                    </button>
                  ) : (
                    <span
                      role="img"
                      aria-label={label}
                      className={style}
                      key={i}
                    >
                      {body}
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
          {pages > 1 && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm">
              <button
                type="button"
                className={action}
                disabled={page === 0}
                onClick={() => move(page - 1)}
              >
                Previous
              </button>
              <span aria-live="polite">
                {page + 1} / {pages}
              </span>
              <button
                type="button"
                className={action}
                disabled={page + 1 >= pages}
                onClick={() => move(page + 1)}
              >
                Next
              </button>
            </div>
          )}
          <p className="mt-4 text-xs leading-5">
            The CSV includes{' '}
            {rows.length === 1 ? 'one row' : 'all ' + rows.length + ' rows'}.
            Missing dates and excluded periods have separate labels. Counts
            describe calendar coverage. Crop volumes require separate data.
          </p>
          {by === 'crop' && (
            <p className="mt-3 text-sm">
              <a className={link} href={'/crop-calendars/' + key}>
                All {active.name.toLowerCase()} dates
              </a>{' '}
              ·{' '}
              <a className={link} href={seasonExplorerPath + '#crop=' + key}>
                Compare local records
              </a>
            </p>
          )}
          {detail && (
            <Records
              detail={detail}
              query={query}
              done={() => setDetail(undefined)}
            />
          )}
        </>
      )}
    </section>
  );
}
