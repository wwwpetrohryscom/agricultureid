import Link from 'next/link';
import { tonnes } from '@/lib/markets/production-comparison';
import {
  FAOSTAT_TRADE_CL_DATASET_ID,
  FAOSTAT_PRODUCTION_DATASET_ID,
  marketSnapshot,
} from '@/lib/markets/snapshot';
import {
  commodityMarketPath,
  rankedByLatest,
  seriesFor,
} from '@/lib/markets/registry';
import { requireSource } from '@/lib/sources/registry';
import { ExternalLink } from '@/components/ui/ExternalLink';

const forms = [
  [
    'rice-paddy',
    'Paddy rice',
    'The husk is still attached. Use the production series to compare harvests.',
  ],
  [
    'brown-rice',
    'Brown rice',
    'Removing the husk leaves the bran layer. The trade table reports this husked form separately.',
  ],
  [
    'milled-rice',
    'Milled rice',
    'Milling removes some or all of the bran. Use this trade series for shipments of milled grain.',
  ],
] as const;

// The export table uses the last common year for its reporters. Keep
// both figures on that year, with separate sources, units and definitions.
function IndiaRiceExample() {
  const trade = marketSnapshot(FAOSTAT_TRADE_CL_DATASET_ID);
  const production = marketSnapshot(FAOSTAT_PRODUCTION_DATASET_ID);
  const shipped = rankedByLatest(
    'milled-rice',
    'exportsQuantity',
    FAOSTAT_TRADE_CL_DATASET_ID,
  ).find((r) => r.countryCode === 'IND')?.observation;
  if (!trade || !production || !shipped) return null;
  const year = shipped.period.year;
  const grown = seriesFor('rice-paddy', 'IND')
    .find(
      (s) =>
        s.metric === 'productionQuantity' &&
        s.sourceDatasetId === FAOSTAT_PRODUCTION_DATASET_ID,
    )
    ?.observations.find((o) => o.period.year === year);
  if (
    !grown ||
    [grown, shipped].some(
      (o) =>
        o.period.basis !== 'calendar-year' ||
        o.unit !== 't' ||
        o.observationStatus !== 'observed' ||
        !Number.isFinite(o.value) ||
        o.value <= 0,
    )
  )
    return null;
  return (
    <div className="mt-4 max-w-3xl rounded-card border border-olive-200 bg-olive-50/60 p-4 sm:p-5">
      <h3 className="font-serif text-lg font-bold text-forest-950">
        Can we calculate India’s export share from the {year} figures?
      </h3>
      <p className="mt-2 leading-7 text-ink-800">
        India produced{' '}
        <strong>{tonnes(grown.value)} tonnes of paddy rice</strong> in {year}.
        Its recorded exports of{' '}
        <strong>milled rice were {tonnes(shipped.value)} tonnes</strong> in the
        same calendar year.
      </p>
      <p className="mt-2 text-sm leading-6 text-ink-700">
        A harvest share would require both quantities on the same milling basis
        and a way to trace shipments to that harvest. Stocks carried over from
        earlier seasons can also enter exports. These two observations alone
        cannot establish that share.
      </p>
      <p className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-forest-800">
        <ExternalLink
          href={production.sourceUrl}
          className="underline underline-offset-2"
        >
          FAOSTAT production · {production.datasetVersion}
        </ExternalLink>
        <ExternalLink
          href={trade.sourceUrl}
          className="underline underline-offset-2"
        >
          FAOSTAT trade · {trade.datasetVersion}
        </ExternalLink>
      </p>
    </div>
  );
}

export function RiceMeasures({ commodity }: { commodity: string }) {
  if (!forms.some(([slug]) => slug === commodity)) return null;
  return (
    <section aria-labelledby="rice-forms" className="mt-8">
      <h2
        id="rice-forms"
        className="scroll-mt-24 font-serif text-xl font-bold text-forest-950"
      >
        How do paddy, brown and milled rice figures differ?
      </h2>
      <p className="mt-2 max-w-3xl leading-7 text-ink-700">
        Production measures the crop harvested. Exports measure shipments across
        borders. A tonne of paddy includes husks, so the same lot weighs less
        after processing. Dividing milled rice exports by paddy production mixes
        two processing stages and cannot tell you the share of the harvest
        exported.
      </p>
      {commodity === 'rice-paddy' && <IndiaRiceExample />}
      <dl className="mt-4 grid gap-3 md:grid-cols-3">
        {forms.map(([slug, name, description]) => (
          <div
            key={slug}
            className={
              'rounded-card border p-4 ' +
              (commodity === slug
                ? 'border-olive-300 bg-olive-50/60'
                : 'border-ink-200')
            }
          >
            <dt className="font-semibold text-forest-900">
              {slug === commodity ? (
                <>
                  {name}{' '}
                  <span className="text-xs font-normal text-ink-600">
                    · This page
                  </span>
                </>
              ) : (
                <Link
                  href={commodityMarketPath(slug)}
                  className="underline underline-offset-2"
                >
                  {name} →
                </Link>
              )}
            </dt>
            <dd className="mt-2 text-sm leading-6 text-ink-700">
              {description}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-sm text-forest-800">
        <ExternalLink
          href={requireSource('fao-rice-grain-forms').url}
          className="underline underline-offset-2"
        >
          FAO guide to rice grain structure and milling
        </ExternalLink>
      </p>
    </section>
  );
}
