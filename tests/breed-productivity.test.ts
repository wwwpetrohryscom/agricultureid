import { describe, expect, it } from 'vitest';
import { breedPeers } from '@/lib/comparison/breed-peers';
import { breedsSorted, getContent } from '@/lib/content/registry';
import { breedStudies, livestockArticles } from '@/lib/comparison/productivity';
import { getComparison } from '@/lib/comparison/registry';
import { resolveComparison } from '@/lib/comparison/resolve';
import { requireSource } from '@/lib/sources/registry';
import { DAIRY_RECORDS } from '@/lib/comparison/dairy';

function studyRow(study: string, id: string) {
  const row = breedStudies[study]?.rows.find((r) => r.id === id);
  if (!row) throw new Error('Missing breed ' + id + ' in ' + study);
  return row;
}
describe('breed production records', () => {
  it('keeps peer links reciprocal, within species and free of self-links', () => {
    const breeds = breedsSorted();
    const expanded = breeds.filter((b) =>
      b.sections.some((s) => s.id === 'production-records'),
    );
    expect(expanded).toHaveLength(34);
    for (const breed of breeds) {
      const peers = breedPeers(breed.slug);
      expect(peers.length).toBeGreaterThanOrEqual(3);
      expect(peers).not.toContain(breed.slug);
      expect(new Set(peers).size).toBe(peers.length);
      for (const id of peers) {
        const target = getContent('breed', id);
        expect(
          target?.contentType === 'breed' && target.parentLivestock.slug,
        ).toBe(breed.parentLivestock.slug);
        expect(breedPeers(id)).toContain(breed.slug);
      }
    }
  });
  it('resolves each study to its source rows and article', () => {
    expect(Object.keys(breedStudies)).toHaveLength(8);
    expect(Object.keys(livestockArticles)).toHaveLength(4);
    for (const [id, s] of Object.entries(breedStudies)) {
      const c = getComparison(id)!;
      expect(resolveComparison(c).columns.map((col) => col.id)).toEqual(
        s.rows.map((row) => row.id),
      );
      expect(c.seo.description).toEqual(s.answer);
      expect(livestockArticles[s.journal]).toBeTruthy();
      expect(
        Object.values(breedStudies).filter(
          (study) => study.journal === s.journal,
        ),
      ).toHaveLength(2);
      expect(s.sources.length).toBeGreaterThan(0);
      for (const ref of s.sources)
        expect(requireSource(ref.sourceId).url).toMatch(/^https:\/\//);
      for (const row of s.rows) {
        expect(row.values).toHaveLength(s.columns.length);
        const breed = getContent('breed', row.id)!;
        if (
          breed.sections.some((section) => section.id === 'production-records')
        ) {
          expect(
            breed.sourceReferences.some((ref) =>
              s.sources.some((source) => source.sourceId === ref.sourceId),
            ),
          ).toBe(true);
        }
      }
    }
  });
  it('reconciles the cattle rows against K2-20 and keeps component yields distinct', () => {
    const key = 'shorthorn-jersey-milk-solids';
    const ms = studyRow(key, 'dairy-shorthorn');
    const jersey = studyRow(key, 'jersey-cattle');
    const swiss = studyRow(key, 'brown-swiss');
    for (const r of [jersey, swiss]) {
      const d = DAIRY_RECORDS.find((row) => row.id === r.id)!;
      expect(r.values).toEqual([d.records, d.milk, d.fat, d.protein]);
    }
    const components = (row: typeof ms) =>
      Number(row.values[2]) + Number(row.values[3]);
    expect(components(jersey) - components(ms)).toBe(291);
    expect(Number(ms.values[1]) - Number(jersey.values[1])).toBe(315);
  });
  it('retains the two dam denominators and separate lamb endpoints', () => {
    const a = studyRow('boer-kiko-weaning', 'boer-goat'),
      b = studyRow('boer-kiko-weaning', 'kiko');
    expect(Number(b.values[2]) - Number(a.values[2])).toBeCloseTo(4.2);
    expect(Number(b.values[3]) - Number(a.values[3])).toBeCloseTo(10.3);
    const d = studyRow('lamb-sire-carcass-yield', 'dorper'),
      k = studyRow('lamb-sire-carcass-yield', 'katahdin');
    expect(Number(d.values[1]) - Number(k.values[1])).toBeCloseTo(5.1);
    expect(Number(k.values[3]) - Number(d.values[3])).toBe(5);
  });
});
