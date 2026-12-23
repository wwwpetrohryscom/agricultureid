import { usArticles, usSources, usHarvests } from './us-harvests';
import { yieldArticles, yieldSources, yieldStudies } from './specialization';
export const REGIONAL_REVIEWED = '2026-12-23';
export const regionalArticles = {
  ...usArticles,
  ...yieldArticles,
  'wheat-output-and-sales-on-the-prairies-and-in-australia':
    'What a wheat buyer can learn from two close sales totals',
  'orange-and-sugarcane-scale-versus-yield':
    'Why a larger harvest can mean two different things',
  'regional-cereal-area-and-output-in-france-and-germany':
    'When more cereal hectares deliver less grain',
  'reading-three-cereal-harvests-in-europe':
    'How one harvest changes the case for a grain supplier',
} as const;
export const regionalSources = {
  ...usSources,
  ...yieldSources,
  abs: {
    organization: 'Australian Bureau of Statistics',
    title: 'Australian Agriculture, Broadacre Crops, 2023–24',
    url: 'https://www.abs.gov.au/statistics/industry/agriculture/australian-agriculture-broadacre-crops/2023-24',
    note: 'Wheat production sold by state in 2022–23 and 2023–24, in thousand tonnes.',
  },
  statcan: {
    organization: 'Statistics Canada',
    title:
      'Principal field crops, November 2024 estimates, released 5 December 2024',
    url: 'https://www150.statcan.gc.ca/n1/daily-quotidien/241205/dq241205b-eng.htm',
    note: 'Provincial wheat output, harvested acres and yield in the December release.',
  },
  ibge: {
    organization: 'IBGE',
    title:
      'Produção Agrícola Municipal, table 1613, oranges in Bahia and São Paulo',
    url: 'https://apisidra.ibge.gov.br/values/t/1613/n3/29,35/v/216,214,112/p/2025/c82/2733',
    note: 'Area harvested, production and mean yield of oranges in 2025, state codes 29 and 35.',
  },
  des: {
    organization:
      'Directorate of Economics and Statistics, Government of India',
    title: 'Agricultural Statistics at a Glance 2023, table 2.21(b)',
    url: 'https://nccd.gov.in/uploads/Agricultural_Statistics_at_a_Glance_2023_64c3ac54bf.pdf#page=147',
    note: 'Sugarcane area, production and reported yield by state for 2022–23.',
  },
  estat: {
    organization: 'Eurostat',
    title:
      'Regional crop production, apro_cpshr, cereals for grain including seed (C0000)',
    url: 'https://ec.europa.eu/eurostat/databrowser/view/apro_cpshr/default/table',
    note: 'Regional cereal area and harvested production at EU standard humidity, 2022–24. The German output series carry the definition flag d.',
  },
  eu2022: {
    organization: 'Eurostat',
    title: 'C0000 regional observations for 2022',
    url: 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/apro_cpshr?lang=en&crops=C0000&time=2022',
    note: 'Area, production and observation flags in 2022.',
  },
  eu2023: {
    organization: 'Eurostat',
    title: 'C0000 regional observations for 2023',
    url: 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/apro_cpshr?lang=en&crops=C0000&time=2023',
    note: 'Area, production and observation flags in 2023.',
  },
  eu2024: {
    organization: 'Eurostat',
    title: 'C0000 regional observations for 2024',
    url: 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/apro_cpshr?lang=en&crops=C0000&time=2024',
    note: 'Area, production and observation flags in 2024.',
  },
} as const;
export type Observation = {
  period: string;
  figures: number[];
  base?: number;
  production?: number;
  flag?: string;
};
export interface RegionalRow {
  label: string;
  path: string;
  code?: string;
  insight: string;
  check: string;
  values: [Observation, ...Observation[]];
}
export interface RegionalStudy {
  slug: string;
  title: string;
  question: string;
  answer: string;
  example: string;
  limit: string;
  journal: keyof typeof regionalArticles;
  rows: [RegionalRow, RegionalRow, ...RegionalRow[]];
  ref: keyof typeof regionalSources;
  crop: string;
  columns: string[];
  harvest?: true;
  specialization?: { basis: string; method: string };
}
export const regionalStudies: RegionalStudy[] = [
  ...usHarvests,
  ...yieldStudies,
  {
    slug: 'new-south-wales-western-australia-wheat',
    title: 'New South Wales vs Western Australia wheat sales',
    question: 'How close were the two states as sources of wheat in 2023–24?',
    answer:
      'Western Australia sold 89,000 tonnes more wheat than New South Wales in 2023–24. A season earlier the gap was 3.488 million tonnes.',
    example:
      'Subtract the New South Wales volume from the Western Australian one for each season. The gap narrowed because sales fell by 6.207 million tonnes in the west and 2.808 million in New South Wales. Both states sold less.',
    limit:
      'The ABS series measures levied wheat sold. A buyer still needs grade, delivery month and terminal capacity. These sales cannot establish yield per planted hectare.',
    journal: 'wheat-output-and-sales-on-the-prairies-and-in-australia',
    rows: [
      {
        path: '/countries/australia/regions/new-south-wales',
        label: 'New South Wales',
        insight:
          'New South Wales moved much closer to the western total while selling 2.808 million fewer tonnes. Its share of the two-state market rose even as physical supply fell.',
        check:
          'Split a proposed purchase by grain grade and receival site. Compare the available rail or road slots during the delivery month with the tonnes offered.',
        values: [
          {
            period: '2022–23',
            figures: [11195],
          },
          {
            period: '2023–24',
            figures: [8387],
          },
        ],
      },
      {
        path: '/countries/australia/regions/western-australia',
        label: 'Western Australia',
        insight:
          'Western Australia sold about 42% less wheat in the second season. Its narrow lead in sales masks a large change in the volume available across the state.',
        check:
          'Request separate figures for each port catchment. Match the shipping window to stocks already graded at the nominated terminal before counting inland grain.',
        values: [
          {
            period: '2022–23',
            figures: [14683],
          },
          {
            period: '2023–24',
            figures: [8476],
          },
        ],
      },
    ],
    ref: 'abs',
    crop: 'Wheat sold',
    columns: ['Sold (1,000 t)'],
  },
  {
    slug: 'alberta-saskatchewan-wheat',
    title: 'Alberta vs Saskatchewan wheat production',
    question: 'Where did more wheat come from, and where was yield higher?',
    answer:
      'In the November 2024 estimates, Saskatchewan produced 16.5 million tonnes to Alberta’s 9.9 million. Alberta averaged 4.9 more bushels per acre.',
    example:
      'Saskatchewan harvested about 1.86 times as many acres. Its larger footprint outweighed a lower yield per acre. A mill assessing supply should ask how much of that crop met its grade.',
    limit:
      'These are the rounded December 2024 release figures for all wheat. Use the same estimate vintage and wheat class on both sides when updating the comparison.',
    journal: 'wheat-output-and-sales-on-the-prairies-and-in-australia',
    rows: [
      {
        path: '/countries/canada/regions/alberta',
        label: 'Alberta',
        insight:
          'Alberta averaged 47.9 bushels per harvested acre in this estimate. A yield advantage over Saskatchewan coexisted with a smaller pool of grain.',
        check:
          'Separate spring wheat from durum in the intended delivery district. Compare local class yields and the share that meets the mill’s protein requirement.',
        values: [
          {
            period: '2024',
            figures: [7.6, 9.9, 47.9],
          },
        ],
      },
      {
        path: '/countries/canada/regions/saskatchewan',
        label: 'Saskatchewan',
        insight:
          'Saskatchewan’s estimated 6.6 million tonne output advantage came with 6.5 million additional harvested acres. The provincial average combines several wheat classes.',
        check:
          'Match the class and grade to the buyer first. Then check elevator receipts for the delivery period so that the province’s total is not counted as uncommitted stock.',
        values: [
          {
            period: '2024',
            figures: [14.1, 16.5, 43],
          },
        ],
      },
    ],
    ref: 'statcan',
    crop: 'All wheat',
    columns: [
      'Harvested (million acres)',
      'Output (million t)',
      'Yield (bu/acre)',
    ],
  },
  {
    slug: 'bahia-sao-paulo-oranges',
    title: 'Bahia vs São Paulo orange production',
    question:
      'How much of São Paulo’s orange harvest advantage comes from area?',
    answer:
      'In 2025 São Paulo harvested about 6.61 times the orange area of Bahia and averaged 2.66 times its yield. Together these explain a 17.58-fold output gap.',
    example:
      'Divide 347,958 hectares by 52,675, then compare 35,262 with 13,253 kg per hectare. Multiplying the unrounded ratios approximates the production ratio. IBGE rounds the published yields.',
    limit:
      'The figures cover oranges. They combine orchards of different ages and destinations. Fruit tonnes alone cannot establish juice recovery or the volume suitable for fresh sale.',
    journal: 'orange-and-sugarcane-scale-versus-yield',
    rows: [
      {
        path: '/countries/brazil/regions/bahia',
        label: 'Bahia',
        insight:
          'Bahia harvested nearly 700,000 tonnes of oranges. A state mean of 13,253 kg per hectare makes a useful reference for an orchard survey only when the sample also covers bearing orchards.',
        check:
          'For a packing project, separate mature blocks from new plantings. Ask for the share of the harvest that passed fresh-market grading in each municipality.',
        values: [
          {
            period: '2025',
            figures: [52675, 698116, 13253],
          },
        ],
      },
      {
        path: '/countries/brazil/regions/sao-paulo',
        label: 'São Paulo',
        insight:
          'São Paulo combined a large harvested footprint with a mean above 35 tonnes of oranges per hectare. For a processor, the next unknown is how much fruit reaches plants in the target catchment.',
        check:
          'Compare contracted fruit and processing recovery by month. Keep tonnes of fruit, juice volume and soluble solids in separate columns.',
        values: [
          {
            period: '2025',
            figures: [347958, 12269593, 35262],
          },
        ],
      },
    ],
    ref: 'ibge',
    crop: 'Oranges',
    columns: ['Harvested (ha)', 'Output (t)', 'Yield (kg/ha)'],
  },
  {
    slug: 'gujarat-uttar-pradesh-sugarcane',
    title: 'Gujarat vs Uttar Pradesh sugarcane',
    question: 'Does cane yield explain the difference in state output?',
    answer:
      'Uttar Pradesh produced about 16.66 times Gujarat’s sugarcane in 2022–23. Its reported yield was only 7.9% higher. Most of the difference lies in crop area.',
    example:
      'Compare 224.25 with 13.46 million tonnes, then 80,244 with 74,344 kg per hectare. Area is rounded to hundredths of a million hectares. Use the reported yield for each state.',
    limit:
      'The table measures harvested cane. Sugar output also depends on the share crushed and the recovery rate. The adjacent irrigation column refers to 2021–22.',
    journal: 'orange-and-sugarcane-scale-versus-yield',
    rows: [
      {
        path: '/countries/india/regions/gujarat',
        label: 'Gujarat',
        insight:
          'Gujarat’s area rounds to 0.18 million hectares. Dividing the rounded crop total by that figure gives a slightly different result from the official 74,344 kg per hectare.',
        check:
          'Keep the reported yield and request district-level cane arrivals for the crushing season. Separate tonnes delivered to mills from total cane grown.',
        values: [
          {
            period: '2022–23',
            figures: [0.18, 13.46, 74344],
          },
        ],
      },
      {
        path: '/countries/india/regions/uttar-pradesh',
        label: 'Uttar Pradesh',
        insight:
          'Uttar Pradesh accounted for 45.71% of Indian cane production in this table. The statewide share indicates scale but leaves the distance from a given mill unresolved.',
        check:
          'Map cane supply to the mill’s collection radius. Reconcile weekly arrivals with operating days and actual recovery before estimating sugar output.',
        values: [
          {
            period: '2022–23',
            figures: [2.79, 224.25, 80244],
          },
        ],
      },
    ],
    ref: 'des',
    crop: 'Sugarcane',
    columns: ['Area (million ha)', 'Output (million t)', 'Yield (kg/ha)'],
  },
  {
    slug: 'bretagne-occitanie-cereals',
    title: 'Bretagne vs Occitanie cereal production',
    question: 'Which French region harvested more grain on less land?',
    answer:
      'Bretagne produced 425,400 tonnes more grain than Occitanie in 2024 on 78,350 fewer hectares. The output lead held in all three harvests shown.',
    example:
      'In 2023 the output gap was 404,010 tonnes. In 2024 both regions harvested less, yet the gap grew slightly. Bretagne’s higher tonnes per hectare more than offset its smaller cereal area.',
    limit:
      'FRJ includes both Languedoc-Roussillon and Midi-Pyrénées. Comparing just one with Bretagne changes the question. The cereal mix can also differ between regions.',
    journal: 'regional-cereal-area-and-output-in-france-and-germany',
    rows: [
      {
        path: '/countries/france/regions/bretagne',
        label: 'Bretagne',
        insight:
          'Bretagne’s highest output in the three observations came in 2023, when its cereal area was smallest. A year later area rose by 5,740 hectares while output fell by 252,410 tonnes.',
        check:
          'For a feed plan, separate grain retained on farms from marketed grain. Compare the same cereal species and moisture standard at the intended collection sites.',
        values: [
          {
            period: '2022',
            figures: [588.75, 4191.6, 7.12],
          },
          {
            period: '2023',
            figures: [570.83, 4272.0, 7.48],
          },
          {
            period: '2024',
            figures: [576.57, 4019.59, 6.97],
          },
        ],
        code: 'FRH0',
      },
      {
        path: '/countries/france/regions/occitanie',
        label: 'Occitanie',
        insight:
          'Occitanie’s aggregate rose from 4.44 to 5.57 tonnes per hectare between 2022 and 2023. The next harvest stayed close to that ratio even as cereal area contracted.',
        check:
          'Pull separate series for FRJ1 and FRJ2. Check which subregion supplies the target grain before using the regional average in a milling plan.',
        values: [
          {
            period: '2022',
            figures: [681.88, 3029.71, 4.44],
          },
          {
            period: '2023',
            figures: [694.06, 3867.99, 5.57],
          },
          {
            period: '2024',
            figures: [654.92, 3594.19, 5.49],
          },
        ],
        code: 'FRJ',
      },
    ],
    ref: 'estat',
    crop: 'Grain cereals',
    columns: ['Area (1,000 ha)', 'Harvest (1,000 t)', 'Calculated t/ha'],
  },
  {
    slug: 'baden-wurttemberg-schleswig-holstein-cereals',
    title: 'Baden-Württemberg vs Schleswig-Holstein cereals',
    question: 'Does a higher grain harvest per hectare mean more total supply?',
    answer:
      'Schleswig-Holstein reached 7.47 tonnes per hectare in 2024 against 6.60 in Baden-Württemberg. Baden-Württemberg harvested 922,000 tonnes more grain.',
    example:
      'The southern state had 175,700 additional hectares of cereals. Its area advantage outweighed the lower aggregate tonnes per hectare. Both states recorded smaller harvests each year in this window.',
    limit:
      'Eurostat marks both German production series “d” for a different definition. Preserve the flag when exporting figures and examine the national notes before making cross-border comparisons.',
    journal: 'regional-cereal-area-and-output-in-france-and-germany',
    rows: [
      {
        path: '/countries/germany/regions/baden-wurttemberg',
        label: 'Baden-Württemberg',
        insight:
          'Baden-Württemberg’s cereal area fell from 469,200 to 449,000 hectares across the window. Output fell by more than 400,000 tonnes, so the change in area explains only part of the decline.',
        check:
          'Use the state total DE1 when assessing regional supply. Check the mix of grains and the share committed locally before translating the harvest into possible deliveries.',
        values: [
          {
            period: '2022',
            figures: [469.2, 3368.4, 7.18],
          },
          {
            period: '2023',
            figures: [467.8, 3248.3, 6.94],
          },
          {
            period: '2024',
            figures: [449.0, 2964.6, 6.6],
          },
        ],
        code: 'DE1',
      },
      {
        path: '/countries/germany/regions/schleswig-holstein',
        label: 'Schleswig-Holstein',
        insight:
          'Schleswig-Holstein’s grain output fell by 683,300 tonnes from 2022 to 2024. The reduction combines fewer cereal hectares with a lower aggregate harvest per hectare.',
        check:
          'Keep the DEF series and its definition flag together. Compare individual cereal types over a longer window before treating the first season’s 8.91 tonnes per hectare as a benchmark.',
        values: [
          {
            period: '2022',
            figures: [306.0, 2725.9, 8.91],
          },
          {
            period: '2023',
            figures: [295.8, 2224.0, 7.52],
          },
          {
            period: '2024',
            figures: [273.3, 2042.6, 7.47],
          },
        ],
        code: 'DEF',
      },
    ],
    ref: 'estat',
    crop: 'Grain cereals',
    columns: ['Area (1,000 ha)', 'Harvest (1,000 t)', 'Calculated t/ha'],
  },
  {
    slug: 'greater-poland-mazovia-cereals',
    title: 'Greater Poland vs Mazovia grain harvests',
    question: 'How much of the grain supply gap comes from planted scale?',
    answer:
      'In 2024 Greater Poland had about 13% more cereal area than Mazovia and harvested about 51% more grain. The mix of crops and output per hectare matter too.',
    example:
      'The 109,000 hectare difference explains about 442,000 tonnes at Mazovia’s 2024 aggregate rate. The actual gap was 1.761 million tonnes. The remainder combines crop mix and per-crop yield differences.',
    limit:
      'Use the full PL9 macroregion for Mazovia. PL92 alone excludes the Warsaw capital region. This calculation holds the aggregate rate fixed and cannot isolate a management effect.',
    journal: 'reading-three-cereal-harvests-in-europe',
    rows: [
      {
        path: '/countries/poland/regions/greater-poland',
        label: 'Greater Poland',
        insight:
          'Greater Poland harvested 18,280 more tonnes in 2024 than in 2023 with 17,360 fewer cereal hectares. The small increase in output hides a change in the average return per hectare.',
        check:
          'Ask for a crop-by-crop breakdown in Wielkopolskie. A feed buyer can then compare the relevant grains with local feed demand and contracted volumes.',
        values: [
          {
            period: '2022',
            figures: [971.64, 4984.08, 5.13],
          },
          {
            period: '2023',
            figures: [972.0, 5169.97, 5.32],
          },
          {
            period: '2024',
            figures: [954.64, 5188.25, 5.43],
          },
        ],
        code: 'PL41',
      },
      {
        path: '/countries/poland/regions/mazovia',
        label: 'Mazovia',
        insight:
          'Mazovia recorded just over four tonnes of grain per hectare in each of the three seasons. The 2024 total includes 470,530 tonnes from the Warsaw capital region.',
        check:
          'Use PL9 or combine the two component regions once. Add their production and area separately before dividing. A simple mean would overweight the smaller component.',
        values: [
          {
            period: '2022',
            figures: [831.27, 3367.61, 4.05],
          },
          {
            period: '2023',
            figures: [834.55, 3353.95, 4.02],
          },
          {
            period: '2024',
            figures: [845.64, 3427.64, 4.05],
          },
        ],
        code: 'PL9',
      },
    ],
    ref: 'estat',
    crop: 'Grain cereals',
    columns: ['Area (1,000 ha)', 'Harvest (1,000 t)', 'Calculated t/ha'],
  },
  {
    slug: 'italy-spain-regional-cereals',
    title: 'Cereal potential in four regions of Italy and Spain',
    question:
      'Which region led on cereal volume and which on tonnes per hectare?',
    answer:
      'Castilla-La Mancha harvested the most grain of the four in 2024. Veneto had the highest output per hectare, with 7.44 tonnes across its cereal mix.',
    example:
      'Veneto and Andalusia differed by only 27,110 tonnes in 2024. Andalusia used more than twice the cereal area. Matching the two on volume alone hides the difference in land use.',
    limit:
      'These four territories are selected examples. Their cereal totals combine different grains. Compare the same species and water regime before using any figure for field planning.',
    journal: 'reading-three-cereal-harvests-in-europe',
    rows: [
      {
        path: '/countries/italy/regions/apulia',
        label: 'Apulia',
        insight:
          'Apulia’s aggregate remained between 2.29 and 2.35 tonnes per hectare across the three harvests. The narrow spread applies to the combined cereal area.',
        check:
          'For a pasta supply assessment, isolate durum wheat in the Puglia series. Request protein and quality results for the delivery catchment before estimating milling supply.',
        values: [
          {
            period: '2022',
            figures: [405.75, 928.5, 2.29],
          },
          {
            period: '2023',
            figures: [405.01, 953.47, 2.35],
          },
          {
            period: '2024',
            figures: [393.69, 904.64, 2.3],
          },
        ],
        code: 'ITF4',
      },
      {
        path: '/countries/italy/regions/veneto',
        label: 'Veneto',
        insight:
          'Veneto produced more grain than Apulia in every year shown despite a smaller cereal area. The 2024 harvest was 533,840 tonnes below its 2023 total.',
        check:
          'Separate grain maize and small grains, then compare irrigated and rainfed parcels within each crop. Use these groups to test how a change of mix affects the average.',
        values: [
          {
            period: '2022',
            figures: [289.77, 1990.2, 6.87],
          },
          {
            period: '2023',
            figures: [296.94, 2471.11, 8.32],
          },
          {
            period: '2024',
            figures: [260.25, 1937.27, 7.44],
          },
        ],
        code: 'ITH3',
      },
      {
        path: '/countries/spain/regions/andalusia',
        label: 'Andalusia',
        insight:
          'Andalusia’s grain harvest more than doubled from 2023 to 2024 while its cereal area fell by 12,320 hectares. A single year gives a fragile picture of available volume.',
        check:
          'Check rainfed and irrigated harvests separately. Match any proposed expansion to a documented water allocation for the season and district under review.',
        values: [
          {
            period: '2022',
            figures: [616.85, 1415.71, 2.3],
          },
          {
            period: '2023',
            figures: [623.38, 789.52, 1.27],
          },
          {
            period: '2024',
            figures: [611.06, 1910.16, 3.13],
          },
        ],
        code: 'ES61',
      },
      {
        path: '/countries/spain/regions/castilla-la-mancha',
        label: 'Castilla-La Mancha',
        insight:
          'Castilla-La Mancha exceeded 3.5 million tonnes in two of the three seasons. In 2023 it produced around 1.5 million tonnes on almost the same area as in 2024.',
        check:
          'Compare district-level harvests for the low and high seasons. For storage planning, separate peak receiving capacity from the minimum annual volume needed to operate.',
        values: [
          {
            period: '2022',
            figures: [1318.42, 3568.91, 2.71],
          },
          {
            period: '2023',
            figures: [1273.34, 1501.83, 1.18],
          },
          {
            period: '2024',
            figures: [1272.04, 3673.53, 2.89],
          },
        ],
        code: 'ES42',
      },
    ],
    ref: 'estat',
    crop: 'Grain cereals',
    columns: ['Area (1,000 ha)', 'Harvest (1,000 t)', 'Calculated t/ha'],
  },
];
export const regionalPath = (study: RegionalStudy) =>
  '/compare/regions/' + study.slug;
