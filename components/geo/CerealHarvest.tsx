import { cerealHarvest } from '@/lib/geo/cereal-harvest';
import { GRAIN_STUDY, SOY_STUDY } from '@/lib/comparison/methods';
import { SiteLink } from '@/components/navigation/SiteLink';
import type { CountryAgricultureProfile } from '@/types/geo';

const change = (v: number, base: number) =>
  (v / base - 1).toLocaleString('en', {
    style: 'percent',
    maximumFractionDigits: 1,
    minimumFractionDigits: 1,
    signDisplay: 'exceptZero',
  });
const format = (v: number) =>
  v.toLocaleString('en', { maximumFractionDigits: 2 });
const link =
  'font-medium text-forest-800 underline decoration-olive-400 underline-offset-2';

export function CerealHarvest({
  profile,
}: {
  profile: CountryAgricultureProfile;
}) {
  const s = cerealHarvest(profile.countryCode);
  if (!s) return null;
  const { last, previous, annual } = s;
  const code = profile.countryCode;
  const study = ['UKR', 'POL', 'ROU', 'CZE', 'HUN'].includes(code)
    ? GRAIN_STUDY
    : ['BRA', 'USA'].includes(code)
      ? SOY_STUDY
      : null;
  return (
    <section
      id="cereal-harvest"
      aria-labelledby="annual-harvest-title"
      className="mt-7 scroll-mt-24 rounded-card border border-ink-200 bg-[#FAFAF7] p-5 text-ink-700"
    >
      <h2
        className="font-serif text-2xl font-bold text-forest-950"
        id="annual-harvest-title"
      >
        Cereal harvest in {profile.name} · {last.year}
      </h2>
      <p className="mt-2 text-sm leading-6">
        The most recent year with both measures in this World Bank extract
        covers cereals harvested for dry grain. National totals combine
        different crops.
      </p>
      <dl className="my-4 grid gap-3 sm:grid-cols-2">
        {(
          [
            ['tonnes', 'Cereal production', 't', 'cereal-production'],
            ['kg', 'Yield per harvested hectare', 'kg/ha', 'cereal-yield'],
          ] as const
        ).map(([field, label, unit, slug]) => (
          <div key={field} className="min-w-0 border-l-2 border-olive-500 pl-3">
            <dt className="text-sm">
              <SiteLink href={'/agricultural-data/' + slug} className={link}>
                {label}
              </SiteLink>
            </dt>
            <dd className="mt-1 break-words font-serif text-xl font-bold tabular-nums text-forest-950 sm:text-2xl">
              {format(last[field])} {unit}
            </dd>
            {previous && (
              <dd className="text-sm">
                {change(last[field], previous[field])} vs {previous.year}
              </dd>
            )}
          </div>
        ))}
      </dl>
      {previous &&
        (last.tonnes - previous.tonnes) * (last.kg - previous.kg) < 0 && (
          <p className="mb-3 text-sm">
            Output and yield moved in opposite directions. A change in the area
            harvested can outweigh a change in tonnes per hectare.
          </p>
        )}
      <details>
        <summary className="cursor-pointer font-semibold text-forest-800">
          Annual figures for {annual[0]!.year}–{last.year}
        </summary>
        <div
          role="region"
          aria-label="Annual harvest figures"
          tabIndex={0}
          className="mt-3 overflow-x-auto"
        >
          <table className="w-full text-right text-sm tabular-nums">
            <caption className="sr-only">
              {profile.name} cereal harvests
            </caption>
            <thead>
              <tr>
                <th scope="col" className="text-left">
                  Year
                </th>
                <th scope="col" className="pl-2">
                  Output (t)
                </th>
                <th scope="col" className="pl-2">
                  Yield (kg/ha)
                </th>
              </tr>
            </thead>
            <tbody>
              {annual.map((r) => (
                <tr key={r.year} className="border-t border-ink-200">
                  <th className="py-2 text-left" scope="row">
                    {r.year}
                  </th>
                  <td className="pl-2">{format(r.tonnes)}</td>
                  <td className="pl-2">{format(r.kg)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-sm">
          Only years with both figures appear. Changes use the previous calendar
          year and unrounded values. Each country’s latest year can differ from
          the shared year in a group comparison.
        </p>
      </details>
      <p className="mt-3 text-xs leading-5 text-ink-600">
        World Development Indicators · version {s.version} · retrieved{' '}
        {s.retrievedAt} ·{' '}
        <SiteLink className={link} href="/datasets/worldbank-ag-prd-crel-mt">
          Production data
        </SiteLink>{' '}
        ·{' '}
        <SiteLink className={link} href="/datasets/worldbank-ag-yld-crel-kg">
          Yield data
        </SiteLink>
      </p>
      {study && (
        <SiteLink className={'mt-3 inline-block text-sm ' + link} href={study}>
          {study === GRAIN_STUDY
            ? 'How Ukraine’s harvest changed and how five countries compare'
            : 'Brazil and US soybean harvests explained'}
        </SiteLink>
      )}
    </section>
  );
}
