import { describe, it, expect } from 'vitest';
import {
  regionalStudies,
  regionalPath,
  regionalProfiles,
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
    expect(new Set(regionalStudies.map(regionalPath)).size).toBe(32);
    expect(
      new Set(regionalStudies.flatMap((s) => s.rows.map((r) => r.path))).size,
    ).toBe(62);
    expect(Object.keys(regionalArticles)).toHaveLength(12);
    for (const article of Object.keys(regionalArticles)) {
      const studies = regionalStudies.filter((s) => s.journal === article);
      expect(studies).toHaveLength(
        studies[0]?.specialization || studies[0]?.harvest ? 3 : 2,
      );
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
  it('reconciles USDA harvests with their stated units and published rounding', () => {
    const us = regionalStudies.filter((s) => s.harvest);
    expect(us).toHaveLength(12);
    expect(new Set(us.flatMap((s) => s.rows.map((r) => r.path))).size).toBe(10);
    expect(us.flatMap((s) => s.rows.flatMap((r) => r.values))).toHaveLength(99);
    for (const s of us)
      for (const row of s.rows) {
        expect(row.values.map((r) => r.period)).toEqual([
          '2023',
          '2024',
          '2025',
        ]);
        for (const { figures } of row.values) {
          const [area, yieldPerAcre, output] = figures;
          const lint = s.crop === 'Upland cotton';
          const calculated = (output! * (lint ? 480 : 1)) / area!;
          expect(Math.abs(calculated - yieldPerAcre!)).toBeLessThanOrEqual(
            lint ? 0.51 : 0.051,
          );
        }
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
                '/journal/data/fresh-vegetables-two-origin-harvest-calendar',
                '/journal/data/grain-harvests-between-origins',
                '/journal/data/oilseed-harvests-counting-days-once',
                '/journal/data/root-and-bulb-harvests-across-new-year',
                '/journal/data/vegetable-harvest-gaps-for-a-buying-week',
                '/journal/data/grain-calendar-gaps-after-a-third-origin',
                '/journal/data/oilseed-harvest-days-that-count-twice',
                '/journal/data/roots-and-bulbs-between-harvest-windows',
                '/journal/data/vegetables-how-much-of-a-full-year-survives',
                '/journal/data/grain-harvest-dates-a-replacement-cannot-recover',
                '/journal/data/oilseeds-when-annual-totals-hide-lost-weeks',
                '/journal/data/roots-and-bulbs-coverage-after-a-country-drops-out',
                '/journal/crops/wheat-in-the-official-record',
                '/journal/data/agricultural-land-area-share-and-population',
                '/journal/data/orange-and-sugarcane-scale-versus-yield',
                '/journal/data/regional-cereal-area-and-output-in-france-and-germany',
                '/journal/data/wheat-output-and-sales-on-the-prairies-and-in-australia',
                '/journal/markets/brazil-us-soybean-production-and-yield',
                '/journal/markets/us-cost-of-production-forecasts-2026-2027',
                '/journal/crops/rice-sorghum-harvest-overlap',
                '/journal/crops/wheat-cassava-yield-treatments',
                '/journal/data/northern-oats-barley-and-sunflowers',
                '/journal/data/ukraine-cereal-yield-and-harvest',
                '/journal/data/reading-three-cereal-harvests-in-europe',
                '/journal/data/seed-crop-calendars-and-the-july-boundary',
                '/journal/data/three-ways-fruit-harvests-meet',
                '/journal/regulations/variety-listing-and-breeders-rights',
                '/journal/crops/sunflower-rapeseed-zimbabwe-zambia',
                '/journal/data/crop-food-livestock-index-gaps',
                '/journal/data/egypt-potato-sugar-beet-seasons',
                '/journal/data/iowa-corn-soybean-fieldwork',
                '/journal/data/rural-residents-agricultural-employment-gdp',
                '/journal/features/reading-a-pesticide-register',
                '/journal/inputs/a-product-name-is-not-an-authorisation',
                '/journal/climate/how-to-read-the-drought-monitor',
                '/journal/data/irrigation-and-fertilizer-denominators',
                '/journal/news/drought-monitor-week-of-25-august-2026',
                '/journal/guides/verified-partial-and-not-yet-indexed',
                '/journal/regulations/bixlozone-approved-in-the-eu',
                '/journal/research/a-variety-name-is-not-a-variety-identity',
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
        expect(regionalProfiles(r.path).map((x) => x.study)).toContain(s);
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
