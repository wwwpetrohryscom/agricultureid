import { SOURCES } from '@/data/sources';
import type { EvidenceTier, UrlSpecificity } from '@/types/sources';

/**
 * Evidence hierarchy and URL-specificity classification for every registry
 * source. Kept here as an explicit, auditable single source of truth (see
 * docs/evidence-hierarchy.md and docs/source-health.md).
 *
 * Tier 1 — national authorities, intergovernmental agencies, official
 *          registries, peer-reviewed literature, recognized research institutes.
 * Tier 2 — university extension publications, technical manuals, professional
 *          reference databases.
 * Tier 3 — reputable secondary references (general context only). Must not be
 *          the sole support for safety-critical, regulatory, quantitative, or
 *          treatment claims.
 */
export const EVIDENCE_TIER: Record<string, EvidenceTier> = {
  'essex-wheat-panel': 2,
  'akure-cassava-2020': 1,
  'rice-parent-panicles': 1,
  'sorghum-post-flowering-field': 1,
  'texas-sorghum-parents': 1,
  'cornell-open-corn': 2,
  'ndsu-irrigated-beans-2012': 2,
  'cotton-fibre-2008': 1,
  'uc-grape-fruiting': 2,
  'usda-thomcord-parents': 1,
  'adga-dhir-2025': 1,
  'browning-goat-does': 1,
  'marc-calf-2002': 2,
  'usmarc-lamb-2': 1,
  'msu-pigs-e3108': 2,
  'british-wool-breeds': 2,
  'tlc-plymouth-rock': 2,
  'tlc-new-hampshire': 2,
  'tlc-sussex': 2,
  'cornell-small-grains': 2,
  'osu-cover-grasses': 2,
  'cdcb-lactation-2020': 1,
  'wdi-ag-con-fert-zs': 1,
  'wdi-ag-lnd-agri-k2': 1,
  'wdi-ag-lnd-agri-zs': 1,
  'wdi-ag-lnd-arbl-ha-pc': 1,
  'wdi-ag-lnd-arbl-zs': 1,
  'wdi-ag-lnd-frst-zs': 1,
  'wdi-ag-lnd-irig-ag-zs': 1,
  'wdi-ag-lnd-prcp-mm': 1,
  'wdi-ag-prd-crop-xd': 1,
  'wdi-ag-prd-food-xd': 1,
  'wdi-ag-prd-lvsk-xd': 1,
  'wdi-nv-agr-totl-zs': 1,
  'wdi-sl-agr-empl-zs': 1,
  'wdi-sp-rur-totl-zs': 1,
  'wdi-cereal-yield': 1,
  'faostat-qcl': 1,
  'fao-water-needs': 1,
  'fao-pulses-dry': 1,
  'fao-root-loss': 1,
  'fao-primary-crops': 1,
  'fao-oil-crops': 1,
  'fao-sugar-crops': 1,
  'wdi-cereal-production': 1,
  'fao-drying-principles': 1,
  'manitoba-seeding-population': 1,
  'usda-progress-1524': 1,
  'usda-progress-2324': 1,
  'usda-progress-3824': 1,
  'usda-progress-1824': 1,
  'usda-progress-4124': 1,
  'usda-progress-4224': 1,
  'usda-progress-2625': 1,
  'isu-stand-counts': 2,
  'nist-acre': 1,
  'usda-usual-planting-dates-pdf': 1,
  'fao-rice-grain-forms': 1,
  'fao-water-depth': 1,
  'fao-pump-flow': 1,
  'fao-grain-drying': 1,
  'fao-harvested-yield': 1,
  'purdue-water-shrink': 2,
  'nc-state-planting': 2,
  fao: 1,
  faostat: 1,
  'fao-land-water': 1,
  'fao-soils': 1,
  'fao-dad-is': 1,
  usda: 1,
  'usda-ars': 1,
  'usda-nrcs': 1,
  'usda-nass': 1,
  'usda-ers': 1,
  'usda-plants': 1,
  'usda-aphis': 1,
  'usda-fas': 1,
  'ec-agri': 1,
  efsa: 1,
  eppo: 1,
  'eppo-gd': 1,
  woah: 1,
  'us-epa': 1,
  wmo: 1,
  noaa: 1,
  'nap-nrc': 1, // peer-reviewed consensus (National Academies)
  cimmyt: 1, // research institute
  irri: 1,
  cip: 1,
  cgiar: 1,
  isric: 1,
  // Cultivar & breed registries (Phase 3A)
  upov: 1, // intergovernmental official variety-protection registry
  cpvo: 1, // EU official plant-variety-rights registry
  'usda-grin': 1, // USDA ARS germplasm registry
  'ec-plant-variety': 1, // official EU variety catalogue
  iita: 1, // CGIAR research institute
  icar: 1, // national agricultural research institute
  embrapa: 1, // national agricultural research institute
  worldbank: 1, // intergovernmental official statistics
  'worldbank-wdi': 1, // WDI database
  // Tier 2 — extension services and professional reference databases
  cabi: 2,
  'livestock-conservancy': 2, // reputable conservation NGO registry (context)
  'uc-ipm': 2,
  'umn-extension': 2,
  'psu-extension': 2,
  'cornell-cals': 2,
  'iastate-extension': 2,
  ahdb: 2,
  'ncbi-taxonomy': 2,
  gbif: 2,
  // Phase 5D — trade, logistics, standards, and market bodies.
  //
  // Tier 1: intergovernmental agencies, treaty bodies, and official statistics.
  wto: 1, // treaty body (SPS/TBT/Agreement on Agriculture)
  wco: 1, // intergovernmental; owns the Harmonized System
  codex: 1, // joint FAO/WHO intergovernmental standards programme
  ippc: 1, // intergovernmental plant-health convention (ISPMs)
  'unece-standards': 1, // UN regional commission
  unctad: 1,
  itc: 1, // joint WTO/UN agency
  'un-comtrade': 1, // UN Statistics Division official trade statistics
  'oecd-agriculture': 1,
  imo: 1, // UN agency regulating maritime carriage
  'usda-ams': 1, // national authority
  igc: 1, // intergovernmental (Grains Trade Convention)
  ico: 1, // intergovernmental coffee body
  icco: 1, // intergovernmental cocoa body
  amis: 1, // G20/FAO-hosted inter-agency platform
  'faostat-trade': 1, // FAO official statistics (Detailed Trade Matrix)
  //
  // Tier 2: standards bodies and schemes that are NOT public authorities.
  // Each is authoritative about its OWN scheme — which is the only thing this
  // platform cites them for — but none is a government, treaty body, or
  // official registry, so Tier 1 would overstate them. Being a scheme owner is
  // not the same as being an authority.
  icc: 2, // private business organisation; owns the Incoterms® rules
  iso: 2, // federation of national standards bodies, non-governmental
  iata: 2, // airline industry association
  gs1: 2, // non-profit identification-standards body
  globalgap: 2, // private B2B farm-assurance scheme
  ifoam: 2, // NGO umbrella body for the organic movement
  fairtrade: 2, // NGO scheme owner
  iseal: 2, // NGO meta-standard body
  // Phase 5E — metrology. Unit conversion factors are legal definitions, not
  // measurements, so the defining authority is the right (and only) citation.
  nist: 1,
  // Agricultural-authorities cluster — official national government sources.
  defra: 1,
  'fr-agriculture-gouv': 1,
  'de-bmleh': 1,
  'es-mapa': 1,
  'it-masaf': 1,
  'pl-minrol': 1,
  'nl-lvvn': 1,
  // Wave 4A — additional US state authority sources.
  'us-nc-ncdas': 1,
  'us-pa-pda': 1,
  'us-co-cda': 1,
  'us-or-oda': 1,
  'us-az-azda': 1,
  // Wave 9 — biosecurity listing sources.
  'eu-pvp-national-lists': 1,
  'eu-pvp-cpvo-rights': 1,
  // Wave 12 — verified public extension publishers. Tier 2 by this repo's own
  // hierarchy: extension and knowledge-exchange publications, not authorities
  // or official registers, however public the publisher.
  'ext-osu-extension': 2,
  'ext-umd-extension': 2,
  'ext-psu-extension': 2,
  'ext-ncsu-extension': 2,
  'ext-ahdb': 2,
  'eppo-a1-list': 1,
  'eppo-a2-list': 1,
  // Wave 8 — crop calendar sources.
  'usda-usual-planting-dates': 1,
  // Wave 42 — the FAO crop calendar, validated by national authorities.
  'fao-crop-calendar': 1,
  // Wave 7 — support programmes and administering agencies.
  'gov-us-usda-nrcs': 1,
  'gov-us-usda-fsa': 1,
  'gov-us-usda-rma': 1,
  'prog-eu-cap-income-support': 1,
  'prog-eu-cap-rural-development': 1,
  'prog-us-nrcs-eqip': 1,
  'prog-us-nrcs-csp': 1,
  'prog-us-nrcs-acep': 1,
  'prog-us-nrcs-rcpp': 1,
  'prog-us-fsa-arc-plc': 1,
  'prog-us-rma-federal-crop-insurance': 1,
  // Wave 6 — legal instruments and competent-authority guidance.
  'law-eu-1107-2009': 1,
  'law-eu-2018-848': 1,
  'law-eu-2016-2031': 1,
  'gov-hse-pesticides': 1,
  'gov-epa-pesticide-registration': 1,
  'gov-aphis-plant-exports': 1,
  'gov-ec-plant-health': 1,
  // Wave 5 — official agricultural registries and databases.
  'reg-eu-pesticides-database': 1,
  'reg-eu-plant-variety-portal': 1,
  'reg-cpvo-variety-finder': 1,
  'reg-eurostat-agriculture': 1,
  // NOAA's own climate normals, published by the agency that computes them.
  // The two taxonomic authorities. Tier 1 because each is the primary
  // publisher of its own classification, not a report of somebody else's.
  'wfo-world-flora-online': 1,
  'powo-plants-of-the-world-online': 1,
  'reg-noaa-ncei-normals': 1,
  // The Drought Monitor is produced jointly by a federal agency, a federal
  // department and a university centre, and is the official weekly account of
  // drought in the United States — but it is an assessment, and the layer
  // built on it says so on every value rather than relying on the tier.
  'reg-usdm': 1,
  'reg-faostat-land-use': 1,
  'reg-eu-traces-nt': 1,
  'reg-eppo-global-database': 1,
  'reg-ippc-pest-reports': 1,
  'reg-woah-wahis': 1,
  'reg-faostat': 1,
  'reg-usda-nass-quickstats': 1,
  'reg-usda-ag-census': 1,
  'reg-usda-ers-data-products': 1,
  'reg-usda-organic-integrity': 1,
  'reg-epa-ppls': 1,
  'reg-usda-plants': 1,
  'reg-usda-grin-global': 1,
  'reg-usda-aphis-pcit': 1,
  'reg-hse-pesticides-register': 1,
  'reg-health-canada-pesticide-label-search': 1,
  'reg-cfia-variety-registration': 1,
  'reg-usda-nrcs-ssurgo': 1,
  'reg-au-bicon': 1,
  'gov-uk-plant-imports': 1,
  'gov-uk-plant-exports': 1,
  'reg-ca-airs': 1,
  'reg-us-pexd': 1,
  'reg-jp-plant-protection': 1,
  'reg-kr-apqa': 1,
  'reg-uk-seeds-gazette': 1,
  'reg-usda-pvpo': 1,
  'reg-ip-australia-pbr': 1,
  'reg-apvma-pubcris': 1,
  'reg-anses-ephy': 1,
  'reg-geves-catalogue-officiel': 1,
  'reg-bundessortenamt': 1,
  'reg-ctgb-toelatingen': 1,
  'reg-mapa-registro-fitosanitarios': 1,
  // Wave 4C — subnational authority sources.
  'us-al-agi': 1,
  'us-ct-doag': 1,
  'us-de-da': 1,
  'us-hi-hdoa': 1,
  'us-la-ldaf': 1,
  'us-me-dacf': 1,
  'us-ma-mdar': 1,
  'us-ms-mdac': 1,
  'us-nj-njda': 1,
  'us-ok-odaff': 1,
  'us-sc-scda': 1,
  'us-tn-tda': 1,
  'us-ut-udaf': 1,
  'us-vt-vaafm': 1,
  'us-wy-wda': 1,
  'ca-nl-fal': 1,
  'ca-ns-agri': 1,
  'ca-on-omafa': 1,
  // Wave 3 — subnational authority sources.
  'us-ca-cdfa': 1,
  'us-fl-fdacs': 1,
  'us-il-agr': 1,
  'us-in-isda': 1,
  'us-ia-idals': 1,
  'us-mn-mda': 1,
  'us-ne-nda': 1,
  'us-sd-danr': 1,
  'us-tx-tda': 1,
  'us-wa-wsda': 1,
  'us-wi-datcp': 1,
  'ca-ab-agi': 1,
  'ca-bc-agf': 1,
  'ca-mb-agr': 1,
  'ca-qc-mapaq': 1,
  'ca-sk-agr': 1,
  'au-nsw-dpird': 1,
  'au-qld-dpi': 1,
  'au-sa-pirsa': 1,
  'au-tas-nre': 1,
  'au-vic-agvic': 1,
  'au-wa-dpird': 1,
  // Wave 2 — national authority sources.
  'ua-minagro': 1,
  'sa-mewa': 1,
  'nz-mpi': 1,
  'ca-cfia': 1,
  'cz-mze': 1,
  'ar-agri': 1,
  'br-mapa': 1,
  'cl-minagri': 1,
  'co-minagri': 1,
  'pe-midagri': 1,
  'tr-tarim': 1,
  'ng-fmafs': 1,
  'pk-mnfsr': 1,
  'id-pertanian': 1,
  'et-moa': 1,
  'hu-am': 1,
  'jp-maff': 1,
  'cn-mara': 1,
  'ae-moccae': 1,
  // Tier 3 — general secondary references
  rhs: 3,
  britannica: 3,
  ifa: 3, // industry association
};

