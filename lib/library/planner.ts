import { readFeeding, type Feeding } from './feeding';
import { type Trade, attachTrade } from './trade';
import { readBoundaries, type Boundary } from './boundaries';
import { readWork, type Machine, type Run } from './fieldwork';
import {
  readTests,
  readStock,
  type SoilTest,
  type StockItem,
} from './operations';
import { validSeason, type SeasonRecord } from './rotation';
import { readBooks, type Book } from './accounts';
export const PLAN_KEY = 'agricultureid_farm_v1';
export type Field = {
  id: string;
  name: string;
  area: number;
  unit: 'ha' | 'ac';
  crop: string;
  soil: string;
};
export const jobs = [
  'Sowing',
  'Irrigation',
  'Fertilizing',
  'Scouting',
  'Harvest',
  'Other',
] as const;
export type Job = {
  id: string;
  field: string;
  day: string;
  kind: (typeof jobs)[number];
  label: string;
  done: boolean;
};
export type Plan = {
  feeding?: Feeding;
  trade?: Trade;
  fields: Field[];
  boundaries?: Boundary[];
  runs?: Run[];
  machines?: Machine[];
  tasks: Job[];
  seasons?: SeasonRecord[];
  books?: Book[];
  stock?: StockItem[];
  tests?: SoilTest[];
};
export const blankPlan: Plan = { fields: [], tasks: [] };
export const dateKey = (year: number, month: number, day: number) =>
  [year, String(month).padStart(2, '0'), String(day).padStart(2, '0')].join(
    '-',
  );
export const todayKey = (d = new Date()) =>
  dateKey(d.getFullYear(), d.getMonth() + 1, d.getDate());
export function realDate(s: string) {
  if (!/^[1-9]\d{3}-[01]\d-[0-3]\d$/.test(s)) return false;
  const d = new Date(s + 'T00:00:00Z');
  return Number.isFinite(d.getTime()) && d.toISOString().slice(0, 10) === s;
}
export function monthGrid(month: string) {
  const first = new Date(month + '-01T00:00:00Z');
  const lead = (first.getUTCDay() + 6) % 7;
  const count = new Date(
    Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0),
  ).getUTCDate();
  return Array.from({ length: lead + count }, (_, i) =>
    i < lead ? '' : month + '-' + String(i - lead + 1).padStart(2, '0'),
  );
}
export function nextMonth(month: string, step: number) {
  const d = new Date(month + '-01T00:00:00Z');
  d.setUTCMonth(d.getUTCMonth() + step);
  return d.getUTCFullYear() < 1000 || d.getUTCFullYear() > 9999
    ? month
    : d.toISOString().slice(0, 7);
}
export { hectares } from './accounts';
export function areaValue(s: string) {
  const n = s.trim().replace(',', '.');
  return /^(?:\d+(?:\.\d+)?|\.\d+)$/.test(n) &&
    Number(n) > 0 &&
    Number.isFinite(Number(n))
    ? Number(n)
    : 0;
}
const slug = (s: unknown) =>
  typeof s === 'string' && /^[a-z0-9-]{0,150}$/.test(s);
const validId = (s: unknown) => slug(s) && s !== '';
const label = (s: unknown, n: number) =>
  typeof s === 'string' && s.trim().length > 0 && s.length <= n;
