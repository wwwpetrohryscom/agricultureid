'use client';
import { useEffect, useRef, useState } from 'react';
import { farmGroups } from '@/lib/library/sections';
import { control } from './PlanForms';

export function FarmNav({ view }: { view: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [query, search] = useState('');
  const [group, showGroup] = useState(0);
  useEffect(() => {
    search('');
  }, [view]);
  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    const selected = container
      .querySelector<HTMLElement>('[aria-current="page"]')
      ?.closest('nav');
    const align = () => {
      const index =
        selected && !query
          ? Array.from(container.children).indexOf(selected)
          : 0;
      showGroup(Math.max(index, 0));
      container.scrollLeft = selected && !query ? selected.offsetLeft : 0;
    };
    align();
    window.addEventListener('resize', align);
    return () => window.removeEventListener('resize', align);
  }, [view, query]);
  const q = query.toLowerCase().trim();
  const synonyms: Record<string, string> = {
    'feed-mix-comparison': 'compare recipe ration blend',
    'feed-purchase-planner': 'orders buy supplier lead time',
    'livestock-production': 'milk eggs wool meat weight gain',
    'feed-efficiency': 'conversion ratio intake performance',
    'farm-feed-reports': 'pdf csv inventory export',
    'feed-dashboard': 'ration cover shortage overview',
    'feed-mix': 'recipe blend ration protein ingredients',
    'feed-planning-calendar': 'feed delivery arrivals schedule purchases',
    'livestock-economics': 'profit margin costs sales break even',
    livestock: 'herd flock animal groups',
    'feed-balance': 'ration demand supply days forage shortage',
    'feed-inventory': 'forage hay silage feed stock',
    'grain-quality': 'moisture protein drying test weight impurities lab',
    'sales-contracts': 'agreement delivery deadline buyer',
    profitability: 'margin result return profit per tonne by lot',
    'crop-sales': 'invoice payment buyer',
  };
  const groups = farmGroups
    .map((g) => ({
      ...g,
      items: g.items.filter(([id, label]) =>
        (g.title + ' ' + label + ' ' + (synonyms[id] ?? ''))
          .toLowerCase()
          .includes(q),
      ),
    }))
    .filter((g) => g.items.length);
  return (
    <section
      className="mb-3 rounded-2xl border border-forest-100 bg-white p-3"
      aria-label="Farm tools"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-serif text-xl font-bold text-forest-950">
          Farm tools
        </h2>
        <label className="min-w-0 flex-1 basis-44 sm:max-w-sm">
          <span className="sr-only">Find a farm tool</span>
          <input
            type="search"
            autoComplete="off"
            placeholder="Find a tool"
            className={control + ' !mt-0'}
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
      </div>
      {!q && (
        <div className="mt-2 grid grid-cols-2 gap-1 lg:hidden">
          {farmGroups.map((g, i) => (
            <button
              aria-pressed={i === group}
              className={
                'min-h-11 rounded-lg px-1 text-sm font-semibold last:col-span-2 ' +
                (i === group
                  ? 'bg-forest-800 text-white'
                  : 'bg-forest-50 text-forest-900')
              }
              key={g.title}
              onClick={() => {
                showGroup(i);
                const el = ref.current;
                if (el)
                  el.scrollLeft = (el.children[i] as HTMLElement).offsetLeft;
              }}
            >
              {g.title}
            </button>
          ))}
        </div>
      )}
      <div
        className={
          'relative mt-3 gap-3 ' +
          (q
            ? 'grid sm:grid-cols-2 lg:grid-cols-5'
            : 'flex snap-x snap-mandatory overflow-x-auto lg:grid lg:grid-cols-5')
        }
        ref={ref}
        onScroll={(e) => {
          const el = e.currentTarget;
          if (!q && el.scrollWidth > el.clientWidth) {
            showGroup(
              Math.round(
                el.scrollLeft / (el.children[1] as HTMLElement).offsetLeft,
              ),
            );
          }
        }}
      >
        {groups.map((g) => (
          <nav
            key={g.title}
            aria-label={g.title}
            className="min-w-0 shrink-0 basis-full snap-start"
          >
            <h3 className="mb-1 border-b border-forest-100 pb-2 text-sm font-bold text-forest-900">
              {g.title}
            </h3>
            <div className="grid grid-cols-2 gap-1 lg:grid-cols-1">
              {g.items.map(([id, label]) => (
                <a
                  key={id}
                  href={'#' + id}
                  onClick={() => search('')}
                  aria-current={view === id ? 'page' : undefined}
                  className={
                    'flex min-h-11 items-center rounded-lg px-2 py-1 text-sm font-semibold ' +
                    (view === id
                      ? 'bg-forest-800 text-white'
                      : 'text-forest-900 hover:bg-forest-50')
                  }
                >
                  {label}
                </a>
              ))}
            </div>
          </nav>
        ))}
      </div>
      {!groups.length && (
        <p role="status" className="text-sm">
          No matching tools.{' '}
          <button className="min-h-11 underline" onClick={() => search('')}>
            Show all tools
          </button>
        </p>
      )}
    </section>
  );
}
