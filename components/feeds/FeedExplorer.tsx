'use client';

import { Nutrition } from './Nutrition';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { feeds, groups, forage, type Feed } from '@/lib/feeds';
import { asDryMatter, type Lot } from '@/lib/feed-comparison';

type Profile = { name: string; slug: string; aliases: string[] };
type Props = { crops: (Profile & { image: string })[]; animals: Profile[] };
const initial = { animal: '', crop: '', group: '' };
const field =
  'mt-1 block min-h-11 w-full min-w-0 rounded-lg border border-ink-200 bg-white px-3 py-2 text-base font-normal text-ink-900 focus:border-forest-700 focus:ring-2 focus:ring-forest-100';
const button =
  'min-h-11 rounded-lg border border-forest-200 px-3 py-2 text-sm font-semibold text-forest-900 hover:bg-forest-50';
const fmt = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
const number = (n: number | null) =>
  n === null ? '—' : n > 0 && n < 0.005 ? '<0.01' : fmt.format(n);

function Comparison({
  rows,
  nameOf,
  remove,
}: {
  rows: Feed[];
  nameOf: (slug: string) => string;
  remove: (row: Feed) => void;
}) {
  return (
    <section
      className="mt-4 scroll-mt-24 rounded-2xl border border-forest-200 bg-forest-50 p-4 sm:p-5"
      id="dry-matter"
      aria-labelledby="compare-feeds"
    >
      <h2
        className="font-serif text-2xl font-bold text-forest-950"
        id="compare-feeds"
      >
        Compare dry matter
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-6">
        Dry matter (DM) is what remains after removing water. Enter measured DM
        for each lot. Add weight, price or both. Use the same currency per
        metric tonne as delivered.
      </p>
      <div className="my-4 grid gap-3 md:grid-cols-2">
        {rows.map((row) => (
          <LotCard
            key={row.source}
            row={row}
            name={nameOf(row.crop)}
            remove={() => remove(row)}
          />
        ))}
        {rows.length === 1 && (
          <div className="flex items-center justify-center rounded-xl border border-dashed border-forest-200 p-4 text-sm text-forest-800">
            Choose a second feed below. You can change filters without losing
            the first.
          </div>
        )}
      </div>
      <details className="text-sm leading-6">
        <summary className="cursor-pointer font-semibold text-forest-800">
          How the comparison works
        </summary>
        <p className="mt-2">
          Multiply the as-fed weight by DM % divided by 100. Divide price per
          tonne by the same fraction. For example, 1,000 kg at 35% DM contains
          350 kg of dry matter. At 70 per tonne as fed, that costs 200 per tonne
          of DM.{' '}
          <a
            className="underline"
            href="https://stcroix.extension.wisc.edu/files/2023/04/Feed-Pricing-Tool-Article-4-4-2023.pdf#page=2"
          >
            UW–Madison Extension (PDF) ↗
          </a>
        </p>
      </details>
      <p className="mt-2 text-xs leading-5 text-ink-700">
        Equal dry weights can differ in protein, energy and digestibility.
        Figures exclude storage losses. Entries stay on this page and clear on
        reload.{' '}
        <Link
          className="font-semibold underline"
          target="_blank"
          rel="noopener"
          href="/tools/dry-matter-calculator"
        >
          Convert moisture to dry matter in a new tab ↗
        </Link>
      </p>
    </section>
  );
}

function LotCard({
  row,
  name,
  remove,
}: {
  row: Feed;
  name: string;
  remove: () => void;
}) {
  const [lot, setLot] = useState<Lot>({ dm: '', weight: '', price: '' });
  const { amount, rate, error } = asDryMatter(lot);
  const fields = [
    ['dm', 'DM (%)'],
    ['weight', 'As fed (kg)'],
    ['price', 'Price / t as fed'],
  ] as const;
  return (
    <fieldset className="min-w-0 rounded-xl bg-white px-4 pb-4">
      <legend className="sr-only">
        {name} · {row.form}
      </legend>
      <div className="flex items-start justify-between gap-2">
        <h3 className="pt-4 font-bold text-forest-950">
          {name} · {row.form}
        </h3>
        <button
          onClick={remove}
          className="py-3 text-sm text-forest-800 underline"
          aria-label={'Remove ' + name + ' ' + row.form}
        >
          Remove
        </button>
      </div>
      <div className="mt-2 grid gap-3 sm:grid-cols-3">
        {fields.map(([id, label]) => (
          <label
            key={id}
            className="min-w-0 text-sm font-semibold text-ink-700"
          >
            {label}
            <input
              className={field}
              inputMode="decimal"
              maxLength={14}
              autoComplete="off"
              value={lot[id]}
              onChange={(e) => setLot({ ...lot, [id]: e.target.value })}
            />
          </label>
        ))}
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-800">
          {error}
        </p>
      )}
      <div
        className="mt-4 grid grid-cols-2 gap-3 border-t border-ink-100 pt-3 text-sm text-ink-600"
        aria-live="polite"
      >
        <div>
          Dry matter (kg)
          <strong className="block break-words text-xl text-forest-900">
            {number(amount)}
          </strong>
        </div>
        <div>
          Cost / t DM
          <strong className="block break-words text-xl text-forest-900">
            {number(rate)}
          </strong>
        </div>
      </div>
    </fieldset>
  );
}

