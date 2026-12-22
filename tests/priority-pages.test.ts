import { describe, expect, it } from 'vitest';
import { SEASON_PROGRESS } from '@/lib/calendars/season-progress';
import {
  comparisonCsv,
  productionComparison,
} from '@/lib/markets/production-comparison';
import { seriesForCommodity } from '@/lib/markets/registry';
import { requireSource } from '@/lib/sources/registry';
import { FIELD_CHECKS, followUpUrl } from '@/lib/tools/field-checks';
import { EXAMPLES } from '@/lib/tools/worked-examples';
import { TOOL_BY_SLUG } from '@/lib/tools/tools';
import { parseToolParams } from '@/lib/tools/query-params';

describe('Worked calculations and linked examples', () => {
  for (const [slug, expected] of [
    ['irrigation-volume-calculator', '6.9444'],
    ['water-removal-calculator', '6.977'],
    ['grain-moisture-shrink', '697.7'],
    ['plant-density-calculator', '22.22'],
  ] as const) {
    it(slug + ' links to an executable second calculation', () => {
      const check = FIELD_CHECKS.get(slug)!;
      const url = new URL(followUpUrl(slug)!, 'https://agricultureid.com');
      const target = EXAMPLES.get(slug)!.next;
      expect(url.pathname).toBe('/tools/' + target);
      expect(url.hash).toBe('#calculator');
      const values = parseToolParams(target, url.search);
      expect(values).toMatchObject(check.inputs);
      const result = TOOL_BY_SLUG.get(target)!.compute(values);
      expect(result.error).toBeUndefined();
      expect(result.outputs.map((v) => v.value)).toContain(expected);
      expect(requireSource(check.reference).url).toMatch(/^https:/);
    });
  }
  it('checks time, missing plants, wet basis and mass balance independently', () => {
    const check = (slug: string) => JSON.stringify(FIELD_CHECKS.get(slug));
    expect(check('irrigation-volume-calculator')).toContain(
      (Math.round(625000 / 25 / 60) % 60) + ' minutes',
    );
    expect(check('plant-density-calculator')).toContain(
      Math.round((45 / (10 * 0.75)) * 4046.8564224).toLocaleString('en'),
    );
    expect(check('grain-moisture-shrink')).toContain(
      ((140 / 940) * 100).toFixed(2) + '%',
    );
    const water = TOOL_BY_SLUG.get('water-removal-calculator')!.compute(
      EXAMPLES.get('water-removal-calculator')!.inputs,
    );
    const numbers = water.outputs.map((o) => Number(o.value));
    expect(numbers).toEqual([800, 200, 930.23, 130.23, 69.77]);
    expect(check('water-removal-calculator')).toContain(
      (800 / 0.86 - 800).toFixed(2),
    );
  });
});
describe('Reported progress', () => {
  for (const [slug, delta, pages] of [
    ['maize', [-6, 13], [1, 1]],
    ['wheat', [-1, -3], [6, 9]],
  ] as const) {
    it(slug + ' keeps weekly observations and average windows distinct', () => {
      const points = SEASON_PROGRESS.get(slug)!.points;
      expect(points.map((p) => p.percent - p.average)).toEqual(delta);
      expect(points.map((p) => p.page)).toEqual(pages);
      for (const point of points) {
        const year = Number(point.week.slice(-4));
        expect(point.period).toBe(year - 5 + '–' + (year - 1));
        expect(requireSource(point.source).url).toMatch(
          /\.nal\.usda\.gov\/.*\/prog\d+\.pdf$/,
        );
      }
    });
  }
});
describe('FAOSTAT production comparisons', () => {
  for (const [slug, gap, first, second] of [
    ['wheat-grain', 26807632, '+2.57%', '+2.48%'],
    ['maize-grain', 82712690, '-3.10%', '+2.10%'],
  ] as const) {
    it(
      slug + ' uses all five years and exports the same observed tonnes',
      () => {
        const pair = productionComparison(slug, seriesForCommodity(slug))!;
        expect(pair.rows.map((v) => v.year)).toEqual([
          2020, 2021, 2022, 2023, 2024,
        ]);
        expect(pair.description.length).toBeLessThanOrEqual(160);
        expect(pair.rows[4]?.gap).toBe(gap);
        expect(pair.answer).toContain(gap.toLocaleString('en'));
        expect([pair.changeA, pair.changeB]).toEqual([first, second]);
        const lines = comparisonCsv(pair).trimEnd().split('\r\n');
        expect(lines).toHaveLength(6);
        for (const [i, row] of pair.rows.entries()) {
          expect(row.gap).toBeCloseTo(row.a - row.b, 2);
          expect(lines[i + 1]).toContain(
            [row.year, row.a, row.b, row.gap].join('","'),
          );
          expect(lines[i + 1]).toContain(pair.source);
        }
      },
    );
  }
  it('omits a comparison when values are absent, estimated, or from the wrong series', () => {
    const slug = 'wheat-grain';
    const series = seriesForCommodity(slug).filter(
      (s) =>
        s.metric === 'productionQuantity' &&
        s.sourceDatasetId === 'faostat-production' &&
        ['IND', 'CHN'].includes(s.countryCode),
    );
    expect(productionComparison(slug, series.slice(1))).toBeUndefined();
    for (const patch of [
      { unit: 'kg' },
      { sourceSnapshotId: 'other' },
      { basis: 'marketing-year' as const },
      {
        observations: series[0]!.observations.map((o) => ({
          ...o,
          observationStatus: 'estimated' as const,
        })),
      },
    ]) {
      expect(
        productionComparison(slug, [{ ...series[0]!, ...patch }, series[1]!]),
      ).toBeUndefined();
    }
  });
});
