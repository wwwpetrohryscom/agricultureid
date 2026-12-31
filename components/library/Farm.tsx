'use client';
import { Planner } from './Planner';
import { SiteLink } from '@/components/navigation/SiteLink';
import { useState } from 'react';
import { SaveButton, useLibrary } from './LibraryControls';
import { section, type Entry } from '@/lib/library/store';

export type FarmProfile = Entry & {
  detail: string;
  family?: string;
  analysis?: string;
  calendar?: string;
};
export type FarmView = 'farm' | 'crops' | 'fertilizers';
const button =
  'inline-flex min-h-11 items-center gap-1 rounded-lg border border-forest-100 bg-white px-3 py-2 text-sm font-semibold text-forest-800 hover:border-forest-500';
const heading = 'font-serif text-xl font-bold text-forest-950';
const action =
  'inline-flex min-h-11 items-center font-semibold text-forest-800 underline underline-offset-4';
export function farmEntries(saved: Entry[], kind: 'crops' | 'fertilizers') {
  return saved.filter(
    (row) =>
      row.path.startsWith('/' + kind + '/') && row.path.split('/').length === 3,
  );
}
function SavedBlock({
  items,
  title,
  href,
  actionLabel,
  empty,
}: {
  items: Entry[];
  title: string;
  href: string;
  actionLabel: string;
  empty: string;
}) {
  const [all, setAll] = useState(false);
  return (
    <section
      aria-label={title}
      className="flex min-w-0 flex-col rounded-2xl border border-ink-100 bg-white p-4 sm:p-5"
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <h3 className={heading}>{title}</h3>
        <span className="rounded-full bg-forest-50 px-3 py-1 text-sm font-bold text-forest-900">
          {items.length}
        </span>
      </div>
      {items.length > 0 ? (
        <ul className="mb-2 divide-y divide-ink-100">
          {items.slice(0, all ? undefined : 4).map((row) => (
            <li
              key={row.path}
              className="flex items-center justify-between gap-2"
            >
              <a
                href={row.path}
                className="inline-flex min-h-11 items-center break-words py-2 font-semibold text-forest-900 hover:underline"
              >
                {row.title}
              </a>
              <SaveButton item={row} compact />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mb-2 text-sm leading-6 text-ink-600">{empty}</p>
      )}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 text-sm">
        <a className={action} href={href}>
          {actionLabel} →
        </a>
        {items.length > 4 && (
          <button type="button" className={button} onClick={() => setAll(!all)}>
            {all ? 'Show fewer' : 'Show all ' + items.length}
          </button>
        )}
      </div>
    </section>
  );
}
export function Farm({
  view,
  profiles,
}: {
  view: FarmView;
  profiles: FarmProfile[];
}) {
  const { saved } = useLibrary();
  const crops = farmEntries(saved, 'crops'),
    fertilizers = farmEntries(saved, 'fertilizers');
  const byPath = new Map(profiles.map((item) => [item.path, item]));
  const paths = new Set(saved.map((s) => s.path));
  const calendars = saved.filter((row) => section(row.path) === 'Calendars');
  const tools = saved.filter((row) => section(row.path) === 'Tools');
  const available = crops.flatMap((row) => {
    const path = byPath.get(row.path)?.calendar;
    return path && !paths.has(path)
      ? [{ title: row.title + ' calendar', path }]
      : [];
  });
  if (view !== 'farm')
    return (
      <Collection
        key={view}
        kind={view}
        list={view === 'crops' ? crops : fertilizers}
        profiles={profiles.filter((p) => p.path.startsWith('/' + view + '/'))}
      />
    );
  return (
    <section aria-label="My Farm Dashboard" className="mt-5">
      <div className="mb-4 rounded-2xl bg-forest-900 p-5 text-white sm:p-7">
        <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
          My Farm Dashboard 4.0
        </h2>
        <p className="mt-2 text-sm leading-6 text-forest-50">
          Follow the harvest from field to sale. Check profitability, upcoming
          deliveries and unpaid invoices.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a className={button} href="#fields">
            Fields →
          </a>
          <a className={button} href="#inventory">
            Inventory →
          </a>
          <a className={button} href="#livestock">
            Livestock →
          </a>
          <a className={button} href="#feed-dashboard">
            Feed dashboard →
          </a>
          <a className={button} href="#feed-balance">
            Feed balance →
          </a>
          <a className={button} href="#crops">
            Manage crops →
          </a>
          <a className={button} href="#fertilizers">
            Manage fertilizers →
          </a>
        </div>
      </div>
      <Planner view="farm" profiles={profiles} />
      <div className="grid gap-4 md:grid-cols-2">
        <SavedBlock
          title="My Crops"
          items={crops}
          empty="Add crops to see their available calendars."
          href="#crops"
          actionLabel="Choose crops"
        />
        <SavedBlock
          title="My Fertilizers"
          items={fertilizers}
          empty="Save products you use or want to compare."
          href="#fertilizers"
          actionLabel="Choose fertilizers"
        />
        <SavedBlock
          title="Saved calendars"
          items={calendars}
          empty="Select Save on a crop calendar to keep it here."
          href="/crop-calendars"
          actionLabel="Browse calendars"
        />
        <SavedBlock
          title="Saved tools"
          items={tools}
          empty="Bookmark a calculator or explorer to reopen it here."
          href="/tools"
          actionLabel="Browse calculators"
        />
        {available.length > 0 && (
          <SavedBlock
            title="Calendars for my crops"
            items={available}
            empty=""
            href="/crop-calendars"
            actionLabel="All calendars"
          />
        )}
        <section className="rounded-2xl border border-ink-100 bg-parchment-100 p-5">
          <h3 className={heading}>Farm shortcuts</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            <SiteLink className={button} href="/compare/custom?type=crop">
              Compare crops
            </SiteLink>
            <SiteLink className={button} href="/compare/custom?type=fertilizer">
              Compare nutrient costs
            </SiteLink>
            <SiteLink
              className={button}
              href="/tools/fertilizer-nutrient-calculator"
            >
              Fertilizer calculator
            </SiteLink>
            <SiteLink className={button} href="/tools/seed-rate-calculator">
              Seed rate
            </SiteLink>
          </div>
        </section>
      </div>
    </section>
  );
}
function Collection({
  kind,
  list,
  profiles,
}: {
  kind: 'crops' | 'fertilizers';
  list: Entry[];
  profiles: FarmProfile[];
}) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const crop = kind === 'crops';
  const prompt = crop ? 'crops' : 'fertilizers';
  const title = crop ? 'My Crops' : 'My Fertilizers';
  const catalog = new Map(profiles.map((item) => [item.path, item]));
  const paths = new Set(list.map((s) => s.path));
  const valid = selected.filter((path) => paths.has(path));
  const query = search.trim().toLowerCase();
  const match = (row: Entry) =>
    [
      row.title,
      row.path.split('/').pop()?.replaceAll('-', ' '),
      catalog.get(row.path)?.detail,
    ]
      .join(' ')
      .toLowerCase()
      .includes(query);
  const suggestions = profiles.filter(
    (item) => !paths.has(item.path) && match(item),
  );
  const results = list.filter(match);
  const compare =
    '/compare/custom?type=' +
    (crop ? 'crop' : 'fertilizer') +
    '#pick=' +
    valid.map((p) => p.split('/')[2]).join(',');
  return (
    <section aria-label={title} className="mt-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className={heading}>
          {title} ({list.length})
        </h2>
        <a className={button} href={'/' + kind}>
          All {prompt} →
        </a>
      </div>
      <p className="my-2 text-sm text-ink-600">
        These are your bookmarked {prompt}. Removing a bookmark also removes it
        from Saved.
      </p>
      <label className="block rounded-xl border border-forest-100 bg-forest-50 p-3 text-sm font-semibold">
        Find or add {prompt}
        <input
          type="search"
          autoComplete="off"
          className="mt-2 block w-full min-w-0 rounded-lg border border-ink-200 bg-white px-3 py-3 text-base font-normal"
          placeholder={crop ? 'Wheat, maize, rice…' : 'Urea, nitrogen, 46-0-0…'}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </label>
      {(query || !list.length) && (
        <div className="my-4">
          <h3 className="text-sm font-bold text-forest-800">
            Add from the catalog
          </h3>
          <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {(query
              ? suggestions.slice(0, 6)
              : suggestions.filter((p) =>
                  (crop
                    ? ['wheat', 'maize', 'rice']
                    : ['urea', 'diammonium-phosphate', 'muriate-of-potash']
                  ).includes(p.path.split('/')[2]!),
                )
            ).map((item) => (
              <div
                key={item.path}
                className="flex items-center justify-between gap-2 rounded-xl border border-ink-100 bg-white p-3 text-sm"
              >
                <a href={item.path} className="font-semibold hover:underline">
                  {item.title}
                </a>
                <SaveButton item={{ path: item.path, title: item.title }} />
              </div>
            ))}
          </div>
          {!suggestions.length && !results.length && (
            <p role="status">No matches. Try another name.</p>
          )}
        </div>
      )}
      {list.length > 0 && (
        <>
          <div className="my-4 flex flex-wrap items-center justify-between gap-2 text-sm">
            <span role="status">
              Select 2–4 to compare · {valid.length} selected
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {valid.length > 0 && (
                <button
                  type="button"
                  className={button}
                  onClick={() => setSelected([])}
                >
                  Clear selection
                </button>
              )}
              {valid.length >= 2 && (
                <a
                  className="inline-flex min-h-11 items-center rounded-lg bg-forest-800 px-4 font-semibold text-white"
                  href={compare}
                >
                  Compare selected ({valid.length}) →
                </a>
              )}
            </div>
          </div>
          <ul
            aria-label={title}
            className="grid gap-3 md:grid-cols-2 lg:grid-cols-3"
          >
            {results.map((row) => {
              const info = catalog.get(row.path);
              const checked = valid.includes(row.path);
              return (
                <li
                  key={row.path}
                  className="flex min-w-0 flex-col rounded-xl border border-ink-100 bg-white p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <a className={heading + ' hover:underline'} href={row.path}>
                      {row.title}
                    </a>
                    <SaveButton item={row} compact />
                  </div>
                  <p className="mb-2 text-sm text-ink-600">{info?.detail}</p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 text-sm">
                    <label className="flex min-h-11 items-center gap-2 font-semibold">
                      <input
                        type="checkbox"
                        className="size-5 accent-forest-800"
                        disabled={!checked && valid.length >= 4}
                        checked={checked}
                        aria-label={'Compare ' + row.title}
                        onChange={() =>
                          setSelected(
                            checked
                              ? valid.filter((p) => p !== row.path)
                              : [...valid, row.path],
                          )
                        }
                      />
                      Compare
                    </label>
                    {info?.calendar && (
                      <a href={info.calendar} className={action}>
                        Calendar →
                      </a>
                    )}
                    {!crop && (
                      <SiteLink
                        href="/tools/fertilizer-nutrient-calculator"
                        className={action}
                      >
                        Calculator →
                      </SiteLink>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
}
