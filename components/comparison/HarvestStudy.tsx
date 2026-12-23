import { harvestStudy } from '@/lib/comparison/harvests';
import { SOY_STUDY } from '@/lib/comparison/methods';
import { SiteLink } from '@/components/navigation/SiteLink';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { requireSource } from '@/lib/sources/registry';
import { commodityMarketPath } from '@/lib/markets/registry';
import { countryPath } from '@/lib/geo/paths';

const link =
  'font-medium text-forest-800 underline decoration-olive-400 underline-offset-2';
const fmt = (n: number) => n.toLocaleString('en', { maximumFractionDigits: 2 });

export function HarvestStudy({ slug }: { slug: string }) {
  const result = harvestStudy(slug);
  if (!result) return null;
  const { study, tables, version, retrievedAt } = result;
  const evidence = requireSource(study.source);
  const csv = [
    [
      'Country',
      'Year',
      'Product',
      'Production (t)',
      'Harvested area (ha)',
      'Yield (kg/ha)',
      'Source',
      'Version',
      'Status',
    ],
    ...tables.flatMap((t) =>
      t.rows.map((r) => [
        t.country.countryCode,
        2024,
        r.name,
        r.tonnes,
        r.area,
        r.yieldKg,
        'FAO FAOSTAT QCL CC BY 4.0',
        version,
        'observed',
      ]),
    ),
  ]
    .map((row) => row.join(','))
    .join('\r\n');
  return (
    <section
      aria-labelledby="harvest-question"
      className="mt-7 space-y-4 leading-7 text-ink-700"
    >
      <h2
        className="font-serif text-2xl font-bold text-forest-950"
        id="harvest-question"
      >
        {study.question}
      </h2>
      <p className="max-w-4xl">
        {study.answer}{' '}
        <ExternalLink className={link} href={evidence.url}>
          {evidence.organization} guide
        </ExternalLink>
      </p>
      <div className="grid gap-4 xl:grid-cols-2">
        {tables.map(({ country, rows }) => (
          <div
            key={country.slug}
            className="min-w-0 rounded-card border border-ink-200 p-4"
          >
            <h3 className="mb-2 font-serif text-xl">
              <SiteLink className={link} href={countryPath(country.slug)}>
                {country.name}
              </SiteLink>{' '}
              · 2024
            </h3>
            <div
              role="region"
              aria-label={country.name + ' harvest'}
              tabIndex={0}
              className="overflow-x-auto"
            >
              <table className="w-full text-right text-sm tabular-nums">
                <caption className="sr-only">
                  {country.name} crop output, harvested area and yield in 2024
                </caption>
                <thead>
                  <tr className="text-ink-600">
                    <th className="py-2 text-left" scope="col">
                      Product
                    </th>
                    <th className="pl-3" scope="col">
                      Output (t)
                    </th>
                    <th className="pl-3" scope="col">
                      Area (ha)
                    </th>
                    <th className="pl-3" scope="col">
                      Yield (kg/ha)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.product} className="border-t border-ink-100">
                      <th scope="row" className="py-3 text-left">
                        <SiteLink
                          className={link}
                          href={commodityMarketPath(r.product)}
                        >
                          {r.name}
                        </SiteLink>
                      </th>
                      {[r.tonnes, r.area, r.yieldKg].map((n, i) => (
                        <td key={i} className="pl-3">
                          {fmt(n)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
      <p className="text-sm sm:hidden">
        Scroll each table sideways to see every column.
      </p>
      <p className="text-sm">
        FAO ·{' '}
        <ExternalLink className={link} href={requireSource('faostat-qcl').url}>
          FAOSTAT QCL
        </ExternalLink>{' '}
        · version {version} · retrieved {retrievedAt} · CC BY 4.0. All rows use
        the observed category in this extract, which includes official and
        externally supplied values.
      </p>
      <p className="rounded-card bg-[#FAFAF7] p-4">{study.check}</p>
      <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <a
          className={link}
          href={'data:text/csv;charset=utf-8,' + encodeURIComponent(csv)}
          download={slug + '-2024.csv'}
        >
          Download both tables (CSV)
        </a>
        <SiteLink className={link} href={'/tools/' + study.tool[0]}>
          {study.tool[1]}
        </SiteLink>
        {slug === 'major-oilseeds' && (
          <SiteLink className={link} href={SOY_STUDY}>
            Why Brazil produced more soybeans than the US
          </SiteLink>
        )}
      </div>
      <h2 className="pt-3 font-serif text-2xl font-bold text-forest-950">
        Plant traits and growing conditions
      </h2>
    </section>
  );
}
