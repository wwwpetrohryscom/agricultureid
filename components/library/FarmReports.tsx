'use client';
import { useState } from 'react';
import { type Plan, todayKey } from '@/lib/library/planner';
import { num, money } from '@/lib/library/accounts';
import { buildReport } from '@/lib/library/reports';
import { title, btn, primary, panel } from './PlanForms';
import { Figures } from './Budget';
import { line, hint } from './AccountForms';

export function FarmReports({
  plan,
  field,
  year,
  cropName,
}: {
  plan: Plan;
  field: string;
  year: number | null;
  cropName: (s: string) => string;
}) {
  const [notes, setNotes] = useState(false),
    [busy, setBusy] = useState(''),
    [status, setStatus] = useState('');
  const [finance, setFinance] = useState(
    plan.books?.some(
      (b) =>
        b.targets?.length &&
        (!field || field === b.field) &&
        (!year || year === b.year),
    ) ?? false,
  );
  const [movementNotes, setMovementNotes] = useState(false);
  const report = buildReport(
    plan,
    field,
    year,
    cropName,
    todayKey(),
    notes,
    movementNotes,
    finance,
  );
  const summary = report.sheets[0]!.rows;
  function count(name: string) {
    return report.sheets.find((s) => s.title === name)?.rows.length ?? 0;
  }
  async function download(ext: 'pdf' | 'xlsx') {
    setBusy(ext);
    setStatus('');
    try {
      const blob =
        ext === 'pdf'
          ? await (await import('@/lib/library/farm-pdf')).farmPdf(report)
          : (await import('@/lib/library/workbook')).workbook(report);
      const a = document.createElement('a'),
        url = URL.createObjectURL(blob);
      a.href = url;
      a.download =
        'agricultureid-farm-' + (year ?? 'all') + '-' + report.date + '.' + ext;
      document.body.appendChild(a);
      try {
        a.click();
      } finally {
        a.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 60000);
      }
      setStatus(
        (ext === 'pdf' ? 'PDF' : 'Excel') + ' prepared. Check your downloads.',
      );
    } catch {
      setStatus(
        'Could not prepare the file. Check your connection, try a smaller selection or retry.',
      );
    } finally {
      setBusy('');
    }
  }
  return (
    <>
      <div className={panel + ' mt-4'}>
        <h3 className={title + ' break-words'}>{report.scope}</h3>
        <Figures
          items={[
            ['Fields', String(count('Fields'))],
            ['Seasons', String(count('Seasons'))],
            ['Tasks', String(count('Tasks'))],
            [
              'Budget entries',
              String(
                count('Other entries') +
                  count('Fertilizers') +
                  count('Seed plans'),
              ),
            ],
          ]}
        />
        {summary.map(([currency, rev, , , cost, profit]) => (
          <p className="mt-4 break-words text-sm" key={String(currency)}>
            Income {money(Number(rev), String(currency))} · Costs{' '}
            {money(Number(cost), String(currency))} ·{' '}
            <strong>Net {money(Number(profit), String(currency))}</strong>
          </p>
        ))}
        {!!plan.books?.length && (
          <label className="mt-4 flex min-h-11 items-center gap-2 text-sm font-semibold">
            <input
              type="checkbox"
              className="h-5 w-5 accent-forest-800"
              checked={finance}
              onChange={(e) => {
                setFinance(e.target.checked);
                setStatus('');
              }}
            />
            Include actual costs, plan vs actual and budget targets
          </label>
        )}
        <label className="mt-4 flex min-h-11 items-center gap-2 text-sm font-semibold">
          <input
            className="h-5 w-5 accent-forest-800"
            type="checkbox"
            checked={notes}
            onChange={(e) => {
              setNotes(e.target.checked);
              setStatus('');
            }}
          />
          Include season notes
        </label>
        {!!count('Stock movements') && (
          <label className="flex min-h-11 items-center gap-2 text-sm font-semibold">
            <input
              type="checkbox"
              className="h-5 w-5 accent-forest-800"
              checked={movementNotes}
              onChange={(e) => {
                setMovementNotes(e.target.checked);
                setStatus('');
              }}
            />
            Include movement notes
          </label>
        )}
        {!!plan.stock?.length && (
          <p className={hint}>
            {count('Inventory')
              ? 'Includes farm-wide stock and its movement history.'
              : 'For inventory, select All fields and All years.'}
          </p>
        )}
        <div className="mt-2 flex flex-wrap gap-2">
          <button
            className={primary + ' disabled:opacity-60'}
            disabled={!!busy}
            onClick={() => download('pdf')}
          >
            Download PDF
          </button>
          <button
            className={btn + ' disabled:opacity-60'}
            disabled={!!busy}
            onClick={() => download('xlsx')}
          >
            Download Excel (.xlsx)
          </button>
        </div>
        <p className={hint + ' mt-3'} role="status">
          {busy ? 'Preparing your report…' : status}
        </p>
        <p className={hint}>
          Files are created in this browser. They include field names, task
          titles and financial details. Keep them private. For a restorable
          copy, use{' '}
          <a className="underline" href="#backup">
            Backup &amp; Restore
          </a>
          .
        </p>
      </div>
      <div className={panel + ' mt-4'}>
        <h3 className={title}>Report contents</h3>
        <p className={hint + ' mt-2'}>
          PDF skips empty sections. Excel includes {report.sheets.length}{' '}
          sheets. The year applies to harvests, budgets, task dates and soil
          sample dates as well as work, service and fuel dates. Field details
          and boundaries reflect the current plan. Choose all fields and all
          years for the current fleet. Coordinates and activity notes are
          omitted.{' '}
          {(plan.trade ||
            plan.books?.some((b) => b.entries.some((e) => e.paidOn))) &&
            'Sales and payments use transaction dates. Reports may include buyers, sample labels and references. Grain tests use sample dates. Contracts use delivery deadlines across all fields. Lot and crop results estimate the cost of sold tonnes by harvest year. Select All fields for monthly cash flow and All years for current stock.'}
        </p>
        <ul className="mt-2 divide-y divide-ink-100">
          {report.sheets.map((s) => (
            <li key={s.title} className={line + ' py-2 text-sm'}>
              {s.title}
              <span>
                {num(s.rows.length)} {s.rows.length === 1 ? 'row' : 'rows'}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
