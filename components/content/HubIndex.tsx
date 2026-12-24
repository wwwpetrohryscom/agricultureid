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
  items,
  note,
  aside,
}: HubIndexProps) {
  return (
    <Container className="py-10 lg:py-12">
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

      {path === '/crops' && (
        <nav
          aria-label="Crop resources"
          className="mt-4 flex flex-wrap gap-3 text-sm font-semibold text-forest-800"
        >
          <Link
            href="/crop-calendars"
            className="rounded-full bg-forest-50 px-4 py-2"
          >
            Crop calendars →
          </Link>
          <Link
            href="/cultivars"
            className="rounded-full bg-forest-50 px-4 py-2"
          >
            Varieties →
          </Link>
          <Link
            href="/compare#g-crop"
            className="rounded-full bg-forest-50 px-4 py-2"
          >
            Compare crops →
          </Link>
        </nav>
      )}
      {path !== '/crops' && note && (
        <p className="mt-3 max-w-3xl text-sm leading-6 text-ink-600">{note}</p>
      )}
      {aside && (
        <details className="mt-4 rounded-lg border border-ink-100 bg-white p-3">
          <summary className="cursor-pointer font-semibold text-forest-800">
            {path === '/crops'
              ? 'Browse crop groups, families and verified names'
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
          label={'Filter ' + title.toLowerCase()}
          placeholder={'Search ' + title.toLowerCase() + ' by name or topic'}
          entries={items.map((i) => ({
            name: i.title,
            group: i.category,
            keywords: [
              i.scientificName,
              ...(i.alternativeNames ?? []),
              i.slug,
              i.slug === 'maize' ? 'corn' : '',
              i.slug === 'groundnut' ? 'peanut' : '',
              i.slug === 'cassava' ? 'manioc' : '',
            ].join(' '),
          }))}
        >
          {items.map((item) => (
            <ContentCard key={item.id} item={item} />
          ))}
        </BrowseList>
      ) : (
        <p className="mt-8 text-ink-600">
          Entries in this section are in preparation.
        </p>
      )}
      <ResearchLinks path={path} />
    </Container>
  );
}
