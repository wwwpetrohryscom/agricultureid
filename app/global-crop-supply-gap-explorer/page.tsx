import { gapTopics } from '@/lib/geo/gap-topics';
import { Container } from '@/components/ui/Container';
import { PageIntro } from '@/components/content/PageIntro';
import { SiteLink } from '@/components/navigation/SiteLink';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildMetadata } from '@/lib/seo/metadata';
import { webPageSchema } from '@/lib/schema/jsonld';
import { pageBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { requireSource } from '@/lib/sources/registry';
import { SupplyGapExplorer } from '@/components/calendars/SupplyGapExplorer';
import {
  comparisonCrops,
  explorerCountries,
} from '@/lib/calendars/explorer-data';
import {
  gapPath as path,
  gapTitle as title,
  gapDescription as description,
} from '@/lib/calendars/gap';
import { gapArticles, gapStudies } from '@/lib/calendars/gap-studies';
import { seasonPath } from '@/lib/calendars/season-studies';
export const metadata = buildMetadata({ title, description, path });
const link =
  'font-medium text-forest-800 underline decoration-olive-400 underline-offset-4';
const h = 'font-serif text-2xl font-bold text-forest-950';

export default function GlobalGapPage() {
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

        lead="Which country adds the most harvest days? Start with your usual origins, select a gap and compare the dates each alternative covers."
        crumbs={[
          ...pageBreadcrumbs('Crop calendars', '/crop-calendars'),
          { name: title, path },
        ]}
      >
        <p>
          {comparisonCrops.length} crops · {explorerCountries.length} countries
          ·{' '}
          {comparisonCrops
            .reduce((sum, c) => sum + c.records, 0)
            .toLocaleString('en-US')}{' '}
          local records
        </p>
      </PageIntro>
      <SupplyGapExplorer choices={comparisonCrops} />
      <noscript>
        Interactive filtering requires JavaScript.{' '}
        <SiteLink href="/crop-calendars" className={link}>
          Browse individual calendars
        </SiteLink>{' '}
        or read the dated comparisons below.
      </noscript>
      <section className="mt-9 grid gap-6 leading-7 text-ink-700 md:grid-cols-2">
        <div className="space-y-3">
          <h2 className={h}>Can Pakistan close the cucumber gap?</h2>
          <p>
            Cabo Verde and Chad cover 227 dates. Pakistan adds 123 days from May
            1 through August 31. Four days in early September and eleven in late
            October still have no recorded harvest in the three countries.
          </p>
          <p>
            <SiteLink
              href={seasonPath(
                gapStudies.find((s) => s.slug.startsWith('cucumber-'))!,
              )}
              className={link}
            >
              Check the four seasonal windows
            </SiteLink>{' '}
            or{' '}
            <SiteLink href="/global-crop-supply-calendar" className={link}>
              build a daily calendar with multiple origins
            </SiteLink>
            .
          </p>
          <p>
            <SiteLink
              href="/global-harvest-availability-explorer"
              className={link}
            >
              Check one week
            </SiteLink>{' '}
            ·{' '}
            <SiteLink href="/global-crop-seasonality-matrix" className={link}>
              Browse by month
            </SiteLink>{' '}
            ·{' '}
            <SiteLink href="/harvest-calendar-explorer" className={link}>
              Browse by country
            </SiteLink>{' '}
            ·{' '}
            <SiteLink href="/crop-season-comparison-explorer" className={link}>
              Compare two seasons
            </SiteLink>{' '}
            ·{' '}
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
              Test the loss of one country
            </SiteLink>
            {' · '}
            <SiteLink href="/crop-calendars" className={link}>
              All calendars
            </SiteLink>
          </p>
        </div>
        <div className="space-y-3">
          <h2 className={h}>What counts as an extra day?</h2>
          <p>
            We combine all recorded zones for a crop in each country. A day adds
            coverage only once, even if several zones report it. Select a single
            interval to rank countries by the days they add inside that gap. The
            year totals always cover all gaps.
          </p>
          <p>
            The calculation uses a recurring 365-day year, including both
            endpoints. December can run into January. Whole-year windows are
            optional. Missing dates cannot establish a gap in actual supply.
            Check varieties, volumes, stocks and shipping schedules separately.
          </p>
          <p>
            The{' '}
            <a href={fao} className={link}>
              FAO Crop Calendar
            </a>{' '}
            and{' '}
            <a href={nass} className={link}>
              October 2010 USDA NASS handbook
            </a>{' '}
            describe usual timing. The December 2026 review matched 232 missing
            fields to individual{' '}
            <a className={link} href="https://api-cropcalendar.apps.fao.org/">
              FAO seasons
            </a>
            . National sources provide context for 52 open fields without
            resolving the exact dates.
          </p>
        </div>
      </section>
      <section className="mt-9">
        <h2 className={h}>International comparisons</h2>
        <ul className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {gapStudies.map((s) => (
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
          {Array.from(gapArticles, ([href, label]) => (
            <li key={href}>
              <SiteLink className={link} href={href}>
                {label}
              </SiteLink>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-9">
        <h2 className={h}>More harvest comparisons</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {gapTopics.map((t) => (
            <details
              key={t.title}
              className="rounded-lg border border-ink-200 p-3"
            >
              <summary className="cursor-pointer font-semibold text-forest-900">
                {t.title}
              </summary>
              <ul className="mt-3 space-y-3 text-sm">
                {t.links.map((l) => (
                  <li key={l.href}>
                    <SiteLink className={link} href={l.href}>
                      {l.label}
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </section>
    </Container>
  );
}
