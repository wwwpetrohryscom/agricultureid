import {
  supportProgramsForAuthority,
  supportPath,
} from '@/lib/support/registry';
import { ProductivityTable } from './ProductivityTable';
import { HarvestStudy } from './HarvestStudy';
import { GRAIN_STUDY } from '@/lib/comparison/methods';
import type { ReactNode } from 'react';
import { SiteLink } from '@/components/navigation/SiteLink';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { requireSource } from '@/lib/sources/registry';
import { DATA_NOTE } from '@/lib/comparison/methods';
import { DAIRY_RECORDS } from '@/lib/comparison/dairy';
import { yieldWindow } from '@/lib/comparison/yields';
import type { ResolvedComparison } from '@/types/comparison';

const link =
  'font-medium text-forest-800 underline decoration-olive-400 underline-offset-2';
const heading = 'font-serif text-2xl font-bold text-forest-950';
const panel = 'mt-7 space-y-4 text-base leading-7 text-ink-700';
const detail =
  'rounded-card border border-ink-200 bg-[#FAFAF7] p-4 text-sm leading-6';
const number = (v: number) =>
  v.toLocaleString('en', { maximumFractionDigits: 1 });

function Citation({ id, children }: { id: string; children: ReactNode }) {
  return (
    <ExternalLink className={link} href={requireSource(id).url}>
      {children}
    </ExternalLink>
  );
}

const crops: Record<string, { soil: string; season: string }> = {
  wheat: {
    soil: 'For grain in New York, Cornell gives a soil pH above 6.0 with moderate to good drainage.',
    season:
      'Winter wheat usually tolerates colder winters than winter barley. Spring wheat avoids the overwintering period.',
  },
  barley: {
    soil: 'Barley is the most demanding of the four in Cornell’s guide. It calls for good drainage and pH above 6.3.',
    season:
      'Cool, relatively dry conditions suit barley. Check winter survival locally before choosing a fall-sown variety.',
  },
  oats: {
    soil: 'Oats tolerate more acidity and moisture than barley. Cornell gives pH above 5.8 and moderate to good drainage for high grain yields.',
    season:
      'Oats need moisture and prefer cool conditions. Winter oats are the least cold-hardy of these four cereals.',
  },
  rye: {
    soil: 'Cereal rye tolerates sandy, low-fertility soils. Cornell still favors pH above 5.8 with moderate to good drainage for grain.',
    season:
      'Rye can survive severe winters that kill an oat cover. It is a useful candidate where living winter cover matters.',
  },
};

function Cereals({ columns }: ResolvedComparison) {
  return (
    <section aria-labelledby="conditions" className={panel}>
      <h2 className={heading} id="conditions">
        How do soil and winter conditions change the choice?
      </h2>
      <p>
        Separate two questions. Can the crop survive the winter, and can it fill
        grain well on this soil?{' '}
        <Citation id="cornell-small-grains">
          Cornell’s New York grain guide
        </Citation>{' '}
        gives the soil benchmarks below.{' '}
        <Citation id="osu-cover-grasses">
          Oregon State’s cover crop profiles
        </Citation>{' '}
        explain the seasonal differences.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {columns.map((col) => {
          const field = crops[col.id]!;
          return (
            <article key={col.id} className={detail}>
              <h3 className="font-serif text-xl">
                <SiteLink className={link} href={col.route}>
                  {col.title}
                </SiteLink>
              </h3>
              <p className="mt-2">
                <strong>Soil.</strong> {field.soil}
              </p>
              <p className="mt-2">
                <strong>Season.</strong> {field.season}
              </p>
            </article>
          );
        })}
      </div>
      <details className="border-y border-ink-100 py-3">
        <summary className="cursor-pointer font-semibold text-forest-900">
          Which crop fits a cool, wet field with a severe winter?
        </summary>
        <p className="mt-2">
          For a spring grain crop, compare local oat trials first. For cover
          that stays alive through winter, look at cereal rye. Persistent
          standing water warrants a drainage check before either choice. A
          crop’s ability to tolerate stress tells you little about its final
          grain yield.
        </p>
      </details>
      <h2 className={heading}>Plant traits, diseases and soils</h2>
    </section>
  );
}

