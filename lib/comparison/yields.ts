import { timeSeries } from '@/lib/geo/snapshots';
import type { ResolvedComparison } from '@/types/comparison';

export const CEREAL_YIELD = 'AG.YLD.CREL.KG';

/** The headline and the reference table must use the same common year.
 * Compute the mean on source numbers, never on a formatted cell or partial window.
 */
export function yieldWindow(resolved: ResolvedComparison) {
  const end = resolved.rows.find((r) => r.key === CEREAL_YIELD)?.year;
  if (!end) return null;
  const years = Array.from({ length: 5 }, (_, i) => end - 4 + i);
  const countries = resolved.columns.map((col) => {
    const byYear = new Map(
      timeSeries(CEREAL_YIELD, col.id).map((r) => [r.year, r.value]),
    );
    const annual = years.map((year) => byYear.get(year));
    const value = byYear.get(end);
    if (value == null)
      throw new Error('Missing common-year yield for ' + col.id);
    const mean = annual.every(
      (v): v is number => v != null && Number.isFinite(v),
    )
      ? annual.reduce((sum, v) => sum + v, 0) / years.length
      : null;
    return { ...col, annual, mean, value, hasNextYear: byYear.has(end + 1) };
  });
  return { end, years, countries };
}
