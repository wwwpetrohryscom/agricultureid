import { Container } from '@/components/ui/Container';
import { PageIntro } from '@/components/content/PageIntro';
import { SiteLink } from '@/components/navigation/SiteLink';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildMetadata } from '@/lib/seo/metadata';
import { webPageSchema } from '@/lib/schema/jsonld';
import { pageBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { requireSource } from '@/lib/sources/registry';
import { HarvestAvailability } from '@/components/calendars/HarvestAvailability';
import {
  comparisonCrops,
  explorerCountries,
} from '@/lib/calendars/explorer-data';
import {
  availabilityPath as path,
  availabilityTitle as title,
  availabilityDescription as description,
} from '@/lib/calendars/availability';
import {
  availabilityArticles,
  availabilityStudies,
} from '@/lib/calendars/availability-studies';
import { seasonPath } from '@/lib/calendars/season-studies';
export const metadata = buildMetadata({ title, description, path });
const link =
  'font-medium text-forest-800 underline decoration-olive-400 underline-offset-4';
const h = 'font-serif text-2xl font-bold text-forest-950';

export default function GlobalAvailabilityPage() {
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

        lead="Where does a crop’s usual harvest fit your dates? Pick a crop and a period to find matching countries and growing zones."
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
      <HarvestAvailability choices={comparisonCrops} />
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
      <noscript>
        Filtering requires JavaScript.{' '}
        <SiteLink href="/crop-calendars" className={link}>
          Browse the original calendars
        </SiteLink>{' '}
        or read the dated examples below.
      </noscript>
      <section className="mt-8 max-w-3xl space-y-3 leading-7 text-ink-700">
        <h2 className={h}>Which wheat harvests cover July 24–30?</h2>
        <p>
          For bread wheat, the first{' '}
          <SiteLink
            className={link}
            href="/crop-calendars/wheat#fao-wheat-bread-eth-eth003-1"
          >
            Ethiopian ETH003
          </SiteLink>{' '}
          and{' '}
          <SiteLink
            className={link}
            href="/crop-calendars/wheat#fao-wheat-bread-ecu-ecu002-1"
          >
            Ecuadorian ECU002
          </SiteLink>{' '}
          records cover all seven days. The high-altitude Burundi harvest begins
          July 30. It qualifies for a one-day overlap and drops out when you
          require the entire week.
        </p>
        <h2 className={h}>What does harvest availability mean?</h2>
        <p>
          Each result tests one recorded season against your dates, including
          both endpoints. A period ending before its start crosses New Year.
          Equal dates select a single day. February has 28 days on this
          recurring calendar.
        </p>
        <p>
          The bar shows the best single match in each country. Multiple zones or
          seasons are never added together. Open a country to see each match and
          its original calendar. A full-year entry covers any request but gives
          no indication of peak activity.
        </p>
        <p>
          Missing harvest dates are counted separately. A country may be absent
          because its harvest falls elsewhere in the year, the filters exclude
          it or the calendar has no suitable records. Check local field
          conditions, stocks and delivery dates with the supplier.
        </p>
        <p>
          Usual periods come from the{' '}
          <a className={link} href={fao}>
            FAO Crop Calendar
          </a>{' '}
          and the{' '}
          <a className={link} href={nass}>
            USDA NASS handbook from October 2010
          </a>
          . Source dates and geographic coverage vary.
        </p>
        <p>
          <SiteLink href="/crop-calendars" className={link}>
            All calendars
          </SiteLink>{' '}
          ·{' '}
          <SiteLink href="/global-crop-seasonality-matrix" className={link}>
            Compare all months
          </SiteLink>{' '}
          ·{' '}
          <SiteLink href="/harvest-calendar-explorer" className={link}>
            Browse by country
          </SiteLink>{' '}
          ·{' '}
          <SiteLink href="/crop-season-comparison-explorer" className={link}>
            Compare two seasons
          </SiteLink>
        </p>
      </section>
      <section className="mt-9">
        <h2 className={h}>International comparisons</h2>
        <ul className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {availabilityStudies.map((s) => (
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
          {Array.from(availabilityArticles, ([href, label]) => (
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
