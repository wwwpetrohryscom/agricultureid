import { getSnapshot, timeSeries } from './snapshots';
import { CEREAL_YIELD } from '@/lib/comparison/yields';
import type { CountryAgricultureProfile } from '@/types/geo';

export const HARVEST_REVIEWED = '2026-12-23';
const PRODUCTION = 'AG.PRD.CREL.MT';
export function cerealHarvest(iso: string) {
  const output = getSnapshot(PRODUCTION),
    perHa = getSnapshot(CEREAL_YIELD);
  if (
    !output ||
    !perHa ||
    output.datasetVersion !== perHa.datasetVersion ||
    output.retrievedAt !== perHa.retrievedAt
  )
    return null;
  const yields = new Map(
    timeSeries(CEREAL_YIELD, iso).map((r) => [r.year, r.value]),
  );
  const rows = timeSeries(PRODUCTION, iso).flatMap((r) => {
    const kg = yields.get(r.year);
    if (
      kg == null ||
      !Number.isFinite(kg) ||
      kg <= 0 ||
      !Number.isFinite(r.value) ||
      r.value <= 0
    )
      return [];
    return [{ year: r.year, tonnes: r.value, kg }];
  });
  const last = rows.at(-1);
  if (!last) return null;
  const annual = rows.filter((r) => r.year >= last.year - 4);
  const previous = annual.find((r) => r.year === last.year - 1);
  return {
    last,
    previous,
    annual,
    version: output.datasetVersion,
    retrievedAt: output.retrievedAt,
  };
}
export function harvestDescription(profile: CountryAgricultureProfile) {
  const series = cerealHarvest(profile.countryCode);
  if (!series) return profile.overview.slice(0, 160);
  const { last } = series;
  return (
    profile.name +
    ' in ' +
    last.year +
    ' recorded ' +
    last.tonnes.toLocaleString('en', { maximumFractionDigits: 2 }) +
    ' tonnes of cereals at ' +
    last.kg.toLocaleString('en', { maximumFractionDigits: 1 }) +
    ' kg/ha. Compare annual harvests, crops and farming systems.'
  );
}
