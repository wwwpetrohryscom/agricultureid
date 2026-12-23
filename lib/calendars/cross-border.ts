import type { SeasonStudy, CalendarFeature } from './season-studies';
// Each study includes a same-crop comparison across two or more countries.
// Pin record IDs so each source season can be inspected independently.
export const crossBorderStudies: SeasonStudy[] = [
  {
    slug: 'okra-peppers-nepal-jordan-pakistan',
    title: 'Okra and sweet pepper in Nepal, Jordan and Pakistan',
    question: 'Which Nepalese okra harvest reaches the Jordan Valley season?',
    answer:
      'The hill harvest in Nepal runs from June 1 through August 1. It includes all 31 dates of the Northern Jordan Valley window. The Terai harvest ends May 30, a month before that Jordanian window opens.',
    note: 'The crop changes the answer too. Sweet pepper in the same hill zone shares only June 1 to 15 with the valley. For another reference, compare the Nepalese yardlong bean season with okra from irrigated parts of Pakistan. The crop labels identify different products even when the dates coincide.',
    journal: 'vegetable-harvest-dates-by-growing-zone',
    records: [
      'fao-okra-npl-npl001',
      'fao-okra-npl-npl002',
      'fao-okra-jor-jor001',
      'fao-okra-pak-pak014',
      'fao-sweet-pepper-npl-npl002-1',
      'fao-sweet-pepper-jor-jor001',
      'fao-yardlong-bean-npl-npl001',
    ],
    pairs: [
      [0, 2],
      [1, 2],
      [1, 3],
      [4, 5],
      [3, 6],
    ],
  },
  {
    slug: 'bottle-gourd-bangladesh-egypt-mauritius',
    title: 'Bottle gourd in Bangladesh, Egypt and Mauritius',
    question:
      'Which Bangladesh season shares harvest dates with the Nile Delta?',
    answer:
      'The July 15 to August 15 harvest in BGD001 falls entirely inside the Egyptian Delta period. The January 5 to March 5 record from the same plain has no harvest dates in common with the Delta.',
    note: 'The Mauritian Coastal Belt provides a useful check on the choice of reference. Its February 1 to August 31 season covers the end of the earlier Bangladesh harvest and all of the later one. Treat the two Bangladesh records separately to keep the gap between them visible.',
    journal: 'vegetable-harvest-dates-by-growing-zone',
    records: [
      'fao-bottle-gourd-bgd-bgd001-1',
      'fao-bottle-gourd-bgd-bgd001-2',
      'fao-bottle-gourd-egy-egy001',
      'fao-bottle-gourd-mus-mus001',
    ],
    pairs: [
      [0, 2],
      [1, 2],
      [0, 3],
      [1, 3],
      [2, 3],
    ],
  },
  {
    slug: 'spinach-jordan-nepal-korea',
    title: 'Spinach in Jordan and Nepal with two cabbage calendars',
    question:
      'How much of the Jordan Valley spinach harvest falls inside Nepal’s Terai window?',
    answer:
      'All 32 days from December 15 through January 15 are shared. Switch to the May to July spinach entry for Nepal’s hills and the two harvests have no dates in common.',
    note: 'Compare the single January 15 date for kohlrabi in the hills with the end of the Jordanian spinach season. That intersection is real at the precision of the calendar. It gives no indication of the quantity picked. The western lowlands of North Korea offer a spring comparison between two leafy vegetables.',
    journal: 'vegetable-harvest-dates-by-growing-zone',
    records: [
      'fao-spinach-jor-jor001',
      'fao-spinach-npl-npl001',
      'fao-spinach-npl-npl002-1',
      'fao-spinach-prk-prk001-2',
      'fao-cabbage-chinese-prk-prk001-1',
      'fao-knowkhol-npl-npl002-1',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [3, 4],
      [0, 5],
    ],
  },
  {
    slug: 'sesame-nepal-pakistan-ethiopia-sudan',
    title: 'Sesame from the Terai to Central Punjab and northeast Africa',
    question: 'Which sesame harvest fits inside three of the selected windows?',
    answer:
      'Central Punjab’s November 1 to 15 harvest fits within both the Terai record for Nepal and the Ethiopian semi-arid record. The selected Sudanese harvest finishes October 10 and misses all 15 dates.',
    note: 'In Sudan the intersection with Nepal runs from October 1 to 10. Replacing Nepal with Ethiopia shortens it to October 5 to 10. A single national month label would conceal that four-day difference.',
    journal: 'seed-crop-calendars-and-the-july-boundary',
    records: [
      'fao-sesame-npl-npl001',
      'fao-sesame-pak-pak001',
      'fao-sesame-eth-eth002',
      'fao-sesame-sdn-sdn001',
    ],
    pairs: [
      [0, 1],
      [1, 2],
      [1, 3],
      [0, 3],
      [2, 3],
    ],
  },
  {
    slug: 'castor-bean-morocco-pakistan-zambia',
    title: 'Castor bean in Morocco, Pakistan, Zambia and Zimbabwe',
    question:
      'Can the same planting window lead to consecutive castor harvests?',
    answer:
      'Yes. Morocco’s MAR001 and Central Punjab both list March 1 to April 30 for planting. Central Punjab’s harvest closes July 31 and the Moroccan harvest opens August 1. The periods touch across the month boundary without sharing a date.',
    note: 'Northern Punjab gives a separate November to December window. Compare that change within Pakistan with the southern African records. In the latter pair both harvests finish June 30 but the Zambian start comes more than two months earlier.',
    journal: 'seed-crop-calendars-and-the-july-boundary',
    records: [
      'fao-castor-bean-mar-mar001',
      'fao-castor-bean-pak-pak001',
      'fao-castor-bean-pak-pak012',
      'fao-castor-bean-zmb-zmb001',
      'fao-castor-bean-zwe-zwe002',
    ],
    pairs: [
      [0, 1],
      [1, 2],
      [1, 3],
      [3, 4],
    ],
  },
  {
    slug: 'rye-egypt-morocco-chile-kyrgyzstan',
    title: 'Rye in Egypt, Morocco, Kyrgyzstan and Chile',
    question: 'Where does a May rye harvest coincide with planting elsewhere?',
    answer:
      'The Delta in Egypt lists harvest for all of May. Chile’s Mediterranean record lists exactly those dates for planting. Comparing harvest with harvest instead gives zero because Chile’s harvest falls in October.',
    note: 'Morocco’s MAR002 window covers May 1 to 15. The KGZ001 harvest begins May 25. Each overlaps the Delta, yet the two shorter windows miss each other. The table keeps like activities in the same column.',
    journal: 'seed-crop-calendars-and-the-july-boundary',
    records: [
      'fao-rye-egy-egy001',
      'fao-rye-mar-mar002',
      'fao-rye-kgz-kgz001',
      'fao-rye-chl-chl003',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 2],
      [0, 3],
    ],
  },
  {
    slug: 'taro-bangladesh-cameroon-nepal',
    title: 'Taro in Bangladesh, Cameroon and Nepal',
    question: 'Which of the two taro harvests in BGD001 overlaps Cameroon?',
    answer:
      'The August 1 to October 30 harvest shares September and the first 30 days of October with CMR003. The May 15 to June 15 window misses it, even though its planting dates match Cameroon’s exactly.',
    note: 'The two Nepalese zones provide a second check. The hill harvest falls entirely within the longer Bangladesh interval. The Terai harvest starts November 15, after that interval has closed. Each reference below keeps the original zone and season.',
    journal: 'second-seasons-in-taro-and-pulses',
    records: [
      'fao-taro-bgd-bgd001-1',
      'fao-taro-bgd-bgd001-2',
      'fao-taro-cmr-cmr003',
      'fao-taro-npl-npl001',
      'fao-taro-npl-npl002',
    ],
    pairs: [
      [0, 2],
      [1, 2],
      [1, 3],
      [1, 4],
      [3, 4],
    ],
  },
  {
    slug: 'lablab-kenya-myanmar-cabo-verde',
    title: 'Lablab in Kenya, Myanmar and Cabo Verde with rice bean',
    question:
      'Does a single Kenyan zone have two different answers for lablab?',
    answer:
      'Yes. Kenya’s KEN015 entry opening January 31 shares 29 harvest dates with Myanmar’s Bago record. Its June 30 to August 1 entry shares none. Both observations refer to the same Kenyan zone.',
    note: 'The arid lowlands of Cabo Verde cover the whole Bago harvest. In Myanmar’s Central Dry Zone the February to March rice bean window intersects it for 28 dates. Keep that cross-crop comparison separate from the two lablab seasons.',
    journal: 'second-seasons-in-taro-and-pulses',
    records: [
      'fao-bonavist-bean-mmr-mmr001',
      'fao-dolicos-lablab-ken-ken015-1',
      'fao-dolicos-lablab-ken-ken015-2',
      'fao-bonavist-bean-cpv-cpv001',
      'fao-peyin-mmr-mmr002-1',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
    ],
  },
  {
    slug: 'grass-pea-nepal-ethiopia-guar-pakistan',
    title: 'Grass pea in Ethiopia and Nepal with guar in Pakistan',
    question:
      'Which Ethiopian grass pea season reaches Nepal’s December harvest?',
    answer:
      'The sub-moist record reaches December 30. It shares December 15 to 30 with Nepal’s Terai. The Ethiopian moist-zone harvest closes August 15, so it has no dates in common with the Terai harvest.',
    note: 'Guar in Southern Punjab is a separate pulse with a June through September window. Its last six dates coincide with the sub-moist grass pea record. Only one guar entry is available here, so the calendar cannot describe variation within Pakistan.',
    journal: 'second-seasons-in-taro-and-pulses',
    records: [
      'fao-grass-pea-eth-eth003',
      'fao-grass-pea-eth-eth004',
      'fao-grass-pea-npl-npl001',
      'fao-guar-pak-pak017',
    ],
    pairs: [
      [0, 2],
      [1, 2],
      [0, 3],
      [1, 3],
    ],
  },
  {
    slug: 'banana-coconut-harvest-windows',
    title: 'Banana and coconut harvests across tropical regions',
    question:
      'Does a full year of banana harvest in Ecuador identify a peak in Bolivia?',
    answer:
      'The Ecuadorian coastal window includes every date of the June 15 to July 15 harvest in Bolivia. The 31 shared days are set entirely by the Bolivian record. No peak can be inferred for Ecuador.',
    note: 'Compare the same Bolivian dates with Uganda’s West Nile record. Both endpoints still fit, this time within a shorter interval. The Bangladesh coconut entry ends on the day the Bolivian banana harvest opens. Its counterpart on the north coast of Timor-Leste starts in August.',
    journal: 'tropical-fruit-harvest-calendar-coverage',
    records: [
      'fao-banana-bol-bol003',
      'fao-banana-ecu-ecu001',
      'fao-banana-uga-uga004',
      'fao-coconut-bgd-bgd018',
      'fao-coconut-tls-tls001',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [3, 4],
      [0, 3],
    ],
  },
  {
    slug: 'avocado-papaya-madagascar-timor-leste',
    title: 'Avocado and papaya in Madagascar, Chile, Mauritius and Timor-Leste',
    question: 'Which two avocado harvests have just one day in common?',
    answer:
      'The Northern Upland window in Timor-Leste closes August 1, the opening day of the Chilean Mediterranean harvest. In Madagascar’s southern highlands the March to April harvest lies wholly within the Timor-Leste window.',
    note: 'Papaya in the Mauritian Coastal Belt ends May 31. In the southern highlands of Madagascar it begins June 1. These harvests follow each other without sharing a day, unlike the two avocado windows that meet on August 1.',
    journal: 'tropical-fruit-harvest-calendar-coverage',
    records: [
      'fao-avocado-chl-chl003',
      'fao-avocado-tls-tls003',
      'fao-avocado-mdg-mdg004',
      'fao-papaya-pawpaw-mus-mus001',
      'fao-papaya-pawpaw-mdg-mdg004',
    ],
    pairs: [
      [0, 1],
      [1, 2],
      [2, 4],
      [3, 4],
    ],
  },
  {
    slug: 'citrus-date-palm-calendar-limits',
    title: 'Citrus and date palm across five growing zones',
    question: 'What sets the 91 shared citrus harvest days?',
    answer:
      'Madagascar’s Central West entry runs from April 1 to June 30. Both the Liberian coastal plains and the Mauritian Coastal Belt list year-round harvests. Either pairing reproduces all 91 dates of the Madagascar interval.',
    note: 'The date palm records for the Northern Jordan Valley and the Saharan zone of Chad cover the full year for both activities. A 365-day intersection cannot narrow the season. Check local picking information before assigning a purchasing month.',
    journal: 'tropical-fruit-harvest-calendar-coverage',
    records: [
      'fao-citrus-lbr-lbr001',
      'fao-citrus-mdg-mdg006',
      'fao-citrus-mus-mus001',
      'fao-date-palm-jor-jor001',
      'fao-date-palm-tcd-tcd003',
    ],
    pairs: [
      [0, 1],
      [1, 2],
      [0, 2],
      [3, 4],
    ],
  },
];
export const crossBorderArticles = new Map<string, string>([
  [
    '/journal/data/vegetable-harvest-dates-by-growing-zone',
    'How much can a change of growing zone shift a vegetable harvest?',
  ],
  [
    '/journal/data/seed-crop-calendars-and-the-july-boundary',
    'When a shared planting season leads to separate harvests',
  ],
  [
    '/journal/data/second-seasons-in-taro-and-pulses',
    'Which season belongs in a taro or pulse comparison?',
  ],
  [
    '/journal/data/tropical-fruit-harvest-calendar-coverage',
    'What a year-round fruit harvest can tell a buyer',
  ],
]);
export const crossBorderCalendars = new Map<string, CalendarFeature>([
  [
    'okra',
    {
      question:
        'Can the Terai and hill okra harvests be treated as one continuous season?',
      answer:
        'The Terai entry ends May 30 and the hill harvest begins June 1. May 31 belongs to neither period. Their planting periods do overlap, with the entire March 15 to May 15 hill window inside the longer Terai interval.',
      description:
        'Check the one-day gap between two Nepalese okra harvests. Compare local planting dates and export all 120 records by zone.',
      examples: ['fao-okra-npl-npl001', 'fao-okra-npl-npl002'],
      article: '/journal/data/vegetable-harvest-dates-by-growing-zone',
    },
  ],
  [
    'sesame',
    {
      question:
        'How does Central Punjab’s sesame harvest fit the Terai calendar?',
      answer:
        'Central Punjab lists November 1 to 15. Nepal’s Terai closes on the same day but opens October 1. The 15 shared harvest dates equal the number of shared planting dates, which fall in the first half of July.',
      description:
        'Compare sesame in Central Punjab and Nepal’s Terai. Locate the shared July planting dates and November harvest and download all 118 entries.',
      examples: ['fao-sesame-npl-npl001', 'fao-sesame-pak-pak001'],
      article: '/journal/data/seed-crop-calendars-and-the-july-boundary',
    },
  ],
  [
    'taro',
    {
      question: 'What lies between the two taro harvests in BGD001?',
      answer:
        'On the Old Himalayan Piedmont Plain one period closes June 15 and the next begins August 1. The 15 remaining days of June and all 31 days of July lie outside both windows. Keep the two planting rows separate too.',
      description:
        'See why two Bangladesh taro seasons leave a 46-day gap. Compare growing zones and download planting and harvest dates for all 108 records.',
      examples: ['fao-taro-bgd-bgd001-1', 'fao-taro-bgd-bgd001-2'],
      article: '/journal/data/second-seasons-in-taro-and-pulses',
    },
  ],
  [
    'banana',
    {
      question:
        'Would both West Nile and Bolivia still be harvesting bananas in late July?',
      answer:
        'The Bolivian BOL003 harvest closes July 15. Uganda’s West Nile period contains the whole Bolivian interval and continues until November 30. A July match alone hides this difference between early and late July.',
      description:
        'Check when banana harvests in Bolivia and Uganda coincide and where they diverge. Inspect full-year entries and export 76 seasonal records.',
      examples: ['fao-banana-bol-bol003', 'fao-banana-uga-uga004'],
      article: '/journal/data/tropical-fruit-harvest-calendar-coverage',
    },
  ],
  [
    'bottle-gourd',
    {
      question:
        'Which record covers August on the Old Himalayan Piedmont Plain?',
      answer:
        'Use the entry with a July 15 to August 15 harvest. It includes the first half of August. The other BGD001 record closes March 5. Their shared place name does not make the intervening months part of the harvest.',
      description:
        'Choose between two bottle gourd harvests in Bangladesh, check the endpoints and compare the selected season with Egypt or Mauritius.',
      examples: [
        'fao-bottle-gourd-bgd-bgd001-1',
        'fao-bottle-gourd-bgd-bgd001-2',
      ],
      article: '/journal/data/vegetable-harvest-dates-by-growing-zone',
    },
  ],
  [
    'spinach',
    {
      question: 'Do both hill spinach seasons in Nepal include June?',
      answer:
        'Only the May 15 to July 15 harvest includes June. The other hill entry begins October 15 and crosses New Year before closing March 15. Choose the row by its dates when the growing zone is the same.',
      description:
        'Separate the spring and cross-year spinach harvests in Nepal’s hills. Check planting dates for each season and download all 68 records.',
      examples: ['fao-spinach-npl-npl002-1', 'fao-spinach-npl-npl002-2'],
      article: '/journal/data/vegetable-harvest-dates-by-growing-zone',
    },
  ],
  [
    'coconut',
    {
      question:
        'Do the two coconut records share a planting month or a harvest month?',
      answer:
        'Neither. In Bangladesh’s Young Meghna Estuarine Floodplain the harvest closes June 15. In the North Coast Lowland of Timor-Leste it opens August 1. The latter planting period crosses New Year, while the former runs from June to September.',
      description:
        'Compare coconut harvests in Bangladesh and Timor-Leste. Separate short windows from annual entries and check both planting periods.',
      examples: ['fao-coconut-bgd-bgd018', 'fao-coconut-tls-tls001'],
      article: '/journal/data/tropical-fruit-harvest-calendar-coverage',
    },
  ],
  [
    'rye',
    {
      question: 'Which operation does May describe in the two rye records?',
      answer:
        'In the Nile Delta it is harvest. In Mediterranean Chile it is planting. Both entries span May 1 to 31 for those different operations. Chile lists its harvest in October, when the Delta planting is still open.',
      description:
        'Compare May rye harvest in Egypt with May planting in Chile. Check both local harvest periods and export the complete zone calendar.',
      examples: ['fao-rye-egy-egy001', 'fao-rye-chl-chl003'],
      article: '/journal/data/seed-crop-calendars-and-the-july-boundary',
    },
  ],
  [
    'papaya',
    {
      question:
        'Is there a gap between the Mauritius and Madagascar papaya harvests?',
      answer:
        'The Coastal Belt of Mauritius closes May 31 and the southern highlands of Madagascar open June 1. Together they cover April through October without an uncovered date. The two harvests have no day in common.',
      description:
        'Check the May to June handover between papaya seasons in Mauritius and Madagascar. Browse 26 local records and export the full calendar.',
      examples: [
        'fao-papaya-pawpaw-mus-mus001',
        'fao-papaya-pawpaw-mdg-mdg004',
      ],
      article: '/journal/data/tropical-fruit-harvest-calendar-coverage',
    },
  ],
  [
    'sweet-pepper',
    {
      question:
        'How long do the hill and valley sweet pepper harvests coincide?',
      answer:
        'The Nepal hill period opens May 15 and closes June 15. In the Northern Jordan Valley picking begins June 1 and closes July 1. The shared interval is June 1 through 15. Their planting periods fall in different parts of the year.',
      description:
        'Find the 15 shared sweet pepper harvest days in Nepal and Jordan. Compare planting dates and download the complete set of local periods.',
      examples: [
        'fao-sweet-pepper-npl-npl002-1',
        'fao-sweet-pepper-jor-jor001',
      ],
      article: '/journal/data/vegetable-harvest-dates-by-growing-zone',
    },
  ],
  [
    'lablab',
    {
      question:
        'Why are two lablab entries listed for Kenya’s upper midland zone 4?',
      answer:
        'The KEN015 entry with March planting gives a January 31 to March 1 harvest. The October planting entry gives June 30 through August 1. These are separate recurring periods. The source does not identify a specific crop year.',
      description:
        'Compare two lablab harvest periods in the same Kenyan zone and check which season coincides with the January and February window in Myanmar.',
      examples: [
        'fao-dolicos-lablab-ken-ken015-1',
        'fao-dolicos-lablab-ken-ken015-2',
      ],
      article: '/journal/data/second-seasons-in-taro-and-pulses',
    },
  ],
  [
    'castor-bean',
    {
      question:
        'What changes after identical planting dates in Morocco and Pakistan?',
      answer:
        'Both entries open March 1 and close April 30 for planting. Central Punjab lists harvest for June and July. The selected Moroccan zone lists August and September. July 31 and August 1 sit on opposite sides of the boundary.',
      description:
        'Compare castor bean dates in Morocco and Pakistan. Check why 61 shared planting days give no shared harvest days and download the source rows.',
      examples: ['fao-castor-bean-mar-mar001', 'fao-castor-bean-pak-pak001'],
      article: '/journal/data/seed-crop-calendars-and-the-july-boundary',
    },
  ],
  [
    'avocado',
    {
      question: 'Does August count for both avocado harvests?',
      answer:
        'Yes, but only August 1 is shared. The Timor-Leste Northern Upland record closes on that day and the Chilean Mediterranean record opens on it. Reading the month alone would obscure the single common date.',
      description:
        'Find the one August date shared by avocado harvests in Chile and Timor-Leste. Inspect the zone records and download planting and harvest dates.',
      examples: ['fao-avocado-chl-chl003', 'fao-avocado-tls-tls003'],
      article: '/journal/data/tropical-fruit-harvest-calendar-coverage',
    },
  ],
  [
    'citrus',
    {
      question: 'Which citrus record sets the common harvest length?',
      answer:
        'Madagascar’s Central West zone lists April 1 to June 30. The Mauritian Coastal Belt covers all twelve months, so the 91 dates come entirely from the shorter Madagascar period. Neither record identifies a peak week.',
      description:
        'Read citrus harvests in Madagascar and Mauritius, distinguish 91 shared dates from year-round coverage and inspect all nine source records.',
      examples: ['fao-citrus-mdg-mdg006', 'fao-citrus-mus-mus001'],
      article: '/journal/data/tropical-fruit-harvest-calendar-coverage',
    },
  ],
  [
    'date-palm',
    {
      question: 'Can these date palm entries identify the first picking month?',
      answer:
        'The Northern Jordan Valley and the Saharan zone of Chad both cover January 1 to December 31 for planting and harvest. Every month matches. A local cultivar or farm schedule would be needed to narrow the picking dates.',
      description:
        'Check what full-year date palm records for Jordan and Chad establish. Review the nine zone entries and their original calendar dates.',
      examples: ['fao-date-palm-jor-jor001', 'fao-date-palm-tcd-tcd003'],
      article: '/journal/data/tropical-fruit-harvest-calendar-coverage',
    },
  ],
  [
    'chinese-cabbage',
    {
      question: 'Which western lowland Chinese cabbage harvest is shortest?',
      answer:
        'The November 1 to 10 interval has ten dates. The May 25 to June 20 interval has 27 and the August 20 to September 20 period has 32. The eastern coastal entries repeat these three sets of dates.',
      description:
        'Compare the three Chinese cabbage harvests in North Korea’s western lowlands, check their coastal counterparts and download the six rows.',
      examples: [
        'fao-cabbage-chinese-prk-prk001-1',
        'fao-cabbage-chinese-prk-prk001-3',
      ],
      article: '/journal/data/vegetable-harvest-dates-by-growing-zone',
    },
  ],
  [
    'grass-pea',
    {
      question: 'When do grass pea harvests in Ethiopia and Nepal meet?',
      answer:
        'The Ethiopian sub-moist record continues until December 30. The Terai harvest begins December 15 and ends January 15. The common interval has 16 December dates. The separate Ethiopian moist-zone harvest ends in August.',
      description:
        'Find the 16 days shared by grass pea harvests in Ethiopia and Nepal and see why a different Ethiopian growing zone gives a different result.',
      examples: ['fao-grass-pea-eth-eth003', 'fao-grass-pea-npl-npl001'],
      article: '/journal/data/second-seasons-in-taro-and-pulses',
    },
  ],
  [
    'kohlrabi',
    {
      question: 'How should the January 15 kohlrabi entry be counted?',
      answer:
        'The hill record opens and closes January 15. Count it once at the precision given by the source. It gives no harvest duration beyond that date. The Terai record begins February 15 and extends to March 15.',
      description:
        'Inspect a single-date kohlrabi harvest in Nepal’s hills alongside the Terai period and download all three local entries for comparison.',
      examples: ['fao-knowkhol-npl-npl001', 'fao-knowkhol-npl-npl002-1'],
      article: '/journal/data/vegetable-harvest-dates-by-growing-zone',
    },
  ],
  [
    'rice-bean',
    {
      question:
        'Do identical rice bean planting dates give the same harvest in Myanmar?',
      answer:
        'The selected Central Dry Zone and hill entries both list May and June for planting. The former gives February and March for harvest. The latter gives September and October. A second Central Dry Zone entry also lists that autumn harvest.',
      description:
        'Compare rice bean seasons in Myanmar’s Central Dry Zone and hills. See how the same planting months correspond to different harvest periods.',
      examples: ['fao-peyin-mmr-mmr002-1', 'fao-peyin-mmr-mmr005'],
      article: '/journal/data/second-seasons-in-taro-and-pulses',
    },
  ],
  [
    'yardlong-bean',
    {
      question:
        'Does the yardlong bean season change between Nepal’s Terai and hills?',
      answer:
        'The available rows match exactly. Both give February 15 to May 15 for planting and April 15 to July 15 for harvest. That is 92 shared harvest dates. The two zone codes preserve their separate geographic coverage.',
      description:
        'Check the matching yardlong bean dates for Nepal’s Terai and hills. Compare the two zone codes and download both seasonal records.',
      examples: [
        'fao-yardlong-bean-npl-npl001',
        'fao-yardlong-bean-npl-npl002',
      ],
      article: '/journal/data/vegetable-harvest-dates-by-growing-zone',
    },
  ],
  [
    'guar',
    {
      question:
        'How much of the Southern Punjab guar calendar includes both activities?',
      answer:
        'Planting runs from March 1 to July 31 and harvest from June 1 to September 30. June and July therefore appear in both columns. The single PAK017 entry describes recurring work across the zone and cannot establish the age of a particular stand.',
      description:
        'Inspect the Southern Punjab guar calendar, see which two months contain both planting and harvesting and download the single FAO entry.',
      examples: ['fao-guar-pak-pak017'],
      article: '/journal/data/second-seasons-in-taro-and-pulses',
    },
  ],
]);
