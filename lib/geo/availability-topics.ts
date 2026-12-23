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
export const availabilityTopics = [
  {
    paths: ['/regions/latin-america-caribbean'],
    title: 'South American seed listings',
    note: 'Check the two national agriculture offices and compare how variety names appear in their registers.',
    links: [
      {
        href: '/agricultural-authorities/argentina-agricultura',
        label: 'Argentina',
      },
      {
        href: '/agricultural-authorities/brazil-mapa',
        label: 'Brazil',
      },
      {
        href: '/compare/authorities/variety-registers-argentina-brazil',
        label: 'Variety registration in Argentina and Brazil',
      },
    ],
  },
  {
    paths: [
      '/agricultural-registries/apvma-pubcris',
      '/compare/registries/pubcris-hse-product-registers',
    ],
    title: 'Australian state coverage',
    note: 'Check state contacts alongside the national regional directory.',
    links: [
      {
        href: '/agricultural-authorities/australia-nsw-dpird',
        label: 'New South Wales',
      },
      {
        href: '/agricultural-authorities/australia-wa-dpird',
        label: 'Western Australia',
      },
      {
        href: '/countries/australia/regions',
        label: 'Australia — subnational regions',
      },
    ],
  },
  {
    paths: [
      '/agricultural-authorities/canada-cfia',
      '/compare/registries/pesticide-labels-us-canada',
    ],
    title: 'Canadian provincial contacts',
    note: 'Identify the provincial office for a farm before using a federal dataset.',
    links: [
      {
        href: '/agricultural-authorities/canada-bc-agf',
        label: 'British Columbia',
      },
      {
        href: '/agricultural-authorities/canada-omafa',
        label: 'Ontario',
      },
      {
        href: '/agricultural-authorities/canada-qc-mapaq',
        label: 'Québec',
      },
    ],
  },
  {
    paths: [
      '/standards/ippc-phytosanitary-standards',
      '/standards/phytosanitary-certification-system',
    ],
    title: 'Plant health in North America',
    note: 'Separate national contacts from the US export process and its certificate system.',
    links: [
      {
        href: '/agricultural-authorities/canada-cfia',
        label: 'Canadian Food Inspection Agency',
      },
      {
        href: '/agricultural-authorities/united-states-aphis',
        label: 'USDA APHIS',
      },
      {
        href: '/agricultural-registries/usda-aphis-pcit',
        label: 'Phytosanitary Certificate Issuance and Tracking (PCIT)',
      },
      {
        href: '/agricultural-regulations/us-plant-export-phytosanitary',
        label:
          'Phytosanitary certification for plant exports from the United States',
      },
    ],
  },
  {
    paths: [
      '/agricultural-registries/usda-aphis-pcit',
      '/agricultural-registries/eu-traces-nt',
    ],
    title: 'Andean plant documentation',
    note: 'Check the ministry and the document used for the origin in question.',
    links: [
      {
        href: '/agricultural-authorities/colombia-minagricultura',
        label: 'Colombia',
      },
      {
        href: '/agricultural-authorities/peru-midagri',
        label: 'Peru',
      },
      {
        href: '/compare/authorities/phytosanitary-documents-colombia-peru',
        label: 'Plant import documents in Colombia and Peru',
      },
    ],
  },
  {
    paths: [
      '/agricultural-registries/ippc-pest-reports',
      '/agricultural-authorities/united-states-aphis',
    ],
    title: 'Pacific plant imports',
    note: 'Find the agriculture office for each destination before checking import documents.',
    links: [
      {
        href: '/agricultural-authorities/japan-maff',
        label: 'Japan',
      },
      {
        href: '/agricultural-authorities/new-zealand-mpi',
        label: 'New Zealand',
      },
      {
        href: '/compare/authorities/plant-imports-new-zealand-japan',
        label: 'Plant import checks in New Zealand and Japan',
      },
    ],
  },
  {
    paths: [
      '/agricultural-registries/eu-plant-variety-portal',
      '/compare/authorities/national-listing-germany-czechia',
    ],
    title: 'Plant variety rights in Pakistan',
    note: 'Identify the national contact and compare the evidence used for variety protection.',
    links: [
      {
        href: '/agricultural-authorities/pakistan-mnfsr',
        label: 'Pakistan',
      },
      {
        href: '/compare/authorities/plant-variety-protection-nigeria-pakistan',
        label: 'Plant variety protection in Nigeria and Pakistan',
      },
    ],
  },
  ...topics(
    'National support programmes',
    'Compare the offices in Ukraine and Saudi Arabia and the records that describe support.',
    {
      '/agricultural-authorities/saudi-arabia-mewa': 'Saudi Arabia',
      '/agricultural-authorities/ukraine-minagro': 'Ukraine',
      '/compare/authorities/farm-support-ukraine-saudi-arabia':
        'Farm support applications in Ukraine and Saudi Arabia',
    },
    [
      {
        paths: ['/agricultural-support'],
        links: [
          '/agricultural-authorities/saudi-arabia-mewa',
          '/agricultural-authorities/ukraine-minagro',
          '/compare/authorities/farm-support-ukraine-saudi-arabia',
        ],
      },
      {
        paths: ['/compare/countries/mena-water-limited'],
        links: ['/agricultural-authorities/ukraine-minagro'],
      },
    ],
  ),
  {
    paths: [
      '/compare/regions/oil-sunflower-north-south-dakota',
      '/agricultural-authorities/united-states-aphis',
    ],
    title: 'Southern US agriculture offices',
    note: 'Find a state contact when a national crop total needs local context.',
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
    ],
  },
  {
    paths: [
      '/agricultural-registries/usda-ag-census',
      '/agricultural-registries/usda-nass-quickstats',
    ],
    title: 'Local US data contacts',
    note: 'Use the agency for the state named in the observation before comparing state series.',
    links: [
      {
        href: '/agricultural-authorities/united-states-canada-cdfa',
        label: 'California',
      },
      {
        href: '/agricultural-authorities/united-states-dacf',
        label: 'Maine',
      },
      {
        href: '/agricultural-authorities/united-states-vaafm',
        label: 'Vermont',
      },
      {
        href: '/agricultural-authorities/united-states-wi-datcp',
        label: 'Wisconsin',
      },
    ],
  },
  ...topics(
    'Following a revision',
    'Check how AgricultureID documents a change, evaluates conflicting evidence and publishes corrections.',
    {
      '/agricultural-changes': 'Agricultural Change History',
      '/journal/agricultureid/how-agricultureid-verifies-agricultural-data':
        'How AgricultureID verifies agricultural data',
      '/journal/agricultureid/welcome-to-agricultureid-journal':
        'Welcome to AgricultureID Journal',
      '/methodology/data': 'Data methodology',
      '/journal/agricultureid/how-agricultureid-handles-conflicting-official-sources':
        'How AgricultureID handles conflicting official sources',
    },
    [
      {
        paths: ['/agricultural-registries/usda-ers-data-products'],
        links: [
          '/agricultural-changes',
          '/journal/agricultureid/how-agricultureid-verifies-agricultural-data',
          '/journal/agricultureid/welcome-to-agricultureid-journal',
          '/methodology/data',
        ],
      },
      {
        paths: ['/compare/registries/eurostat-faostat-crop-area'],
        links: [
          '/journal/agricultureid/how-agricultureid-handles-conflicting-official-sources',
          '/journal/agricultureid/how-agricultureid-verifies-agricultural-data',
          '/journal/agricultureid/welcome-to-agricultureid-journal',
        ],
      },
      {
        paths: ['/agricultural-data'],
        links: [
          '/journal/agricultureid/how-agricultureid-handles-conflicting-official-sources',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/countries/agricultural-land-brazil-india-canada',
      '/agricultural-registries/faostat',
    ],
    title: 'Land use by region',
    note: 'Check land per person and forest cover alongside regional definitions.',
    links: [
      {
        href: '/agricultural-data/arable-land-per-person',
        label: 'Arable land per person',
      },
      {
        href: '/agricultural-data/forest-area-share',
        label: 'Forest area',
      },
      {
        href: '/regions/latin-america-caribbean',
        label: 'Latin America & Caribbean',
      },
      {
        href: '/regions/north-america',
        label: 'North America',
      },
      {
        href: '/regions/south-asia',
        label: 'South Asia',
      },
    ],
  },
  ...topics(
    'Food production and related indices',
    'Compare index coverage before interpreting a gap between crop and food output.',
    {
      '/agricultural-data/food-production-index': 'Food production index',
      '/journal/data/crop-food-livestock-index-gaps':
        'How crop, food and livestock indices move apart',
      '/compare/countries/sub-saharan-africa-producers':
        'Sub-Saharan Africa: South Africa vs Kenya vs Ethiopia vs Nigeria',
    },
    [
      {
        paths: [
          '/compare/countries/agriculture-gdp-jobs-ethiopia-kenya-nigeria',
        ],
        links: [
          '/agricultural-data/food-production-index',
          '/journal/data/crop-food-livestock-index-gaps',
        ],
      },
      {
        paths: ['/compare/countries/crop-food-indices-brazil-india-thailand'],
        links: [
          '/agricultural-data/food-production-index',
          '/compare/countries/sub-saharan-africa-producers',
        ],
      },
      {
        paths: ['/agricultural-registries/faostat'],
        links: ['/compare/countries/sub-saharan-africa-producers'],
      },
    ],
  ),
  {
    paths: [
      '/agricultural-authorities/australia-sa-pirsa',
      '/compare/countries/oceania-producers',
    ],
    title: 'Australian substance decisions',
    note: 'Browse the five parts of the Australian list and check the date of each decision.',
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
    'European product searches',
    'Distinguish EU substance decisions from product listings in the Netherlands, Britain and Spain.',
    {
      '/agricultural-inputs/active-substances/european-union':
        'European Union, page 1',
      '/agricultural-inputs/active-substances/european-union-p2':
        'European Union, page 2',
      '/agricultural-registries/ctgb-toelatingen': 'Ctgb Toelatingen',
      '/agricultural-registries/hse-pesticides-register':
        'Pesticides Register of Authorised Plant Protection Products',
      '/agricultural-registries/mapa-registro-fitosanitarios':
        'Registro de Productos Fitosanitarios',
    },
    [
      {
        paths: ['/standards/eu-organic-regulation'],
        links: [
          '/agricultural-inputs/active-substances/european-union',
          '/agricultural-inputs/active-substances/european-union-p2',
          '/agricultural-registries/ctgb-toelatingen',
          '/agricultural-registries/hse-pesticides-register',
          '/agricultural-registries/mapa-registro-fitosanitarios',
        ],
      },
      {
        paths: ['/compare/registries/pesticide-labels-us-canada'],
        links: [
          '/agricultural-inputs/active-substances/european-union',
          '/agricultural-inputs/active-substances/european-union-p2',
          '/agricultural-registries/ctgb-toelatingen',
          '/agricultural-registries/mapa-registro-fitosanitarios',
        ],
      },
      {
        paths: ['/agricultural-registries/anses-ephy'],
        links: ['/agricultural-registries/hse-pesticides-register'],
      },
    ],
  ),
  {
    paths: [
      '/agricultural-authorities/canada-bc-agf',
      '/agricultural-authorities/canada-omafa',
    ],
    title: 'Canadian input labels',
    note: 'Find the product group and compare the Canadian label search with its US counterpart.',
    links: [
      {
        href: '/agricultural-inputs/products/canada-fertilising-materials',
        label: 'Fertilising materials and adjuvants',
      },
      {
        href: '/agricultural-inputs/products/canada-fungicides',
        label: 'Fungicides and bactericides',
      },
      {
        href: '/agricultural-inputs/products/canada-other',
        label: 'Other products',
      },
      {
        href: '/compare/registries/pesticide-labels-us-canada',
        label: 'Pesticide label searches in the US and Canada',
      },
    ],
  },
  {
    paths: [
      '/agricultural-registries/geves-catalogue-officiel',
      '/compare/regions/bretagne-occitanie-cereals',
    ],
    title: 'Products listed in France',
    note: 'Start with the product group, then check the current French record for the exact use.',
    links: [
      {
        href: '/agricultural-inputs/products/france-fertilising-materials',
        label: 'Fertilising materials and adjuvants',
      },
      {
        href: '/agricultural-inputs/products/france-fungicides',
        label: 'Fungicides and bactericides',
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
      '/agricultural-regulations/us-plant-export-phytosanitary',
      '/agricultural-registries/health-canada-pesticide-label-search',
    ],
    title: 'Reading a US pesticide label',
    note: 'Follow an EPA record and check how the Journal interprets its fields.',
    links: [
      {
        href: '/agricultural-registries/epa-ppls',
        label: 'EPA Pesticide Product and Label System',
      },
      {
        href: '/journal/features/reading-a-pesticide-register',
        label:
          'What 43,591 authorisations look like when you read the registers',
      },
    ],
  },
  {
    paths: [
      '/compare/authorities/plant-variety-protection-nigeria-pakistan',
      '/compare/cultivars/navy-pinto-kidney-seed-size',
    ],
    title: 'Listing a variety in Europe',
    note: 'Separate a catalogue entry from a right granted to a breeder.',
    links: [
      {
        href: '/agricultural-registries/eu-plant-variety-portal',
        label: 'EU Plant Variety Portal',
      },
      {
        href: '/agricultural-registries/geves-catalogue-officiel',
        label:
          'Catalogue officiel des espèces et variétés de plantes cultivées en France',
      },
      {
        href: '/compare/authorities/national-listing-germany-czechia',
        label: 'Variety testing in Germany and Czechia',
      },
      {
        href: '/journal/regulations/variety-listing-and-breeders-rights',
        label: 'What a variety listing tells a seed buyer',
      },
    ],
  },
  {
    paths: [
      '/standards/iso-22000-food-safety-management',
      '/agricultural-regulations/us-plant-export-phytosanitary',
    ],
    title: 'Movement and health records',
    note: 'Separate consignment records from official plant and animal health notifications.',
    links: [
      {
        href: '/agricultural-registries/eu-traces-nt',
        label: 'TRACES NT',
      },
      {
        href: '/agricultural-registries/ippc-pest-reports',
        label: 'IPPC Official Pest Reports',
      },
      {
        href: '/agricultural-registries/woah-wahis',
        label: 'WAHIS — World Animal Health Information System',
      },
      {
        href: '/compare/registries/ippc-woah-official-reports',
        label: 'IPPC and WOAH reporting systems',
      },
    ],
  },
  {
    paths: [
      '/compare/countries/eu-major-producers',
      '/compare/countries/sub-saharan-africa-producers',
    ],
    title: 'Area series by reporting system',
    note: 'Check the geographic unit and the crop area definition before combining data.',
    links: [
      {
        href: '/agricultural-registries/faostat',
        label: 'FAOSTAT',
      },
      {
        href: '/compare/registries/eurostat-faostat-crop-area',
        label: 'Eurostat and FAOSTAT crop area statistics',
      },
    ],
  },
  ...topics(
    'Identifying products across borders',
    'Distinguish a plant name from a protected geographical name and check the standards context.',
    {
      '/agricultural-registries/usda-plants': 'USDA PLANTS Database',
      '/compare/authorities/geographical-indications-italy-turkiye':
        'Geographical indications in Italy and Türkiye',
      '/standards/wto-tbt-agreement': 'WTO TBT Agreement',
    },
    [
      {
        paths: ['/standards/gs1-traceability-standards'],
        links: [
          '/agricultural-registries/usda-plants',
          '/compare/authorities/geographical-indications-italy-turkiye',
          '/standards/wto-tbt-agreement',
        ],
      },
      {
        paths: ['/agricultural-registries/eu-plant-variety-portal'],
        links: [
          '/compare/authorities/geographical-indications-italy-turkiye',
          '/standards/wto-tbt-agreement',
        ],
      },
    ],
  ),
  {
    paths: ['/irrigation/irrigation-scheduling', '/soil-health/field-capacity'],
    title: 'US conservation support',
    note: 'Compare easements, stewardship, project partnerships and practice support.',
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
      '/compare/seasons/cassava-cameroon-bolivia-cote-divoire',
      '/compare/seasons/banana-coconut-harvest-windows',
    ],
    title: 'Tropical rainfall patterns',
    note: 'Review the difference between rainforest and monsoon climates before transferring a calendar.',
    links: [
      {
        href: '/agroecological-zones/koppen-af',
        label: 'Af — Tropical rainforest',
      },
      {
        href: '/agroecological-zones/koppen-am',
        label: 'Am — Tropical monsoon',
      },
    ],
  },
  ...topics(
    'Horse types and farm work',
    'Compare a riding breed with three breeds associated with draught work.',
    {
      '/breeds/american-quarter-horse': 'American Quarter Horse',
      '/breeds/clydesdale': 'Clydesdale',
      '/breeds/percheron': 'Percheron',
      '/breeds/shire-horse': 'Shire',
    },
    [
      {
        paths: ['/livestock/donkeys'],
        links: [
          '/breeds/american-quarter-horse',
          '/breeds/clydesdale',
          '/breeds/percheron',
          '/breeds/shire-horse',
        ],
      },
      {
        paths: ['/livestock/mule'],
        links: ['/breeds/american-quarter-horse'],
      },
    ],
  ),
  {
    paths: ['/commodity-grades/usda-egg-grades', '/livestock/quail'],
    title: 'Comparing laying stock',
    note: 'Check breed profiles against the reporting period used for egg numbers.',
    links: [
      {
        href: '/breeds/australorp',
        label: 'Australorp',
      },
      {
        href: '/breeds/leghorn',
        label: 'Leghorn',
      },
      {
        href: '/breeds/plymouth-rock',
        label: 'Plymouth Rock',
      },
      {
        href: '/breeds/rhode-island-red',
        label: 'Rhode Island Red',
      },
      {
        href: '/compare/breeds/heritage-hen-egg-output',
        label: 'Plymouth Rock vs New Hampshire vs Sussex eggs',
      },
      {
        href: '/compare/breeds/laying-chicken-breeds',
        label: 'Chicken breeds: Leghorn vs Rhode Island Red vs Australorp',
      },
    ],
  },
  ...topics(
    'Other poultry profiles',
    'Separate a chicken breed from a different poultry species when comparing flocks.',
    {
      '/breeds/silkie': 'Silkie',
      '/livestock/guinea-fowl': 'Guinea Fowl',
    },
    [
      {
        paths: ['/livestock/ducks', '/livestock/geese'],
        links: ['/breeds/silkie'],
      },
      {
        paths: ['/compare/breeds/heritage-hen-egg-output'],
        links: ['/livestock/guinea-fowl'],
      },
    ],
  ),
  ...topics(
    'Beef breed and weaning records',
    'Distinguish traits reported for an adult animal from measurements on its calf.',
    {
      '/breeds/belgian-blue': 'Belgian Blue',
      '/breeds/texas-longhorn': 'Texas Longhorn',
      '/breeds/wagyu': 'Wagyu (Japanese Black)',
      '/compare/breeds/calf-weaning-sires':
        'Simmental vs Angus vs Charolais calf weights',
    },
    [
      {
        paths: ['/commodities/cattle-hides'],
        links: [
          '/breeds/belgian-blue',
          '/breeds/texas-longhorn',
          '/breeds/wagyu',
          '/compare/breeds/calf-weaning-sires',
        ],
      },
      {
        paths: ['/breeds/gir-cattle'],
        links: ['/breeds/wagyu', '/compare/breeds/calf-weaning-sires'],
      },
    ],
  ),
  {
    paths: ['/commodities/goat-milk', '/commodities/sheep-milk'],
    title: 'Milk across cattle breeds',
    note: 'Check breed background and distinguish milk volume from the solids measure.',
    links: [
      {
        href: '/breeds/brown-swiss',
        label: 'Brown Swiss',
      },
      {
        href: '/breeds/gir-cattle',
        label: 'Gir',
      },
      {
        href: '/breeds/jersey-cattle',
        label: 'Jersey',
      },
      {
        href: '/compare/breeds/shorthorn-jersey-milk-solids',
        label: 'Milking Shorthorn vs Jersey vs Brown Swiss',
      },
    ],
  },
  {
    paths: ['/compare/breeds/meat-pig-breeds'],
    title: 'Pig production profiles',
    note: 'Compare breed histories alongside the production traits used for meat pigs.',
    links: [
      {
        href: '/breeds/berkshire-pig',
        label: 'Berkshire',
      },
    ],
  },
  ...topics(
    'Milk and weaning in goats',
    'Use dairy records for milk comparisons and a separate weaning measure for meat goats.',
    {
      '/breeds/lamancha-goat': 'LaMancha',
      '/breeds/toggenburg': 'Toggenburg',
      '/commodities/goat-milk': 'Goat Milk',
      '/compare/breeds/boer-kiko-weaning':
        'Boer vs Kiko kid weight weaned per doe',
      '/compare/breeds/lamancha-nigerian-dwarf-milk':
        'LaMancha vs Nigerian Dwarf vs Toggenburg milk',
    },
    [
      {
        paths: ['/compare/breeds/shorthorn-jersey-milk-solids'],
        links: [
          '/breeds/lamancha-goat',
          '/breeds/toggenburg',
          '/commodities/goat-milk',
          '/compare/breeds/boer-kiko-weaning',
        ],
      },
      {
        paths: ['/commodities/sheep-milk'],
        links: [
          '/breeds/lamancha-goat',
          '/breeds/toggenburg',
          '/compare/breeds/boer-kiko-weaning',
          '/compare/breeds/lamancha-nigerian-dwarf-milk',
        ],
      },
    ],
  ),
  ...topics(
    'Sheep production traits',
    'Separate fleece, milk and carcass comparisons before selecting a breed.',
    {
      '/breeds/romney-sheep': 'Romney',
      '/breeds/suffolk-sheep': 'Suffolk',
      '/commodities/sheep-milk': 'Sheep Milk',
      '/compare/breeds/lamb-sire-carcass-yield':
        'Dorper vs Katahdin vs Suffolk lamb carcasses',
      '/compare/breeds/wool-sheep-breeds':
        'Wool sheep breeds: Merino vs Rambouillet vs Corriedale',
    },
    [
      {
        paths: ['/livestock/alpacas'],
        links: [
          '/breeds/romney-sheep',
          '/breeds/suffolk-sheep',
          '/commodities/sheep-milk',
          '/compare/breeds/lamb-sire-carcass-yield',
          '/compare/breeds/wool-sheep-breeds',
        ],
      },
      {
        paths: ['/commodities/goat-milk'],
        links: [
          '/breeds/romney-sheep',
          '/breeds/suffolk-sheep',
          '/compare/breeds/lamb-sire-carcass-yield',
          '/compare/breeds/wool-sheep-breeds',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/seasons/millet-ghana-guinea-cameroon-cote-divoire',
      '/crops/quinoa',
    ],
    title: 'Grain and pseudocereal seasons',
    note: 'Check the grain name against the local harvest record and its region.',
    links: [
      {
        href: '/commodities/buckwheat-grain',
        label: 'Buckwheat Grain',
      },
      {
        href: '/compare/seasons/andean-quinoa-nepal-buckwheat',
        label: 'Quinoa in Chile and Bolivia and buckwheat in Nepal',
      },
      {
        href: '/compare/seasons/west-and-east-africa-fonio-teff',
        label: 'Fonio and teff harvests across four African countries',
      },
    ],
  },
  ...topics(
    'Animal product descriptions',
    'Check the physical product and which quality criteria apply to it.',
    {
      '/commodity-grades/usda-egg-grades':
        'United States Grade Standards for Shell Eggs',
      '/commodities/cattle-hides': 'Cattle Hides',
    },
    [
      {
        paths: ['/livestock/cattle', '/commodities'],
        links: ['/commodity-grades/usda-egg-grades'],
      },
      {
        paths: ['/livestock/chickens'],
        links: ['/commodities/cattle-hides'],
      },
    ],
  ),
  ...topics(
    'Tropical crop products',
    'Distinguish harvested fruit and spice capsules from the traded form.',
    {
      '/commodities/coffee-cherries': 'Coffee Cherries',
      '/commodities/green-cardamom': 'Green Cardamom',
      '/commodity-products/white-pepper': 'White Pepper',
      '/compare/crops/tropical-beverage-crops':
        'Beverage crops: coffee vs cocoa vs tea',
    },
    [
      {
        paths: ['/commodities/cocoa-beans'],
        links: [
          '/commodities/coffee-cherries',
          '/commodities/green-cardamom',
          '/commodity-products/white-pepper',
        ],
      },
      {
        paths: ['/commodities/black-pepper-corns'],
        links: [
          '/commodities/coffee-cherries',
          '/compare/crops/tropical-beverage-crops',
        ],
      },
      {
        paths: ['/crops/coffee'],
        links: [
          '/commodities/green-cardamom',
          '/commodity-products/white-pepper',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/seasons/grapes-apples-jordan-chile-bolivia',
      '/crops/orange',
    ],
    title: 'Fruit categories and calendars',
    note: 'Match the local source name to a specific citrus fruit or date palm.',
    links: [
      {
        href: '/commodities/dates',
        label: 'Dates',
      },
      {
        href: '/compare/seasons/citrus-date-palm-calendar-limits',
        label: 'Citrus and date palm across five growing zones',
      },
      {
        href: '/compare/seasons/orange-timor-leste-jordan-eritrea',
        label: 'Orange harvests in Timor-Leste, Jordan and Eritrea',
      },
      {
        href: '/crop-calendars/grapefruit',
        label: 'Grapefruit calendar',
      },
    ],
  },
  {
    paths: [
      '/compare/seasons/flax-eritrea-ethiopia-nepal-azerbaijan',
      '/compare/seasons/cotton-eritrea-senegal-nepal-pakistan',
    ],
    title: 'Tobacco timing and product form',
    note: 'Check the leaf harvest before comparing a calendar with the dried product.',
    links: [
      {
        href: '/commodities/dried-tobacco-leaf',
        label: 'Dried Tobacco Leaf',
      },
      {
        href: '/compare/seasons/north-korea-welsh-onion-tobacco',
        label: 'Welsh onion and tobacco on North Korea’s east coast',
      },
      {
        href: '/crop-calendars/tobacco',
        label: 'Tobacco calendar',
      },
    ],
  },
  ...topics(
    'Field fibre calendars',
    'Compare fibre crops and check whether the record describes the seed or harvested stem.',
    {
      '/commodities/seed-cotton': 'Seed Cotton',
      '/compare/seasons/cotton-eritrea-senegal-nepal-pakistan':
        'Cotton calendars in Eritrea, Senegal, Nepal and Pakistan',
      '/compare/seasons/flax-eritrea-ethiopia-nepal-azerbaijan':
        'Flax in Eritrea, Ethiopia, Nepal and Azerbaijan',
      '/commodities/jute-fibre': 'Jute Fibre',
    },
    [
      {
        paths: ['/commodities/hemp-fibre'],
        links: [
          '/commodities/seed-cotton',
          '/compare/seasons/cotton-eritrea-senegal-nepal-pakistan',
          '/compare/seasons/flax-eritrea-ethiopia-nepal-azerbaijan',
        ],
      },
      {
        paths: ['/crops/cotton'],
        links: [
          '/commodities/jute-fibre',
          '/compare/seasons/cotton-eritrea-senegal-nepal-pakistan',
          '/compare/seasons/flax-eritrea-ethiopia-nepal-azerbaijan',
        ],
      },
      {
        paths: ['/commodities/flax-fibre'],
        links: ['/commodities/seed-cotton'],
      },
    ],
  ),
  ...topics(
    'Grape uses and varieties',
    'Distinguish juice, wine and drying uses when choosing a grape profile.',
    {
      '/commodity-products/raisins': 'Raisins',
      '/compare/cultivars/concord-thompson-seedless':
        'Concord vs Thompson Seedless grapes',
      '/compare/cultivars/red-wine-grapes':
        'Red wine grapes: Cabernet Sauvignon vs Merlot vs Pinot Noir vs Tempranillo',
      '/compare/cultivars/white-wine-grapes':
        'White wine grapes: Chardonnay vs Sauvignon Blanc vs Riesling',
      '/commodities/wine-grapes': 'Wine Grapes',
    },
    [
      {
        paths: ['/quality-attributes/sugar-acid-ratio'],
        links: [
          '/commodity-products/raisins',
          '/compare/cultivars/concord-thompson-seedless',
          '/compare/cultivars/red-wine-grapes',
          '/compare/cultivars/white-wine-grapes',
        ],
      },
      {
        paths: ['/compare/seasons/grapes-apples-jordan-chile-bolivia'],
        links: [
          '/commodities/wine-grapes',
          '/commodity-products/raisins',
          '/compare/cultivars/concord-thompson-seedless',
          '/compare/cultivars/red-wine-grapes',
          '/compare/cultivars/white-wine-grapes',
        ],
      },
    ],
  ),
  ...topics(
    'From fruit to juice',
    'Trace juice and peel streams and compare the measures used to report acidity.',
    {
      '/commodity-products/apple-juice-concentrate': 'Apple Juice Concentrate',
      '/processing/juice-pressing': 'Juice Pressing',
      '/quality-measurements/titratable-acidity-titration':
        'Titratable Acidity Titration',
      '/commodity-products/citrus-peel': 'Citrus Peel',
      '/quality-attributes/sugar-acid-ratio': 'Sugar-Acid Ratio',
    },
    [
      {
        paths: ['/commodities/fresh-oranges'],
        links: [
          '/commodity-products/apple-juice-concentrate',
          '/processing/juice-pressing',
          '/quality-measurements/titratable-acidity-titration',
        ],
      },
      {
        paths: ['/commodities/fresh-apples'],
        links: [
          '/commodity-products/citrus-peel',
          '/quality-attributes/sugar-acid-ratio',
          '/quality-measurements/titratable-acidity-titration',
        ],
      },
      {
        paths: ['/compare/crops/pome-fruits'],
        links: [
          '/commodity-products/citrus-peel',
          '/processing/juice-pressing',
          '/quality-attributes/sugar-acid-ratio',
        ],
      },
    ],
  ),
  ...topics(
    'Rice fractions',
    'Check which fraction enters a size measurement after milling.',
    {
      '/commodity-products/broken-rice': 'Broken Rice',
      '/quality-measurements/sieve-analysis': 'Sieve Analysis',
    },
    [
      {
        paths: ['/commodities/brown-rice'],
        links: [
          '/commodity-products/broken-rice',
          '/quality-measurements/sieve-analysis',
        ],
      },
      {
        paths: ['/compare/cultivars/swarna-ir64-pusa-basmati'],
        links: ['/quality-measurements/sieve-analysis'],
      },
    ],
  ),
  ...topics(
    'Roots and starch products',
    'Compare starch sources and identify the peel stream before comparing yields.',
    {
      '/commodity-products/cassava-peel': 'Cassava Peel',
      '/commodity-products/cassava-starch': 'Cassava Starch',
      '/compare/cultivars/tme-419-tms-30572':
        'TME 419 vs TMS 30572 cassava root yields',
      '/commodity-products/potato-starch': 'Potato Starch',
    },
    [
      {
        paths: ['/crops/potato'],
        links: [
          '/commodity-products/cassava-peel',
          '/commodity-products/cassava-starch',
          '/compare/cultivars/tme-419-tms-30572',
        ],
      },
      {
        paths: ['/commodities/cassava-roots'],
        links: ['/commodity-products/potato-starch'],
      },
      {
        paths: ['/compare/seasons/cassava-cameroon-bolivia-cote-divoire'],
        links: [
          '/commodity-products/cassava-peel',
          '/commodity-products/cassava-starch',
          '/commodity-products/potato-starch',
          '/compare/cultivars/tme-419-tms-30572',
        ],
      },
    ],
  ),
  ...topics(
    'Cotton after ginning',
    'Trace varieties and separate lint, oil and meal from the seed stream.',
    {
      '/commodity-products/cotton-linters': 'Cotton Linters',
      '/commodity-products/cottonseed-meal': 'Cottonseed Meal',
      '/commodity-products/cottonseed-oil': 'Cottonseed Oil',
      '/cultivars/pima-cotton': 'Pima cotton',
      '/cultivars/acala-cotton': 'Acala cotton',
    },
    [
      {
        paths: ['/commodities/cotton-lint'],
        links: [
          '/commodity-products/cotton-linters',
          '/commodity-products/cottonseed-meal',
          '/commodity-products/cottonseed-oil',
          '/cultivars/pima-cotton',
        ],
      },
      {
        paths: ['/commodities/seed-cotton'],
        links: [
          '/commodity-products/cottonseed-meal',
          '/commodity-products/cottonseed-oil',
          '/cultivars/acala-cotton',
        ],
      },
      {
        paths: ['/commodities/cottonseed'],
        links: ['/cultivars/acala-cotton'],
      },
    ],
  ),
  ...topics(
    'Cereal milling outputs',
    'Identify the flour or semolina stream and keep field straw outside the milling balance.',
    {
      '/commodity-products/durum-flour': 'Durum Flour',
      '/commodity-products/rye-flour': 'Rye Flour',
      '/commodity-products/semolina': 'Semolina',
      '/commodity-products/wheat-straw': 'Wheat Straw',
      '/processing/roller-milling': 'Roller Milling',
    },
    [
      {
        paths: ['/compare/seasons/bread-wheat-july-ethiopia-ecuador-burundi'],
        links: [
          '/commodity-products/durum-flour',
          '/commodity-products/rye-flour',
          '/commodity-products/semolina',
          '/commodity-products/wheat-straw',
          '/processing/roller-milling',
        ],
      },
      {
        paths: ['/commodities/durum-wheat-grain'],
        links: [
          '/commodity-products/rye-flour',
          '/commodity-products/wheat-straw',
          '/processing/roller-milling',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/regions/peanuts-florida-texas',
      '/market-terms/crush-spread',
    ],
    title: 'Oilseed products',
    note: 'Compare oil crops, their extracted oils and the meal left after extraction.',
    links: [
      {
        href: '/commodity-products/groundnut-oil',
        label: 'Groundnut Oil',
      },
      {
        href: '/compare/crops/major-oilseeds',
        label: 'Oilseeds: soybean vs sunflower vs oilseed rape vs groundnut',
      },
      {
        href: '/processing/meal-desolventising-and-toasting',
        label: 'Meal Desolventising and Toasting',
      },
    ],
  },
  ...topics(
    'Maize fractions and moisture',
    'Identify bran and germ and check how moisture content is measured.',
    {
      '/commodity-products/maize-bran': 'Maize Bran',
      '/commodity-products/maize-germ': 'Maize Germ',
      '/quality-measurements/oven-drying-method': 'Oven-Drying Method',
    },
    [
      {
        paths: ['/quality-measurements/sieve-analysis'],
        links: [
          '/commodity-products/maize-bran',
          '/commodity-products/maize-germ',
          '/quality-measurements/oven-drying-method',
        ],
      },
      {
        paths: ['/compare/regions/corn-grain-iowa-illinois-indiana'],
        links: ['/quality-measurements/oven-drying-method'],
      },
    ],
  ),
  {
    paths: [
      '/compare/seasons/barley-bolivia-chile-colombia-bangladesh',
      '/cultivars/maris-otter',
    ],
    title: 'Barley end uses',
    note: 'Compare the grain’s growing region with the product obtained by malting or pearling.',
    links: [
      {
        href: '/commodity-products/malted-barley',
        label: 'Malted Barley',
      },
      {
        href: '/commodity-products/pearl-barley',
        label: 'Pearl Barley',
      },
      {
        href: '/compare/regions/barley-north-dakota-minnesota',
        label: 'Barley yields in North Dakota and Minnesota',
      },
    ],
  },
  {
    paths: [
      '/compare/seasons/oats-bolivia-chile-colombia-azerbaijan',
      '/quality-measurements/sieve-analysis',
    ],
    title: 'Oat grain and hulls',
    note: 'Compare a named oat with the region of production and the hull fraction.',
    links: [
      {
        href: '/commodity-products/oat-hulls',
        label: 'Oat Hulls',
      },
      {
        href: '/compare/regions/oats-iowa-minnesota-south-dakota',
        label: 'Oat yields in Iowa, Minnesota and South Dakota',
      },
      {
        href: '/cultivars/ogle-oat',
        label: 'Ogle',
      },
    ],
  },
  {
    paths: [
      '/compare/seasons/sugarcane-bangladesh-pakistan-ethiopia',
      '/compare/regions/sugarbeets-minnesota-north-dakota-nebraska',
    ],
    title: 'Sugar extraction routes',
    note: 'Distinguish beet and cane processing before comparing raw and refined sugar.',
    links: [
      {
        href: '/commodity-products/raw-sugar',
        label: 'Raw Sugar',
      },
      {
        href: '/processing/beet-diffusion-extraction',
        label: 'Beet Diffusion Extraction',
      },
      {
        href: '/processing/juice-extraction-milling',
        label: 'Juice Extraction by Milling',
      },
    ],
  },
  ...topics(
    'Processing tomatoes',
    'Follow the selected cultivar into concentrated product and the residual stream.',
    {
      '/commodity-products/tomato-paste': 'Tomato Paste',
      '/commodity-products/tomato-pomace': 'Tomato Pomace',
      '/compare/cultivars/processing-tomatoes':
        'Tomato cultivars: Heinz 1706 vs San Marzano vs Roma vs Brandywine',
    },
    [
      {
        paths: [
          '/compare/seasons/tomato-chilli-eggplant-azerbaijan-colombia-chile',
        ],
        links: [
          '/commodity-products/tomato-paste',
          '/commodity-products/tomato-pomace',
          '/compare/cultivars/processing-tomatoes',
        ],
      },
      {
        paths: ['/commodities/fresh-tomatoes'],
        links: ['/compare/cultivars/processing-tomatoes'],
      },
    ],
  ),
  {
    paths: [
      '/compare/regions/greater-poland-mazovia-cereals',
      '/compare/regions/germany-regional-barley-yields',
    ],
    title: 'European cereal context',
    note: 'Compare national production and the timing of the Ukrainian cereal series.',
    links: [
      {
        href: '/compare/countries/eastern-europe-producers',
        label:
          'Eastern Europe: Ukraine vs Poland vs Romania vs Hungary vs Czechia',
      },
      {
        href: '/compare/countries/eu-major-producers',
        label: 'EU producers: France vs Germany vs Spain vs Italy vs Poland',
      },
      {
        href: '/journal/data/ukraine-cereal-yield-and-harvest',
        label: 'Why Ukraine harvested less grain despite higher cereal yields',
      },
    ],
  },
  ...topics(
    'Australian regional production',
    'Check Queensland and Victoria separately before comparing Oceania totals.',
    {
      '/compare/countries/oceania-producers':
        'Oceania: Australia vs New Zealand',
      '/countries/australia/regions/queensland': 'Queensland',
      '/countries/australia/regions/victoria': 'Victoria',
    },
    [
      {
        paths: ['/agricultural-authorities/new-zealand-mpi'],
        links: [
          '/compare/countries/oceania-producers',
          '/countries/australia/regions/queensland',
          '/countries/australia/regions/victoria',
        ],
      },
      {
        paths: [
          '/compare/countries/fertilizer-new-zealand-netherlands-australia',
        ],
        links: [
          '/countries/australia/regions/queensland',
          '/countries/australia/regions/victoria',
        ],
      },
      {
        paths: ['/agricultural-authorities/australia-nsw-dpird'],
        links: ['/compare/countries/oceania-producers'],
      },
    ],
  ),
  {
    paths: [
      '/compare/seasons/almond-apricot-chile-jordan',
      '/compare/seasons/peach-cherry-jordan-chile',
    ],
    title: 'Comparing orchard crops',
    note: 'Choose the fruit group that matches the species before comparing production.',
    links: [
      {
        href: '/compare/crops/citrus-fruits',
        label: 'Citrus: orange vs lemon vs lime vs grapefruit',
      },
      {
        href: '/compare/crops/pome-fruits',
        label: 'Pome fruits: apple vs pear',
      },
      {
        href: '/compare/crops/stone-fruits',
        label: 'Stone fruits: peach vs apricot vs plum vs cherry',
      },
      {
        href: '/compare/crops/tree-nuts',
        label: 'Tree nuts: almond vs walnut vs hazelnut vs pistachio',
      },
    ],
  },
  ...topics(
    'Orchard cultivars and timing',
    'Compare almond varieties and local stone fruit harvest periods.',
    {
      '/compare/cultivars/almond-cultivars':
        'Almond cultivars: Nonpareil vs Carmel vs Marcona',
      '/compare/seasons/almond-apricot-chile-jordan':
        'Almond and apricot calendars in Chile and Jordan',
      '/compare/seasons/peach-cherry-jordan-chile':
        'Peach and cherry harvest dates in Jordan and Chile',
    },
    [
      {
        paths: ['/compare/crops/stone-fruits'],
        links: [
          '/compare/cultivars/almond-cultivars',
          '/compare/seasons/almond-apricot-chile-jordan',
          '/compare/seasons/peach-cherry-jordan-chile',
        ],
      },
      {
        paths: ['/compare/crops/tree-nuts'],
        links: [
          '/compare/seasons/almond-apricot-chile-jordan',
          '/compare/seasons/peach-cherry-jordan-chile',
        ],
      },
    ],
  ),
  ...topics(
    'Sorghum reference lines',
    'Check the two line names before comparing their reported traits.',
    {
      '/cultivars/btx623-sorghum': 'BTx623',
      '/cultivars/btx642-sorghum': 'BTx642 (B35)',
      '/compare/cultivars/btx623-btx642-sorghum':
        'BTx623 vs BTx642 sorghum flowering time',
    },
    [
      {
        paths: ['/compare/seasons/finger-and-foxtail-millet'],
        links: ['/cultivars/btx623-sorghum', '/cultivars/btx642-sorghum'],
      },
      {
        paths: ['/compare/seasons/millet-ghana-guinea-cameroon-cote-divoire'],
        links: [
          '/compare/cultivars/btx623-btx642-sorghum',
          '/cultivars/btx623-sorghum',
          '/cultivars/btx642-sorghum',
        ],
      },
    ],
  ),
  ...topics(
    'Wheat types and named lines',
    'Identify the wheat type and separate variety evidence from harvest timing.',
    {
      '/compare/cultivars/maris-huntsman-cadenza':
        'Maris Huntsman vs Cadenza wheat yields',
      '/compare/seasons/durum-emmer-ethiopia-algeria-azerbaijan':
        'Durum wheat and emmer in Ethiopia, Algeria and Azerbaijan',
      '/compare/cultivars/durum-wheats': 'Durum wheats: Kronos vs Svevo',
    },
    [
      {
        paths: ['/compare/regions/italian-durum-wheat-specialization'],
        links: [
          '/compare/cultivars/maris-huntsman-cadenza',
          '/compare/seasons/durum-emmer-ethiopia-algeria-azerbaijan',
        ],
      },
      {
        paths: ['/crops/wheat'],
        links: [
          '/compare/cultivars/durum-wheats',
          '/compare/seasons/durum-emmer-ethiopia-algeria-azerbaijan',
        ],
      },
      {
        paths: ['/compare/seasons/bread-wheat-july-ethiopia-ecuador-burundi'],
        links: [
          '/compare/cultivars/durum-wheats',
          '/compare/cultivars/maris-huntsman-cadenza',
        ],
      },
    ],
  ),
  ...topics(
    'Dry bean classes',
    'Compare seed size for three market classes alongside the class profiles.',
    {
      '/compare/cultivars/navy-pinto-kidney-seed-size':
        'Navy vs pinto vs red kidney bean seed size',
      '/cultivars/navy-bean': 'Navy bean',
      '/cultivars/pinto-bean': 'Pinto bean',
      '/cultivars/red-kidney-bean': 'Red kidney bean',
    },
    [
      {
        paths: [
          '/compare/seasons/lima-common-bean-kyrgyzstan-nepal-cabo-verde',
        ],
        links: [
          '/compare/cultivars/navy-pinto-kidney-seed-size',
          '/cultivars/navy-bean',
          '/cultivars/pinto-bean',
          '/cultivars/red-kidney-bean',
        ],
      },
      {
        paths: ['/commodities/dry-beans'],
        links: ['/compare/cultivars/navy-pinto-kidney-seed-size'],
      },
    ],
  ),
  ...topics(
    'Potato field and storage checks',
    'Look up the cultivar and distinguish tuber damage from disease and root pests.',
    {
      '/compare/cultivars/potato-cultivars':
        'Potato cultivars: Russet Burbank vs Maris Piper vs Yukon Gold vs King Edward vs Désirée',
      '/pests/potato-cyst-nematode': 'Potato Cyst Nematode',
      '/pests/potato-tuber-moth': 'Potato Tuber Moth',
      '/plant-diseases/late-blight': 'Late Blight',
    },
    [
      {
        paths: ['/commodity-products/potato-starch'],
        links: [
          '/compare/cultivars/potato-cultivars',
          '/pests/potato-cyst-nematode',
          '/pests/potato-tuber-moth',
          '/plant-diseases/late-blight',
        ],
      },
      {
        paths: ['/compare/cultivars/potato-cultivars'],
        links: [
          '/pests/potato-cyst-nematode',
          '/pests/potato-tuber-moth',
          '/plant-diseases/late-blight',
        ],
      },
      {
        paths: ['/crops/potato'],
        links: ['/compare/cultivars/potato-cultivars'],
      },
    ],
  ),
  ...topics(
    'Reference soybean material',
    'Check which named variety supplies the observation in a soybean comparison.',
    {
      '/compare/cultivars/reference-soybeans':
        'Soybean cultivars: Williams 82 vs Forrest vs Lee',
      '/cultivars/forrest-soybean': 'Forrest',
      '/cultivars/lee-soybean': 'Lee',
      '/cultivars/williams-82': 'Williams 82',
    },
    [
      {
        paths: ['/market-terms/crush-spread'],
        links: [
          '/compare/cultivars/reference-soybeans',
          '/cultivars/forrest-soybean',
          '/cultivars/lee-soybean',
          '/cultivars/williams-82',
        ],
      },
      {
        paths: ['/compare/regions/soybeans-illinois-iowa-indiana'],
        links: ['/cultivars/forrest-soybean'],
      },
      {
        paths: ['/crops/soybean'],
        links: ['/compare/cultivars/reference-soybeans'],
      },
    ],
  ),
  ...topics(
    'Maize lines and fieldwork',
    'Separate reference lines from regional grain data and current field operations.',
    {
      '/compare/cultivars/reids-yellow-dent-lancaster':
        'Reid’s Yellow Dent vs Lancaster Sure Crop',
      '/compare/regions/corn-grain-iowa-illinois-indiana':
        'Corn grain yields in Iowa, Illinois and Indiana',
      '/journal/data/iowa-corn-soybean-fieldwork':
        'When Iowa corn and soybean fieldwork overlaps',
    },
    [
      {
        paths: ['/compare/seasons/sweetcorn-burundi-cameroon-azerbaijan'],
        links: [
          '/compare/cultivars/reids-yellow-dent-lancaster',
          '/compare/regions/corn-grain-iowa-illinois-indiana',
          '/journal/data/iowa-corn-soybean-fieldwork',
        ],
      },
      {
        paths: ['/crops/maize'],
        links: [
          '/compare/regions/corn-grain-iowa-illinois-indiana',
          '/journal/data/iowa-corn-soybean-fieldwork',
        ],
      },
      {
        paths: ['/compare/regions/soybeans-illinois-iowa-indiana'],
        links: ['/compare/cultivars/reids-yellow-dent-lancaster'],
      },
    ],
  ),
  {
    paths: [
      '/compare/regions/madhya-pradesh-punjab-rice',
      '/commodity-products/broken-rice',
    ],
    title: 'Rice cultivar identity',
    note: 'Match the variety name to the record before comparing grain type or maturity.',
    links: [
      {
        href: '/compare/cultivars/swarna-ir64-pusa-basmati',
        label: 'Swarna vs IR64 vs Pusa Basmati 1 rice',
      },
      {
        href: '/cultivars/ir36',
        label: 'IR36',
      },
      {
        href: '/cultivars/ir8',
        label: 'IR8',
      },
      {
        href: '/cultivars/koshihikari',
        label: 'Koshihikari',
      },
      {
        href: '/cultivars/nipponbare',
        label: 'Nipponbare',
      },
    ],
  },
  ...topics(
    'European cereal statistics',
    'Check the crop definition and the reporting region behind each yield series.',
    {
      '/compare/regions/aragon-castilla-leon-barley':
        'Aragon vs Castilla y León barley',
      '/compare/regions/baden-wurttemberg-schleswig-holstein-cereals':
        'Baden-Württemberg vs Schleswig-Holstein cereals',
      '/compare/regions/bretagne-occitanie-cereals':
        'Bretagne vs Occitanie cereal production',
      '/compare/regions/germany-regional-barley-yields':
        'Barley yields in four German states',
      '/journal/data/reading-three-cereal-harvests-in-europe':
        'How one harvest changes the case for a grain supplier',
      '/journal/data/regional-cereal-area-and-output-in-france-and-germany':
        'When more cereal hectares deliver less grain',
      '/compare/regions/greater-poland-mazovia-cereals':
        'Greater Poland vs Mazovia grain harvests',
    },
    [
      {
        paths: ['/compare/countries/eastern-europe-producers'],
        links: [
          '/compare/regions/aragon-castilla-leon-barley',
          '/compare/regions/baden-wurttemberg-schleswig-holstein-cereals',
          '/compare/regions/bretagne-occitanie-cereals',
          '/compare/regions/germany-regional-barley-yields',
          '/journal/data/reading-three-cereal-harvests-in-europe',
          '/journal/data/regional-cereal-area-and-output-in-france-and-germany',
        ],
      },
      {
        paths: ['/compare/seasons/barley-bolivia-chile-colombia-bangladesh'],
        links: [
          '/compare/regions/aragon-castilla-leon-barley',
          '/compare/regions/baden-wurttemberg-schleswig-holstein-cereals',
          '/compare/regions/bretagne-occitanie-cereals',
          '/compare/regions/germany-regional-barley-yields',
          '/compare/regions/greater-poland-mazovia-cereals',
          '/journal/data/reading-three-cereal-harvests-in-europe',
          '/journal/data/regional-cereal-area-and-output-in-france-and-germany',
        ],
      },
      {
        paths: ['/compare/countries/eu-major-producers'],
        links: ['/compare/regions/greater-poland-mazovia-cereals'],
      },
    ],
  ),
  ...topics(
    'Italian grain regions',
    'Locate the regional profiles before checking where durum wheat is concentrated.',
    {
      '/compare/regions/italian-durum-wheat-specialization':
        'Durum wheat in Sicily, Lombardy and Emilia-Romagna',
      '/countries/italy/regions/apulia': 'Apulia',
      '/countries/italy/regions/emilia-romagna': 'Emilia-Romagna',
      '/countries/italy/regions/lombardy': 'Lombardy',
      '/countries/italy/regions/sicily': 'Sicily',
      '/countries/italy/regions/veneto': 'Veneto',
    },
    [
      {
        paths: ['/compare/seasons/durum-emmer-ethiopia-algeria-azerbaijan'],
        links: [
          '/compare/regions/italian-durum-wheat-specialization',
          '/countries/italy/regions/apulia',
          '/countries/italy/regions/emilia-romagna',
          '/countries/italy/regions/lombardy',
          '/countries/italy/regions/sicily',
          '/countries/italy/regions/veneto',
        ],
      },
      {
        paths: ['/compare/cultivars/durum-wheats'],
        links: [
          '/countries/italy/regions/apulia',
          '/countries/italy/regions/veneto',
        ],
      },
    ],
  ),
  {
    paths: [
      '/regions/south-asia',
      '/compare/cultivars/swarna-ir64-pusa-basmati',
    ],
    title: 'Regional production in India',
    note: 'Compare state profiles and check the two states used in the rice study.',
    links: [
      {
        href: '/compare/regions/madhya-pradesh-punjab-rice',
        label: 'Madhya Pradesh vs Punjab rice',
      },
      {
        href: '/countries/india/regions/gujarat',
        label: 'Gujarat',
      },
      {
        href: '/countries/india/regions/karnataka',
        label: 'Karnataka',
      },
      {
        href: '/countries/india/regions/madhya-pradesh',
        label: 'Madhya Pradesh',
      },
      {
        href: '/countries/india/regions/maharashtra',
        label: 'Maharashtra',
      },
      {
        href: '/countries/india/regions/punjab',
        label: 'Punjab',
      },
      {
        href: '/countries/india/regions/uttar-pradesh',
        label: 'Uttar Pradesh',
      },
    ],
  },
  {
    paths: [
      '/compare/cultivars/reference-soybeans',
      '/compare/seasons/dry-pea-groundnut-bangladesh-bolivia-burundi',
    ],
    title: 'US oilseed regions',
    note: 'Compare peanut, sunflower and soybean yields within the same reporting system.',
    links: [
      {
        href: '/compare/regions/oil-sunflower-north-south-dakota',
        label: 'Oil sunflower yields in the Dakotas',
      },
      {
        href: '/compare/regions/peanuts-florida-texas',
        label: 'Peanut yields in Florida and Texas',
      },
      {
        href: '/compare/regions/soybeans-illinois-iowa-indiana',
        label: 'Soybean yields in Illinois, Iowa and Indiana',
      },
    ],
  },
  {
    paths: [
      '/compare/regions/barley-north-dakota-minnesota',
      '/compare/regions/oats-iowa-minnesota-south-dakota',
    ],
    title: 'Northern US harvests',
    note: 'Check which states and units enter the spring wheat and sugarbeet comparisons.',
    links: [
      {
        href: '/compare/regions/spring-wheat-dakotas-minnesota',
        label: 'Spring wheat yields in Minnesota and the Dakotas',
      },
      {
        href: '/compare/regions/sugarbeets-minnesota-north-dakota-nebraska',
        label: 'Sugarbeet yields in Minnesota, North Dakota and Nebraska',
      },
    ],
  },
  {
    paths: [
      '/compare/seasons/broccoli-cauliflower-cabo-verde-bangladesh-colombia',
      '/compare/seasons/lettuce-radish-leek-may-harvest',
    ],
    title: 'Short fruit and herb seasons',
    note: 'Examine local fennel and strawberry dates and the Algerian comparison.',
    links: [
      {
        href: '/compare/seasons/algeria-fennel-strawberry',
        label: 'Fennel and strawberry seasons on Algeria’s coast',
      },
      {
        href: '/crop-calendars/fennel',
        label: 'Fennel calendar',
      },
      {
        href: '/crop-calendars/strawberry',
        label: 'Strawberry calendar',
      },
    ],
  },
  {
    paths: [
      '/compare/seasons/chickpea-lentil-algeria-bangladesh-azerbaijan',
      '/compare/seasons/sesame-nepal-pakistan-ethiopia-sudan',
    ],
    title: 'Spice and seed harvests',
    note: 'Compare the local operation and the dates used for each spice or oilseed.',
    links: [
      {
        href: '/compare/seasons/anise-caraway-egypt-bangladesh',
        label: 'Anise and caraway in Egypt and Bangladesh',
      },
      {
        href: '/compare/seasons/egypt-nepal-cumin-coriander',
        label: 'Cumin and coriander in Egypt and Nepal',
      },
      {
        href: '/compare/seasons/mustard-fenugreek-nepal-bangladesh-myanmar',
        label: 'Mustard and fenugreek in Nepal, Bangladesh and Myanmar',
      },
      {
        href: '/compare/seasons/nepal-turmeric-niger-seed',
        label: 'Turmeric and niger seed harvests in Nepal',
      },
    ],
  },
  {
    paths: ['/compare/seasons/watermelon-melon-cameroon-chile-azerbaijan'],
    title: 'Tropical fruit seasons',
    note: 'Check how long harvest periods persist across the December boundary.',
    links: [
      {
        href: '/compare/seasons/avocado-papaya-madagascar-timor-leste',
        label:
          'Avocado and papaya in Madagascar, Chile, Mauritius and Timor-Leste',
      },
      {
        href: '/compare/seasons/banana-coconut-harvest-windows',
        label: 'Banana and coconut harvests across tropical regions',
      },
      {
        href: '/crop-calendars/banana',
        label: 'Banana calendar',
      },
      {
        href: '/crop-calendars/coconut',
        label: 'Coconut calendar',
      },
      {
        href: '/crop-calendars/papaya',
        label: 'Papaya calendar',
      },
    ],
  },
  ...topics(
    'Gourds and melons',
    'Check the local season number and the first harvest date of each crop.',
    {
      '/compare/seasons/bottle-gourd-bangladesh-egypt-mauritius':
        'Bottle gourd in Bangladesh, Egypt and Mauritius',
      '/compare/seasons/pumpkin-cucumber-chile-azerbaijan-cameroon':
        'Pumpkin and cucumber in Chile, Azerbaijan and Cameroon',
      '/crop-calendars/bottle-gourd': 'Bottle Gourd calendar',
      '/crop-calendars/melon': 'Melon calendar',
      '/crop-calendars/watermelon': 'Watermelon calendar',
    },
    [
      {
        paths: [
          '/compare/seasons/tomato-chilli-eggplant-azerbaijan-colombia-chile',
        ],
        links: [
          '/compare/seasons/bottle-gourd-bangladesh-egypt-mauritius',
          '/compare/seasons/pumpkin-cucumber-chile-azerbaijan-cameroon',
          '/crop-calendars/bottle-gourd',
          '/crop-calendars/melon',
          '/crop-calendars/watermelon',
        ],
      },
      {
        paths: ['/compare/seasons/lettuce-radish-leek-may-harvest'],
        links: [
          '/compare/seasons/bottle-gourd-bangladesh-egypt-mauritius',
          '/crop-calendars/bottle-gourd',
          '/crop-calendars/melon',
          '/crop-calendars/watermelon',
        ],
      },
      {
        paths: ['/compare/seasons/watermelon-melon-cameroon-chile-azerbaijan'],
        links: ['/compare/seasons/pumpkin-cucumber-chile-azerbaijan-cameroon'],
      },
    ],
  ),
  ...topics(
    'Roots and bulbs',
    'Compare local closing dates before treating crops as available in the same week.',
    {
      '/compare/seasons/carrot-beetroot-azerbaijan-bangladesh-bolivia':
        'Carrot and beetroot in Azerbaijan, Algeria, Bangladesh and Bolivia',
      '/compare/seasons/onion-garlic-bolivia-chile-colombia-algeria':
        'Onion and garlic harvests in the Andes and North Africa',
      '/crop-calendars/turnip': 'Turnip calendar',
    },
    [
      {
        paths: ['/compare/seasons/taro-bangladesh-cameroon-nepal'],
        links: [
          '/compare/seasons/carrot-beetroot-azerbaijan-bangladesh-bolivia',
          '/compare/seasons/onion-garlic-bolivia-chile-colombia-algeria',
          '/crop-calendars/turnip',
        ],
      },
      {
        paths: ['/compare/seasons/turnip-cabo-verde-cameroon-azerbaijan'],
        links: [
          '/compare/seasons/carrot-beetroot-azerbaijan-bangladesh-bolivia',
          '/compare/seasons/onion-garlic-bolivia-chile-colombia-algeria',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/crops/major-oilseeds',
      '/compare/seasons/dry-pea-groundnut-bangladesh-bolivia-burundi',
    ],
    title: 'Oil crops across seasons',
    note: 'Compare short planting periods with longer harvest intervals in other zones.',
    links: [
      {
        href: '/compare/seasons/castor-bean-morocco-pakistan-zambia',
        label: 'Castor bean in Morocco, Pakistan, Zambia and Zimbabwe',
      },
      {
        href: '/compare/seasons/ethiopia-safflower-niger-seed',
        label: 'Two safflower and niger seed seasons in Ethiopia',
      },
      {
        href: '/compare/seasons/sesame-nepal-pakistan-ethiopia-sudan',
        label: 'Sesame from the Terai to Central Punjab and northeast Africa',
      },
      {
        href: '/crop-calendars/castor-bean',
        label: 'Castor Bean calendar',
      },
      {
        href: '/crop-calendars/safflower',
        label: 'Safflower calendar',
      },
      {
        href: '/crop-calendars/sesame',
        label: 'Sesame calendar',
      },
    ],
  },
  {
    paths: [
      '/compare/seasons/chickpea-lentil-algeria-bangladesh-azerbaijan',
      '/compare/cultivars/navy-pinto-kidney-seed-size',
    ],
    title: 'Bean types and recurring seasons',
    note: 'Check the species and the season number before comparing bean harvests.',
    links: [
      {
        href: '/compare/seasons/cowpea-mung-bean-october-january',
        label: 'Cowpea and mung bean across October and January',
      },
      {
        href: '/compare/seasons/faba-bean-bangladesh-colombia-chile-algeria',
        label: 'Four faba bean calendars from Bangladesh to Chile',
      },
      {
        href: '/compare/seasons/lablab-kenya-myanmar-cabo-verde',
        label: 'Lablab in Kenya, Myanmar and Cabo Verde with rice bean',
      },
      {
        href: '/crop-calendars/lablab',
        label: 'Lablab calendar',
      },
      {
        href: '/crop-calendars/lima-bean',
        label: 'Lima Bean calendar',
      },
      {
        href: '/crop-calendars/rice-bean',
        label: 'Rice Bean calendar',
      },
      {
        href: '/crop-calendars/yardlong-bean',
        label: 'Yardlong Bean calendar',
      },
    ],
  },
  {
    paths: ['/compare/seasons/oats-bolivia-chile-colombia-azerbaijan'],
    title: 'Cereal season differences',
    note: 'Distinguish millet names and compare rye windows that cross New Year.',
    links: [
      {
        href: '/compare/seasons/finger-and-foxtail-millet',
        label: 'Finger and foxtail millet seasons in Africa and Asia',
      },
      {
        href: '/crop-calendars/millet',
        label: 'Millet calendar',
      },
      {
        href: '/crop-calendars/rye',
        label: 'Rye calendar',
      },
      {
        href: '/compare/seasons/rye-egypt-morocco-chile-kyrgyzstan',
        label: 'Rye in Egypt, Morocco, Kyrgyzstan and Chile',
      },
    ],
  },
  {
    paths: [
      '/compare/seasons/bottle-gourd-bangladesh-egypt-mauritius',
      '/compare/seasons/sweetcorn-burundi-cameroon-azerbaijan',
    ],
    title: 'Vegetable harvest boundaries',
    note: 'Compare the harvest date for each crop and distinguish dry chilli from sweet pepper.',
    links: [
      {
        href: '/compare/seasons/gabon-pepper-welsh-onion',
        label: 'Black pepper and two Welsh onion seasons in Gabon',
      },
      {
        href: '/crop-calendars/chili-pepper',
        label: 'Chili pepper calendar',
      },
      {
        href: '/crop-calendars/eggplant',
        label: 'Eggplant calendar',
      },
      {
        href: '/crop-calendars/okra',
        label: 'Okra calendar',
      },
      {
        href: '/crop-calendars/sweet-pepper',
        label: 'Sweet Pepper calendar',
      },
    ],
  },
  ...topics(
    'Pulse calendars',
    'Check the crop name and separate growing zones when two pulse harvests overlap.',
    {
      '/crop-calendars/chickpea': 'Chickpea calendar',
      '/crop-calendars/grass-pea': 'Grass Pea calendar',
      '/crop-calendars/guar': 'Guar calendar',
      '/crop-calendars/lentil': 'Lentil calendar',
      '/compare/seasons/grass-pea-nepal-ethiopia-guar-pakistan':
        'Grass pea in Ethiopia and Nepal with guar in Pakistan',
      '/compare/seasons/pigeon-pea-clover-winter-overlap':
        'Pigeon pea, berseem clover and alfalfa at the year boundary',
    },
    [
      {
        paths: ['/compare/seasons/faba-bean-bangladesh-colombia-chile-algeria'],
        links: [
          '/crop-calendars/chickpea',
          '/crop-calendars/grass-pea',
          '/crop-calendars/guar',
          '/crop-calendars/lentil',
        ],
      },
      {
        paths: [
          '/compare/seasons/dry-pea-groundnut-bangladesh-bolivia-burundi',
        ],
        links: [
          '/compare/seasons/grass-pea-nepal-ethiopia-guar-pakistan',
          '/compare/seasons/pigeon-pea-clover-winter-overlap',
          '/crop-calendars/chickpea',
          '/crop-calendars/grass-pea',
          '/crop-calendars/guar',
          '/crop-calendars/lentil',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/seasons/cabbage-brussels-sprouts-chile-cameroon-nepal',
      '/compare/seasons/gabon-pepper-welsh-onion',
    ],
    title: 'Leaf vegetables',
    note: 'Compare first and last harvest dates for short and repeated leafy seasons.',
    links: [
      {
        href: '/compare/seasons/leafy-crops-chard-celery-chives',
        label: 'Harvest timing for chard, celery, chives and rocket',
      },
      {
        href: '/compare/seasons/lettuce-radish-leek-may-harvest',
        label: 'Lettuce, radish and leek across three continents',
      },
      {
        href: '/crop-calendars/celery',
        label: 'Celery calendar',
      },
      {
        href: '/crop-calendars/pak-choi',
        label: 'Pak Choi calendar',
      },
      {
        href: '/crop-calendars/spinach',
        label: 'Spinach calendar',
      },
      {
        href: '/crop-calendars/water-spinach',
        label: 'Water Spinach calendar',
      },
    ],
  },
  ...topics(
    'Orchard harvest evidence',
    'Check how local records for a named fruit relate to broader crop groups.',
    {
      '/crop-calendars/citrus': 'Citrus calendar',
      '/crop-calendars/date-palm': 'Date Palm calendar',
      '/journal/data/three-ways-fruit-harvests-meet':
        'Fruit harvests that meet, overlap or finish in reverse order',
      '/compare/seasons/lemon-equatorial-guinea-chile-jordan':
        'Lemon harvest coverage in Equatorial Guinea, Chile and Jordan',
    },
    [
      {
        paths: ['/compare/seasons/orange-timor-leste-jordan-eritrea'],
        links: [
          '/crop-calendars/citrus',
          '/crop-calendars/date-palm',
          '/journal/data/three-ways-fruit-harvests-meet',
        ],
      },
      {
        paths: ['/compare/seasons/citrus-date-palm-calendar-limits'],
        links: [
          '/compare/seasons/lemon-equatorial-guinea-chile-jordan',
          '/journal/data/three-ways-fruit-harvests-meet',
        ],
      },
    ],
  ),
  ...topics(
    'Cane and underground harvests',
    'Compare local lifting or cutting dates and distinguish separate annual seasons.',
    {
      '/compare/seasons/sugarcane-bangladesh-pakistan-ethiopia':
        'Sugarcane calendars in Bangladesh, Pakistan and Ethiopia',
      '/compare/seasons/sweet-potato-bangladesh-djibouti-cameroon':
        'Sweet potato harvests in Bangladesh, Djibouti and Cameroon',
      '/compare/seasons/taro-bangladesh-cameroon-nepal':
        'Taro in Bangladesh, Cameroon and Nepal',
      '/crop-calendars/cassava': 'Cassava calendar',
      '/crop-calendars/taro': 'Taro calendar',
      '/journal/data/egypt-potato-sugar-beet-seasons':
        'Why Egypt’s two potato seasons change the sugar beet comparison',
    },
    [
      {
        paths: ['/commodity-products/potato-starch'],
        links: [
          '/compare/seasons/sugarcane-bangladesh-pakistan-ethiopia',
          '/compare/seasons/sweet-potato-bangladesh-djibouti-cameroon',
          '/compare/seasons/taro-bangladesh-cameroon-nepal',
          '/crop-calendars/cassava',
          '/crop-calendars/taro',
          '/journal/data/egypt-potato-sugar-beet-seasons',
        ],
      },
      {
        paths: ['/compare/regions/sugarbeets-minnesota-north-dakota-nebraska'],
        links: [
          '/compare/seasons/sweet-potato-bangladesh-djibouti-cameroon',
          '/compare/seasons/taro-bangladesh-cameroon-nepal',
          '/crop-calendars/cassava',
          '/crop-calendars/taro',
          '/journal/data/egypt-potato-sugar-beet-seasons',
        ],
      },
    ],
  ),
  ...topics(
    'Brazilian producing states',
    'Identify the state before interpreting a national grain or oilseed figure.',
    {
      '/countries/brazil/regions/goias': 'Goiás',
      '/countries/brazil/regions/mato-grosso': 'Mato Grosso',
      '/countries/brazil/regions/minas-gerais': 'Minas Gerais',
      '/countries/brazil/regions/parana': 'Paraná',
      '/countries/brazil/regions/rio-grande-do-sul': 'Rio Grande do Sul',
    },
    [
      {
        paths: ['/compare/countries/americas-grain-exporters'],
        links: [
          '/countries/brazil/regions/goias',
          '/countries/brazil/regions/mato-grosso',
          '/countries/brazil/regions/minas-gerais',
        ],
      },
      {
        paths: ['/agricultural-authorities/brazil-mapa'],
        links: [
          '/countries/brazil/regions/parana',
          '/countries/brazil/regions/rio-grande-do-sul',
        ],
      },
      {
        paths: ['/regions/latin-america-caribbean'],
        links: [
          '/countries/brazil/regions/goias',
          '/countries/brazil/regions/mato-grosso',
          '/countries/brazil/regions/minas-gerais',
          '/countries/brazil/regions/parana',
          '/countries/brazil/regions/rio-grande-do-sul',
        ],
      },
    ],
  ),
  {
    paths: ['/regions/north-america', '/agricultural-authorities/canada-cfia'],
    title: 'Agriculture in Canada',
    note: 'Compare the provincial profiles behind the Canadian total.',
    links: [
      {
        href: '/countries/canada/regions/alberta',
        label: 'Alberta',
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
      {
        href: '/countries/canada/regions/saskatchewan',
        label: 'Saskatchewan',
      },
    ],
  },
  ...topics(
    'French production regions',
    'Check each regional profile against the crop area and output measures.',
    {
      '/countries/france/regions/hauts-de-france': 'Hauts-de-France',
      '/countries/france/regions': 'France — subnational regions',
      '/countries/france/regions/nouvelle-aquitaine': 'Nouvelle-Aquitaine',
      '/countries/france/regions/occitanie': 'Occitanie',
    },
    [
      {
        paths: ['/compare/regions/france-grain-maize-yields'],
        links: ['/countries/france/regions/hauts-de-france'],
      },
      {
        paths: ['/compare/countries/eu-major-producers'],
        links: [
          '/countries/france/regions',
          '/countries/france/regions/nouvelle-aquitaine',
          '/countries/france/regions/occitanie',
        ],
      },
      {
        paths: ['/compare/regions/bretagne-occitanie-cereals'],
        links: ['/countries/france/regions'],
      },
    ],
  ),
  ...topics(
    'German production regions',
    'Locate the Länder behind the German cereal statistics.',
    {
      '/countries/germany/regions': 'Germany — subnational regions',
      '/countries/germany/regions/baden-wurttemberg': 'Baden-Württemberg',
      '/countries/germany/regions/schleswig-holstein': 'Schleswig-Holstein',
    },
    [
      {
        paths: ['/compare/regions/germany-regional-barley-yields'],
        links: ['/countries/germany/regions'],
      },
      {
        paths: ['/compare/countries/eu-major-producers'],
        links: [
          '/countries/germany/regions/baden-wurttemberg',
          '/countries/germany/regions/schleswig-holstein',
        ],
      },
    ],
  ),
  {
    paths: ['/agricultural-registries/mapa-registro-fitosanitarios'],
    title: 'Agriculture across Spain',
    note: 'Review each region’s growing conditions before comparing cereal yields.',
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
  {
    paths: [
      '/compare/countries/north-america-producers',
      '/regions/north-america',
    ],
    title: 'US production profiles',
    note: 'Check individual state data alongside the North American comparison.',
    links: [
      {
        href: '/countries/united-states/regions/illinois',
        label: 'Illinois',
      },
      {
        href: '/countries/united-states/regions/indiana',
        label: 'Indiana',
      },
      {
        href: '/countries/united-states/regions/washington',
        label: 'Washington',
      },
    ],
  },
  ...topics(
    'Vegetable growing zones',
    'Check the local period for shoots, buds and heads separately.',
    {
      '/crop-calendars/asparagus': 'Asparagus calendar',
      '/crop-calendars/brussels-sprouts': 'Brussels Sprouts calendar',
      '/crop-calendars/chinese-cabbage': 'Chinese Cabbage calendar',
      '/crop-calendars/kohlrabi': 'Kohlrabi calendar',
    },
    [
      {
        paths: [
          '/compare/seasons/broccoli-cauliflower-cabo-verde-bangladesh-colombia',
        ],
        links: [
          '/crop-calendars/asparagus',
          '/crop-calendars/brussels-sprouts',
          '/crop-calendars/chinese-cabbage',
          '/crop-calendars/kohlrabi',
        ],
      },
      {
        paths: [
          '/compare/seasons/cabbage-brussels-sprouts-chile-cameroon-nepal',
        ],
        links: [
          '/crop-calendars/asparagus',
          '/crop-calendars/chinese-cabbage',
          '/crop-calendars/kohlrabi',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/seasons/kale-pak-choi-liberia-kenya-uganda',
      '/compare/seasons/egypt-nepal-cumin-coriander',
    ],
    title: 'Herbs and edible leaves',
    note: 'Inspect the zone and cutting period listed for each species.',
    links: [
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
      {
        href: '/crop-calendars/purslane',
        label: 'Purslane calendar',
      },
      {
        href: '/crop-calendars/welsh-onion',
        label: 'Welsh Onion calendar',
      },
    ],
  },
  ...topics(
    'Other fruit seasons',
    'Compare specific picking periods and full-year entries.',
    {
      '/crop-calendars/lychee': 'Lychee calendar',
      '/crop-calendars/pear': 'Pear calendar',
      '/crop-calendars/mango': 'Mango calendar',
    },
    [
      {
        paths: ['/compare/seasons/avocado-papaya-madagascar-timor-leste'],
        links: ['/crop-calendars/lychee', '/crop-calendars/pear'],
      },
      {
        paths: ['/compare/crops/pome-fruits'],
        links: ['/crop-calendars/lychee', '/crop-calendars/mango'],
      },
    ],
  ),
  {
    paths: [
      '/compare/regions/corn-grain-iowa-illinois-indiana',
      '/compare/seasons/cotton-eritrea-senegal-nepal-pakistan',
    ],
    title: 'A date in July',
    note: 'Distinguish the commodity and the operation attached to a July record.',
    links: [
      {
        href: '/crop-calendars/sweetcorn',
        label: 'Sweetcorn calendar',
      },
      {
        href: '/journal/data/seed-crop-calendars-and-the-july-boundary',
        label: 'When a shared planting season leads to separate harvests',
      },
    ],
  },
  {
    paths: [
      '/commodity-products/malted-barley',
      '/compare/regions/barley-north-dakota-minnesota',
    ],
    title: 'Named barley material',
    note: 'Use the variety profile to check the identity behind a barley observation.',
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
      '/agricultural-registries/usda-ers-data-products',
      '/compare/cultivars/reference-soybeans',
    ],
    title: 'Production costs and margins',
    note: 'Separate an input cost forecast from the processing margin for a harvested crop.',
    links: [
      {
        href: '/farm-economics',
        label: 'Farm Economics: Production Costs, Input Prices and Land Rents',
      },
      {
        href: '/journal/markets/us-cost-of-production-forecasts-2026-2027',
        label:
          'What USDA forecasts it will cost to grow nine US field crops in 2026',
      },
      {
        href: '/market-terms/crush-spread',
        label: 'Crush Spread',
      },
    ],
  },
  {
    paths: ['/machinery/fertilizer-spreader', '/irrigation/fertigation'],
    title: 'Sources of nitrogen',
    note: 'Compare nitrogen forms and how each material releases nutrients.',
    links: [
      {
        href: '/fertilizers/anhydrous-ammonia',
        label: 'Anhydrous ammonia',
      },
      {
        href: '/fertilizers/feather-meal',
        label: 'Feather meal',
      },
      {
        href: '/fertilizers/polymer-coated-urea',
        label: 'Polymer-coated urea',
      },
    ],
  },
  ...topics(
    'Nutrient sources and elements',
    'Check which elements a material supplies and distinguish micronutrient roles.',
    {
      '/fertilizers/borax': 'Borax',
      '/fertilizers/greensand': 'Greensand',
      '/plant-nutrition/chlorine': 'Chlorine',
      '/fertilizers/epsom-salt': 'Epsom salt',
    },
    [
      {
        paths: ['/plant-nutrition/magnesium'],
        links: [
          '/fertilizers/borax',
          '/fertilizers/greensand',
          '/plant-nutrition/chlorine',
        ],
      },
      {
        paths: ['/plant-nutrition/boron'],
        links: [
          '/fertilizers/epsom-salt',
          '/fertilizers/greensand',
          '/plant-nutrition/chlorine',
        ],
      },
      {
        paths: ['/plant-nutrition/potassium'],
        links: ['/fertilizers/borax', '/fertilizers/epsom-salt'],
      },
    ],
  ),
  ...topics(
    'Moving across a field',
    'Compare the motion of irrigation equipment and the role of guidance systems.',
    {
      '/machinery/gps-guidance-system': 'GPS Guidance System',
      '/irrigation/lateral-move-irrigation': 'Lateral-Move Irrigation',
    },
    [
      {
        paths: ['/irrigation/center-pivot-irrigation'],
        links: ['/machinery/gps-guidance-system'],
      },
      {
        paths: ['/machinery/tractor', '/machinery/variable-rate-applicator'],
        links: ['/irrigation/lateral-move-irrigation'],
      },
    ],
  ),
  ...topics(
    'Interpreting water conditions',
    'Check soil properties alongside the scope and date of a drought report.',
    {
      '/journal/climate/how-to-read-the-drought-monitor':
        'How to read the U.S. Drought Monitor',
      '/journal/news/drought-monitor-week-of-25-august-2026':
        'Three states assessed as entirely in drought in the week of 25 August',
      '/soil-health/bulk-density': 'Bulk Density',
      '/soil-health/field-capacity': 'Field Capacity',
    },
    [
      {
        paths: ['/irrigation/soil-moisture-sensing'],
        links: [
          '/journal/climate/how-to-read-the-drought-monitor',
          '/journal/news/drought-monitor-week-of-25-august-2026',
          '/soil-health/bulk-density',
          '/soil-health/field-capacity',
        ],
      },
      {
        paths: ['/irrigation/deficit-irrigation'],
        links: [
          '/journal/climate/how-to-read-the-drought-monitor',
          '/journal/news/drought-monitor-week-of-25-august-2026',
          '/soil-health/bulk-density',
        ],
      },
      {
        paths: ['/climate-and-water'],
        links: ['/soil-health/field-capacity'],
      },
    ],
  ),
  ...topics(
    'Coffee prices and certification',
    'Check which price is quoted and which certification system the record uses.',
    {
      '/market-terms/composite-indicator-price': 'Composite Indicator Price',
      '/market-terms/minimum-price': 'Minimum Price',
      '/standards/rainforest-alliance-certification':
        'Rainforest Alliance Certification',
    },
    [
      {
        paths: ['/commodities/coffee-cherries'],
        links: [
          '/market-terms/composite-indicator-price',
          '/market-terms/minimum-price',
          '/standards/rainforest-alliance-certification',
        ],
      },
      {
        paths: ['/standards/fairtrade-standards'],
        links: [
          '/market-terms/composite-indicator-price',
          '/market-terms/minimum-price',
        ],
      },
      {
        paths: ['/commodities/cocoa-beans'],
        links: ['/standards/rainforest-alliance-certification'],
      },
    ],
  ),
  {
    paths: ['/cultivars/williams-82'],
    title: 'Soybean field observations',
    note: 'Distinguish root pests, foliar symptoms and whole-plant syndromes.',
    links: [
      {
        href: '/pests/soybean-cyst-nematode',
        label: 'Soybean Cyst Nematode',
      },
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
    paths: ['/commodities/wine-grapes', '/compare/cultivars/red-wine-grapes'],
    title: 'Pests of grapevines',
    note: 'Check the insect profile when investigating a vineyard observation.',
    links: [
      {
        href: '/pests/spotted-lanternfly',
        label: 'Spotted Lanternfly',
      },
    ],
  },
  {
    paths: [
      '/compare/seasons/banana-coconut-harvest-windows',
      '/compare/seasons/avocado-papaya-madagascar-timor-leste',
    ],
    title: 'Banana inspection',
    note: 'Read the crown rot description alongside the harvest period.',
    links: [
      {
        href: '/post-harvest-defects/crown-rot',
        label: 'Crown Rot',
      },
    ],
  },
  {
    paths: ['/commodity-products/potato-starch'],
    title: 'Tuber inspection',
    note: 'Identify greening as a quality defect when inspecting harvested potatoes.',
    links: [
      {
        href: '/post-harvest-defects/greening',
        label: 'Greening',
      },
    ],
  },
  {
    paths: ['/compare/cultivars/reids-yellow-dent-lancaster'],
    title: 'Maize field constraints',
    note: 'Check insect damage and disease descriptions separately from yield statistics.',
    links: [
      {
        href: '/pests/western-corn-rootworm',
        label: 'Western Corn Rootworm',
      },
      {
        href: '/plant-diseases/maize-lethal-necrosis',
        label: 'Maize Lethal Necrosis',
      },
      {
        href: '/plant-diseases/southern-corn-rust',
        label: 'Southern Rust of Maize',
      },
      {
        href: '/plant-diseases/tar-spot-of-corn',
        label: 'Tar Spot of Maize',
      },
    ],
  },
  {
    paths: ['/cultivars/ir36', '/compare/regions/madhya-pradesh-punjab-rice'],
    title: 'Rice stem damage',
    note: 'Check the pest profile alongside the cultivar and growing area.',
    links: [
      {
        href: '/pests/yellow-stem-borer',
        label: 'Yellow Stem Borer',
      },
    ],
  },
  ...topics(
    'Organic scope',
    'Compare public programmes and the international family of organic standards.',
    {
      '/standards/eu-organic-regulation': 'EU Organic Regulation',
      '/standards/ifoam-family-of-standards': 'IFOAM Family of Standards',
      '/standards/usda-national-organic-program':
        'USDA National Organic Program',
    },
    [
      {
        paths: ['/standards/third-party-audit'],
        links: [
          '/standards/eu-organic-regulation',
          '/standards/ifoam-family-of-standards',
          '/standards/usda-national-organic-program',
        ],
      },
      {
        paths: ['/agricultural-registries/usda-organic-integrity'],
        links: [
          '/standards/eu-organic-regulation',
          '/standards/usda-national-organic-program',
        ],
      },
      {
        paths: ['/agricultural-registries/eu-traces-nt'],
        links: ['/standards/ifoam-family-of-standards'],
      },
    ],
  ),
  {
    paths: [
      '/agricultural-inputs/products/france-herbicides',
      '/compare/regions/greater-poland-mazovia-cereals',
    ],
    title: 'Grain production in France',
    note: 'Locate the French regions and compare the grain maize yield measure.',
    links: [
      {
        href: '/compare/regions/france-grain-maize-yields',
        label: 'Grain maize in three French regions',
      },
      {
        href: '/countries/france/regions/centre-val-de-loire',
        label: 'Centre-Val de Loire',
      },
      {
        href: '/countries/france/regions/grand-est',
        label: 'Grand Est',
      },
    ],
  },
  {
    paths: [
      '/compare/regions/aragon-castilla-leon-barley',
      '/compare/registries/eurostat-faostat-crop-area',
    ],
    title: 'Regional context for German grain',
    note: 'Compare individual German regions with other European reporting areas.',
    links: [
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
  {
    paths: ['/compare/regions/aragon-castilla-leon-barley'],
    title: 'Cereal regions in Poland',
    note: 'Locate the Polish regions before comparing cereal output across borders.',
    links: [
      {
        href: '/countries/poland/regions',
        label: 'Poland — subnational regions',
      },
      {
        href: '/countries/poland/regions/greater-poland',
        label: 'Greater Poland',
      },
      {
        href: '/countries/poland/regions/lublin',
        label: 'Lublin',
      },
      {
        href: '/countries/poland/regions/mazovia',
        label: 'Mazovia',
      },
    ],
  },
  {
    paths: [
      '/commodity-products/cassava-starch',
      '/commodity-products/cassava-peel',
    ],
    title: 'Cassava clone profiles',
    note: 'Check the clone name before using an observation about root or starch yield.',
    links: [
      {
        href: '/cultivars/tme-419',
        label: 'TME 419',
      },
      {
        href: '/cultivars/tms-30572',
        label: 'TMS 30572',
      },
    ],
  },
  {
    paths: [
      '/compare/breeds/lamb-sire-carcass-yield',
      '/compare/breeds/beef-cattle-breeds',
    ],
    title: 'Meat production across species',
    note: 'Compare the traits used for meat pigs before transferring a growth measure across species.',
    links: [
      {
        href: '/compare/breeds/meat-pig-breeds',
        label: 'Pig breeds: Large White vs Duroc vs Hampshire vs Pietrain',
      },
    ],
  },
  {
    paths: ['/breeds/large-white', '/breeds/pietrain'],
    title: 'Heritage pig production',
    note: 'Compare the breed history with the traits used for meat production.',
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
    paths: ['/cultivars/nipponbare', '/commodity-products/broken-rice'],
    title: 'Rice processing residues',
    note: 'Locate the husk removed when rough rice is processed.',
    links: [
      {
        href: '/commodity-products/rice-husk',
        label: 'Rice Husk',
      },
    ],
  },
  {
    paths: [
      '/processing/beet-diffusion-extraction',
      '/processing/juice-extraction-milling',
    ],
    title: 'Final sugar product',
    note: 'Follow the processing chain to the refined product.',
    links: [
      {
        href: '/commodity-products/refined-sugar',
        label: 'Refined Sugar',
      },
    ],
  },
];
