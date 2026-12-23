import { fullYear, type HarvestRecord } from './explorer';
import { months, spans } from './timeline';
export const matrixPath = '/global-crop-seasonality-matrix';
export const matrixTitle = 'Global Crop Seasonality Matrix';
export const matrixDescription =
  'Explore planting and harvest by month for one crop across countries or many crops in one country. Open the local dates behind each count and export a CSV.';
export type Dimension = 'crop' | 'country';
export type Operation = 'sow' | 'harvest';
export type Selection = {
  by: Dimension;
  key: string;
  op: Operation;
  seasonal: boolean;
};
export const initialMatrix: Selection = {
  by: 'crop',
  key: 'cotton',
  op: 'harvest',
  seasonal: false,
};
export function matrixHash(s: Selection) {
  const params = new URLSearchParams({ [s.by]: s.key });
  if (s.op === 'sow') params.set('activity', 'planting');
  if (s.seasonal) params.set('seasonal', '1');
  return '#' + params.toString();
}
export type MatrixRow = {
  name: string;
  code: string;
  crop: string;
  country: string;
  total: number;
  missing: number;
  annual: number;
  cells: HarvestRecord[][];
};
export function buildMatrix(
  records: HarvestRecord[],
  { by, op, seasonal }: Selection,
) {
  const groups = new Map<string, MatrixRow>();
  for (const record of records) {
    const key = by === 'crop' ? record.code : record.crop;
    let row = groups.get(key);
    if (!row) {
      row = {
        name: by === 'crop' ? record.country : record.name,
        code: record.code,
        country: record.country,
        crop: record.crop,
        total: 0,
        missing: 0,
        annual: 0,
        cells: months.map(() => []),
      };
      groups.set(key, row);
    }
    row.total++;
    const w = record[op],
      intervals = spans(w?.begin, w?.end);
    if (!intervals.length) {
      row.missing++;
      continue;
    }
    if (fullYear(w)) {
      row.annual++;
      if (seasonal) continue;
    }
    // A range wrapping inside one month can touch that month twice.
    row.cells.forEach((cell, i) => {
      if (intervals.some(([a, b]) => a < i + 1 && b > i)) cell.push(record);
    });
  }
  return Array.from(groups.values()).sort((a, b) =>
    a.name.localeCompare(b.name, 'en'),
  );
}
export const included = (r: MatrixRow, seasonal: boolean) =>
  r.total - r.missing - (seasonal ? r.annual : 0);
export function matrixCsv(rows: MatrixRow[], s: Selection) {
  const quote = (v: string | number) =>
    '"' + String(v).replaceAll('"', '""') + '"';
  const header = [
    'Crop',
    'Country',
    'ISO3',
    'Activity',
    'Full years included',
    'Records',
    'Missing dates',
    'Full year',
    'Used',
    ...months,
    'Source calendar',
  ];
  return [
    header,
    ...rows.map((r) => {
      const count = included(r, s.seasonal);
      return [
        r.crop,
        r.country,
        r.code,
        s.op === 'sow' ? 'Planting' : 'Harvest',
        s.seasonal ? 'No' : 'Yes',
        r.total,
        r.missing,
        r.annual,
        count,
        ...r.cells.map((c) =>
          count ? c.length : r.total === r.missing ? 'Unknown' : 'Excluded',
        ),
        'https://agricultureid.com/crop-calendars/' + r.crop,
      ];
    }),
  ]
    .map((row) => row.map(quote).join(','))
    .join('\r\n');
}
