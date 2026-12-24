import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/content/PageIntro';
import { Container } from '@/components/ui/Container';
import { JsonLd } from '@/components/seo/JsonLd';
import { webPageSchema } from '@/lib/schema/jsonld';
import { pageBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { buildMetadata } from '@/lib/seo/metadata';
import { PUBLISHED_CONTENT, contentUrlPath } from '@/lib/content/registry';
import { allSemanticEdges, edgesByRelation } from '@/lib/content/relations';
import { TopicIndex, SearchForm } from '@/components/navigation/Directories';
import { topicGroups } from '@/lib/navigation';
const TITLE = 'All topics';
const PATH = '/explore';

export const metadata: Metadata = buildMetadata({
  title: 'All topics and tools',
  description:
    'Find crop profiles, calendars, calculators, country data, market statistics, regulatory resources and Journal articles in the AgricultureID topic directory.',
  path: PATH,
});

export default function ExplorePage() {
  const relationCounts = Object.entries(edgesByRelation()).sort(
    (a, b) => b[1] - a[1],
  );
  const totalEdges = allSemanticEdges().length;

  // Highest-degree entities (most outgoing edges) — good entry points.
  const degree = new Map<string, number>();
  for (const e of allSemanticEdges()) {
    const k = `${e.from.type}:${e.from.slug}`;
    degree.set(k, (degree.get(k) ?? 0) + 1);
  }
  const topEntities = [...degree.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 16)
    .map(([k, d]) => {
      const [type, slug] = k.split(':');
      const item = PUBLISHED_CONTENT.find(
        (c) => c.contentType === type && c.slug === slug,
      );
      return item
        ? { title: item.title, href: contentUrlPath(item), degree: d }
        : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <Container className="py-8 lg:py-10">
      <JsonLd
        data={webPageSchema({
          name: TITLE,
          description: metadata.description as string,
          path: PATH,
        })}
      />
      <PageIntro
        eyebrow="AgricultureID directory"
        title={TITLE}
        lead="Choose a subject below, or search for a crop, country or question."
        crumbs={pageBreadcrumbs('All topics', PATH)}
      />
      <div className="mt-5">
        <SearchForm />
        <Link
          href="/search"
          className="mt-2 inline-block text-sm font-medium text-forest-800 underline underline-offset-4"
        >
          Search with filters →
        </Link>
      </div>
      <nav aria-label="Jump to topic" className="mt-5 flex flex-wrap gap-2">
        {topicGroups.map((g) => (
          <a
            href={'#' + g.id}
            key={g.id}
            className="rounded-full border border-forest-100 bg-forest-50 px-3 py-2 text-sm font-medium text-forest-800 hover:bg-forest-100"
          >
            {g.title}
          </a>
        ))}
      </nav>
      <TopicIndex />
      <details className="mt-10 border-t border-ink-200 py-5">
        <summary className="cursor-pointer font-semibold text-forest-900">
          Explore how entries are connected · {totalEdges.toLocaleString('en')}{' '}
          links
        </summary>
        <section className="mt-10">
          <h2 className="font-serif text-2xl font-bold text-ink-900">
            Relationship types
          </h2>
          <p className="mt-1 text-sm text-ink-500">
            These labels describe the connections between profiles.
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {relationCounts.map(([rel, n]) => (
              <li
                key={rel}
                className="rounded-full border border-ink-200 px-3 py-1 text-sm text-ink-700"
              >
                {rel} <span className="text-ink-400">· {n}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="font-serif text-2xl font-bold text-ink-900">
            Most-connected entries
          </h2>
          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {topEntities.map((e) => (
              <li key={e.href}>
                <Link
                  href={e.href}
                  className="flex items-baseline justify-between rounded-card border border-ink-100 bg-white px-3 py-2 text-sm hover:border-olive-300"
                >
                  <span className="font-medium text-forest-950">{e.title}</span>
                  <span className="text-xs text-ink-400">{e.degree} links</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </details>
    </Container>
  );
}
