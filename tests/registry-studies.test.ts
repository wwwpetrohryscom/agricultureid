import { describe, it, expect } from 'vitest';
import {
  registryArticles,
  registryStudies,
  registryStudyPath,
  studiesForRegistry,
  registryGuidance,
  register,
  registryReading,
  registryCsv,
} from '@/lib/registries/studies';
describe('agricultural registry comparisons', () => {
  it('links the eight comparisons to official profiles, documentation and articles', () => {
    expect(new Set(registryStudies.map(registryStudyPath)).size).toBe(8);
    expect(
      new Set(registryStudies.flatMap((s) => s.rows.map((r) => r.slug))).size,
    ).toBe(15);
    expect(new Set(registryStudies.flatMap((s) => s.related))).toEqual(
      new Set(Object.keys(registryReading)),
    );
    expect(Object.keys(registryArticles)).toHaveLength(4);
    for (const id of Object.keys(registryArticles))
      expect(registryStudies.filter((s) => s.journal === id)).toHaveLength(2);
  });
  for (const study of registryStudies) {
    it('matches ' + study.slug + ' to both register records', () => {
      const rows = registryCsv(study).trim().split('\r\n');
      expect(rows).toHaveLength(3);
      expect(study.rows[0].slug).not.toBe(study.rows[1].slug);
      study.rows.forEach((side, i) => {
        const entry = register(side.slug);
        expect(studiesForRegistry(side.slug)).toContain(study);
        expect(rows[i + 1]).toContain(side.scope);
        expect(rows[i + 1]).toContain(entry.officialUrl);
        expect(rows[i + 1]).toContain(registryGuidance[side.ref].url);
      });
    });
  }
});