export function readPlan(raw: string | null): Plan {
  if (raw === null) return blankPlan;
  const p = JSON.parse(raw);
  if (!p || !Array.isArray(p.fields) || !Array.isArray(p.tasks))
    throw Error('Incorrect format');
  const ids = new Set<string>();
  const fields = p.fields.map((f: Field) => {
    if (
      !f ||
      !validId(f.id) ||
      ids.has(f.id) ||
      !label(f.name, 80) ||
      !Number.isFinite(f.area) ||
      f.area <= 0 ||
      !['ha', 'ac'].includes(f.unit) ||
      !slug(f.crop) ||
      !slug(f.soil)
    )
      throw Error('Invalid field');
    ids.add(f.id);
    return {
      id: f.id,
      name: f.name,
      area: f.area,
      unit: f.unit,
      crop: f.crop,
      soil: f.soil,
    };
  });
  const taskIds = new Set<string>();
  const tasks = p.tasks.map((t: Job) => {
    if (
      !t ||
      !validId(t.id) ||
      taskIds.has(t.id) ||
      !(t.field === '' || ids.has(t.field)) ||
      typeof t.day !== 'string' ||
      !realDate(t.day) ||
      !jobs.includes(t.kind) ||
      !label(t.label, 120) ||
      typeof t.done !== 'boolean'
    )
      throw Error('Invalid task');
    taskIds.add(t.id);
    return {
      id: t.id,
      field: t.field,
      day: t.day,
      kind: t.kind,
      label: t.label,
      done: t.done,
    };
  });
  const books = readBooks(p.books, ids);
  const tests = readTests(p.tests, ids, realDate),
    stock = readStock(p.stock, realDate);
  const boundaries = readBoundaries(p.boundaries, ids);
  const feeding = readFeeding(p.feeding, realDate);
  const base: Plan = {
    ...(feeding ? { feeding } : {}),
    ...readWork(p, ids, realDate),
    ...(boundaries.length ? { boundaries } : {}),
    fields,
    tasks,
    ...(books?.length ? { books } : {}),
    ...(tests.length ? { tests } : {}),
    ...(stock.length ? { stock } : {}),
  };
  if (p.seasons === undefined) return attachTrade(base, p.trade, realDate);
  if (!Array.isArray(p.seasons)) throw Error('Invalid seasons');
  const seen = new Set<string>(),
    positions = new Set<string>();
  const seasons = p.seasons.map((row: SeasonRecord) => {
    if (
      !row ||
      !validId(row.id) ||
      seen.has(row.id) ||
      !ids.has(row.field) ||
      !slug(row.crop) ||
      !validSeason(row, realDate)
    )
      throw Error('Invalid season');
    const {
      id,
      field,
      year,
      slot,
      crop,
      status,
      sow,
      harvest,
      yieldTonnes,
      notes,
    } = row;
    const position = field + '/' + year + '/' + slot;
    if (positions.has(position)) throw Error('Duplicate season');
    positions.add(position);
    seen.add(id);
    return {
      id,
      field,
      year,
      slot,
      crop,
      status,
      sow,
      harvest,
      yieldTonnes,
      notes,
      ...(row.tracked === true ? { tracked: true as const } : {}),
    };
  });
  return attachTrade({ ...base, seasons }, p.trade, realDate);
}
export function removeField(plan: Plan, id: string): Plan {
  if (plan.trade?.lots.some((l) => l.field === id))
    throw Error('Remove linked harvest lots first.');
  return {
    ...(plan.feeding ? { feeding: plan.feeding } : {}),
    ...(plan.trade ? { trade: plan.trade } : {}),
    ...(plan.runs
      ? {
          runs: plan.runs.map((r) =>
            r.field === id ? { ...r, field: '' } : r,
          ),
        }
      : {}),
    ...(plan.boundaries
      ? { boundaries: plan.boundaries.filter((b) => b.field !== id) }
      : {}),
    ...(plan.machines ? { machines: plan.machines } : {}),
    ...(plan.stock ? { stock: plan.stock } : {}),
    ...(plan.tests ? { tests: plan.tests.filter((t) => t.field !== id) } : {}),
    ...(plan.books ? { books: plan.books.filter((b) => b.field !== id) } : {}),
    ...(plan.seasons
      ? { seasons: plan.seasons.filter((s) => s.field !== id) }
      : {}),
    fields: plan.fields.filter((f) => f.id !== id),
    tasks: plan.tasks.map((t) => (t.field === id ? { ...t, field: '' } : t)),
  };
}
export function replaceById<T extends { id: string }>(list: T[], item: T) {
  return list.some((x) => x.id === item.id)
    ? list.map((x) => (x.id === item.id ? item : x))
    : [...list, item];
}
export type Season = {
  crop: string;
  place: string;
  sow: string;
  harvest: string;
  source: string;
};
