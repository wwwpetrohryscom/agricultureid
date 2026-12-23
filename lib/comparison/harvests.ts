import { seriesForCommodity } from '@/lib/markets/registry';
import {
  FAOSTAT_PRODUCTION_DATASET_ID,
  marketSnapshot,
} from '@/lib/markets/snapshot';
import { getProfileByCode } from '@/lib/geo/registry';
import type { MarketMetric } from '@/types/market';

type Study = {
  countries: [string, string];
  products: [string, string][];
  question: string;
  answer: string;
  check: string;
  source: string;
  tool: [string, string];
};

export const HARVEST_STUDIES: Record<string, Study> = {
  'warm-season-cereals': {
    countries: ['IND', 'USA'],
    products: [
      ['maize-grain', 'Maize grain'],
      ['sorghum-grain', 'Sorghum grain'],
      ['rice-paddy', 'Paddy rice'],
      ['millet-grain', 'Millet grain'],
    ],
    question: 'Which cereals generally need less water than maize?',
    answer:
      'FAO identifies millet and sorghum as having lower crop water needs than maize. Season length, growth stage and weather change the amount a crop uses. Grain yield alone cannot tell you how much irrigation a field received.',
    check:
      'India harvested more paddy rice than maize in 2024. The United States harvested more maize than paddy rice. Compare the hectares as well as kg/ha. Paddy includes the husk, so its harvest weight cannot be read as milled rice availability.',
    source: 'fao-water-needs',
    tool: [
      'irrigation-volume-calculator',
      'Convert a water depth to volume for a field',
    ],
  },
  'major-oilseeds': {
    countries: ['BRA', 'USA'],
    products: [
      ['soybeans', 'Soybeans'],
      ['sunflower-seed', 'Sunflower seed'],
      ['rapeseed', 'Rapeseed'],
      ['groundnuts', 'Groundnuts'],
    ],
    question: 'Does a higher seed yield mean more oil per hectare?',
    answer:
      'Oil output depends on seed yield, oil content and recovery during processing. Soybean crushing also produces meal. For a fair comparison, use the same moisture basis and account for each product leaving the mill.',
    check:
      'In 2024 Brazil grew more soybeans than the United States on a larger harvested area. US soybean yield was higher. Compare one seed across the two countries before comparing crops that differ in oil content and processing.',
    source: 'fao-oil-crops',
    tool: [
      'processing-recovery-calculator',
      'Calculate recovery from a measured processing batch',
    ],
  },
  'grain-legumes': {
    countries: ['CAN', 'TUR'],
    products: [
      ['dry-beans', 'Dry beans'],
      ['chickpeas', 'Chickpeas'],
      ['lentils', 'Lentils'],
      ['dry-peas', 'Dry peas'],
    ],
    question: 'Which beans and peas count as pulses?',
    answer:
      'Pulses are legumes harvested for their mature dry seeds. Beans harvested as fresh pods and peas picked green belong to a different product group. The dry bean series can cover more species than the common bean profile below.',
    check:
      'In Canada, lentils occupied more harvested hectares than dry peas in 2024, yet the pea harvest weighed more. The higher pea yield explains the reversal. In Türkiye, the small dry pea area makes the national yield a poor guide to regional supply.',
    source: 'fao-pulses-dry',
    tool: [
      'production-area-yield-calculator',
      'Check tonnes per hectare for your own harvest',
    ],
  },
  'root-and-tuber-staples': {
    countries: ['KEN', 'IND'],
    products: [
      ['ware-potatoes', 'Potatoes'],
      ['cassava-roots', 'Cassava roots'],
      ['sweet-potatoes', 'Sweet potatoes'],
      ['yams', 'Yams'],
    ],
    question: 'Why compare dry matter as well as fresh yield?',
    answer:
      'Fresh roots and tubers contain substantial water. For a starch or feed comparison, multiply fresh tonnes by the measured dry matter fraction. For example, 20 tonnes at 25% dry matter and 25 tonnes at 20% each contain 5 tonnes of dry matter.',
    check:
      'In Kenya the 2024 potato harvest outweighed the cassava harvest even though cassava yielded more per hectare. Compare the planted product, moisture basis and storage losses before estimating how much food reaches buyers.',
    source: 'fao-root-loss',
    tool: [
      'dry-matter-calculator',
      'Convert fresh mass and moisture to dry matter',
    ],
  },
  'sugar-crops': {
    countries: ['USA', 'PAK'],
    products: [
      ['sugarcane', 'Sugar cane'],
      ['sugar-beet', 'Sugar beet'],
    ],
    question: 'Which crop delivered more raw material per hectare?',
    answer:
      'In the US and Pakistan in 2024, cane yielded more harvested mass per hectare than beet. A mill also needs the sugar concentration and the share recovered during processing to estimate how much sugar that mass will produce.',
    check:
      'US beet production slightly exceeded the cane harvest because beet occupied more harvested land. In Pakistan the two areas differed by several orders of magnitude. Compare crop tonnes and harvested hectares before inferring the scale of a processing industry.',
    source: 'fao-sugar-crops',
    tool: [
      'processing-recovery-calculator',
      'Check the mass recovered by a mill',
    ],
  },
  'tropical-beverage-crops': {
    countries: ['BRA', 'PER'],
    products: [
      ['green-coffee', 'Green coffee'],
      ['cocoa-beans', 'Cocoa beans'],
      ['tea-leaf', 'Tea leaves'],
    ],
    question: 'What does a tonne of a beverage crop represent?',
    answer:
      'Coffee enters this comparison as green coffee after removal of the cherry pulp. Cocoa refers to beans separated from the pod. Tea comes from the leaf. The figures describe agricultural products at different stages, so they cannot be converted directly to equivalent servings.',
    check:
      'Brazil and Peru harvested similar tonnages of tea in 2024 on very different areas. Check the scale of the denominator before comparing tea yields with coffee or cocoa. A small harvested area can give a high yield and a modest national total.',
    source: 'fao-primary-crops',
    tool: [
      'trade-unit-value-calculator',
      'Check a unit value for a single traded product',
    ],
  },
};

