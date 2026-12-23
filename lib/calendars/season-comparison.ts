import type { SeasonalWindow } from '@/types/calendar';
import { countryName } from '@/lib/geo/registry';
import { usableCalendars } from './registry';
import { spans, months, days, type SeasonRow } from './timeline';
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

// Count recurring calendar dates, independently of year and browser time zone.
// Use the same non-leap month lengths and endpoint conventions as the bars.
function dates(w?: SeasonalWindow) {
  const parts = spans(w?.begin, w?.end);
  if (!parts.length) return;
  const active = new Set<number>();
  let n = 0;
  months.forEach((_, month) => {
    const length = days[month]!;
    for (let d = 0; d < length; d++) {
      const midpoint = month + (d + 0.5) / length;
      if (parts.some(([a, b]) => a <= midpoint && midpoint < b)) active.add(n);
      n++;
    }
  });
  return active;
}
export function sharedDates(a?: SeasonalWindow, b?: SeasonalWindow) {
  const left = dates(a),
    right = dates(b);
  if (!left || !right) return;
  return {
    count: [...left].filter((n) => right.has(n)).length,
    annual: left.size === 365 || right.size === 365,
  };
}
