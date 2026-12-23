import { SiteLink } from '@/components/navigation/SiteLink';
import { ExternalLink } from '@/components/ui/ExternalLink';
import {
  breedStudies,
  livestockArticles,
  type BreedStudy,
} from '@/lib/comparison/productivity';
import { requireSource } from '@/lib/sources/registry';

const link =
  'font-medium text-forest-800 underline decoration-olive-400 underline-offset-2';
const panel = 'mt-7 rounded-card border border-ink-200 bg-[#FAFAF7] p-4 sm:p-6';
const heading = 'font-serif text-2xl font-bold text-forest-950';

export function BreedStudyIndex() {
  return (
    <section className={panel} aria-labelledby="productivity">
      <h2 id="productivity" className={heading}>
        Compare breed productivity
      </h2>
      <p className="mt-2 text-sm leading-6 text-ink-700">
        Choose a production question. Each comparison includes the population,
        units, source and a downloadable table.
      </p>
      <ul className="my-4 grid gap-2 sm:grid-cols-2">
        {Object.entries(breedStudies).map(([slug, study]) => (
          <li key={slug}>
            <SiteLink
              href={'/compare/breeds/' + slug}
              className="block h-full rounded-lg border border-ink-200 bg-white p-3 hover:border-olive-500"
            >
              <span className={link}>{study.title}</span>
              <span className="mt-1 block text-sm text-ink-600">
                {study.question}
              </span>
            </SiteLink>
          </li>
        ))}
      </ul>
      <SiteLink className={link} href="/journal/livestock">
        Livestock analysis in the Journal
      </SiteLink>
    </section>
  );
}

function download(study: BreedStudy) {
  const source = study.sources
    .map((s) => requireSource(s.sourceId).url)
    .join(' | ');
  const csv = [
    ['Breed', ...study.columns, 'Basis', 'Limitations', 'Sources'],
    ...study.rows.map((row) => [
      row.name,
      ...row.values,
      study.method,
      study.limit,
      source,
    ]),
  ]
    .map((row) =>
      row
        .map((cell) => '"' + String(cell).replaceAll('"', '""') + '"')
        .join(','),
    )
    .join('\r\n');
  return (
    'data:text/csv;charset=utf-8,' + encodeURIComponent('\uFEFF' + csv + '\r\n')
  );
}

export function ProductivityTable({ slug }: { slug: string }) {
  const study = breedStudies[slug];
  if (!study) return null;
  return (
    <section
      className={panel + ' space-y-4 text-ink-700'}
      aria-labelledby="productivity"
    >
      <h2 id="productivity" className={heading}>
        {study.question}
      </h2>
      <div
        role="region"
        aria-label="Breed productivity records"
        tabIndex={0}
        className="overflow-x-auto rounded-lg border border-ink-200 bg-white"
      >
        <table className="block w-full text-right text-sm tabular-nums md:table">
          <caption className="sr-only">{study.title}</caption>
          <thead className="sr-only bg-forest-900 text-white md:not-sr-only">
            <tr>
              <th className="p-3 text-left" scope="col">
                Breed
              </th>
              {study.columns.map((col) => (
                <th className="min-w-24 p-3" scope="col" key={col}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="block divide-y divide-ink-100 md:table-row-group">
            {study.rows.map((row) => (
              <tr className="block pb-2 md:table-row md:pb-0" key={row.id}>
                <th
                  className="mb-1 block bg-ink-50 p-3 text-left md:table-cell md:bg-white"
                  scope="row"
                >
                  <SiteLink className={link} href={'/breeds/' + row.id}>
                    {row.name}
                  </SiteLink>
                </th>
                {row.values.map((v, i) => (
                  <td
                    key={study.columns[i]}
                    className="flex items-baseline justify-between gap-3 px-3 py-1 md:table-cell md:py-3"
                  >
                    <span
                      aria-hidden="true"
                      className="text-left text-ink-600 md:hidden"
                    >
                      {study.columns[i]}
                    </span>
                    <span className="font-semibold md:font-normal">
                      {v.toLocaleString('en-US')}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          {study.sources.map(({ sourceId }) => {
            const s = requireSource(sourceId);
            return (
              <li key={sourceId}>
                <ExternalLink href={s.url} className={link}>
                  {study.sources.length > 1 ? s.title : s.organization}
                  {s.url.endsWith('.pdf') ? ' (PDF)' : ''}
                </ExternalLink>
              </li>
            );
          })}
        </ul>
        <a
          href={download(study)}
          download={slug + '.csv'}
          className="inline-block rounded-lg bg-forest-900 px-4 py-2 font-semibold text-white hover:bg-forest-800"
        >
          Download CSV
        </a>
      </div>
      <p className="max-w-prose leading-7">{study.read}</p>
      <p className="text-sm leading-6">
        Journal ·{' '}
        <SiteLink href={'/journal/livestock/' + study.journal} className={link}>
          {livestockArticles[study.journal]}
        </SiteLink>
      </p>
      <h3 className="border-t border-ink-200 pt-3 font-semibold">
        Next comparison
      </h3>
      {Object.entries(breedStudies)
        .filter(([id, s]) => id !== slug && s.journal === study.journal)
        .map(([id, s]) => (
          <SiteLink key={id} href={'/compare/breeds/' + id} className={link}>
            {s.title}
          </SiteLink>
        ))}
    </section>
  );
}
