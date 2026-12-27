'use client';
import { tools, isTool, type Tool } from './Business';
import { HarvestYear } from './HarvestYear';
import { Backup } from './Backup';
import { Planner } from './Planner';
import { Farm, farmEntries, type FarmProfile, type FarmView } from './Farm';
import { useEffect, useRef, useState } from 'react';
import { Bookmark, change, SaveButton, useLibrary } from './LibraryControls';
import { MAX_RECENT, MAX_SAVED, section } from '@/lib/library/store';

const button =
  'min-h-11 rounded-lg border border-forest-100 bg-white px-3 py-2 text-sm font-semibold text-forest-800 hover:border-forest-400';
const primary =
  'min-h-11 rounded-lg bg-forest-800 px-4 py-2 text-sm font-semibold text-white hover:bg-forest-900';
const start = [
  ['Crops', '/crops'],
  ['Fertilizers', '/fertilizers'],
  ['Crop calendars', '/crop-calendars'],
  ['Countries', '/countries'],
  ['Journal', '/journal#archive'],
] as const;

export function Library({ profiles }: { profiles: FarmProfile[] }) {
  const { ready, remember, saved, recent, error } = useLibrary();
  const [view, setView] = useState<
    | FarmView
    | Tool
    | 'history'
    | 'rotation'
    | 'backup'
    | 'fields'
    | 'calendar'
    | 'recent'
    | 'saved'
  >('saved');
  const [requested, request] = useState('');
  const [year, choose] = useState<number>();
  const content = useRef<HTMLDivElement>(null);
  const dashboard = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Keep in-page navigation usable from the bottom of long histories.
    const node = dashboard.current;
    if (ready && (view === 'farm' || isTool(view))) {
      content.current?.scrollIntoView({ block: 'start' });
      return;
    }
    if (node && node.getBoundingClientRect().top < -80)
      node.scrollIntoView({ block: 'start' });
  }, [view, ready]);
  const historyTab = view === 'recent';
  const libraryTab = historyTab || view === 'saved';
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('');
  const [confirm, setConfirm] = useState<
    'disable' | 'clearSaved' | 'clearRecent' | null
  >(null);
  function reset() {
    setFilter('');
    setQuery('');
    setConfirm(null);
  }
  useEffect(() => {
    const fromHash = () => {
      const tab = window.location.hash.slice(1);
      setView(
        isTool(tab) ||
          tab === 'history' ||
          tab === 'rotation' ||
          tab === 'backup' ||
          tab === 'fields' ||
          tab === 'calendar' ||
          tab === 'farm' ||
          tab === 'recent' ||
          tab === 'crops' ||
          tab === 'fertilizers'
          ? tab
          : 'saved',
      );
      reset();
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);
  const list = historyTab ? recent : saved;
  const groups = Array.from(
    new Set(list.map((row) => section(row.path))),
  ).sort();
  const active = groups.includes(filter) ? filter : '';
  const results = list.filter(
    (row) =>
      (!active || section(row.path) === active) &&
      [row.title, section(row.path), row.path.replace(/[-/]/g, ' ')]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const recentOff = historyTab && !remember;
  if (!ready)
    return (
      <p data-library-loading className="mt-8 text-ink-500" aria-live="polite">
        Opening your library…
      </p>
    );
  return (
    <div ref={dashboard} tabIndex={-1} className="mt-6 scroll-mt-14">
      <nav
        aria-label="Farm collections"
        className="mb-2 grid grid-cols-2 gap-2 sm:grid-cols-3"
      >
        {(
          [
            ['farm', 'My Farm Dashboard'],
            ['crops', 'My Crops'],
            ['fertilizers', 'My Fertilizers'],
          ] as const
        ).map(([id, label]) => (
          <a
            href={'#' + id}
            key={id}
            aria-current={view === id ? 'page' : undefined}
            className={
              'flex min-h-12 flex-wrap items-center justify-center gap-1.5 rounded-xl border px-1.5 text-center text-sm font-semibold ' +
              (id === 'farm' ? 'col-span-2 sm:col-span-1' : '') +
              ' ' +
              (view === id
                ? 'border-forest-800 bg-forest-800 text-white'
                : 'border-forest-100 bg-white text-forest-900 hover:bg-forest-50')
            }
          >
            {label}
            {id !== 'farm' && (
              <span className="rounded-full bg-forest-50 px-1.5 text-xs text-forest-900">
                {farmEntries(saved, id).length}
              </span>
            )}
          </a>
        ))}
      </nav>
      <nav
        aria-label="Farm planning"
        className="mb-2 grid grid-cols-2 gap-2 lg:grid-cols-4"
      >
        {(
          [
            ['fields', 'My Fields'],
            ['calendar', 'My Farm Calendar'],
            ['history', 'My Field History'],
            ['rotation', 'My Crop Rotation'],
          ] as const
        ).map(([id, label]) => (
          <a
            key={id}
            href={'#' + id}
            aria-current={view === id ? 'page' : undefined}
            className={
              'flex min-h-12 items-center justify-center gap-2 rounded-xl border px-1 text-center text-sm font-semibold ' +
              (view === id
                ? 'border-forest-800 bg-forest-800 text-white'
                : 'border-forest-100 bg-white text-forest-900 hover:bg-forest-50')
            }
          >
            <svg
              aria-hidden="true"
              className="hidden min-[380px]:block"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
              strokeLinecap="round"
            >
              <path
                d={
                  id === 'fields'
                    ? 'M3 9 10 3 21 7 19 18 10 21 3 16Z M4 10l15 7M7 6l12 6M10 13l-4 5'
                    : id === 'history'
                      ? 'M3 12a9 9 0 1 1 3 6.7M3 5v7h7M12 6v6l4 2'
                      : id === 'rotation'
                        ? 'M4 10a8 8 0 0 1 14-4l2 3M20 3v6h-6M20 14a8 8 0 0 1-14 4l-2-3M4 21v-6h6'
                        : 'M3 5h18v16H3z M3 10h18 M8 3v4m8-4v4M8 14h2m4 0h2m-8 3h2'
                }
              />
            </svg>
            {label}
          </a>
        ))}
      </nav>
      {(
        [
          [
            'Farm inputs',
            ['seed-plan', 'fertilizer-plan', 'soil-tests', 'inventory'],
          ],
          [
            'Field work',
            ['farm-map', 'field-operations', 'machinery', 'fuel-tracker'],
          ],
          ['Farm planning', ['costs', 'budget-planner', 'analytics']],
          ['Farm business', ['economics', 'yields', 'reports']],
        ] as const
      ).map(([group, items]) => (
        <nav
          key={group}
          aria-label={group}
          className={
            'mb-2 grid grid-cols-2 gap-2 ' +
            (items.length === 4 ? 'lg:grid-cols-4' : 'sm:grid-cols-3')
          }
        >
          {items.map((id) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={view === id ? 'page' : undefined}
              className={
                (id === 'reports' || id === 'analytics'
                  ? 'col-span-2 sm:col-span-1 '
                  : '') +
                'flex min-h-12 items-center justify-center rounded-xl border px-1 text-center text-sm font-semibold' +
                (view === id
                  ? 'border-forest-800 bg-forest-800 text-white'
                  : 'border-forest-100 bg-white text-forest-900 hover:bg-forest-50')
              }
            >
              {tools[id][0]}
            </a>
          ))}
        </nav>
      ))}
      <nav
        aria-label="My library"
        className="grid grid-cols-[2fr_3fr] gap-1 rounded-xl bg-parchment-100 p-1 sm:grid-cols-3"
      >
        {['Saved', 'Recently Viewed'].map((label, i) => {
          const selected = libraryTab && historyTab === (i === 1);
          return (
            <a
              key={label}
              href={i ? '#recent' : '#saved'}
              aria-current={selected ? 'page' : undefined}
              className={
                'flex min-h-12 flex-wrap items-center justify-center gap-1 rounded-lg px-1 py-2 text-center text-sm font-semibold sm:gap-3 sm:text-base ' +
                (selected
                  ? 'bg-forest-800 text-white shadow-sm'
                  : 'text-forest-900 hover:bg-white')
              }
            >
              {label}
              <span
                className={
                  'rounded-full px-2 py-0.5 text-xs ' +
                  (selected ? 'bg-white/20' : 'bg-white')
                }
              >
                {i ? (remember ? recent.length : 'Off') : saved.length}
              </span>
            </a>
          );
        })}
        <a
          href="#backup"
          aria-current={view === 'backup' ? 'page' : undefined}
          className={
            'col-span-2 flex min-h-11 items-center justify-center rounded-lg px-2 text-sm font-semibold sm:col-span-1 ' +
            (view === 'backup'
              ? 'bg-forest-800 text-white'
              : 'text-forest-900 hover:bg-white')
          }
        >
          Backup &amp; Restore
        </a>
      </nav>
      {error && (
        <p
          role="alert"
          className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm"
        >
          {error}
        </p>
      )}
      <div ref={content} className="scroll-mt-14">
        {(view === 'farm' || isTool(view)) && (
          <div className="mt-2 flex min-h-11 items-center justify-between gap-2 text-sm font-semibold text-forest-900">
            <button
              className="min-h-11"
              onClick={() => {
                dashboard.current?.focus({ preventScroll: true });
                dashboard.current?.scrollIntoView({ block: 'start' });
              }}
            >
              ↑ All sections
            </button>
            {view !== 'farm' && (
              <a href="#farm" className="inline-flex min-h-11 items-center">
                Dashboard →
              </a>
            )}
          </div>
        )}
        <HarvestYear.Provider value={{ year, choose, requested, request }}>
          {!libraryTab ? (
            view === 'backup' ? (
              <Backup profiles={profiles} />
            ) : isTool(view) ||
              view === 'history' ||
              view === 'rotation' ||
              view === 'fields' ||
              view === 'calendar' ? (
              <Planner view={view} profiles={profiles} />
            ) : (
              <Farm view={view} profiles={profiles} />
            )
          ) : (
            <>
              {(!remember || historyTab) && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-forest-100 bg-forest-50 p-4 sm:p-5">
                  <div className="max-w-2xl">
                    <h2 className="font-serif text-xl font-bold text-forest-950">
                      {remember
                        ? 'Recently Viewed is on'
                        : 'Remember recent pages?'}
                    </h2>
                    <p className="mt-1 text-sm leading-6 text-ink-700">
                      {remember
                        ? 'Your last ' +
                          MAX_RECENT +
                          ' pages, newest first. Turning history off clears this list.'
                        : 'Keep the last ' +
                          MAX_RECENT +
                          ' pages in this browser only. Anyone using this browser profile can see them.'}
                    </p>
                  </div>
                  {remember ? (
                    <button
                      type="button"
                      className={button}
                      onClick={() => setConfirm('disable')}
                    >
                      Turn off history
                    </button>
                  ) : (
                    <button
                      type="button"
                      className={primary}
                      onClick={() => change({ type: 'enable' })}
                    >
                      Turn on history
                    </button>
                  )}
                </div>
              )}
              {!recentOff && (
                <div className="mb-3 mt-4 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-serif text-xl font-bold text-forest-950 sm:text-2xl">
                    {historyTab ? 'Recent pages' : 'Saved pages'}{' '}
                    <span className="font-sans text-sm font-normal text-ink-500">
                      {list.length} / {historyTab ? MAX_RECENT : MAX_SAVED}
                    </span>
                  </h2>
                  {list.length > 0 && (
                    <button
                      type="button"
                      className="min-h-11 text-sm font-medium text-forest-800 underline underline-offset-4"
                      onClick={() =>
                        setConfirm(historyTab ? 'clearRecent' : 'clearSaved')
                      }
                    >
                      {historyTab ? 'Clear history' : 'Clear saved pages'}
                    </button>
                  )}
                </div>
              )}
              {confirm && (
                <div
                  role="group"
                  aria-label="Confirm removal"
                  className="my-4 flex flex-wrap items-center gap-3 rounded-xl border border-ink-200 bg-white p-4"
                >
                  <p className="mr-auto text-sm font-medium">
                    {confirm === 'disable'
                      ? 'Turn off history and delete all recent pages? Saved pages will stay.'
                      : confirm === 'clearSaved'
                        ? 'Remove all saved pages, including filtered pages?'
                        : 'Delete all recent pages? History will stay on.'}
                  </p>
                  <button
                    type="button"
                    autoFocus
                    className={button}
                    onClick={() => setConfirm(null)}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className={primary}
                    onClick={() => {
                      change({ type: confirm });
                      reset();
                    }}
                  >
                    {confirm === 'disable'
                      ? 'Turn off and clear'
                      : 'Confirm removal'}
                  </button>
                </div>
              )}
              {!recentOff &&
                (list.length > 0 ? (
                  <>
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <input
                        aria-label="Search your library"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Search by name or topic"
                        type="search"
                        autoComplete="off"
                        className="min-w-0 flex-1 rounded-lg border border-ink-200 bg-white px-4 py-3 text-base"
                      />
                      <select
                        className="rounded-lg border border-ink-200 bg-white px-3 py-3 text-base sm:w-64"
                        aria-label="Filter by topic"
                        value={active}
                        onChange={(event) => setFilter(event.target.value)}
                      >
                        <option value="">All topics</option>
                        {groups.map((name) => (
                          <option key={name}>{name}</option>
                        ))}
                      </select>
                    </div>
                    <div
                      role="status"
                      className="my-3 flex flex-wrap items-center gap-4 text-sm text-ink-600"
                    >
                      {results.length
                        ? 'Showing ' + results.length + ' of ' + list.length
                        : 'No matches.'}
                      {(query || active) && (
                        <button
                          type="button"
                          onClick={reset}
                          className="font-semibold text-forest-800 underline"
                        >
                          Clear filters
                        </button>
                      )}
                    </div>
                    <ul
                      aria-label={historyTab ? 'Recent pages' : 'Saved pages'}
                      className="grid gap-3 md:grid-cols-2"
                    >
                      {results.map((item) => (
                        <li
                          key={item.path}
                          className="flex items-center gap-2 rounded-xl border border-ink-100 bg-white p-4 hover:border-forest-300"
                        >
                          <a
                            href={item.path}
                            className="min-w-0 flex-1 break-words hover:underline"
                          >
                            <span className="block text-xs font-semibold uppercase tracking-wide text-olive-700">
                              {section(item.path)}
                            </span>
                            <span className="mt-1 block font-serif text-lg font-bold leading-snug text-forest-950">
                              {item.title}
                            </span>
                          </a>
                          <SaveButton item={item} compact />
                          {historyTab && (
                            <button
                              type="button"
                              className="h-11 w-11 shrink-0 rounded-full text-2xl text-ink-600 hover:bg-parchment-100"
                              title="Remove from history"
                              aria-label={'Remove from history: ' + item.title}
                              onClick={() =>
                                change({ type: 'forget', path: item.path })
                              }
                            >
                              ×
                            </button>
                          )}
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <div className="rounded-xl border border-dashed border-ink-200 bg-white px-4 py-8 text-center">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-forest-50 text-forest-800">
                      <Bookmark />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-forest-950">
                      {historyTab
                        ? 'Your next visit will appear here'
                        : 'Keep your references together'}
                    </h3>
                    <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-ink-600">
                      {historyTab
                        ? 'Open a profile, tool or Journal article. Search queries and filter settings stay out of this list.'
                        : 'Use the bookmark on a card or choose Save on a page. Select a filled bookmark to remove it.'}
                    </p>
                  </div>
                ))}
            </>
          )}
        </HarvestYear.Provider>
      </div>
      <nav aria-label="Browse more" className="mt-6 flex flex-wrap gap-2">
        {start.map(([label, href]) => (
          <a key={href} href={href} className={button}>
            {label} →
          </a>
        ))}
      </nav>
    </div>
  );
}
