import type { ComparisonSeed } from '@/types/comparison';
import type { ComparisonStudy } from './study';

export const CULTIVAR_REVIEWED = '2026-12-23';

export const cropArticles: Record<string, string> = {
  'wheat-cassava-yield-treatments':
    'What a yield gap means in wheat and cassava trials',
  'rice-panicles-sorghum-flowering':
    'What rice panicles and sorghum flowering dates leave out',
  'maize-seed-sources-bean-classes':
    'Why a seed name needs a supplier and a lot number',
  'cotton-fibre-grape-markets':
    'What a cotton or grape buyer needs beyond the variety name',
};

// A trial row may name a specific entry within a wider market class.
// Its id links to the profile. Its display name always identifies the sample.
export const cultivarStudies: Record<
  string,
  ComparisonStudy & { crop: string }
> = {
  'maris-huntsman-cadenza': {
    crop: 'wheat',
    title: 'Maris Huntsman vs Cadenza wheat yields',
    question: 'How did the yield gap change between water treatments?',
    answer:
      'In the 2009 wheat panel, Cadenza averaged 13.0 t/ha under wet conditions and 8.0 under dry conditions. Maris Huntsman recorded 11.8 and 6.9 t/ha.',
    method:
      'Table 2.3 in the Essex thesis compiles yields for a panel of wheat cultivars. It distinguishes irrigation and rain shelters in 2009. The 2008 column is shown separately. The last column subtracts dry from wet yield in 2009.',
    limit:
      'The two entries differ in growth habit. These descriptive contrasts come from one historical panel. The table gives no pairwise significance test for these means.',
    read: 'The wet-to-dry difference was 4.9 t/ha for Maris Huntsman and 5.0 for Cadenza. Relative to wet yield those differences were 41.5% and 38.5%. The crop with the larger absolute decline had the smaller proportional decline.',
    columns: [
      '2008 (t/ha)',
      '2009 wet (t/ha)',
      '2009 dry (t/ha)',
      'Wet less dry (t/ha)',
    ],
    rows: [
      {
        id: 'maris-huntsman',
        name: 'Maris Huntsman',
        values: ['11.9', '11.8', '6.9', '4.9'],
      },
      {
        id: 'cadenza-wheat',
        name: 'Cadenza',
        values: ['13.2', '13.0', '8.0', '5.0'],
      },
    ],
    sources: [
      {
        sourceId: 'essex-wheat-panel',
        citedFor:
          'Joanna C. Scales, 2015. Table 2.3 compiles ERYCC panel yields from Ober et al. and Clarke et al. The 2009 columns separate wet and dry treatments.',
      },
    ],
    journal: 'wheat-cassava-yield-treatments',
  },
  'tme-419-tms-30572': {
    crop: 'cassava',
    title: 'TME 419 vs TMS 30572 cassava root yields',
    question: 'Did the same planting month lead in both years?',
    answer:
      'In Akure, TMS 30572 yielded 39.07 t/ha and TME 419 yielded 32.16 t/ha in the May 2015 planting. The gap fell to 0.10 t/ha in June 2016.',
    method:
      'The Federal College of Agriculture in Akure, Nigeria, tested four varieties across May and June plantings in two years. These are root yields from the four individual planting groups in table 3. Month labels indicate planting.',
    limit:
      'The variety-by-month interaction was reported as non-significant in both years. The two entries share a significance letter in each month and year. Differences in the displayed means alone do not establish superiority.',
    read: 'The June value for TME 419 was 3.45 t/ha below May in 2015 and 1.67 above May in 2016. TMS 30572 was lower in June both times. Keep planting date, site and harvest age alongside any local comparison.',
    columns: [
      'May 2015 (t/ha)',
      'Jun 2015 (t/ha)',
      'May 2016 (t/ha)',
      'Jun 2016 (t/ha)',
    ],
    rows: [
      {
        id: 'tme-419',
        name: 'TME 419',
        values: ['32.16', '28.71', '29.35', '31.02'],
      },
      {
        id: 'tms-30572',
        name: 'TMS 30572',
        values: ['39.07', '31.25', '34.30', '31.12'],
      },
    ],
    sources: [
      {
        sourceId: 'akure-cassava-2020',
        citedFor:
          'Odedina, Ajayi and Awoyemi, 2020. Table 3 on page 10 gives May and June planting results by year, plus tests of the variety and month effects. DOI 10.26855/ijfsa.2020.03.002.',
      },
    ],
    journal: 'wheat-cassava-yield-treatments',
  },
  'swarna-ir64-pusa-basmati': {
    crop: 'rice',
    title: 'Swarna vs IR64 vs Pusa Basmati 1 rice',
    question: 'Which parent had more filled grains per panicle?',
    answer:
      'Swarna recorded 174.5 filled grains per panicle, IR64 had 142.1 and Pusa Basmati 1 had 137.5 in the original parent rows of an Indian rice study.',
    method:
      'The 2018 paper reports adjusted means in a field design with five blocks and repeated checks. The table selects three original parent rows. The Pusa Basmati 1 link opens the wider Basmati group.',
    limit:
      'The field comparison concerns individual entries and the sampled panicles. Grain mass, panicles per unit area and moisture are also needed to interpret yield per hectare.',
    read: 'Swarna had 32.4 more filled grains per panicle than IR64, although IR64 had 1.1 more productive tillers per plant. Read both counts before comparing crop architecture. The paper tests derived lines against their own parents.',
    columns: [
      'Productive tillers/plant',
      'Grains/panicle',
      'Filled grains/panicle',
      'Spikelet fertility (%)',
    ],
    rows: [
      {
        id: 'swarna-rice',
        name: 'Swarna',
        values: ['9.5', '197.9', '174.5', '88.2'],
      },
      { id: 'ir64', name: 'IR64', values: ['10.6', '158.4', '142.1', '89.7'] },
      {
        id: 'basmati',
        name: 'Pusa Basmati 1',
        values: ['10.4', '154.5', '137.5', '89.0'],
      },
    ],
    sources: [
      {
        sourceId: 'rice-parent-panicles',
        citedFor:
          'Singh and colleagues, 2018. Table 1, original parent rows only. Columns PT, TG, FG and SF describe productive tillers, total and filled grains and spikelet fertility.',
      },
    ],
    journal: 'rice-panicles-sorghum-flowering',
  },
  'btx623-btx642-sorghum': {
    crop: 'sorghum',
    title: 'BTx623 vs BTx642 sorghum flowering time',
    question: 'How many days did each line take to flower in Texas?',
    answer:
      'BTx623 reached anthesis seven days before BTx642 at Lubbock and two days earlier at Corpus Christi in the Texas parent-line evaluation.',
    method:
      'Rosenow and colleagues report parental lines at two Texas locations in table 3 of their 2002 release note. Anthesis is flowering. Each location has a separate time and height column. The authors identify BTx642 as B35.',
    limit:
      'These values describe parental lines. They cannot establish a grain yield ranking for commercial hybrids, a harvest date or the cause of the site differences.',
    read: 'BTx623 took 14 more days to flower at Corpus Christi than at Lubbock. For BTx642 the change was nine days. The shift between sites exceeded the difference between lines at either site.',
    columns: [
      'Lubbock (days)',
      'Corpus Christi (days)',
      'Lubbock (cm)',
      'Corpus Christi (cm)',
    ],
    rows: [
      {
        id: 'btx623-sorghum',
        name: 'BTx623',
        values: [64, 78, '101.6', '106.7'],
      },
      {
        id: 'btx642-sorghum',
        name: 'BTx642 (B35)',
        values: [71, 80, '96.5', '96.5'],
      },
    ],
    sources: [
      {
        sourceId: 'texas-sorghum-parents',
        citedFor:
          'Rosenow and colleagues, International Sorghum and Millets Newsletter 43, 2002. Pages 24–27 describe B35 and its development. Table 3 on printed page 27 separates Lubbock from Corpus Christi.',
      },
    ],
    journal: 'rice-panicles-sorghum-flowering',
  },
  'reids-yellow-dent-lancaster': {
    crop: 'maize',
    title: 'Reid’s Yellow Dent vs Lancaster Sure Crop',
    question: 'What do the two Shumway entries show in New York?',
    answer:
      'Cornell lists 92 bu/acre for Reid’s Yellow Dent and 71 for Lancaster Sure Crop from Shumway in its later-maturing New York corn trials.',
    method:
      'The 2007 catalog summarizes New York environments in 2002–04. We selected the two entries with the same supplier. Yield was adjusted to 15.5% moisture. The moisture column records grain at harvest.',
    limit:
      'The later group covers one to seven environments per entry and a yield coefficient of variation of 23.3%. The report does not establish that the two seed lots shared every site and year.',
    read: 'The 21 bu/acre difference applies to these entries. Reid’s Yellow Dent from Borries recorded 79 bu/acre, 13 below the Shumway entry. The catalog also separates Lancaster Surecrop from Green Haven. Keep the seed supplier in the comparison.',
    columns: [
      'Yield (bu/acre)',
      'Grain moisture (%)',
      'Stalk lodging (%)',
      'Root lodging (%)',
    ],
    rows: [
      {
        id: 'reids-yellow-dent',
        name: 'Reid’s Yellow Dent (Shumway)',
        values: [92, '30.7', 44, 16],
      },
      {
        id: 'lancaster-sure-crop',
        name: 'Lancaster Sure Crop (Shumway)',
        values: [71, '32.7', 71, 11],
      },
    ],
    sources: [
      {
        sourceId: 'cornell-open-corn',
        citedFor:
          'Smith, Mt. Pleasant and Seiter, 2007. The seed-source list and printed pages 4–6 document plot methods, moisture adjustment and later-maturing entries in New York.',
      },
    ],
    journal: 'maize-seed-sources-bean-classes',
  },
  'navy-pinto-kidney-seed-size': {
    crop: 'common-bean',
    title: 'Navy vs pinto vs red kidney bean seed size',
    question: 'How many seeds were in a pound of each entry?',
    answer:
      'In a 2012 irrigated trial at Carrington, HMS Medalist navy had 2,301 seeds/lb, Lariat pinto had 1,070 and Majesty dark red kidney had 674.',
    method:
      'North Dakota State University planted these beans on May 21 and harvested on September 12 after soybean. The selected rows report individual cultivars. Links open their market classes. Seed yield uses the 2012 column.',
    limit:
      'The trial gives a 5% least significant difference of 541 lb/acre for seed yield. The 397 lb/acre gap between Lariat and HMS Medalist falls below it. A single entry cannot describe a whole class.',
    read: 'An illustrative count of 100,000 seeds would weigh 43.5 lb for HMS Medalist, 93.5 lb for Lariat and 148.4 lb for Majesty. Divide the count by seeds per pound. This arithmetic assumes the reported lots and leaves germination and stand losses out.',
    columns: [
      'Seeds/lb',
      '100 seeds (g)',
      'Days to maturity',
      '2012 yield (lb/acre)',
    ],
    rows: [
      {
        id: 'navy-bean',
        name: 'HMS Medalist (navy)',
        values: [2301, '19.7', '100.0', 4001],
      },
      {
        id: 'pinto-bean',
        name: 'Lariat (pinto)',
        values: [1070, '42.5', '99.8', 4398],
      },
      {
        id: 'red-kidney-bean',
        name: 'Majesty (dark red kidney)',
        values: [674, '67.4', '100.8', 2753],
      },
    ],
    sources: [
      {
        sourceId: 'ndsu-irrigated-beans-2012',
        citedFor:
          'Carrington Research Extension Center, irrigated trial. Individual entries give seeds per pound, mass per 100 seeds, days to physiological maturity and 2012 seed yield.',
      },
    ],
    journal: 'maize-seed-sources-bean-classes',
  },
  'acala-pima-fibre': {
    crop: 'cotton',
    title: 'Acala vs Pima cotton fibre quality',
    question: 'How did the fibre ranges differ in the Israeli samples?',
    answer:
      'Pima upper fibre length ranged from 1.30 to 1.35 inches and Acala from 1.05 to 1.16 in a 2008 study of Israeli cotton samples.',
    method:
      'Table 1 groups white cotton samples by type. The study also reports hybrids and coloured cotton separately. The comparison retains the authors’ units and their label “upper length”.',
    limit:
      'The endpoints describe the samples studied. They provide no legal grade thresholds, current market premiums, field yields or universal limits for either cotton type.',
    read: 'The lowest reported Pima length exceeded the highest Acala length by 0.14 inches. The equivalent gap in tensile strength was 2 g/tex. Those distances compare range boundaries. Ask for the actual test sheet before pricing a bale.',
    columns: [
      'Upper length (in)',
      'Length uniformity (%)',
      'Tensile strength (g/tex)',
    ],
    rows: [
      {
        id: 'acala-cotton',
        name: 'Acala',
        values: ['1.05–1.16', '80–82', '24–28'],
      },
      {
        id: 'pima-cotton',
        name: 'Pima',
        values: ['1.30–1.35', '85–87', '30–33'],
      },
    ],
    sources: [
      {
        sourceId: 'cotton-fibre-2008',
        citedFor:
          'Ioelovich and Leykin, 2008. Table 1 compares upper length, length uniformity and tensile strength for Israeli cotton samples grouped by type.',
      },
    ],
    journal: 'cotton-fibre-grape-markets',
  },
  'concord-thompson-seedless': {
    crop: 'grape',
    title: 'Concord vs Thompson Seedless grapes',
    question: 'What do these two grape varieties have in common?',
    answer:
      'Concord and Thompson Seedless are both examples of cane-pruned grapes in UC guidance. They differ in flavour and in the products made from their fruit.',
    method:
      'UC IPM describes the position of fruitful buds on cane-pruned varieties. USDA describes both parents of Thomcord. The product examples reflect typical uses in the cultivar profiles.',
    limit:
      'This comparison describes fruit and vine characteristics. Bud position is a general observation, independent of any specific pruning prescription. No common vineyard yield trial is implied.',
    read: 'A jelly processor would follow usable juice per tonne of fruit. A raisin packer would follow dried weight at an agreed moisture content. Comparing incoming grape weight alone leaves both processing yields unknown.',
    columns: [
      'Flavour',
      'Example outlet',
      'Pruning group',
      'Typical fruitful bud positions',
    ],
    rows: [
      {
        id: 'concord-grape',
        name: 'Concord',
        values: [
          'Pronounced Concord flavour',
          'Juice and jelly',
          'Cane',
          '4–12',
        ],
      },
      {
        id: 'thompson-seedless',
        name: 'Thompson Seedless',
        values: ['Mild and sweet', 'Fresh fruit and raisins', 'Cane', '4–12'],
      },
    ],
    sources: [
      {
        sourceId: 'uc-grape-fruiting',
        citedFor:
          'The pruning discussion places both varieties in the cane-pruned group and describes the position of fruitful buds.',
      },
      {
        sourceId: 'usda-thomcord-parents',
        citedFor:
          'The 2006 report on Thomcord identifies the parents and describes their contrasting fruit characteristics.',
      },
    ],
    journal: 'cotton-fibre-grape-markets',
  },
};

export const cultivarComparisons: ComparisonSeed[] = Object.entries(
  cultivarStudies,
).map(([slug, study]) => ({
  slug,
  entityType: 'cultivar',
  reviewedAt: CULTIVAR_REVIEWED,
  title: study.title,
  comparedEntityIds: study.rows.map((row) => row.id),
  purpose: study.answer,
  dimensions: ['parentCrop', 'cultivarType', 'origin', 'maturityClass'],
  methodology: study.method,
  limitations: [study.limit],
  sourceReferences: study.sources,
}));
