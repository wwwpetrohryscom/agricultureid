import type { MarketSeries } from '@/types/market';
import { countryName } from '@/lib/geo/registry';
import { rankedByLatest } from './registry';
import {
  FAOSTAT_PRODUCTION_DATASET_ID,
  FAOSTAT_TRADE_CL_DATASET_ID,
  marketSnapshot,
} from './snapshot';

export const MARKET_PAGE_UPDATED = '2026-12-22';

// A subject only belongs in the title or snippet if this commodity has data for it.
export function marketCopy(name: string, series: MarketSeries[]) {
  const metrics = new Set(series.map((s) => s.metric));
  const subjects: string[] = [];
  if (metrics.has('productionQuantity')) subjects.push('production');
  if (metrics.has('importsQuantity') || metrics.has('exportsQuantity'))
    subjects.push('trade');
  if (metrics.has('producerPrice')) subjects.push('producer prices');
  if (subjects.length === 1 && metrics.has('endingStocks'))
    subjects.push('stocks');
  const label = new Intl.ListFormat('en-GB').format(subjects) || 'statistics';
  const countries = new Set(series.map((s) => s.countryCode)).size;
  return {
    title:
      name +
      ' ' +
      label.replace('producer prices', 'prices') +
      (subjects.length < 3 ? ' by country' : ''),
    description:
      'Explore ' +
      label +
      ' for ' +
      name.toLowerCase() +
      ' across ' +
      countries +
      ' countries. See the year, unit, source and status of each observation.',
  };
}

export function reportingArea(code: string, dataset: string) {
  // The QCL snapshot uses M49 156, not FAOSTAT's China aggregate.
  if (code === 'CHN' && dataset === FAOSTAT_PRODUCTION_DATASET_ID)
    return 'China (mainland)';
  return countryName(code) ?? code;
}

// Keep the answer on the same basis as the visible table. A short list of
// reporters (e.g. brown rice) cannot support a claim about a world leader.
export function marketAnswer(slug: string, name: string) {
  for (const [dataset, metric, topic] of [
    [FAOSTAT_PRODUCTION_DATASET_ID, 'productionQuantity', 'production'],
    [FAOSTAT_TRADE_CL_DATASET_ID, 'exportsQuantity', 'exports'],
  ] as const) {
    const rows = rankedByLatest(slug, metric, dataset);
    const snapshot = marketSnapshot(dataset);
    const first = rows[0],
      second = rows[1];
    if (
      !snapshot ||
      !first ||
      !second ||
      snapshot.periodBasis !== 'calendar-year' ||
      first.observation.unit !== 't' ||
      first.observation.value <= 0 ||
      first.observation.value === second.observation.value ||
      [first, second].some((r) =>
        ['unknown', 'forecast'].includes(r.observation.observationStatus),
      )
    )
      continue;
    const year = first.observation.period.year;
    const describe = ({ countryCode, observation }: typeof first) =>
      reportingArea(countryCode, dataset) +
      ' (' +
      observation.value.toLocaleString('en', { maximumFractionDigits: 2 }) +
      ' tonnes, ' +
      observation.observationStatus +
      ')';
    return {
      heading: name + ' ' + topic + ' in ' + year,
      answer:
        'The two highest ' +
        name.toLowerCase() +
        ' ' +
        topic +
        ' figures among the ' +
        rows.length +
        ' countries in this ' +
        year +
        ' FAOSTAT table came from ' +
        describe(first) +
        ' and ' +
        describe(second) +
        '.',
      anchor: dataset + '-' + metric,
      source: snapshot.sourceUrl,
      release: snapshot.datasetVersion,
      year,
      count: rows.length,
      dataset,
      metric,
    };
  }
}
