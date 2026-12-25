import type { Plan } from './planner';
import { currencies, rounded } from './accounts';
import { numberIn } from './operations';

export const equipment = [
  'Tractor',
  'Combine',
  'Sprayer',
  'Seeder',
  'Truck',
  'Implement',
  'Pump',
  'Other',
] as const;
export const fuels = ['Diesel', 'Petrol', 'Biodiesel', 'LPG', 'Other'] as const;
export const activities = [
  'Tillage',
  'Sowing',
  'Fertilizing',
  'Spraying',
  'Irrigation',
  'Cultivation',
  'Harvest',
  'Transport',
  'Other work',
] as const;
export type Machine = {
  id: string;
  name: string;
  kind: (typeof equipment)[number];
  meter: number;
  interval: number | null;
  fuel: (typeof fuels)[number];
};
export type Activity = (typeof activities)[number];
export type Run = {
  id: string;
  kind: Activity | 'Fuel use' | 'Purchase' | 'Service';
  day: string;
  machine: string;
  field: string;
  ha: number | null;
  hours: number | null;
  fuel: Machine['fuel'];
  litres: number | null;
  price: number | null;
  currency: string;
  note: string;
};
export const isWork = (r: Pick<Run, 'kind'>) =>
  r.kind !== 'Purchase' && r.kind !== 'Service' && r.kind !== 'Fuel use';
export const isUsage = (r: Run) => r.litres !== null && r.kind !== 'Purchase';
export const costOf = (r: Run) =>
  r.price === null ? null : rounded((r.litres ?? 1) * r.price, r.currency);
export const byDay = (a: Run, b: Run) => b.day.localeCompare(a.day);
export const isV4 = (p: Plan) =>
  !!(p.boundaries?.length || p.machines?.length || p.runs?.length);
export function serviceInfo(machine: Machine, runs: Run[]) {
  const linked = runs.filter((r) => r.machine === machine.id).sort(byDay);
  const last = linked.find((r) => r.kind === 'Service');
  const hours = linked.reduce((a, r) => a + (r.hours ?? 0), 0);
  // A service closes the workday. A machine without history starts its cycle at the opening reading.
  const since = linked.reduce(
    (a, r) => (!last || r.day > last.day ? a + (r.hours ?? 0) : a),
    0,
  );
  const left =
    machine.interval === null
      ? null
      : Number((machine.interval - since).toFixed(4));
  return {
    last,
    hours,
    meter: machine.meter + hours,
    left,
    due: left !== null && left <= 0,
  };
}
export function activityTotals(runs: Run[]) {
  let ha = 0,
    hours = 0,
    used = 0,
    bought = 0,
    areaLitres = 0,
    area = 0,
    hourLitres = 0,
    runtime = 0,
    unknown = 0;
  const costs = new Map<string, number>(),
    purchases = new Map<string, number>(),
    service = new Map<string, number>();
  for (const r of runs) {
    if (isWork(r)) ha += r.ha ?? 0;
    hours += r.hours ?? 0;
    if (r.kind === 'Purchase') bought += r.litres!;
    if (isUsage(r)) {
      used += r.litres!;
      if (r.ha) {
        areaLitres += r.litres!;
        area += r.ha;
      }
      if (r.hours) {
        hourLitres += r.litres!;
        runtime += r.hours;
      }
    }
    if (r.litres !== null || r.kind === 'Service') {
      const value = costOf(r);
      if (value === null) {
        unknown++;
        continue;
      }
      const group =
        r.kind === 'Purchase'
          ? purchases
          : r.kind === 'Service'
            ? service
            : costs;
      group.set(
        r.currency,
        rounded((group.get(r.currency) ?? 0) + value, r.currency),
      );
    }
  }
  return {
    ha,
    hours,
    used,
    bought,
    perHa: area ? areaLitres / area : null,
    perHour: runtime ? hourLitres / runtime : null,
    costs,
    purchases,
    service,
    unknown,
  };
}
const validId = (x: string) =>
  typeof x === 'string' && /^[a-z0-9-]{1,150}$/.test(x);
function check(ok: unknown): asserts ok {
  if (!ok) throw Error('Invalid machine or activity');
}
const positive = (v: number | null) => numberIn(v, 1e8, 0.0001);
export function readWork(
  plan: Plan,
  fields: Set<string>,
  date: (s: string) => boolean,
) {
  const machines = plan.machines === undefined ? [] : plan.machines;
  const runs = plan.runs === undefined ? [] : plan.runs;
  check(Array.isArray(machines) && Array.isArray(runs));
  const ids = new Set<string>(),
    keys = new Set<string>();
  const fleet = machines.map(({ id, name, kind, meter, interval, fuel }) => {
    check(
      validId(id) &&
        !ids.has(id) &&
        typeof name === 'string' &&
        name.trim() &&
        name.length <= 90 &&
        equipment.includes(kind) &&
        fuels.includes(fuel) &&
        numberIn(meter, 1e8) &&
        (interval === null || positive(interval)),
    );
    ids.add(id);
    return { id, name, kind, meter, interval, fuel };
  });
  const log = runs.map((r: Run) => {
    const {
      id,
      machine,
      field,
      kind,
      day,
      ha,
      hours,
      fuel,
      litres,
      price,
      currency,
      note,
    } = r;
    check(
      validId(id) &&
        !keys.has(id) &&
        typeof day === 'string' &&
        date(day) &&
        typeof note === 'string' &&
        note.length <= 180,
    );
    keys.add(id);
    check(
      (machine === '' || ids.has(machine)) &&
        (field === '' || fields.has(field)) &&
        fuels.includes(fuel) &&
        currencies.includes(currency),
    );
    check(
      (price === null || numberIn(price, 1e9)) &&
        (hours === null || numberIn(hours, 24, 0.0001)) &&
        (ha === null || positive(ha)) &&
        (litres === null || positive(litres)),
    );
    if (kind === 'Service')
      check(
        machine &&
          field === '' &&
          litres === null &&
          ha === null &&
          hours === null,
      );
    else if (kind === 'Purchase')
      check(
        !machine && !field && ha === null && hours === null && litres !== null,
      );
    else if (kind === 'Fuel use') check(litres !== null);
    else
      check(
        activities.includes(kind) &&
          ha !== null &&
          (litres !== null || price === null),
      );
    check(price === null || numberIn(costOf(r)));
    return {
      id,
      machine,
      field,
      kind,
      day,
      ha,
      hours,
      fuel,
      litres,
      price,
      currency,
      note,
    };
  });
  return {
    ...(fleet.length ? { machines: fleet } : {}),
    ...(log.length ? { runs: log } : {}),
  };
}
