import type { SeasonStudy, CalendarFeature } from './season-studies';
// Each study includes a same-crop comparison across two or more countries.
// Pin record IDs so each source season can be inspected independently.
export const availabilityStudies: SeasonStudy[] = [
  {
    slug: 'bread-wheat-july-ethiopia-ecuador-burundi',
    title: 'July bread wheat in Ethiopia, Ecuador and Burundi',
    question: 'Which wheat records cover the full week of July 24 to 30?',
    answer:
      'The first Ethiopian ETH003 and Ecuadorian ECU002 seasons both cover the week. The high-altitude Burundi record opens on July 30, so it contributes one day. The north coast plain entry in Azerbaijan has already closed by June 25.',
    note: 'Move the week forward to July 30 through August 5. The Burundi and Ecuadorian records now cover every requested day. The Ethiopian one ends on July 30. A country list for July alone would miss this change.',
    journal: 'grain-harvests-for-a-specific-week',
    records: [
      'fao-wheat-bread-eth-eth003-1',
      'fao-wheat-bread-ecu-ecu002-1',
      'fao-wheat-bread-bdi-bdi003',
      'fao-wheat-bread-aze-aze001',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 2],
      [0, 3],
      [1, 3],
    ],
  },
  {
    slug: 'barley-bolivia-chile-colombia-bangladesh',
    title: 'Barley across Bolivia, Chile, Colombia and Bangladesh',
    question:
      'Which two barley records contain the whole of March in the Bolivian Altiplano?',
    answer:
      'The first Andina season in Colombia runs from January 1 to March 31. Bangladesh’s Tista Meander Floodplain runs from February 23 to April 25. Both cover every day of the March harvest in the Altiplano.',
    note: 'Chile’s Mediterranean barley season carries into the first 15 days of January. That gives it a short intersection with the Colombian entry. The second Andina harvest starts in July, so the season number matters for a January search.',
    journal: 'grain-harvests-for-a-specific-week',
    records: [
      'fao-barley-bol-bol001',
      'fao-barley-col-col003-1',
      'fao-barley-bgd-bgd003',
      'fao-barley-chl-chl003',
      'fao-barley-col-col003-2',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 2],
      [1, 3],
      [3, 4],
    ],
  },
  {
    slug: 'oats-bolivia-chile-colombia-azerbaijan',
    title: 'Oat harvests from the Andes to Azerbaijan',
    question: 'Which oat seasons include the first half of April?',
    answer:
      'The first Andina record in Colombia covers January through April. Bolivia’s Altiplano starts on March 1 and closes April 15. Both include April 1 to 15. The Chilean Mediterranean entry is already over on February 15.',
    note: 'The Chilean and Colombian records share January 1 through February 15. In Azerbaijan the AZE001 harvest is much later, crossing June into July. Its July portion lasts just five days.',
    journal: 'grain-harvests-for-a-specific-week',
    records: [
      'fao-oats-bol-bol001',
      'fao-oats-col-col003-1',
      'fao-oats-chl-chl003',
      'fao-oats-aze-aze001',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 2],
      [1, 3],
    ],
  },
  {
    slug: 'millet-ghana-guinea-cameroon-cote-divoire',
    title: 'Millet in Ghana, Guinea, Cameroon and Côte d’Ivoire',
    question: 'Which millet records still cover November 16 to 30?',
    answer:
      'Ghana’s transitional zone and the selected Sudano-Guinean zone of Côte d’Ivoire both close November 30. In north-western Guinea the last date is November 15. The Cameroonian Sudano-Sahelian entry closes a month earlier.',
    note: 'All four intersect from October 1 to 15. Using the full month would remove the Cameroonian entry. These records carry the source label Mil africain. Check the species before comparing them with a named finger or foxtail millet season.',
    journal: 'grain-harvests-for-a-specific-week',
    records: [
      'fao-mil-africain-gha-gha004',
      'fao-mil-africain-gin-gin003',
      'fao-mil-africain-cmr-cmr001',
      'fao-mil-africain-civ-civ003',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 2],
      [2, 3],
    ],
  },
  {
    slug: 'chickpea-lentil-algeria-bangladesh-azerbaijan',
    title: 'Chickpea and lentil in Algeria, Bangladesh and Azerbaijan',
    question:
      'Is June a common harvest month for the two pulses in coastal Algeria?',
    answer:
      'The DZA001 lentil harvest runs from May 1 to June 30. Chickpea in the same zone starts June 1 and continues through July. The whole of June belongs to both. On Azerbaijan’s northern slopes lentil joins that June period for six days.',
    note: 'The two Bangladesh records cover different floodplains. Lentil in BGD010 finishes February 25. Chickpea in BGD012 begins March 25. Compare the zone codes before treating the break as a property of the crops.',
    journal: 'pulses-and-cassava-between-seasons',
    records: [
      'fao-chick-pea-dza-dza001',
      'fao-lentil-dza-dza001',
      'fao-lentil-aze-aze002',
      'fao-lentil-bgd-bgd010',
      'fao-chick-pea-bgd-bgd012',
    ],
    pairs: [
      [0, 1],
      [1, 2],
      [1, 3],
      [0, 4],
      [3, 4],
    ],
  },
  {
    slug: 'dry-pea-groundnut-bangladesh-bolivia-burundi',
    title: 'Dry pea and groundnut around the end of April',
    question: 'Does a Bangladesh groundnut harvest close before dry pea?',
    answer:
      'The Old Meghna Estuarine Floodplain peanut record ends April 10. The Low Ganges River Floodplain dry pea record extends to April 14. They have March 10 through April 10 in common, with four more dates on the dry pea side.',
    note: 'For groundnut, both the Imbo plain in Burundi and Bolivia’s inter-Andean valleys cover all the selected Bangladesh dates. For dry pea the Andina record in Colombia does not begin until June 1. Each comparison changes only one crop at a time.',
    journal: 'pulses-and-cassava-between-seasons',
    records: [
      'fao-pea-dry-bgd-bgd012',
      'fao-peanut-bgd-bgd019',
      'fao-peanut-bdi-bdi001',
      'fao-peanut-bol-bol002',
      'fao-pea-dry-col-col003-1',
    ],
    pairs: [
      [0, 1],
      [1, 2],
      [1, 3],
      [2, 3],
      [0, 4],
    ],
  },
  {
    slug: 'lima-common-bean-kyrgyzstan-nepal-cabo-verde',
    title: 'Lima beans and dry common beans across five zones',
    question:
      'How much of the Cabo Verde lima bean harvest fits the Terai dry bean period?',
    answer:
      'The Cabo Verde entry runs November 15 to February 10. Nepal’s Terai dry common bean record starts a month earlier and continues five days longer. It contains every Cabo Verde date. The second Nepal hill season closes December 15.',
    note: 'In Azerbaijan and Kyrgyzstan the chosen lima bean records agree on both operations, including June 10 to July 10 for harvest. This agreement concerns two particular zones. It does not imply the same timing for every bean type.',
    journal: 'pulses-and-cassava-between-seasons',
    records: [
      'fao-bean-lima-cpv-cpv004',
      'fao-bean-common-dry-npl-npl001',
      'fao-bean-common-dry-npl-npl002-2',
      'fao-bean-lima-aze-aze001',
      'fao-bean-lima-kgz-kgz001-1',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 2],
      [0, 3],
      [3, 4],
    ],
  },
  {
    slug: 'cassava-cameroon-bolivia-cote-divoire',
    title: 'Cassava harvest coverage in Cameroon, Bolivia and Côte d’Ivoire',
    question:
      'Which months contain harvest dates in all three cassava records?',
    answer:
      'The first common date is February 1, when the Bolivian plains entry opens. The last is March 28, when the CMR002 harvest ends. This leaves 56 shared dates. February is the only complete month inside that interval.',
    note: 'Bolivia and the Guinean zone of Côte d’Ivoire continue into May. Only the Bolivian entry reaches May 31. For a late May enquiry, retaining that final date changes the result even though both records appear in the month view.',
    journal: 'pulses-and-cassava-between-seasons',
    records: [
      'fao-cassava-bol-bol003',
      'fao-cassava-civ-civ001',
      'fao-cassava-cmr-cmr002',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 2],
    ],
  },
  {
    slug: 'cabbage-brussels-sprouts-chile-cameroon-nepal',
    title: 'Cabbage and Brussels sprouts across four countries',
    question: 'How can two August cabbage harvests meet for only one day?',
    answer:
      'In Mediterranean Chile, August 15 closes the reported harvest. In the Sudano-Sahelian area of Cameroon, August 15 is the opening date. Keeping both endpoints gives one day in common. No two-day request fits both.',
    note: 'One Nepalese hill entry for Brussels sprouts also has a single date, January 15. It falls inside the Egyptian Delta period. The Terai entry begins February 15, so combining these two Nepalese records into a single January to March period would introduce extra dates.',
    journal: 'brassica-harvests-at-the-edges-of-a-month',
    records: [
      'fao-cabbage-chl-chl003',
      'fao-cabbage-cmr-cmr001',
      'fao-brussels-sprouts-npl-npl002-1',
      'fao-brussels-sprouts-egy-egy001',
      'fao-brussels-sprouts-npl-npl001',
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
    slug: 'broccoli-cauliflower-cabo-verde-bangladesh-colombia',
    title: 'Broccoli and cauliflower in Cabo Verde, Bangladesh and Colombia',
    question: 'Which January days belong to broccoli alone in CPV002?',
    answer:
      'The Cabo Verde broccoli harvest opens January 5 and cauliflower begins January 10. Both finish April 10. January 5 through 9 are unique to broccoli in that pair.',
    note: 'The Bangladesh cauliflower entry spans November 20 to February 28 and shares January 10 to February 28 with CPV002. The first Colombian Andina broccoli record begins May 10, exactly a month after the Cabo Verde closing date.',
    journal: 'brassica-harvests-at-the-edges-of-a-month',
    records: [
      'fao-broccoli-cpv-cpv002',
      'fao-cauliflower-cpv-cpv002',
      'fao-cauliflower-bgd-bgd001',
      'fao-broccoli-col-col003-1',
      'fao-broccoli-aze-aze004',
    ],
    pairs: [
      [0, 1],
      [1, 2],
      [0, 3],
      [3, 4],
    ],
  },
  {
    slug: 'kale-pak-choi-liberia-kenya-uganda',
    title: 'Kale and pak choi across Liberia, Kenya and Uganda',
    question:
      'Which leafy harvests reach June 15 in the selected East African zones?',
    answer:
      'The first pak choi record in Kenya’s lower midland zone closes June 15. The Karamoja kale record in Uganda starts that day. Kenya’s first KEN003 kale period covers the whole Uganda interval through July 30.',
    note: 'On the Liberian coastal plains the first kale period closes March 31. The first pak choi period begins June 1. Checking each crop separately avoids treating the intervening two months as a continuous local leaf harvest.',
    journal: 'brassica-harvests-at-the-edges-of-a-month',
    records: [
      'fao-kale-uga-uga001',
      'fao-kales-ken-ken003-1',
      'fao-bok-choy-ken-ken018-1',
      'fao-kale-lbr-lbr001-1',
      'fao-bok-choy-lbr-lbr001-1',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 2],
      [1, 3],
      [2, 4],
      [3, 4],
    ],
  },
  {
    slug: 'turnip-cabo-verde-cameroon-azerbaijan',
    title: 'Turnip harvests in Cabo Verde, Cameroon and Azerbaijan',
    question: 'Which turnip calendar crosses the New Year?',
    answer:
      'The first CPV002 season starts November 10 and runs through June 10. In Azerbaijan’s AZE004 the harvest closes November 20, so their intersection lasts eleven days. Cameroon’s CMR001 season begins April 15.',
    note: 'The same Cabo Verde entry overlaps the Cameroonian harvest in spring. Keeping both ends of a wrapped interval is essential here. Truncating it at December 31 would remove the entire April to June intersection.',
    journal: 'brassica-harvests-at-the-edges-of-a-month',
    records: [
      'fao-turnip-cpv-cpv002-1',
      'fao-turnip-aze-aze004',
      'fao-turnip-cmr-cmr001',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 2],
    ],
  },
  {
    slug: 'tomato-chilli-eggplant-azerbaijan-colombia-chile',
    title: 'Tomato, dry chilli and eggplant across three growing regions',
    question: 'Do three vegetable entries in AZE004 give the same harvest?',
    answer:
      'Tomato, dry chilli and eggplant each list June 30 through July 20 in the northwest coastal plain of Azerbaijan. In Colombia’s Caribbean zone the first eggplant entry starts July 1. The first dry chilli period there already starts May 1.',
    note: 'Comparing tomato with the first Mediterranean Chilean season gives zero common harvest dates. For the second Chilean entry the harvest field is absent. Only the first comparison establishes that the reported periods are separate.',
    journal: 'fresh-produce-harvests-and-missing-dates',
    records: [
      'fao-tomato-aze-aze004',
      'fao-chilli-dry-aze-aze004',
      'fao-eggplant-aze-aze004',
      'fao-chilli-dry-col-col001-1',
      'fao-eggplant-col-col001-1',
      'fao-tomato-chl-chl003-1',
      'fao-tomato-chl-chl003-2',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 4],
      [3, 4],
      [0, 5],
      [0, 6],
    ],
  },
  {
    slug: 'sweetcorn-burundi-cameroon-azerbaijan',
    title: 'Sweetcorn in Burundi, Cameroon, Azerbaijan and Côte d’Ivoire',
    question: 'Is July 31 a shared sweetcorn harvest date?',
    answer:
      'The first Imbo plain and Guinean zone records both close July 30. In Cameroon the CMR001 entry opens August 1. Of these four records only Azerbaijan’s first AZE001 season, July 5 to August 15, includes July 31.',
    note: 'The same Azerbaijan period shares July 5 through 30 with both earlier entries and August 1 to 15 with Cameroon. The source identifies sweet corn. A grain maize calendar would answer a different commodity question.',
    journal: 'fresh-produce-harvests-and-missing-dates',
    records: [
      'fao-corn-sweet-bdi-bdi001-1',
      'fao-corn-sweet-civ-civ001-1',
      'fao-corn-sweet-cmr-cmr001',
      'fao-corn-sweet-aze-aze001-1',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 3],
      [2, 3],
    ],
  },
  {
    slug: 'watermelon-melon-cameroon-chile-azerbaijan',
    title: 'Watermelon and melon in Cameroon, Chile and Azerbaijan',
    question:
      'Which melon calendar contains the entire Mediterranean Chile watermelon period?',
    answer:
      'Cameroon’s CMR001 melon entry spans August 1 to March 30. Chile’s watermelon harvest runs from November 15 to February 15 and fits completely within it. In Cameroon the second CMR003 watermelon entry includes November 15 to December 31.',
    note: 'The latter record lacks planting dates. Its known harvest can still be tested. For another same-crop check, the melon harvest on Azerbaijan’s eastern slopes runs August 10 to September 29, entirely within the longer Cameroonian melon period.',
    journal: 'fresh-produce-harvests-and-missing-dates',
    records: [
      'fao-watermelon-chl-chl003',
      'fao-melon-cmr-cmr001',
      'fao-watermelon-cmr-cmr003-2',
      'fao-melon-aze-aze007',
      'fao-watermelon-aze-aze004',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [1, 3],
    ],
  },
  {
    slug: 'grapes-apples-jordan-chile-bolivia',
    title: 'Grapes and apples in Jordan, Chile and Bolivia',
    question: 'Which apple records include the Bolivian grape harvest?',
    answer:
      'The grape record for Bolivia’s inter-Andean valleys covers June 15 to July 15. Both the Northern and Southern Highlands apple periods in Jordan contain every one of those dates. The Southern Highlands begin a month earlier.',
    note: 'The Mediterranean Chile grape harvest ends April 30, leaving 45 intervening dates before the Bolivian opening. The Northern Jordan Valley grape record covers a full year. It cannot narrow either period to a more precise picking week.',
    journal: 'fresh-produce-harvests-and-missing-dates',
    records: [
      'fao-grape-bol-bol002',
      'fao-grape-chl-chl003',
      'fao-grape-jor-jor001',
      'fao-apple-jor-jor004',
      'fao-apple-jor-jor006',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 2],
      [0, 3],
      [0, 4],
      [3, 4],
    ],
  },
];
export const availabilityArticles = new Map<string, string>([
  [
    '/journal/data/grain-harvests-for-a-specific-week',
    'Which grain harvests cover a whole week in July?',
  ],
  [
    '/journal/data/pulses-and-cassava-between-seasons',
    'How to spot a gap between two pulse harvests',
  ],
  [
    '/journal/data/brassica-harvests-at-the-edges-of-a-month',
    'What a one-day cabbage harvest overlap reveals',
  ],
  [
    '/journal/data/fresh-produce-harvests-and-missing-dates',
    'How far can a fruit and vegetable calendar take a buyer?',
  ],
]);
export const availabilityCalendars = new Map<string, CalendarFeature>([
  [
    'chili-pepper',
    {
      question: 'Which dry chilli record includes the last week of July?',
      answer:
        'Colombia’s Caribbean first season includes July 25 through 31. In Azerbaijan’s AZE004 harvest ends July 20. Both entries share the entire June 30 to July 20 interval, even though Colombia begins picking on May 1.',
      description:
        'Compare dry chilli in the Colombian Caribbean and Azerbaijan. Check the last week of July and inspect the source label for each pepper season.',
      examples: ['fao-chilli-dry-aze-aze004', 'fao-chilli-dry-col-col001-1'],
      article: '/journal/data/fresh-produce-harvests-and-missing-dates',
    },
  ],
  [
    'sweetcorn',
    {
      question:
        'Does the Imbo plain sweetcorn harvest reach the Cameroon opening?',
      answer:
        'In Burundi the first Imbo plain period covers July 1 through 30. The Cameroon CMR001 period starts August 1. July 31 sits between them. To check a late July enquiry, keep sweet corn separate from grain maize.',
      description:
        'Locate the day between sweetcorn harvests in Burundi and Cameroon, compare planting periods and check local sweet corn dates in other zones.',
      examples: ['fao-corn-sweet-bdi-bdi001-1', 'fao-corn-sweet-cmr-cmr001'],
      article: '/journal/data/fresh-produce-harvests-and-missing-dates',
    },
  ],
  [
    'eggplant',
    {
      question:
        'How many of the first 21 July dates do these eggplant harvests share?',
      answer:
        'The Colombian Caribbean record opens July 1, a day after the AZE004 opening in Azerbaijan. Both include July 1 to 20. Only the Colombian season covers July 21 and it continues through August 31.',
      description:
        'Compare the 20 July harvest dates common to eggplant in Colombia and Azerbaijan, then check local planting dates and export the records.',
      examples: ['fao-eggplant-aze-aze004', 'fao-eggplant-col-col001-1'],
      article: '/journal/data/fresh-produce-harvests-and-missing-dates',
    },
  ],
  [
    'watermelon',
    {
      question:
        'Which watermelon record still covers the first week of January?',
      answer:
        'The Mediterranean Chile harvest continues to February 15. The second CMR003 entry in Cameroon ends December 31. Both open November 15, but only Chile has a planting period in this pair.',
      description:
        'Check watermelon seasons that open on November 15 in Chile and Cameroon. Find the January harvest and distinguish a missing planting period.',
      examples: ['fao-watermelon-chl-chl003', 'fao-watermelon-cmr-cmr003-2'],
      article: '/journal/data/fresh-produce-harvests-and-missing-dates',
    },
  ],
  [
    'cassava',
    {
      question:
        'When does the Bolivian plains cassava harvest first coincide with CMR002?',
      answer:
        'Bolivia opens February 1, four months into the October to March period in Cameroon. The two share all of February and 28 days in March. From March 29 the Bolivian window continues alone in this comparison.',
      description:
        'Trace 56 shared cassava harvest days in Bolivia and Cameroon. Read the cross-year harvest correctly and compare each zone’s planting period.',
      examples: ['fao-cassava-bol-bol003', 'fao-cassava-cmr-cmr002'],
      article: '/journal/data/pulses-and-cassava-between-seasons',
    },
  ],
  [
    'melon',
    {
      question: 'How much of August is shared by the two melon harvests?',
      answer:
        'CMR001 opens August 1. AZE007 opens August 10. The final 22 August dates and the first 29 days of September belong to both. The Cameroon window continues into March of the next calendar cycle.',
      description:
        'Find the shared August and September dates for melon in Cameroon and Azerbaijan, and compare the planting seasons for the two local records.',
      examples: ['fao-melon-aze-aze007', 'fao-melon-cmr-cmr001'],
      article: '/journal/data/fresh-produce-harvests-and-missing-dates',
    },
  ],
  [
    'turnip',
    {
      question:
        'Does the Cabo Verde turnip period include the end of the Cameroon season?',
      answer:
        'CPV002 crosses New Year and closes June 10. The Cameroon CMR001 entry begins April 15 and extends to July 30. Their common 57 dates break down into 16 in April, 31 in May and ten in June.',
      description:
        'Compare turnip in Cabo Verde and Cameroon, count the 57 shared dates by month and see how a November opening extends into the next year.',
      examples: ['fao-turnip-cpv-cpv002-1', 'fao-turnip-cmr-cmr001'],
      article: '/journal/data/brassica-harvests-at-the-edges-of-a-month',
    },
  ],
  [
    'chickpea',
    {
      question:
        'How long is the gap between the Bangladesh and Algerian chickpea harvests?',
      answer:
        'On the Low Ganges River Floodplain, the period closes April 15. Coastal Algeria begins June 1. That leaves 15 dates in April and all 31 in May outside the two harvests. The planting periods also occur at different times.',
      description:
        'Check a 46-day gap between chickpea harvests in Bangladesh and Algeria. Compare the planting intervals and download local calendar records.',
      examples: ['fao-chick-pea-bgd-bgd012', 'fao-chick-pea-dza-dza001'],
      article: '/journal/data/pulses-and-cassava-between-seasons',
    },
  ],
  [
    'lentil',
    {
      question: 'Where do the Algerian and Azerbaijani lentil harvests meet?',
      answer:
        'Azerbaijan’s AZE002 opens June 25. Algeria’s DZA001 closes June 30. Those six dates are the whole intersection. A request covering June 25 to July 1 would extend one day beyond the Algerian period.',
      description:
        'Check the six June dates shared by two lentil harvests in Azerbaijan and Algeria. See which period runs into August and review planting dates.',
      examples: ['fao-lentil-aze-aze002', 'fao-lentil-dza-dza001'],
      article: '/journal/data/pulses-and-cassava-between-seasons',
    },
  ],
  [
    'pak-choi',
    {
      question: 'How much of June belongs to both pak choi records?',
      answer:
        'The Kenyan KEN018 first season begins May 15 and ends June 15. Liberia’s coastal plains open June 1 and continue through July. The common fortnight plus one day falls entirely in the first half of June.',
      description:
        'Compare pak choi on the Liberian coastal plains and in Kenya’s lower midland zone. Check the 15 shared harvest days and local planting records.',
      examples: ['fao-bok-choy-ken-ken018-1', 'fao-bok-choy-lbr-lbr001-1'],
      article: '/journal/data/brassica-harvests-at-the-edges-of-a-month',
    },
  ],
  [
    'lima-bean',
    {
      question: 'Are the matching lima bean dates limited to harvest?',
      answer:
        'The AZE001 and KGZ001 entries also agree on planting from March 10 through April 20. The 42 planting dates and 31 harvest dates describe two operations. The intervening time cannot establish the maturity of a particular variety.',
      description:
        'Check the matching lima bean planting and harvest dates in Azerbaijan and Kyrgyzstan. Compare these with the longer Cabo Verde harvest.',
      examples: ['fao-bean-lima-aze-aze001', 'fao-bean-lima-kgz-kgz001-1'],
      article: '/journal/data/pulses-and-cassava-between-seasons',
    },
  ],
  [
    'millet',
    {
      question: 'Which weeks distinguish the Ghana and Guinea millet harvests?',
      answer:
        'Ghana’s transitional zone opens September 1, two weeks before the Guinea record. Both include September 15 to November 15. Ghana continues through November 30. Look for the source label Mil africain when comparing the rows.',
      description:
        'Compare Ghana and Guinea millet dates. Check the extra September and November periods, source commodity labels and local growing zones.',
      examples: ['fao-mil-africain-gha-gha004', 'fao-mil-africain-gin-gin003'],
      article: '/journal/data/grain-harvests-for-a-specific-week',
    },
  ],
  [
    'brussels-sprouts',
    {
      question:
        'Does the January hill entry in Nepal extend to the Terai harvest?',
      answer:
        'The hill record gives January 15 at both ends. The Terai period begins February 15 and runs through March 15. The 30 intervening dates fall outside both records. A single reported date gives no evidence about the length of picking in a field.',
      description:
        'Read Nepal’s single January date for Brussels sprouts alongside the Terai harvest. Check the 30 intervening dates and compare planting windows.',
      examples: [
        'fao-brussels-sprouts-npl-npl002-1',
        'fao-brussels-sprouts-npl-npl001',
      ],
      article: '/journal/data/brassica-harvests-at-the-edges-of-a-month',
    },
  ],
  [
    'cabbage',
    {
      question: 'Can August 14 and 15 both fall in the two cabbage harvests?',
      answer:
        'Both dates fit the Chilean Mediterranean season. Only the 15th fits the selected Cameroon period. Its August 15 opening coincides with the Chilean close, so moving a two-day request later leaves Chile short instead.',
      description:
        'Check August 15 at the boundary of cabbage harvests in Chile and Cameroon. Compare local planting windows and download the calendar records.',
      examples: ['fao-cabbage-chl-chl003', 'fao-cabbage-cmr-cmr001'],
      article: '/journal/data/brassica-harvests-at-the-edges-of-a-month',
    },
  ],
  [
    'groundnut',
    {
      question:
        'Does the Imbo plain groundnut harvest contain the whole Bangladesh period?',
      answer:
        'The Burundi entry runs January 15 through April 15. Bangladesh’s Old Meghna Estuarine Floodplain record covers March 10 through April 10. All 32 of those dates are shared. Look for peanut in the source names.',
      description:
        'Find groundnut under its peanut label. Compare the April closing dates in Bangladesh and Burundi and inspect local growing seasons.',
      examples: ['fao-peanut-bgd-bgd019', 'fao-peanut-bdi-bdi001'],
      article: '/journal/data/pulses-and-cassava-between-seasons',
    },
  ],
  [
    'pea',
    {
      question: 'Which dry pea record includes the middle of May?',
      answer:
        'Neither of these two does. The Low Ganges River Floodplain entry closes April 14 and the Colombian Andina period opens June 1. The two leave 47 dates between harvests. The dry pea label matters when checking fresh vegetable calendars.',
      description:
        'Follow the break from April 15 through May 31 between dry pea harvests in Bangladesh and Colombia. Inspect the records by growing zone.',
      examples: ['fao-pea-dry-bgd-bgd012', 'fao-pea-dry-col-col003-1'],
      article: '/journal/data/pulses-and-cassava-between-seasons',
    },
  ],
  [
    'broccoli',
    {
      question:
        'Which broccoli harvest is still open when the Colombian first season begins?',
      answer:
        'The Azerbaijan AZE004 period starts April 20 and closes May 20. The first Andina harvest begins May 10. Their eleven shared dates include both May 10 and May 20. The Colombian period continues into August.',
      description:
        'Check the eleven days shared by broccoli harvests in Azerbaijan and Colombia, compare planting dates and inspect the first Andina season.',
      examples: ['fao-broccoli-aze-aze004', 'fao-broccoli-col-col003-1'],
      article: '/journal/data/brassica-harvests-at-the-edges-of-a-month',
    },
  ],
  [
    'cauliflower',
    {
      question:
        'How much of the Cabo Verde cauliflower season is also in BGD001?',
      answer:
        'The Bangladesh period closes February 28. From January 10, the CPV002 opening date, the two have 22 January days and all 28 February days in common. Cabo Verde continues until April 10.',
      description:
        'Check the 50 shared cauliflower dates in Cabo Verde and Bangladesh. Compare the end of February with the longer harvest in CPV002.',
      examples: ['fao-cauliflower-bgd-bgd001', 'fao-cauliflower-cpv-cpv002'],
      article: '/journal/data/brassica-harvests-at-the-edges-of-a-month',
    },
  ],
  [
    'oats',
    {
      question:
        'When does the Altiplano oat harvest end relative to the Andina period?',
      answer:
        'Bolivia’s Altiplano closes April 15. Colombia’s first Andina season lasts through April 30. Every Altiplano date from March 1 is covered by that Colombian entry, including the last 15 days of the Bolivian harvest.',
      description:
        'Compare oats in Bolivia and Colombia. Locate the 46 common harvest days and see why the second half of April belongs to just one record.',
      examples: ['fao-oats-bol-bol001', 'fao-oats-col-col003-1'],
      article: '/journal/data/grain-harvests-for-a-specific-week',
    },
  ],
  [
    'kale',
    {
      question:
        'Does the Karamoja kale season extend past Kenya’s KEN003 harvest?',
      answer:
        'Uganda’s Karamoja begins June 15 and closes July 30. The Kenyan first season covers May 1 through August 15. It contains all 46 Karamoja dates and another 16 at the end, starting July 31.',
      description:
        'Check the full Karamoja kale season against the longer Kenyan period. Compare the June and July dates and download local planting records.',
      examples: ['fao-kale-uga-uga001', 'fao-kales-ken-ken003-1'],
      article: '/journal/data/brassica-harvests-at-the-edges-of-a-month',
    },
  ],
  [
    'common-bean',
    {
      question:
        'When do the Nepalese dry bean records first diverge at harvest?',
      answer:
        'Both start October 15. The second hill record ends December 15, while the Terai season continues to February 15. December 16 is the first day that belongs to the Terai alone after their joint opening.',
      description:
        'Trace Nepal’s dry common bean seasons from the shared October opening to the February Terai close. Compare the records with lima beans.',
      examples: [
        'fao-bean-common-dry-npl-npl001',
        'fao-bean-common-dry-npl-npl002-2',
      ],
      article: '/journal/data/pulses-and-cassava-between-seasons',
    },
  ],
  [
    'barley',
    {
      question:
        'Can both the Altiplano and Tista Meander Floodplain cover March for barley?',
      answer:
        'Bolivia’s Altiplano gives precisely March 1 through 31. Bangladesh’s BGD003 starts February 23 and continues until April 25. The two agree on March despite different planting dates. Keep the USDA state and FAO zone records distinct.',
      description:
        'Check March barley harvest coverage in Bolivia and Bangladesh, then compare local dates across FAO growing zones and USDA NASS state records.',
      examples: ['fao-barley-bol-bol001', 'fao-barley-bgd-bgd003'],
      article: '/journal/data/grain-harvests-for-a-specific-week',
    },
  ],
  [
    'grape',
    {
      question:
        'Does the Chilean grape harvest run directly into the Bolivian season?',
      answer:
        'Mediterranean Chile ends April 30 and Bolivia’s inter-Andean valleys open June 15. May and the first 14 days of June make a 45-day break. A full-year grape entry from another region would obscure this gap.',
      description:
        'Measure the 45-day break between grape harvests in Chile and Bolivia, inspect full-year records and check the growing zones behind each period.',
      examples: ['fao-grape-bol-bol002', 'fao-grape-chl-chl003'],
      article: '/journal/data/fresh-produce-harvests-and-missing-dates',
    },
  ],
  [
    'tomato',
    {
      question:
        'What can the second tomato entry in Mediterranean Chile tell us?',
      answer:
        'Its September 15 to November 15 interval describes planting. Harvest dates are missing. The first season has a known September 15 to March 15 harvest. The matching September date refers to different operations in the two rows.',
      description:
        'Read the two September 15 dates for Chilean tomatoes. Separate planting from harvest and check which season can support a harvest comparison.',
      examples: ['fao-tomato-chl-chl003-1', 'fao-tomato-chl-chl003-2'],
      article: '/journal/data/fresh-produce-harvests-and-missing-dates',
    },
  ],
  [
    'apple',
    {
      question:
        'How long do the Jordanian highland apple harvests run together?',
      answer:
        'The Northern Highlands open June 15, one month after the Southern Highlands. Both continue through November 1, giving 140 common dates. November 2 through 30 belong only to the northern period in this pair.',
      description:
        'Compare apple harvests across Jordan’s Northern and Southern Highlands. Check the 140 common dates and the different November closing days.',
      examples: ['fao-apple-jor-jor004', 'fao-apple-jor-jor006'],
      article: '/journal/data/fresh-produce-harvests-and-missing-dates',
    },
  ],
  [
    'wheat',
    {
      question:
        'Which late July week fits both the Ethiopian and Ecuadorian bread wheat records?',
      answer:
        'July 24 through 30 fits both first seasons. Across the whole calendar they share July 15 to 30. Moving the request forward a single day puts July 31 outside Ethiopia’s ETH003 window. Check the wheat type and zone before reusing the result.',
      description:
        'Compare July bread wheat harvests in Ethiopia and Ecuador. Check a full week, inspect FAO zones and USDA state periods and export the records.',
      examples: [
        'fao-wheat-bread-eth-eth003-1',
        'fao-wheat-bread-ecu-ecu002-1',
      ],
      article: '/journal/data/grain-harvests-for-a-specific-week',
    },
  ],
]);
