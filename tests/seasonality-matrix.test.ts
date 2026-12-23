import { describe, it, expect } from 'vitest';
import {
  comparisonCrops,
  cropRecords,
  explorerCountries,
  countryRecords,
} from '@/lib/calendars/explorer-data';
import {
  initialMatrix,
  buildMatrix,
  included,
  matrixHash,
  matrixCsv,
} from '@/lib/calendars/matrix';
import { recordsFor, initialSelection } from '@/lib/calendars/explorer';
import { months } from '@/lib/calendars/timeline';

describe('Monthly crop coverage', () => {
  it('agrees for both axes, planting and harvest, with and without full years', () => {
    const crops = comparisonCrops.map(({ crop }) => cropRecords(crop));
    const countries = explorerCountries.map(({ code }) => countryRecords(code));
    expect(crops.flat().length).toBe(countries.flat().length);
    for (const op of ['sow', 'harvest'] as const)
      for (const seasonal of [false, true]) {
        const q = { ...initialMatrix, op, seasonal };
        const cols = new Map(
          crops
            .flatMap((d) => buildMatrix(d, q))
            .map((r) => [r.code + '-' + r.crop, r]),
        );
        let pairs = 0;
        for (const d of countries) {
          const rows = buildMatrix(d, { ...q, by: 'country' });
          pairs += rows.length;
          for (const row of rows) {
            const column = cols.get(row.code + '-' + row.crop)!;
            expect(row.cells.map((c) => c.length)).toEqual(
              column.cells.map((c) => c.length),
            );
            expect(included(row, seasonal)).toBe(included(column, seasonal));
          }
          months.forEach((_, month) => {
            const ids = rows.flatMap((r) => r.cells[month]!.map((v) => v.id));
            const ref = recordsFor(d, {
              ...initialSelection,
              operation: op,
              month,
              seasonalOnly: seasonal,
            }).map((v) => v.id);
            expect(ids.sort()).toEqual(ref.sort());
          });
        }
        expect(pairs).toBe(cols.size);
      }
  }, 30000);
  it('preserves a real zero, unknown dates, and excluded rows in CSV', () => {
    const record = cropRecords('lemon')[0]!;
    const q = { ...initialMatrix, seasonal: true };
    const rows = buildMatrix(
      [
        { ...record, harvest: undefined },
        { ...record, code: 'AAA', harvest: { begin: 'Jan 1', end: 'Dec 31' } },
        { ...record, code: 'BBB', harvest: { begin: 'Dec 31', end: 'Jan 01' } },
      ],
      q,
    );
    const csv = matrixCsv(rows, q);
    expect(csv).toContain('"Unknown"');
    expect(csv).toContain('"Excluded"');
    expect(csv).toContain('"1","0","0"');
    expect(matrixHash({ ...q, op: 'sow', by: 'country', key: 'CHL' })).toBe(
      '#country=CHL&activity=planting&seasonal=1',
    );
  });
  it('counts wrapped ranges only once even when both ends are in the same month', () => {
    const r = {
      ...cropRecords('carrot')[0]!,
      harvest: { begin: 'Mar 20', end: 'Mar 03' },
    };
    expect(
      buildMatrix([r], initialMatrix)[0]?.cells.map((c) => c.length),
    ).toEqual(months.map(() => 1));
  });
});
