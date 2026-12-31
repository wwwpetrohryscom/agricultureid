import { PRIMARY_NAV } from './site';

export type Destination = { href: string; label: string };
export const quickPaths: Destination[] = [
  { href: '/crops', label: 'Crops' },
  { href: '/fertilizers', label: 'Fertilizers' },
  { href: '/crop-calendars', label: 'Calendars' },
  { href: '/countries', label: 'Countries' },
  { href: '/compare', label: 'Compare' },
  { href: '/tools', label: 'Calculators' },
  { href: '/journal', label: 'Journal' },
];

const extra: Destination[] = [
  { href: '/feed-crops', label: 'Feed crops & livestock' },
  { href: '/countries', label: 'Countries & regions' },
  { href: '/datasets', label: 'Datasets' },
  { href: '/methodology', label: 'Methodology' },
  { href: '/editorial-policy', label: 'Editorial policy' },
  { href: '/journal#archive', label: 'Article archive' },
  { href: '/journal#harvest-series', label: 'Harvest series' },
  { href: '/journal/search', label: 'Search the Journal' },
  { href: '/crop-calendars#calendar-tools', label: 'Calendar tools' },
  { href: '/compare#season-directory', label: 'Seasonal comparisons' },
  { href: '/compare#regional-directory', label: 'Regional yields' },
];
const byPath = new Map<string, Destination>(
  [...PRIMARY_NAV, ...extra].map(({ href, label }) => [href, { href, label }]),
);
function topic(id: string, title: string, paths: string[]) {
  const links = paths.map((path) => {
    const link = byPath.get('/' + path);
    if (!link) throw new Error('Unknown directory entry ' + path);
    return link;
  });
  return { id, title, links };
}
// Each active subject has one home. Shortcuts can link directly to a task.
export const topicGroups = [
  topic('plants', 'Crops & plant health', [
    'crops',
    'cultivars',
    'plant-diseases',
    'pests',
    'plant-nutrition',
    'fertilizers',
    'variety-registration',
  ]),
  topic('production', 'Livestock & farming', [
    'livestock',
    'feed-crops',
    'breeds',
    'farm-systems',
    'machinery',
    'agricultural-inputs',
    'farm-economics',
    'extension-resources',
  ]),
  topic('land', 'Soil, water & climate', [
    'soils',
    'soil-health',
    'soil-surveys',
    'irrigation',
    'climate',
    'climate-and-water',
    'agroecological-zones',
  ]),
  topic('planning', 'Calendars & tools', [
    'crop-calendars',
    'crop-calendars#calendar-tools',
    'tools',
    'compare',
    'compare#season-directory',
    'compare#regional-directory',
  ]),
  topic('places', 'Countries & data', [
    'countries',
    'agricultural-data',
    'agricultural-markets',
    'datasets',
    'coverage',
    'data-health',
  ]),
  topic('handling', 'Harvest & quality', [
    'post-harvest',
    'processing',
    'post-harvest-defects',
    'quality-attributes',
    'quality-measurements',
    'commodity-grades',
  ]),
  topic('markets', 'Markets & trade', [
    'commodities',
    'commodity-products',
    'agricultural-trade',
    'trade',
    'logistics',
    'market-terms',
    'supply-chain-risks',
  ]),
  topic('policy', 'Rules & public services', [
    'agricultural-authorities',
    'agricultural-registries',
    'agricultural-regulations',
    'agricultural-support',
    'agricultural-biosecurity',
    'agricultural-changes',
    'standards',
  ]),
  topic('reading', 'Journal & reference', [
    'journal',
    'journal#archive',
    'journal#harvest-series',
    'journal/search',
    'glossary',
    'sources',
    'methodology',
    'editorial-policy',
  ]),
];

export const calendarTools = [
  {
    name: 'Find harvests',
    items: [
      {
        path: '/harvest-calendar-explorer',
        label: 'Browse by country and month',
        title: 'Harvest Calendar Explorer',
      },
      {
        path: '/global-harvest-availability-explorer',
        label: 'Find a crop on specific dates',
        title: 'Global Harvest Availability Explorer',
      },
      {
        path: '/global-crop-seasonality-matrix',
        label: 'See all months side by side',
        title: 'Global Crop Seasonality Matrix',
      },
    ],
  },
  {
    name: 'Compare seasons',
    items: [
      {
        path: '/crop-season-comparison-explorer',
        label: 'Compare two local records',
        title: 'Crop Season Comparison Explorer',
      },
      {
        path: '/global-crop-supply-calendar',
        label: 'Combine countries in one year',
        title: 'Global Crop Supply Calendar',
      },
      {
        path: '/global-crop-supply-gap-explorer',
        label: 'Find countries that fill gaps',
        title: 'Global Crop Supply Gap Explorer',
      },
    ],
  },
  {
    name: 'Check dependence',
    items: [
      {
        path: '/global-crop-supply-concentration-explorer',
        label: 'Measure each country’s share',
        title: 'Global Crop Supply Concentration Explorer',
      },
      {
        path: '/global-crop-supply-resilience-explorer',
        label: 'Replace one country',
        title: 'Global Crop Supply Resilience Explorer',
      },
      {
        path: '/global-crop-supply-diversification-explorer',
        label: 'Test losing two countries',
        title: 'Global Crop Supply Diversification Explorer',
      },
    ],
  },
];
