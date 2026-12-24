'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';

// Index the HTML that is already on the page. Section titles and record links
// are available before hydration, without serializing a second set of records.
function normalize(s: string) {
  return s
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}
function collect(root: HTMLElement) {
  return Array.from(
    root.querySelectorAll<HTMLElement>('[data-browse-group]'),
    (section) => {
      const list = section.querySelector(':scope > ul')!;
      const heading = section.querySelector('h2')!;
      const label =
        section.dataset.browseGroup || heading.textContent?.trim() || '';
      const items = Array.from(
        list.querySelectorAll<HTMLElement>(':scope > li'),
        (row) => ({
          row,
          terms: normalize(
            [row.textContent, row.dataset.keywords, label].join(' '),
          ),
        }),
      );
      return { section, label, items, id: section.id || heading.id };
    },
  );
}

export function GroupBrowser({
  children,
  label,
  placeholder,
  all,
  limit = 0,
}: {
  children: ReactNode;
  label: string;
  placeholder: string;
  all: string;
  limit?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [groups, setGroups] = useState<ReturnType<typeof collect>>([]);
  const [query, setQuery] = useState('');
  const [choice, setChoice] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [count, setCount] = useState({ shown: 0, total: 0 });
  useEffect(() => {
    const root = ref.current!;
    const next = collect(root);
    setGroups(next);
  }, []);
  useEffect(() => {
    if (!groups.length) return;
    const root = ref.current!;
    let frame = 0;
    function fromHash() {
      const key = location.hash.slice(1);
      const selected = groups.find(
        (g) => g.id === key || g.section.querySelector('h2')?.id === key,
      );
      if (selected) {
        setChoice(groups.length > 1 ? selected.id : '');
        setQuery('');
        setExpanded(false);
      }
      // The initial HTML contains every record. After filtering, the browser's
      // original scroll position can be thousands of pixels below the target.
      const target = selected
        ? root
        : key === 'calendar-tools'
          ? document.getElementById(key)
          : null;
      if (!target) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          if (location.hash.slice(1) === key)
            target.scrollIntoView({ block: 'start', behavior: 'instant' });
        });
      });
    }
    fromHash();
    window.addEventListener('hashchange', fromHash);
    if (document.readyState !== 'complete')
      window.addEventListener('load', fromHash, { once: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('load', fromHash);
      window.removeEventListener('hashchange', fromHash);
    };
  }, [groups]);
  useEffect(() => {
    const terms = normalize(query).split(' ');
    let total = 0,
      shown = 0;
    for (const g of groups) {
      let visible = 0;
      for (const { row, terms: text } of g.items) {
        const match =
          (!choice || choice === g.id) && terms.every((t) => text.includes(t));
        const show =
          match &&
          (!limit || expanded || visible < (choice ? 12 : query ? 6 : limit));
        row.hidden = !show;
        if (match) total++;
        if (show) {
          shown++;
          visible++;
        }
      }
      g.section.hidden = visible === 0;
    }
    setCount({ total, shown });
  }, [groups, query, choice, expanded, limit]);
  const any = Boolean(choice || query);
  function change(group: string, value: string) {
    setChoice(group);
    setQuery(value);
    setExpanded(false);
    if (
      location.hash &&
      groups.some(
        (g) =>
          g.id === location.hash.slice(1) ||
          g.section.querySelector('h2')?.id === location.hash.slice(1),
      )
    )
      history.replaceState(
        history.state,
        '',
        location.pathname + location.search,
      );
  }
  const field =
    'min-w-0 w-full rounded-lg border border-ink-200 bg-white px-3 py-3 text-base text-ink-900 focus:border-forest-700';
  return (
    <div ref={ref} className="mt-5 scroll-mt-24" data-group-browser={label}>
      {groups.length > 0 && (
        <div className="rounded-xl border border-forest-100 bg-forest-50 p-4">
          <div
            className={
              groups.length > 1 ? 'grid gap-3 md:grid-cols-[1fr_18rem]' : 'grid'
            }
          >
            <label className="min-w-0">
              <span className="sr-only">{label}</span>
              <input
                type="search"
                value={query}
                onChange={(e) => change(choice, e.target.value)}
                placeholder={placeholder}
                className={field}
              />
            </label>
            {groups.length > 1 && (
              <label className="min-w-0">
                <span className="sr-only">{all}</span>
                <select
                  className={field}
                  value={choice}
                  onChange={(e) => change(e.target.value, query)}
                >
                  <option value="">{all}</option>
                  {groups.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.label} ({g.items.length})
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-700">
            <span role="status">
              {count.total
                ? 'Showing ' + count.shown + ' of ' + count.total
                : 'No matches. Try fewer words or clear the filters.'}
            </span>
            {count.total > count.shown && (
              <button
                type="button"
                className="font-semibold text-forest-800 underline underline-offset-4"
                onClick={() => setExpanded(true)}
              >
                Show all {count.total}
              </button>
            )}
            {any && (
              <button
                type="button"
                className="font-semibold text-forest-800 underline underline-offset-4"
                onClick={() => change('', '')}
              >
                Clear filters
              </button>
            )}
          </div>
          {limit > 0 && groups.length > 1 && !choice && (
            <div className="mt-3 hidden flex-wrap gap-2 md:flex">
              {groups.map((g) => (
                <button
                  type="button"
                  key={g.id}
                  className="rounded-full border border-forest-100 bg-white px-3 py-2 text-sm font-medium text-forest-800 hover:border-forest-400"
                  onClick={() => change(g.id, query)}
                >
                  {g.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
      {children}
      {count.total > count.shown && (
        <button
          type="button"
          className="mt-6 rounded-lg bg-forest-800 px-4 py-3 text-sm font-semibold text-white"
          onClick={() => setExpanded(true)}
        >
          Show remaining {count.total - count.shown} comparisons
        </button>
      )}
    </div>
  );
}
