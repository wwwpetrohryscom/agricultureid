import { describe, it, expect } from 'vitest';
import { comparisonCrops, cropRecords } from '@/lib/calendars/explorer-data';
import { concentrationStudies } from '@/lib/calendars/concentration-studies';
import { studyRows } from '@/lib/calendars/season-comparison';
import { activityChecks } from '@/data/calendars/activity-review';
import {
  concentrate,
  parseConcentration,
  concentrationHash,
  initialConcentration,
  concentrationDaysCsv,
  countrySharesCsv,
  concentrationMonthsCsv,
} from '@/lib/calendars/concentration';
describe('Harvest concentration', () => {
  it('traces the unmatched FAO cases back to individual queries and calendars', () => {
    expect(new Set(activityChecks.map((z) => z.id)).size).toBe(37);
    const records = activityChecks.flatMap((z) => z.records);
    expect(new Set(records.map((r) => r.id)).size).toBe(40);
    expect(new Set(records.map((r) => r.crop)).size).toBe(15);
    for (const z of activityChecks) {
      const params = new URL(z.url).searchParams;
      expect(params.get('aez')).toBe(z.id.slice(3, 6));
      expect(params.get('crop')).toBe(z.id.slice(-4));
      for (const r of z.records)
        expect(cropRecords(r.crop).some((row) => row.id === r.id)).toBe(true);
    }
  });
  it('round trips selections and rejects ambiguous or invalid links', () => {
    const q = { ...initialConcentration, focus: 'PAK', annual: true };
    expect(parseConcentration(concentrationHash(q), comparisonCrops)).toEqual(
      q,
    );
    for (const h of ['&focus=TUN', '&annual=1', '&foo=10', '&crop=rice'])
      expect(
        parseConcentration(concentrationHash(q) + h, comparisonCrops),
      ).toBeUndefined();
    expect(
      parseConcentration(
        '#crop=rice&origins=CHL,EGY&focus=UGA',
        comparisonCrops,
      ),
    ).toBeUndefined();
  });
  it('retains the calendar boundary, counts each origin once and separates missing from excluded', () => {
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
    const rows = [a, a, b, c],
      q = { crop: a.crop, annual: false, origins: ['BBB', 'CCC'] };
    const none = concentrate(rows, q);
    expect([
      none.covered,
      none.score,
      none.missing,
      none.excluded,
      none.selected!.share,
    ]).toEqual([0, null, 1, 1, null]);
    const one = concentrate(rows, { ...q, origins: ['AAA'] });
    expect([
      one.covered,
      one.single,
      one.score,
      one.selected!.after.score,
    ]).toEqual([3, 3, 10000, null]);
    expect(concentrate(rows, { ...q, annual: true }).covered).toBe(365);
    const same = concentrate([a, a, { ...a, code: 'BBB' }], {
      ...q,
      origins: ['BBB', 'AAA'],
    });
    expect([
      same.selected!.code,
      same.single,
      same.score,
      same.selected!.weighted,
    ]).toEqual(['AAA', 0, 5000, 1.5]);
  });
  // Checked independently on inclusive non-leap dates. Expected per country
  // in rank order: ISO3, sixtieths of a day, exclusive dates, remaining index.
  const expected: Record<string, unknown> = {
    barley: [
      306,
      228,
      3527,
      [
        ['UGA', 7830, 92, 5078],
        ['ECU', 6360, 90, 5621],
        ['CHL', 4140, 46, 5125],
        ['TZA', 30, 0, 3535],
      ],
    ],
    wheat: [
      280,
      248,
      4613,
      [
        ['UGA', 10230, 162, 5251],
        ['MLI', 4890, 74, 7039],
        ['TLS', 1170, 12, 5160],
        ['BDI', 510, 0, 4983],
      ],
    ],
    rice: [
      307,
      223,
      3693,
      [
        ['ECU', 9750, 139, 4145],
        ['ETH', 4740, 45, 5168],
        ['EGY', 2100, 9, 4430],
        ['CHL', 1830, 30, 4436],
      ],
    ],
    sorghum: [
      346,
      254,
      2848,
      [
        ['MDG', 8160, 136, 3538],
        ['BOL', 5190, 71, 3740],
        ['TCD', 4650, 47, 3560],
        ['MMR', 2760, 0, 3388],
      ],
    ],
    sunflower: [
      365,
      262,
      7398,
      [
        ['TZA', 18650, 262, 6825],
        ['MAR', 2600, 0, 9281],
        ['PRK', 330, 0, 7654],
        ['TUN', 320, 0, 7538],
      ],
    ],
    soybean: [
      334,
      243,
      2846,
      [
        ['GNQ', 7200, 120, 3788],
        ['SLE', 6450, 62, 3569],
        ['MAR', 3660, 61, 3760],
        ['MLI', 2730, 0, 3723],
      ],
    ],
    sesame: [
      192,
      134,
      6684,
      [
        ['TGO', 9290, 126, 4478],
        ['TUN', 1440, 8, 8647],
        ['ERI', 470, 0, 7328],
        ['PRK', 320, 0, 7118],
      ],
    ],
    groundnut: [
      365,
      297,
      8174,
      [
        ['TLS', 19750, 297, 4367],
        ['ERI', 1120, 0, 9002],
        ['KGZ', 810, 0, 8841],
        ['PRK', 220, 0, 8269],
      ],
    ],
    cassava: [
      365,
      214,
      5220,
      [
        ['SLE', 15340, 183, 3389],
        ['TCD', 2790, 31, 6772],
        ['CPV', 2170, 0, 6497],
        ['GNQ', 1600, 0, 6140],
      ],
    ],
    potato: [
      365,
      259,
      5313,
      [
        ['ERI', 15340, 214, 4761],
        ['TCD', 3210, 45, 6723],
        ['MRT', 3010, 0, 6804],
        ['MWI', 340, 0, 5441],
      ],
    ],
    onion: [
      343,
      231,
      2722,
      [
        ['ETH', 6810, 102, 3631],
        ['ECU', 5850, 45, 3847],
        ['BOL', 5250, 43, 3892],
        ['MWI', 2670, 41, 3383],
      ],
    ],
    garlic: [
      335,
      215,
      3045,
      [
        ['TCD', 7290, 92, 4644],
        ['ECU', 7260, 61, 4045],
        ['MUS', 3720, 62, 4070],
        ['PAK', 1830, 0, 3703],
      ],
    ],
    cucumber: [
      350,
      259,
      3506,
      [
        ['TCD', 10860, 181, 3569],
        ['PAK', 4650, 32, 4268],
        ['CPV', 2760, 46, 4419],
        ['TUN', 2730, 0, 4082],
      ],
    ],
    watermelon: [
      365,
      271,
      3512,
      [
        ['MAR', 11010, 183, 3970],
        ['TGO', 5870, 74, 4721],
        ['CHL', 2780, 0, 3906],
        ['CPV', 2240, 14, 3914],
      ],
    ],
    turnip: [
      304,
      91,
      2965,
      [
        ['PAK', 7575, 91, 3443],
        ['TGO', 4575, 0, 3861],
        ['NER', 3995, 0, 3944],
        ['NPL', 2095, 0, 3671],
      ],
    ],
    cabbage: [
      295,
      174,
      3304,
      [
        ['MMR', 8120, 92, 4784],
        ['PAK', 5330, 30, 5061],
        ['GHA', 2390, 21, 4125],
        ['SOM', 1860, 31, 3988],
      ],
    ],
  };
  for (const study of concentrationStudies)
    it(study.slug, () => {
      const rows = studyRows(study),
        crop = rows[0]!.crop;
      const q = {
        crop,
        origins: [...new Set(rows.map((r) => r.code))],
        annual: false,
      };
      const result = concentrate(cropRecords(crop), q);
      expect(concentrate(rows, q).daily).toEqual(result.daily);
      expect([
        result.covered,
        result.single,
        result.score,
        result.ranked.map((r) => [
          r.code,
          r.units,
          r.only.length,
          r.after.score,
        ]),
      ]).toEqual(expected[crop]);
      expect(result.ranked.reduce((n, r) => n + r.units, 0)).toBe(
        60 * result.covered,
      );
      for (const item of result.ranked) {
        const without = concentrate(rows, {
          ...q,
          origins: q.origins.filter((c) => c !== item.code),
        });
        expect(item.after.score).toBe(without.score);
        const full = concentrate(rows, { ...q, focus: item.code });
        expect(full.months.reduce((n, m) => n + m.lost, 0)).toBe(
          item.only.length,
        );
        expect(full.months.map((m) => m.after.score)).toEqual(
          without.months.map((m) => m.score),
        );
      }
      expect(
        [concentrationDaysCsv, countrySharesCsv, concentrationMonthsCsv].map(
          (f) => f(q, result).trim().split('\n').length,
        ),
      ).toEqual([366, 5, 13]);
    });
});
