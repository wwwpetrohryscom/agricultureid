'use client';
import { useState } from 'react';
import { type Plan } from '@/lib/library/planner';
import type { FarmProfile } from './Farm';
import { title, primary, panel, control } from './PlanForms';
import { Budget } from './Budget';
import { YieldAnalytics } from './YieldAnalytics';
import { FarmReports } from './FarmReports';
import { hint } from './AccountForms';
export const tools = {
  'fertilizer-plan': [
    'My Fertilizer Plan',
    'Plan product quantities and label nutrients for one field and harvest year.',
  ],
  economics: [
    'My Farm Economics',
    'Track income and costs for the harvest year. Planned fertilizer is counted once.',
  ],
  yields: [
    'My Yield Analytics',
    'Compare recorded harvests of the same crop across years and fields.',
  ],
  reports: [
    'My Farm Reports',
    'Export a readable PDF or a spreadsheet with filterable sheets.',
  ],
} as const;
export type Tool = keyof typeof tools;
export function isTool(view: string): view is Tool {
  return Object.hasOwn(tools, view);
}
export function Business({
  view,
  profiles,
  plan,
  save,
  field,
  select,
  year,
}: {
  view: Tool;
  profiles: FarmProfile[];
  plan: Plan;
  save: (p: Plan) => boolean;
  field: string;
  select: (id: string) => void;
  year: number;
}) {
  const [chosen, setChosen] = useState(year);
  const [allYears, setAllYears] = useState(true);
  const budget = view === 'fertilizer-plan' || view === 'economics';
  const active =
    plan.fields.find((f) => f.id === field) ??
    (budget ? plan.fields[0] : undefined);
  const years = [
    ...new Set([
      chosen,
      ...Array.from({ length: 31 }, (_, i) => year + 10 - i),
      ...(plan.books?.map((b) => b.year) ?? []),
      ...(plan.seasons?.map((s) => s.year) ?? []),
      ...plan.tasks.map((t) => Number(t.day.slice(0, 4))),
    ]),
  ].sort((a, b) => b - a);
  const crops = new Map(
    profiles
      .filter((p) => p.path.startsWith('/crops/'))
      .map((p) => [p.path.slice(7), p.title]),
  );
  const cropName = (slug: string) => crops.get(slug) ?? slug;
  const [name, details] = tools[view];
  const noFields = !plan.fields.length && view !== 'reports';
  return (
    <section className="mt-5 min-w-0" aria-label={name}>
      <h2 className="font-serif text-2xl font-bold text-forest-950">{name}</h2>
      <p className={hint + ' mt-2'}>{details}</p>
      {noFields ? (
        <div className={panel + ' mt-4'}>
          <h3 className={title}>Start with a field</h3>
          <p className={hint + ' my-2'}>
            Add a name and area, then come back to this tool.
          </p>
          <a className={primary} href="#fields">
            My Fields →
          </a>
        </div>
      ) : (
        <>
          <div className="mt-4 flex flex-wrap items-end gap-3 text-sm font-semibold">
            <label className="min-w-0 flex-1 basis-52">
              Field
              <select
                className={control}
                value={active?.id ?? ''}
                onChange={(e) => select(e.target.value)}
              >
                {!budget && <option value="">All fields</option>}
                {plan.fields.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name}
                  </option>
                ))}
              </select>
            </label>
            {view !== 'yields' && (
              <label className="min-w-32">
                Harvest year
                <select
                  className={control}
                  value={view === 'reports' && allYears ? '' : chosen}
                  onChange={(e) => {
                    setAllYears(!e.target.value);
                    if (e.target.value) setChosen(Number(e.target.value));
                  }}
                >
                  {view === 'reports' && <option value="">All years</option>}
                  {years.map((y) => (
                    <option key={y}>{y}</option>
                  ))}
                </select>
              </label>
            )}
          </div>
          {budget && active ? (
            <Budget
              key={view + active.id + chosen}
              field={active}
              year={chosen}
              inputs={view === 'fertilizer-plan'}
              plan={plan}
              save={save}
              profiles={profiles}
              cropName={cropName}
            />
          ) : view === 'yields' ? (
            <YieldAnalytics
              key={field}
              field={active?.id ?? ''}
              plan={plan}
              cropName={cropName}
            />
          ) : (
            <FarmReports
              key={field + ':' + chosen + allYears}
              plan={plan}
              field={active?.id ?? ''}
              year={allYears ? null : chosen}
              cropName={cropName}
            />
          )}
        </>
      )}
    </section>
  );
}
