import type { SeasonStudy } from './season-studies';
export const supplyStudies: SeasonStudy[] = [
  {
    slug: 'maize-colombia-zimbabwe',
    title: 'Maize harvests in Colombia and Zimbabwe',
    question:
      'Is there a break between February harvest in Colombia and March harvest in Zimbabwe?',
    answer:
      'The second Colombian COL002 season closes February 28. Zimbabwe’s ZWE006 starts March 1. The two maize records cover every date from November 1 through June 30 in a 365-day year, without a shared harvest day.',
    note: 'A request for February 26 to March 4 spans three dates in Colombia and four in Zimbabwe. Neither local record alone covers the week. The Corn label here is distinct from the separate sweetcorn calendar.',
    journal: 'grain-harvests-between-origins',
    records: ['fao-corn-col-col002-2', 'fao-corn-zwe-zwe006'],
    pairs: [[0, 1]],
  },
  {
    slug: 'rice-egypt-pakistan',
    title: 'Rice harvests in Egypt and Pakistan',
    question:
      'Which early October dates fall between the selected rice harvests?',
    answer:
      'Egypt’s EGY007 finishes September 30 and Pakistan’s PAK004 opens October 7. October 1 through 6 lie outside both windows. The Pakistan period includes October 30 but omits the final day of the month.',
    note: 'The Egyptian planting window closes May 10. The Pakistani one opens May 15. This four-day break between planting periods is shorter than the six days between harvests. Each comparison uses just one growing zone per country.',
    journal: 'grain-harvests-between-origins',
    records: ['fao-rice-egy-egy007', 'fao-rice-pak-pak004'],
    pairs: [[0, 1]],
  },
  {
    slug: 'sorghum-eritrea-djibouti',
    title: 'Sorghum across New Year in Eritrea and Djibouti',
    question: 'Do December and January sorghum harvests leave a gap?',
    answer:
      'In ERI003 harvest ends December 30. The DJI001 entry opens January 1. December 31 stands alone between them. The January and February dates all belong to the Djibouti record.',
    note: 'In the seven dates from December 28 through January 3 there are three dates on either side of the gap. A month-level comparison would show both December and January as harvest months.',
    journal: 'grain-harvests-between-origins',
    records: ['fao-sorghum-eri-eri003', 'fao-sorghum-dji-dji001'],
    pairs: [[0, 1]],
  },
  {
    slug: 'bread-wheat-nepal-jordan',
    title: 'Bread wheat in Nepal and Jordan',
    question:
      'How do identical bread wheat planting dates lead to separate harvest periods?',
    answer:
      'Both records give October 15 to November 15 for planting. The second hill season in Nepal closes harvest April 15 and the Jordanian JOR002 entry begins May 1. The last 15 days of April lie between them.',
    note: 'The Nepalese period covers 32 dates and the Jordanian one also covers 32. Equal duration does not make the harvests interchangeable. Check the source label for bread wheat before using a durum wheat comparison.',
    journal: 'grain-harvests-between-origins',
    records: ['fao-wheat-bread-npl-npl002-2', 'fao-wheat-bread-jor-jor002'],
    pairs: [[0, 1]],
  },
  {
    slug: 'sunflower-mali-myanmar-eswatini-morocco',
    title: 'Sunflower in Mali, Myanmar, Eswatini and Morocco',
    question: 'How far do four successive sunflower harvests reach?',
    answer:
      'The Mali period opens October 1. Myanmar takes in January and February, Eswatini covers March through May, and Morocco supplies June and July. The four local windows cover 304 distinct dates through July 31.',
    note: 'Each closing date is followed immediately by the next opening. No two of these harvests share a day. The 61 dates in August and September are outside all four periods. Check individual origins before treating the sequence as a procurement plan.',
    journal: 'oilseed-harvests-counting-days-once',
    records: [
      'fao-sunflower-mli-mli004',
      'fao-sunflower-mmr-mmr001',
      'fao-sunflower-swz-swz002',
      'fao-sunflower-mar-mar001',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 2],
      [1, 3],
      [2, 3],
    ],
  },
  {
    slug: 'soybean-sierra-leone-kenya-zimbabwe',
    title: 'Soybean in Sierra Leone, Kenya and Zimbabwe',
    question:
      'Why does adding these soybean harvest lengths count two dates twice?',
    answer:
      'Sierra Leone and Kenya both include January 31. Kenya and Zimbabwe both include March 1. The three periods together cover September 1 to May 31, or 273 distinct dates, even though their lengths add to 275.',
    note: 'Kenya’s KEN022 entry includes every date of February. Removing it leaves February uncovered between the Sierra Leone and Zimbabwe windows. Retain the local dates when evaluating an alternative origin.',
    journal: 'oilseed-harvests-counting-days-once',
    records: [
      'fao-soybean-sle-sle001',
      'fao-soybean-ken-ken022',
      'fao-soybean-zwe-zwe002',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 2],
    ],
  },
  {
    slug: 'sesame-somalia-tanzania-kenya',
    title: 'Sesame in Somalia, Tanzania and Kenya',
    question: 'How many uncovered days separate the three sesame periods?',
    answer:
      'Somalia ends January 30. Tanzania starts February 10, leaving January 31 and the first nine dates of February uncovered. From Tanzania’s June 20 close to Kenya’s July 1 opening there are another ten dates.',
    note: 'The two breaks have equal lengths. Only the first crosses a month boundary within the break itself. The Kenyan entry ends September 15, so this sequence also leaves a longer stretch before Somalia reopens on December 20.',
    journal: 'oilseed-harvests-counting-days-once',
    records: [
      'fao-sesame-som-som003',
      'fao-sesame-tza-tza004',
      'fao-sesame-ken-ken026',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 2],
    ],
  },
  {
    slug: 'groundnut-liberia-guinea',
    title: 'Groundnut in Liberia and Guinea',
    question: 'Which complete week is inside both peanut harvests?',
    answer:
      'Liberia’s LBR001 season runs June 1 through July 31. Guinea’s GIN008 starts July 25 and continues through September 15. July 25 through 31 gives exactly seven shared dates.',
    note: 'Shift that enquiry to July 26 through August 1. The Guinean period still covers every date and the Liberian period covers six. The planting periods coincide for 42 days, considerably longer than the shared harvest.',
    journal: 'oilseed-harvests-counting-days-once',
    records: ['fao-peanut-lbr-lbr001', 'fao-peanut-gin-gin008'],
    pairs: [[0, 1]],
  },
  {
    slug: 'potato-eritrea-myanmar-niger',
    title: 'Potato harvests in Eritrea, Myanmar and Niger',
    question:
      'Which local potato harvest links November in Eritrea to January in Niger?',
    answer:
      'Myanmar’s fourth MMR006 period covers December 1 to 31. Eritrea closes November 30 and Niger opens January 1. The three records together cover September 1 to June 1 without a break.',
    note: 'Niger’s June entry is just the first day of that month. A second week of June would have no matching dates in this selection. The result describes lifting dates before any grading, storage or shipment.',
    journal: 'root-and-bulb-harvests-across-new-year',
    records: [
      'fao-potato-mmr-mmr006-4',
      'fao-potato-ner-ner001',
      'fao-potato-eri-eri001',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 2],
    ],
  },
  {
    slug: 'yam-equatorial-guinea-cote-divoire',
    title: 'Yam in Equatorial Guinea and Côte d’Ivoire',
    question: 'How much of October separates the selected yam harvests?',
    answer:
      'Equatorial Guinea’s GNQ001 closes September 30. Côte d’Ivoire’s CIV002 begins October 15. There are 14 dates between the harvests. October 15 to 31 contributes 17 dates to the later period.',
    note: 'The later harvest continues through February 15. For the first two weeks of October, any supply enquiry would need another record or independent information about stored roots.',
    journal: 'root-and-bulb-harvests-across-new-year',
    records: ['fao-yam-gnq-gnq001', 'fao-yam-civ-civ002'],
    pairs: [[0, 1]],
  },
  {
    slug: 'onion-chile-sudan',
    title: 'Onions in Chile and Sudan',
    question:
      'Which date belongs to both onion harvests and which date belongs to both planting periods?',
    answer:
      'The second Mediterranean Chilean season and Sudan’s SDN001 record share January 15 for harvest. They also share exactly one planting day, September 15. In each case Chile closes on the date Sudan opens.',
    note: 'The two recurring harvest periods extend from August 15 to March 1. Their shared boundary appears once in a calendar of covered dates. The two records say nothing about how long onions remain available after curing.',
    journal: 'root-and-bulb-harvests-across-new-year',
    records: ['fao-onion-chl-chl003-2', 'fao-onion-sdn-sdn001'],
    pairs: [[0, 1]],
  },
  {
    slug: 'garlic-uganda-morocco-ethiopia',
    title: 'Garlic in Uganda, Morocco and Ethiopia',
    question: 'Where are the two single-day breaks in these garlic harvests?',
    answer:
      'Uganda ends July 30 and Morocco starts August 1. Morocco ends September 30 and Ethiopia starts October 2. July 31 and October 1 are the two dates left out between these three periods.',
    note: 'The first break falls on the last day of a month and the second on the first. In a monthly view all months from June to December appear active. Inspect endpoints before assuming an uninterrupted run.',
    journal: 'root-and-bulb-harvests-across-new-year',
    records: [
      'fao-garlic-uga-uga008',
      'fao-garlic-mar-mar005',
      'fao-garlic-eth-eth003',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 2],
    ],
  },
  {
    slug: 'tomato-togo-chad',
    title: 'Tomatoes across November and December in Togo and Chad',
    question:
      'Does the first December harvest date in Chad overlap with the Togo season?',
    answer:
      'The wet savannah record in Togo ends November 30. The Chadian TCD001 period opens December 1 and runs to March 31. Harvest passes directly between these two records, with no shared day.',
    note: 'For November 28 to December 4 the Togo entry covers three dates and Chad covers four. A buyer looking for parallel harvests would need to check other growing zones.',
    journal: 'fresh-vegetables-two-origin-harvest-calendar',
    records: ['fao-tomato-tgo-tgo002', 'fao-tomato-tcd-tcd001'],
    pairs: [[0, 1]],
  },
  {
    slug: 'watermelon-egypt-mauritania',
    title: 'Watermelon in Egypt and Mauritania',
    question: 'Can both watermelon records cover a seven-day visit in June?',
    answer:
      'Egypt’s EGY005 period runs through June 15 and Mauritania’s MRT001 begins June 10. The two have June 10 through 15 in common. A full seven-day visit would exceed that intersection by one day.',
    note: 'The two windows together cover every date from February 1 through August 31. That longer span counts each of the six shared days only once. The common interval is a better guide for planning a simultaneous harvest comparison.',
    journal: 'fresh-vegetables-two-origin-harvest-calendar',
    records: ['fao-watermelon-egy-egy005', 'fao-watermelon-mrt-mrt001'],
    pairs: [[0, 1]],
  },
  {
    slug: 'cucumber-north-korea-cabo-verde',
    title: 'Cucumber in North Korea and Cabo Verde',
    question:
      'What does a calendar miss between an August close and a September opening?',
    answer:
      'The second PRK001 cucumber season closes August 30. Cabo Verde’s CPV005 opens September 5. August 31 and September 1 to 4 are outside both periods, a gap of five days.',
    note: 'The first record covers 30 dates in August. The second covers 26 in September. Across these two months the records therefore cover 56 of 61 dates.',
    journal: 'fresh-vegetables-two-origin-harvest-calendar',
    records: ['fao-cucumber-prk-prk001-2', 'fao-cucumber-cpv-cpv005'],
    pairs: [[0, 1]],
  },
  {
    slug: 'cabbage-tanzania-nepal',
    title: 'Cabbage in Tanzania and Nepal',
    question:
      'How much does the third Nepalese Terai season extend the Tanzania window?',
    answer:
      'Tanzania’s TZA003 period starts July 1 and ends November 15. The third Terai period in Nepal starts November 15 and ends December 15. Only the first day in Nepal is shared. The Nepalese season adds 30 dates.',
    note: 'Extending the combined selection from December 15 through the end of December would leave 16 dates outside both windows. These entries describe common cabbage. Brussels sprouts follow a separate calendar.',
    journal: 'fresh-vegetables-two-origin-harvest-calendar',
    records: [
      'fao-cabbage-common-tza-tza003',
      'fao-cabbage-common-npl-npl001-3',
    ],
    pairs: [[0, 1]],
  },
];
export const supplyArticles = new Map<string, string>([
  [
    '/journal/data/grain-harvests-between-origins',
    'How long is the gap between two grain harvests?',
  ],
  [
    '/journal/data/oilseed-harvests-counting-days-once',
    'How many harvest days do four sunflower zones cover?',
  ],
  [
    '/journal/data/root-and-bulb-harvests-across-new-year',
    'Can three potato seasons cover the turn of the year?',
  ],
  [
    '/journal/data/fresh-vegetables-two-origin-harvest-calendar',
    'When can a produce buyer compare two origins in the same week?',
  ],
]);
