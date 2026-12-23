import type { SeasonStudy, CalendarFeature } from './season-studies';
// Each study includes a same-crop comparison across two or more countries.
// Pin record IDs so each source season can be inspected independently.
export const matrixStudies: SeasonStudy[] = [
  {
    slug: 'carrot-beetroot-azerbaijan-bangladesh-bolivia',
    title: 'Carrot and beetroot in Azerbaijan, Algeria, Bangladesh and Bolivia',
    question: 'Which carrot harvest covers February and March in full?',
    answer:
      'The Altiplano carrot harvest in Bolivia runs from February 1 to March 31. The Old Himalayan Piedmont Plain record in Bangladesh starts December 30 and includes the entire Bolivian period. Both close before the May 25 start in AZE004.',
    note: 'Beetroot provides a different test in the same Azerbaijani zone. It shares June 5 to 20 with carrot there. Algeria’s DZA001 beetroot window ends on June 30, leaving the first ten days of July unique to AZE004 in that pair.',
    journal: 'vegetable-harvests-within-a-month',
    records: [
      'fao-carrot-aze-aze004-1',
      'fao-carrot-bgd-bgd001',
      'fao-carrot-bol-bol001',
      'fao-red-beet-aze-aze004',
      'fao-red-beet-dza-dza001',
    ],
    pairs: [
      [0, 1],
      [1, 2],
      [0, 2],
      [0, 3],
      [3, 4],
    ],
  },
  {
    slug: 'onion-garlic-bolivia-chile-colombia-algeria',
    title: 'Onion and garlic harvests in the Andes and North Africa',
    question:
      'How much of Bolivia’s onion harvest falls inside the Chilean period?',
    answer:
      'The two records share February 15 to March 15. That covers all of the Chilean Mediterranean entry but only the middle of the Altiplano period. The latter starts February 1 and continues until April 30.',
    note: 'Move to garlic and the common period contracts to February 20 to 28 in the Andina region of Colombia and the Algerian littoral. Among these four entries, only the Altiplano onion harvest reaches April.',
    journal: 'vegetable-harvests-within-a-month',
    records: [
      'fao-onion-bol-bol001',
      'fao-onion-chl-chl003-1',
      'fao-garlic-col-col003-1',
      'fao-garlic-dza-dza001',
    ],
    pairs: [
      [0, 1],
      [2, 3],
      [0, 2],
      [1, 3],
    ],
  },
  {
    slug: 'pumpkin-cucumber-chile-azerbaijan-cameroon',
    title: 'Pumpkin and cucumber in Chile, Azerbaijan and Cameroon',
    question:
      'Do pumpkin and cucumber share a picking week in Mediterranean Chile?',
    answer:
      'Only January 15 appears in both harvest windows. In the northwest coastal plain of Azerbaijan the common period runs from July 5 to July 15. The month label alone conceals that ten-day difference in duration.',
    note: 'The Chilean pumpkin season crosses New Year. All its dates fit within the longer August to March period in Cameroon’s Sudano-Sahelian area. Compare either of those entries with the short July window in AZE004.',
    journal: 'vegetable-harvests-within-a-month',
    records: [
      'fao-pumpkin-chl-chl003-1',
      'fao-cucumber-chl-chl003',
      'fao-pumpkin-aze-aze004',
      'fao-cucumber-aze-aze004-1',
      'fao-pumpkin-cmr-cmr001',
    ],
    pairs: [
      [0, 1],
      [2, 3],
      [0, 2],
      [1, 3],
      [0, 4],
    ],
  },
  {
    slug: 'lettuce-radish-leek-may-harvest',
    title: 'Lettuce, radish and leek across three continents',
    question: 'Which lettuce calendars share the last 27 days of May?',
    answer:
      'The Chilean arid zone lists the whole of May. In the Guinean zone of Côte d’Ivoire the lettuce window opens May 5 and continues into August. By contrast the Altiplano entry covers November and December.',
    note: 'In Egypt’s Delta, the leek harvest closes April 30 while the radish window extends to June 30. The same May filter that finds two lettuce records also finds radish here. For another leek comparison, the Djibouti coastal window closes a month before the Delta record.',
    journal: 'vegetable-harvests-within-a-month',
    records: [
      'fao-lettuce-chl-chl002',
      'fao-lettuce-civ-civ001',
      'fao-lettuce-bol-bol001',
      'fao-radish-egy-egy001',
      'fao-leek-egy-egy001',
      'fao-leek-dji-dji001',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 3],
      [3, 4],
      [4, 5],
    ],
  },
  {
    slug: 'faba-bean-bangladesh-colombia-chile-algeria',
    title: 'Four faba bean calendars from Bangladesh to Chile',
    question:
      'Can faba bean harvests be sequential even where planting overlaps?',
    answer:
      'The Old Brahmaputra Floodplain and the Algerian littoral share August 1 to September 15 for planting. The Bangladesh harvest closes April 15 and the Algerian one opens May 1, leaving 15 intervening dates.',
    note: 'In Colombia the Andina window contains the entire Bangladesh harvest. At the other end of the sequence, the Chilean arid zone picks up on August 1, the day after the Algerian window ends. This sequence refers to local calendars and says nothing about dispatch dates.',
    journal: 'pulse-calendars-and-the-year-boundary',
    records: [
      'fao-bean-broad-bgd-bgd009',
      'fao-bean-broad-dza-dza001-1',
      'fao-bean-broad-col-col003-1',
      'fao-bean-broad-chl-chl002',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 2],
      [1, 3],
      [2, 3],
    ],
  },
  {
    slug: 'cowpea-mung-bean-october-january',
    title: 'Cowpea and mung bean across October and January',
    question: 'Which cowpea records meet on October 15 alone?',
    answer:
      'In the Sudanese zone of Côte d’Ivoire, October 15 is the last day. In Cabo Verde’s CPV004 entry it is the first. The Cameroonian window spans both sides of that date and runs through October 30.',
    note: 'The Myanmar mung bean season wraps from December through January. Sri Lanka’s dry zone joins it for January 28 to 31. Choose mung bean in the matrix and inspect the January dates to distinguish four days from a full month.',
    journal: 'pulse-calendars-and-the-year-boundary',
    records: [
      'fao-cowpea-civ-civ004',
      'fao-cowpea-cpv-cpv004',
      'fao-cowpea-cmr-cmr001',
      'fao-green-gram-mmr-mmr001',
      'fao-green-gram-lka-lka001-1',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 2],
      [3, 4],
    ],
  },
  {
    slug: 'pigeon-pea-clover-winter-overlap',
    title: 'Pigeon pea, berseem clover and alfalfa at the year boundary',
    question:
      'How long do the pigeon pea seasons in Cabo Verde and Myanmar coincide?',
    answer:
      'The arid lowland record starts December 15. The Central Dry Zone in Myanmar is already harvesting by then and closes January 31. These two pieces of the calendar make one continuous 48-day interval.',
    note: 'Both periods fit within the December to May berseem clover record for Central Punjab. The western lowland alfalfa entry in North Korea meets that clover period in late May. These are separate forage and pulse calendars, so shared dates alone cannot establish a rotation.',
    journal: 'pulse-calendars-and-the-year-boundary',
    records: [
      'fao-pigeon-pea-cpv-cpv001',
      'fao-pigeon-pea-mmr-mmr002',
      'fao-pigeon-pea-ken-ken013',
      'fao-berseem-pak-pak001',
      'fao-alfalfa-prk-prk001',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 3],
      [3, 4],
    ],
  },
  {
    slug: 'sweet-potato-bangladesh-djibouti-cameroon',
    title: 'Sweet potato harvests in Bangladesh, Djibouti and Cameroon',
    question:
      'Does a February entry mean a full month of sweet potato harvest?',
    answer:
      'February 28 is the only February date on the Old Brahmaputra Floodplain calendar. The Djibouti coastal plains start February 1. The two share all dates from February 28 through March 25, inclusive.',
    note: 'Cameroon’s CMR002 harvest ends December 31. Neither of the other windows includes January, so a January gap remains among these three records. This selection cannot rule out January activity in another zone.',
    journal: 'pulse-calendars-and-the-year-boundary',
    records: [
      'fao-sweet-potato-bgd-bgd009',
      'fao-sweet-potato-dji-dji001',
      'fao-sweet-potato-cmr-cmr002',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 2],
    ],
  },
  {
    slug: 'durum-emmer-ethiopia-algeria-azerbaijan',
    title: 'Durum wheat and emmer in Ethiopia, Algeria and Azerbaijan',
    question:
      'Do the Ethiopian and Algerian durum calendars agree on sowing as well as harvest?',
    answer:
      'Both list June 10 to July 30 for harvest. The Ethiopian sub-moist zone plants in March and April. The Algerian littoral plants between November 1 and January 10. The two sowing windows share no dates.',
    note: 'The Ethiopian humid-zone emmer harvest fits entirely within that durum interval. Its June 25 opening is also the closing date for durum in AZE001. Keep grain type and zone visible when reading that one-day intersection.',
    journal: 'planting-dates-and-harvest-order',
    records: [
      'fao-wheat-durum-eth-eth003-1',
      'fao-wheat-durum-dza-dza001',
      'fao-wheat-durum-aze-aze001',
      'fao-wheat-emmer-eth-eth006',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 2],
      [0, 3],
      [2, 3],
    ],
  },
  {
    slug: 'flax-eritrea-ethiopia-nepal-azerbaijan',
    title: 'Flax in Eritrea, Ethiopia, Nepal and Azerbaijan',
    question:
      'Which flax season covers every date of the Eritrean moist lowland harvest?',
    answer:
      'Ethiopia’s sub-moist oil flax record opens September 25 and runs through December 30. It includes the October and November harvest in Eritrea. Its sowing dates also sit entirely within the Eritrean planting period.',
    note: 'Oil flax in Azerbaijan’s AZE004 crosses the May to June boundary in just seven days. The two month labels also appear on much longer crop records. Eritrea and Nepal use the general flax label. Verify end use before treating these crops as substitutes.',
    journal: 'planting-dates-and-harvest-order',
    records: [
      'fao-flax-eri-eri003',
      'fao-oil-flax-eth-eth003',
      'fao-flax-npl-npl001-1',
      'fao-oil-flax-aze-aze004',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3],
    ],
  },
  {
    slug: 'cotton-eritrea-senegal-nepal-pakistan',
    title: 'Cotton calendars in Eritrea, Senegal, Nepal and Pakistan',
    question:
      'Which cotton zones plant together but harvest at different times?',
    answer:
      'The Niayes entry in Senegal and the Eritrean moist lowland record both give June 15 to July 15 for planting. Senegal’s October harvest ends October 30. The Eritrean period starts November 15, with 15 dates in between.',
    note: 'The Terai record in Nepal spans October 15 to November 15, connecting those periods. Only its last date overlaps Eritrea. In Upper Sindh the harvest starts a month before the Terai and overlaps it through October 31.',
    journal: 'planting-dates-and-harvest-order',
    records: [
      'fao-cotonnier-eri-eri003',
      'fao-cotonnier-sen-sen004',
      'fao-cotton-npl-npl001',
      'fao-cotton-pak-pak004',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 2],
      [2, 3],
      [1, 3],
    ],
  },
  {
    slug: 'mustard-fenugreek-nepal-bangladesh-myanmar',
    title: 'Mustard and fenugreek in Nepal, Bangladesh and Myanmar',
    question: 'What changes when the Terai mustard window is held fixed?',
    answer:
      'Myanmar’s MMR006 harvest in February and March fits inside the January 1 to April 1 period in Nepal. In Bangladesh the BGD001 harvest is already over on December 20, despite October planting dates shared with the Terai.',
    note: 'The two Terai fenugreek records illustrate a missing value. One lists an October to December planting interval. The other supplies only a harvest period. Its harvest can be compared with mustard even though the planting overlap remains unknown.',
    journal: 'planting-dates-and-harvest-order',
    records: [
      'fao-broad-leaf-mustard-npl-npl001',
      'fao-mustard-bgd-bgd001',
      'fao-mustard-mmr-mmr006',
      'fao-fenugreek-npl-npl001-1',
      'fao-fenugreek-npl-npl001-2',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [3, 4],
    ],
  },
  {
    slug: 'orange-timor-leste-jordan-eritrea',
    title: 'Orange harvests in Timor-Leste, Jordan and Eritrea',
    question:
      'Do the north coast and northern upland share an orange harvest month?',
    answer:
      'Both calendars include June. In the north coast lowland of Timor-Leste, picking ends June 1. In the northern upland it starts June 1. That single date accounts for the entire intersection.',
    note: 'The Northern Jordan Valley and Eritrean moist lowland entries cover the whole year. Pair either with the north coast and the resulting 32 days describe only the shorter record. Hide full-year entries in the matrix to see where the seasonal evidence comes from.',
    journal: 'fruit-calendars-and-local-buying-windows',
    records: [
      'fao-orange-tls-tls001',
      'fao-orange-tls-tls003',
      'fao-orange-jor-jor001',
      'fao-orange-eri-eri003',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 2],
    ],
  },
  {
    slug: 'lemon-equatorial-guinea-chile-jordan',
    title: 'Lemon harvest coverage in Equatorial Guinea, Chile and Jordan',
    question:
      'Does a January lemon result apply to both parts of Equatorial Guinea?',
    answer:
      'The continental entry covers all months. The insular record runs from October 1 to December 31, so it contributes no January dates. A country-level match in January is entirely attributable to the continental entry here.',
    note: 'The Mediterranean record in Chile and the Northern Jordan Valley also list full years. Each gives the same 92 shared dates against the insular record. Requesting a specific picking week requires more local detail than a year-round entry provides.',
    journal: 'fruit-calendars-and-local-buying-windows',
    records: [
      'fao-lemon-gnq-gnq001',
      'fao-lemon-gnq-gnq002',
      'fao-lemon-chl-chl003',
      'fao-lemon-jor-jor001',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 2],
    ],
  },
  {
    slug: 'peach-cherry-jordan-chile',
    title: 'Peach and cherry harvest dates in Jordan and Chile',
    question: 'Which Jordanian peach window touches the Chilean harvest?',
    answer:
      'The Northern Badia harvest closes on December 1, the same date the Chilean Mediterranean season starts. Jordan’s Northern Highlands peach window runs from June 1 to September 1 and stays entirely separate from Chile.',
    note: 'In the Northern Highlands, cherry overlaps peach from June 1 to July 1. Substituting the Southern Highlands cherry calendar shortens the common period to June 1 to 15. The crop and zone together determine how much of June is shared.',
    journal: 'fruit-calendars-and-local-buying-windows',
    records: [
      'fao-peach-chl-chl003',
      'fao-peach-jor-jor007',
      'fao-peach-jor-jor004',
      'fao-cherry-all-varieties-jor-jor004',
      'fao-cherry-all-varieties-jor-jor006',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [2, 3],
      [2, 4],
      [3, 4],
    ],
  },
  {
    slug: 'almond-apricot-chile-jordan',
    title: 'Almond and apricot calendars in Chile and Jordan',
    question: 'How far apart are the Chilean and Jordanian almond harvests?',
    answer:
      'Mediterranean Chile ends March 31. Jordan’s Middle Highlands start June 15, leaving 75 calendar dates between them. The Northern Highlands start July 1. Neither of those Jordanian almond records shares a harvest date with Chile.',
    note: 'An apricot harvest in the Northern Badia starts April 15 and continues through May 15. The Northern Highlands apricot season then extends to June 1. Together they occupy part of the interval between the almond seasons, with distinct crops and locations.',
    journal: 'fruit-calendars-and-local-buying-windows',
    records: [
      'fao-almond-chl-chl003',
      'fao-almond-jor-jor004',
      'fao-almond-jor-jor005',
      'fao-apricot-jor-jor007',
      'fao-apricot-jor-jor004',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 2],
      [3, 4],
      [2, 4],
    ],
  },
];
export const matrixArticles = new Map<string, string>([
  [
    '/journal/data/vegetable-harvests-within-a-month',
    'How many harvest days can a single month hide?',
  ],
  [
    '/journal/data/pulse-calendars-and-the-year-boundary',
    'When does a December harvest continue into January?',
  ],
  [
    '/journal/data/planting-dates-and-harvest-order',
    'Can planting dates predict which crop comes off first?',
  ],
  [
    '/journal/data/fruit-calendars-and-local-buying-windows',
    'Which fruit calendars narrow a buying window?',
  ],
]);
export const matrixCalendars = new Map<string, CalendarFeature>([
  [
    'faba-bean',
    {
      question:
        'Does shared faba bean planting in Bangladesh and Algeria carry over to harvest?',
      answer:
        'The selected rows share 46 planting dates. On the Old Brahmaputra Floodplain, harvest ends April 15. The first Algerian littoral season begins May 1. The 15 dates in between are outside both harvests. Look for the source label “Bean, broad” when checking the entries.',
      description:
        'Trace faba bean planting across Bangladesh and Algeria, locate the April harvest gap and check broad bean records by season and growing zone.',
      examples: ['fao-bean-broad-bgd-bgd009', 'fao-bean-broad-dza-dza001-1'],
      article: '/journal/data/pulse-calendars-and-the-year-boundary',
    },
  ],
  [
    'carrot',
    {
      question: 'Can two carrot harvests cover all of February and March?',
      answer:
        'The Bolivia Altiplano entry covers exactly those two months. The Old Himalayan Piedmont Plain record starts December 30 and finishes April 15, so all 59 dates in the shorter period are shared. Its December cell represents only the last two dates.',
      description:
        'Check carrot harvest coverage in Bolivia and Bangladesh, including the two December dates that begin the longer period. Explore local sowing dates.',
      examples: ['fao-carrot-bgd-bgd001', 'fao-carrot-bol-bol001'],
      article: '/journal/data/vegetable-harvests-within-a-month',
    },
  ],
  [
    'onion',
    {
      question:
        'How many onion harvest dates do the Altiplano and Mediterranean Chile share?',
      answer:
        'The first Chilean season fits within the Bolivian period for 29 days, February 15 to March 15. The Altiplano record adds the first two weeks of February and all dates after March 15 through April 30. A February search finds both even for an enquiry about February 5.',
      description:
        'Compare the 29 shared onion harvest dates in Chile and Bolivia. Inspect the first Mediterranean season and check which origin covers early February.',
      examples: ['fao-onion-bol-bol001', 'fao-onion-chl-chl003-1'],
      article: '/journal/data/vegetable-harvests-within-a-month',
    },
  ],
  [
    'pumpkin',
    {
      question:
        'Is January a complete pumpkin harvest month in Mediterranean Chile?',
      answer:
        'The first CHL003 record includes October 15 to January 15. Its final month contributes 15 days. The CMR001 season in Cameroon includes those days and extends to March 30. Read the December and January portions together when counting the 93 shared dates.',
      description:
        'Follow a pumpkin season through New Year in Chile and Cameroon. See which half of January is covered and compare the two growing zones.',
      examples: ['fao-pumpkin-chl-chl003-1', 'fao-pumpkin-cmr-cmr001'],
      article: '/journal/data/vegetable-harvests-within-a-month',
    },
  ],
  [
    'cucumber',
    {
      question:
        'Can a July cucumber result be applied to both AZE004 and CHL003?',
      answer:
        'The first northwest coastal plain season in Azerbaijan lasts from May 30 to July 15 for harvest. The Chilean Mediterranean entry is confined to January 15 through February 15. There is no common harvest date. In Chile, January 15 also closes the first pumpkin harvest.',
      description:
        'Find local cucumber picking periods in Azerbaijan and Chile. Check the mid-July cut-off and the single January date shared with pumpkin.',
      examples: ['fao-cucumber-aze-aze004-1', 'fao-cucumber-chl-chl003'],
      article: '/journal/data/vegetable-harvests-within-a-month',
    },
  ],
  [
    'sweet-potato',
    {
      question:
        'What does a February match for sweet potato mean on the Old Brahmaputra Floodplain?',
      answer:
        'February 28 opens harvest in this Bangladesh entry. The Djibouti coastal plains start February 1. Both include March 1 to 25, bringing their shared period to 26 dates. For an early February enquiry only the coastal plains fit this pair.',
      description:
        'Inspect the February start of sweet potato harvest in Bangladesh and Djibouti. Count the common days and follow each record into March.',
      examples: ['fao-sweet-potato-bgd-bgd009', 'fao-sweet-potato-dji-dji001'],
      article: '/journal/data/pulse-calendars-and-the-year-boundary',
    },
  ],
  [
    'cowpea',
    {
      question: 'Which cowpea records meet for only one day in October?',
      answer:
        'October 15 closes the Sudanese zone harvest in Côte d’Ivoire and opens the CPV004 harvest in Cabo Verde. For a second October collection, check the Sudano-Sahelian entry in Cameroon. It overlaps CPV004 from October 15 through 30.',
      description:
        'Locate the October 15 cowpea handover between Côte d’Ivoire and Cabo Verde and compare the longer October overlap with Cameroon.',
      examples: ['fao-cowpea-civ-civ004', 'fao-cowpea-cpv-cpv004'],
      article: '/journal/data/pulse-calendars-and-the-year-boundary',
    },
  ],
  [
    'lettuce',
    {
      question: 'Which part of May falls inside both lettuce calendars?',
      answer:
        'Chile’s arid zone lists May 1 to 31. The Guinean zone of Côte d’Ivoire begins May 5 and continues through August 15. A seven-day interval can fit both starting as early as May 5 or as late as May 25. Check local picking plans before booking a collection.',
      description:
        'Compare lettuce harvest dates in Chile and Côte d’Ivoire. Identify the first and last complete weeks that can fit within their common May period.',
      examples: ['fao-lettuce-chl-chl002', 'fao-lettuce-civ-civ001'],
      article: '/journal/data/vegetable-harvests-within-a-month',
    },
  ],
  [
    'garlic',
    {
      question: 'Would the first week of February fit both garlic harvests?',
      answer:
        'The first Andina season in Colombia includes that week. In the Algerian littoral, harvest starts February 20. The common dates are February 20 to 28. After that, the Algerian calendar continues for another 20 days in March.',
      description:
        'Check garlic harvest dates in Colombia and Algeria. Find their nine shared February days and compare the regional planting periods.',
      examples: ['fao-garlic-col-col003-1', 'fao-garlic-dza-dza001'],
      article: '/journal/data/vegetable-harvests-within-a-month',
    },
  ],
  [
    'beetroot',
    {
      question:
        'How does the AZE004 beetroot season extend past the Algerian harvest?',
      answer:
        'The source calls the crop red beet. In Azerbaijan’s northwest coastal plain the June 5 to July 10 harvest shares 26 June dates with DZA001. The ten July dates fall outside the Algerian period. Both entries include March for planting.',
      description:
        'Follow red beet planting and harvest in Algeria and Azerbaijan. Compare the 26 shared June dates and the extension into early July.',
      examples: ['fao-red-beet-aze-aze004', 'fao-red-beet-dza-dza001'],
      article: '/journal/data/vegetable-harvests-within-a-month',
    },
  ],
  [
    'durum-wheat',
    {
      question:
        'Which durum wheat comparison gives 51 harvest days but no shared planting dates?',
      answer:
        'Algeria’s DZA001 and the first Ethiopian ETH003 entry both run from June 10 to July 30 for harvest. Sowing runs from November into January in Algeria and from March into April in Ethiopia. Use the two operations separately when comparing these zones.',
      description:
        'Inspect durum wheat calendars in Algeria and Ethiopia. See why a common June to July harvest can follow separate planting periods.',
      examples: ['fao-wheat-durum-dza-dza001', 'fao-wheat-durum-eth-eth003-1'],
      article: '/journal/data/planting-dates-and-harvest-order',
    },
  ],
  [
    'mustard',
    {
      question: 'What follows the common October mustard sowing period?',
      answer:
        'The Terai and Old Himalayan Piedmont Plain entries share October 15 to 30 for planting. In Bangladesh harvest starts December 10 and closes ten days later. The Terai period begins January 1. December 21 through 31 lie between the two harvests.',
      description:
        'Find mustard planting and harvesting by local season in Nepal and Bangladesh. Check the common October dates and the gap in late December.',
      examples: ['fao-broad-leaf-mustard-npl-npl001', 'fao-mustard-bgd-bgd001'],
      article: '/journal/data/planting-dates-and-harvest-order',
    },
  ],
  [
    'radish',
    {
      question:
        'Do these two radish harvest windows provide uninterrupted coverage into July?',
      answer:
        'The Egyptian Delta ends June 30. Gabon’s GAB003 entry begins July 5. The first four July dates fall outside both records. On a monthly chart the coloured June and July cells sit next to each other, so open the dates before assuming continuity.',
      description:
        'Compare radish harvest periods in Egypt and Gabon. Identify a four-day July gap that adjoining month labels alone cannot show.',
      examples: ['fao-radish-egy-egy001', 'fao-radish-gab-gab003-1'],
      article: '/journal/data/vegetable-harvests-within-a-month',
    },
  ],
  [
    'leek',
    {
      question: 'Which leek calendar still includes April?',
      answer:
        'The Egyptian Delta and Djibouti’s coastal plains both open on January 1. They share the first 90 days of the recurring year. The Djibouti window ends March 31 while the Delta entry covers all 30 days of April as well.',
      description:
        'Compare leek harvesting in Egypt and Djibouti from January to April. See the shared first quarter and the additional month in the Delta.',
      examples: ['fao-leek-dji-dji001', 'fao-leek-egy-egy001'],
      article: '/journal/data/vegetable-harvests-within-a-month',
    },
  ],
  [
    'mung-bean',
    {
      question:
        'Which four January dates connect Myanmar and Sri Lanka for mung bean?',
      answer:
        'The Myanmar MMR001 record includes December and January. Sri Lanka’s first dry-zone green gram record opens January 28. The intersection therefore runs January 28 to 31. The Sri Lankan entry continues another 15 dates into February.',
      description:
        'Check green gram and mung bean harvest dates in Sri Lanka and Myanmar. Trace a season across December and the four shared dates in January.',
      examples: ['fao-green-gram-lka-lka001-1', 'fao-green-gram-mmr-mmr001'],
      article: '/journal/data/pulse-calendars-and-the-year-boundary',
    },
  ],
  [
    'pigeon-pea',
    {
      question:
        'Why does the pigeon pea chart show activity at both ends of the year?',
      answer:
        'The Cabo Verde arid lowlands and Myanmar’s Central Dry Zone share 17 dates in December and 31 in January. December 31 and January 1 both count. Together the two sections form one 48-day period from December 15 to January 31.',
      description:
        'Read the cross-year pigeon pea season in Cabo Verde and Myanmar. Reconcile December and January on the timeline and inspect the local records.',
      examples: ['fao-pigeon-pea-cpv-cpv001', 'fao-pigeon-pea-mmr-mmr002'],
      article: '/journal/data/pulse-calendars-and-the-year-boundary',
    },
  ],
  [
    'flax',
    {
      question:
        'Are the flax records in Eritrea and Ethiopia equally specific?',
      answer:
        'The Eritrean moist lowland label is flax. The Ethiopian sub-moist record specifies oil flax. Both cover October and November for harvest, a total of 61 dates. Confirm the intended crop use locally before applying these dates to a fibre or oilseed enquiry.',
      description:
        'Distinguish flax and oil flax labels in Eritrea and Ethiopia. Compare harvest coverage for October and November with the local planting dates.',
      examples: ['fao-flax-eri-eri003', 'fao-oil-flax-eth-eth003'],
      article: '/journal/data/planting-dates-and-harvest-order',
    },
  ],
  [
    'cotton',
    {
      question:
        'What happens after the identical cotton planting dates in Eritrea and Senegal?',
      answer:
        'Both entries list June 15 to July 15 for planting. The Senegalese Niayes harvest ends October 30. Picking in the Eritrean moist lowland starts November 15. Including October 31, there are 15 dates outside both windows between the two periods.',
      description:
        'Compare cotton in Senegal’s Niayes and Eritrea’s moist lowland. Trace identical planting dates to two harvest periods separated by 15 days.',
      examples: ['fao-cotonnier-eri-eri003', 'fao-cotonnier-sen-sen004'],
      article: '/journal/data/planting-dates-and-harvest-order',
    },
  ],
  [
    'orange',
    {
      question:
        'Is June a full orange harvest month on the north coast of Timor-Leste?',
      answer:
        'The North Coast Lowland period ends on June 1. The Northern Upland begins that day and covers the rest of June as well. Both records appear in the June matrix column, yet June 1 is their only shared harvest date.',
      description:
        'Inspect orange harvesting in coastal and upland Timor-Leste. Find the single shared date in June and separate shorter windows from annual coverage.',
      examples: ['fao-orange-tls-tls001', 'fao-orange-tls-tls003'],
      article: '/journal/data/fruit-calendars-and-local-buying-windows',
    },
  ],
  [
    'lemon',
    {
      question: 'Why does Equatorial Guinea show a January lemon record?',
      answer:
        'The continental entry covers the year. The insular entry covers only October through December. Excluding full-year windows therefore removes the January match and leaves one October record. This checks which entry supports each month.',
      description:
        'Separate insular and continental lemon seasons in Equatorial Guinea. See how a full-year record changes the January and October results.',
      examples: ['fao-lemon-gnq-gnq001', 'fao-lemon-gnq-gnq002'],
      article: '/journal/data/fruit-calendars-and-local-buying-windows',
    },
  ],
  [
    'peach',
    {
      question: 'Which peach harvests meet on December 1?',
      answer:
        'In Jordan’s Northern Badia, October 1 to December 1 is the listed picking interval. Mediterranean Chile starts on that final day and continues through February. Another Jordanian record, the Northern Highlands, ends back on September 1.',
      description:
        'Find the December 1 peach harvest handover between Jordan and Chile. Compare the Northern Badia and Northern Highlands picking dates.',
      examples: ['fao-peach-chl-chl003', 'fao-peach-jor-jor007'],
      article: '/journal/data/fruit-calendars-and-local-buying-windows',
    },
  ],
  [
    'almond',
    {
      question:
        'How long is the gap between the Chilean and Jordanian almond records?',
      answer:
        'March 31 closes the Mediterranean Chile entry. The Middle Highlands in Jordan start June 15. April and May contribute 61 intervening dates and June adds another 14. Jordan’s Northern Highlands start later still, on July 1.',
      description:
        'Calculate the 75 dates between almond harvests in Chile and Jordan. Check how a different Jordanian highland changes the opening day.',
      examples: ['fao-almond-chl-chl003', 'fao-almond-jor-jor005'],
      article: '/journal/data/fruit-calendars-and-local-buying-windows',
    },
  ],
  [
    'apricot',
    {
      question: 'When are both Jordanian apricot zones in harvest?',
      answer:
        'The Northern Badia opens April 15 and the Northern Highlands open May 1. Both include May 1 through 15. Only the highland entry continues into June, where the single listed date is June 1.',
      description:
        'Compare Northern Badia and Northern Highlands apricot calendars in Jordan. Find the common May fortnight and the final June date.',
      examples: ['fao-apricot-jor-jor004', 'fao-apricot-jor-jor007'],
      article: '/journal/data/fruit-calendars-and-local-buying-windows',
    },
  ],
  [
    'fenugreek',
    {
      question:
        'Can the second Terai fenugreek sowing period be recovered from harvest dates?',
      answer:
        'The second record reports December 1 to February 1 for harvest and leaves sowing blank. The first record supplies both fields. Its harvest starts February 15. Treat the second sowing period as unknown even when the harvest can be compared.',
      description:
        'Check Nepal’s two Terai fenugreek seasons. Distinguish an unavailable planting period from the known break between the two harvests.',
      examples: ['fao-fenugreek-npl-npl001-1', 'fao-fenugreek-npl-npl001-2'],
      article: '/journal/data/planting-dates-and-harvest-order',
    },
  ],
  [
    'alfalfa',
    {
      question:
        'How much later does the northern upland alfalfa harvest start?',
      answer:
        'The western lowland record in North Korea opens May 20 and the northern upland opens May 30. They close together June 30. This gives 32 common harvest dates. Their planting periods coincide for September 20 to 30.',
      description:
        'Compare North Korean alfalfa dates in the western lowlands and northern uplands, including a ten-day difference in harvest opening dates.',
      examples: ['fao-alfalfa-prk-prk001', 'fao-alfalfa-prk-prk002'],
      article: '/journal/data/pulse-calendars-and-the-year-boundary',
    },
  ],
  [
    'berseem-clover',
    {
      question:
        'Do the Central and Northern Punjab berseem records shift the harvest month?',
      answer:
        'Both Pakistani entries list December 1 to May 31 for harvest and September 1 to November 30 for planting. Southern Punjab gives the same intervals. Three separate zone codes therefore describe one timing pattern. The records do not specify individual cutting dates.',
      description:
        'Review berseem clover in three Punjab zones. Verify the common December to May harvest and distinguish regional coverage from cutting dates.',
      examples: ['fao-berseem-pak-pak001', 'fao-berseem-pak-pak012'],
      article: '/journal/data/pulse-calendars-and-the-year-boundary',
    },
  ],
  [
    'cherry',
    {
      question:
        'Which Jordanian highland includes the second half of June for cherries?',
      answer:
        'Both records begin harvest May 1. The Southern Highlands close June 15. In the Northern Highlands picking continues through July 1. The extra 16 dates include the final 15 days of June and the first day of July.',
      description:
        'Find the cherry harvest extension into late June and July in Jordan’s Northern Highlands. Compare it with the southern highland dates.',
      examples: [
        'fao-cherry-all-varieties-jor-jor004',
        'fao-cherry-all-varieties-jor-jor006',
      ],
      article: '/journal/data/fruit-calendars-and-local-buying-windows',
    },
  ],
  [
    'emmer',
    {
      question:
        'How much of the Ethiopian humid-zone emmer harvest falls in June?',
      answer:
        'The single emmer entry gives June 25 to July 20. Six dates are in June and 20 in July. A nearby comparison in time is the ETH003 durum season. It covers all 26 dates but changes both the wheat type and the agroecological zone.',
      description:
        'Inspect the single Ethiopian emmer calendar and its 26 harvest dates. Follow the June to July window and compare it with a separate durum record.',
      examples: ['fao-wheat-emmer-eth-eth006'],
      article: '/journal/data/planting-dates-and-harvest-order',
    },
  ],
]);
