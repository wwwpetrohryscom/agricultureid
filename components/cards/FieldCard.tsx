import { ProfilePhoto } from './ProfilePhoto';
import { feedsFor } from '@/lib/feeds';
import Link from 'next/link';
import { SaveButton } from '@/components/library/LibraryControls';
import { fertilizerInfo, thumbnail, cropGroup } from '@/lib/content/card-facts';
import { contentUrlPath, resolveImage } from '@/lib/content/registry';
import { cropCalendarPath, cropsWithCalendars } from '@/lib/calendars/registry';
import type { CropContent, FertilizerContent } from '@/types/content';

const calendars = new Set(cropsWithCalendars());
const label = 'text-xs font-semibold uppercase tracking-wide';
const secondary =
  'relative z-10 inline-flex min-h-11 items-center gap-1 rounded-lg px-2.5 text-sm font-semibold text-forest-800 hover:bg-forest-100 hover:underline';

function CropCover({ crop }: { crop: CropContent }) {
  const image = resolveImage(crop);
  if (image)
    return (
      <div className="relative h-36 bg-forest-50">
        {/* Crops are resized to a small local WebP during the static build. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={thumbnail(crop.slug)}
          alt={image.alt}
          width="480"
          height="270"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
        <Link
          prefetch={false}
          aria-label={'Photo credit and licence for ' + crop.title}
          href={contentUrlPath(crop) + '#photo-credit'}
          className="absolute bottom-1 left-1 z-10 rounded-md bg-black/70 px-2 py-1.5 text-xs text-white hover:underline"
        >
          Photo credit ↗
        </Link>
      </div>
    );
  const group = cropGroup(crop);
  const tone = /Grains|Oilseeds/.test(group)
    ? 'bg-[#f5ecd0] text-[#765524]'
    : /Fruit|Roots|Nuts/.test(group)
      ? 'bg-[#f3e7dd] text-[#7b4935]'
      : 'bg-[#e2efe4] text-[#255838]';
  return (
    <div className={'relative flex h-36 items-end overflow-hidden p-4 ' + tone}>
      <svg
        className="absolute right-7 top-1 h-40 w-40 opacity-60"
        viewBox="0 0 160 160"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2.5"
      >
        <circle
          cx="87"
          cy="85"
          r="67"
          fill="currentColor"
          fillOpacity=".08"
          stroke="none"
        />
        <path d="M56 157Q50 84 108 31M67 103C118 109 137 82 141 63Q82 57 67 103ZM68 89C33 84 23 54 28 26Q74 37 68 89ZM83 65C77 32 102 20 123 12Q123 48 83 65M57 131Q54 95 11 98Q20 135 57 131M58 127Q80 98 118 117Q92 146 58 127" />
        <path d="M67 103L116 76M68 89L41 49M58 127L93 122M57 131L30 110" />
      </svg>
      <span className="relative max-w-[72%] rounded-lg bg-white/90 px-2.5 py-1.5 text-sm font-semibold">
        {group}
      </span>
    </div>
  );
}
function Facts({ rows }: { rows: [string, string | undefined][] }) {
  return (
    <dl className="mt-4 space-y-2 text-sm leading-5">
      {rows.map(
        ([name, value]) =>
          value && (
            <div
              key={name}
              className="grid grid-cols-[5.25rem_minmax(0,1fr)] items-baseline gap-2"
            >
              <dt className="text-ink-500">{name}</dt>
              <dd className="break-words font-medium text-ink-800">{value}</dd>
            </div>
          ),
      )}
    </dl>
  );
}
export function FieldCard({ item }: { item: CropContent | FertilizerContent }) {
  const path = contentUrlPath(item);
  const fertilizer =
    item.contentType === 'fertilizer' ? fertilizerInfo(item) : null;
  const calendar = item.contentType === 'crop' && calendars.has(item.slug);
  return (
    <li
      data-field-card={item.slug}
      className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-sm transition focus-within:ring-2 focus-within:ring-forest-500 hover:border-forest-400 hover:shadow-md"
    >
      <div className="absolute right-3 top-3 z-10">
        <SaveButton item={{ path, title: item.title }} compact />
      </div>
      {item.contentType === 'fertilizer' && <ProfilePhoto item={item} />}
      {item.contentType === 'crop' ? (
        <CropCover crop={item} />
      ) : (
        fertilizer && (
          <div
            className={
              'flex min-h-20 items-center gap-3 p-3 ' + fertilizer.tone
            }
          >
            <span
              aria-hidden="true"
              className="grid h-14 w-14 shrink-0 place-items-center rounded-xl border border-current bg-white/60 font-serif text-2xl font-bold"
            >
              {fertilizer.mark ? (
                <span className={fertilizer.mark.length > 1 ? 'text-lg' : ''}>
                  {fertilizer.mark}
                </span>
              ) : (
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M5 22C2 4 17 10 28 4Q29 28 9 25M4 29L21 13" />
                </svg>
              )}
            </span>
            <div className="min-w-0">
              <span className={label}>
                {fertilizer.grade ? 'Typical analysis' : 'Product type'}
              </span>
              <p
                className={
                  'mt-1 break-words font-bold leading-tight ' +
                  (fertilizer.grade && fertilizer.grade.length < 12
                    ? 'text-2xl'
                    : 'text-base')
                }
              >
                {fertilizer.grade || fertilizer.kind || fertilizer.label}
              </p>
            </div>
          </div>
        )
      )}
      <div className="flex-1 p-4 sm:p-5">
        <p className={label + ' text-olive-700'}>
          {fertilizer?.label ?? item.category}
        </p>
        <h3 className="mt-1 break-words font-serif text-2xl font-bold leading-tight text-forest-950">
          <Link
            href={path}
            prefetch={false}
            className="after:absolute after:inset-0 group-hover:text-forest-700"
          >
            {item.title}
          </Link>
        </h3>
        {item.contentType === 'crop' ? (
          <>
            <p className="mt-1 break-words text-sm italic text-ink-600">
              {item.scientificName}
            </p>
            <Facts
              rows={[
                ['Family', item.botanicalFamily?.split(' (')[0]],
                ['Life cycle', item.lifecycle],
              ]}
            />
          </>
        ) : (
          fertilizer && (
            <>
              {fertilizer.grade && (
                <p className="mt-2 text-sm leading-5 text-ink-600">
                  {fertilizer.kind}
                </p>
              )}
              <Facts
                rows={[
                  [
                    fertilizer.nutrients ? 'Nutrients' : 'Mechanism',
                    fertilizer.nutrients ??
                      item.keyFacts.find((row) => row.label === 'Mechanism')
                        ?.value,
                  ],
                  ['Form', fertilizer.form],
                ]}
              />
            </>
          )
        )}
      </div>
      <div className="mx-4 flex min-h-14 flex-wrap items-center justify-between gap-1 border-t border-ink-100 py-1 text-sm font-semibold text-forest-800 sm:mx-5">
        <span aria-hidden="true">View profile →</span>
        <a
          href={
            '/compare/custom?type=' + item.contentType + '&ids=' + item.slug
          }
          className={secondary}
          aria-label={'Compare ' + item.title}
        >
          Compare
        </a>
        {item.contentType === 'crop' && feedsFor(item).length > 0 && (
          <Link
            className={secondary}
            prefetch={false}
            aria-label={item.title + ' feed uses'}
            href={'/crops/' + item.slug + '#feed-base'}
          >
            Feed uses ↗
          </Link>
        )}
        {calendar && (
          <Link
            className={secondary}
            prefetch={false}
            href={cropCalendarPath(item.slug)}
            aria-label={item.title + ' calendar'}
          >
            Calendar ↗
          </Link>
        )}
        {fertilizer && (
          <Link
            className={secondary}
            prefetch={false}
            href="/tools/fertilizer-nutrient-calculator"
          >
            Calculator ↗
          </Link>
        )}
      </div>
    </li>
  );
}
