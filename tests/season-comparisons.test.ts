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
  it('keeps all 26 calendar selections in sync with twelve local studies and four articles', () => {
    expect(seasonalCalendars.size).toBe(26);
    expect(new Set(seasonStudies.map(seasonPath)).size).toBe(12);
    expect(seasonArticles.size).toBe(4);
    const used = seasonStudies.flatMap(studyRows);
    expect(new Set(used.map((r) => r.crop))).toEqual(
      new Set(seasonalCalendars.keys()),
    );
    for (const [crop, feature] of seasonalCalendars) {
      const rows = calendarsForCrop(crop);
      expect(new Set(feature.examples).size).toBe(2);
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
      [19, undefined],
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
      expect(new Set(rows.map((r) => r.code)).size).toBe(1);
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
