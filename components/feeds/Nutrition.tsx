import Link from 'next/link';
import { referenceValues } from '@/lib/feed-values';
import type { Feed } from '@/lib/feeds';

export function Nutrition({
  feed,
  compact = false,
}: {
  feed: Feed;
  compact?: boolean;
}) {
  const ref = referenceValues[feed.node];
  if (!ref)
    return (
      <p className="my-3 text-xs text-ink-600">
        Insect forage · no comparable feed analysis.
      </p>
    );
  const rows = [
    ['Dry matter', ref.dm, '% as fed'],
    ['Crude protein', ref.cp, '% DM'],
    ['Crude fibre', ref.fibre, '% DM'],
    ['Gross energy', ref.energy, ' MJ/kg DM'],
  ] as const;
  return (
    <div
      data-analysis={feed.node}
      className="my-3 rounded-xl bg-parchment-50 p-3 text-ink-800"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-olive-700">
        Reference nutrition
      </p>
      <p className="mt-1 text-xs leading-5">{ref.sample}</p>
      <dl className="my-3 grid grid-cols-2 gap-3">
        {rows.map(([name, value, unit]) => (
          <div key={name}>
            <dt className="text-xs text-ink-600">{name}</dt>
            <dd className="text-sm font-bold text-forest-950">
              {value === null ? (
                'No data'
              ) : (
                <>
                  {value.toFixed(1)}
                  <span className="text-xs font-normal">{unit}</span>
                </>
              )}
            </dd>
          </div>
        ))}
      </dl>
      <p className="text-xs leading-5 text-ink-600">
        DM = dry matter. Gross energy includes energy animals cannot use.
      </p>
      {!compact && (
        <Link
          className="mt-2 inline-flex items-center py-1 text-sm font-semibold text-forest-800 underline"
          prefetch={false}
          href={'/my-agricultureid?feed=' + feed.node + '#feed-inventory'}
        >
          Add to feed inventory →
        </Link>
      )}
    </div>
  );
}
