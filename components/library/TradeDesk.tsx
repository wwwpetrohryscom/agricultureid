'use client';
import { QualityLog, Contracts } from './Marketing';
import { Profitability } from './Profitability';
import { useState, useEffect } from 'react';
import { type Plan, realDate, todayKey } from '@/lib/library/planner';
import { emptyTrade, withTrade, stock } from '@/lib/library/trade';
import { type RecordsProps, retry } from './RecordTools';
import { Harvest, Storage } from './HarvestStorage';
import { Sales, CashFlow } from './SalesCash';
import { btn } from './PlanForms';
import { hint } from './AccountForms';
import type { Desk } from './TradeControls';

export const steps = [
  ['harvest-tracker', 'Harvest'],
  ['grain-quality', 'Quality'],
  ['grain-storage', 'Storage'],
  ['sales-contracts', 'Contracts'],
  ['crop-sales', 'Sales'],
  ['cash-flow', 'Cash flow'],
  ['profitability', 'Profit'],
] as const;
export type Step = (typeof steps)[number][0];
export function TradeDesk({
  view,
  ...props
}: RecordsProps & { view: Step; field: string; select: (id: string) => void }) {
  const { plan, save, profiles } = props;
  const [contract, deliver] = useState('');
  const [selection, sell] = useState<string>('');
  const [message, notice] = useState('');
  useEffect(() => {
    notice('');
    if (view !== 'crop-sales') {
      sell('');
      deliver('');
    }
  }, [view]);
  const t = plan.trade ?? emptyTrade();
  const crops = new Map(profiles.map((p) => [p.path, p.title]));
  const d: Desk = {
    ...props,
    t,
    sell: (lot, bin) => sell(lot + '/' + bin),
    inventory: stock(t),
    contract,
    deliver,
    today: todayKey(),
    notice,
    crop: (s) => crops.get('/crops/' + s) ?? s,
    place: (k) => t.bins.find((b) => b.id === k)?.name ?? 'Unassigned',
    name: (k) => plan.fields.find((f) => f.id === k)?.name ?? 'Farm',
    commit(next, message) {
      let result: Plan;
      try {
        result = withTrade(plan, next, realDate);
      } catch (error) {
        const text =
          error instanceof Error ? error.message : 'Check the values.';
        notice(text);
        return text;
      }
      if (!save(result)) {
        notice(retry);
        return retry;
      }
      notice(message);
    },
  };
  return (
    <div className="mt-4 min-w-0 space-y-4 [overflow-wrap:anywhere]">
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-forest-50 p-1 sm:grid-cols-4 xl:grid-cols-8">
        {steps.map(([id, label], i) => (
          <a
            key={id}
            href={'#' + id}
            aria-current={id === view ? 'step' : undefined}
            className={
              'flex min-h-11 items-center justify-center gap-2 rounded-lg text-sm font-semibold ' +
              (id === view
                ? 'bg-forest-800 text-white'
                : 'text-forest-900 hover:bg-white')
            }
          >
            <span className="text-xs opacity-80">0{i + 1}</span>
            {label}
          </a>
        ))}
        <a
          className="flex min-h-11 items-center justify-center gap-2 rounded-lg text-sm font-semibold text-forest-900 hover:bg-forest-100"
          href="#reports"
        >
          <span className="text-xs opacity-80">08</span>Reports
        </a>
      </div>
      {message && (
        <p
          role="status"
          className="rounded-xl border border-forest-100 bg-white p-3 text-sm font-semibold"
        >
          {message}
        </p>
      )}
      {view === 'grain-quality' ? (
        <QualityLog d={d} />
      ) : view === 'sales-contracts' ? (
        <Contracts d={d} />
      ) : view === 'profitability' ? (
        <Profitability d={d} />
      ) : view === 'harvest-tracker' ? (
        <Harvest d={d} />
      ) : view === 'grain-storage' ? (
        <Storage d={d} />
      ) : view === 'crop-sales' ? (
        <Sales
          d={d}
          selection={selection}
          clear={() => {
            sell('');
            deliver('');
          }}
        />
      ) : (
        <CashFlow d={d} />
      )}
      <div className="flex flex-wrap gap-2">
        <a className={btn} href="#reports">
          Export reports →
        </a>
        <a className={btn} href="#backup">
          Back up records →
        </a>
      </div>
      <p className={hint}>
        Saved in this browser. Download a backup before switching devices or
        clearing site data.
      </p>
    </div>
  );
}
