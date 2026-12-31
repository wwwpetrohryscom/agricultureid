import { describe, it, expect } from 'vitest';
import { feeds, feedsFor, groups, forage, feedPath } from '../lib/feeds';
import { asDryMatter } from '../lib/feed-comparison';
import {
  getContent,
  breedsSorted,
  cultivarsSorted,
  resolveImage,
} from '../lib/content/registry';

describe('Feed crops', () => {
  it('links each sourced form to published profiles in both directions', () => {
    expect(new Set(feeds.map((f) => f.crop)).size).toBe(200);
    expect(new Set(feeds.map((f) => f.source)).size).toBe(feeds.length);
    expect(new Set(feeds.map((f) => f.crop + '/' + f.form)).size).toBe(
      feeds.length,
    );
    expect(new Set(feeds.map((f) => f.group))).toEqual(new Set(groups));
    for (const f of feeds) {
      expect(new URL(f.source).protocol).toBe('https:');
      expect(f.check && f.role).toBeTruthy();
      const plant = forage(f.crop);
      if (plant) {
        expect(plant.scientific).toBeTruthy();
        expect(feedPath(f.crop)).toContain('#plant-' + f.crop);
        expect(getContent('crop', f.crop)).toBeFalsy();
      } else {
        const crop = getContent('crop', f.crop)!;
        expect(resolveImage(crop)).toBeTruthy();
        expect(feedsFor(crop)).toContain(f);
      }
      expect(f.animals.length).toBeGreaterThan(0);
      expect(new Set(f.animals).size).toBe(f.animals.length);
      for (const slug of f.animals)
        expect(feedsFor(getContent('livestock', slug)!)).toContain(f);
    }
  });
  it('keeps form-specific links separate and uses the correct parent', () => {
    expect(
      feedsFor(getContent('livestock', 'honey-bees')!).map((f) => f.form),
    ).toEqual(['Flowers']);
    expect(
      feedsFor(getContent('livestock', 'chickens')!)
        .filter((f) => f.crop === 'maize')
        .map((f) => f.group),
    ).toEqual(['Grain', 'By-product']);
    for (const item of breedsSorted()) {
      const rows = feedsFor(item);
      expect(rows.length).toBeGreaterThan(0);
      expect(rows).toEqual(
        feedsFor(getContent('livestock', item.parentLivestock.slug)!),
      );
    }
    for (const item of cultivarsSorted())
      expect(feedsFor(item)).toEqual(
        feedsFor(getContent('crop', item.parentCrop.slug)!),
      );
  });
  it('compares wet lots with no assumed moisture, price or currency', () => {
    expect(asDryMatter({ dm: '35', weight: '1000', price: '70' })).toEqual({
      amount: 350,
      rate: 200,
      error: null,
    });
    expect(asDryMatter({ dm: '87,5', weight: '400', price: '' })).toEqual({
      amount: 350,
      rate: null,
      error: null,
    });
    expect(asDryMatter({ dm: '100', weight: '', price: '0' })).toEqual({
      amount: null,
      rate: 0,
      error: null,
    });
    expect(asDryMatter({ dm: '', weight: '', price: '' })).toEqual({
      amount: null,
      rate: null,
      error: null,
    });
    for (const dm of ['-2', '0', '100.1', '1e2', 'Infinity', '20%'])
      expect(asDryMatter({ dm, weight: '1000', price: '70' })).toEqual({
        amount: null,
        rate: null,
        error: expect.any(String),
      });
    expect(asDryMatter({ dm: '40', weight: '-1', price: '-20' })).toEqual({
      amount: null,
      rate: null,
      error: expect.any(String),
    });
  });
});
