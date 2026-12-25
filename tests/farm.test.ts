import { describe, it, expect } from 'vitest';
import { costFor, labelPercent } from '@/lib/comparison/nutrient-cost';
import { resolveImage, cropsSorted } from '@/lib/content/registry';
import { existsSync } from 'node:fs';

describe('Nutrient costs on the pack basis', () => {
  it('uses reported percentages and never guesses a variable grade', () => {
    expect(labelPercent('46-0-0', 'N')).toBe('46');
    expect(labelPercent('18-46-0', 'P₂O₅')).toBe('46');
    expect(labelPercent('0-0-50-18S', 'S')).toBe('18');
    expect(labelPercent('~3-15-0, plus calcium', 'Ca')).toBe('');
    expect(labelPercent('15.5-0-0 (+19% Ca)', 'N')).toBe('15.5');
    expect(labelPercent('15.5-0-0 (+19% Ca)', 'Ca')).toBe('19');
    expect(labelPercent('28-0-0 to 32-0-0', 'N')).toBe('');
    expect(labelPercent('Variable; 4% K', 'K₂O')).toBe('');
    expect(labelPercent('~10% Mg, ~13% S', 'S')).toBe('13');
  });
  it('handles metric tonnes, decimal commas and different pack weights', () => {
    expect(costFor('23', '50', '46')).toEqual({ unit: 1, nutrientKg: 23 });
    expect(costFor('10,50', '25', '21').unit).toBe(2);
    expect(costFor('460', '1000', '46').unit).toBe(1);
    expect(costFor('0', '50', '21').unit).toBe(0);
  });
  it('keeps incomplete, zero-grade or invalid quotes out of results', () => {
    for (const n of [
      '',
      '-1',
      'Infinity',
      'NaN',
      '0',
      '0.0',
      '3e2',
      '101',
      '0,3.5',
    ])
      expect(costFor('24', '50', n).unit).toBeUndefined();
    expect(costFor('', '50', '46').unit).toBeUndefined();
    expect(costFor('50', '0', '46').unit).toBeUndefined();
    expect(costFor('-10', '5', '40').unit).toBeUndefined();
  });
});
it('keeps a distinct local photo and a source link for every published crop', () => {
  const seen = new Map<string, string>();
  for (const crop of cropsSorted()) {
    const image = resolveImage(crop);
    const source = image?.originalPage ?? '';
    expect(source, crop.slug).toMatch(
      /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/,
    );
    expect(seen.get(source), crop.slug).toBeUndefined();
    seen.set(source, crop.slug);
    expect(existsSync('public' + image!.src), crop.slug).toBe(true);
  }
});
