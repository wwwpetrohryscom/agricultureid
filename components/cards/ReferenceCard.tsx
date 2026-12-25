import { ProfilePhoto } from './ProfilePhoto';
import Link from 'next/link';
import { SaveButton } from '@/components/library/LibraryControls';
import { contentUrlPath, resolveRef } from '@/lib/content/registry';
import type {
  BreedContent,
  CultivarContent,
  SoilContent,
} from '@/types/content';

type Reference = BreedContent | CultivarContent | SoilContent;
const themes = {
  breed: {
    tone: 'bg-[#e7edf7] text-[#254878]',
    icon: 'M3 11 6 5l6-3 6 3 3 6M5 10v11h14V10M8 21v-8h8v8M8 13l8 8m0-8-8 8M11 8h2',
  },
  cultivar: {
    tone: 'bg-[#e2f0e2] text-[#205539]',
    icon: 'M12 22V10M12 17C5 17 2 13 2 7c7 0 10 4 10 10ZM12 12C20 12 22 7 22 2 15 2 12 6 12 12ZM6 22h12',
  },
  soil: {
    tone: 'bg-[#f5e9d8] text-[#784920]',
    icon: 'm2 7 10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5',
  },
};
export function ReferenceCard({ item }: { item: Reference }) {
  const path = contentUrlPath(item);
  const { tone, icon } = themes[item.contentType];
  const parent =
    item.contentType === 'breed'
      ? resolveRef(item.parentLivestock)
      : item.contentType === 'cultivar'
        ? resolveRef(item.parentCrop)
        : undefined;
  const fields: [string, string | undefined][] =
    item.contentType === 'soil'
      ? [
          ['Texture', item.texture],
          [
            'Crop examples',
            item.suitedCrops
              .map(resolveRef)
              .map((c) => c?.title)
              .filter(Boolean)
              .slice(0, 4)
              .join(', '),
          ],
        ]
      : item.contentType === 'breed'
        ? [
            ['Type', item.breedType],
            ['Origin', item.originCountry ?? item.originRegion],
            ['Uses', item.primaryUses?.slice(0, 2).join(', ')],
          ]
        : [
            ['Type', item.cultivarType],
            ['Origin', item.originCountry ?? item.originRegion],
            ['Use', item.intendedUse?.[0]],
          ];
  const label = parent?.title ?? item.category;
  return (
    <li
      data-reference-card={item.slug}
      className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-sm focus-within:ring-2 focus-within:ring-forest-500 hover:border-forest-500"
    >
      <ProfilePhoto item={item} />
      <div className={'flex min-h-12 items-center gap-2 px-4 py-2 ' + tone}>
        <svg
          aria-hidden="true"
          width="23"
          height="23"
          className="shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <path d={icon} />
        </svg>
        <span className="mr-auto text-sm font-bold">{label}</span>
        <div className="absolute right-3 top-3 z-10">
          <SaveButton compact item={{ path, title: item.title }} />
        </div>
      </div>
      <div className="flex-1 p-4">
        <h3 className="break-words font-serif text-2xl font-bold leading-tight text-forest-950">
          <Link
            href={path}
            prefetch={false}
            className="after:absolute after:inset-0 group-hover:text-forest-700"
          >
            {item.title}
          </Link>
        </h3>
        <dl className="mt-4 space-y-3 text-sm">
          {fields.map(
            ([name, value]) =>
              value && (
                <div key={name}>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-ink-500">
                    {name}
                  </dt>
                  <dd className="mt-1 break-words leading-5 text-ink-800">
                    {value}
                  </dd>
                </div>
              ),
          )}
        </dl>
      </div>
      <div className="mx-4 flex min-h-14 flex-wrap items-center justify-between gap-2 border-t border-ink-100 text-sm font-semibold text-forest-800">
        <span aria-hidden="true">View profile →</span>
        <a
          href={
            '/compare/custom?type=' + item.contentType + '&ids=' + item.slug
          }
          className="relative z-10 inline-flex min-h-11 items-center hover:underline"
          aria-label={'Compare ' + item.title}
        >
          Compare
        </a>
        {parent && (
          <Link
            prefetch={false}
            className="relative z-10 inline-flex min-h-11 items-center hover:underline"
            href={contentUrlPath(parent)}
          >
            {label} ↗
          </Link>
        )}
      </div>
    </li>
  );
}
