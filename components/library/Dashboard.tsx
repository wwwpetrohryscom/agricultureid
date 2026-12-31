'use client';
import { activityTotals, serviceInfo, isWork } from '@/lib/library/fieldwork';
import { fulfillment } from '@/lib/library/marketing';
import { fieldResult, rollup } from '@/lib/library/finance';
import {
  stock,
  invoice,
  saleState,
  yearOf,
  netTonnes,
  weightSum,
} from '@/lib/library/trade';
import { SeasonOverview } from './SeasonOverview';
import { useHarvestYear } from './HarvestYear';
import { useState } from 'react';
import { replaceById, type Job } from '@/lib/library/planner';
import {
  num,
  money,
  byCurrency,
  measured,
  groupedYields,
} from '@/lib/library/accounts';
import { ledger, seedCoverage } from '@/lib/library/operations';
import { panel, btn, primary, control, title } from './PlanForms';
import { hint, line } from './AccountForms';
import type { RecordsProps } from './RecordTools';
const link =
  'inline-flex min-h-11 items-center text-sm font-semibold text-forest-800 underline underline-offset-4';
function Bar({
  label,
  number,
  max,
  value,
  tone,
}: {
  label: string;
  number: number;
  max: number;
  value: string;
  tone: string;
}) {
  return (
    <div className="mt-3">
      <div className={line + ' mb-1 text-sm'}>
        <span className="min-w-0 break-words">{label}</span>
        <strong className="min-w-0 break-words">{value}</strong>
      </div>
      <div
        className="h-2.5 overflow-hidden rounded-full bg-ink-100"
        aria-hidden="true"
      >
        <div
          className={'h-full rounded-full ' + tone}
          style={{ width: (max ? (number / max) * 100 : 0) + '%' }}
        />
      </div>
    </div>
  );
}
export function Dashboard({
  plan,
  save,
  profiles,
  today,
  pending,
  totals,
  error,
}: RecordsProps & {
  today: string;
  pending: Job[];
  totals: React.ReactNode;
  error: string;
}) {
  const now = Number(today.slice(0, 4)),
    { chosen: year, choose: setYear } = useHarvestYear(now),
    [last, setLast] = useState('');
  const years = [
    ...new Set([
      year,
      now - 1,
      now,
      now + 1,
      ...(plan.books ?? []).map((b) => b.year),
      ...(plan.runs ?? []).map((r) => Number(r.day.slice(0, 4))),
      ...(plan.seasons ?? []).map((s) => s.year),
    ]),
  ].sort((a, b) => b - a);
  const names = new Map(profiles.map((p) => [p.path, p.title]));
  const crop = (s: string) => names.get('/crops/' + s) ?? s;
  const stocks = (plan.stock ?? []).map((item) => ({ item, ...ledger(item) }));
  const low = stocks.filter((r) => r.low || !r.onHand);
  const latest = [...(plan.tests ?? [])].sort((a, b) =>
    b.day.localeCompare(a.day),
  )[0];
  const books = (plan.books ?? []).filter((b) => b.year === year);
  const budgets = byCurrency(books);
  const yields = groupedYields(
    measured(
      (plan.seasons ?? []).filter((s) => s.year === year),
      plan.fields,
      books,
    ),
  ).sort((a, b) => b.tonnes - a.tonnes);
  const trade = plan.trade;
  const results = books.map((b) => fieldResult(b, plan.seasons ?? []));
  const lots = trade?.lots.filter((l) => yearOf(l.day) === year) ?? [];
  const ids = new Set(lots.map((l) => l.id));
  const net = weightSum(lots.map(netTonnes));
  const sold = weightSum(
    trade?.sales.filter((s) => ids.has(s.lot)).map((s) => s.quantity) ?? [],
  );
  const held = weightSum(
    trade
      ? stock(trade)
          .positions.filter((p) => ids.has(p.lot.id))
          .map((p) => p.tonnes)
      : [],
  );
  const lost = weightSum([net, -sold, -held]);
  const untested =
    trade?.lots.filter((l) => !trade.quality?.some((q) => q.lot === l.id))
      .length ?? 0;
  const open = (trade?.contracts ?? [])
    .map((c) => ({ c, ...fulfillment(c, trade?.sales ?? [], today) }))
    .filter((r) => r.left)
    .sort((a, b) => a.c.due.localeCompare(b.c.due));
  const due = (trade?.sales ?? []).filter((s) => invoice(s).due > 0);
  const late = due.filter((s) => saleState(s, today) === 'Overdue');
  const seed = seedCoverage(plan, year);
  const work = (plan.runs ?? []).filter(
    (r) => Number(r.day.slice(0, 4)) === year,
  );
  const activity = activityTotals(work);
  const service = (plan.machines ?? []).filter(
    (m) => serviceInfo(m, plan.runs ?? []).due,
  );

  const task = plan.tasks.find((t) => t.id === last && t.done);
  const fieldName = (id: string) =>
    plan.fields.find((f) => f.id === id)?.name ?? 'General';
  const planned =
    plan.seasons?.filter((s) => s.year === year && s.status === 'planned')
      .length ?? 0;
  function toggle(t: Job) {
    if (
      save({ ...plan, tasks: replaceById(plan.tasks, { ...t, done: !t.done }) })
    )
      setLast(t.done ? '' : t.id);
  }
  return (
    <section aria-label="Farm plan" className="mb-5">
      {error && (
        <p role="alert" className="mb-2 rounded-xl bg-amber-50 p-3">
          {error}
        </p>
      )}
      {totals}
      {plan.feeding && (
        <section className={panel + ' mt-4'}>
          <h3 className={title}>Livestock &amp; feed</h3>
          <p className="my-3">
            {plan.feeding.groups.length} groups · {plan.feeding.lots.length}{' '}
            feed lots · {plan.feeding.lines.length} allocations
          </p>
          <a className={primary} href="#feed-dashboard">
            Feed dashboard →
          </a>{' '}
          <a className={btn} href="#feed-balance">
            Review {plan.feeding.days}-day feed balance →
          </a>
        </section>
      )}
      {!plan.fields.length && (
        <div className={panel + ' mt-4'}>
          <h3 className={title}>Set up your farm</h3>
          <p className={hint + ' mt-1'}>
            Add your first field to plan seed, enter soil results and track
            costs. Inventory and general tasks work without fields.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a className={primary} href="#fields">
              My Fields →
            </a>
            <a className={btn} href="#inventory">
              Add stock →
            </a>
            <a className={btn} href="#backup">
              Restore backup →
            </a>
          </div>
        </div>
      )}
      <div className={line + ' mb-3 mt-6'}>
        <h3 className={title}>Season overview</h3>
        <label className="flex items-center gap-2 whitespace-nowrap text-sm font-semibold">
          Harvest year
          <select
            className={control + ' !mt-0 !w-24'}
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
          >
            {years.map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
        </label>
      </div>
      <section
        className={panel + ' mb-4 [overflow-wrap:anywhere]'}
        aria-label="Harvest and payments"
      >
        <div className={line}>
          <h3 className={title}>Harvest to sale · {year}</h3>
          <span className={hint}>By harvest year</span>
        </div>
        <div
          className="my-4 flex h-3 overflow-hidden rounded-full bg-ink-100"
          aria-hidden="true"
        >
          {net > 0 && (
            <>
              <span
                className="bg-forest-700"
                style={{ width: (100 * sold) / net + '%' }}
              />
              <span
                className="bg-sky-600"
                style={{ width: (100 * held) / net + '%' }}
              />
              <span
                className="bg-amber-500"
                style={{ width: (100 * lost) / net + '%' }}
              />
            </>
          )}
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {(
            [
              ['harvest-tracker', 'Net harvest', net, 'bg-ink-400'],
              ['crop-sales', 'Sold', sold, 'bg-forest-700'],
              ['grain-storage', 'Still in stock', held, 'bg-sky-600'],
              ['grain-storage', 'Storage loss', lost, 'bg-amber-500'],
            ] as const
          ).map(([key, label, value, tone]) => (
            <a
              key={label}
              href={'#' + key}
              className="min-w-0 rounded-xl bg-forest-50 p-3 text-sm text-forest-900 hover:bg-forest-100"
            >
              <span
                className={'mr-1 inline-block h-2 w-2 rounded-full ' + tone}
              />
              {label}
              <strong className="mt-1 block font-serif text-lg">
                {num(value)} t
              </strong>
            </a>
          ))}
        </div>
        {Array.from(new Set(books.map((b) => b.currency))).map((code) => {
          const { actual, incomplete } = rollup(results, code);
          return (
            <a
              key={code}
              className="mt-3 block rounded-xl border border-forest-100 p-3 text-sm hover:bg-forest-50"
              href="#profitability"
            >
              <div className={line}>
                <strong>Field result · {money(actual.net, code)}</strong>
                <span>Profitability →</span>
              </div>
              <p className={hint}>
                Income {money(actual.revenue, code)} · Costs{' '}
                {money(actual.cost, code)}
                {incomplete ? ' · Incomplete field budgets ' + incomplete : ''}
              </p>
            </a>
          );
        })}
        <div className={line + ' mt-5'}>
          <h3 className={title}>Follow up</h3>
          <span className={hint}>All years · {today}</span>
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {[
            [
              'grain-quality',
              'Grain quality',
              untested +
                (untested === 1 ? ' lot without tests' : ' lots without tests'),
            ],
            [
              'sales-contracts',
              'Contracts',
              num(weightSum(open.map((r) => r.left))) +
                ' t to deliver' +
                (open.length
                  ? (open[0]!.c.due < today
                      ? ' · Overdue since '
                      : ' · Next deadline ') + open[0]!.c.due
                  : ''),
            ],
            [
              'crop-sales',
              'Crop sales',
              due.length + ' unpaid · ' + late.length + ' overdue',
            ],
            ['cash-flow', 'Cash flow', 'Monthly balances and forecast'],
          ].map(([key, label, amount]) => (
            <a
              key={key}
              href={'#' + key}
              className="rounded-xl bg-forest-50 p-3 text-sm text-forest-900 hover:bg-forest-100"
            >
              <strong className="block">{label} →</strong>
              {amount}
            </a>
          ))}
        </div>
        {open.some((r) => r.status === 'Overdue') && (
          <a
            href="#sales-contracts"
            className="mt-2 block rounded-lg bg-amber-50 p-3 text-sm font-bold text-amber-950"
          >
            Overdue deliveries ·{' '}
            {open.filter((r) => r.status === 'Overdue').length} →
          </a>
        )}
        {Array.from(new Set(due.map((s) => s.currency))).map((code) => (
          <p key={code} className={hint + ' mt-2'}>
            Receivable ·{' '}
            {money(
              due
                .filter((s) => s.currency === code)
                .reduce((sum, s) => sum + invoice(s).due, 0),
              code,
            )}{' '}
            · Overdue{' '}
            {money(
              late
                .filter((s) => s.currency === code)
                .reduce((sum, s) => sum + invoice(s).due, 0),
              code,
            )}
          </p>
        ))}
      </section>
      <SeasonOverview plan={plan} year={year} />
      <div className="grid min-w-0 gap-4 md:grid-cols-2">
        <section aria-label="Year budget" className={panel}>
          <div className={line}>
            <h4 className={title}>Farm economics</h4>
            <a className={link} href="#economics">
              Budget →
            </a>
          </div>
          <p className={hint}>
            Includes seed and fertilizer estimates where the matching actual
            cost is missing.
          </p>
          {!budgets.length && (
            <p className={hint + ' my-3'}>
              No budget yet for {year}. Add seed, fertilizer, costs or sales to
              see the totals.
            </p>
          )}
          {budgets.map((b) => {
            const fmt = (n: number) => money(n, b.currency),
              max = Math.max(b.cost, b.revenue);
            return (
              <div key={b.currency} className="mb-3">
                <p className="text-sm text-ink-600">Net result · {year}</p>
                <p
                  className={
                    'break-words font-serif text-2xl font-bold ' +
                    (b.profit < 0 ? 'text-amber-900' : 'text-forest-900')
                  }
                >
                  {fmt(b.profit)}
                </p>
                <Bar
                  label="Income"
                  number={b.revenue}
                  max={max}
                  value={fmt(b.revenue)}
                  tone="bg-forest-700"
                />
                <Bar
                  label="Costs"
                  number={b.cost}
                  max={max}
                  value={fmt(b.cost)}
                  tone="bg-amber-500"
                />
                <p className={hint + ' mt-2'}>
                  Estimates used · Seed {fmt(b.seed)} · Fertilizer{' '}
                  {fmt(b.fertilizer)}
                </p>
              </div>
            );
          })}
          <a className={link} href="#reports">
            Export farm reports →
          </a>
        </section>
        <section className={panel} aria-label="Season output">
          <div className={line}>
            <h4 className={title}>Harvests</h4>
            <a className={link} href="#yields">
              Analytics →
            </a>
          </div>
          <p className={hint}>Estimated tonnes · {year}</p>
          {!yields.length && (
            <p className={hint + ' my-3'}>
              Record yield for a harvested crop in Field History to compare
              production.
            </p>
          )}
          {yields.slice(0, 5).map((r) => (
            <Bar
              key={r.crop}
              label={crop(r.crop)}
              number={r.tonnes}
              max={yields[0]!.tonnes}
              value={num(r.tonnes) + ' t · ' + num(r.average!) + ' t/ha'}
              tone="bg-forest-600"
            />
          ))}
          <p className={hint + ' mt-3'}>
            {yields.length > 5 ? 'Top five crops by production. ' : ''}Planned
            seasons · {planned}
          </p>
          <div className={line}>
            <a className={link} href="#history">
              Field history →
            </a>
            <a className={link} href="#rotation">
              Crop rotation →
            </a>
          </div>
        </section>
        <section className={panel + ' md:col-span-2'} aria-label="Seed balance">
          <div className={line}>
            <h4 className={title}>Seed balance · {year}</h4>
            <a href="#seed-plan" className={link}>
              Seed plan →
            </a>
          </div>
          <p className={hint}>
            All planned seed for the year compared with current stock. Check
            earlier sowings and lots before buying.
          </p>
          {seed.map((r) => (
            <div
              key={r.crop}
              className="mt-3 grid min-w-0 grid-cols-2 items-center gap-2 border-t border-ink-100 pt-3 text-sm sm:grid-cols-4"
            >
              <strong className="break-words">{crop(r.crop)}</strong>
              <span>Plan {num(r.kg)} kg</span>
              <span>
                {r.stock === null
                  ? 'No linked stock'
                  : num(r.stock) + ' kg on hand'}
              </span>
              <span
                className={
                  r.short
                    ? 'font-semibold text-amber-900'
                    : 'font-semibold text-forest-800'
                }
              >
                {r.short === null
                  ? '—'
                  : r.short
                    ? num(r.short) + ' kg short'
                    : 'Covered'}
              </span>
            </div>
          ))}
          {!seed.length && (
            <p className="mt-3 text-sm font-medium">
              Add a seed plan and link stock by crop to check coverage.
            </p>
          )}
        </section>
      </div>
      <section
        className={panel + ' mt-4'}
        aria-label="Field work and equipment"
      >
        <h3 className={title}>Field work and equipment</h3>
        <p className={hint + ' mt-1'}>
          Work and fuel use by calendar year. Map and service status are
          current.
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {[
            [
              'farm-map',
              'Farm map',
              (plan.boundaries?.length ?? 0) +
                ' / ' +
                plan.fields.length +
                ' mapped',
            ],
            [
              'field-operations',
              'Field operations',
              work.filter(isWork).length +
                ' jobs · ' +
                num(activity.ha) +
                ' ha',
            ],
            [
              'machinery',
              'Machinery',
              (plan.machines?.length ?? 0) +
                ' tracked · ' +
                service.length +
                ' due',
            ],
            [
              'fuel-tracker',
              'Fuel tracker',
              num(activity.used) +
                ' L used' +
                (activity.perHa === null
                  ? ''
                  : ' · ' + num(activity.perHa) + ' L/ha'),
            ],
          ].map(([to, label, detail]) => (
            <a
              key={to}
              href={'#' + to}
              className={
                'min-w-0 break-words rounded-xl p-3 text-sm hover:underline ' +
                (to === 'machinery' && service.length
                  ? 'bg-amber-50 text-amber-950'
                  : 'bg-forest-50 text-forest-900')
              }
            >
              <strong>{label} →</strong>
              <span className="mt-1 block">{detail}</span>
            </a>
          ))}
        </div>
        {service.length > 0 && (
          <p className="mt-3 break-words text-sm text-amber-950">
            Service due · {service.map((m) => m.name).join(', ')}
          </p>
        )}
      </section>
      <h3 className={title + ' mb-3 mt-6'}>Today on the farm</h3>
      <div className="grid min-w-0 gap-4 md:grid-cols-2">
        <section className={panel} aria-label="Next tasks">
          <div className={line}>
            <h4 className={title}>Next tasks</h4>
            <a href="#calendar" className={link}>
              Calendar →
            </a>
          </div>
          {!pending.length && (
            <p className={hint}>
              No open tasks. Add a date for sowing, scouting or harvest.
            </p>
          )}
          {pending.slice(0, 4).map((t) => (
            <div
              key={t.id}
              className="flex min-w-0 items-center gap-2 border-t border-ink-100 py-2 text-sm"
            >
              <div className="min-w-0 flex-1 break-words">
                <p className="font-semibold">{t.label}</p>
                <p>{fieldName(t.field)}</p>
                <time
                  className={
                    t.day < today
                      ? 'font-semibold text-amber-900'
                      : 'text-ink-600'
                  }
                  dateTime={t.day}
                >
                  {t.day < today
                    ? 'Overdue · '
                    : t.day === today
                      ? 'Today · '
                      : ''}
                  {t.day}
                </time>
              </div>
              <button
                className={btn}
                aria-label={'Complete ' + t.label}
                onClick={() => toggle(t)}
              >
                Done
              </button>
            </div>
          ))}
          {task && (
            <p role="status" className="mt-2 break-words text-sm">
              Completed {task.label}.{' '}
              <button className={link} onClick={() => toggle(task)}>
                Undo
              </button>
            </p>
          )}
        </section>
        <section className={panel} aria-label="Stock and soil">
          <div className={line}>
            <h4 className={title}>Inventory</h4>
            <a className={link} href="#inventory">
              Stock →
            </a>
          </div>
          <p className={hint}>
            {stocks.length} tracked · {low.length} low or empty
          </p>
          {low.slice(0, 3).map(({ item, onHand }) => (
            <p
              className="mt-2 break-words rounded-lg bg-amber-50 p-2 text-sm font-semibold text-amber-900"
              key={item.id}
            >
              {item.label} · {num(onHand)} {item.unit}
            </p>
          ))}
          <div className={line + ' mt-3 border-t border-ink-100 pt-2'}>
            <h4 className={title}>Soil tests</h4>
            <a className={link} href="#soil-tests">
              History →
            </a>
          </div>
          <p className={hint + ' break-words'}>
            {latest
              ? 'Latest · ' +
                fieldName(latest.field) +
                ' · ' +
                latest.day +
                ' · 0–' +
                num(latest.depth) +
                ' cm' +
                (latest.ph !== null ? ' · pH ' + num(latest.ph) : '')
              : 'No samples recorded.'}
          </p>
        </section>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {plan.fields.length > 0 && (
          <a className={btn} href="#fields">
            My Fields →
          </a>
        )}
        <a className={btn} href="#fertilizer-plan">
          Fertilizer plan →
        </a>
        <a className={btn} href="#backup">
          Backup &amp; Restore →
        </a>
      </div>
    </section>
  );
}
