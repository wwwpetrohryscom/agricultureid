import { Container } from '@/components/ui/Container';
import { PageIntro } from '@/components/content/PageIntro';
import { SiteLink } from '@/components/navigation/SiteLink';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildMetadata } from '@/lib/seo/metadata';
import { webPageSchema } from '@/lib/schema/jsonld';
import { pageBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { requireSource } from '@/lib/sources/registry';
import { CropComparisonExplorer } from '@/components/calendars/CropComparisonExplorer';
import { comparisonCrops } from '@/lib/calendars/explorer-data';
import {
  seasonExplorerPath as path,
  comparisonTitle as title,
  comparisonDescription as description,
} from '@/lib/calendars/overlap';
import {
  crossBorderArticles,
  crossBorderStudies,
} from '@/lib/calendars/cross-border';
import { seasonPath } from '@/lib/calendars/season-studies';

export const metadata = buildMetadata({ title, description, path });
const link =
  'font-medium text-forest-800 underline decoration-olive-400 underline-offset-4';
const h = 'font-serif text-2xl font-bold text-forest-950';

export default function CompareCalendarPage() {
  const fao = requireSource('fao-crop-calendar').url,
    nass = requireSource('usda-usual-planting-dates-pdf').url;
  return (
    <Container className="py-8 lg:py-10">
      <JsonLd
        data={{
          ...webPageSchema({ name: title, description, path }),
          citation: [fao, nass],
          mainEntity: {
            '@type': 'WebApplication',
            name: title,
            url: metadata.openGraph?.url,
            applicationCategory: 'ReferenceApplication',
            operatingSystem: 'Any',
            isAccessibleForFree: true,
          },
        }}
      />
      <PageIntro
        title={title}
        lead="When do two growing seasons overlap? Pick a crop, then choose two countries, zones or local seasons to see the dates they share."
        crumbs={[
          ...pageBreadcrumbs('Crop calendars', '/crop-calendars'),
          { name: title, path },
        ]}
      >
        <p>
          {comparisonCrops.length} crops ·{' '}
          {comparisonCrops.filter((c) => c.countries > 1).length} with records
          in multiple countries · CSV export
        </p>
      </PageIntro>
      <CropComparisonExplorer choices={comparisonCrops} />
      <p className="mt-4">
        <SiteLink
          href="/global-crop-supply-concentration-explorer"
          className={link}
        >
          Compare harvest shares
        </SiteLink>
        {' · '}
        <SiteLink
          href="/global-crop-supply-diversification-explorer"
          className={link}
        >
          Compare country combinations
        </SiteLink>
        {' · '}
        <SiteLink
          href="/global-crop-supply-resilience-explorer"
          className={link}
        >
          Test a change of origin
        </SiteLink>
        {' · '}
        <SiteLink href="/global-crop-supply-gap-explorer" className={link}>
          Find origins that fill gaps
        </SiteLink>
        {' · '}
        <SiteLink href="/global-crop-supply-calendar" className={link}>
          Compare harvest coverage and gaps across origins →
        </SiteLink>
      </p>
      <p className="mt-4">
        <SiteLink href="/global-harvest-availability-explorer" className={link}>
          Find countries harvesting a crop on specific dates →
        </SiteLink>
      </p>
      <p className="mt-4">
        <SiteLink href="/global-crop-seasonality-matrix" className={link}>
          Compare all countries by month in the seasonality matrix →
        </SiteLink>
      </p>
      <noscript>
        Interactive selection needs JavaScript.{' '}
        <SiteLink className={link} href="/crop-calendars">
          Browse the crop calendars
        </SiteLink>{' '}
        or open a study below.
      </noscript>
      <section className="mt-8 max-w-3xl space-y-3 leading-7 text-ink-700">
        <h2 className={h}>How to read an overlap</h2>
        <p>
          The{' '}
          <SiteLink
            className={link}
            href="/crop-calendars/avocado#fao-avocado-chl-chl003"
          >
            Chilean Mediterranean avocado harvest
          </SiteLink>{' '}
          opens August 1. In the{' '}
          <SiteLink
            className={link}
            href="/crop-calendars/avocado#fao-avocado-tls-tls003"
          >
            Northern Upland of Timor-Leste
          </SiteLink>{' '}
          harvest ends August 1. They share exactly one date, even though both
          records include August.
        </p>
        <p>
          Each calculation counts the first and last day on a recurring 365-day
          calendar. December continues into January. Zero means the two reported
          periods are separate. Unknown means a date range is missing. A full
          year matches every day of the other period.
        </p>
        <p>
          Each bar runs from January to December. Darker segments mark the most
          active dates when available. Overlap uses the complete windows. The
          CSV includes both source rows and the two counts.
        </p>
        <p>
          These are usual local periods from the{' '}
          <a className={link} href={fao}>
            FAO Crop Calendar
          </a>{' '}
          and the{' '}
          <a href={nass} className={link}>
            October 2010 USDA NASS handbook
          </a>
          . Confirm the crop form and local season before comparing. Shared
          dates cannot establish this year’s picking peak, field readiness or
          supply volume.
        </p>
        <p>
          <SiteLink href="/harvest-calendar-explorer" className={link}>
            Find crops by country and month
          </SiteLink>{' '}
          ·{' '}
          <SiteLink className={link} href="/crop-calendars">
            Browse all crop calendars
          </SiteLink>
        </p>
      </section>
      <section className="mt-9">
        <h2 className={h}>International comparisons</h2>
        <ul className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {crossBorderStudies.map((s) => (
            <li key={s.slug} className="rounded-card border border-ink-200 p-4">
              <SiteLink className={link} href={seasonPath(s)}>
                {s.title}
              </SiteLink>
              <p className="mt-2 text-sm text-ink-700">{s.question}</p>
            </li>
          ))}
        </ul>
        <SiteLink
          className={link + ' mt-4 inline-block'}
          href="/compare#season-directory"
        >
          All seasonal comparisons →
        </SiteLink>
      </section>
      <section className="mt-9">
        <h2 className={h}>From the Journal</h2>
        <ul className="mt-3 space-y-2">
          {Array.from(crossBorderArticles, ([href, label]) => (
            <li key={href}>
              <SiteLink className={link} href={href}>
                {label}
              </SiteLink>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
