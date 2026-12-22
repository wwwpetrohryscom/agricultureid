import Link from 'next/link';
import { commodityMarketPath } from '@/lib/markets/registry';
import { requireSource } from '@/lib/sources/registry';
import { ExternalLink } from '@/components/ui/ExternalLink';

const forms = [
  [
    'rice-paddy',
    'Paddy rice',
    'The husk is still attached. Use the production series to compare harvests.',
  ],
  [
    'brown-rice',
    'Brown rice',
    'Removing the husk leaves the bran layer. The trade table reports this husked form separately.',
  ],
  [
    'milled-rice',
    'Milled rice',
    'Milling removes some or all of the bran. Use this trade series for shipments of milled grain.',
  ],
] as const;

export function RiceMeasures({ commodity }: { commodity: string }) {
  if (!forms.some(([slug]) => slug === commodity)) return null;
  return (
    <section aria-labelledby="rice-forms" className="mt-8">
      <h2
        id="rice-forms"
        className="scroll-mt-24 font-serif text-xl font-bold text-forest-950"
      >
        How do paddy, brown and milled rice figures differ?
      </h2>
      <p className="mt-2 max-w-3xl leading-7 text-ink-700">
        Production measures the crop harvested. Exports measure shipments across
        borders. A tonne of paddy includes husks, so the same lot weighs less
        after processing. Dividing milled rice exports by paddy production mixes
        two processing stages and cannot tell you the share of the harvest
        exported.
      </p>
      <dl className="mt-4 grid gap-3 md:grid-cols-3">
        {forms.map(([slug, name, description]) => (
          <div
            key={slug}
            className={
              'rounded-card border p-4 ' +
              (commodity === slug
                ? 'border-olive-300 bg-olive-50/60'
                : 'border-ink-200')
            }
          >
            <dt className="font-semibold text-forest-900">
              {slug === commodity ? (
                <>
                  {name}{' '}
                  <span className="text-xs font-normal text-ink-600">
                    · This page
                  </span>
                </>
              ) : (
                <Link
                  href={commodityMarketPath(slug)}
                  className="underline underline-offset-2"
                >
                  {name} →
                </Link>
              )}
            </dt>
            <dd className="mt-2 text-sm leading-6 text-ink-700">
              {description}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-sm text-forest-800">
        <ExternalLink
          href={requireSource('fao-rice-grain-forms').url}
          className="underline underline-offset-2"
        >
          FAO guide to rice grain structure and milling
        </ExternalLink>
      </p>
    </section>
  );
}
