import { describe, it, expect } from 'vitest';
import {
  nationalEvidence,
  nationalReviews,
} from '@/data/calendars/national-review';
import { sessionReviews } from '@/data/calendars/session-review';
import { cropRecords, comparisonCrops } from '@/lib/calendars/explorer-data';
import { gapStudies } from '@/lib/calendars/gap-studies';
import { studyRows } from '@/lib/calendars/season-comparison';
import {
  compareGaps,
  initialGap,
  gapHash,
  parseGap,
  gapCsv,
} from '@/lib/calendars/gap';
describe('Open season fields', () => {
  it('attaches national evidence only where exact dates remain open', () => {
    const pending = [...sessionReviews].filter(([, r]) => r[0] !== 'paired');
    expect(new Set(pending.map(([id]) => id))).toEqual(
      new Set(nationalReviews.keys()),
    );
    expect(pending).toHaveLength(52);
    expect(pending.filter(([, r]) => r[4] === 'harvest')).toHaveLength(31);
    for (const [id, review] of pending) {
      expect(nationalEvidence(id)?.href).toMatch(/^https:\/\//);
      expect(nationalEvidence(id)?.note.length).toBeGreaterThan(55);
      expect(review[6]).toBe('');
    }
  });
});
describe('Harvest gaps', () => {
  const cases: Record<string, number[]> = {
    barley: [216, 90, 59],
    wheat: [210, 89, 66],
    rice: [144, 154, 67],
    sorghum: [244, 102, 19],
    sunflower: [108, 257, 0],
    soybean: [214, 120, 31],
    sesame: [116, 117, 132],
    groundnut: [285, 61, 19],
    cassava: [260, 105, 0],
    potato: [139, 164, 62],
    onion: [234, 75, 56],
    garlic: [213, 122, 30],
    cucumber: [227, 123, 15],
    watermelon: [182, 169, 14],
    turnip: [181, 123, 61],
    cabbage: [182, 92, 91],
  };
  for (const study of gapStudies)
    it(study.slug, () => {
      const rows = studyRows(study),
        crop = rows[0]!.crop;
      const [a, b, candidate] = [...new Set(rows.map((r) => r.code))];
      const q = { crop, origins: [a!, b!], candidate, annual: false };
      for (const test of [rows, cropRecords(crop)]) {
        const r = compareGaps(test, q);
        expect(r.invalid).toBe(false);
        expect([r.covered, r.selected?.score, 365 - r.total]).toEqual(
          cases[crop],
        );
        expect(
          r.ranked.every((x, i) => !i || r.ranked[i - 1]!.score >= x.score),
        ).toBe(true);
      }
    });
  it('keeps gains in a chosen interval separate from annual gains', () => {
    const q = { ...initialGap, interval: 2 };
    const rows = cropRecords(q.crop),
      r = compareGaps(rows, q);
    expect(r.gaps).toEqual(['May 1 – Sep 4', 'Oct 21 – Oct 31']);
    expect([r.selected?.score, r.total, r.target.size]).toEqual([0, 350, 11]);
    expect(gapCsv(q, r)).toContain('PAK,"Pakistan",123,0,123,15');
    expect(parseGap(gapHash(q), comparisonCrops)).toEqual(q);
    for (const bad of ['&candidate=CPV', '&candidate=X', '&gap=0', '&gap=-1'])
      expect(
        parseGap('#crop=cucumber&origins=CPV' + bad, comparisonCrops),
      ).toBeUndefined();
    expect(compareGaps(rows, { ...q, interval: 23 }).invalid).toBe(true);
  });
  it('joins winter dates, counts repeated windows once and flags missing evidence', () => {
    const [r] = cropRecords('cucumber');
    const test = [
      { ...r!, code: 'AAA', harvest: { begin: 'Feb 01', end: 'Nov 30' } },
      { ...r!, code: 'BBB', harvest: { begin: 'Dec 30', end: 'Jan 02' } },
      { ...r!, code: 'CCC', harvest: undefined },
      { ...r!, code: 'DDD', harvest: { begin: 'Jan 01', end: 'Dec 31' } },
    ];
    const q = {
      crop: 'cucumber',
      origins: ['AAA'],
      annual: false,
      interval: 1,
    };
    const out = compareGaps([...test, test[1]!], q);
    expect([out.selected?.score, out.target.size, out.selected?.code]).toEqual([
      4,
      62,
      'BBB',
    ]);
    expect(out.ranked.find((o) => o.code === 'CCC')?.missing).toBe(1);
    expect(compareGaps(test, { ...q, annual: true }).total).toBe(365);
    expect(compareGaps(test.slice(0, 1), q).selected).toBeUndefined();
  });
});
