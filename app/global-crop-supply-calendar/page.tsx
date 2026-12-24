import { supplyTopics } from '@/lib/geo/supply-topics';
import { Container } from '@/components/ui/Container';
import { PageIntro } from '@/components/content/PageIntro';
import { SiteLink } from '@/components/navigation/SiteLink';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildMetadata } from '@/lib/seo/metadata';
import { webPageSchema } from '@/lib/schema/jsonld';
import { pageBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { requireSource } from '@/lib/sources/registry';
import { CropSupplyCalendar } from '@/components/calendars/CropSupplyCalendar';
import {
  comparisonCrops,
  explorerCountries,
} from '@/lib/calendars/explorer-data';
import {
  supplyPath as path,
  supplyTitle as title,
  supplyDescription as description,
} from '@/lib/calendars/supply';
import { supplyArticles, supplyStudies } from '@/lib/calendars/supply-studies';
import { seasonPath } from '@/lib/calendars/season-studies';
export const metadata = buildMetadata({ title, description, path });
const link =
  'font-medium text-forest-800 underline decoration-olive-400 underline-offset-4';
const h = 'font-serif text-2xl font-bold text-forest-950';

export default function GlobalSupplyPage() {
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

        lead="Which origins cover a year of harvests? Choose a crop, combine countries and see exactly when the recorded seasons overlap or leave gaps."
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
      <CropSupplyCalendar choices={comparisonCrops} />
      <noscript>
        Interactive filtering requires JavaScript.{' '}
        <SiteLink href="/crop-calendars" className={link}>
          Browse individual calendars
        </SiteLink>{' '}
        or read the dated comparisons below.
      </noscript>
      <section className="mt-9 grid gap-6 leading-7 text-ink-700 md:grid-cols-2">
        <div className="space-y-3">
          <h2 className={h}>Can four sunflower harvests cover a year?</h2>
          <p>
            Four individual zones cover 304 days. Mali’s MLI004 spans October to
            December, Myanmar’s MMR001 January to February, Eswatini’s SWZ002
            March to May and Morocco’s MAR001 June to July. That leaves August
            and September uncovered.
          </p>
          <p>
            The calculator includes every recorded zone in a selected country.
            Other zones can fill part of the 61-day gap.{' '}
            <SiteLink className={link} href={seasonPath(supplyStudies[4]!)}>
              Inspect the four local records
            </SiteLink>{' '}
            to see why the totals differ.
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
              Test a change of origin
            </SiteLink>
            {' · '}
            <SiteLink href="/global-crop-supply-gap-explorer" className={link}>
              Find another origin to fill gaps
            </SiteLink>
            {' · '}
            <SiteLink href="/crop-calendars" className={link}>
              All calendars
            </SiteLink>
          </p>
        </div>
        <div className="space-y-3">
          <h2 className={h}>How to read a gap</h2>
          <p>
            Each date counts once per country, even when several seasons
            coincide. Overlap means at least two countries have a recorded
            harvest on that date. Both endpoints count in a recurring 365-day
            year. December can run into January.
          </p>
          <p>
            A gap means the selected records supply no harvest dates for that
            interval. Local stocks, shipments, production volume and current
            conditions require separate evidence. Whole-year records cannot
            identify a peak. Missing harvest dates remain unknown.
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
            . Another 52 remain unresolved.
          </p>
        </div>
      </section>
      <section className="mt-9">
        <h2 className={h}>International comparisons</h2>
        <ul className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {supplyStudies.map((s) => (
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
          {Array.from(supplyArticles, ([href, label]) => (
            <li key={href}>
              <SiteLink className={link} href={href}>
                {label}
              </SiteLink>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-9">
        <h2 className={h}>Related harvest calendars</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {supplyTopics.map((t) => (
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
