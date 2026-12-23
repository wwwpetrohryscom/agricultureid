import { SiteLink } from '@/components/navigation/SiteLink';
import { ExternalLink } from '@/components/ui/ExternalLink';
import {
  countryStudies,
  dataArticles,
  studiesForSeries,
  type CountryStudy,
} from '@/lib/comparison/international';
import {
  seriesGuides,
  seriesDefinition,
  archivedSeries,
  SERIES_VERSION,
} from '@/lib/geo/series-guides';
import { countryPath, datasetPath, datasetSlug } from '@/lib/geo/paths';
import { pairedSeries, studyCsv, profileSample } from '@/lib/geo/series-tables';

const link = 'font-medium text-forest-800 underline underline-offset-2';
const panel =
  'mt-7 space-y-4 rounded-card border border-ink-200 bg-[#FAFAF7] p-4 sm:p-6';
const heading = 'font-serif text-2xl font-bold text-forest-950';

function Download({
  slug,
  csv,
  label,
}: {
  slug: string;
  csv: string;
  label: string;
}) {
  return (
    <a
      className="inline-flex items-center rounded-lg bg-forest-900 px-4 py-3 text-sm font-semibold text-white hover:bg-forest-800"
      download={slug + '.csv'}
      href={'data:text/csv;charset=utf-8,' + encodeURIComponent(csv)}
    >
      {label}
    </a>
  );
}
function ComparisonLink({ id }: { id: string }) {
  return (
    <SiteLink className={link} href={'/compare/countries/' + id}>
      {countryStudies[id]!.title}
    </SiteLink>
  );
}
function ArticleLink({ slug }: { slug: string }) {
  return (
    <SiteLink className={link} href={'/journal/data/' + slug}>
      {dataArticles[slug]}
    </SiteLink>
  );
}
function DataLink({ id }: { id: string }) {
  return (
    <SiteLink className={link} href={datasetPath(datasetSlug(id))}>
      {seriesGuides[id]!.name}
    </SiteLink>
  );
}

