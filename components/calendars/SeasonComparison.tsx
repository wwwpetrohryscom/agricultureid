import { concentrationStudies } from '@/lib/calendars/concentration-studies';
import {
  concentrationPath,
  concentrationHash,
  concentrate,
} from '@/lib/calendars/concentration';
import { diversificationStudies } from '@/lib/calendars/diversification-studies';
import {
  diversificationPath,
  diversificationHash,
  diversify,
} from '@/lib/calendars/diversification';
import { resilienceStudies } from '@/lib/calendars/resilience-studies';
import {
  resiliencePath,
  resilienceHash,
  resilience,
} from '@/lib/calendars/resilience';
import { dateRanges } from '@/lib/calendars/overlap';
import { gapStudies } from '@/lib/calendars/gap-studies';
import { gapPath, gapHash, compareGaps } from '@/lib/calendars/gap';
import { Container } from '@/components/ui/Container';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { ResearchLinks } from '@/components/navigation/ResearchLinks';
import { SiteLink } from '@/components/navigation/SiteLink';
import { JsonLd } from '@/components/seo/JsonLd';
import { webPageSchema } from '@/lib/schema/jsonld';
import { pageBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { requireSource } from '@/lib/sources/registry';
import { FAO_CALENDAR_SNAPSHOT } from '@/data/calendars/fao';
import {
  seasonStudies,
  seasonPath,
  seasonReviewed,
  seasonArticles,
  type SeasonStudy,
} from '@/lib/calendars/season-studies';
import { sharedDates, studyRows } from '@/lib/calendars/season-comparison';
import { months, seasonsCsv } from '@/lib/calendars/timeline';
import { Band } from './SeasonBand';

const link =
  'font-medium text-forest-800 underline decoration-olive-400 underline-offset-4 hover:decoration-forest-800';
const heading = 'font-serif text-2xl font-bold leading-tight text-forest-950';

export function SeasonDirectory() {
  return (
    <section
      id="season-directory"
      aria-labelledby="crop-season-title"
      className="mt-8 scroll-mt-24"
    >
      <h2 className={heading} id="crop-season-title">
        Seasonal comparisons
      </h2>
      <p className="mt-2 max-w-3xl leading-7 text-ink-700">
        Compare the original local records within and across countries. Each
        study includes a timeline and a CSV download.
      </p>
      <p className="mt-3 flex flex-wrap items-center gap-4">
        <SiteLink
          className="inline-block rounded-lg bg-forest-800 px-4 py-3 font-semibold text-white hover:bg-forest-950"
          href="/crop-season-comparison-explorer"
        >
          Open Crop Season Comparison Explorer →
        </SiteLink>
        <SiteLink className={link} href={concentrationPath}>
          Global Crop Supply Concentration Explorer
        </SiteLink>
        <SiteLink className={link} href={diversificationPath}>
          Global Crop Supply Diversification Explorer
        </SiteLink>
        <SiteLink className={link} href={resiliencePath}>
          Global Crop Supply Resilience Explorer
        </SiteLink>
        <SiteLink className={link} href={gapPath}>
          Global Crop Supply Gap Explorer
        </SiteLink>
        {' · '}
        <SiteLink className={link} href="/global-crop-supply-calendar">
          Global Crop Supply Calendar
        </SiteLink>
        <SiteLink className={link} href="/global-harvest-availability-explorer">
          Global Harvest Availability Explorer
        </SiteLink>
        <SiteLink className={link} href="/global-crop-seasonality-matrix">
          Global Crop Seasonality Matrix
        </SiteLink>
        <SiteLink className={link} href="/harvest-calendar-explorer">
          Find crops by country and month
        </SiteLink>
      </p>
      <ul className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {seasonStudies.map((s) => (
          <li key={s.slug} className="rounded-card border border-ink-200 p-4">
            <SiteLink className={link} href={seasonPath(s)}>
              {s.title}
            </SiteLink>
            <p className="mt-2 text-sm leading-6 text-ink-700">{s.question}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
function total(value: ReturnType<typeof sharedDates>) {
  if (!value) return 'Unknown';
  return String(value.count) + (value.annual ? ' *' : '');
}
export function SeasonComparison({ study }: { study: SeasonStudy }) {
  const path = seasonPath(study);
  const source = requireSource('fao-crop-calendar');
  const rows = studyRows(study);
  const crop = rows[0]!.crop;
  const codes = Array.from(
    new Set(rows.filter((r) => r.crop === crop).map((r) => r.code)),
  );
  const isGap = gapStudies.some((s) => s.slug === study.slug);
  const selection = {
    crop,
    origins: isGap ? codes.slice(0, 2) : codes,
    candidate: isGap ? codes[2] : undefined,
    annual: false,
  };
  const coverage = isGap ? compareGaps(rows, selection) : undefined;
  const gapUrl = gapPath + gapHash(selection);
  const isScenario = resilienceStudies.some((s) => s.slug === study.slug);
  const scenario = {
    crop,
    origins: isScenario ? codes.slice(0, 3) : codes,
    remove: isScenario ? codes[0] : undefined,
    replacement: isScenario ? codes[3] : undefined,
    annual: false,
  };
  const test = isScenario ? resilience(rows, scenario) : undefined;
  const resilienceUrl = resiliencePath + resilienceHash(scenario);
  const selectionC = { crop, origins: codes, annual: false };
  const concentration = concentrationStudies.some((s) => s.slug === study.slug)
    ? concentrate(rows, selectionC)
    : undefined;
  const concentrationUrl = concentrationPath + concentrationHash(selectionC);
  const selectionD = { crop, origins: codes, annual: false, target: 300 };
  const group = diversificationStudies.some((s) => s.slug === study.slug)
    ? diversify(rows, selectionD)
    : undefined;
  const diversUrl = diversificationPath + diversificationHash(selectionD);
  const journal = '/journal/data/' + study.journal;
  const annual = study.pairs.some(([a, b]) =>
    ['sow', 'harvest'].some((k) => {
      const op = k === 'sow' ? 'sow' : 'harvest';
      return sharedDates(rows[a]![op], rows[b]![op])?.annual;
    }),
  );
  return (
    <Container className="py-8 lg:py-10">
      <JsonLd
        data={{
          ...webPageSchema({
            name: study.title,
            description: study.answer,
            path,
          }),
          dateModified: seasonReviewed,
          citation: [source.url],
          about: Array.from(new Set(rows.map((r) => r.name)), (name) => ({
            '@type': 'Thing',
            name,
          })),
        }}
      />
      <Breadcrumbs
        items={[
          ...pageBreadcrumbs('Compare', '/compare'),
          { name: study.title, path },
        ]}
      />
      <header className="mt-6 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-olive-700">
          Crop calendars ·{' '}
          {Array.from(new Set(rows.map((r) => r.country))).join(' · ')}
        </p>
        <h1 className="mt-2 break-words font-serif text-3xl font-bold leading-tight text-forest-950 sm:text-4xl">
          {study.title}
        </h1>
        <h2 className="mt-6 text-lg font-semibold text-forest-950">
          {study.question}
        </h2>
        <p className="mt-2 text-lg leading-8 text-ink-700">{study.answer}</p>
      </header>
      {concentration && (
        <section
          aria-label="Harvest concentration"
          className="mt-6 space-y-4 rounded-card bg-olive-50 p-4"
        >
          <h2 className={heading}>Who covers these dates alone?</h2>
          <p>
            Of <strong>{concentration.covered} covered days</strong>,{' '}
            {concentration.single} have a single country in harvest. The
            concentration index is{' '}
            <strong>{concentration.score?.toLocaleString('en-US')}</strong>.
          </p>
          <ul className="grid gap-3 text-sm sm:grid-cols-2">
            {concentration.ranked.map((c) => (
              <li
                key={c.code}
                data-origin={c.code}
                className="space-y-1 rounded-lg bg-white p-3"
              >
                <b>
                  {c.name} · {c.share?.toFixed(1)}% of covered days
                </b>
                <p>
                  {c.only.length} days alone ·{' '}
                  {c.exclusive.join(', ') || 'All dates shared'}
                </p>
                <p>
                  Without this country · {c.after.covered} days left · Index{' '}
                  {c.after.score?.toLocaleString('en-US') ?? 'N/A'}
                </p>
                <SiteLink
                  className={link}
                  href={
                    concentrationPath +
                    concentrationHash({ ...selectionC, focus: c.code })
                  }
                >
                  See each month without {c.name} →
                </SiteLink>
              </li>
            ))}
          </ul>
          <p className="text-sm">
            Each harvest date counts once. We merge local seasons by country and
            split shared dates equally. The index sums squared percentage shares
            before rounding. Four equal shares score 2,500 and one country alone
            scores 10,000. These shares describe timing only. Full-year rows are
            excluded.
          </p>
          <SiteLink className={link} href={concentrationUrl}>
            Compare country shares and export the daily calendar →
          </SiteLink>
        </section>
      )}
      {group && group.exact && (
        <section
          aria-label="Country combinations"
          className="mt-6 space-y-4 rounded-card bg-olive-50 p-4"
        >
          <h2 className={heading}>
            Which harvest dates survive two exclusions?
          </h2>
          <p>
            The four countries cover <strong>{group.covered} days</strong>. A
            minimum of {group.exact.keep.length} can keep them all. One such
            group is {group.names(group.exact.keep)}.
          </p>
          <p>
            <strong>{group.stable.length} days</strong> have at least three
            countries in harvest and survive every two-country loss. These dates
            are {dateRanges(group.stable).join(', ')}.
          </p>
          <ul className="grid gap-3 text-sm sm:grid-cols-2">
            {group.pairs.map((g) => (
              <li key={g.bits} className="space-y-1 rounded-lg bg-white p-3">
                <b>
                  {group.names(g.keep)} · {g.count} days left
                </b>
                <p>
                  Lost dates ·{' '}
                  {dateRanges(group.lostDays(g.bits)).join(', ') || 'None'}
                </p>
                <SiteLink
                  className={link}
                  href={
                    diversificationPath +
                    diversificationHash({ ...selectionD, drop: g.drop })
                  }
                >
                  Test without {group.names(g.drop)} →
                </SiteLink>
              </li>
            ))}
          </ul>
          <p className="text-sm">
            Each country counts once per day across its local zones. Full-year
            records are excluded. Both endpoints count. The six remaining pairs
            can cover different dates even when the totals match.
          </p>
          <SiteLink className={link} href={diversUrl}>
            Set a harvest target and compare all combinations →
          </SiteLink>
        </section>
      )}
      {test && test.selected && (
        <section className="mt-5 space-y-3 rounded-card bg-olive-50 p-4">
          <h2 className={heading}>What if {test.removed.name} drops out?</h2>
          <p>
            The three starting countries cover {test.covered} dates.{' '}
            {test.risks
              .slice(1)
              .map((c) => c.name)
              .join(' and ')}{' '}
            retain {test.removed.retained}. Adding {test.selected.name} brings
            the revised total to <strong>{test.total} of 365 days</strong>.
          </p>
          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            {(
              [
                ['Lost with ' + test.removed.name, test.lost],
                ['Restored by ' + test.selected.name, test.restored],
                ['Still lost', test.exposed],
                ['New dates outside the original', test.extra],
              ] as const
            ).map(([title, days]) => (
              <div
                key={title}
                className="rounded-lg border border-ink-200 bg-white p-3"
              >
                <dt className="font-semibold">
                  {title} · {days.size} days
                </dt>
                <dd>{dateRanges(days).join(', ') || 'None'}</dd>
              </div>
            ))}
          </dl>
          <p className="text-sm">
            Each date counts once. Full-year records are excluded. Compare the
            loss of each starting country separately below.
          </p>
          <ul className="flex flex-wrap gap-4 text-sm">
            {test.risks.map((r) => (
              <li key={r.code}>
                <SiteLink
                  className={link}
                  href={
                    resiliencePath +
                    resilienceHash({ ...scenario, remove: r.code })
                  }
                >
                  Without {r.name} · {r.unique.size} days lost
                </SiteLink>
              </li>
            ))}
          </ul>
          <SiteLink className={link} href={resilienceUrl}>
            Test another replacement in the resilience explorer →
          </SiteLink>
        </section>
      )}
      {coverage && coverage.selected && (
        <section className="mt-5 space-y-2 rounded-card bg-olive-50 p-4">
          <h2 className={heading}>
            What changes with {coverage.selected.name}?
          </h2>
          <p>
            {coverage.countries.map((c) => c.name).join(' and ')} cover{' '}
            {coverage.covered} days. Adding {coverage.selected.name} takes the
            total to <strong>{coverage.total} of 365 days</strong>.
          </p>
          <p>
            <strong>New coverage</strong> · {coverage.added.join(', ')}
          </p>
          <p>
            <strong>Still open</strong> ·{' '}
            {coverage.remaining.join(', ') || 'No gaps'}
          </p>
          <p className="text-sm">
            Whole-year records excluded. All dates count once across the
            selected zones.
          </p>
          <SiteLink className={link} href={gapUrl}>
            Try another country in the gap explorer →
          </SiteLink>
        </section>
      )}
      <section className="mt-7" aria-labelledby="dates-title">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className={heading} id="dates-title">
            Planting and harvest windows
          </h2>
          <a
            className="rounded-md bg-forest-800 px-4 py-2 text-sm font-semibold text-white hover:bg-forest-950"
            href={
              'data:text/csv;charset=utf-8,' +
              encodeURIComponent('\uFEFF' + seasonsCsv('', rows))
            }
            download={study.slug + '.csv'}
          >
            Download {rows.length} records (CSV)
          </a>
        </div>
        <ol className="mt-4 grid gap-4 md:grid-cols-2" id="season-records">
          {rows.map((r, i) => (
            <li
              className="min-w-0 rounded-card border border-ink-200 bg-[#FAFAF7] p-4"
              key={r.id}
            >
              <h3 className="font-serif text-xl font-bold text-forest-950">
                {i + 1}. {r.label}
              </h3>
              <p className="mt-1 text-sm leading-6 text-ink-700">
                {r.country} · {r.place}
              </p>
              <div
                aria-hidden="true"
                className="mt-4 grid grid-cols-12 text-center text-xs text-ink-600"
              >
                {months.map((m) => (
                  <span key={m}>{m[0]}</span>
                ))}
              </div>
              <Band label="Planting" window={r.sow} />
              <Band label="Harvest" window={r.harvest} />
              <p className="mt-4 text-sm leading-6 text-ink-700">
                <SiteLink
                  className={link}
                  href={'/crop-calendars/' + r.crop + '#' + r.id}
                >
                  {r.name} calendar
                </SiteLink>{' '}
                · FAO <time dateTime={r.vintage}>{r.vintage}</time>
              </p>
            </li>
          ))}
        </ol>
      </section>
      <section className="mt-8 max-w-3xl" aria-labelledby="shared-dates">
        <h2 className={heading} id="shared-dates">
          How many dates coincide?
        </h2>
        <p className="mt-2 leading-7 text-ink-700">
          Each pair refers to the numbered records above. Counts include the
          first and last date on a 365-day calendar. A period that crosses New
          Year continues in January.
        </p>
        <table className="mt-4 w-full text-left text-sm sm:text-base">
          <caption className="sr-only">
            Number of common calendar dates for each operation
          </caption>
          <thead className="bg-olive-50 text-forest-950">
            <tr>
              <th scope="col" className="p-2">
                Records
              </th>
              <th scope="col" className="p-2 text-right">
                Planting
              </th>
              <th scope="col" className="p-2 text-right">
                Harvest
              </th>
            </tr>
          </thead>
          <tbody>
            {study.pairs.map(([a, b]) => (
              <tr
                key={a + '-' + b}
                className="border-b border-ink-100 tabular-nums"
              >
                <th scope="row" className="p-2">
                  {a + 1} and {b + 1}
                </th>
                {(['sow', 'harvest'] as const).map((k) => (
                  <td key={k} className="p-2 text-right">
                    {total(sharedDates(rows[a]![k], rows[b]![k]))}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {annual && (
          <p className="mt-2 text-sm leading-6">
            * At least one record covers the whole year. This count cannot
            identify a peak.
          </p>
        )}
        {rows.some((r) => !r.harvest || !r.sow) && (
          <p className="mt-2 text-sm leading-6">
            Unknown means at least one operation is missing. Zero means the two
            reported periods have no dates in common.
          </p>
        )}
        <p className="mt-4 leading-7">{study.note}</p>
        <p className="mt-4 text-sm leading-6 text-ink-700">
          Source ·{' '}
          <a className={link} href={source.url}>
            FAO Crop Calendar
          </a>
          . AgricultureID calculated the overlaps from the{' '}
          {FAO_CALENDAR_SNAPSHOT.retrievedAt} extract. Dates beside the records
          show the original zone updates. These seasonal windows describe usual
          practice and cannot predict individual field dates or crop volumes.
        </p>
      </section>
      <nav
        className="mt-8 rounded-card border border-olive-200 bg-olive-50 p-4"
        aria-label="Related seasonal analysis"
      >
        <h2 className={heading}>Explore the evidence</h2>
        <ul className="mt-2 space-y-3">
          <li>
            <SiteLink className={link} href={journal}>
              Journal · {seasonArticles.get(journal)}
            </SiteLink>
          </li>
          {seasonStudies
            .filter((s) => s.journal === study.journal && s.slug !== study.slug)
            .map((s) => (
              <li key={s.slug}>
                <SiteLink className={link} href={seasonPath(s)}>
                  {s.title}
                </SiteLink>
              </li>
            ))}
          <li>
            <SiteLink className={link} href="/crop-calendars">
              All crop calendars
            </SiteLink>
          </li>
        </ul>
      </nav>
      <p className="mt-5 flex flex-wrap gap-4">
        {!concentration && (
          <SiteLink href={concentrationUrl} className={link}>
            Measure harvest concentration by country →
          </SiteLink>
        )}
        {!group && (
          <SiteLink href={diversUrl} className={link}>
            Compare smaller groups and two-country losses →
          </SiteLink>
        )}
        {!isScenario && (
          <SiteLink href={resilienceUrl} className={link}>
            Which harvest dates depend on one country? →
          </SiteLink>
        )}
        {!isGap && (
          <SiteLink href={gapUrl} className={link}>
            Find more origins to fill harvest gaps →
          </SiteLink>
        )}
        <SiteLink
          href={'/crop-season-comparison-explorer#crop=' + rows[0]!.crop}
          className={link}
        >
          Compare other {rows[0]!.name.toLowerCase()} seasons
        </SiteLink>
        <SiteLink
          href={
            '/global-crop-supply-calendar#crop=' +
            rows[0]!.crop +
            '&origins=' +
            Array.from(
              new Set(
                rows.filter((r) => r.crop === rows[0]!.crop).map((r) => r.code),
              ),
            ).join(',')
          }
          className={link}
        >
          Check {rows[0]!.name.toLowerCase()} coverage across all zones →
        </SiteLink>
        <SiteLink
          href={'/global-harvest-availability-explorer#crop=' + rows[0]!.crop}
          className={link}
        >
          Check harvest dates across countries →
        </SiteLink>
        <SiteLink
          href={'/global-crop-seasonality-matrix#crop=' + rows[0]!.crop}
          className={link}
        >
          See {rows[0]!.name.toLowerCase()} by month
        </SiteLink>
        <SiteLink href="/harvest-calendar-explorer" className={link}>
          Harvest Calendar Explorer by country and month
        </SiteLink>
      </p>
      <ResearchLinks path={path} />
    </Container>
  );
}
