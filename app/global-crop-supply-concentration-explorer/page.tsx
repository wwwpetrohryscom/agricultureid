import { ActivityChecks } from '@/components/calendars/ActivityChecks';
import { concentrationTopics } from '@/lib/geo/concentration-topics';
import { Container } from '@/components/ui/Container';
import { PageIntro } from '@/components/content/PageIntro';
import { SiteLink } from '@/components/navigation/SiteLink';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildMetadata } from '@/lib/seo/metadata';
import { webPageSchema } from '@/lib/schema/jsonld';
import { pageBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { requireSource } from '@/lib/sources/registry';
import { SupplyConcentrationExplorer } from '@/components/calendars/SupplyConcentrationExplorer';
import {
  comparisonCrops,
  explorerCountries,
} from '@/lib/calendars/explorer-data';
import {
  concentrationPath as path,
  concentrationTitle as title,
  concentrationDescription as description,
} from '@/lib/calendars/concentration';
import {
  concentrationArticles,
  concentrationStudies,
} from '@/lib/calendars/concentration-studies';
import { seasonPath } from '@/lib/calendars/season-studies';
export const metadata = buildMetadata({ title, description, path });
const link =
  'font-medium text-forest-800 underline decoration-olive-400 underline-offset-4';
const h = 'font-serif text-2xl font-bold text-forest-950';

export default function GlobalConcentrationPage() {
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

        lead="How much of a harvest calendar depends on one country? Compare up to six countries and see which dates would disappear if one dropped out."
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
      <SupplyConcentrationExplorer choices={comparisonCrops} />
      <noscript>
        Interactive filtering requires JavaScript.{' '}
        <SiteLink href="/crop-calendars" className={link}>
          Browse individual calendars
        </SiteLink>{' '}
        or read the dated comparisons below.
      </noscript>
      <section className="mt-9 grid gap-6 leading-7 text-ink-700 md:grid-cols-2">
        <div className="space-y-3">
          <h2 className={h}>
            Why do two similar shares have different effects?
          </h2>
          <p>
            In the cucumber example, Tunisia shares 91 harvest dates with
            Pakistan. Cabo Verde has 46 dates to itself. They receive almost the
            same share, but removing Tunisia keeps all 350 dates. Removing Cabo
            Verde leaves 304.
          </p>
          <p>
            <SiteLink
              href={seasonPath(
                concentrationStudies.find((s) =>
                  s.slug.startsWith('cucumber-'),
                )!,
              )}
              className={link}
            >
              Inspect the cucumber records
            </SiteLink>
            {' · '}
            <SiteLink
              href="/global-crop-supply-diversification-explorer"
              className={link}
            >
              Test a two-country loss
            </SiteLink>
            {' · '}
            <SiteLink
              href="/global-crop-supply-resilience-explorer"
              className={link}
            >
              Replace one country
            </SiteLink>
            {' · '}
            <SiteLink href="/global-crop-supply-gap-explorer" className={link}>
              Fill a harvest gap
            </SiteLink>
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
            <SiteLink href="/global-crop-supply-calendar" className={link}>
              Combine harvest seasons
            </SiteLink>
            {' · '}
            <SiteLink href="/crop-calendars" className={link}>
              All calendars
            </SiteLink>
          </p>
        </div>
        <div className="space-y-3">
          <h2 className={h}>How is the index calculated?</h2>
          <p>
            Merge local dates by country. Give each covered date one point and
            divide it equally among countries in harvest. Divide each country’s
            points by all covered dates and multiply by 100. Square the
            unrounded percentages and add them, following the{' '}
            <a
              href="https://www.justice.gov/atr/herfindahl-hirschman-index"
              className={link}
            >
              Herfindahl–Hirschman formula
            </a>
            .
          </p>
          <p>
            Two equal shares give 5,000. A 75% and 25% split gives 6,250. We
            recalculate the shares for each month and after each removal. A
            lower score can come with fewer dates. Check the coverage first,
            especially in short months of activity.
          </p>
          <p>
            Both endpoints count in a recurring 365-day year. Individual
            full-year records are off by default. Several shorter windows
            together may cover a year. Missing dates stay unknown.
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
          {concentrationStudies.map((s) => (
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
          {Array.from(concentrationArticles, ([href, label]) => (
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
          {concentrationTopics.map((t) => (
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
      <ActivityChecks />
    </Container>
  );
}