/**
 * Honest URL-specificity classification. Most registry entries deliberately
 * point at a durable organization or program landing page rather than a single
 * record; field-level provenance (`FieldCitation.locator`) is used to attach
 * specific locators to individual claims.
 */
export const URL_SPECIFICITY: Record<string, UrlSpecificity> = {
  'essex-wheat-panel': 'document',
  'akure-cassava-2020': 'document',
  'rice-parent-panicles': 'document',
  'sorghum-post-flowering-field': 'document',
  'texas-sorghum-parents': 'document',
  'cornell-open-corn': 'document',
  'ndsu-irrigated-beans-2012': 'document',
  'cotton-fibre-2008': 'document',
  'uc-grape-fruiting': 'document',
  'usda-thomcord-parents': 'document',
  'adga-dhir-2025': 'document',
  'browning-goat-does': 'document',
  'marc-calf-2002': 'document',
  'usmarc-lamb-2': 'document',
  'msu-pigs-e3108': 'document',
  'british-wool-breeds': 'document',
  'tlc-plymouth-rock': 'document',
  'tlc-new-hampshire': 'document',
  'tlc-sussex': 'document',
  'cornell-small-grains': 'document',
  'osu-cover-grasses': 'document',
  'cdcb-lactation-2020': 'document',
  'wdi-ag-con-fert-zs': 'document',
  'wdi-ag-lnd-agri-k2': 'document',
  'wdi-ag-lnd-agri-zs': 'document',
  'wdi-ag-lnd-arbl-ha-pc': 'document',
  'wdi-ag-lnd-arbl-zs': 'document',
  'wdi-ag-lnd-frst-zs': 'document',
  'wdi-ag-lnd-irig-ag-zs': 'document',
  'wdi-ag-lnd-prcp-mm': 'document',
  'wdi-ag-prd-crop-xd': 'document',
  'wdi-ag-prd-food-xd': 'document',
  'wdi-ag-prd-lvsk-xd': 'document',
  'wdi-nv-agr-totl-zs': 'document',
  'wdi-sl-agr-empl-zs': 'document',
  'wdi-sp-rur-totl-zs': 'document',
  'wdi-cereal-yield': 'document',
  'faostat-qcl': 'program',
  'fao-water-needs': 'document',
  'fao-pulses-dry': 'document',
  'fao-root-loss': 'document',
  'fao-primary-crops': 'document',
  'fao-oil-crops': 'document',
  'fao-sugar-crops': 'document',
  'wdi-cereal-production': 'document',
  'fao-drying-principles': 'document',
  'manitoba-seeding-population': 'document',
  'usda-progress-1524': 'document',
  'usda-progress-2324': 'document',
  'usda-progress-3824': 'document',
  'usda-progress-1824': 'document',
  'usda-progress-4124': 'document',
  'usda-progress-4224': 'document',
  'usda-progress-2625': 'document',
  'isu-stand-counts': 'document',
  'nist-acre': 'document',
  'usda-usual-planting-dates-pdf': 'document',
  'fao-rice-grain-forms': 'document',
  'fao-water-depth': 'document',
  'fao-pump-flow': 'document',
  'fao-grain-drying': 'document',
  'fao-harvested-yield': 'document',
  'purdue-water-shrink': 'document',
  'nc-state-planting': 'document',
  // Program / database landing pages (topic-specific entry points)
  faostat: 'program',
  'fao-land-water': 'program',
  'fao-soils': 'program',
  'fao-dad-is': 'record',
  'usda-plants': 'record',
  'eppo-gd': 'record',
  cabi: 'record',
  'ncbi-taxonomy': 'record',
  'us-epa': 'program',
  upov: 'program', // PLUTO database entry point
  cpvo: 'program',
  'usda-grin': 'program', // GRIN-Global search entry point
  'ec-plant-variety': 'program',
  'livestock-conservancy': 'organization',
  worldbank: 'program',
  'worldbank-wdi': 'record',
  // Phase 5D — most trade/standards bodies are cited at program level; the
  // catalogues and databases are entry points, not single records.
  wco: 'program',
  icc: 'program',
  codex: 'program',
  ippc: 'program',
  iso: 'program',
  'unece-standards': 'program',
  'un-comtrade': 'program',
  'faostat-trade': 'record',
  itc: 'program',
  gs1: 'program',
  globalgap: 'organization',
  fairtrade: 'program',
  amis: 'organization',
};

/** Tier for a source id (defaults to 3 = weakest if unclassified). */
export function evidenceTier(sourceId: string): EvidenceTier {
  return EVIDENCE_TIER[sourceId] ?? 3;
}

/** URL specificity for a source id (defaults to organization homepage). */
export function urlSpecificity(sourceId: string): UrlSpecificity {
  return URL_SPECIFICITY[sourceId] ?? 'organization';
}

/**
 * Tier-3 sources may not be the sole evidence for safety-critical, regulatory,
 * quantitative, or treatment claims. Returns the best (lowest) tier among a set
 * of source ids.
 */
export function bestTier(sourceIds: string[]): EvidenceTier {
  return sourceIds.reduce<EvidenceTier>(
    (best, id) => (evidenceTier(id) < best ? evidenceTier(id) : best),
    3,
  );
}

/** Every registry id has an explicit tier classification. */
export function unclassifiedSources(): string[] {
  return SOURCES.filter((s) => !(s.id in EVIDENCE_TIER)).map((s) => s.id);
}
