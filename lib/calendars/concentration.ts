import type { HarvestRecord } from './explorer';
import {
  supplyCalendar,
  supplyHash,
  parseSupply,
  type SupplyQuery,
} from './supply';
import { calendarDate, dateRanges } from './overlap';

export const concentrationPath = '/global-crop-supply-concentration-explorer';
export const concentrationTitle = 'Global Crop Supply Concentration Explorer';
export const concentrationDescription =
  'Compare country shares of harvest dates, find days covered by one country alone and see how losing an origin changes coverage and concentration by month.';
export type ConcentrationQuery = SupplyQuery & { focus?: string };
export const initialConcentration: ConcentrationQuery = {
  crop: 'cucumber',
  origins: ['CPV', 'PAK', 'TCD', 'TUN'],
  annual: false,
};

export function parseConcentration(
  hash: string,
  choices: { crop: string }[],
): ConcentrationQuery | undefined {
  if (!hash || hash === '#') return initialConcentration;
  const q = parseSupply(hash, choices);
  if (!q) return;
  const p = new URLSearchParams(hash.slice(1)),
    focus = p.get('focus') ?? undefined;
  if (
    [...p.keys()].some(
      (k) =>
        !['crop', 'origins', 'annual', 'focus'].includes(k) ||
        p.getAll(k).length !== 1,
    ) ||
    (focus !== undefined && !q.origins?.includes(focus))
  )
    return;
  return { ...q, focus };
}
export function concentrationHash(q: ConcentrationQuery) {
  return supplyHash(q) + (q.focus ? '&focus=' + q.focus : '');
}

// 60 is divisible by every possible number of active countries (1 to 6).
// Count in integer units until computing percentages and the final index.
const unitsPerDate = 60;
function allocate(daily: string[][], codes: string[]) {
  const items = codes.map((code) => ({ code, units: 0, only: [] as number[] }));
  let covered = 0,
    single = 0;
  daily.forEach((list, i) => {
    if (!list.length) return;
    covered++;
    if (list.length === 1) single++;
    for (const item of items)
      if (list.includes(item.code)) {
        item.units += unitsPerDate / list.length;
        if (list.length === 1) item.only.push(i);
      }
  });
  const total = covered * unitsPerDate;
  const score = covered
    ? Math.round(
        (items.reduce((sum, c) => sum + c.units ** 2, 0) * 10000) / total ** 2,
      )
    : null;
  const shares = items
    .map((c) => ({
      ...c,
      weighted: c.units / unitsPerDate,
      share: covered ? (100 * c.units) / total : null,
    }))
    .sort((a, b) => b.units - a.units || a.code.localeCompare(b.code, 'en'));
  return { covered, single, shares, score };
}
export function concentrate(rows: HarvestRecord[], q: ConcentrationQuery) {
  const origins =
    q.origins ??
    [...new Map(rows.map((r) => [r.code, r.country]))]
      .sort((a, b) => a[1].localeCompare(b[1], 'en'))
      .slice(0, 4)
      .map(([code]) => code);
  const base = supplyCalendar(rows, { ...q, origins });
  const { codes, daily, countries } = base;
  const current = allocate(daily, codes);
  const without = (list: string[][], code: string) =>
    list.map((v) => v.filter((c) => c !== code));
  const ranked = current.shares.map((item) => ({
    ...countries.find((c) => c.code === item.code)!,
    ...item,
    exclusive: dateRanges(item.only),
    after: allocate(
      without(daily, item.code),
      codes.filter((c) => c !== item.code),
    ),
  }));
  const selected = ranked.find((c) => c.code === q.focus) ?? ranked[0];
  const focus = selected?.code;
  let offset = 0;
  const months = base.monthly.map((m) => {
    const dates = daily.slice(offset, offset + m.length);
    const start = offset;
    offset += m.length;
    const stats = allocate(dates, codes);
    const after = allocate(
      without(dates, focus ?? ''),
      codes.filter((c) => c !== focus),
    );
    return {
      ...m,
      ...stats,
      after,
      start,
      dates,
      lost: stats.covered - after.covered,
    };
  });
  return {
    ...base,
    ...current,
    ranked,
    selected,
    months,
    records: base.entries.map((e) => e.row),
  };
}
type Result = ReturnType<typeof concentrate>;
const csv = (rows: (string | number | null | undefined)[][]) =>
  rows.map((r) => r.join(',')).join('\r\n') + '\r\n';
export function countrySharesCsv(q: SupplyQuery, r: Result) {
  return csv([
    [
      'Crop',
      'Include full year',
      'Covered days',
      'Index',
      'ISO3',
      'Active days',
      'Weighted days',
      'Share percent',
      'Days lost',
      'Days left',
      'Index without country',
    ],
    ...r.ranked.map((c) => [
      q.crop,
      Number(q.annual),
      r.covered,
      r.score,
      c.code,
      c.count,
      c.weighted.toFixed(5),
      c.share?.toFixed(5),
      c.only.length,
      c.after.covered,
      c.after.score,
    ]),
  ]);
}
export function concentrationDaysCsv(q: SupplyQuery, r: Result) {
  const code = r.selected?.code;
  return csv([
    [
      'Crop',
      'Include full year',
      'Selected origins',
      'Date',
      'In harvest',
      'Focus',
      'Days credited to focus',
      'Only focus',
    ],
    ...r.daily.map((list, i) => [
      q.crop,
      Number(q.annual),
      r.codes.join(' '),
      calendarDate(i),
      list.join(' '),
      code,
      code && list.includes(code) ? (1 / list.length).toFixed(6) : 0,
      Number(list.length === 1 && list[0] === code),
    ]),
  ]);
}
export function concentrationMonthsCsv(q: SupplyQuery, r: Result) {
  return csv([
    [
      'Crop',
      'Include full year',
      'Selected origins',
      'Month',
      'Covered days',
      'Single origin',
      'Index',
      'Focus',
      'Days lost',
      'Days left',
      'Index without focus',
    ],
    ...r.months.map((m) => [
      q.crop,
      Number(q.annual),
      r.codes.join(' '),
      m.name,
      m.covered,
      m.single,
      m.score,
      r.selected?.code,
      m.lost,
      m.after.covered,
      m.after.score,
    ]),
  ]);
}
