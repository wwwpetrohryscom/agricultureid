import { describe, it, expect } from 'vitest';
import {
  type Point,
  geometry,
  fromGeoJSON,
  toGeoJSON,
} from '@/lib/library/boundaries';
import {
  type Machine,
  type Run,
  serviceInfo,
  activityTotals,
} from '@/lib/library/fieldwork';
import { type Plan, readPlan, removeField } from '@/lib/library/planner';
import { hasFarm } from '@/lib/library/operations';
import { exportBackup, importBackup } from '@/lib/library/backup';
import { buildReport } from '@/lib/library/reports';

const points: Point[] = [
  [0, 0],
  [0.001, 0],
  [0.001, 0.001],
  [0, 0.001],
];
const m: Machine = {
  id: 'blue',
  name: 'Трактор',
  kind: 'Tractor',
  meter: 321,
  interval: 10,
  fuel: 'Diesel',
};
const job: Run = {
  id: 'one',
  kind: 'Tillage',
  field: 'north',
  machine: 'blue',
  day: '2025-03-10',
  ha: 8,
  hours: 4,
  fuel: 'Diesel',
  litres: 80,
  price: 50,
  currency: 'UAH',
  note: 'private-note-95021',
};
const second: Run = {
  ...job,
  id: 'two',
  day: '2025-03-12',
  ha: 2,
  hours: 6,
  litres: 50,
  price: null,
};
const purchase: Run = {
  ...job,
  id: 'three',
  field: '',
  machine: '',
  kind: 'Purchase',
  litres: 500,
  hours: null,
  ha: null,
  price: 1,
  currency: 'EUR',
};
const service: Run = {
  ...job,
  id: 'four',
  field: '',
  kind: 'Service',
  ha: null,
  litres: null,
  hours: null,
  price: 500,
};
const plan: Plan = {
  fields: [
    { id: 'north', name: 'North', unit: 'ha', area: 10, crop: '', soil: '' },
  ],
  tasks: [],
  boundaries: [{ field: 'north', points }],
  machines: [m],
  runs: [job, second, purchase, service],
};
const read = (data: unknown) => readPlan(JSON.stringify(data));
describe('local field map', () => {
  it('measures a WGS84 plot independently of ring direction', () => {
    const g = geometry(points);
    expect(g.ha).toBeCloseTo(1.2309072, 6);
    expect(g.perimeter).toBeCloseTo(443.7875, 3);
    expect(geometry([...points].reverse()).ha).toBeCloseTo(g.ha, 7);
  });
  it('supports concave fields and a single feature collection without retaining properties', () => {
    const shape: Point[] = [
      [0, 0],
      [0.001, 0],
      [0.0005, 0.0005],
      [0.001, 0.001],
      [0, 0.001],
    ];
    const f = JSON.parse(toGeoJSON(shape));
    expect(f.geometry.coordinates[0]).toEqual([...shape, shape[0]]);
    const imported = fromGeoJSON(
      JSON.stringify({
        type: 'FeatureCollection',
        features: [{ ...f, properties: { note: 'hidden' } }],
      }),
    );
    expect(imported).toEqual(shape);
    expect(toGeoJSON(imported)).not.toContain('hidden');
  });
  it('rejects holes, open rings, multiple geometries and non-polygon imports', () => {
    const ring = [...points, points[0]];
    for (const coordinates of [[points], [ring, ring], [], [[1, 2]]])
      expect(() =>
        fromGeoJSON(JSON.stringify({ type: 'Polygon', coordinates })),
      ).toThrow();
    expect(() =>
      fromGeoJSON('{"type":"Point","coordinates":[10,20]}'),
    ).toThrow();
  });
  it('rejects self-intersection, backtracking, duplicate vertices, implausible spans and bad references', () => {
    for (const bad of [
      [
        [0, 0],
        [1, 1],
        [0, 1],
        [1, 0],
      ],
      [
        [1, 1],
        [1, 0],
        [1, 0.5],
        [1.5, 2],
      ],
      points.slice(1, 3),
      [...points, [0, 0]],
      [
        [0, 0],
        [4, 0],
        [0, 1],
      ],
      [
        [0, 0],
        [0, 86],
        [1, 1],
      ],
    ])
      expect(() => geometry(bad as Point[])).toThrow();
    expect(() =>
      read({ ...plan, boundaries: [{ field: 'x', points }] }),
    ).toThrow();
    expect(() =>
      read({ ...plan, boundaries: [...plan.boundaries!, ...plan.boundaries!] }),
    ).toThrow();
  });
});
describe('activity, fleet and fuel', () => {
  it('uses a weighted rate across passes and excludes unmeasured area and unpriced costs', () => {
    const totals = activityTotals([
      ...plan.runs!,
      { ...job, litres: null, price: null },
      {
        ...job,
        kind: 'Fuel use',
        ha: null,
        hours: null,
        litres: 5,
        currency: 'USD',
      },
    ]);
    expect(totals).toMatchObject({
      perHa: 13,
      perHour: 13,
      bought: 500,
      used: 135,
      ha: 18,
      unknown: 1,
    });
    expect([...totals.costs]).toEqual([
      ['UAH', 4000],
      ['USD', 250],
    ]);
    expect([...totals.purchases]).toEqual([['EUR', 500]]);
    expect([...totals.service]).toEqual([['UAH', 500]]);
    expect(activityTotals([purchase]).perHa).toBeNull();
  });
  it('tracks hours after end-of-day service and recomputes when work is corrected', () => {
    expect(serviceInfo(m, [second, job])).toMatchObject({
      meter: 331,
      left: 0,
      due: true,
    });
    expect(serviceInfo(m, [second, service, job])).toMatchObject({
      meter: 331,
      left: 4,
      due: false,
    });
    expect(serviceInfo(m, [{ ...second, hours: 11 }, service])).toMatchObject({
      meter: 332,
      left: -1,
      due: true,
    });
    expect(serviceInfo({ ...m, interval: null }, [second])).toMatchObject({
      left: null,
      due: false,
    });
  });
  it('retains the work log and unlinks the field on deletion, including stand-alone purchases', () => {
    const p = read(removeField(plan, 'north'));
    expect(p.boundaries).toBeUndefined();
    expect(p.runs?.every((r) => !r.field)).toBe(true);
    expect(p.machines).toEqual([m]);
    expect(hasFarm(p)).toBe(true);
    expect(hasFarm({ fields: [], tasks: [], runs: [purchase] })).toBe(true);
    expect(hasFarm({ fields: [], tasks: [], machines: [m] })).toBe(true);
  });
  it('rejects stale references, impossible values, purchase double attribution and duplicate entries', () => {
    for (const change of [
      { day: '2024-02-31' },
      { machine: 'red' },
      { field: 'east' },
      { ha: 0 },
      { hours: 25 },
      { litres: -5 },
      { price: -1 },
      { currency: 'ABC' },
      { kind: 'Purchase' },
      { kind: 'Service' },
    ])
      expect(() => read({ ...plan, runs: [{ ...job, ...change }] })).toThrow();
    expect(() => read({ ...plan, runs: [job, job] })).toThrow();
    expect(() => read({ ...plan, machines: [m, m] })).toThrow();
  });
  it('round trips a full v4 backup and disallows a downgrade', () => {
    const file = exportBackup({ farm: JSON.stringify(plan), library: null });
    expect(file.version).toBe(4);
    expect(importBackup(JSON.stringify(file), new Set()).plan).toEqual(plan);
    expect(() =>
      importBackup(JSON.stringify({ ...file, version: 3 }), new Set()),
    ).toThrow();
  });
  it('exports measurements without precise locations or activity notes and scopes rows to field and date', () => {
    const p = {
      ...plan,
      boundaries: [
        {
          field: 'north',
          points: points.map(([x, y]): Point => [x + 20.2345789, y + 10]),
        },
      ],
    };
    const report = (field: string, y: number | null) =>
      buildReport(p, field, y, (s) => s, '2026-02-10', true, true).sheets;
    const all = report('', null);
    expect(JSON.stringify(all)).not.toMatch(/20\.2345789|private-note-95021/);
    expect(all.find((s) => s.title === 'Fuel tracker')?.rows).toHaveLength(3);
    expect(all.find((s) => s.title === 'Field boundaries')?.rows[0]?.[1]).toBe(
      4,
    );
    const scoped = report('north', 2025);
    expect(scoped.find((s) => s.title === 'Fuel tracker')?.rows).toHaveLength(
      2,
    );
    expect(scoped.map((s) => s.title)).not.toContain('Service history');
    expect(report('north', 2026).map((s) => s.title)).not.toContain(
      'Field operations',
    );
    expect(all.find((s) => s.title === 'Summary')?.rows).toHaveLength(0);
  });
});
