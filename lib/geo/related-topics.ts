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
export const relatedTopics = [
  ...topics(
    'South American agricultural authorities',
    'Check which national body publishes the records for a producer or shipment.',
    {
      '/agricultural-authorities/argentina-agricultura': 'Argentina',
      '/agricultural-authorities/brazil-mapa': 'Brazil',
      '/agricultural-authorities/colombia-minagricultura': 'Colombia',
      '/agricultural-authorities/peru-midagri': 'Peru',
    },
    [
      {
        paths: ['/compare/countries/americas-grain-exporters'],
        links: [
          '/agricultural-authorities/argentina-agricultura',
          '/agricultural-authorities/brazil-mapa',
          '/agricultural-authorities/colombia-minagricultura',
          '/agricultural-authorities/peru-midagri',
        ],
      },
      {
        paths: [
          '/agricultural-authorities/argentina-agricultura',
          '/agricultural-authorities/brazil-mapa',
        ],
        links: [
          '/agricultural-authorities/colombia-minagricultura',
          '/agricultural-authorities/peru-midagri',
        ],
      },
      {
        paths: [
          '/agricultural-authorities/colombia-minagricultura',
          '/agricultural-authorities/peru-midagri',
        ],
        links: [
          '/agricultural-authorities/argentina-agricultura',
          '/agricultural-authorities/brazil-mapa',
        ],
      },
    ],
  ),
  ...topics(
    'Agriculture and rice statistics',
    'Locate the government department for the country before comparing regional coverage.',
    {
      '/agricultural-authorities/china-moa': 'China',
      '/agricultural-authorities/pakistan-mnfsr': 'Pakistan',
      '/compare/countries/south-asia-vs-southeast-asia':
        'South Asia and Southeast Asia',
    },
    [
      {
        paths: ['/compare/countries/asia-rice-economies'],
        links: [
          '/agricultural-authorities/china-moa',
          '/agricultural-authorities/pakistan-mnfsr',
          '/compare/countries/south-asia-vs-southeast-asia',
        ],
      },
      {
        paths: ['/compare/countries/south-asia-vs-southeast-asia'],
        links: [
          '/agricultural-authorities/china-moa',
          '/agricultural-authorities/pakistan-mnfsr',
        ],
      },
    ],
  ),
  ...topics(
    'European farm policy',
    'Check the national ministry alongside the EU programmes for farm income and rural investment.',
    {
      '/agricultural-authorities/czechia-mze': 'Czechia',
      '/agricultural-authorities/germany-bmleh': 'Germany',
      '/agricultural-authorities/italy-masaf': 'Italy',
      '/agricultural-support/eu-cap-income-support': 'CAP income support',
      '/agricultural-support/eu-cap-rural-development': 'CAP rural development',
    },
    [
      {
        paths: ['/compare/countries/eu-major-producers'],
        links: [
          '/agricultural-authorities/czechia-mze',
          '/agricultural-authorities/germany-bmleh',
          '/agricultural-authorities/italy-masaf',
        ],
      },
      {
        paths: [
          '/agricultural-authorities/czechia-mze',
          '/agricultural-authorities/germany-bmleh',
        ],
        links: [
          '/agricultural-authorities/italy-masaf',
          '/agricultural-support/eu-cap-income-support',
          '/agricultural-support/eu-cap-rural-development',
        ],
      },
      {
        paths: ['/agricultural-authorities/italy-masaf'],
        links: [
          '/agricultural-authorities/czechia-mze',
          '/agricultural-authorities/germany-bmleh',
          '/agricultural-support/eu-cap-income-support',
          '/agricultural-support/eu-cap-rural-development',
        ],
      },
    ],
  ),
  ...topics(
    'National and regional responsibilities',
    'Identify the ministry or department serving the production area before requesting documentation.',
    {
      '/agricultural-authorities/new-zealand-mpi':
        'New Zealand primary industries',
      '/countries/australia/agricultural-authorities': 'Australian authorities',
      '/countries/canada/agricultural-authorities': 'Canadian authorities',
    },
    [
      {
        paths: [
          '/compare/countries/oceania-producers',
          '/countries/australia/regions',
        ],
        links: [
          '/agricultural-authorities/new-zealand-mpi',
          '/countries/australia/agricultural-authorities',
          '/countries/canada/agricultural-authorities',
        ],
      },
      {
        paths: ['/agricultural-authorities/new-zealand-mpi'],
        links: [
          '/countries/australia/agricultural-authorities',
          '/countries/canada/agricultural-authorities',
        ],
      },
    ],
  ),
  ...topics(
    'Agriculture in Sub-Saharan Africa',
    'Move from reported national indicators to regional production systems and official contacts.',
    {
      '/agricultural-authorities/nigeria-fmafs':
        'Nigeria’s agriculture ministry',
      '/regions/sub-saharan-africa': 'Sub-Saharan Africa',
      '/compare/countries/sub-saharan-africa-producers': 'Compare producers',
    },
    [
      {
        paths: [
          '/compare/countries/agriculture-gdp-jobs-ethiopia-kenya-nigeria',
        ],
        links: [
          '/agricultural-authorities/nigeria-fmafs',
          '/regions/sub-saharan-africa',
          '/compare/countries/sub-saharan-africa-producers',
        ],
      },
      {
        paths: ['/compare/countries/sub-saharan-africa-producers'],
        links: [
          '/agricultural-authorities/nigeria-fmafs',
          '/regions/sub-saharan-africa',
        ],
      },
    ],
  ),
  ...topics(
    'Water and farm administration',
    'Locate the ministry responsible for agricultural policy in each country.',
    {
      '/agricultural-authorities/saudi-arabia-mewa': 'Saudi Arabia',
      '/agricultural-authorities/turkiye-tarim-orman': 'Türkiye',
    },
    [
      {
        paths: [
          '/compare/countries/mena-water-limited',
          '/compare/countries/irrigation-spain-greece-turkiye',
        ],
        links: [
          '/agricultural-authorities/saudi-arabia-mewa',
          '/agricultural-authorities/turkiye-tarim-orman',
        ],
      },
      {
        paths: ['/agricultural-authorities/saudi-arabia-mewa'],
        links: ['/agricultural-authorities/turkiye-tarim-orman'],
      },
      {
        paths: ['/agricultural-authorities/turkiye-tarim-orman'],
        links: ['/agricultural-authorities/saudi-arabia-mewa'],
      },
    ],
  ),
  {
    paths: [
      '/compare/countries/eastern-europe-producers',
      '/compare/countries/arable-land-ukraine-poland-romania',
    ],
    title: 'Land use and reporting boundaries',
    note: 'Distinguish a national land ratio from a regional production statistic.',
    links: [
      {
        href: '/agricultural-authorities/ukraine-minagro',
        label: 'Ukrainian agriculture authority',
      },
      {
        href: '/countries/poland/regions',
        label: 'Polish regions',
      },
      {
        href: '/agricultural-data/arable-land-per-person',
        label: 'Arable land per person',
      },
    ],
  },
  ...topics(
    'Where to verify pesticide status',
    'Use the jurisdiction of the intended use to select a product register or a guide to authorisation.',
    {
      '/agricultural-authorities/united-kingdom-defra': 'UK DEFRA',
      '/agricultural-authorities/united-states-epa-pesticide-registration':
        'US EPA',
      '/agricultural-regulations/uk-pesticide-authorisation-check':
        'UK authorisation guide',
      '/agricultural-regulations/us-pesticide-registration-check':
        'US registration guide',
    },
    [
      {
        paths: ['/agricultural-authorities/united-kingdom-defra'],
        links: [
          '/agricultural-authorities/united-states-epa-pesticide-registration',
          '/agricultural-regulations/us-pesticide-registration-check',
        ],
      },
      {
        paths: [
          '/agricultural-authorities/united-states-epa-pesticide-registration',
        ],
        links: [
          '/agricultural-authorities/united-kingdom-defra',
          '/agricultural-regulations/uk-pesticide-authorisation-check',
        ],
      },
      {
        paths: [
          '/agricultural-registries/anses-ephy',
          '/agricultural-registries/ctgb-toelatingen',
        ],
        links: [
          '/agricultural-authorities/united-kingdom-defra',
          '/agricultural-authorities/united-states-epa-pesticide-registration',
          '/agricultural-regulations/uk-pesticide-authorisation-check',
          '/agricultural-regulations/us-pesticide-registration-check',
        ],
      },
    ],
  ),
  ...topics(
    'Health and export records',
    'Find the correct agency and keep plant certificates separate from international animal health notifications.',
    {
      '/agricultural-authorities/united-states-aphis': 'USDA APHIS',
      '/agricultural-registries/ippc-pest-reports': 'IPPC pest reports',
      '/agricultural-registries/woah-wahis': 'WOAH animal health information',
      '/agricultural-regulations/us-plant-export-phytosanitary':
        'US phytosanitary certificates',
    },
    [
      {
        paths: ['/agricultural-authorities/united-states-aphis'],
        links: [
          '/agricultural-registries/ippc-pest-reports',
          '/agricultural-registries/woah-wahis',
        ],
      },
      {
        paths: ['/agricultural-registries/ippc-pest-reports'],
        links: [
          '/agricultural-authorities/united-states-aphis',
          '/agricultural-registries/woah-wahis',
          '/agricultural-regulations/us-plant-export-phytosanitary',
        ],
      },
      {
        paths: ['/agricultural-registries/woah-wahis'],
        links: [
          '/agricultural-authorities/united-states-aphis',
          '/agricultural-registries/ippc-pest-reports',
          '/agricultural-regulations/us-plant-export-phytosanitary',
        ],
      },
      {
        paths: ['/agricultural-registries/usda-organic-integrity'],
        links: [
          '/agricultural-authorities/united-states-aphis',
          '/agricultural-registries/ippc-pest-reports',
          '/agricultural-registries/woah-wahis',
          '/agricultural-regulations/us-plant-export-phytosanitary',
        ],
      },
    ],
  ),
  ...topics(
    'US state agriculture departments',
    'Use the state where the agricultural activity takes place to find the appropriate department.',
    {
      '/agricultural-authorities/united-states-dacf': 'Maine',
      '/agricultural-authorities/united-states-hdoa': 'Hawaii',
      '/agricultural-authorities/united-states-odaff': 'Oklahoma',
      '/agricultural-authorities/united-states-udaf': 'Utah',
      '/agricultural-authorities/united-states-vaafm': 'Vermont',
    },
    [
      {
        paths: [
          '/agricultural-authorities/united-states-dacf',
          '/agricultural-authorities/united-states-vaafm',
        ],
        links: [
          '/agricultural-authorities/united-states-hdoa',
          '/agricultural-authorities/united-states-odaff',
          '/agricultural-authorities/united-states-udaf',
        ],
      },
      {
        paths: ['/agricultural-authorities/united-states-hdoa'],
        links: [
          '/agricultural-authorities/united-states-dacf',
          '/agricultural-authorities/united-states-odaff',
          '/agricultural-authorities/united-states-udaf',
          '/agricultural-authorities/united-states-vaafm',
        ],
      },
      {
        paths: ['/agricultural-authorities/united-states-odaff'],
        links: [
          '/agricultural-authorities/united-states-dacf',
          '/agricultural-authorities/united-states-hdoa',
          '/agricultural-authorities/united-states-udaf',
          '/agricultural-authorities/united-states-vaafm',
        ],
      },
      {
        paths: ['/agricultural-authorities/united-states-udaf'],
        links: [
          '/agricultural-authorities/united-states-dacf',
          '/agricultural-authorities/united-states-hdoa',
          '/agricultural-authorities/united-states-odaff',
          '/agricultural-authorities/united-states-vaafm',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/regions/corn-grain-iowa-illinois-indiana',
      '/compare/regions/winter-wheat-kansas-texas-nebraska',
      '/compare/regions/barley-north-dakota-minnesota',
      '/compare/regions/peanuts-florida-texas',
    ],
    title: 'State and national context',
    note: 'Trace the crop estimates to their reporting agency and compare the wider production region.',
    links: [
      {
        href: '/agricultural-authorities/united-states-nass',
        label: 'USDA NASS',
      },
      {
        href: '/regions/north-america',
        label: 'North American agriculture',
      },
      {
        href: '/agricultural-registries/noaa-ncei-climate-normals',
        label: 'US climate normals',
      },
    ],
  },
  ...topics(
    'Statistical coverage and editions',
    'Compare the publisher, statistical geography and year before joining records.',
    {
      '/agricultural-authorities/united-states-nass':
        'US agricultural statistics',
      '/agricultural-registries/eurostat-agriculture': 'Eurostat agriculture',
      '/agricultural-changes': 'Recent changes',
      '/journal/guides/verified-partial-and-not-yet-indexed':
        'How to read coverage labels',
    },
    [
      {
        paths: ['/agricultural-data'],
        links: [
          '/agricultural-authorities/united-states-nass',
          '/agricultural-registries/eurostat-agriculture',
          '/journal/guides/verified-partial-and-not-yet-indexed',
        ],
      },
      {
        paths: ['/agricultural-registries/eurostat-agriculture'],
        links: [
          '/agricultural-authorities/united-states-nass',
          '/agricultural-changes',
          '/journal/guides/verified-partial-and-not-yet-indexed',
        ],
      },
      {
        paths: ['/agricultural-authorities/united-states-nass'],
        links: [
          '/agricultural-registries/eurostat-agriculture',
          '/agricultural-changes',
          '/journal/guides/verified-partial-and-not-yet-indexed',
        ],
      },
    ],
  ),
  ...topics(
    'European crop protection records',
    'Find the product register for the relevant market and review an example of a separate EU active substance decision.',
    {
      '/agricultural-registries/anses-ephy': 'France · E-Phy',
      '/agricultural-registries/ctgb-toelatingen': 'Netherlands · Ctgb',
      '/agricultural-registries/mapa-registro-fitosanitarios': 'Spain · MAPA',
      '/journal/regulations/bixlozone-approved-in-the-eu':
        'Bixlozone decision in the EU',
    },
    [
      {
        paths: ['/agricultural-registries/anses-ephy'],
        links: ['/journal/regulations/bixlozone-approved-in-the-eu'],
      },
      {
        paths: ['/agricultural-registries/ctgb-toelatingen'],
        links: [
          '/agricultural-registries/anses-ephy',
          '/agricultural-registries/mapa-registro-fitosanitarios',
          '/journal/regulations/bixlozone-approved-in-the-eu',
        ],
      },
      {
        paths: ['/agricultural-registries/mapa-registro-fitosanitarios'],
        links: [
          '/agricultural-registries/anses-ephy',
          '/agricultural-registries/ctgb-toelatingen',
          '/journal/regulations/bixlozone-approved-in-the-eu',
        ],
      },
      {
        paths: ['/agricultural-regulations'],
        links: [
          '/agricultural-registries/anses-ephy',
          '/agricultural-registries/ctgb-toelatingen',
          '/agricultural-registries/mapa-registro-fitosanitarios',
        ],
      },
    ],
  ),
  ...topics(
    'Trace a crop name',
    'Check whether the name identifies a taxon, a germplasm accession or a variety listed for a market.',
    {
      '/agricultural-registries/eu-plant-variety-portal':
        'EU plant variety portal',
      '/agricultural-registries/geves-catalogue-officiel':
        'French variety catalogue',
      '/agricultural-registries/usda-grin-global': 'USDA GRIN',
      '/agricultural-registries/usda-plants': 'USDA PLANTS',
      '/journal/research/a-variety-name-is-not-a-variety-identity':
        'Verifying variety identity',
    },
    [
      {
        paths: ['/agricultural-registries/eu-plant-variety-portal'],
        links: [
          '/agricultural-registries/geves-catalogue-officiel',
          '/agricultural-registries/usda-plants',
          '/journal/research/a-variety-name-is-not-a-variety-identity',
        ],
      },
      {
        paths: ['/agricultural-registries/geves-catalogue-officiel'],
        links: [
          '/agricultural-registries/eu-plant-variety-portal',
          '/agricultural-registries/usda-grin-global',
          '/agricultural-registries/usda-plants',
          '/journal/research/a-variety-name-is-not-a-variety-identity',
        ],
      },
      {
        paths: ['/agricultural-registries/usda-grin-global'],
        links: [
          '/agricultural-registries/eu-plant-variety-portal',
          '/agricultural-registries/geves-catalogue-officiel',
          '/agricultural-registries/usda-plants',
          '/journal/research/a-variety-name-is-not-a-variety-identity',
        ],
      },
      {
        paths: ['/agricultural-registries/usda-plants'],
        links: [
          '/agricultural-registries/eu-plant-variety-portal',
          '/agricultural-registries/geves-catalogue-officiel',
          '/journal/research/a-variety-name-is-not-a-variety-identity',
        ],
      },
      {
        paths: [
          '/compare/cultivars/historic-bread-wheats',
          '/compare/cultivars/malting-and-reference-barleys',
        ],
        links: [
          '/agricultural-registries/eu-plant-variety-portal',
          '/agricultural-registries/geves-catalogue-officiel',
          '/agricultural-registries/usda-grin-global',
          '/agricultural-registries/usda-plants',
          '/journal/research/a-variety-name-is-not-a-variety-identity',
        ],
      },
    ],
  ),
  {
    paths: [
      '/agricultural-authorities/united-states-aphis',
      '/agricultural-authorities/united-states-epa-pesticide-registration',
      '/agricultural-authorities/united-states-nass',
      '/agricultural-support',
    ],
    title: 'US organic records',
    note: 'An operation’s certification can be checked separately from crop statistics and individual product records.',
    links: [
      {
        href: '/agricultural-registries/usda-organic-integrity',
        label: 'USDA Organic Integrity database',
      },
    ],
  },
  ...topics(
    'Production and trade flows',
    'Check the reporting country and partner in the trade matrix before relating exports to regional output.',
    {
      '/agricultural-trade': 'Agricultural trade',
      '/compare/countries/andean-producers': 'Andean suppliers',
      '/datasets/faostat-trade-matrix': 'FAOSTAT trade matrix',
    },
    [
      {
        paths: ['/compare/countries/americas-grain-exporters', '/commodities'],
        links: [
          '/agricultural-trade',
          '/compare/countries/andean-producers',
          '/datasets/faostat-trade-matrix',
        ],
      },
      {
        paths: ['/compare/countries/andean-producers'],
        links: ['/agricultural-trade', '/datasets/faostat-trade-matrix'],
      },
    ],
  ),
  {
    paths: ['/climate-and-water'],
    title: 'Temperature and rainfall regimes',
    note: 'Compare rainfall seasonality and temperature thresholds behind the climate zones.',
    links: [
      {
        href: '/agroecological-zones/koppen-bwk',
        label: 'Cold desert',
      },
      {
        href: '/agroecological-zones/koppen-dfc',
        label: 'Subarctic',
      },
      {
        href: '/agroecological-zones/koppen-dsb',
        label: 'Dry-summer continental',
      },
    ],
  },
  {
    paths: [
      '/compare/breeds/heritage-hen-egg-output',
      '/compare/breeds/laying-chicken-breeds',
    ],
    title: 'From chicken breeds to egg grading',
    note: 'Compare breed purposes before checking how the resulting table eggs are graded.',
    links: [
      {
        href: '/breeds/cornish-chicken',
        label: 'Cornish',
      },
      {
        href: '/breeds/silkie',
        label: 'Silkie',
      },
      {
        href: '/commodity-grades/usda-egg-grades',
        label: 'USDA egg grades',
      },
    ],
  },
  ...topics(
    'Pig breed records',
    'Compare the stated production purpose and carcass traits for each breed.',
    {
      '/breeds/gloucestershire-old-spots': 'Gloucestershire Old Spots',
      '/breeds/mangalica': 'Mangalica',
      '/breeds/tamworth-pig': 'Tamworth',
      '/compare/breeds/meat-pig-breeds': 'Meat pig comparison',
    },
    [
      {
        paths: ['/compare/breeds/pig-gain-and-backfat'],
        links: [
          '/breeds/gloucestershire-old-spots',
          '/breeds/mangalica',
          '/breeds/tamworth-pig',
          '/compare/breeds/meat-pig-breeds',
        ],
      },
      {
        paths: ['/compare/breeds/meat-pig-breeds'],
        links: [
          '/breeds/gloucestershire-old-spots',
          '/breeds/mangalica',
          '/breeds/tamworth-pig',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/breeds/beef-cattle-breeds',
      '/compare/breeds/calf-weaning-sires',
    ],
    title: 'Beef production and co-products',
    note: 'Read the breed background and follow hides into the commodity chain.',
    links: [
      {
        href: '/breeds/highland-cattle',
        label: 'Highland cattle',
      },
      {
        href: '/breeds/wagyu',
        label: 'Wagyu',
      },
      {
        href: '/commodities/cattle-hides',
        label: 'Cattle hides',
      },
    ],
  },
  ...topics(
    'Selecting a sheep comparison',
    'Separate fleece and pelt traits from terminal sire performance.',
    {
      '/breeds/karakul': 'Karakul',
      '/compare/breeds/terminal-sire-sheep': 'Terminal sire sheep',
    },
    [
      {
        paths: [
          '/compare/breeds/longwool-fleece-ranges',
          '/compare/breeds/lamb-sire-carcass-yield',
        ],
        links: ['/breeds/karakul', '/compare/breeds/terminal-sire-sheep'],
      },
      {
        paths: ['/compare/breeds/terminal-sire-sheep'],
        links: ['/breeds/karakul'],
      },
    ],
  ),
  {
    paths: ['/compare/crops/root-and-tuber-staples', '/processing'],
    title: 'Cassava processing streams',
    note: 'Follow starch and peel separately when accounting for harvested roots.',
    links: [
      {
        href: '/commodity-products/cassava-peel',
        label: 'Cassava peel',
      },
      {
        href: '/commodity-products/cassava-starch',
        label: 'Cassava starch',
      },
    ],
  },
  ...topics(
    'From milk yield to separation',
    'Review a goat comparison and the product definitions used when milk is separated.',
    {
      '/commodity-products/cream': 'Cream',
      '/commodity-products/skim-milk': 'Skim milk',
      '/compare/breeds/dairy-goat-breeds': 'Dairy goat breeds',
    },
    [
      {
        paths: [
          '/compare/breeds/lamancha-nigerian-dwarf-milk',
          '/compare/breeds/dairy-cattle-breeds',
        ],
        links: [
          '/commodity-products/cream',
          '/commodity-products/skim-milk',
          '/compare/breeds/dairy-goat-breeds',
        ],
      },
      {
        paths: ['/compare/breeds/dairy-goat-breeds'],
        links: ['/commodity-products/cream', '/commodity-products/skim-milk'],
      },
    ],
  ),
  ...topics(
    'Vegetables by harvested part',
    'Compare bulb, leaf and fruit crops with different harvest and storage requirements.',
    {
      '/compare/crops/allium-crops': 'Alliums',
      '/compare/crops/brassica-vegetables': 'Brassicas',
      '/compare/crops/cucurbit-crops': 'Cucurbits',
      '/compare/crops/leafy-greens': 'Leafy greens',
      '/compare/crops/solanaceous-vegetables': 'Solanaceous vegetables',
    },
    [
      {
        paths: ['/compare/crops/allium-crops'],
        links: [
          '/compare/crops/brassica-vegetables',
          '/compare/crops/cucurbit-crops',
          '/compare/crops/leafy-greens',
          '/compare/crops/solanaceous-vegetables',
        ],
      },
      {
        paths: ['/compare/crops/brassica-vegetables'],
        links: [
          '/compare/crops/allium-crops',
          '/compare/crops/cucurbit-crops',
          '/compare/crops/leafy-greens',
          '/compare/crops/solanaceous-vegetables',
        ],
      },
      {
        paths: ['/compare/crops/cucurbit-crops'],
        links: [
          '/compare/crops/allium-crops',
          '/compare/crops/brassica-vegetables',
          '/compare/crops/leafy-greens',
          '/compare/crops/solanaceous-vegetables',
        ],
      },
      {
        paths: ['/compare/crops/leafy-greens'],
        links: [
          '/compare/crops/allium-crops',
          '/compare/crops/brassica-vegetables',
          '/compare/crops/cucurbit-crops',
          '/compare/crops/solanaceous-vegetables',
        ],
      },
      {
        paths: ['/compare/crops/solanaceous-vegetables'],
        links: [
          '/compare/crops/allium-crops',
          '/compare/crops/brassica-vegetables',
          '/compare/crops/cucurbit-crops',
          '/compare/crops/leafy-greens',
        ],
      },
    ],
  ),
  ...topics(
    'Perennial fruit and nut crops',
    'Compare fruit development, chilling and harvest patterns across orchard systems.',
    {
      '/compare/crops/citrus-fruits': 'Citrus',
      '/compare/crops/pome-fruits': 'Pome fruits',
      '/compare/crops/stone-fruits': 'Stone fruits',
      '/compare/crops/tree-nuts': 'Tree nuts',
    },
    [
      {
        paths: ['/compare/crops/citrus-fruits'],
        links: [
          '/compare/crops/pome-fruits',
          '/compare/crops/stone-fruits',
          '/compare/crops/tree-nuts',
        ],
      },
      {
        paths: ['/compare/crops/pome-fruits'],
        links: [
          '/compare/crops/citrus-fruits',
          '/compare/crops/stone-fruits',
          '/compare/crops/tree-nuts',
        ],
      },
      {
        paths: ['/compare/crops/stone-fruits'],
        links: [
          '/compare/crops/citrus-fruits',
          '/compare/crops/pome-fruits',
          '/compare/crops/tree-nuts',
        ],
      },
      {
        paths: ['/compare/crops/tree-nuts'],
        links: [
          '/compare/crops/citrus-fruits',
          '/compare/crops/pome-fruits',
          '/compare/crops/stone-fruits',
        ],
      },
    ],
  ),
  {
    paths: [
      '/compare/regions/sugarbeets-minnesota-north-dakota-nebraska',
      '/compare/regions/upland-cotton-florida-texas-kansas',
    ],
    title: 'Crops for industrial processing',
    note: 'Compare the harvested raw material and its processing use before interpreting yield.',
    links: [
      {
        href: '/compare/crops/fibre-crops',
        label: 'Fibre crops',
      },
      {
        href: '/compare/crops/sugar-crops',
        label: 'Sugar crops',
      },
      {
        href: '/crop-calendars/upland-cotton',
        label: 'Upland cotton calendar',
      },
    ],
  },
  {
    paths: [
      '/compare/regions/winter-wheat-kansas-texas-nebraska',
      '/compare/regions/barley-north-dakota-minnesota',
      '/compare/regions/oats-iowa-minnesota-south-dakota',
    ],
    title: 'Small grains and seed identity',
    note: 'Use a crop comparison for field conditions and a named reference for variety traits.',
    links: [
      {
        href: '/compare/crops/temperate-cereals',
        label: 'Temperate cereals',
      },
      {
        href: '/compare/cultivars/historic-bread-wheats',
        label: 'Historic bread wheats',
      },
      {
        href: '/compare/cultivars/malting-and-reference-barleys',
        label: 'Malting barleys',
      },
      {
        href: '/cultivars/ogle-oat',
        label: 'Ogle oat',
      },
    ],
  },
  ...topics(
    'Tropical crop seasons',
    'Compare the timing of harvests across tree crops, beverages and spices.',
    {
      '/compare/crops/tropical-spices': 'Tropical spices',
      '/crop-calendars/cardamom': 'Cardamom calendar',
      '/crop-calendars/cashew': 'Cashew calendar',
      '/crop-calendars/coffee': 'Coffee calendar',
    },
    [
      {
        paths: ['/compare/crops/tropical-beverage-crops'],
        links: [
          '/compare/crops/tropical-spices',
          '/crop-calendars/cardamom',
          '/crop-calendars/cashew',
        ],
      },
      {
        paths: ['/compare/crops/tropical-spices'],
        links: [
          '/crop-calendars/cardamom',
          '/crop-calendars/cashew',
          '/crop-calendars/coffee',
        ],
      },
    ],
  ),
  ...topics(
    'Variety choices for processing',
    'Check cultivar identity and product requirements for orchard, vegetable and wine production.',
    {
      '/compare/cultivars/almond-cultivars': 'Almond cultivars',
      '/compare/cultivars/processing-tomatoes': 'Processing tomatoes',
      '/compare/cultivars/red-wine-grapes': 'Red wine grapes',
      '/compare/cultivars/white-wine-grapes': 'White wine grapes',
    },
    [
      {
        paths: [
          '/compare/crops/tree-nuts',
          '/compare/crops/solanaceous-vegetables',
        ],
        links: [
          '/compare/cultivars/almond-cultivars',
          '/compare/cultivars/processing-tomatoes',
          '/compare/cultivars/red-wine-grapes',
          '/compare/cultivars/white-wine-grapes',
        ],
      },
      {
        paths: ['/compare/cultivars/red-wine-grapes'],
        links: [
          '/compare/cultivars/almond-cultivars',
          '/compare/cultivars/processing-tomatoes',
          '/compare/cultivars/white-wine-grapes',
        ],
      },
      {
        paths: ['/compare/cultivars/white-wine-grapes'],
        links: [
          '/compare/cultivars/almond-cultivars',
          '/compare/cultivars/processing-tomatoes',
          '/compare/cultivars/red-wine-grapes',
        ],
      },
      {
        paths: ['/compare/cultivars/almond-cultivars'],
        links: [
          '/compare/cultivars/processing-tomatoes',
          '/compare/cultivars/red-wine-grapes',
          '/compare/cultivars/white-wine-grapes',
        ],
      },
      {
        paths: ['/compare/cultivars/processing-tomatoes'],
        links: [
          '/compare/cultivars/almond-cultivars',
          '/compare/cultivars/red-wine-grapes',
          '/compare/cultivars/white-wine-grapes',
        ],
      },
    ],
  ),
  ...topics(
    'Fertilizer sources by function',
    'Compare nutrient forms, secondary nutrients and amendment materials for the intended purpose.',
    {
      '/compare/fertilizers/calcium-amendments': 'Calcium sources',
      '/compare/fertilizers/compound-npk-vs-straights': 'Compound fertilizers',
      '/compare/fertilizers/nitrogen-fertilizers': 'Nitrogen',
      '/compare/fertilizers/organic-amendments': 'Organic amendments',
      '/compare/fertilizers/potassium-fertilizers': 'Potassium',
      '/compare/fertilizers/sulfur-sources': 'Sulfur',
    },
    [
      {
        paths: ['/compare/fertilizers/calcium-amendments'],
        links: [
          '/compare/fertilizers/compound-npk-vs-straights',
          '/compare/fertilizers/nitrogen-fertilizers',
          '/compare/fertilizers/organic-amendments',
          '/compare/fertilizers/potassium-fertilizers',
          '/compare/fertilizers/sulfur-sources',
        ],
      },
      {
        paths: ['/compare/fertilizers/compound-npk-vs-straights'],
        links: [
          '/compare/fertilizers/calcium-amendments',
          '/compare/fertilizers/nitrogen-fertilizers',
          '/compare/fertilizers/organic-amendments',
          '/compare/fertilizers/potassium-fertilizers',
          '/compare/fertilizers/sulfur-sources',
        ],
      },
      {
        paths: ['/compare/fertilizers/nitrogen-fertilizers'],
        links: [
          '/compare/fertilizers/calcium-amendments',
          '/compare/fertilizers/compound-npk-vs-straights',
          '/compare/fertilizers/organic-amendments',
          '/compare/fertilizers/potassium-fertilizers',
          '/compare/fertilizers/sulfur-sources',
        ],
      },
      {
        paths: ['/compare/fertilizers/organic-amendments'],
        links: [
          '/compare/fertilizers/calcium-amendments',
          '/compare/fertilizers/compound-npk-vs-straights',
          '/compare/fertilizers/nitrogen-fertilizers',
          '/compare/fertilizers/potassium-fertilizers',
          '/compare/fertilizers/sulfur-sources',
        ],
      },
      {
        paths: ['/compare/fertilizers/potassium-fertilizers'],
        links: [
          '/compare/fertilizers/calcium-amendments',
          '/compare/fertilizers/compound-npk-vs-straights',
          '/compare/fertilizers/nitrogen-fertilizers',
          '/compare/fertilizers/organic-amendments',
          '/compare/fertilizers/sulfur-sources',
        ],
      },
      {
        paths: ['/compare/fertilizers/sulfur-sources'],
        links: [
          '/compare/fertilizers/calcium-amendments',
          '/compare/fertilizers/compound-npk-vs-straights',
          '/compare/fertilizers/nitrogen-fertilizers',
          '/compare/fertilizers/organic-amendments',
          '/compare/fertilizers/potassium-fertilizers',
        ],
      },
      {
        paths: ['/compare/fertilizers/phosphorus-fertilizers'],
        links: [
          '/compare/fertilizers/calcium-amendments',
          '/compare/fertilizers/compound-npk-vs-straights',
          '/compare/fertilizers/nitrogen-fertilizers',
          '/compare/fertilizers/organic-amendments',
          '/compare/fertilizers/potassium-fertilizers',
          '/compare/fertilizers/sulfur-sources',
        ],
      },
    ],
  ),
  {
    paths: [
      '/agricultural-registries/mapa-registro-fitosanitarios',
      '/compare/regions/aragon-castilla-leon-barley',
    ],
    title: 'Spanish production geography',
    note: 'Locate the farming region before comparing local crops and national product records.',
    links: [
      {
        href: '/countries/spain/regions',
        label: 'Agricultural regions of Spain',
      },
    ],
  },
  {
    paths: [
      '/compare/crops/temperate-cereals',
      '/compare/crops/warm-season-cereals',
    ],
    title: 'Alternative grain calendars',
    note: 'Check the timing of two pseudocereals grown for grain.',
    links: [
      {
        href: '/crop-calendars/buckwheat',
        label: 'Buckwheat',
      },
      {
        href: '/crop-calendars/quinoa',
        label: 'Quinoa',
      },
    ],
  },
  {
    paths: [
      '/compare/crops/root-and-tuber-staples',
      '/compare/crops/pome-fruits',
    ],
    title: 'Defects at intake',
    note: 'Review visible changes in potato tubers and internal disorders in apples separately.',
    links: [
      {
        href: '/post-harvest-defects/greening',
        label: 'Potato greening',
      },
      {
        href: '/post-harvest-defects/water-core',
        label: 'Apple watercore',
      },
    ],
  },
  {
    paths: [
      '/compare/crops/citrus-fruits',
      '/compare/crops/stone-fruits',
      '/compare/cultivars/processing-tomatoes',
      '/compare/cultivars/white-wine-grapes',
    ],
    title: 'Fruit quality measurements',
    note: 'Compare instruments for colour, firmness and soluble solids at receiving.',
    links: [
      {
        href: '/quality-measurements/colorimeter',
        label: 'Colour measurement',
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
      '/compare/regions/spring-wheat-dakotas-minnesota',
      '/compare/regions/oats-iowa-minnesota-south-dakota',
      '/compare/regions/oil-sunflower-north-south-dakota',
      '/compare/regions/peanuts-florida-texas',
    ],
    title: 'Grain and seed handling',
    note: 'Match the measurement to the grain or seed lot and confirm the units for storage and blending.',
    links: [
      {
        href: '/quality-measurements/water-activity-meter',
        label: 'Water activity',
      },
      {
        href: '/tools/bulk-density-calculator',
        label: 'Bulk density calculator',
      },
      {
        href: '/tools/commodity-blending-calculator',
        label: 'Commodity blending calculator',
      },
    ],
  },
  {
    paths: [
      '/compare/regions/winter-wheat-kansas-texas-nebraska',
      '/compare/regions/spring-wheat-dakotas-minnesota',
    ],
    title: 'Wheat quality',
    note: 'Check the grain sample for sprout damage and enzyme activity before specifying a milling lot.',
    links: [
      {
        href: '/quality-measurements/falling-number-test',
        label: 'Falling number test',
      },
    ],
  },
  {
    paths: [
      '/compare/crops/tropical-beverage-crops',
      '/compare/countries/asia-rice-economies',
    ],
    title: 'Water and growing seasons',
    note: 'Compare year-round rainfall with a summer growing season and a pronounced dry winter.',
    links: [
      {
        href: '/agroecological-zones/koppen-af',
        label: 'Tropical rainforest climate',
      },
      {
        href: '/agroecological-zones/koppen-dwa',
        label: 'Continental climate with dry winters',
      },
    ],
  },
  {
    paths: [
      '/compare/countries/north-america-producers',
      '/agricultural-registries/noaa-ncei-climate-normals',
    ],
    title: 'Northern limits on cultivation',
    note: 'Compare the temperature limits for a short growing season with local climate normals.',
    links: [
      {
        href: '/agroecological-zones/koppen-dfc',
        label: 'Subarctic climate',
      },
      {
        href: '/agroecological-zones/koppen-et',
        label: 'Tundra climate',
      },
    ],
  },
];
