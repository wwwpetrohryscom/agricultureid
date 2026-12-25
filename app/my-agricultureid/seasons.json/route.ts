import { usableCalendars, formatWindow } from '@/lib/calendars/registry';
import { calendarRecord } from '@/lib/calendars/explorer-data';
import type { Season } from '@/lib/library/planner';
// One public file for every visitor. No field, crop or selected area is requested.
export const dynamic = 'force-static';
export function GET() {
  const rows: Season[] = usableCalendars().map((row) => {
    const r = calendarRecord(row);
    return {
      crop: r.crop,
      place: [r.country, r.place, r.season].filter(Boolean).join(' · '),
      sow: formatWindow(r.sow) ?? '',
      harvest: formatWindow(r.harvest) ?? '',
      source:
        r.agency === 'FAO'
          ? 'FAO · verified ' + r.vintage
          : r.agency + ' · ' + r.vintage,
    };
  });
  return Response.json(
    rows.sort((a, b) =>
      a.place.localeCompare(b.place, 'en', { numeric: true }),
    ),
  );
}
