import { describe, expect, it } from 'vitest';
import { EXAMPLES, EXAMPLES_UPDATED } from '@/lib/tools/worked-examples';
import { TOOL_BY_SLUG } from '@/lib/tools/tools';
import { isValidFieldValue, parseToolParams } from '@/lib/tools/query-params';
import { requireSource } from '@/lib/sources/registry';
import {
  commoditiesWithMarketData,
  rankedByLatest,
  seriesForCommodity,
} from '@/lib/markets/registry';
import {
  marketAnswer,
  marketCopy,
  MARKET_PAGE_UPDATED,
} from '@/lib/markets/page-copy';
import { allRoutes } from '@/lib/seo/routes';

describe('Worked examples', () => {
  it('converts density with the reciprocal area factor', () => {
    const tool = TOOL_BY_SLUG.get('plant-density-calculator')!;
    for (const [row, inrow, acre] of [
      ['0.75', '0.20', '26,979'],
      ['1', '1', '4,047'],
      ['0.5', '0.2', '40,469'],
    ] as const) {
      const result = tool.compute({ row, inrow });
      expect(result.outputs.find((x) => x.unit === 'plants/acre')?.value).toBe(
        acre,
      );
    }
  });
  const expected: Record<string, string[]> = {
    'irrigation-volume-calculator': ['500', '625'],
    'irrigation-flow-time-calculator': ['5', '90'],
    'grain-moisture-shrink': ['6.977'],
    'packaging-quantity-estimator': ['45', '12'],
    'water-removal-calculator': ['69.77', '930.23'],
    'dry-matter-calculator': ['800', '200'],
    'moisture-content-converter': ['20', '25'],
    'plant-density-calculator': ['26,979', '66,667'],
    'row-spacing-calculator': ['25'],
    'seed-rate-calculator': ['400', '160'],
    'production-area-yield-calculator': ['6', '6,000'],
  };
  for (const [slug, example] of EXAMPLES) {
    it(slug + ' matches the live formula, valid inputs and reference', () => {
      const tool = TOOL_BY_SLUG.get(slug)!;
      const defaults = parseToolParams(slug, '');
      const values = { ...defaults, ...example.inputs };
      for (const [key, value] of Object.entries(example.inputs)) {
        const field = tool.fields.find((f) => f.key === key)!;
        expect(isValidFieldValue(field, value)).toBe(true);
        expect(field.showIf?.(values) ?? true).toBe(true);
      }
      const result = tool.compute(values);
      expect(result.error).toBeUndefined();
      for (const number of expected[slug]!) {
        expect(result.outputs.map((o) => o.value)).toContain(number);
        expect(example.answer).toContain(number);
      }
      expect(requireSource(example.source).url).toMatch(/^https:/);
      expect(TOOL_BY_SLUG.has(example.next)).toBe(true);
      expect(example.snippet.length).toBeLessThanOrEqual(160);
    });
  }
});
describe('Market coverage and sitemap', () => {
  it('keeps dates tied to the changed routes', () => {
    const dates = new Map(allRoutes().map((r) => [r.path, r.lastModified]));
    for (const slug of EXAMPLES.keys())
      expect(dates.get('/tools/' + slug)).toBe(
        slug === 'packaging-quantity-estimator'
          ? '2026-12-23'
          : EXAMPLES_UPDATED,
      );
    expect(dates.get('/privacy')).not.toBe(EXAMPLES_UPDATED);
    expect(
      dates.get('/agricultural-markets/maize-grain')! >= MARKET_PAGE_UPDATED,
    ).toBe(true);
  });
  it('represents only the metrics available for each product', () => {
    const brown = marketCopy('Brown Rice', seriesForCommodity('brown-rice'));
    expect(brown.title).toContain('trade');
    expect(brown.title + brown.description).not.toMatch(
      /production|prices|yield|stocks/i,
    );
    const cassava = marketCopy(
      'Cassava Roots',
      seriesForCommodity('cassava-roots'),
    );
    expect(cassava.title + cassava.description).not.toMatch(/trade/i);
    expect(marketAnswer('nonexistent', 'Missing')).toBeUndefined();
  });
  it('supports each summary with the same period, population, units and status as the linked ranking', () => {
    for (const slug of commoditiesWithMarketData()) {
      const summary = marketAnswer(slug, slug)!;
      expect(summary, slug).toBeDefined();
      const rows = rankedByLatest(slug, summary.metric, summary.dataset);
      expect(rows.length).toEqual(summary.count);
      expect(summary.answer).toContain(rows.length + ' countries');
      expect(summary.answer).toContain(String(summary.year));
      expect(summary.answer).not.toMatch(/global|worldwide/i);
      expect(summary.source).toMatch(/^https:\/\/www.fao.org\//);
      for (const { observation: o } of rows.slice(0, 2)) {
        expect(o.period.year).toBe(summary.year);
        expect(o.period.basis).toBe('calendar-year');
        expect(o.unit).toBe('t');
        expect(summary.answer).toContain(
          o.value.toLocaleString('en', { maximumFractionDigits: 2 }) +
            ' tonnes, ' +
            o.observationStatus,
        );
      }
    }
  });
});
