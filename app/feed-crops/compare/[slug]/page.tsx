import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { SiteLink } from '@/components/navigation/SiteLink';
import { buildMetadata } from '@/lib/seo/metadata';
import { webPageSchema } from '@/lib/schema/jsonld';
import { JsonLd } from '@/components/seo/JsonLd';
import { feeds, feedPath, feedReviewed } from '@/lib/feeds';
import {
  feedStudies,
  feedStudyPath,
  feedArticles,
  journalPath,
} from '@/lib/feed-studies';
import { referenceValues } from '@/lib/feed-values';
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return feedStudies.map(({ slug }) => ({ slug }));
}
async function study({ params }: Props) {
  const { slug } = await params;
  return feedStudies.find((s) => s.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const s = await study(props);
  return buildMetadata({
    title: s.title,
    path: feedStudyPath(s),
    description: s.note,
  });
}
function product(node: number, name: string) {
  const feed = feeds.find((f) => f.node === node)!;
  const ref = referenceValues[node]!;
  const dry = ref.dm! * 10;
  return { feed, ref, dry, protein: (dry * ref.cp!) / 100, name };
}
export default async function Page(props: Props) {
  const s = await study(props);
  const a = product(s.a, s.left),
    b = product(s.b, s.right);
  const path = feedStudyPath(s);
  const rows = [a, b];
  const link = 'font-semibold text-forest-800 underline underline-offset-4';
  const fmt = (n: number) =>
    n.toLocaleString('en', { maximumFractionDigits: 2 });
  const ratio = b.dry / a.dry;
  return (
    <Container className="py-6 lg:py-10">
      <JsonLd
        data={webPageSchema({ name: s.title, description: s.note, path })}
      />
      <Breadcrumbs
        items={[
          { name: 'Home', path: '/' },
          { name: 'Feed crops', path: '/feed-crops' },
          { name: s.title, path },
        ]}
      />
      <article className="mx-auto mt-6 max-w-4xl space-y-6 text-ink-800">
        <header className="rounded-2xl bg-forest-900 p-5 text-forest-50 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-widest">
            Feed comparison · 1 tonne as fed
          </p>
          <h1 className="my-3 font-serif text-3xl font-bold text-white sm:text-4xl">
            {s.title}
          </h1>
          <p className="text-lg">{s.question}</p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {rows.map((p) => (
              <div key={p.name}>
                <b>{p.name}</b>
                <p className="my-1 text-2xl font-bold text-white">
                  {fmt(p.dry)} kg DM
                </p>
                <div
                  className="my-2 h-3 overflow-hidden rounded-full bg-white/25"
                  aria-hidden="true"
                >
                  <div
                    className="h-full bg-amber-300"
                    style={{ width: p.ref.dm + '%' }}
                  />
                </div>
                <span className="text-sm">
                  {fmt(1000 - p.dry)} kg water · {fmt(p.protein)} kg crude
                  protein
                </span>
              </div>
            ))}
          </div>
        </header>
        <p className="leading-7">{s.note}</p>
        <table className="w-full table-fixed break-words text-left text-sm">
          <caption className="mb-3 text-left font-serif text-xl font-bold">
            Analysis of the reference samples
          </caption>
          <thead>
            <tr className="bg-forest-50">
              <th className="p-2">Measure</th>
              <th className="p-2">{s.left}</th>
              <th className="p-2">{s.right}</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Dry matter, % as fed', a.ref.dm, b.ref.dm],
              ['Crude protein, % DM', a.ref.cp, b.ref.cp],
              ['Crude fibre, % DM', a.ref.fibre, b.ref.fibre],
              ['Gross energy, MJ/kg DM', a.ref.energy, b.ref.energy],
              ['Kg as fed for 100 kg DM', 100000 / a.dry, 100000 / b.dry],
            ].map(([k, x, y]) => (
              <tr key={k} className="border-b border-ink-100">
                <th scope="row" className="p-2">
                  {k}
                </th>
                {[x, y].map((v, i) => (
                  <td key={i} className="p-2">
                    {typeof v === 'number' ? fmt(v) : 'No data'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <section className="space-y-3 rounded-xl bg-parchment-50 p-4 leading-7">
          <h2 className="font-serif text-xl font-bold">
            A break-even quote on dry weight
          </h2>
          <p>
            Suppose {a.name.toLowerCase()} costs 100 per delivered tonne. At the
            same cost per kg of dry matter, {b.name.toLowerCase()} would cost{' '}
            <b>{fmt(ratio * 100)}</b> per tonne in that currency. Multiply your
            actual first quote by {fmt(b.dry)} ÷ {fmt(a.dry)}. Freight is
            included in both prices and losses are excluded.
          </p>
          <p>{s.check}</p>
          <Link className={link} href="/my-agricultureid#feed-cost-calculator">
            Check your own quote →
          </Link>
        </section>
        <h2 className="font-serif text-xl font-bold">Samples and sources</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {rows.map(({ feed: f, ref, name }) => (
            <section
              className="space-y-3 rounded-xl border border-forest-100 p-4 text-sm leading-6"
              key={f.node}
            >
              <h3 className="text-lg font-bold">
                <Link className={link} href={feedPath(f.crop)}>
                  {name}
                </Link>
              </h3>
              <a href={f.source} className={link}>
                Feedipedia · {ref.sample} ↗
              </a>
              <p>
                {f.role} {f.check}
              </p>
              <Link
                className={link}
                href={'/my-agricultureid?feed=' + f.node + '#feed-inventory'}
              >
                Add a lot →
              </Link>
            </section>
          ))}
        </div>
        <p className="text-sm leading-6">
          Reviewed {feedReviewed}. DM means dry matter. Multiply the delivered
          weight by the dry fraction and then by the protein fraction of DM to
          estimate crude protein. These averages describe separate samples.
          Gross energy includes energy an animal cannot use. Get a lot analysis
          and species-specific advice before changing a ration.
        </p>
        <aside className="rounded-xl bg-forest-50 p-4">
          <h2 className="mb-2 text-xs font-bold uppercase tracking-widest">
            Journal · Livestock
          </h2>
          <SiteLink href={journalPath(s.article)} className={link}>
            {feedArticles[s.article]} →
          </SiteLink>
        </aside>
        <nav className="flex flex-wrap gap-4">
          <Link className={link} href="/feed-crops">
            All feed crops
          </Link>
          <Link href="/compare#feed-comparisons" className={link}>
            More comparisons
          </Link>
          <Link className={link} href="/my-agricultureid#feed-mix">
            My Feed Mix
          </Link>
        </nav>
      </article>
    </Container>
  );
}
