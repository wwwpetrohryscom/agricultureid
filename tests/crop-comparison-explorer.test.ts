import { describe, it, expect } from 'vitest';
import { cropRecords, comparisonCrops } from '@/lib/calendars/explorer-data';
import { usableCalendars } from '@/lib/calendars/registry';
import { overlapRanges, sharedDates } from '@/lib/calendars/overlap';

describe('Crop comparison explorer', () => {
  it('exposes every published source row exactly once, with explicit country coverage', () => {
    const rows = comparisonCrops.flatMap((c) => {
      const group = cropRecords(c.crop);
      expect(group.length).toBe(c.records);
      expect(new Set(group.map((r) => r.code)).size).toBe(c.countries);
      expect(group.every((r) => r.name === c.name && r.crop === c.crop)).toBe(
        true,
      );
      return group;
    });
    expect(rows.map((r) => r.id).sort()).toEqual(
      usableCalendars()
        .map((r) => r.id)
        .sort(),
    );
    expect(cropRecords('unknown')).toEqual([]);
  });
  it('joins New Year, preserves split intersections and does not invent a missing period', () => {
    const year = { begin: 'Jan 01', end: 'Dec 31' },
      winter = { begin: 'Dec 31', end: 'Jan 02' };
    expect(overlapRanges(winter, year)).toEqual(['Dec 31 – Jan 2']);
    expect(overlapRanges(year, year)).toEqual(['Jan 1 – Dec 31']);
    expect(overlapRanges(winter, { begin: 'Jan 02', end: 'Dec 31' })).toEqual([
      'Jan 2',
      'Dec 31',
    ]);
    expect(
      overlapRanges(
        { begin: 'Feb 01', end: 'Nov 01' },
        { begin: 'Oct 01', end: 'Mar 01' },
      ),
    ).toEqual(['Feb 1 – Mar 1', 'Oct 1 – Nov 1']);
    expect(overlapRanges(winter, { begin: 'Jan 03', end: 'Dec 30' })).toEqual(
      [],
    );
    expect(overlapRanges(year, undefined)).toBeUndefined();
    expect(sharedDates(winter, undefined)).toBeUndefined();
  });
  it('keeps a single shared day when one window opens as the other closes', () => {
    const values = cropRecords('avocado');
    const a = values.find((r) => r.id === 'fao-avocado-chl-chl003')!;
    const b = values.find((r) => r.id === 'fao-avocado-tls-tls003')!;
    expect(overlapRanges(a.harvest, b.harvest)).toEqual(['Aug 1']);
    expect(sharedDates(a.harvest, b.harvest)?.count).toBe(1);
  });
});
