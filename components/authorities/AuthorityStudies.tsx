import { ResearchLinks } from '@/components/navigation/ResearchLinks';
import { SiteLink } from '@/components/navigation/SiteLink';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { Container } from '@/components/ui/Container';
import { webPageSchema } from '@/lib/schema/jsonld';
import { pageBreadcrumbs } from '@/lib/seo/breadcrumbs';
import {
  authorityPath,
  AUTHORITIES_HUB_PATH,
} from '@/lib/authorities/registry';
import { AuthorityNonAffiliationNotice } from './AuthorityNonAffiliationNotice';
import {
  authorityStudies,
  studyPath,
  serviceSources,
  SERVICE_REVIEWED,
  studiesFor,
  regulationArticles,
  authorityCsv,
  type AuthorityStudy,
  type RecordGuide,
} from '@/lib/authorities/studies';

const link =
  'font-medium text-forest-800 underline decoration-olive-300 underline-offset-4 hover:decoration-forest-800';
const heading = 'font-serif text-xl text-forest-950 sm:text-2xl';

function ServiceDate() {
  return (
    <p className="mt-2 text-sm text-ink-600">
      Service guide reviewed{' '}
      <time dateTime={SERVICE_REVIEWED}>{SERVICE_REVIEWED}</time>. Check the
      current official record before acting.
    </p>
  );
}
function Reading({ study }: { study: AuthorityStudy }) {
  return (
    <SiteLink className={link} href={'/journal/regulations/' + study.journal}>
      Journal · {regulationArticles[study.journal]}
    </SiteLink>
  );
}
function Sources({ row }: { row: RecordGuide }) {
  return (
    <ul className="mt-3 space-y-3 text-sm leading-6">
      {row.refs.map((id) => {
        const s = serviceSources[id];
        return (
          <li key={id}>
            <a className={link} href={s.url} rel="noreferrer">
              {s.title}
            </a>
            <span className="block text-ink-600">
              {s.organization} · {s.note}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
export function AuthorityDirectory() {
  return (
    <section
      data-browse-group="Regulation"
      className="mt-8"
      aria-labelledby="regulatory-systems"
    >
      <h2 className={heading} id="regulatory-systems">
        Compare agricultural regulatory systems
      </h2>
      <ul className="mt-4 grid gap-3 md:grid-cols-2">
        {authorityStudies.map((study) => (
          <li key={study.slug}>
            <SiteLink
              href={studyPath(study)}
              className="block h-full rounded-card border border-ink-100 bg-white p-4 hover:border-olive-300 hover:shadow-sm"
            >
              <span className="font-semibold text-forest-950">
                {study.title}
              </span>
              <span className="mt-1 block text-sm leading-6 text-ink-600">
                {study.question}
              </span>
            </SiteLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function AuthorityRecords({ slug }: { slug: string }) {
  const studies = studiesFor(slug);
  if (!studies.length) return null;
  return (
    <section aria-labelledby="service-guide" className="mt-9">
      <h2 id="service-guide" className={heading}>
        Official records and services
      </h2>
      <ServiceDate />
      {studies.map((study) => {
        const [a, b] = study.rows;
        const [row, peer] = a.slug === slug ? [a, b] : [b, a];
        return (
          <article
            className="mt-5 rounded-card border border-ink-100 bg-white p-4 sm:p-6"
            key={study.slug}
          >
            <h3 className="font-serif text-xl text-forest-950">
              {row.heading}
            </h3>
            <div className="mt-4 grid gap-5 lg:grid-cols-3">
              <div className="space-y-3 leading-7 text-ink-700 lg:col-span-2">
                <p>{row.detail}</p>
                <p>{row.scenario}</p>
              </div>
              <aside className="rounded-lg bg-olive-50 p-4">
                <h4 className="font-semibold text-forest-950">
                  Official sources
                </h4>
                <Sources row={row} />
              </aside>
            </div>
            <ul className="mt-4 space-y-2 border-t border-ink-100 pt-4 text-sm">
              <li>
                <SiteLink href={studyPath(study)} className={link}>
                  {study.title}
                </SiteLink>
              </li>
              <li>
                <SiteLink href={authorityPath(peer.slug)} className={link}>
                  {peer.country} · {peer.record}
                </SiteLink>
              </li>
              <li>
                <Reading study={study} />
              </li>
            </ul>
          </article>
        );
      })}
    </section>
  );
}

const fields = [
  ['office', 'Office'],
  ['record', 'Public record'],
  ['check', 'What to check'],
  ['limit', 'What remains open'],
] as const;
export function AuthorityComparison({ study }: { study: AuthorityStudy }) {
  const path = studyPath(study);
  return (
    <Container className="py-8 lg:py-10">
      <JsonLd
        data={{
          ...webPageSchema({
            name: study.title,
            description: study.answer,
            path,
          }),
          dateModified: SERVICE_REVIEWED,
          citation: study.rows.flatMap((r) =>
            r.refs.map((id) => serviceSources[id].url),
          ),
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
          Regulatory systems
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-forest-950 sm:text-4xl">
          {study.title}
        </h1>
        <h2 className="mt-6 text-lg font-semibold text-forest-950">
          {study.question}
        </h2>
        <p className="mt-2 text-lg leading-8 text-ink-700">{study.answer}</p>
        <ServiceDate />
      </header>
      <section className="mt-8" aria-labelledby="record-comparison">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="record-comparison" className={heading}>
            Official records compared
          </h2>
          <a
            download={study.slug + '.csv'}
            href={
              'data:text/csv;charset=utf-8,' +
              encodeURIComponent('\uFEFF' + authorityCsv(study))
            }
            className="rounded-md bg-forest-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-forest-900"
          >
            Download comparison CSV
          </a>
        </div>
        <div
          className="mt-4 overflow-x-auto rounded-card border border-ink-100"
          role="region"
          tabIndex={0}
          aria-label="Comparison table"
        >
          <table className="w-full min-w-[38rem] table-fixed text-left text-sm leading-6 text-ink-800">
            <caption className="sr-only">{study.title}</caption>
            <thead className="bg-forest-900 text-white">
              <tr>
                <th scope="col" className="w-36 p-4">
                  Evidence
                </th>
                {study.rows.map((row) => (
                  <th className="p-4" key={row.slug} scope="col">
                    {row.country}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {fields.map(([field, label]) => (
                <tr
                  key={field}
                  className="border-t border-ink-100 align-top odd:bg-white even:bg-olive-50"
                >
                  <th scope="row" className="p-4 text-forest-950">
                    {label}
                  </th>
                  {study.rows.map((r) => (
                    <td key={r.slug} className="p-4">
                      {r[field]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-ink-600 sm:hidden">
          Scroll across the table to see both countries.
        </p>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {study.rows.map((r) => (
            <div
              key={r.slug}
              className="rounded-card border border-ink-100 bg-white p-5"
            >
              <h3 className="font-semibold text-forest-900">
                <SiteLink href={authorityPath(r.slug)} className={link}>
                  {r.country} agricultural authority
                </SiteLink>
              </h3>
              <Sources row={r} />
            </div>
          ))}
        </div>
        <div className="mt-7 max-w-3xl space-y-3 leading-7 text-ink-700">
          <h2 className={heading}>Worked example</h2>
          <p>{study.example}</p>
          <h2 className={heading}>Method and limits</h2>
          <p>
            We compared the published instructions for the same question in each
            country. The example is hypothetical. {study.limit}
          </p>
          <p>
            <Reading study={study} />
          </p>
          {authorityStudies
            .filter((s) => s.journal === study.journal && s.slug !== study.slug)
            .map((s) => (
              <p key={s.slug}>
                <SiteLink className={link} href={studyPath(s)}>
                  {s.title}
                </SiteLink>
              </p>
            ))}
          <p>
            <SiteLink className={link} href={AUTHORITIES_HUB_PATH}>
              Explore agricultural authorities
            </SiteLink>
          </p>
        </div>
      </section>
      <ResearchLinks path={path} />
      <AuthorityNonAffiliationNotice />
    </Container>
  );
}
