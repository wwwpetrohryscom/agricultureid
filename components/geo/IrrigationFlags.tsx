import { SiteLink } from '@/components/navigation/SiteLink';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { FAOSTAT_FLAG_MEANINGS } from '@/lib/climate/contracts';
import { climateSnapshot, waterForCountry } from '@/lib/climate/registry';
import { DATA_NOTE } from '@/lib/comparison/methods';
import { requireSource } from '@/lib/sources/registry';

export function IrrigationFlags() {
  const snap = climateSnapshot('faostat-land-use-irrigation');
  const counts = snap.flagCounts as Record<string, number>;
  const records = waterForCountry('United States of America').filter(
    (r) =>
      r.metric === 'agricultureAreaActuallyIrrigated' &&
      ['2023', '2024'].includes(r.period),
  );
  return (
    <section
      id="irrigation-flags"
      aria-labelledby="flag-heading"
      className="mt-6 scroll-mt-24 rounded-card bg-[#FAFAF7] p-4 text-sm leading-6 text-ink-700"
    >
      <h3
        id="flag-heading"
        className="font-serif text-lg font-bold text-forest-900"
      >
        Which irrigation figures are official?
      </h3>
      <p className="mt-2">
        These counts cover the{' '}
        <ExternalLink
          className="text-forest-800 underline"
          href={requireSource('reg-faostat-land-use').url}
        >
          FAOSTAT Land Use
        </ExternalLink>{' '}
        irrigation extract retrieved on {String(snap.retrievedAt)}. Each record
        counts once, whatever its area.
      </p>
      <dl className="mt-3 space-y-1">
        {['A', 'E', 'I', 'X'].map((flag) => (
          <div
            key={flag}
            className="flex justify-between gap-3 border-b border-ink-100 py-1"
          >
            <dt>
              <strong>{flag}</strong> · {FAOSTAT_FLAG_MEANINGS[flag]}
            </dt>
            <dd className="font-semibold tabular-nums">
              {(counts[flag] ?? 0).toLocaleString('en')}
            </dd>
          </div>
        ))}
      </dl>
      {records.length === 2 && (
        <div className="mt-4">
          <h4 className="font-semibold text-forest-900">
            United States · {records[0]!.publishedItem}
          </h4>
          <ul>
            {records.map((r) => (
              <li key={r.id}>
                {r.period} ·{' '}
                {r.value.toLocaleString('en', { maximumFractionDigits: 6 })} (
                {r.unit}) · <strong>{r.sourceFlag}</strong> ·{' '}
                {r.sourceFlagMeaning}
              </li>
            ))}
          </ul>
        </div>
      )}
      <SiteLink
        href={DATA_NOTE}
        className="mt-3 inline-block font-semibold text-forest-800 underline underline-offset-2"
      >
        Why identical irrigation figures can carry different flags
      </SiteLink>
    </section>
  );
}
