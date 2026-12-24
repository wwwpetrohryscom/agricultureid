import { resilienceTopics } from '@/lib/geo/resilience-topics';
import { Container } from '@/components/ui/Container';
import { PageIntro } from '@/components/content/PageIntro';
import { SiteLink } from '@/components/navigation/SiteLink';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildMetadata } from '@/lib/seo/metadata';
import { webPageSchema } from '@/lib/schema/jsonld';
import { pageBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { requireSource } from '@/lib/sources/registry';
import { SupplyResilienceExplorer } from '@/components/calendars/SupplyResilienceExplorer';
import {
  comparisonCrops,
  explorerCountries,
} from '@/lib/calendars/explorer-data';
import {
  resiliencePath as path,
  resilienceTitle as title,
  resilienceDescription as description,
} from '@/lib/calendars/resilience';
import {
  resilienceArticles,
  resilienceStudies,
} from '@/lib/calendars/resilience-studies';
import { seasonPath } from '@/lib/calendars/season-studies';
export const metadata = buildMetadata({ title, description, path });
const link =
  'font-medium text-forest-800 underline decoration-olive-400 underline-offset-4';
const h = 'font-serif text-2xl font-bold text-forest-950';

export default function GlobalResiliencePage() {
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

        lead="Which harvest dates depend on one country? Remove it from your starting group, then see how much of the original calendar another country can restore."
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
      <SupplyResilienceExplorer choices={comparisonCrops} />
      <noscript>
        Interactive filtering requires JavaScript.{' '}
        <SiteLink href="/crop-calendars" className={link}>
          Browse individual calendars
        </SiteLink>{' '}
        or read the dated comparisons below.
      </noscript>
      <section className="mt-9 grid gap-6 leading-7 text-ink-700 md:grid-cols-2">
        <div className="space-y-3">
          <h2 className={h}>Can a longer calendar lose a week?</h2>
          <p>
            Onions in Chad, Ethiopia and Pakistan cover 279 days. Take out Chad
            and the group keeps 170. Bolivia restores 102 of the missing days
            and adds all 30 days in April. The resulting 302-day calendar still
            loses December 13–19.
          </p>
          <p>
            <SiteLink
              href={seasonPath(
                resilienceStudies.find((s) => s.slug.startsWith('onion-'))!,
              )}
              className={link}
            >
              Inspect the onion records
            </SiteLink>{' '}
            or{' '}
            <SiteLink href="/global-crop-supply-gap-explorer" className={link}>
              look for coverage in an existing gap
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
            <SiteLink href="/global-crop-supply-calendar" className={link}>
              Combine harvest seasons
            </SiteLink>
            {' · '}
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
              Test a two-country loss
            </SiteLink>
            {' · '}{' '}
            <SiteLink href="/crop-calendars" className={link}>
              All calendars
            </SiteLink>
          </p>
        </div>
        <div className="space-y-3">
          <h2 className={h}>How is the loss measured?</h2>
          <p>
            Each date counts once. Removing an origin costs a day only when no
            other starting country has a harvest on that date. A replacement can
            restore a lost day or add a new date outside the original calendar.
            Only the first counts towards recovery.
          </p>
          <p>
            Both endpoints count in a recurring 365-day year. We combine zones
            and exclude full-year records by default. A missing harvest is
            unknown. A country can have no exclusive dates but still matter if
            you change the group. Actual supply also depends on volumes, stocks,
            transport and current conditions.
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
          {resilienceStudies.map((s) => (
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
          {Array.from(resilienceArticles, ([href, label]) => (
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
          {resilienceTopics.map((t) => (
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
