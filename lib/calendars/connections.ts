import { identityForCrop } from '@/lib/crops/identity';
import { usableCalendars } from './registry';
import { calendarStudies } from './studies';

// Only locations backed by at least one usable source record can be linked.
const coverage = new Map<string, Set<string>>();
for (const row of usableCalendars()) {
  const countries = coverage.get(row.cropRef) ?? new Set<string>();
  countries.add(row.countryCode);
  coverage.set(row.cropRef, countries);
}
export function hasCalendar(slug: string, country?: string) {
  const codes = coverage.get(slug);
  return country ? !!codes?.has(country) : !!codes;
}

function sharedCountries(a: string, b: string) {
  const other = coverage.get(b)!;
  return Array.from(coverage.get(a)!).filter((code) => other.has(code)).length;
}

// Pair related calendars in both directions. Prefer a study pair, then
// crops sharing a group or botanical family and overlapping country coverage.
// Bound the list so a widely recorded crop does not crowd out its peers.
function connect() {
  const crops = Array.from(coverage.keys()).sort();
  const peers = new Map(crops.map((c) => [c, new Set<string>()]));
  const edges = [];
  for (const [i, a] of crops.entries()) {
    const x = identityForCrop(a);
    if (!x) continue;
    for (const b of crops.slice(i + 1)) {
      const y = identityForCrop(b);
      if (!y) continue;
      const family = x.family === y.family;
      const group = x.cropGroups.some((g) => y.cropGroups.includes(g));
      const study = calendarStudies.get(a);
      const paired =
        study !== undefined &&
        study.article === calendarStudies.get(b)?.article;
      if (!family && !group && !paired) continue;
      const shared = sharedCountries(a, b);
      edges.push({ a, b, paired, group, family, shared });
    }
  }
  edges.sort(
    (x, y) =>
      Number(y.paired) - Number(x.paired) ||
      Number(y.group) - Number(x.group) ||
      Number(y.shared > 0) - Number(x.shared > 0) ||
      Number(y.family) - Number(x.family) ||
      y.shared - x.shared,
  );
  for (const target of [1, 2, 3]) {
    for (const { a, b } of edges) {
      const left = peers.get(a)!,
        right = peers.get(b)!;
      if (
        Math.min(left.size, right.size) >= target ||
        Math.max(left.size, right.size) >= 5
      )
        continue;
      left.add(b);
      right.add(a);
    }
  }
  return peers;
}
const peers = connect();
export function calendarPeers(slug: string) {
  return Array.from(peers.get(slug) ?? [], (other) => ({
    slug: other,
    shared: sharedCountries(slug, other),
  }));
}
