import type { SeasonalWindow } from '@/types/calendar';

// This module also runs in the browser. Keep the full calendar registry on the server.
export type SeasonRow = {
  id: string;
  crop?: string;
  country: string;
  code: string;
  place: string;
  season?: string;
  sow?: SeasonalWindow;
  harvest?: SeasonalWindow;
  agency: 'USDA NASS' | 'FAO';
  vintage: string;
};
export const months = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(
  ' ',
);
export const days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

// A month takes one column. Endpoints include the complete last day. Never
// convert this recurring month/day pair to a Date in the visitor's time zone.
export function spans(begin?: string, end?: string): [number, number][] {
  function position(value: string, inclusive: boolean) {
    const [name, day] = value.split(' '),
      index = months.indexOf(name ?? '');
    const length = days[index];
    if (
      !length ||
      !Number.isInteger(Number(day)) ||
      Number(day) < 1 ||
      Number(day) > length
    )
      return;
    return index + (Number(day) - (inclusive ? 0 : 1)) / length;
  }
  if (!begin || !end) return [];
  const left = position(begin, false),
    right = position(end, true);
  if (left === undefined || right === undefined) return [];
  return right > left
    ? [[left, right]]
    : [
        [left, 12],
        [0, right],
      ];
}

function csvCell(value?: string) {
  const text = value ?? '';
  return (
    '"' +
    (/^[\s]*[=+@-]/.test(text) ? "'" : '') +
    text.replaceAll('"', '""') +
    '"'
  );
}

export function seasonsCsv(
  crop: string,
  records: SeasonRow[],
  extra?: { headers: string[]; values: (index: number) => string[] },
) {
  const dates = (w?: SeasonalWindow) => [
    w?.begin,
    w?.end,
    w?.mostActiveStart,
    w?.mostActiveEnd,
  ];
  const headers = [
    'Crop',
    'Country',
    'ISO3',
    'State or zone',
    'Season',
    'Planting start',
    'Planting end',
    'Most active planting start',
    'Most active planting end',
    'Harvest start',
    'Harvest end',
    'Most active harvest start',
    'Most active harvest end',
    'Source',
    'Source date',
    'Record',
  ];
  return [
    [...headers, ...(extra?.headers ?? [])],
    ...records.map((r, i) => [
      r.crop ?? crop,
      r.country,
      r.code,
      r.place,
      r.season,
      ...dates(r.sow),
      ...dates(r.harvest),
      r.agency,
      r.vintage,
      'https://agricultureid.com/crop-calendars/' +
        (r.crop ?? crop) +
        '#' +
        r.id,
      ...(extra?.values(i) ?? []),
    ]),
  ]
    .map((row) => row.map(csvCell).join(','))
    .join('\r\n');
}
