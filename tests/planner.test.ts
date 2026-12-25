import { it, expect, describe } from 'vitest';
import { existsSync } from 'node:fs';
import { PROFILE_PHOTOS } from '@/data/profile-photos';
import { contentTypeSorted, resolveImage } from '@/lib/content/registry';
import {
  areaValue,
  monthGrid,
  nextMonth,
  realDate,
  hectares,
  removeField,
  readPlan,
  replaceById,
  type Plan,
} from '@/lib/library/planner';
import { GET } from '@/app/my-agricultureid/seasons.json/route';
import { cropsWithCalendars, usableCalendars } from '@/lib/calendars/registry';
import type { Season } from '@/lib/library/planner';
const example: Plan = {
  fields: [
    {
      id: 'one',
      name: 'West',
      area: 2,
      unit: 'ac',
      crop: 'wheat',
      soil: 'loam-soil',
    },
  ],
  tasks: [
    {
      id: 'a',
      field: 'one',
      label: 'Check field',
      kind: 'Scouting',
      done: false,
      day: '2028-02-29',
    },
  ],
};
describe('Local farm plan', () => {
  it('uses civil dates with Monday first, including leap day and New Year', () => {
    expect(realDate('2028-02-29')).toBe(true);
    expect(realDate('2027-02-29')).toBe(false);
    expect(realDate('2027-04-31')).toBe(false);
    expect(realDate('2027-13-01')).toBe(false);
    expect(monthGrid('2028-02').at(-1)).toBe('2028-02-29');
    expect(monthGrid('2027-02')[0]).toBe('2027-02-01');
    expect(nextMonth('2026-12', 1)).toBe('2027-01');
    expect(nextMonth('2027-01', -1)).toBe('2026-12');
  });
  it('parses local decimal separators and normalises mixed area units', () => {
    expect(areaValue('2,5')).toBe(2.5);
    expect(hectares(example.fields[0]!)).toBeCloseTo(0.80937128448, 9);
    for (const s of ['0', '-1', '1,1.3', '2e5', 'Infinity'])
      expect(areaValue(s)).toBe(0);
  });
  it('retains task status and detaches tasks on field removal', () => {
    const task = { ...example.tasks[0]!, done: true };
    const p = removeField(
      { ...example, tasks: replaceById(example.tasks, task) },
      'one',
    );
    expect(readPlan(JSON.stringify(p))).toEqual({
      fields: [],
      tasks: [{ ...task, field: '' }],
    });
    expect(example.tasks[0]?.field).toBe('one');
  });
  it('rejects broken, duplicate and detached data', () => {
    expect(readPlan(JSON.stringify(example))).toEqual(example);
    for (const p of [
      { ...example, fields: [] },
      { ...example, fields: [...example.fields, ...example.fields] },
      { ...example, tasks: [...example.tasks, ...example.tasks] },
      { ...example, fields: [{ ...example.fields[0], area: -2 }] },
      { ...example, fields: [{ ...example.fields[0], crop: '../bad' }] },
    ])
      expect(() => readPlan(JSON.stringify(p))).toThrow();
    expect(() => readPlan('{bad')).toThrow();
  });
  it('supplies public windows for all calendar crops without private parameters', async () => {
    const entries: Season[] = await GET().json();
    expect(entries.length).toBe(usableCalendars().length);
    expect([...new Set(entries.map((r) => r.crop))].sort()).toEqual(
      cropsWithCalendars(),
    );
    expect(
      entries.every((s) => s.source && s.place && (s.sow || s.harvest)),
    ).toBe(true);
  });
});
it('keeps 214 unique credited images and qualifications for reference cards', () => {
  const urls = new Set<string>();
  const crops = new Set(
    contentTypeSorted('crop').map((item) => resolveImage(item)?.originalPage),
  );

  for (const kind of ['breed', 'cultivar', 'soil', 'fertilizer'] as const) {
    for (const item of contentTypeSorted(kind)) {
      const img = resolveImage(item)!;
      expect(img).toBe(PROFILE_PHOTOS[kind + ':' + item.slug]);
      expect(existsSync('public' + img.src)).toBe(true);
      expect(img.attribution).toBeTruthy();
      expect(img.licenseUrl).toMatch(/^https:\/\//);
      expect(img.identityConfidence).toBeDefined();
      if (img.identityConfidence !== 'exactEntity')
        expect(img.caption).toBeTruthy();
      expect(img.originalPage).toMatch(
        /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/,
      );
      expect(crops.has(img.originalPage), item.slug).toBe(false);
      urls.add(img.originalPage!);
    }
  }
  expect(urls.size).toBe(214);
});
