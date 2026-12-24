import { gapStudies } from '@/lib/calendars/gap-studies';
import { supplyStudies } from '@/lib/calendars/supply-studies';
import { availabilityStudies } from '@/lib/calendars/availability-studies';
import { calendarStudies } from '@/lib/calendars/studies';
import { cropsWithCalendars } from '@/lib/calendars/registry';
import { matrixStudies } from '@/lib/calendars/matrix-studies';
import { crossBorderStudies } from '@/lib/calendars/cross-border';
import { internationalStudies } from '@/lib/calendars/international';
import { describe, expect, it } from 'vitest';
import { sharedDates, studyRows } from '@/lib/calendars/season-comparison';
import {
  seasonStudies,
  seasonArticles,
  seasonPath,
  seasonalCalendars,
} from '@/lib/calendars/season-studies';
import { seasonsCsv, spans } from '@/lib/calendars/timeline';
import { calendarsForCrop } from '@/lib/calendars/registry';
import { socialImage } from '@/lib/seo/social';

describe('Seasonal evidence', () => {
  it('keeps all calendar selections aligned with local and international studies', () => {
    expect(seasonalCalendars.size).toBe(140);
    expect(new Set(seasonStudies.map(seasonPath)).size).toBe(104);
    expect(seasonArticles.size).toBe(28);
    expect(
      [...calendarStudies.keys(), ...seasonalCalendars.keys()].sort(),
    ).toEqual([...cropsWithCalendars()].sort());
    const used = seasonStudies
      .filter((s) => !supplyStudies.includes(s) && !gapStudies.includes(s))
      .flatMap(studyRows);
    expect(new Set(used.map((r) => r.crop))).toEqual(
      new Set(seasonalCalendars.keys()),
    );
    for (const [crop, feature] of seasonalCalendars) {
      const rows = calendarsForCrop(crop);
      expect(new Set(feature.examples).size).toBe(Math.min(2, rows.length));
      for (const id of feature.examples)
        expect(rows.some((r) => r.id === id)).toBe(true);
      expect(seasonArticles.has(feature.article)).toBe(true);
      for (const row of rows)
        for (const w of [row.sowingWindow, row.harvestWindow]) {
          if (w)
            expect(spans(w.begin, w.end).length, row.id).toBeGreaterThan(0);
        }
    }
  });
  it('counts recurring dates with inclusive endpoints and distinguishes missing from zero', () => {
    const year = { begin: 'Jan 01', end: 'Dec 31' },
      other = { begin: 'Dec 31', end: 'Jan 01' };
    expect(sharedDates(year, other)).toEqual({ count: 2, annual: true });
    expect(sharedDates(other, { begin: 'Jan 01', end: 'Jan 02' })).toEqual({
      count: 1,
      annual: false,
    });
    expect(sharedDates(year, undefined)).toBeUndefined();
    expect(sharedDates(year, { begin: 'Mar 01', end: 'Feb 28' })).toEqual({
      count: 365,
      annual: true,
    });
    expect(sharedDates(other, { begin: 'Jan 02', end: 'Dec 30' })?.count).toBe(
      0,
    );
  });
  // Hand-checked planting and harvest totals in the published comparison order.
  const expected: Record<string, (number | undefined)[][]> = {
    'barley-chile-uganda-ecuador': [
      [32, 46],
      [63, 45],
      [0, 0],
      [36, 15],
      [0, 0],
      [0, 32],
    ],
    'bread-wheat-sudan-uganda-mali': [
      [31, 32],
      [0, 1],
      [0, 0],
      [0, 0],
      [0, 1],
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
      [60, 89],
    ],
    'rice-chile-ethiopia-ecuador': [
      [0, 0],
      [0, 0],
      [0, 1],
      [11, 0],
      [5, 52],
      [0, 0],
      [0, 1],
      [0, 0],
      [0, 31],
      [0, 0],
    ],
    'sorghum-madagascar-chad-bolivia': [
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
      [11, 31],
      [6, 0],
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
    ],
    'sunflower-mali-tunisia-tanzania': [
      [0, 0],
      [0, 0],
      [92, 92],
      [0, 0],
      [1, 16],
      [29, 16],
      [0, 0],
      [32, 16],
      [18, 0],
      [33, 109],
    ],
    'soybean-morocco-sierra-leone-equatorial-guinea': [
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
      [61, 120],
    ],
    'sesame-sri-lanka-nepal-togo': [
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 21],
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 17],
      [15, 30],
      [0, 1],
    ],
    'groundnut-kyrgyzstan-sierra-leone-bangladesh': [
      [0, 15],
      [32, 15],
      [0, 0],
      [6, 1],
      [153, 92],
      [0, 0],
      [0, 0],
      [0, 32],
      [60, 0],
      [0, 0],
    ],
    'cassava-niger-somalia-bolivia': [
      [93, 215],
      [0, 1],
      [62, 31],
      [92, 61],
      [0, 1],
      [62, 31],
      [92, 61],
      [10, 0],
      [31, 15],
      [123, 120],
    ],
    'potato-mauritius-malawi-eritrea': [
      [0, 0],
      [0, 0],
      [30, 30],
      [0, 61],
      [0, 0],
      [15, 61],
      [0, 56],
      [0, 0],
      [20, 17],
      [0, 86],
    ],
    'onion-ethiopia-chad-ecuador': [
      [0, 0],
      [0, 12],
      [0, 42],
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 16],
      [31, 121],
      [92, 59],
      [31, 59],
    ],
    'garlic-mauritius-chad-ecuador': [
      [61, 62],
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
      [31, 121],
      [92, 59],
      [31, 59],
    ],
    'cucumber-cabo-verde-chad-pakistan': [
      [0, 0],
      [0, 0],
      [0, 0],
      [31, 151],
      [0, 0],
      [0, 0],
    ],
    'watermelon-nepal-chad-morocco': [
      [0, 0],
      [0, 0],
      [32, 15],
      [32, 15],
      [31, 121],
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
      [59, 184],
    ],
    'turnip-nepal-tunisia-togo': [
      [0, 0],
      [1, 0],
      [31, 30],
      [31, 0],
      [0, 0],
      [0, 0],
      [31, 30],
      [15, 30],
      [32, 30],
      [61, 30],
    ],
    'cabbage-pakistan-somalia-myanmar': [
      [0, 0],
      [61, 90],
      [61, 90],
      [0, 0],
      [0, 0],
      [0, 0],
      [20, 0],
      [61, 90],
      [0, 0],
      [0, 0],
    ],
    'maize-colombia-zimbabwe': [[0, 0]],
    'rice-egypt-pakistan': [[0, 0]],
    'sorghum-eritrea-djibouti': [[0, 0]],
    'bread-wheat-nepal-jordan': [[32, 0]],
    'sunflower-mali-myanmar-eswatini-morocco': [
      [0, 0],
      [0, 0],
      [0, 0],
      [47, 0],
      [0, 0],
      [46, 0],
    ],
    'soybean-sierra-leone-kenya-zimbabwe': [
      [0, 1],
      [0, 0],
      [0, 1],
    ],
    'sesame-somalia-tanzania-kenya': [
      [0, 0],
      [0, 0],
      [0, 0],
    ],
    'groundnut-liberia-guinea': [[42, 7]],
    'potato-eritrea-myanmar-niger': [
      [0, 0],
      [0, 0],
      [0, 0],
    ],
    'yam-equatorial-guinea-cote-divoire': [[0, 0]],
    'onion-chile-sudan': [[1, 1]],
    'garlic-uganda-morocco-ethiopia': [
      [15, 0],
      [0, 0],
      [0, 0],
    ],
    'tomato-togo-chad': [[0, 0]],
    'watermelon-egypt-mauritania': [[0, 6]],
    'cucumber-north-korea-cabo-verde': [[0, 0]],
    'cabbage-tanzania-nepal': [[0, 1]],
    'bread-wheat-july-ethiopia-ecuador-burundi': [
      [17, 16],
      [16, 1],
      [30, 17],
      [0, 16],
      [0, 0],
    ],
    'barley-bolivia-chile-colombia-bangladesh': [
      [0, 31],
      [30, 31],
      [0, 37],
      [0, 15],
      [1, 0],
    ],
    'oats-bolivia-chile-colombia-azerbaijan': [
      [0, 46],
      [0, 0],
      [0, 46],
      [0, 0],
    ],
    'millet-ghana-guinea-cameroon-cote-divoire': [
      [26, 62],
      [30, 45],
      [46, 61],
      [21, 31],
      [47, 15],
    ],
    'chickpea-lentil-algeria-bangladesh-azerbaijan': [
      [0, 30],
      [0, 6],
      [0, 0],
      [0, 0],
      [0, 0],
    ],
    'dry-pea-groundnut-bangladesh-bolivia-burundi': [
      [32, 32],
      [16, 32],
      [32, 32],
      [30, 74],
      [0, 0],
    ],
    'lima-common-bean-kyrgyzstan-nepal-cabo-verde': [
      [32, 88],
      [32, 31],
      [32, 62],
      [0, 0],
      [42, 31],
    ],
    'cassava-cameroon-bolivia-cote-divoire': [
      [91, 119],
      [30, 56],
      [60, 87],
    ],
    'cabbage-brussels-sprouts-chile-cameroon-nepal': [
      [15, 1],
      [17, 1],
      [0, 1],
      [0, 0],
      [32, 29],
    ],
    'broccoli-cauliflower-cabo-verde-bangladesh-colombia': [
      [31, 91],
      [15, 50],
      [0, 0],
      [0, 11],
    ],
    'kale-pak-choi-liberia-kenya-uganda': [
      [2, 46],
      [2, 1],
      [17, 32],
      [0, 0],
      [0, 15],
      [61, 0],
    ],
    'turnip-cabo-verde-cameroon-azerbaijan': [
      [0, 11],
      [59, 57],
      [0, 0],
    ],
    'tomato-chilli-eggplant-azerbaijan-colombia-chile': [
      [27, 21],
      [27, 21],
      [20, 21],
      [20, 20],
      [30, 31],
      [0, 0],
      [0, 0],
    ],
    'sweetcorn-burundi-cameroon-azerbaijan': [
      [32, 30],
      [0, 0],
      [32, 26],
      [32, 26],
      [0, 15],
    ],
    'watermelon-melon-cameroon-chile-azerbaijan': [
      [0, 93],
      [undefined, 47],
      [0, 0],
      [0, 0],
      [46, 51],
    ],
    'grapes-apples-jordan-chile-bolivia': [
      [30, 0],
      [61, 31],
      [30, 70],
      [0, 31],
      [0, 31],
      [63, 140],
    ],
    'carrot-beetroot-azerbaijan-bangladesh-bolivia': [
      [0, 0],
      [16, 59],
      [0, 0],
      [19, 16],
      [24, 26],
    ],
    'onion-garlic-bolivia-chile-colombia-algeria': [
      [76, 29],
      [0, 9],
      [0, 28],
      [1, 24],
    ],
    'pumpkin-cucumber-chile-azerbaijan-cameroon': [
      [0, 1],
      [24, 11],
      [0, 0],
      [0, 0],
      [0, 93],
    ],
    'lettuce-radish-leek-may-harvest': [
      [17, 27],
      [0, 0],
      [0, 57],
      [164, 120],
      [77, 90],
    ],
    'faba-bean-bangladesh-colombia-chile-algeria': [
      [46, 0],
      [0, 91],
      [0, 0],
      [0, 0],
      [30, 0],
    ],
    'cowpea-mung-bean-october-january': [
      [0, 1],
      [0, 15],
      [0, 16],
      [0, 4],
    ],
    'pigeon-pea-clover-winter-overlap': [
      [0, 48],
      [0, 0],
      [15, 76],
      [0, 62],
      [21, 12],
    ],
    'sweet-potato-bangladesh-djibouti-cameroon': [
      [32, 26],
      [0, 0],
      [0, 0],
    ],
    'durum-emmer-ethiopia-algeria-azerbaijan': [
      [0, 51],
      [0, 16],
      [20, 16],
      [47, 26],
      [0, 1],
    ],
    'flax-eritrea-ethiopia-nepal-azerbaijan': [
      [16, 61],
      [0, 0],
      [0, 0],
      [0, 0],
    ],
    'cotton-eritrea-senegal-nepal-pakistan': [
      [31, 0],
      [16, 1],
      [16, 16],
      [15, 17],
      [1, 30],
    ],
    'mustard-fenugreek-nepal-bangladesh-myanmar': [
      [16, 0],
      [61, 59],
      [62, 46],
      [62, 32],
      [62, 0],
    ],
    'orange-timor-leste-jordan-eritrea': [
      [0, 1],
      [32, 32],
      [32, 32],
      [32, 31],
    ],
    'lemon-equatorial-guinea-chile-jordan': [
      [59, 92],
      [59, 92],
      [59, 92],
      [365, 365],
    ],
    'peach-cherry-jordan-chile': [
      [0, 1],
      [32, 0],
      [0, 31],
      [0, 15],
      [260, 46],
    ],
    'almond-apricot-chile-jordan': [
      [1, 0],
      [0, 0],
      [77, 77],
      [46, 15],
      [63, 0],
    ],
    'okra-peppers-nepal-jordan-pakistan': [
      [32, 0],
      [18, 31],
      [18, 62],
      [0, 15],
      [32, 76],
    ],
    'bottle-gourd-bangladesh-egypt-mauritius': [
      [18, 0],
      [0, 32],
      [17, 33],
      [60, 32],
      [40, 92],
    ],
    'spinach-jordan-nepal-korea': [
      [32, 32],
      [0, 0],
      [0, 1],
      [0, 1],
    ],
    'sesame-nepal-pakistan-ethiopia-sudan': [
      [15, 15],
      [12, 15],
      [1, 0],
      [17, 10],
      [9, 6],
    ],
    'castor-bean-morocco-pakistan-zambia': [
      [61, 0],
      [0, 0],
      [0, 30],
      [46, 47],
    ],
    'rye-egypt-morocco-chile-kyrgyzstan': [
      [12, 15],
      [22, 7],
      [27, 0],
      [0, 0],
    ],
    'taro-bangladesh-cameroon-nepal': [
      [61, 0],
      [0, 60],
      [0, 0],
      [0, 32],
      [1, 0],
    ],
    'lablab-kenya-myanmar-cabo-verde': [
      [0, 29],
      [31, 0],
      [15, 59],
      [0, 28],
    ],
    'grass-pea-nepal-ethiopia-guar-pakistan': [
      [0, 16],
      [0, 0],
      [16, 6],
      [30, 67],
    ],
    'banana-coconut-harvest-windows': [
      [61, 31],
      [0, 31],
      [0, 0],
      [30, 1],
    ],
    'avocado-papaya-madagascar-timor-leste': [
      [0, 1],
      [32, 61],
      [32, 0],
      [0, 0],
    ],
    'citrus-date-palm-calendar-limits': [
      [0, 91],
      [107, 91],
      [0, 365],
      [365, 365],
    ],
    'finger-and-foxtail-millet': [
      [16, 1],
      [8, 0],
    ],
    'west-and-east-africa-fonio-teff': [
      [30, 50],
      [0, 16],
      [1, 6],
      [0, 46],
    ],
    'andean-quinoa-nepal-buckwheat': [
      [16, 0],
      [0, 0],
      [1, 32],
    ],
    'triticale-clover-spring-harvests': [
      [10, 0],
      [0, 11],
      [0, 16],
      [0, 11],
      [21, 42],
    ],
    'anise-caraway-egypt-bangladesh': [
      [0, 0],
      [32, 16],
      [0, 0],
    ],
    'egypt-nepal-cumin-coriander': [
      [18, 6],
      [6, 22],
      [20, 22],
      [32, 32],
    ],
    'ginger-cardamom-nepal-cameroon-guinea': [
      [16, 15],
      [31, 26],
      [16, 41],
      [31, 1],
      [0, 1],
    ],
    'leafy-crops-chard-celery-chives': [
      [93, 91],
      [0, 22],
      [0, 15],
      [93, 17],
    ],
    'pineapple-plantain-liberia-equatorial-guinea': [
      [0, 0],
      [30, 120],
      [0, 365],
    ],
    'mandarin-grapefruit-pear-harvests': [
      [365, 365],
      [365, 365],
      [365, 365],
      [63, 31],
    ],
    'olive-and-cashew-chile-jordan-kenya-zambia': [
      [61, 123],
      [undefined, 92],
      [undefined, 0],
    ],
    'bitter-gourd-eggplant-tomatillo': [
      [15, 62],
      [29, 62],
      [29, 62],
      [29, 0],
      [177, 0],
    ],
    'sugarcane-bangladesh-pakistan-ethiopia': [
      [29, 17],
      [24, 32],
      [24, 51],
    ],
    'cotton-jute-and-mallow': [
      [0, 0],
      [0, 12],
      [0, 0],
      [0, 0],
      [31, 59],
    ],
    'bambara-black-gram-lupin': [
      [15, 0],
      [10, 0],
      [0, 8],
    ],
    'artichokes-and-yams': [
      [32, 47],
      [0, 20],
      [0, 6],
      [16, 31],
    ],
    'egypt-delta-herbs': [
      [32, 0],
      [195, 108],
      [53, 47],
      [0, 17],
    ],
    'algeria-fennel-strawberry': [
      [62, 0],
      [92, 0],
      [62, 62],
      [153, 61],
    ],
    'north-korea-welsh-onion-tobacco': [
      [0, 21],
      [0, 21],
      [0, 1],
    ],
    'timor-leste-lowland-harvests': [
      [0, 6],
      [0, 0],
      [0, 6],
      [0, 0],
      [0, 0],
    ],
    'nepal-turmeric-niger-seed': [
      [31, 1],
      [0, 15],
      [0, 31],
    ],
    'ethiopia-safflower-niger-seed': [
      [18, 8],
      [19, 0],
      [0, 0],
    ],
    'liberia-cocoa-coffee-oil-palm': [
      [61, 365],
      [61, 365],
      [61, 365],
      [61, 365],
      [31, 365],
    ],
    'gabon-pepper-welsh-onion': [
      [32, 44],
      [31, 45],
      [0, 0],
    ],
    'mauritius-lychee-asparagus': [
      [92, 365],
      [92, 365],
      [92, 365],
    ],
    'jordan-highland-fruit': [
      [32, 46],
      [59, 62],
      [63, 46],
    ],
    'eritrea-hazelnut-highland-lowland': [[0, 11]],
    'equatorial-guinea-mango': [[0, 0]],
  };
  for (const s of seasonStudies)
    it(s.slug, () => {
      const rows = studyRows(s);
      if (
        internationalStudies.includes(s) ||
        crossBorderStudies.includes(s) ||
        matrixStudies.includes(s) ||
        availabilityStudies.includes(s) ||
        gapStudies.includes(s) ||
        supplyStudies.includes(s)
      ) {
        expect(
          s.pairs.some(
            ([i, j]) =>
              rows[i]!.crop === rows[j]!.crop &&
              rows[i]!.code !== rows[j]!.code,
          ),
        ).toBe(true);
      } else expect(new Set(rows.map((r) => r.code)).size).toBe(1);
      expect(new Set(s.records).size).toBe(rows.length);
      expect(seasonArticles.has('/journal/data/' + s.journal)).toBe(true);
      expect(
        s.pairs.map(([i, j]) =>
          (['sow', 'harvest'] as const).map(
            (k) => sharedDates(rows[i]![k], rows[j]![k])?.count,
          ),
        ),
      ).toEqual(expected[s.slug]);
      const csv = seasonsCsv('', rows);
      for (const r of rows)
        expect(csv).toContain('/crop-calendars/' + r.crop + '#' + r.id);
    });
  it('gives each path its own social URL and refreshes it when titles change', () => {
    const card = socialImage('/crops/a', 'A');
    expect(card).toMatchObject({
      width: 1200,
      height: 630,
      alt: 'A',
      type: 'image/png',
    });
    expect(card.url).toMatch(/\/social\/[a-f0-9]{20}\.png$/);
    expect(card).toEqual(socialImage('/crops/a', 'A'));
    expect(card.url).not.toBe(socialImage('/crops/b', 'A').url);
    expect(card.url).not.toBe(socialImage('/crops/a', 'B').url);
  });
});
