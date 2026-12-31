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
export type Quote = { price: number; currency: string; lead: number };
export const outputUnits = {
  milk: 'Milk (L)',
  eggs: 'Eggs (count)',
  gain: 'Liveweight gain (kg)',
  meat: 'Meat (kg)',
  wool: 'Wool (kg)',
} as const;
export type Production = {
  id: string;
  group: string;
  day: string;
  kind: keyof typeof outputUnits;
  quantity: number;
  intake: number | null;
  heads: number;
  note: string;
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
  moves: (Movement & { quote?: Quote })[];
};
export type Allocation = { id: string; lot: string; group: string; kg: number };
export type Recipe = {
  id: string;
  name: string;
  group: string;
  items: { lot: string; kg: number }[];
};
export type Delivery = {
  quote?: Quote;
  id: string;
  lot: string;
  day: string;
  kg: number;
  note: string;
};
export type Enterprise = {
  id: string;
  group: string;
  unit: string;
  quantity: number;
  price: number;
  other: number;
  currency: string;
};
export type Feeding = {
  production?: Production[];
  recipes?: Recipe[];
  deliveries?: Delivery[];
  enterprises?: Enterprise[];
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
  function terms(quote: Quote | undefined) {
    if (quote === undefined) return {};
    check(
      quote &&
        numberIn(quote.price, 1e9) &&
        currencies.includes(quote.currency) &&
        Number.isInteger(quote.lead) &&
        numberIn(quote.lead, 3650),
      'Check the quote, currency and lead time.',
    );
    return {
      quote: { price: quote.price, currency: quote.currency, lead: quote.lead },
    };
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
        moves: moves.map(({ id, day, kind, quantity, note, quote }) => {
          unique(id);
          check(
            typeof day === 'string' &&
              date(day) &&
              (kind === 'in' || kind === 'out') &&
              weight(quantity) &&
              quantity > 0,
          );
          check(quote === undefined || kind === 'in');
          return { id, day, kind, quantity, note: text(note), ...terms(quote) };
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
  const { recipes = [], deliveries = [], enterprises = [] } = raw;
  check(
    Array.isArray(recipes) &&
      recipes.length <= 500 &&
      Array.isArray(deliveries) &&
      deliveries.length <= 3000 &&
      Array.isArray(enterprises) &&
      enterprises.length <= 500,
  );
  const names = new Set<string>(),
    planned = new Set<string>();
  const blends = recipes.map(({ id, name, group, items }) => {
    unique(id);
    const herd = byGroup.get(group);
    check(herd, 'Remove linked feed mixes before deleting a group.');
    check(
      text(name) && !names.has(text(name).toLowerCase()),
      'Give each mix its own name.',
    );
    names.add(text(name).toLowerCase());
    check(
      Array.isArray(items) && items.length >= 2 && items.length <= 40,
      'Use 2 to 40 distinct feed lots.',
    );
    const seen = new Set<string>();
    return {
      id,
      name: text(name),
      group,
      items: items.map(({ lot, kg }) => {
        const row = byLot.get(lot);
        check(
          row && suitable(row, herd),
          'Review linked mixes and the group species before changing this record.',
        );
        check(!seen.has(lot), 'Use each lot once per mix.');
        seen.add(lot);
        check(
          numberIn(kg, 10000, 0.0001) && Math.round(kg * 10000) / 10000 === kg,
          'Enter a positive weight with up to four decimal places.',
        );
        return { lot, kg };
      }),
    };
  });
  const schedule = deliveries.map(({ id, lot, day, kg, note, quote }) => {
    unique(id);
    check(byLot.has(lot), 'Remove planned deliveries for this lot first.');
    check(
      typeof day === 'string' && date(day) && weight(kg) && kg > 0,
      'Check delivery date and weight.',
    );
    return { id, lot, day, kg, note: text(note), ...terms(quote) };
  });
  const logged = new Set<string>();
  const records = raw.production === undefined ? [] : raw.production;
  check(Array.isArray(records) && records.length <= 20000);
  const production = records.map(
    ({ id, group, day, kind, quantity, intake, heads, note }) => {
      unique(id);
      check(byGroup.has(group), 'Remove linked production records first.');
      check(
        typeof day === 'string' &&
          date(day) &&
          typeof kind === 'string' &&
          Object.hasOwn(outputUnits, kind) &&
          Number.isInteger(heads) &&
          numberIn(heads, 10000000, 1) &&
          weight(quantity) &&
          (kind !== 'eggs' || Number.isInteger(quantity)) &&
          (intake === null || (weight(intake) && intake > 0)),
        'Check the date, head count, output and consumed dry matter. Eggs must be whole numbers.',
      );
      const key = [group, day, kind].join(':');
      check(
        !logged.has(key),
        'Edit the existing record for this group, day and output.',
      );
      logged.add(key);
      return {
        id,
        group,
        day,
        kind,
        quantity,
        intake,
        heads,
        note: text(note),
      };
    },
  );
  const budgets = enterprises.map(
    ({ id, group, unit, quantity, price, other, currency }) => {
      unique(id);
      check(
        byGroup.has(group) && !planned.has(group),
        'Keep one economics plan per group. Remove it before deleting the group.',
      );
      planned.add(group);
      check(
        text(unit) &&
          numberIn(quantity, 1e9, 0.0001) &&
          numberIn(price, 1e9) &&
          numberIn(other, 1e9) &&
          currencies.includes(currency),
        'Check the unit, output, currency and costs.',
      );
      return { id, group, unit: text(unit), quantity, price, other, currency };
    },
  );
  if (!groups.length && !lots.length && raw.days === 30) return;
  return {
    groups,
    lots,
    lines,
    days: raw.days,
    ...(blends.length ? { recipes: blends } : {}),
    ...(schedule.length ? { deliveries: schedule } : {}),
    ...(production.length ? { production } : {}),
    ...(budgets.length ? { enterprises: budgets } : {}),
  };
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
