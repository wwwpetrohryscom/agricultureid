import { SiteLink } from '@/components/navigation/SiteLink';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { Container } from '@/components/ui/Container';
import { webPageSchema } from '@/lib/schema/jsonld';
import { pageBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { ResearchLinks } from '@/components/navigation/ResearchLinks';
import {
  REGIONAL_REVIEWED,
  regionalStudies,
  regionalArticles,
  regionalCsv,
  regionalSources,
  regionalPath,
  regionalProfiles,
  periodRange,
  type RegionalStudy,
  type RegionalRow,
} from '@/lib/geo/potential';

const link =
  'font-medium text-forest-800 underline decoration-olive-400 underline-offset-4 hover:decoration-forest-800';
const heading = 'font-serif text-xl text-forest-950 sm:text-2xl';
const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 3 });
export function RegionalDirectory({ country }: { country?: string }) {
  const matches = regionalStudies.filter(
    (s) =>
      !country ||
      s.rows.some((r) => r.path.startsWith('/countries/' + country + '/')),
  );
  if (!matches.length) return null;
  return (
    <section
      data-browse-group="Regional yields"
      className="mt-8"
      aria-labelledby="regional-directory"
    >
      <h2 className={heading} id="regional-directory">
        Compare regional agricultural potential
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-ink-700">
        Explore recorded harvests and sales alongside the local conditions that
        matter for sourcing a crop. Each comparison includes its own units,
        reporting period and downloadable data.
      </p>
      <ul className={'mt-4 grid gap-3 ' + (country ? '' : 'md:grid-cols-2')}>
        {matches.map((s) => (
          <li
            key={s.slug}
            className="rounded-card border border-ink-100 bg-white p-4 hover:border-olive-300 hover:shadow-sm"
          >
            <SiteLink
              href={regionalPath(s)}
              className="block underline-offset-4 hover:underline"
            >
              <span className="block text-xs font-semibold uppercase tracking-wide text-olive-700">
                {s.crop} · {periodRange(s.rows[0])}
              </span>
              <span className="mt-2 block font-semibold text-forest-950">
                {s.title}
              </span>
              <span className="mt-1 block text-sm leading-6 text-ink-600">
                {s.question}
              </span>
            </SiteLink>
            {!country && (
              <ul className="mt-2 flex flex-wrap gap-x-4 text-sm">
                {s.rows.map((r) => (
                  <li key={r.path}>
                    <SiteLink
                      href={r.path}
                      className={link + ' inline-block py-1'}
                    >
                      {r.label}
                    </SiteLink>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function EvidenceSource({ study }: { study: RegionalStudy }) {
  const source = regionalSources[study.ref];
  return (
    <div className="mt-4 max-w-3xl space-y-2 text-sm leading-6 text-ink-700">
      {study.harvest && (
        <p>
          Each row uses acres harvested for this crop. Area and total output are
          in thousands. Yield is per acre. The January 2026 release includes all
          three harvest years.
        </p>
      )}
      {study.specialization && (
        <p>
          <strong>Area share.</strong> Divide the crop area by{' '}
          {study.specialization.basis} in the same region and period, then
          multiply by 100. {study.specialization.method}
        </p>
      )}
      {study.ref === 'estat' && (
        <p>
          Grain cereals include seed. AgricultureID divides harvested production
          at EU standard humidity (
          <span className="break-all">HPRD_HUMD_EU_THS_T</span>) by area
          (AR_THS_HA) and rounds the result to two decimals. The ratio reflects
          the mix of crops in each region.
        </p>
      )}
      <p>{study.limit}</p>
      <p>
        <span className="font-semibold">{source.organization}</span> ·{' '}
        <a className={link} href={source.url}>
          {source.title}
        </a>
        {study.ref === 'barley22' && (
          <>
            {' '}
            ·{' '}
            <a className={link} href={regionalSources.barley21.url}>
              {regionalSources.barley21.title}
            </a>
          </>
        )}
      </p>
      {study.ref === 'estat' && (
        <p>
          Eurostat observations (JSON){' '}
          {(['eu2022', 'eu2023', 'eu2024'] as const).map((key) => (
            <a
              key={key}
              href={regionalSources[key].url}
              className={link + ' mr-3 inline-block'}
            >
              {key.slice(2)}
            </a>
          ))}
        </p>
      )}
    </div>
  );
}
function JournalLink({ study }: { study: RegionalStudy }) {
  return (
    <p className="mt-3 text-sm leading-6">
      <span className="font-semibold text-olive-700">Journal · </span>
      <SiteLink className={link} href={'/journal/data/' + study.journal}>
        {regionalArticles[study.journal]}
      </SiteLink>
    </p>
  );
}
function OutputDetails({
  study,
  row,
}: {
  study: RegionalStudy;
  row: RegionalRow;
}) {
  if (!study.specialization) return null;
  const us = study.ref === 'silageUS';
  return (
    <details className="my-3 text-sm text-ink-700">
      <summary className="cursor-pointer py-1 font-medium text-forest-800">
        Harvest and reference area
      </summary>
      <p className="mb-1 text-xs leading-5">
        Reference area includes {study.specialization.basis}.
      </p>
      {row.values.map((v) => (
        <p className="text-xs tabular-nums leading-5" key={v.period}>
          <strong>{v.period}</strong> · {number.format(v.production! * 1000)}{' '}
          {us ? 'US short tons' : 'tonnes'} harvested ·{' '}
          {number.format(v.base! * 1000)} {us ? 'acres' : 'ha'} in the reference
          area{v.flag && ' · ' + v.flag}
        </p>
      ))}
    </details>
  );
}
function Observations({
  study,
  row,
}: {
  study: RegionalStudy;
  row: RegionalRow;
}) {
  return (
    <>
      <table className="mt-3 w-full text-left text-xs tabular-nums text-ink-800 sm:text-sm">
        <caption className="sr-only">
          {row.label} · {study.crop}
        </caption>
        <thead>
          <tr className="border-b border-ink-200 align-bottom text-xs text-ink-600">
            <th className="pb-2 pr-1" scope="col">
              Period
            </th>
            {study.columns.map((col) => (
              <th
                className="break-words pb-2 pl-1 text-right"
                key={col}
                scope="col"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {row.values.map((v) => (
            <tr key={v.period} className="border-b border-ink-100">
              <th className="py-2 pr-1 font-medium" scope="row">
                {v.period}
              </th>
              {v.figures.map((f, i) => (
                <td key={study.columns[i]} className="py-2 pl-1 text-right">
                  {number.format(f)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <OutputDetails study={study} row={row} />
    </>
  );
}
export function RegionalEvidence({ path }: { path: string }) {
  const [entry, ...others] = regionalProfiles(path);
  if (!entry) return null;
  const { study, row } = entry;
  return (
    <section
      id="regional-evidence"
      className="mt-6 rounded-card border border-olive-200 bg-olive-50 p-4 sm:p-6"
    >
      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-olive-700">
        Regional data{row.code && ' · ' + row.code}
      </p>
      <h2 className={heading}>
        {study.crop} in {row.label} · {periodRange(row)}
      </h2>
      <div className="mt-4 grid gap-5 lg:grid-cols-2">
        <div className="min-w-0 rounded-card bg-white px-2 pb-3 sm:px-4">
          <Observations study={study} row={row} />
        </div>
        <div className="space-y-2 text-sm leading-6 text-ink-800">
          <p>{row.insight}</p>
          <p>
            <strong>Local check. </strong>
            {row.check}
          </p>
        </div>
      </div>
      <EvidenceSource study={study} />
      <p className="mt-4">
        <SiteLink className={link} href={regionalPath(study)}>
          {study.title}
        </SiteLink>
      </p>
      <JournalLink study={study} />
      {others.length > 0 && (
        <div className="mt-5 border-t border-olive-200 pt-4">
          <h3 className="font-serif text-xl text-forest-950">
            Other harvests in {row.label}
          </h3>
          <p className="mt-1 text-sm text-ink-700">
            Open a crop to see the full series. Each comparison uses its own
            harvest units.
          </p>
          {others.map(({ study: other, row: item }) => (
            <details
              key={other.slug}
              className="mt-3 rounded-card bg-white px-3 text-sm text-ink-800"
            >
              <summary className="cursor-pointer py-3 font-semibold text-forest-900">
                {other.crop} · {item.values.at(-1)!.period} ·{' '}
                {number.format(item.values.at(-1)!.figures[1]!)}{' '}
                {other.columns[1]!.replace(/^Yield [(](.+)[)]$/, '$1')}
              </summary>
              <div className="grid gap-3 pb-3 lg:grid-cols-2">
                <div className="min-w-0">
                  <Observations study={other} row={item} />
                </div>
                <div className="space-y-2 leading-6">
                  <p>{item.insight}</p>
                  <p>
                    <strong>Local check. </strong>
                    {item.check}
                  </p>
                </div>
              </div>
              <EvidenceSource study={other} />
            </details>
          ))}
          <ul className="mt-3 space-y-2 text-sm">
            {others.map(({ study: other }) => (
              <li key={other.slug}>
                <SiteLink className={link} href={regionalPath(other)}>
                  {other.title}
                </SiteLink>
              </li>
            ))}
          </ul>
          {others
            .filter(
              ({ study: s }, i) =>
                s.journal !== study.journal &&
                others.findIndex((x) => x.study.journal === s.journal) === i,
            )
            .map(({ study: other }) => (
              <JournalLink key={other.journal} study={other} />
            ))}
        </div>
      )}
    </section>
  );
}
export function RegionalComparison({ study }: { study: RegionalStudy }) {
  const path = regionalPath(study);
  const index = study.ref === 'abs' ? 0 : 1;

  const related = regionalStudies.filter(
    (s) => s.journal === study.journal && s.slug !== study.slug,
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
          dateModified: REGIONAL_REVIEWED,
          citation: [
            regionalSources[study.ref].url,
            ...(study.ref === 'barley22' ? [regionalSources.barley21.url] : []),
          ],
          about: study.rows.map((r) => ({
            '@type': 'AdministrativeArea',
            name: r.label,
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
          Regional agriculture · Reviewed{' '}
          <time dateTime={REGIONAL_REVIEWED}>{REGIONAL_REVIEWED}</time>
        </p>
        <h1 className="mt-2 break-words font-serif text-3xl font-bold text-forest-950 sm:text-4xl">
          {study.title}
        </h1>
        <h2 className="mt-6 text-lg font-semibold text-forest-950">
          {study.question}
        </h2>
        <p className="mt-2 text-lg leading-8 text-ink-700">{study.answer}</p>
      </header>
      <section className="mt-6" aria-labelledby="regional-study">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className={heading} id="regional-study">
            {study.crop} · {periodRange(study.rows[0])}
          </h2>
          <a
            download={study.slug + '.csv'}
            href={
              'data:text/csv;charset=utf-8,' +
              encodeURIComponent('\uFEFF' + regionalCsv(study))
            }
            className="rounded-md bg-forest-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-forest-900"
          >
            Download comparison CSV
          </a>
        </div>
        <div
          className={
            'mt-4 grid gap-3 ' +
            (study.specialization || study.harvest ? 'lg:grid-cols-2' : '')
          }
        >
          {(study.specialization || study.harvest ? [1, 2] : [index]).map(
            (metric) => {
              const output = (row: RegionalRow) =>
                row.values.at(-1)!.figures[metric]!;
              const share = !!study.specialization && metric === 2;
              const max = share ? 100 : Math.max(...study.rows.map(output));
              return (
                <figure key={metric} className="rounded-card bg-olive-50 p-4">
                  <figcaption className="font-semibold text-forest-950">
                    {study.columns[metric]} ·{' '}
                    {study.rows[0].values.at(-1)?.period}
                  </figcaption>
                  {study.rows.map((r) => (
                    <div
                      key={r.path}
                      className="mt-3 grid items-center gap-x-4 gap-y-1 text-sm sm:grid-cols-[12.5rem_1fr_5rem]"
                    >
                      <span>{r.label}</span>
                      <div
                        aria-hidden="true"
                        className="h-2.5 rounded-full bg-olive-100"
                      >
                        <div
                          className={
                            'h-full rounded-full ' +
                            (share ? 'bg-olive-700' : 'bg-forest-800')
                          }
                          style={{ width: (100 * output(r)) / max + '%' }}
                        />
                      </div>
                      <span className="font-semibold tabular-nums sm:text-right">
                        {number.format(output(r))}
                        {share ? '%' : ''}
                      </span>
                    </div>
                  ))}
                  {share && (
                    <p className="mt-3 text-xs leading-5 text-ink-700">
                      Share of {study.specialization?.basis}. The full bar
                      represents 100%.
                    </p>
                  )}
                </figure>
              );
            },
          )}
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {study.rows.map((r) => (
            <article
              key={r.path}
              className="min-w-0 rounded-card border border-ink-100 bg-white p-3 sm:p-5"
            >
              <h3 className="text-lg font-semibold">
                <SiteLink href={r.path} className={link}>
                  {r.label}
                </SiteLink>
                {r.code && (
                  <span className="text-sm text-ink-500"> · {r.code}</span>
                )}
              </h3>
              <Observations study={study} row={r} />
              <p className="mt-3 text-sm leading-6 text-ink-700">{r.check}</p>
            </article>
          ))}
        </div>
        <h2 className={heading + ' mt-6'}>How to read the difference</h2>
        <p className="mt-2 max-w-3xl leading-7 text-ink-800">{study.example}</p>
        <EvidenceSource study={study} />
        <JournalLink study={study} />
        {related.map((other) => (
          <p key={other.slug} className="mt-3 text-sm">
            <SiteLink className={link} href={regionalPath(other)}>
              Compare next · {other.title}
            </SiteLink>
          </p>
        ))}
      </section>
      <ResearchLinks path={path} />
    </Container>
  );
}
