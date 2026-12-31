import Link from 'next/link';
import { SiteLink } from '@/components/navigation/SiteLink';
import {
  feedArticles,
  feedStudies,
  feedStudyPath,
  journalPath,
} from '@/lib/feed-studies';
export function FeedDirectory() {
  const link =
    'block rounded-lg px-3 py-2 text-sm text-forest-900 hover:bg-forest-50 hover:underline';
  return (
    <section
      id="feed-comparisons"
      aria-label="Feed comparisons and reading"
      className="my-4 grid min-w-0 scroll-mt-24 items-start gap-2 sm:grid-cols-2"
    >
      <details className="rounded-xl border border-forest-100 bg-white p-3">
        <summary className="cursor-pointer font-semibold text-forest-900">
          Compare feeds · {feedStudies.length} pairs
        </summary>
        <ul className="mt-2">
          {feedStudies.map((s) => (
            <li key={s.slug}>
              <Link prefetch={false} className={link} href={feedStudyPath(s)}>
                {s.title} →
              </Link>
            </li>
          ))}
        </ul>
      </details>
      <details className="rounded-xl border border-forest-100 bg-white p-3">
        <summary className="cursor-pointer font-semibold text-forest-900">
          Journal · Feed planning
        </summary>
        <ul className="mt-2">
          {Object.entries(feedArticles).map(([slug, name]) => (
            <li key={slug}>
              <SiteLink className={link} href={journalPath(slug)}>
                {name} →
              </SiteLink>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
