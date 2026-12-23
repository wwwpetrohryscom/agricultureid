import { SeasonComparison } from '@/components/calendars/SeasonComparison';
import { seasonPath, seasonStudies } from '@/lib/calendars/season-studies';
import { ResearchLinks } from '@/components/navigation/ResearchLinks';
import { regionalPath, regionalStudies } from '@/lib/geo/potential';
import { RegionalComparison } from '@/components/geo/RegionalStudies';
import { RegistryComparison } from '@/components/registries/RegistryStudies';
import { registryStudies, registryStudyPath } from '@/lib/registries/studies';
import { AuthorityComparison } from '@/components/authorities/AuthorityStudies';
import { authorityStudies, studyPath } from '@/lib/authorities/studies';
import { countryStudies } from '@/lib/comparison/international';
import { InternationalStudy } from '@/components/geo/SeriesTables';
import { CropCalendars } from '@/components/calendars/CalendarLinks';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { SourceList } from '@/components/content/SourceList';
import { ComparisonInsights } from '@/components/comparison/ComparisonInsights';
import { ComparisonTable } from '@/components/comparison/ComparisonTable';
import { JsonLd } from '@/components/seo/JsonLd';
import { webPageSchema } from '@/lib/schema/jsonld';
import { pageBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { buildMetadata, absoluteUrl } from '@/lib/seo/metadata';
import {
  COMPARISONS,
  COMPARE_ROUTE,
  comparisonPath,
  getComparison,
} from '@/lib/comparison/registry';
import { resolveComparison } from '@/lib/comparison/resolve';

type Params = { params: Promise<{ type: string; slug: string }> };

export function generateStaticParams() {
  return [
    ...seasonStudies.map(({ slug }) => ({ type: 'seasons', slug })),
    ...regionalStudies.map(({ slug }) => ({ type: 'regions', slug })),
    ...registryStudies.map(({ slug }) => ({ type: 'registries', slug })),
    ...authorityStudies.map(({ slug }) => ({ type: 'authorities', slug })),
    ...COMPARISONS.map((c) => ({
      type: COMPARE_ROUTE[c.entityType],
      slug: c.slug,
    })),
  ];
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { type, slug } = await params;
  if (type === 'seasons') {
    const study = seasonStudies.find((s) => s.slug === slug);
    return study
      ? buildMetadata({
          title: study.title,
          description: study.answer,
          path: seasonPath(study),
        })
      : {};
  }
  if (type === 'regions') {
    const study = regionalStudies.find((s) => s.slug === slug);
    return study
      ? buildMetadata({
          title: study.title,
          description: study.answer,
          path: regionalPath(study),
        })
      : {};
  }
  if (type === 'registries') {
    const study = registryStudies.find((s) => s.slug === slug);
    return study
      ? buildMetadata({
          title: study.title,
          description: study.answer,
          path: registryStudyPath(study),
        })
      : {};
  }
  if (type === 'authorities') {
    const study = authorityStudies.find((s) => s.slug === slug);
    return study
      ? buildMetadata({
          title: study.title,
          description: study.answer,
          path: studyPath(study),
        })
      : {};
  }
  const c = getComparison(slug);
  if (!c || COMPARE_ROUTE[c.entityType] !== type) return {};
  return buildMetadata({
    title: c.seo.title,
    description: c.seo.description,
    path: comparisonPath(c),
  });
}

export default async function ComparisonPage({ params }: Params) {
  const { type, slug } = await params;
  if (type === 'seasons') {
    const study = seasonStudies.find((s) => s.slug === slug);
    if (!study) notFound();
    return <SeasonComparison study={study} />;
  }
  if (type === 'regions') {
    const study = regionalStudies.find((s) => s.slug === slug);
    if (!study) notFound();
    return <RegionalComparison study={study} />;
  }
  if (type === 'registries') {
    const study = registryStudies.find((s) => s.slug === slug);
    if (!study) notFound();
    return <RegistryComparison study={study} />;
  }
  if (type === 'authorities') {
    const study = authorityStudies.find((s) => s.slug === slug);
    if (!study) notFound();
    return <AuthorityComparison study={study} />;
  }
  const c = getComparison(slug);
  if (!c || COMPARE_ROUTE[c.entityType] !== type) notFound();
  const resolved = resolveComparison(c);
  const path = comparisonPath(c);

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: c.title,
    itemListElement: resolved.columns.map((col, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: col.title,
      url: col.route === '#' ? undefined : absoluteUrl(col.route),
    })),
  };

  return (
    <Container className="py-8 lg:py-10">
      <JsonLd
        data={[
          webPageSchema({ name: c.title, description: c.purpose, path }),
          itemList,
        ]}
      />
      <Breadcrumbs
        items={[
          ...pageBreadcrumbs('Compare', '/compare'),
          { name: c.title, path },
        ]}
      />
      <header className="mt-6 border-b border-ink-100 pb-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-olive-700">
          Comparison · {c.entityType}
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-forest-950 sm:text-4xl">
          {c.title}
        </h1>
        <p className="mt-3 max-w-3xl text-lg leading-8 text-ink-700">
          {c.purpose}
        </p>
      </header>

      {countryStudies[c.slug] ? (
        <InternationalStudy slug={c.slug} />
      ) : (
        <>
          <ComparisonInsights resolved={resolved} />
          <section className="mt-8">
            <ComparisonTable resolved={resolved} />
            {c.entityType === 'crop' && (
              <CropCalendars
                crops={resolved.columns.map((col) => col.id)}
                title="Compare planting and harvest dates"
              />
            )}
          </section>
        </>
      )}

      <section className="mt-8">
        <h2 className="font-serif text-lg font-bold text-ink-900">
          Methodology
        </h2>
        <p className="mt-2 text-sm leading-7 text-ink-700">{c.methodology}</p>
      </section>

      <section className="mt-6 rounded-card border border-clay-200 bg-[#FAFAF7] p-5">
        <h2 className="font-serif text-lg font-bold text-ink-900">
          Limitations
        </h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-7 text-ink-700">
          {c.limitations.map((l, i) => (
            <li key={i}>{l}</li>
          ))}
        </ul>
      </section>

      <SourceList references={c.sourceReferences} />
      <ResearchLinks path={path} />
    </Container>
  );
}
