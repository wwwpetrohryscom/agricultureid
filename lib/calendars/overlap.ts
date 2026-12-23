import type { SeasonalWindow } from '@/types/calendar';
import { spans, months, days } from './timeline';
// Count recurring calendar dates, independently of year and browser time zone.
// Use the same non-leap month lengths and endpoint conventions as the bars.
export function dates(w?: SeasonalWindow) {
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
export const seasonExplorerPath = '/crop-season-comparison-explorer';
export const comparisonTitle = 'Crop Season Comparison Explorer';
export const comparisonDescription =
  'Compare planting and harvest dates for the same crop in two countries or zones. See exact overlaps, inspect local records and download a side-by-side CSV.';

export function calendarDate(n: number) {
  for (let m = 0; m < days.length; m++) {
    if (n < days[m]!) return months[m] + ' ' + (n + 1);
    n -= days[m]!;
  }
  throw new RangeError('Outside the calendar year');
}
// An intersection can have two separate pieces. Join December to January
// only if both endpoints are actually present.
export function overlapRanges(a?: SeasonalWindow, b?: SeasonalWindow) {
  const left = dates(a),
    right = dates(b);
  if (!left || !right) return;
  return dateRanges([...left].filter((n) => right.has(n)));
}
// Days are zero-based. Present the winter interval as one continuous range.
export function dateRanges(active: Iterable<number>) {
  const ranges: { first: number; last: number }[] = [];
  for (const n of [...new Set(active)].sort((a, b) => a - b)) {
    const r = ranges.at(-1);
    if (r && r.last === n - 1) r.last = n;
    else ranges.push({ first: n, last: n });
  }
  if (
    ranges.length > 1 &&
    ranges[0]?.first === 0 &&
    ranges.at(-1)?.last === 364
  ) {
    ranges[0]!.first = ranges.pop()!.first;
  }
  return ranges.map(({ first, last }) =>
    first === last
      ? calendarDate(first)
      : calendarDate(first) + ' – ' + calendarDate(last),
  );
}
