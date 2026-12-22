import { describe, it, expect } from 'vitest';
import { getComparison } from '@/lib/comparison/registry';
import { resolveComparison } from '@/lib/comparison/resolve';
import { yieldWindow } from '@/lib/comparison/yields';
import { DAIRY_RECORDS } from '@/lib/comparison/dairy';
import {
  allClimateObservations,
  waterForCountry,
} from '@/lib/climate/registry';
import { requireSource } from '@/lib/sources/registry';

describe('Editorial comparisons', () => {
  it('keeps the window tied to the common year and the source precision', () => {
    const r = resolveComparison(getComparison('americas-grain-exporters')!);
    const window = yieldWindow(r)!;
    expect(window.years).toEqual([2019, 2020, 2021, 2022, 2023]);
    expect(
      window.countries.map((c) => [
        c.id,
        c.value,
        Number(c.mean!.toFixed(2)),
        c.hasNextYear,
      ]),
    ).toEqual([
      ['USA', 8330, 8158.52, true],
      ['BRA', 5336.5, 5059.92, true],
      ['ARG', 3992.9, 4925.26, true],
      ['CAN', 3694.7, 3799.18, false],
    ]);
    expect(yieldWindow({ ...r, rows: [] })).toBeNull();
  });
  it('keeps published component weights separate from percentages', () => {
    expect(DAIRY_RECORDS.map((r) => r.id)).toEqual(
      getComparison('dairy-cattle-breeds')!.comparedEntityIds,
    );
    const [holstein, jersey] = DAIRY_RECORDS;
    expect(holstein.fat - jersey.fat).toBe(103);
    expect(jersey.fatPct).toBeGreaterThan(holstein.fatPct);
    expect(jersey.proteinPct).toBeGreaterThan(holstein.proteinPct);
    expect(DAIRY_RECORDS.map((r) => r.table).sort()).toEqual([1, 2, 3, 4, 5]);
  });
  it('resolves every reference and records the editorial date', () => {
    for (const key of [
      'temperate-cereals',
      'dairy-cattle-breeds',
      'americas-grain-exporters',
    ]) {
      const c = getComparison(key)!;
      expect(c.updatedAt).toBe('2026-12-22');
      expect(c.seo.description).toBe(c.purpose);
      for (const r of c.sourceReferences)
        expect(requireSource(r.sourceId).url).toMatch(/^https:/);
    }
  });
  it('reproduces the Journal counts and distinguishes an external source from an imputation', () => {
    const water = allClimateObservations().filter(
      (o) => o.sourceDatasetId === 'faostat-land-use-irrigation',
    );
    expect(water.length).toBe(7074);
    expect(
      ['A', 'I', 'X', 'E'].map(
        (flag) => water.filter((o) => o.sourceFlag === flag).length,
      ),
    ).toEqual([2676, 3160, 1238, 0]);
    expect(
      water
        .filter((o) => o.evidenceClass === 'external-statistic')
        .every((o) => o.sourceFlag === 'X'),
    ).toBe(true);
    expect(
      water
        .filter((o) => o.sourceFlag === 'X')
        .every((o) => o.evidenceClass === 'external-statistic'),
    ).toBe(true);
    expect(
      waterForCountry('United States of America')
        .filter(
          (o) =>
            o.metric === 'agricultureAreaActuallyIrrigated' &&
            ['2023', '2024'].includes(o.period),
        )
        .map((o) => [o.period, o.unit, o.value * 1000, o.sourceFlag]),
    ).toEqual([
      ['2023', '1000 ha', 21503040, 'A'],
      ['2024', '1000 ha', 21503040, 'I'],
    ]);
  });
});
