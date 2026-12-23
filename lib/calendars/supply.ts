import type { HarvestRecord } from './explorer';
import { dates, calendarDate, dateRanges } from './overlap';
import { days, months } from './timeline';
export const supplyPath = '/global-crop-supply-calendar';
export const supplyTitle = 'Global Crop Supply Calendar';
export const supplyDescription =
  'Combine crop harvest seasons across countries. See covered days, overlaps and gaps by month, check local records and export the daily calendar as CSV.';
export type SupplyQuery = { crop: string; origins?: string[]; annual: boolean };
export const initialSupply: SupplyQuery = {
  crop: 'sunflower',
  origins: ['MLI', 'MMR', 'SWZ', 'MAR'],
  annual: false,
};
export function parseSupply(
  hash: string,
  choices: { crop: string }[],
): SupplyQuery | undefined {
  if (!hash || hash === '#') return initialSupply;
  const params = new URLSearchParams(hash.slice(1));
  const crop = params.get('crop'),
    origins = params.get('origins')?.split(','),
    annual = params.get('annual');
  if (
    !crop ||
    !choices.some((c) => c.crop === crop) ||
    (annual !== null && annual !== '1') ||
    (origins &&
      (origins.length > 6 ||
        new Set(origins).size !== origins.length ||
        origins.some((code) => !/^[A-Z]{3}$/.test(code))))
  )
    return;
  return { crop, origins, annual: annual === '1' };
}
export function supplyHash(q: SupplyQuery) {
  return (
    '#crop=' +
    q.crop +
    (q.origins?.length ? '&origins=' + q.origins.join(',') : '') +
    (q.annual ? '&annual=1' : '')
  );
}
export function supplyCalendar(rows: HarvestRecord[], q: SupplyQuery) {
  const groups = new Map<string, HarvestRecord[]>();
  for (const row of rows) {
    if (!groups.has(row.code)) groups.set(row.code, []);
    groups.get(row.code)!.push(row);
  }
  const options = [...groups]
    .map(([code, records]) => ({ code, name: records[0]!.country }))
    .sort((a, b) => a.name.localeCompare(b.name, 'en'));
  const invalid = q.origins?.some((code) => !groups.has(code));
  const codes =
    q.origins && !invalid ? q.origins : options.slice(0, 2).map((o) => o.code);
  const daily = Array.from({ length: 365 }, (): string[] => []);
  const countries = codes.map((code) => {
    const list = groups.get(code)!;
    // Local zones in a country may coincide. Count the origin once for each date.
    const active = new Set<number>();
    const entries = list.map((row) => {
      const range = dates(row.harvest);
      const status = !range
        ? 'Missing harvest'
        : range.size === 365 && !q.annual
          ? 'Full year excluded'
          : 'Included';
      if (status === 'Included') range?.forEach((day) => active.add(day));
      return { row, status };
    });
    active.forEach((day) => daily[day]!.push(code));
    return {
      code,
      name: list[0]!.country,
      entries,
      count: active.size,
      ranges: dateRanges(active),
    };
  });
  const entries = countries.flatMap((c) => c.entries);
  const uncovered = daily.flatMap((v, i) => (v.length ? [] : [i]));
  const shared = daily.flatMap((v, i) => (v.length > 1 ? [i] : []));
  let start = 0;
  const monthly = months.map((name, i) => {
    const length = days[i]!;
    const counts = daily.slice(start, start + length).map((row) => row.length);
    const covered = counts.filter(Boolean).length;
    const overlap = counts.filter((n) => n > 1).length;
    start += length;
    return { name, length, covered, overlap, gap: length - covered, counts };
  });
  const covered = 365 - uncovered.length;
  return {
    options,
    invalid,
    codes,
    daily,
    countries,
    entries,
    monthly,
    covered,
    shared: shared.length,
    overlap: dateRanges(shared),
    gaps: dateRanges(uncovered),
    excluded: entries.filter((e) => e.status === 'Full year excluded').length,
    missing: entries.filter((e) => e.status === 'Missing harvest').length,
  };
}
export function dailyCsv(
  q: SupplyQuery,
  result: ReturnType<typeof supplyCalendar>,
) {
  return (
    [
      'Crop,Date,Selected origins,Include full year,Harvest origins,ISO3 in harvest',
      ...result.daily.map((origins, i) =>
        [
          q.crop,
          calendarDate(i),
          result.codes.join(' '),
          q.annual ? 'yes' : 'no',
          origins.length,
          origins.join(' '),
        ].join(','),
      ),
    ].join('\r\n') + '\r\n'
  );
}
