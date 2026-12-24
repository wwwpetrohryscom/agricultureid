import { Container } from '@/components/ui/Container';
import { PageIntro } from '@/components/content/PageIntro';
import { SiteLink } from '@/components/navigation/SiteLink';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildMetadata } from '@/lib/seo/metadata';
import { webPageSchema } from '@/lib/schema/jsonld';
import { pageBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { requireSource } from '@/lib/sources/registry';
import { SeasonalityMatrix } from '@/components/calendars/SeasonalityMatrix';
import {
  comparisonCrops,
  explorerCountries,
} from '@/lib/calendars/explorer-data';
import {
  matrixPath as path,
  matrixTitle as title,
  matrixDescription as description,
} from '@/lib/calendars/matrix';
import { matrixArticles, matrixStudies } from '@/lib/calendars/matrix-studies';
import { seasonPath } from '@/lib/calendars/season-studies';
export const metadata = buildMetadata({ title, description, path });
const link =
  'font-medium text-forest-800 underline decoration-olive-400 underline-offset-4';
const h = 'font-serif text-2xl font-bold text-forest-950';

export default function GlobalMatrixPage() {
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

        lead="Choose a crop to compare countries, or a country to compare crops. Select a month’s count to see dates, zones and sources."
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
      <SeasonalityMatrix
        choices={{
          crop: comparisonCrops.map(({ crop: key, name }) => ({ key, name })),
          country: explorerCountries.map(({ code: key, name }) => ({
            key,
            name,
          })),
        }}
      />
      <p className="mt-4">
        <SiteLink href="/global-harvest-availability-explorer" className={link}>
          Find countries harvesting a crop on specific dates →
        </SiteLink>
      </p>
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
        Interactive filtering requires JavaScript.{' '}
        <SiteLink href="/crop-calendars" className={link}>
          Browse all local calendars
        </SiteLink>{' '}
        or read the comparisons below.
      </noscript>
      <section className="mt-8 max-w-3xl space-y-3 leading-7 text-ink-700">
        <h2 className={h}>What does a month count mean?</h2>
        <p>
          A local period with at least one reported day in a month contributes
          one record. Two seasons in one zone can each contribute. A higher
          count means more records cover the month. It tells you nothing about
          tonnes harvested or the busiest picking week.
        </p>
        <p>
          For example, the{' '}
          <SiteLink
            className={link}
            href="/crop-calendars/orange#fao-orange-tls-tls001"
          >
            North Coast Lowland orange season
          </SiteLink>{' '}
          in Timor-Leste ends June 1. The{' '}
          <SiteLink
            className={link}
            href="/crop-calendars/orange#fao-orange-tls-tls003"
          >
            Northern Upland season
          </SiteLink>{' '}
          starts that day. Both contribute to June despite sharing only one
          harvest date.
        </p>
        <p>
          Zero means none of the included periods reaches that month. A question
          mark means all dates for the activity are missing. A dash means the
          full-year filter has removed every dated period in that row. The CSV
          retains these distinctions and the number of records used. Calendar
          boundaries follow a recurring 365-day year.
        </p>
        <p>
          The{' '}
          <a className={link} href={fao}>
            FAO Crop Calendar
          </a>{' '}
          and{' '}
          <a className={link} href={nass}>
            USDA NASS handbook from October 2010
          </a>{' '}
          describe usual periods. Record coverage and source years vary. Check
          current local observations before scheduling field work.
        </p>
        <p>
          <SiteLink className={link} href="/crop-calendars">
            All crop calendars
          </SiteLink>{' '}
          ·{' '}
          <SiteLink className={link} href="/harvest-calendar-explorer">
            Find crops for one month
          </SiteLink>{' '}
          ·{' '}
          <SiteLink className={link} href="/crop-season-comparison-explorer">
            Compare two local records
          </SiteLink>
        </p>
      </section>
      <section className="mt-9">
        <h2 className={h}>International comparisons</h2>
        <ul className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {matrixStudies.map((s) => (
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
          {Array.from(matrixArticles, ([href, label]) => (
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
