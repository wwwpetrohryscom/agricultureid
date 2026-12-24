import type { HarvestRecord } from './explorer';
import {
  supplyCalendar,
  supplyHash,
  parseSupply,
  type SupplyQuery,
} from './supply';
import { calendarDate, dateRanges } from './overlap';

export const diversificationPath =
  '/global-crop-supply-diversification-explorer';
export const diversificationTitle =
  'Global Crop Supply Diversification Explorer';
export const diversificationDescription =
  'Compare country combinations for a crop, set a target in harvest days and see which dates remain covered after any two countries drop out.';
export type DiversificationQuery = SupplyQuery & {
  target: number;
  drop?: string[];
};
export const initialDiversification: DiversificationQuery = {
  crop: 'cucumber',
  origins: ['MAR', 'PAK', 'TCD', 'TUN'],
  annual: false,
  target: 300,
  drop: ['PAK', 'TUN'],
};

export function parseDiversification(
  hash: string,
  choices: { crop: string }[],
): DiversificationQuery | undefined {
  if (!hash || hash === '#') return initialDiversification;
  const q = parseSupply(hash, choices);
  if (!q) return;
  const p = new URLSearchParams(hash.slice(1)),
    target = p.get('target') ?? '300',
    drop = p.get('drop')?.split(',');
  if (
    [...p.keys()].some(
      (k) =>
        !['crop', 'origins', 'annual', 'target', 'drop'].includes(k) ||
        p.getAll(k).length !== 1,
    ) ||
    !/^[1-9]\d{0,2}$/.test(target) ||
    Number(target) > 365 ||
    (drop &&
      (drop.length !== 2 ||
        new Set(drop).size !== 2 ||
        drop.some((t) => !q.origins?.includes(t))))
  )
    return;
  return { ...q, target: Number(target), drop };
}
export function diversificationHash(q: DiversificationQuery) {
  return (
    supplyHash(q) +
    '&target=' +
    q.target +
    (q.drop ? '&drop=' + q.drop.join(',') : '')
  );
}

// At most six countries. Each bit represents a country, irrespective of how
// many zones or seasons supply a particular date. Count each day just once.
export function diversify(rows: HarvestRecord[], q: DiversificationQuery) {
  const origins =
    q.origins ??
    [...new Map(rows.map((r) => [r.code, r.country]))]
      .sort((a, b) => a[1].localeCompare(b[1], 'en'))
      .slice(0, 4)
      .map(([code]) => code);
  const base = supplyCalendar(rows, { ...q, origins });
  const { codes, covered } = base;
  const mask = (items: string[]) =>
    items.reduce((v, k) => v | (1 << codes.indexOf(k)), 0);
  const daily = base.daily.map(mask);
  const all = (1 << codes.length) - 1;
  function evaluate(bits: number) {
    const keep = codes.filter((_, i) => bits & (1 << i));
    const drop = codes.filter((_, i) => !(bits & (1 << i)));
    const count = daily.reduce((n, m) => n + Number(Boolean(m & bits)), 0);
    return { bits, keep, drop, count, lost: covered - count };
  }
  const groups = Array.from({ length: all }, (_, i) => evaluate(i + 1)).sort(
    (a, b) =>
      a.keep.length - b.keep.length || b.count - a.count || a.bits - b.bits,
  );
  const pairs = (
    codes.length === 2
      ? [evaluate(0)]
      : groups.filter((g) => g.drop.length === 2)
  ).sort((a, b) => a.count - b.count || a.bits - b.bits);
  const requested =
    q.drop && pairs.find((p) => p.drop.every((s) => q.drop!.includes(s)));
  const selected = requested ?? pairs[0];
  const stable = base.daily.flatMap((v, i) => (v.length >= 3 ? [i] : []));
  const exposed = base.daily.flatMap((v, i) =>
    v.length > 0 && v.length < 3 ? [i] : [],
  );
  const lostDays = (bits: number) =>
    daily.flatMap((m, i) => (m && !(m & bits) ? [i] : []));
  const lostDates = selected ? lostDays(selected.bits) : [];
  const timeline = base.daily.map((c, i) =>
    !c.length
      ? 'Open'
      : c.length >= 3
        ? 'Three or more'
        : selected && !(daily[i]! & selected.bits)
          ? 'Lost'
          : 'Other covered',
  );
  let start = 0;
  const months = base.monthly.map((m) => {
    const dates = timeline.slice(start, start + m.length);
    start += m.length;
    return { ...m, dates };
  });
  const sufficient = groups.find((g) => g.count >= q.target);
  const exact = covered ? groups.find((g) => g.count === covered) : undefined;
  const names = (cs: string[]) =>
    cs.map((k) => base.countries.find((t) => t.code === k)!.name).join(' + ');
  return {
    ...base,
    groups,
    pairs,
    selected,
    lostDates,
    stable,
    exposed,
    months,
    timeline,
    sufficient,
    exact,
    names,
    lostDays,
    records: base.entries.map((v) => v.row),
    invalid: !!(base.invalid || (q.drop && !requested)),
  };
}
type Result = ReturnType<typeof diversify>;
export function combinationsCsv(q: DiversificationQuery, r: Result) {
  return (
    [
      'Crop,Include full year,Selected countries,Target days,Kept countries,Removed countries,Retained days,Lost days,Meets target,Lost dates',
      ...[...r.groups, ...(r.codes.length === 2 ? r.pairs : [])].map((g) =>
        [
          q.crop,
          q.annual ? 'yes' : 'no',
          r.codes.join(' '),
          q.target,
          g.keep.join(' '),
          g.drop.join(' '),
          g.count,
          g.lost,
          g.count >= q.target ? 'yes' : 'no',
          dateRanges(r.lostDays(g.bits)).join(' | '),
        ].join(','),
      ),
    ].join('\r\n') + '\r\n'
  );
}
export function diversityCsv(q: DiversificationQuery, r: Result) {
  return (
    [
      'Crop,Date,Include full year,Selected countries,Removed pair,Harvest origins,Remaining harvest origins,Three or more,Status',
      ...r.daily.map((cs, i) =>
        [
          q.crop,
          calendarDate(i),
          q.annual ? 'yes' : 'no',
          r.codes.join(' '),
          r.selected?.drop.join(' ') ?? '',
          cs.join(' '),
          cs.filter((k) => !r.selected?.drop.includes(k)).join(' '),
          cs.length >= 3 ? 'yes' : 'no',
          r.timeline[i],
        ].join(','),
      ),
    ].join('\r\n') + '\r\n'
  );
}
