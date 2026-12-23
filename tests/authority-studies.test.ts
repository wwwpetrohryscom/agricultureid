import { describe, expect, it } from 'vitest';
import {
  authorityStudies,
  authorityCsv,
  regulationArticles,
  serviceDescription,
  serviceSources,
  studiesFor,
  studyPath,
} from '@/lib/authorities/studies';
import { publishedAuthorityBySlug } from '@/lib/authorities/registry';
describe('regulatory system comparisons', () => {
  it('connects each official service with a profile, source and Journal pair', () => {
    expect(new Set(authorityStudies.map(studyPath)).size).toBe(8);
    const rows = authorityStudies.flatMap((s) => s.rows);
    const profiles = new Set(rows.map((r) => r.slug));
    expect(profiles.size).toBe(15);
    expect(new Set([...profiles].map(serviceDescription)).size).toBe(15);
    expect(Object.keys(regulationArticles)).toHaveLength(4);
    for (const journal of Object.keys(regulationArticles))
      expect(
        authorityStudies.filter((s) => s.journal === journal),
      ).toHaveLength(2);
    expect(new Set(rows.flatMap((r) => r.refs))).toEqual(
      new Set(Object.keys(serviceSources)),
    );
  });
  for (const study of authorityStudies) {
    it('matches cited records and download for ' + study.slug, () => {
      expect(study.rows[0].slug).not.toBe(study.rows[1].slug);
      const csv = authorityCsv(study).trim().split('\r\n');
      expect(csv).toHaveLength(3);
      study.rows.forEach((row, i) => {
        expect(publishedAuthorityBySlug(row.slug)).toBeDefined();
        expect(studiesFor(row.slug)).toContain(study);
        expect(row.refs.length).toBeGreaterThan(0);
        expect(csv[i + 1]).toContain(row.country);
        expect(csv[i + 1]).toContain(row.record);
        for (const id of row.refs) {
          const { url } = serviceSources[id];
          expect(new URL(url).protocol).toBe('https:');
          expect(csv[i + 1]).toContain(url);
        }
      });
    });
  }
});
