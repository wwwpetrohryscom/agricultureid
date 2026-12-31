'use client';
import { useRef, useState } from 'react';
import {
  backupLimit,
  capture,
  exportBackup,
  importBackup,
  localRecords,
  restore,
  type Backup as BackupData,
  type Snapshot,
} from '@/lib/library/backup';
import { todayKey } from '@/lib/library/planner';
import { downloadFile } from '@/lib/library/calendar';
import { refresh } from './LibraryControls';
import type { FarmProfile } from './Farm';
import { btn, primary, panel, title } from './PlanForms';
const hint = 'mt-2 text-sm leading-6 text-ink-600';
function stats({ plan, saved }: Pick<BackupData, 'plan' | 'saved'>) {
  return [
    plan.fields.length,
    plan.tasks.length,
    plan.seasons?.filter((r) => r.status === 'recorded').length ?? 0,
    plan.seasons?.filter((r) => r.status === 'planned').length ?? 0,
    plan.books?.reduce((a, b) => a + b.inputs.length, 0) ?? 0,
    plan.books?.reduce((a, b) => a + b.entries.length, 0) ?? 0,
    plan.books?.reduce((a, b) => a + (b.seeds?.length ?? 0), 0) ?? 0,
    plan.tests?.length ?? 0,
    plan.stock?.length ?? 0,
    plan.stock?.reduce((a, i) => a + i.moves.length, 0) ?? 0,
    plan.boundaries?.length ?? 0,
    plan.machines?.length ?? 0,
    plan.runs?.length ?? 0,
    (plan.books ?? []).reduce((n, b) => n + (b.targets?.length ?? 0), 0),
    plan.trade?.lots.length ?? 0,
    plan.trade?.bins.length ?? 0,
    plan.trade?.moves.length ?? 0,
    plan.trade?.sales.length ?? 0,
    plan.trade?.sales.reduce((s, r) => s + r.payments.length, 0) ?? 0,
    plan.trade?.cash.length ?? 0,
    plan.trade?.openings.length ?? 0,
    (plan.books ?? []).reduce(
      (s, b) => s + b.entries.filter((e) => e.paidOn).length,
      0,
    ),
    plan.trade?.quality?.length ?? 0,
    plan.trade?.contracts?.length ?? 0,
    plan.feeding?.groups.length ?? 0,
    plan.feeding?.lots.length ?? 0,
    plan.feeding?.lots.reduce((a, l) => a + l.moves.length, 0) ?? 0,
    plan.feeding?.lines.length ?? 0,
    plan.feeding?.recipes?.length ?? 0,
    plan.feeding?.deliveries?.length ?? 0,
    plan.feeding?.enterprises?.length ?? 0,
    plan.feeding?.production?.length ?? 0,
    saved.length,
  ];
}
function before(data: Snapshot) {
  try {
    return stats(localRecords(data));
  } catch {
    return null;
  }
}
export function Backup({ profiles }: { profiles: FarmProfile[] }) {
  const [preview, setPreview] = useState<{
    data: BackupData;
    old: Snapshot;
    name: string;
  }>();
  const [error, setError] = useState(''),
    [notice, setNotice] = useState('');
  const [farm, setFarm] = useState(true),
    [saved, setSaved] = useState(true),
    [confirm, setConfirm] = useState(false);
  const ticket = useRef(0);
  function reset() {
    ticket.current++;
    setConfirm(false);
    setPreview(undefined);
    setError('');
    setNotice('');
  }
  function download() {
    setNotice('');
    setError('');
    try {
      const contents = JSON.stringify(
        exportBackup(capture(window.localStorage)),
      );
      if (new Blob([contents]).size > backupLimit) throw Error();
      downloadFile(
        'agricultureid-backup-' + todayKey() + '.json',
        contents,
        'application/json',
      );
      setNotice(
        'Backup prepared. Check your downloads and keep the JSON file somewhere private.',
      );
    } catch {
      setError(
        'Could not create a backup. Check that the saved data is readable and downloads are enabled.',
      );
    }
  }
  async function review(file: File) {
    reset();
    const token = ticket.current;
    if (file.size > backupLimit) {
      setError('Choose an AgricultureID JSON backup under 12 MiB.');
      return;
    }
    try {
      const data = importBackup(
        await file.text(),
        new Set(profiles.map((p) => p.path)),
      );
      if (token !== ticket.current) return;
      const old = capture(window.localStorage);
      setFarm(true);
      setSaved(true);
      setPreview({ data, old, name: file.name });
    } catch {
      if (token === ticket.current)
        setError(
          'Cannot read this backup. Choose a valid AgricultureID JSON file and allow browser storage. Nothing was changed.',
        );
    }
  }
  const counts = preview ? stats(preview.data) : [];
  const previous = preview ? before(preview.old) : null;
  return (
    <section aria-label="Backup & Restore" className="mt-5">
      <h2 className="font-serif text-2xl font-bold text-forest-950">
        Backup &amp; Restore
      </h2>
      <p className={hint}>
        Move your farm and saved pages between browsers without signing in.
        Files are read on this device.
      </p>
      <div className="mt-4 grid items-start gap-4 md:grid-cols-[2fr_3fr]">
        <div className={panel}>
          <h3 className={title}>Save a copy</h3>
          <p className={hint}>
            Includes fields, calendar tasks, crop history, rotation plans, seed
            and fertilizer plans, budgets, harvest lots, storage, grain tests,
            livestock, feed lots, allocations, mixes, planned deliveries,
            quotes, production measurements, livestock budgets, contracts,
            sales, payments, cash flow and targets, soil tests, inventory,
            boundaries (including coordinates), field operations, machinery,
            service history, fuel, My Crops, My Fertilizers and other saved
            pages.
          </p>
          <button className={primary + ' mt-4'} onClick={download}>
            Download backup (.json)
          </button>
          <p className={hint}>
            The file is unencrypted. Keep it private. Recently Viewed and
            consent preferences stay in this browser.
          </p>
        </div>
        <div className={panel}>
          <h3 className={title}>Restore from a file</h3>
          <p className={hint}>
            Choose a JSON file to preview it. Save a copy of this browser’s data
            first.
          </p>
          <label className="mt-4 block text-sm font-semibold">
            Backup file
            <input
              className="peer sr-only"
              aria-label="Backup file"

              type="file"
              accept=".json,application/json"
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = '';
                if (file) void review(file);
              }}
            />
            <span className="mt-2 flex min-h-12 cursor-pointer flex-wrap items-center gap-2 rounded-lg border border-forest-100 px-2 py-1 peer-focus-visible:ring-2 peer-focus-visible:ring-forest-700">
              <span className="inline-flex min-h-11 items-center rounded-md bg-forest-50 px-3 text-forest-900">
                Choose file
              </span>
              <span className="min-w-0 break-all font-normal text-ink-600">
                {preview?.name ?? 'JSON · up to 12 MiB'}
              </span>
            </span>
          </label>
          {preview && (
            <div className="mt-3 border-t border-ink-100 pt-4 text-sm">
              <h4 className="font-semibold" role="status">
                Backup preview
              </h4>
              <p className={hint}>
                Created {new Date(preview.data.created).toLocaleString('en')}
              </p>
              <table className="my-3 w-full text-left text-sm">
                <thead>
                  <tr className="text-ink-600">
                    <th>Records</th>
                    <th className="text-right">Here</th>
                    <th className="text-right">File</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    'Fields',
                    'Tasks',
                    'History',
                    'Planned seasons',
                    'Fertilizer rows',
                    'Financial entries',
                    'Seed plans',
                    'Soil tests',
                    'Stock items',
                    'Stock movements',
                    'Field boundaries',
                    'Machines',
                    'Work, service and fuel records',
                    'Budget targets',
                    'Harvest lots',
                    'Storage locations',
                    'Grain movements',
                    'Sales',
                    'Buyer payments',
                    'Cash entries',
                    'Opening balances',
                    'Dated entries',
                    'Grain tests',
                    'Sales contracts',
                    'Livestock groups',
                    'Feed lots',
                    'Feed movements',
                    'Feed allocations',
                    'Feed mixes',
                    'Planned deliveries',
                    'Livestock budgets',
                    'Production records',
                    'Saved pages',
                  ].map((name, i) => (
                    <tr className="border-t border-ink-100" key={name}>
                      <th scope="row" className="py-2 font-normal">
                        {name}
                      </th>
                      <td className="text-right">{previous?.[i] ?? '?'}</td>
                      <td className="text-right font-semibold">{counts[i]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!previous && (
                <p role="alert">
                  Some local data is unreadable. Restoring will overwrite
                  selected records.
                </p>
              )}
              <fieldset>
                <legend className="font-semibold">
                  Replace in this browser
                </legend>
                {(
                  [
                    [
                      'Farm plan, livestock, feed, history, rotation, budgets, harvests, storage, grain tests, contracts, sales, payments, cash flow and targets, soil tests and inventory, boundaries, operations, machinery and fuel',
                      farm,
                      setFarm,
                    ],
                    ['Saved pages', saved, setSaved],
                  ] as const
                ).map(([text, value, set]) => (
                  <label
                    key={text}
                    className="flex min-h-11 items-center gap-2"
                  >
                    <input
                      className="h-5 w-5 shrink-0 accent-forest-800"
                      type="checkbox"
                      checked={value}
                      onChange={(e) => {
                        set(e.target.checked);
                        setConfirm(false);
                      }}
                    />
                    {text}
                  </label>
                ))}
              </fieldset>
              <label className="my-3 flex items-start gap-2 rounded-lg bg-amber-50 p-3 leading-5 text-amber-950">
                <input
                  className="h-5 w-5 shrink-0 accent-forest-800"
                  type="checkbox"
                  checked={confirm}
                  onChange={(e) => setConfirm(e.target.checked)}
                />
                I understand that selected groups will be replaced, even if the
                file has zero entries.
              </label>
              <div className="flex flex-wrap gap-2">
                <button
                  className={primary + ' disabled:opacity-50'}
                  disabled={!confirm || (!farm && !saved)}
                  onClick={() => {
                    try {
                      restore(
                        window.localStorage,
                        preview.old,
                        preview.data,
                        farm,
                        saved,
                      );
                      refresh();
                      reset();
                      setNotice(
                        'Selected data restored. Open My Farm Dashboard to review it.',
                      );
                    } catch (err) {
                      reset();
                      refresh();
                      setError(
                        err instanceof Error
                          ? err.message
                          : 'Check your browser storage.',
                      );
                    }
                  }}
                >
                  Restore selected data
                </button>
                <button className={btn} onClick={reset}>
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      {(error || notice) && (
        <p
          role={error ? 'alert' : 'status'}
          className={
            'mt-4 rounded-lg p-4 text-sm ' +
            (error ? 'bg-amber-50' : 'bg-forest-50')
          }
        >
          {error || notice}
        </p>
      )}
      <a
        className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold underline"
        href="#farm"
      >
        My Farm Dashboard →
      </a>
    </section>
  );
}
