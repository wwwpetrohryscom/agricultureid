import { describe, it, expect } from 'vitest';
import { referenceTable } from '@/lib/tools/reference-tables';
import { TOOL_BY_SLUG } from '@/lib/tools/tools';
import { isValidFieldValue } from '@/lib/tools/query-params';

describe('Calculator reference tables', () => {
  for (const [slug, count, label, values] of [
    ['moisture-content-converter', 8, '60%', ['150', '40']],
    ['production-area-yield-calculator', 8, '60', ['6', '6,000']],
    ['grain-moisture-shrink', 7, '20%', ['6.977']],
    ['water-removal-calculator', 6, '14%', ['69.77', '930.23']],
    ['plant-density-calculator', 6, '20 cm', ['66,667', '26,979']],
    ['irrigation-volume-calculator', 8, '10 mm', ['100', '125']],
    ['irrigation-flow-time-calculator', 6, '50', ['180', '2.5']],
    ['seed-rate-calculator', 7, '45', ['180']],
  ] as const) {
    it(
      slug + ' has valid scenarios and matches the independent example',
      () => {
        const table = referenceTable(slug)!;
        const tool = TOOL_BY_SLUG.get(slug)!;
        expect(table.rows).toHaveLength(count);
        expect(new Set(table.rows.map((r) => r.label)).size).toBe(count);
        expect(table.rows.find((r) => r.label === label)?.values).toEqual(
          values,
        );
        for (const row of table.rows) {
          expect(row.values.length + 1).toBe(table.columns.length);
          for (const [key, value] of Object.entries(row.inputs)) {
            const field = tool.fields.find((f) => f.key === key)!;
            expect(isValidFieldValue(field, value)).toBe(true);
            expect(field.showIf?.(row.inputs) ?? true).toBe(true);
          }
          expect(
            row.values.every((v) =>
              Number.isFinite(Number(v.replaceAll(',', ''))),
            ),
          ).toBe(true);
        }
      },
    );
  }
  it('does not invent a table when there is no series', () =>
    expect(referenceTable('growing-degree-days')).toBeUndefined());
});
