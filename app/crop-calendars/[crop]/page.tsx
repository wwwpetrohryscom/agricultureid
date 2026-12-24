import { ActivityNotes } from '@/components/calendars/ActivityChecks';
import { zoneComparisons, zoneReview } from '@/data/calendars/zone-review';
import { nationalEvidence } from '@/data/calendars/national-review';
import {
  sessionEvidence,
  sessionReviews,
} from '@/data/calendars/session-review';
import { seasonalCalendars } from '@/lib/calendars/season-studies';
import { calendarStudies } from '@/lib/calendars/studies';
import { CultivarReading } from '@/components/content/CultivarReading';
import { CalendarStudy } from '@/components/calendars/CalendarStudy';
import { PeerCalendars } from '@/components/calendars/CalendarLinks';
import { SEASON_PROGRESS } from '@/lib/calendars/season-progress';
import { SeasonProgress } from '@/components/calendars/SeasonProgress';
import { StateCalendarExample } from '@/components/calendars/StateCalendarExample';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { JsonLd } from '@/components/seo/JsonLd';
import { webPageSchema, breadcrumbSchema } from '@/lib/schema/jsonld';
import { buildMetadata } from '@/lib/seo/metadata';
import { countryName } from '@/lib/geo/registry';
import { getSource } from '@/lib/sources/registry';
import {
  CALENDAR_CAVEAT,
  CALENDAR_FORM_SCOPE_MARKER,
  CALENDAR_GROUP_SCOPE_MARKER,
} from '@/types/calendar';
import {
  cropsWithCalendars,
  calendarsForCrop,
  calendarCoverage,
  calendarCountries,
  cropCalendarPath,
  formatWindow,
  CALENDARS_HUB_PATH,
} from '@/lib/calendars/registry';
import { PUBLISHED_CONTENT, contentUrlPath } from '@/lib/content/registry';
import { FAO_CROP_MATCHES } from '@/data/calendars/fao';
import { RelatedTools } from '@/components/tools/RelatedTools';

type Params = { params: Promise<{ crop: string }> };

export function generateStaticParams() {
  return cropsWithCalendars().map((crop) => ({ crop }));
}

const cropOf = (slug: string) =>
  PUBLISHED_CONTENT.find((c) => c.contentType === 'crop' && c.slug === slug);

/**
 * The source's own item, where it is broader than this page.
 *
 * Thirteen of the FAO matches resolve at CONCEPT_LEVEL: FAO publishes one
 * "Coffee" item and this corpus holds a coffee concept covering arabica,
 * robusta and liberica, so the windows on that page are the group's and not
 * any one species'. The distinction was recorded in the match layer from Wave
 * 42, validated there, and never shown to a reader — the page said "Coffee"
 * and the reader had no way to tell it from an exact match.
 *
 * Read from the match records rather than from the concept register, because
 * what makes the timing broad is what the SOURCE measured, not what this
 * corpus happens to model as a concept.
 */
const conceptLevelFaoNames = (slug: string) =>
  FAO_CROP_MATCHES.filter(
    (m) => m.cropRef === slug && m.granularity === 'CONCEPT_LEVEL',
  ).map((m) => m.faoName);

/** The forms of this crop the source measured separately, where it did. */
const formLevelMatches = (slug: string) =>
  FAO_CROP_MATCHES.filter(
    (m) => m.cropRef === slug && m.granularity === 'FORM_LEVEL',
  );

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { crop } = await params;
  const c = cropOf(crop);
  const entries = calendarsForCrop(crop);
  if (!c || entries.length === 0) return {};
  return buildMetadata({
    title: `${c.title} Planting and Harvest Calendar`,
    description:
      seasonalCalendars.get(crop)?.description ??
      calendarStudies.get(crop)?.description ??
      SEASON_PROGRESS.get(crop)?.description ??
      `Usual sowing and harvest windows for ${c.title.toLowerCase()} with ${calendarCoverage(entries)}. Find the region, season and source for each window.`,
    path: cropCalendarPath(crop),
  });
}

