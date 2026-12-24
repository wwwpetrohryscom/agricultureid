import { SiteLink } from '@/components/navigation/SiteLink';
import type { Metadata } from 'next';
import { PageIntro } from '@/components/content/PageIntro';
import { Container } from '@/components/ui/Container';
import { SearchApp } from '@/components/search/SearchApp';
import { pageBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { buildMetadata } from '@/lib/seo/metadata';

const TITLE = 'Search';
const PATH = '/search';

// Search-result pages are deliberately not indexed (they are query-dependent).
export const metadata: Metadata = {
  ...buildMetadata({
    title: TITLE,
    description:
      'Search across crops, soils, diseases, pests, livestock, cultivars, breeds, countries, indicators, and tools.',
    path: PATH,
  }),
  robots: { index: false, follow: true },
};

// Prerendered once for the static export. The query (`?q=`) is read in the
// browser by SearchApp, so this page no longer renders on request.
export default function SearchPage() {
  return (
    <Container className="py-8 lg:py-10">
      <PageIntro
        eyebrow="Search"
        title="Search AgricultureID"
        lead="Try a common or scientific name, a country or a topic. Use filters to narrow your results."
        crumbs={pageBreadcrumbs(TITLE, PATH)}
      />
      <noscript>
        <p>
          Search needs JavaScript.{' '}
          <SiteLink href="/explore" className="underline">
            Browse all topics
          </SiteLink>{' '}
          or{' '}
          <SiteLink href="/journal#archive" className="underline">
            open the Journal archive
          </SiteLink>
          .
        </p>
      </noscript>
      <SearchApp />
    </Container>
  );
}
