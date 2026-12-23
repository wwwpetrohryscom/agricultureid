import {
  seasonStudies,
  seasonArticles,
  seasonPath,
  seasonalCalendars,
} from '@/lib/calendars/season-studies';
import { calendarStudies, analyses } from '@/lib/calendars/studies';
import { countryName } from '@/lib/geo/registry';
import { requireSource } from '@/lib/sources/registry';
import type { CropCalendarEntry } from '@/types/calendar';
import type { SeasonRow } from '@/lib/calendars/timeline';
import { SeasonExplorer } from './SeasonExplorer';
import { SiteLink } from '@/components/navigation/SiteLink';

export function CalendarStudy({
  crop,
  entries,
}: {
  crop: string;
  entries: CropCalendarEntry[];
}) {
  const study = calendarStudies.get(crop) ?? seasonalCalendars.get(crop);
  const related = seasonStudies.filter((s) =>
    s.records.some((id) => entries.some((e) => e.id === id)),
  );

  if (!study) return null;
  const rows: SeasonRow[] = entries.map((e) => {
    const usda = e.sourceReferences.includes('usda-usual-planting-dates');
    return {
      id: e.id,
      country: countryName(e.countryCode),
      code: e.countryCode,
      place: e.jurisdictionName,
      season: e.seasonType,
      sow: e.sowingWindow,
      harvest: e.harvestWindow,
      agency: usda ? 'USDA NASS' : 'FAO',
      vintage: usda ? 'October 2010' : e.lastVerifiedAt,
    };
  });
  rows.sort(
    (a, b) =>
      a.country.localeCompare(b.country, 'en') ||
      a.place.localeCompare(b.place, 'en', { numeric: true }) ||
      (a.season ?? '').localeCompare(b.season ?? '', 'en'),
  );
  const missing = rows.filter((r) => !r.sow || !r.harvest).length;
  const link = 'font-medium text-forest-800 underline underline-offset-2';
  return (
    <section
      id="compare-seasons"
      aria-labelledby="season-question"
      className="mt-6 scroll-mt-24 rounded-card border border-ink-200 bg-[#FAFAF7] p-3 text-ink-800 sm:p-6"
    >
      <h2
        id="season-question"
        className="font-serif text-2xl font-bold leading-tight text-forest-950"
      >
        {study.question}
      </h2>
      <p className="mt-3 max-w-4xl leading-7">{study.answer}</p>
      <p className="mt-2 text-sm">
        <SiteLink className={link} href={study.article}>
          Journal ·{' '}
          {analyses.get(study.article) ?? seasonArticles.get(study.article)}
        </SiteLink>
      </p>
      {related.map((s) => (
        <p key={s.slug} className="mt-2 text-sm">
          <SiteLink className={link} href={seasonPath(s)}>
            Compare · {s.title}
          </SiteLink>
        </p>
      ))}
      <SeasonExplorer
        key={crop}
        examples={study.examples}
        rows={rows}
        crop={crop}
      />
      <div className="mt-3 space-y-2 text-sm leading-6 text-ink-700">
        <p>
          Source dates ·{' '}
          {rows.some((r) => r.agency === 'USDA NASS') && (
            <>
              <a
                className={link}
                href={requireSource('usda-usual-planting-dates-pdf').url}
              >
                USDA NASS handbook
              </a>{' '}
              (October 2010) for US states.{' '}
            </>
          )}
          <a className={link} href={requireSource('fao-crop-calendar').url}>
            FAO Crop Calendar
          </a>{' '}
          dates show when each zone was updated.{' '}
          {missing > 0 && (
            <>
              {missing} records have only one operation. Missing dates stay
              blank in the download.
            </>
          )}
        </p>
        {'market' in study && (
          <SiteLink
            className={link}
            href={'/agricultural-markets/' + study.market}
          >
            Compare annual production and market data
          </SiteLink>
        )}
      </div>
    </section>
  );
}
