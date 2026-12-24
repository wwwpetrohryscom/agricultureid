import { describe, it, expect } from 'vitest';
import { comparisonCrops, cropRecords } from '@/lib/calendars/explorer-data';
import { diversificationStudies } from '@/lib/calendars/diversification-studies';
import { studyRows } from '@/lib/calendars/season-comparison';
import { zoneComparisons } from '@/data/calendars/zone-review';
import { dateRanges } from '@/lib/calendars/overlap';
import {
  diversify,
  initialDiversification,
  parseDiversification,
  diversificationHash,
  combinationsCsv,
  diversityCsv,
} from '@/lib/calendars/diversification';

describe('Harvest diversification', () => {
  it('traces 278 zone checks including 120 country-unique matches', () => {
    expect(new Set(zoneComparisons.map((z) => z.activity)).size).toBe(11);
    expect(zoneComparisons.reduce((a, z) => a + z.total, 0)).toBe(278);
    expect(zoneComparisons.reduce((a, z) => a + z.unique, 0)).toBe(120);
    for (const z of zoneComparisons) {
      expect(z.number).not.toBe(z.lookup);
      expect(z.unique).toBeLessThanOrEqual(z.byNumber);
      expect(z.byNumber).toBeGreaterThan(z.byLabel);
      expect(z.reference).toMatch(
        /^https:\/\/www\.(minader\.cm|minagri\.gov\.rw|zamstats\.gov\.zm)\//,
      );
    }
  });
  it('round-trips full selections and rejects malformed or unrelated pairs', () => {
    const q = initialDiversification,
      hash = diversificationHash(q);
    expect(parseDiversification(hash, comparisonCrops)).toEqual(q);
    for (const bad of [
      '&drop=MAR,TCD&drop=MAR,TCD',
      '&target=0',
      '&unknown=1',
      '&target=366',
      '&target=1.2',
      '&drop=MAR,XXX',
      '&drop=MAR,MAR',
      '&drop=TCD',
      '&drop=MAR,TCD,PAK',
      '&origins=MAR,PAK',
    ])
      expect(
        parseDiversification(
          '#crop=cucumber&origins=MAR,TCD,PAK' + bad,
          comparisonCrops,
        ),
      ).toBeUndefined();
    expect(
      diversify(cropRecords('cucumber'), { ...q, origins: ['XXX'] }).invalid,
    ).toBe(true);
  });
  it('distinguishes a selected loss from dates that survive every pair', () => {
    const q = initialDiversification,
      r = diversify(cropRecords(q.crop), q);
    expect([
      r.covered,
      r.stable.length,
      r.selected?.count,
      r.selected?.lost,
    ]).toEqual([365, 60, 334, 31]);
    expect(dateRanges(r.lostDates)).toEqual(['May 1 – May 31']);
    expect(r.sufficient?.keep).toEqual(['MAR', 'TCD']);
    expect(r.exact?.keep).toHaveLength(3);
    expect(diversityCsv(q, r).trim().split('\r\n')).toHaveLength(366);
    expect(combinationsCsv(q, r).trim().split('\r\n')).toHaveLength(16);
    expect(r.months.flatMap((m) => m.dates)).toEqual(r.timeline);
  });
  it('counts unique origins, preserves winter boundaries and distinguishes empty dates', () => {
    const a = {
      ...cropRecords('onion')[0]!,
      code: 'AAA',
      harvest: { begin: 'Dec 31', end: 'Jan 02' },
    };
    const b = { ...a, code: 'BBB', harvest: undefined };
    const c = {
      ...a,
      code: 'CCC',
      harvest: { begin: 'Jan 01', end: 'Dec 31' },
    };
    const q = {
      crop: a.crop,
      annual: false,
      target: 4,
      origins: ['AAA', 'BBB', 'CCC'],
    };
    const rows = [a, { ...a, id: 'repeat' }, b, c];
    const r = diversify(rows, q);
    expect([
      r.covered,
      r.missing,
      r.excluded,
      r.shared,
      r.stable.length,
    ]).toEqual([3, 1, 1, 0, 0]);
    expect(r.sufficient).toBeUndefined();
    expect(diversify(rows, { ...q, annual: true }).covered).toBe(365);
    expect(diversify(rows, { ...q, origins: ['BBB'] }).exact).toBeUndefined();
    expect(
      diversify(rows, { ...q, origins: ['AAA'] }).selected,
    ).toBeUndefined();
    const two = diversify(rows, { ...q, origins: ['AAA', 'BBB'] });
    expect(two.selected?.keep).toEqual([]);
    expect(dateRanges(two.lostDates)).toEqual(['Dec 31 – Jan 2']);
  });
  it('tests all 63 subsets of six countries, including tied minima', () => {
    const q = {
      crop: 'turnip',
      origins: ['NER', 'PAK', 'TGO', 'TUN'],
      annual: false,
      target: 304,
    };
    const rows = cropRecords(q.crop);
    const r = diversify(rows, q);
    expect(
      r.groups.filter((g) => g.keep.length === 2 && g.count === 304),
    ).toHaveLength(4);
    const more = diversify(rows, {
      ...q,
      origins: r.options.slice(0, 6).map((o) => o.code),
    });
    expect(more.groups).toHaveLength(63);
    expect(more.pairs).toHaveLength(15);
  });
  for (const [i, s] of diversificationStudies.entries())
    it(s.slug, () => {
      const rows = studyRows(s);
      const crop = rows[0]!.crop;
      const origins = Array.from(new Set(rows.map((t) => t.code)));
      const q = { crop, origins, target: 300, annual: false };
      const r = diversify(cropRecords(crop), q);
      expect(diversify(rows, q).daily).toEqual(r.daily);
      expect([
        r.covered,
        r.stable.length,
        r.pairs[0]!.count,
        r.pairs.at(-1)!.count,
        r.exact!.keep.length,
      ]).toEqual(expected[i]);
      expect(r.pairs).toHaveLength(6);
      for (const g of r.groups) {
        const count = r.daily.filter((v) =>
          v.some((code) => g.keep.includes(code)),
        ).length;
        expect(g.count).toBe(count);
        expect(r.lostDays(g.bits)).toHaveLength(r.covered - count);
      }
      const losses = r.pairs.map((g) => new Set(r.lostDays(g.bits)));
      expect(r.stable).toEqual(
        r.daily.flatMap((cs, d) =>
          cs.length && losses.every((l) => !l.has(d)) ? [d] : [],
        ),
      );
    });
});
// Independent date-set totals: covered, three or more, shortest and longest pair, minimum size.
const expected = [
  [337, 15, 123, 259, 4],
  [223, 71, 93, 223, 2],
  [277, 31, 129, 268, 3],
  [245, 31, 96, 244, 3],
  [365, 63, 138, 365, 1],
  [258, 78, 159, 258, 2],
  [234, 35, 116, 233, 3],
  [365, 48, 72, 365, 1],
  [365, 61, 199, 335, 3],
  [365, 61, 155, 365, 2],
  [309, 45, 150, 259, 3],
  [334, 61, 153, 273, 3],
  [365, 60, 123, 334, 3],
  [365, 92, 184, 335, 3],
  [304, 61, 182, 304, 2],
  [274, 59, 120, 243, 3],
];
