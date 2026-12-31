import { ReferenceCard } from '@/components/cards/ReferenceCard';
import { FieldCard } from '@/components/cards/FieldCard';
import { cardSearch } from '@/lib/content/card-facts';
import Link from 'next/link';
import { BrowseList } from '@/components/navigation/BrowseList';
import { ResearchLinks } from '@/components/navigation/ResearchLinks';
import { ContentCard } from '@/components/cards/ContentCard';
import { PageIntro } from '@/components/content/PageIntro';
import { Container } from '@/components/ui/Container';
import { JsonLd } from '@/components/seo/JsonLd';
import { contentUrlPath } from '@/lib/content/registry';
import { itemListSchema, webPageSchema } from '@/lib/schema/jsonld';
import { pageBreadcrumbs } from '@/lib/seo/breadcrumbs';
import type { AnyContent } from '@/types/content';

interface HubIndexProps {
  title: string;
  path: string;
  description: string;
  items: AnyContent[];
  /** Optional longer editorial note under the intro. */
  note?: string;
  /** Optional block rendered between the note and the grid. */
  aside?: React.ReactNode;
}

/** Category hub: intro, ItemList schema, and a responsive grid of entries. */
export function HubIndex({
  title,
  path,
  description,
  items: source,
  note,
  aside,
}: HubIndexProps) {
  const isField = path === '/crops' || path === '/fertilizers';
  const reference =
    path === '/soils'
      ? 'soil'
      : path === '/breeds'
        ? 'breed'
        : path === '/cultivars'
          ? 'cultivar'
          : undefined;
  // Keep the first row useful for a first visit, with A–Z just one click away.
  const picks =
    path === '/crops'
      ? ['wheat', 'maize', 'rice', 'potato', 'tomato', 'sunflower']
      : ['urea', 'diammonium-phosphate', 'muriate-of-potash'];
  const position = (item: AnyContent) => {
    const index = picks.indexOf(item.slug);
    return index === -1 ? picks.length : index;
  };
  const items = isField
    ? [...source].sort((a, b) => position(a) - position(b))
    : source;
  return (
    <Container className={isField ? 'py-5 lg:py-8' : 'py-10 lg:py-12'}>
      <JsonLd
        data={[
          webPageSchema({ name: title, description, path }),
          itemListSchema({
            name: title,
            path,
            items: items.map((i) => ({
              name: i.title,
              path: contentUrlPath(i),
            })),
          }),
        ]}
      />
      {isField ? (
        <header>
          <nav
            aria-label="Profile directories"
            className="mb-5 flex flex-wrap items-center gap-2 text-sm text-forest-800"
          >
            <Link href="/" className="pr-1 text-ink-600 hover:underline">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            {[
              ['/crops', 'Crops'],
              ['/fertilizers', 'Fertilizers'],
            ].map(([href, name]) => (
              <Link
                key={href}
                href={href!}
                aria-current={path === href ? 'page' : undefined}
                className={
                  'rounded-lg px-3 py-2.5 font-semibold ' +
                  (path === href
                    ? 'bg-forest-800 text-white'
                    : 'bg-forest-50 hover:bg-forest-100')
                }
              >
                {name}
              </Link>
            ))}
          </nav>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-serif text-3xl font-bold tracking-tight text-forest-950 sm:text-4xl">
              {title}
            </h1>
            <span className="rounded-full bg-parchment-100 px-3 py-1 text-sm font-medium text-ink-700">
              {items.length} profiles
            </span>
          </div>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-ink-700 sm:text-base">
            {path === '/crops'
              ? 'Find a crop by name or family. Open its calendar or save a profile for later.'
              : 'Find a fertilizer by product, nutrient or grade. Check the product label for its actual composition.'}
          </p>
        </header>
      ) : (
        <PageIntro
          eyebrow="Knowledge base"
          title={title}
          lead={description}
          crumbs={pageBreadcrumbs(title, path)}
        >
          <p className="mt-4 text-sm text-ink-500">
            {items.length} {items.length === 1 ? 'entry' : 'entries'} · every
            entry is sourced and dated
          </p>
        </PageIntro>
      )}

      {['/breeds', '/livestock', '/cultivars'].includes(path) && (
        <Link
          href="/feed-crops"
          className="mt-4 inline-block rounded-xl bg-forest-50 px-4 py-3 text-sm font-semibold text-forest-800 hover:underline"
        >
          Find feed crops by animal →
        </Link>
      )}
      {path === '/crops' && (
        <nav
          aria-label="Crop resources"
          className="mt-4 flex flex-wrap gap-2 text-sm font-semibold text-forest-800"
        >
          <Link
            href="/crop-calendars"
            className="rounded-full bg-forest-50 px-2.5 py-2 sm:px-4"
          >
            Calendars →
          </Link>
          <Link
            href="/cultivars"
            className="rounded-full bg-forest-50 px-2.5 py-2 sm:px-4"
          >
            Varieties →
          </Link>
          <Link
            href="/compare#g-crop"
            className="rounded-full bg-forest-50 px-2.5 py-2 sm:px-4"
          >
            Compare →
          </Link>
          <Link
            href="/feed-crops"
            className="rounded-full bg-forest-50 px-2.5 py-2 sm:px-4"
          >
            Feed crops →
          </Link>
        </nav>
      )}
      {path === '/fertilizers' && (
        <nav
          aria-label="Fertilizer resources"
          className="mt-4 flex flex-wrap gap-2 text-sm font-semibold text-forest-800"
        >
          <Link
            href="/tools/fertilizer-nutrient-calculator"
            className="rounded-full bg-forest-50 px-3 py-2"
          >
            Nutrient calculator →
          </Link>
          <Link
            href="/plant-nutrition"
            className="rounded-full bg-forest-50 px-3 py-2"
          >
            Plant nutrition →
          </Link>
          <Link
            href="/compare#g-fertilizer"
            className="rounded-full bg-forest-50 px-3 py-2"
          >
            Compare →
          </Link>
        </nav>
      )}
      {isField && (
        <nav
          aria-label="Personal shortcuts"
          className="mt-3 flex flex-wrap gap-2"
        >
          <a
            className="inline-flex min-h-11 items-center rounded-xl bg-forest-800 px-3 text-sm font-semibold text-white"
            href={'/my-agricultureid#' + path.slice(1)}
          >
            My {title} →
          </a>
          <a
            className="inline-flex min-h-11 items-center rounded-xl border border-forest-100 px-3 text-sm font-semibold text-forest-800"
            href={
              '/compare/custom?type=' +
              (path === '/crops' ? 'crop' : 'fertilizer')
            }
          >
            {path === '/crops' ? 'Compare 2–4 crops' : 'Compare nutrient costs'}
          </a>
        </nav>
      )}
      {reference && (
        <nav
          aria-label="Related directories"
          className="mt-4 flex flex-wrap gap-2"
        >
          <a
            className="inline-flex min-h-11 items-center rounded-xl bg-forest-800 px-3 text-sm font-semibold text-white"
            href={'/compare/custom?type=' + reference}
          >
            Compare {title.toLowerCase()} →
          </a>
          {[
            ['Breeds', '/breeds'],
            ['Varieties', '/cultivars'],
            ['Soils', '/soils'],
          ].map(
            ([label, href]) =>
              href !== path && (
                <Link
                  key={href}
                  href={href!}
                  className="inline-flex min-h-11 items-center rounded-xl bg-forest-50 px-3 text-sm font-semibold text-forest-800"
                >
                  {label}
                </Link>
              ),
          )}
        </nav>
      )}
      {!isField && note && (
        <p className="mt-3 max-w-3xl text-sm leading-6 text-ink-600">{note}</p>
      )}
      {aside && (
        <details className="mt-4 rounded-lg border border-ink-100 bg-white p-3">
          <summary className="cursor-pointer font-semibold text-forest-800">
            {path === '/crops'
              ? 'Crop groups, families and names'
              : 'More ways to explore ' + title.toLowerCase()}
          </summary>
          {path === '/crops' && note && (
            <p className="mt-3 max-w-3xl text-sm leading-6 text-ink-600">
              {note}
            </p>
          )}
          {aside}
        </details>
      )}
      {items.length > 0 ? (
        <BrowseList
          allowAlphabetical={isField}
          label={'Filter ' + title.toLowerCase()}
          placeholder={
            path === '/fertilizers'
              ? 'Urea, nitrogen, 46-0-0…'
              : path === '/crops'
                ? 'Wheat, corn, Solanum…'
                : 'Search ' + title.toLowerCase() + ' by name or topic'
          }
          groupLabel={
            path === '/fertilizers'
              ? 'All fertilizer classes'
              : path === '/crops'
                ? 'All crop groups'
                : reference === 'breed'
                  ? 'All livestock'
                  : reference === 'cultivar'
                    ? 'All parent crops'
                    : reference === 'soil'
                      ? 'All soil groups'
                      : 'All groups'
          }
          layout={
            isField || reference
              ? 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3'
              : undefined
          }
          entries={items.map((i) => {
            const { group, keywords } = cardSearch(i);
            return {
              name: i.title,
              group,
              keywords: [
                keywords,
                i.scientificName,
                ...(i.alternativeNames ?? []),
                i.slug,
                i.slug === 'maize' ? 'corn' : '',
                i.slug === 'groundnut' ? 'peanut' : '',
                i.slug === 'cassava' ? 'manioc' : '',
              ].join(' '),
            };
          })}
        >
          {items.map((item) =>
            item.contentType === 'crop' || item.contentType === 'fertilizer' ? (
              <FieldCard key={item.id} item={item} />
            ) : item.contentType === 'breed' ||
              item.contentType === 'cultivar' ||
              item.contentType === 'soil' ? (
              <ReferenceCard key={item.id} item={item} />
            ) : (
              <ContentCard key={item.id} item={item} />
            ),
          )}
        </BrowseList>
      ) : (
        <p className="mt-8 text-ink-600">
          Entries in this section are in preparation.
        </p>
      )}
      {path === '/fertilizers' && note && (
        <p className="mt-5 max-w-3xl text-sm leading-6 text-ink-600">{note}</p>
      )}
      <ResearchLinks path={path} />
    </Container>
  );
}