function ObservationTable({ id, study }: { id: string; study: CountryStudy }) {
  const { snapshot, rows, start, end } = pairedSeries(study, id);
  const precision = id === 'AG.LND.ARBL.HA.PC' ? 4 : 2;
  const delta = snapshot.unit.startsWith('%')
    ? 'Change (pp)'
    : snapshot.unit.startsWith('index')
      ? 'Change (points)'
      : 'Change';
  const labels = [String(start), String(end), delta];
  const climateMean = id === 'AG.LND.PRCP.MM';
  if (climateMean) labels.pop();
  return (
    <div className="overflow-hidden rounded-lg border border-ink-200 bg-white">
      <table className="block w-full text-right text-sm tabular-nums sm:table">
        <caption className="block bg-forest-900 px-3 py-3 text-left font-semibold text-white sm:table-caption">
          {seriesGuides[id]!.name} · {snapshot.unit}
          {snapshot.estimateFlag ? ' · ILO modeled estimates' : ''}
        </caption>
        <thead className="sr-only text-ink-600 sm:not-sr-only">
          <tr>
            <th className="p-3 text-left" scope="col">
              Country
            </th>
            {labels.map((v) => (
              <th className="p-3" scope="col" key={v}>
                {v}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="block divide-y divide-ink-100 sm:table-row-group">
          {rows.map(({ profile, first, last, change }) => (
            <tr
              key={profile.countryCode}
              className="block pb-2 sm:table-row sm:pb-0"
            >
              <th
                scope="row"
                className="block bg-ink-50 p-3 text-left sm:table-cell sm:bg-white"
              >
                <SiteLink href={countryPath(profile.slug)} className={link}>
                  {profile.name}
                </SiteLink>
              </th>
              {labels.map((label, i) => (
                <td
                  key={label}
                  className="flex items-baseline justify-between gap-2 px-3 py-1 sm:table-cell sm:py-3"
                >
                  <span
                    aria-hidden="true"
                    className="text-left text-ink-600 sm:hidden"
                  >
                    {label}
                  </span>
                  <span className={i === 2 ? 'font-semibold' : 'font-normal'}>
                    {[first, last, change][i]!.toLocaleString('en-US', {
                      maximumFractionDigits: precision,
                      signDisplay: i === 2 ? 'exceptZero' : 'auto',
                    })}
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {climateMean && (
        <p className="border-t border-ink-100 p-3 text-sm">
          Each column records a long-term mean. There is no annual weather
          change to calculate from these values.
        </p>
      )}
    </div>
  );
}
function ChangeNote({ ids }: { ids: string[] }) {
  return (
    <p className="text-sm text-ink-600">
      Changes use unrounded values, calculated as the later value minus the
      earlier one.{' '}
      {ids.some((id) => id.endsWith('.ZS')) &&
        'For shares, pp means percentage points. '}
      {ids.some((id) => id.endsWith('.XD')) &&
        'Index changes are in points relative to a base of 100 in 2014–2016. '}
    </p>
  );
}

export function InternationalStudy({ slug }: { slug: string }) {
  const study = countryStudies[slug]!;
  const companion = Object.entries(countryStudies).find(
    ([key, s]) => s.journal === study.journal && key !== slug,
  );
  return (
    <section aria-labelledby="international-study" className={panel}>
      <h2 className={heading} id="international-study">
        {study.question}
      </h2>
      <p className="text-sm text-ink-600">
        World Bank · World Development Indicators · Release {SERIES_VERSION}
      </p>
      {study.indicators.map((id) => (
        <ObservationTable key={id} study={study} id={id} />
      ))}
      <ChangeNote ids={study.indicators} />
      <p className="leading-7">{study.reading}</p>
      <Download
        slug={slug}
        csv={studyCsv(slug)}
        label="Download comparison CSV"
      />
      <div className="space-y-2 border-t border-ink-200 pt-4 text-sm">
        <h3 className="text-base font-semibold">Definitions and source data</h3>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {study.indicators.map((id) => (
            <li key={id}>
              <DataLink id={id} />
            </li>
          ))}
        </ul>
        <p>
          Journal · <ArticleLink slug={study.journal} />
        </p>
        {companion && (
          <p>
            Also compare · <ComparisonLink id={companion[0]} />
          </p>
        )}
      </div>
    </section>
  );
}

export function SeriesPanel({ id }: { id: string }) {
  const guide = seriesGuides[id];
  if (!guide) return null;
  const matches = studiesForSeries(id);
  const sample = profileSample(id);
  const related = Array.from(
    new Set(matches.flatMap(([, s]) => s.indicators)),
  ).filter((k) => k !== id);
  return (
    <section className={panel} aria-labelledby="series-guide">
      <h2 className={heading} id="series-guide">
        {guide.question}
      </h2>
      <p className="leading-7">{guide.definition}</p>
      <p className="leading-7">{guide.caution}</p>
      <h3 className="font-serif text-xl font-bold">How to use the figures</h3>
      <p className="leading-7">{guide.use}</p>
      {matches.map(([slug, study]) => (
        <div className="space-y-3" key={slug}>
          <ObservationTable id={id} study={study} />
          <p className="text-sm">
            Compare · <ComparisonLink id={slug} />
          </p>
        </div>
      ))}
      {id !== 'AG.LND.PRCP.MM' && <ChangeNote ids={[id]} />}
      <div className="space-y-3 border-t border-ink-200 pt-4 text-sm">
        <h3 className="text-base font-semibold">
          Download the {sample.year} country sample
        </h3>
        <p>
          World Bank · {id} · Release {SERIES_VERSION}. The CSV includes all{' '}
          {sample.total} countries with AgricultureID profiles. {sample.covered}{' '}
          have a value for {sample.year}. Missing values are blank and marked as
          missing.
        </p>
        <Download
          slug={datasetSlug(id) + '-' + sample.year}
          csv={sample.csv}
          label="Download sample CSV"
        />
        <p className="flex flex-wrap gap-x-5 gap-y-2">
          <ExternalLink className={link} href={seriesDefinition(id)}>
            World Bank definition
          </ExternalLink>
          <ExternalLink className={link} href={archivedSeries(id)}>
            Full archived series (JSON)
          </ExternalLink>
        </p>
        <h3 className="text-base font-semibold">Read alongside</h3>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {related.map((code) => (
            <li key={code}>
              <DataLink id={code} />
            </li>
          ))}
        </ul>
        {Array.from(new Set(matches.map(([, s]) => s.journal))).map((slug) => (
          <p key={slug}>
            Journal · <ArticleLink slug={slug} />
          </p>
        ))}
      </div>
    </section>
  );
}
export function InternationalIndex() {
  return (
    <section aria-labelledby="international-index" className={panel}>
      <h2 id="international-index" className={heading}>
        International comparisons
      </h2>
      <p>
        Compare two dates ten years apart. Each table uses the same dates for
        every country and includes a CSV with the source values.
      </p>
      <ul className="grid gap-4 md:grid-cols-2">
        {Object.entries(countryStudies).map(([id, s]) => (
          <li
            className="rounded-lg border border-ink-100 bg-white p-4"
            key={id}
          >
            <ComparisonLink id={id} />
            <p className="mt-2 text-sm text-ink-600">
              {s.end - 10}–{s.end} · {s.question}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function SeriesComparisons({ id }: { id: string }) {
  const studies = studiesForSeries(id);
  if (!studies.length) return null;
  return (
    <aside aria-label="Compare common years" className={panel}>
      <h2 className={heading}>Compare the same years</h2>
      <ul className="space-y-2">
        {studies.map(([slug, s]) => (
          <li key={slug}>
            <ComparisonLink id={slug} /> · {s.end - 10} and {s.end}
          </li>
        ))}
      </ul>
      <p className="text-sm">
        For a single year across all profiled countries, download the CSV from
        the <DataLink id={id} /> dataset.
      </p>
    </aside>
  );
}
