import { currencies } from './accounts';
import { numberIn, type Movement } from './operations';
import { feeds } from '../feeds';

export const animals = [
  'cattle',
  'sheep',
  'goats',
  'pigs',
  'chickens',
  'horses',
  'rabbits',
  'water-buffalo',
  'quail',
  'ducks',
  'turkeys',
  'farmed-fish',
  'geese',
  'donkeys',
  'alpacas',
  'bison',
  'camels',
  'guinea-fowl',
  'mule',
  'ostrich',
  'pheasant',
  'yak',
  'silkworms',
  'honey-bees',
];
export const products = feeds.filter((f) => f.group !== 'Insect food');
export type Herd = {
  id: string;
  name: string;
  animal: string;
  breed: string;
  heads: number;
  target: number | null;
};
export type FeedLot = {
  id: string;
  name: string;
  node: number;
  place: string;
  opening: number;
  dm: number;
  protein: number | null;
  price: number | null;
  currency: string;
  moves: Movement[];
};
export type Allocation = { id: string; lot: string; group: string; kg: number };
export type Feeding = {
  groups: Herd[];
  lots: FeedLot[];
  lines: Allocation[];
  days: number;
};
export function emptyFeeding(): Feeding {
  return { groups: [], lots: [], lines: [], days: 30 };
}
export function suitable(l: FeedLot, g: Herd) {
  return (
    l.node === 0 ||
    products.some((p) => p.node === l.node && p.animals.includes(g.animal))
  );
}

const grams = (n: number) => Math.round(n * 1000);
function weight(n: number) {
  return numberIn(n, 1e9) && grams(n) / 1000 === n;
}
function check(
  v: unknown,
  msg = 'Check feed records and numeric limits.',
): asserts v {
  if (!v) throw Error(msg);
}
export function onHand(l: FeedLot) {
  let balance = grams(l.opening);
  for (const m of [...l.moves].sort((a, b) => a.day.localeCompare(b.day))) {
    balance += (m.kind === 'in' ? 1 : -1) * grams(m.quantity);
    check(
      balance >= 0,
      'Stock would be negative. Check quantities and movement dates.',
    );
  }
  return balance / 1000;
}
export function readFeeding(
  raw: Feeding | undefined,
  date: (s: string) => boolean,
): Feeding | undefined {
  if (raw === undefined) return;
  check(
    raw &&
      Array.isArray(raw.groups) &&
      Array.isArray(raw.lots) &&
      Array.isArray(raw.lines),
  );
  check(
    raw.groups.length <= 500 &&
      raw.lots.length <= 1000 &&
      raw.lines.length <= 5000 &&
      Number.isInteger(raw.days) &&
      numberIn(raw.days, 3650, 1),
  );
  const ids = new Set<string>();
  function unique(id: string) {
    check(
      typeof id === 'string' &&
        /^[a-zA-Z0-9_-]{1,80}$/.test(id) &&
        !ids.has(id),
    );
    ids.add(id);
  }
  function text(s: string) {
    check(typeof s === 'string' && s.length <= 100);
    return s.trim();
  }
  const groups = raw.groups.map(
    ({ id, name, animal, breed, heads, target }) => {
      unique(id);
      check(
        text(name) &&
          animals.includes(animal) &&
          Number.isInteger(heads) &&
          numberIn(heads, 10000000, 1) &&
          (target === null || numberIn(target, 10000, 0.0001)),
        'Enter a name, whole head count and a positive target or leave it blank.',
      );
      return {
        id,
        name: text(name),
        animal,
        breed: text(breed),
        heads,
        target,
      };
    },
  );
  const lots = raw.lots.map(
    ({
      id,
      name,
      node,
      place,
      opening,
      dm,
      protein,
      price,
      currency,
      moves,
    }) => {
      unique(id);
      check(
        text(name) &&
          (node === 0 || products.some((p) => p.node === node)) &&
          weight(opening) &&
          numberIn(dm, 100, 0.01) &&
          (protein === null || numberIn(protein, 100)) &&
          (price === null || numberIn(price, 1e9)) &&
          currencies.includes(currency),
        'Check the lot name, quantity, analysis or price.',
      );
      check(Array.isArray(moves) && moves.length <= 3000);
      const lot = {
        id,
        name: text(name),
        node,
        place: text(place),
        opening,
        dm,
        protein,
        price,
        currency,
        moves: moves.map(({ id, day, kind, quantity, note }) => {
          unique(id);
          check(
            typeof day === 'string' &&
              date(day) &&
              (kind === 'in' || kind === 'out') &&
              weight(quantity) &&
              quantity > 0,
          );
          return { id, day, kind, quantity, note: text(note) };
        }),
      };
      onHand(lot);
      return lot;
    },
  );
  for (const records of [groups, lots]) {
    check(
      new Set(records.map((r) => r.name.toLowerCase())).size === records.length,
      'Choose a distinct name for each group or lot.',
    );
  }
  const pairs = new Set<string>();
  const byLot = new Map(lots.map((l) => [l.id, l])),
    byGroup = new Map(groups.map((g) => [g.id, g]));
  const lines = raw.lines.map(({ id, lot, group, kg }) => {
    unique(id);
    const l = byLot.get(lot),
      g = byGroup.get(group);
    check(l && g, 'Remove linked allocations in My Farm Feed Balance first.');
    check(
      suitable(l, g),
      'No documented link for that species and product. Review your allocations.',
    );
    check(numberIn(kg, 10000, 0.0001) && Math.round(kg * 10000) / 10000 === kg);
    const pair = group + ':' + lot;
    check(
      !pairs.has(pair),
      'Edit the existing allocation for this group and lot.',
    );
    pairs.add(pair);
    return { id, lot, group, kg };
  });
  if (!groups.length && !lots.length && raw.days === 30) return;
  return { groups, lots, lines, days: raw.days };
}

