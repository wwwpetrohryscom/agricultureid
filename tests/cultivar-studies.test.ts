import { describe, it, expect } from 'vitest';
import {
  cultivarStudies,
  cropArticles,
} from '@/lib/comparison/cultivar-studies';
import { getComparison } from '@/lib/comparison/registry';
import { resolveComparison } from '@/lib/comparison/resolve';
import { requireSource } from '@/lib/sources/registry';
import { cultivarsSorted, getContent } from '@/lib/content/registry';
import { hasCalendar } from '@/lib/calendars/connections';

function cells(slug: string, id: string) {
  const row = cultivarStudies[slug]?.rows.find((r) => r.id === id);
  if (!row) throw new Error('Missing entry ' + id);
  return row.values;
}

describe('cultivar studies', () => {
  it('keeps all entries within one crop and connects the four analyses', () => {
    expect(Object.keys(cultivarStudies)).toHaveLength(8);
    expect(Object.keys(cropArticles)).toHaveLength(4);
    for (const [id, s] of Object.entries(cultivarStudies)) {
      const c = getComparison(id)!;
      expect(c.seo.description).toEqual(s.answer);
      expect(resolveComparison(c).columns.map((col) => col.id)).toEqual(
        s.rows.map((row) => row.id),
      );
      expect(hasCalendar(s.crop)).toBe(true);
      expect(cropArticles[s.journal]).toBeTruthy();
      expect(
        Object.values(cultivarStudies).filter(
          (study) => study.journal === s.journal,
        ),
      ).toHaveLength(2);
      expect(s.sources.length).toBeGreaterThan(0);
      for (const ref of s.sources)
        expect(requireSource(ref.sourceId).url).toMatch(/^https:\/\//);
      for (const row of s.rows) {
        const entry = getContent('cultivar', row.id);
        expect(entry?.contentType === 'cultivar' && entry.parentCrop.slug).toBe(
          s.crop,
        );
        expect(row.values).toHaveLength(s.columns.length);
      }
    }
  });
  it('supports new profile sections with a specific study reference', () => {
    const profiles = cultivarsSorted().filter((c) =>
      c.sections.some((s) => s.id === 'trial-records'),
    );
    expect(profiles).toHaveLength(16);
    for (const c of profiles) {
      const study = Object.values(cultivarStudies).find((s) =>
        s.rows.some((r) => r.id === c.slug),
      )!;
      expect(
        study.sources.every((source) =>
          c.sourceReferences.some((r) => r.sourceId === source.sourceId),
        ),
      ).toBe(true);
    }
  });
  it('keeps the water contrasts, site pairs and planting months separate', () => {
    for (const r of cultivarStudies['maris-huntsman-cadenza']!.rows) {
      expect(Number(r.values[1]) - Number(r.values[2])).toBeCloseTo(
        Number(r.values[3]),
      );
    }
    const a = cells('btx623-btx642-sorghum', 'btx623-sorghum'),
      b = cells('btx623-btx642-sorghum', 'btx642-sorghum');
    expect([0, 1].map((i) => Number(b[i]) - Number(a[i]))).toEqual([7, 2]);
    const tme = cells('tme-419-tms-30572', 'tme-419'),
      tms = cells('tme-419-tms-30572', 'tms-30572');
    expect(Number(tms[3]) - Number(tme[3])).toBeCloseTo(0.1);
    expect(Number(tms[0]) - Number(tme[0])).toBeCloseTo(6.91);
  });
  it('links named entries to their broader market class without aggregating', () => {
    const beans = cultivarStudies['navy-pinto-kidney-seed-size']!.rows;
    expect(beans.map((r) => (100000 / Number(r.values[0])).toFixed(1))).toEqual(
      ['43.5', '93.5', '148.4'],
    );
    expect(
      cultivarStudies['swarna-ir64-pusa-basmati']!.rows.find(
        (r) => r.id === 'basmati',
      )?.name,
    ).toBe('Pusa Basmati 1');
  });
});
