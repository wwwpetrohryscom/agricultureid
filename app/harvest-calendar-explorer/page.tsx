import { Container } from '@/components/ui/Container';
import { PageIntro } from '@/components/content/PageIntro';
import { HarvestExplorer } from '@/components/calendars/HarvestExplorer';
import { SiteLink } from '@/components/navigation/SiteLink';
import { JsonLd } from '@/components/seo/JsonLd';
import { ResearchLinks } from '@/components/navigation/ResearchLinks';
import { buildMetadata } from '@/lib/seo/metadata';
import { webPageSchema } from '@/lib/schema/jsonld';
import { pageBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { requireSource } from '@/lib/sources/registry';
import { cropsWithCalendars, usableCalendars } from '@/lib/calendars/registry';
import {
  explorerPath as path,
  explorerTitle as title,
  explorerDescription as description,
} from '@/lib/calendars/explorer';
import { explorerCountries } from '@/lib/calendars/explorer-data';
import { internationalArticles } from '@/lib/calendars/international';

export const metadata = buildMetadata({ title, description, path });
const link =
  'font-medium text-forest-800 underline decoration-olive-400 underline-offset-4';
const h = 'font-serif text-2xl font-bold text-forest-950';

export default function ExplorerPage() {
  const rows = usableCalendars();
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
        lead="Which crops are harvested or planted this month? Choose a country and month to see the usual dates for each growing zone."
        crumbs={[
          ...pageBreadcrumbs('Crop calendars', '/crop-calendars'),
          { name: title, path },
        ]}
      >
        <p>
          {cropsWithCalendars().length} crops · {explorerCountries.length}{' '}
          countries · {rows.length.toLocaleString('en-US')} seasonal records
        </p>
      </PageIntro>
      <HarvestExplorer countries={explorerCountries} />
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
          See all 12 months in the Global Crop Seasonality Matrix →
        </SiteLink>
      </p>
      <p className="mt-4">
        <SiteLink href="/crop-season-comparison-explorer" className={link}>
          Compare one crop in two countries or zones →
        </SiteLink>
      </p>
      <noscript>
        <p>
          Interactive filtering requires JavaScript. Browse the{' '}
          <SiteLink className={link} href="/crop-calendars">
            complete crop calendars
          </SiteLink>{' '}
          for every recorded date.
        </p>
      </noscript>
      <section className="mt-8 max-w-3xl space-y-3 leading-7 text-ink-700">
        <h2 className={h}>How to read a match</h2>
        <p>
          A month appears when at least one date of the selected activity falls
          inside it. Windows include both endpoints and can continue through New
          Year. The highlighted letter marks the selected month. A darker
          section of a bar marks the most active period where reported.
        </p>
        <p>
          For example, the{' '}
          <SiteLink
            className={link}
            href="/crop-calendars/maize#maize-all-us-ia"
          >
            Iowa corn harvest
          </SiteLink>{' '}
          runs from September 21 through November 21. All three months match.
          USDA places the busiest part between October 5 and November 9.
        </p>
        <p>
          A full-year record matches every month. Hide those records to focus on
          shorter intervals. Missing dates are excluded for the selected
          activity. A crop can have several records for a single zone. The CSV
          includes all matches, including rows beyond the first screen.
        </p>
        <h2 className={h}>Sources and coverage</h2>
        <p>
          The{' '}
          <a className={link} href={nass}>
            USDA NASS handbook
          </a>{' '}
          supplies usual dates for US states (October 2010). Other entries come
          from the{' '}
          <a className={link} href={fao}>
            FAO Crop Calendar
          </a>
          . Each FAO row shows its original update date. Source coverage varies
          by country and crop.
        </p>
        <p>
          These are historical windows. A missing result cannot establish that a
          crop is absent or that a field is ready. Check the original zone,
          season and crop definition before planning work.
        </p>
        <p>
          <SiteLink href="/crop-calendars" className={link}>
            Browse all crop calendars
          </SiteLink>{' '}
          ·{' '}
          <SiteLink href="/compare#season-directory" className={link}>
            Compare seasons across countries
          </SiteLink>
        </p>
      </section>
      <section className="mt-8">
        <h2 className={h}>Seasonal analysis in Journal</h2>
        <ul className="mt-3 space-y-2">
          {Array.from(internationalArticles, ([href, label]) => (
            <li key={href}>
              <SiteLink className={link} href={href}>
                {label}
              </SiteLink>
            </li>
          ))}
        </ul>
      </section>
      <ResearchLinks path={path} />
    </Container>
  );
}
