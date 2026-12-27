import type { Job } from './planner';

// A year is the harvest year. Multiple crops can follow one another on a field.
export type SeasonRecord = {
  tracked?: true;
  id: string;
  field: string;
  year: number;
  slot: number;
  crop: string; // Empty means deliberate fallow, distinct from an unfilled slot
  status: 'planned' | 'recorded';
  sow: string;
  harvest: string;
  yieldTonnes: number | null;
  notes: string;
};
export function validSeason(
  s: SeasonRecord,
  validDate: (day: string) => boolean,
) {
  return (
    Number.isInteger(s.year) &&
    s.year >= 1000 &&
    s.year <= 9999 &&
    Number.isInteger(s.slot) &&
    s.slot >= 1 &&
    s.slot <= 12 &&
    ['planned', 'recorded'].includes(s.status) &&
    typeof s.notes === 'string' &&
    s.notes.length <= 1000 &&
    typeof s.sow === 'string' &&
    typeof s.harvest === 'string' &&
    (!s.sow || (validDate(s.sow) && Number(s.sow.slice(0, 4)) <= s.year)) &&
    (!s.harvest ||
      (validDate(s.harvest) && Number(s.harvest.slice(0, 4)) === s.year)) &&
    (!s.harvest || s.sow <= s.harvest) &&
    (s.yieldTonnes === null ||
      (s.status === 'recorded' &&
        Number.isFinite(s.yieldTonnes) &&
        s.yieldTonnes >= 0)) &&
    (s.crop !== '' || (!s.sow && !s.harvest && s.yieldTonnes === null))
  );
}
export function seasonOrder(a: SeasonRecord, b: SeasonRecord) {
  return a.year - b.year || a.slot - b.slot;
}
export function repeats(
  rows: SeasonRecord[],
  family: (crop: string) => string | undefined,
) {
  const result = new Map<string, string>();
  const last = new Map<string, SeasonRecord>();
  for (const row of [...rows].sort(seasonOrder)) {
    const prev = last.get(row.field);
    if (prev && row.crop && prev.crop && row.year - prev.year <= 1) {
      if (prev.crop === row.crop) result.set(row.id, 'Same crop');
      else if (family(row.crop) && family(row.crop) === family(prev.crop))
        result.set(row.id, 'Same family');
    }
    last.set(row.field, row);
  }
  return result;
}
export function missingDates(s: SeasonRecord, tasks: Job[]) {
  if (!s.crop || s.status !== 'planned') return [];
  return (['Sowing', 'Harvest'] as const).flatMap((kind) => {
    const day = kind === 'Sowing' ? s.sow : s.harvest;
    if (
      !day ||
      tasks.some((t) => t.field === s.field && t.day === day && t.kind === kind)
    )
      return [];
    return [{ day, kind }];
  });
}
