import type { CropCalendarEntry } from '@/types/calendar';
import { requireSource } from '@/lib/sources/registry';
import { ExternalLink } from '@/components/ui/ExternalLink';

// Select one USDA record by stable identity, never by its position in a
// multi-country table. Keep the dates themselves in the calendar dataset.
const features = new Map([
  ['maize', { id: 'maize-all-us-ia', name: 'corn for grain', page: 9 }],
  ['wheat', { id: 'wheat-winter-wheat-us-ks', name: 'winter wheat', page: 34 }],
  ['rice', { id: 'rice-all-us-ar', name: 'rice', page: 21 }],
  ['sorghum', { id: 'sorghum-all-us-ks', name: 'sorghum for grain', page: 23 }],
  ['soybean', { id: 'soybean-all-us-il', name: 'soybean', page: 25 }],
]);
export function StateCalendarExample({
  crop,
  entries,
}: {
  crop: string;
  entries: CropCalendarEntry[];
}) {
  const feature = features.get(crop);
  if (!feature) return null;
  const row = entries.find(
    (e) =>
      e.id === feature.id &&
      e.sourceReferences.includes('usda-usual-planting-dates'),
  );
  const sow = row?.sowingWindow;
  const harvest = row?.harvestWindow;
  if (
    !row ||
    !sow?.begin ||
    !sow.end ||
    !sow.mostActiveStart ||
    !sow.mostActiveEnd ||
    !harvest?.begin ||
    !harvest.end ||
    !harvest.mostActiveStart ||
    !harvest.mostActiveEnd
  )
    return null;
  const pdf = requireSource('usda-usual-planting-dates-pdf').url;
  return (
    <section
      className="mt-6 max-w-3xl rounded-card border border-ink-200 p-5 sm:p-6"
      aria-labelledby="state-example"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-olive-700">
        Historical example · United States · USDA NASS 2010
      </p>
      <h2
        id="state-example"
        className="mt-2 scroll-mt-24 font-serif text-xl font-bold text-forest-950 sm:text-2xl"
      >
        When is {feature.name} usually planted and harvested in{' '}
        {row.jurisdictionName}?
      </h2>
      <p className="mt-3 leading-7 text-ink-800">
        In {row.jurisdictionName}, USDA reported a usual planting window for{' '}
        {feature.name} of{' '}
        <strong>
          {sow.begin} – {sow.end}
        </strong>{' '}
        and a harvest window of{' '}
        <strong>
          {harvest.begin} – {harvest.end}
        </strong>
        {crop === 'wheat' ? ' the following year' : ''}. Planting was most
        active from {sow.mostActiveStart} to {sow.mostActiveEnd}, and harvest
        from {harvest.mostActiveStart} to {harvest.mostActiveEnd}.
      </p>
      <p className="mt-2 text-sm leading-6 text-ink-700">
        In this handbook, the full window covers roughly 5% to 95% completion
        statewide. The most active interval covers 15% to 85%. These historical
        dates describe past fieldwork and cannot predict this season’s weather
        or field conditions.
      </p>
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-forest-800">
        <a
          href={'#' + row.id}
          className="font-semibold underline underline-offset-2"
        >
          See the {row.jurisdictionName} row
        </a>
        <ExternalLink
          href={pdf + '#page=' + feature.page}
          className="underline underline-offset-2"
        >
          USDA table, p. {feature.page} (PDF)
        </ExternalLink>
        <ExternalLink
          href={pdf + '#page=5'}
          className="underline underline-offset-2"
        >
          How USDA defines the dates (PDF)
        </ExternalLink>
      </p>
    </section>
  );
}
