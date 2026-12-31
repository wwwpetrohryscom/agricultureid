import { FeedDirectory } from '@/components/feeds/FeedDirectory';
import { GroupBrowser } from '@/components/navigation/GroupBrowser';
import { CalendarTools } from '@/components/navigation/Directories';
import { SeasonDirectory } from '@/components/calendars/SeasonComparison';
import { RegionalDirectory } from '@/components/geo/RegionalStudies';
import { RegistryDirectory } from '@/components/registries/RegistryStudies';
import { AuthorityDirectory } from '@/components/authorities/AuthorityStudies';
import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/content/PageIntro';
import { Container } from '@/components/ui/Container';
import { JsonLd } from '@/components/seo/JsonLd';
import { webPageSchema } from '@/lib/schema/jsonld';
import { pageBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { buildMetadata } from '@/lib/seo/metadata';
import { comparisonsByType, comparisonPath } from '@/lib/comparison/registry';
import type { ComparisonEntityType } from '@/types/comparison';

const TITLE = 'Compare';
const PATH = '/compare';

export const metadata: Metadata = buildMetadata({
  title: 'Comparisons',
  description:
    'Evidence-based, curated comparisons of compatible crops, cultivars, breeds, fertilizers, countries and regulatory systems — each with methodology, limitations, and sources.',
  path: PATH,
});

const GROUPS: { type: ComparisonEntityType; label: string }[] = [
  { type: 'crop', label: 'Crops' },
  { type: 'cultivar', label: 'Cultivars' },
  { type: 'breed', label: 'Breeds' },
  { type: 'fertilizer', label: 'Fertilizers' },
  { type: 'country', label: 'Countries' },
];

export default function ComparePage() {
  return (
    <Container className="py-8 lg:py-10">
      <JsonLd
        data={webPageSchema({
          name: 'Comparisons',
          description: 'Curated, evidence-based agricultural comparisons.',
          path: PATH,
        })}
      />
      <PageIntro
        eyebrow="Compare"
        title="Agricultural comparisons"
        lead="Find a comparison by crop, country or topic. Choose a category to narrow the results."
        crumbs={pageBreadcrumbs(TITLE, PATH)}
      />
      <nav
        aria-label="Custom comparisons"
        className="mt-5 grid gap-2 sm:grid-cols-2"
      >
        {[
          [
            'crop',
            'Compare crops',
            'Choose 2–4 crops and check soils, pests and growing cycles.',
          ],
          [
            'fertilizer',
            'Compare fertilizer costs',
            'Compare grades and calculate the cost per kg of nutrient.',
          ],
        ].map(([type, title, note]) => (
          <a
            key={type}
            href={'/compare/custom?type=' + type}
            className="rounded-xl border border-forest-100 bg-forest-50 p-4 text-forest-900 hover:border-forest-500"
          >
            <span className="block font-serif text-lg font-bold">
              {title} →
            </span>
            <span className="mt-1 block text-sm">{note}</span>
          </a>
        ))}
      </nav>
      <FeedDirectory />
      <GroupBrowser
        label="Find a comparison"
        all="All categories"
        placeholder="Try wheat, Ghana or concentration"
        limit={3}
      >
        <div className="mt-8 space-y-8">
          {GROUPS.map((g) => {
            const items = comparisonsByType(g.type);
            if (items.length === 0) return null;
            return (
              <section
                data-browse-group={g.label}
                key={g.type}
                aria-labelledby={`g-${g.type}`}
              >
                <h2
                  id={`g-${g.type}`}
                  className="text-sm font-semibold uppercase tracking-wide text-olive-700"
                >
                  {g.label} ({items.length})
                </h2>
                <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {items.map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={comparisonPath(c)}
                        className="block h-full rounded-card border border-ink-100 bg-white p-4 transition hover:border-olive-300 hover:shadow-sm"
                      >
                        <span className="font-semibold text-forest-950">
                          {c.title}
                        </span>
                        <span className="mt-1 block text-sm leading-6 text-ink-600">
                          {c.purpose}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
        <SeasonDirectory />
        <RegionalDirectory />
        <RegistryDirectory />
        <AuthorityDirectory />
      </GroupBrowser>
      <h2 className="mb-4 mt-10 font-serif text-2xl font-bold text-forest-950">
        Build your own harvest comparison
      </h2>
      <CalendarTools />
    </Container>
  );
}
