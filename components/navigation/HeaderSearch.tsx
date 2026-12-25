'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { SiteLink } from '@/components/navigation/SiteLink';
import type { SearchDoc, SynonymEntry } from '@/types/search';

export interface SearchItem {
  title: string;
  href: string;
  type: string;
}

const items: SearchItem[] = [
  {
    title: 'My AgricultureID',
    href: '/my-agricultureid',
    type: 'Saved pages & history',
  },
  { title: 'Fertilizers', href: '/fertilizers', type: 'Nutrients & grades' },
  { title: 'Crop calendars', href: '/crop-calendars', type: 'Seasons' },
  { title: 'Countries & regions', href: '/countries', type: 'Data' },
  {
    title: 'Compare crops and livestock',
    href: '/compare',
    type: 'Comparisons',
  },
  { title: 'Farm calculators', href: '/tools', type: 'Tools' },
  { title: 'Journal', href: '/journal', type: 'Articles' },
  { title: 'All topics', href: '/explore', type: 'Directory' },
];
async function loadIndex() {
  const [engine, data] = await Promise.all([
    import('@/lib/search/engine'),
    fetch('/search-index.json').then((r) => {
      if (!r.ok) throw new Error('Search unavailable');
      return r.json() as Promise<{
        docs: SearchDoc[];
        synonyms: SynonymEntry[];
      }>;
    }),
  ]);
  const index = engine.buildIndex(data.docs, data.synonyms);
  return (q: string) =>
    engine.search(index, q, { limit: 7 }).results.map(({ doc }) => ({
      title: doc.title,
      href: doc.route,
      type: doc.type.replaceAll('-', ' '),
    }));
}
let pending: ReturnType<typeof loadIndex> | undefined;
export function HeaderSearch() {
  const [lookup, setLookup] = useState<Awaited<ReturnType<typeof loadIndex>>>();
  const [failed, setFailed] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!open || lookup) return;
    let active = true;
    setFailed(false);
    pending ??= loadIndex();
    pending
      .then((fn) => {
        if (active) setLookup(() => fn);
      })
      .catch(() => {
        pending = undefined;
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, [open, lookup]);

  const goToFullSearch = () => {
    const q = query.trim();
    setOpen(false);
    setQuery('');
    window.location.assign(
      q ? `/search?q=${encodeURIComponent(q)}` : '/search',
    );
  };

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    const outside = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [open]);

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return items;
    const combined = [
      ...items.filter((i) => i.title.toLowerCase().includes(normalized)),
      ...(lookup?.(normalized) ?? []),
    ];
    return combined
      .filter(
        (item, i) => combined.findIndex((t) => t.href === item.href) === i,
      )
      .slice(0, 7);
  }, [lookup, query]);
  return (
    <div ref={root} className="relative">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="site-search-panel"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink-700 transition-colors hover:bg-[#FAFAF7] hover:text-forest-800"
      >
        <span className="sr-only">Search AgricultureID</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
        >
          <path
            d="m20 20-4.2-4.2m1.7-5.1a6.8 6.8 0 1 1-13.5 0 6.8 6.8 0 0 1 13.5 0Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>

      {open && (
        <div
          id="site-search-panel"
          className="fixed left-4 right-4 top-[calc(var(--ecosystem-bar-h)+4rem)] z-50 max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain rounded-md border border-ink-100 bg-white p-3 shadow-card sm:absolute sm:left-auto sm:right-0 sm:top-12 sm:w-[min(22rem,calc(100vw-2rem))]"
        >
          <label htmlFor="site-search-input" className="sr-only">
            Search routes and reference entries
          </label>
          <input
            ref={inputRef}
            id="site-search-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') goToFullSearch();
            }}
            placeholder="Search crops, places, tools…"
            className="w-full rounded-md border border-ink-200 px-3 py-2 text-base text-ink-900 outline-none placeholder:text-ink-400 focus:border-forest-500 focus:ring-2 focus:ring-forest-100"
          />
          <ul className="mt-3">
            {results.map((item) => (
              <li key={`${item.type}:${item.href}`}>
                <SiteLink
                  href={item.href}
                  onClick={() => {
                    setOpen(false);
                    setQuery('');
                  }}
                  className="block rounded-md px-3 py-2 text-sm hover:bg-[#FAFAF7]"
                >
                  <span className="block font-semibold text-ink-900">
                    {item.title}
                  </span>
                  <span className="mt-0.5 block text-xs uppercase tracking-wide text-ink-500">
                    {item.type}
                  </span>
                </SiteLink>
              </li>
            ))}
            {results.length === 0 && (
              <li className="px-3 py-2 text-sm text-ink-500">
                {failed
                  ? 'Search unavailable. Try again or browse all topics.'
                  : !lookup
                    ? 'Searching…'
                    : 'No matches. Try a shorter name.'}
              </li>
            )}
          </ul>
          <button
            type="button"
            onClick={goToFullSearch}
            className="mt-2 block w-full rounded-md border-t border-ink-100 px-3 py-2 text-left text-sm font-medium text-olive-800 hover:bg-[#FAFAF7]"
          >
            {query.trim()
              ? `Search everything for “${query.trim()}” →`
              : 'All results and filters →'}
          </button>
        </div>
      )}
    </div>
  );
}
