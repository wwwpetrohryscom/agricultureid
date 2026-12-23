import { researchFor } from '@/lib/geo/research-links';
import { SiteLink } from './SiteLink';

export function ResearchLinks({ path }: { path: string }) {
  const groups = researchFor(path);
  if (!groups.length) return null;
  return (
    <div className="mt-6 grid gap-3">
      {groups.map((g) => (
        <section
          key={g.title}
          className="rounded-card border border-ink-100 bg-white p-4 sm:p-5"
        >
          <h2 className="font-serif text-xl text-forest-950">{g.title}</h2>
          <p className="mt-1 max-w-3xl text-sm leading-6 text-ink-700">
            {g.note}
          </p>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
            {g.links.map((l) => (
              <li key={l.href}>
                <SiteLink
                  className="inline-block py-2 text-sm font-medium text-forest-800 underline decoration-olive-400 underline-offset-4 hover:decoration-forest-800"
                  href={l.href}
                >
                  {l.label}
                </SiteLink>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
