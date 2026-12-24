import {
  activityChecks,
  activityReasons,
} from '@/data/calendars/activity-review';
import { SiteLink } from '@/components/navigation/SiteLink';
import { concentrationPath } from '@/lib/calendars/concentration';
const link = 'font-medium text-forest-800 underline underline-offset-4';
export function ActivityNotes({ crop }: { crop: string }) {
  const checks = activityChecks.filter((c) =>
    c.records.some((r) => r.crop === crop),
  );
  if (!checks.length) return null;
  return (
    <details className="mt-3 space-y-3 rounded-lg bg-olive-50 p-3 text-sm leading-6 text-ink-700">
      <summary className="cursor-pointer font-semibold text-forest-950">
        Check FAO dates for {checks.map((c) => c.id.slice(0, 6)).join(', ')}
      </summary>
      {checks.map((c) => (
        <p key={c.id}>
          <b>
            {c.id.slice(0, 6)} · {c.label}
          </b>{' '}
          {activityReasons[c.issue]}{' '}
          <SiteLink
            className={link}
            href={concentrationPath + '#zone-check-' + c.id.slice(0, 3)}
          >
            Compare original dates →
          </SiteLink>
        </p>
      ))}
    </details>
  );
}
export function ActivityChecks() {
  return (
    <section className="mt-9 space-y-3 leading-7 text-ink-700" id="zone-check">
      <h2 className="font-serif text-2xl font-bold text-forest-950">
        Why 37 FAO zone and crop combinations remain open
      </h2>
      <p>
        For 37 of the 278 combinations reviewed, no zone in the same country
        reproduced two complete sets of dates for sowing and harvest. We checked
        the{' '}
        <a
          className={link}
          href="https://data.apps.fao.org/catalog/dataset/crop-calendar-by-country-crop-and-activity"
        >
          FAO activity table
        </a>{' '}
        against national and individual crop sessions on 24 December 2026. A
        calendar match alone cannot establish a zone’s location.
      </p>
      <p>
        18 have year-round flags, nine contain impossible month ends, six lack a
        sowing month, three list days above 31 and one more mixes annual and
        seasonal flags. We keep the original activity dates. Five bean cases
        have no matching crop profile here.
      </p>
      <p className="text-sm">
        Each activity line shows sowing then harvest. Sessions show month/day
        for sowing and harvest followed by the all-year flag. A question mark
        marks a missing value. The last four digits of each identifier are the
        FAO crop ID.
      </p>
      {Object.entries({ CMR: 'Cameroon', RWA: 'Rwanda', ZMB: 'Zambia' }).map(
        ([code, name]) => {
          const checks = activityChecks.filter((z) => z.id.startsWith(code));
          return (
            <details
              className="scroll-mt-24 rounded-lg border border-ink-200 p-4"
              key={code}
              id={'zone-check-' + code}
            >
              <summary className="cursor-pointer font-semibold text-forest-950">
                {name} · {checks.length} checks
              </summary>
              <ul className="divide-y divide-ink-200">
                {checks.map((z) => (
                  <li
                    data-check={z.id}
                    key={z.id}
                    className="space-y-1 py-4 text-sm"
                  >
                    <h3 className="font-semibold">
                      {z.label} · {z.id}
                    </h3>
                    <p>{activityReasons[z.issue]}</p>
                    <p>Activity · {z.activity}</p>
                    <p>Sessions · {z.seasons}</p>
                    <div className="flex flex-wrap gap-3">
                      <a className={link} href={z.url}>
                        FAO sessions
                      </a>
                      {z.records.map((r, i) => (
                        <SiteLink
                          key={r.id}
                          className={link}
                          href={'/crop-calendars/' + r.crop + '#' + r.id}
                        >
                          Calendar record {i + 1}
                        </SiteLink>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </details>
          );
        },
      )}
    </section>
  );
}
