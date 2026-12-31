import { feedsFor } from '@/lib/feeds';
import { FeedLinks } from '@/components/feeds/FeedLinks';
import Link from 'next/link';
import { calendarsForCrop, cropCalendarPath } from '@/lib/calendars/registry';
import { ResearchLinks } from '@/components/navigation/ResearchLinks';
import { CultivarReading } from './CultivarReading';
import { BreedReading } from './BreedReading';
import { RelatedComparisons } from '@/components/comparison/RelatedComparisons';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { ArticleFigure } from '@/components/content/ArticleFigure';
import { ContentBlocks } from '@/components/content/ContentBlocks';
import { KeyFacts } from '@/components/content/KeyFacts';
import { ParentSubEntities } from '@/components/content/ParentSubEntities';
import {
  HarvestedCommodities,
  CommodityPathways,
} from '@/components/commodity/CommodityPanels';
import { TradePanels } from '@/components/trade/TradePanels';
import { RelatedContent } from '@/components/content/RelatedContent';
import { RelationPanels } from '@/components/graph/RelationPanels';
import { SubEntityPanel } from '@/components/content/SubEntityPanel';
import { SourceList } from '@/components/content/SourceList';
import {
  TableOfContents,
  SectionMenu,
} from '@/components/content/TableOfContents';
import { Badge } from '@/components/ui/Badge';
import { Container } from '@/components/ui/Container';
import { JsonLd } from '@/components/seo/JsonLd';
import { contentUrlPath } from '@/lib/content/registry';
import { articleSchema, webPageSchema } from '@/lib/schema/jsonld';
import { contentBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { CONTENT_TYPE_LABEL } from '@/lib/site';
import type { AnyContent } from '@/types/content';
import { CropCalendarLink } from '@/components/calendars/CropCalendarLink';
import { OrganismBiosecurityStatus } from '@/components/biosecurity/OrganismBiosecurityStatus';
import { CultivarRegistrations } from '@/components/varieties/CultivarRegistrations';
import { CommodityMarketLink } from '@/components/markets/CommodityMarketLink';
import { CropCostSummary } from '@/components/economics/CropCostSummary';
import { CropIdentityPanel } from '@/components/crops/CropIdentityPanel';
import {
  CropConceptScope,
  CropHomonymNote,
} from '@/components/crops/CropConceptScope';
import {
  CropMarketLink,
  RelatedCropList,
} from '@/components/crops/CropMarketLink';
import { CropHubLinks } from '@/components/crops/CropHubLinks';
import { CropEvidenceSummary } from '@/components/crops/CropEvidenceSummary';
import { CropMethodologyNote } from '@/components/crops/CropMethodologyNote';
import { identityForCrop } from '@/lib/crops/identity';
import { EntityExtensionResources } from '@/components/extension/EntityExtensionResources';
import { CropAuthorizedInputs } from '@/components/inputs/CropAuthorizedInputs';
import { RelatedTools } from '@/components/tools/RelatedTools';

/** Full rendering of a structured content page, shared by all content types. */
export function ContentArticle({ item }: { item: AnyContent }) {
  const path = contentUrlPath(item);
  const crumbs = contentBreadcrumbs(item.contentType, item.title, item.slug);

  const rows = feedsFor(item);
  const feedLabel =
    item.contentType === 'crop' || item.contentType === 'cultivar'
      ? 'Feed uses'
      : 'Feed crops';
  const extra = [
    ...(rows.length ? [{ id: 'feed-base', heading: feedLabel }] : []),
    { id: 'scope-and-limitations', heading: 'Scope & limitations' },
    { id: 'sources', heading: 'Sources' },
  ];
  const schema: Record<string, unknown>[] = [
    webPageSchema({ name: item.title, description: item.summary, path }),
  ];
  if (item.structuredData?.article) schema.push(articleSchema(item, path));

  return (
    <Container as="article" className="py-10 lg:py-12">
      <JsonLd data={schema} />
      <Breadcrumbs items={crumbs} />

      <header className="mt-6 border-b border-ink-100 pb-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-olive-700">
          {CONTENT_TYPE_LABEL[item.contentType]} · {item.category}
        </p>
        <h1 className="mt-2 max-w-4xl font-serif text-4xl font-bold tracking-tight text-forest-950 sm:text-5xl">
          {item.title}
        </h1>
        {item.scientificName && (
          <p className="mt-2 text-lg italic text-ink-500">
            {item.scientificName}
          </p>
        )}
        {item.alternativeNames && item.alternativeNames.length > 0 && (
          <p className="mt-1 text-sm text-ink-500">
            Also known as: {item.alternativeNames.join(', ')}
          </p>
        )}
        <p className="mt-4 max-w-3xl text-lg leading-8 text-ink-700">
          {item.summary}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-500">
          <Badge tone="forest">Dated reference</Badge>
          {item.reviewedAt && <span>Last reviewed: {item.reviewedAt}</span>}
          <span>Updated: {item.updatedAt}</span>
        </div>
        {item.contentType === 'crop' &&
          calendarsForCrop(item.slug).length > 0 && (
            <Link
              prefetch={false}
              href={cropCalendarPath(item.slug)}
              className="mt-4 inline-block rounded-lg bg-forest-50 px-4 py-3 text-sm font-semibold text-forest-900 hover:underline"
            >
              Planting &amp; harvest dates →
            </Link>
          )}
        {rows.length > 0 && (
          <a
            href="#feed-base"
            className="mt-4 inline-block rounded-lg bg-forest-50 px-4 py-3 text-sm font-semibold text-forest-900 hover:underline"
          >
            {feedLabel} ↓
          </a>
        )}
        <div className="lg:hidden">
          <SectionMenu items={[...item.sections, ...extra]} />
        </div>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_18rem]">
        <aside className="space-y-6 lg:sticky lg:top-20 lg:order-2 lg:max-h-[calc(100dvh-6rem)] lg:self-start lg:overflow-y-auto">
          <KeyFacts facts={item.keyFacts} />
          <div className="hidden lg:block">
            <TableOfContents sections={item.sections} extra={extra} />
          </div>
        </aside>

        <div className="min-w-0 lg:order-1">
          <ArticleFigure item={item} />
          {(item.contentType === 'cultivar' ||
            item.contentType === 'breed') && <SubEntityPanel item={item} />}
          <div className="prose-content mt-8 max-w-prose">
            <ContentBlocks blocks={item.introduction} />
          </div>

          {item.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="mt-10 scroll-mt-24"
              aria-labelledby={`${section.id}-heading`}
            >
              <h2
                id={`${section.id}-heading`}
                className="font-serif text-2xl font-bold text-ink-900"
              >
                {section.heading}
              </h2>
              <div className="max-w-prose">
                <ContentBlocks blocks={section.body} />
              </div>
            </section>
          ))}

          <FeedLinks item={item} rows={rows} />
          {/* Regulatory listings for pests and pathogens. Renders nothing
              when none is recorded — silence is not a claim of "unregulated". */}
          {(item.contentType === 'pest' ||
            item.contentType === 'plant-disease') && (
            <OrganismBiosecurityStatus organismRef={item.slug} />
          )}

          {/* Verified botanical identity, where the taxonomy has been checked
              against two authorities. Renders nothing otherwise — the backfill
              runs wave by wave and a gap is not a claim. */}
          {item.contentType === 'crop' && (
            <>
              <CropConceptScope slug={item.slug} />
              <CropIdentityPanel identity={identityForCrop(item.slug)} />
              <CropHomonymNote
                slug={item.slug}
                scientificName={
                  identityForCrop(item.slug)?.acceptedScientificName ?? ''
                }
              />
              <CropMarketLink slug={item.slug} />
              <CropEvidenceSummary slug={item.slug} />
              <CropMethodologyNote />
              <CropHubLinks slug={item.slug} />
              <RelatedCropList slug={item.slug} />
            </>
          )}

          {/* Crops with transcribed timing data link to their calendar; the
              component renders nothing for crops that have none. */}
          {item.contentType === 'crop' && (
            <CropCalendarLink cropSlug={item.slug} />
          )}

          {/* Cost-of-production figures, where a source publishes them for
              this crop. Renders nothing otherwise; costs only, never a
              margin. */}
          {item.contentType === 'crop' && (
            <CropCostSummary cropSlug={item.slug} />
          )}

          {/* Official register entries for a cultivar. Renders nothing when
              none is recorded — silence is not a claim of "unregistered". */}
          {item.contentType === 'cultivar' && (
            <CultivarRegistrations cultivarRef={item.slug} />
          )}

          {/* Market series for a commodity. Renders nothing for commodities
              with no ingested statistics. */}
          {item.contentType === 'commodity' && (
            <CommodityMarketLink commoditySlug={item.slug} />
          )}

          {/* Indexed extension guidance. Renders nothing when none is indexed;
              an empty list is not a claim that none exists. */}
          <EntityExtensionResources entitySlug={item.slug} />

          {/* Authorised input products naming this crop on an official
              register. A count and a link, never a product shortlist. */}
          {item.contentType === 'crop' && (
            <CropAuthorizedInputs cropSlug={item.slug} />
          )}

          {/* Tools declared relevant to this kind of entity. Links only —
              nothing is prefilled, so context cannot change the maths. */}
          <RelatedTools contentType={item.contentType} />
          {item.contentType === 'breed' && <BreedReading slug={item.slug} />}
          {item.contentType === 'cultivar' && (
            <CultivarReading crop={item.parentCrop.slug} current={item.slug} />
          )}
          <RelatedComparisons type={item.contentType} entityId={item.slug} />

          <RelationPanels item={item} />

          <ParentSubEntities item={item} />
          <HarvestedCommodities item={item} />
          {item.contentType === 'commodity' && (
            <CommodityPathways item={item} />
          )}
          <TradePanels item={item} />

          <section
            id="scope-and-limitations"
            className="mt-12 scroll-mt-24 rounded-card border border-clay-200 bg-[#FAFAF7] p-5"
            aria-labelledby="scope-heading"
          >
            <h2
              id="scope-heading"
              className="font-serif text-xl font-bold text-ink-900"
            >
              Scope &amp; limitations
            </h2>
            <p className="mt-2 text-sm leading-7 text-ink-700">
              <span className="font-semibold">Geographic scope:</span>{' '}
              {item.geographicScope}
            </p>
            {item.climateContext && (
              <p className="mt-1 text-sm leading-7 text-ink-700">
                <span className="font-semibold">Climate context:</span>{' '}
                {item.climateContext}
              </p>
            )}
            {item.limitations.length > 0 && (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-7 text-ink-700">
                {item.limitations.map((limitation, i) => (
                  <li key={i}>{limitation}</li>
                ))}
              </ul>
            )}
          </section>

          <SourceList references={item.sourceReferences} />
          <RelatedContent item={item} />
        </div>
      </div>
      <ResearchLinks path={path} />
    </Container>
  );
}
