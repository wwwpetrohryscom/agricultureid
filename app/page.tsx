import { FieldCard } from '@/components/cards/FieldCard';
import { FieldShelf } from '@/components/cards/FieldShelf';
import { getContent } from '@/lib/content/registry';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import {
  TaskLinks,
  SearchForm,
  CalendarTools,
} from '@/components/navigation/Directories';
import { SiteLink } from '@/components/navigation/SiteLink';
import { topicGroups } from '@/lib/navigation';
import { contentUrlPath, PUBLISHED_CONTENT } from '@/lib/content/registry';
import { SOURCES } from '@/lib/sources/registry';
import { CONTENT_TYPE_LABEL } from '@/lib/site';
import type { AnyContent } from '@/types/content';
const HERO_IMAGE = {
  src: '/images/agriculture-fields-golden-hour.jpg',
  alt: 'Golden-hour agricultural fields with harvested rows and distant hills in Pomar de Valdivia, Spain',
  creator: 'Jesús Gómez Fernández',
  sourceUrl:
    'https://commons.wikimedia.org/wiki/File:Harvested_fields_at_sunset_in_Pomar_de_Valdivia,_Palencia.jpg',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/deed.en',
} as const;

function featured(type: 'crop' | 'fertilizer', slugs: string[]) {
  return slugs.map((slug) => {
    const item = getContent(type, slug);
    if (
      !item ||
      !(item.contentType === 'crop' || item.contentType === 'fertilizer')
    )
      throw new Error('Missing featured guide ' + slug);
    return <FieldCard key={item.id} item={item} />;
  });
}

function formatDate(date: string): string {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}

function sortByUpdatedDate(a: AnyContent, b: AnyContent): number {
  const dateCompare = b.updatedAt.localeCompare(a.updatedAt);
  if (dateCompare !== 0) return dateCompare;
  return a.title.localeCompare(b.title);
}

