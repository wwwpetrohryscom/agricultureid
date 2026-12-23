// Source pages can already cite some targets in the body. Keep each label
// in one place and choose the additional destinations for each set of pages.
function topics<T extends string>(
  title: string,
  note: string,
  labels: Record<T, string>,
  routes: { paths: string[]; links: T[] }[],
) {
  return routes.map(({ paths, links }) => ({
    paths,
    title,
    note,
    links: links.map((href) => ({ href, label: labels[href] })),
  }));
}
export const matrixTopics = [
  ...topics(
    'Grain and seed in the Americas',
    'Compare grain exporters, then check the Argentine office responsible for local records.',
    {
      '/agricultural-authorities/argentina-agricultura':
        'Argentina’s agriculture secretariat',
      '/compare/countries/americas-grain-exporters':
        'Cereal yields in the US, Brazil, Argentina and Canada',
    },
    [
      {
        paths: [
          '/agricultural-authorities/brazil-mapa',
          '/compare/authorities/variety-registers-argentina-brazil',
        ],
        links: ['/compare/countries/americas-grain-exporters'],
      },
      {
        paths: ['/countries/brazil'],
        links: ['/agricultural-authorities/argentina-agricultura'],
      },
    ],
  ),
  ...topics(
    'Agricultural contacts in Australia',
    'Find the relevant state office and check its responsibilities against the national directory.',
    {
      '/agricultural-authorities/australia-sa-pirsa': 'South Australia',
      '/agricultural-authorities/australia-tas-nre': 'Tasmania',
      '/countries/australia/agricultural-authorities':
        'Agricultural Authorities in Australia',
    },
    [
      {
        paths: [
          '/compare/regions/new-south-wales-western-australia-wheat',
          '/compare/countries/oceania-producers',
        ],
        links: [
          '/agricultural-authorities/australia-sa-pirsa',
          '/agricultural-authorities/australia-tas-nre',
        ],
      },
      {
        paths: [
          '/agricultural-authorities/australia-nsw-dpird',
          '/agricultural-authorities/australia-wa-dpird',
        ],
        links: ['/countries/australia/agricultural-authorities'],
      },
    ],
  ),
  ...topics(
    'Canadian agricultural enquiries',
    'Distinguish a federal inspection question from a provincial farm enquiry.',
    {
      '/agricultural-authorities/canada-ab-agi': 'Alberta',
      '/agricultural-authorities/canada-cfia':
        'Canadian Food Inspection Agency',
      '/agricultural-authorities/canada-fal': 'Newfoundland and Labrador',
    },
    [
      {
        paths: ['/compare/regions/canada-silage-corn-and-hay'],
        links: [
          '/agricultural-authorities/canada-ab-agi',
          '/agricultural-authorities/canada-cfia',
          '/agricultural-authorities/canada-fal',
        ],
      },
      {
        paths: ['/compare/regions/alberta-saskatchewan-wheat'],
        links: [
          '/agricultural-authorities/canada-ab-agi',
          '/agricultural-authorities/canada-fal',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/registries/eu-pesticides-france-ephy',
      '/compare/registries/pubcris-hse-product-registers',
    ],
    title: 'Crop protection authorities in East Asia',
    note: 'Compare who reviews pesticide registrations before looking up a product.',
    links: [
      {
        href: '/agricultural-authorities/china-moa',
        label:
          'Ministry of Agriculture and Rural Affairs of the People’s Republic of China',
      },
      {
        href: '/compare/authorities/pesticide-registration-china-japan',
        label: 'Pesticide registration records in China and Japan',
      },
    ],
  },
  {
    paths: [
      '/compare/regions/germany-regional-barley-yields',
      '/compare/regions/france-lublin-common-wheat-spelt',
    ],
    title: 'Variety listing in the EU',
    note: 'Check the common framework and the authorities responsible for national decisions.',
    links: [
      {
        href: '/agricultural-authorities/czechia-mze',
        label: 'Czechia',
      },
      {
        href: '/agricultural-authorities/germany-bmleh',
        label: 'Germany',
      },
      {
        href: '/agricultural-regulations/eu-plant-variety-marketing',
        label:
          'Checking whether a plant variety may be marketed in the European Union',
      },
    ],
  },
  ...topics(
    'Italy in the European comparison',
    'Check the ministry and the agricultural context behind the Italian figures.',
    {
      '/agricultural-authorities/italy-masaf': 'Italy',
      '/compare/countries/eu-major-producers':
        'EU producers: France vs Germany vs Spain vs Italy vs Poland',
    },
    [
      {
        paths: ['/compare/authorities/geographical-indications-italy-turkiye'],
        links: ['/compare/countries/eu-major-producers'],
      },
      {
        paths: [
          '/compare/regions/italy-spain-regional-cereals',
          '/countries/france',
        ],
        links: ['/agricultural-authorities/italy-masaf'],
      },
    ],
  ),
  ...topics(
    'Agriculture across the Tasman',
    'Compare production in the two countries and check New Zealand’s import authority.',
    {
      '/agricultural-authorities/new-zealand-mpi':
        'Ministry for Primary Industries',
      '/compare/countries/oceania-producers':
        'Oceania: Australia vs New Zealand',
    },
    [
      {
        paths: ['/compare/authorities/plant-imports-new-zealand-japan'],
        links: ['/compare/countries/oceania-producers'],
      },
      {
        paths: ['/compare/regions/australian-barley-yield-and-area'],
        links: ['/agricultural-authorities/new-zealand-mpi'],
      },
    ],
  ),
  ...topics(
    'Plant variety enquiries',
    'Identify the responsible ministry before requesting a variety protection record.',
    {
      '/agricultural-authorities/nigeria-fmafs':
        'Federal Ministry of Agriculture and Food Security',
      '/agricultural-authorities/pakistan-mnfsr':
        'Ministry of National Food Security & Research',
    },
    [
      {
        paths: ['/countries/nigeria'],
        links: ['/agricultural-authorities/pakistan-mnfsr'],
      },
      {
        paths: [
          '/countries/pakistan',
          '/compare/countries/south-asia-vs-southeast-asia',
        ],
        links: ['/agricultural-authorities/nigeria-fmafs'],
      },
    ],
  ),
  {
    paths: ['/compare/countries/eastern-europe-producers'],
    title: 'Support for farms in different climates',
    note: 'Check programme responsibilities and the Saudi authority before comparing support measures.',
    links: [
      {
        href: '/agricultural-authorities/saudi-arabia-mewa',
        label: 'Saudi Arabia',
      },
      {
        href: '/compare/authorities/farm-support-ukraine-saudi-arabia',
        label: 'Farm support applications in Ukraine and Saudi Arabia',
      },
    ],
  },
  ...topics(
    'UK pesticide checks',
    'Follow the national authorisation process to the product register and responsible department.',
    {
      '/agricultural-authorities/united-kingdom-defra': 'United Kingdom',
      '/agricultural-registries/hse-pesticides-register':
        'Pesticides Register of Authorised Plant Protection Products',
      '/agricultural-regulations/uk-pesticide-authorisation-check':
        'Checking whether a pesticide is authorised in the United Kingdom',
    },
    [
      {
        paths: ['/agricultural-registries/apvma-pubcris'],
        links: [
          '/agricultural-authorities/united-kingdom-defra',
          '/agricultural-registries/hse-pesticides-register',
          '/agricultural-regulations/uk-pesticide-authorisation-check',
        ],
      },
      {
        paths: ['/compare/registries/eu-pesticides-france-ephy'],
        links: [
          '/agricultural-authorities/united-kingdom-defra',
          '/agricultural-regulations/uk-pesticide-authorisation-check',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/regions/corn-grain-iowa-illinois-indiana',
      '/compare/regions/soybeans-illinois-iowa-indiana',
    ],
    title: 'US production and economic series',
    note: 'Check which USDA service publishes the underlying statistics or economic analysis.',
    links: [
      {
        href: '/agricultural-authorities/united-states-ers',
        label: 'Economic Research Service',
      },
      {
        href: '/agricultural-registries/usda-nass-quickstats',
        label: 'USDA NASS Quick Stats',
      },
    ],
  },
  ...topics(
    'State departments for specialist crops',
    'Look up the state office when checking a grower programme or a local crop report.',
    {
      '/agricultural-authorities/united-states-fl-fdacs': 'Florida',
      '/agricultural-authorities/united-states-hdoa': 'Hawaii',
      '/agricultural-authorities/united-states-udaf': 'Utah',
    },
    [
      {
        paths: ['/compare/regions/upland-cotton-florida-texas-kansas'],
        links: [
          '/agricultural-authorities/united-states-fl-fdacs',
          '/agricultural-authorities/united-states-hdoa',
          '/agricultural-authorities/united-states-udaf',
        ],
      },
      {
        paths: ['/agricultural-authorities/united-states-canada-cdfa'],
        links: [
          '/agricultural-authorities/united-states-hdoa',
          '/agricultural-authorities/united-states-udaf',
        ],
      },
      {
        paths: ['/agricultural-authorities/united-states-dacf'],
        links: ['/agricultural-authorities/united-states-fl-fdacs'],
      },
    ],
  ),
  ...topics(
    'US commodity support and insurance',
    'Separate programme payments from insurance coverage and identify the administering agencies.',
    {
      '/agricultural-authorities/united-states-fsa': 'Farm Service Agency',
      '/agricultural-authorities/united-states-rma': 'Risk Management Agency',
      '/agricultural-support/us-fsa-arc-plc':
        'Agriculture Risk Coverage (ARC) and Price Loss Coverage (PLC)',
      '/agricultural-support/us-rma-federal-crop-insurance':
        'Federal crop insurance',
    },
    [
      {
        paths: ['/compare/regions/sorghum-kansas-texas-nebraska'],
        links: [
          '/agricultural-authorities/united-states-fsa',
          '/agricultural-authorities/united-states-rma',
        ],
      },
      {
        paths: ['/compare/regions/winter-wheat-kansas-texas-nebraska'],
        links: [
          '/agricultural-support/us-fsa-arc-plc',
          '/agricultural-support/us-rma-federal-crop-insurance',
        ],
      },
      {
        paths: ['/compare/regions/soybeans-illinois-iowa-indiana'],
        links: [
          '/agricultural-authorities/united-states-fsa',
          '/agricultural-authorities/united-states-rma',
          '/agricultural-support/us-fsa-arc-plc',
          '/agricultural-support/us-rma-federal-crop-insurance',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/regions/oil-sunflower-north-south-dakota',
      '/compare/regions/corn-silage-nebraska-minnesota-south-dakota',
    ],
    title: 'Field crop enquiries by state',
    note: 'Locate a state agriculture office for follow-up questions about local crop production.',
    links: [
      {
        href: '/agricultural-authorities/united-states-ia-idals',
        label: 'Iowa',
      },
      {
        href: '/agricultural-authorities/united-states-odaff',
        label: 'Oklahoma',
      },
      {
        href: '/agricultural-authorities/united-states-sd-danr',
        label: 'South Dakota',
      },
    ],
  },
  ...topics(
    'Land conservation programmes',
    'Trace easements and partnership programmes to their administering agency.',
    {
      '/agricultural-authorities/united-states-nrcs':
        'Natural Resources Conservation Service',
      '/agricultural-support/us-nrcs-acep':
        'Agricultural Conservation Easement Program',
      '/agricultural-support/us-nrcs-rcpp':
        'Regional Conservation Partnership Program',
    },
    [
      {
        paths: ['/climate-and-water'],
        links: [
          '/agricultural-authorities/united-states-nrcs',
          '/agricultural-support/us-nrcs-acep',
          '/agricultural-support/us-nrcs-rcpp',
        ],
      },
      {
        paths: ['/agricultural-support'],
        links: ['/agricultural-authorities/united-states-nrcs'],
      },
    ],
  ),
  {
    paths: ['/climate-and-water'],
    title: 'Working land conservation',
    note: 'Compare the programmes before checking practices and eligibility.',
    links: [
      {
        href: '/agricultural-support/us-nrcs-csp',
        label: 'Conservation Stewardship Program',
      },
      {
        href: '/agricultural-support/us-nrcs-eqip',
        label: 'Environmental Quality Incentives Program',
      },
    ],
  },
  {
    paths: [
      '/compare/countries/mena-water-limited',
      '/compare/countries/andean-producers',
    ],
    title: 'Land and water denominators',
    note: 'Check the geographic area and measurement period behind a resource comparison.',
    links: [
      {
        href: '/agricultural-data/agricultural-land-area',
        label: 'Agricultural land area',
      },
      {
        href: '/agricultural-data/average-precipitation',
        label: 'Average precipitation',
      },
      {
        href: '/journal/data/irrigation-and-fertilizer-denominators',
        label: 'What irrigation and fertilizer ratios leave out',
      },
    ],
  },
  {
    paths: ['/countries/australia'],
    title: 'Australian active substance decisions',
    note: 'Browse the five parts of the Australian list and verify the substance before checking a product.',
    links: [
      {
        href: '/agricultural-inputs/active-substances/australia',
        label: 'Australia, page 1',
      },
      {
        href: '/agricultural-inputs/active-substances/australia-p2',
        label: 'Australia, page 2',
      },
      {
        href: '/agricultural-inputs/active-substances/australia-p3',
        label: 'Australia, page 3',
      },
      {
        href: '/agricultural-inputs/active-substances/australia-p4',
        label: 'Australia, page 4',
      },
      {
        href: '/agricultural-inputs/active-substances/australia-p5',
        label: 'Australia, page 5',
      },
    ],
  },
  ...topics(
    'Canadian pesticide searches',
    'Select a product category, then check the label in the Canadian register.',
    {
      '/agricultural-inputs/products/canada-herbicides': 'Herbicides, page 1',
      '/agricultural-inputs/products/canada-herbicides-p2':
        'Herbicides, page 2',
      '/agricultural-inputs/products/canada-insecticides-and-acaricides':
        'Insecticides and acaricides, page 1',
      '/agricultural-inputs/products/canada-insecticides-and-acaricides-p2':
        'Insecticides and acaricides, page 2',
      '/agricultural-registries/health-canada-pesticide-label-search':
        'Pesticide Label Search',
    },
    [
      {
        paths: ['/agricultural-authorities/canada-cfia'],
        links: [
          '/agricultural-inputs/products/canada-herbicides',
          '/agricultural-inputs/products/canada-herbicides-p2',
          '/agricultural-inputs/products/canada-insecticides-and-acaricides',
          '/agricultural-inputs/products/canada-insecticides-and-acaricides-p2',
          '/agricultural-registries/health-canada-pesticide-label-search',
        ],
      },
      {
        paths: ['/compare/registries/pesticide-labels-us-canada'],
        links: [
          '/agricultural-inputs/products/canada-herbicides',
          '/agricultural-inputs/products/canada-herbicides-p2',
          '/agricultural-inputs/products/canada-insecticides-and-acaricides',
          '/agricultural-inputs/products/canada-insecticides-and-acaricides-p2',
        ],
      },
      {
        paths: ['/compare/regions/canada-silage-corn-and-hay'],
        links: [
          '/agricultural-registries/health-canada-pesticide-label-search',
        ],
      },
    ],
  ),
  {
    paths: ['/compare/regions/france-lublin-common-wheat-spelt'],
    title: 'Product categories in France',
    note: 'Locate products in the relevant French list before checking the official entry.',
    links: [
      {
        href: '/agricultural-inputs/products/france-fertilising-materials',
        label: 'Fertilising materials and adjuvants',
      },
      {
        href: '/agricultural-inputs/products/france-fungicides',
        label: 'Fungicides',
      },
      {
        href: '/agricultural-inputs/products/france-herbicides',
        label: 'Herbicides',
      },
      {
        href: '/agricultural-inputs/products/france-insecticides-and-acaricides',
        label: 'Insecticides and acaricides',
      },
      {
        href: '/agricultural-inputs/products/france-other',
        label: 'Other products',
      },
    ],
  },
  {
    paths: [
      '/agricultural-regulations/uk-pesticide-authorisation-check',
      '/agricultural-authorities/united-kingdom-defra',
    ],
    title: 'Product registers across jurisdictions',
    note: 'Check the Australian database and compare its search fields with the UK register.',
    links: [
      {
        href: '/agricultural-registries/apvma-pubcris',
        label: 'PUBCRIS — Public Chemical Registration Information System',
      },
      {
        href: '/compare/registries/pubcris-hse-product-registers',
        label: 'Australia’s PubCRIS and the UK pesticides register',
      },
    ],
  },
  ...topics(
    'EU substance and national product decisions',
    'Start with the EU rules and verify a local authorisation in the relevant country.',
    {
      '/agricultural-registries/ctgb-toelatingen': 'Ctgb Toelatingen',
      '/agricultural-regulations/eu-pesticide-authorisation':
        'Pesticide product authorisation in the European Union',
      '/compare/registries/eu-pesticides-france-ephy':
        'EU Pesticides Database and France’s E-Phy',
    },
    [
      {
        paths: ['/agricultural-registries/mapa-registro-fitosanitarios'],
        links: [
          '/agricultural-regulations/eu-pesticide-authorisation',
          '/compare/registries/eu-pesticides-france-ephy',
        ],
      },
      {
        paths: ['/agricultural-regulations/uk-pesticide-authorisation-check'],
        links: [
          '/agricultural-registries/ctgb-toelatingen',
          '/agricultural-regulations/eu-pesticide-authorisation',
          '/compare/registries/eu-pesticides-france-ephy',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/regions/spring-wheat-dakotas-minnesota',
      '/compare/regions/oil-sunflower-north-south-dakota',
    ],
    title: 'Weather context for US field crops',
    note: 'Read long-term normals separately from a dated drought assessment.',
    links: [
      {
        href: '/agricultural-registries/noaa-ncei-climate-normals',
        label: 'U.S. Climate Normals',
      },
      {
        href: '/agricultural-registries/usdm-drought-monitor',
        label: 'U.S. Drought Monitor',
      },
    ],
  },
  ...topics(
    'Organic production records',
    'Identify the applicable organic standard and where to verify a US operation.',
    {
      '/agricultural-registries/usda-organic-integrity':
        'USDA Organic INTEGRITY Database',
      '/standards/eu-organic-regulation': 'EU Organic Regulation',
      '/standards/usda-national-organic-program':
        'USDA National Organic Program',
    },
    [
      {
        paths: ['/agricultural-authorities/canada-cfia'],
        links: [
          '/agricultural-registries/usda-organic-integrity',
          '/standards/eu-organic-regulation',
          '/standards/usda-national-organic-program',
        ],
      },
      {
        paths: ['/standards/organic-certification'],
        links: ['/agricultural-registries/usda-organic-integrity'],
      },
    ],
  ),
  {
    paths: [
      '/compare/authorities/farm-support-ukraine-saudi-arabia',
      '/compare/regions/italy-spain-regional-cereals',
    ],
    title: 'Farm income and rural investment',
    note: 'Compare the purposes of the two CAP instruments before interpreting a support figure.',
    links: [
      {
        href: '/agricultural-support',
        label: 'Agricultural Support & Funding Programmes',
      },
      {
        href: '/agricultural-support/eu-cap-income-support',
        label: 'Common Agricultural Policy — income support',
      },
      {
        href: '/agricultural-support/eu-cap-rural-development',
        label: 'Common Agricultural Policy — rural development',
      },
    ],
  },
  ...topics(
    'Dry climates and water constraints',
    'Place cold desert conditions alongside regional water limitations and country comparisons.',
    {
      '/agroecological-zones/koppen-bwk': 'BWk — Cold desert',
      '/compare/countries/mena-water-limited':
        'Water-limited agriculture: Egypt vs Morocco vs Saudi Arabia vs UAE vs Türkiye',
      '/regions/middle-east-north-africa':
        'Middle East, North Africa, Afghanistan & Pakistan',
    },
    [
      {
        paths: ['/agricultural-authorities/saudi-arabia-mewa'],
        links: [
          '/agroecological-zones/koppen-bwk',
          '/compare/countries/mena-water-limited',
          '/regions/middle-east-north-africa',
        ],
      },
      {
        paths: ['/agroecological-zones/koppen-bwh'],
        links: [
          '/compare/countries/mena-water-limited',
          '/regions/middle-east-north-africa',
        ],
      },
      {
        paths: ['/countries/saudi-arabia'],
        links: ['/agroecological-zones/koppen-bwk'],
      },
    ],
  ),
  {
    paths: [
      '/agroecological-zones/koppen-dfb',
      '/agroecological-zones/koppen-cfa',
    ],
    title: 'Dry summers in two climate classes',
    note: 'Compare the winter and temperature criteria behind these two classifications.',
    links: [
      {
        href: '/agroecological-zones/koppen-csb',
        label: 'Csb — Warm-summer Mediterranean',
      },
      {
        href: '/agroecological-zones/koppen-dsb',
        label: 'Dsb — Mediterranean-influenced continental',
      },
    ],
  },
  ...topics(
    'Temperature limits in climate classifications',
    'Check summer and winter thresholds before assigning a growing season.',
    {
      '/agroecological-zones/koppen-dwa':
        'Dwa — Dry-winter hot-summer continental',
      '/agroecological-zones/koppen-et': 'ET — Tundra',
    },
    [
      {
        paths: ['/regions/east-asia-pacific'],
        links: [
          '/agroecological-zones/koppen-dwa',
          '/agroecological-zones/koppen-et',
        ],
      },
      {
        paths: ['/agroecological-zones/koppen-dfc'],
        links: ['/agroecological-zones/koppen-dwa'],
      },
      {
        paths: ['/agroecological-zones/koppen-dfa'],
        links: ['/agroecological-zones/koppen-et'],
      },
    ],
  ),
  {
    paths: ['/compare/breeds/laying-chicken-breeds', '/breeds/orpington'],
    title: 'Laying flock profiles',
    note: 'Check breed purpose and the production period used for an egg count.',
    links: [
      {
        href: '/breeds/andalusian',
        label: 'Andalusian',
      },
      {
        href: '/breeds/marans',
        label: 'Marans',
      },
      {
        href: '/breeds/new-hampshire-chicken',
        label: 'New Hampshire',
      },
    ],
  },
  {
    paths: ['/breeds/new-hampshire-chicken', '/breeds/marans'],
    title: 'Chicken breeds and body size',
    note: 'Read breed purpose alongside mature size when considering a poultry comparison.',
    links: [
      {
        href: '/breeds/brahma-chicken',
        label: 'Brahma',
      },
      {
        href: '/breeds/cornish-chicken',
        label: 'Cornish',
      },
      {
        href: '/breeds/orpington',
        label: 'Orpington',
      },
    ],
  },
  ...topics(
    'Dairy goat comparisons',
    'Check lactation duration and milk components for the individual breed.',
    {
      '/breeds/anglo-nubian': 'Anglo-Nubian',
      '/breeds/french-alpine': 'French Alpine',
      '/breeds/saanen': 'Saanen',
      '/compare/breeds/dairy-goat-breeds':
        'Dairy goat breeds: Saanen vs Anglo-Nubian vs French Alpine vs Toggenburg',
    },
    [
      {
        paths: ['/breeds/jamnapari', '/breeds/boer-goat'],
        links: [
          '/breeds/french-alpine',
          '/breeds/saanen',
          '/compare/breeds/dairy-goat-breeds',
        ],
      },
      {
        paths: ['/breeds/french-alpine', '/breeds/saanen'],
        links: ['/breeds/anglo-nubian'],
      },
    ],
  ),
  ...topics(
    'Goat production objectives',
    'Compare growth and dairy traits only within a common production objective.',
    {
      '/breeds/boer-goat': 'Boer',
      '/breeds/jamnapari': 'Jamnapari',
    },
    [
      {
        paths: ['/compare/breeds/dairy-goat-breeds'],
        links: ['/breeds/boer-goat', '/breeds/jamnapari'],
      },
      {
        paths: ['/compare/breeds/boer-kiko-weaning'],
        links: ['/breeds/jamnapari'],
      },
      {
        paths: ['/breeds/saanen'],
        links: ['/breeds/boer-goat'],
      },
    ],
  ),
  ...topics(
    'Beef cattle profiles',
    'Check the breed and the age at measurement before comparing growth figures.',
    {
      '/breeds/belgian-blue': 'Belgian Blue',
      '/breeds/hereford-cattle': 'Hereford',
      '/breeds/limousin': 'Limousin',
    },
    [
      {
        paths: ['/breeds/gir-cattle'],
        links: [
          '/breeds/belgian-blue',
          '/breeds/hereford-cattle',
          '/breeds/limousin',
        ],
      },
      {
        paths: ['/compare/breeds/calf-weaning-sires'],
        links: ['/breeds/hereford-cattle', '/breeds/limousin'],
      },
    ],
  ),
  ...topics(
    'Cattle and milk records',
    'Check the cattle population before applying a milk yield to another herd.',
    {
      '/breeds/brown-swiss': 'Brown Swiss',
      '/breeds/dairy-shorthorn': 'Dairy Shorthorn',
      '/breeds/gir-cattle': 'Gir',
    },
    [
      {
        paths: ['/compare/breeds/zebu-cattle-breeds'],
        links: ['/breeds/brown-swiss', '/breeds/dairy-shorthorn'],
      },
      {
        paths: ['/compare/breeds/shorthorn-jersey-milk-solids'],
        links: ['/breeds/gir-cattle'],
      },
      {
        paths: ['/compare/breeds/dairy-cattle-breeds'],
        links: ['/breeds/dairy-shorthorn'],
      },
    ],
  ),
  {
    paths: [
      '/compare/breeds/wool-sheep-breeds',
      '/compare/breeds/terminal-sire-sheep',
    ],
    title: 'Wool and fleece ranges',
    note: 'Trace a fleece measurement to the breed and the basis used for weighing.',
    links: [
      {
        href: '/breeds/border-leicester',
        label: 'Border Leicester',
      },
      {
        href: '/breeds/lincoln-longwool',
        label: 'Lincoln Longwool',
      },
      {
        href: '/compare/breeds/longwool-fleece-ranges',
        label: 'Lincoln Longwool vs Romney vs Border Leicester',
      },
    ],
  },
  {
    paths: ['/breeds/gloucestershire-old-spots', '/breeds/tamworth-pig'],
    title: 'Pig growth records',
    note: 'Check line and test conditions alongside the breed when using gain figures.',
    links: [
      {
        href: '/breeds/duroc',
        label: 'Duroc',
      },
      {
        href: '/breeds/landrace-pig',
        label: 'Landrace',
      },
    ],
  },
  {
    paths: ['/livestock'],
    title: 'Traditional pig populations',
    note: 'Review the production history and reported traits of each population.',
    links: [
      {
        href: '/breeds/gloucestershire-old-spots',
        label: 'Gloucestershire Old Spots',
      },
      {
        href: '/breeds/mangalica',
        label: 'Mangalica',
      },
      {
        href: '/breeds/tamworth-pig',
        label: 'Tamworth',
      },
    ],
  },
  {
    paths: [
      '/compare/seasons/flax-eritrea-ethiopia-nepal-azerbaijan',
      '/compare/crops/fibre-crops',
    ],
    title: 'Bast fibre processing',
    note: 'Distinguish the fibre commodity from the woody fraction separated during processing.',
    links: [
      {
        href: '/commodities/flax-fibre',
        label: 'Flax Fibre',
      },
      {
        href: '/commodities/hemp-fibre',
        label: 'Hemp Fibre',
      },
      {
        href: '/commodity-products/shive',
        label: 'Shive',
      },
    ],
  },
  {
    paths: ['/compare/seasons/cotton-eritrea-senegal-nepal-pakistan'],
    title: 'Cotton products after ginning',
    note: 'Trace seed cotton to its fibre and oilseed products.',
    links: [
      {
        href: '/commodities/seed-cotton',
        label: 'Seed Cotton',
      },
      {
        href: '/commodity-products/cotton-linters',
        label: 'Cotton Linters',
      },
      {
        href: '/commodity-products/cottonseed-meal',
        label: 'Cottonseed Meal',
      },
      {
        href: '/commodity-products/cottonseed-oil',
        label: 'Cottonseed Oil',
      },
    ],
  },
  {
    paths: [
      '/processing/malting',
      '/compare/regions/germany-regional-barley-yields',
    ],
    title: 'Barley quality references',
    note: 'Check variety, field disease and grading criteria separately.',
    links: [
      {
        href: '/commodity-grades/usda-barley-grades',
        label: 'United States Grade Standards for Barley',
      },
      {
        href: '/compare/cultivars/malting-and-reference-barleys',
        label:
          'Barley cultivars: Morex vs Golden Promise vs Maris Otter vs Optic',
      },
      {
        href: '/plant-diseases/net-blotch',
        label: 'Net Blotch',
      },
    ],
  },
  {
    paths: [
      '/compare/cultivars/green-revolution-rices',
      '/processing/rice-dehulling',
    ],
    title: 'Rice milling and grading',
    note: 'Follow the rice form through milling and check which grade applies.',
    links: [
      {
        href: '/agricultural-markets/brown-rice',
        label: 'Brown Rice trade by country',
      },
      {
        href: '/commodity-grades/usda-rice-grades',
        label: 'United States Grade Standards for Milled Rice',
      },
      {
        href: '/commodity-products/rice-bran',
        label: 'Rice Bran',
      },
    ],
  },
  {
    paths: [
      '/compare/regions/brazil-soybean-yields-and-maize-area',
      '/compare/cultivars/reference-soybeans',
    ],
    title: 'Soybeans from field to product',
    note: 'Distinguish field pressure, lot grading and the extracted oil.',
    links: [
      {
        href: '/commodity-grades/usda-soybean-grades',
        label: 'United States Grade Standards for Soybeans',
      },
      {
        href: '/commodity-products/soybean-oil',
        label: 'Soybean Oil',
      },
      {
        href: '/pests/soybean-aphid',
        label: 'Soybean Aphid',
      },
    ],
  },
  ...topics(
    'Almond varieties and kernels',
    'Check the variety before comparing kernel characteristics.',
    {
      '/commodity-products/almond-kernels': 'Almond Kernels',
      '/cultivars/carmel-almond': 'Carmel',
      '/cultivars/marcona-almond': 'Marcona',
      '/cultivars/nonpareil-almond': 'Nonpareil',
    },
    [
      {
        paths: ['/compare/seasons/almond-apricot-chile-jordan'],
        links: [
          '/commodity-products/almond-kernels',
          '/cultivars/carmel-almond',
          '/cultivars/marcona-almond',
          '/cultivars/nonpareil-almond',
        ],
      },
      {
        paths: ['/processing/nut-shelling'],
        links: [
          '/cultivars/carmel-almond',
          '/cultivars/marcona-almond',
          '/cultivars/nonpareil-almond',
        ],
      },
      {
        paths: ['/compare/cultivars/almond-cultivars'],
        links: ['/commodity-products/almond-kernels'],
      },
    ],
  ),
  {
    paths: [
      '/processing/beet-diffusion-extraction',
      '/compare/seasons/carrot-beetroot-azerbaijan-bangladesh-bolivia',
    ],
    title: 'Sugar beet processing',
    note: 'Read crop comparisons alongside the products recovered from beet processing.',
    links: [
      {
        href: '/commodity-products/beet-molasses',
        label: 'Beet Molasses',
      },
      {
        href: '/commodity-products/beet-sugar',
        label: 'Beet Sugar',
      },
      {
        href: '/compare/crops/sugar-crops',
        label: 'Sugar crops: sugarcane vs sugar beet',
      },
    ],
  },
  ...topics(
    'Maize grain and milling',
    'Follow the maize population and the form in which the grain is processed.',
    {
      '/commodity-products/cornmeal': 'Cornmeal',
      '/cultivars/lancaster-sure-crop': 'Lancaster Sure Crop',
      '/cultivars/reids-yellow-dent': "Reid's Yellow Dent",
    },
    [
      {
        paths: ['/compare/cultivars/public-maize-inbreds'],
        links: [
          '/commodity-products/cornmeal',
          '/cultivars/lancaster-sure-crop',
          '/cultivars/reids-yellow-dent',
        ],
      },
      {
        paths: ['/processing/maize-dry-milling'],
        links: [
          '/cultivars/lancaster-sure-crop',
          '/cultivars/reids-yellow-dent',
        ],
      },
      {
        paths: ['/compare/cultivars/reids-yellow-dent-lancaster'],
        links: ['/commodity-products/cornmeal'],
      },
    ],
  ),
  ...topics(
    'Cassava material and end use',
    'Check the planting material, field disease and processed food separately.',
    {
      '/commodity-products/gari': 'Gari',
      '/cultivars/tme-419': 'TME 419',
      '/cultivars/tms-30572': 'TMS 30572',
      '/plant-diseases/cassava-brown-streak-disease':
        'Cassava Brown Streak Disease',
    },
    [
      {
        paths: ['/compare/seasons/sweet-potato-bangladesh-djibouti-cameroon'],
        links: [
          '/commodity-products/gari',
          '/cultivars/tme-419',
          '/cultivars/tms-30572',
          '/plant-diseases/cassava-brown-streak-disease',
        ],
      },
      {
        paths: ['/compare/cultivars/tme-419-tms-30572'],
        links: [
          '/commodity-products/gari',
          '/plant-diseases/cassava-brown-streak-disease',
        ],
      },
    ],
  ),
  ...topics(
    'Sugar separation and products',
    'Connect concentration and separation with the recovered sugar and molasses.',
    {
      '/commodity-products/molasses': 'Molasses',
      '/commodity-products/refined-sugar': 'Refined Sugar',
      '/processing/centrifugation': 'Centrifugation',
      '/processing/evaporation-and-crystallisation':
        'Evaporation and Crystallisation',
    },
    [
      {
        paths: ['/compare/seasons/sugarcane-bangladesh-pakistan-ethiopia'],
        links: [
          '/commodity-products/molasses',
          '/commodity-products/refined-sugar',
          '/processing/centrifugation',
          '/processing/evaporation-and-crystallisation',
        ],
      },
      {
        paths: ['/compare/crops/sugar-crops'],
        links: [
          '/commodity-products/molasses',
          '/processing/centrifugation',
          '/processing/evaporation-and-crystallisation',
        ],
      },
    ],
  ),
  ...topics(
    'Oat variety and utilisation',
    'Check the variety, the harvested grain and the fraction removed in processing.',
    {
      '/commodity-products/oat-hulls': 'Oat Hulls',
      '/cultivars/ogle-oat': 'Ogle',
      '/journal/data/northern-oats-barley-and-sunflowers':
        'What a rebound in northern crop production can hide',
    },
    [
      {
        paths: ['/compare/regions/australian-barley-yield-and-area'],
        links: [
          '/commodity-products/oat-hulls',
          '/cultivars/ogle-oat',
          '/journal/data/northern-oats-barley-and-sunflowers',
        ],
      },
      {
        paths: ['/compare/crops/temperate-cereals'],
        links: ['/journal/data/northern-oats-barley-and-sunflowers'],
      },
    ],
  ),
  {
    paths: [
      '/compare/seasons/orange-timor-leste-jordan-eritrea',
      '/compare/seasons/lemon-equatorial-guinea-chile-jordan',
    ],
    title: 'Oranges from orchard to juice',
    note: 'Compare output and yield before estimating how much fruit enters processing.',
    links: [
      {
        href: '/commodity-products/orange-juice',
        label: 'Orange Juice',
      },
      {
        href: '/compare/regions/bahia-sao-paulo-oranges',
        label: 'Bahia vs São Paulo orange production',
      },
      {
        href: '/journal/data/orange-and-sugarcane-scale-versus-yield',
        label: 'Why a larger harvest can mean two different things',
      },
    ],
  },
  ...topics(
    'Rapeseed and sunflower recovery',
    'Compare seed yields separately from oil and meal production.',
    {
      '/commodity-products/rapeseed-meal': 'Rapeseed Meal',
      '/commodity-products/rapeseed-oil': 'Rapeseed Oil',
      '/commodity-products/sunflower-meal': 'Sunflower Meal',
      '/commodity-products/sunflower-oil': 'Sunflower Oil',
      '/journal/crops/sunflower-rapeseed-zimbabwe-zambia':
        'How sunflower and rapeseed seasons overlap in southern Africa',
    },
    [
      {
        paths: ['/processing/oilseed-dehulling'],
        links: [
          '/commodity-products/rapeseed-meal',
          '/commodity-products/rapeseed-oil',
          '/commodity-products/sunflower-meal',
          '/commodity-products/sunflower-oil',
          '/journal/crops/sunflower-rapeseed-zimbabwe-zambia',
        ],
      },
      {
        paths: ['/compare/crops/major-oilseeds'],
        links: [
          '/commodity-products/rapeseed-meal',
          '/commodity-products/rapeseed-oil',
          '/commodity-products/sunflower-meal',
          '/commodity-products/sunflower-oil',
        ],
      },
      {
        paths: ['/processing/mechanical-pressing'],
        links: ['/journal/crops/sunflower-rapeseed-zimbabwe-zambia'],
      },
    ],
  ),
  {
    paths: [
      '/compare/seasons/durum-emmer-ethiopia-algeria-azerbaijan',
      '/compare/cultivars/durum-wheats',
    ],
    title: 'Wheat identity and milling',
    note: 'Check cultivar names against official records and distinguish the germ fraction.',
    links: [
      {
        href: '/commodity-products/wheat-germ',
        label: 'Wheat Germ',
      },
      {
        href: '/compare/cultivars/historic-bread-wheats',
        label:
          'Historic bread wheats: Marquis vs Norin 10 vs Yecora Rojo vs Chinese Spring',
      },
      {
        href: '/journal/crops/wheat-in-the-official-record',
        label: 'Wheat, as the official record holds it',
      },
    ],
  },
  ...topics(
    'Andean production and plant shipments',
    'Compare producing countries and the documents used to move plant material.',
    {
      '/compare/authorities/phytosanitary-documents-colombia-peru':
        'Plant import documents in Colombia and Peru',
      '/compare/countries/andean-producers':
        'Andean economies: Chile vs Peru vs Colombia',
    },
    [
      {
        paths: ['/compare/seasons/onion-garlic-bolivia-chile-colombia-algeria'],
        links: [
          '/compare/authorities/phytosanitary-documents-colombia-peru',
          '/compare/countries/andean-producers',
        ],
      },
      {
        paths: ['/agricultural-authorities/colombia-minagricultura'],
        links: ['/compare/countries/andean-producers'],
      },
    ],
  ),
  {
    paths: [
      '/compare/cultivars/swarna-ir64-pusa-basmati',
      '/compare/regions/gujarat-uttar-pradesh-sugarcane',
    ],
    title: 'Rice systems across Asia',
    note: 'Use the country comparisons to put rice irrigation practice in context.',
    links: [
      {
        href: '/compare/countries/asia-rice-economies',
        label:
          'Asian rice economies: China vs India vs Indonesia vs Vietnam vs Thailand',
      },
      {
        href: '/compare/countries/south-asia-vs-southeast-asia',
        label: 'India vs Pakistan vs Vietnam vs Thailand',
      },
      {
        href: '/irrigation/alternate-wetting-and-drying',
        label: 'Alternate Wetting and Drying',
      },
    ],
  },
  {
    paths: ['/countries/poland/regions'],
    title: 'Cereals in eastern Europe',
    note: 'Check the reporting year and harvested area when comparing cereal output.',
    links: [
      {
        href: '/compare/countries/eastern-europe-producers',
        label:
          'Eastern Europe: Ukraine vs Poland vs Romania vs Hungary vs Czechia',
      },
      {
        href: '/journal/data/ukraine-cereal-yield-and-harvest',
        label: 'Why Ukraine harvested less grain despite higher cereal yields',
      },
    ],
  },
  ...topics(
    'Calendars for alliums',
    'Check whether bulb and leaf crops share a local harvest period.',
    {
      '/compare/crops/allium-crops': 'Alliums: onion vs garlic vs leek',
      '/crop-calendars/garlic': 'Garlic calendar',
      '/crop-calendars/leek': 'Leek calendar',
      '/crop-calendars/onion': 'Onion calendar',
    },
    [
      {
        paths: ['/compare/seasons/lettuce-radish-leek-may-harvest'],
        links: [
          '/compare/crops/allium-crops',
          '/crop-calendars/garlic',
          '/crop-calendars/onion',
        ],
      },
      {
        paths: ['/crops/garlic'],
        links: ['/crop-calendars/leek', '/crop-calendars/onion'],
      },
      {
        paths: ['/crops/onion'],
        links: ['/crop-calendars/garlic', '/crop-calendars/leek'],
      },
      {
        paths: ['/compare/seasons/onion-garlic-bolivia-chile-colombia-algeria'],
        links: ['/compare/crops/allium-crops'],
      },
    ],
  ),
  ...topics(
    'Brassica harvests',
    'Compare root and leaf harvests using a named local season.',
    {
      '/compare/crops/brassica-vegetables':
        'Brassica vegetables: cabbage vs cauliflower vs broccoli vs kale',
      '/compare/seasons/spinach-jordan-nepal-korea':
        'Spinach in Jordan and Nepal with two cabbage calendars',
      '/crop-calendars/radish': 'Radish calendar',
    },
    [
      {
        paths: ['/compare/seasons/mustard-fenugreek-nepal-bangladesh-myanmar'],
        links: [
          '/compare/crops/brassica-vegetables',
          '/compare/seasons/spinach-jordan-nepal-korea',
          '/crop-calendars/radish',
        ],
      },
      {
        paths: ['/crops/cabbage'],
        links: [
          '/compare/seasons/spinach-jordan-nepal-korea',
          '/crop-calendars/radish',
        ],
      },
      {
        paths: ['/crops/radish'],
        links: ['/compare/crops/brassica-vegetables'],
      },
    ],
  ),
  {
    paths: [
      '/compare/seasons/pumpkin-cucumber-chile-azerbaijan-cameroon',
      '/crops/bottle-gourd',
    ],
    title: 'Cucurbit growing periods',
    note: 'Read the local harvest records for gourds alongside the crop comparison.',
    links: [
      {
        href: '/compare/crops/cucurbit-crops',
        label: 'Cucurbits: cucumber vs melon vs watermelon vs pumpkin',
      },
      {
        href: '/compare/seasons/bitter-gourd-eggplant-tomatillo',
        label: 'Bitter gourd, scarlet eggplant and tomatillo seasons',
      },
      {
        href: '/compare/seasons/bottle-gourd-bangladesh-egypt-mauritius',
        label: 'Bottle gourd in Bangladesh, Egypt and Mauritius',
      },
      {
        href: '/crop-calendars/bitter-gourd',
        label: 'Bitter Gourd calendar',
      },
    ],
  },
  {
    paths: [
      '/compare/seasons/faba-bean-bangladesh-colombia-chile-algeria',
      '/compare/seasons/cowpea-mung-bean-october-january',
    ],
    title: 'Grain legume comparisons',
    note: 'Check which pulse and local season each pair represents.',
    links: [
      {
        href: '/compare/crops/grain-legumes',
        label: 'Grain legumes: common bean vs chickpea vs lentil vs pea',
      },
      {
        href: '/compare/seasons/bambara-black-gram-lupin',
        label: 'Bambara groundnut, black gram and lupin seasons',
      },
      {
        href: '/compare/seasons/grass-pea-nepal-ethiopia-guar-pakistan',
        label: 'Grass pea in Ethiopia and Nepal with guar in Pakistan',
      },
      {
        href: '/compare/seasons/lablab-kenya-myanmar-cabo-verde',
        label: 'Lablab in Kenya, Myanmar and Cabo Verde with rice bean',
      },
    ],
  },
  ...topics(
    'Leafy crop calendars',
    'Compare the months with reported harvests for different edible leaves.',
    {
      '/compare/crops/leafy-greens':
        'Leafy greens: lettuce vs spinach vs kale vs watercress',
      '/crop-calendars/lettuce': 'Lettuce calendar',
      '/crop-calendars/malabar-spinach': 'Malabar Spinach calendar',
      '/crop-calendars/rocket': 'Rocket calendar',
      '/crop-calendars/swiss-chard': 'Swiss Chard calendar',
    },
    [
      {
        paths: ['/compare/seasons/spinach-jordan-nepal-korea'],
        links: [
          '/compare/crops/leafy-greens',
          '/crop-calendars/lettuce',
          '/crop-calendars/malabar-spinach',
          '/crop-calendars/rocket',
          '/crop-calendars/swiss-chard',
        ],
      },
      {
        paths: ['/crops/spinach'],
        links: [
          '/crop-calendars/lettuce',
          '/crop-calendars/malabar-spinach',
          '/crop-calendars/rocket',
          '/crop-calendars/swiss-chard',
        ],
      },
      {
        paths: ['/compare/seasons/lettuce-radish-leek-may-harvest'],
        links: ['/compare/crops/leafy-greens'],
      },
    ],
  ),
  ...topics(
    'Roots and tubers by season',
    'Look up the local growing season before comparing staple crop calendars.',
    {
      '/compare/crops/root-and-tuber-staples':
        'Root & tuber staples: potato vs cassava vs sweet potato vs yam',
      '/compare/seasons/taro-bangladesh-cameroon-nepal':
        'Taro in Bangladesh, Cameroon and Nepal',
      '/crop-calendars/arrowroot': 'Arrowroot calendar',
      '/crop-calendars/yam': 'Yam calendar',
    },
    [
      {
        paths: ['/crops/taro'],
        links: [
          '/compare/crops/root-and-tuber-staples',
          '/compare/seasons/taro-bangladesh-cameroon-nepal',
          '/crop-calendars/arrowroot',
          '/crop-calendars/yam',
        ],
      },
      {
        paths: ['/compare/seasons/artichokes-and-yams'],
        links: [
          '/compare/crops/root-and-tuber-staples',
          '/compare/seasons/taro-bangladesh-cameroon-nepal',
          '/crop-calendars/arrowroot',
        ],
      },
      {
        paths: ['/crops/sweet-potato'],
        links: ['/crop-calendars/yam'],
      },
    ],
  ),
  {
    paths: [
      '/compare/cultivars/processing-tomatoes',
      '/compare/seasons/okra-peppers-nepal-jordan-pakistan',
    ],
    title: 'Fruiting vegetables and crop health',
    note: 'Separate crop identity and season from reported insect and virus problems.',
    links: [
      {
        href: '/compare/crops/solanaceous-vegetables',
        label:
          'Solanaceous vegetables: tomato vs eggplant vs sweet pepper vs chili pepper',
      },
      {
        href: '/crop-calendars/scarlet-eggplant',
        label: 'Scarlet Eggplant calendar',
      },
      {
        href: '/crop-calendars/tomatillo',
        label: 'Tomatillo calendar',
      },
      {
        href: '/pests/tomato-leafminer',
        label: 'Tomato Leafminer',
      },
      {
        href: '/plant-diseases/tomato-yellow-leaf-curl-virus',
        label: 'Tomato Yellow Leaf Curl Virus',
      },
    ],
  },
  ...topics(
    'Cool-season cereals',
    'Compare rye and triticale dates with related cereals and check the growing zone.',
    {
      '/compare/crops/temperate-cereals':
        'Wheat vs barley vs oats vs rye: growing conditions',
      '/compare/seasons/rye-egypt-morocco-chile-kyrgyzstan':
        'Rye in Egypt, Morocco, Kyrgyzstan and Chile',
      '/compare/seasons/triticale-clover-spring-harvests':
        'Triticale in North Africa and clover in North Korea',
      '/crop-calendars/triticale': 'Triticale calendar',
    },
    [
      {
        paths: ['/compare/cultivars/historic-bread-wheats'],
        links: [
          '/compare/crops/temperate-cereals',
          '/compare/seasons/rye-egypt-morocco-chile-kyrgyzstan',
          '/compare/seasons/triticale-clover-spring-harvests',
          '/crop-calendars/triticale',
        ],
      },
      {
        paths: ['/crops/barley'],
        links: [
          '/compare/seasons/rye-egypt-morocco-chile-kyrgyzstan',
          '/compare/seasons/triticale-clover-spring-harvests',
          '/crop-calendars/triticale',
        ],
      },
      {
        paths: ['/compare/seasons/durum-emmer-ethiopia-algeria-azerbaijan'],
        links: ['/compare/crops/temperate-cereals'],
      },
    ],
  ),
  ...topics(
    'Coffee and cocoa production',
    'Check the crop calendar and the field pest associated with coffee berries.',
    {
      '/compare/crops/tropical-beverage-crops':
        'Beverage crops: coffee vs cocoa vs tea',
      '/compare/seasons/liberia-cocoa-coffee-oil-palm':
        'Cocoa, coffee and oil palm planting in Liberia',
      '/crop-calendars/cocoa': 'Cocoa calendar',
      '/crop-calendars/coffee': 'Coffee calendar',
      '/pests/coffee-berry-borer': 'Coffee Berry Borer',
    },
    [
      {
        paths: ['/crops/arabica-coffee'],
        links: [
          '/compare/crops/tropical-beverage-crops',
          '/compare/seasons/liberia-cocoa-coffee-oil-palm',
          '/crop-calendars/cocoa',
          '/crop-calendars/coffee',
        ],
      },
      {
        paths: [
          '/compare/seasons/pineapple-plantain-liberia-equatorial-guinea',
        ],
        links: [
          '/compare/seasons/liberia-cocoa-coffee-oil-palm',
          '/crop-calendars/cocoa',
          '/crop-calendars/coffee',
          '/pests/coffee-berry-borer',
        ],
      },
      {
        paths: ['/crops/cocoa'],
        links: ['/pests/coffee-berry-borer'],
      },
    ],
  ),
  {
    paths: ['/crops/turmeric', '/compare/seasons/egypt-delta-herbs'],
    title: 'Spice harvests by crop',
    note: 'Check which part of the plant is harvested before comparing the local dates.',
    links: [
      {
        href: '/compare/crops/tropical-spices',
        label: 'Spices: black pepper vs cinnamon vs clove vs nutmeg',
      },
      {
        href: '/compare/seasons/ginger-cardamom-nepal-cameroon-guinea',
        label: 'Ginger and cardamom in Nepal, Cameroon and Guinea',
      },
      {
        href: '/crop-calendars/black-pepper',
        label: 'Black pepper calendar',
      },
      {
        href: '/crop-calendars/cardamom',
        label: 'Cardamom calendar',
      },
      {
        href: '/crop-calendars/ginger',
        label: 'Ginger calendar',
      },
    ],
  },
  ...topics(
    'Warm-season grains',
    'Compare the sorghum lines and check how the crop season overlaps with rice.',
    {
      '/compare/crops/warm-season-cereals':
        'Warm-season cereals: maize vs sorghum vs rice vs millet',
      '/cultivars/btx623-sorghum': 'BTx623',
      '/cultivars/btx642-sorghum': 'BTx642 (B35)',
      '/journal/crops/rice-sorghum-harvest-overlap':
        'Where rice and sorghum harvests overlap in the US South',
    },
    [
      {
        paths: ['/compare/cultivars/btx623-btx642-sorghum'],
        links: [
          '/compare/crops/warm-season-cereals',
          '/journal/crops/rice-sorghum-harvest-overlap',
        ],
      },
      {
        paths: ['/compare/regions/corn-grain-iowa-illinois-indiana'],
        links: [
          '/compare/crops/warm-season-cereals',
          '/cultivars/btx623-sorghum',
          '/cultivars/btx642-sorghum',
          '/journal/crops/rice-sorghum-harvest-overlap',
        ],
      },
    ],
  ),
  {
    paths: [
      '/quality-measurements/visual-defect-inspection',
      '/post-harvest-defects/storage-rot',
    ],
    title: 'Apple cultivar and storage defects',
    note: 'Compare the cultivar with the location and appearance of damage after storage.',
    links: [
      {
        href: '/compare/cultivars/apple-cultivars',
        label:
          'Apple cultivars: Golden Delicious vs Gala vs Granny Smith vs Fuji vs Honeycrisp',
      },
      {
        href: '/post-harvest-defects/internal-browning',
        label: 'Internal Browning',
      },
      {
        href: '/post-harvest-defects/superficial-scald',
        label: 'Superficial Scald',
      },
      {
        href: '/post-harvest-defects/water-core',
        label: 'Water-Core',
      },
    ],
  },
  {
    paths: [
      '/compare/countries/asia-rice-economies',
      '/irrigation/alternate-wetting-and-drying',
    ],
    title: 'Rice varieties and pest observations',
    note: 'Verify the variety name and distinguish insect records from calendar observations.',
    links: [
      {
        href: '/compare/cultivars/green-revolution-rices',
        label:
          'Rice varieties: IR8 vs IR64 vs IR36 vs Koshihikari vs Nipponbare',
      },
      {
        href: '/pests/brown-planthopper',
        label: 'Brown Planthopper',
      },
    ],
  },
  {
    paths: [
      '/compare/countries/americas-grain-exporters',
      '/compare/regions/winter-wheat-kansas-texas-nebraska',
    ],
    title: 'Wheat in Canada and Australia',
    note: 'Review the regional harvest figures before comparing national sales.',
    links: [
      {
        href: '/compare/regions/alberta-saskatchewan-wheat',
        label: 'Alberta vs Saskatchewan wheat production',
      },
      {
        href: '/compare/regions/new-south-wales-western-australia-wheat',
        label: 'New South Wales vs Western Australia wheat sales',
      },
      {
        href: '/journal/data/wheat-output-and-sales-on-the-prairies-and-in-australia',
        label: 'What a wheat buyer can learn from two close sales totals',
      },
    ],
  },
  {
    paths: [
      '/compare/cultivars/malting-and-reference-barleys',
      '/compare/countries/oceania-producers',
    ],
    title: 'Australian cereal regions',
    note: 'Check the two states and compare barley area with regional wheat data.',
    links: [
      {
        href: '/compare/regions/australian-barley-yield-and-area',
        label: 'Barley in four Australian states',
      },
      {
        href: '/countries/australia/regions/new-south-wales',
        label: 'New South Wales',
      },
      {
        href: '/countries/australia/regions/western-australia',
        label: 'Western Australia',
      },
    ],
  },
  ...topics(
    'Brazilian soybean and maize figures',
    'Compare harvested area and yield before interpreting a national total.',
    {
      '/compare/regions/brazil-soybean-yields-and-maize-area':
        'Soybeans in three Brazilian states',
      '/journal/markets/brazil-us-soybean-production-and-yield':
        'Why Brazil produced more soybeans than the US in 2024',
    },
    [
      {
        paths: ['/countries/brazil/regions'],
        links: ['/journal/markets/brazil-us-soybean-production-and-yield'],
      },
      {
        paths: ['/compare/countries/americas-grain-exporters'],
        links: [
          '/compare/regions/brazil-soybean-yields-and-maize-area',
          '/journal/markets/brazil-us-soybean-production-and-yield',
        ],
      },
      {
        paths: ['/countries/brazil'],
        links: ['/compare/regions/brazil-soybean-yields-and-maize-area'],
      },
    ],
  ),
  {
    paths: [
      '/agricultural-authorities/canada-ab-agi',
      '/compare/regions/corn-silage-nebraska-minnesota-south-dakota',
    ],
    title: 'Canadian forage and regional data',
    note: 'Use the regional directory and compare forage output with each province’s coverage.',
    links: [
      {
        href: '/compare/regions/canada-silage-corn-and-hay',
        label: 'Silage corn in four Canadian provinces',
      },
      {
        href: '/countries/canada/regions',
        label: 'Canada — subnational regions',
      },
      {
        href: '/countries/canada/regions/british-columbia',
        label: 'British Columbia',
      },
    ],
  },
  {
    paths: ['/agricultural-authorities/united-states-ia-idals'],
    title: 'Midwestern grain and fieldwork',
    note: 'Locate each state, then compare grain yields and the progress report.',
    links: [
      {
        href: '/compare/regions/corn-grain-iowa-illinois-indiana',
        label: 'Corn grain yields in Iowa, Illinois and Indiana',
      },
      {
        href: '/compare/regions/soybeans-illinois-iowa-indiana',
        label: 'Soybean yields in Illinois, Iowa and Indiana',
      },
      {
        href: '/countries/united-states/regions/illinois',
        label: 'Illinois',
      },
      {
        href: '/countries/united-states/regions/indiana',
        label: 'Indiana',
      },
      {
        href: '/journal/data/iowa-corn-soybean-fieldwork',
        label: 'When Iowa corn and soybean fieldwork overlaps',
      },
    ],
  },
  {
    paths: [
      '/agricultural-authorities/united-states-sd-danr',
      '/compare/regions/spring-wheat-dakotas-minnesota',
    ],
    title: 'Silage and dairy regions',
    note: 'Distinguish corn harvested for silage from grain in regional data.',
    links: [
      {
        href: '/compare/regions/corn-silage-nebraska-minnesota-south-dakota',
        label: 'Corn silage yields in Nebraska, Minnesota and South Dakota',
      },
      {
        href: '/countries/united-states/regions/wisconsin',
        label: 'Wisconsin',
      },
    ],
  },
  ...topics(
    'Common wheat and spelt',
    'Find Lublin and check the cereal category used in the cross-border comparison.',
    {
      '/compare/regions/france-lublin-common-wheat-spelt':
        'Common wheat in northern France and Lublin',
      '/countries/poland/regions': 'Poland — subnational regions',
      '/countries/poland/regions/lublin': 'Lublin',
    },
    [
      {
        paths: ['/countries/poland'],
        links: ['/compare/regions/france-lublin-common-wheat-spelt'],
      },
      {
        paths: ['/compare/regions/germany-regional-barley-yields'],
        links: [
          '/compare/regions/france-lublin-common-wheat-spelt',
          '/countries/poland/regions',
          '/countries/poland/regions/lublin',
        ],
      },
    ],
  ),
  {
    paths: ['/agricultural-authorities/germany-bmleh'],
    title: 'Barley regions in Germany',
    note: 'Check state-level records and the scope of the barley comparison.',
    links: [
      {
        href: '/compare/regions/germany-regional-barley-yields',
        label: 'Barley yields in four German states',
      },
      {
        href: '/countries/germany/regions',
        label: 'Germany — subnational regions',
      },
      {
        href: '/countries/germany/regions/bavaria',
        label: 'Bavaria',
      },
      {
        href: '/countries/germany/regions/lower-saxony',
        label: 'Lower Saxony',
      },
    ],
  },
  ...topics(
    'Sugarcane in India',
    'Connect state records with the sugarcane benchmark and its reporting period.',
    {
      '/compare/regions/gujarat-uttar-pradesh-sugarcane':
        'Gujarat vs Uttar Pradesh sugarcane',
      '/countries/india/regions/gujarat': 'Gujarat',
      '/countries/india/regions/uttar-pradesh': 'Uttar Pradesh',
    },
    [
      {
        paths: ['/compare/countries/south-asia-vs-southeast-asia'],
        links: [
          '/compare/regions/gujarat-uttar-pradesh-sugarcane',
          '/countries/india/regions/gujarat',
          '/countries/india/regions/uttar-pradesh',
        ],
      },
      {
        paths: ['/countries/india'],
        links: ['/compare/regions/gujarat-uttar-pradesh-sugarcane'],
      },
    ],
  ),
  {
    paths: [
      '/compare/countries/eu-major-producers',
      '/compare/authorities/geographical-indications-italy-turkiye',
    ],
    title: 'Italian and Spanish cereals',
    note: 'Locate the contributing regions before comparing cereal yields.',
    links: [
      {
        href: '/compare/regions/italy-spain-regional-cereals',
        label: 'Cereal potential in four regions of Italy and Spain',
      },
      {
        href: '/countries/italy/regions',
        label: 'Italy — subnational regions',
      },
      {
        href: '/countries/spain/regions',
        label: 'Spain — subnational regions',
      },
    ],
  },
  {
    paths: ['/agricultural-authorities/united-states-sd-danr'],
    title: 'Northern Plains crops',
    note: 'Compare spring wheat and oil sunflower within their respective state groups.',
    links: [
      {
        href: '/compare/regions/oil-sunflower-north-south-dakota',
        label: 'Oil sunflower yields in the Dakotas',
      },
      {
        href: '/compare/regions/spring-wheat-dakotas-minnesota',
        label: 'Spring wheat yields in Minnesota and the Dakotas',
      },
    ],
  },
  {
    paths: [
      '/agricultural-authorities/united-states-odaff',
      '/compare/regions/upland-cotton-florida-texas-kansas',
    ],
    title: 'Grain in the southern Plains',
    note: 'Review the state mix for sorghum and winter wheat before comparing yields.',
    links: [
      {
        href: '/compare/regions/sorghum-kansas-texas-nebraska',
        label: 'Grain sorghum yields in Kansas, Texas and Nebraska',
      },
      {
        href: '/compare/regions/winter-wheat-kansas-texas-nebraska',
        label: 'Winter wheat yields in Kansas, Texas and Nebraska',
      },
    ],
  },
  {
    paths: ['/compare/crops/sugar-crops'],
    title: 'Sugar beet output and processing',
    note: 'Check the regional beet figures before interpreting recovered products.',
    links: [
      {
        href: '/compare/regions/sugarbeets-minnesota-north-dakota-nebraska',
        label: 'Sugarbeet yields in Minnesota, North Dakota and Nebraska',
      },
    ],
  },
  {
    paths: [
      '/agricultural-authorities/united-states-fl-fdacs',
      '/compare/cultivars/acala-pima-fibre',
    ],
    title: 'Upland cotton in US reports',
    note: 'Distinguish lint yield and the growing season in the states included in the comparison.',
    links: [
      {
        href: '/compare/regions/upland-cotton-florida-texas-kansas',
        label: 'Upland cotton yields in Florida, Texas and Kansas',
      },
      {
        href: '/countries/united-states/regions/florida',
        label: 'Florida',
      },
      {
        href: '/crop-calendars/upland-cotton',
        label: 'Upland Cotton calendar',
      },
    ],
  },
  ...topics(
    'Two crops called artichoke',
    'Check the separate calendars before comparing a flower head with an edible tuber.',
    {
      '/compare/seasons/artichokes-and-yams':
        'Artichoke and yam harvests across two continents',
      '/crop-calendars/artichoke': 'Artichoke calendar',
      '/crop-calendars/jerusalem-artichoke': 'Jerusalem Artichoke calendar',
    },
    [
      {
        paths: ['/compare/seasons/taro-bangladesh-cameroon-nepal'],
        links: [
          '/compare/seasons/artichokes-and-yams',
          '/crop-calendars/artichoke',
          '/crop-calendars/jerusalem-artichoke',
        ],
      },
      {
        paths: ['/crops/jerusalem-artichoke'],
        links: [
          '/compare/seasons/artichokes-and-yams',
          '/crop-calendars/artichoke',
        ],
      },
      {
        paths: ['/crops/artichoke'],
        links: ['/crop-calendars/jerusalem-artichoke'],
      },
    ],
  ),
  {
    paths: [
      '/compare/seasons/timor-leste-lowland-harvests',
      '/compare/seasons/lemon-equatorial-guinea-chile-jordan',
    ],
    title: 'Tropical fruit growing zones',
    note: 'Check where a local fruit season differs from the wider country coverage.',
    links: [
      {
        href: '/compare/seasons/avocado-papaya-madagascar-timor-leste',
        label:
          'Avocado and papaya in Madagascar, Chile, Mauritius and Timor-Leste',
      },
      {
        href: '/compare/seasons/equatorial-guinea-mango',
        label: 'Island and mainland mango seasons in Equatorial Guinea',
      },
      {
        href: '/compare/seasons/pineapple-plantain-liberia-equatorial-guinea',
        label: 'Pineapple and plantain in Liberia and Equatorial Guinea',
      },
    ],
  },
  {
    paths: [
      '/compare/seasons/orange-timor-leste-jordan-eritrea',
      '/compare/seasons/pineapple-plantain-liberia-equatorial-guinea',
    ],
    title: 'Fruit calendars with long harvest periods',
    note: 'Compare annual coverage with shorter picking periods in individual growing zones.',
    links: [
      {
        href: '/compare/seasons/banana-coconut-harvest-windows',
        label: 'Banana and coconut harvests across tropical regions',
      },
      {
        href: '/compare/seasons/citrus-date-palm-calendar-limits',
        label: 'Citrus and date palm across five growing zones',
      },
      {
        href: '/compare/seasons/timor-leste-lowland-harvests',
        label: 'Arrowroot, jackfruit and two spinaches in Timor-Leste',
      },
    ],
  },
  {
    paths: [
      '/compare/seasons/flax-eritrea-ethiopia-nepal-azerbaijan',
      '/compare/seasons/mustard-fenugreek-nepal-bangladesh-myanmar',
    ],
    title: 'Oilseed planting seasons',
    note: 'Compare the planting and harvest windows for sesame, niger seed and castor bean.',
    links: [
      {
        href: '/compare/seasons/castor-bean-morocco-pakistan-zambia',
        label: 'Castor bean in Morocco, Pakistan, Zambia and Zimbabwe',
      },
      {
        href: '/compare/seasons/sesame-nepal-pakistan-ethiopia-sudan',
        label: 'Sesame from the Terai to Central Punjab and northeast Africa',
      },
      {
        href: '/crop-calendars/niger-seed',
        label: 'Niger Seed calendar',
      },
    ],
  },
  {
    paths: [
      '/compare/seasons/cotton-eritrea-senegal-nepal-pakistan',
      '/compare/seasons/okra-peppers-nepal-jordan-pakistan',
    ],
    title: 'Jute and cotton calendars',
    note: 'Distinguish fibre crops from jute mallow before selecting a harvest period.',
    links: [
      {
        href: '/compare/seasons/cotton-jute-and-mallow',
        label: 'Upland cotton, jute and jute mallow harvests',
      },
      {
        href: '/crop-calendars/jute',
        label: 'Jute calendar',
      },
      {
        href: '/crop-calendars/jute-mallow',
        label: 'Jute Mallow calendar',
      },
    ],
  },
  {
    paths: [
      '/compare/seasons/ginger-cardamom-nepal-cameroon-guinea',
      '/compare/crops/tropical-spices',
    ],
    title: 'Egyptian herbs and seed spices',
    note: 'Check individual seed harvests alongside the Delta herb comparison.',
    links: [
      {
        href: '/compare/seasons/egypt-delta-herbs',
        label: 'Dill, black cumin, parsley and purslane in Egypt',
      },
      {
        href: '/crop-calendars/anise',
        label: 'Anise calendar',
      },
      {
        href: '/crop-calendars/black-cumin',
        label: 'Black Cumin calendar',
      },
      {
        href: '/crop-calendars/caraway',
        label: 'Caraway calendar',
      },
    ],
  },
  {
    paths: [
      '/compare/seasons/peach-cherry-jordan-chile',
      '/compare/crops/stone-fruits',
    ],
    title: 'Orchards by elevation',
    note: 'Compare where fruit and nut harvests shift between lowlands and highlands.',
    links: [
      {
        href: '/compare/seasons/eritrea-hazelnut-highland-lowland',
        label: 'Highland and lowland hazelnut harvests in Eritrea',
      },
      {
        href: '/compare/seasons/jordan-highland-fruit',
        label: 'Guava, fig and pomegranate in Jordan’s Northern Highlands',
      },
      {
        href: '/crop-calendars/hazelnut',
        label: 'Hazelnut calendar',
      },
    ],
  },
  ...topics(
    'Fruit harvest intervals',
    'Inspect the individual citrus and pear calendars behind the comparison.',
    {
      '/compare/seasons/mandarin-grapefruit-pear-harvests':
        'Mandarin, grapefruit and pear calendars across three countries',
      '/crop-calendars/grapefruit': 'Grapefruit calendar',
      '/crop-calendars/mandarin': 'Mandarin calendar',
      '/crop-calendars/pear': 'Pear calendar',
    },
    [
      {
        paths: ['/compare/crops/citrus-fruits'],
        links: [
          '/compare/seasons/mandarin-grapefruit-pear-harvests',
          '/crop-calendars/mandarin',
          '/crop-calendars/pear',
        ],
      },
      {
        paths: ['/compare/crops/pome-fruits'],
        links: [
          '/compare/seasons/mandarin-grapefruit-pear-harvests',
          '/crop-calendars/grapefruit',
          '/crop-calendars/mandarin',
        ],
      },
    ],
  ),
  ...topics(
    'Local horticultural seasons',
    'Compare short picking periods across fruit and vegetable growing zones.',
    {
      '/compare/seasons/mauritius-lychee-asparagus':
        'Lychee and asparagus calendars in Mauritius',
      '/compare/seasons/okra-peppers-nepal-jordan-pakistan':
        'Okra and sweet pepper in Nepal, Jordan and Pakistan',
    },
    [
      {
        paths: ['/compare/seasons/bitter-gourd-eggplant-tomatillo'],
        links: [
          '/compare/seasons/mauritius-lychee-asparagus',
          '/compare/seasons/okra-peppers-nepal-jordan-pakistan',
        ],
      },
      {
        paths: ['/compare/seasons/bottle-gourd-bangladesh-egypt-mauritius'],
        links: ['/compare/seasons/mauritius-lychee-asparagus'],
      },
      {
        paths: ['/compare/seasons/pumpkin-cucumber-chile-azerbaijan-cameroon'],
        links: ['/compare/seasons/okra-peppers-nepal-jordan-pakistan'],
      },
    ],
  ),
  {
    paths: [
      '/compare/seasons/eritrea-hazelnut-highland-lowland',
      '/compare/crops/tree-nuts',
    ],
    title: 'Nut and oil crop seasons',
    note: 'Open a local cashew or olive calendar and compare the selected harvests.',
    links: [
      {
        href: '/compare/seasons/olive-and-cashew-chile-jordan-kenya-zambia',
        label: 'Olive and cashew calendars in four countries',
      },
      {
        href: '/crop-calendars/cashew',
        label: 'Cashew calendar',
      },
      {
        href: '/crop-calendars/olive',
        label: 'Olive calendar',
      },
    ],
  },
  {
    paths: [
      '/compare/regions/sugarbeets-minnesota-north-dakota-nebraska',
      '/compare/regions/gujarat-uttar-pradesh-sugarcane',
    ],
    title: 'Sugarcane by growing zone',
    note: 'Compare timing with the separate regional production figures.',
    links: [
      {
        href: '/compare/seasons/sugarcane-bangladesh-pakistan-ethiopia',
        label: 'Sugarcane calendars in Bangladesh, Pakistan and Ethiopia',
      },
      {
        href: '/crop-calendars/sugarcane',
        label: 'Sugarcane calendar',
      },
    ],
  },
  {
    paths: ['/agricultural-authorities/australia-nsw-dpird'],
    title: 'Australian state profiles',
    note: 'Locate Queensland and Victoria in the national regional directory.',
    links: [
      {
        href: '/countries/australia/regions',
        label: 'Australia — subnational regions',
      },
      {
        href: '/countries/australia/regions/queensland',
        label: 'Queensland',
      },
      {
        href: '/countries/australia/regions/victoria',
        label: 'Victoria',
      },
    ],
  },
  {
    paths: [
      '/agricultural-authorities/australia-sa-pirsa',
      '/agricultural-authorities/australia-tas-nre',
    ],
    title: 'Southern Australian agriculture',
    note: 'Review regional crop coverage for South Australia and Tasmania.',
    links: [
      {
        href: '/countries/australia/regions/south-australia',
        label: 'South Australia',
      },
      {
        href: '/countries/australia/regions/tasmania',
        label: 'Tasmania',
      },
    ],
  },
  {
    paths: [
      '/commodity-products/orange-juice',
      '/compare/regions/brazil-soybean-yields-and-maize-area',
    ],
    title: 'Brazilian orange regions',
    note: 'Check the state profiles against the geographical scope of the orange comparison.',
    links: [
      {
        href: '/countries/brazil/regions',
        label: 'Brazil — subnational regions',
      },
      {
        href: '/countries/brazil/regions/bahia',
        label: 'Bahia',
      },
      {
        href: '/countries/brazil/regions/sao-paulo',
        label: 'São Paulo',
      },
    ],
  },
  {
    paths: ['/agricultural-authorities/brazil-mapa'],
    title: 'Grain and oilseed regions in Brazil',
    note: 'Check the states covered before applying a national production figure.',
    links: [
      {
        href: '/countries/brazil/regions/goias',
        label: 'Goiás',
      },
      {
        href: '/countries/brazil/regions/mato-grosso',
        label: 'Mato Grosso',
      },
      {
        href: '/countries/brazil/regions/minas-gerais',
        label: 'Minas Gerais',
      },
    ],
  },
  {
    paths: ['/compare/regions/bahia-sao-paulo-oranges'],
    title: 'Southern Brazilian agriculture',
    note: 'Inspect the state records separately for the two southern producers.',
    links: [
      {
        href: '/countries/brazil/regions/parana',
        label: 'Paraná',
      },
      {
        href: '/countries/brazil/regions/rio-grande-do-sul',
        label: 'Rio Grande do Sul',
      },
    ],
  },
  {
    paths: ['/compare/countries/americas-grain-exporters'],
    title: 'Canadian provincial benchmarks',
    note: 'Compare the commodity coverage available in each province.',
    links: [
      {
        href: '/countries/canada/regions/manitoba',
        label: 'Manitoba',
      },
      {
        href: '/countries/canada/regions/ontario',
        label: 'Ontario',
      },
      {
        href: '/countries/canada/regions/quebec',
        label: 'Quebec',
      },
    ],
  },
  ...topics(
    'Northern and western France',
    'Find the reporting region behind a French cereal figure.',
    {
      '/countries/france/regions/bretagne': 'Bretagne',
      '/countries/france/regions/hauts-de-france': 'Hauts-de-France',
      '/countries/france/regions/normandie': 'Normandie',
    },
    [
      {
        paths: ['/compare/countries/eastern-europe-producers'],
        links: [
          '/countries/france/regions/bretagne',
          '/countries/france/regions/hauts-de-france',
          '/countries/france/regions/normandie',
        ],
      },
      {
        paths: ['/compare/countries/eu-major-producers'],
        links: [
          '/countries/france/regions/bretagne',
          '/countries/france/regions/normandie',
        ],
      },
    ],
  ),
  {
    paths: ['/compare/regions/italy-spain-regional-cereals'],
    title: 'Regional agriculture in France',
    note: 'Check the boundaries and crop series of the French regions.',
    links: [
      {
        href: '/countries/france/regions/centre-val-de-loire',
        label: 'Centre-Val de Loire',
      },
      {
        href: '/countries/france/regions/grand-est',
        label: 'Grand Est',
      },
      {
        href: '/countries/france/regions/nouvelle-aquitaine',
        label: 'Nouvelle-Aquitaine',
      },
      {
        href: '/countries/france/regions/occitanie',
        label: 'Occitanie',
      },
    ],
  },
  {
    paths: ['/agricultural-authorities/germany-bmleh'],
    title: 'German state crop records',
    note: 'Trace regional variation in cereals to individual state profiles.',
    links: [
      {
        href: '/countries/germany/regions/mecklenburg-vorpommern',
        label: 'Mecklenburg-Vorpommern',
      },
      {
        href: '/countries/germany/regions/north-rhine-westphalia',
        label: 'North Rhine-Westphalia',
      },
    ],
  },
  {
    paths: ['/compare/seasons/sugarcane-bangladesh-pakistan-ethiopia'],
    title: 'Indian agricultural states',
    note: 'Check other state profiles before interpreting a sugarcane result as a national figure.',
    links: [
      {
        href: '/countries/india/regions/karnataka',
        label: 'Karnataka',
      },
      {
        href: '/countries/india/regions/maharashtra',
        label: 'Maharashtra',
      },
    ],
  },
  {
    paths: ['/agricultural-authorities/italy-masaf'],
    title: 'Southern Italian agriculture',
    note: 'Check the regions of southern Italy when comparing crop specialisation.',
    links: [
      {
        href: '/countries/italy/regions/apulia',
        label: 'Apulia',
      },
      {
        href: '/countries/italy/regions/sicily',
        label: 'Sicily',
      },
    ],
  },
  {
    paths: ['/agricultural-authorities/italy-masaf'],
    title: 'Northern Italian production',
    note: 'Locate each region before matching crop reports and reference years.',
    links: [
      {
        href: '/countries/italy/regions/emilia-romagna',
        label: 'Emilia-Romagna',
      },
      {
        href: '/countries/italy/regions/lombardy',
        label: 'Lombardy',
      },
      {
        href: '/countries/italy/regions/veneto',
        label: 'Veneto',
      },
    ],
  },
  {
    paths: ['/compare/countries/eu-major-producers'],
    title: 'Crop production in Spain',
    note: 'Trace Spanish production totals to the regions covered by the comparison.',
    links: [
      {
        href: '/countries/spain/regions/andalusia',
        label: 'Andalusia',
      },
      {
        href: '/countries/spain/regions/aragon',
        label: 'Aragon',
      },
      {
        href: '/countries/spain/regions/castilla-la-mancha',
        label: 'Castilla-La Mancha',
      },
      {
        href: '/countries/spain/regions/castilla-y-leon',
        label: 'Castilla y León',
      },
    ],
  },
  ...topics(
    'Western US state profiles',
    'Check which crops are recorded for California and Washington.',
    {
      '/countries/united-states/regions/california': 'California',
      '/countries/united-states/regions/washington': 'Washington',
    },
    [
      {
        paths: ['/compare/cultivars/apple-cultivars'],
        links: ['/countries/united-states/regions/california'],
      },
      {
        paths: ['/agricultural-authorities/united-states-canada-cdfa'],
        links: [
          '/countries/united-states/regions/california',
          '/countries/united-states/regions/washington',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/seasons/pigeon-pea-clover-winter-overlap',
      '/compare/seasons/grass-pea-nepal-ethiopia-guar-pakistan',
    ],
    title: 'Other pulse seasons',
    note: 'Check the local dates for three contrasting grain legumes.',
    links: [
      {
        href: '/crop-calendars/bambara-groundnut',
        label: 'Bambara Groundnut calendar',
      },
      {
        href: '/crop-calendars/black-gram',
        label: 'Black Gram calendar',
      },
      {
        href: '/crop-calendars/lupin',
        label: 'Lupin calendar',
      },
    ],
  },
  {
    paths: [
      '/compare/seasons/rye-egypt-morocco-chile-kyrgyzstan',
      '/compare/seasons/triticale-clover-spring-harvests',
    ],
    title: 'Small grain and pseudocereal dates',
    note: 'Check harvest calendars before combining crops with different season lengths.',
    links: [
      {
        href: '/crop-calendars/buckwheat',
        label: 'Buckwheat calendar',
      },
      {
        href: '/crop-calendars/quinoa',
        label: 'Quinoa calendar',
      },
      {
        href: '/crop-calendars/teff',
        label: 'Teff calendar',
      },
    ],
  },
  {
    paths: ['/compare/seasons/spinach-jordan-nepal-korea'],
    title: 'Herb and leaf harvests',
    note: 'Compare picking periods for four culinary crops.',
    links: [
      {
        href: '/crop-calendars/celery',
        label: 'Celery calendar',
      },
      {
        href: '/crop-calendars/chives',
        label: 'Chives calendar',
      },
      {
        href: '/crop-calendars/dill',
        label: 'Dill calendar',
      },
      {
        href: '/crop-calendars/parsley',
        label: 'Parsley calendar',
      },
    ],
  },
  {
    paths: [
      '/compare/seasons/sesame-nepal-pakistan-ethiopia-sudan',
      '/compare/crops/tropical-spices',
    ],
    title: 'Seed and rhizome calendars',
    note: 'Select the crop used as a seed spice or rhizome before comparing dates.',
    links: [
      {
        href: '/crop-calendars/coriander',
        label: 'Coriander calendar',
      },
      {
        href: '/crop-calendars/cumin',
        label: 'Cumin calendar',
      },
      {
        href: '/crop-calendars/turmeric',
        label: 'Turmeric calendar',
      },
    ],
  },
  {
    paths: [
      '/compare/seasons/olive-and-cashew-chile-jordan-kenya-zambia',
      '/compare/seasons/peach-cherry-jordan-chile',
    ],
    title: 'Other orchard crop seasons',
    note: 'Check pomegranate and fig dates for a local orchard comparison.',
    links: [
      {
        href: '/crop-calendars/fig',
        label: 'Fig calendar',
      },
      {
        href: '/crop-calendars/pomegranate',
        label: 'Pomegranate calendar',
      },
    ],
  },
  {
    paths: [
      '/compare/crops/warm-season-cereals',
      '/compare/regions/sorghum-kansas-texas-nebraska',
    ],
    title: 'Small-grain millet calendars',
    note: 'Keep the millet species visible when comparing growing periods.',
    links: [
      {
        href: '/crop-calendars/finger-millet',
        label: 'Finger Millet calendar',
      },
      {
        href: '/crop-calendars/fonio',
        label: 'Fonio calendar',
      },
      {
        href: '/crop-calendars/foxtail-millet',
        label: 'Foxtail Millet calendar',
      },
    ],
  },
  ...topics(
    'Tropical fruit records',
    'Look for a concentrated harvest as well as zones with annual coverage.',
    {
      '/crop-calendars/guava': 'Guava calendar',
      '/crop-calendars/jackfruit': 'Jackfruit calendar',
      '/crop-calendars/mango': 'Mango calendar',
    },
    [
      {
        paths: ['/compare/seasons/avocado-papaya-madagascar-timor-leste'],
        links: [
          '/crop-calendars/guava',
          '/crop-calendars/jackfruit',
          '/crop-calendars/mango',
        ],
      },
      {
        paths: ['/compare/seasons/equatorial-guinea-mango'],
        links: ['/crop-calendars/guava', '/crop-calendars/jackfruit'],
      },
    ],
  ),
  ...topics(
    'Tropical perennial crops',
    'Compare local crop records and check the harvesting season of each perennial.',
    {
      '/crop-calendars/oil-palm': 'Oil palm calendar',
      '/crop-calendars/pineapple': 'Pineapple calendar',
      '/crop-calendars/plantain': 'Plantain calendar',
    },
    [
      {
        paths: ['/compare/seasons/banana-coconut-harvest-windows'],
        links: [
          '/crop-calendars/oil-palm',
          '/crop-calendars/pineapple',
          '/crop-calendars/plantain',
        ],
      },
      {
        paths: ['/compare/seasons/liberia-cocoa-coffee-oil-palm'],
        links: ['/crop-calendars/pineapple', '/crop-calendars/plantain'],
      },
      {
        paths: ['/compare/seasons/timor-leste-lowland-harvests'],
        links: ['/crop-calendars/oil-palm'],
      },
    ],
  ),
  {
    paths: [
      '/crops/berseem-clover',
      '/compare/seasons/pigeon-pea-clover-winter-overlap',
    ],
    title: 'Clover harvest calendars',
    note: 'Check each clover species before comparing reported harvest periods.',
    links: [
      {
        href: '/crop-calendars/red-clover',
        label: 'Red Clover calendar',
      },
      {
        href: '/crop-calendars/white-clover',
        label: 'White Clover calendar',
      },
    ],
  },
  {
    paths: ['/commodity-grades/usda-soybean-grades'],
    title: 'Reference soybeans',
    note: 'Check each soybean line before interpreting a trial or regional report.',
    links: [
      {
        href: '/cultivars/forrest-soybean',
        label: 'Forrest',
      },
      {
        href: '/cultivars/lee-soybean',
        label: 'Lee',
      },
      {
        href: '/cultivars/williams-82',
        label: 'Williams 82',
      },
    ],
  },
  {
    paths: ['/commodity-grades/usda-barley-grades'],
    title: 'Barley varieties',
    note: 'Identify the trial material separately from the grade or regional benchmark.',
    links: [
      {
        href: '/cultivars/golden-promise',
        label: 'Golden Promise',
      },
      {
        href: '/cultivars/maris-otter',
        label: 'Maris Otter',
      },
      {
        href: '/cultivars/morex-barley',
        label: 'Morex',
      },
      {
        href: '/cultivars/optic-barley',
        label: 'Optic',
      },
    ],
  },
  {
    paths: [
      '/compare/cultivars/historic-bread-wheats',
      '/compare/regions/alberta-saskatchewan-wheat',
    ],
    title: 'Wheat field observations',
    note: 'Distinguish a reported yield treatment from the identification of a field pest.',
    links: [
      {
        href: '/journal/crops/wheat-cassava-yield-treatments',
        label: 'What a yield gap means in wheat and cassava trials',
      },
      {
        href: '/pests/russian-wheat-aphid',
        label: 'Russian Wheat Aphid',
      },
    ],
  },
  {
    paths: ['/compare/breeds/zebu-cattle-breeds', '/breeds/gir-cattle'],
    title: 'Other bovine species',
    note: 'Check species identity before applying a cattle performance measure.',
    links: [
      {
        href: '/livestock/bison',
        label: 'Bison',
      },
      {
        href: '/livestock/yak',
        label: 'Yak',
      },
    ],
  },
  {
    paths: ['/compare/breeds/draught-horse-breeds', '/livestock/yak'],
    title: 'Working animals',
    note: 'Check species and working roles before comparing draught systems.',
    links: [
      {
        href: '/livestock/camels',
        label: 'Camels',
      },
      {
        href: '/livestock/donkeys',
        label: 'Donkeys',
      },
    ],
  },
  {
    paths: ['/livestock/pheasant', '/livestock/quail'],
    title: 'Farmed birds',
    note: 'Compare production objectives across the poultry and farmed bird profiles.',
    links: [
      {
        href: '/livestock/geese',
        label: 'Geese',
      },
      {
        href: '/livestock/ostrich',
        label: 'Ostrich',
      },
    ],
  },
  {
    paths: ['/livestock/goats', '/breeds/tamworth-pig'],
    title: 'Small livestock production',
    note: 'Check the rabbit profile for a different small livestock system.',
    links: [
      {
        href: '/livestock/rabbits',
        label: 'Rabbits',
      },
    ],
  },
  {
    paths: [
      '/compare/crops/fibre-crops',
      '/compare/cultivars/acala-pima-fibre',
    ],
    title: 'Cotton in the field',
    note: 'Check the crop season and the identity of the cotton pest.',
    links: [
      {
        href: '/pests/boll-weevil',
        label: 'Boll Weevil',
      },
    ],
  },
  {
    paths: ['/compare/cultivars/public-maize-inbreds'],
    title: 'Maize health records',
    note: 'Keep the rootworm profile separate from the maize disease record.',
    links: [
      {
        href: '/pests/western-corn-rootworm',
        label: 'Western Corn Rootworm',
      },
      {
        href: '/plant-diseases/maize-lethal-necrosis',
        label: 'Maize Lethal Necrosis',
      },
    ],
  },
  {
    paths: [
      '/crops/plantain',
      '/compare/seasons/banana-coconut-harvest-windows',
    ],
    title: 'Banana and plantain health',
    note: 'Check the host and its calendar when interpreting a disease report.',
    links: [
      {
        href: '/plant-diseases/panama-disease',
        label: 'Panama Disease',
      },
    ],
  },
  {
    paths: ['/compare/cultivars/reference-soybeans'],
    title: 'Soybean disease profiles',
    note: 'Check the reported disease before connecting field observations with a harvest.',
    links: [
      {
        href: '/plant-diseases/soybean-rust',
        label: 'Soybean Rust',
      },
      {
        href: '/plant-diseases/sudden-death-syndrome',
        label: 'Sudden Death Syndrome',
      },
    ],
  },
  {
    paths: ['/plant-nutrition/boron', '/plant-nutrition/zinc'],
    title: 'Elements in crop nutrition',
    note: 'Check the role and evidence for each element before comparing nutrient requirements.',
    links: [
      {
        href: '/plant-nutrition/cobalt',
        label: 'Cobalt',
      },
      {
        href: '/plant-nutrition/nickel',
        label: 'Nickel',
      },
      {
        href: '/plant-nutrition/silicon',
        label: 'Silicon',
      },
    ],
  },
  ...topics(
    'Tuber inspection',
    'Distinguish surface colour changes from visible sprout growth.',
    {
      '/post-harvest-defects/greening': 'Greening',
      '/post-harvest-defects/sprouting': 'Sprouting',
    },
    [
      {
        paths: ['/compare/crops/root-and-tuber-staples'],
        links: ['/post-harvest-defects/sprouting'],
      },
      {
        paths: ['/compare/seasons/sweet-potato-bangladesh-djibouti-cameroon'],
        links: [
          '/post-harvest-defects/greening',
          '/post-harvest-defects/sprouting',
        ],
      },
    ],
  ),
  {
    paths: [
      '/quality-measurements/titratable-acidity-titration',
      '/compare/cultivars/apple-cultivars',
    ],
    title: 'Fruit maturity measurements',
    note: 'Review colour, firmness and soluble solids as separate measurements.',
    links: [
      {
        href: '/quality-measurements/colorimeter',
        label: 'Colorimeter',
      },
      {
        href: '/quality-measurements/penetrometer',
        label: 'Penetrometer',
      },
      {
        href: '/quality-measurements/refractometer',
        label: 'Refractometer',
      },
    ],
  },
  {
    paths: [
      '/post-harvest-defects/senescence',
      '/compare/seasons/avocado-papaya-madagascar-timor-leste',
    ],
    title: 'Fruit storage observations',
    note: 'Distinguish gas production from respiration when reading storage records.',
    links: [
      {
        href: '/quality-measurements/ethylene-measurement',
        label: 'Ethylene Measurement',
      },
      {
        href: '/quality-measurements/respiration-measurement',
        label: 'Respiration Measurement',
      },
    ],
  },
  {
    paths: [
      '/quality-measurements/grain-probe-sampling',
      '/commodity-grades/usda-barley-grades',
    ],
    title: 'Grain mass and volume',
    note: 'Distinguish mass per volume from mass per counted set of kernels.',
    links: [
      {
        href: '/quality-measurements/test-weight-apparatus',
        label: 'Test-Weight Apparatus',
      },
      {
        href: '/quality-measurements/thousand-kernel-weight-count',
        label: 'Thousand Kernel Weight Count',
      },
    ],
  },
  {
    paths: [
      '/processing/fruit-drying',
      '/quality-measurements/oven-drying-method',
    ],
    title: 'Moisture terminology',
    note: 'Check what a water activity reading measures alongside a moisture result.',
    links: [
      {
        href: '/quality-measurements/water-activity-meter',
        label: 'Water Activity Meter',
      },
    ],
  },
  {
    paths: [
      '/compare/crops/tropical-beverage-crops',
      '/compare/countries/asia-rice-economies',
    ],
    title: 'Regional production context',
    note: 'Check geographic coverage before grouping producers in Asia, the Pacific or Africa.',
    links: [
      {
        href: '/regions/east-asia-pacific',
        label: 'East Asia & Pacific',
      },
      {
        href: '/regions/sub-saharan-africa',
        label: 'Sub-Saharan Africa',
      },
    ],
  },
  {
    paths: ['/compare/countries/andean-producers'],
    title: 'Agriculture in the Americas',
    note: 'Compare the two regional groupings and verify which countries they include.',
    links: [
      {
        href: '/regions/latin-america-caribbean',
        label: 'Latin America & Caribbean',
      },
      {
        href: '/regions/north-america',
        label: 'North America',
      },
    ],
  },
  {
    paths: [
      '/standards/globalgap-integrated-farm-assurance',
      '/standards/eu-organic-regulation',
    ],
    title: 'Sustainability assurance',
    note: 'Distinguish the programme standards from guidance for standards systems.',
    links: [
      {
        href: '/standards/fairtrade-standards',
        label: 'Fairtrade Standards',
      },
      {
        href: '/standards/iseal-codes-of-good-practice',
        label: 'ISEAL Codes of Good Practice',
      },
    ],
  },
  {
    paths: [
      '/quality-measurements/test-weight-apparatus',
      '/quality-measurements/electronic-moisture-meter',
    ],
    title: 'Grain storage calculations',
    note: 'Estimate the mass per unit volume before using the dimensions of a store.',
    links: [
      {
        href: '/tools/bulk-density-calculator',
        label: 'Bulk density calculator',
      },
      {
        href: '/tools/storage-capacity-estimator',
        label: 'Storage volume estimator',
      },
    ],
  },
  {
    paths: ['/trade/packing-list', '/trade/commercial-invoice'],
    title: 'Lot preparation',
    note: 'Check the target blend and the number of packages required for a shipment.',
    links: [
      {
        href: '/tools/commodity-blending-calculator',
        label: 'Commodity blending calculator',
      },
      {
        href: '/tools/packaging-quantity-estimator',
        label: 'Packaging quantity estimator',
      },
    ],
  },
  ...topics(
    'Checking a trade series',
    'Verify the commodity code version and compare partner-country reports.',
    {
      '/trade/hs-code-versioning': 'HS Code Versioning',
      '/trade/mirror-statistics': 'Mirror Statistics',
    },
    [
      {
        paths: ['/trade/customs-valuation'],
        links: ['/trade/hs-code-versioning'],
      },
      {
        paths: ['/trade/customs-declaration'],
        links: ['/trade/mirror-statistics'],
      },
      {
        paths: ['/trade/commercial-invoice'],
        links: ['/trade/hs-code-versioning', '/trade/mirror-statistics'],
      },
    ],
  ),
];
