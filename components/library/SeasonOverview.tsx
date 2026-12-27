'use client';
import { useContext, useState } from 'react';
import { hectares, money, num } from '@/lib/library/accounts';
import { fieldResult } from '@/lib/library/finance';
import type { Boundary, Point } from '@/lib/library/boundaries';
import type { Plan } from '@/lib/library/planner';
import { SeasonChart } from './FinanceCharts';
import { HarvestYear } from './HarvestYear';
import { hint, line } from './AccountForms';
import { btn, control, panel, title } from './PlanForms';

// Fit a north-up local sketch into a fixed viewport. Never fetch map tiles.
function project(shapes: Boundary[]) {
  let west = Infinity,
    east = -Infinity,
    north = -Infinity,
    south = Infinity;
  for (const { points } of shapes)
    for (const [x, y] of points) {
      west = Math.min(west, x);
      east = Math.max(east, x);
      north = Math.max(north, y);
      south = Math.min(south, y);
    }
  const cos = Math.cos(((north + south) * Math.PI) / 360);
  const scale = Math.min(428 / ((east - west) * cos), 192 / (north - south));
  return ([x, y]: Point) =>
    [
      230 + (x - (east + west) / 2) * scale * cos,
      112 - (y - (north + south) / 2) * scale,
    ].join(',');
}
export function SeasonOverview({ plan, year }: { plan: Plan; year: number }) {
  const { request } = useContext(HarvestYear);
  const [selection, setSelection] = useState('');
  const field = plan.fields.find((f) => f.id === selection);
  const selected = field?.id ?? '';
  const shapes = plan.boundaries ?? [];
  const names = new Map(plan.fields.map((f) => [f.id, f.name]));
  const point = shapes.length ? project(shapes) : undefined;
  const book = plan.books?.find((b) => b.year === year && b.field === selected);
  const result = book && fieldResult(book, plan.seasons ?? []);
  const open = () => request?.(selected);
  return (
    <div className="mb-4 grid min-w-0 gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <section className={panel} aria-label="Farm overview map">
        <div className={line}>
          <h4 className={title}>Fields at a glance</h4>
          <a href="#farm-map" onClick={open} className={btn}>
            Open map →
          </a>
        </div>
        {point ? (
          <svg
            className="mt-3 w-full rounded-xl bg-forest-50"
            viewBox="0 0 460 224"
            aria-label="Select a field boundary"
          >
            <defs>
              <pattern
                id="local-grid"
                width="23"
                height="23"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M23 0H0V23"
                  fill="none"
                  stroke="#d7e5d9"
                  strokeWidth="1.5"
                />
              </pattern>
            </defs>
            <rect width="460" height="224" fill="url(#local-grid)" />
            {shapes.map((shape) => (
              <polygon
                key={shape.field}
                role="button"
                aria-pressed={selected === shape.field}
                aria-label={'Select ' + names.get(shape.field)}
                tabIndex={0}
                points={shape.points.map(point).join(' ')}
                strokeWidth="2"
                stroke="#1b513c"
                fill={shape.field === selected ? '#e7ab47' : '#66a981'}
                fillOpacity={0.83}
                className="cursor-pointer hover:opacity-80 focus:stroke-black"
                onClick={() => setSelection(shape.field)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelection(shape.field);
                  }
                }}
              >
                <title>{names.get(shape.field)}</title>
              </polygon>
            ))}
            <text x="9" y="19" fontSize="13" fill="#204b3a">
              ↑ N
            </text>
          </svg>
        ) : (
          <div className="my-3 rounded-xl bg-forest-50 p-4">
            <p className={hint}>
              Select a field to review its season. Draw boundaries in My Farm
              Map to see them here.
            </p>
            {!plan.fields.length && (
              <a href="#fields" className={btn + ' mt-2'}>
                Add a field →
              </a>
            )}
          </div>
        )}
        {!!plan.fields.length && (
          <label className="mt-2 block text-sm font-semibold">
            Dashboard field
            <select
              className={control}
              value={selected}
              onChange={(e) => setSelection(e.target.value)}
            >
              <option value="">All fields</option>
              {plan.fields.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </select>
          </label>
        )}
        {field ? (
          <p className={hint + ' mt-2'}>
            {num(book?.ha ?? hectares(field))} ha ·{' '}
            {result && book
              ? 'Cost per ha ' +
                money(result.perHa, book.currency) +
                ' · Cost per tonne ' +
                money(result.perTonne, book.currency)
              : 'No costs or plan for ' + year}
          </p>
        ) : (
          <p className={hint + ' mt-2'}>
            {shapes.length} of {plan.fields.length} fields mapped · Current
            boundaries
          </p>
        )}
        <p className={hint}>
          Selection applies to season performance and these links. Farm totals
          below include all fields.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            ['costs', 'Costs'],
            ['budget-planner', 'Budget planner'],
            ['analytics', 'Analytics'],
          ].map(([href, name]) => (
            <a key={href} href={'#' + href} className={btn} onClick={open}>
              {name} →
            </a>
          ))}
        </div>
      </section>
      <SeasonChart
        plan={plan}
        field={selected}
        year={year}
        baseline={year - 1}
      />
    </div>
  );
}
