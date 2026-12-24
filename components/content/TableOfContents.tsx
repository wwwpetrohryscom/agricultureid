import type { ContentSection } from '@/types/content';

interface TableOfContentsProps {
  sections: ContentSection[];
  /** Extra trailing anchors, e.g. limitations and sources. */
  extra?: { id: string; heading: string }[];
}

type SectionLink = { id: string; heading: string };
export function SectionMenu({
  items,
}: {
  items: (SectionLink | false | undefined)[];
}) {
  return (
    <details className="mt-4 rounded-lg border border-forest-100 bg-white px-4 text-forest-900">
      <summary className="cursor-pointer py-3 font-semibold">
        On this page
      </summary>
      <nav
        aria-label="On this page"
        className="grid border-t border-forest-100 text-sm sm:grid-cols-2 sm:gap-x-5"
      >
        {items.map(
          (item) =>
            item && (
              <a
                key={item.id}
                className="py-3 font-medium hover:underline"
                href={'#' + item.id}
              >
                {item.heading}
              </a>
            ),
        )}
      </nav>
    </details>
  );
}

/** Static, no-JS on-page navigation built from section anchors. */
export function TableOfContents({
  sections,
  extra = [],
}: TableOfContentsProps) {
  const items = [
    ...sections.map((s) => ({ id: s.id, heading: s.heading })),
    ...extra,
  ];
  if (items.length < 3) return null;

  return (
    <nav
      aria-label="On this page"
      className="rounded-card border border-ink-100 bg-white p-4"
    >
      <h2 className="text-xs font-semibold uppercase tracking-wide text-ink-500">
        On this page
      </h2>
      <ul className="mt-3 space-y-1.5 text-sm">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="block rounded text-ink-600 hover:text-forest-700 hover:underline"
            >
              {item.heading}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
