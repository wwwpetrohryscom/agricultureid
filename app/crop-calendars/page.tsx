import { BrowseList } from '@/components/navigation/BrowseList';
import { CalendarTools } from '@/components/navigation/Directories';
import { GroupBrowser } from '@/components/navigation/GroupBrowser';
import { countryName } from '@/lib/geo/registry';
import { pageBreadcrumbs } from '@/lib/seo/breadcrumbs';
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
        lead="Find planting and harvest dates for a crop, then choose a country or growing zone."
        crumbs={pageBreadcrumbs(TITLE, PATH)}
      />
      <nav
        aria-label="Calendar shortcuts"
        className="mt-4 flex flex-wrap gap-2 text-sm font-semibold text-forest-800"
      >
        <a
          href="#calendar-tools"
          className="rounded-full bg-forest-50 px-3 py-2"
        >
          Calendar tools ↓
        </a>
        <a
          href="#season-directory"
          className="rounded-full bg-forest-50 px-3 py-2"
        >
          Seasonal comparisons ↓
        </a>
        <Link
          href="/harvest-calendar-explorer"
          className="rounded-full bg-forest-50 px-3 py-2"
        >
          Browse by month →
        </Link>
      </nav>
      <section className="mt-6">
        <h2 className="font-serif text-xl font-bold text-forest-950">
          All crop calendars
        </h2>
        <BrowseList
          label="Find a crop calendar"
          groupLabel="All crop groups"
          pageSize={12}
          placeholder="Search crops or countries"
          entries={crops.map((slug) => {
            const crop = PUBLISHED_CONTENT.find(
              (c) => c.contentType === 'crop' && c.slug === slug,
            );
            const origins = new Set(
              calendarsForCrop(slug).flatMap((row) => [
                row.countryCode,
                countryName(row.countryCode),
              ]),
            );
            return {
              name: titleOf(slug),
              group: crop?.category,
              keywords: [
                slug,
                slug === 'maize' ? 'corn' : '',
                slug === 'groundnut' ? 'peanut' : '',
                crop?.scientificName,
                ...(crop?.alternativeNames ?? []),
                ...origins,
              ].join(' '),
            };
          })}
        >
          {crops.map((slug) => (
            <li
              key={slug}
              className="rounded-lg border border-ink-100 bg-white p-4 hover:border-forest-300"
            >
              <Link
                prefetch={false}
                href={cropCalendarPath(slug)}
                className="block font-serif text-lg font-bold text-forest-900 hover:underline"
              >
                {titleOf(slug)}
              </Link>
              <p className="mt-1 text-sm text-ink-600">
                {calendarCoverage(calendarsForCrop(slug))}
              </p>
              {(calendarStudies.has(slug) || seasonalCalendars.has(slug)) && (
                <Link
                  prefetch={false}
                  className="mt-2 inline-block text-sm text-forest-800 underline underline-offset-4"
                  href={cropCalendarPath(slug) + '#compare-seasons'}
                  aria-label={
                    'Compare dates and download ' + titleOf(slug) + ' records'
                  }
                >
                  Dates &amp; CSV →
                </Link>
              )}
            </li>
          ))}
        </BrowseList>
      </section>
      <aside
        aria-label="Timing caveat"
        className="mt-5 max-w-3xl text-sm leading-6 text-ink-600"
      >
        {CALENDAR_CAVEAT} Winter and spring forms are listed separately where
        the source distinguishes them.
      </aside>
      <h2 className="mb-4 mt-10 font-serif text-2xl font-bold text-forest-950">
        Calendar tools
      </h2>
      <CalendarTools />
      <div className="mt-10">
        <GroupBrowser
          label="Search seasonal comparisons"
          placeholder="Crop, country or topic"
          all="All seasonal studies"
          limit={6}
        >
          <SeasonDirectory />
        </GroupBrowser>
      </div>
      <SeasonArticles />
    </Container>
  );
}
