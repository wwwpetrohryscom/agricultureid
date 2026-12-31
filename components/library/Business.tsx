'use client';
import dynamic from 'next/dynamic';
import { Finance } from './Finance';
import { Analytics } from './Analytics';
import { Fleet, Log } from './WorkLog';
import { SeedPlan } from './SeedPlan';
import { SoilTests } from './SoilTests';
import { Inventory } from './Inventory';
import { useHarvestYear } from './HarvestYear';
import { type Plan } from '@/lib/library/planner';
import type { FarmProfile } from './Farm';
import { title, primary, panel, control } from './PlanForms';
import { Budget } from './Budget';
import { YieldAnalytics } from './YieldAnalytics';
import { FarmReports } from './FarmReports';
import { hint } from './AccountForms';
const FeedDesk = dynamic(() => import('./FeedDesk'), {
  ssr: false,
  loading: () => <p role="status">Opening feed records…</p>,
});
const TradeDesk = dynamic(
  () => import('./TradeDesk').then((m) => m.TradeDesk),
  { ssr: false, loading: () => <p role="status">Opening farm records…</p> },
);
const FarmMap = dynamic(() => import('./FarmMap'), {
  ssr: false,
  loading: () => <p role="status">Opening the map…</p>,
});
export const tools = {
  'feed-mix-comparison': [
    'My Feed Mix Comparison',
    'Compare two to four saved mixes for one group using dry matter, protein and daily cost.',
  ],
  'feed-purchase-planner': [
    'My Feed Purchase Planner',
    'Find the first shortage, check order deadlines and schedule a quoted load.',
  ],
  'livestock-production': [
    'My Livestock Production',
    'Record daily group output and measured feed intake. Track milk, eggs, weight gain, meat or wool.',
  ],
  'feed-efficiency': [
    'My Feed Efficiency',
    'Match output with consumed dry matter for the same group, product and dates.',
  ],
  'farm-feed-reports': [
    'My Farm Feed Reports',
    'Export feed stocks, planned purchases, mixes and production records as PDF or CSV.',
  ],
  'feed-dashboard': [
    'My Farm Feed Dashboard',
    'See daily demand, projected shortages, pending deliveries and group margins together.',
  ],
  'feed-mix': [
    'My Feed Mix',
    'Build a daily mix from your lots. Check dry matter, protein and cost before updating group allocations.',
  ],
  'feed-planning-calendar': [
    'My Feed Planning Calendar',
    'Schedule deliveries and see which lots may run short before the next load arrives.',
  ],
  'livestock-economics': [
    'My Livestock Economics',
    'Estimate the margin after planned feed and other entered costs for each group.',
  ],
  livestock: [
    'My Livestock',
    'Group animals by species and production stage. Enter your own daily dry matter target per head.',
  ],
  'feed-inventory': [
    'My Feed Inventory',
    'Track as-fed kilograms by lot, record movements and check dry matter. This ledger is separate from grain storage and general inventory.',
  ],
  'feed-cost-calculator': [
    'My Feed Cost Calculator',
    'Compare delivered cost by dry matter and protein. See planned feeding costs by group and currency.',
  ],
  'feed-balance': [
    'My Farm Feed Balance',
    'Assign feed lots to groups, then check planned dry matter, days of cover and purchases needed.',
  ],
  'grain-quality': [
    'My Grain Quality',
    'Compare moisture, protein, test weight and impurities by lot. Estimate water loss before drying.',
  ],
  'sales-contracts': [
    'My Sales Contracts',
    'Track fixed-price commitments, delivery deadlines and outstanding tonnes. Link actual deliveries in Crop Sales.',
  ],
  profitability: [
    'My Farm Profitability',
    'Review results by harvest year, field, crop and lot. Only recorded costs and income count.',
  ],
  'harvest-tracker': [
    'My Harvest Tracker',
    'Record each load by field and crop. Net tonnes go into stock and update yields where no manual history exists.',
  ],
  'grain-storage': [
    'My Grain Storage',
    'Check available grain by lot and location. Move grain between stores or record physical losses.',
  ],
  'crop-sales': [
    'My Crop Sales',
    'Track deliveries, buyers and payment deadlines. Record receipts against each sale.',
  ],
  'cash-flow': [
    'My Farm Cash Flow',
    'Compare actual and projected balances by month. Each currency has its own ledger.',
  ],
  'farm-map': [
    'My Farm Map',
    'Plot a field, check its area and perimeter or move a boundary between devices with GeoJSON.',
  ],
  'field-operations': [
    'My Field Operations',
    'Log completed work by field. Enter fuel here once to see it in My Fuel Tracker.',
  ],
  machinery: [
    'My Machinery',
    'Track equipment hours, maintenance history and the next service.',
  ],
  'fuel-tracker': [
    'My Fuel Tracker',
    'Record purchases and use separately. Fuel logged during field work appears here automatically.',
  ],
  'seed-plan': [
    'My Seed Plan',
    'Calculate seed needs and costs by field and harvest year. Compare them with your current inventory.',
  ],
  'soil-tests': [
    'My Soil Tests',
    'Track lab results over time for one field, including sample depth, method and units.',
  ],
  inventory: [
    'My Farm Inventory',
    'Track stock across the farm. Record receipts and usage without changing budgets or field plans.',
  ],
  'fertilizer-plan': [
    'My Fertilizer Plan',
    'Plan product quantities and label nutrients for one field and harvest year.',
  ],
  costs: [
    'My Farm Costs',
    'Record incurred costs and income by field and harvest year. Check cost per hectare and per harvested tonne.',
  ],
  'budget-planner': [
    'My Farm Budget Planner',
    'Set income and expense targets for a field. Compare them with actual entries as the season progresses.',
  ],
  analytics: [
    'My Farm Analytics',
    'Compare field costs, crop yields and machine efficiency across two seasons. Choose a field or review the farm by currency.',
  ],
  economics: [
    'My Farm Economics',
    'Review the harvest year using actual entries plus seed and fertilizer estimates where the corresponding actual cost is missing.',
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
  const { chosen, choose, selected } = useHarvestYear(year);
  const allYears = !selected;
  const budget = view === 'fertilizer-plan' || view === 'economics';
  const single =
    budget ||
    view === 'costs' ||
    view === 'budget-planner' ||
    view === 'farm-map' ||
    view === 'seed-plan' ||
    view === 'soil-tests';
  const active =
    plan.fields.find((f) => f.id === field) ??
    (single ? plan.fields[0] : undefined);
  const years = [
    ...new Set([
      chosen,
      ...Array.from({ length: 31 }, (_, i) => year + 10 - i),
      ...(plan.books?.map((b) => b.year) ?? []),
      ...(plan.seasons?.map((s) => s.year) ?? []),
      ...(plan.runs ?? []).map((r) => Number(r.day.slice(0, 4))),
      ...(plan.tests ?? []).map((t) => Number(t.day.slice(0, 4))),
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
  const noFields =
    !plan.fields.length && view !== 'reports' && view !== 'analytics';
  return (
    <section className="mt-5 min-w-0" aria-label={name}>
      <h2 className="font-serif text-2xl font-bold text-forest-950">{name}</h2>
      <p className={hint + ' mt-2'}>{details}</p>
      {view === 'feed-mix-comparison' ||
      view === 'feed-purchase-planner' ||
      view === 'livestock-production' ||
      view === 'feed-efficiency' ||
      view === 'farm-feed-reports' ||
      view === 'feed-dashboard' ||
      view === 'feed-mix' ||
      view === 'feed-planning-calendar' ||
      view === 'livestock-economics' ||
      view === 'feed-inventory' ||
      view === 'feed-balance' ||
      view === 'livestock' ||
      view === 'feed-cost-calculator' ? (
        <FeedDesk
          key={view}
          view={view}
          plan={plan}
          save={save}
          cropName={cropName}
        />
      ) : view === 'grain-quality' ||
        view === 'sales-contracts' ||
        view === 'profitability' ||
        view === 'harvest-tracker' ||
        view === 'grain-storage' ||
        view === 'crop-sales' ||
        view === 'cash-flow' ? (
        <TradeDesk
          view={view}
          plan={plan}
          save={save}
          profiles={profiles}
          field={field}
          select={select}
        />
      ) : view === 'machinery' ? (
        <Fleet plan={plan} save={save} />
      ) : view === 'fuel-tracker' || view === 'field-operations' ? (
        <Log
          key={view}
          plan={plan}
          save={save}
          fuelView={view === 'fuel-tracker'}
          initialField={field}
        />
      ) : view === 'farm-map' && active ? (
        <FarmMap plan={plan} save={save} field={active} select={select} />
      ) : view === 'inventory' ? (
        <Inventory
          plan={plan}
          save={save}
          profiles={profiles}
          showAll={() => {
            select('');
            choose(undefined);
          }}
        />
      ) : noFields ? (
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
                {!single && <option value="">All fields</option>}
                {plan.fields.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name}
                  </option>
                ))}
              </select>
            </label>
            {view !== 'yields' && view !== 'soil-tests' && (
              <label className="min-w-32">
                Harvest year
                <select
                  className={control}
                  value={view === 'reports' && allYears ? '' : chosen}
                  onChange={(e) => {
                    choose(e.target.value ? Number(e.target.value) : undefined);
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
          {view === 'analytics' ? (
            <Analytics
              plan={plan}
              field={active?.id ?? ''}
              year={chosen}
              years={years}
              cropName={cropName}
              select={select}
            />
          ) : (view === 'costs' || view === 'budget-planner') && active ? (
            <Finance
              key={view + ':' + active.id + ':' + chosen}
              plan={plan}
              field={active}
              year={chosen}
              save={save}
              planned={view === 'budget-planner'}
              cropName={cropName}
            />
          ) : view === 'soil-tests' && active ? (
            <SoilTests key={active.id} field={active} plan={plan} save={save} />
          ) : view === 'seed-plan' && active ? (
            <SeedPlan
              key={active.id + ':' + chosen}
              year={chosen}
              field={active}
              plan={plan}
              profiles={profiles}
              cropName={cropName}
              save={save}
            />
          ) : budget && active ? (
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
