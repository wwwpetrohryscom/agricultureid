import { SiteLink } from '@/components/navigation/SiteLink';
import { breedPeers } from '@/lib/comparison/breed-peers';
import { breedStudies, livestockArticles } from '@/lib/comparison/productivity';
import { getContent } from '@/lib/content/registry';

export function BreedReading({ slug }: { slug: string }) {
  const peers = breedPeers(slug);
  const study = Object.values(breedStudies).find((s) =>
    s.rows.some((r) => r.id === slug),
  );
  if (!peers.length) return null;
  return (
    <aside
      className="mt-7 rounded-card border border-ink-200 bg-[#FAFAF7] p-4"
      aria-label="Related breed profiles"
    >
      <h3 className="font-serif text-lg font-bold text-forest-950">
        Other breeds of the same species
      </h3>
      <ul className="mt-3 flex flex-wrap gap-2">
        {peers.map((id) => {
          const breed = getContent('breed', id);
          return (
            breed && (
              <li key={id}>
                <SiteLink
                  className="inline-block rounded-lg border border-ink-200 bg-white px-3 py-2 text-sm font-medium text-forest-800 hover:underline"
                  href={'/breeds/' + id}
                >
                  {breed.title}
                </SiteLink>
              </li>
            )
          );
        })}
      </ul>
      {study && (
        <p className="mt-4 text-sm leading-6 text-ink-700">
          Journal ·{' '}
          <SiteLink
            className="font-medium text-forest-800 underline underline-offset-2"
            href={'/journal/livestock/' + study.journal}
          >
            {livestockArticles[study.journal]}
          </SiteLink>
        </p>
      )}
    </aside>
  );
}
