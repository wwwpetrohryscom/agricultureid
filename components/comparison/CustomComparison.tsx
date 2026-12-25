'use client';
import { useEffect, useState } from 'react';
import { ComparisonTable } from './ComparisonTable';
import { NutrientCost } from './NutrientCost';
import { useLibrary, SaveButton } from '@/components/library/LibraryControls';
import {
  assembleCustomComparison,
  customMatrixPath,
  parseCustomQuery,
  validCustomIds,
  MAX_CUSTOM_IDS,
  type CustomMatrix,
} from '@/lib/comparison/custom';
import type { ComparisonEntityType } from '@/types/comparison';

const choices: [ComparisonEntityType, string][] = [
  ['crop', 'Crops'],
  ['fertilizer', 'Fertilizers'],
  ['breed', 'Breeds'],
  ['cultivar', 'Varieties'],
  ['soil', 'Soils'],
  ['country', 'Countries'],
];
const examples: Partial<Record<ComparisonEntityType, string[]>> = {
  crop: ['wheat', 'maize', 'rice'],
  fertilizer: ['urea', 'ammonium-sulfate'],
  country: ['USA', 'UKR'],
};
const plain =
  'inline-flex min-h-11 items-center justify-center rounded-lg border border-forest-100 bg-white px-3 py-2 text-sm font-semibold text-forest-800 hover:border-forest-500';
const dark =
  'inline-flex min-h-11 items-center justify-center rounded-lg bg-forest-800 px-3 py-2 text-sm font-semibold text-white hover:bg-forest-900';
