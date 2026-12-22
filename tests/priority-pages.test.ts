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
    ['seed-rate-calculator', '77'],
    ['moisture-content-converter', '60'],
    ['irrigation-flow-time-calculator', '450'],
    ['production-area-yield-calculator', '5,353.1'],
  ] as const) {
    it(slug + ' links to an executable second calculation', () => {
      const check = FIELD_CHECKS.get(slug)!;
      const url = new URL(followUpUrl(slug)!, 'https://agricultureid.com');
      const target = check.target ?? EXAMPLES.get(slug)!.next;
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
    ['rice', [29, 19], [3, 8]],
    ['soybean', [1, 15], [2, 3]],
    ['sorghum', [10, 7], [5, 4]],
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
    ['rice-paddy', 10337864.16, '+4.87%', '+0.45%'],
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

describe('Calculator modes and field checks', () => {
  for (const [slug, mode, query, hidden, output] of [
    [
      'irrigation-flow-time-calculator',
      'time',
      'flow=25&volume=450',
      'hours',
      '5',
    ],
    [
      'production-area-yield-calculator',
      'production',
      'area=60&yield=6',
      'production',
      '360',
    ],
  ] as const) {
    it(
      slug + ' uses the first visible mode on first input and incomplete links',
      () => {
        const tool = TOOL_BY_SLUG.get(slug)!;
        expect(parseToolParams(slug, '').solve).toBe(mode);
        for (const prefix of ['', 'solve=&', 'solve=invalid&']) {
          const values = parseToolParams(slug, prefix + query);
          const fields = tool.fields.filter(
            (f) => !f.showIf || f.showIf(values),
          );
          expect(fields.map((f) => f.key)).not.toContain(hidden);
          expect(fields).toHaveLength(3);
          expect(tool.compute(values).outputs[0]!.value).toBe(output);
        }
      },
    );
  }
  it('counts establishment losses once and rounds packages after summing the field', () => {
    const slug = 'seed-rate-calculator';
    const inputs = EXAMPLES.get(slug)!.inputs;
    const tool = TOOL_BY_SLUG.get(slug)!;
    expect(tool.compute(inputs).outputs).toEqual(
      tool.compute({ ...inputs, germ: '100', estab: '72' }).outputs,
    );
    const kg = Number(tool.compute(inputs).outputs.at(-1)?.value) * 12;
    expect(kg).toBe(1920);
    const check = FIELD_CHECKS.get(slug)!;
    expect(check.inputs.total).toBe(String(kg));
    expect(Math.ceil(kg / 25) * 25 - kg).toBe(5);
    expect(
      TOOL_BY_SLUG.get(check.target!)!
        .compute(check.inputs)
        .outputs.map((o) => o.value),
    ).toEqual(['77', '20']);
  });
  it('conserves water, dry matter and net irrigation volume', () => {
    const dry = FIELD_CHECKS.get('moisture-content-converter')!;
    expect(
      TOOL_BY_SLUG.get('dry-matter-calculator')!
        .compute(dry.inputs)
        .outputs.map((o) => o.value),
    ).toEqual(['40', '40', '60', '100']);
    const net = FIELD_CHECKS.get('irrigation-flow-time-calculator')!;
    expect(Number(net.inputs.depth) * Number(net.inputs.area) * 10).toBe(
      ((25 * 3600 * 5) / 1000) * 0.8,
    );
  });
  it('compares paddy harvests on the same basis when the larger producer changes', () => {
    const pair = productionComparison(
      'rice-paddy',
      seriesForCommodity('rice-paddy'),
    )!;
    expect(pair.rows.map((v) => Math.sign(v.gap))).toEqual([-1, -1, -1, 1, 1]);
    expect(pair.answer).toContain('217,867,864.16 tonnes of paddy rice');
    expect(pair.answer).not.toContain('export');
  });
});
