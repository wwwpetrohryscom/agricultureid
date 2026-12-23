import { fullYear, type HarvestRecord } from './explorer';
import { overlapRanges, sharedDates } from './overlap';
import { days, months, seasonsCsv } from './timeline';

export const availabilityPath = '/global-harvest-availability-explorer';
export const availabilityTitle = 'Global Harvest Availability Explorer';
export const availabilityDescription =
  'Find countries and growing zones where a crop is usually harvested on your dates. Check days covered by each season and download matching records.';

export type RequestWindow = {
  crop: string;
  from: string;
  to: string;
  full: boolean;
  seasonal: boolean;
};
export const initialWindow: RequestWindow = {
  crop: 'wheat',
  from: '07-24',
  to: '07-30',
  full: false,
  seasonal: false,
};

const two = (n: number) => String(n).padStart(2, '0');
export function monthDay(month: number, day: number) {
  return two(month) + '-' + two(Math.min(day, days[month - 1]!));
}
export function dateLabel(s: string) {
  const [m, d] = s.split('-');
  return months[Number(m) - 1] + ' ' + d;
}
function valid(value: string) {
  const m = Number(value.slice(0, 2)),
    d = Number(value.slice(3));
  return /^\d{2}-\d{2}$/.test(value) && d > 0 && d <= days[m - 1]!;
}
export function parseWindow(
  hash: string,
  choices: { crop: string }[],
): RequestWindow | undefined {
  if (!hash) return initialWindow;
  const params = new URLSearchParams(hash.replace(/^#/, ''));
  const crop = params.get('crop') ?? initialWindow.crop;
  const from = params.get('from') ?? initialWindow.from;
  const to = params.get('to') ?? initialWindow.to;
  if (
    !choices.some((c) => c.crop === crop) ||
    !valid(from) ||
    !valid(to) ||
    params.has('from') !== params.has('to') ||
    ['full', 'seasonal'].some(
      (k) => params.has(k) && !['1', '0'].includes(params.get(k)!),
    )
  )
    return;
  return {
    crop,
    from,
    to,
    full: params.get('full') === '1',
    seasonal: params.get('seasonal') === '1',
  };
}
export function windowHash(q: RequestWindow) {
  const p = new URLSearchParams({ crop: q.crop, from: q.from, to: q.to });
  if (q.full) p.set('full', '1');
  if (q.seasonal) p.set('seasonal', '1');
  return '#' + p.toString();
}
type Match = {
  record: HarvestRecord;
  covered: number;
  annual: boolean;
  ranges: string;
};
export function availability(rows: HarvestRecord[], q: RequestWindow) {
  const period = { begin: dateLabel(q.from), end: dateLabel(q.to) };
  const length = sharedDates(period, period)!.count;
  const countries = new Map<string, Match[]>();
  let missing = 0,
    annual = 0;
  for (const record of rows) {
    const overlap = sharedDates(period, record.harvest);
    if (!overlap) {
      missing++;
      continue;
    }
    const all = fullYear(record.harvest);
    if (all) annual++;
    if (
      (q.seasonal && all) ||
      !overlap.count ||
      (q.full && overlap.count !== length)
    )
      continue;
    const matches = countries.get(record.code) ?? [];
    matches.push({
      record,
      covered: overlap.count,
      annual: all,
      ranges: overlapRanges(period, record.harvest)!.join(' and '),
    });
    countries.set(record.code, matches);
  }
  // Rank by one local record. Adjacent periods in two zones cannot establish a full match.
  const groups = Array.from(countries, ([code, matches]) => {
    matches.sort(
      (a, b) => b.covered - a.covered || Number(a.annual) - Number(b.annual),
    );
    return {
      code,
      name: matches[0]!.record.country,
      best: matches[0]!.covered,
      matches,
    };
  }).sort((a, b) => b.best - a.best || a.name.localeCompare(b.name, 'en'));
  return {
    groups,
    length,
    missing,
    annual,
    period,
    matches: groups.flatMap((g) => g.matches),
  };
}
export function availabilityCsv(
  q: RequestWindow,
  result: ReturnType<typeof availability>,
) {
  return seasonsCsv(
    q.crop,
    result.matches.map((m) => m.record),
    {
      headers: [
        'Requested start',
        'Requested end',
        'Requested days',
        'Matched days',
        'Matching dates',
        'Full-year harvest',
        'Coverage filter',
        'Full-year filter',
      ],
      values: (i) => {
        const m = result.matches[i]!;
        return [
          result.period.begin,
          result.period.end,
          String(result.length),
          String(m.covered),
          m.ranges,
          m.annual ? 'Yes' : 'No',
          q.full ? 'Full' : 'Any',
          q.seasonal ? 'Excluded' : 'Included',
        ];
      },
    },
  );
}
