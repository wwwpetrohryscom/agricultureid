import Link from 'next/link';
import { allComparisons, comparisonPath } from '@/lib/comparison/registry';
import type { ContentType } from '@/lib/site';

// IDs are type-specific. The crop and commodity may share a slug, while
// country comparisons use ISO3 codes instead of the profile URL slug.
export function RelatedComparisons({
  type,
  entityId,
}: {
  type: ContentType | 'country';
  entityId: string;
}) {
  const matches = allComparisons().filter(
    (c) => c.entityType === type && c.comparedEntityIds.includes(entityId),
  );
  if (!matches.length) return null;
  return (
    <section
      className="mt-8 rounded-card border border-ink-100 bg-white p-5"
      aria-labelledby="related-comparisons"
    >
      <h2
        id="related-comparisons"
        className="font-serif text-xl font-bold text-forest-950"
      >
        Compare side by side
      </h2>
      <ul className="mt-2 divide-y divide-ink-100">
        {matches.map((c) => (
          <li key={c.comparisonId} className="py-2">
            <Link
              href={comparisonPath(c)}
              className="font-medium text-forest-800 underline underline-offset-2"
            >
              {c.title}
            </Link>
            <p className="mt-1 text-sm leading-6 text-ink-600">{c.purpose}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
