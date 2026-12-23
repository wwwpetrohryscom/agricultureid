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
export const calendarTopics = [
  ...topics(
    'Asian agriculture ministries',
    'Identify the ministry responsible for agricultural policy in each country.',
    {
      '/agricultural-authorities/china-moa': 'China',
      '/agricultural-authorities/pakistan-mnfsr': 'Pakistan',
    },
    [
      {
        paths: ['/countries/china'],
        links: ['/agricultural-authorities/pakistan-mnfsr'],
      },
      {
        paths: ['/countries/pakistan'],
        links: ['/agricultural-authorities/china-moa'],
      },
    ],
  ),
  ...topics(
    'European authorities and statistics',
    'Follow national policy to the responsible ministry and examine how the statistics are collected.',
    {
      '/agricultural-authorities/czechia-mze': 'Czechia',
      '/agricultural-authorities/germany-bmleh': 'Germany',
      '/agricultural-authorities/ukraine-minagro': 'Ukraine',
      '/agricultural-registries/eurostat-agriculture': 'Eurostat agriculture',
    },
    [
      {
        paths: ['/compare/countries/eastern-europe-producers'],
        links: [
          '/agricultural-authorities/czechia-mze',
          '/agricultural-authorities/germany-bmleh',
          '/agricultural-registries/eurostat-agriculture',
        ],
      },
      {
        paths: ['/compare/countries/eu-major-producers'],
        links: [
          '/agricultural-authorities/ukraine-minagro',
          '/agricultural-registries/eurostat-agriculture',
        ],
      },
      {
        paths: ['/countries/czechia'],
        links: [
          '/agricultural-authorities/germany-bmleh',
          '/agricultural-authorities/ukraine-minagro',
          '/agricultural-registries/eurostat-agriculture',
        ],
      },
      {
        paths: ['/countries/germany'],
        links: [
          '/agricultural-authorities/czechia-mze',
          '/agricultural-authorities/ukraine-minagro',
          '/agricultural-registries/eurostat-agriculture',
        ],
      },
    ],
  ),
  ...topics(
    'Agriculture in Oceania',
    'Compare the two national systems and the scope of reported fertilizer use.',
    {
      '/agricultural-authorities/new-zealand-mpi':
        'New Zealand Ministry for Primary Industries',
      '/compare/countries/oceania-producers': 'Australia and New Zealand',
      '/journal/data/irrigation-and-fertilizer-denominators':
        'Irrigation and fertilizer denominators',
    },
    [
      {
        paths: [
          '/compare/countries/fertilizer-new-zealand-netherlands-australia',
        ],
        links: [
          '/agricultural-authorities/new-zealand-mpi',
          '/compare/countries/oceania-producers',
        ],
      },
      {
        paths: ['/countries/australia'],
        links: [
          '/agricultural-authorities/new-zealand-mpi',
          '/journal/data/irrigation-and-fertilizer-denominators',
        ],
      },
      {
        paths: ['/countries/australia/regions'],
        links: [
          '/compare/countries/oceania-producers',
          '/journal/data/irrigation-and-fertilizer-denominators',
        ],
      },
    ],
  ),
  ...topics(
    'Production in Sub-Saharan Africa',
    'Place country figures and individual grain records in the wider region.',
    {
      '/agricultural-authorities/nigeria-fmafs':
        'Nigerian agriculture ministry',
      '/regions/sub-saharan-africa': 'Sub-Saharan Africa',
    },
    [
      {
        paths: ['/countries/ethiopia'],
        links: ['/agricultural-authorities/nigeria-fmafs'],
      },
      {
        paths: ['/compare/seasons/west-and-east-africa-fonio-teff'],
        links: [
          '/agricultural-authorities/nigeria-fmafs',
          '/regions/sub-saharan-africa',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/regions/peanuts-florida-texas',
      '/compare/regions/upland-cotton-florida-texas-kansas',
      '/commodities/groundnuts',
    ],
    title: 'Southern US agriculture offices',
    note: 'Find the state office before checking regional crop reporting and local programmes.',
    links: [
      {
        href: '/agricultural-authorities/united-states-agi',
        label: 'Alabama',
      },
      {
        href: '/agricultural-authorities/united-states-ldaf',
        label: 'Louisiana',
      },
      {
        href: '/agricultural-authorities/united-states-mdac',
        label: 'Mississippi',
      },
      {
        href: '/agricultural-authorities/united-states-ncdas',
        label: 'North Carolina',
      },
      {
        href: '/countries/united-states/agricultural-authorities',
        label: 'US authority directory',
      },
    ],
  },
  ...topics(
    'Federal data and land conservation',
    'Separate survey data from economic analysis and conservation programmes.',
    {
      '/agricultural-authorities/united-states-nrcs':
        'USDA Natural Resources Conservation Service',
      '/agricultural-registries/usda-ag-census': 'Census of Agriculture',
      '/agricultural-registries/usda-ers-data-products':
        'USDA ERS data products',
      '/countries/united-states/agricultural-authorities':
        'US agricultural authorities',
    },
    [
      {
        paths: ['/compare/regions/spring-wheat-dakotas-minnesota'],
        links: [
          '/agricultural-authorities/united-states-nrcs',
          '/agricultural-registries/usda-ag-census',
          '/agricultural-registries/usda-ers-data-products',
          '/countries/united-states/agricultural-authorities',
        ],
      },
      {
        paths: ['/agricultural-registries/usda-nass-quickstats'],
        links: ['/agricultural-authorities/united-states-nrcs'],
      },
    ],
  ),
  ...topics(
    'Statistical sources and revisions',
    'Check the release history and definitions when two series disagree.',
    {
      '/agricultural-changes': 'Agricultural changes',
      '/agricultural-registries/eurostat-agriculture': 'Eurostat agriculture',
      '/agricultural-registries/usda-ag-census': 'US Census of Agriculture',
      '/methodology/data': 'Data methodology',
    },
    [
      {
        paths: [
          '/compare/registries/nass-eurostat-crop-production',
          '/compare/registries/eurostat-faostat-crop-area',
        ],
        links: [
          '/agricultural-changes',
          '/agricultural-registries/usda-ag-census',
          '/methodology/data',
        ],
      },
      {
        paths: ['/agricultural-registries/faostat'],
        links: [
          '/agricultural-changes',
          '/agricultural-registries/eurostat-agriculture',
          '/agricultural-registries/usda-ag-census',
          '/methodology/data',
        ],
      },
    ],
  ),
  ...topics(
    'Land use in Eastern Europe',
    'Check the population denominator and the area definition before comparing land availability.',
    {
      '/agricultural-data/arable-land-per-person': 'Arable land per person',
      '/compare/countries/eastern-europe-producers':
        'Eastern European producers',
      '/datasets/worldbank-ag-lnd-agri-k2':
        'Agricultural land in square kilometres',
    },
    [
      {
        paths: ['/compare/countries/arable-land-ukraine-poland-romania'],
        links: [
          '/compare/countries/eastern-europe-producers',
          '/datasets/worldbank-ag-lnd-agri-k2',
        ],
      },
      {
        paths: [
          '/countries/ukraine',
          '/countries/poland',
          '/countries/romania',
        ],
        links: [
          '/agricultural-data/arable-land-per-person',
          '/datasets/worldbank-ag-lnd-agri-k2',
        ],
      },
    ],
  ),
  ...topics(
    'European crop protection records',
    'Check the EU active substance decision separately from the product register for the country of use.',
    {
      '/agricultural-inputs/active-substances/european-union':
        'EU substance decisions, page 1',
      '/agricultural-inputs/active-substances/european-union-p2':
        'EU substance decisions, page 2',
      '/agricultural-registries/ctgb-toelatingen': 'Dutch Ctgb register',
      '/agricultural-registries/mapa-registro-fitosanitarios':
        'Spanish MAPA register',
      '/compare/registries/eu-pesticides-france-ephy':
        'EU database and French E-Phy',
    },
    [
      {
        paths: ['/compare/registries/eu-pesticides-france-ephy'],
        links: [
          '/agricultural-inputs/active-substances/european-union',
          '/agricultural-inputs/active-substances/european-union-p2',
          '/agricultural-registries/ctgb-toelatingen',
          '/agricultural-registries/mapa-registro-fitosanitarios',
        ],
      },
      {
        paths: ['/compare/registries/pubcris-hse-product-registers'],
        links: [
          '/agricultural-inputs/active-substances/european-union',
          '/agricultural-inputs/active-substances/european-union-p2',
          '/agricultural-registries/ctgb-toelatingen',
          '/agricultural-registries/mapa-registro-fitosanitarios',
          '/compare/registries/eu-pesticides-france-ephy',
        ],
      },
      {
        paths: ['/countries/netherlands'],
        links: [
          '/agricultural-inputs/active-substances/european-union',
          '/agricultural-inputs/active-substances/european-union-p2',
          '/agricultural-registries/mapa-registro-fitosanitarios',
          '/compare/registries/eu-pesticides-france-ephy',
        ],
      },
    ],
  ),
  {
    paths: [
      '/crops/cocoa',
      '/crops/sugarcane',
      '/compare/seasons/pineapple-plantain-liberia-equatorial-guinea',
    ],
    title: 'Rainfall patterns in the tropics',
    note: 'Distinguish seasonal rainfall from year-round moisture when interpreting a crop window.',
    links: [
      {
        href: '/agroecological-zones/koppen-af',
        label: 'Tropical rainforest climate',
      },
      {
        href: '/agroecological-zones/koppen-am',
        label: 'Tropical monsoon climate',
      },
    ],
  },
  {
    paths: [
      '/compare/seasons/triticale-clover-spring-harvests',
      '/crops/barley',
      '/crop-calendars/triticale',
    ],
    title: 'Cold-season limits',
    note: 'Compare a continental climate with a dry winter to the temperature limits of a tundra climate. Local crop records are specific to their growing zones.',
    links: [
      {
        href: '/agroecological-zones/koppen-dwa',
        label: 'Dry-winter continental climate',
      },
      {
        href: '/agroecological-zones/koppen-et',
        label: 'Tundra climate',
      },
    ],
  },
  ...topics(
    'Chicken breed profiles',
    'Compare the production roles and breed histories recorded for each chicken.',
    {
      '/breeds/brahma-chicken': 'Brahma',
      '/breeds/cornish-chicken': 'Cornish',
      '/breeds/marans': 'Marans',
      '/breeds/orpington': 'Orpington',
      '/breeds/silkie': 'Silkie',
    },
    [
      {
        paths: ['/breeds/plymouth-rock'],
        links: ['/breeds/marans', '/breeds/silkie'],
      },
      {
        paths: ['/breeds/sussex-chicken', '/breeds/rhode-island-red'],
        links: [
          '/breeds/brahma-chicken',
          '/breeds/cornish-chicken',
          '/breeds/orpington',
          '/breeds/silkie',
        ],
      },
    ],
  ),
  ...topics(
    'Laying performance and egg grading',
    'Read flock performance separately from the grading standard for eggs.',
    {
      '/commodity-grades/usda-egg-grades': 'US egg grades',
      '/compare/breeds/heritage-hen-egg-output': 'Heritage hen egg output',
      '/compare/breeds/laying-chicken-breeds': 'Laying breeds side by side',
    },
    [
      {
        paths: ['/breeds/wyandotte'],
        links: [
          '/commodity-grades/usda-egg-grades',
          '/compare/breeds/heritage-hen-egg-output',
          '/compare/breeds/laying-chicken-breeds',
        ],
      },
      {
        paths: ['/breeds/new-hampshire-chicken'],
        links: [
          '/commodity-grades/usda-egg-grades',
          '/compare/breeds/laying-chicken-breeds',
        ],
      },
      {
        paths: ['/commodities/hen-eggs'],
        links: [
          '/compare/breeds/heritage-hen-egg-output',
          '/compare/breeds/laying-chicken-breeds',
        ],
      },
      {
        paths: ['/breeds/leghorn'],
        links: [
          '/commodity-grades/usda-egg-grades',
          '/compare/breeds/heritage-hen-egg-output',
        ],
      },
    ],
  ),
  ...topics(
    'Horse uses and conformation',
    'Compare working and riding types before interpreting breed measurements.',
    {
      '/breeds/clydesdale': 'Clydesdale',
      '/breeds/percheron': 'Percheron',
      '/breeds/shire-horse': 'Shire',
      '/compare/breeds/draught-horse-breeds': 'Draught horses',
      '/compare/breeds/light-horse-breeds': 'Light horses',
    },
    [
      {
        paths: [
          '/breeds/friesian-horse',
          '/breeds/haflinger',
          '/livestock/horses',
        ],
        links: [
          '/compare/breeds/draught-horse-breeds',
          '/compare/breeds/light-horse-breeds',
        ],
      },
      {
        paths: ['/breeds/andalusian'],
        links: [
          '/breeds/clydesdale',
          '/breeds/percheron',
          '/breeds/shire-horse',
          '/compare/breeds/draught-horse-breeds',
          '/compare/breeds/light-horse-breeds',
        ],
      },
    ],
  ),
  ...topics(
    'Meat sheep and sire comparisons',
    'Check breed purpose and trial definitions before comparing carcass traits.',
    {
      '/breeds/dorper': 'Dorper',
      '/breeds/katahdin': 'Katahdin',
      '/compare/breeds/lamb-sire-carcass-yield': 'Lamb carcass yield',
      '/compare/breeds/terminal-sire-sheep': 'Terminal sire sheep',
    },
    [
      {
        paths: ['/breeds/poll-dorset'],
        links: [
          '/breeds/dorper',
          '/breeds/katahdin',
          '/compare/breeds/lamb-sire-carcass-yield',
        ],
      },
      {
        paths: ['/livestock/sheep'],
        links: [
          '/compare/breeds/lamb-sire-carcass-yield',
          '/compare/breeds/terminal-sire-sheep',
        ],
      },
      {
        paths: ['/breeds/texel'],
        links: ['/compare/breeds/lamb-sire-carcass-yield'],
      },
    ],
  ),
  ...topics(
    'Fleece comparisons',
    'Check wool type and fleece weight on the same measurement basis.',
    {
      '/breeds/lincoln-longwool': 'Lincoln Longwool',
      '/compare/breeds/longwool-fleece-ranges': 'Longwool fleece ranges',
      '/compare/breeds/wool-sheep-breeds': 'Wool sheep breeds',
    },
    [
      {
        paths: ['/breeds/merino'],
        links: [
          '/breeds/lincoln-longwool',
          '/compare/breeds/longwool-fleece-ranges',
        ],
      },
      {
        paths: ['/breeds/romney-sheep', '/breeds/border-leicester'],
        links: ['/compare/breeds/wool-sheep-breeds'],
      },
      {
        paths: ['/commodities/raw-wool'],
        links: [
          '/breeds/lincoln-longwool',
          '/compare/breeds/longwool-fleece-ranges',
          '/compare/breeds/wool-sheep-breeds',
        ],
      },
    ],
  ),
  ...topics(
    'Dairy goat production',
    'Trace milk records to breed profiles and check lactation lengths.',
    {
      '/breeds/french-alpine': 'French Alpine',
      '/breeds/jamnapari': 'Jamnapari',
      '/breeds/saanen': 'Saanen',
      '/compare/breeds/dairy-goat-breeds': 'Dairy goat breeds',
      '/compare/breeds/lamancha-nigerian-dwarf-milk':
        'LaMancha and Nigerian Dwarf milk',
    },
    [
      {
        paths: ['/breeds/anglo-nubian'],
        links: [
          '/breeds/french-alpine',
          '/breeds/saanen',
          '/compare/breeds/lamancha-nigerian-dwarf-milk',
        ],
      },
      {
        paths: ['/breeds/toggenburg'],
        links: ['/breeds/jamnapari'],
      },
      {
        paths: ['/commodities/goat-milk'],
        links: [
          '/breeds/french-alpine',
          '/breeds/jamnapari',
          '/breeds/saanen',
          '/compare/breeds/dairy-goat-breeds',
          '/compare/breeds/lamancha-nigerian-dwarf-milk',
        ],
      },
      {
        paths: ['/livestock/goats'],
        links: [
          '/compare/breeds/dairy-goat-breeds',
          '/compare/breeds/lamancha-nigerian-dwarf-milk',
        ],
      },
    ],
  ),
  ...topics(
    'Goat weaning performance',
    'Compare weight weaned per doe separately from individual kid growth.',
    {
      '/breeds/kiko': 'Kiko',
      '/compare/breeds/boer-kiko-weaning': 'Boer and Kiko weaning results',
    },
    [
      {
        paths: ['/breeds/angora-goat'],
        links: ['/breeds/kiko', '/compare/breeds/boer-kiko-weaning'],
      },
      {
        paths: ['/livestock/goats', '/breeds/jamnapari'],
        links: ['/compare/breeds/boer-kiko-weaning'],
      },
    ],
  ),
  ...topics(
    'Pig breeds and growth records',
    'Review production purpose before comparing liveweight gain and backfat.',
    {
      '/breeds/gloucestershire-old-spots': 'Gloucestershire Old Spots',
      '/breeds/mangalica': 'Mangalica',
      '/breeds/tamworth-pig': 'Tamworth',
      '/compare/breeds/meat-pig-breeds': 'Pig breeds side by side',
      '/compare/breeds/pig-gain-and-backfat': 'Gain and backfat',
    },
    [
      {
        paths: ['/breeds/berkshire-pig'],
        links: ['/compare/breeds/meat-pig-breeds'],
      },
      {
        paths: ['/breeds/duroc'],
        links: [
          '/breeds/gloucestershire-old-spots',
          '/breeds/mangalica',
          '/breeds/tamworth-pig',
        ],
      },
      {
        paths: ['/breeds/landrace-pig'],
        links: [
          '/breeds/gloucestershire-old-spots',
          '/breeds/mangalica',
          '/breeds/tamworth-pig',
          '/compare/breeds/meat-pig-breeds',
        ],
      },
      {
        paths: ['/livestock/pigs'],
        links: [
          '/compare/breeds/meat-pig-breeds',
          '/compare/breeds/pig-gain-and-backfat',
        ],
      },
    ],
  ),
  ...topics(
    'Beef production and co-products',
    'Check calf weight measures alongside breed purposes and the separate hide commodity.',
    {
      '/breeds/highland-cattle': 'Highland cattle',
      '/breeds/wagyu': 'Wagyu',
      '/commodities/cattle-hides': 'Cattle hides',
      '/compare/breeds/calf-weaning-sires': 'Calf weaning comparisons',
    },
    [
      {
        paths: ['/breeds/texas-longhorn', '/breeds/hereford-cattle'],
        links: [
          '/breeds/wagyu',
          '/commodities/cattle-hides',
          '/compare/breeds/calf-weaning-sires',
        ],
      },
      {
        paths: ['/breeds/charolais'],
        links: [
          '/breeds/highland-cattle',
          '/breeds/wagyu',
          '/commodities/cattle-hides',
        ],
      },
      {
        paths: ['/livestock/cattle'],
        links: ['/compare/breeds/calf-weaning-sires'],
      },
    ],
  ),
  {
    paths: [
      '/breeds/ayrshire-cattle',
      '/breeds/guernsey-cattle',
      '/commodities/raw-cow-milk',
    ],
    title: 'Measuring dairy output',
    note: 'Compare fat and protein yields as well as milk weight.',
    links: [
      {
        href: '/compare/breeds/shorthorn-jersey-milk-solids',
        label: 'Shorthorn and Jersey milk solids',
      },
    ],
  },
  ...topics(
    'Apple handling and processing',
    'Separate fruit condition at storage from the specification for juice concentrate.',
    {
      '/commodity-products/apple-juice-concentrate': 'Apple Juice Concentrate',
      '/post-harvest-defects/water-core': 'Water-Core',
      '/tools/processing-recovery-calculator': 'Processing recovery calculator',
    },
    [
      {
        paths: ['/crops/apple'],
        links: [
          '/post-harvest-defects/water-core',
          '/tools/processing-recovery-calculator',
        ],
      },
      {
        paths: ['/commodities/fresh-apples'],
        links: ['/tools/processing-recovery-calculator'],
      },
      {
        paths: ['/compare/cultivars/apple-cultivars'],
        links: [
          '/commodity-products/apple-juice-concentrate',
          '/post-harvest-defects/water-core',
          '/tools/processing-recovery-calculator',
        ],
      },
    ],
  ),
  ...topics(
    'Cane processing',
    'Compare the source crop with its fibrous residue and check the basis of processing yields.',
    {
      '/commodity-products/bagasse': 'Bagasse',
      '/compare/crops/sugar-crops': 'Sugar crops',
      '/tools/processing-recovery-calculator': 'Processing recovery calculator',
    },
    [
      {
        paths: ['/crops/sugarcane'],
        links: ['/tools/processing-recovery-calculator'],
      },
      {
        paths: ['/compare/seasons/sugarcane-bangladesh-pakistan-ethiopia'],
        links: [
          '/commodity-products/bagasse',
          '/compare/crops/sugar-crops',
          '/tools/processing-recovery-calculator',
        ],
      },
      {
        paths: ['/commodities/sugarcane'],
        links: [
          '/compare/crops/sugar-crops',
          '/tools/processing-recovery-calculator',
        ],
      },
    ],
  ),
  ...topics(
    'Cassava material and outputs',
    'Distinguish named varieties from the fractions obtained after processing roots.',
    {
      '/commodity-products/cassava-peel': 'Cassava peel',
      '/commodity-products/cassava-starch': 'Cassava starch',
      '/compare/cultivars/tme-419-tms-30572': 'TME 419 and TMS 30572',
    },
    [
      {
        paths: [
          '/crops/cassava',
          '/commodities/cassava-roots',
          '/compare/crops/root-and-tuber-staples',
        ],
        links: ['/compare/cultivars/tme-419-tms-30572'],
      },
      {
        paths: [
          '/cultivars/tme-419',
          '/cultivars/tms-30572',
          '/compare/cultivars/tme-419-tms-30572',
        ],
        links: [
          '/commodity-products/cassava-peel',
          '/commodity-products/cassava-starch',
        ],
      },
    ],
  ),
  ...topics(
    'Tropical products and processing',
    'Compare source crops and the fractions separated when processing cocoa beans.',
    {
      '/commodity-products/cocoa-nibs': 'Cocoa nibs',
      '/commodity-products/cocoa-shell': 'Cocoa shell',
      '/compare/crops/tropical-beverage-crops': 'Tropical beverage crops',
    },
    [
      {
        paths: ['/commodities/cocoa-beans'],
        links: ['/compare/crops/tropical-beverage-crops'],
      },
      {
        paths: [
          '/crop-calendars/cocoa',
          '/compare/seasons/pineapple-plantain-liberia-equatorial-guinea',
        ],
        links: [
          '/commodity-products/cocoa-nibs',
          '/commodity-products/cocoa-shell',
          '/compare/crops/tropical-beverage-crops',
        ],
      },
    ],
  ),
  ...topics(
    'Vegetable handling',
    'Check the dried product separately from the harvested bulb or leaf.',
    {
      '/commodity-products/dehydrated-onion': 'Dehydrated onion',
      '/tools/processing-recovery-calculator': 'Processing recovery',
    },
    [
      {
        paths: ['/crops/onion', '/commodities/dry-bulb-onions'],
        links: ['/tools/processing-recovery-calculator'],
      },
      {
        paths: ['/compare/seasons/leafy-crops-chard-celery-chives'],
        links: [
          '/commodity-products/dehydrated-onion',
          '/tools/processing-recovery-calculator',
        ],
      },
    ],
  ),
  ...topics(
    'Wheat milling and quality',
    'Compare milled fractions and the tests used to describe grain or flour quality.',
    {
      '/commodity-products/durum-flour': 'Durum Flour',
      '/commodity-products/semolina': 'Semolina',
      '/quality-measurements/falling-number-test': 'Falling Number Test',
      '/quality-measurements/sieve-analysis': 'Sieve Analysis',
    },
    [
      {
        paths: ['/commodities/durum-wheat-grain', '/crops/wheat'],
        links: [
          '/quality-measurements/falling-number-test',
          '/quality-measurements/sieve-analysis',
        ],
      },
      {
        paths: ['/compare/cultivars/durum-wheats'],
        links: [
          '/commodity-products/durum-flour',
          '/commodity-products/semolina',
          '/quality-measurements/falling-number-test',
          '/quality-measurements/sieve-analysis',
        ],
      },
    ],
  ),
  ...topics(
    'Groundnut processing and production',
    'Read a regional yield series separately from the specification for extracted oil.',
    {
      '/commodity-products/groundnut-oil': 'Groundnut oil',
      '/compare/regions/peanuts-florida-texas':
        'Florida and Texas peanut yields',
    },
    [
      {
        paths: ['/commodities/groundnuts', '/crops/groundnut'],
        links: ['/compare/regions/peanuts-florida-texas'],
      },
      {
        paths: ['/compare/crops/major-oilseeds'],
        links: [
          '/commodity-products/groundnut-oil',
          '/compare/regions/peanuts-florida-texas',
        ],
      },
    ],
  ),
  ...topics(
    'Barley end uses',
    'Compare the processing methods, variety and field production behind the grain.',
    {
      '/commodity-products/malted-barley': 'Malted barley',
      '/commodity-products/pearl-barley': 'Pearl barley',
      '/compare/regions/barley-north-dakota-minnesota':
        'Barley in North Dakota and Minnesota',
      '/cultivars/morex-barley': 'Morex barley',
    },
    [
      {
        paths: ['/crops/barley'],
        links: ['/compare/regions/barley-north-dakota-minnesota'],
      },
      {
        paths: ['/commodities/barley-grain'],
        links: [
          '/compare/regions/barley-north-dakota-minnesota',
          '/cultivars/morex-barley',
        ],
      },
      {
        paths: ['/compare/cultivars/malting-and-reference-barleys'],
        links: [
          '/commodity-products/malted-barley',
          '/commodity-products/pearl-barley',
          '/compare/regions/barley-north-dakota-minnesota',
        ],
      },
    ],
  ),
  ...topics(
    'Citrus processing',
    'Check the processed product separately from the original fresh fruit weight.',
    {
      '/commodity-products/orange-juice': 'Orange Juice',
      '/tools/processing-recovery-calculator': 'Processing recovery calculator',
    },
    [
      {
        paths: ['/crops/orange', '/commodities/fresh-oranges'],
        links: ['/tools/processing-recovery-calculator'],
      },
      {
        paths: [
          '/compare/crops/citrus-fruits',
          '/compare/seasons/mandarin-grapefruit-pear-harvests',
        ],
        links: [
          '/commodity-products/orange-juice',
          '/tools/processing-recovery-calculator',
        ],
      },
    ],
  ),
  ...topics(
    'Oilseed crushing',
    'Distinguish the meal and oil streams for each raw material.',
    {
      '/commodity-products/rapeseed-meal': 'Rapeseed Meal',
      '/commodity-products/rapeseed-oil': 'Rapeseed Oil',
      '/commodity-products/sunflower-meal': 'Sunflower Meal',
      '/commodity-products/sunflower-oil': 'Sunflower Oil',
    },
    [
      {
        paths: ['/commodities/rapeseed', '/crops/oilseed-rape'],
        links: [
          '/commodity-products/sunflower-meal',
          '/commodity-products/sunflower-oil',
        ],
      },
      {
        paths: ['/commodities/sunflower-seed', '/crops/sunflower'],
        links: [
          '/commodity-products/rapeseed-meal',
          '/commodity-products/rapeseed-oil',
        ],
      },
    ],
  ),
  ...topics(
    'Grain processing and silage',
    'Check the product definition before comparing oats for processing with maize harvested as forage.',
    {
      '/commodity-products/rolled-oats': 'Rolled oats',
      '/compare/regions/california-wisconsin-corn-silage':
        'California and Wisconsin corn silage',
    },
    [
      {
        paths: ['/commodities/oat-grain'],
        links: ['/compare/regions/california-wisconsin-corn-silage'],
      },
      {
        paths: ['/compare/regions/oats-iowa-minnesota-south-dakota'],
        links: [
          '/commodity-products/rolled-oats',
          '/compare/regions/california-wisconsin-corn-silage',
        ],
      },
    ],
  ),
  ...topics(
    'Fibre crop outputs',
    'Separate the fibre from the woody fraction and check the source crop.',
    {
      '/commodity-products/shive': 'Shive',
      '/compare/crops/fibre-crops': 'Fibre crops side by side',
    },
    [
      {
        paths: ['/commodities/flax-fibre', '/commodities/hemp-fibre'],
        links: ['/compare/crops/fibre-crops'],
      },
      {
        paths: [
          '/commodities/jute-fibre',
          '/compare/seasons/cotton-jute-and-mallow',
        ],
        links: ['/commodity-products/shive', '/compare/crops/fibre-crops'],
      },
    ],
  ),
  ...topics(
    'Tomato processing',
    'Trace the concentrate and residual fraction before comparing mass recovery.',
    {
      '/commodity-products/tomato-paste': 'Tomato Paste',
      '/commodity-products/tomato-pomace': 'Tomato Pomace',
      '/tools/processing-recovery-calculator': 'Processing recovery calculator',
    },
    [
      {
        paths: ['/commodities/fresh-tomatoes', '/crops/tomato'],
        links: ['/tools/processing-recovery-calculator'],
      },
      {
        paths: ['/compare/cultivars/processing-tomatoes'],
        links: [
          '/commodity-products/tomato-paste',
          '/commodity-products/tomato-pomace',
          '/tools/processing-recovery-calculator',
        ],
      },
    ],
  ),
  {
    paths: ['/compare/seasons/andean-quinoa-nepal-buckwheat'],
    title: 'Andean agriculture',
    note: 'Compare country measures with the wider region before extrapolating from a single growing zone.',
    links: [
      {
        href: '/compare/countries/andean-producers',
        label: 'Andean producers',
      },
      {
        href: '/regions/latin-america-caribbean',
        label: 'Latin America and the Caribbean',
      },
    ],
  },
  ...topics(
    'Spice calendars',
    'Compare the source crops before examining the harvest records.',
    {
      '/compare/crops/tropical-spices': 'Tropical spice crops',
      '/compare/seasons/gabon-pepper-welsh-onion':
        'Pepper and Welsh onion in Gabon',
    },
    [
      {
        paths: [
          '/crops/ginger',
          '/compare/seasons/ginger-cardamom-nepal-cameroon-guinea',
        ],
        links: [
          '/compare/crops/tropical-spices',
          '/compare/seasons/gabon-pepper-welsh-onion',
        ],
      },
      {
        paths: ['/crops/black-pepper'],
        links: ['/compare/seasons/gabon-pepper-welsh-onion'],
      },
    ],
  ),
  ...topics(
    'Cotton variety references',
    'Check whether the fibre data describe a named variety or a wider crop group.',
    {
      '/compare/cultivars/acala-pima-fibre': 'Acala and Pima fibre',
      '/cultivars/acala-cotton': 'Acala cotton',
    },
    [
      {
        paths: ['/crops/cotton'],
        links: ['/compare/cultivars/acala-pima-fibre'],
      },
      {
        paths: [
          '/commodities/cotton-lint',
          '/crops/upland-cotton',
          '/compare/seasons/cotton-jute-and-mallow',
        ],
        links: [
          '/compare/cultivars/acala-pima-fibre',
          '/cultivars/acala-cotton',
        ],
      },
    ],
  ),
  {
    paths: [
      '/crops/sorghum',
      '/commodities/sorghum-grain',
      '/compare/seasons/finger-and-foxtail-millet',
    ],
    title: 'Sorghum reference lines',
    note: 'Check the identity of the two lines before applying a trial result.',
    links: [
      {
        href: '/compare/cultivars/btx623-btx642-sorghum',
        label: 'BTx623 and BTx642 sorghum',
      },
    ],
  },
  {
    paths: [
      '/crops/grape',
      '/commodities/table-grapes',
      '/compare/cultivars/white-wine-grapes',
    ],
    title: 'Grape end uses',
    note: 'Compare how an individual cultivar is used before interpreting fruit data.',
    links: [
      {
        href: '/compare/cultivars/concord-thompson-seedless',
        label: 'Concord and Thompson Seedless',
      },
    ],
  },
  ...topics(
    'Wheat research and quality',
    'Separate cultivar comparisons from grain quality measurements.',
    {
      '/compare/cultivars/maris-huntsman-cadenza': 'Maris Huntsman and Cadenza',
      '/quality-measurements/falling-number-test': 'Falling number test',
    },
    [
      {
        paths: ['/crops/wheat'],
        links: ['/compare/cultivars/maris-huntsman-cadenza'],
      },
      {
        paths: [
          '/commodities/wheat-grain',
          '/compare/cultivars/historic-bread-wheats',
        ],
        links: [
          '/compare/cultivars/maris-huntsman-cadenza',
          '/quality-measurements/falling-number-test',
        ],
      },
    ],
  ),
  {
    paths: [
      '/crops/maize',
      '/commodities/maize-grain',
      '/compare/cultivars/public-maize-inbreds',
    ],
    title: 'Maize reference material',
    note: 'Compare historic germplasm and regional production series separately.',
    links: [
      {
        href: '/compare/cultivars/reids-yellow-dent-lancaster',
        label: 'Reid’s Yellow Dent and Lancaster',
      },
      {
        href: '/compare/regions/karnataka-maharashtra-maize',
        label: 'Karnataka and Maharashtra maize',
      },
      {
        href: '/compare/regions/parana-rio-grande-do-sul-maize',
        label: 'Maize in southern Brazil',
      },
    ],
  },
  ...topics(
    'Soybean research material and pests',
    'Check the cultivar and the pest identity before interpreting a field observation.',
    {
      '/cultivars/forrest-soybean': 'Forrest soybean',
      '/pests/soybean-aphid': 'Soybean aphid',
    },
    [
      {
        paths: ['/commodities/soybeans'],
        links: ['/cultivars/forrest-soybean', '/pests/soybean-aphid'],
      },
      {
        paths: ['/cultivars/williams-82'],
        links: ['/pests/soybean-aphid'],
      },
    ],
  ),
  {
    paths: ['/commodities/almonds', '/compare/crops/tree-nuts'],
    title: 'Almond varieties',
    note: 'Check the named cultivar behind a nut or kernel description.',
    links: [
      {
        href: '/cultivars/carmel-almond',
        label: 'Carmel',
      },
      {
        href: '/cultivars/marcona-almond',
        label: 'Marcona',
      },
      {
        href: '/cultivars/nonpareil-almond',
        label: 'Nonpareil',
      },
    ],
  },
  {
    paths: [
      '/commodities/dry-beans',
      '/compare/crops/grain-legumes',
      '/compare/seasons/bambara-black-gram-lupin',
    ],
    title: 'Dry bean types',
    note: 'Distinguish market classes and seed characteristics before comparing pulse records.',
    links: [
      {
        href: '/cultivars/navy-bean',
        label: 'Navy bean',
      },
      {
        href: '/cultivars/pinto-bean',
        label: 'Pinto bean',
      },
      {
        href: '/cultivars/red-kidney-bean',
        label: 'Red kidney bean',
      },
    ],
  },
  {
    paths: ['/crops/potato', '/compare/cultivars/potato-cultivars'],
    title: 'Potato quality and timing',
    note: 'Check the storage defect separately from the growing season.',
    links: [
      {
        href: '/post-harvest-defects/greening',
        label: 'Potato greening',
      },
    ],
  },
  {
    paths: [
      '/crops/rice',
      '/commodities/rice-paddy',
      '/compare/countries/asia-rice-economies',
    ],
    title: 'Rice in India',
    note: 'Examine state averages and the underlying regions before comparing national yields.',
    links: [
      {
        href: '/compare/regions/madhya-pradesh-punjab-rice',
        label: 'Rice in Madhya Pradesh and Punjab',
      },
      {
        href: '/countries/india/regions',
        label: 'Agricultural regions of India',
      },
      {
        href: '/countries/india/regions/madhya-pradesh',
        label: 'Madhya Pradesh',
      },
      {
        href: '/countries/india/regions/punjab',
        label: 'Punjab',
      },
    ],
  },
  {
    paths: [
      '/crops/sunflower',
      '/commodities/sunflower-seed',
      '/crop-calendars/sunflower',
    ],
    title: 'US oil sunflower yields',
    note: 'Check the harvested area and yield figures for the two states.',
    links: [
      {
        href: '/compare/regions/oil-sunflower-north-south-dakota',
        label: 'North and South Dakota sunflowers',
      },
    ],
  },
  ...topics(
    'Coastal vegetable and fruit seasons',
    'Compare how a seasonal window shifts within a country.',
    {
      '/compare/seasons/algeria-fennel-strawberry':
        'Fennel and strawberry on Algeria’s coast',
      '/compare/seasons/mauritius-lychee-asparagus':
        'Lychee and asparagus in Mauritius',
    },
    [
      {
        paths: ['/compare/seasons/leafy-crops-chard-celery-chives'],
        links: [
          '/compare/seasons/algeria-fennel-strawberry',
          '/compare/seasons/mauritius-lychee-asparagus',
        ],
      },
      {
        paths: ['/crop-calendars/strawberry', '/crop-calendars/fennel'],
        links: ['/compare/seasons/mauritius-lychee-asparagus'],
      },
    ],
  ),
  {
    paths: [
      '/compare/seasons/pineapple-plantain-liberia-equatorial-guinea',
      '/crops/mango',
    ],
    title: 'Island and mainland fruit harvests',
    note: 'Check how an adjacent harvest differs from an overlap.',
    links: [
      {
        href: '/compare/seasons/equatorial-guinea-mango',
        label: 'Mango in Equatorial Guinea',
      },
    ],
  },
  {
    paths: [
      '/compare/seasons/olive-and-cashew-chile-jordan-kenya-zambia',
      '/commodities/hazelnuts',
    ],
    title: 'Comparing nut harvests',
    note: 'Check how altitude affects the ordering of the source windows.',
    links: [
      {
        href: '/compare/seasons/eritrea-hazelnut-highland-lowland',
        label: 'Eritrean hazelnut windows',
      },
    ],
  },
  {
    paths: [
      '/compare/seasons/ginger-cardamom-nepal-cameroon-guinea',
      '/compare/seasons/bitter-gourd-eggplant-tomatillo',
      '/compare/seasons/cotton-jute-and-mallow',
      '/crop-calendars/ginger',
    ],
    title: 'Missing operations and second seasons',
    note: 'Compare separate plantings with the harvests reported for each season.',
    links: [
      {
        href: '/compare/seasons/ethiopia-safflower-niger-seed',
        label: 'Safflower and niger seed in Ethiopia',
      },
      {
        href: '/compare/seasons/nepal-turmeric-niger-seed',
        label: 'Turmeric and niger seed in Nepal',
      },
      {
        href: '/compare/seasons/north-korea-welsh-onion-tobacco',
        label: 'Welsh onion and tobacco on the eastern coast of North Korea',
      },
    ],
  },
  {
    paths: [
      '/compare/regions/new-south-wales-western-australia-wheat',
      '/compare/countries/oceania-producers',
    ],
    title: 'Australian production regions',
    note: 'Locate additional state profiles before interpreting a two-state comparison.',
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
        href: '/countries/australia/regions/south-australia',
        label: 'South Australia',
      },
      {
        href: '/countries/australia/regions/tasmania',
        label: 'Tasmania',
      },
      {
        href: '/countries/australia/regions/victoria',
        label: 'Victoria',
      },
    ],
  },
  {
    paths: [
      '/compare/regions/bahia-sao-paulo-oranges',
      '/compare/countries/agricultural-land-brazil-india-canada',
    ],
    title: 'Brazilian production geography',
    note: 'Compare the state profiles with national land and production totals.',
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
  ...topics(
    'Southern Brazilian maize',
    'Compare the two regional profiles with their maize yield series.',
    {
      '/countries/brazil/regions/parana': 'Paraná',
      '/countries/brazil/regions/rio-grande-do-sul': 'Rio Grande do Sul',
      '/compare/regions/parana-rio-grande-do-sul-maize':
        'Paraná vs Rio Grande do Sul grain maize',
    },
    [
      {
        paths: ['/countries/brazil'],
        links: ['/compare/regions/parana-rio-grande-do-sul-maize'],
      },
      {
        paths: ['/compare/countries/americas-grain-exporters'],
        links: [
          '/countries/brazil/regions/parana',
          '/countries/brazil/regions/rio-grande-do-sul',
          '/compare/regions/parana-rio-grande-do-sul-maize',
        ],
      },
      {
        paths: ['/compare/regions/brazil-soybean-yields-and-maize-area'],
        links: [
          '/countries/brazil/regions/parana',
          '/countries/brazil/regions/rio-grande-do-sul',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/regions/alberta-saskatchewan-wheat',
      '/compare/countries/north-america-producers',
    ],
    title: 'Canadian provinces',
    note: 'Check the scope of provincial agriculture before comparing crop yields.',
    links: [
      {
        href: '/countries/canada/regions',
        label: 'Canada — subnational regions',
      },
      {
        href: '/countries/canada/regions/british-columbia',
        label: 'British Columbia',
      },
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
  {
    paths: [
      '/compare/regions/bretagne-occitanie-cereals',
      '/compare/countries/eu-major-producers',
    ],
    title: 'Grain regions of France',
    note: 'Examine additional regional profiles alongside the national cereal figures.',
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
        href: '/countries/france/regions/hauts-de-france',
        label: 'Hauts-de-France',
      },
    ],
  },
  ...topics(
    'Western France',
    'Compare farming systems and output across the two reporting regions.',
    {
      '/countries/france/regions/normandie': 'Normandie',
      '/countries/france/regions/nouvelle-aquitaine': 'Nouvelle-Aquitaine',
    },
    [
      {
        paths: ['/compare/regions/france-grain-maize-yields'],
        links: ['/countries/france/regions/normandie'],
      },
      {
        paths: ['/compare/regions/bretagne-occitanie-cereals'],
        links: [
          '/countries/france/regions/normandie',
          '/countries/france/regions/nouvelle-aquitaine',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/regions/baden-wurttemberg-schleswig-holstein-cereals',
      '/compare/countries/eu-major-producers',
    ],
    title: 'Agriculture in Germany',
    note: 'Use the state records to examine the regional composition of the German totals.',
    links: [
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
  ...topics(
    'Indian maize regions',
    'Check maize output and area for the two states separately from national rice data.',
    {
      '/countries/india/regions': 'India — subnational regions',
      '/countries/india/regions/karnataka': 'Karnataka',
      '/countries/india/regions/maharashtra': 'Maharashtra',
      '/compare/regions/karnataka-maharashtra-maize':
        'Karnataka vs Maharashtra maize',
    },
    [
      {
        paths: ['/countries/india'],
        links: ['/compare/regions/karnataka-maharashtra-maize'],
      },
      {
        paths: ['/compare/countries/asia-rice-economies'],
        links: [
          '/countries/india/regions/karnataka',
          '/countries/india/regions/maharashtra',
          '/compare/regions/karnataka-maharashtra-maize',
        ],
      },
      {
        paths: ['/compare/countries/south-asia-vs-southeast-asia'],
        links: [
          '/countries/india/regions',
          '/countries/india/regions/karnataka',
          '/countries/india/regions/maharashtra',
          '/compare/regions/karnataka-maharashtra-maize',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/regions/italy-spain-regional-cereals',
      '/compare/cultivars/durum-wheats',
    ],
    title: 'Italian crop regions',
    note: 'Compare northern and island regions before interpreting national grain data.',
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
        href: '/countries/italy/regions/sicily',
        label: 'Sicily',
      },
    ],
  },
  ...topics(
    'Polish production areas',
    'Locate the regional profiles used to compare cereal production.',
    {
      '/countries/poland/regions': 'Poland — subnational regions',
      '/countries/poland/regions/lublin': 'Lublin',
    },
    [
      {
        paths: ['/compare/regions/greater-poland-mazovia-cereals'],
        links: [
          '/countries/poland/regions',
          '/countries/poland/regions/lublin',
        ],
      },
      {
        paths: ['/compare/countries/eastern-europe-producers'],
        links: ['/countries/poland/regions/lublin'],
      },
    ],
  ),
  ...topics(
    'Barley and water in Spain',
    'Review the regional harvest and its reporting boundaries alongside the national context.',
    {
      '/countries/spain/regions': 'Spain — subnational regions',
      '/countries/spain/regions/aragon': 'Aragon',
      '/countries/spain/regions/castilla-y-leon': 'Castilla y León',
      '/compare/regions/aragon-castilla-leon-barley':
        'Aragon vs Castilla y León barley',
    },
    [
      {
        paths: ['/countries/spain'],
        links: ['/compare/regions/aragon-castilla-leon-barley'],
      },
      {
        paths: [
          '/compare/countries/irrigation-spain-greece-turkiye',
          '/crops/barley',
        ],
        links: [
          '/countries/spain/regions',
          '/countries/spain/regions/aragon',
          '/countries/spain/regions/castilla-y-leon',
          '/compare/regions/aragon-castilla-leon-barley',
        ],
      },
    ],
  ),
  ...topics(
    'US dairy and forage regions',
    'Check silage yields separately from the weight of corn harvested for grain.',
    {
      '/countries/united-states/regions/california': 'California',
      '/countries/united-states/regions/wisconsin': 'Wisconsin',
      '/compare/regions/california-wisconsin-corn-silage':
        'California vs Wisconsin corn silage',
    },
    [
      {
        paths: ['/countries/united-states'],
        links: ['/compare/regions/california-wisconsin-corn-silage'],
      },
      {
        paths: [
          '/compare/regions/corn-silage-nebraska-minnesota-south-dakota',
          '/commodities/raw-cow-milk',
        ],
        links: [
          '/countries/united-states/regions/california',
          '/countries/united-states/regions/wisconsin',
          '/compare/regions/california-wisconsin-corn-silage',
        ],
      },
    ],
  ),
  {
    paths: [
      '/agricultural-registries/usdm-drought-monitor',
      '/compare/regions/barley-north-dakota-minnesota',
      '/compare/regions/winter-wheat-kansas-texas-nebraska',
    ],
    title: 'Reading US drought reports',
    note: 'Check the reporting week before comparing a map with a seasonal crop record.',
    links: [
      {
        href: '/journal/climate/how-to-read-the-drought-monitor',
        label: 'How to read the Drought Monitor',
      },
      {
        href: '/journal/news/drought-monitor-week-of-25-august-2026',
        label: 'Drought Monitor report for August 25, 2026',
      },
    ],
  },
  {
    paths: [
      '/agricultural-registries/usda-organic-integrity',
      '/compare/registries/ippc-woah-official-reports',
      '/agricultural-regulations',
    ],
    title: 'Standards and certification',
    note: 'Distinguish a family of organic standards from a listing of individual certified operators.',
    links: [
      {
        href: '/standards/ifoam-family-of-standards',
        label: 'IFOAM Family of Standards',
      },
    ],
  },
];
