import { Nutrition } from './Nutrition';
import Link from 'next/link';
import { getContent } from '@/lib/content/registry';
import {
  feedPath,
  forage,
  feedContext,
  feedReviewed,
  groups,
  type Feed,
} from '@/lib/feeds';
import type { AnyContent } from '@/types/content';

export function FeedLinks({ item, rows }: { item: AnyContent; rows: Feed[] }) {
  const key = feedContext(item);
  if (!key || !rows.length) return null;
  const crop = key.crop;
  const query = crop ? 'crop=' + crop : 'animal=' + key.animal;
  const animal = key.animal && getContent('livestock', key.animal)?.title;
  const heading = crop
    ? 'Feed uses of ' + getContent('crop', crop)?.title
    : 'Feed crops for ' + animal;
  return (
    <section
      id="feed-base"
      aria-labelledby="feed-heading"
      className="mt-10 scroll-mt-24 rounded-2xl border border-forest-100 bg-forest-50 p-4 sm:p-6"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-olive-700">
        Crop to feed · {feedReviewed}
      </p>
      <h2
        id="feed-heading"
        className="mt-2 font-serif text-2xl font-bold text-forest-950"
      >
        {heading}
      </h2>
      <p className="mt-2 text-sm leading-6 text-ink-700">
        {item.contentType === 'breed'
          ? 'These examples apply to the parent species. '
          : item.contentType === 'cultivar'
            ? 'These examples apply to the crop as a whole. '
            : ''}
        {crop
          ? 'Each link refers to the specific product shown.'
          : 'Open a crop to see how it is used and what to check.'}{' '}
        These are documented examples. Suitability depends on the animal,
        processing and feed quality.
      </p>
      {crop ? (
        <ul className="my-4 space-y-3">
          {rows.map((f) => (
            <li
              key={f.form}
              className="rounded-xl border border-forest-100 bg-white p-4 text-sm leading-6"
            >
              <h3 className="text-base font-bold text-forest-950">{f.form}</h3>
              <p>{f.role}</p>
              <Nutrition feed={f} />
              <p className="mt-1 text-ink-700">
                <b>Check</b> · {f.check}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {f.animals.map((a) => (
                  <Link
                    className="rounded-lg bg-forest-50 px-3 py-2 font-semibold text-forest-900 hover:underline"
                    key={a}
                    prefetch={false}
                    href={'/livestock/' + a + '#feed-base'}
                  >
                    {getContent('livestock', a)?.title}
                  </Link>
                ))}
                <a
                  href={f.source}
                  className="ml-auto py-2 text-forest-800 underline"
                >
                  {f.source.includes('feedipedia.org')
                    ? 'Feedipedia'
                    : 'UC Davis'}{' '}
                  ↗
                </a>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="my-4 divide-y divide-forest-100 rounded-xl border border-forest-100 bg-white px-4">
          {groups.map((g) => {
            const entries = rows
              .filter((f) => f.group === g)
              .sort((a, b) => a.crop.localeCompare(b.crop));
            return entries.length ? (
              <div key={g} className="py-3">
                <h3 className="font-bold text-forest-950">{g}</h3>
                <ul className="grid gap-x-4 text-sm sm:grid-cols-2">
                  {entries.map((f) => (
                    <li key={f.source}>
                      <Link
                        className="block py-2 text-ink-700 hover:underline"
                        href={feedPath(f.crop)}
                        prefetch={false}
                      >
                        <span className="font-semibold text-forest-800">
                          {forage(f.crop)?.name ??
                            getContent('crop', f.crop)?.title}
                        </span>{' '}
                        · {f.form}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null;
          })}
        </div>
      )}
      <Link
        href={'/feed-crops?' + query}
        prefetch={false}
        className="inline-block rounded-xl bg-forest-800 px-4 py-3 text-sm font-semibold text-white hover:bg-forest-950"
      >
        Explore {rows.length} feed {rows.length === 1 ? 'form' : 'forms'} →
      </Link>
      <Link
        href="/feed-crops"
        className="inline-block px-4 py-3 text-sm font-semibold text-forest-900 hover:underline"
      >
        All feed crops
      </Link>
    </section>
  );
}
