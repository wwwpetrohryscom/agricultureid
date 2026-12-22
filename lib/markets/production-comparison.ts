import type { MarketSeries } from '@/types/market';
import { FAOSTAT_PRODUCTION_DATASET_ID, marketSnapshot } from './snapshot';

const pairs = new Map([
  [
    'rice-paddy',
    {
      crop: 'paddy rice',
      left: 'IND',
      right: 'CHN',
      a: 'India',
      b: 'Mainland China',
      question:
        'How much paddy rice did India and mainland China produce in 2024?',
    },
  ],
  [
    'wheat-grain',
    {
      crop: 'wheat',
      left: 'CHN',
      right: 'IND',
      a: 'Mainland China',
      b: 'India',
      question: 'How much wheat did mainland China and India produce in 2024?',
    },
  ],
  [
    'maize-grain',
    {
      crop: 'maize',
      left: 'USA',
      right: 'CHN',
      a: 'United States',
      b: 'Mainland China',
      question:
        'How did US and mainland Chinese maize production compare in 2024?',
    },
  ],
]);

export const tonnes = (value: number) =>
  value.toLocaleString('en', { maximumFractionDigits: 2 });
const difference = (a: number, b: number) => Math.round((a - b) * 100) / 100;
const change = (current: number, base: number) =>
  (current / base - 1).toLocaleString('en', {
    style: 'percent',
    signDisplay: 'exceptZero',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

// These questions are tied to the 2024 harvest. Do not silently roll them
// forward or substitute trade, forecasts, marketing years or missing values.
export function productionComparison(slug: string, series: MarketSeries[]) {
  const pair = pairs.get(slug);
  if (!pair) return;
  const dataset = FAOSTAT_PRODUCTION_DATASET_ID;
  const snapshot = marketSnapshot(dataset);
  if (!snapshot) return;
  const select = (code: string) =>
    series.find(
      (s) =>
        s.commodityRef === slug &&
        s.countryCode === code &&
        s.metric === 'productionQuantity' &&
        s.sourceDatasetId === dataset &&
        s.sourceSnapshotId === snapshot.snapshotId &&
        s.unit === 't' &&
        s.basis === 'calendar-year' &&
        s.frequency === 'annual',
    );
  const first = select(pair.left);
  const second = select(pair.right);
  if (!first || !second) return;
  function observed(s: MarketSeries, year: number) {
    const o = s.observations.find((row) => row.period.year === year);
    if (
      o &&
      o.observationStatus === 'observed' &&
      o.period.basis === 'calendar-year' &&
      o.unit === 't' &&
      Number.isFinite(o.value) &&
      o.value > 0
    )
      return o.value;
  }
  const rows = [];
  for (let year = 2020; year <= 2024; year++) {
    const a = observed(first, year),
      b = observed(second, year);
    if (a === undefined || b === undefined) return;
    rows.push({ year, a, b, gap: difference(a, b) });
  }
  const last = rows[4]!,
    prev = rows[3]!;
  const { crop, a, b } = pair;
  const prose = (name: string) =>
    name === 'United States'
      ? 'the United States'
      : name === 'Mainland China'
        ? 'mainland China'
        : name;
  const more = prose(last.gap > 0 ? a : b);
  const gap =
    last.gap === 0
      ? 'The totals were equal.'
      : more.charAt(0).toUpperCase() +
        more.slice(1) +
        ' produced ' +
        tonnes(Math.abs(last.gap)) +
        ' tonnes more.';
  const description =
    slug === 'rice-paddy'
      ? 'Compare paddy rice production in India and mainland China from 2020 to 2024. Download FAOSTAT data and see how milled rice exports differ.'
      : 'Compare ' +
        crop +
        ' production in ' +
        prose(a) +
        ' and ' +
        prose(b) +
        ' from 2020 to 2024. See FAOSTAT tonnes, changes since 2023 and the annual gap.';
  return {
    ...pair,
    rows,
    description,
    answer:
      'In 2024, ' +
      prose(a) +
      ' produced ' +
      tonnes(last.a) +
      ' tonnes of ' +
      crop +
      ' and ' +
      prose(b) +
      ' produced ' +
      tonnes(last.b) +
      ' tonnes. ' +
      gap,
    changeA: change(last.a, prev.a),
    changeB: change(last.b, prev.b),
    release: snapshot.datasetVersion,
    source: snapshot.sourceUrl,
    license: snapshot.license,
    licenseUrl: snapshot.licenseUrl,
  };
}

export type ProductionComparison = NonNullable<
  ReturnType<typeof productionComparison>
>;

// The small data file travels with the HTML and works offline without JS.
export function comparisonCsv(pair: ProductionComparison) {
  const columns = [
    'crop',
    'calendar_year',
    pair.a + ' (t)',
    pair.b + ' (t)',
    'first minus second (t)',
    'status',
    'source',
    'release',
    'licence',
    'source_url',
  ];
  return (
    [
      columns,
      ...pair.rows.map((row) => [
        pair.crop,
        row.year,
        row.a,
        row.b,
        row.gap,
        'observed',
        'FAO FAOSTAT QCL',
        pair.release,
        pair.license,
        pair.source,
      ]),
    ]
      .map((line) =>
        line.map((v) => '"' + String(v).replaceAll('"', '""') + '"').join(','),
      )
      .join('\r\n') + '\r\n'
  );
}
