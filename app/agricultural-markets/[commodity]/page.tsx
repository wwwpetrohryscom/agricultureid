import { MarketCalendar } from '@/components/calendars/CalendarLinks';
import { HARVEST_STUDIES } from '@/lib/comparison/harvests';
import { getComparison, comparisonPath } from '@/lib/comparison/registry';
import { SOY_STUDY } from '@/lib/comparison/methods';
import { productionComparison } from '@/lib/markets/production-comparison';
import { ProductionComparisonPanel } from '@/components/markets/ProductionComparisonPanel';
import { SiteLink } from '@/components/navigation/SiteLink';
import { RiceMeasures } from '@/components/markets/RiceMeasures';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { JsonLd } from '@/components/seo/JsonLd';
import { webPageSchema, breadcrumbSchema } from '@/lib/schema/jsonld';
import { buildMetadata } from '@/lib/seo/metadata';
import { MarketSeriesChart } from '@/components/markets/MarketSeriesChart';
import { RelatedTools } from '@/components/tools/RelatedTools';
import {
  MARKET_CAVEAT,
  CROSS_SOURCE_CAVEAT,
  METRIC_LABEL,
} from '@/types/market';
import {
  commoditiesWithMarketData,
  commodityMarketPath,
  seriesForCommodity,
  seriesByDataset,
  rankedByLatest,
  metricViewsFor,
  latestObservation,
  MARKETS_HUB_PATH,
} from '@/lib/markets/registry';
import {
  marketAnswer,
  marketCopy,
  reportingArea,
} from '@/lib/markets/page-copy';
import { marketSnapshot } from '@/lib/markets/snapshot';
import { getDataset } from '@/lib/data-ops/registry';
import { PUBLISHED_CONTENT, contentUrlPath } from '@/lib/content/registry';
import { countryPath, getProfileByCode } from '@/lib/geo/registry';

type Params = { params: Promise<{ commodity: string }> };

export function generateStaticParams() {
  return commoditiesWithMarketData().map((commodity) => ({ commodity }));
}

const commodityOf = (slug: string) =>
  PUBLISHED_CONTENT.find(
    (c) => c.contentType === 'commodity' && c.slug === slug,
  );

/**
 * Countries whose full series is charted, and how many metric views get charts.
 *
 * Every metric view keeps its complete ranking table; charts are the expensive
 * part. With four datasets a commodity now carries a dozen views, and charting
 * five countries in each ran the page to 2.1 MB — mostly hydration payload for
 * SVG nobody scrolled to. The leading view of each dataset gets charts; the
 * rest are tables, and no row is dropped from either.
 */
const CHARTED = 3;
const CHARTED_VIEWS_PER_DATASET = 1;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { commodity } = await params;
  const c = commodityOf(commodity);
  const series = seriesForCommodity(commodity);
  if (!c || series.length === 0) return {};
  const copy = marketCopy(c.title, series);
  return buildMetadata({
    title: copy.title,
    description:
      productionComparison(commodity, series)?.description ?? copy.description,
    path: commodityMarketPath(commodity),
  });
}

