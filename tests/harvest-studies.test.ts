import { describe, expect, it } from 'vitest';
import { HARVEST_STUDIES, harvestStudy } from '@/lib/comparison/harvests';
import { comparisonsByType, getComparison } from '@/lib/comparison/registry';
import { resolveComparison } from '@/lib/comparison/resolve';
import { yieldWindow, CEREAL_YIELD } from '@/lib/comparison/yields';
import { COUNTRY_PROFILES } from '@/lib/geo/registry';
import { cerealHarvest } from '@/lib/geo/cereal-harvest';
import { timeSeries } from '@/lib/geo/snapshots';
import { requireSource } from '@/lib/sources/registry';

describe('National harvests', () => {
  it('pairs production with yield by country and year, without filling gaps', () => {
    expect(cerealHarvest('XXX')).toBeNull();
    for (const { countryCode } of COUNTRY_PROFILES) {
      const result = cerealHarvest(countryCode)!;
      expect(result.annual).toHaveLength(5);
      expect(result.previous?.year).toEqual(result.last.year - 1);
      for (const { year, tonnes, kg } of result.annual) {
        expect(tonnes).toBe(
          timeSeries('AG.PRD.CREL.MT', countryCode).find((r) => r.year === year)
            ?.value,
        );
        expect(kg).toBe(
          timeSeries(CEREAL_YIELD, countryCode).find((r) => r.year === year)
            ?.value,
        );
      }
    }
    expect(cerealHarvest('UKR')?.last).toEqual({
      year: 2024,
      tonnes: 55651880,
      kg: 5147.7,
    });
  });
  it('keeps output, yield and the last column of the mean on a common year', () => {
    for (const c of comparisonsByType('country')) {
      const table = resolveComparison(c);
      if (!c.indicators?.includes(CEREAL_YIELD)) {
        expect(c.indicators).not.toContain('AG.PRD.CREL.MT');
        expect(yieldWindow(table)).toBeNull();
        continue;
      }
      const window = yieldWindow(table)!;
      expect(window.end).toBe(
        table.rows.find((r) => r.key === 'AG.PRD.CREL.MT')?.year,
      );
      for (const col of window.countries) {
        expect(col.value).toBe(col.annual.at(-1));
        expect(col.mean).toBe(
          col.annual.every((v) => v != null)
            ? col.annual.reduce<number>((a, v) => a + v!, 0) / 5
            : null,
        );
      }
    }
  });
  it('exposes 21 named products with both national observations and traceable units', () => {
    const products = new Set<string>();
    expect(harvestStudy('temperate-cereals')).toBeUndefined();
    for (const slug of Object.keys(HARVEST_STUDIES)) {
      expect(getComparison(slug)?.entityType).toBe('crop');
      const { tables, study } = harvestStudy(slug)!;
      expect(requireSource(study.source).url).toMatch(/^https:/);
      expect(new Set(tables.map((t) => t.country.slug)).size).toBe(2);
      for (const { rows } of tables) {
        expect(rows.map((r) => r.product)).toEqual(
          study.products.map(([id]) => id),
        );
        for (const r of rows) {
          products.add(r.product);
          expect(r.name).not.toMatch(/[,\r\n]/);
          expect(r.tonnes).toBeGreaterThan(0);
          expect(r.area).toBeGreaterThan(0);
          expect(r.yieldKg).toBeGreaterThan(0);
        }
      }
    }
    expect(products.size).toBe(21);
    expect(
      harvestStudy('major-oilseeds')!
        .tables.map((t) => t.rows[0]!.tonnes)
        .reduce((a, b) => a - b),
    ).toBe(25637328);
  });
});
