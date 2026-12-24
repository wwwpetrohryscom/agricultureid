import { diversificationTopics } from '@/lib/geo/diversification-topics';
import { Container } from '@/components/ui/Container';
import { PageIntro } from '@/components/content/PageIntro';
import { SiteLink } from '@/components/navigation/SiteLink';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildMetadata } from '@/lib/seo/metadata';
import { webPageSchema } from '@/lib/schema/jsonld';
import { pageBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { requireSource } from '@/lib/sources/registry';
import { SupplyDiversificationExplorer } from '@/components/calendars/SupplyDiversificationExplorer';
import {
  comparisonCrops,
  explorerCountries,
} from '@/lib/calendars/explorer-data';
import {
  diversificationPath as path,
  diversificationTitle as title,
  diversificationDescription as description,
} from '@/lib/calendars/diversification';
import {
  diversificationArticles,
  diversificationStudies,
} from '@/lib/calendars/diversification-studies';
import { seasonPath } from '@/lib/calendars/season-studies';
export const metadata = buildMetadata({ title, description, path });
const link =
  'font-medium text-forest-800 underline decoration-olive-400 underline-offset-4';
const h = 'font-serif text-2xl font-bold text-forest-950';

export default function GlobalDiversificationPage() {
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

        lead="How many countries cover your harvest dates? Select up to six, compare every smaller group and see which weeks remain if two origins drop out."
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
      <SupplyDiversificationExplorer choices={comparisonCrops} />
      <noscript>
        Interactive filtering requires JavaScript.{' '}
        <SiteLink href="/crop-calendars" className={link}>
          Browse individual calendars
        </SiteLink>{' '}
        or read the dated comparisons below.
      </noscript>
      <section className="mt-9 grid gap-6 leading-7 text-ink-700 md:grid-cols-2">
        <div className="space-y-3">
          <h2 className={h}>Which cucumber dates survive all six tests?</h2>
          <p>
            Chad and Morocco cover 334 days together. Pakistan and Tunisia both
            add May. Exclude both and May disappears. The dates from June 1
            through July 30 have three origins and survive every pair of
            exclusions.
          </p>
          <p>
            <SiteLink
              href={seasonPath(
                diversificationStudies.find((s) =>
                  s.slug.startsWith('cucumber-'),
                )!,
              )}
              className={link}
            >
              See all six cucumber pairs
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
            <SiteLink
              href="/global-crop-supply-concentration-explorer"
              className={link}
            >
              Measure country shares
            </SiteLink>
            {' · '}{' '}
            <SiteLink href="/crop-calendars" className={link}>
              All calendars
            </SiteLink>
          </p>
        </div>
        <div className="space-y-3">
          <h2 className={h}>What does the minimum group mean?</h2>
          <p>
            We test every nonempty subset of your selected countries. The target
            counts distinct harvest dates anywhere in the year. Keeping every
            starting date is a separate test. Six countries give 63 possible
            groups and 15 pairs to remove.
          </p>
          <p>
            Zones within a country count once per day. Dates with three or more
            countries survive any two losses. Other dates may survive some
            pairs. We count both endpoints in a 365-day year, skip full-year
            records by default and leave missing dates unknown. This comparison
            does not estimate quantities, stocks or disruption probabilities.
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
          {diversificationStudies.map((s) => (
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
          {Array.from(diversificationArticles, ([href, label]) => (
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
          {diversificationTopics.map((t) => (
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
