import Link from 'next/link';
import { contentUrlPath, resolveImage } from '@/lib/content/registry';
import { thumbnail } from '@/lib/content/card-facts';
import type { AnyContent } from '@/types/content';

export function ProfilePhoto({ item }: { item: AnyContent }) {
  const image = resolveImage(item);
  if (!image) return null;
  const qualifier =
    image.identityConfidence === 'representativeParentSpecies'
      ? 'Crop example'
      : image.identityConfidence === 'habitatOrUseContext'
        ? 'Context photo'
        : '';
  return (
    <div className="relative aspect-[16/9] overflow-hidden bg-forest-50">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={thumbnail(item.slug, item.contentType)}
        alt={image.alt}
        width="480"
        height="270"
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
      <Link
        prefetch={false}
        aria-label={'Photo credit and licence for ' + item.title}
        href={contentUrlPath(item) + '#photo-credit'}
        className="absolute bottom-0 left-0 z-10 inline-flex min-h-11 max-w-full items-center pl-2 pr-1 text-xs text-white"
      >
        <span className="rounded-md bg-black/75 px-2 py-1.5 hover:underline">
          {qualifier ? qualifier + ' · ' : ''}Photo credit ↗
        </span>
      </Link>
    </div>
  );
}