// Prices are for a metric tonne as fed. Never aggregate different currencies.
export function unitCosts(price: number, dm: number, protein: number | null) {
  check(
    numberIn(price, 1e9) &&
      numberIn(dm, 100, 0.01) &&
      (protein === null || numberIn(protein, 100)),
  );
  const tonne = (price * 100) / dm;
  return { tonne, perProtein: protein ? tonne / (10 * protein) : null };
}
export function feedBalance(data: Feeding) {
  const lotMap = new Map(data.lots.map((l) => [l.id, l]));
  const demand = new Map<string, number>();
  const groups = data.groups.map((group) => {
    const lines = data.lines.filter((r) => r.group === group.id);
    const costs = new Map<string, number>();
    let dm = 0,
      cp = 0,
      unpriced = 0,
      missing = false;
    for (const line of lines) {
      const lot = lotMap.get(line.lot)!;
      const dry = (line.kg * lot.dm) / 100;
      dm += dry;
      if (lot.protein === null) missing = true;
      else cp += (dry * lot.protein) / 100;
      if (lot.price === null) unpriced++;
      else
        costs.set(
          lot.currency,
          (costs.get(lot.currency) ?? 0) + (lot.price * line.kg) / 1000,
        );
      demand.set(
        lot.id,
        (demand.get(lot.id) ?? 0) + Math.round(line.kg * 10000) * group.heads,
      );
    }
    return {
      group,
      lines,
      dm,
      cp: missing ? null : cp,
      delta: group.target === null ? null : dm - group.target,
      costs,
      unpriced,
    };
  });
  const lots = data.lots.map((lot) => {
    const available = onHand(lot),
      daily = (demand.get(lot.id) ?? 0) / 10000;
    const need = Math.round(daily * data.days * 10000) / 10000;
    const short = Math.max(0, Math.round((need - available) * 10000) / 10000);
    const cover = daily
      ? Math.floor(Math.round(available * 10000) / Math.round(daily * 10000))
      : null;
    return { lot, available, daily, need, short, cover };
  });
  return { lots, groups };
}
