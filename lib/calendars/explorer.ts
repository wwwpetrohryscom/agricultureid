import type { SeasonalWindow } from '@/types/calendar';
import { spans, type SeasonRow } from './timeline';

export const explorerPath = '/harvest-calendar-explorer';
export const explorerTitle = 'Harvest Calendar Explorer';
export const explorerDescription =
  'Find crops harvested or planted by month, country and growing zone. Check seasonal windows, separate full-year entries and download the matching records.';
export type HarvestRecord = SeasonRow & { crop: string; name: string };
export type CalendarSelection = {
  month: number;
  operation: 'sow' | 'harvest';
  crop: string;
  place: string;
  seasonalOnly: boolean;
};
export const initialSelection: CalendarSelection = {
  month: -1,
  operation: 'harvest',
  crop: '',
  place: '',
  seasonalOnly: false,
};

export function fullYear(w?: SeasonalWindow) {
  return (
    spans(w?.begin, w?.end).reduce((sum, [a, b]) => sum + b - a, 0) >= 12 - 1e-8
  );
}

export function recordsFor(rows: HarvestRecord[], q: CalendarSelection) {
  return rows.filter((r) => {
    if ((q.crop && q.crop !== r.crop) || (q.place && q.place !== r.place))
      return false;
    const w = r[q.operation];
    if (!w || (q.seasonalOnly && fullYear(w))) return false;
    return spans(w.begin, w.end).some(
      ([a, b]) => q.month === -1 || (a < q.month + 1 && b > q.month),
    );
  });
}
