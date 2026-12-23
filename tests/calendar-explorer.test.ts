import { describe, it, expect } from 'vitest';
import { calendarStudies, analyses } from '@/lib/calendars/studies';
import { spans, seasonsCsv } from '@/lib/calendars/timeline';
import { calendarPeers, hasCalendar } from '@/lib/calendars/connections';
import { calendarsForCrop, cropsWithCalendars } from '@/lib/calendars/registry';
import { identityForCrop } from '@/lib/crops/identity';
import { commoditiesWithMarketData } from '@/lib/markets/registry';

describe('Crop calendar links and regional selections', () => {
  it('gives every calendar relevant reciprocal links without self-links or duplicates', () => {
    for (const slug of cropsWithCalendars()) {
      const peers = calendarPeers(slug);
      expect(peers.length, slug).toBeGreaterThan(0);
      expect(peers.length).toBeLessThanOrEqual(5);
      expect(new Set(peers.map((x) => x.slug)).size).toBe(peers.length);
      for (const p of peers) {
        expect(p.slug).not.toBe(slug);
        expect(calendarPeers(p.slug)).toContainEqual({
          slug,
          shared: p.shared,
        });
        const a = identityForCrop(slug)!,
          b = identityForCrop(p.slug)!;
        expect(
          a.family === b.family ||
            a.cropGroups.some((k) => b.cropGroups.includes(k)) ||
            (!!calendarStudies.get(slug) &&
              calendarStudies.get(slug)?.article ===
                calendarStudies.get(p.slug)?.article),
        ).toBe(true);
      }
    }
    expect(hasCalendar('potato', 'EGY')).toBe(true);
    expect(hasCalendar('potato', 'USA')).toBe(false);
    expect(hasCalendar('not-a-crop')).toBe(false);
  });
  it('keeps eight worked examples, their market pages and the four Journal pairs aligned', () => {
    expect(calendarStudies.size).toBe(8);
    expect(analyses.size).toBe(4);
    for (const [crop, study] of calendarStudies) {
      const rows = calendarsForCrop(crop);
      expect(new Set(study.examples).size).toBe(2);
      for (const id of study.examples)
        expect(rows.find((r) => r.id === id)?.cropRef).toBe(crop);
      expect(commoditiesWithMarketData()).toContain(study.market);
      expect(analyses.has(study.article)).toBe(true);
      expect(
        calendarPeers(crop).some(
          (p) => calendarStudies.get(p.slug)?.article === study.article,
        ),
      ).toBe(true);
      for (const row of rows) {
        for (const window of [row.sowingWindow, row.harvestWindow]) {
          if (!window) continue;
          const parts = spans(window.begin, window.end);
          expect(parts.length, row.id).toBeGreaterThan(0);
          expect(parts.every(([a, b]) => a >= 0 && a < b && b <= 12)).toBe(
            true,
          );
        }
      }
    }
  });
  it('handles January boundaries, missing operations and whole years without a device clock', () => {
    expect(spans('Dec 01', 'Jan 31')).toEqual([
      [11, 12],
      [0, 1],
    ]);
    expect(spans('Mar 01', 'Apr 30')).toEqual([[2, 4]]);
    expect(spans('Jan 01', 'Dec 31')).toEqual([[0, 12]]);
    expect(spans('Apr 31', 'May 10')).toEqual([]);
    expect(spans()).toEqual([]);
    expect(spans('Oct 15', 'Oct 15')).toEqual([[9 + 14 / 31, 9 + 15 / 31]]);
  });
  it('quotes CSV fields, preserves the source and keeps missing values empty', () => {
    const text = seasonsCsv('sunflower', [
      {
        id: 'one',
        country: 'Egypt',
        code: 'EGY',
        place: 'Delta, "A"',
        season: '=example',
        agency: 'FAO',
        vintage: '2021-02-26',
        sow: { begin: 'May 01', end: 'Jun 10' },
      },
    ]);
    expect(text).toContain('"Delta, ""A"""');
    expect(text).toContain("'=example");
    expect(text).toContain('"Jun 10","","","","","","","FAO"');
    expect(text).toContain(
      'https://agricultureid.com/crop-calendars/sunflower#one',
    );
  });
});
