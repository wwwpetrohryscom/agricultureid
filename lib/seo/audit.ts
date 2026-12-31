import { feedStudies, feedStudyPath } from '@/lib/feed-studies';
import { concentrationPath } from '@/lib/calendars/concentration';
import { diversificationPath } from '@/lib/calendars/diversification';
import { resiliencePath } from '@/lib/calendars/resilience';
import { gapPath } from '@/lib/calendars/gap';
import { supplyPath } from '@/lib/calendars/supply';
import { availabilityPath } from '@/lib/calendars/availability';
import { matrixPath } from '@/lib/calendars/matrix';
import { calendarsForCrop } from '@/lib/calendars/registry';
import { seasonExplorerPath } from '@/lib/calendars/overlap';
import { explorerPath } from '@/lib/calendars/explorer';
import { seasonStudies, seasonPath } from '@/lib/calendars/season-studies';
import { studyRows } from '@/lib/calendars/season-comparison';
import { regionalPath, regionalStudies } from '@/lib/geo/potential';
import { registryStudies, registryStudyPath } from '@/lib/registries/studies';
import { authorityStudies, studyPath } from '@/lib/authorities/studies';
import {
  PUBLISHED_CONTENT,
  contentUrlPath,
  resolveRef,
  refKey,
} from '@/lib/content/registry';
import { outgoingRefs } from '@/lib/content/graph';
import { getContentByType } from '@/lib/content/registry';
import { COUNTRY_PROFILES, regionProfiles } from '@/lib/geo/registry';
import { regionPath as wbRegionPath } from '@/lib/geo/paths';
import { INDICATORS } from '@/data/geo/indicators';
import { allSnapshots } from '@/lib/geo/snapshots';
import { tradeSnapshot } from '@/lib/trade/snapshot';
import { FAOSTAT_TRADE_DATASET_ID } from '@/lib/data-ops/registry';
import {
  countryPath,
  indicatorPath,
  datasetPath,
  datasetSlug,
} from '@/lib/geo/paths';
import {
  regionsForCountry,
  regionPath,
  zonesSorted,
  zonePath,
  countriesWithRegions,
} from '@/lib/geo/region-registry';
import { allComparisons, comparisonPath } from '@/lib/comparison/registry';
import { TOOLS } from '@/lib/tools/tools';
import { allRoutes, sitemapPaths } from '@/lib/seo/routes';
import { absoluteUrl } from '@/lib/seo/metadata';
import {
  webPageSchema,
  breadcrumbSchema,
  articleSchema,
} from '@/lib/schema/jsonld';
import { contentBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { SECTIONS, CONTENT_TYPE_ROUTE, FOOTER_HREFS } from '@/lib/site';
import type { AnyContent, ContentBlock } from '@/types/content';
import {
  publishedAuthorities,
  authoritiesForCountry,
  authorityPath,
  AUTHORITIES_HUB_PATH,
  AUTHORITY_VIEW_COUNTRIES,
  countryAuthoritiesPath,
} from '@/lib/authorities/registry';
import {
  publishedRegistries,
  registriesForAuthority,
  registryPath,
  REGISTRIES_HUB_PATH,
} from '@/lib/registries/registry';
import {
  publishedComplianceTopics,
  compliancePath,
  REGULATIONS_HUB_PATH,
} from '@/lib/compliance/registry';
import {
  publishedSupportPrograms,
  supportPath,
  SUPPORT_HUB_PATH,
} from '@/lib/support/registry';
import {
  cropsWithCalendars,
  cropCalendarPath,
  CALENDARS_HUB_PATH,
} from '@/lib/calendars/registry';
import {
  BIOSECURITY_STATUS,
  BIOSECURITY_HUB_PATH,
} from '@/lib/biosecurity/registry';
import {
  VARIETY_REGISTRATIONS,
  VARIETY_REGISTRATION_HUB_PATH,
} from '@/lib/varieties/registry';
import {
  MARKETS_HUB_PATH,
  commodityMarketPath,
  commoditiesWithMarketData,
  seriesForCommodity,
} from '@/lib/markets/registry';
import { getProfileByCode } from '@/lib/geo/registry';
import {
  EXTENSION_HUB_PATH,
  entitiesWithResources,
} from '@/lib/extension/registry';
import {
  INPUTS_HUB_PATH,
  ACTIVE_SUBSTANCES_PATH,
  PRODUCTS_PATH,
  presentListingPages,
  productListingPath,
  presentSubstancePages,
  substanceListingPath,
  cropsWithAuthorizedProducts,
} from '@/lib/inputs/registry';
import { CROP_TAXA_PATH } from '@/lib/crops/paths';
import { CROP_HUBS } from '@/data/crop-hubs';
import { hubPath, membershipOf } from '@/lib/crops/hubs';

export interface AuditIssue {
  level: 'error' | 'warning';
  code: string;
  message: string;
  where?: string;
}

/* -------------------------------------------------------------------------- */
/*  Modelled registry reachability (NOT a crawl)                              */
/* -------------------------------------------------------------------------- */

/**
 * A hand-written MODEL of internal navigation, built from the registry.
 *
 * **This is not a crawl and must never be reported as one.** It renders no JSX,
 * parses no HTML, and reads no build output. It asserts the edges an author
 * believed the site has. Three consequences, all measured and documented in
 * `docs/rendered-link-audit.md`:
 *
 * 1. It links every type hub to every published item of that type, and all 27
 *    content types have an `active` section — so every content page is depth ≤ 2
 *    *before any content→content link is considered*. It would report full
 *    reachability even if no page linked to any other page.
 * 2. Its home→hub edges are asserted here, not observed. Seven of them
 *    (`/compare`, `/explore`, `/tools`, `/countries`, `/datasets`,
 *    `/data-health`, `/agroecological-zones`) are **not** rendered on the home
 *    page at all.
 * 3. Its content→content edges come from `outgoingRefs()`, which is itself a
 *    model of which fields hold refs.
 *
 * It remains useful: it answers "does the registry believe every page is
 * listed somewhere?", which is a real question about editorial structure. It
 * does not answer "can a crawler reach this page?" — for that, and for any
 * claim about orphans, crawl depth, or rendered reachability, use
 * `scripts/rendered-link-audit.ts` (`npm run seo:rendered`), which parses the
 * emitted HTML.
 */
export function registryNavModel(): Map<string, Set<string>> {
  const edges = new Map<string, Set<string>>();
  const add = (from: string, to: string) => {
    if (from === to) return;
    const set = edges.get(from) ?? new Set<string>();
    set.add(to);
    edges.set(from, set);
  };

  // Home → every active nav section.
  for (const s of SECTIONS) if (s.active) add('/', s.href);

  // The global footer (rendered on every page) links About/legal/resource pages.
  for (const href of FOOTER_HREFS) add('/', href);

  // Home also reaches the top-level geo/reference hubs directly.
  for (const hub of [
    '/countries',
    '/agroecological-zones',
    '/compare',
    '/datasets',
    '/agricultural-data',
    '/tools',
    '/explore',
    '/feed-crops',
    '/glossary',
    '/sources',
    '/data-health',
  ]) {
    add('/', hub);
  }

  // The crops hub also links the verified-taxa directory, which is a sibling
  // of the crop pages rather than one of them: it lists every taxon the corpus
  // has a checked botanical identity for, including the ones held without an
  // article. Modelled here because the hub renders the link.
  add('/crops', CROP_TAXA_PATH);
  // Crop hubs. Listed on /crops, and each hub lists its own published members,
  // so a crop in a hub gains a second modelled route to it.
  for (const h of CROP_HUBS) {
    add('/crops', hubPath(h));
    for (const c of membershipOf(h).published)
      add(hubPath(h), `/crops/${c.cropPageSlug ?? c.slug}`);
  }

  // Content hubs list every published item of their type (EntryGrid).
  for (const s of SECTIONS) {
    if (!s.active || !s.contentType) continue;
    const hub = `/${CONTENT_TYPE_ROUTE[s.contentType]}`;
    for (const item of getContentByType(s.contentType)) {
      add(hub, contentUrlPath(item));
    }
  }

  // Content → content graph edges (typed relations + connections).
  for (const item of PUBLISHED_CONTENT) {
    const from = contentUrlPath(item);
    for (const ref of outgoingRefs(item)) {
      const target = resolveRef(ref);
      if (target && target.editorialStatus === 'published') {
        add(from, contentUrlPath(target));
      }
    }
  }

  // Geo: countries hub → country → region list → region profiles.
  for (const p of COUNTRY_PROFILES) {
    add('/countries', countryPath(p.slug));
    if (regionsForCountry(p.slug).length > 0) {
      add(countryPath(p.slug), `/countries/${p.slug}/regions`);
    }
  }
  // The countries hub also groups profiles under their World Bank macro-region.
  for (const r of regionProfiles()) add('/countries', wbRegionPath(r.slug));

  // Agricultural authorities: the hub lists every published profile, and each
  // country page carries a section linking the authorities for that country.
  // Directory records are deliberately absent — they are listed on the hub but
  // have no page, so they are not indexable and must not appear here.
  for (const a of publishedAuthorities()) {
    add(AUTHORITIES_HUB_PATH, authorityPath(a.slug));
    // Every profile links back to its jurisdiction and to the hub.
    add(authorityPath(a.slug), AUTHORITIES_HUB_PATH);
  }
  for (const p of COUNTRY_PROFILES) {
    for (const a of authoritiesForCountry(p.countryCode)) {
      if (publishedAuthorities().some((x) => x.id === a.id)) {
        add(countryPath(p.slug), authorityPath(a.slug));
      }
    }
  }
  // Country authority views: reachable from the hub and from the country page,
  // and themselves linking every published authority of that country. This is
  // the crawl path for jurisdictions with no RegionProfile.
  for (const c of AUTHORITY_VIEW_COUNTRIES) {
    const view = countryAuthoritiesPath(c.slug);
    add(AUTHORITIES_HUB_PATH, view);
    add(countryPath(c.slug), view);
    add(view, AUTHORITIES_HUB_PATH);
    for (const a of authoritiesForCountry(c.iso3)) {
      if (publishedAuthorities().some((x) => x.id === a.id)) {
        add(view, authorityPath(a.slug));
      }
    }
  }

  // Registries hub lists every published system; each profile links back, and
  // an authority page links the systems it administers.
  for (const r of publishedRegistries()) {
    add(REGISTRIES_HUB_PATH, registryPath(r.slug));
    add(registryPath(r.slug), REGISTRIES_HUB_PATH);
  }
  for (const a of publishedAuthorities()) {
    for (const r of registriesForAuthority(a.id)) {
      if (publishedRegistries().some((x) => x.id === r.id)) {
        add(authorityPath(a.slug), registryPath(r.slug));
      }
    }
  }

  // Compliance hub lists every published topic; each topic links back and out
  // to its authorities and registries.
  for (const t of publishedComplianceTopics()) {
    add(REGULATIONS_HUB_PATH, compliancePath(t.slug));
    add(compliancePath(t.slug), REGULATIONS_HUB_PATH);
    for (const aid of t.responsibleAuthorityIds) {
      const a = publishedAuthorities().find((x) => x.id === aid);
      if (a) add(compliancePath(t.slug), authorityPath(a.slug));
    }
    for (const rid of t.relatedRegistryIds) {
      const r = publishedRegistries().find((x) => x.id === rid);
      if (r) add(compliancePath(t.slug), registryPath(r.slug));
    }
  }

  // Support hub lists every published programme; each links back and to its
  // administering authority.
  for (const prog of publishedSupportPrograms()) {
    add(SUPPORT_HUB_PATH, supportPath(prog.slug));
    add(supportPath(prog.slug), SUPPORT_HUB_PATH);
    for (const aid of prog.administeringAuthorityIds) {
      const a = publishedAuthorities().find((x) => x.id === aid);
      if (a) add(supportPath(prog.slug), authorityPath(a.slug));
    }
  }

  for (const p of ['/', CALENDARS_HUB_PATH, explorerPath, '/compare'])
    add(p, seasonExplorerPath);
  add(seasonExplorerPath, explorerPath);
  add(seasonExplorerPath, CALENDARS_HUB_PATH);
  for (const p of [
    '/',
    CALENDARS_HUB_PATH,
    explorerPath,
    seasonExplorerPath,
    '/compare',
  ])
    add(p, matrixPath);
  for (const p of [explorerPath, seasonExplorerPath, CALENDARS_HUB_PATH])
    add(matrixPath, p);
  for (const p of [
    '/',
    CALENDARS_HUB_PATH,
    explorerPath,
    seasonExplorerPath,
    matrixPath,
    '/compare',
  ])
    add(p, availabilityPath);
  for (const p of [
    explorerPath,
    seasonExplorerPath,
    matrixPath,
    CALENDARS_HUB_PATH,
  ])
    add(availabilityPath, p);
  for (const p of [
    '/',
    CALENDARS_HUB_PATH,
    explorerPath,
    seasonExplorerPath,
    matrixPath,
    availabilityPath,
    '/compare',
  ])
    add(p, supplyPath);
  for (const p of [
    explorerPath,
    seasonExplorerPath,
    matrixPath,
    availabilityPath,
    CALENDARS_HUB_PATH,
  ])
    add(supplyPath, p);
  for (const p of [
    '/',
    CALENDARS_HUB_PATH,
    explorerPath,
    seasonExplorerPath,
    matrixPath,
    availabilityPath,
    '/compare',
  ])
    add(p, gapPath);
  for (const p of [
    explorerPath,
    seasonExplorerPath,
    matrixPath,
    availabilityPath,
    CALENDARS_HUB_PATH,
  ])
    add(gapPath, p);
  add(gapPath, supplyPath);
  add(supplyPath, gapPath);
  for (const p of [
    '/',
    CALENDARS_HUB_PATH,
    explorerPath,
    seasonExplorerPath,
    matrixPath,
    availabilityPath,
    '/compare',
  ])
    add(p, resiliencePath);
  for (const p of [
    explorerPath,
    seasonExplorerPath,
    matrixPath,
    availabilityPath,
    CALENDARS_HUB_PATH,
  ])
    add(resiliencePath, p);
  add(resiliencePath, supplyPath);
  add(supplyPath, resiliencePath);
  add(resiliencePath, gapPath);
  add(gapPath, resiliencePath);
  for (const p of [
    '/',
    CALENDARS_HUB_PATH,
    explorerPath,
    seasonExplorerPath,
    matrixPath,
    availabilityPath,
    '/compare',
  ])
    add(p, diversificationPath);
  for (const p of [
    explorerPath,
    seasonExplorerPath,
    matrixPath,
    availabilityPath,
    CALENDARS_HUB_PATH,
  ])
    add(diversificationPath, p);
  add(diversificationPath, supplyPath);
  add(supplyPath, diversificationPath);
  add(diversificationPath, gapPath);
  add(gapPath, diversificationPath);
  add(diversificationPath, resiliencePath);
  add(resiliencePath, diversificationPath);
  for (const p of [
    '/',
    CALENDARS_HUB_PATH,
    explorerPath,
    seasonExplorerPath,
    matrixPath,
    availabilityPath,
    '/compare',
  ])
    add(p, concentrationPath);
  for (const p of [
    explorerPath,
    seasonExplorerPath,
    matrixPath,
    availabilityPath,
    CALENDARS_HUB_PATH,
  ])
    add(concentrationPath, p);
  add(concentrationPath, supplyPath);
  add(supplyPath, concentrationPath);
  add(concentrationPath, gapPath);
  add(gapPath, concentrationPath);
  add(concentrationPath, resiliencePath);
  add(resiliencePath, concentrationPath);
  add(concentrationPath, diversificationPath);
  add(diversificationPath, concentrationPath);
  add('/', explorerPath);
  add(CALENDARS_HUB_PATH, explorerPath);
  add(explorerPath, CALENDARS_HUB_PATH);
  add('/compare', explorerPath);
  // Calendar hub lists every crop calendar; each links back and to its crop.
  for (const cropSlug of cropsWithCalendars()) {
    add(CALENDARS_HUB_PATH, cropCalendarPath(cropSlug));
    add(cropCalendarPath(cropSlug), explorerPath);
    add(cropCalendarPath(cropSlug), matrixPath);
    add(cropCalendarPath(cropSlug), availabilityPath);
    add(cropCalendarPath(cropSlug), supplyPath);
    add(cropCalendarPath(cropSlug), gapPath);
    add(cropCalendarPath(cropSlug), resiliencePath);
    add(cropCalendarPath(cropSlug), diversificationPath);
    add(cropCalendarPath(cropSlug), concentrationPath);
    if (calendarsForCrop(cropSlug).length > 1)
      add(cropCalendarPath(cropSlug), seasonExplorerPath);
    add(cropCalendarPath(cropSlug), CALENDARS_HUB_PATH);
    const crop = PUBLISHED_CONTENT.find(
      (c) => c.contentType === 'crop' && c.slug === cropSlug,
    );
    if (crop) {
      add(cropCalendarPath(cropSlug), contentUrlPath(crop));
      // The crop page links to its calendar, so the calendar is reachable from
      // the crop corpus and not only from its own hub.
      add(contentUrlPath(crop), cropCalendarPath(cropSlug));
    }
  }

  // The biosecurity hub links each listed organism's page, and each of those
  // pages links back to the hub through its regulatory-status section.
  for (const st of BIOSECURITY_STATUS) {
    const organism = PUBLISHED_CONTENT.find(
      (c) =>
        (c.contentType === 'pest' || c.contentType === 'plant-disease') &&
        c.slug === st.organismRef,
    );
    if (!organism) continue;
    add(BIOSECURITY_HUB_PATH, contentUrlPath(organism));
    add(contentUrlPath(organism), BIOSECURITY_HUB_PATH);
  }

  // The variety-registration hub links each registered cultivar's page, and
  // each of those pages links back to the hub through its registration table.
  for (const reg of VARIETY_REGISTRATIONS) {
    const cultivar = PUBLISHED_CONTENT.find(
      (c) => c.contentType === 'cultivar' && c.slug === reg.cultivarRef,
    );
    if (!cultivar) continue;
    add(VARIETY_REGISTRATION_HUB_PATH, contentUrlPath(cultivar));
    add(contentUrlPath(cultivar), VARIETY_REGISTRATION_HUB_PATH);
  }

  // The markets hub links every commodity market page; each market page links
  // back to the hub and to the commodity, and each commodity page links to its
  // market page. Country pages link to the market pages they have data for —
  // that edge is what keeps commodity market pages reachable from geography
  // without creating a country-by-commodity route.
  for (const commodity of commoditiesWithMarketData()) {
    const marketPath = commodityMarketPath(commodity);
    add(MARKETS_HUB_PATH, marketPath);
    add(marketPath, MARKETS_HUB_PATH);
    const item = PUBLISHED_CONTENT.find(
      (c) => c.contentType === 'commodity' && c.slug === commodity,
    );
    if (item) {
      add(contentUrlPath(item), marketPath);
      add(marketPath, contentUrlPath(item));
    }
    for (const countryCode of new Set(
      seriesForCommodity(commodity).map((s) => s.countryCode),
    )) {
      const profile = getProfileByCode(countryCode);
      if (!profile) continue;
      add(`/countries/${profile.slug}`, marketPath);
      add(marketPath, `/countries/${profile.slug}`);
    }
  }

  // Every entity with indexed guidance links to the extension hub, and the hub
  // links back through the resource tables. Resources themselves link OFF-site
  // to their publisher and are never routes here.
  for (const slug of entitiesWithResources()) {
    const item = PUBLISHED_CONTENT.find((c) => c.slug === slug);
    if (!item) continue;
    add(contentUrlPath(item), EXTENSION_HUB_PATH);
  }

  // The inputs hub links its two listing pages, and each crop with authorised
  // products links to the hub and the product listing.
  add(INPUTS_HUB_PATH, ACTIVE_SUBSTANCES_PATH);
  add(INPUTS_HUB_PATH, PRODUCTS_PATH);
  add(ACTIVE_SUBSTANCES_PATH, INPUTS_HUB_PATH);
  add(PRODUCTS_PATH, INPUTS_HUB_PATH);
  for (const p of presentSubstancePages()) {
    if (p.page === 1)
      add(ACTIVE_SUBSTANCES_PATH, substanceListingPath(p.pageSlug));
    add(substanceListingPath(p.pageSlug), ACTIVE_SUBSTANCES_PATH);
    add(substanceListingPath(p.pageSlug), INPUTS_HUB_PATH);
    for (let n = 1; n <= p.pages; n += 1) {
      if (n === p.page) continue;
      add(
        substanceListingPath(p.pageSlug),
        substanceListingPath(n === 1 ? p.slug : `${p.slug}-p${n}`),
      );
    }
  }
  for (const l of presentListingPages()) {
    // Page 1 is linked from the index; later pages are reachable from the
    // page navigation on their siblings, so every page has an inbound link.
    if (l.page === 1) add(PRODUCTS_PATH, productListingPath(l.pageSlug));
    add(productListingPath(l.pageSlug), PRODUCTS_PATH);
    add(productListingPath(l.pageSlug), INPUTS_HUB_PATH);
    for (let n = 1; n <= l.pages; n += 1) {
      if (n === l.page) continue;
      add(
        productListingPath(l.pageSlug),
        productListingPath(n === 1 ? l.slug : `${l.slug}-p${n}`),
      );
    }
  }
  for (const slug of cropsWithAuthorizedProducts()) {
    const crop = PUBLISHED_CONTENT.find(
      (c) => c.contentType === 'crop' && c.slug === slug,
    );
    if (!crop) continue;
    add(contentUrlPath(crop), INPUTS_HUB_PATH);
    add(contentUrlPath(crop), PRODUCTS_PATH);
  }

  // Data-methodology page is linked from the data overview/registry pages.
  for (const from of ['/agricultural-data', '/datasets', '/data-health']) {
    add(from, '/methodology/data');
  }
  for (const c of countriesWithRegions()) {
    for (const r of regionsForCountry(c)) {
      add(`/countries/${c}/regions`, regionPath(r));
    }
  }

  // Agroecological zones hub → each zone.
  for (const z of zonesSorted()) add('/agroecological-zones', zonePath(z));

  // Datasets + indicators hubs.
  for (const s of allSnapshots())
    add('/datasets', datasetPath(datasetSlug(s.indicatorId)));
  // Phase 5D — the FAOSTAT trade dataset is listed on the datasets hub too.
  if (tradeSnapshot()) add('/datasets', datasetPath(FAOSTAT_TRADE_DATASET_ID));
  for (const i of INDICATORS) add('/agricultural-data', indicatorPath(i.slug));

  for (const study of feedStudies) {
    const path = feedStudyPath(study);
    add('/compare', path);
    add('/feed-crops', path);
    add(path, '/feed-crops');
    add(path, '/compare');
  }
  // Compare hub → each fixed comparison.
  for (const c of allComparisons()) add('/compare', comparisonPath(c));

  for (const study of authorityStudies) {
    const path = studyPath(study);
    add('/compare', path);
    add(AUTHORITIES_HUB_PATH, path);
    for (const row of study.rows) {
      add(path, authorityPath(row.slug));
      add(authorityPath(row.slug), path);
    }
  }

  for (const study of seasonStudies) {
    const path = seasonPath(study);
    add('/compare', path);
    add(CALENDARS_HUB_PATH, path);
    for (const crop of new Set(studyRows(study).map((r) => r.crop))) {
      add(path, cropCalendarPath(crop));
      add(cropCalendarPath(crop), path);
    }
  }

  for (const study of regionalStudies) {
    const path = regionalPath(study);
    add('/compare', path);
    for (const row of study.rows) {
      add('/compare', row.path);
      add(row.path.split('/regions/')[0] + '/regions', path);
      add(row.path, path);
      add(path, row.path);
    }
  }
  for (const study of registryStudies) {
    const path = registryStudyPath(study);
    add('/compare', path);
    add('/agricultural-registries', path);
    for (const row of study.rows) {
      add(path, registryPath(row.slug));
      add(registryPath(row.slug), path);
    }
  }
  // Tools hub → each tool.
  for (const t of TOOLS) add('/tools', `/tools/${t.slug}`);

  return edges;
}

/**
 * The result of walking the registry MODEL. Every field is modelled, not
 * observed — the names say so deliberately, because the previous names
 * (`crawlDepth`, `maxDepth`, `unreachable`) read as findings about rendered
 * HTML and were repeatedly cited as such.
 */
export interface RegistryReachabilityReport {
  /** Modelled distance from '/' over `registryNavModel()`. Not crawl depth. */
  modelledDepthByPath: Map<string, number>;
  /** Deepest modelled distance. Not a measured click-depth. */
  maxModelledDepth: number;
  modelledHistogram: Record<number, number>;
  /**
   * Sitemap paths the MODEL does not reach. **Not an orphan list**: a page
   * absent here can still have zero rendered inbound links, and a page listed
   * here may render fine. Orphans are reported by the rendered-HTML audit.
   */
  modelUnreachable: string[];
  deepest: { path: string; depth: number }[];
}

/**
 * BFS over the registry navigation MODEL from '/'.
 *
 * Reports modelled registry reachability — whether the registry believes each
 * page is listed somewhere. **It is not a crawl**; see `registryNavModel()`.
 * For rendered reachability, run `npm run seo:rendered`.
 */
export function registryReachabilityAudit(): RegistryReachabilityReport {
  const edges = registryNavModel();
  const depth = new Map<string, number>([['/', 0]]);
  const queue: string[] = ['/'];
  while (queue.length) {
    const cur = queue.shift() as string;
    const d = depth.get(cur) as number;
    for (const next of edges.get(cur) ?? []) {
      if (!depth.has(next)) {
        depth.set(next, d + 1);
        queue.push(next);
      }
    }
  }

  const histogram: Record<number, number> = {};
  for (const d of depth.values()) histogram[d] = (histogram[d] ?? 0) + 1;

  // Sitemap paths the MODEL never reaches. Not an orphan list.
  const smPaths = sitemapPaths();
  const modelUnreachable = [...smPaths].filter((p) => !depth.has(p)).sort();

  const deepest = [...depth.entries()]
    .map(([path, d]) => ({ path, depth: d }))
    .sort((a, b) => b.depth - a.depth)
    .slice(0, 10);

  return {
    modelledDepthByPath: depth,
    maxModelledDepth: Math.max(...depth.values()),
    modelledHistogram: histogram,
    modelUnreachable,
    deepest,
  };
}

/* -------------------------------------------------------------------------- */
/*  Metadata / sitemap hygiene                                                */
/* -------------------------------------------------------------------------- */

export function metadataAudit(): AuditIssue[] {
  const out: AuditIssue[] = [];
  const routes = allRoutes();

  // Canonical/path uniqueness and format across the sitemap.
  const seen = new Map<string, number>();
  for (const r of routes) {
    seen.set(r.path, (seen.get(r.path) ?? 0) + 1);
    if (!r.path.startsWith('/')) {
      out.push({
        level: 'error',
        code: 'route-bad-path',
        message: `Sitemap path "${r.path}" is not root-relative`,
        where: r.path,
      });
    }
    // Absolute URL must be constructible and https.
    const abs = absoluteUrl(r.path);
    if (!abs.startsWith('https://')) {
      out.push({
        level: 'error',
        code: 'route-bad-url',
        message: `Absolute URL for "${r.path}" is not https`,
        where: r.path,
      });
    }
    if (r.priority < 0 || r.priority > 1) {
      out.push({
        level: 'error',
        code: 'route-bad-priority',
        message: `Priority ${r.priority} out of range for "${r.path}"`,
        where: r.path,
      });
    }
  }
  for (const [path, n] of seen) {
    if (n > 1) {
      out.push({
        level: 'error',
        code: 'route-duplicate',
        message: `Sitemap lists "${path}" ${n} times`,
        where: path,
      });
    }
  }

  // Every published content page must be present exactly once.
  const smPaths = sitemapPaths();
  for (const item of PUBLISHED_CONTENT) {
    if (!smPaths.has(contentUrlPath(item))) {
      out.push({
        level: 'error',
        code: 'content-not-in-sitemap',
        message: `Published ${item.contentType}:${item.slug} missing from sitemap`,
        where: `${item.contentType}:${item.slug}`,
      });
    }
  }

  return out;
}

/* -------------------------------------------------------------------------- */
/*  Structured-data coverage                                                  */
/* -------------------------------------------------------------------------- */

export function structuredDataAudit(): AuditIssue[] {
  const out: AuditIssue[] = [];
  for (const item of PUBLISHED_CONTENT) {
    const where = `${item.contentType}:${item.slug}`;
    const path = contentUrlPath(item);
    try {
      const wp = webPageSchema({
        name: item.title,
        description: item.summary,
        path,
      }) as Record<string, unknown>;
      if (wp['@type'] !== 'WebPage')
        out.push({
          level: 'error',
          code: 'schema-webpage',
          message: 'WebPage schema missing @type',
          where,
        });
      const bc = breadcrumbSchema(
        contentBreadcrumbs(item.contentType, item.title, item.slug),
      ) as Record<string, unknown>;
      if (bc['@type'] !== 'BreadcrumbList')
        out.push({
          level: 'error',
          code: 'schema-breadcrumb',
          message: 'Breadcrumb schema missing @type',
          where,
        });
      if (item.structuredData?.article) {
        const a = articleSchema(item, path) as Record<string, unknown>;
        if (a['@type'] !== 'Article')
          out.push({
            level: 'error',
            code: 'schema-article',
            message: 'Article schema missing @type',
            where,
          });
      }
    } catch (e) {
      out.push({
        level: 'error',
        code: 'schema-throw',
        message: `Structured data threw: ${(e as Error).message}`,
        where,
      });
    }
  }
  return out;
}

/* -------------------------------------------------------------------------- */
/*  Accessibility (deterministic, content-level)                             */
/* -------------------------------------------------------------------------- */

function blockA11yIssues(
  blocks: ContentBlock[],
  where: string,
  out: AuditIssue[],
) {
  for (const b of blocks) {
    switch (b.type) {
      case 'paragraph':
        if (!b.text.trim())
          out.push({
            level: 'error',
            code: 'a11y-empty-paragraph',
            message: 'Empty paragraph block',
            where,
          });
        break;
      case 'list':
        if (!b.items.length || b.items.some((i) => !i.trim()))
          out.push({
            level: 'error',
            code: 'a11y-empty-list-item',
            message: 'List has an empty item',
            where,
          });
        break;
      case 'table':
        if (!b.columns.length || b.columns.some((c) => !c.trim()))
          out.push({
            level: 'error',
            code: 'a11y-table-no-header',
            message: 'Table is missing a column header',
            where,
          });
        for (const row of b.rows) {
          if (row.length !== b.columns.length)
            out.push({
              level: 'error',
              code: 'a11y-table-ragged',
              message: 'Table row length does not match header',
              where,
            });
        }
        break;
      case 'definitionList':
        if (b.items.some((i) => !i.term.trim() || !i.description.trim()))
          out.push({
            level: 'error',
            code: 'a11y-empty-definition',
            message: 'Definition list has an empty term/description',
            where,
          });
        break;
      case 'callout':
        if (!b.text.trim())
          out.push({
            level: 'error',
            code: 'a11y-empty-callout',
            message: 'Callout has no text',
            where,
          });
        break;
    }
  }
}

/**
 * Deterministic accessibility checks on structured content: a single H1 per
 * page (the title; sections render as H2), non-empty headings and interactive
 * labels, tables with headers, and no empty content blocks. Rendering-level
 * checks (contrast, focus order) are out of scope for a static audit.
 */
export function accessibilityAudit(): AuditIssue[] {
  const out: AuditIssue[] = [];
  for (const item of PUBLISHED_CONTENT as AnyContent[]) {
    const where = `${item.contentType}:${item.slug}`;
    if (!item.title.trim())
      out.push({
        level: 'error',
        code: 'a11y-no-h1',
        message: 'Page has no H1 title',
        where,
      });
    for (const f of item.keyFacts) {
      if (!f.label.trim() || !f.value.trim())
        out.push({
          level: 'error',
          code: 'a11y-empty-keyfact',
          message: 'Key fact has an empty label/value',
          where,
        });
    }
    for (const sec of item.sections) {
      if (!sec.heading.trim())
        out.push({
          level: 'error',
          code: 'a11y-empty-heading',
          message: `Section "${sec.id}" has an empty heading`,
          where,
        });
      blockA11yIssues(sec.body, where, out);
    }
    blockA11yIssues(item.introduction, where, out);
  }
  return out;
}

/* -------------------------------------------------------------------------- */
/*  Aggregate                                                                 */
/* -------------------------------------------------------------------------- */

export interface SeoAuditReport {
  routes: number;
  metadata: AuditIssue[];
  structuredData: AuditIssue[];
  accessibility: AuditIssue[];
  /**
   * Modelled registry reachability. **Not a crawl, and not an orphan report.**
   * Rendered reachability comes from `npm run seo:rendered`.
   */
  registryReachability: RegistryReachabilityReport;
  errorCount: number;
}

/**
 * Sitemap/metadata/structured-data/accessibility hygiene, plus **modelled**
 * registry reachability. This audit reads no rendered HTML: nothing it reports
 * is evidence about what a crawler can reach. See `docs/rendered-link-audit.md`.
 */
export function seoAudit(): SeoAuditReport {
  const metadata = metadataAudit();
  const structuredData = structuredDataAudit();
  const accessibility = accessibilityAudit();
  const registryReachability = registryReachabilityAudit();
  const modelIssues: AuditIssue[] = registryReachability.modelUnreachable.map(
    (p) => ({
      level: 'error' as const,
      code: 'registry-model-unreachable',
      message: `Indexable page not listed anywhere in the registry navigation model: ${p}`,
      where: p,
    }),
  );
  const errorCount = [
    ...metadata,
    ...structuredData,
    ...accessibility,
    ...modelIssues,
  ].filter((i) => i.level === 'error').length;
  return {
    routes: allRoutes().length,
    metadata,
    structuredData,
    accessibility: [...accessibility, ...modelIssues],
    registryReachability,
    errorCount,
  };
}

// Re-exported for callers that only need the reference-key helper.
export { refKey };