export default function HomePage() {
  const latest = [...PUBLISHED_CONTENT].sort(sortByUpdatedDate).slice(0, 4);
  const sourceSample = SOURCES.slice(0, 6);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-forest-950 text-white">
        <Image
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-forest-950/35" aria-hidden="true" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(13,31,22,0.86) 0%, rgba(13,31,22,0.58) 45%, rgba(13,31,22,0.08) 100%)',
          }}
          aria-hidden="true"
        />

        <Container className="relative z-10 pb-16 pt-9 sm:py-16 lg:py-[4.5rem]">
          <div className="max-w-3xl">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#eee1a9]">
              <span aria-hidden="true" className="h-px w-8 bg-[#dbc277]" />
              AgricultureID reference library
            </p>
            <h1 className="mt-4 font-serif text-[2.4rem] font-bold leading-[1.07] tracking-tight text-white sm:text-6xl lg:text-[4.2rem]">
              Global Agriculture
              <br />
              Knowledge
            </h1>
            <p className="mb-6 mt-4 max-w-xl text-base leading-6 text-parchment-100 sm:text-lg sm:leading-7">
              Find a crop, check local harvest dates or compare official data
              across countries.
            </p>
            <SearchForm hero />
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-parchment-100">
              <span className="text-parchment-200">Try</span>
              <Link
                className="font-medium underline underline-offset-4"
                href="/crops/wheat"
              >
                Wheat
              </Link>
              <Link
                className="font-medium underline underline-offset-4"
                href="/crop-calendars/maize"
              >
                Maize calendar
              </Link>
              <Link
                className="font-medium underline underline-offset-4"
                href="/countries/ukraine"
              >
                Ukraine
              </Link>
              <Link
                className="font-medium underline underline-offset-4"
                href="/feed-crops"
              >
                Feed crops
              </Link>
            </div>
          </div>
        </Container>
        <p className="absolute bottom-3 right-4 z-10 max-w-[18rem] text-right text-[0.6875rem] leading-4 text-white/75">
          Photo:{' '}
          <a href={HERO_IMAGE.sourceUrl} className="underline hover:text-white">
            {HERO_IMAGE.creator}
          </a>
          {' via '}
          <a href={HERO_IMAGE.sourceUrl} className="underline hover:text-white">
            Wikimedia Commons
          </a>
          ,{' '}
          <a
            href={HERO_IMAGE.licenseUrl}
            className="underline hover:text-white"
          >
            {HERO_IMAGE.license}
          </a>
          . Cropped and resized from the original.
        </p>
      </section>

      <section className="border-b border-ink-100 bg-[#f7f8f3]">
        <Container id="explore" className="scroll-mt-24 py-8 sm:py-10">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-serif text-2xl font-bold text-forest-950 sm:text-3xl">
              Explore agriculture
            </h2>
            <Link
              href="/explore"
              className="text-sm font-semibold text-forest-800 underline underline-offset-4"
            >
              All topics →
            </Link>
          </div>
          <TaskLinks />
        </Container>
      </section>
      <Container className="border-b border-ink-100 py-8">
        <FieldShelf
          crops={featured('crop', ['wheat', 'maize', 'tomato'])}
          fertilizers={featured('fertilizer', [
            'urea',
            'diammonium-phosphate',
            'muriate-of-potash',
          ])}
        />
      </Container>
      <Container className="py-9">
        <h2 className="font-serif text-2xl font-bold text-forest-950 sm:text-3xl">
          Browse by topic
        </h2>
        <div className="mt-4 grid items-start gap-x-7 md:grid-cols-2 lg:grid-cols-3">
          {topicGroups.map((g) => (
            <details key={g.id} className="border-b border-ink-200">
              <summary className="cursor-pointer py-4 font-medium text-forest-900 hover:text-forest-700">
                {g.title}
              </summary>
              <ul className="space-y-1 pb-4 pl-4">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <SiteLink
                      href={l.href}
                      className="block py-2 text-sm text-forest-800 hover:underline"
                    >
                      {l.label}
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </Container>
      <section
        className="border-t border-ink-100 bg-white"
        aria-labelledby="questions-heading"
      >
        <Container className="py-10">
          <h2
            id="questions-heading"
            className="font-serif text-2xl font-bold text-forest-950 sm:text-3xl"
          >
            Questions from the field
          </h2>
          <div className="mt-5 grid gap-x-8 lg:grid-cols-2">
            {(
              [
                [
                  '/tools/irrigation-volume-calculator',
                  'How much water is 25 mm over two hectares?',
                ],
                [
                  '/tools/grain-moisture-shrink',
                  'How much weight does grain lose as it dries?',
                ],
                [
                  '/tools/plant-density-calculator',
                  'How many plants fit per acre at a given spacing?',
                ],
                [
                  '/crop-calendars/wheat',
                  'When is wheat planted and harvested by region?',
                ],
                [
                  '/agricultural-markets/wheat-grain',
                  'How does wheat production vary by country?',
                ],
                [
                  '/agricultural-markets/maize-grain',
                  'Which countries produce the most maize in the data?',
                ],
              ] as const
            ).map(([href, question]) => (
              <Link
                key={href}
                href={href}
                className="flex items-center justify-between gap-4 border-b border-ink-100 py-4 font-medium text-forest-800 hover:underline"
              >
                {question}
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
          <details className="mt-6 rounded-xl border border-ink-200 p-4">
            <summary className="cursor-pointer font-semibold text-forest-900">
              Which calendar tool should I use?
            </summary>
            <div className="mt-4">
              <CalendarTools />
            </div>
          </details>
          <div className="mt-6 flex flex-wrap gap-5 text-sm font-semibold text-forest-800">
            <Link href="/agricultural-markets" className="hover:underline">
              Commodity statistics →
            </Link>
            <SiteLink href="/journal#archive" className="hover:underline">
              Browse the Journal →
            </SiteLink>
          </div>
        </Container>
      </section>
      {latest.length > 0 && (
        <section className="border-t border-ink-100 bg-white">
          <Container className="py-10 lg:py-12">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading
                eyebrow="Latest knowledge"
                title="Recently updated entries"
                description="Open a profile to check its key facts and sources."
              />
              <Link
                href="/sources"
                className="text-sm font-semibold text-forest-800 hover:underline"
              >
                View source registry
              </Link>
            </div>
            <ul className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {latest.map((item) => (
                <LatestItem key={item.id} item={item} />
              ))}
            </ul>
          </Container>
        </section>
      )}

      <section className="bg-forest-950 text-parchment-100">
        <Container className="py-10 lg:py-12">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-[#c7a44a]">
                Source methodology
              </p>
              <h2 className="mt-3 font-serif text-4xl font-bold tracking-tight text-white">
                How we check the facts
              </h2>
              <p className="mt-5 max-w-2xl leading-8 text-parchment-200">
                AgricultureID cites sources through a structured registry. The
                current registry contains {SOURCES.length} source records, and
                published entries fail validation if citations do not resolve.
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-parchment-300">
                Mentioned organizations are cited for public reference material;
                their presence is not an endorsement of AgricultureID.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/methodology"
                  className="rounded-md bg-white px-5 py-3 text-sm font-semibold text-forest-950 transition-colors hover:bg-parchment-100"
                >
                  Read methodology
                </Link>
                <Link
                  href="/sources"
                  className="rounded-md border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Browse sources
                </Link>
              </div>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {sourceSample.map((source) => (
                <li
                  key={source.id}
                  className="rounded-card border border-white/10 bg-white/[0.04] p-4"
                >
                  <p className="text-sm font-semibold text-white">
                    {source.organization}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-wide text-parchment-300">
                    {source.jurisdiction}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-wide text-olive-700">
        {eyebrow}
      </p>
      <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-forest-950 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 leading-7 text-ink-600">{description}</p>
      )}
    </div>
  );
}

function LatestItem({ item }: { item: AnyContent }) {
  return (
    <li>
      <Link
        href={contentUrlPath(item)}
        className="group flex h-full flex-col rounded-card border border-ink-100 bg-white p-5 transition-colors hover:border-forest-200 hover:bg-[#FAFAF7]"
      >
        <p className="text-xs font-semibold uppercase tracking-wide text-olive-700">
          {CONTENT_TYPE_LABEL[item.contentType]}
        </p>
        <h3 className="mt-2 font-serif text-xl font-bold text-forest-950 group-hover:text-forest-800">
          {item.title}
        </h3>
        <p className="mt-3 line-clamp-4 flex-1 text-sm leading-6 text-ink-600">
          {item.summary}
        </p>
        <p className="mt-5 text-xs font-medium text-ink-500">
          Updated {formatDate(item.updatedAt)}
        </p>
      </Link>
    </li>
  );
}