// The interpretation above is tied to this vintage. Fail closed if a newer
// snapshot changes the record, its status, product basis or units.
export function harvestStudy(slug: string) {
  const study = HARVEST_STUDIES[slug];
  if (!study) return;
  const snap = marketSnapshot(FAOSTAT_PRODUCTION_DATASET_ID);
  if (!snap || snap.snapshotId !== 'faostat-production-2025-12-31')
    throw new Error(
      'Review the 2024 harvest studies against the new QCL release',
    );
  const tables = study.countries.map((code) => {
    const country = getProfileByCode(code);
    if (!country) throw new Error('Missing harvest profile ' + code);
    const rows = study.products.map(([product, name]) => {
      const series = seriesForCommodity(product).filter(
        (s) =>
          s.countryCode === code &&
          s.sourceDatasetId === FAOSTAT_PRODUCTION_DATASET_ID &&
          s.sourceSnapshotId === snap.snapshotId &&
          s.frequency === 'annual' &&
          s.basis === 'calendar-year',
      );
      function read(metric: MarketMetric, unit: string) {
        const row = series
          .find((s) => s.metric === metric && s.unit === unit)
          ?.observations.find((o) => o.period.year === 2024);
        if (
          !row ||
          row.observationStatus !== 'observed' ||
          row.unit !== unit ||
          !Number.isFinite(row.value) ||
          row.value <= 0
        )
          throw new Error(
            'Review the harvest record ' + [code, product, metric].join('/'),
          );
        return row.value;
      }
      return {
        product,
        name,
        tonnes: read('productionQuantity', 't'),
        area: read('harvestedArea', 'ha'),
        yieldKg: read('yield', 'kg/ha'),
      };
    });
    return { country, rows };
  });
  return {
    study,
    tables,
    version: snap.datasetVersion,
    retrievedAt: snap.retrievedAt,
  };
}