export function FeedExplorer({ crops, animals }: Props) {
  const [filters, setFilters] = useState(initial);
  const [search, setSearch] = useState('');
  const [chosen, setChosen] = useState<Feed[]>([]);
  const cropById = new Map(crops.map((c) => [c.slug, c]));
  const animalById = new Map(animals.map((a) => [a.slug, a]));
  useEffect(() => {
    function sync() {
      const params = new URLSearchParams(location.search);
      const crop = crops.find((c) => c.slug === params.get('crop'))?.slug ?? '';
      const animal =
        animals.find((a) => a.slug === params.get('animal'))?.slug ?? '';
      const group = groups.find((g) => g === params.get('group')) ?? '';
      setFilters({ crop, animal, group });
    }
    sync();
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, [animals, crops]);
  function update(next: typeof initial) {
    setFilters(next);
    const url = new URL(location.href);
    for (const [k, v] of Object.entries(next))
      if (v) url.searchParams.set(k, v);
      else url.searchParams.delete(k);
    url.hash = '';
    history.replaceState(null, '', url);
  }
  function reset() {
    update(initial);
    setSearch('');
  }
  function toggle(row: Feed) {
    setChosen((prev) =>
      prev.includes(row)
        ? prev.filter((r) => r !== row)
        : prev.length < 2
          ? [...prev, row]
          : prev,
    );
  }
  const terms = search.toLowerCase().trim().split(/\s+/);
  const matches = feeds.filter((f) => {
    if (
      (filters.crop && filters.crop !== f.crop) ||
      (filters.animal && !f.animals.includes(filters.animal)) ||
      (filters.group && filters.group !== f.group)
    )
      return false;
    const crop = cropById.get(f.crop)!;
    const stock = f.animals.flatMap((a) => {
      const p = animalById.get(a)!;
      return [a, p.name, ...p.aliases];
    });
    const text = [
      crop.name,
      f.crop,
      ...crop.aliases,
      f.group,
      f.form,
      ...stock,
      f.role,
      f.animals.includes('chickens') ? 'poultry' : '',
      f.crop === 'oilseed-rape' ? 'canola' : '',
    ]
      .join(' ')
      .toLowerCase();
    return terms.every((t) => text.includes(t));
  });
  const selectors = [
    ['animal', 'Animal', 'All animals', animals],
    ['crop', 'Crop', 'All crops', crops],
    [
      'group',
      'Feed type',
      'All types',
      groups.map((slug) => ({ slug, name: slug })),
    ],
  ] as const;
  return (
    <>
      <div
        className="rounded-2xl bg-forest-900 p-4 text-white sm:p-5"
        role="search"
        aria-label="Filter feed crops"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <label className="min-w-0 text-sm font-semibold">
            Find a feed
            <input
              className={field}
              value={search}
              type="search"
              placeholder="Corn, lucerne, bran…"
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          {selectors.map(([id, label, all, options]) => (
            <label key={id} className="min-w-0 text-sm font-semibold">
              {label}
              <select
                className={field}
                value={filters[id]}
                onChange={(e) => update({ ...filters, [id]: e.target.value })}
              >
                <option value="">{all}</option>
                {options.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
          <span role="status">
            {matches.length} feed {matches.length === 1 ? 'form' : 'forms'} ·{' '}
            {new Set(matches.map((f) => f.crop)).size}{' '}
            {new Set(matches.map((f) => f.crop)).size === 1 ? 'crop' : 'crops'}
          </span>
          <button
            className="py-1 font-semibold underline underline-offset-4"
            onClick={reset}
          >
            Clear filters
          </button>
        </div>
      </div>
      {chosen.length > 0 && (
        <Comparison
          rows={chosen}
          remove={toggle}
          nameOf={(slug) => cropById.get(slug)!.name}
        />
      )}
      <p className="my-4 text-sm leading-6 text-ink-700">
        Each example applies only to the named form. A species link does not
        imply a safe ration for every animal. Check processing, feed analysis
        and local advice.
      </p>
      {!matches.length && (
        <div className="rounded-xl border border-ink-100 p-6 text-center">
          <h2 className="font-serif text-xl font-bold">No documented match</h2>
          <p className="my-3">Try a broader crop or animal group.</p>
          <button className={button} onClick={reset}>
            Show all feeds
          </button>
        </div>
      )}
      <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {matches.map((f) => {
          const crop = cropById.get(f.crop)!;
          const selected = chosen.includes(f);
          const blocked = chosen.length === 2 && !selected;
          return (
            <li
              id={forage(f.crop) ? 'plant-' + f.crop : undefined}
              key={f.source}
              className="flex min-w-0 scroll-mt-32 flex-col rounded-2xl border border-ink-100 bg-white p-4 shadow-sm sm:p-5"
            >
              <div className="flex items-center gap-3">
                {crop.image ? (
                  <div className="relative w-20 shrink-0 overflow-hidden rounded-lg bg-forest-50">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={crop.image}
                      width={80}
                      height={80}
                      loading="lazy"
                      decoding="async"
                      alt=""
                      className="h-20 w-20 object-cover"
                    />
                    <Link
                      prefetch={false}
                      href={'/crops/' + f.crop + '#photo-credit'}
                      aria-label={'Photo credit for ' + crop.name}
                      className="absolute inset-x-0 bottom-0 bg-black/70 py-1 text-center text-xs text-white hover:underline"
                    >
                      Credit ↗
                    </Link>
                  </div>
                ) : (
                  <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-lg bg-forest-50 text-forest-800">
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 40 40"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 35V19M20 24Q7 24 6 11Q18 12 20 24ZM20 20Q20 5 35 5Q33 18 20 20ZM20 30Q24 21 34 21Q32 31 20 30Z" />
                    </svg>
                    <span className="text-xs font-semibold">{f.group}</span>
                  </div>
                )}
                <div className="min-w-0">
                  {crop.image ? (
                    <Link
                      href={'/crops/' + f.crop + '#feed-base'}
                      prefetch={false}
                      className="text-sm font-bold text-forest-800 underline underline-offset-4"
                    >
                      {crop.name} →
                    </Link>
                  ) : (
                    <>
                      <strong className="block text-sm text-forest-800">
                        {crop.name}
                      </strong>
                      <i className="block break-words text-xs text-ink-600">
                        {crop.aliases[0]}
                      </i>
                    </>
                  )}
                  <h2 className="mt-1 break-words font-serif text-xl font-bold leading-tight text-forest-950">
                    {f.form}
                  </h2>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-ink-800">{f.role}</p>
              <Nutrition feed={f} />
              <p className="mb-3 mt-2 text-sm leading-6 text-ink-700">
                <b>Check</b> · {f.check}
              </p>
              <div className="mb-4 flex flex-wrap gap-1">
                {f.animals.map((a) => (
                  <Link
                    className="rounded-md bg-forest-50 px-2.5 py-2 text-sm font-semibold text-forest-900 hover:underline"
                    key={a}
                    prefetch={false}
                    href={'/livestock/' + a + '#feed-base'}
                  >
                    {animalById.get(a)!.name}
                  </Link>
                ))}
              </div>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-ink-100 pt-3">
                <a
                  href={f.source}
                  className="py-2 text-sm text-forest-800 underline"
                >
                  {f.source.includes('feedipedia.org')
                    ? 'Feedipedia'
                    : 'UC Davis'}{' '}
                  ↗
                </a>
                {f.group !== 'Insect food' &&
                  (blocked ? (
                    <a className={button} href="#dry-matter">
                      View comparison ↑
                    </a>
                  ) : (
                    <button
                      aria-label={'Compare ' + crop.name + ' ' + f.form}
                      aria-pressed={selected}
                      className={button + ' aria-pressed:bg-forest-100'}
                      onClick={() => toggle(f)}
                    >
                      {selected ? '✓ Selected' : '+ Compare DM'}
                    </button>
                  ))}
              </div>
            </li>
          );
        })}
      </ul>
      {chosen.length > 0 && (
        <div className="sticky bottom-4 z-20 mt-4 flex justify-center">
          <a
            href="#dry-matter"
            className="rounded-full bg-forest-900 px-6 py-3 text-sm font-semibold text-white shadow-lg"
          >
            Compare dry matter · {chosen.length}/2 ↑
          </a>
        </div>
      )}
    </>
  );
}