export default async function CropCalendarPage({ params }: Params) {
  const { crop } = await params;
  const c = cropOf(crop);
  const entries = calendarsForCrop(crop);
  if (!c || entries.length === 0) notFound();

  const season = SEASON_PROGRESS.get(crop);
  const groups = [...calendarCountries(entries)].sort(([a], [b]) =>
    countryName(a).localeCompare(countryName(b), 'en'),
  );
  const sources = [...new Set(entries.flatMap((e) => e.sourceReferences))];
  const conceptNames = conceptLevelFaoNames(crop);
  const formMatches = formLevelMatches(crop);

  return (
    <Container className="py-8 lg:py-10">
      <JsonLd
        data={[
          webPageSchema({
            name: `${c.title} planting and harvest calendar`,
            description:
              seasonalCalendars.get(crop)?.description ??
              calendarStudies.get(crop)?.description ??
              SEASON_PROGRESS.get(crop)?.description ??
              `Usual sowing and harvest windows for ${c.title.toLowerCase()} by jurisdiction.`,
            path: cropCalendarPath(crop),
          }),
          breadcrumbSchema([
            { name: 'Crop Calendars', path: CALENDARS_HUB_PATH },
            { name: c.title, path: cropCalendarPath(crop) },
          ]),
        ]}
      />

      <nav aria-label="Breadcrumb" className="text-sm text-ink-500">
        <Link href={CALENDARS_HUB_PATH} className="hover:underline">
          Crop Calendars
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink-700">{c.title}</span>
      </nav>

      <header className="mt-3">
        <h1 className="font-serif text-3xl text-forest-950 lg:text-4xl">
          {c.title} planting and harvest calendar
        </h1>
        <p className="mt-4 max-w-3xl text-ink-700">
          This calendar covers {calendarCoverage(entries)}. Find the usual
          sowing and harvest windows for a state or growing zone.{' '}
          <Link
            href={contentUrlPath(c)}
            className="text-forest-700 hover:underline"
          >
            About {c.title.toLowerCase()}
          </Link>
        </p>
        {(calendarStudies.has(crop) || seasonalCalendars.has(crop)) && (
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-forest-800 underline underline-offset-4">
            <a href="#compare-seasons">
              {entries.length > 1
                ? 'Compare regions and seasons'
                : 'View dates and download CSV'}
            </a>
            <a href="#country-index">Browse all countries</a>
          </p>
        )}
        {season && (
          <nav
            aria-label="State examples"
            className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-forest-800 underline underline-offset-4"
          >
            <a href="#state-example">{season.label} dates</a>
            <a href="#season-progress">Compare with a reported season</a>
          </nav>
        )}
        <Link
          href="/harvest-calendar-explorer"
          className="mt-3 inline-block text-sm font-semibold text-forest-800 underline underline-offset-4"
        >
          Explore planting and harvest by country and month
        </Link>
        {entries.length > 1 && (
          <Link
            href={'/crop-season-comparison-explorer#crop=' + crop}
            className="mt-3 block text-sm font-semibold text-forest-800 underline underline-offset-4"
          >
            Compare {c.title.toLowerCase()} dates in two local records →
          </Link>
        )}
        <Link
          href={'/global-crop-seasonality-matrix#crop=' + crop}
          className="mt-3 block text-sm font-semibold text-forest-800 underline underline-offset-4"
        >
          View {c.title.toLowerCase()} by month in the global matrix →
        </Link>
        <Link
          href={'/global-harvest-availability-explorer#crop=' + crop}
          className="mt-3 block text-sm font-semibold text-forest-800 underline underline-offset-4"
        >
          Find countries harvesting {c.title.toLowerCase()} on specific dates →
        </Link>
        <Link
          href={'/global-crop-supply-calendar#crop=' + crop}
          className="mt-3 block text-sm font-semibold text-forest-800 underline underline-offset-4"
        >
          Combine {c.title.toLowerCase()} harvests across origins →
        </Link>
        <Link
          href={'/global-crop-supply-gap-explorer#crop=' + crop}
          className="mt-3 block text-sm font-semibold text-forest-800 underline underline-offset-4"
        >
          Which countries fill gaps in the {c.title.toLowerCase()} calendar?
        </Link>
        <Link
          href={'/global-crop-supply-resilience-explorer#crop=' + crop}
          className="mt-3 block text-sm font-semibold text-forest-800 underline underline-offset-4"
        >
          Which {c.title.toLowerCase()} dates depend on one country? →
        </Link>
        <Link
          href={'/global-crop-supply-diversification-explorer#crop=' + crop}
          className="mt-3 block text-sm font-semibold text-forest-800 underline underline-offset-4"
        >
          Which {c.title.toLowerCase()} dates survive the loss of two countries?
          →
        </Link>
        <Link
          href={'/global-crop-supply-concentration-explorer#crop=' + crop}
          className="mt-3 block text-sm font-semibold text-forest-800 underline underline-offset-4"
        >
          Which countries cover {c.title.toLowerCase()} dates alone?
        </Link>
      </header>

      {conceptNames.length > 0 && (
        <aside
          className="mt-6 rounded-lg border border-clay-300 bg-clay-50 p-4 text-sm text-ink-800"
          aria-label="What these windows cover"
        >
          <span className="font-medium text-clay-900">
            {CALENDAR_GROUP_SCOPE_MARKER}
          </span>{' '}
          The source publishes {conceptNames.map((n) => `"${n}"`).join(' and ')}{' '}
          as a single item, and {c.title.toLowerCase()} is a group of crops in
          this corpus. A window here is the usual timing for whatever the
          growers in that zone grow under that name, and it cannot be attributed
          to any one member of the group.
        </aside>
      )}

      {formMatches.length > 0 && (
        <aside
          className="mt-6 rounded-lg border border-clay-300 bg-clay-50 p-4 text-sm text-ink-800"
          aria-label="What these windows cover"
        >
          <span className="font-medium text-clay-900">
            {CALENDAR_FORM_SCOPE_MARKER}
          </span>{' '}
          The source records{' '}
          {formMatches.map((m) => `"${m.faoName}" (${m.form})`).join(' and ')}{' '}
          as {formMatches.length === 1 ? 'an item' : 'items'} of its own. Those
          rows describe that form, and the season label shows which item each
          window came from.
        </aside>
      )}

      <aside
        className="mt-6 rounded-lg border border-olive-200 bg-olive-50/60 p-4 text-sm text-ink-700"
        aria-label="Timing caveat"
      >
        {CALENDAR_CAVEAT}
      </aside>

      <CalendarStudy crop={crop} entries={entries} />
      <PeerCalendars crop={crop} />
      <CultivarReading crop={crop} />
      {groups.length > 1 && (
        <nav
          className="mt-8 scroll-mt-24"
          aria-labelledby="locations"
          id="country-index"
        >
          <h2
            id="locations"
            className="font-serif text-xl font-bold text-forest-950"
          >
            Find a country
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {groups.map(([code]) => (
              <li key={code}>
                <a
                  href={'#country-' + code}
                  className="inline-block rounded-full border border-ink-200 bg-white px-3 py-1.5 text-sm text-forest-800 hover:border-olive-500 hover:underline"
                >
                  {countryName(code)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <StateCalendarExample crop={crop} entries={entries} />
      <SeasonProgress crop={crop} />
      {groups.map(([code, rows]) => (
        <section
          key={code}
          id={'country-' + code}
          className="mt-10 scroll-mt-24"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-serif text-xl font-bold text-forest-950">
              {countryName(code)}
            </h2>
            {groups.length > 1 && (
              <a
                className="text-sm text-forest-800 hover:underline"
                href="#country-index"
              >
                All countries ↑
              </a>
            )}
          </div>
          <ActivityNotes crop={crop} />
          <ZoneIdentity places={rows.map((e) => e.jurisdictionName)} />
          <div className="mt-3 overflow-x-auto">
            <table className="w-full table-fixed border-collapse text-sm">
              <caption className="sr-only">
                {c.title} sowing and harvest windows in {countryName(code)}
              </caption>
              <thead>
                <tr className="border-b border-ink-200 text-left text-ink-700">
                  <th scope="col" className="w-[42%] py-2 pr-2 font-semibold">
                    Region and season
                  </th>
                  <th scope="col" className="py-2 pr-2 font-semibold">
                    Usual sowing
                  </th>
                  <th scope="col" className="py-2 font-semibold">
                    Usual harvest
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((e) => (
                  <tr
                    id={e.id}
                    key={e.id}
                    className="scroll-mt-24 border-b border-ink-100 align-top [overflow-wrap:anywhere]"
                  >
                    <th
                      scope="row"
                      className="py-3 pr-2 text-left font-medium text-ink-900"
                    >
                      {e.jurisdictionName}
                      {e.seasonType && (
                        <span className="mt-1 block text-xs font-normal text-ink-700">
                          {e.seasonType}
                        </span>
                      )}
                      <SeasonReview id={e.id} />
                      {e.sourceReferences.map((id) => (
                        <a
                          key={id}
                          href={'#source-' + id}
                          className="mt-1 block text-xs font-normal text-forest-700 underline underline-offset-2"
                        >
                          {id === 'fao-crop-calendar'
                            ? 'FAO · ' + e.lastVerifiedAt
                            : id === 'usda-usual-planting-dates'
                              ? 'USDA NASS · 2010'
                              : (getSource(id)?.title ?? id)}
                        </a>
                      ))}
                    </th>
                    <td className="py-3 pr-2 text-ink-700">
                      {formatWindow(e.sowingWindow) ?? '—'}
                    </td>
                    <td className="py-3 text-ink-700">
                      {formatWindow(e.harvestWindow) ?? '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
      <section className="mt-10">
        <h2 className="font-serif text-xl text-forest-900">
          Sources and dates
        </h2>
        <ul className="mt-3 space-y-2 text-sm">
          {sources.map((sid) => {
            const s = getSource(sid);
            if (!s) return null;
            return (
              <li key={sid} className="scroll-mt-24" id={'source-' + sid}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-forest-700 hover:underline"
                >
                  {s.title}
                </a>
              </li>
            );
          })}
        </ul>
        <p className="mt-3 text-sm text-ink-600">
          {sources.includes('fao-crop-calendar') &&
            'The date beside each FAO record shows when the source updated that zone. '}
          {sources.includes('usda-usual-planting-dates') &&
            'US dates come from the October 2010 USDA NASS publication. '}
          These dates describe usual practice. Check current conditions and
          local guidance before making field decisions.
        </p>
      </section>

      <p className="mt-8 text-sm">
        <Link
          href={CALENDARS_HUB_PATH}
          className="text-forest-700 hover:underline"
        >
          ← All crop calendars
        </Link>
      </p>
      <RelatedTools path={CALENDARS_HUB_PATH} />
    </Container>
  );
}

function SeasonReview({ id }: { id: string }) {
  const row = sessionReviews.get(id);
  if (!row) return null;
  const { href, allCrops } = sessionEvidence(row);
  const [status, , crop, zone, operation] = row;
  const reason = {
    paired: 'dates confirmed',
    missing: 'incomplete dates',
    conflict: 'ambiguous match',
    zone: 'zone names differ',
    no_period: 'period unavailable',
    outside: 'dates disagree with activity table',
  }[status];
  const check = nationalEvidence(id);
  const review = zoneReview(id);
  return (
    <>
      <a
        className="mt-1 block text-xs font-normal text-forest-800 underline underline-offset-2"
        href={href}
      >
        FAO season review · {operation} {reason} · zone {zone} · 23 Dec 2026
        {allCrops && <> · Country file, crop {crop}</>}
      </a>
      {review && (
        <details
          className="mt-2 text-xs font-normal leading-5 text-ink-700"
          data-zone-check={id}
        >
          <summary className="cursor-pointer font-semibold text-forest-900">
            {review.translated
              ? 'Zone translation confirmed'
              : 'Check the two zone names'}{' '}
            · 24 Dec 2026
          </summary>
          <p className="mt-1">
            The activity table labels {review.number} “{review.source}”. The FAO
            directory lists “{review.api}” in English and “{review.french}” in
            French.
          </p>
          {!review.translated && (
            <p>
              The closest place name in the directory is {review.lookup} ·{' '}
              {review.name}.
            </p>
          )}
          <p>{review.finding}</p>
          <a className="text-forest-800 underline" href={review.english}>
            FAO zones in English
          </a>
          {' · '}
          <a className="text-forest-800 underline" href={review.local}>
            FAO zones in French
          </a>
        </details>
      )}
      {check && (
        <details className="mt-2 text-xs font-normal leading-5 text-ink-700">
          <summary className="cursor-pointer font-semibold text-forest-900">
            National source check · 24 Dec 2026
          </summary>
          <p className="mt-1">{check.note}</p>
          <a
            className="text-forest-800 underline underline-offset-2"
            href={check.href}
          >
            {check.label}
          </a>
        </details>
      )}
    </>
  );
}

function ZoneIdentity({ places }: { places: string[] }) {
  const list = zoneComparisons.filter((z) =>
    places.some((p) => p.endsWith('(' + z.activity + ')')),
  );
  const first = list[0];
  if (!first) return null;
  const link = 'font-medium text-forest-800 underline underline-offset-4';
  return (
    <details className="mt-3 space-y-3 rounded-lg bg-olive-50 p-3 text-sm leading-6 text-ink-700">
      <summary className="cursor-pointer font-semibold text-forest-950">
        Geographic check · {list.map((r) => r.activity).join(', ')} · FAO labels
        differ
      </summary>
      <p>
        {first.note} The national source gives geographic context. It does not
        link the two FAO numbering schemes. We retain the original activity
        labels and dates. Confirm the location before using a zone locally.
      </p>
      <ul className="space-y-3">
        {list.map((r) => (
          <li key={r.activity} data-aez={r.activity}>
            <b>
              {r.activity} · {r.source}
            </b>
            . Directory {r.number} is {r.api}. The closest name is {r.name} (
            {r.lookup}). Across {r.total} crops, both sowing and harvest dates
            agree for {r.byNumber} by number and {r.byLabel} by name. Only{' '}
            {r.unique} match this number alone across the country.
          </li>
        ))}
      </ul>
      <p>
        Checked 24 December 2026. A match requires the same set of days for each
        activity across all seasons of the same crop.
      </p>
      <p className="flex flex-wrap gap-3">
        <a className={link} href={first.reference}>
          {first.publication}
        </a>
        <a className={link} href={first.directory}>
          FAO directory
        </a>
        <a className={link} href={first.sessions}>
          FAO country seasons
        </a>
      </p>
    </details>
  );
}
