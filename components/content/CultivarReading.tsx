import { SiteLink } from '@/components/navigation/SiteLink';
import { cultivarsForCrop, getContent } from '@/lib/content/registry';
import { hasCalendar } from '@/lib/calendars/connections';
import { cropCalendarPath } from '@/lib/calendars/registry';
import {
  cropArticles,
  cultivarStudies,
} from '@/lib/comparison/cultivar-studies';

const link = 'font-medium text-forest-800 underline underline-offset-2';

// On calendars include all profiles for the crop. On a profile exclude
// the current entry and leave the actual comparisons to RelatedComparisons.
export function CultivarReading({
  crop,
  current,
}: {
  crop: string;
  current?: string;
}) {
  const profiles = cultivarsForCrop(crop).filter(
    (item) => item.slug !== current,
  );
  const calendar = current && hasCalendar(crop);
  if (!profiles.length && !calendar) return null;
  const parent = getContent('crop', crop);
  if (!parent) return null;
  const studies = Object.entries(cultivarStudies).filter(
    ([, s]) =>
      s.crop === crop && (!current || s.rows.some((row) => row.id === current)),
  );
  return (
    <aside
      className="mt-7 rounded-card border border-ink-200 bg-[#FAFAF7] p-4"
      aria-label="Crop profiles and calendars"
    >
      <h2 className="font-serif text-xl font-bold text-forest-950">
        {parent.title} varieties and growing seasons
      </h2>
      {calendar && (
        <p className="mt-2 text-sm">
          <SiteLink className={link} href={cropCalendarPath(crop)}>
            {parent.title} planting and harvest calendar
          </SiteLink>
        </p>
      )}
      {profiles.length > 0 && (
        <ul className="my-3 flex flex-wrap gap-2">
          {profiles.map((item) => (
            <li key={item.slug}>
              <SiteLink
                className="inline-block rounded-lg border border-ink-200 bg-white px-3 py-2 text-sm font-medium text-forest-800 hover:underline"
                href={'/cultivars/' + item.slug}
              >
                {item.title}
              </SiteLink>
            </li>
          ))}
        </ul>
      )}
      {studies.map(([slug, study]) => (
        <div
          key={slug}
          className="mt-3 space-y-2 border-t border-ink-200 pt-3 text-sm leading-6"
        >
          {!current && (
            <p>
              Compare ·{' '}
              <SiteLink className={link} href={'/compare/cultivars/' + slug}>
                {study.title}
              </SiteLink>
            </p>
          )}
          <p>
            Journal ·{' '}
            <SiteLink className={link} href={'/journal/crops/' + study.journal}>
              {cropArticles[study.journal]}
            </SiteLink>
          </p>
        </div>
      ))}
    </aside>
  );
}