const clean = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
export function CustomComparison() {
  const [category, setCategory] = useState<ComparisonEntityType>();
  const [matrix, setMatrix] = useState<CustomMatrix>();
  const [ids, setIds] = useState<string[]>([]);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  const [search, setSearch] = useState('');
  const [copied, setCopied] = useState('');
  const [onlySaved, setOnlySaved] = useState(false);
  const { saved } = useLibrary();
  useEffect(() => {
    const read = () => {
      const incoming = location.hash.startsWith('#pick=')
        ? location.hash.slice(6)
        : '';
      const parsed = parseCustomQuery(
        location.search + (incoming ? '&ids=' + incoming : ''),
      );
      if (incoming)
        history.replaceState(null, '', location.pathname + location.search);
      setCategory(parsed.type ?? 'crop');
      setIds(Array.from(new Set(parsed.ids)));
      setSearch('');
      setOnlySaved(false);
      setCopied('');
    };
    read();
  }, []);
  useEffect(() => {
    if (!category) return;
    let active = true;
    setError(false);
    const controller = new AbortController();
    fetch(customMatrixPath(category), { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw Error('Unavailable');
        return response.json();
      })
      .then((data: CustomMatrix) => {
        if (!active) return;
        if (
          data.type !== category ||
          !(data.kind === 'country' ? data.countries : data.entities)
        )
          throw Error('Invalid comparison');
        setIds((previous) => validCustomIds(data, previous));
        setMatrix(data);
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => {
      active = false;
      controller.abort();
    };
  }, [category, retry]);
  const current = category && matrix?.type === category ? matrix : undefined;
  function choose(next: ComparisonEntityType) {
    if (category === next) return;
    setMatrix(undefined);
    setError(false);
    setSearch('');
    setOnlySaved(false);
    setCategory(next);
    replace([], next);
  }
  function replace(next: string[], type = category) {
    setIds(next);
    setCopied('');
    setSearch('');
    // Strip any old shared ids. A new combination leaves this page only when
    // someone explicitly shares it. Never serialize price or custom grade inputs.
    if (location.search !== '?type=' + type)
      history.replaceState(null, '', '?type=' + type);
  }
  const titles: Record<
    string,
    { title: string; route: string; keywords?: string }
  > = current
    ? current.kind === 'country'
      ? current.countries
      : current.entities
    : {};
  const chosen = current ? validCustomIds(current, ids) : [];
  const savedPaths = new Set(saved.map((s) => s.path));
  const items = Object.entries(titles).sort((a, b) =>
    a[1].title.localeCompare(b[1].title, 'en'),
  );
  const shown = items.filter(
    ([id, item]) =>
      !chosen.includes(id) &&
      (!onlySaved || savedPaths.has(item.route)) &&
      clean(search)
        .split(' ')
        .every((t) =>
          clean([id, item.title, item.keywords].join(' ')).includes(t),
        ),
  );
  const featured = category ? examples[category] : undefined;
  const example = current && featured ? validCustomIds(current, featured) : [];
  const resolved =
    current && chosen.length >= 2
      ? assembleCustomComparison(current, chosen)
      : null;
  async function copy() {
    const value =
      location.origin +
      '/compare/custom?type=' +
      category +
      '&ids=' +
      chosen.join(',');
    try {
      await navigator.clipboard.writeText(value);
      setCopied('Link copied');
    } catch {
      setCopied(value);
    }
  }
  const full = chosen.length >= MAX_CUSTOM_IDS;
  const index =
    current?.kind === 'entity'
      ? current.dimensions.findIndex((dim) => dim.key === 'typicalAnalysis')
      : -1;
  return (
    <div className="mt-5">
      <nav aria-label="Comparison categories" className="flex flex-wrap gap-2">
        {choices.map(([type, name]) => (
          <button
            type="button"
            className={category === type ? dark : plain}
            key={type}
            onClick={() => choose(type)}
            aria-pressed={type === category}
          >
            {name}
          </button>
        ))}
      </nav>
      {error ? (
        <div className="mt-4" role="alert">
          Could not load these profiles.{' '}
          <button
            className={plain}
            onClick={() => {
              setError(false);
              setRetry((v) => v + 1);
            }}
          >
            Try again
          </button>
        </div>
      ) : !current ? (
        <p className="py-6" role="status">
          Loading profiles…
        </p>
      ) : (
        <>
          <section
            aria-label="Select profiles"
            className="my-5 rounded-2xl border border-forest-100 bg-forest-50 p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                className="font-serif text-xl font-bold text-forest-950"
                aria-live="polite"
              >
                {chosen.length} of 4 selected
              </h2>
              {chosen.length > 0 ? (
                <button
                  type="button"
                  className="min-h-11 text-sm font-semibold text-forest-800 underline"
                  onClick={() => replace([])}
                >
                  Clear selection
                </button>
              ) : example.length >= 2 ? (
                <button
                  type="button"
                  className={plain}
                  onClick={() => replace(example)}
                >
                  Try{' '}
                  {example
                    .map((id) => titles[id]!.title.split(' (')[0])
                    .join(' + ')}
                </button>
              ) : null}
            </div>
            {chosen.length > 0 && (
              <div className="my-3 flex flex-wrap gap-2">
                {chosen.map((id) => (
                  <button
                    type="button"
                    aria-label={'Remove ' + titles[id]!.title}
                    className={dark + ' gap-2 text-left'}
                    key={id}
                    onClick={() => replace(chosen.filter((key) => id !== key))}
                  >
                    {titles[id]!.title}
                    <span aria-hidden="true">×</span>
                  </button>
                ))}
              </div>
            )}
            {!full ? (
              <>
                <div className="mt-2 grid gap-2 md:grid-cols-2">
                  <input
                    aria-label="Find profiles"
                    className="min-w-0 rounded-lg border border-ink-200 bg-white px-3 py-3 text-base"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    type="search"
                    autoComplete="off"
                    placeholder={
                      category === 'crop'
                        ? 'Find wheat, corn, Solanum…'
                        : category === 'fertilizer'
                          ? 'Find urea, 46-0-0…'
                          : 'Filter by name…'
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && shown.length === 1)
                        replace([...chosen, shown[0]![0]]);
                    }}
                  />
                  <select
                    value=""
                    aria-label="Add a profile"
                    className="w-full min-w-0 rounded-lg border border-ink-200 bg-white px-3 py-3 text-base"
                    onChange={(e) => {
                      if (e.target.value) replace([...chosen, e.target.value]);
                    }}
                  >
                    <option value="" disabled>
                      Choose a profile ({shown.length})
                    </option>
                    {shown.map(([id, item]) => (
                      <option key={id} value={id}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <label className="inline-flex min-h-11 items-center gap-2 font-semibold">
                    <input
                      type="checkbox"
                      className="size-4 accent-forest-800"
                      checked={onlySaved}
                      onChange={(e) => setOnlySaved(e.target.checked)}
                    />
                    Saved only
                  </label>
                  <span className="text-ink-600" role="status">
                    {shown.length} available
                  </span>
                </div>
                {search && (
                  <div className="flex flex-wrap gap-2">
                    {shown.slice(0, 5).map(([id, item]) => (
                      <button
                        className={plain}
                        type="button"
                        key={id}
                        onClick={() => replace([...chosen, id])}
                      >
                        + {item.title}
                      </button>
                    ))}
                  </div>
                )}
                {!shown.length && (
                  <p className="text-sm">
                    No matches.{' '}
                    <button
                      className="underline"
                      onClick={() => {
                        setOnlySaved(false);
                        setSearch('');
                      }}
                    >
                      Show all available profiles
                    </button>
                  </p>
                )}
              </>
            ) : (
              <p className="text-sm">
                To add another profile, remove one above.
              </p>
            )}
            {chosen.length === 1 && (
              <p className="text-sm text-ink-700">
                Add one more profile to see the comparison.
              </p>
            )}
          </section>
          {resolved && (
            <section aria-label="Comparison results">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif text-2xl font-bold text-forest-950">
                  Side by side
                </h2>
                <button type="button" onClick={copy} className={plain}>
                  Copy selection link
                </button>
              </div>
              {copied && (
                <p
                  role="status"
                  className="mb-3 break-all text-sm text-forest-800"
                >
                  {copied}
                </p>
              )}
              <div className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {resolved.columns.map((col) => (
                  <div
                    key={col.id}
                    className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-ink-100 bg-white p-2 pl-3"
                  >
                    <a
                      href={col.route}
                      className="text-sm font-bold text-forest-800 hover:underline"
                    >
                      {col.title} ↗
                    </a>
                    {col.route !== '#' && (
                      <SaveButton
                        compact
                        item={{ path: col.route, title: col.title }}
                      />
                    )}
                  </div>
                ))}
              </div>
              {current.kind === 'entity' && current.type === 'fertilizer' && (
                <a
                  href="#cost-heading"
                  className="mb-3 inline-flex min-h-11 items-center font-semibold text-forest-800 underline"
                >
                  Calculate nutrient cost ↓
                </a>
              )}
              <div className="rounded-xl border border-ink-100 bg-white p-3 sm:p-5">
                <p className="mb-2 text-xs text-ink-600">
                  A dash means no comparable value.
                </p>
                <ComparisonTable resolved={resolved} />
              </div>
              {current.kind === 'entity' && current.type === 'fertilizer' && (
                <NutrientCost
                  products={resolved.columns.map((c) => ({
                    id: c.id,
                    title: c.title,
                    grade: current.entities[c.id]!.cells[index],
                  }))}
                />
              )}
            </section>
          )}
        </>
      )}
    </div>
  );
}
