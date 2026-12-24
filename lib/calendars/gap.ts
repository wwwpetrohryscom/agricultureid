import type { HarvestRecord } from './explorer';
import { dates, dateRanges } from './overlap';
import {
  parseSupply,
  supplyCalendar,
  supplyHash,
  type SupplyQuery,
} from './supply';
export const gapPath = '/global-crop-supply-gap-explorer';
export const gapTitle = 'Global Crop Supply Gap Explorer';
export const gapDescription =
  'Find countries that fill gaps between crop harvests. Compare added days, check exact dates and local sources, and download the results as CSV.';
export type GapQuery = SupplyQuery & { candidate?: string; interval?: number };
export const initialGap: GapQuery = {
  crop: 'cucumber',
  origins: ['CPV', 'TCD'],
  candidate: 'PAK',
  annual: false,
};
export function parseGap(
  hash: string,
  choices: { crop: string }[],
): GapQuery | undefined {
  if (!hash || hash === '#') return initialGap;
  const q = parseSupply(hash, choices);
  const params = new URLSearchParams(hash.slice(1));
  const candidate = params.get('candidate') ?? undefined,
    interval = params.get('gap');
  if (
    !q ||
    (candidate !== undefined &&
      (!/^[A-Z]{3}$/.test(candidate) || q.origins?.includes(candidate))) ||
    (interval !== null && !/^[1-9]\d{0,2}$/.test(interval))
  )
    return;
  return { ...q, candidate, interval: interval ? Number(interval) : undefined };
}
export function gapHash(q: GapQuery) {
  return (
    supplyHash(q) +
    (q.interval ? '&gap=' + q.interval : '') +
    (q.candidate ? '&candidate=' + q.candidate : '')
  );
}
// Keep the interval indexes in the same order as dateRanges. If a gap wraps,
// its December and January portions together form the first choice.
function openIntervals(daily: string[][]) {
  const ranges: number[][] = [];
  daily.forEach((v, i) => {
    if (v.length) return;
    if (!i || daily[i - 1]!.length) ranges.push([]);
    ranges.at(-1)!.push(i);
  });
  if (ranges.length > 1 && !daily[0]!.length && !daily.at(-1)!.length)
    ranges[0]!.push(...ranges.pop()!);
  return ranges;
}
export function compareGaps(rows: HarvestRecord[], q: GapQuery) {
  const base = supplyCalendar(rows, q);
  const intervals = openIntervals(base.daily);
  const interval =
    q.interval && intervals[q.interval - 1] ? q.interval : undefined;
  const target = new Set(interval ? intervals[interval - 1] : intervals.flat());
  const others = new Map<string, HarvestRecord[]>();
  for (const row of rows) {
    if (base.codes.includes(row.code)) continue;
    if (!others.has(row.code)) others.set(row.code, []);
    others.get(row.code)!.push(row);
  }
  const ranked = Array.from(others, ([code, records]) => {
    const active = new Set<number>();
    let missing = 0,
      excluded = 0;
    for (const r of records) {
      const days = dates(r.harvest);
      if (!days) missing++;
      else if (days.size === 365 && !q.annual) excluded++;
      else days.forEach((d) => active.add(d));
    }
    const extra = new Set([...active].filter((d) => !base.daily[d]!.length));
    const score = [...extra].filter((d) => target.has(d)).length;
    return {
      code,
      name: records[0]!.country,
      records,
      active,
      extra,
      score,
      missing,
      excluded,
    };
  }).sort(
    (a, b) =>
      b.score - a.score ||
      b.extra.size - a.extra.size ||
      Number(!a.active.size) - Number(!b.active.size) ||
      a.name.localeCompare(b.name, 'en'),
  );
  const requested = ranked.find((r) => r.code === q.candidate);
  const selected = requested ?? ranked[0];
  const added = dateRanges(selected?.extra ?? []);
  const remaining = dateRanges(
    intervals.flat().filter((d) => !selected?.extra.has(d)),
  );
  const total = base.covered + (selected?.extra.size ?? 0);
  return {
    ...base,
    interval,
    ranked,
    selected,
    target,
    added,
    remaining,
    total,
    invalid: !!(
      base.invalid ||
      (q.candidate && !requested) ||
      interval !== q.interval
    ),
  };
}
export function gapCsv(q: GapQuery, r: ReturnType<typeof compareGaps>) {
  const quote = (s: string) => '"' + s.replaceAll('"', '""') + '"';
  return (
    [
      'Crop,Starting origins,Include full year,Target interval,Target days,ISO3,Country,Known harvest days,Added in target,Added in year,Remaining in year,New dates across year,Missing records,Excluded records',
      ...r.ranked.map((a) =>
        [
          q.crop,
          r.codes.join(' '),
          q.annual ? 'yes' : 'no',
          quote(r.interval ? r.gaps[r.interval - 1]! : 'All gaps'),
          r.target.size,
          a.code,
          quote(a.name),
          a.active.size,
          a.active.size ? a.score : '',
          a.active.size ? a.extra.size : '',
          a.active.size ? 365 - r.covered - a.extra.size : '',
          quote(dateRanges(a.extra).join(' | ')),
          a.missing,
          a.excluded,
        ].join(','),
      ),
    ].join('\r\n') + '\r\n'
  );
}
