import { SEASON_PROGRESS } from '@/lib/calendars/season-progress';
import { requireSource } from '@/lib/sources/registry';
import { ExternalLink } from '@/components/ui/ExternalLink';

export function SeasonProgress({ crop }: { crop: string }) {
  const season = SEASON_PROGRESS.get(crop);
  if (!season) return null;
  return (
    <section aria-labelledby="season-progress" className="mt-6 max-w-3xl">
      <h2
        id="season-progress"
        className="scroll-mt-24 font-serif text-xl font-bold text-forest-950 sm:text-2xl"
      >
        {season.title}
      </h2>
      <p className="mt-2 leading-7 text-ink-800">{season.context}</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {season.points.map(
          ({ stage, week, percent, average, period, source, page }) => {
            const report = requireSource(source);
            const gap = percent - average;
            return (
              <div
                key={stage}
                className="rounded-card border border-olive-200 bg-olive-50/60 p-4"
              >
                <h3 className="font-semibold text-forest-950">
                  {stage} by {week}
                </h3>
                <p className="mt-2 text-sm text-ink-700">
                  <strong className="mr-1 text-2xl tabular-nums text-forest-900">
                    {percent}%
                  </strong>{' '}
                  of acreage {stage.toLowerCase()}
                </p>
                <div
                  className="relative my-3 h-2 rounded-full bg-olive-200"
                  aria-hidden="true"
                >
                  <div
                    className="h-full rounded-full bg-forest-800"
                    style={{ width: percent + '%' }}
                  />
                  <span
                    className="absolute -top-1 h-4 w-0.5 bg-clay-700 ring-1 ring-white"
                    style={{ left: average + '%' }}
                  />
                </div>
                <p className="text-sm leading-6 text-ink-700">
                  {period} average (marker) <strong>{average}%</strong>
                </p>
                <p className="text-sm font-medium text-ink-800">
                  {gap === 0
                    ? 'At the average'
                    : Math.abs(gap) +
                      ' percentage point' +
                      (Math.abs(gap) === 1 ? '' : 's') +
                      (gap > 0 ? ' ahead' : ' behind')}
                </p>
                <ExternalLink
                  href={report.url + '#page=' + page}
                  className="mt-3 inline-block text-sm text-forest-800 underline underline-offset-2"
                >
                  {report.organization} · {report.title}, p. {page}
                </ExternalLink>
              </div>
            );
          },
        )}
      </div>
      <p className="mt-3 text-sm leading-6 text-ink-600">
        These snapshots measure the share of state acreage completed by each
        date. A gap of five percentage points does not imply a delay of five
        days.
      </p>
    </section>
  );
}
