import { describe, it, expect } from 'vitest';
import {
  regionalStudies,
  regionalPath,
  regionalProfile,
  regionalCsv,
  regionalArticles,
  regionalSources,
} from '@/lib/geo/potential';
import { allRegions, regionPath } from '@/lib/geo/region-registry';
import { researchGroups, researchFor } from '@/lib/geo/research-links';
import { sitemapPaths } from '@/lib/seo/routes';
describe('Regional agricultural potential', () => {
  const routes = sitemapPaths();
  const profiles = new Map(allRegions().map((r) => [regionPath(r), r.name]));
  it('links all regional profiles to comparisons, articles and official series', () => {
    expect(new Set(regionalStudies.map(regionalPath)).size).toBe(20);
    expect(
      new Set(regionalStudies.flatMap((s) => s.rows.map((r) => r.path))).size,
    ).toBe(52);
    expect(Object.keys(regionalArticles)).toHaveLength(8);
    for (const article of Object.keys(regionalArticles)) {
      const studies = regionalStudies.filter((s) => s.journal === article);
      expect(studies).toHaveLength(studies[0]?.specialization ? 3 : 2);
    }
  });
  it('retains the two-year area base and harvest observations for each specialization study', () => {
    const entries = regionalStudies.filter((s) => s.specialization);
    expect(entries).toHaveLength(12);
    expect(
      entries.flatMap((s) => s.rows.flatMap((r) => r.values)),
    ).toHaveLength(68);
    for (const entry of entries) {
      const csv = regionalCsv(entry);
      expect(csv).toContain(entry.specialization!.basis);
      expect(csv).toContain('Reference area');
      if (entry.ref === 'barley22')
        expect(csv).toContain(regionalSources.barley21.url);
    }
  });
  it('keeps research links on published routes without self-links', () => {
    for (const g of researchGroups)
      for (const path of g.paths) {
        expect(routes.has(path), path).toBe(true);
        for (const { links } of researchFor(path))
          for (const l of links) {
            expect(l.href).not.toBe(path);
            // Journal is published separately and has its own sitemap.
            if (l.href.startsWith('/journal/')) {
              expect([
                '/journal/agricultureid/how-agricultureid-handles-conflicting-official-sources',
                '/journal/agricultureid/how-agricultureid-verifies-agricultural-data',
                '/journal/agricultureid/welcome-to-agricultureid-journal',
              ]).toContain(l.href);
            } else expect(routes.has(l.href), l.href).toBe(true);
          }
      }
  });
  for (const s of regionalStudies)
    it(s.slug, () => {
      expect(routes.has(regionalPath(s))).toBe(true);
      expect(regionalSources[s.ref].url).toMatch(/^https:\/\//);
      const csv = regionalCsv(s).trim().split('\r\n');
      expect(csv).toHaveLength(1 + s.rows.flatMap((r) => r.values).length);
      for (const r of s.rows) {
        expect(profiles.get(r.path)).toBe(r.label);
        expect(regionalProfile(r.path)?.study).toBe(s);
        expect(r.values.map((v) => v.period)).toEqual(
          s.rows[0].values.map((v) => v.period),
        );
        for (const v of r.values) {
          expect(v.figures).toHaveLength(s.columns.length);
          expect(v.figures.every((f) => Number.isFinite(f) && f > 0)).toBe(
            true,
          );
          if (s.specialization) {
            expect(r.values).toHaveLength(2);
            expect(v.production).toBeGreaterThan(0);
            expect(v.base).toBeGreaterThanOrEqual(v.figures[0]!);
            expect(v.figures[2]).toBeCloseTo(
              (100 * v.figures[0]!) / v.base!,
              1,
            );
            if (s.ref === 'cropsEU' || s.ref === 'barley22') {
              expect(
                Math.abs(v.figures[1]! - v.production! / v.figures[0]!),
              ).toBeLessThan(0.002);
            }
            if (v.flag) expect(csv.join(' ')).toContain(v.flag);
          }
          if (s.ref === 'estat') {
            expect(v.figures[2]).toBeCloseTo(v.figures[1]! / v.figures[0]!, 2);
            expect(
              csv.some(
                (line) =>
                  line.includes(r.label) && line.includes('time=' + v.period),
              ),
            ).toBe(true);
          }
        }
        if (s.ref === 'estat' && r.code?.startsWith('DE'))
          expect(
            csv.filter((line) => line.includes('d (definition differs)')),
          ).toHaveLength(csv.length - 1);
      }
    });
});
