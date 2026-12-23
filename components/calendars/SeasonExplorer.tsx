'use client';
import { useState } from 'react';
import {
  months,
  spans,
  seasonsCsv,
  type SeasonRow,
} from '@/lib/calendars/timeline';
import type { SeasonalWindow } from '@/types/calendar';

function Band({ label, window }: { label: string; window?: SeasonalWindow }) {
  const planting = label === 'Planting';
  const full = spans(window?.begin, window?.end);
  const active = spans(window?.mostActiveStart, window?.mostActiveEnd);
  const annual = full.length === 1 && full[0]![0] === 0 && full[0]![1] === 12;
  return (
    <div className="mt-3">
      <p className="flex flex-wrap justify-between gap-x-2 text-sm">
        <strong>{label}</strong>
        <span>
          {window
            ? [window.begin, window.end].filter(Boolean).join(' – ')
            : 'Not reported'}
        </span>
      </p>
      {full.length > 0 && (
        <div
          aria-hidden="true"
          className="relative my-1 grid h-3 grid-cols-12 overflow-hidden rounded-sm bg-ink-100"
        >
          {months.map((m) => (
            <span key={m} className="border-r border-white" />
          ))}
          {[full, active].map((parts, i) =>
            parts.map(([left, right], j) => (
              <span
                key={i + '-' + j}
                className={
                  'absolute inset-y-0 ' +
                  (planting ? 'bg-forest-700' : 'bg-[#a4561a]') +
                  (i === 0 && active.length ? ' opacity-40' : '')
                }
                style={{
                  left: (left / 12) * 100 + '%',
                  width: ((right - left) / 12) * 100 + '%',
                }}
              />
            )),
          )}
        </div>
      )}
      {active.length > 0 && (
        <p className="text-xs text-ink-700">
          Most active · {window?.mostActiveStart} – {window?.mostActiveEnd}
        </p>
      )}
      {full.length === 2 && (
        <p className="text-xs text-ink-700">One interval crossing New Year</p>
      )}
      {annual && (
        <p className="text-xs text-ink-700">
          Full year recorded. No peak identified.
        </p>
      )}
    </div>
  );
}

function SeasonCard({
  name,
  rows,
  selected,
  onChange,
}: {
  name: string;
  rows: SeasonRow[];
  selected: string;
  onChange: (id: string) => void;
}) {
  const row = rows.find((r) => r.id === selected)!;
  const local = rows.filter((r) => r.code === row.code);
  const countries = Array.from(new Map(rows.map((r) => [r.code, r.country])));
  const select =
    'mt-1 block w-full min-w-0 max-w-full rounded-md border border-ink-300 bg-white px-2 py-2 text-base text-forest-950';
  return (
    <fieldset className="min-w-0 rounded-card border border-ink-200 bg-white p-3 sm:p-4">
      <legend className="px-1 text-xs font-semibold uppercase tracking-wide text-forest-700">
        {name}
      </legend>
      <div className="space-y-2 print:hidden [@media(scripting:none)]:hidden">
        <label className="block text-sm">
          Country
          <select
            value={row.code}
            className={select}
            onChange={(e) =>
              onChange(rows.find((r) => r.code === e.target.value)!.id)
            }
          >
            {countries.map(([code, country]) => (
              <option value={code} key={code}>
                {country}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          State or zone and season
          <select
            className={select}
            value={row.id}
            onChange={(e) => onChange(e.target.value)}
          >
            {local.map((r) => (
              <option key={r.id} value={r.id}>
                {[r.season?.match(/season [0-9]+$/i)?.[0], r.place]
                  .filter(Boolean)
                  .join(' · ')}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div aria-live="polite" aria-atomic="true" className="mt-4 text-ink-800">
        <h3 className="break-words font-serif text-lg font-bold leading-snug text-forest-950">
          {row.country} · {row.place}
        </h3>
        {row.season && <p className="text-sm">{row.season}</p>}
        <div
          className="mt-3 grid grid-cols-12 text-center text-xs text-ink-600"
          aria-hidden="true"
        >
          {months.map((m) => (
            <span key={m}>{m[0]}</span>
          ))}
        </div>
        <Band label="Planting" window={row.sow} />
        <Band label="Harvest" window={row.harvest} />
        <p className="mt-4 text-xs text-ink-600">
          {row.agency} · {row.vintage} ·{' '}
          <a
            className="text-forest-800 underline underline-offset-2"
            href={'#' + row.id}
          >
            View source row
          </a>
        </p>
      </div>
    </fieldset>
  );
}

export function SeasonExplorer({
  crop,
  rows,
  examples,
}: {
  crop: string;
  rows: SeasonRow[];
  examples: [string, string];
}) {
  const [first, setFirst] = useState(examples[0]),
    [second, setSecond] = useState(examples[1]);
  function download() {
    const blob = new Blob(['\uFEFF', seasonsCsv(crop, rows)], {
      type: 'text/csv;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = crop + '-planting-harvest.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <>
      <p className="mt-4 text-sm leading-6">
        Compare two records. The bars run from January to December. Darker
        segments mark the most active weeks where published.
      </p>
      <div className="mt-3 grid min-w-0 gap-4 md:grid-cols-2">
        <SeasonCard
          name="Record A"
          rows={rows}
          selected={first}
          onChange={setFirst}
        />
        <SeasonCard
          name="Record B"
          rows={rows}
          selected={second}
          onChange={setSecond}
        />
      </div>
      {first === second && (
        <p role="status" className="mt-2 text-sm">
          Both cards show the same record. Choose a different country, zone or
          season to compare.
        </p>
      )}
      <div className="mt-4 flex flex-wrap gap-3 text-sm print:hidden [@media(scripting:none)]:hidden">
        <button
          type="button"
          className="rounded-md bg-forest-800 px-4 py-2 font-semibold text-white hover:bg-forest-950"
          onClick={download}
        >
          Download all {rows.length} records (CSV)
        </button>
        <button
          type="button"
          className="rounded-md border border-forest-700 bg-white px-4 py-2 text-forest-800 hover:underline"
          onClick={() => {
            setFirst(examples[0]);
            setSecond(examples[1]);
          }}
        >
          Reset examples
        </button>
      </div>
      <noscript>
        <p>
          Interactive controls require JavaScript. All regional dates and
          sources are listed in the tables below.
        </p>
      </noscript>
    </>
  );
}
