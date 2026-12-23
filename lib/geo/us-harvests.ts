import type { RegionalStudy } from './potential';
export const usArticles = {
  'corn-soybeans-and-silage-across-the-midwest':
    'Why Iowa gained corn but lost soybeans in 2025',
  'plains-wheat-and-sorghum-yield-gaps':
    'How much of the Plains grain recovery came from yield?',
  'northern-oats-barley-and-sunflowers':
    'What a rebound in northern crop production can hide',
  'peanuts-cotton-and-sugarbeet-harvests':
    'When a bigger harvest means fewer pounds per acre',
} as const;
export const usSources = {
  nass9: {
    organization: 'USDA National Agricultural Statistics Service',
    title: 'Crop Production 2025 Summary, corn for grain, p. 9–10 (PDF)',
    url: 'https://esmis.nal.usda.gov/sites/default/release-files/795725/cropan26.pdf#page=9',
    note: 'Corn for grain harvested area, yield per acre and production by state for 2023, 2024 and 2025. January 12, 2026 release.',
  },
  nass50: {
    organization: 'USDA National Agricultural Statistics Service',
    title: 'Crop Production 2025 Summary, soybeans, p. 50–51 (PDF)',
    url: 'https://esmis.nal.usda.gov/sites/default/release-files/795725/cropan26.pdf#page=50',
    note: 'Soybeans harvested area, yield per acre and production by state for 2023, 2024 and 2025. January 12, 2026 release.',
  },
  nass11: {
    organization: 'USDA National Agricultural Statistics Service',
    title: 'Crop Production 2025 Summary, corn silage, p. 11 (PDF)',
    url: 'https://esmis.nal.usda.gov/sites/default/release-files/795725/cropan26.pdf#page=11',
    note: 'Corn silage harvested area, yield per acre and production by state for 2023, 2024 and 2025. January 12, 2026 release.',
  },
  nass25: {
    organization: 'USDA National Agricultural Statistics Service',
    title: 'Crop Production 2025 Summary, winter wheat, p. 25–26 (PDF)',
    url: 'https://esmis.nal.usda.gov/sites/default/release-files/795725/cropan26.pdf#page=25',
    note: 'Winter wheat harvested area, yield per acre and production by state for 2023, 2024 and 2025. January 12, 2026 release.',
  },
  nass17: {
    organization: 'USDA National Agricultural Statistics Service',
    title: 'Crop Production 2025 Summary, grain sorghum, p. 17 (PDF)',
    url: 'https://esmis.nal.usda.gov/sites/default/release-files/795725/cropan26.pdf#page=17',
    note: 'Grain sorghum harvested area, yield per acre and production by state for 2023, 2024 and 2025. January 12, 2026 release.',
  },
  nass27: {
    organization: 'USDA National Agricultural Statistics Service',
    title: 'Crop Production 2025 Summary, other spring wheat, p. 27 (PDF)',
    url: 'https://esmis.nal.usda.gov/sites/default/release-files/795725/cropan26.pdf#page=27',
    note: 'Other spring wheat harvested area, yield per acre and production by state for 2023, 2024 and 2025. January 12, 2026 release.',
  },
  nass21: {
    organization: 'USDA National Agricultural Statistics Service',
    title: 'Crop Production 2025 Summary, barley, p. 21–22 (PDF)',
    url: 'https://esmis.nal.usda.gov/sites/default/release-files/795725/cropan26.pdf#page=21',
    note: 'Barley harvested area, yield per acre and production by state for 2023, 2024 and 2025. January 12, 2026 release.',
  },
  nass19: {
    organization: 'USDA National Agricultural Statistics Service',
    title: 'Crop Production 2025 Summary, oats, p. 19–20 (PDF)',
    url: 'https://esmis.nal.usda.gov/sites/default/release-files/795725/cropan26.pdf#page=19',
    note: 'Oats harvested area, yield per acre and production by state for 2023, 2024 and 2025. January 12, 2026 release.',
  },
  nass48: {
    organization: 'USDA National Agricultural Statistics Service',
    title: 'Crop Production 2025 Summary, oil sunflower, p. 48–49 (PDF)',
    url: 'https://esmis.nal.usda.gov/sites/default/release-files/795725/cropan26.pdf#page=48',
    note: 'Oil sunflower harvested area, yield per acre and production by state for 2023, 2024 and 2025. January 12, 2026 release.',
  },
  nass67: {
    organization: 'USDA National Agricultural Statistics Service',
    title: 'Crop Production 2025 Summary, sugarbeets, p. 67 (PDF)',
    url: 'https://esmis.nal.usda.gov/sites/default/release-files/795725/cropan26.pdf#page=67',
    note: 'Sugarbeets harvested area, yield per acre and production by state for 2023, 2024 and 2025. January 12, 2026 release.',
  },
  nass46: {
    organization: 'USDA National Agricultural Statistics Service',
    title: 'Crop Production 2025 Summary, peanuts, p. 46 (PDF)',
    url: 'https://esmis.nal.usda.gov/sites/default/release-files/795725/cropan26.pdf#page=46',
    note: 'Peanuts harvested area, yield per acre and production by state for 2023, 2024 and 2025. January 12, 2026 release.',
  },
  nass61: {
    organization: 'USDA National Agricultural Statistics Service',
    title: 'Crop Production 2025 Summary, upland cotton, p. 61–62 (PDF)',
    url: 'https://esmis.nal.usda.gov/sites/default/release-files/795725/cropan26.pdf#page=61',
    note: 'Upland cotton harvested area, yield per acre and production by state for 2023, 2024 and 2025. January 12, 2026 release.',
  },
} as const;
// USDA NASS, Crop Production 2025 Summary, January 12, 2026.
// Preserve the report's own units and precision. Each observation contains
// harvested area, yield per harvested acre and total production, in that order.
export const usHarvests: RegionalStudy[] = [
  {
    slug: 'corn-grain-iowa-illinois-indiana',
    title: 'Corn grain yields in Iowa, Illinois and Indiana',
    question: 'Did the highest corn yield produce the largest crop in 2025?',
    answer:
      'Illinois led on yield at 214 bushels per acre. Iowa harvested 2.772 billion bushels, 418 million more than Illinois, from 2.2 million more acres.',
    example:
      'Apply the Illinois yield to Iowa’s 13.2 million harvested acres. At 214 bushels per acre the result is 2.8248 billion bushels, just 52.8 million above Iowa’s actual crop. The area difference did more to separate the two harvests than the four-bushel gap.',
    limit:
      'Use acres harvested for grain. The all-purpose planting figure includes corn destined for other uses, including silage.',
    journal: 'corn-soybeans-and-silage-across-the-midwest',
    rows: [
      {
        label: 'Iowa',
        path: '/countries/united-states/regions/iowa',
        code: 'US-IA',
        values: [
          {
            period: '2023',
            figures: [12550.0, 201.0, 2522550.0],
          },
          {
            period: '2024',
            figures: [12450.0, 211.0, 2626950.0],
          },
          {
            period: '2025',
            figures: [13200.0, 210.0, 2772000.0],
          },
        ],
        insight:
          'In 2025 an extra 750,000 acres of grain corn lifted Iowa’s harvest by 145.05 million bushels despite a one-bushel drop in yield. Soybeans moved the other way as acreage fell.',
        check:
          'For storage planning, separate grain receipts from acres cut for feed and compare local deliveries with drying capacity.',
      },
      {
        label: 'Illinois',
        path: '/countries/united-states/regions/illinois',
        code: 'US-IL',
        values: [
          {
            period: '2023',
            figures: [11050.0, 206.0, 2276300.0],
          },
          {
            period: '2024',
            figures: [10650.0, 217.0, 2311050.0],
          },
          {
            period: '2025',
            figures: [11000.0, 214.0, 2354000.0],
          },
        ],
        insight:
          'Illinois led these three states in corn yield in all three harvests. From 2024 to 2025, an extra 350,000 grain acres offset a decline of three bushels per acre.',
        check:
          'Match the crop year to elevator receipts. A delivery can cross both a state line and a calendar year.',
      },
      {
        label: 'Indiana',
        path: '/countries/united-states/regions/indiana',
        code: 'US-IN',
        values: [
          {
            period: '2023',
            figures: [5310.0, 203.0, 1077930.0],
          },
          {
            period: '2024',
            figures: [5050.0, 198.0, 999900.0],
          },
          {
            period: '2025',
            figures: [5230.0, 204.0, 1066920.0],
          },
        ],
        insight:
          'Indiana regained six bushels per acre in 2025 after a dip in 2024. The resulting 1.067 billion bushels still fell just short of 2023 on 80,000 fewer acres.',
        check:
          'Compare county results within the same harvest year before applying this average to an individual farm.',
      },
    ],
    ref: 'nass9',
    crop: 'Corn for grain',
    columns: ['Area (1,000 acres)', 'Yield (bu/acre)', 'Output (1,000 bu)'],
    harvest: true,
  },
  {
    slug: 'soybeans-illinois-iowa-indiana',
    title: 'Soybean yields in Illinois, Iowa and Indiana',
    question:
      'How did Iowa pass Illinois on soybean yield but stay behind on volume?',
    answer:
      'Iowa averaged 63.5 bushels per acre in 2025, one above Illinois. Illinois harvested 850,000 more acres and produced 43.745 million more bushels.',
    example:
      'Start with the Illinois advantage of 850,000 acres. At 62.5 bushels per acre those acres account for 53.125 million bushels. Iowa’s one-bushel advantage on 9.38 million acres closes 9.38 million of that gap.',
    limit:
      'The series covers soybeans harvested for beans. Protein, oil content and local crushing demand require separate records.',
    journal: 'corn-soybeans-and-silage-across-the-midwest',
    rows: [
      {
        label: 'Illinois',
        path: '/countries/united-states/regions/illinois',
        code: 'US-IL',
        values: [
          {
            period: '2023',
            figures: [10300.0, 63.0, 648900.0],
          },
          {
            period: '2024',
            figures: [10750.0, 64.0, 688000.0],
          },
          {
            period: '2025',
            figures: [10230.0, 62.5, 639375.0],
          },
        ],
        insight:
          'Illinois lost 48.625 million soybean bushels in 2025 as both yield and acreage contracted. The state still had the largest harvest in this group.',
        check:
          'For a crusher, verify delivered moisture and protein or oil content against the intended product.',
      },
      {
        label: 'Iowa',
        path: '/countries/united-states/regions/iowa',
        code: 'US-IA',
        values: [
          {
            period: '2023',
            figures: [9880.0, 58.0, 573040.0],
          },
          {
            period: '2024',
            figures: [9960.0, 60.0, 597600.0],
          },
          {
            period: '2025',
            figures: [9380.0, 63.5, 595630.0],
          },
        ],
        insight:
          'The 2025 soybean yield of 63.5 bushels per acre was Iowa’s best of these three years. It almost offset a 580,000-acre decline from 2024.',
        check:
          'Changes in state totals alone cannot identify acres that rotated from soybeans to corn.',
      },
      {
        label: 'Indiana',
        path: '/countries/united-states/regions/indiana',
        code: 'US-IN',
        values: [
          {
            period: '2023',
            figures: [5480.0, 61.0, 334280.0],
          },
          {
            period: '2024',
            figures: [5780.0, 59.0, 341020.0],
          },
          {
            period: '2025',
            figures: [5430.0, 59.5, 323085.0],
          },
        ],
        insight:
          'A half-bushel improvement per acre in 2025 came with 350,000 fewer acres. Production fell below both earlier harvests.',
        check:
          'Separate beans sent to local processors from interstate shipments before estimating local use.',
      },
    ],
    ref: 'nass50',
    crop: 'Soybeans',
    columns: ['Area (1,000 acres)', 'Yield (bu/acre)', 'Output (1,000 bu)'],
    harvest: true,
  },
  {
    slug: 'corn-silage-nebraska-minnesota-south-dakota',
    title: 'Corn silage yields in Nebraska, Minnesota and South Dakota',
    question:
      'Did the largest silage acreage also supply the most harvested feed?',
    answer:
      'South Dakota cut 390,000 acres in 2025. Minnesota cut 30,000 fewer but averaged 23 US tons per acre and produced 1.65 million more tons.',
    example:
      'In 2023 South Dakota led the group with 8.84 million tons. By 2025 it still averaged 17 tons per acre, but harvested 130,000 fewer acres. Multiplying that difference by the unchanged yield gives the full 2.21 million ton decline.',
    limit:
      'The mass is reported in US short tons as harvested. A comparison of dry feed requires measured moisture and storage losses for each lot.',
    journal: 'corn-soybeans-and-silage-across-the-midwest',
    rows: [
      {
        label: 'Nebraska',
        path: '/countries/united-states/regions/nebraska',
        code: 'US-NE',
        values: [
          {
            period: '2023',
            figures: [280.0, 17.0, 4760.0],
          },
          {
            period: '2024',
            figures: [280.0, 21.0, 5880.0],
          },
          {
            period: '2025',
            figures: [210.0, 21.0, 4410.0],
          },
        ],
        insight:
          'Nebraska’s corn silage yield stayed at 21 tons per acre in 2024 and 2025. Cutting 70,000 fewer acres reduced feed mass by exactly a quarter.',
        check:
          'Check the dry matter percentage and the haul distance to the livestock operation. A statewide wet weight is a poor guide to delivered feed cost.',
      },
      {
        label: 'Minnesota',
        path: '/countries/united-states/regions/minnesota',
        code: 'US-MN',
        values: [
          {
            period: '2023',
            figures: [350.0, 18.5, 6475.0],
          },
          {
            period: '2024',
            figures: [380.0, 21.0, 7980.0],
          },
          {
            period: '2025',
            figures: [360.0, 23.0, 8280.0],
          },
        ],
        insight:
          'Minnesota raised silage yield by two tons per acre in 2025. Even with 20,000 fewer acres, output increased by 300,000 tons.',
        check:
          'Compare harvested moisture and the period in storage before equating loads of silage.',
      },
      {
        label: 'South Dakota',
        path: '/countries/united-states/regions/south-dakota',
        code: 'US-SD',
        values: [
          {
            period: '2023',
            figures: [520.0, 17.0, 8840.0],
          },
          {
            period: '2024',
            figures: [410.0, 15.0, 6150.0],
          },
          {
            period: '2025',
            figures: [390.0, 17.0, 6630.0],
          },
        ],
        insight:
          'South Dakota regained two tons per acre in 2025, returning to its 2023 yield. Harvested acreage was still a quarter below 2023.',
        check:
          'Use acres actually cut for silage where a grower had a choice of grain or forage harvest.',
      },
    ],
    ref: 'nass11',
    crop: 'Corn silage',
    columns: [
      'Area (1,000 acres)',
      'Yield (US tons/acre)',
      'Output (1,000 US tons)',
    ],
    harvest: true,
  },
  {
    slug: 'winter-wheat-kansas-texas-nebraska',
    title: 'Winter wheat yields in Kansas, Texas and Nebraska',
    question: 'How did Kansas harvest more winter wheat from fewer acres?',
    answer:
      'Kansas raised yield from 43 to 51 bushels per acre between 2024 and 2025. Despite a 350,000-acre decline, output rose by 39.35 million bushels.',
    example:
      'At 43 bushels per acre, losing 350,000 harvested acres would have reduced production by 15.05 million bushels. The additional eight bushels on 6.8 million acres contributed 54.4 million. The difference reconciles the observed gain.',
    limit:
      'The winter wheat series excludes spring wheat and durum. State averages combine farms with different rainfall and irrigation access.',
    journal: 'plains-wheat-and-sorghum-yield-gaps',
    rows: [
      {
        label: 'Kansas',
        path: '/countries/united-states/regions/kansas',
        code: 'US-KS',
        values: [
          {
            period: '2023',
            figures: [5750.0, 35.0, 201250.0],
          },
          {
            period: '2024',
            figures: [7150.0, 43.0, 307450.0],
          },
          {
            period: '2025',
            figures: [6800.0, 51.0, 346800.0],
          },
        ],
        insight:
          'Kansas averaged 51 bushels of winter wheat per acre in 2025. Its 346.8 million bushels exceeded the 2023 crop by 145.55 million, with gains in both area and yield.',
        check:
          'Match county-level yield with harvested acreage and separate grain production from fields used for grazing.',
      },
      {
        label: 'Texas',
        path: '/countries/united-states/regions/texas',
        code: 'US-TX',
        values: [
          {
            period: '2023',
            figures: [2100.0, 37.0, 77700.0],
          },
          {
            period: '2024',
            figures: [2600.0, 31.0, 80600.0],
          },
          {
            period: '2025',
            figures: [2300.0, 37.0, 85100.0],
          },
        ],
        insight:
          'Texas winter wheat recovered to its 2023 yield of 37 bushels per acre. The additional 200,000 acres explain the 7.4 million bushel increase over 2023.',
        check:
          'Use harvested grain area for this comparison and check whether local fields were grazed out.',
      },
      {
        label: 'Nebraska',
        path: '/countries/united-states/regions/nebraska',
        code: 'US-NE',
        values: [
          {
            period: '2023',
            figures: [880.0, 42.0, 36960.0],
          },
          {
            period: '2024',
            figures: [920.0, 52.0, 47840.0],
          },
          {
            period: '2025',
            figures: [805.0, 47.0, 37835.0],
          },
        ],
        insight:
          'After a 2024 peak, Nebraska lost 115,000 winter wheat acres and five bushels per acre. Production returned to within a million bushels of 2023.',
        check:
          'Compare the winter crop with a regional series on the same harvest-year basis.',
      },
    ],
    ref: 'nass25',
    crop: 'Winter wheat',
    columns: ['Area (1,000 acres)', 'Yield (bu/acre)', 'Output (1,000 bu)'],
    harvest: true,
  },
  {
    slug: 'sorghum-kansas-texas-nebraska',
    title: 'Grain sorghum yields in Kansas, Texas and Nebraska',
    question: 'Which state added sorghum through yield alone?',
    answer:
      'Kansas harvested 2.8 million acres in both 2024 and 2025. An increase from 65 to 90 bushels per acre added 70 million bushels. Texas gained volume as yield fell.',
    example:
      'In Texas, the extra 450,000 acres valued at 62 bushels per acre added 27.9 million bushels. The nine-bushel decline on 1.9 million acres cost 17.1 million, leaving a gain of 10.8 million.',
    limit:
      'Only grain sorghum is included. Acres harvested for silage use a different yield unit and belong to a separate table.',
    journal: 'plains-wheat-and-sorghum-yield-gaps',
    rows: [
      {
        label: 'Kansas',
        path: '/countries/united-states/regions/kansas',
        code: 'US-KS',
        values: [
          {
            period: '2023',
            figures: [3250.0, 52.0, 169000.0],
          },
          {
            period: '2024',
            figures: [2800.0, 65.0, 182000.0],
          },
          {
            period: '2025',
            figures: [2800.0, 90.0, 252000.0],
          },
        ],
        insight:
          'A steady 2.8 million harvested acres made the yield contribution unusually clear in Kansas. Each additional bushel per acre added 2.8 million bushels in 2025.',
        check:
          'Use the grain series when assessing elevator supply. The forage series counts a different use.',
      },
      {
        label: 'Texas',
        path: '/countries/united-states/regions/texas',
        code: 'US-TX',
        values: [
          {
            period: '2023',
            figures: [1550.0, 49.0, 75950.0],
          },
          {
            period: '2024',
            figures: [1450.0, 62.0, 89900.0],
          },
          {
            period: '2025',
            figures: [1900.0, 53.0, 100700.0],
          },
        ],
        insight:
          'Texas expanded harvested grain sorghum area by 450,000 acres in 2025. The gain in area outweighed a nine-bushel decline in yield.',
        check:
          'Separate irrigated and rainfed local records before drawing conclusions about water productivity.',
      },
      {
        label: 'Nebraska',
        path: '/countries/united-states/regions/nebraska',
        code: 'US-NE',
        values: [
          {
            period: '2023',
            figures: [225.0, 73.0, 16425.0],
          },
          {
            period: '2024',
            figures: [260.0, 85.0, 22100.0],
          },
          {
            period: '2025',
            figures: [205.0, 87.0, 17835.0],
          },
        ],
        insight:
          'Nebraska gained two bushels per acre in 2025. With 55,000 fewer acres harvested, production still fell by 4.265 million bushels.',
        check:
          'A small state crop can concentrate deliveries around a few buyers. Check local handling capacity.',
      },
    ],
    ref: 'nass17',
    crop: 'Grain sorghum',
    columns: ['Area (1,000 acres)', 'Yield (bu/acre)', 'Output (1,000 bu)'],
    harvest: true,
  },
  {
    slug: 'spring-wheat-dakotas-minnesota',
    title: 'Spring wheat yields in Minnesota and the Dakotas',
    question: 'Where did spring wheat yield rise while the crop shrank?',
    answer:
      'Minnesota reached 69 bushels per acre in 2025, up from 68.5. Its harvested area fell by 80,000 acres and its crop declined by 4.93 million bushels.',
    example:
      'In South Dakota, both changes moved in the same direction. Five thousand more acres at 49 bushels contributed 245,000 bushels. Two more bushels on each of 640,000 acres added 1.28 million.',
    limit:
      'USDA calls this category other spring wheat. It excludes durum and winter wheat. The average does not establish a milling protein grade.',
    journal: 'plains-wheat-and-sorghum-yield-gaps',
    rows: [
      {
        label: 'North Dakota',
        path: '/countries/united-states/regions/north-dakota',
        code: 'US-ND',
        values: [
          {
            period: '2023',
            figures: [5490.0, 48.5, 266265.0],
          },
          {
            period: '2024',
            figures: [5260.0, 59.0, 310340.0],
          },
          {
            period: '2025',
            figures: [5030.0, 55.0, 276650.0],
          },
        ],
        insight:
          'North Dakota harvested 276.65 million bushels of other spring wheat in 2025. The yield fell by four bushels and the acreage declined for a second year.',
        check:
          'Keep durum separate and match protein specifications to the milling contract. A statewide average cannot describe a particular load.',
      },
      {
        label: 'South Dakota',
        path: '/countries/united-states/regions/south-dakota',
        code: 'US-SD',
        values: [
          {
            period: '2023',
            figures: [650.0, 43.0, 27950.0],
          },
          {
            period: '2024',
            figures: [635.0, 49.0, 31115.0],
          },
          {
            period: '2025',
            figures: [640.0, 51.0, 32640.0],
          },
        ],
        insight:
          'South Dakota gained 1.525 million spring wheat bushels in 2025. The yield improvement contributed 1.28 million of that change on the new area.',
        check:
          'Compare the appropriate class and use grain test results when estimating milling supply.',
      },
      {
        label: 'Minnesota',
        path: '/countries/united-states/regions/minnesota',
        code: 'US-MN',
        values: [
          {
            period: '2023',
            figures: [1260.0, 62.0, 78120.0],
          },
          {
            period: '2024',
            figures: [1180.0, 68.5, 80830.0],
          },
          {
            period: '2025',
            figures: [1100.0, 69.0, 75900.0],
          },
        ],
        insight:
          'Minnesota averaged 69 bushels of spring wheat per acre in 2025. Its 1.1 million harvested acres were the fewest of these three years.',
        check:
          'Look for the local split between spring wheat and other small grains when reviewing rotations.',
      },
    ],
    ref: 'nass27',
    crop: 'Other spring wheat',
    columns: ['Area (1,000 acres)', 'Yield (bu/acre)', 'Output (1,000 bu)'],
    harvest: true,
  },
  {
    slug: 'barley-north-dakota-minnesota',
    title: 'Barley yields in North Dakota and Minnesota',
    question: 'How far did North Dakota barley recover after 2024?',
    answer:
      'North Dakota harvested 28.08 million bushels in 2025, up 6.99 million from 2024. Yield rose to 78 bushels per acre, but output remained 12.39 million below 2023.',
    example:
      'Holding the 2024 yield steady on the additional 75,000 acres gives 5.55 million bushels. The remaining 1.44 million came from four more bushels on each of the 360,000 acres.',
    limit:
      'The barley total combines end uses. Malting acceptance depends on tests and specifications for the delivered grain.',
    journal: 'northern-oats-barley-and-sunflowers',
    rows: [
      {
        label: 'North Dakota',
        path: '/countries/united-states/regions/north-dakota',
        code: 'US-ND',
        values: [
          {
            period: '2023',
            figures: [570.0, 71.0, 40470.0],
          },
          {
            period: '2024',
            figures: [285.0, 74.0, 21090.0],
          },
          {
            period: '2025',
            figures: [360.0, 78.0, 28080.0],
          },
        ],
        insight:
          'An extra 75,000 acres and four more bushels per acre helped North Dakota regain 6.99 million bushels of barley in 2025.',
        check:
          'Obtain the accepted malting volume separately from the total grain harvest.',
      },
      {
        label: 'Minnesota',
        path: '/countries/united-states/regions/minnesota',
        code: 'US-MN',
        values: [
          {
            period: '2023',
            figures: [54.0, 74.0, 3996.0],
          },
          {
            period: '2024',
            figures: [21.0, 70.0, 1470.0],
          },
          {
            period: '2025',
            figures: [21.0, 75.0, 1575.0],
          },
        ],
        insight:
          'Minnesota held barley area at 21,000 acres in 2025. A five-bushel yield increase added 105,000 bushels.',
        check:
          'Check the scale of the local crop before treating a state average as a supply commitment.',
      },
    ],
    ref: 'nass21',
    crop: 'Barley',
    columns: ['Area (1,000 acres)', 'Yield (bu/acre)', 'Output (1,000 bu)'],
    harvest: true,
  },
  {
    slug: 'oats-iowa-minnesota-south-dakota',
    title: 'Oat yields in Iowa, Minnesota and South Dakota',
    question: 'Which state led oat yield while harvesting the fewest bushels?',
    answer:
      'Iowa averaged 92 bushels per acre in 2025. It harvested 4.6 million bushels, below Minnesota’s 14.355 million and South Dakota’s 11.61 million.',
    example:
      'A processor considering Iowa and Minnesota would see a five-bushel yield advantage in Iowa. Minnesota harvested 3.3 times as many acres, enough to supply just over three times Iowa’s volume before quality checks.',
    limit:
      'These acres were harvested for grain. Oats planted as cover or cut for forage cannot be counted as milling supply.',
    journal: 'northern-oats-barley-and-sunflowers',
    rows: [
      {
        label: 'Iowa',
        path: '/countries/united-states/regions/iowa',
        code: 'US-IA',
        values: [
          {
            period: '2023',
            figures: [95.0, 80.0, 7600.0],
          },
          {
            period: '2024',
            figures: [73.0, 82.0, 5986.0],
          },
          {
            period: '2025',
            figures: [50.0, 92.0, 4600.0],
          },
        ],
        insight:
          'Iowa raised oat yield from 80 to 92 bushels over the three harvests. The grain area nearly halved, leaving three million fewer bushels.',
        check:
          'Check whether an oat field was harvested for grain, cut for forage or used for cover.',
      },
      {
        label: 'Minnesota',
        path: '/countries/united-states/regions/minnesota',
        code: 'US-MN',
        values: [
          {
            period: '2023',
            figures: [87.0, 77.0, 6699.0],
          },
          {
            period: '2024',
            figures: [140.0, 88.0, 12320.0],
          },
          {
            period: '2025',
            figures: [165.0, 87.0, 14355.0],
          },
        ],
        insight:
          'In 2025 another 25,000 acres more than offset a one-bushel yield decline. Minnesota added 2.035 million bushels of oats.',
        check:
          'Check test weight and hull content before interpreting the volume as milling material.',
      },
      {
        label: 'South Dakota',
        path: '/countries/united-states/regions/south-dakota',
        code: 'US-SD',
        values: [
          {
            period: '2023',
            figures: [69.0, 74.0, 5106.0],
          },
          {
            period: '2024',
            figures: [88.0, 88.0, 7744.0],
          },
          {
            period: '2025',
            figures: [135.0, 86.0, 11610.0],
          },
        ],
        insight:
          'South Dakota’s oat harvest grew to 11.61 million bushels in 2025. Area expanded by 47,000 acres while yield eased by two bushels.',
        check:
          'Use the grain-harvested acreage when comparing nearby oat suppliers.',
      },
    ],
    ref: 'nass19',
    crop: 'Oats',
    columns: ['Area (1,000 acres)', 'Yield (bu/acre)', 'Output (1,000 bu)'],
    harvest: true,
  },
  {
    slug: 'oil-sunflower-north-south-dakota',
    title: 'Oil sunflower yields in the Dakotas',
    question: 'How did a near tie in 2024 become a 137.1 million pound gap?',
    answer:
      'South Dakota averaged 1,960 pounds per acre in 2025, 20 more than North Dakota. North Dakota harvested 75,000 extra acres and led production by 137.1 million pounds.',
    example:
      'At South Dakota’s yield, the additional 75,000 acres represent 147 million pounds. Deduct 20 pounds on each of North Dakota’s 495,000 acres and the difference falls to 137.1 million.',
    limit:
      'Use the oil type rows. The weight is harvested seed. Oil recovery also depends on seed composition and extraction.',
    journal: 'northern-oats-barley-and-sunflowers',
    rows: [
      {
        label: 'North Dakota',
        path: '/countries/united-states/regions/north-dakota',
        code: 'US-ND',
        values: [
          {
            period: '2023',
            figures: [490.0, 1970.0, 965300.0],
          },
          {
            period: '2024',
            figures: [223.0, 1800.0, 401400.0],
          },
          {
            period: '2025',
            figures: [495.0, 1940.0, 960300.0],
          },
        ],
        insight:
          'North Dakota oil sunflower acreage more than doubled from 2024 to 2025. Seed production returned to within five million pounds of 2023.',
        check:
          'Separate oil and confectionery types and verify seed oil content for the intended crushing market.',
      },
      {
        label: 'South Dakota',
        path: '/countries/united-states/regions/south-dakota',
        code: 'US-SD',
        values: [
          {
            period: '2023',
            figures: [440.0, 1650.0, 726000.0],
          },
          {
            period: '2024',
            figures: [236.0, 1700.0, 401200.0],
          },
          {
            period: '2025',
            figures: [420.0, 1960.0, 823200.0],
          },
        ],
        insight:
          'South Dakota led the pair on yield in 2025 after trailing in both earlier years. Production rose by 422 million pounds from 2024.',
        check:
          'Inspect the grower’s delivery terms for the seed type and oil premium.',
      },
    ],
    ref: 'nass48',
    crop: 'Oil sunflower',
    columns: ['Area (1,000 acres)', 'Yield (lb/acre)', 'Output (1,000 lb)'],
    harvest: true,
  },
  {
    slug: 'sugarbeets-minnesota-north-dakota-nebraska',
    title: 'Sugarbeet yields in Minnesota, North Dakota and Nebraska',
    question: 'Did the highest root yield translate into the most beets?',
    answer:
      'North Dakota led this group at 33.2 US tons per acre in 2025. Minnesota averaged 29.9 but harvested 12.468 million tons, 5.579 million above North Dakota.',
    example:
      'Minnesota harvested 417,000 acres against North Dakota’s 207,500. Nebraska’s yield came within 0.2 ton of Minnesota’s, but its acreage was about one ninth as large. Factory throughput also depends on delivery dates and storage.',
    limit:
      'US short tons measure harvested roots. Sugar concentration and factory recovery are needed to estimate refined output. Published yields and tonnage are rounded separately.',
    journal: 'peanuts-cotton-and-sugarbeet-harvests',
    rows: [
      {
        label: 'Minnesota',
        path: '/countries/united-states/regions/minnesota',
        code: 'US-MN',
        values: [
          {
            period: '2023',
            figures: [425.5, 30.1, 12808.0],
          },
          {
            period: '2024',
            figures: [400.7, 29.5, 11821.0],
          },
          {
            period: '2025',
            figures: [417.0, 29.9, 12468.0],
          },
        ],
        insight:
          'Minnesota’s 2025 sugarbeet harvest rose by 647,000 tons. A gain of 16,300 harvested acres accompanied a 0.4-ton increase in yield.',
        check:
          'For a processing campaign, compare the pounds of recoverable sugar per ton and the time roots spend in piles.',
      },
      {
        label: 'North Dakota',
        path: '/countries/united-states/regions/north-dakota',
        code: 'US-ND',
        values: [
          {
            period: '2023',
            figures: [227.0, 28.9, 6560.0],
          },
          {
            period: '2024',
            figures: [211.9, 31.5, 6675.0],
          },
          {
            period: '2025',
            figures: [207.5, 33.2, 6889.0],
          },
        ],
        insight:
          'North Dakota’s root yield rose for a second year, reaching 33.2 tons per acre. Output climbed even as harvested acreage shrank.',
        check:
          'Match fields to the factory delivery area before using statewide tonnage to estimate throughput.',
      },
      {
        label: 'Nebraska',
        path: '/countries/united-states/regions/nebraska',
        code: 'US-NE',
        values: [
          {
            period: '2023',
            figures: [46.6, 28.6, 1333.0],
          },
          {
            period: '2024',
            figures: [46.7, 30.5, 1424.0],
          },
          {
            period: '2025',
            figures: [45.8, 29.7, 1360.0],
          },
        ],
        insight:
          'Nebraska lost 64,000 tons of sugarbeets in 2025. Both root yield and harvested area slipped from the previous season.',
        check:
          'Check the delivery schedule and actual root quality before sizing a processing run.',
      },
    ],
    ref: 'nass67',
    crop: 'Sugarbeets',
    columns: [
      'Area (1,000 acres)',
      'Yield (US tons/acre)',
      'Output (1,000 US tons)',
    ],
    harvest: true,
  },
  {
    slug: 'peanuts-florida-texas',
    title: 'Peanut yields in Florida and Texas',
    question: 'How could Florida grow more peanuts on 95,000 fewer acres?',
    answer:
      'Florida averaged 3,900 pounds per acre in 2025 and Texas averaged 2,450. Florida harvested 651.3 million pounds, ahead by 9.4 million.',
    example:
      'At the Texas yield, Florida’s smaller area would cost 232.75 million pounds. Its 1,450-pound advantage over 167,000 acres instead contributed 242.15 million. The net difference was small despite the large yield spread.',
    limit:
      'These are farm production weights. The saleable kernel fraction must be estimated separately with shelling and grade records.',
    journal: 'peanuts-cotton-and-sugarbeet-harvests',
    rows: [
      {
        label: 'Florida',
        path: '/countries/united-states/regions/florida',
        code: 'US-FL',
        values: [
          {
            period: '2023',
            figures: [152.0, 3440.0, 522880.0],
          },
          {
            period: '2024',
            figures: [157.0, 3500.0, 549500.0],
          },
          {
            period: '2025',
            figures: [167.0, 3900.0, 651300.0],
          },
        ],
        insight:
          'Florida produced 651.3 million pounds of peanuts in 2025. An extra 10,000 acres and 400 more pounds per acre increased output by 101.8 million pounds.',
        check:
          'A sheller needs local grade and outturn data to convert the field harvest into marketable kernels.',
      },
      {
        label: 'Texas',
        path: '/countries/united-states/regions/texas',
        code: 'US-TX',
        values: [
          {
            period: '2023',
            figures: [165.0, 2780.0, 458700.0],
          },
          {
            period: '2024',
            figures: [205.0, 2680.0, 549400.0],
          },
          {
            period: '2025',
            figures: [262.0, 2450.0, 641900.0],
          },
        ],
        insight:
          'In Texas, an extra 57,000 acres lifted production by 92.5 million pounds in 2025 as yield declined.',
        check:
          'Use the harvested area for peanuts and verify the grade mix delivered to each buying point.',
      },
    ],
    ref: 'nass46',
    crop: 'Peanuts',
    columns: ['Area (1,000 acres)', 'Yield (lb/acre)', 'Output (1,000 lb)'],
    harvest: true,
  },
  {
    slug: 'upland-cotton-florida-texas-kansas',
    title: 'Upland cotton yields in Florida, Texas and Kansas',
    question:
      'Where did lint yield and bale production move in opposite directions?',
    answer:
      'Texas produced 5 million bales of upland cotton in 2025 as lint yield fell to 600 pounds per acre. Florida and Kansas raised yield but each produced fewer bales.',
    example:
      'Multiply the Texas yield of 600 pounds by 4 million acres. Dividing the resulting 2.4 billion pounds by 480 pounds per bale gives 5 million bales. Small differences in other states reflect independent rounding.',
    limit:
      'These rows cover upland cotton only. Yield is pounds of lint per harvested acre and output is in 480-pound bales. American Pima cotton is reported separately.',
    journal: 'peanuts-cotton-and-sugarbeet-harvests',
    rows: [
      {
        label: 'Florida',
        path: '/countries/united-states/regions/florida',
        code: 'US-FL',
        values: [
          {
            period: '2023',
            figures: [87.0, 612.0, 111.0],
          },
          {
            period: '2024',
            figures: [82.0, 697.0, 119.0],
          },
          {
            period: '2025',
            figures: [59.0, 936.0, 115.0],
          },
        ],
        insight:
          'Florida’s cotton yield rose 239 pounds per acre in 2025. A smaller harvested area still left output 4,000 bales below 2024.',
        check:
          'Use the upland lint series and compare gin receipts in equivalent 480-pound bales.',
      },
      {
        label: 'Texas',
        path: '/countries/united-states/regions/texas',
        code: 'US-TX',
        values: [
          {
            period: '2023',
            figures: [2100.0, 618.0, 2705.0],
          },
          {
            period: '2024',
            figures: [2950.0, 656.0, 4030.0],
          },
          {
            period: '2025',
            figures: [4000.0, 600.0, 5000.0],
          },
        ],
        insight:
          'Texas added 1.05 million harvested acres of upland cotton in 2025. Despite a decline of 56 pounds per acre, production reached five million bales.',
        check:
          'Keep American Pima cotton separate and check lint quality by lot before estimating deliverable bales.',
      },
      {
        label: 'Kansas',
        path: '/countries/united-states/regions/kansas',
        code: 'US-KS',
        values: [
          {
            period: '2023',
            figures: [93.0, 769.0, 149.0],
          },
          {
            period: '2024',
            figures: [124.0, 778.0, 201.0],
          },
          {
            period: '2025',
            figures: [81.0, 948.0, 160.0],
          },
        ],
        insight:
          'Kansas had the highest 2025 lint yield in this group. Its harvested area fell by 43,000 acres, bringing production down to 160,000 bales.',
        check:
          'Compare the number of bales on the same weight basis when reconciling local reports.',
      },
    ],
    ref: 'nass61',
    crop: 'Upland cotton',
    columns: ['Area (1,000 acres)', 'Yield (lb/acre)', 'Output (1,000 bales)'],
    harvest: true,
  },
];
