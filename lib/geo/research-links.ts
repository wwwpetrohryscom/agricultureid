import { concentrationTopics } from './concentration-topics';
import { diversificationTopics } from './diversification-topics';
import { resilienceTopics } from './resilience-topics';
import { gapTopics } from './gap-topics';
import { supplyTopics } from './supply-topics';
import { availabilityTopics } from './availability-topics';
import { matrixTopics } from './matrix-topics';
import { seasonTopics } from './season-topics';
import { calendarTopics } from './calendar-topics';
import { additionalTopics } from './additional-topics';
import { relatedTopics } from './related-topics';
export const researchGroups = [
  ...relatedTopics,
  ...additionalTopics,
  ...calendarTopics,
  ...seasonTopics,
  ...matrixTopics,
  ...availabilityTopics,
  ...supplyTopics,
  ...gapTopics,
  ...resilienceTopics,
  ...diversificationTopics,
  ...concentrationTopics,
  {
    paths: [
      '/countries/australia/regions',
      '/agricultural-authorities/australia-nsw-dpird',
      '/agricultural-authorities/australia-sa-pirsa',
      '/agricultural-authorities/australia-tas-nre',
      '/agricultural-authorities/australia-wa-dpird',
    ],
    title: 'Australian state agriculture offices',
    note: 'Find the agricultural authority for another state and check the coverage of its local records.',
    links: [
      {
        href: '/agricultural-authorities/australia-nsw-dpird',
        label: 'New South Wales',
      },
      {
        href: '/agricultural-authorities/australia-sa-pirsa',
        label: 'South Australia',
      },
      {
        href: '/agricultural-authorities/australia-tas-nre',
        label: 'Tasmania',
      },
      {
        href: '/agricultural-authorities/australia-wa-dpird',
        label: 'Western Australia',
      },
    ],
  },
  {
    paths: [
      '/countries/canada/regions',
      '/agricultural-authorities/canada-ab-agi',
      '/agricultural-authorities/canada-bc-agf',
      '/agricultural-authorities/canada-fal',
      '/agricultural-authorities/canada-omafa',
      '/agricultural-authorities/canada-qc-mapaq',
    ],
    title: 'Canadian provincial agriculture offices',
    note: 'Find the agricultural authority for another province and check the coverage of its local records.',
    links: [
      {
        href: '/agricultural-authorities/canada-ab-agi',
        label: 'Alberta',
      },
      {
        href: '/agricultural-authorities/canada-bc-agf',
        label: 'British Columbia',
      },
      {
        href: '/agricultural-authorities/canada-fal',
        label: 'Newfoundland and Labrador',
      },
      {
        href: '/agricultural-authorities/canada-omafa',
        label: 'Ontario',
      },
      {
        href: '/agricultural-authorities/canada-qc-mapaq',
        label: 'Quebec',
      },
    ],
  },
  {
    paths: [
      '/countries/united-states/regions',
      '/agricultural-authorities/united-states-canada-cdfa',
      '/agricultural-authorities/united-states-fl-fdacs',
      '/agricultural-authorities/united-states-ia-idals',
      '/agricultural-authorities/united-states-sd-danr',
      '/agricultural-authorities/united-states-wi-datcp',
    ],
    title: 'US state agriculture offices',
    note: 'Find the agricultural authority for another state and check the coverage of its local records.',
    links: [
      {
        href: '/agricultural-authorities/united-states-canada-cdfa',
        label: 'California',
      },
      {
        href: '/agricultural-authorities/united-states-fl-fdacs',
        label: 'Florida',
      },
      {
        href: '/agricultural-authorities/united-states-ia-idals',
        label: 'Iowa',
      },
      {
        href: '/agricultural-authorities/united-states-sd-danr',
        label: 'South Dakota',
      },
      {
        href: '/agricultural-authorities/united-states-wi-datcp',
        label: 'Wisconsin',
      },
    ],
  },
  {
    paths: ['/agricultural-inputs'],
    title: 'Where to check a product decision',
    note: 'Start with the intended market and confirm the current decision against the official record.',
    links: [
      {
        href: '/agricultural-authorities/united-kingdom-defra',
        label: 'UK environment and farming department',
      },
      {
        href: '/agricultural-authorities/united-states-epa-pesticide-registration',
        label: 'US Environmental Protection Agency',
      },
      {
        href: '/agricultural-regulations/uk-pesticide-authorisation-check',
        label: 'UK product check',
      },
      {
        href: '/agricultural-regulations/us-pesticide-registration-check',
        label: 'US registration check',
      },
    ],
  },
  {
    paths: [
      '/agricultural-support',
      '/agricultural-registries/usdm-drought-monitor',
    ],
    title: 'US risk and farm income records',
    note: 'Choose the agency that publishes the data or administers the programme you are researching.',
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
    ],
  },
  {
    paths: [
      '/compare/regions/california-wisconsin-corn-silage',
      '/agricultural-authorities/united-states-ers',
    ],
    title: 'US production risk',
    note: 'Compare the scope of these programmes with the crop, use and county in question. Check current terms with the agency.',
    links: [
      {
        href: '/agricultural-support/us-fsa-arc-plc',
        label: 'ARC and PLC',
      },
      {
        href: '/agricultural-support/us-rma-federal-crop-insurance',
        label: 'Federal crop insurance',
      },
      {
        href: '/agricultural-registries/usdm-drought-monitor',
        label: 'US Drought Monitor',
      },
    ],
  },
  {
    paths: ['/agricultural-markets'],
    title: 'Trade and changes in coverage',
    note: 'Trace a price or volume series back to its trading context and check for revisions.',
    links: [
      {
        href: '/agricultural-trade',
        label: 'Agricultural trade records',
      },
      {
        href: '/agricultural-changes',
        label: 'Agricultural changes',
      },
      {
        href: '/methodology/data',
        label: 'Data methodology',
      },
    ],
  },
  {
    paths: [
      '/agricultural-registries/ippc-pest-reports',
      '/agricultural-authorities/united-states-aphis',
      '/agricultural-regulations',
    ],
    title: 'Shipment documentation',
    note: 'Identify the responsible system for a shipment before looking for a certificate or official decision.',
    links: [
      {
        href: '/agricultural-registries/eu-traces-nt',
        label: 'EU TRACES NT',
      },
      {
        href: '/agricultural-registries/usda-aphis-pcit',
        label: 'US APHIS PCIT',
      },
    ],
  },
  {
    paths: [
      '/agricultural-registries/anses-ephy',
      '/agricultural-registries/geves-catalogue-officiel',
    ],
    title: 'Separate plant material and product records',
    note: 'Choose the relevant decision for a variety or a plant protection product.',
    links: [
      {
        href: '/agricultural-regulations/eu-pesticide-authorisation',
        label: 'EU pesticide authorisation',
      },
      {
        href: '/agricultural-regulations/eu-plant-variety-marketing',
        label: 'EU variety marketing',
      },
    ],
  },
  {
    paths: ['/climate'],
    title: 'Compare seasonal constraints',
    note: 'Read the temperature and moisture patterns behind contrasting climate classes before comparing growing seasons.',
    links: [
      {
        href: '/agroecological-zones/koppen-af',
        label: 'Af · Tropical rainforest',
      },
      {
        href: '/agroecological-zones/koppen-bwk',
        label: 'BWk · Cold desert',
      },
      {
        href: '/agroecological-zones/koppen-dwa',
        label: 'Dwa · Dry winter and hot summer',
      },
      {
        href: '/agroecological-zones/koppen-et',
        label: 'ET · Tundra',
      },
    ],
  },
  {
    paths: ['/processing', '/commodities'],
    title: 'Products after primary processing',
    note: 'Follow the output of crushing, separation, starch extraction or wool cleaning.',
    links: [
      {
        href: '/commodity-products/cotton-linters',
        label: 'Cotton linters',
      },
      {
        href: '/commodity-products/cottonseed-oil',
        label: 'Cottonseed oil',
      },
      {
        href: '/commodity-products/linseed-oil',
        label: 'Linseed oil',
      },
      {
        href: '/commodity-products/potato-starch',
        label: 'Potato starch',
      },
      {
        href: '/commodity-products/scoured-wool',
        label: 'Scoured wool',
      },
    ],
  },
  {
    paths: ['/breeds', '/livestock'],
    title: 'Compare breeds by production role',
    note: 'Start with the intended work or product and compare breeds within that use.',
    links: [
      {
        href: '/compare/breeds/draught-horse-breeds',
        label: 'Draught horses',
      },
      {
        href: '/compare/breeds/laying-chicken-breeds',
        label: 'Laying hens',
      },
      {
        href: '/compare/breeds/light-horse-breeds',
        label: 'Light horses',
      },
      {
        href: '/compare/breeds/wool-sheep-breeds',
        label: 'Wool sheep',
      },
      {
        href: '/compare/breeds/zebu-cattle-breeds',
        label: 'Zebu cattle',
      },
    ],
  },
  {
    paths: ['/agricultural-data'],
    title: 'Compare agricultural regions',
    note: 'Use country indicators for a wider view before turning to individual crop statistics.',
    links: [
      {
        href: '/compare/countries/andean-producers',
        label: 'Andean producers',
      },
      {
        href: '/compare/countries/north-america-producers',
        label: 'North America',
      },
      {
        href: '/compare/countries/oceania-producers',
        label: 'Australia and New Zealand',
      },
      {
        href: '/regions/south-asia',
        label: 'South Asian agriculture',
      },
    ],
  },
  {
    paths: ['/crops'],
    title: 'From crop choice to timing',
    note: 'Compare related crops or open a separate calendar to check the timing of a selected crop.',
    links: [
      {
        href: '/compare/crops/allium-crops',
        label: 'Onion, garlic and leek',
      },
      {
        href: '/compare/crops/pome-fruits',
        label: 'Apple and pear',
      },
      {
        href: '/crop-calendars/buckwheat',
        label: 'Buckwheat calendar',
      },
    ],
  },
  {
    paths: ['/cultivars'],
    title: 'Compare named crop material',
    note: 'Check the reference variety or line before interpreting field and quality records.',
    links: [
      {
        href: '/compare/cultivars/almond-cultivars',
        label: 'Almond varieties',
      },
      {
        href: '/compare/cultivars/durum-wheats',
        label: 'Durum wheats',
      },
      {
        href: '/compare/cultivars/public-maize-inbreds',
        label: 'Public maize inbreds',
      },
      {
        href: '/compare/cultivars/reference-soybeans',
        label: 'Reference soybeans',
      },
      {
        href: '/compare/cultivars/white-wine-grapes',
        label: 'White wine grapes',
      },
    ],
  },
  {
    paths: ['/compare/crops/temperate-cereals'],
    title: 'From a cereal species to a variety',
    note: 'Explore a named oat variety and check the seed measurements used to plan a field trial.',
    links: [
      { href: '/cultivars/ogle-oat', label: 'Ogle oat' },
      {
        href: '/quality-measurements/germination-test',
        label: 'Germination test',
      },
      {
        href: '/quality-measurements/thousand-kernel-weight-count',
        label: 'Thousand-kernel weight',
      },
    ],
  },
  {
    paths: ['/fertilizers'],
    title: 'Compare fertilizer sources',
    note: 'Review nutrient content and product composition for a single nutrient or a combination.',
    links: [
      {
        href: '/compare/fertilizers/calcium-amendments',
        label: 'Calcium amendments',
      },
      {
        href: '/compare/fertilizers/compound-npk-vs-straights',
        label: 'Compound and straight fertilizers',
      },
      {
        href: '/compare/fertilizers/potassium-fertilizers',
        label: 'Potassium sources',
      },
    ],
  },
  {
    paths: ['/compare/regions/france-lublin-common-wheat-spelt'],
    title: 'Territories and crop definitions',
    note: 'Locate Lublin in the Polish directory and review how the statistics are assembled.',
    links: [
      {
        href: '/countries/poland/regions',
        label: 'Polish regional profiles',
      },
      {
        href: '/methodology/data',
        label: 'Data methodology',
      },
    ],
  },
  {
    paths: [
      '/compare/regions/australian-barley-yield-and-area',
      '/compare/regions/germany-regional-barley-yields',
      '/compare/regions/aragon-castilla-leon-barley',
    ],
    title: 'Check the grain sample',
    note: 'For seed and malting assessments, obtain measurements from the lot being considered.',
    links: [
      {
        href: '/quality-measurements/germination-test',
        label: 'Germination test',
      },
      {
        href: '/quality-measurements/thousand-kernel-weight-count',
        label: 'Thousand-kernel weight',
      },
    ],
  },
  {
    paths: [
      '/compare/crops/pome-fruits',
      '/compare/cultivars/white-wine-grapes',
    ],
    title: 'Sampling and packaging',
    note: 'Review the measurement for acidity in fruit or juice when relevant. Use the actual lot weight for a packaging estimate.',
    links: [
      {
        href: '/quality-measurements/titratable-acidity-titration',
        label: 'Titratable acidity',
      },
      {
        href: '/tools/packaging-quantity-estimator',
        label: 'Packaging quantities',
      },
    ],
  },
  {
    paths: [
      '/compare/regions/france-grain-maize-yields',
      '/compare/regions/parana-rio-grande-do-sul-maize',
      '/compare/regions/karnataka-maharashtra-maize',
    ],
    title: 'From regional fields to a plot trial',
    note: 'Select the experimental material, then calculate planting density using the spacing in your trial.',
    links: [
      {
        href: '/compare/cultivars/public-maize-inbreds',
        label: 'Maize inbred lines',
      },
      {
        href: '/tools/plant-density-calculator',
        label: 'Plant density calculator',
      },
    ],
  },
  {
    paths: ['/compare/regions/brazil-soybean-yields-and-maize-area'],
    title: 'Soybean research material',
    note: 'Check the reference lines before comparing plant counts between trials.',
    links: [
      {
        href: '/compare/cultivars/reference-soybeans',
        label: 'Soybean varieties',
      },
      {
        href: '/tools/plant-density-calculator',
        label: 'Plant density calculator',
      },
    ],
  },
  {
    paths: ['/compare/regions/italian-durum-wheat-specialization'],
    title: 'Durum wheat quality',
    note: 'Check the variety and seed mass before interpreting the regional tonnage.',
    links: [
      {
        href: '/compare/cultivars/durum-wheats',
        label: 'Durum wheat varieties',
      },
      {
        href: '/quality-measurements/thousand-kernel-weight-count',
        label: 'Thousand-kernel weight',
      },
    ],
  },
  {
    paths: ['/compare/regions/madhya-pradesh-punjab-rice'],
    title: 'Compare across scales',
    note: 'Put state-level rice observations in their regional context and check the data definitions.',
    links: [
      {
        href: '/regions/south-asia',
        label: 'South Asian countries',
      },
      {
        href: '/methodology/data',
        label: 'Data methodology',
      },
    ],
  },
  {
    paths: ['/compare/regions/canada-silage-corn-and-hay'],
    title: 'From province to continent',
    note: 'Compare national indicators and check which authority covers local agricultural services.',
    links: [
      {
        href: '/compare/countries/north-america-producers',
        label: 'North American indicators',
      },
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
        label: 'Quebec',
      },
    ],
  },
  {
    paths: ['/compare/regions/australian-barley-yield-and-area'],
    title: 'Australian agriculture',
    note: 'Explore country-level agricultural indicators and state authorities for two of the regions in this study.',
    links: [
      {
        href: '/compare/countries/oceania-producers',
        label: 'Oceania indicators',
      },
      {
        href: '/agricultural-authorities/australia-sa-pirsa',
        label: 'South Australia',
      },
      {
        href: '/agricultural-authorities/australia-tas-nre',
        label: 'Tasmania',
      },
    ],
  },
  {
    paths: ['/compare/regions/california-wisconsin-corn-silage'],
    title: 'Agricultural offices for the silage comparison',
    note: 'Check the office in each state for local services and official notices.',
    links: [
      {
        href: '/agricultural-authorities/united-states-canada-cdfa',
        label: 'California',
      },
      {
        href: '/agricultural-authorities/united-states-wi-datcp',
        label: 'Wisconsin',
      },
    ],
  },
  {
    paths: [
      '/agricultural-data',
      '/agricultural-registries/eurostat-agriculture',
    ],
    title: 'Follow the editorial process',
    note: 'See how AgricultureID checks source material and separates analysis from official records.',
    links: [
      {
        href: '/journal/agricultureid/how-agricultureid-verifies-agricultural-data',
        label: 'How we verify agricultural data',
      },
      {
        href: '/journal/agricultureid/welcome-to-agricultureid-journal',
        label: 'About the Journal',
      },
    ],
  },
  {
    paths: [
      '/agricultural-authorities/canada-cfia',
      '/agricultural-authorities/canada-fal',
    ],
    title: 'Canadian agriculture offices',
    note: 'Check whether the question concerns a federal inspection or a provincial service in Newfoundland and Labrador.',
    links: [
      {
        href: '/agricultural-authorities/canada-cfia',
        label: 'Canadian Food Inspection Agency',
      },
      {
        href: '/agricultural-authorities/canada-fal',
        label: 'Newfoundland and Labrador',
      },
    ],
  },
  {
    paths: [
      '/agricultural-authorities/united-states-agi',
      '/agricultural-authorities/united-states-ldaf',
      '/agricultural-authorities/united-states-mdac',
      '/agricultural-authorities/united-states-ncdas',
    ],
    title: 'Agriculture offices in the southern US',
    note: 'When the farm and buyer are in different states, check each office’s remit and official contact details.',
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
      '/agricultural-authorities/united-states-dacf',
      '/agricultural-authorities/united-states-vaafm',
    ],
    title: 'Agriculture offices in northern New England',
    note: 'Identify the state responsible for the farm or product record before following a local procedure.',
    links: [
      {
        href: '/agricultural-authorities/united-states-dacf',
        label: 'Maine',
      },
      {
        href: '/agricultural-authorities/united-states-vaafm',
        label: 'Vermont',
      },
    ],
  },
  {
    paths: [
      '/agricultural-authorities/united-states-hdoa',
      '/agricultural-authorities/united-states-odaff',
      '/agricultural-authorities/united-states-udaf',
    ],
    title: 'US state agriculture contacts',
    note: 'Check the office in the state concerned. For a federal comparison, start with the agricultural census.',
    links: [
      {
        href: '/agricultural-registries/usda-ag-census',
        label: 'US Census of Agriculture',
      },
      {
        href: '/agricultural-registries/usda-ers-data-products',
        label: 'USDA economic datasets',
      },
    ],
  },
  {
    paths: ['/countries/united-states/regions'],
    title: 'More state offices',
    note: 'Find the state contact even when a detailed regional crop profile is unavailable.',
    links: [
      {
        href: '/agricultural-authorities/united-states-agi',
        label: 'Alabama',
      },
      {
        href: '/agricultural-authorities/united-states-dacf',
        label: 'Maine',
      },
      {
        href: '/agricultural-authorities/united-states-hdoa',
        label: 'Hawaiʻi',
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
        href: '/agricultural-authorities/united-states-odaff',
        label: 'Oklahoma',
      },
      {
        href: '/agricultural-authorities/united-states-udaf',
        label: 'Utah',
      },
      {
        href: '/agricultural-authorities/united-states-vaafm',
        label: 'Vermont',
      },
    ],
  },
  {
    paths: ['/agricultural-registries/usda-ag-census'],
    title: 'State offices beyond the census',
    note: 'For local questions about operations represented in the census, check the relevant state directory.',
    links: [
      {
        href: '/agricultural-authorities/united-states-hdoa',
        label: 'Hawaiʻi',
      },
      {
        href: '/agricultural-authorities/united-states-odaff',
        label: 'Oklahoma',
      },
      {
        href: '/agricultural-authorities/united-states-udaf',
        label: 'Utah',
      },
    ],
  },
  {
    paths: [
      '/compare/regions/alberta-saskatchewan-wheat',
      '/countries/canada/regions',
    ],
    title: 'Canadian agricultural records',
    note: 'Use the national inspection directory for federal records and the regional overview for wider context.',
    links: [
      {
        href: '/agricultural-authorities/canada-cfia',
        label: 'Canadian Food Inspection Agency',
      },
      {
        href: '/regions/north-america',
        label: 'North America',
      },
    ],
  },
  {
    paths: ['/compare/regions/new-south-wales-western-australia-wheat'],
    title: 'Compare national indicators',
    note: 'Move from wheat sold within Australia to national agricultural indicators.',
    links: [
      {
        href: '/compare/countries/oceania-producers',
        label: 'Australia and New Zealand',
      },
      {
        href: '/agricultural-data/agricultural-land-area',
        label: 'Agricultural land by country',
      },
    ],
  },
  {
    paths: ['/compare/regions/gujarat-uttar-pradesh-sugarcane'],
    title: 'From cane fields to land use',
    note: 'Compare total agricultural land and the wider South Asian region before interpreting one crop’s footprint.',
    links: [
      {
        href: '/regions/south-asia',
        label: 'South Asia',
      },
      {
        href: '/agricultural-data/agricultural-land-area',
        label: 'Agricultural land by country',
      },
    ],
  },
  {
    paths: ['/compare/regions/greater-poland-mazovia-cereals'],
    title: 'Beyond cereals in Poland',
    note: 'An orchard comparison addresses a different use of land. Check the scope of each national series separately.',
    links: [
      {
        href: '/compare/crops/pome-fruits',
        label: 'Apple and pear',
      },
      {
        href: '/agricultural-data/agricultural-land-area',
        label: 'Agricultural land by country',
      },
    ],
  },
  {
    paths: ['/compare/regions/italy-spain-regional-cereals'],
    title: 'From regional totals to a single crop',
    note: 'Compare durum cultivars separately from the mixed cereal harvest.',
    links: [
      {
        href: '/compare/cultivars/durum-wheats',
        label: 'Durum wheat varieties',
      },
    ],
  },
  {
    paths: [
      '/compare/regions/bretagne-occitanie-cereals',
      '/compare/regions/baden-wurttemberg-schleswig-holstein-cereals',
    ],
    title: 'Farm support in the EU',
    note: 'Use the programme descriptions to distinguish support for income from rural development measures.',
    links: [
      {
        href: '/agricultural-support/eu-cap-income-support',
        label: 'CAP income support',
      },
      {
        href: '/agricultural-support/eu-cap-rural-development',
        label: 'CAP rural development',
      },
    ],
  },
  {
    paths: ['/compare/crops/major-oilseeds'],
    title: 'From seed to oil',
    note: 'Follow a processed product through crushing and its end uses.',
    links: [
      {
        href: '/commodity-products/linseed-oil',
        label: 'Linseed oil',
      },
    ],
  },
  {
    paths: ['/climate-and-water'],
    title: 'Contrasting climate zones',
    note: 'Check how seasonal temperature and rainfall distinguish three climates before applying a broad zone to a farm.',
    links: [
      {
        href: '/agroecological-zones/koppen-af',
        label: 'Af · Tropical rainforest',
      },
      {
        href: '/agroecological-zones/koppen-dwa',
        label: 'Dwa · Dry-winter continental',
      },
      {
        href: '/agroecological-zones/koppen-et',
        label: 'ET · Tundra',
      },
    ],
  },
  {
    paths: [
      '/agricultural-inputs',
      '/agricultural-registries/anses-ephy',
      '/agricultural-registries/ctgb-toelatingen',
      '/agricultural-registries/mapa-registro-fitosanitarios',
    ],
    title: 'EU substance decisions',
    note: 'Look up the substance separately from the product record in each country.',
    links: [
      {
        href: '/agricultural-inputs/active-substances/european-union',
        label: 'EU decisions, page 1',
      },
      {
        href: '/agricultural-inputs/active-substances/european-union-p2',
        label: 'EU decisions, page 2',
      },
    ],
  },
  {
    paths: [
      '/agricultural-registries/eu-pesticides-database',
      '/agricultural-registries/anses-ephy',
    ],
    title: 'National product searches',
    note: 'Choose the jurisdiction in which the product record was issued.',
    links: [
      {
        href: '/agricultural-registries/ctgb-toelatingen',
        label: 'Dutch Ctgb',
      },
      {
        href: '/agricultural-registries/mapa-registro-fitosanitarios',
        label: 'Spanish MAPA',
      },
    ],
  },
  {
    paths: ['/countries/australia/regions'],
    title: 'Australia product records',
    note: 'Browse the national register by category. Check the current local label and crop restrictions for any specific use.',
    links: [
      {
        href: '/agricultural-inputs/products/australia-fertilising-materials',
        label: 'Fertilising materials and adjuvants',
      },
      {
        href: '/agricultural-inputs/products/australia-other',
        label: 'Other Australian products',
      },
    ],
  },
  {
    paths: ['/countries/canada/regions'],
    title: 'Canada product records',
    note: 'Browse the national register by category. Check the current local label and crop restrictions for any specific use.',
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
        label: 'Other Canadian products',
      },
    ],
  },
  {
    paths: ['/countries/france/regions'],
    title: 'France product records',
    note: 'Browse the national register by category. Check the current local label and crop restrictions for any specific use.',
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
        label: 'Other French products',
      },
    ],
  },
  {
    paths: ['/agricultural-registries/usda-nass-quickstats'],
    title: 'Other US data sources',
    note: 'Distinguish a census count from an economic series or a climate baseline.',
    links: [
      {
        href: '/agricultural-registries/usda-ag-census',
        label: 'US Census of Agriculture',
      },
      {
        href: '/agricultural-registries/usda-ers-data-products',
        label: 'USDA economic datasets',
      },
      {
        href: '/agricultural-registries/noaa-ncei-climate-normals',
        label: 'US climate normals',
      },
    ],
  },
  {
    paths: [
      '/agricultural-registries/noaa-ncei-climate-normals',
      '/agricultural-registries/usdm-drought-monitor',
    ],
    title: 'US drought and climate records',
    note: 'Compare the reference climate with the dated drought assessment for the same place.',
    links: [
      {
        href: '/agricultural-registries/noaa-ncei-climate-normals',
        label: 'US climate normals',
      },
      {
        href: '/agricultural-registries/usdm-drought-monitor',
        label: 'US Drought Monitor',
      },
    ],
  },
  {
    paths: [
      '/agricultural-registries/usda-plants',
      '/agricultural-registries/eu-plant-variety-portal',
    ],
    title: 'Find plant material',
    note: 'Use a germplasm record to investigate an accession or its origin.',
    links: [
      {
        href: '/agricultural-registries/usda-grin-global',
        label: 'GRIN germplasm records',
      },
    ],
  },
  {
    paths: [
      '/agricultural-registries/usda-aphis-pcit',
      '/agricultural-registries/eu-traces-nt',
    ],
    title: 'Organic operator lookup',
    note: 'Check US organic operations separately from individual shipment documents.',
    links: [
      {
        href: '/agricultural-registries/usda-organic-integrity',
        label: 'US organic operations',
      },
    ],
  },
  {
    paths: [
      '/agricultural-support/us-fsa-arc-plc',
      '/agricultural-support/us-rma-federal-crop-insurance',
    ],
    title: 'US farm risk programmes',
    note: 'Read how commodity programmes and crop insurance define their scope.',
    links: [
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
      '/agricultural-support/us-nrcs-acep',
      '/agricultural-support/us-nrcs-csp',
      '/agricultural-support/us-nrcs-eqip',
      '/agricultural-support/us-nrcs-rcpp',
    ],
    title: 'US conservation programmes',
    note: 'Compare stewardship, project support, easements and partnerships. Check the current agency criteria for the specific location.',
    links: [
      {
        href: '/agricultural-support/us-nrcs-acep',
        label: 'Conservation easements',
      },
      {
        href: '/agricultural-support/us-nrcs-csp',
        label: 'Conservation stewardship',
      },
      {
        href: '/agricultural-support/us-nrcs-eqip',
        label: 'Environmental quality incentives',
      },
      {
        href: '/agricultural-support/us-nrcs-rcpp',
        label: 'Regional partnerships',
      },
    ],
  },
  {
    paths: [
      '/agricultural-registries/eurostat-agriculture',
      '/agricultural-registries/faostat',
      '/agricultural-registries/usda-ers-data-products',
    ],
    title: 'Reconciling two releases',
    note: 'Keep the reference period, definitions and publication date together when sources disagree.',
    links: [
      {
        href: '/journal/agricultureid/how-agricultureid-handles-conflicting-official-sources',
        label: 'How we handle conflicting sources',
      },
    ],
  },
];
export function researchFor(path: string) {
  return researchGroups
    .filter((g) => g.paths.includes(path))
    .map((g) => ({ ...g, links: g.links.filter((l) => l.href !== path) }));
}
