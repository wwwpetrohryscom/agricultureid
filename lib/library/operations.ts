import type { Plan } from './planner';
import { seedsPerSquareMetre, seedKgPerHectare } from '@/lib/tools/seed-rate';

export type SeedRow = {
  id: string;
  crop: string;
  label: string;
  price: number;
  bag: number | null;
} & (
  | { mode: 'rate'; rate: number }
  | { mode: 'stand'; plants: number; germ: number; estab: number; tsw: number }
);
export type SoilTest = {
  id: string;
  field: string;
  day: string;
  depth: number;
  method: string;
  ph: number | null;
  organic: number | null;
  n: number | null;
  p: number | null;
  k: number | null;
};
export const categories = ['Seed', 'Fertilizer', 'Harvest', 'Other'] as const;
export type Category = (typeof categories)[number];
export const stockUnits = ['kg', 't', 'L', 'units'] as const;
export type StockUnit = (typeof stockUnits)[number];
export type Movement = {
  id: string;
  day: string;
  kind: 'in' | 'out';
  quantity: number;
  note: string;
};
export type StockItem = {
  id: string;
  label: string;
  category: Category;
  unit: StockUnit;
  target: string;
  opening: number;
  minimum: number | null;
  moves: Movement[];
};

export const hasFarm = (p: Plan) =>
  !!(
    p.feeding ||
    p.trade ||
    p.fields.length ||
    p.tasks.length ||
    p.stock?.length ||
    p.machines?.length ||
    p.runs?.length
  );
export const isV3 = (p: Plan) =>
  !!(
    p.tests?.length ||
    p.stock?.length ||
    p.books?.some((b) => b.seeds?.length)
  );
function check(ok: unknown): asserts ok {
  if (!ok) throw new Error('Invalid farm record');
}
const slug = (s: string) =>
  typeof s === 'string' && /^[a-z0-9-]{1,150}$/.test(s);
const valid = (s: string, max = 100) =>
  typeof s === 'string' && s.length <= max;
export const numberIn = (n: unknown, max = 1e12, min = 0): n is number =>
  typeof n === 'number' && Number.isFinite(n) && n >= min && n <= max;
function identifiers() {
  const ids = new Set<string>();
  return (id: string) => {
    check(slug(id) && !ids.has(id));
    ids.add(id);
  };
}
export function seedNeeds(row: SeedRow, ha: number) {
  const seeds =
    row.mode === 'stand'
      ? seedsPerSquareMetre(row.plants, row.germ, row.estab)
      : null;
  const rate =
    row.mode === 'stand' ? seedKgPerHectare(seeds!, row.tsw) : row.rate;
  const kg = rate * ha;
  // Avoid an extra bag when a whole number is off by a floating point rounding error.
  const ratio = row.bag ? kg / row.bag : 0;
  const bags = row.bag
    ? Math.max(1, Math.ceil(ratio - Number.EPSILON * ratio * 3))
    : null;
  return { seeds, rate, kg, bags, cost: kg * row.price };
}
export function readSeeds(
  rows: SeedRow[] | undefined,
  ha: number,
  unique: (id: string) => void,
) {
  if (rows === undefined) return [];
  check(Array.isArray(rows));
  return rows.map((s): SeedRow => {
    const { id, crop, label, price, bag } = s;
    unique(id);
    check(
      slug(crop) &&
        valid(label, 120) &&
        label.trim() &&
        numberIn(price) &&
        (bag === null || numberIn(bag, 1e9, 0.0001)),
    );
    const base = { id, crop, label, price, bag };
    let row: SeedRow;
    if (s.mode === 'rate') {
      check(numberIn(s.rate, 1e9, 0.0001));
      row = { ...base, mode: 'rate', rate: s.rate };
    } else {
      check(s.mode === 'stand');
      const { plants, germ, estab, tsw } = s;
      check(
        numberIn(plants, 1e9, 0.0001) &&
          numberIn(germ, 100, 0.0001) &&
          numberIn(estab, 100, 0.0001) &&
          numberIn(tsw, 1e9, 0.0001),
      );
      row = { ...base, mode: 'stand', plants, germ, estab, tsw };
    }
    const r = seedNeeds(row, ha);
    check(
      numberIn(r.kg) &&
        numberIn(r.rate) &&
        numberIn(r.cost) &&
        numberIn(r.bags ?? 0),
    );
    return row;
  });
}
type DateCheck = (s: string) => boolean;
export function readTests(
  rows: SoilTest[] | undefined,
  fields: Set<string>,
  date: DateCheck,
) {
  if (rows === undefined) return [];
  check(Array.isArray(rows));
  const unique = identifiers();
  return rows.map(({ id, field, day, depth, method, ph, organic, n, p, k }) => {
    unique(id);
    check(
      fields.has(field) &&
        typeof day === 'string' &&
        date(day) &&
        numberIn(depth, 10000, 0.01) &&
        valid(method, 100),
    );
    check(
      (ph === null || numberIn(ph, 14)) &&
        (organic === null || numberIn(organic, 100)),
    );
    check(
      [n, p, k].every((v) => v === null || numberIn(v, 1e6)) &&
        [ph, organic, n, p, k].some((v) => v !== null),
    );
    return { id, field, day, depth, method, ph, organic, n, p, k };
  });
}
export function previousSample(rows: SoilTest[], row: SoilTest) {
  if (!row.method.trim()) return undefined;
  return rows
    .filter(
      (t) =>
        t.field === row.field &&
        t.depth === row.depth &&
        t.method.trim().toLowerCase() === row.method.trim().toLowerCase() &&
        t.day < row.day,
    )
    .sort((a, b) => b.day.localeCompare(a.day))[0];
}
export function targetPath(item: Pick<StockItem, 'category' | 'target'>) {
  return item.target
    ? (item.category === 'Fertilizer' ? '/fertilizers/' : '/crops/') +
        item.target
    : '';
}
// Integer ten-thousandths avoid errors with decimal kg and litre balances.
const ticks = (v: number) => Math.round(v * 10000);
export const quantityOK = (n: unknown): n is number =>
  numberIn(n, 1e9) && ticks(n) / 10000 === n;
