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
export const additionalTopics = [
  ...topics(
    'Canadian and US product checks',
    'Start with the product label for the country of use. Check Canadian inspection and import requirements separately.',
    {
      '/agricultural-authorities/canada-cfia':
        'Canadian Food Inspection Agency',
      '/agricultural-registries/health-canada-pesticide-label-search':
        'Health Canada label search',
      '/agricultural-registries/epa-ppls': 'US EPA product labels',
    },
    [
      {
        paths: ['/compare/registries/pesticide-labels-us-canada'],
        links: ['/agricultural-authorities/canada-cfia'],
      },
      {
        paths: [
          '/compare/countries/north-america-producers',
          '/agricultural-authorities/canada-omafa',
        ],
        links: [
          '/agricultural-authorities/canada-cfia',
          '/agricultural-registries/health-canada-pesticide-label-search',
          '/agricultural-registries/epa-ppls',
        ],
      },
    ],
  ),
  {
    paths: [
      '/agricultural-registries/usda-ag-census',
      '/compare/countries/north-america-producers',
      '/compare/regions/winter-wheat-kansas-texas-nebraska',
    ],
    title: 'US farm data and risk programmes',
    note: 'Identify the responsible USDA service before using economic reports, programme records or insurance data.',
    links: [
      {
        href: '/agricultural-authorities/united-states-ers',
        label: 'Economic Research Service',
      },
      {
        href: '/agricultural-authorities/united-states-fsa',
        label: 'Farm Service Agency',
      },
      {
        href: '/agricultural-authorities/united-states-rma',
        label: 'Risk Management Agency',
      },
      {
        href: '/agricultural-registries/usda-nass-quickstats',
        label: 'USDA NASS Quick Stats',
      },
    ],
  },
  ...topics(
    'Land and output definitions',
    'Check the land measure and the underlying statistics before comparing a production index with a change in area.',
    {
      '/agricultural-data/agricultural-land-area': 'Agricultural land area',
      '/agricultural-registries/faostat': 'FAOSTAT',
      '/journal/data/crop-food-livestock-index-gaps':
        'How crop, food and livestock indices move apart',
    },
    [
      {
        paths: ['/compare/countries/eastern-europe-producers'],
        links: [
          '/agricultural-data/agricultural-land-area',
          '/agricultural-registries/faostat',
          '/journal/data/crop-food-livestock-index-gaps',
        ],
      },
      {
        paths: ['/compare/countries/crop-food-indices-brazil-india-thailand'],
        links: [
          '/agricultural-data/agricultural-land-area',
          '/agricultural-registries/faostat',
        ],
      },
      {
        paths: ['/compare/registries/eurostat-faostat-crop-area'],
        links: [
          '/agricultural-data/agricultural-land-area',
          '/journal/data/crop-food-livestock-index-gaps',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/registries/pubcris-hse-product-registers',
      '/agricultural-authorities/australia-wa-dpird',
    ],
    title: 'Australian active substance decisions',
    note: 'Browse the alphabetical ranges in the Australian extract. A substance may span adjacent pages when it has multiple entries.',
    links: [
      {
        href: '/agricultural-inputs/active-substances/australia',
        label: '(S)-methoprene to cis-jasmone',
      },
      {
        href: '/agricultural-inputs/active-substances/australia-p2',
        label: 'Citric acid to fludioxonil',
      },
      {
        href: '/agricultural-inputs/active-substances/australia-p3',
        label: 'Fludioxonil to metalaxyl-M',
      },
      {
        href: '/agricultural-inputs/active-substances/australia-p4',
        label: 'Metalaxyl-M to pyrasulfotole',
      },
      {
        href: '/agricultural-inputs/active-substances/australia-p5',
        label: 'Pyrasulfotole to zolazepam hydrochloride',
      },
    ],
  },
  ...topics(
    'Comparing pesticide records across markets',
    'Check the level of the decision in each jurisdiction before matching an active substance to a registered product.',
    {
      '/agricultural-registries/apvma-pubcris': 'Australian PUBCRIS',
      '/agricultural-registries/eu-pesticides-database':
        'EU Pesticides Database',
      '/agricultural-registries/hse-pesticides-register': 'UK product register',
      '/journal/features/reading-a-pesticide-register':
        'How to read a pesticide register',
      '/journal/inputs/a-product-name-is-not-an-authorisation':
        'Product names and authorisation',
    },
    [
      {
        paths: ['/compare/registries/pesticide-labels-us-canada'],
        links: [
          '/agricultural-registries/apvma-pubcris',
          '/agricultural-registries/eu-pesticides-database',
          '/agricultural-registries/hse-pesticides-register',
        ],
      },
      {
        paths: ['/agricultural-registries/ctgb-toelatingen'],
        links: [
          '/agricultural-registries/apvma-pubcris',
          '/agricultural-registries/eu-pesticides-database',
          '/agricultural-registries/hse-pesticides-register',
          '/journal/features/reading-a-pesticide-register',
          '/journal/inputs/a-product-name-is-not-an-authorisation',
        ],
      },
      {
        paths: ['/compare/registries/eu-pesticides-france-ephy'],
        links: [
          '/agricultural-registries/apvma-pubcris',
          '/agricultural-registries/hse-pesticides-register',
          '/journal/features/reading-a-pesticide-register',
          '/journal/inputs/a-product-name-is-not-an-authorisation',
        ],
      },
    ],
  ),
  ...topics(
    'Trade documents and certification',
    'Select the system for the issuing country and the shipment. A pest report alone cannot certify a consignment.',
    {
      '/agricultural-registries/eu-traces-nt': 'EU TRACES NT',
      '/agricultural-registries/usda-aphis-pcit':
        'US export certificates in PCIT',
      '/agricultural-regulations': 'Regulatory guides',
    },
    [
      {
        paths: [
          '/compare/registries/ippc-woah-official-reports',
          '/agricultural-authorities/canada-cfia',
        ],
        links: [
          '/agricultural-registries/eu-traces-nt',
          '/agricultural-registries/usda-aphis-pcit',
          '/agricultural-regulations',
        ],
      },
      {
        paths: ['/agricultural-authorities/united-states-aphis'],
        links: ['/agricultural-regulations'],
      },
    ],
  ),
  {
    paths: [
      '/compare/registries/eu-variety-portal-french-catalogue',
      '/compare/registries/eu-pesticides-france-ephy',
      '/agricultural-authorities/germany-bmleh',
    ],
    title: 'European market access',
    note: 'Check variety marketing and plant protection product permissions as separate decisions.',
    links: [
      {
        href: '/agricultural-regulations',
        label: 'Agricultural regulations',
      },
      {
        href: '/agricultural-regulations/eu-pesticide-authorisation',
        label: 'Pesticide authorisation in the EU',
      },
      {
        href: '/agricultural-regulations/eu-plant-variety-marketing',
        label: 'Plant variety marketing in the EU',
      },
    ],
  },
  {
    paths: [
      '/compare/regions/sorghum-kansas-texas-nebraska',
      '/compare/regions/corn-grain-iowa-illinois-indiana',
      '/compare/regions/peanuts-florida-texas',
    ],
    title: 'US crop risk and coverage',
    note: 'Use the drought series to investigate conditions separately from the rules of the federal programmes.',
    links: [
      {
        href: '/agricultural-registries/usdm-drought-monitor',
        label: 'US Drought Monitor',
      },
      {
        href: '/agricultural-support/us-fsa-arc-plc',
        label: 'ARC and PLC',
      },
      {
        href: '/agricultural-support/us-rma-federal-crop-insurance',
        label: 'Federal crop insurance',
      },
    ],
  },
  {
    paths: [
      '/agricultural-authorities/united-states-ia-idals',
      '/agricultural-authorities/united-states-sd-danr',
      '/agricultural-registries/usdm-drought-monitor',
    ],
    title: 'Conservation options in the US',
    note: 'Compare the programmes by the land interest, participating parties and conservation practices involved.',
    links: [
      {
        href: '/agricultural-support/us-nrcs-acep',
        label: 'Agricultural Conservation Easement Program',
      },
      {
        href: '/agricultural-support/us-nrcs-csp',
        label: 'Conservation Stewardship Program',
      },
      {
        href: '/agricultural-support/us-nrcs-eqip',
        label: 'Environmental Quality Incentives Program',
      },
      {
        href: '/agricultural-support/us-nrcs-rcpp',
        label: 'Regional Conservation Partnership Program',
      },
    ],
  },
  {
    paths: [
      '/compare/countries/mena-water-limited',
      '/compare/regions/aragon-castilla-leon-barley',
      '/compare/countries/irrigation-spain-greece-turkiye',
    ],
    title: 'Water limits and climate classifications',
    note: 'Check how an arid climate differs from one with a dry summer before interpreting seasonal records.',
    links: [
      {
        href: '/agroecological-zones/koppen-bwk',
        label: 'BWk — Cold desert',
      },
      {
        href: '/agroecological-zones/koppen-dsb',
        label: 'Dsb — Mediterranean-influenced continental',
      },
      {
        href: '/regions/middle-east-north-africa',
        label: 'Middle East, North Africa, Afghanistan & Pakistan',
      },
    ],
  },
  ...topics(
    'Goat breeds and products',
    'Distinguish milk production from fibre and kid growth when choosing a breed comparison.',
    {
      '/breeds/anglo-nubian': 'Anglo-Nubian',
      '/breeds/angora-goat': 'Angora',
      '/commodities/goat-milk': 'Goat Milk',
      '/compare/breeds/boer-kiko-weaning':
        'Boer vs Kiko kid weight weaned per doe',
    },
    [
      {
        paths: ['/compare/breeds/lamancha-nigerian-dwarf-milk'],
        links: [
          '/breeds/anglo-nubian',
          '/breeds/angora-goat',
          '/commodities/goat-milk',
          '/compare/breeds/boer-kiko-weaning',
        ],
      },
      {
        paths: ['/compare/breeds/boer-kiko-weaning'],
        links: [
          '/breeds/anglo-nubian',
          '/breeds/angora-goat',
          '/commodities/goat-milk',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/breeds/terminal-sire-sheep',
      '/compare/breeds/longwool-fleece-ranges',
    ],
    title: 'Wool, milk and crossbreeding',
    note: 'Compare fleece characteristics separately from milk production and terminal sire traits.',
    links: [
      {
        href: '/breeds/corriedale',
        label: 'Corriedale',
      },
      {
        href: '/breeds/merino',
        label: 'Merino',
      },
      {
        href: '/breeds/rambouillet',
        label: 'Rambouillet',
      },
      {
        href: '/commodities/sheep-milk',
        label: 'Sheep Milk',
      },
      {
        href: '/commodity-products/scoured-wool',
        label: 'Scoured Wool',
      },
    ],
  },
  ...topics(
    'Sheep breed profiles',
    'Check the production role of each breed before interpreting a sire trial.',
    {
      '/breeds/hampshire-down': 'Hampshire Down',
      '/breeds/poll-dorset': 'Poll Dorset',
      '/breeds/texel': 'Texel',
      '/compare/breeds/wool-sheep-breeds': 'Wool sheep comparisons',
    },
    [
      {
        paths: ['/compare/breeds/lamb-sire-carcass-yield'],
        links: [
          '/breeds/hampshire-down',
          '/breeds/poll-dorset',
          '/breeds/texel',
          '/compare/breeds/wool-sheep-breeds',
        ],
      },
      {
        paths: ['/compare/breeds/wool-sheep-breeds'],
        links: [
          '/breeds/hampshire-down',
          '/breeds/poll-dorset',
          '/breeds/texel',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/breeds/dairy-cattle-breeds',
      '/compare/breeds/calf-weaning-sires',
    ],
    title: 'Beef and zebu comparisons',
    note: 'Follow individual breeds into comparisons of their production roles.',
    links: [
      {
        href: '/breeds/belgian-blue',
        label: 'Belgian Blue',
      },
      {
        href: '/breeds/brahman',
        label: 'Brahman',
      },
      {
        href: '/breeds/gir-cattle',
        label: 'Gir',
      },
      {
        href: '/breeds/nellore',
        label: 'Nellore',
      },
      {
        href: '/compare/breeds/beef-cattle-breeds',
        label: 'Beef cattle breeds',
      },
      {
        href: '/compare/breeds/zebu-cattle-breeds',
        label: 'Zebu cattle breeds',
      },
    ],
  },
  ...topics(
    'Milk and beef records',
    'Check the dairy comparison alongside the milk and meat traits of individual breeds.',
    {
      '/compare/breeds/dairy-cattle-breeds': 'Dairy cattle breeds',
      '/breeds/gir-cattle': 'Gir cattle',
      '/breeds/belgian-blue': 'Belgian Blue',
    },
    [
      {
        paths: ['/compare/breeds/zebu-cattle-breeds'],
        links: ['/compare/breeds/dairy-cattle-breeds', '/breeds/belgian-blue'],
      },
      {
        paths: ['/compare/breeds/beef-cattle-breeds'],
        links: ['/compare/breeds/dairy-cattle-breeds', '/breeds/gir-cattle'],
      },
    ],
  ),
  ...topics(
    'Comparing horse uses',
    'Compare riding and racing profiles alongside breeds selected for draught work.',
    {
      '/breeds/arabian-horse': 'Arabian horse',
      '/breeds/thoroughbred': 'Thoroughbred',
      '/compare/breeds/draught-horse-breeds': 'Draught horses',
      '/compare/breeds/light-horse-breeds': 'Light horses',
    },
    [
      {
        paths: ['/compare/breeds/draught-horse-breeds'],
        links: [
          '/breeds/arabian-horse',
          '/breeds/thoroughbred',
          '/compare/breeds/light-horse-breeds',
        ],
      },
      {
        paths: ['/compare/breeds/light-horse-breeds'],
        links: ['/compare/breeds/draught-horse-breeds'],
      },
      {
        paths: ['/livestock'],
        links: ['/breeds/arabian-horse', '/breeds/thoroughbred'],
      },
    ],
  ),
  ...topics(
    'Egg production comparisons',
    'Check breed histories before comparing flock laying records.',
    {
      '/breeds/australorp': 'Australorp',
      '/breeds/leghorn': 'Leghorn',
      '/compare/breeds/laying-chicken-breeds': 'Laying breeds side by side',
    },
    [
      {
        paths: ['/compare/breeds/heritage-hen-egg-output'],
        links: [
          '/breeds/australorp',
          '/breeds/leghorn',
          '/compare/breeds/laying-chicken-breeds',
        ],
      },
      {
        paths: ['/livestock'],
        links: ['/breeds/australorp', '/breeds/leghorn'],
      },
    ],
  ),
  ...topics(
    'Pig growth and carcass traits',
    'Check the breed profiles behind pig performance comparisons.',
    {
      '/breeds/hampshire-pig': 'Hampshire pig',
      '/breeds/large-white': 'Large White',
      '/breeds/pietrain': 'Pietrain',
      '/compare/breeds/meat-pig-breeds': 'Pig breeds side by side',
    },
    [
      {
        paths: ['/compare/breeds/pig-gain-and-backfat'],
        links: [
          '/breeds/hampshire-pig',
          '/breeds/large-white',
          '/breeds/pietrain',
        ],
      },
      {
        paths: ['/livestock'],
        links: [
          '/breeds/hampshire-pig',
          '/breeds/large-white',
          '/breeds/pietrain',
          '/compare/breeds/meat-pig-breeds',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/regions/barley-north-dakota-minnesota',
      '/compare/cultivars/malting-and-reference-barleys',
      '/compare/crops/temperate-cereals',
    ],
    title: 'Grain grade and density',
    note: 'Compare the stated grade standard with the apparatus used for bulk density measurements.',
    links: [
      {
        href: '/commodity-grades/usda-barley-grades',
        label: 'United States Grade Standards for Barley',
      },
      {
        href: '/quality-measurements/test-weight-apparatus',
        label: 'Test-Weight Apparatus',
      },
      {
        href: '/tools/unit-converters',
        label: 'Agricultural unit converters',
      },
    ],
  },
  {
    paths: [
      '/compare/regions/sugarbeets-minnesota-north-dakota-nebraska',
      '/compare/regions/gujarat-uttar-pradesh-sugarcane',
    ],
    title: 'Products from sugar processing',
    note: 'Trace the different products before comparing the weight of raw crops and processed sugar.',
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
        href: '/commodity-products/refined-sugar',
        label: 'Refined Sugar',
      },
    ],
  },
  ...topics(
    'Cotton from field to processing',
    'Distinguish the harvested crop from fibre residues and products of the seed.',
    {
      '/commodities/seed-cotton': 'Seed cotton',
      '/commodity-products/cotton-linters': 'Cotton linters',
      '/commodity-products/cottonseed-meal': 'Cottonseed meal',
      '/commodity-products/cottonseed-oil': 'Cottonseed oil',
      '/cultivars/pima-cotton': 'Pima cotton',
    },
    [
      {
        paths: ['/compare/cultivars/acala-pima-fibre'],
        links: [
          '/commodities/seed-cotton',
          '/commodity-products/cotton-linters',
          '/commodity-products/cottonseed-meal',
          '/commodity-products/cottonseed-oil',
        ],
      },
      {
        paths: [
          '/compare/regions/upland-cotton-florida-texas-kansas',
          '/compare/crops/fibre-crops',
        ],
        links: [
          '/commodities/seed-cotton',
          '/commodity-products/cotton-linters',
          '/commodity-products/cottonseed-meal',
          '/commodity-products/cottonseed-oil',
          '/cultivars/pima-cotton',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/crops/root-and-tuber-staples',
      '/compare/cultivars/navy-pinto-kidney-seed-size',
      '/compare/cultivars/potato-cultivars',
    ],
    title: 'Cassava varieties and products',
    note: 'For a root crop comparison, check the cassava material, the disease record and the processed product separately.',
    links: [
      {
        href: '/cultivars/tme-419',
        label: 'TME 419',
      },
      {
        href: '/cultivars/tms-30572',
        label: 'TMS 30572',
      },
      {
        href: '/commodity-products/gari',
        label: 'Gari',
      },
      {
        href: '/plant-diseases/cassava-brown-streak-disease',
        label: 'Cassava brown streak disease',
      },
    ],
  },
  ...topics(
    'Oilseed products and field calendars',
    'Follow oilseeds from regional harvest periods to a processed oil specification.',
    {
      '/commodity-products/linseed-oil': 'Linseed Oil',
      '/journal/crops/sunflower-rapeseed-zimbabwe-zambia':
        'How sunflower and rapeseed seasons overlap in southern Africa',
    },
    [
      {
        paths: ['/compare/crops/major-oilseeds'],
        links: ['/journal/crops/sunflower-rapeseed-zimbabwe-zambia'],
      },
      {
        paths: [
          '/compare/regions/oil-sunflower-north-south-dakota',
          '/compare/seasons/ethiopia-safflower-niger-seed',
        ],
        links: [
          '/commodity-products/linseed-oil',
          '/journal/crops/sunflower-rapeseed-zimbabwe-zambia',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/regions/oats-iowa-minnesota-south-dakota',
      '/compare/crops/temperate-cereals',
    ],
    title: 'Processing cereals',
    note: 'Compare an outer grain fraction with flour when tracing milling products.',
    links: [
      {
        href: '/commodity-products/oat-hulls',
        label: 'Oat Hulls',
      },
      {
        href: '/commodity-products/rye-flour',
        label: 'Rye Flour',
      },
    ],
  },
  {
    paths: [
      '/compare/crops/solanaceous-vegetables',
      '/compare/crops/root-and-tuber-staples',
    ],
    title: 'Potatoes for processing',
    note: 'Check variety identity and the regional season before interpreting a starch product record.',
    links: [
      {
        href: '/commodity-products/potato-starch',
        label: 'Potato starch',
      },
      {
        href: '/compare/cultivars/potato-cultivars',
        label: 'Potato varieties',
      },
      {
        href: '/journal/data/egypt-potato-sugar-beet-seasons',
        label: 'Egypt’s two potato seasons',
      },
    ],
  },
  ...topics(
    'Black pepper as a spice crop',
    'Separate the spice comparison from the product obtained by processing pepper fruits.',
    {
      '/compare/crops/tropical-spices': 'Tropical spice crops',
      '/commodity-products/white-pepper': 'White pepper',
    },
    [
      {
        paths: ['/compare/seasons/gabon-pepper-welsh-onion'],
        links: [
          '/compare/crops/tropical-spices',
          '/commodity-products/white-pepper',
        ],
      },
      {
        paths: ['/compare/crops/tropical-beverage-crops'],
        links: ['/commodity-products/white-pepper'],
      },
    ],
  ),
  ...topics(
    'Grain production in the Americas',
    'Compare regional harvests with national cereal yields and trade coverage.',
    {
      '/compare/countries/americas-grain-exporters':
        'Grain exporters in the Americas',
      '/compare/countries/north-america-producers':
        'North American agriculture',
      '/compare/regions/alberta-saskatchewan-wheat':
        'Alberta and Saskatchewan wheat',
      '/tools/trade-unit-value-calculator': 'Calculate a trade unit value',
    },
    [
      {
        paths: [
          '/compare/regions/spring-wheat-dakotas-minnesota',
          '/compare/countries/andean-producers',
        ],
        links: [
          '/compare/countries/americas-grain-exporters',
          '/compare/countries/north-america-producers',
          '/compare/regions/alberta-saskatchewan-wheat',
          '/tools/trade-unit-value-calculator',
        ],
      },
      {
        paths: ['/compare/regions/canada-silage-corn-and-hay'],
        links: [
          '/compare/countries/americas-grain-exporters',
          '/compare/regions/alberta-saskatchewan-wheat',
          '/tools/trade-unit-value-calculator',
        ],
      },
    ],
  ),
  ...topics(
    'Rice and regional employment',
    'Compare country groups and check whether an indicator measures output, employment or rural residence.',
    {
      '/compare/countries/asia-rice-economies': 'Asian rice economies',
      '/compare/countries/south-asia-vs-southeast-asia':
        'South and Southeast Asia',
      '/regions/south-asia': 'South Asia',
      '/journal/data/rural-residents-agricultural-employment-gdp':
        'Rural population and farm employment',
    },
    [
      {
        paths: ['/compare/regions/madhya-pradesh-punjab-rice'],
        links: [
          '/compare/countries/asia-rice-economies',
          '/compare/countries/south-asia-vs-southeast-asia',
          '/journal/data/rural-residents-agricultural-employment-gdp',
        ],
      },
      {
        paths: ['/compare/seasons/nepal-turmeric-niger-seed'],
        links: [
          '/compare/countries/asia-rice-economies',
          '/compare/countries/south-asia-vs-southeast-asia',
          '/regions/south-asia',
          '/journal/data/rural-residents-agricultural-employment-gdp',
        ],
      },
      {
        paths: ['/compare/countries/rural-employment-india-vietnam-thailand'],
        links: [
          '/compare/countries/asia-rice-economies',
          '/compare/countries/south-asia-vs-southeast-asia',
          '/regions/south-asia',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/regions/italy-spain-regional-cereals',
      '/compare/countries/eastern-europe-producers',
      '/compare/seasons/algeria-fennel-strawberry',
    ],
    title: 'Production across the Mediterranean',
    note: 'Check each national context before comparing the regional crop records.',
    links: [
      {
        href: '/compare/countries/eu-major-producers',
        label: 'Major EU producers',
      },
      {
        href: '/compare/countries/mena-water-limited',
        label: 'Water-limited producers',
      },
      {
        href: '/countries/italy/regions',
        label: 'Italian agricultural regions',
      },
    ],
  },
  ...topics(
    'Australian wheat and barley',
    'Place the state estimates alongside national agriculture in Australia and New Zealand.',
    {
      '/compare/countries/oceania-producers': 'Australia and New Zealand',
      '/compare/regions/new-south-wales-western-australia-wheat':
        'Wheat sales by state',
      '/countries/australia/regions/new-south-wales': 'New South Wales',
      '/countries/australia/regions/western-australia': 'Western Australia',
    },
    [
      {
        paths: ['/compare/regions/australian-barley-yield-and-area'],
        links: [
          '/compare/regions/new-south-wales-western-australia-wheat',
          '/countries/australia/regions/new-south-wales',
          '/countries/australia/regions/western-australia',
        ],
      },
      {
        paths: ['/compare/countries/livestock-crops-australia-spain-argentina'],
        links: [
          '/compare/countries/oceania-producers',
          '/compare/regions/new-south-wales-western-australia-wheat',
          '/countries/australia/regions/new-south-wales',
          '/countries/australia/regions/western-australia',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/seasons/timor-leste-lowland-harvests',
      '/compare/seasons/ethiopia-safflower-niger-seed',
      '/compare/seasons/liberia-cocoa-coffee-oil-palm',
      '/compare/seasons/gabon-pepper-welsh-onion',
    ],
    title: 'From zone records to national indicators',
    note: 'Compare how much agriculture contributes to the national economy before extrapolating from an individual growing zone.',
    links: [
      {
        href: '/compare/countries/sub-saharan-africa-producers',
        label: 'Sub-Saharan African producers',
      },
      {
        href: '/journal/data/rural-residents-agricultural-employment-gdp',
        label: 'Interpreting agricultural employment',
      },
    ],
  },
  ...topics(
    'Fruit quality after harvest',
    'Follow apple cultivars into storage defects and measurements used to assess quality.',
    {
      '/compare/cultivars/apple-cultivars': 'Apple varieties',
      '/post-harvest-defects/superficial-scald': 'Superficial scald',
      '/quality-measurements/ethylene-measurement': 'Ethylene measurement',
      '/quality-measurements/respiration-measurement':
        'Respiration measurement',
      '/quality-measurements/titratable-acidity-titration':
        'Titratable acidity',
    },
    [
      {
        paths: ['/compare/crops/pome-fruits'],
        links: [
          '/compare/cultivars/apple-cultivars',
          '/post-harvest-defects/superficial-scald',
          '/quality-measurements/ethylene-measurement',
          '/quality-measurements/respiration-measurement',
        ],
      },
      {
        paths: [
          '/compare/cultivars/almond-cultivars',
          '/compare/seasons/jordan-highland-fruit',
        ],
        links: [
          '/compare/cultivars/apple-cultivars',
          '/post-harvest-defects/superficial-scald',
          '/quality-measurements/ethylene-measurement',
          '/quality-measurements/respiration-measurement',
          '/quality-measurements/titratable-acidity-titration',
        ],
      },
    ],
  ),
  ...topics(
    'Durum wheat references',
    'Check individual research varieties alongside Italy’s producing regions.',
    {
      '/compare/cultivars/durum-wheats': 'Kronos and Svevo',
      '/countries/italy/regions/apulia': 'Apulia',
      '/countries/italy/regions/veneto': 'Veneto',
    },
    [
      {
        paths: ['/compare/regions/italian-durum-wheat-specialization'],
        links: [
          '/countries/italy/regions/apulia',
          '/countries/italy/regions/veneto',
        ],
      },
      {
        paths: [
          '/compare/crops/temperate-cereals',
          '/compare/cultivars/maris-huntsman-cadenza',
        ],
        links: [
          '/compare/cultivars/durum-wheats',
          '/countries/italy/regions/apulia',
          '/countries/italy/regions/veneto',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/regions/madhya-pradesh-punjab-rice',
      '/compare/regions/sorghum-kansas-texas-nebraska',
      '/compare/crops/warm-season-cereals',
    ],
    title: 'Rice and sorghum research material',
    note: 'Keep the reference lines separate from regional averages for all varieties of a crop.',
    links: [
      {
        href: '/compare/cultivars/green-revolution-rices',
        label: 'Rice varieties',
      },
      {
        href: '/cultivars/btx623-sorghum',
        label: 'BTx623 sorghum',
      },
      {
        href: '/cultivars/btx642-sorghum',
        label: 'BTx642 sorghum',
      },
    ],
  },
  ...topics(
    'Reference soybeans and field seasons',
    'Check the cultivar identities before using wider state or country records.',
    {
      '/compare/cultivars/reference-soybeans': 'Soybean varieties',
      '/cultivars/lee-soybean': 'Lee soybean',
      '/cultivars/williams-82': 'Williams 82',
      '/journal/data/iowa-corn-soybean-fieldwork':
        'Iowa corn and soybean seasons',
    },
    [
      {
        paths: [
          '/compare/regions/soybeans-illinois-iowa-indiana',
          '/compare/crops/grain-legumes',
        ],
        links: [
          '/compare/cultivars/reference-soybeans',
          '/cultivars/lee-soybean',
          '/cultivars/williams-82',
          '/journal/data/iowa-corn-soybean-fieldwork',
        ],
      },
      {
        paths: ['/compare/regions/brazil-soybean-yields-and-maize-area'],
        links: [
          '/cultivars/lee-soybean',
          '/cultivars/williams-82',
          '/journal/data/iowa-corn-soybean-fieldwork',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/countries/fertilizer-new-zealand-netherlands-australia',
      '/compare/fertilizers/organic-amendments',
    ],
    title: 'Fertilizer nutrient comparisons',
    note: 'Check the nutrient basis before comparing fertilizer mass across products.',
    links: [
      {
        href: '/compare/fertilizers/phosphorus-fertilizers',
        label: 'Phosphorus sources',
      },
      {
        href: '/tools/unit-converters',
        label: 'Unit converters',
      },
    ],
  },
  {
    paths: [
      '/compare/regions/canada-silage-corn-and-hay',
      '/compare/regions/spring-wheat-dakotas-minnesota',
    ],
    title: 'Canadian prairie wheat',
    note: 'Compare both regional profiles and check the crop definition used in the production series.',
    links: [
      {
        href: '/countries/canada/regions/alberta',
        label: 'Alberta',
      },
      {
        href: '/countries/canada/regions/saskatchewan',
        label: 'Saskatchewan',
      },
    ],
  },
  {
    paths: [
      '/compare/regions/germany-regional-barley-yields',
      '/compare/regions/france-lublin-common-wheat-spelt',
    ],
    title: 'Cereals in Germany',
    note: 'Compare both regional profiles and check the crop definition used in the production series.',
    links: [
      {
        href: '/compare/regions/baden-wurttemberg-schleswig-holstein-cereals',
        label: 'Baden-Württemberg vs Schleswig-Holstein cereals',
      },
      {
        href: '/countries/germany/regions/baden-wurttemberg',
        label: 'Baden-Württemberg',
      },
      {
        href: '/countries/germany/regions/schleswig-holstein',
        label: 'Schleswig-Holstein',
      },
    ],
  },
  {
    paths: [
      '/compare/crops/citrus-fruits',
      '/compare/regions/parana-rio-grande-do-sul-maize',
    ],
    title: 'Brazilian citrus production',
    note: 'Compare both regional profiles and check the crop definition used in the production series.',
    links: [
      {
        href: '/compare/regions/bahia-sao-paulo-oranges',
        label: 'Bahia vs São Paulo orange production',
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
    paths: [
      '/compare/regions/france-grain-maize-yields',
      '/compare/regions/france-lublin-common-wheat-spelt',
    ],
    title: 'French grain production',
    note: 'Compare both regional profiles and check the crop definition used in the production series.',
    links: [
      {
        href: '/compare/regions/bretagne-occitanie-cereals',
        label: 'Bretagne vs Occitanie cereal production',
      },
      {
        href: '/countries/france/regions/bretagne',
        label: 'Bretagne',
      },
      {
        href: '/countries/france/regions/occitanie',
        label: 'Occitanie',
      },
    ],
  },
  {
    paths: [
      '/compare/regions/france-lublin-common-wheat-spelt',
      '/compare/countries/eastern-europe-producers',
    ],
    title: 'Polish grain regions',
    note: 'Compare both regional profiles and check the crop definition used in the production series.',
    links: [
      {
        href: '/compare/regions/greater-poland-mazovia-cereals',
        label: 'Greater Poland vs Mazovia grain harvests',
      },
      {
        href: '/countries/poland/regions/greater-poland',
        label: 'Greater Poland',
      },
      {
        href: '/countries/poland/regions/mazovia',
        label: 'Mazovia',
      },
    ],
  },
  {
    paths: [
      '/compare/regions/karnataka-maharashtra-maize',
      '/compare/crops/sugar-crops',
    ],
    title: 'Indian sugarcane',
    note: 'Compare both regional profiles and check the crop definition used in the production series.',
    links: [
      {
        href: '/compare/regions/gujarat-uttar-pradesh-sugarcane',
        label: 'Gujarat vs Uttar Pradesh sugarcane',
      },
      {
        href: '/countries/india/regions/gujarat',
        label: 'Gujarat',
      },
      {
        href: '/countries/india/regions/uttar-pradesh',
        label: 'Uttar Pradesh',
      },
    ],
  },
  {
    paths: [
      '/compare/regions/aragon-castilla-leon-barley',
      '/compare/countries/irrigation-spain-greece-turkiye',
    ],
    title: 'Spanish growing regions',
    note: 'Check land use and production in two more Spanish regions.',
    links: [
      {
        href: '/countries/spain/regions/andalusia',
        label: 'Andalusia',
      },
      {
        href: '/countries/spain/regions/castilla-la-mancha',
        label: 'Castilla-La Mancha',
      },
    ],
  },
  {
    paths: [
      '/compare/crops/pome-fruits',
      '/compare/cultivars/apple-cultivars',
      '/compare/regions/winter-wheat-kansas-texas-nebraska',
    ],
    title: 'Washington State agriculture',
    note: 'Review Washington’s apple and wheat production in a single state profile.',
    links: [
      {
        href: '/countries/united-states/regions/washington',
        label: 'Washington crops and yields',
      },
    ],
  },
  {
    paths: [
      '/compare/seasons/jordan-highland-fruit',
      '/compare/seasons/eritrea-hazelnut-highland-lowland',
      '/compare/seasons/equatorial-guinea-mango',
    ],
    title: 'From harvest to storage',
    note: 'Estimate the space and packaging required for a stated volume of fruit or nuts.',
    links: [
      {
        href: '/tools/packaging-quantity-estimator',
        label: 'Packaging quantity estimator',
      },
      {
        href: '/tools/storage-capacity-estimator',
        label: 'Storage volume estimator',
      },
    ],
  },
  {
    paths: [
      '/compare/countries/americas-grain-exporters',
      '/compare/regions/upland-cotton-florida-texas-kansas',
      '/compare/countries/asia-rice-economies',
    ],
    title: 'Reading commodity trade figures',
    note: 'Check the classification edition and quantity unit before calculating a value per unit.',
    links: [
      {
        href: '/tools/trade-unit-value-calculator',
        label: 'Trade unit value calculator',
      },
      {
        href: '/tools/unit-converters',
        label: 'Agricultural unit converters',
      },
      {
        href: '/trade/hs-code-versioning',
        label: 'HS Code Versioning',
      },
    ],
  },
];
