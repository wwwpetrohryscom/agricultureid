'use client';
import { useState } from 'react';
import {
  realDate,
  replaceById,
  todayKey,
  type Field,
} from '@/lib/library/planner';
import { num } from '@/lib/library/accounts';
import {
  readTests,
  previousSample,
  type SoilTest,
} from '@/lib/library/operations';
import { decimal } from '@/lib/comparison/nutrient-cost';
import { primary, btn, panel, title, id, control } from './PlanForms';
import { hint, line, note, Quantity } from './AccountForms';
import {
  RecordForm,
  RowActions,
  asText,
  retry,
  type RecordsProps,
} from './RecordTools';

const measures = [
  ['ph', 'pH', ''],
  ['organic', 'Organic matter', '%'],
  ['n', 'Nitrate N', 'mg/kg'],
  ['p', 'Phosphorus (P)', 'mg/kg'],
  ['k', 'Potassium (K)', 'mg/kg'],
] as const;
const entry = (s: string) => (s.trim() ? (decimal(s) ?? NaN) : null);
function TestForm({
  field,
  existing,
  cancel,
  commit,
}: {
  field: string;
  existing?: SoilTest;
  cancel: () => void;
  commit: (row: SoilTest) => boolean;
}) {
  const [day, setDay] = useState(existing?.day ?? todayKey()),
    [depth, setDepth] = useState(asText(existing?.depth)),
    [method, setMethod] = useState(existing?.method ?? '');
  const [data, setData] = useState({
    ph: asText(existing?.ph),
    organic: asText(existing?.organic),
    n: asText(existing?.n),
    p: asText(existing?.p),
    k: asText(existing?.k),
  });
  return (
    <RecordForm
      heading={existing ? 'Edit soil test' : 'New soil test'}
      submit="Save soil test"
      cancel={cancel}
      commit={() => {
        if (!realDate(day) || day > todayKey())
          return 'Enter a valid sample date up to today.';
        const row: SoilTest = {
          id: existing?.id ?? id(),
          field,
          day,
          depth: decimal(depth) ?? 0,
          method: method.trim(),
          ph: entry(data.ph),
          organic: entry(data.organic),
          n: entry(data.n),
          p: entry(data.p),
          k: entry(data.k),
        };
        if (row.depth < 0.01)
          return 'Enter the sample depth from the surface in cm.';
        if (measures.every(([k]) => row[k] === null))
          return 'Enter at least one test result.';
        try {
          readTests([row], new Set([field]), realDate);
        } catch {
          return 'Check results. Use pH 0–14, organic matter 0–100% and non-negative mg/kg values.';
        }
        if (!commit(row)) return retry;
      }}
    >
      <label>
        Sample date
        <input
          type="date"
          className={control}
          max={todayKey()}
          value={day}
          onChange={(e) => setDay(e.target.value)}
        />
      </label>
      <Quantity
        label="Depth from surface (cm)"
        value={depth}
        change={setDepth}
      />
      <label className="sm:col-span-2">
        Lab and method (optional)
        <input
          className={control}
          maxLength={100}
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          placeholder="Lab, extractant and pH method"
        />
      </label>
      <div className={note}>
        Copy only results with matching units and methods. Leave missing results
        blank. Use elemental P and K in mg/kg.
      </div>
      {measures.map(([k, label, unit]) => (
        <Quantity
          key={k}
          label={label + (unit ? ' (' + unit + ')' : '')}
          value={data[k]}
          change={(v) => setData({ ...data, [k]: v })}
        />
      ))}
    </RecordForm>
  );
}
export function SoilTests({
  field,
  plan,
  save,
}: Pick<RecordsProps, 'plan' | 'save'> & { field: Field }) {
  const rows = plan.tests ?? [];
  const list = rows
    .filter((t) => t.field === field.id)
    .sort((a, b) => b.day.localeCompare(a.day));
  const [edit, setEdit] = useState<string>(),
    [status, setStatus] = useState('');
  function commit(tests: SoilTest[], message: string) {
    if (!save({ ...plan, tests })) return false;
    setEdit(undefined);
    setStatus(message);
    return true;
  }
  return (
    <>
      <div className={line + ' mt-4'}>
        {edit === undefined && (
          <button
            className={primary}
            onClick={() => {
              setStatus('');
              setEdit('');
            }}
          >
            + Add soil test
          </button>
        )}
        <a className={btn} href="#fertilizer-plan">
          Fertilizer plan →
        </a>
        <a className={btn} href="#reports">
          Reports →
        </a>
      </div>
      {edit !== undefined && (
        <TestForm
          key={edit}
          field={field.id}
          existing={list.find((t) => t.id === edit)}
          cancel={() => setEdit(undefined)}
          commit={(row) => commit(replaceById(rows, row), 'Soil test saved.')}
        />
      )}
      <p className={hint + ' mt-2'} role="status">
        {status}
      </p>
      {!list.length && (
        <div className={panel + ' mt-3'}>
          <h3 className={title}>Start your soil history</h3>
          <p className={hint + ' mt-2'}>
            Save at least one result from a lab report. Include a lab and method
            name to compare future samples from the same depth.
          </p>
        </div>
      )}
      {list.map((row, i) => {
        const previous = previousSample(list, row);
        return (
          <article className={panel + ' mt-4'} key={row.id}>
            <div className={line}>
              <div className="min-w-0 break-words">
                <p className="text-xs font-semibold uppercase tracking-wide text-forest-700">
                  {i === 0 ? 'Latest sample' : 'Sample'} · 0–{num(row.depth)} cm
                </p>
                <h3 className={title + ' mt-1'}>{row.day}</h3>
                <p className={hint}>{row.method || 'Method not recorded'}</p>
              </div>
              <RowActions
                name={'soil test ' + row.day}
                edit={() => {
                  setStatus('');
                  setEdit(row.id);
                }}
                remove={() =>
                  commit(
                    rows.filter((t) => t.id !== row.id),
                    'Soil test removed.',
                  )
                }
              />
            </div>
            <dl className="mt-4 grid min-w-0 grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {measures.map(([key, label, unit]) => {
                const v = row[key],
                  prior = previous?.[key],
                  delta =
                    prior != null && v != null
                      ? Number((v - prior).toFixed(4))
                      : null;
                return (
                  <div
                    key={key}
                    className="min-w-0 break-words rounded-xl bg-forest-50 p-3"
                  >
                    <dt className="text-sm">{label}</dt>
                    <dd className="mt-1 text-lg font-bold text-forest-950">
                      {v === null ? '—' : num(v)}{' '}
                      {v !== null && <span className="text-xs">{unit}</span>}
                    </dd>
                    {delta !== null && (
                      <dd className="mt-1 text-xs font-semibold text-forest-800">
                        {delta > 0 ? '+' : ''}
                        {num(delta)} {key === 'organic' ? 'pp' : unit}
                      </dd>
                    )}
                  </div>
                );
              })}
            </dl>
            <p className={hint + ' mt-3'}>
              {previous
                ? 'Change from ' +
                  previous.day +
                  ' at the same depth and recorded method. Organic matter changes are in percentage points (pp).'
                : 'No earlier test at this depth with a matching recorded method.'}{' '}
              A dash means no result was entered.
            </p>
          </article>
        );
      })}
      <p className={hint + ' mt-4'}>
        Confirm sampling locations, methods and units with your lab. Results are
        a record of your samples. No fertilizer dose is inferred.
      </p>
    </>
  );
}
