import { describe, it, expect } from 'vitest';
import { zoneReview } from '@/data/calendars/zone-review';
import { sessionReviews } from '@/data/calendars/session-review';
import { cropRecords, comparisonCrops } from '@/lib/calendars/explorer-data';
import { resilienceStudies } from '@/lib/calendars/resilience-studies';
import { studyRows } from '@/lib/calendars/season-comparison';
import {
  resilience,
  initialResilience,
  resilienceHash,
  parseResilience,
  scenarioCsv,
  recoveryCsv,
} from '@/lib/calendars/resilience';
describe('FAO zone identity', () => {
  it('checks 22 mismatches, separates one translation and leaves dates open', () => {
    const list = [...sessionReviews].filter(([, r]) => r[0] === 'zone');
    expect(list).toHaveLength(22);
    const translated = [];
    for (const [id, review] of list) {
      const check = zoneReview(id)!;
      expect(check.number).toBe(review[3]);
      expect(check.code).toBe(review[1]);
      expect(review[6]).toBe('');
      if (check.translated) {
        translated.push(id);
        expect(check.french).toBe(check.source);
      } else expect(check.lookup).not.toBe(check.number);
    }
    expect(translated).toHaveLength(1);
    expect(translated[0]).toContain('stp004');
  });
});
describe('Seasonal resilience', () => {
  // Starting days, losses for each country separately, restored days, new dates, revised days.
  const cases: Record<string, number[]> = {
    barley: [303, 137, 90, 44, 45, 47, 258],
    wheat: [280, 179, 74, 12, 86, 0, 187],
    rice: [262, 170, 46, 30, 62, 36, 190],
    sorghum: [329, 136, 102, 91, 66, 0, 259],
    sunflower: [235, 97, 46, 29, 97, 130, 365],
    soybean: [320, 139, 77, 61, 77, 14, 272],
    sesame: [244, 157, 31, 29, 61, 0, 148],
    groundnut: [294, 168, 71, 41, 107, 55, 288],
    cassava: [307, 183, 47, 45, 152, 58, 334],
    potato: [365, 181, 62, 0, 93, 0, 277],
    onion: [279, 109, 67, 45, 102, 30, 302],
    garlic: [291, 152, 62, 48, 61, 30, 230],
    cucumber: [365, 181, 93, 31, 107, 0, 291],
    watermelon: [365, 183, 121, 59, 123, 0, 305],
    turnip: [212, 31, 30, 0, 31, 92, 304],
    cabbage: [264, 113, 52, 30, 21, 0, 172],
  };
  for (const study of resilienceStudies)
    it(study.slug, () => {
      const rows = studyRows(study),
        crop = rows[0]!.crop;
      const [remove, b, c, replacement] = [...new Set(rows.map((r) => r.code))];
      const q = {
        crop,
        origins: [remove!, b!, c!],
        remove,
        replacement,
        annual: false,
      };
      for (const test of [rows, cropRecords(crop)]) {
        const r = resilience(test, q);
        expect(r.invalid).toBe(false);
        expect([
          r.covered,
          ...r.risks.map((x) => x.unique.size),
          r.restored.size,
          r.extra.size,
          r.total,
        ]).toEqual(cases[crop]);
        expect(r.timeline.filter((t) => t === 'Exposed')).toHaveLength(
          r.lost.size - r.restored.size,
        );
        expect(
          r.ranked.every(
            (x, i) => !i || r.ranked[i - 1]!.restored.size >= x.restored.size,
          ),
        ).toBe(true);
        expect(r.months.flatMap((m) => m.dates)).toEqual(r.timeline);
      }
    });
  it('exports daily exposure and alternative rankings for dates across New Year', () => {
    const q = initialResilience,
      rows = cropRecords(q.crop),
      r = resilience(rows, q);
    const csv = scenarioCsv(q, r);
    expect(csv.trim().split('\r\n')).toHaveLength(366);
    expect(csv).toContain('Dec 13,no,TCD ETH PAK,TCD,BOL,TCD,,,Exposed');
    expect(recoveryCsv(q, r)).toContain(
      'onion,TCD ETH PAK,no,TCD,279,109,170,BOL,',
    );
    expect(resilience(rows, { ...q, replacement: 'none' }).total).toBe(170);
    expect(resilience(rows, { ...q, annual: true }).lost.size).toBe(0);
    expect(resilience(rows, { ...q, replacement: 'XXX' }).invalid).toBe(true);
    expect(parseResilience(resilienceHash(q), comparisonCrops)).toEqual(q);
    for (const bad of [
      '&remove=PAK',
      '&replacement=CPV',
      '&remove=CPV&remove=TCD',
      '&replacement=uk',
    ])
      expect(
        parseResilience(
          '#crop=cucumber&origins=CPV,TCD' + bad,
          comparisonCrops,
        ),
      ).toBeUndefined();
  });
  it('counts multiple zones only once and does not create recoveries from unknown rows', () => {
    const [row] = cropRecords('cucumber');
    const a = {
      ...row!,
      code: 'AAA',
      harvest: { begin: 'Dec 31', end: 'Jan 02' },
    };
    const q = { crop: 'cucumber', origins: ['AAA'], annual: false };
    const r = resilience(
      [a, { ...a, id: 'repeat' }, { ...a, code: 'BBB', harvest: undefined }],
      q,
    );
    expect([
      r.lost.size,
      r.total,
      r.restored.size,
      r.selected?.missing,
    ]).toEqual([3, 0, 0, 1]);
    expect(resilience([a], q).selected).toBeUndefined();
  });
});
