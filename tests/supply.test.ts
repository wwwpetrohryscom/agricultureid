import { describe, it, expect } from 'vitest';
import {
  sessionReviews,
  withSeasonReview,
} from '@/data/calendars/session-review';
import { FAO_CALENDAR_ENTRIES } from '@/data/calendars/fao';
import {
  parseSupply,
  initialSupply,
  dailyCsv,
  supplyCalendar,
  supplyHash,
} from '@/lib/calendars/supply';
import type { HarvestRecord } from '@/lib/calendars/explorer';
import { dates } from '@/lib/calendars/overlap';
import { studyRows } from '@/lib/calendars/season-comparison';
import { supplyStudies } from '@/lib/calendars/supply-studies';
describe('FAO paired season review', () => {
  it('accounts for every missing operation and preserves all previously published endpoints', () => {
    const gaps = FAO_CALENDAR_ENTRIES.filter(
      (e) => !e.harvestWindow || !e.sowingWindow,
    );
    expect(gaps.length).toBe(284);
    expect(new Set(gaps.map((e) => e.id))).toEqual(
      new Set(sessionReviews.keys()),
    );
    let harvest = 0,
      planting = 0,
      left = 0;
    for (const entry of gaps) {
      const [status, , , , operation, source, verified] = sessionReviews.get(
        entry.id,
      )!;
      const known = entry.harvestWindow ?? entry.sowingWindow!;
      expect(known.begin + ' - ' + known.end).toBe(source);
      expect(operation).toBe(entry.sowingWindow ? 'harvest' : 'planting');
      const revised = withSeasonReview(entry);
      expect(revised).toMatchObject(entry);
      if (status !== 'paired') {
        expect(verified).toBe('');
        expect(revised).toBe(entry);
        left++;
        continue;
      }
      const value =
        operation === 'harvest' ? revised.harvestWindow : revised.sowingWindow;
      expect(dates(value)?.size).toBeGreaterThan(0);
      expect(value!.begin + ' - ' + value!.end).toBe(verified);
      if (operation === 'harvest') harvest++;
      else planting++;
    }
    expect([harvest, planting, left]).toEqual([168, 64, 52]);
  });
});
describe('Supply calendar', () => {
  const rows = studyRows(
    supplyStudies.find((s) => s.slug.startsWith('sunflower-'))!,
  );
  it('counts unique days and joins New Year gaps only when the endpoints meet', () => {
    const result = supplyCalendar([...rows, ...rows], initialSupply);
    expect([result.covered, result.shared, result.gaps]).toEqual([
      304,
      0,
      ['Aug 1 – Sep 30'],
    ]);
    expect(
      supplyCalendar(rows, { ...initialSupply, origins: ['MAR'] }).gaps,
    ).toEqual(['Aug 1 – May 31']);
    expect(dailyCsv(initialSupply, result).trim().split('\r\n')).toHaveLength(
      366,
    );
  });
  it('counts countries, handles repeats and keeps missing dates separate', () => {
    const test: HarvestRecord[] = [
      ...rows,
      { ...rows[0]!, code: 'MMR' },
      { ...rows[0]!, harvest: undefined },
      { ...rows[1]!, harvest: { begin: 'Jan 01', end: 'Dec 31' } },
    ];
    const result = supplyCalendar(test, initialSupply);
    expect([
      result.excluded,
      result.missing,
      result.shared,
      result.covered,
    ]).toEqual([1, 1, 92, 304]);
    expect(result.monthly.reduce((n, m) => n + m.covered, 0)).toEqual(
      result.covered,
    );
    expect(
      supplyCalendar(test, { ...initialSupply, annual: true }).covered,
    ).toBe(365);
  });
  it('validates fragments and restores the selected origins', () => {
    const choices = [initialSupply];
    expect(parseSupply(supplyHash(initialSupply), choices)).toEqual(
      initialSupply,
    );
    for (const bad of [
      '#crop=unknown',
      '#crop=sunflower&origins=MLI,MLI',
      '#crop=sunflower&annual=no',
      '#crop=sunflower&origins=FOO,BAR,EGY,MAR,MLI,MMR,SWZ',
    ])
      expect(parseSupply(bad, choices)).toBeUndefined();
    expect(
      supplyCalendar(rows, { ...initialSupply, origins: ['XXX'] }).invalid,
    ).toBe(true);
  });
});
