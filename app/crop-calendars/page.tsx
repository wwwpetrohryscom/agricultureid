import { seasonalCalendars } from '@/lib/calendars/season-studies';
import { SeasonDirectory } from '@/components/calendars/SeasonComparison';
import { SeasonArticles } from '@/components/calendars/CalendarLinks';
import { calendarStudies } from '@/lib/calendars/studies';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { PageIntro } from '@/components/content/PageIntro';
import { JsonLd } from '@/components/seo/JsonLd';
import { webPageSchema } from '@/lib/schema/jsonld';
import { buildMetadata } from '@/lib/seo/metadata';
import { CALENDAR_CAVEAT } from '@/types/calendar';
import {
  cropsWithCalendars,
  calendarsForCrop,
  calendarCoverage,
  seasonsForCrop,
  cropCalendarPath,
} from '@/lib/calendars/registry';
import { PUBLISHED_CONTENT } from '@/lib/content/registry';

const TITLE = 'Crop Calendars';
const PATH = '/crop-calendars';

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description:
    'When field crops are usually sown and harvested, by jurisdiction — transcribed from official agricultural statistics rather than generalised.',
  path: PATH,
});

export default function CropCalendarsPage() {
  const crops = cropsWithCalendars();
  const titleOf = (slug: string) =>
    PUBLISHED_CONTENT.find((c) => c.contentType === 'crop' && c.slug === slug)
      ?.title ?? slug;

  return (
    <Container className="py-8 lg:py-10">
      <JsonLd
        data={webPageSchema({
          name: TITLE,
          description:
            'Usual sowing and harvest windows by crop and jurisdiction.',
          path: PATH,
        })}
      />

      <PageIntro
        title={TITLE}
        lead="When a crop is usually sown and harvested, by jurisdiction."
      >
        <p>
          Windows are transcribed from official agricultural statistics at the
          granularity the source publishes — begin, most-active and end dates
          per jurisdiction. Nothing here is generalised from a national average,
          and no date was derived from a seasonal description.
        </p>
        <p>
          Where a crop has distinct winter and spring forms, they are kept
          separate: conflating them would put an autumn sowing date on a spring
          crop.
        </p>
      </PageIntro>

      <aside
        className="mt-6 rounded-lg border border-olive-200 bg-olive-50/60 p-4 text-sm text-ink-700"
        aria-label="Timing caveat"
      >
        {CALENDAR_CAVEAT}
      </aside>

      <Link
        className="mt-5 inline-block rounded-lg bg-forest-800 px-5 py-3 font-semibold text-white hover:bg-forest-950"
        href="/harvest-calendar-explorer"
      >
        Open Harvest Calendar Explorer →
      </Link>
      <SeasonArticles />
      <SeasonDirectory />
      <h2 className="mt-8 font-serif text-2xl font-bold text-forest-950">
        Explore individual crop records
      </h2>
      <p className="mt-2 text-sm text-ink-700">
        Select a crop to compare regions or seasons and download the complete
        table as CSV.
      </p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {Array.from(
          [...calendarStudies.keys(), ...seasonalCalendars.keys()],
          (slug) => (
            <li key={slug}>
              <Link
                prefetch={false}
                href={cropCalendarPath(slug) + '#compare-seasons'}
                className="inline-block rounded-full border border-olive-300 bg-olive-50 px-3 py-2 text-sm text-forest-800 hover:underline"
              >
                {titleOf(slug)}
              </Link>
            </li>
          ),
        )}
      </ul>
      <h2 className="mt-8 font-serif text-2xl font-bold text-forest-950">
        All crop calendars
      </h2>
      <ul className="mt-8 divide-y divide-ink-100 border-y border-ink-100">
        {crops.map((slug) => {
          const entries = calendarsForCrop(slug);
          const seasons = seasonsForCrop(slug);
          return (
            <li key={slug} className="py-4">
              <p className="font-medium text-ink-900">
                <Link
                  href={cropCalendarPath(slug)}
                  className="text-forest-800 hover:underline"
                >
                  {titleOf(slug)}
                </Link>
              </p>
              <p className="mt-1 text-sm text-ink-600">
                {calendarCoverage(entries)}
                {seasons.length > 0 && <> · {seasons.join(', ')}</>}
              </p>
            </li>
          );
        })}
      </ul>
    </Container>
  );
}
