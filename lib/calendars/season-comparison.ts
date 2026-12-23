import { countryName } from '@/lib/geo/registry';
import { usableCalendars } from './registry';
import { type SeasonRow } from './timeline';
import type { SeasonStudy } from './season-studies';

const byId = new Map(usableCalendars().map((r) => [r.id, r]));
export function studyRows(study: SeasonStudy) {
  return study.records.map((id) => {
    const r = byId.get(id);
    if (!r || !r.sourceReferences.includes('fao-crop-calendar'))
      throw new Error('Missing FAO record ' + id);
    const row: SeasonRow = {
      id,
      country: countryName(r.countryCode),
      code: r.countryCode,
      place: r.jurisdictionName,
      season: r.seasonType,
      sow: r.sowingWindow,
      harvest: r.harvestWindow,
      vintage: r.lastVerifiedAt,
      agency: 'FAO',
    };
    const crop = r.cropRef.replaceAll('-', ' ');
    const name = crop.charAt(0).toUpperCase() + crop.slice(1);
    const season = row.season?.match(/season \d+$/i)?.[0];
    return {
      ...row,
      crop: r.cropRef,
      name,
      label: [name, season].filter(Boolean).join(' · '),
    };
  });
}

export { sharedDates } from './overlap';