function Dairy({ columns }: ResolvedComparison) {
  const [holstein, jersey] = DAIRY_RECORDS;
  return (
    <section aria-labelledby="milk" className={panel}>
      <h2 className={heading} id="milk">
        Milk per lactation and milk composition
      </h2>
      <p>
        In the{' '}
        <Citation id="cdcb-lactation-2020">US CDCB report K2-20</Citation>,
        Holsteins averaged <strong>{number(holstein.milk)} lb</strong> of milk
        and Jerseys <strong>{number(jersey.milk)} lb</strong>. Jersey milk
        averaged {jersey.fatPct}% fat compared with {holstein.fatPct}% for
        Holsteins. These are historical US averages for standardized 305-day
        lactations.
      </p>
      <div
        className="overflow-x-auto"
        role="region"
        aria-label="US milk records"
        tabIndex={0}
      >
        <table className="w-full text-right text-sm tabular-nums">
          <caption className="pb-2 text-left font-semibold">
            US cows calving in 2020 · eligible records by breed
          </caption>
          <thead>
            <tr className="border-b border-ink-200">
              {[
                'Breed',
                'Milk (lb)',
                'Fat (%)',
                'Protein (%)',
                'Fat (lb)',
                'Protein (lb)',
                'Records',
              ].map((h, i) => (
                <th
                  scope="col"
                  className={
                    'whitespace-nowrap px-2 py-2 ' +
                    (i === 0 ? 'text-left' : '')
                  }
                  key={h}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DAIRY_RECORDS.map((r) => {
              const col = columns.find((c) => c.id === r.id)!;
              return (
                <tr key={r.id} className="border-b border-ink-100">
                  <th
                    scope="row"
                    className="whitespace-nowrap px-2 py-3 text-left"
                  >
                    <SiteLink className={link} href={col.route}>
                      {col.title}
                    </SiteLink>
                  </th>
                  {[
                    number(r.milk),
                    r.fatPct.toFixed(2),
                    r.proteinPct.toFixed(2),
                    number(r.fat),
                    number(r.protein),
                    number(r.records),
                  ].map((value, i) => (
                    <td key={i} className="px-2">
                      {value}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="text-sm md:hidden">
        Scroll across the table for component weights and record counts.
      </p>
      <div className={detail}>
        <h3 className="font-semibold text-forest-900">
          Which breed produced more milk fat?
        </h3>
        <p className="mt-1">
          For equal weights of milk, Jersey milk contained more fat. Over the
          standardized lactation, the Holstein average was{' '}
          {number(holstein.fat)} lb of fat and the Jersey average was{' '}
          {number(jersey.fat)} lb. The larger milk yield gave Holsteins a{' '}
          {number(holstein.fat - jersey.fat)} lb advantage in total fat. Use the
          published component weights for this calculation because the displayed
          percentages are rounded.
        </p>
      </div>
      <h2 className={heading}>Origins, uses and climate adaptation</h2>
    </section>
  );
}

const COUNTRY_CONTEXT: Record<string, string> = {
  'eastern-europe-producers':
    'Compare the harvests below with the annual yields above. For Ukraine’s 2023 harvest, using 2021 or 2022 as the starting point changes the direction of the production comparison.',
  'asia-rice-economies':
    'The cereal indicator includes maize, wheat and other grains alongside rice. Use a rice-specific series to compare paddy harvests.',
  'eu-major-producers':
    'The fertilizer indicator uses arable land as its denominator. It cannot tell you the fertilizer applied to the cereal hectares measured here.',
  'mena-water-limited':
    'The share of agricultural land irrigated does not measure the water used for each tonne of cereals. An extreme yield can represent a very small area.',
  'sub-saharan-africa-producers':
    'The employment share includes workers in agriculture beyond cereals. Dividing cereal output by that percentage would give a misleading measure of labor productivity.',
  'oceania-producers':
    'The livestock index compares output with each country’s own base period. Its level cannot tell you which country produced more livestock products.',
  'andean-producers':
    'National averages include different crop and elevation mixes. Compare individual crops and growing areas before using either figure as a farm benchmark.',
  'north-america-producers':
    'Rural population includes people outside farming. The employment and population shares below use different denominators.',
  'south-asia-vs-southeast-asia':
    'Arable land is a land-use measure. Multiple harvests can occur on the same plot in one year, so arable hectares cannot substitute for harvested cereal hectares.',
};

function Yields(resolved: ResolvedComparison) {
  const view = yieldWindow(resolved);
  if (!view) return null;
  const { end, years, countries } = view;
  const slug = resolved.comparison.slug;
  const missing = countries.filter((c) => !c.hasNextYear);
  return (
    <section aria-labelledby="yield-year" className={panel}>
      <h2 className={heading} id="yield-year">
        Cereal yield in {end} · kg per harvested hectare
      </h2>
      <p>
        In {end}, the last common year in this World Bank snapshot, cereal
        yields were{' '}
        {countries.map((c) => c.title + ' ' + number(c.value)).join(' · ')}{' '}
        kg/ha. The{' '}
        <Citation id="wdi-cereal-yield">World Bank indicator</Citation> covers
        cereals harvested for dry grain. It excludes grazing and silage.
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {countries.map((c) => (
          <div key={c.id} className={detail}>
            <SiteLink className={link} href={c.route}>
              {c.title}
            </SiteLink>
            <p className="my-2 font-serif text-2xl font-bold tabular-nums text-forest-950">
              {(c.value / 1000).toLocaleString('en', {
                minimumFractionDigits: 3,
                maximumFractionDigits: 3,
              })}{' '}
              t/ha
            </p>
            <p>
              {years[0]}–{end} mean
              <br />
              <strong>
                {c.mean === null
                  ? 'Incomplete series'
                  : number(c.mean) + ' kg/ha'}
              </strong>
            </p>
          </div>
        ))}
      </div>
      {missing.length > 0 && missing.length < countries.length && (
        <p>
          Why stop at {end}? The {end + 1} yield series lacks a value for{' '}
          {missing.map((c) => c.title).join(', ')} in this snapshot. Mixing
          harvest years would distort the comparison.
        </p>
      )}
      <details className={detail}>
        <summary className="cursor-pointer font-semibold text-forest-900">
          Check the five annual yields behind each mean
        </summary>
        <div
          className="mt-3 overflow-x-auto"
          tabIndex={0}
          role="region"
          aria-label="Five annual yields"
        >
          <table className="w-full text-right tabular-nums">
            <caption className="text-left">
              Annual cereal yield (kg/ha) · World Bank{' '}
              {resolved.provenance?.sourceVersion}
            </caption>
            <thead>
              <tr>
                <th scope="col" className="text-left">
                  Country
                </th>
                {years.map((year) => (
                  <th key={year} scope="col" className="px-2">
                    {year}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {countries.map((c) => (
                <tr key={c.id} className="border-t border-ink-200">
                  <th className="whitespace-nowrap text-left" scope="row">
                    {c.title}
                  </th>
                  {c.annual.map((v, i) => (
                    <td key={years[i]} className="px-2 py-2">
                      {v == null ? '—' : number(v)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2">
          Add the five annual values and divide by five. The cards round tonnes
          per hectare to three decimal places. If a year is missing, the card
          shows “Incomplete series”.
        </p>
      </details>
      {slug === 'americas-grain-exporters' ? (
        <>
          <h3 className="font-serif text-xl font-bold text-forest-900">
            Do these figures show which country exports more?
          </h3>
          <p>
            No. The word “exporters” in the page address identifies the group.{' '}
            <SiteLink className={link} href="/agricultural-data/cereal-yield">
              Yield
            </SiteLink>{' '}
            measures output per harvested hectare.{' '}
            <SiteLink
              className={link}
              href="/agricultural-data/cereal-production"
            >
              Production
            </SiteLink>{' '}
            measures the whole harvest. Export comparisons require shipment data
            for the same product and period, such as{' '}
            <SiteLink className={link} href="/agricultural-markets/wheat-grain">
              wheat grain
            </SiteLink>{' '}
            or{' '}
            <SiteLink className={link} href="/agricultural-markets/maize-grain">
              maize grain
            </SiteLink>
            .
          </p>
        </>
      ) : (
        <div className={detail}>
          <h3 className="font-semibold text-forest-900">
            How should I read these totals?
          </h3>
          <p className="mt-1">
            {COUNTRY_CONTEXT[slug]} The{' '}
            <SiteLink
              className={link}
              href="/agricultural-data/cereal-production"
            >
              harvest in tonnes
            </SiteLink>{' '}
            reflects both area and{' '}
            <SiteLink className={link} href="/agricultural-data/cereal-yield">
              yield per hectare
            </SiteLink>
            .
          </p>
          {slug === 'eastern-europe-producers' && (
            <SiteLink className={link} href={GRAIN_STUDY}>
              Why Ukraine harvested less grain despite higher yields
            </SiteLink>
          )}
          {slug === 'south-asia-vs-southeast-asia' && (
            <SiteLink className={link} href="/regions/south-asia">
              Explore agriculture in South Asia
            </SiteLink>
          )}
          {slug === 'eu-major-producers' && (
            <ul className="mt-2 space-y-1">
              {supportProgramsForAuthority('eu-dg-agri').map((p) => (
                <li key={p.slug}>
                  <SiteLink className={link} href={supportPath(p.slug)}>
                    {p.officialName}
                  </SiteLink>
                </li>
              ))}
            </ul>
          )}
          {slug === 'asia-rice-economies' && (
            <SiteLink className={link} href="/agricultural-markets/rice-paddy">
              Compare paddy rice production separately
            </SiteLink>
          )}
        </div>
      )}
      <p>
        <SiteLink className={link} href={DATA_NOTE}>
          How to read estimates, revisions and forecasts in agricultural data
        </SiteLink>
      </p>
      <h2 className={heading}>Production, land and economic indicators</h2>
    </section>
  );
}

export function ComparisonInsights({
  resolved,
}: {
  resolved: ResolvedComparison;
}) {
  switch (resolved.comparison.slug) {
    case 'temperate-cereals':
      return <Cereals {...resolved} />;
    case 'dairy-cattle-breeds':
      return <Dairy {...resolved} />;
    default:
      if (resolved.comparison.entityType === 'country')
        return <Yields {...resolved} />;
      if (resolved.comparison.entityType === 'cultivar')
        return (
          <ProductivityTable
            slug={resolved.comparison.slug}
            family="cultivars"
          />
        );
      if (resolved.comparison.entityType === 'breed')
        return <ProductivityTable slug={resolved.comparison.slug} />;
      return <HarvestStudy slug={resolved.comparison.slug} />;
  }
}
