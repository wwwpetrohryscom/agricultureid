import { describe, it, expect } from 'vitest';
import { KEY } from '@/lib/library/store';
import {
  readPlan,
  PLAN_KEY,
  removeField,
  type Plan,
} from '@/lib/library/planner';
import { calendarFile } from '@/lib/library/calendar';
import {
  capture,
  exportBackup,
  importBackup,
  restore,
} from '@/lib/library/backup';
import {
  missingDates,
  repeats,
  type SeasonRecord,
} from '@/lib/library/rotation';
const season: SeasonRecord = {
  id: 'a',
  year: 2028,
  slot: 1,
  status: 'planned',
  field: 'one',
  crop: 'wheat',
  sow: '2027-10-25',
  harvest: '2028-07-14',
  notes: 'rain',
  yieldTonnes: null,
};
const plan: Plan = {
  fields: [
    { id: 'one', name: 'North', unit: 'ha', area: 18, crop: 'wheat', soil: '' },
  ],
  tasks: [
    {
      id: 'work',
      label: 'Sow crop',
      kind: 'Sowing',
      field: 'one',
      day: '2027-10-25',
      done: false,
    },
  ],
  seasons: [season],
};
const profiles = new Set(['/crops/wheat']);
const raw = JSON.stringify(plan);
const saved = [{ path: '/crops/wheat', title: 'Wheat' }];
const snapshot = {
  farm: raw,
  library: JSON.stringify({
    saved,
    remember: true,
    recent: [{ path: '/crops/oats', title: 'Oats' }],
  }),
};
const file = exportBackup(snapshot);
const text = JSON.stringify(file);
function memory() {
  const m = new Map<string, string>();
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => {
      m.set(k, v);
    },
    removeItem: (k: string) => {
      m.delete(k);
    },
  } as Storage;
}
describe('Backups', () => {
  it('round trips a plan with bookmarks and excludes reading data', () => {
    expect(importBackup(text, profiles)).toEqual(file);
    expect(text).not.toMatch(/recent|oats|remember/);
    expect(exportBackup({ farm: null, library: null }).plan).toEqual({
      fields: [],
      tasks: [],
    });
  });
  it('refuses other versions, unreadable content, invalid local paths and orphan tasks', () => {
    for (const bad of [
      { version: 2 },
      { format: 'x' },
      { plan: null },
      { plan: { ...plan, fields: [] } },
      { saved: [...saved, ...saved] },
      { saved: [{ path: '//example.net', title: 'test' }] },
      { saved: [{ path: '/tools/tool?foo', title: 'Test' }] },
    ])
      expect(() =>
        importBackup(JSON.stringify({ ...file, ...bad }), profiles),
      ).toThrow();
    expect(() => importBackup(text, new Set())).toThrow();
    expect(() => importBackup('{bad', profiles)).toThrow();
  });
  it('restores selected groups only and retains the local history settings', () => {
    const store = memory();
    store.setItem(KEY, snapshot.library);
    const a = { ...file, saved: [] };
    restore(store, capture(store), a, false, true);
    expect(store.getItem(PLAN_KEY)).toBeNull();
    const lib = JSON.parse(store.getItem(KEY)!);
    expect(lib.saved).toEqual([]);
    expect(lib.remember).toBe(true);
    expect(lib.recent[0].title).toBe('Oats');
    restore(store, capture(store), file, true, false);
    expect(readPlan(store.getItem(PLAN_KEY))).toEqual(plan);
    expect(JSON.parse(store.getItem(KEY)!)).toEqual(lib);
  });
  it('aborts stale previews and rolls back a failed second write', () => {
    const store = memory();
    const old = capture(store);
    store.setItem(KEY, snapshot.library);
    expect(() => restore(store, old, file, true, true)).toThrow(/changed/);
    const latest = capture(store),
      put = store.setItem;
    store.setItem = (k, v) => {
      if (k === PLAN_KEY) throw Error('quota');
      put(k, v);
    };
    expect(() =>
      restore(store, latest, { ...file, saved: [] }, true, true),
    ).toThrow(/failed/);
    expect(capture(store)).toEqual(latest);
  });
});
describe('Field records', () => {
  it('preserves older plans and removes only the deleted field’s records', () => {
    expect(readPlan(raw)).toEqual(plan);
    const old = { fields: plan.fields, tasks: plan.tasks };
    expect(readPlan(JSON.stringify(old))).toEqual(old);
    expect(removeField(plan, 'one')).toMatchObject({
      fields: [],
      seasons: [],
      tasks: [{ field: '' }],
    });
  });
  it('handles a zero yield, rejects duplicate positions, invalid dates and data for fallow', () => {
    const data = (changes: Partial<SeasonRecord>, more: SeasonRecord[] = []) =>
      readPlan(
        JSON.stringify({
          ...plan,
          seasons: [{ ...season, ...changes }, ...more],
        }),
      );
    expect(
      data({ status: 'recorded', yieldTonnes: 0 }).seasons?.[0]?.yieldTonnes,
    ).toBe(0);
    for (const bad of [
      { slot: 0 },
      { year: 2026 },
      { sow: '2028-11-15' },
      { field: 'unknown' },
      { crop: '' },
      { yieldTonnes: 5 },
      { status: 'recorded' as const, yieldTonnes: -1 },
    ])
      expect(() => data(bad)).toThrow();
    expect(() => data({}, [{ ...season, id: 'duplicate' }])).toThrow();
    expect(() =>
      data({}, [{ ...season, id: 'second', slot: 2 }]),
    ).not.toThrow();
  });
  it('flags repeats only across consecutive entries, respecting fallow, gaps and field boundaries', () => {
    const rows = [
      season,
      ...['wheat', 'barley', '', 'barley', 'wheat'].map((crop, i) => ({
        ...season,
        id: 's' + i,
        year: i === 4 ? 2036 : 2029 + i,
        crop,
      })),
      { ...season, id: 'other', field: 'two', year: 2029 },
    ];
    expect([...repeats(rows.reverse(), () => 'Poaceae')]).toEqual([
      ['s0', 'Same crop'],
      ['s1', 'Same family'],
    ]);
  });
  it('copies only missing operations for the same field', () => {
    expect(missingDates(season, plan.tasks)).toEqual([
      { kind: 'Harvest', day: '2028-07-14' },
    ]);
    expect(missingDates({ ...season, status: 'recorded' }, [])).toEqual([]);
  });
});
describe('iCalendar', () => {
  it('uses exclusive all-day ends, stable IDs, UTC timestamps and CRLF', () => {
    for (const [date, end] of [
      ['2028-02-29', '20280301'],
      ['2028-12-31', '20290101'],
    ] as const) {
      const data = calendarFile(
        [{ ...plan.tasks[0]!, day: date }],
        plan.fields,
        true,
        new Date('2027-01-03T03:04:05.001Z'),
      );
      expect(data).toContain(
        'UID:work@agricultureid.com\r\nDTSTAMP:20270103T030405Z',
      );
      expect(data).toContain('DTEND;VALUE=DATE:' + end);
      expect(data.endsWith('END:VCALENDAR\r\n')).toBe(true);
      expect(data).toContain('Sow crop · North');
    }
  });
  it('folds UTF-8 bytes safely, escapes delimiters and omits optional names', () => {
    const data = calendarFile(
      [
        {
          ...plan.tasks[0]!,
          label: 'Пшениця 🌾'.repeat(10) + '\\;,a\r\nEND:VEVENT',
        },
      ],
      plan.fields,
      false,
    );
    expect(data.split('\r\n').every((l) => Buffer.byteLength(l) <= 75)).toBe(
      true,
    );
    expect(data).not.toContain('North');
    expect(data.match(/\r\nEND:VEVENT/g)).toHaveLength(1);
    expect(data.replaceAll('\r\n ', '')).toContain(
      'Пшениця 🌾'.repeat(10) + '\\\\\\;\\,a\\nEND:VEVENT',
    );
  });
});
