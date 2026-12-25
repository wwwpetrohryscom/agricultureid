import Link from 'next/link';
import { SiteLink } from './SiteLink';
import { topicGroups, calendarTools } from '@/lib/navigation';

const tasks = [
  [
    '/crops',
    'Crops & varieties',
    'Identify a crop and check its growing conditions',
    'M12 22V10 M12 16Q2 16 2 6Q12 6 12 16 M12 11Q12 2 22 2Q22 11 12 11',
  ],
  [
    '/fertilizers',
    'Fertilizers',
    'Check nutrient content, grades and common forms',
    'M8 3H16L14 7C15 9 20 12 20 18Q20 21 17 21H7Q4 21 4 18C4 12 9 9 10 7L8 3ZM9 7H15M9 15H15M12 12V18',
  ],
  [
    '/crop-calendars',
    'Crop calendars',
    'Find planting and harvest dates by country',
    'M4 5H20Q21 5 21 6V20H3V6Q3 5 4 5 M7 3V7 M17 3V7 M3 10H21 M7 14H9 M14 14H16 M7 17H9',
  ],
  [
    '/countries',
    'Countries & data',
    'Explore regional profiles, yields and statistics',
    'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12 M2 12H22 M12 2C5 8 5 16 12 22C19 16 19 8 12 2',
  ],
  [
    '/compare',
    'Comparisons',
    'Compare crops, breeds, seasons and regions',
    'M3 20H21 M5 16V10H9V16Z M14 16V4H18V16Z',
  ],
  [
    '/tools',
    'Calculators',
    'Work out seed rates, water needs and more',
    'M5 2H19V22H5Z M8 6H16V9H8Z M9 13H10 M14 13H15 M9 17H10 M14 17H15',
  ],
  [
    '/journal',
    'Journal',
    'Read analyses and follow the evidence',
    'M12 6Q8 3 2 4V19Q8 18 12 21Q16 18 22 19V4Q16 3 12 6V21',
  ],
  [
    '/my-agricultureid',
    'My AgricultureID',
    'Open My Farm Dashboard, saved pages and recent reads',
    'M5 4Q5 3 6 3H18Q19 3 19 4V21L12 16.5L5 21Z',
  ],
] as const;
export function TaskLinks() {
  return (
    <nav aria-label="Start with a task">
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {tasks.map(([href, title, note, d]) => (
          <li key={href}>
            <SiteLink
              href={href}
              className="group flex h-full flex-col items-start gap-3 rounded-xl border border-ink-100 bg-white p-3 transition hover:border-forest-300 hover:shadow-sm sm:flex-row sm:p-4 lg:flex-col xl:flex-row"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest-50 text-forest-700 group-hover:bg-forest-100">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  width="22"
                  height="22"
                >
                  <path d={d} />
                </svg>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-serif text-base font-bold leading-tight text-forest-950 sm:text-lg">
                  {title}
                </span>
                <span className="mt-1.5 hidden text-sm leading-5 text-ink-600 sm:block">
                  {note}
                </span>
              </span>
              <span
                className="hidden text-lg text-forest-600 2xl:block"
                aria-hidden="true"
              >
                →
              </span>
            </SiteLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
export function SearchForm({ hero = false }: { hero?: boolean }) {
  return (
    <form
      action="/search"
      role="search"
      className={
        'flex max-w-2xl items-center gap-1 rounded-xl border bg-white p-1.5 text-ink-900 ' +
        (hero ? 'border-white shadow-lg' : 'border-ink-200')
      }
    >
      <svg
        width="22"
        height="22"
        className="ml-3 hidden shrink-0 text-ink-500 sm:block"
        viewBox="0 0 24 24"
        aria-hidden="true"
        stroke="currentColor"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <circle cx="10.5" cy="10.5" r="7.5" />
        <path d="m16 16 5 5" />
      </svg>
      <input
        type="search"
        name="q"
        aria-label="Search all of AgricultureID"
        placeholder="Search crops, countries, tools…"
        className="min-w-0 flex-1 rounded-lg bg-white px-2 py-3 text-base placeholder:text-ink-500"
      />
      <button className="rounded-lg bg-forest-700 px-4 py-3 text-sm font-semibold text-white hover:bg-forest-900 sm:px-7">
        Search
      </button>
    </form>
  );
}

export function TopicIndex() {
  return (
    <nav aria-label="Topic directory">
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {topicGroups.map((g) => (
          <li
            id={g.id}
            key={g.id}
            className="scroll-mt-24 rounded-xl border border-ink-100 bg-white p-5 target:border-forest-400"
          >
            <h2 className="font-serif text-xl font-bold text-forest-950">
              {g.title}
            </h2>
            <ul className="mt-3 divide-y divide-ink-100">
              {g.links.map((l) => (
                <li key={l.href}>
                  <SiteLink
                    href={l.href}
                    className="flex items-center justify-between gap-3 py-2.5 text-sm font-medium text-forest-800 hover:underline"
                  >
                    {l.label}
                    <span aria-hidden="true" className="text-olive-700">
                      →
                    </span>
                  </SiteLink>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function CalendarTools({
  crop,
  allowPair = true,
}: {
  crop?: string;
  allowPair?: boolean;
}) {
  return (
    <div id="calendar-tools" className="scroll-mt-24">
      <div className="grid gap-3 lg:grid-cols-3">
        {calendarTools.map((g) => (
          <section
            key={g.name}
            className="rounded-xl border border-ink-100 bg-olive-50/60 p-4"
          >
            <h3 className="font-serif text-lg font-bold text-forest-950">
              {g.name}
            </h3>
            <ul className="mt-1 divide-y divide-ink-200">
              {g.items
                .filter(
                  (i) =>
                    allowPair || i.path !== '/crop-season-comparison-explorer',
                )
                .map(({ path, label, title }) => (
                  <li key={path}>
                    <Link
                      prefetch={false}
                      href={
                        path +
                        (crop && path !== '/harvest-calendar-explorer'
                          ? '#crop=' + crop
                          : '')
                      }
                      className="block py-3 text-sm text-forest-800 hover:underline"
                    >
                      <span className="font-semibold">{label} →</span>
                      <span className="mt-1 block text-xs text-ink-600">
                        {title}
                      </span>
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
