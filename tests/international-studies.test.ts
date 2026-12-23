import { describe, expect, it } from 'vitest';
import {
  countryStudies,
  dataArticles,
  studiesForSeries,
} from '@/lib/comparison/international';
import { getComparison } from '@/lib/comparison/registry';
import { resolveComparison } from '@/lib/comparison/resolve';
import { getSnapshot, timeSeries } from '@/lib/geo/snapshots';
import {
  seriesGuides,
  seriesDefinition,
  SERIES_VERSION,
} from '@/lib/geo/series-guides';
import { pairedSeries, profileSample, studyCsv } from '@/lib/geo/series-tables';
import { requireSource } from '@/lib/sources/registry';

describe('International studies', () => {
  it('ties each study and each guide to the release, sources and Journal', () => {
    expect(Object.keys(countryStudies)).toHaveLength(8);
    expect(Object.keys(seriesGuides)).toHaveLength(14);
    expect(Object.keys(dataArticles)).toHaveLength(4);
    for (const journal of Object.keys(dataArticles)) {
      expect(
        Object.values(countryStudies).filter((s) => s.journal === journal),
      ).toHaveLength(2);
    }
    for (const [slug, study] of Object.entries(countryStudies)) {
      const c = getComparison(slug)!;
      expect(c.seo.description).toBe(study.answer);
      expect(resolveComparison(c).rows.map((r) => r.year)).toEqual(
        study.indicators.map(() => study.end),
      );
      for (const [i, id] of study.indicators.entries()) {
        expect(requireSource(c.sourceReferences[i]!.sourceId).url).toBe(
          seriesDefinition(id),
        );
        expect(getSnapshot(id)?.datasetVersion).toBe(SERIES_VERSION);
      }
    }
  });
  it('uses the exact dates for every country and subtracts before rounding', () => {
    let cells = 0;
    for (const [slug, study] of Object.entries(countryStudies)) {
      for (const id of study.indicators) {
        const { rows, start, end } = pairedSeries(study, id);
        expect(end - start).toBe(10);
        expect(rows).toHaveLength(3);
        for (const row of rows) {
          const src = timeSeries(id, row.profile.countryCode);
          expect(row.first).toBe(src.find((r) => r.year === start)?.value);
          expect(row.last).toBe(src.find((r) => r.year === end)?.value);
          expect(row.change).toBe(row.last - row.first);
          cells += 2;
        }
      }
      expect(studyCsv(slug).trim().split('\r\n')).toHaveLength(
        1 + study.indicators.length * 6,
      );
    }
    expect(cells).toBe(102);
  });
  it('pins precipitation and irrigation to the same date and blocks missing endpoints', () => {
    const s = countryStudies['irrigation-spain-greece-turkiye']!;
    const id = 'AG.LND.IRIG.AG.ZS';
    expect(pairedSeries(s, id).rows[1]!.change).toBeCloseTo(3.35);
    expect(pairedSeries(s, 'AG.LND.PRCP.MM').rows.map((v) => v.last)).toEqual([
      636, 652, 593,
    ]);
    expect(() => pairedSeries({ ...s, countries: ['EGY'] }, id)).toThrow(
      'Missing shared endpoint',
    );
    const missing = resolveComparison({
      ...getComparison('irrigation-spain-greece-turkiye')!,
      referenceYear: 1999,
    });
    expect(
      missing.rows.every(
        (r) => r.year == null && r.cells.every((v) => v === '—'),
      ),
    ).toBe(true);
  });
  it('keeps coverage and missing markers in the 40-country exports', () => {
    for (const id of Object.keys(seriesGuides)) {
      expect(studiesForSeries(id).length).toBeGreaterThan(0);
      const sample = profileSample(id);
      const rows = sample.csv.trim().split('\r\n').slice(1);
      expect(rows).toHaveLength(40);
      expect(rows.filter((v) => v.includes('"missing"'))).toHaveLength(
        40 - sample.covered,
      );
      expect(sample.csv.includes('modeled estimate')).toBe(
        id === 'SL.AGR.EMPL.ZS',
      );
      expect(rows.every((v) => v.includes('"' + sample.year + '"'))).toBe(true);
    }
    expect(profileSample('AG.LND.IRIG.AG.ZS').csv).toContain(
      '"EGY","AG.LND.IRIG.AG.ZS","2022",""',
    );
  });
});
