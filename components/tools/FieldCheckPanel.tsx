import { ExternalLink } from '@/components/ui/ExternalLink';
import { requireSource } from '@/lib/sources/registry';
import { FIELD_CHECKS, followUpUrl } from '@/lib/tools/field-checks';

export function FieldCheckPanel({ slug }: { slug: string }) {
  const check = FIELD_CHECKS.get(slug);
  const href = followUpUrl(slug);
  if (!check || !href) return null;
  const source = requireSource(check.reference);
  return (
    <section aria-labelledby="field-check" className="mt-8 max-w-3xl">
      <h2
        id="field-check"
        className="scroll-mt-24 font-serif text-xl font-bold text-forest-950 sm:text-2xl"
      >
        {check.question}
      </h2>
      <p className="mt-3 font-medium leading-7 text-forest-900">
        {check.answer}
      </p>
      <dl className="my-4 divide-y divide-ink-100 border-y border-ink-200 text-sm leading-6">
        {check.steps.map(([term, text]) => (
          <div
            key={term}
            className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4"
          >
            <dt className="font-semibold text-forest-900">{term}</dt>
            <dd className="text-ink-700">{text}</dd>
          </div>
        ))}
      </dl>
      <p className="text-sm leading-6 text-ink-700">{check.takeaway}</p>
      <ExternalLink
        href={source.url}
        className="mt-3 block text-sm text-forest-800 underline underline-offset-2"
      >
        {source.organization} · {source.title}
      </ExternalLink>
      <a
        href={href}
        className="mt-4 inline-block rounded-card bg-forest-900 px-4 py-3 text-sm font-medium text-white hover:bg-forest-800"
      >
        {check.action} →
      </a>
    </section>
  );
}
