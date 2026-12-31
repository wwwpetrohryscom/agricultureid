import { FeedDirectory } from '@/components/feeds/FeedDirectory';
import Link from 'next/link';
import { FeedExplorer } from '@/components/feeds/FeedExplorer';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { Container } from '@/components/ui/Container';
import { JsonLd } from '@/components/seo/JsonLd';
import { getContent } from '@/lib/content/registry';
import { thumbnail } from '@/lib/content/card-facts';
import {
  feedTitle as title,
  feedDescription as description,
  feeds,
  forage,
  feedPath,
  feedReviewed,
} from '@/lib/feeds';
import { itemListSchema, webPageSchema } from '@/lib/schema/jsonld';
import { pageBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { buildMetadata } from '@/lib/seo/metadata';

const path = '/feed-crops';
export const metadata = buildMetadata({ title, description, path });
function names(type: 'crop' | 'livestock', slugs: string[]) {
  return Array.from(new Set(slugs))
    .map((slug) => {
      const plant = type === 'crop' && forage(slug);
      if (plant) return { slug, name: plant.name, aliases: [plant.scientific] };
      const item = getContent(type, slug);
      if (!item) throw new Error('Missing feed profile ' + slug);
      return { slug, name: item.title, aliases: item.alternativeNames ?? [] };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}
export default function FeedPage() {
  const crops = names(
    'crop',
    feeds.map((f) => f.crop),
  ).map((c) => ({ ...c, image: forage(c.slug) ? '' : thumbnail(c.slug) }));
  const animals = names(
    'livestock',
    feeds.flatMap((f) => f.animals),
  );
  return (
    <Container className="py-6 lg:py-10">
      <JsonLd
        data={[
          webPageSchema({ name: title, description, path }),
          itemListSchema({
            name: title,
            path,
            items: crops.map((c) => ({
              name: c.name,
              path: feedPath(c.slug),
            })),
          }),
        ]}
      />
      <Breadcrumbs items={pageBreadcrumbs(title, path)} />
      <header className="my-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-olive-700">
          {crops.length} crops · {feeds.length} feed forms · {animals.length}{' '}
          animal groups
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-forest-950 sm:text-5xl">
          {title}
        </h1>
        <p className="mt-3 max-w-3xl leading-7 text-ink-700">
          Start with a crop to see what it yields, or choose an animal to find
          feed sources. Compare two products using your own weights and prices.
        </p>
        <nav
          className="my-3 flex flex-wrap gap-2 text-sm font-semibold text-forest-900"
          aria-label="Feed planning"
        >
          {[
            'feed-dashboard',
            'feed-inventory',
            'livestock',
            'feed-cost-calculator',
            'feed-balance',
            'feed-mix-comparison',
            'feed-purchase-planner',
            'livestock-production',
            'feed-efficiency',
            'farm-feed-reports',
          ].map((id, i) => (
            <Link
              className="rounded-lg bg-forest-50 px-3 py-2 hover:underline"
              key={id}
              prefetch={false}
              href={'/my-agricultureid#' + id}
            >
              {
                [
                  'My Farm Feed Dashboard',
                  'My Feed Inventory',
                  'My Livestock',
                  'My Feed Cost Calculator',
                  'My Farm Feed Balance',
                  'My Feed Mix Comparison',
                  'My Feed Purchase Planner',
                  'My Livestock Production',
                  'My Feed Efficiency',
                  'My Farm Feed Reports',
                ][i]
              }{' '}
              →
            </Link>
          ))}
        </nav>
        <details className="max-w-3xl text-sm leading-6 text-ink-700">
          <summary className="cursor-pointer py-1 font-semibold text-forest-800">
            How to read nutrition cards
          </summary>
          <p>
            Each card names one example from the linked Feedipedia table. These
            values are averages or estimates. Moisture, processing and origin
            change the result. Dry matter is the portion left after removing
            water. Protein and crude fibre are percentages of that dry matter.
            Gross energy is measured in megajoules per kilogram of dry matter.
            It cannot predict digestible or usable energy. Missing values are
            unknown. Use a lot analysis for planning.
          </p>
        </details>
        <details className="mt-3 max-w-3xl text-sm leading-6 text-ink-700">
          <summary className="cursor-pointer py-1 font-semibold text-forest-800">
            What are forage, silage and meal?
          </summary>
          <p className="mt-2">
            <strong>Forage</strong> includes grasses, legumes and other plant
            material grazed or cut for animals. Hay is dried forage.{' '}
            <strong>Silage</strong> preserves a moist crop through fermentation
            with very little air. <strong>Meal</strong> here means the material
            left after extracting oil from seeds.
          </p>
          <p className="mt-2">
            One crop can yield several products. Compare{' '}
            <Link className="underline" href="/crops/maize#feed-base">
              maize grain and whole-plant silage
            </Link>{' '}
            or explore{' '}
            <Link className="underline" href="/livestock/cattle#feed-base">
              feed crops for cattle
            </Link>
            .
          </p>
        </details>
        <FeedDirectory />
      </header>
      <FeedExplorer crops={crops} animals={animals} />
      <footer className="mt-8 border-t border-ink-100 pt-5 text-sm leading-6 text-ink-700">
        <h2 className="font-serif text-xl font-bold text-forest-950">
          Sources and coverage
        </h2>
        <p className="mt-2 max-w-3xl">
          Reviewed {feedReviewed}. Each entry links to a feed reference from
          Feedipedia or UC Davis. Examples include studies of specific
          processing methods and animal groups. Omission does not establish
          suitability or risk. Photos show the source crop. Check the actual
          product, local feed rules and animal requirements with a qualified
          nutritionist.
        </p>
        <nav
          className="mt-4 flex flex-wrap gap-5 font-semibold text-forest-800"
          aria-label="Related directories"
        >
          <Link href="/crops">All crops →</Link>
          <Link href="/crops/groups/forage-and-pasture">
            Forage &amp; pasture →
          </Link>
          <Link href="/livestock">Livestock →</Link>
          <Link href="/breeds">Breeds →</Link>
          <Link href="/crop-calendars">Crop calendars →</Link>
        </nav>
      </footer>
    </Container>
  );
}
