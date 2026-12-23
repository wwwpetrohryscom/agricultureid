import { fullYear } from '@/lib/calendars/explorer';
import { months, spans } from '@/lib/calendars/timeline';
import type { SeasonalWindow } from '@/types/calendar';
export function Band({
  label,
  window,
}: {
  label: string;
  window?: SeasonalWindow;
}) {
  const planting = label === 'Planting';
  const full = spans(window?.begin, window?.end);
  const active = spans(window?.mostActiveStart, window?.mostActiveEnd);
  const annual = fullYear(window);
  return (
    <div className="mt-3">
      <p className="flex flex-wrap justify-between gap-x-2 text-sm">
        <strong>{label}</strong>
        <span>
          {window
            ? [window.begin, window.end].filter(Boolean).join(' – ')
            : 'Not reported'}
        </span>
      </p>
      {full.length > 0 && (
        <div
          aria-hidden="true"
          className="relative my-1 grid h-3 grid-cols-12 overflow-hidden rounded-sm bg-ink-100"
        >
          {months.map((m) => (
            <span key={m} className="border-r border-white" />
          ))}
          {[full, active].map((parts, i) =>
            parts.map(([left, right], j) => (
              <span
                key={i + '-' + j}
                className={
                  'absolute inset-y-0 ' +
                  (planting ? 'bg-forest-700' : 'bg-[#a4561a]') +
                  (i === 0 && active.length ? ' opacity-40' : '')
                }
                style={{
                  left: (left / 12) * 100 + '%',
                  width: ((right - left) / 12) * 100 + '%',
                }}
              />
            )),
          )}
        </div>
      )}
      {active.length > 0 && (
        <p className="text-xs text-ink-700">
          Most active · {window?.mostActiveStart} – {window?.mostActiveEnd}
        </p>
      )}
      {full.length === 2 && !annual && (
        <p className="text-xs text-ink-700">One interval crossing New Year</p>
      )}
      {annual && (
        <p className="text-xs text-ink-700">
          Full year recorded. No peak identified.
        </p>
      )}
    </div>
  );
}