export function ledger(item: StockItem) {
  let balance = ticks(item.opening);
  const history = [...item.moves]
    .sort((a, b) => a.day.localeCompare(b.day))
    .map((m) => {
      balance += ticks(m.quantity) * (m.kind === 'in' ? 1 : -1);
      return { ...m, balance: balance / 10000 };
    });
  const onHand = balance / 10000;
  return {
    onHand,
    history,
    low: item.minimum !== null && onHand <= item.minimum,
    valid: history.every((m) => numberIn(m.balance, 1e9)),
  };
}
export function readStock(rows: StockItem[] | undefined, date: DateCheck) {
  if (rows === undefined) return [];
  check(Array.isArray(rows));
  const unique = identifiers();
  return rows.map(
    ({
      id,
      label,
      category,
      unit,
      target,
      opening,
      minimum,
      moves,
    }): StockItem => {
      unique(id);
      check(
        categories.includes(category) &&
          stockUnits.includes(unit) &&
          valid(label, 120) &&
          label.trim(),
      );
      check(target === '' || (category !== 'Other' && slug(target)));
      check(
        quantityOK(opening) &&
          (minimum === null || quantityOK(minimum)) &&
          Array.isArray(moves),
      );
      const result = {
        id,
        label,
        category,
        unit,
        target,
        opening,
        minimum,
        moves: moves.map(({ id, day, kind, quantity, note }) => {
          unique(id);
          check(
            typeof day === 'string' &&
              date(day) &&
              (kind === 'out' || kind === 'in') &&
              quantityOK(quantity) &&
              quantity > 0 &&
              valid(note, 180),
          );
          return { id, day, kind, quantity, note };
        }),
      };
      check(ledger(result).valid);
      return result;
    },
  );
}
export function seedCoverage(plan: Plan, year: number) {
  const need = new Map<string, number>(),
    supply = new Map<string, number>();
  for (const b of plan.books ?? []) {
    if (b.year !== year) continue;
    for (const s of b.seeds ?? [])
      need.set(s.crop, (need.get(s.crop) ?? 0) + seedNeeds(s, b.ha).kg);
  }
  for (const item of plan.stock ?? []) {
    if (
      item.category === 'Seed' &&
      item.target &&
      ['kg', 't'].includes(item.unit)
    )
      supply.set(
        item.target,
        (supply.get(item.target) ?? 0) +
          ledger(item).onHand * (item.unit === 't' ? 1000 : 1),
      );
  }
  return [...need].map(([crop, kg]) => {
    const stock = supply.get(crop) ?? null;
    return {
      crop,
      kg,
      stock,
      short:
        stock === null ? null : Math.max(0, Number((kg - stock).toFixed(4))),
    };
  });
}
