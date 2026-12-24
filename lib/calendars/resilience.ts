import type { HarvestRecord } from './explorer';
import { compareGaps } from './gap';
import { calendarDate, dateRanges } from './overlap';
import { parseSupply, supplyHash, type SupplyQuery } from './supply';
export const resiliencePath = '/global-crop-supply-resilience-explorer';
export const resilienceTitle = 'Global Crop Supply Resilience Explorer';
export const resilienceDescription =
  'Remove a country from a crop harvest calendar. See which dates depend on it, rank alternatives by days restored and download the results.';
export type ResilienceQuery = SupplyQuery & {
  remove?: string;
  replacement?: string;
};
export const initialResilience: ResilienceQuery = {
  crop: 'onion',
  origins: ['TCD', 'ETH', 'PAK'],
  remove: 'TCD',
  replacement: 'BOL',
  annual: false,
};
export function parseResilience(
  hash: string,
  choices: { crop: string }[],
): ResilienceQuery | undefined {
  if (!hash || hash === '#') return initialResilience;
  const parsed = parseSupply(hash, choices);
  if (!parsed) return;
  const params = new URLSearchParams(hash.slice(1));
  const remove = params.get('remove') ?? undefined,
    replacement = params.get('replacement') ?? undefined;
  if (
    [...params.keys()].some((k) => params.getAll(k).length > 1) ||
    (remove !== undefined &&
      (!/^[A-Z]{3}$/.test(remove) ||
        (parsed.origins && !parsed.origins.includes(remove)))) ||
    (replacement !== undefined &&
      replacement !== 'none' &&
      (!/^[A-Z]{3}$/.test(replacement) ||
        replacement === remove ||
        parsed.origins?.includes(replacement)))
  )
    return;
  return { ...parsed, remove, replacement };
}
export function resilienceHash(q: ResilienceQuery) {
  return (
    supplyHash(q) +
    (q.remove ? '&remove=' + q.remove : '') +
    (q.replacement ? '&replacement=' + q.replacement : '')
  );
}
// Compare the same set of recurring dates three times. Dates outside the
// original union are a separate gain and must never offset an exposed date.
export function resilience(rows: HarvestRecord[], q: ResilienceQuery) {
  const base = compareGaps(rows, {
    crop: q.crop,
    annual: q.annual,
    origins: q.origins,
  });
  const risks = base.countries.map((c) => {
    const unique = new Set(
      base.daily.flatMap((codes, i) =>
        codes.length === 1 && codes[0] === c.code ? [i] : [],
      ),
    );
    return { ...c, unique, retained: base.covered - unique.size };
  });
  const most = risks.reduce((a, b) =>
    a.unique.size > b.unique.size ||
    (a.unique.size === b.unique.size && a.count >= b.count)
      ? a
      : b,
  );
  const requested = risks.find((c) => c.code === q.remove),
    removed = requested ?? most;
  const lost = removed.unique;
  const ranked = base.ranked
    .map((a) => {
      const restored = new Set([...lost].filter((i) => a.active.has(i)));
      return {
        ...a,
        restored,
        total: removed.retained + restored.size + a.extra.size,
      };
    })
    .sort(
      (a, b) =>
        b.restored.size - a.restored.size ||
        b.extra.size - a.extra.size ||
        Number(!a.active.size) - Number(!b.active.size) ||
        a.name.localeCompare(b.name, 'en'),
    );
  const pick = ranked.find((a) => a.code === q.replacement);
  const selected = q.replacement === 'none' ? undefined : (pick ?? ranked[0]);
  const restored = selected?.restored ?? new Set<number>(),
    extra = selected?.extra ?? new Set<number>();
  const exposed = new Set([...lost].filter((d) => !restored.has(d)));
  const total = removed.retained + restored.size + extra.size;
  const timeline = base.daily.map((origins, i) =>
    exposed.has(i)
      ? 'Exposed'
      : restored.has(i)
        ? 'Restored'
        : extra.has(i)
          ? 'New'
          : origins.length
            ? 'Retained'
            : 'Open',
  );
  let first = 0;
  const months = base.monthly.map((m) => {
    const dates = timeline.slice(first, first + m.length);
    first += m.length;
    return { name: m.name, dates };
  });
  const records = [
    ...base.entries.map((e) => e.row),
    ...(selected?.records ?? []),
  ];
  return {
    ...base,
    risks,
    removed,
    ranked,
    selected,
    lost,
    restored,
    exposed,
    extra,
    total,
    timeline,
    months,
    records,
    invalid: !!(
      base.invalid ||
      (q.remove && !requested) ||
      (q.replacement && q.replacement !== 'none' && !pick)
    ),
  };
}
type Result = ReturnType<typeof resilience>;
export function recoveryCsv(q: ResilienceQuery, r: Result) {
  const quote = (s: string) => '"' + s.replaceAll('"', '""') + '"';
  return (
    [
      'Crop,Starting origins,Include full year,Removed,Starting days,Lost,Retained,Alternative,Country,Known days,Restored,Still lost,New elsewhere,Revised days,Restored dates,Missing records,Excluded records',
      ...r.ranked.map((a) =>
        [
          q.crop,
          r.codes.join(' '),
          q.annual ? 'yes' : 'no',
          r.removed.code,
          r.covered,
          r.lost.size,
          r.removed.retained,
          a.code,
          quote(a.name),
          a.active.size,
          ...(a.active.size
            ? [
                a.restored.size,
                r.lost.size - a.restored.size,
                a.extra.size,
                a.total,
              ]
            : ['', '', '', '']),
          quote(dateRanges(a.restored).join(' | ')),
          a.missing,
          a.excluded,
        ].join(','),
      ),
    ].join('\r\n') + '\r\n'
  );
}
export function scenarioCsv(q: ResilienceQuery, r: Result) {
  return (
    [
      'Crop,Date,Include full year,Starting origins,Removed,Alternative,Initial harvest,Retained harvest,Revised harvest,Status',
      ...r.daily.map((list, i) => {
        const retained = list.filter((c) => c !== r.removed.code);
        const revised = r.selected?.active.has(i)
          ? [...retained, r.selected.code]
          : retained;
        return [
          q.crop,
          calendarDate(i),
          q.annual ? 'yes' : 'no',
          r.codes.join(' '),
          r.removed.code,
          r.selected?.code ?? '',
          list.join(' '),
          retained.join(' '),
          revised.join(' '),
          r.timeline[i],
        ].join(',');
      }),
    ].join('\r\n') + '\r\n'
  );
}