export function regionalProfiles(path: string) {
  return regionalStudies.flatMap((study) => {
    const row = study.rows.find((r) => r.path === path);
    return row ? [{ study, row }] : [];
  });
}
export function regionalProfile(path: string) {
  return regionalProfiles(path)[0];
}
export function regionalDescription(path: string) {
  const entry = regionalProfile(path);
  if (!entry) return;
  const { row, study } = entry;
  if (study.harvest) {
    const crops = regionalProfiles(path).map(({ study: s }) =>
      s.crop.toLowerCase(),
    );
    return (
      row.label +
      ' crop yields, harvested acres and production for ' +
      periodRange(row) +
      '. Compare ' +
      new Intl.ListFormat('en').format(crops) +
      ' using USDA NASS data.'
    );
  }
  if (study.specialization)
    return (
      row.label +
      ' ' +
      study.crop.toLowerCase() +
      ' yield and area share, ' +
      periodRange(row) +
      '. Compare crop specialization, production and regional farming systems.'
    );
  return (
    row.label +
    ' agriculture and ' +
    study.crop.toLowerCase() +
    ' statistics for ' +
    periodRange(row) +
    '. Compare regional results, local production systems and constraints on supply.'
  );
}
export function periodRange(row: RegionalRow) {
  const first = row.values[0].period;
  const last = row.values.at(-1)!.period;
  return first === last ? first : first + ' to ' + last;
}
export function regionalCsv(study: RegionalStudy) {
  const source = regionalSources[study.ref];
  const spec = study.specialization;
  const imperial = study.ref === 'silageUS';
  const extra = spec
    ? [
        'Reference area (1,000 ' + (imperial ? 'acres' : 'ha') + ')',
        'Reference crops',
        'Output (1,000 ' + (imperial ? 'US short tons' : 't') + ')',
        'Yield method',
      ]
    : [];
  const rows = [
    [
      'Region',
      'Series code',
      'Crop',
      'Period',
      ...study.columns,
      ...extra,
      spec ? 'Observation flag' : 'Production flag',
      'Publisher',
      'Source',
      'Scope',
      'Reviewed',
    ],
    ...study.rows.flatMap((r) =>
      r.values.map((v) => [
        r.label,
        r.code ?? '',
        study.crop,
        v.period,
        ...v.figures,
        ...(spec ? [v.base!, spec.basis, v.production!, spec.method] : []),
        v.flag ??
          (study.ref === 'estat' && r.code?.startsWith('DE')
            ? 'd (definition differs)'
            : ''),
        source.organization,
        study.ref === 'estat'
          ? regionalSources[('eu' + v.period) as keyof typeof regionalSources]
              .url
          : study.ref === 'barley22' && v.period === '2020–21'
            ? regionalSources.barley21.url
            : source.url,
        study.limit,
        REGIONAL_REVIEWED,
      ]),
    ),
  ];
  return (
    rows
      .map((fields) =>
        fields
          .map((field) => '"' + String(field).replaceAll('"', '""') + '"')
          .join(','),
      )
      .join('\r\n') + '\r\n'
  );
}
