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
export const seasonTopics = [
  ...topics(
    'Seed registers in South America',
    'Locate the national authority and compare the two registration procedures.',
    {
      '/agricultural-authorities/argentina-agricultura':
        'Secretaría de Agricultura, Ganadería y Pesca',
      '/agricultural-authorities/brazil-mapa':
        'Ministério da Agricultura e Pecuária',
      '/compare/authorities/variety-registers-argentina-brazil':
        'Variety registration in Argentina and Brazil',
    },
    [
      {
        paths: ['/compare/countries/americas-grain-exporters'],
        links: ['/compare/authorities/variety-registers-argentina-brazil'],
      },
      {
        paths: ['/countries/argentina'],
        links: ['/agricultural-authorities/brazil-mapa'],
      },
      {
        paths: ['/compare/regions/brazil-soybean-yields-and-maize-area'],
        links: [
          '/agricultural-authorities/argentina-agricultura',
          '/agricultural-authorities/brazil-mapa',
          '/compare/authorities/variety-registers-argentina-brazil',
        ],
      },
    ],
  ),
  ...topics(
    'State and federal responsibilities',
    'Check the state department for local guidance and the national directory for wider responsibilities.',
    {
      '/agricultural-authorities/australia-nsw-dpird': 'New South Wales',
      '/agricultural-authorities/australia-wa-dpird': 'Western Australia',
      '/countries/australia/agricultural-authorities':
        'Agricultural Authorities in Australia',
    },
    [
      {
        paths: ['/compare/countries/oceania-producers'],
        links: [
          '/agricultural-authorities/australia-nsw-dpird',
          '/agricultural-authorities/australia-wa-dpird',
        ],
      },
      {
        paths: ['/compare/regions/new-south-wales-western-australia-wheat'],
        links: [
          '/agricultural-authorities/australia-nsw-dpird',
          '/agricultural-authorities/australia-wa-dpird',
          '/countries/australia/agricultural-authorities',
        ],
      },
    ],
  ),
  ...topics(
    'Crop protection in East Asia',
    'Follow pesticide decisions from the responsible ministry to the product registration process.',
    {
      '/agricultural-authorities/china-moa':
        'Ministry of Agriculture and Rural Affairs of the People’s Republic of China',
      '/agricultural-authorities/japan-maff': 'Japan',
      '/compare/authorities/pesticide-registration-china-japan':
        'Pesticide registration records in China and Japan',
    },
    [
      {
        paths: ['/compare/countries/asia-rice-economies'],
        links: [
          '/agricultural-authorities/japan-maff',
          '/compare/authorities/pesticide-registration-china-japan',
        ],
      },
      {
        paths: ['/countries/china'],
        links: ['/agricultural-authorities/japan-maff'],
      },
      {
        paths: ['/countries/japan'],
        links: ['/agricultural-authorities/china-moa'],
      },
    ],
  ),
  ...topics(
    'Plant shipments from the Andes',
    'Compare the authorities issuing phytosanitary documents and the records needed at the border.',
    {
      '/agricultural-authorities/colombia-minagricultura':
        'Ministerio de Agricultura y Desarrollo Rural',
      '/agricultural-authorities/peru-midagri':
        'Ministerio de Desarrollo Agrario y Riego',
      '/compare/authorities/phytosanitary-documents-colombia-peru':
        'Plant import documents in Colombia and Peru',
    },
    [
      {
        paths: ['/compare/countries/andean-producers'],
        links: [
          '/agricultural-authorities/colombia-minagricultura',
          '/agricultural-authorities/peru-midagri',
          '/compare/authorities/phytosanitary-documents-colombia-peru',
        ],
      },
      {
        paths: ['/countries/colombia'],
        links: ['/agricultural-authorities/peru-midagri'],
      },
      {
        paths: ['/countries/peru'],
        links: ['/agricultural-authorities/colombia-minagricultura'],
      },
    ],
  ),
  ...topics(
    'Agricultural names and origin',
    'Locate the responsible bodies and compare geographical indications in Italy and Türkiye.',
    {
      '/agricultural-authorities/european-commission-agriculture-rural-development':
        'European Commission agriculture',
      '/agricultural-authorities/italy-masaf': 'Italy',
      '/agricultural-authorities/turkiye-tarim-orman': 'Türkiye',
      '/compare/authorities/geographical-indications-italy-turkiye':
        'Geographical indications in Italy and Türkiye',
    },
    [
      {
        paths: ['/compare/countries/eu-major-producers'],
        links: [
          '/agricultural-authorities/european-commission-agriculture-rural-development',
          '/agricultural-authorities/turkiye-tarim-orman',
          '/compare/authorities/geographical-indications-italy-turkiye',
        ],
      },
      {
        paths: ['/compare/regions/italian-durum-wheat-specialization'],
        links: [
          '/agricultural-authorities/european-commission-agriculture-rural-development',
          '/agricultural-authorities/italy-masaf',
          '/agricultural-authorities/turkiye-tarim-orman',
          '/compare/authorities/geographical-indications-italy-turkiye',
        ],
      },
      {
        paths: ['/countries/italy'],
        links: [
          '/agricultural-authorities/european-commission-agriculture-rural-development',
          '/agricultural-authorities/turkiye-tarim-orman',
        ],
      },
    ],
  ),
  ...topics(
    'Plant variety protection',
    'Identify the responsible authority before checking whether a variety is protected.',
    {
      '/agricultural-authorities/pakistan-mnfsr':
        'Ministry of National Food Security & Research',
      '/compare/authorities/plant-variety-protection-nigeria-pakistan':
        'Plant variety protection in Nigeria and Pakistan',
    },
    [
      {
        paths: ['/compare/countries/south-asia-vs-southeast-asia'],
        links: [
          '/compare/authorities/plant-variety-protection-nigeria-pakistan',
        ],
      },
      {
        paths: ['/compare/seasons/castor-bean-morocco-pakistan-zambia'],
        links: [
          '/agricultural-authorities/pakistan-mnfsr',
          '/compare/authorities/plant-variety-protection-nigeria-pakistan',
        ],
      },
    ],
  ),
  ...topics(
    'Support in different production systems',
    'Compare programme eligibility and the body that publishes the rules.',
    {
      '/agricultural-authorities/saudi-arabia-mewa': 'Saudi Arabia',
      '/compare/authorities/farm-support-ukraine-saudi-arabia':
        'Farm support applications in Ukraine and Saudi Arabia',
    },
    [
      {
        paths: ['/compare/countries/mena-water-limited'],
        links: ['/compare/authorities/farm-support-ukraine-saudi-arabia'],
      },
      {
        paths: ['/countries/ukraine'],
        links: ['/agricultural-authorities/saudi-arabia-mewa'],
      },
    ],
  ),
  ...topics(
    'Checking a UK product',
    'Identify the competent authority, then verify the individual product record.',
    {
      '/agricultural-authorities/united-kingdom-defra': 'United Kingdom',
      '/agricultural-regulations/uk-pesticide-authorisation-check':
        'Checking whether a pesticide is authorised in the United Kingdom',
      '/journal/features/reading-a-pesticide-register':
        'What 43,591 authorisations look like when you read the registers',
    },
    [
      {
        paths: ['/compare/registries/pubcris-hse-product-registers'],
        links: [
          '/agricultural-authorities/united-kingdom-defra',
          '/agricultural-regulations/uk-pesticide-authorisation-check',
          '/journal/features/reading-a-pesticide-register',
        ],
      },
      {
        paths: ['/countries/united-kingdom'],
        links: ['/journal/features/reading-a-pesticide-register'],
      },
    ],
  ),
  ...topics(
    'Agriculture offices in North America',
    'Separate federal plant health responsibilities from state and provincial services.',
    {
      '/agricultural-authorities/united-states-aphis':
        'Animal and Plant Health Inspection Service',
      '/agricultural-authorities/united-states-dacf': 'Maine',
      '/agricultural-authorities/united-states-vaafm': 'Vermont',
      '/countries/canada/agricultural-authorities':
        'Agricultural Authorities in Canada',
    },
    [
      {
        paths: [
          '/compare/countries/north-america-producers',
          '/compare/regions/spring-wheat-dakotas-minnesota',
        ],
        links: [
          '/agricultural-authorities/united-states-aphis',
          '/agricultural-authorities/united-states-dacf',
          '/agricultural-authorities/united-states-vaafm',
          '/countries/canada/agricultural-authorities',
        ],
      },
      {
        paths: ['/countries/united-states'],
        links: ['/countries/canada/agricultural-authorities'],
      },
    ],
  ),
  ...topics(
    'North American label records',
    'Find a product label and check registration in the country of use.',
    {
      '/agricultural-authorities/united-states-epa-pesticide-registration':
        'United States Environmental Protection Agency — Pesticide Registration',
      '/agricultural-registries/epa-ppls':
        'EPA Pesticide Product and Label System',
      '/agricultural-registries/health-canada-pesticide-label-search':
        'Pesticide Label Search',
      '/agricultural-regulations/us-pesticide-registration-check':
        'Checking whether a pesticide product is registered in the United States',
    },
    [
      {
        paths: ['/compare/registries/pesticide-labels-us-canada'],
        links: [
          '/agricultural-authorities/united-states-epa-pesticide-registration',
          '/agricultural-regulations/us-pesticide-registration-check',
        ],
      },
      {
        paths: ['/agricultural-authorities/united-states-aphis'],
        links: [
          '/agricultural-authorities/united-states-epa-pesticide-registration',
          '/agricultural-registries/epa-ppls',
          '/agricultural-registries/health-canada-pesticide-label-search',
          '/agricultural-regulations/us-pesticide-registration-check',
        ],
      },
      {
        paths: ['/countries/canada'],
        links: [
          '/agricultural-authorities/united-states-epa-pesticide-registration',
          '/agricultural-registries/epa-ppls',
          '/agricultural-regulations/us-pesticide-registration-check',
        ],
      },
    ],
  ),
  ...topics(
    'Australian active substance decisions',
    'Browse the five parts of the Australian list and distinguish a substance decision from a product registration.',
    {
      '/agricultural-inputs/active-substances': 'Active substance decisions',
      '/agricultural-inputs/active-substances/australia':
        'Australia active substance decisions (page 1 of 5)',
      '/agricultural-inputs/active-substances/australia-p2':
        'Australia active substance decisions (page 2 of 5)',
      '/agricultural-inputs/active-substances/australia-p3':
        'Australia active substance decisions (page 3 of 5)',
      '/agricultural-inputs/active-substances/australia-p4':
        'Australia active substance decisions (page 4 of 5)',
      '/agricultural-inputs/active-substances/australia-p5':
        'Australia active substance decisions (page 5 of 5)',
    },
    [
      {
        paths: ['/agricultural-authorities/australia-nsw-dpird'],
        links: [
          '/agricultural-inputs/active-substances',
          '/agricultural-inputs/active-substances/australia',
          '/agricultural-inputs/active-substances/australia-p2',
          '/agricultural-inputs/active-substances/australia-p3',
          '/agricultural-inputs/active-substances/australia-p4',
          '/agricultural-inputs/active-substances/australia-p5',
        ],
      },
      {
        paths: [
          '/agricultural-authorities/australia-wa-dpird',
          '/compare/registries/pubcris-hse-product-registers',
        ],
        links: ['/agricultural-inputs/active-substances'],
      },
    ],
  ),
  {
    paths: ['/compare/registries/eu-pesticides-france-ephy'],
    title: 'French product lists',
    note: 'Choose the intended use before checking a product in the French register.',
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
      '/compare/authorities/pesticide-registration-china-japan',
      '/agricultural-authorities/united-states-epa-pesticide-registration',
      '/agricultural-authorities/united-kingdom-defra',
    ],
    title: 'Substance and product decisions in Europe',
    note: 'Check how an EU decision relates to the authorised product and use in France.',
    links: [
      {
        href: '/agricultural-registries/anses-ephy',
        label: 'E-Phy',
      },
      {
        href: '/agricultural-registries/eu-pesticides-database',
        label: 'EU Pesticides Database',
      },
      {
        href: '/journal/inputs/a-product-name-is-not-an-authorisation',
        label: 'A product name is not an authorisation',
      },
      {
        href: '/journal/regulations/bixlozone-approved-in-the-eu',
        label: 'Bixlozone approved in the EU until April 2036',
      },
    ],
  },
  ...topics(
    'Trade and health records',
    'Choose the reporting system for a pest, an animal disease or a shipment certificate.',
    {
      '/agricultural-registries/eu-traces-nt': 'TRACES NT',
      '/agricultural-registries/ippc-pest-reports':
        'IPPC Official Pest Reports',
      '/agricultural-registries/usda-aphis-pcit':
        'Phytosanitary Certificate Issuance and Tracking (PCIT)',
      '/agricultural-registries/woah-wahis':
        'WAHIS — World Animal Health Information System',
      '/agricultural-trade': 'Agricultural border requirements',
    },
    [
      {
        paths: [
          '/compare/authorities/plant-imports-new-zealand-japan',
          '/compare/authorities/phytosanitary-documents-colombia-peru',
        ],
        links: [
          '/agricultural-registries/eu-traces-nt',
          '/agricultural-registries/ippc-pest-reports',
          '/agricultural-registries/usda-aphis-pcit',
          '/agricultural-registries/woah-wahis',
          '/agricultural-trade',
        ],
      },
      {
        paths: [
          '/agricultural-authorities/united-states-aphis',
          '/compare/registries/ippc-woah-official-reports',
        ],
        links: ['/agricultural-trade'],
      },
    ],
  ),
  ...topics(
    'Plant export and import checks',
    'Review both ends of a shipment before relying on an export document.',
    {
      '/agricultural-regulations/us-plant-export-phytosanitary':
        'Phytosanitary certification for plant exports from the United States',
      '/compare/authorities/plant-imports-new-zealand-japan':
        'Plant import checks in New Zealand and Japan',
    },
    [
      {
        paths: ['/agricultural-registries/usda-aphis-pcit'],
        links: ['/compare/authorities/plant-imports-new-zealand-japan'],
      },
      {
        paths: ['/agricultural-registries/eu-traces-nt'],
        links: [
          '/agricultural-regulations/us-plant-export-phytosanitary',
          '/compare/authorities/plant-imports-new-zealand-japan',
        ],
      },
      {
        paths: ['/countries/new-zealand'],
        links: ['/agricultural-regulations/us-plant-export-phytosanitary'],
      },
    ],
  ),
  {
    paths: ['/countries/poland'],
    title: 'Two types of CAP support',
    note: 'Compare direct income measures with investment and rural development programmes.',
    links: [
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
    'Land and trade data sources',
    'Match the unit and reporting year to the question before downloading a series.',
    {
      '/agricultural-registries/faostat': 'FAOSTAT',
      '/agricultural-registries/usda-ers-data-products':
        'USDA ERS Data Products',
      '/datasets/faostat-trade-matrix':
        'FAOSTAT Detailed Trade Matrix — reporter totals',
      '/datasets/worldbank-ag-lnd-arbl-ha-pc':
        'Arable land (hectares per person)',
    },
    [
      {
        paths: ['/compare/registries/eurostat-faostat-crop-area'],
        links: [
          '/agricultural-registries/usda-ers-data-products',
          '/datasets/faostat-trade-matrix',
          '/datasets/worldbank-ag-lnd-arbl-ha-pc',
        ],
      },
      {
        paths: [
          '/compare/registries/nass-eurostat-crop-production',
          '/compare/countries/agricultural-land-brazil-india-canada',
        ],
        links: [
          '/agricultural-registries/faostat',
          '/agricultural-registries/usda-ers-data-products',
          '/datasets/faostat-trade-matrix',
          '/datasets/worldbank-ag-lnd-arbl-ha-pc',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/authorities/national-listing-germany-czechia',
      '/compare/authorities/variety-registers-argentina-brazil',
      '/compare/cultivars/public-maize-inbreds',
    ],
    title: 'Crop names and variety records',
    note: 'Distinguish a plant identifier, a germplasm accession and a listing for sale.',
    links: [
      {
        href: '/agricultural-registries/usda-grin-global',
        label: 'GRIN-Global — Germplasm Resources Information Network',
      },
      {
        href: '/compare/registries/eppo-usda-plant-identifiers',
        label: 'EPPO codes and USDA PLANTS symbols',
      },
      {
        href: '/compare/registries/eu-variety-portal-french-catalogue',
        label: 'EU Plant Variety Portal and the French catalogue',
      },
    ],
  },
  ...topics(
    'Choosing a public register',
    'Separate national variety lists from official reports about pests and disease.',
    {
      '/compare/authorities/national-listing-germany-czechia':
        'Variety testing in Germany and Czechia',
      '/compare/registries/ippc-woah-official-reports':
        'IPPC and WOAH reporting systems',
    },
    [
      {
        paths: ['/compare/registries/eu-variety-portal-french-catalogue'],
        links: [
          '/compare/authorities/national-listing-germany-czechia',
          '/compare/registries/ippc-woah-official-reports',
        ],
      },
      {
        paths: ['/compare/registries/eppo-usda-plant-identifiers'],
        links: ['/compare/authorities/national-listing-germany-czechia'],
      },
      {
        paths: ['/countries/germany'],
        links: ['/compare/registries/ippc-woah-official-reports'],
      },
    ],
  ),
  ...topics(
    'Checking international indicators',
    'Follow the reference period, base year and land denominator back to the data series.',
    {
      '/compare/registries/eurostat-faostat-crop-area':
        'Eurostat and FAOSTAT crop area statistics',
      '/compare/registries/nass-eurostat-crop-production':
        'USDA Quick Stats and Eurostat crop production',
      '/journal/data/agricultural-land-area-share-and-population':
        'Agricultural land by area, share and hectares per person',
      '/journal/data/crop-food-livestock-index-gaps':
        'How crop, food and livestock indices move apart',
    },
    [
      {
        paths: ['/agricultural-registries/usda-ers-data-products'],
        links: [
          '/compare/registries/eurostat-faostat-crop-area',
          '/compare/registries/nass-eurostat-crop-production',
          '/journal/data/agricultural-land-area-share-and-population',
          '/journal/data/crop-food-livestock-index-gaps',
        ],
      },
      {
        paths: ['/agricultural-registries/faostat'],
        links: [
          '/compare/registries/nass-eurostat-crop-production',
          '/journal/data/agricultural-land-area-share-and-population',
          '/journal/data/crop-food-livestock-index-gaps',
        ],
      },
      {
        paths: ['/compare/countries/crop-food-indices-brazil-india-thailand'],
        links: [
          '/compare/registries/eurostat-faostat-crop-area',
          '/compare/registries/nass-eurostat-crop-production',
          '/journal/data/agricultural-land-area-share-and-population',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/seasons/citrus-date-palm-calendar-limits',
      '/compare/countries/mena-water-limited',
      '/compare/seasons/rye-egypt-morocco-chile-kyrgyzstan',
    ],
    title: 'Temperature and rainfall limits',
    note: 'Compare a hot desert with a short, cool growing season before transferring calendar dates.',
    links: [
      {
        href: '/agroecological-zones/koppen-bwh',
        label: 'BWh — Hot desert',
      },
      {
        href: '/agroecological-zones/koppen-dfc',
        label: 'Dfc — Subarctic',
      },
    ],
  },
  ...topics(
    'Rainfall and planting dates in Asia',
    'Read the regional climate and seasonal variability alongside the dates for a particular zone.',
    {
      '/agroecological-zones/koppen-cwa': 'Cwa — Dry-winter humid subtropical',
      '/climate/el-nino-la-nina': 'El Niño–La Niña',
      '/regions/south-asia': 'South Asia',
    },
    [
      {
        paths: [
          '/compare/seasons/okra-peppers-nepal-jordan-pakistan',
          '/compare/seasons/taro-bangladesh-cameroon-nepal',
        ],
        links: [
          '/agroecological-zones/koppen-cwa',
          '/climate/el-nino-la-nina',
          '/regions/south-asia',
        ],
      },
      {
        paths: ['/compare/countries/south-asia-vs-southeast-asia'],
        links: ['/agroecological-zones/koppen-cwa', '/climate/el-nino-la-nina'],
      },
    ],
  ),
  ...topics(
    'Riding and racing horses',
    'Compare breed histories and the work each selection programme emphasises.',
    {
      '/breeds/american-quarter-horse': 'American Quarter Horse',
      '/breeds/arabian-horse': 'Arabian',
      '/breeds/thoroughbred': 'Thoroughbred',
    },
    [
      {
        paths: ['/breeds/friesian-horse', '/breeds/haflinger'],
        links: ['/breeds/arabian-horse', '/breeds/thoroughbred'],
      },
      {
        paths: ['/breeds/clydesdale', '/breeds/percheron'],
        links: [
          '/breeds/american-quarter-horse',
          '/breeds/arabian-horse',
          '/breeds/thoroughbred',
        ],
      },
    ],
  ),
  ...topics(
    'Working and riding equines',
    'Compare the demands of riding, driving and pack work across these profiles.',
    {
      '/breeds/andalusian': 'Andalusian',
      '/breeds/friesian-horse': 'Friesian',
      '/breeds/haflinger': 'Haflinger',
      '/livestock/mule': 'Mule',
    },
    [
      {
        paths: ['/breeds/american-quarter-horse'],
        links: ['/livestock/mule'],
      },
      {
        paths: ['/breeds/arabian-horse', '/breeds/thoroughbred'],
        links: [
          '/breeds/friesian-horse',
          '/breeds/haflinger',
          '/livestock/mule',
        ],
      },
      {
        paths: ['/livestock/donkeys'],
        links: [
          '/breeds/andalusian',
          '/breeds/friesian-horse',
          '/breeds/haflinger',
        ],
      },
    ],
  ),
  {
    paths: ['/livestock/mule', '/compare/breeds/light-horse-breeds'],
    title: 'Heavy draught breeds',
    note: 'Review body size and traditional pulling roles before comparing draft animals.',
    links: [
      {
        href: '/breeds/clydesdale',
        label: 'Clydesdale',
      },
      {
        href: '/breeds/percheron',
        label: 'Percheron',
      },
      {
        href: '/breeds/shire-horse',
        label: 'Shire',
      },
    ],
  },
  ...topics(
    'Dairy goat comparisons',
    'Check breed purpose and milk composition separately from the reported lactation yield.',
    {
      '/breeds/anglo-nubian': 'Anglo-Nubian',
      '/breeds/lamancha-goat': 'LaMancha',
      '/breeds/toggenburg': 'Toggenburg',
      '/commodities/goat-milk': 'Goat Milk',
    },
    [
      {
        paths: ['/breeds/kiko'],
        links: [
          '/breeds/lamancha-goat',
          '/breeds/toggenburg',
          '/commodities/goat-milk',
        ],
      },
      {
        paths: ['/breeds/angora-goat'],
        links: [
          '/breeds/anglo-nubian',
          '/breeds/lamancha-goat',
          '/breeds/toggenburg',
          '/commodities/goat-milk',
        ],
      },
    ],
  ),
  ...topics(
    'Fibre and meat animals',
    'Trace fibre to the animal that produces it and compare a meat goat with a fibre goat.',
    {
      '/breeds/angora-goat': 'Angora',
      '/breeds/kiko': 'Kiko',
      '/livestock/alpacas': 'Alpacas',
    },
    [
      {
        paths: ['/breeds/anglo-nubian'],
        links: ['/breeds/angora-goat', '/livestock/alpacas'],
      },
      {
        paths: [
          '/breeds/toggenburg',
          '/breeds/lamancha-goat',
          '/commodities/raw-wool',
        ],
        links: ['/breeds/angora-goat', '/breeds/kiko', '/livestock/alpacas'],
      },
    ],
  ),
  ...topics(
    'Egg production backgrounds',
    'Compare the laying lines with dual-purpose birds and check which strain was measured.',
    {
      '/breeds/australorp': 'Australorp',
      '/breeds/leghorn': 'Leghorn',
      '/breeds/rhode-island-red': 'Rhode Island Red',
    },
    [
      {
        paths: ['/breeds/sussex-chicken'],
        links: ['/breeds/australorp', '/breeds/leghorn'],
      },
      {
        paths: ['/breeds/wyandotte'],
        links: [
          '/breeds/australorp',
          '/breeds/leghorn',
          '/breeds/rhode-island-red',
        ],
      },
      {
        paths: ['/compare/breeds/heritage-hen-egg-output'],
        links: ['/breeds/rhode-island-red'],
      },
    ],
  ),
  ...topics(
    'Dual-purpose chickens',
    'Use plumage, shell colour and production history to distinguish the profiles.',
    {
      '/breeds/marans': 'Marans',
      '/breeds/sussex-chicken': 'Sussex',
      '/breeds/wyandotte': 'Wyandotte',
    },
    [
      {
        paths: ['/breeds/australorp', '/breeds/leghorn'],
        links: ['/breeds/sussex-chicken', '/breeds/wyandotte'],
      },
      {
        paths: ['/breeds/rhode-island-red'],
        links: ['/breeds/wyandotte'],
      },
      {
        paths: ['/livestock/guinea-fowl'],
        links: [
          '/breeds/marans',
          '/breeds/sussex-chicken',
          '/breeds/wyandotte',
        ],
      },
    ],
  ),
  {
    paths: [
      '/breeds/simmental',
      '/breeds/highland-cattle',
      '/compare/breeds/shorthorn-jersey-milk-solids',
    ],
    title: 'Dairy breeds and milk solids',
    note: 'Read the milk recording basis before comparing total yield or solids.',
    links: [
      {
        href: '/breeds/ayrshire-cattle',
        label: 'Ayrshire',
      },
      {
        href: '/breeds/guernsey-cattle',
        label: 'Guernsey',
      },
      {
        href: '/breeds/holstein-friesian',
        label: 'Holstein Friesian',
      },
      {
        href: '/compare/breeds/dairy-cattle-breeds',
        label: 'Holstein vs Jersey and three other dairy breeds',
      },
    ],
  },
  ...topics(
    'Zebu breed records',
    'Compare adaptation, production role and the age at which weight is measured.',
    {
      '/breeds/brahman': 'Brahman',
      '/breeds/nellore': 'Nellore',
      '/compare/breeds/zebu-cattle-breeds':
        'Zebu cattle breeds: Brahman vs Nellore vs Gir',
    },
    [
      {
        paths: [
          '/breeds/charolais',
          '/breeds/highland-cattle',
          '/breeds/simmental',
        ],
        links: [
          '/breeds/brahman',
          '/breeds/nellore',
          '/compare/breeds/zebu-cattle-breeds',
        ],
      },
      {
        paths: ['/breeds/texas-longhorn'],
        links: ['/compare/breeds/zebu-cattle-breeds'],
      },
    ],
  ),
  ...topics(
    'Beef and dual-purpose cattle',
    'Check sire and dam roles alongside the performance measure.',
    {
      '/breeds/charolais': 'Charolais',
      '/breeds/highland-cattle': 'Highland',
      '/breeds/simmental': 'Simmental',
      '/breeds/texas-longhorn': 'Texas Longhorn',
      '/compare/breeds/beef-cattle-breeds':
        'Beef cattle breeds: Angus vs Hereford vs Charolais vs Limousin vs Belgian Blue',
    },
    [
      {
        paths: ['/breeds/brahman', '/breeds/nellore'],
        links: [
          '/breeds/charolais',
          '/breeds/highland-cattle',
          '/breeds/simmental',
          '/compare/breeds/beef-cattle-breeds',
        ],
      },
      {
        paths: ['/breeds/ayrshire-cattle'],
        links: [
          '/breeds/charolais',
          '/breeds/highland-cattle',
          '/breeds/simmental',
          '/breeds/texas-longhorn',
          '/compare/breeds/beef-cattle-breeds',
        ],
      },
      {
        paths: ['/compare/breeds/calf-weaning-sires'],
        links: ['/breeds/texas-longhorn'],
      },
    ],
  ),
  {
    paths: ['/breeds/dorper', '/breeds/katahdin', '/breeds/hampshire-down'],
    title: 'Sheep selected for fibre',
    note: 'Separate greasy fleece weight from the yield of clean fibre.',
    links: [
      {
        href: '/breeds/corriedale',
        label: 'Corriedale',
      },
      {
        href: '/breeds/karakul',
        label: 'Karakul',
      },
      {
        href: '/breeds/merino',
        label: 'Merino',
      },
      {
        href: '/breeds/rambouillet',
        label: 'Rambouillet',
      },
    ],
  },
  {
    paths: [
      '/breeds/corriedale',
      '/breeds/karakul',
      '/breeds/merino',
      '/breeds/rambouillet',
    ],
    title: 'Lamb production and breed choice',
    note: 'Compare maternal traits and terminal sire results with the stated trial conditions.',
    links: [
      {
        href: '/breeds/dorper',
        label: 'Dorper',
      },
      {
        href: '/breeds/hampshire-down',
        label: 'Hampshire Down',
      },
      {
        href: '/breeds/katahdin',
        label: 'Katahdin',
      },
      {
        href: '/breeds/poll-dorset',
        label: 'Poll Dorset',
      },
      {
        href: '/breeds/texel',
        label: 'Texel',
      },
      {
        href: '/compare/breeds/terminal-sire-sheep',
        label:
          'Meat sheep breeds: Suffolk vs Poll Dorset vs Texel vs Hampshire Down',
      },
    ],
  },
  {
    paths: [
      '/breeds/mangalica',
      '/breeds/gloucestershire-old-spots',
      '/breeds/tamworth-pig',
    ],
    title: 'Pig lines and growth trials',
    note: 'Read gain alongside backfat and the weight range used in the test.',
    links: [
      {
        href: '/breeds/hampshire-pig',
        label: 'Hampshire',
      },
      {
        href: '/breeds/large-white',
        label: 'Large White',
      },
      {
        href: '/breeds/pietrain',
        label: 'Pietrain',
      },
      {
        href: '/compare/breeds/pig-gain-and-backfat',
        label: 'Berkshire vs Landrace vs Duroc growth',
      },
    ],
  },
  {
    paths: ['/breeds/texas-longhorn'],
    title: 'Other large grazing livestock',
    note: 'Compare the environments and uses of different bovines.',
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
  ...topics(
    'Other farmed birds',
    'Compare housing and flock purposes for smaller poultry species.',
    {
      '/livestock/guinea-fowl': 'Guinea Fowl',
      '/livestock/pheasant': 'Pheasant',
      '/livestock/quail': 'Quail',
    },
    [
      {
        paths: ['/livestock/ducks'],
        links: ['/livestock/pheasant', '/livestock/quail'],
      },
      {
        paths: ['/livestock/geese', '/livestock/turkeys'],
        links: [
          '/livestock/guinea-fowl',
          '/livestock/pheasant',
          '/livestock/quail',
        ],
      },
    ],
  ),
  {
    paths: [
      '/breeds/angora-goat',
      '/breeds/karakul',
      '/breeds/corriedale',
      '/livestock/alpacas',
    ],
    title: 'Textile fibres from livestock',
    note: 'Compare the origin and preparation of wool with silk from cocoons.',
    links: [
      {
        href: '/commodities/raw-wool',
        label: 'Raw Wool',
      },
      {
        href: '/commodity-products/scoured-wool',
        label: 'Scoured Wool',
      },
      {
        href: '/livestock/silkworms',
        label: 'Silkworms',
      },
    ],
  },
  ...topics(
    'Milk and separated fractions',
    'Distinguish the raw milk species from the fractions made by separation.',
    {
      '/commodities/sheep-milk': 'Sheep Milk',
      '/commodity-products/cream': 'Cream',
      '/commodity-products/skim-milk': 'Skim Milk',
    },
    [
      {
        paths: ['/commodities/goat-milk', '/livestock/sheep'],
        links: ['/commodity-products/cream', '/commodity-products/skim-milk'],
      },
      {
        paths: ['/breeds/guernsey-cattle', '/breeds/ayrshire-cattle'],
        links: [
          '/commodities/sheep-milk',
          '/commodity-products/cream',
          '/commodity-products/skim-milk',
        ],
      },
    ],
  ),
  ...topics(
    'Shelling and oil extraction',
    'Follow the kernel and outer material into separate products.',
    {
      '/commodity-products/almond-hulls': 'Almond Hulls',
      '/commodity-products/groundnut-cake': 'Groundnut Cake',
      '/commodity-products/groundnut-oil': 'Groundnut Oil',
    },
    [
      {
        paths: [
          '/compare/crops/tree-nuts',
          '/compare/cultivars/almond-cultivars',
        ],
        links: [
          '/commodity-products/almond-hulls',
          '/commodity-products/groundnut-cake',
          '/commodity-products/groundnut-oil',
        ],
      },
      {
        paths: ['/compare/crops/major-oilseeds'],
        links: [
          '/commodity-products/almond-hulls',
          '/commodity-products/groundnut-cake',
        ],
      },
    ],
  ),
  ...topics(
    'Juice yield and acidity',
    'Follow fruit into concentrate and residual solids and check how acidity is measured.',
    {
      '/commodity-products/apple-juice-concentrate': 'Apple Juice Concentrate',
      '/commodity-products/apple-pomace': 'Apple Pomace',
      '/quality-measurements/titratable-acidity-titration':
        'Titratable Acidity Titration',
    },
    [
      {
        paths: ['/compare/cultivars/apple-cultivars'],
        links: [
          '/commodity-products/apple-pomace',
          '/quality-measurements/titratable-acidity-titration',
        ],
      },
      {
        paths: ['/compare/crops/pome-fruits'],
        links: [
          '/commodity-products/apple-juice-concentrate',
          '/commodity-products/apple-pomace',
        ],
      },
      {
        paths: ['/compare/crops/stone-fruits'],
        links: [
          '/commodity-products/apple-juice-concentrate',
          '/commodity-products/apple-pomace',
          '/quality-measurements/titratable-acidity-titration',
        ],
      },
    ],
  ),
  ...topics(
    'Sugar processing streams',
    'Distinguish cane fibre from beet residues, molasses and the finished sugar.',
    {
      '/commodity-products/bagasse': 'Bagasse',
      '/commodity-products/beet-molasses': 'Beet Molasses',
      '/commodity-products/beet-pulp': 'Beet Pulp',
      '/commodity-products/beet-sugar': 'Beet Sugar',
      '/commodity-products/refined-sugar': 'Refined Sugar',
    },
    [
      {
        paths: [
          '/compare/regions/gujarat-uttar-pradesh-sugarcane',
          '/compare/regions/sugarbeets-minnesota-north-dakota-nebraska',
        ],
        links: ['/commodity-products/bagasse', '/commodity-products/beet-pulp'],
      },
      {
        paths: ['/compare/crops/sugar-crops'],
        links: [
          '/commodity-products/bagasse',
          '/commodity-products/beet-molasses',
          '/commodity-products/beet-pulp',
          '/commodity-products/beet-sugar',
          '/commodity-products/refined-sugar',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/cultivars/swarna-ir64-pusa-basmati',
      '/compare/countries/asia-rice-economies',
    ],
    title: 'Rice mill outputs',
    note: 'Keep broken kernels separate from husks removed during milling.',
    links: [
      {
        href: '/commodity-products/broken-rice',
        label: 'Broken Rice',
      },
      {
        href: '/commodity-products/rice-husk',
        label: 'Rice Husk',
      },
    ],
  },
  {
    paths: [
      '/compare/crops/citrus-fruits',
      '/compare/cultivars/concord-thompson-seedless',
    ],
    title: 'Fruit preservation and residues',
    note: 'Compare a dried fruit with the outer material left after juice extraction.',
    links: [
      {
        href: '/commodity-products/citrus-peel',
        label: 'Citrus Peel',
      },
      {
        href: '/commodity-products/raisins',
        label: 'Raisins',
      },
    ],
  },
  ...topics(
    'Tropical processing routes',
    'Check which part of the bean or fruit is retained in each product.',
    {
      '/commodity-products/cocoa-nibs': 'Cocoa Nibs',
      '/commodity-products/cocoa-shell': 'Cocoa Shell',
      '/commodity-products/white-pepper': 'White Pepper',
    },
    [
      {
        paths: [
          '/compare/crops/tropical-spices',
          '/compare/seasons/liberia-cocoa-coffee-oil-palm',
        ],
        links: [
          '/commodity-products/cocoa-nibs',
          '/commodity-products/cocoa-shell',
          '/commodity-products/white-pepper',
        ],
      },
      {
        paths: ['/compare/crops/tropical-beverage-crops'],
        links: [
          '/commodity-products/cocoa-nibs',
          '/commodity-products/cocoa-shell',
        ],
      },
    ],
  ),
  ...topics(
    'Vegetable preservation',
    'Compare water removal with the separation of skins, seeds and pulp.',
    {
      '/commodity-products/dehydrated-onion': 'Dehydrated Onion',
      '/commodity-products/tomato-paste': 'Tomato Paste',
      '/commodity-products/tomato-pomace': 'Tomato Pomace',
    },
    [
      {
        paths: [
          '/compare/crops/allium-crops',
          '/compare/crops/solanaceous-vegetables',
        ],
        links: [
          '/commodity-products/dehydrated-onion',
          '/commodity-products/tomato-paste',
          '/commodity-products/tomato-pomace',
        ],
      },
      {
        paths: ['/compare/cultivars/processing-tomatoes'],
        links: ['/commodity-products/dehydrated-onion'],
      },
    ],
  ),
  ...topics(
    'Wheat milling fractions',
    'Follow the grain through milling and distinguish endosperm products from bran.',
    {
      '/commodity-products/durum-flour': 'Durum Flour',
      '/commodity-products/semolina': 'Semolina',
      '/commodity-products/wheat-bran': 'Wheat Bran',
      '/processing/stone-milling': 'Stone Milling',
    },
    [
      {
        paths: ['/compare/cultivars/durum-wheats'],
        links: ['/commodity-products/wheat-bran', '/processing/stone-milling'],
      },
      {
        paths: [
          '/compare/regions/italian-durum-wheat-specialization',
          '/compare/cultivars/historic-bread-wheats',
        ],
        links: [
          '/commodity-products/durum-flour',
          '/commodity-products/semolina',
          '/commodity-products/wheat-bran',
          '/processing/stone-milling',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/crops/fibre-crops',
      '/compare/cultivars/reference-soybeans',
      '/compare/regions/soybeans-illinois-iowa-indiana',
    ],
    title: 'Seed processing',
    note: 'Distinguish an extracted oil from the seed coats removed at processing.',
    links: [
      {
        href: '/commodity-products/linseed-oil',
        label: 'Linseed Oil',
      },
      {
        href: '/commodity-products/soybean-hulls',
        label: 'Soybean Hulls',
      },
    ],
  },
  ...topics(
    'Fractions after grain processing',
    'Check which layers and tissues are separated in a grain mill.',
    {
      '/commodity-products/maize-bran': 'Maize Bran',
      '/commodity-products/maize-germ': 'Maize Germ',
      '/commodity-products/oat-hulls': 'Oat Hulls',
    },
    [
      {
        paths: ['/compare/regions/corn-grain-iowa-illinois-indiana'],
        links: [
          '/commodity-products/maize-bran',
          '/commodity-products/maize-germ',
          '/commodity-products/oat-hulls',
        ],
      },
      {
        paths: ['/compare/regions/oats-iowa-minnesota-south-dakota'],
        links: [
          '/commodity-products/maize-bran',
          '/commodity-products/maize-germ',
        ],
      },
    ],
  ),
  ...topics(
    'Cereal processing choices',
    'Compare malting, pearling, rolling and grinding with the grain identity.',
    {
      '/commodity-products/malted-barley': 'Malted Barley',
      '/commodity-products/pearl-barley': 'Pearl Barley',
      '/commodity-products/rolled-oats': 'Rolled Oats',
      '/commodity-products/rye-flour': 'Rye Flour',
    },
    [
      {
        paths: ['/compare/crops/temperate-cereals'],
        links: [
          '/commodity-products/malted-barley',
          '/commodity-products/pearl-barley',
          '/commodity-products/rolled-oats',
        ],
      },
      {
        paths: ['/compare/cultivars/malting-and-reference-barleys'],
        links: [
          '/commodity-products/rolled-oats',
          '/commodity-products/rye-flour',
        ],
      },
      {
        paths: ['/compare/seasons/rye-egypt-morocco-chile-kyrgyzstan'],
        links: [
          '/commodity-products/malted-barley',
          '/commodity-products/pearl-barley',
          '/commodity-products/rolled-oats',
          '/commodity-products/rye-flour',
        ],
      },
    ],
  ),
  ...topics(
    'Roots and tubers',
    'Distinguish a processing use from crop-specific pests, diseases and cultivar records.',
    {
      '/commodity-products/potato-starch': 'Potato Starch',
      '/compare/cultivars/potato-cultivars':
        'Potato cultivars: Russet Burbank vs Maris Piper vs Yukon Gold vs King Edward vs Désirée',
      '/pests/sweetpotato-weevil': 'Sweetpotato Weevil',
      '/plant-diseases/cassava-mosaic-disease': 'Cassava Mosaic Disease',
    },
    [
      {
        paths: ['/compare/crops/root-and-tuber-staples'],
        links: [
          '/pests/sweetpotato-weevil',
          '/plant-diseases/cassava-mosaic-disease',
        ],
      },
      {
        paths: [
          '/compare/cultivars/tme-419-tms-30572',
          '/compare/seasons/taro-bangladesh-cameroon-nepal',
        ],
        links: [
          '/commodity-products/potato-starch',
          '/compare/cultivars/potato-cultivars',
          '/pests/sweetpotato-weevil',
          '/plant-diseases/cassava-mosaic-disease',
        ],
      },
    ],
  ),
  {
    paths: ['/compare/seasons/avocado-papaya-madagascar-timor-leste'],
    title: 'Agriculture in the Andes',
    note: 'Place the Chilean records alongside other Andean producers and the wider region.',
    links: [
      {
        href: '/compare/countries/andean-producers',
        label: 'Andean economies: Chile vs Peru vs Colombia',
      },
      {
        href: '/regions/latin-america-caribbean',
        label: 'Latin America & Caribbean',
      },
    ],
  },
  ...topics(
    'Two grain-producing regions',
    'Check national production profiles before comparing traded volumes.',
    {
      '/compare/countries/eastern-europe-producers':
        'Eastern Europe: Ukraine vs Poland vs Romania vs Hungary vs Czechia',
      '/compare/countries/north-america-producers':
        'North America: United States vs Canada vs Mexico',
    },
    [
      {
        paths: ['/compare/countries/americas-grain-exporters'],
        links: [
          '/compare/countries/eastern-europe-producers',
          '/compare/countries/north-america-producers',
        ],
      },
      {
        paths: [
          '/compare/countries/arable-land-ukraine-poland-romania',
          '/countries/ukraine',
        ],
        links: ['/compare/countries/north-america-producers'],
      },
    ],
  ),
  {
    paths: [
      '/compare/seasons/avocado-papaya-madagascar-timor-leste',
      '/compare/seasons/olive-and-cashew-chile-jordan-kenya-zambia',
    ],
    title: 'Orchard comparisons',
    note: 'Identify the fruit group and its production cycle before comparing harvest dates.',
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
    'Small grains and their varieties',
    'Compare cereal species first, then check named wheat and barley lines.',
    {
      '/compare/crops/temperate-cereals':
        'Wheat vs barley vs oats vs rye: growing conditions',
      '/compare/cultivars/durum-wheats': 'Durum wheats: Kronos vs Svevo',
      '/compare/cultivars/historic-bread-wheats':
        'Historic bread wheats: Marquis vs Norin 10 vs Yecora Rojo vs Chinese Spring',
      '/compare/cultivars/malting-and-reference-barleys':
        'Barley cultivars: Morex vs Golden Promise vs Maris Otter vs Optic',
    },
    [
      {
        paths: ['/compare/regions/spring-wheat-dakotas-minnesota'],
        links: [
          '/compare/crops/temperate-cereals',
          '/compare/cultivars/durum-wheats',
          '/compare/cultivars/historic-bread-wheats',
          '/compare/cultivars/malting-and-reference-barleys',
        ],
      },
      {
        paths: ['/compare/regions/winter-wheat-kansas-texas-nebraska'],
        links: ['/compare/cultivars/durum-wheats'],
      },
    ],
  ),
  {
    paths: [
      '/compare/seasons/lablab-kenya-myanmar-cabo-verde',
      '/compare/crops/grain-legumes',
    ],
    title: 'Rice and dry beans',
    note: 'Separate grain and bean variety traits from pest records specific to rice.',
    links: [
      {
        href: '/compare/cultivars/navy-pinto-kidney-seed-size',
        label: 'Navy vs pinto vs red kidney bean seed size',
      },
      {
        href: '/compare/cultivars/swarna-ir64-pusa-basmati',
        label: 'Swarna vs IR64 vs Pusa Basmati 1 rice',
      },
      {
        href: '/pests/yellow-stem-borer',
        label: 'Yellow Stem Borer',
      },
    ],
  },
  ...topics(
    'Maize and soybean genetics',
    'Check which inbred lines and reference varieties are used in each crop comparison.',
    {
      '/compare/cultivars/public-maize-inbreds':
        'Maize inbred lines: B73 vs Mo17 vs W22',
      '/compare/cultivars/reference-soybeans':
        'Soybean cultivars: Williams 82 vs Forrest vs Lee',
      '/cultivars/b73-maize': 'B73',
      '/cultivars/mo17-maize': 'Mo17',
      '/cultivars/w22-maize': 'W22',
    },
    [
      {
        paths: ['/compare/regions/brazil-soybean-yields-and-maize-area'],
        links: [
          '/compare/cultivars/public-maize-inbreds',
          '/cultivars/b73-maize',
          '/cultivars/mo17-maize',
          '/cultivars/w22-maize',
        ],
      },
      {
        paths: [
          '/compare/regions/corn-grain-iowa-illinois-indiana',
          '/compare/cultivars/reids-yellow-dent-lancaster',
        ],
        links: [
          '/compare/cultivars/public-maize-inbreds',
          '/compare/cultivars/reference-soybeans',
          '/cultivars/b73-maize',
          '/cultivars/mo17-maize',
          '/cultivars/w22-maize',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/seasons/sesame-nepal-pakistan-ethiopia-sudan',
      '/compare/crops/major-oilseeds',
      '/compare/crops/grain-legumes',
    ],
    title: 'Before sowing',
    note: 'Check seed viability and target density separately from nutrient source selection.',
    links: [
      {
        href: '/compare/fertilizers/phosphorus-fertilizers',
        label:
          'Phosphorus fertilizers: SSP vs TSP vs DAP vs MAP vs rock phosphate',
      },
      {
        href: '/quality-measurements/germination-test',
        label: 'Germination Test',
      },
      {
        href: '/tools/plant-density-calculator',
        label: 'Plant-density calculator',
      },
    ],
  },
  {
    paths: [
      '/compare/crops/temperate-cereals',
      '/compare/countries/eu-major-producers',
    ],
    title: 'Cereal area and output in Europe',
    note: 'Distinguish total cereal production from the yield of a single grain.',
    links: [
      {
        href: '/compare/regions/baden-wurttemberg-schleswig-holstein-cereals',
        label: 'Baden-Württemberg vs Schleswig-Holstein cereals',
      },
      {
        href: '/compare/regions/bretagne-occitanie-cereals',
        label: 'Bretagne vs Occitanie cereal production',
      },
      {
        href: '/compare/regions/france-grain-maize-yields',
        label: 'Grain maize in three French regions',
      },
      {
        href: '/journal/data/regional-cereal-area-and-output-in-france-and-germany',
        label: 'When more cereal hectares deliver less grain',
      },
    ],
  },
  {
    paths: ['/compare/countries/agricultural-land-brazil-india-canada'],
    title: 'Brazilian crop geography',
    note: 'Compare citrus output with field crop area and follow the state figures.',
    links: [
      {
        href: '/compare/regions/bahia-sao-paulo-oranges',
        label: 'Bahia vs São Paulo orange production',
      },
      {
        href: '/compare/regions/brazil-soybean-yields-and-maize-area',
        label: 'Soybeans in three Brazilian states',
      },
      {
        href: '/countries/brazil/regions',
        label: 'Regions of Brazil',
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
  ...topics(
    'Corn and oats in the US Midwest',
    'Check the harvested product and geographic scope before using a cost forecast.',
    {
      '/compare/regions/corn-grain-iowa-illinois-indiana':
        'Corn grain yields in Iowa, Illinois and Indiana',
      '/compare/regions/corn-silage-nebraska-minnesota-south-dakota':
        'Corn silage yields in Nebraska, Minnesota and South Dakota',
      '/compare/regions/oats-iowa-minnesota-south-dakota':
        'Oat yields in Iowa, Minnesota and South Dakota',
      '/journal/markets/us-cost-of-production-forecasts-2026-2027':
        'What USDA forecasts it will cost to grow nine US field crops in 2026',
    },
    [
      {
        paths: ['/compare/crops/warm-season-cereals'],
        links: [
          '/compare/regions/corn-grain-iowa-illinois-indiana',
          '/compare/regions/corn-silage-nebraska-minnesota-south-dakota',
          '/compare/regions/oats-iowa-minnesota-south-dakota',
          '/journal/markets/us-cost-of-production-forecasts-2026-2027',
        ],
      },
      {
        paths: ['/compare/regions/soybeans-illinois-iowa-indiana'],
        links: [
          '/compare/regions/oats-iowa-minnesota-south-dakota',
          '/journal/markets/us-cost-of-production-forecasts-2026-2027',
        ],
      },
    ],
  ),
  ...topics(
    'Polish cereal regions',
    'Read the voivodeship records beside the area and production comparison.',
    {
      '/compare/regions/greater-poland-mazovia-cereals':
        'Greater Poland vs Mazovia grain harvests',
      '/countries/poland/regions': 'Regions of Poland',
      '/countries/poland/regions/greater-poland': 'Greater Poland',
      '/countries/poland/regions/mazovia': 'Mazovia',
    },
    [
      {
        paths: [
          '/compare/regions/baden-wurttemberg-schleswig-holstein-cereals',
        ],
        links: [
          '/compare/regions/greater-poland-mazovia-cereals',
          '/countries/poland/regions',
          '/countries/poland/regions/greater-poland',
          '/countries/poland/regions/mazovia',
        ],
      },
      {
        paths: ['/compare/countries/arable-land-ukraine-poland-romania'],
        links: [
          '/compare/regions/greater-poland-mazovia-cereals',
          '/countries/poland/regions/greater-poland',
          '/countries/poland/regions/mazovia',
        ],
      },
    ],
  ),
  {
    paths: ['/compare/seasons/sugarcane-bangladesh-pakistan-ethiopia'],
    title: 'Sugarcane in India',
    note: 'Follow the seasonal dates to state production records and compare area with yield.',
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
      {
        href: '/journal/data/orange-and-sugarcane-scale-versus-yield',
        label: 'Why a larger harvest can mean two different things',
      },
    ],
  },
  ...topics(
    'Mediterranean farming areas',
    'Compare cereal specialisation in Italy with production regions in southern and central Spain.',
    {
      '/compare/regions/italian-durum-wheat-specialization':
        'Durum wheat in Sicily, Lombardy and Emilia-Romagna',
      '/countries/spain/regions/andalusia': 'Andalusia',
      '/countries/spain/regions/castilla-la-mancha': 'Castilla-La Mancha',
    },
    [
      {
        paths: ['/compare/cultivars/durum-wheats'],
        links: [
          '/compare/regions/italian-durum-wheat-specialization',
          '/countries/spain/regions/andalusia',
          '/countries/spain/regions/castilla-la-mancha',
        ],
      },
      {
        paths: ['/compare/countries/irrigation-spain-greece-turkiye'],
        links: ['/compare/regions/italian-durum-wheat-specialization'],
      },
    ],
  ),
  {
    paths: ['/compare/countries/fertilizer-new-zealand-netherlands-australia'],
    title: 'Wheat in Australia and Canada',
    note: 'Check the production year and distinguish wheat harvested from wheat sold.',
    links: [
      {
        href: '/compare/regions/new-south-wales-western-australia-wheat',
        label: 'New South Wales vs Western Australia wheat sales',
      },
      {
        href: '/countries/australia/regions/new-south-wales',
        label: 'New South Wales',
      },
      {
        href: '/countries/australia/regions/western-australia',
        label: 'Western Australia',
      },
      {
        href: '/journal/data/wheat-output-and-sales-on-the-prairies-and-in-australia',
        label: 'What a wheat buyer can learn from two close sales totals',
      },
    ],
  },
  {
    paths: ['/compare/cultivars/public-maize-inbreds'],
    title: 'US field crop comparisons',
    note: 'Check yield units and reporting areas before comparing a state with a national figure.',
    links: [
      {
        href: '/compare/regions/sorghum-kansas-texas-nebraska',
        label: 'Grain sorghum yields in Kansas, Texas and Nebraska',
      },
      {
        href: '/compare/regions/soybeans-illinois-iowa-indiana',
        label: 'Soybean yields in Illinois, Iowa and Indiana',
      },
      {
        href: '/compare/regions/upland-cotton-florida-texas-kansas',
        label: 'Upland cotton yields in Florida, Texas and Kansas',
      },
      {
        href: '/journal/markets/brazil-us-soybean-production-and-yield',
        label: 'Why Brazil produced more soybeans than the US in 2024',
      },
    ],
  },
  {
    paths: ['/compare/regions/corn-silage-nebraska-minnesota-south-dakota'],
    title: 'Northern US crop records',
    note: 'Separate spring wheat from winter wheat and check how regional harvests are reported.',
    links: [
      {
        href: '/compare/regions/spring-wheat-dakotas-minnesota',
        label: 'Spring wheat yields in Minnesota and the Dakotas',
      },
      {
        href: '/compare/regions/sugarbeets-minnesota-north-dakota-nebraska',
        label: 'Sugarbeet yields in Minnesota, North Dakota and Nebraska',
      },
      {
        href: '/compare/regions/winter-wheat-kansas-texas-nebraska',
        label: 'Winter wheat yields in Kansas, Texas and Nebraska',
      },
      {
        href: '/journal/crops/wheat-in-the-official-record',
        label: 'Wheat, as the official record holds it',
      },
    ],
  },
  {
    paths: [
      '/compare/seasons/bottle-gourd-bangladesh-egypt-mauritius',
      '/compare/seasons/spinach-jordan-nepal-korea',
    ],
    title: 'North African crop dates',
    note: 'Compare the same activity in each zone, including intervals that cross January.',
    links: [
      {
        href: '/compare/seasons/algeria-fennel-strawberry',
        label: 'Fennel and strawberry seasons on Algeria’s coast',
      },
      {
        href: '/compare/seasons/anise-caraway-egypt-bangladesh',
        label: 'Anise and caraway in Egypt and Bangladesh',
      },
      {
        href: '/compare/seasons/egypt-nepal-cumin-coriander',
        label: 'Cumin and coriander in Egypt and Nepal',
      },
      {
        href: '/journal/data/egypt-potato-sugar-beet-seasons',
        label:
          'Why Egypt’s two potato seasons change the sugar beet comparison',
      },
    ],
  },
  {
    paths: [
      '/compare/seasons/sesame-nepal-pakistan-ethiopia-sudan',
      '/compare/seasons/grass-pea-nepal-ethiopia-guar-pakistan',
    ],
    title: 'Grain harvest intervals',
    note: 'Look for overlap at the ends of the windows before counting a whole month.',
    links: [
      {
        href: '/compare/seasons/andean-quinoa-nepal-buckwheat',
        label: 'Quinoa in Chile and Bolivia and buckwheat in Nepal',
      },
      {
        href: '/compare/seasons/finger-and-foxtail-millet',
        label: 'Finger and foxtail millet seasons in Africa and Asia',
      },
      {
        href: '/compare/seasons/west-and-east-africa-fonio-teff',
        label: 'Fonio and teff harvests across four African countries',
      },
    ],
  },
  {
    paths: ['/compare/crops/citrus-fruits'],
    title: 'Orchard and fruit seasons',
    note: 'Compare narrow picking periods with entries that cover every month.',
    links: [
      {
        href: '/compare/seasons/equatorial-guinea-mango',
        label: 'Island and mainland mango seasons in Equatorial Guinea',
      },
      {
        href: '/compare/seasons/jordan-highland-fruit',
        label: 'Guava, fig and pomegranate in Jordan’s Northern Highlands',
      },
      {
        href: '/compare/seasons/mauritius-lychee-asparagus',
        label: 'Lychee and asparagus calendars in Mauritius',
      },
      {
        href: '/compare/seasons/olive-and-cashew-chile-jordan-kenya-zambia',
        label: 'Olive and cashew calendars in four countries',
      },
    ],
  },
  {
    paths: ['/compare/seasons/banana-coconut-harvest-windows'],
    title: 'Tropical and highland seasons',
    note: 'Check the location code before matching a harvest to another growing region.',
    links: [
      {
        href: '/compare/seasons/eritrea-hazelnut-highland-lowland',
        label: 'Highland and lowland hazelnut harvests in Eritrea',
      },
      {
        href: '/compare/seasons/ginger-cardamom-nepal-cameroon-guinea',
        label: 'Ginger and cardamom in Nepal, Cameroon and Guinea',
      },
      {
        href: '/compare/seasons/liberia-cocoa-coffee-oil-palm',
        label: 'Cocoa, coffee and oil palm planting in Liberia',
      },
      {
        href: '/compare/seasons/pineapple-plantain-liberia-equatorial-guinea',
        label: 'Pineapple and plantain in Liberia and Equatorial Guinea',
      },
    ],
  },
  {
    paths: ['/compare/seasons/grass-pea-nepal-ethiopia-guar-pakistan'],
    title: 'African production areas',
    note: 'Compare Ethiopia’s sugarcane dates with the wider geography of production.',
    links: [
      {
        href: '/compare/seasons/sugarcane-bangladesh-pakistan-ethiopia',
        label: 'Sugarcane calendars in Bangladesh, Pakistan and Ethiopia',
      },
      {
        href: '/regions/sub-saharan-africa',
        label: 'Sub-Saharan Africa',
      },
    ],
  },
  {
    paths: [
      '/compare/countries/north-america-producers',
      '/compare/regions/new-south-wales-western-australia-wheat',
    ],
    title: 'Grain on the Canadian Prairies',
    note: 'Read provincial crop records alongside international wheat comparisons.',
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
  ...topics(
    'French agricultural regions',
    'Compare regional boundaries before using national data to interpret a local yield.',
    {
      '/countries/france/regions': 'Regions of France',
      '/countries/france/regions/bretagne': 'Bretagne',
      '/countries/france/regions/nouvelle-aquitaine': 'Nouvelle-Aquitaine',
      '/countries/france/regions/occitanie': 'Occitanie',
    },
    [
      {
        paths: [
          '/compare/regions/baden-wurttemberg-schleswig-holstein-cereals',
        ],
        links: [
          '/countries/france/regions',
          '/countries/france/regions/bretagne',
          '/countries/france/regions/nouvelle-aquitaine',
          '/countries/france/regions/occitanie',
        ],
      },
      {
        paths: ['/compare/regions/france-grain-maize-yields'],
        links: ['/countries/france/regions'],
      },
    ],
  ),
  {
    paths: [
      '/compare/regions/bretagne-occitanie-cereals',
      '/compare/regions/greater-poland-mazovia-cereals',
    ],
    title: 'Cereals in Germany',
    note: 'Trace the state figures behind the north and south comparison.',
    links: [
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
    paths: ['/compare/seasons/banana-coconut-harvest-windows'],
    title: 'Tropical staple and vegetable calendars',
    note: 'Check the planting and harvest periods of other crops with tropical growing zones.',
    links: [
      {
        href: '/crop-calendars/arrowroot',
        label: 'Arrowroot calendar',
      },
      {
        href: '/crop-calendars/jackfruit',
        label: 'Jackfruit calendar',
      },
      {
        href: '/crop-calendars/malabar-spinach',
        label: 'Malabar Spinach calendar',
      },
    ],
  },
  {
    paths: [
      '/compare/seasons/bottle-gourd-bangladesh-egypt-mauritius',
      '/compare/seasons/spinach-jordan-nepal-korea',
    ],
    title: 'Contrasting horticultural windows',
    note: 'Compare short picking intervals with longer seasons for fruit and vegetables.',
    links: [
      {
        href: '/crop-calendars/asparagus',
        label: 'Asparagus calendar',
      },
      {
        href: '/crop-calendars/fennel',
        label: 'Fennel calendar',
      },
      {
        href: '/crop-calendars/lychee',
        label: 'Lychee calendar',
      },
      {
        href: '/crop-calendars/strawberry',
        label: 'Strawberry calendar',
      },
    ],
  },
  {
    paths: ['/compare/seasons/lablab-kenya-myanmar-cabo-verde'],
    title: 'Spices and culinary herbs',
    note: 'Read local harvest dates separately for each seed, leaf or rhizome crop.',
    links: [
      {
        href: '/crop-calendars/black-cumin',
        label: 'Black Cumin calendar',
      },
      {
        href: '/crop-calendars/black-pepper',
        label: 'Black pepper calendar',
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
        href: '/crop-calendars/turmeric',
        label: 'Turmeric calendar',
      },
    ],
  },
  ...topics(
    'Commercial harvest calendars',
    'Check how the reported harvest length varies across commercial crops.',
    {
      '/crop-calendars/cocoa': 'Cocoa calendar',
      '/crop-calendars/coffee': 'Coffee calendar',
      '/crop-calendars/oil-palm': 'Oil palm calendar',
      '/crop-calendars/tobacco': 'Tobacco calendar',
    },
    [
      {
        paths: ['/compare/seasons/citrus-date-palm-calendar-limits'],
        links: [
          '/crop-calendars/cocoa',
          '/crop-calendars/coffee',
          '/crop-calendars/oil-palm',
          '/crop-calendars/tobacco',
        ],
      },
      {
        paths: ['/compare/seasons/liberia-cocoa-coffee-oil-palm'],
        links: ['/crop-calendars/tobacco'],
      },
    ],
  ),
  {
    paths: ['/compare/seasons/banana-coconut-harvest-windows'],
    title: 'Fruit and nut harvest calendars',
    note: 'Locate the selected growing zone and check if it identifies a distinct season.',
    links: [
      {
        href: '/crop-calendars/fig',
        label: 'Fig calendar',
      },
      {
        href: '/crop-calendars/guava',
        label: 'Guava calendar',
      },
      {
        href: '/crop-calendars/hazelnut',
        label: 'Hazelnut calendar',
      },
      {
        href: '/crop-calendars/mango',
        label: 'Mango calendar',
      },
      {
        href: '/crop-calendars/pomegranate',
        label: 'Pomegranate calendar',
      },
    ],
  },
  {
    paths: [
      '/compare/seasons/okra-peppers-nepal-jordan-pakistan',
      '/compare/crops/leafy-greens',
    ],
    title: 'Leaf harvest periods',
    note: 'Compare the available dates for these two leafy crops with local spinach periods.',
    links: [
      {
        href: '/crop-calendars/purslane',
        label: 'Purslane calendar',
      },
      {
        href: '/crop-calendars/water-spinach',
        label: 'Water Spinach calendar',
      },
    ],
  },
  ...topics(
    'Oilseed records',
    'Check the season and variety first, then the method used to measure sample moisture.',
    {
      '/crop-calendars/safflower': 'Safflower calendar',
      '/cultivars/forrest-soybean': 'Forrest',
      '/quality-measurements/oven-drying-method': 'Oven-Drying Method',
    },
    [
      {
        paths: ['/compare/seasons/castor-bean-morocco-pakistan-zambia'],
        links: [
          '/crop-calendars/safflower',
          '/cultivars/forrest-soybean',
          '/quality-measurements/oven-drying-method',
        ],
      },
      {
        paths: ['/compare/cultivars/reference-soybeans'],
        links: [
          '/crop-calendars/safflower',
          '/quality-measurements/oven-drying-method',
        ],
      },
    ],
  ),
  {
    paths: ['/compare/regions/oats-iowa-minnesota-south-dakota'],
    title: 'Barley references and disease',
    note: 'Identify the barley line before interpreting a disease observation or a trial.',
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
      {
        href: '/plant-diseases/net-blotch',
        label: 'Net Blotch',
      },
    ],
  },
  {
    paths: ['/compare/cultivars/malting-and-reference-barleys'],
    title: 'Oat variety reference',
    note: 'Check the Ogle variety profile alongside oat production figures.',
    links: [
      {
        href: '/cultivars/ogle-oat',
        label: 'Ogle',
      },
    ],
  },
  ...topics(
    'Cotton identity and pests',
    'Check cotton type and pest identity independently before comparing fibre records.',
    {
      '/cultivars/pima-cotton': 'Pima cotton',
      '/pests/pink-bollworm': 'Pink Bollworm',
    },
    [
      {
        paths: [
          '/compare/regions/upland-cotton-florida-texas-kansas',
          '/compare/crops/fibre-crops',
          '/compare/cultivars/acala-pima-fibre',
        ],
        links: ['/pests/pink-bollworm'],
      },
      {
        paths: ['/commodities/seed-cotton', '/commodities/cottonseed'],
        links: ['/cultivars/pima-cotton', '/pests/pink-bollworm'],
      },
    ],
  ),
];
