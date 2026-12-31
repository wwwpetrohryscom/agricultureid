import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { cropsSorted, contentTypeSorted } from '@/lib/content/registry';
import { cropsWithCalendars } from '@/lib/calendars/registry';
import { fertilizerInfo } from '@/lib/content/card-facts';
import type { FarmProfile } from '@/components/library/Farm';
import { Library } from '@/components/library/Library';
import { LIBRARY } from '@/lib/library/store';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = {
  ...buildMetadata({
    title: 'My AgricultureID',
    description:
      'Track harvests, grain quality, sales contracts, cash flow and profitability by field, crop and lot. Save farm records in your browser without an account.',
    path: LIBRARY,
  }),
  robots: { index: false, follow: true },
};
export default function LibraryPage() {
  const calendars = new Set(cropsWithCalendars());
  const profiles: FarmProfile[] = [
    ...cropsSorted().map((crop) => ({
      path: '/crops/' + crop.slug,
      title: crop.title,
      family: crop.botanicalFamily,
      detail: [crop.scientificName, crop.lifecycle].filter(Boolean).join(' · '),
      ...(calendars.has(crop.slug)
        ? { calendar: '/crop-calendars/' + crop.slug }
        : {}),
    })),
    ...contentTypeSorted('fertilizer').flatMap((item) => {
      if (item.contentType !== 'fertilizer') return [];
      const info = fertilizerInfo(item);
      return [
        {
          path: '/fertilizers/' + item.slug,
          title: item.title,
          analysis: item.typicalAnalysis,
          detail: [info.label, info.grade].filter(Boolean).join(' · '),
        },
      ];
    }),
    ...contentTypeSorted('soil').map((item) => ({
      path: '/soils/' + item.slug,
      title: item.title,
      detail: item.category,
    })),
  ];
  return (
    <Container className="py-8 lg:py-12">
      <p className="mb-3 text-sm text-ink-500">
        <Link href="/" className="hover:underline">
          Home
        </Link>{' '}
        / My AgricultureID
      </p>
      <h1 className="font-serif text-3xl font-bold text-forest-950 sm:text-4xl">
        My AgricultureID
      </h1>
      <p className="mt-3 max-w-2xl text-ink-700">
        Your fields, boundaries, calendar, machinery, fuel, inputs, soil tests,
        harvests, quality tests, contracts, sales, profitability, cash flow,
        livestock, feed stocks and feed plans stay in this browser. No sign-in
        required.
      </p>
      <noscript>
        <p className="mt-5">
          Turn on JavaScript to use this library or{' '}
          <Link href="/explore" className="underline">
            browse all topics
          </Link>
          .
        </p>
      </noscript>
      <Library profiles={profiles} />
      <p className="mt-8 max-w-2xl text-sm leading-6 text-ink-600">
        The Journal shares your bookmarks and optional reading history. Clearing
        site data or closing a private session can erase your plan and lists.{' '}
        <a href="#backup" className="underline underline-offset-2">
          Download a backup
        </a>{' '}
        before switching devices.{' '}
        <Link
          className="underline underline-offset-2"
          href="/privacy#my-agricultureid"
        >
          Storage and privacy
        </Link>
      </p>
    </Container>
  );
}
