import Link from 'next/link';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { requireSource } from '@/lib/sources/registry';
import { TOOL_BY_SLUG } from '@/lib/tools/tools';
import type { WorkedExample } from '@/lib/tools/worked-examples';

export function WorkedExamplePanel({ example }: { example: WorkedExample }) {
  const source = requireSource(example.source);
  const next = TOOL_BY_SLUG.get(example.next);
  return (
    <section
      aria-labelledby="example"
      className="mt-8 rounded-card border border-olive-200 bg-olive-50/60 p-5 sm:p-6"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-olive-700">
        Worked example
      </p>
      <h2
        id="example"
        className="mt-2 max-w-3xl scroll-mt-24 font-serif text-xl font-bold text-forest-950 sm:text-2xl"
      >
        {example.question}
      </h2>
      <p className="mt-3 max-w-3xl font-medium leading-7 text-forest-900">
        {example.answer}
      </p>
      <p className="mt-2 max-w-3xl leading-7 text-ink-700">{example.method}</p>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-ink-600">
        {example.caveat}
      </p>
      <div className="mt-4 flex flex-wrap justify-between gap-3 border-t border-olive-200 pt-3 text-sm text-forest-800">
        <ExternalLink
          href={source.url}
          className="underline underline-offset-2"
        >
          {source.organization} · {source.title}
        </ExternalLink>
        {next && (
          <Link
            className="font-semibold hover:underline"
            href={'/tools/' + next.slug}
          >
            {next.title} →
          </Link>
        )}
      </div>
    </section>
  );
}
