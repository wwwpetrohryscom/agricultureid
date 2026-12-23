import { describe, it, expect } from 'vitest';
import {
  availability,
  availabilityCsv,
  initialWindow,
  monthDay,
  parseWindow,
  windowHash,
} from '@/lib/calendars/availability';
import { comparisonCrops, cropRecords } from '@/lib/calendars/explorer-data';

describe('Global Harvest Availability Explorer', () => {
  const wheat = cropRecords('wheat');
  it('uses the best single local match, even for adjacent or overlapping seasons', () => {
    const base = wheat[0]!;
    const rows = [
      { ...base, harvest: { begin: 'Jul 24', end: 'Jul 27' } },
      { ...base, harvest: { begin: 'Jul 28', end: 'Jul 30' } },
    ];
    expect(availability(rows, initialWindow).groups[0]!.best).toBe(4);
    expect(
      availability(rows, { ...initialWindow, full: true }).matches,
    ).toHaveLength(0);
    const a = availability(wheat, initialWindow);
    expect(a.groups.find((g) => g.code === 'BDI')!.best).toBe(1);
    expect(
      a.matches.find((m) => m.record.id === 'fao-wheat-bread-eth-eth003-1')!
        .covered,
    ).toBe(7);
    expect(availabilityCsv(initialWindow, a)).toContain('"7","1","Jul 30"');
  });
  it('keeps missing, excluded and out-of-season records separate', () => {
    const q = { ...initialWindow, from: '12-31', to: '01-01', seasonal: true };
    const base = wheat[0]!;
    const a = availability(
      [
        undefined,
        { begin: 'Jan 01', end: 'Dec 31' },
        { begin: 'Dec 01', end: 'Dec 12' },
        { begin: 'Dec 31', end: 'Jan 01' },
      ].map((harvest) => ({ ...base, harvest })),
      q,
    );
    expect([
      a.missing,
      a.annual,
      a.length,
      a.matches.length,
      a.groups[0]!.best,
    ]).toEqual([1, 1, 2, 1, 2]);
    expect(a.matches[0]!.ranges).toBe('Dec 31 – Jan 1');
  });
  it('accepts a single day and clamps days for month changes', () => {
    expect(monthDay(2, 31)).toBe('02-28');
    expect(
      availability(wheat, { ...initialWindow, from: '07-30' }).length,
    ).toBe(1);
    expect(
      availability(wheat, { ...initialWindow, from: '03-01', to: '02-28' })
        .length,
    ).toBe(365);
  });
  it('round trips each crop and rejects invalid links', () => {
    for (const { crop } of comparisonCrops) {
      const q = { ...initialWindow, crop, full: true, seasonal: true };
      expect(parseWindow(windowHash(q), comparisonCrops)).toEqual(q);
    }
    for (const hash of [
      '#crop=unknown',
      '#from=02-29&to=03-01',
      '#to=01-01',
      '#from=00-12&to=03-01',
      '#full=3',
    ])
      expect(parseWindow(hash, comparisonCrops)).toBeUndefined();
  });
});
