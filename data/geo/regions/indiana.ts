import type { RegionProfile } from '@/types/region';

export const indiana: RegionProfile = {
  regionId: 'indiana',
  slug: 'indiana',
  countryCode: 'USA',
  countrySlug: 'united-states',
  name: 'Indiana',
  adminLevel: 'State',
  officialCode: 'US-IN',
  climateContext:
    'Indiana is mostly hot-summer humid continental (Dfa), grading into humid subtropical (Cfa) along the Ohio River in the far south, with hot, humid summers and rain in all seasons. The frost-free season lengthens toward the south.',
  agroecologicalZones: ['Dfa', 'Cfa'],
  agriculturalLandContext:
    'Deep glacial-till and prairie soils of the central and northern till plains carry intensive row cropping, while the unglaciated south is more dissected and mixed in land use.',
  majorCropSystems: [
    'Rainfed maize–soybean two-year rotation',
    'Soft red winter wheat',
    'Specialty crops including popcorn, processing tomatoes, and melons',
  ],
  majorLivestockSystems: [
    'Confined hogs — a leading state',
    'Egg-layer poultry, ducks, and turkeys',
    'Dairy and beef cattle',
  ],
  irrigationContext:
    'Field crops are predominantly rainfed, with some irrigation on lighter soils in the northwest and on specialty crops.',
  officialInstitutions: [
    {
      name: 'Indiana State Department of Agriculture',
      note: 'State department for agriculture, soil conservation, and marketing.',
    },
    {
      name: 'Purdue Extension (Purdue University)',
      note: 'Land-grant research and extension for crops, livestock, and agribusiness.',
    },
    {
      name: 'USDA National Agricultural Statistics Service (NASS)',
      note: 'Official state-level crop, livestock, and Census of Agriculture statistics, published through its regional field office network.',
    },
  ],
  dataCoverage:
    'USDA NASS reports harvested acres, yield and production for corn for grain and soybeans in Indiana. The tables use the 2023 to 2025 estimates published together in January 2026.',
  sourceReferences: [
    {
      sourceId: 'usda-nass',
      citedFor: 'Official state agricultural statistics',
    },
    { sourceId: 'usda', citedFor: 'Federal agricultural context' },
  ],
  connections: [
    { type: 'crop', slug: 'maize' },
    { type: 'crop', slug: 'soybean' },
    { type: 'crop', slug: 'wheat' },
    { type: 'livestock', slug: 'pigs' },
    { type: 'livestock', slug: 'chickens' },
  ],
  limitations: [
    'Boundaries and administrative classification follow the ISO 3166-2 subdivision system and USDA/state reporting units.',
    'State averages combine farms with different soils, growing conditions and management. Compare local results for the same crop and year before applying these figures.',
    'A statewide profile masks the contrast between the flat, intensively cropped central and northern till plains and the more mixed land use of the unglaciated south.',
  ],
  updatedAt: '2026-12-23',
  reviewedAt: '2026-12-23',
};
