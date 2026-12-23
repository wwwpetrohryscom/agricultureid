import { describe, it, expect } from 'vitest';
import {
  countryRecords,
  explorerCountries,
} from '@/lib/calendars/explorer-data';
import {
  initialSelection,
  fullYear,
  recordsFor,
} from '@/lib/calendars/explorer';
import { usableCalendars } from '@/lib/calendars/registry';
import { seasonsCsv } from '@/lib/calendars/timeline';

describe('Harvest Calendar Explorer', () => {
  it('partitions every record by country, retaining both source and calendar anchors', () => {
    const rows = explorerCountries.flatMap((c) => countryRecords(c.code));
    const source = usableCalendars();
    expect(rows.length).toBe(source.length);
    expect(new Set(rows.map((r) => r.id))).toEqual(
      new Set(source.map((r) => r.id)),
    );
    expect(rows.every((r) => r.crop && r.name && r.place && r.vintage)).toBe(
      true,
    );
    for (const operation of ['harvest', 'sow'] as const) {
      const all = recordsFor(rows, { ...initialSelection, operation });
      expect(all.length).toBe(rows.filter((r) => r[operation]).length);
      const matched = new Set(
        Array.from({ length: 12 }, (_, month) =>
          recordsFor(rows, { ...initialSelection, month, operation }),
        )
          .flat()
          .map((r) => r.id),
      );
      expect(matched).toEqual(new Set(all.map((r) => r.id)));
    }
  });
  it('counts exact month edges and excludes absent harvest dates', () => {
    const rows = countryRecords('NPL');
    const q = { ...initialSelection, crop: 'cardamom' };
    expect(recordsFor(rows, q)).toHaveLength(2);
    const missing = 'fao-cassava-moz-moz0r1';
    const moz = countryRecords('MOZ');
    expect(moz.find((r) => r.id === missing)?.sow).toBeDefined();
    expect(
      recordsFor(moz, initialSelection).some((r) => r.id === missing),
    ).toBe(false);
    expect(recordsFor(rows, { ...q, month: 9, operation: 'sow' })).toHaveLength(
      1,
    );
    expect(recordsFor(rows, { ...q, month: 10 })).toHaveLength(0);
    const winter = { ...q, crop: 'buckwheat' };
    expect(recordsFor(rows, { ...winter, month: 0 })).toHaveLength(2);
    expect(recordsFor(rows, { ...winter, month: 1 })).toHaveLength(0);
  });
  it('keeps all-year and one-day records distinct', () => {
    expect(fullYear({ begin: 'Jan 01', end: 'Dec 31' })).toBe(true);
    expect(fullYear({ begin: 'Mar 15', end: 'Mar 14' })).toBe(true);
    expect(fullYear({ begin: 'Mar 15', end: 'Mar 15' })).toBe(false);
    expect(fullYear()).toBe(false);
    const rows = countryRecords('JOR');
    const q = { ...initialSelection, crop: 'grapefruit' };
    expect(recordsFor(rows, q)).toHaveLength(2);
    expect(recordsFor(rows, { ...q, seasonalOnly: true })).toHaveLength(0);
  });
  it('links every selected USDA record to its own state row in CSV', () => {
    const selected = recordsFor(countryRecords('USA'), {
      ...initialSelection,
      month: 9,
      place: 'Iowa',
      crop: 'maize',
    });
    expect(selected).toHaveLength(1);
    expect(seasonsCsv('', selected)).toContain(
      '/crop-calendars/maize#maize-all-us-ia',
    );
    expect(selected[0]?.harvest?.mostActiveStart).toBe('Oct 5');
  });
});
