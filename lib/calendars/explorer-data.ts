import { usableCalendars } from './registry';
import { countryName } from '@/lib/geo/registry';
import { PUBLISHED_CONTENT } from '@/lib/content/registry';
import type { HarvestRecord } from './explorer';
import type { CropCalendarEntry } from '@/types/calendar';

const labels = new Map(
  PUBLISHED_CONTENT.filter((c) => c.contentType === 'crop').map((c) => [
    c.slug,
    c.title,
  ]),
);
export function calendarRecord(e: CropCalendarEntry): HarvestRecord {
  const usda = e.sourceReferences.includes('usda-usual-planting-dates');
  const name = labels.get(e.cropRef);
  if (!name) throw new Error('Missing calendar label ' + e.cropRef);
  return {
    id: e.id,
    crop: e.cropRef,
    name,
    country: countryName(e.countryCode),
    code: e.countryCode,
    place: e.jurisdictionName,
    season: e.seasonType,
    sow: e.sowingWindow,
    harvest: e.harvestWindow,
    agency: usda ? 'USDA NASS' : 'FAO',
    vintage: usda ? 'October 2010' : e.lastVerifiedAt,
  };
}
const entries = usableCalendars();
export const explorerCountries = Array.from(
  new Set(entries.map((e) => e.countryCode)),
  (code) => ({ code, name: countryName(code) }),
).sort((a, b) => a.name.localeCompare(b.name, 'en'));

export function countryRecords(code: string) {
  return entries
    .filter((r) => r.countryCode === code)
    .map(calendarRecord)
    .sort(
      (a, b) =>
        a.name.localeCompare(b.name, 'en') ||
        a.place.localeCompare(b.place, 'en', { numeric: true }) ||
        a.id.localeCompare(b.id, 'en'),
    );
}

const perCrop = new Map<string, CropCalendarEntry[]>();
for (const row of entries) {
  const group = perCrop.get(row.cropRef) ?? [];
  group.push(row);
  perCrop.set(row.cropRef, group);
}
export const comparisonCrops = Array.from(perCrop, ([crop, rows]) => ({
  crop,
  name: labels.get(crop)!,
  countries: new Set(rows.map((r) => r.countryCode)).size,
  records: rows.length,
})).sort((a, b) => a.name.localeCompare(b.name, 'en'));
export function cropRecords(crop: string) {
  return (perCrop.get(crop) ?? [])
    .map(calendarRecord)
    .sort(
      (a, b) =>
        a.country.localeCompare(b.country, 'en') ||
        a.place.localeCompare(b.place, 'en', { numeric: true }) ||
        a.id.localeCompare(b.id, 'en'),
    );
}