export default async function CommodityMarketPage({ params }: Params) {
  const { commodity } = await params;
  const c = commodityOf(commodity);
  const series = seriesForCommodity(commodity);
  if (!c || series.length === 0) notFound();

  const byDataset = seriesByDataset(series);
  const comparison = productionComparison(commodity, series);
  const studySlug = Object.entries(HARVEST_STUDIES).find(([, v]) =>
    v.products.some(([id]) => id === commodity),
  )?.[0];
  const study = studySlug ? getComparison(studySlug) : undefined;
  const { title, description: baseDescription } = marketCopy(c.title, series);
  const description = comparison?.description ?? baseDescription;
  const summary = marketAnswer(commodity, c.title);

  return (
    <Container className="py-8 lg:py-10">
      <JsonLd
        data={webPageSchema({
          name: title,
          description,
          path: commodityMarketPath(commodity),
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Agricultural markets', path: MARKETS_HUB_PATH },
          { name: c.title, path: commodityMarketPath(commodity) },
        ])}
      />

      <nav aria-label="Breadcrumb" className="text-sm text-ink-500">
        <Link href={MARKETS_HUB_PATH} className="hover:underline">
          Agricultural markets
        </Link>
        <span aria-hidden="true"> / </span>
        <span>{c.title}</span>
      </nav>

      <h1 className="mt-2 font-serif text-3xl text-forest-900">{title}</h1>
      <p className="mt-2 max-w-2xl text-ink-700">
        Official statistical series for{' '}
        <Link
          href={contentUrlPath(c)}
          className="text-forest-800 hover:underline"
        >
          {c.title.toLowerCase()}
        </Link>
        . Every figure carries the status its source gives it, in the unit its
        source publishes.
      </p>

      {study && (
        <nav
          aria-label="Related harvest comparisons"
          className="mt-4 flex flex-wrap gap-4 text-sm font-medium text-forest-800 underline underline-offset-2"
        >
          <SiteLink href={comparisonPath(study)}>{study.title}</SiteLink>
          {commodity === 'soybeans' && (
            <SiteLink href={SOY_STUDY}>
              Brazil and US soybean harvests in 2024
            </SiteLink>
          )}
        </nav>
      )}
      {comparison && summary && (
        <nav
          aria-label="Production data"
          className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-forest-800 underline underline-offset-4"
        >
          <a href="#production-comparison">Five-year comparison and CSV</a>
          {commodity === 'rice-paddy' && (
            <a href="#rice-forms">Paddy production vs milled exports</a>
          )}
          <a href={'#' + summary.anchor}>
            Production in {summary.count} countries
          </a>
        </nav>
      )}
      {comparison && <ProductionComparisonPanel data={comparison} />}
      {summary && (
        <section
          className="mt-6 max-w-3xl border-l-4 border-olive-500 pl-4"
          aria-labelledby="market-summary"
        >
          <h2
            className="font-serif text-xl font-bold text-forest-950"
            id="market-summary"
          >
            {summary.heading}
          </h2>
          <p className="mt-2 leading-7 text-ink-800">
            {comparison
              ? 'Compare these figures with the ' +
                summary.count +
                ' countries in the ' +
                summary.year +
                ' FAOSTAT production table below.'
              : summary.answer}
          </p>
          <p className="mt-2 text-sm leading-6 text-ink-600">
            Coverage is limited to countries in the{' '}
            <a
              className="underline underline-offset-2"
              href={'#' + summary.anchor}
            >
              comparison table
            </a>
            . Other countries may have higher values.{' '}
            <a
              className="text-forest-800 underline underline-offset-2"
              href={summary.source}
            >
              FAOSTAT release {summary.release}
            </a>
            .{' '}
            <SiteLink
              href="/journal/data/observed-estimated-revised-and-forecast"
              className="text-forest-800 underline underline-offset-2"
            >
              How to read observed, estimated and revised figures
            </SiteLink>
          </p>
        </section>
      )}

      <RiceMeasures commodity={commodity} />
      <aside
        className="mt-6 rounded-lg border border-olive-200 bg-olive-50/60 p-4 text-sm text-ink-700"
        aria-label="Market data caveat"
      >
        {MARKET_CAVEAT}
        {byDataset.size > 1 ? ` ${CROSS_SOURCE_CAVEAT}` : ''}
      </aside>

      {[...byDataset.entries()].map(([datasetId, dsSeries]) => {
        const snap = marketSnapshot(datasetId);
        const dataset = getDataset(datasetId);
        // (metric, currency) pairs, not metrics: a price in local currency and
        // the same price in US dollars are two series, not one.
        const views = metricViewsFor(commodity, datasetId);
        return (
          <section key={datasetId} className="mt-10">
            <h2 className="font-serif text-xl text-forest-900">
              {dataset?.title ?? datasetId}
            </h2>
            {snap && (
              <p className="mt-1 text-sm text-ink-600">
                Release {snap.datasetVersion}, read {snap.retrievedAt}. Periods
                are{' '}
                {snap.periodBasis === 'marketing-year'
                  ? 'marketing years, which differ by commodity and country'
                  : 'calendar years'}
                .{' '}
                <a
                  href={snap.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-forest-700 hover:underline"
                >
                  Official source
                </a>
              </p>
            )}

            {views.map(({ metric, currency }, viewIndex) => {
              const ranked = rankedByLatest(
                commodity,
                metric,
                datasetId,
                currency,
              );
              if (!ranked.length) return null;
              const available = dsSeries.filter(
                (s) => s.metric === metric && s.currency === currency,
              ).length;
              // LCU represents different currencies. Do not rank their face values.
              if (currency === 'LCU')
                ranked.sort((a, b) =>
                  reportingArea(a.countryCode, datasetId).localeCompare(
                    reportingArea(b.countryCode, datasetId),
                    'en',
                  ),
                );
              const unit = ranked[0]!.observation.unit;
              const year = ranked[0]!.observation.period.year;
              const charted =
                currency === 'LCU' ? [] : ranked.slice(0, CHARTED);
              return (
                <div
                  id={[datasetId, metric, currency].filter(Boolean).join('-')}
                  key={`${metric}-${currency ?? ''}`}
                  className="mt-8 scroll-mt-24"
                >
                  <h3 className="font-medium text-ink-900">
                    {METRIC_LABEL[metric]}{' '}
                    <span className="text-sm font-normal text-ink-500">
                      {unit}
                      {currency ? ` · ${currency}` : ''}
                    </span>
                  </h3>
                  {metric === 'producerPrice' && (
                    <p className="mt-1 max-w-2xl text-sm text-ink-600">
                      A producer price is what farmers receive at the farm gate.
                      It is not a wholesale, retail or export price, and this
                      series is never converted into another currency.
                      {currency === 'LCU' &&
                        ' Local currencies differ. Rows are alphabetical because values cannot be compared directly across currencies.'}
                    </p>
                  )}

                  <div className="mt-3 overflow-x-auto">
                    <table className="w-full min-w-[28rem] border-collapse text-sm">
                      <caption className="mb-2 text-left text-xs uppercase tracking-wide text-ink-500">
                        {METRIC_LABEL[metric]} by country,{' '}
                        {snap?.periodBasis === 'marketing-year'
                          ? 'marketing year starting in '
                          : 'calendar year '}
                        {year} · {ranked.length} of {available} countries with
                        series in this dataset
                        {ranked.length < available &&
                          '. Countries without a value for this period are omitted.'}
                      </caption>
                      <thead>
                        <tr className="border-b border-ink-200 text-left text-xs uppercase tracking-wide text-ink-500">
                          <th scope="col" className="py-2 pr-4 font-medium">
                            Country
                          </th>
                          <th scope="col" className="py-2 pr-4 font-medium">
                            {unit}
                          </th>
                          <th scope="col" className="py-2 font-medium">
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {ranked.map(({ countryCode, observation }) => (
                          <tr
                            key={countryCode}
                            className="border-b border-ink-100"
                          >
                            <th
                              scope="row"
                              className="py-1.5 pr-4 font-normal text-ink-900"
                            >
                              {(() => {
                                // countryPath takes a profile SLUG, not an
                                // ISO3 code; a country with no profile is
                                // named in plain text rather than linked to a
                                // route that does not exist.
                                const profile = getProfileByCode(countryCode);
                                const name = reportingArea(
                                  countryCode,
                                  datasetId,
                                );
                                return profile ? (
                                  <Link
                                    href={countryPath(profile.slug)}
                                    className="text-forest-800 hover:underline"
                                  >
                                    {name}
                                  </Link>
                                ) : (
                                  name
                                );
                              })()}
                            </th>
                            <td className="py-1.5 pr-4 tabular-nums">
                              {observation.value.toLocaleString('en', {
                                maximumFractionDigits: 2,
                              })}
                            </td>
                            <td className="py-1.5 text-ink-600">
                              {observation.observationStatus}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {(viewIndex < CHARTED_VIEWS_PER_DATASET ? charted : []).map(
                    ({ countryCode }) => {
                      const s = dsSeries.find(
                        (x) =>
                          x.countryCode === countryCode &&
                          x.metric === metric &&
                          x.currency === currency,
                      );
                      if (!s || !latestObservation(s)) return null;
                      return (
                        <div key={s.id} className="mt-6">
                          <h4 className="text-sm font-medium text-ink-800">
                            {reportingArea(countryCode, datasetId)}
                          </h4>
                          <MarketSeriesChart series={s} />
                        </div>
                      );
                    },
                  )}
                </div>
              );
            })}
          </section>
        );
      })}
      <MarketCalendar market={commodity} />
      <RelatedTools path={MARKETS_HUB_PATH} />
    </Container>
  );
}
