import { ResearchLinks } from '@/components/navigation/ResearchLinks';
import { SiteLink } from '@/components/navigation/SiteLink';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { Container } from '@/components/ui/Container';
import { webPageSchema } from '@/lib/schema/jsonld';
import { pageBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { registryPath, REGISTRIES_HUB_PATH } from '@/lib/registries/registry';
import { AuthorityNonAffiliationNotice } from '@/components/authorities/AuthorityNonAffiliationNotice';
import {
  registryArticles,
  registryReading,
  registryGuidance,
  registryStudies,
  REGISTRY_REVIEWED,
  register,
  registryStudyPath,
  studiesForRegistry,
  registryCsv,
  type RegistryStudy,
} from '@/lib/registries/studies';

const link =
  'font-medium text-forest-800 underline decoration-olive-300 underline-offset-4 hover:decoration-forest-800';
const heading = 'font-serif text-xl text-forest-950 sm:text-2xl';
const directories: Record<string, [string, string]> = {
  'epa-ppls': ['united-states', 'United States'],
  'usda-nass-quickstats': ['united-states', 'United States'],
  'health-canada-pesticide-label-search': ['canada', 'Canada'],
  'apvma-pubcris': ['australia', 'Australia'],
};
function CountryDirectory({ slug }: { slug: string }) {
  const entry = directories[slug];
  return entry ? (
    <SiteLink
      className={link}
      href={'/countries/' + entry[0] + '/agricultural-authorities'}
    >
      {entry[1]} agricultural authorities
    </SiteLink>
  ) : null;
}
export function RegistryDirectory() {
  return (
    <section
      data-browse-group="Registries"
      className="mt-8"
      aria-labelledby="registry-comparisons"
    >
      <h2 className={heading} id="registry-comparisons">
        Compare agricultural registries and databases
      </h2>
      <ul className="mt-4 grid gap-3 md:grid-cols-2">
        {registryStudies.map((study) => (
          <li key={study.slug}>
            <SiteLink
              href={registryStudyPath(study)}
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
export function RegistryConnections({ slug }: { slug: string }) {
  const studies = studiesForRegistry(slug);
  if (!studies.length) return null;
  return (
    <section className="mt-6 rounded-card border border-ink-100 bg-olive-50 p-5">
      <h2 className={heading}>Compare official records</h2>
      {studies.map((s) => (
        <div key={s.slug} className="mt-3 space-y-2 text-sm leading-6">
          <p>
            <SiteLink className={link} href={registryStudyPath(s)}>
              {s.title}
            </SiteLink>
          </p>
          <p>{s.rows.find((r) => r.slug === slug)?.check}</p>
        </div>
      ))}
      <div className="mt-3 space-y-2 text-sm">
        {Array.from(new Set(studies.map((s) => s.journal))).map((j) => (
          <p key={j}>
            <SiteLink className={link} href={'/journal/guides/' + j}>
              Journal · {registryArticles[j]}
            </SiteLink>
          </p>
        ))}
        <CountryDirectory slug={slug} />
      </div>
    </section>
  );
}
const fields = [
  ['query', 'Search by'],
  ['scope', 'What a result covers'],
  ['check', 'How to verify it'],
] as const;
export function RegistryComparison({ study }: { study: RegistryStudy }) {
  const path = registryStudyPath(study);
  return (
    <Container className="py-8 lg:py-10">
      <JsonLd
        data={{
          ...webPageSchema({
            name: study.title,
            description: study.answer,
            path,
          }),
          dateModified: REGISTRY_REVIEWED,
          citation: study.rows.map((r) => registryGuidance[r.ref].url),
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
          Registry comparison ·{' '}
          <time dateTime={REGISTRY_REVIEWED}>{REGISTRY_REVIEWED}</time>
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-forest-950 sm:text-4xl">
          {study.title}
        </h1>
        <h2 className="mt-6 text-lg font-semibold text-forest-950">
          {study.question}
        </h2>
        <p className="mt-2 text-lg leading-8 text-ink-700">{study.answer}</p>
      </header>
      <section className="mt-8" aria-labelledby="registry-study">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="registry-study" className={heading}>
            How to compare the records
          </h2>
          <a
            download={study.slug + '.csv'}
            href={
              'data:text/csv;charset=utf-8,' +
              encodeURIComponent('\uFEFF' + registryCsv(study))
            }
            className="rounded-md bg-forest-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-forest-900"
          >
            Download comparison CSV
          </a>
        </div>
        <div className="mt-4 hidden rounded-card border border-ink-100 md:block">
          <table className="w-full table-fixed text-left text-sm leading-6 text-ink-800">
            <caption className="sr-only">{study.title}</caption>
            <thead className="bg-forest-900 text-white">
              <tr>
                <th scope="col" className="w-36 p-4">
                  Evidence
                </th>
                {study.rows.map((row) => (
                  <th className="p-4" key={row.slug} scope="col">
                    {row.label}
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
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {study.rows.map((r) => {
            const src = registryGuidance[r.ref];
            return (
              <article
                key={r.slug}
                className="rounded-card border border-ink-100 bg-white p-4 sm:p-5"
              >
                <h3 className="font-semibold text-forest-900">
                  <SiteLink href={registryPath(r.slug)} className={link}>
                    {r.label}
                  </SiteLink>
                </h3>
                <dl className="text-sm leading-6 md:hidden">
                  {fields.map(([field, label]) => (
                    <div className="mt-3" key={field}>
                      <dt className="font-semibold text-forest-900">{label}</dt>
                      <dd>{r[field]}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-4 space-y-3 border-t border-ink-100 pt-4 text-sm leading-6">
                  <p>
                    <a
                      className={link}
                      href={register(r.slug).officialUrl}
                      rel="noreferrer"
                    >
                      Open {r.label}
                    </a>
                  </p>
                  <p>
                    {src.organization} ·{' '}
                    <a className={link} href={src.url} rel="noreferrer">
                      {src.title}
                    </a>
                  </p>
                  <CountryDirectory slug={r.slug} />
                </div>
              </article>
            );
          })}
        </div>
        <div className="mt-7 max-w-3xl space-y-3 leading-7 text-ink-700">
          <h2 className={heading}>Worked example</h2>
          <p>{study.example}</p>
          <h2 className={heading}>Method and limits</h2>
          <p>
            We compared the search fields and coverage described by each
            publisher. The example is hypothetical. {study.limit}
          </p>
          <h2 className={heading}>Related analysis</h2>
          <p>
            <SiteLink
              className={link}
              href={'/journal/guides/' + study.journal}
            >
              Journal · {registryArticles[study.journal]}
            </SiteLink>
          </p>
          {study.related.map((p) => (
            <p key={p}>
              <SiteLink className={link} href={p}>
                {registryReading[p]}
              </SiteLink>
            </p>
          ))}
          {registryStudies
            .filter((s) => s.journal === study.journal && s.slug !== study.slug)
            .map((s) => (
              <p key={s.slug}>
                <SiteLink className={link} href={registryStudyPath(s)}>
                  {s.title}
                </SiteLink>
              </p>
            ))}
          <p>
            <SiteLink className={link} href={REGISTRIES_HUB_PATH}>
              Explore official registries and databases
            </SiteLink>
          </p>
        </div>
      </section>
      <AuthorityNonAffiliationNotice />
      <ResearchLinks path={path} />
    </Container>
  );
}
