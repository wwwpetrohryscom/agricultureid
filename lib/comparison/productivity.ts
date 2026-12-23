import type { ComparisonSeed } from '@/types/comparison';

export const PRODUCTIVITY_REVIEWED = '2026-12-23';

export interface BreedStudy {
  title: string;
  question: string;
  answer: string;
  method: string;
  limit: string;
  read: string;
  columns: string[];
  rows: { id: string; name: string; values: (string | number)[] }[];
  sources: { sourceId: string; citedFor: string }[];
  journal: string;
}

export const livestockArticles: Record<string, string> = {
  'milk-volume-and-component-yield':
    'Why more milk can mean fewer pounds of fat and protein',
  'weaning-weight-and-herd-output':
    'How many kilograms were weaned per breeding female?',
  'carcass-weight-and-dressing-percentage':
    'When the heavier carcass has a lower dressing percentage',
  'egg-and-fleece-ranges': 'What egg and fleece ranges can tell a small farm',
};

// Keep the source precision, including trailing zeros and approximate ranges.
// Each study is independent. Data columns and units are local to its source.
export const breedStudies: Record<string, BreedStudy> = {
  'shorthorn-jersey-milk-solids': {
    title: 'Milking Shorthorn vs Jersey vs Brown Swiss',
    question: 'Which breed produced more fat and protein per lactation?',
    answer:
      'Milking Shorthorn averaged 315 lb more milk than Jersey in US 2020 records, yet Jersey produced 190 lb more fat and 101 lb more protein.',
    method:
      'CDCB standardized eligible US Dairy Herd Improvement lactations for cows calving in 2020 to 305 days, mature age and twice-daily milking, including an adjustment for calving month. Each component is a separate published yield.',
    limit:
      'These are selected, standardized records. Herd yield, prices and costs can differ. Adding fat and protein excludes lactose and minerals.',
    read: 'Add the two component columns to compare their combined weight. Jersey reached 1,777 lb and Brown Swiss reached 1,738 lb, even though Brown Swiss led in milk weight. A contract may price those components differently.',
    columns: ['Lactations', 'Milk (lb)', 'Fat (lb)', 'Protein (lb)'],
    rows: [
      {
        id: 'dairy-shorthorn',
        name: 'Milking Shorthorn',
        values: [2535, 21246, 818, 668],
      },
      {
        id: 'jersey-cattle',
        name: 'Jersey',
        values: [359470, 20931, 1008, 769],
      },
      {
        id: 'brown-swiss',
        name: 'Brown Swiss',
        values: [13815, 23245, 958, 780],
      },
    ],
    sources: [
      {
        sourceId: 'cdcb-lactation-2020',
        citedFor:
          'Tables 2, 5 and 6, US rows for cows calving in 2020. Milking Shorthorn is the dairy line.',
      },
    ],
    journal: 'milk-volume-and-component-yield',
  },
  'lamancha-nigerian-dwarf-milk': {
    title: 'LaMancha vs Nigerian Dwarf vs Toggenburg milk',
    question: 'How much milk and fat did the recorded goats produce?',
    answer:
      'LaMancha averaged 2,430 lb of milk and 94 lb of fat in 2025 ADGA records. Nigerian Dwarf averaged 847 lb of milk and 54 lb of fat.',
    method:
      'American Dairy Goat Association DHIR means for 2025 lactations, as accepted on September 24, 2026. Counts represent records. Each yield is a breed mean in pounds per recorded lactation.',
    limit:
      'Record counts differ and enrolled herds can differ in management. The table supplies no common feed intake or production cost.',
    read: 'LaMancha and Toggenburg were just 18 lb apart on milk but 14 lb apart on fat. Dividing mean fat by mean milk gives about 6.38% for Nigerian Dwarf and 3.87% for LaMancha. This ratio describes pooled output and can differ from the mean of individual percentages.',
    columns: ['Records', 'Milk (lb)', 'Fat (lb)', 'Protein (lb)'],
    rows: [
      { id: 'lamancha-goat', name: 'LaMancha', values: [160, 2430, 94, 78] },
      {
        id: 'nigerian-dwarf',
        name: 'Nigerian Dwarf',
        values: [549, 847, 54, 37],
      },
      { id: 'toggenburg', name: 'Toggenburg', values: [81, 2412, 80, 69] },
    ],
    sources: [
      {
        sourceId: 'adga-dhir-2025',
        citedFor:
          'LaMancha, Nigerian Dwarf and Toggenburg records accepted by September 24, 2026. The association updates this page.',
      },
    ],
    journal: 'milk-volume-and-component-yield',
  },
  'boer-kiko-weaning': {
    title: 'Boer vs Kiko kid weight weaned per doe',
    question: 'How does the comparison change when every doe counts?',
    answer:
      'Kiko does averaged 22.0 kg of kids weaned per available doe per year against 11.7 kg for Boer in a six-year study on humid southeastern US pasture.',
    method:
      'The study followed 1,041 doe-years across three dam breeds. Two groups are shown. At three months, litter weight covers does that weaned kids. Annual output includes all available does, even those weaning none.',
    limit:
      'The trial compares maternal performance in a particular environment. It cannot rank terminal sires or predict results under different parasite pressure or management.',
    read: 'Kiko litters were 4.2 kg heavier among dams that weaned kids. The difference reached 10.3 kg per available doe. Use the published annual means directly. Multiplying rounded rates by conditional averages does not reproduce the study estimates.',
    columns: [
      'Does studied',
      'Weaned ≥1 kid (%)',
      'Litter (kg)',
      'Annual kg per available doe',
    ],
    rows: [
      { id: 'boer-goat', name: 'Boer', values: [132, 53, '23.0', 11.7] },
      { id: 'kiko', name: 'Kiko', values: [92, 84, 27.2, '22.0'] },
    ],
    sources: [
      {
        sourceId: 'browning-goat-does',
        citedFor:
          'Browning and colleagues, 2011. The abstract reports both the successful litters and the annual output across all available does.',
      },
    ],
    journal: 'weaning-weight-and-herd-output',
  },
  'calf-weaning-sires': {
    title: 'Simmental vs Angus vs Charolais calf weights',
    question: 'How heavy were the calves at 200 days?',
    answer:
      'Simmental-sired calves averaged 553 lb at 200 days, compared with 533 lb for Angus and 540 lb for Charolais in two US calf crops.',
    method:
      'Preliminary US Meat Animal Research Center results for spring 1999 and 2000 calves from mature Angus, Hereford and MARC III cows. Rows identify the sire breed. Weaning weights share a 200-day basis.',
    limit:
      'Historical progeny means include the specific dams, sires and production system. They cannot substitute for current genetic evaluations or express pounds weaned per cow exposed.',
    read: 'The Simmental group averaged 20 lb more than the Angus group at 200 days and 8.2 lb more at birth. The share of unassisted births differed by 1.9 percentage points in the other direction. The figures alone cannot price that difference.',
    columns: [
      'Birth (lb)',
      'Unassisted (%)',
      'Survival to weaning (%)',
      '200 days (lb)',
    ],
    rows: [
      { id: 'simmental', name: 'Simmental', values: [92.2, 97.7, 96.7, 553] },
      {
        id: 'aberdeen-angus',
        name: 'Angus',
        values: ['84.0', 99.6, 96.7, 533],
      },
      { id: 'charolais', name: 'Charolais', values: [93.7, 92.8, 97.1, 540] },
    ],
    sources: [
      {
        sourceId: 'marc-calf-2002',
        citedFor:
          'September 2002 report, preweaning table. Sire groups for the spring 1999 and 2000 calf crops.',
      },
    ],
    journal: 'weaning-weight-and-herd-output',
  },
  'lamb-sire-carcass-yield': {
    title: 'Dorper vs Katahdin vs Suffolk lamb carcasses',
    question: 'Which sire group had the heaviest carcasses at the same age?',
    answer:
      'At 215 days Suffolk-sired lambs averaged 72.3 lb of hot carcass, Dorper 70.2 lb and Katahdin 65.1 lb. Dorper had the highest dressing percentage.',
    method:
      'USDA researchers mated rams to mature Composite ewes. The first three measures are adjusted means at 215 days. The last column changes the endpoint to a 65 lb hot carcass and estimates age.',
    limit:
      'These are preliminary progeny results. Suffolk and Dorper hot weights at 215 days share a significance letter in table 2. Their numerical difference did not meet the study’s 5% significance threshold.',
    read: 'Dorper exceeded Katahdin by 5.1 lb of hot carcass at a common age. With carcass weight held at 65 lb instead, the estimated ages were five days apart. Those ages share a significance letter. The study distinguishes the weight contrast more clearly than the time contrast.',
    columns: [
      'Live at 215 d (lb)',
      'Hot at 215 d (lb)',
      'Dressing at 215 d (%)',
      'Days to 65 lb hot',
    ],
    rows: [
      { id: 'dorper', name: 'Dorper', values: [131, 70.2, 53.3, 211] },
      { id: 'katahdin', name: 'Katahdin', values: [125, 65.1, 51.9, 216] },
      { id: 'suffolk-sheep', name: 'Suffolk', values: [140, 72.3, 51.4, 205] },
    ],
    sources: [
      {
        sourceId: 'usmarc-lamb-2',
        citedFor:
          'Table 2 on PDF page 6. The first block fixes age at 215 days. The second fixes hot carcass weight at 65 lb.',
      },
    ],
    journal: 'carcass-weight-and-dressing-percentage',
  },
  'pig-gain-and-backfat': {
    title: 'Berkshire vs Landrace vs Duroc growth',
    question:
      'Did the fastest growing pigs also have the highest dressing yield?',
    answer:
      'Landrace and Duroc tied at 1.79 lb of daily gain in a historical breed summary. Their dressing percentages differed by 0.8 percentage points.',
    method:
      'Table 1 of Michigan State bulletin E-3108 summarizes earlier breed data from 2004. Backfat was measured off the midline at the tenth rib. Dressing percentage is hot carcass weight divided by off-farm weight times 100.',
    limit:
      'These historical means lack a common feed-cost budget and uncertainty intervals. Modern lines and crossbred market pigs can differ.',
    read: 'Berkshire averaged 0.05 lb less gain per day than Landrace and 0.20 inches more backfat. Its dressing percentage fell between Landrace and Duroc. Dressing yield alone says little about the distribution of saleable cuts.',
    columns: ['Gain (lb/day)', 'Backfat (in)', 'Dressing (%)'],
    rows: [
      { id: 'berkshire-pig', name: 'Berkshire', values: [1.74, 1.13, 72.8] },
      { id: 'landrace-pig', name: 'Landrace', values: [1.79, 0.93, 73.2] },
      { id: 'duroc', name: 'Duroc', values: [1.79, '0.90', 72.4] },
    ],
    sources: [
      {
        sourceId: 'msu-pigs-e3108',
        citedFor:
          'Bates, bulletin E-3108, August 2010. Table 1 on page 2 adapts Goodwin (2004) and defines the measurement sites and weights.',
      },
    ],
    journal: 'carcass-weight-and-dressing-percentage',
  },
  'longwool-fleece-ranges': {
    title: 'Lincoln Longwool vs Romney vs Border Leicester',
    question: 'How much wool does a fleece contain?',
    answer:
      'British Wool lists 5–8 kg per Lincoln Longwool fleece and 3–5 kg for both Romney and Border Leicester. The three ranges meet at 5 kg.',
    method:
      'The British Wool breed guide gives descriptive intervals for one fleece, staple length and fibre diameter. All three rows use the same guide and units.',
    limit:
      'The guide gives no distribution within each interval or common scouring yield. A fleece range cannot establish mean clean output per ewe per year.',
    read: 'For a 16 cm staple, the guide ranges include both Romney and Lincoln Longwool. Their diameter ranges separate them. Compare the buyer’s micron specification with a test of the actual lot before estimating usable weight.',
    columns: ['Fleece (kg)', 'Staple (cm)', 'Diameter (µm)'],
    rows: [
      {
        id: 'lincoln-longwool',
        name: 'Lincoln Longwool',
        values: ['5–8', '15–30', '35–38'],
      },
      {
        id: 'romney-sheep',
        name: 'Romney',
        values: ['3–5', '10–17', '31.5–34'],
      },
      {
        id: 'border-leicester',
        name: 'Border Leicester',
        values: ['3–5', '10–15', '32.5–35'],
      },
    ],
    sources: [
      {
        sourceId: 'british-wool-breeds',
        citedFor:
          'The Border Leicester, Romney and Lincoln Longwool profiles give fleece weight, staple length and fibre diameter on printed pages 53, 71 and 99.',
      },
    ],
    journal: 'egg-and-fleece-ranges',
  },
  'heritage-hen-egg-output': {
    title: 'Plymouth Rock vs New Hampshire vs Sussex eggs',
    question: 'How many eggs per hen per year do the guides suggest?',
    answer:
      'The Livestock Conservancy describes about 200 eggs a year for Plymouth Rock, about 200–220 for New Hampshire and 200–250 for Sussex.',
    method:
      'The three breed profiles quote annual laying rates. The table preserves the distinction between an approximate figure and an interval. The profiles do not specify a common laying trial.',
    limit:
      'Age, selection, season and broodiness can change flock output. The upper endpoint is neither a flock average nor a guaranteed target.',
    read: 'All three descriptions accommodate a hen laying around 200 eggs. To compare a flock with its own previous year, count total and saleable eggs separately and record the hens present on each day.',
    columns: ['Eggs per hen per year', 'Guide format'],
    rows: [
      {
        id: 'plymouth-rock',
        name: 'Plymouth Rock',
        values: ['About 200', 'Approximation'],
      },
      {
        id: 'new-hampshire-chicken',
        name: 'New Hampshire',
        values: ['About 200–220', 'Approximate range'],
      },
      { id: 'sussex-chicken', name: 'Sussex', values: ['200–250', 'Range'] },
    ],
    sources: [
      {
        sourceId: 'tlc-plymouth-rock',
        citedFor: 'Approximate laying rate and changes with age.',
      },
      {
        sourceId: 'tlc-new-hampshire',
        citedFor: 'Annual egg range and selection for different traits.',
      },
      {
        sourceId: 'tlc-sussex',
        citedFor: 'Annual laying range and broodiness.',
      },
    ],
    journal: 'egg-and-fleece-ranges',
  },
};

export const productivityComparisons: ComparisonSeed[] = Object.entries(
  breedStudies,
).map(([slug, study]) => ({
  slug,
  entityType: 'breed',
  reviewedAt: PRODUCTIVITY_REVIEWED,
  title: study.title,
  comparedEntityIds: study.rows.map((row) => row.id),
  purpose: study.answer,
  dimensions: ['species', 'origin', 'primaryUses', 'climateAdaptation'],
  methodology: study.method,
  limitations: [study.limit],
  sourceReferences: [
    ...study.sources,
    { sourceId: 'fao-dad-is', citedFor: 'Breed identity and background.' },
  ],
}));
