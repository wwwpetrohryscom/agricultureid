import { publishedRegistryBySlug } from './registry';
export const REGISTRY_REVIEWED = '2026-12-23';
export const registryArticles = {
  'reading-pesticide-label-histories':
    'Which pesticide label did the supplier send?',
  'national-records-and-eu-catalogues':
    'How national records fit into EU agricultural databases',
  'identifiers-reports-and-events': 'How many records describe the same event?',
  'comparing-crop-area-and-output':
    'Why wheat yield changes when the area measure changes',
};
export const registryReading: Record<string, string> = {
  '/journal/climate/how-to-read-the-drought-monitor':
    'How to read the U.S. Drought Monitor',
  '/journal/crops/wheat-in-the-official-record': 'Wheat in the official record',
  '/journal/features/reading-a-pesticide-register':
    'Reading a pesticide register',
  '/journal/guides/verified-partial-and-not-yet-indexed':
    'How to interpret coverage labels',
  '/journal/inputs/a-product-name-is-not-an-authorisation':
    'Checking a product name',
  '/journal/markets/us-cost-of-production-forecasts-2026-2027':
    'US production cost forecasts',
  '/journal/news/drought-monitor-week-of-25-august-2026':
    'Drought on 25 August 2026',
  '/journal/regulations/bixlozone-approved-in-the-eu':
    'The EU decision on bixlozone',
  '/journal/research/a-variety-name-is-not-a-variety-identity':
    'Checking a variety’s identity',
};
export const registryGuidance = {
  epa: {
    title: 'How to search the Pesticide Product Label System',
    organization: 'US Environmental Protection Agency',
    url: 'https://www.epa.gov/pesticide-labels/pesticide-product-label-system-ppls-more-information',
    note: 'US product label documents and their history.',
  },
  ca: {
    title: 'Canadian pesticide label search options',
    organization: 'Health Canada',
    url: 'https://www.canada.ca/en/health-canada/services/consumer-product-safety/pesticides-pest-management/registrants-applicants/tools/pesticide-label-search.html',
    note: 'Canadian product information and matching label text.',
  },
  au: {
    title: 'Using PubCRIS',
    organization: 'Australian Pesticides and Veterinary Medicines Authority',
    url: 'https://www.apvma.gov.au/registrations-and-permits/search-registered-chemical-products-and-permits/using-pubcris',
    note: 'Australian product entry and approval or registration holder.',
  },
  uk: {
    title: 'Finding a pesticide product and authorisation notice',
    organization: 'Health and Safety Executive',
    url: 'https://www.hse.gov.uk/pesticides/databases/faq-on-information-on-pesticide-products.htm',
    note: 'UK product record with supporting authorisation notices.',
  },
  eup: {
    title: 'Scope of the EU Pesticides Database',
    organization: 'European Commission',
    url: 'https://food.ec.europa.eu/plants/pesticides/eu-pesticides-database_en',
    note: 'EU-level substance status and linked regulatory information.',
  },
  fr: {
    title: 'Searching E-Phy by product or AMM',
    organization: 'ANSES',
    url: 'https://ephy.anses.fr/conseils-ephy/quelques-conseils-de-recherche',
    note: 'French product matches and their displayed status.',
  },
  euv: {
    title: 'Agricultural and vegetable variety catalogues',
    organization: 'European Commission',
    url: 'https://food.ec.europa.eu/plants/plant-reproductive-material/plant-variety-catalogues-databases-information-systems_en',
    note: 'European catalogue information compiled from national listings.',
  },
  gev: {
    title: 'France’s official catalogue of cultivated varieties',
    organization: 'GEVES',
    url: 'https://www.geves.fr/catalogue/',
    note: 'National variety information and associated published orders.',
  },
  epp: {
    title: 'EPPO Global Database user guide',
    organization: 'European and Mediterranean Plant Protection Organization',
    url: 'https://gd.eppo.int/media/files/general_user-guide.pdf',
    note: 'Organism record with preferred name and taxonomic context.',
  },
  plant: {
    title: 'Guide to PLANTS symbols and records',
    organization: 'USDA Natural Resources Conservation Service',
    url: 'https://plants.usda.gov/assets/docs/PLANTS_Help_Document_2022.pdf',
    note: 'USDA plant record identified by a symbol.',
  },
  ippc: {
    title: 'National reporting obligations and pest reports',
    organization: 'International Plant Protection Convention',
    url: 'https://assets.ippc.int/static/media/files/publication/en/2023/09/7.7_NROs_Presentation_for_2023_IPPC_RW_V2023_06_09.pdf',
    note: 'Official national plant health report or update.',
  },
  wahis: {
    title: 'Animal health data collection and notifications',
    organization: 'World Organisation for Animal Health',
    url: 'https://www.woah.org/en/what-we-do/animal-health-and-welfare/disease-data-collection/',
    note: 'Animal health event notifications and follow-up documents.',
  },
  estat: {
    title: 'Crop production metadata and definitions',
    organization: 'Eurostat',
    url: 'https://ec.europa.eu/eurostat/cache/metadata/en/apro_cp_esms.htm',
    note: 'European crop statistics by product and measure.',
  },
  fao: {
    title: 'Crop production, yield and harvested area',
    organization: 'Food and Agriculture Organization of the United Nations',
    url: 'https://data.fao.org/catalog/iso/d24a448b-3b62-4c09-8c1d-4a39bb599876',
    note: 'International production, yield and area harvested series.',
  },
  nass: {
    title: 'Selecting Quick Stats data',
    organization: 'USDA National Agricultural Statistics Service',
    url: 'https://www.nass.usda.gov/Quick_Stats/',
    note: 'US agricultural observations at the selected geographic level.',
  },
};
type RegisterSide = {
  slug: string;
  label: string;
  query: string;
  scope: string;
  check: string;
  ref: keyof typeof registryGuidance;
};
export interface RegistryStudy {
  slug: string;
  title: string;
  question: string;
  answer: string;
  example: string;
  limit: string;
  rows: [RegisterSide, RegisterSide];
  journal: keyof typeof registryArticles;
  related: string[];
}
export const registryStudies: RegistryStudy[] = [
  {
    slug: 'pesticide-labels-us-canada',
    title: 'Pesticide label searches in the US and Canada',
    question:
      'How do you check a pesticide label on either side of the border?',
    answer:
      'US EPA PPLS includes historical label files. Health Canada combines product information filters with full-text label searches. Match the national record first.',
    example:
      'A buyer has two PDFs with a shared brand name. One is an older US file and the other is a Canadian label found by keyword. Record each jurisdiction and identifier before comparing dates. Keep the two records separate even if their descriptions agree.',
    limit:
      'A keyword match can occur inside the label of another product. A historical document cannot settle current status. Consult the responsible authority for a current decision.',
    journal: 'reading-pesticide-label-histories',
    rows: [
      {
        slug: 'epa-ppls',
        label: 'US EPA PPLS',
        query: 'EPA registration number or a distributor product number',
        scope: 'US product label documents and their history',
        check:
          'Record the number type and stamped date. Match the PDF to the intended product and period.',
        ref: 'epa',
      },
      {
        slug: 'health-canada-pesticide-label-search',
        label: 'Health Canada Label Search',
        query: 'Product information fields or text from a label',
        scope: 'Canadian product information and matching label text',
        check:
          'Check the registration status and expiry filters. Confirm what part of the text produced the match.',
        ref: 'ca',
      },
    ],
    related: [
      '/journal/features/reading-a-pesticide-register',
      '/journal/inputs/a-product-name-is-not-an-authorisation',
    ],
  },
  {
    slug: 'pubcris-hse-product-registers',
    title: 'Australia’s PubCRIS and the UK pesticides register',
    question: 'Which record connects a trade name to a regulatory decision?',
    answer:
      'Australia’s PubCRIS identifies registered products and holders. The UK HSE links a product’s MAPP number to its authorisation details.',
    example:
      'A distributor’s spreadsheet has one name and two different companies. Start with the displayed holder in PubCRIS. For the UK entry, retrieve the notice using the MAPP number. Add one row per jurisdiction and leave the distributor in a separate field.',
    limit:
      'A commercial relationship does not establish who holds a registration. Product scope, territory and the period covered by a notice all matter.',
    journal: 'reading-pesticide-label-histories',
    rows: [
      {
        slug: 'apvma-pubcris',
        label: 'APVMA PubCRIS',
        query: 'Product name and registration details',
        scope: 'Australian product entry and approval or registration holder',
        check:
          'Check the product type and holder. Record the entry date you observed and any limits shown.',
        ref: 'au',
      },
      {
        slug: 'hse-pesticides-register',
        label: 'UK HSE register',
        query: 'MAPP number from the UK product label',
        scope: 'UK product record with supporting authorisation notices',
        check:
          'Open the relevant notice. Match the product reference, geographic scope and dates.',
        ref: 'uk',
      },
    ],
    related: [
      '/journal/regulations/bixlozone-approved-in-the-eu',
      '/journal/research/a-variety-name-is-not-a-variety-identity',
    ],
  },
  {
    slug: 'eu-pesticides-france-ephy',
    title: 'EU Pesticides Database and France’s E-Phy',
    question: 'Does an EU active substance entry identify a French product?',
    answer:
      'The EU database describes active substances. France’s E-Phy can find a formulated product by name or marketing authorisation number (AMM).',
    example:
      'A supplier cites an EU substance page for a French brand. Record the substance and its reference. Ask for the French AMM number, open the matching product and confirm that the name is associated with that record.',
    limit:
      'One substance can occur in multiple products. A database summary alone cannot establish the permissions attached to a specific label.',
    journal: 'national-records-and-eu-catalogues',
    rows: [
      {
        slug: 'eu-pesticides-database',
        label: 'EU Pesticides Database',
        query: 'Substance name and active substance section',
        scope: 'EU-level substance status and linked regulatory information',
        check:
          'Identify the substance and the relevant decision. Keep residue information in its own field.',
        ref: 'eup',
      },
      {
        slug: 'anses-ephy',
        label: 'ANSES E-Phy',
        query: 'French product name, secondary name or AMM number',
        scope: 'French product matches and their displayed status',
        check:
          'Resolve alternate names to the reference product and inspect the specific record.',
        ref: 'fr',
      },
    ],
    related: ['/journal/guides/verified-partial-and-not-yet-indexed'],
  },
  {
    slug: 'eu-variety-portal-french-catalogue',
    title: 'EU Plant Variety Portal and the French catalogue',
    question: 'How do you trace a French variety into the European catalogues?',
    answer:
      'Start with the French variety and its official listing document through GEVES. Search the EU catalogue for the same species and denomination.',
    example:
      'A vegetable variety has the same short name as a cereal. Copy the species and full denomination from the French entry, then select the matching catalogue in the EU portal. Record the national listing date separately from the date you searched the EU record.',
    limit:
      'A catalogue match cannot prove seed lot identity or ownership of breeders’ rights. Coverage and document dates can differ.',
    journal: 'national-records-and-eu-catalogues',
    rows: [
      {
        slug: 'eu-plant-variety-portal',
        label: 'EU Plant Variety Portal',
        query: 'Species group and official variety denomination',
        scope: 'European catalogue information compiled from national listings',
        check:
          'Check the crop group and the reporting country. Keep the date of the catalogue consulted.',
        ref: 'euv',
      },
      {
        slug: 'geves-catalogue-officiel',
        label: 'French official catalogue',
        query: 'Species, denomination and French listing reference',
        scope: 'National variety information and associated published orders',
        check:
          'Find the relevant order and check what changed for the named variety.',
        ref: 'gev',
      },
    ],
    related: [
      '/journal/crops/wheat-in-the-official-record',
      '/journal/markets/us-cost-of-production-forecasts-2026-2027',
    ],
  },
  {
    slug: 'eppo-usda-plant-identifiers',
    title: 'EPPO codes and USDA PLANTS symbols',
    question: 'Can a plant symbol be matched to an EPPO code?',
    answer:
      'Use the scientific name and taxonomic rank to connect an EPPO record with a USDA PLANTS entry. Preserve both systems’ identifiers.',
    example:
      'A spreadsheet contains a genus-level name and a species symbol. A keyword search finds a plausible EPPO record. Verify the rank and accepted name in both systems before assigning a link. Flag a genus-to-species match for review.',
    limit:
      'A shared common name can refer to several taxa. An identifier match alone provides no evidence of local occurrence or regulatory status.',
    journal: 'identifiers-reports-and-events',
    rows: [
      {
        slug: 'eppo-global-database',
        label: 'EPPO Global Database',
        query: 'Scientific name, synonym or EPPO code',
        scope: 'Organism record with preferred name and taxonomic context',
        check:
          'Record the code and preferred name together. Retain the synonym used to locate the entry.',
        ref: 'epp',
      },
      {
        slug: 'usda-plants',
        label: 'USDA PLANTS',
        query: 'Plant symbol or scientific name',
        scope: 'USDA plant record identified by a symbol',
        check:
          'Check the rank of the entry and any distinguishing digits. Preserve the full symbol.',
        ref: 'plant',
      },
    ],
    related: [
      '/journal/climate/how-to-read-the-drought-monitor',
      '/journal/news/drought-monitor-week-of-25-august-2026',
    ],
  },
  {
    slug: 'ippc-woah-official-reports',
    title: 'IPPC and WOAH reporting systems',
    question: 'What counts as one official plant or animal health report?',
    answer:
      'IPPC publishes national plant pest reports. WOAH records animal health notifications and follow-up reports. Count documents and events separately.',
    example:
      'A monthly review finds one animal health notification, two follow-ups to it and a plant report. The first three documents describe a single event. The plant report belongs to a different reporting system. Keep separate document and event counts.',
    limit:
      'Differences in reporting obligations and coverage make raw counts unsuitable for ranking countries. Missing reports alone cannot establish absence.',
    journal: 'identifiers-reports-and-events',
    rows: [
      {
        slug: 'ippc-pest-reports',
        label: 'IPPC Official Pest Reports',
        query: 'Reporting country and plant health report title',
        scope: 'Official national plant health report or update',
        check:
          'Capture the reporting party, publication date and any revision of the same record.',
        ref: 'ippc',
      },
      {
        slug: 'woah-wahis',
        label: 'WOAH WAHIS',
        query: 'Reporting member, period and report type',
        scope: 'Animal health event notifications and follow-up documents',
        check:
          'Group related updates with the originating event. Preserve each report date.',
        ref: 'wahis',
      },
    ],
    related: [
      '/journal/climate/how-to-read-the-drought-monitor',
      '/journal/news/drought-monitor-week-of-25-august-2026',
    ],
  },
  {
    slug: 'eurostat-faostat-crop-area',
    title: 'Eurostat and FAOSTAT crop area statistics',
    question: 'Why can two sources disagree about hectares of wheat?',
    answer:
      'Eurostat describes sown area for cereals grown for grain. FAOSTAT publishes area harvested. Compare their definitions before calculating yield.',
    example:
      'Suppose a farm sows 100 hectares and harvests 90. A hypothetical 450 tonnes divided by the first area gives 4.5 t/ha and by the second gives 5 t/ha. The difference comes entirely from the chosen area measure.',
    limit:
      'This example illustrates arithmetic. Check each published series for its own method, unit scale, country, reporting year and revisions before calculating a ratio.',
    journal: 'comparing-crop-area-and-output',
    rows: [
      {
        slug: 'eurostat-agriculture',
        label: 'Eurostat agriculture',
        query: 'Crop category, area measure, geography and year',
        scope:
          'European area, output and yield series with crop-specific definitions',
        check:
          'For grain cereals check the sown area definition. For fresh vegetables check the harvested area field.',
        ref: 'estat',
      },
      {
        slug: 'faostat',
        label: 'FAOSTAT',
        query: 'Country, crop item, element and year',
        scope: 'International production, yield and area harvested series',
        check:
          'Keep the element, unit and observation flag. Establish whether the product is reported in the same form.',
        ref: 'fao',
      },
    ],
    related: [
      '/journal/crops/wheat-in-the-official-record',
      '/journal/markets/us-cost-of-production-forecasts-2026-2027',
    ],
  },
  {
    slug: 'nass-eurostat-crop-production',
    title: 'USDA Quick Stats and Eurostat crop production',
    question: 'How can US and European crop figures be compared?',
    answer:
      'USDA Quick Stats filters by commodity, location and time. Eurostat separates agricultural areas, harvested production and yield by crop group.',
    example:
      'An analyst compares US national grain production with a single European country. Record the geographic level and units first. If one row is in thousands of tonnes and the other in tonnes, scale the first by 1,000. Keep volume measures separate until a documented conversion exists.',
    limit:
      'A shared year can mask different harvest periods. Avoid combining a regional subtotal with the national figure that includes it.',
    journal: 'comparing-crop-area-and-output',
    rows: [
      {
        slug: 'usda-nass-quickstats',
        label: 'USDA NASS Quick Stats',
        query: 'Commodity, statistic, location and reference period',
        scope: 'US agricultural observations at the selected geographic level',
        check:
          'Retain the complete data item, unit and geographic level. Check the source programme before joining rows.',
        ref: 'nass',
      },
      {
        slug: 'eurostat-agriculture',
        label: 'Eurostat agriculture',
        query: 'Country, harvest year and product group',
        scope: 'European crop statistics by product and measure',
        check:
          'Read the scale and product definition. Separate grain production from plants harvested green.',
        ref: 'estat',
      },
    ],
    related: [
      '/journal/crops/wheat-in-the-official-record',
      '/journal/markets/us-cost-of-production-forecasts-2026-2027',
    ],
  },
];
export function registryStudyPath(study: RegistryStudy) {
  return '/compare/registries/' + study.slug;
}
export function studiesForRegistry(slug: string) {
  return registryStudies.filter((s) => s.rows.some((r) => r.slug === slug));
}
export function register(slug: string) {
  const entry = publishedRegistryBySlug(slug);
  if (!entry) throw new Error('Unpublished registry ' + slug);
  return entry;
}
export function registryCsv(study: RegistryStudy) {
  const cells = [
    [
      'System',
      'Search by',
      'Coverage',
      'Check',
      'Official register',
      'Documentation',
      'Reviewed',
    ],
    ...study.rows.map((row) => [
      row.label,
      row.query,
      row.scope,
      row.check,
      register(row.slug).officialUrl,
      registryGuidance[row.ref].url,
      REGISTRY_REVIEWED,
    ]),
  ];
  return (
    cells
      .map((row) =>
        row.map((v) => '"' + v.replaceAll('"', '""') + '"').join(','),
      )
      .join('\r\n') + '\r\n'
  );
}
