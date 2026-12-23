import type { SeasonStudy, CalendarFeature } from './season-studies';
// Each study includes a same-crop comparison across two or more countries.
// Pin record IDs so each source season can be inspected independently.
export const internationalStudies: SeasonStudy[] = [
  {
    slug: 'finger-and-foxtail-millet',
    title: 'Finger and foxtail millet seasons in Africa and Asia',
    question: 'Which millet harvests meet at the end of February?',
    answer:
      'Foxtail millet harvest ends on February 28 in Mozambique’s R5 zone. The Bangladesh BGD001 window opens that day. They share just one calendar date.',
    note: 'The two finger millet entries tell a different story. In Sri Lanka’s intermediate zone and Zimbabwe’s Region 3, planting opens October 1. The first harvest closes January 30 and the second opens April 1. Even the crop name and planting start together cannot identify the harvest month.',
    journal: 'millet-quinoa-and-the-calendar-boundary',
    records: [
      'fao-millet-foxtail-moz-moz0r5',
      'fao-millet-foxtail-bgd-bgd001',
      'fao-finger-millet-lka-lka002',
      'fao-finger-millet-zwe-zwe004',
    ],
    pairs: [
      [0, 1],
      [2, 3],
    ],
  },
  {
    slug: 'west-and-east-africa-fonio-teff',
    title: 'Fonio and teff harvests across four African countries',
    question: 'How much of October do these four grain records share?',
    answer:
      'Fonio in Senegal and Mali and teff in Eritrea and Ethiopia all include October 15 to 20. The four local calendars have just six harvest dates in common.',
    note: 'Senegal’s pastoral zone supplies the earliest finish, October 20. Eritrea’s moist highland supplies the latest start, October 15. The other two records include that entire stretch. The narrower four-way result differs from the longer overlaps for each grain considered separately.',
    journal: 'millet-quinoa-and-the-calendar-boundary',
    records: [
      'fao-fonio-milet-sen-sen005',
      'fao-fonio-milet-mli-mli004',
      'fao-tef-eri-eri001',
      'fao-teff-eth-eth006',
    ],
    pairs: [
      [0, 1],
      [2, 3],
      [0, 2],
      [1, 3],
    ],
  },
  {
    slug: 'andean-quinoa-nepal-buckwheat',
    title: 'Quinoa in Chile and Bolivia and buckwheat in Nepal',
    question:
      'Can two separate quinoa entries extend the harvest without overlapping?',
    answer:
      'In Bolivia’s Altiplano, one quinoa harvest closes May 31 and the next opens June 1. Chile’s Mediterranean record ends March 31, just before both.',
    note: 'The three quinoa periods cover March through June in sequence. Nepal’s sweet buckwheat entries instead overlap. December 15 to January 15 falls inside the longer hill window. Adding the lengths without removing repeated dates would count those weeks twice.',
    journal: 'millet-quinoa-and-the-calendar-boundary',
    records: [
      'fao-quinoa-chl-chl003',
      'fao-quinoa-bol-bol001-1',
      'fao-quinoa-bol-bol001-2',
      'fao-buck-wheat-sweet-npl-npl001',
      'fao-buck-wheat-sweet-npl-npl002',
    ],
    pairs: [
      [0, 1],
      [1, 2],
      [3, 4],
    ],
  },
  {
    slug: 'triticale-clover-spring-harvests',
    title: 'Triticale in North Africa and clover in North Korea',
    question: 'Which late spring harvest dates coincide across these records?',
    answer:
      'Triticale harvest in Tunisia and Algeria shares June 20 to 30. Both eastern coastal clover entries in North Korea cover those same eleven dates.',
    note: 'Morocco’s selected triticale window closes on May 15, before either eastern coastal clover harvest begins. The red and white clover dates coincide in the source. They represent two crops and cannot be treated as two independent estimates of the timing of one crop.',
    journal: 'millet-quinoa-and-the-calendar-boundary',
    records: [
      'fao-triticale-mar-mar002',
      'fao-triticale-dza-dza005',
      'fao-triticale-tun-tun001',
      'fao-red-clover-prk-prk003',
      'fao-white-clover-prk-prk003',
    ],
    pairs: [
      [0, 1],
      [1, 2],
      [2, 3],
      [1, 4],
      [3, 4],
    ],
  },
  {
    slug: 'anise-caraway-egypt-bangladesh',
    title: 'Anise and caraway in Egypt and Bangladesh',
    question: 'What changes when the reference crop stays the same?',
    answer:
      'The Bangladesh anise harvest closes April 25. In the Egyptian Delta, anise opens June 1 and caraway opens April 10. Only caraway overlaps the Bangladesh harvest.',
    note: 'Keeping the crop fixed gives zero shared harvest dates. Switching to Delta caraway gives sixteen. The Delta’s own two harvests are separate, with May 2 to May 31 between them. The Bangladesh record carries a different update year, so this is a calendar comparison across editions.',
    journal: 'spice-harvests-and-the-length-of-a-season',
    records: [
      'fao-anis-bgd-bgd001',
      'fao-anis-egy-egy001',
      'fao-caraway-carum-egy-egy001',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 2],
    ],
  },
  {
    slug: 'egypt-nepal-cumin-coriander',
    title: 'Cumin and coriander in Egypt and Nepal',
    question:
      'Does a shared April harvest mean the same thing for both spices?',
    answer:
      'Cumin in Middle Egypt and Nepal’s Terai shares six harvest dates, April 10 to 15. For coriander, the longer Terai window contains the entire Egyptian Delta harvest.',
    note: 'The Egyptian cumin and coriander records both finish May 1 but refer to different zones. In the Terai both planting intervals start October 15. Coriander harvest spans New Year there, so limiting the calculation to the months before January would miss every shared April date.',
    journal: 'spice-harvests-and-the-length-of-a-season',
    records: [
      'fao-cumin-egy-egy007',
      'fao-cumin-npl-npl001',
      'fao-coriander-egy-egy001',
      'fao-coriander-npl-npl001',
    ],
    pairs: [
      [0, 1],
      [2, 3],
      [0, 2],
      [1, 3],
    ],
  },
  {
    slug: 'ginger-cardamom-nepal-cameroon-guinea',
    title: 'Ginger and cardamom in Nepal, Cameroon and Guinea',
    question: 'When does ginger harvest overlap across three growing zones?',
    answer:
      'The three ginger harvests include December 1 to 15. In Nepal’s hills, the first cardamom harvest ends on October 15, the date ginger harvest starts.',
    note: 'The Cameroon entry starts latest and the Nepal entry closes first. Coastal Guinea includes all fifteen dates between those limits. Nepal’s second cardamom planting opens on October 15 as well, but its harvest field is empty. A missing interval contributes no usable overlap estimate.',
    journal: 'spice-harvests-and-the-length-of-a-season',
    records: [
      'fao-ginger-npl-npl002',
      'fao-ginger-cmr-cmr002',
      'fao-ginger-gin-gin001',
      'fao-cardamom-npl-npl002-1',
      'fao-cardamom-npl-npl002-2',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 2],
      [0, 3],
      [0, 4],
    ],
  },
  {
    slug: 'leafy-crops-chard-celery-chives',
    title: 'Harvest timing for chard, celery, chives and rocket',
    question:
      'Which leafy vegetable calendars contain a shorter harvest in full?',
    answer:
      'Swiss chard harvest in Nepal’s Terai falls entirely inside the Chilean Mediterranean window. Celery in Chile and Tajikistan shares only part of May.',
    note: 'Chile’s two entries cover different areas. The celery record is for the arid zone. It shares May 1 to 15 with chives in Morocco. In the Egyptian Delta, rocket closes on December 31 and shares seventeen dates with the Terai chard harvest. Each pair compares recurring dates across locations.',
    journal: 'spice-harvests-and-the-length-of-a-season',
    records: [
      'fao-chard-npl-npl001',
      'fao-chard-chl-chl003',
      'fao-celery-chl-chl002',
      'fao-celery-tjk-tjk008',
      'fao-chives-mar-mar002',
      'fao-rocket-roquette-egy-egy001',
    ],
    pairs: [
      [0, 1],
      [2, 3],
      [2, 4],
      [0, 5],
    ],
  },
  {
    slug: 'pineapple-plantain-liberia-equatorial-guinea',
    title: 'Pineapple and plantain in Liberia and Equatorial Guinea',
    question: 'Can the two pineapple windows cover the whole year?',
    answer:
      'Pineapple harvest in Liberia’s Coastal Plains spans November through February. The mainland Equatorial Guinea record covers July and August. Six months remain outside both.',
    note: 'March through June and September through October are the two gaps. The Liberian plantain record covers the whole year. It cannot establish that the same volume of fruit is available in every month. Plantain and pineapple share April for planting in the coastal zone.',
    journal: 'fruit-calendars-without-a-picking-peak',
    records: [
      'fao-pineapple-lbr-lbr001',
      'fao-pineapple-gnq-gnq002',
      'fao-plantain-lbr-lbr001',
      'fao-plantain-lbr-lbr003',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [2, 3],
    ],
  },
  {
    slug: 'mandarin-grapefruit-pear-harvests',
    title: 'Mandarin, grapefruit and pear calendars across three countries',
    question: 'Which entries can narrow a fruit enquiry to a particular month?',
    answer:
      'Mandarin has full-year entries in Jordan, Ethiopia and Equatorial Guinea. The Northern Highlands pear record in Jordan narrows harvest to June 1 through July 1.',
    note: 'The two citrus entries in the Middle Jordan Valley are equally broad. A count of 365 shared dates says only that the database places no narrower limit on either crop there. The highland pear dates come from another zone and cannot be assigned to valley citrus.',
    journal: 'fruit-calendars-without-a-picking-peak',
    records: [
      'fao-mandarin-jor-jor002',
      'fao-mandarin-eth-eth001',
      'fao-mandarin-gnq-gnq002',
      'fao-grapefruit-jor-jor002',
      'fao-pear-jor-jor004',
    ],
    pairs: [
      [0, 1],
      [1, 2],
      [0, 3],
      [0, 4],
    ],
  },
  {
    slug: 'olive-and-cashew-chile-jordan-kenya-zambia',
    title: 'Olive and cashew calendars in four countries',
    question: 'How can an unreported planting window change a comparison?',
    answer:
      'Chile’s olive harvest spans May through August and Zambia’s selected cashew harvest spans October through December. Only the olive record supplies planting dates.',
    note: 'For olives, Jordan’s Middle Jordan Valley includes all 123 dates of the Chilean harvest. For cashews, the Kenyan entry includes all 92 dates of the Zambian harvest. Both broad records cover the year. Neither comparison identifies peak supply. Zambia’s blank planting field stays unknown.',
    journal: 'fruit-calendars-without-a-picking-peak',
    records: [
      'fao-olive-chl-chl003',
      'fao-olive-jor-jor002',
      'fao-cashew-zmb-zmb003',
      'fao-cashewnut-ken-ken024',
    ],
    pairs: [
      [0, 1],
      [2, 3],
      [0, 2],
    ],
  },
  {
    slug: 'bitter-gourd-eggplant-tomatillo',
    title: 'Bitter gourd, scarlet eggplant and tomatillo seasons',
    question:
      'How much of the Bangladesh bitter gourd harvest fits inside the Pakistan window?',
    answer:
      'The BGD001 bitter gourd harvest runs June 20 to August 20. All 62 dates fall within the May to August window in Pakistan’s PAK014 zone.',
    note: 'The Zambian scarlet eggplant harvest also contains those 62 dates. Egypt’s two tomatillo records illustrate why this comparison needs a season number. One harvest runs May through September. The second runs November through February and has no corresponding planting dates.',
    journal: 'fruit-calendars-without-a-picking-peak',
    records: [
      'fao-bitter-gourd-bgd-bgd001',
      'fao-bitter-gourd-pak-pak014',
      'fao-impwa-zmb-zmb004',
      'fao-husk-tomato-egy-egy001-1',
      'fao-husk-tomato-egy-egy001-2',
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
    slug: 'sugarcane-bangladesh-pakistan-ethiopia',
    title: 'Sugarcane calendars in Bangladesh, Pakistan and Ethiopia',
    question: 'Do identical sugarcane planting periods give the same harvest?',
    answer:
      'The Bangladesh BGD001 and Central Punjab entries both place planting between February 15 and March 15. They share only January 15 to 31 for harvest.',
    note: 'Ethiopia’s moist zone covers the whole Bangladesh harvest but closes its planting interval on March 10. The three harvests share seventeen January dates. The source does not link an individual planting to a particular cutting, so the dates cannot measure crop age.',
    journal: 'planting-matches-and-harvest-gaps',
    records: [
      'fao-sugarcane-bgd-bgd001',
      'fao-sugarcane-pak-pak001',
      'fao-sugarcane-eth-eth004',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 2],
    ],
  },
  {
    slug: 'cotton-jute-and-mallow',
    title: 'Upland cotton, jute and jute mallow harvests',
    question: 'Which cotton zone in Ethiopia has dates in common with Mali?',
    answer:
      'Ethiopia’s humid cotton zone and Mali’s Sudano Guinean zone share December 20 to 31. The selected Ethiopian arid zone closes before Mali’s harvest starts.',
    note: 'Jute in Nepal and Zambia has separate harvests. Jute mallow in Egypt and Jordan also has separate harvests, but the Delta mallow record contains the Zambian jute harvest in full. Keep the two crop records separate even where a name or harvest month coincides.',
    journal: 'planting-matches-and-harvest-gaps',
    records: [
      'fao-upland-cotton-eth-eth001',
      'fao-upland-cotton-eth-eth006',
      'fao-upland-cotton-mli-mli004',
      'fao-jute-npl-npl001',
      'fao-jute-zmb-zmb003',
      'fao-egyptian-mallow-egy-egy001',
      'fao-egyptian-mallow-jor-jor002',
    ],
    pairs: [
      [0, 2],
      [1, 2],
      [3, 4],
      [5, 6],
      [4, 5],
    ],
  },
  {
    slug: 'bambara-black-gram-lupin',
    title: 'Bambara groundnut, black gram and lupin seasons',
    question: 'Which paired legume plantings overlap without a common harvest?',
    answer:
      'The selected Zimbabwean and Zambian Bambara groundnut records share December 1 to 15 for planting. One harvest finishes April 15 and the other opens May 1.',
    note: 'Lupin planting also intersects in the Egyptian Delta and Sudan’s SDN001 zone while the harvest periods stay apart. Black gram offers a contrasting case. The Myanmar and Sri Lankan records have separate planting dates and eight shared harvest dates at the start of February.',
    journal: 'planting-matches-and-harvest-gaps',
    records: [
      'fao-bambara-groundnut-zwe-zwe001',
      'fao-bambara-groundnut-zmb-zmb003',
      'fao-lupin-egy-egy001',
      'fao-lupin-sdn-sdn001',
      'fao-black-gram-mmr-mmr001',
      'fao-black-gram-lka-lka001-1',
    ],
    pairs: [
      [0, 1],
      [2, 3],
      [4, 5],
    ],
  },
  {
    slug: 'artichokes-and-yams',
    title: 'Artichoke and yam harvests across two continents',
    question: 'How do the two artichoke names affect a November comparison?',
    answer:
      'Moroccan globe artichoke and Egyptian Jerusalem artichoke share November 1 to 20. The Tunisian artichoke window starts November 15, leaving six shared dates with Egypt.',
    note: 'The Egyptian entry is a separate crop and has just one zone in this collection. For a comparison within one crop, the two artichoke records share November 15 through December 31. Yam in Liberia and Nepal also overlaps, with the entire Terai harvest inside the Liberian coastal window.',
    journal: 'planting-matches-and-harvest-gaps',
    records: [
      'fao-artichoke-mar-mar003',
      'fao-artichoke-tun-tun004',
      'fao-jerusalem-artichoke-egy-egy001',
      'fao-yam-lbr-lbr001',
      'fao-yam-npl-npl001',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 2],
      [3, 4],
    ],
  },
];
export const internationalArticles = new Map<string, string>([
  [
    '/journal/data/millet-quinoa-and-the-calendar-boundary',
    'How a single date changes the grain harvest map',
  ],
  [
    '/journal/data/spice-harvests-and-the-length-of-a-season',
    'The difference between six shared dates and a whole harvest',
  ],
  [
    '/journal/data/fruit-calendars-without-a-picking-peak',
    'Which fruit calendars can narrow a buying season?',
  ],
  [
    '/journal/data/planting-matches-and-harvest-gaps',
    'When the same planting dates lead to different harvests',
  ],
]);
export const internationalCalendars = new Map<string, CalendarFeature>([
  [
    'anise',
    {
      question: 'Which anise harvest closes before the Egyptian Delta opens?',
      answer:
        'In Bangladesh’s BGD001 zone harvest runs from January 10 through April 25. The Delta entry in Egypt starts June 1 and closes October 1. The 36 intervening dates include the final five days of April and all of May.',
      description:
        'Compare anise seasons in Bangladesh and Egypt, inspect local planting windows and download the complete table for eleven countries.',
      examples: ['fao-anis-bgd-bgd001', 'fao-anis-egy-egy001'],
      article: '/journal/data/spice-harvests-and-the-length-of-a-season',
    },
  ],
  [
    'artichoke',
    {
      question:
        'How long does the Tunisian artichoke harvest continue after the Moroccan window?',
      answer:
        'The Moroccan MAR003 record closes December 31. In Tunisia’s North East and Cap Bon the window continues through April 30, adding 120 dates after New Year. The two harvests share the last 47 dates of the year.',
      description:
        'Check globe artichoke planting in Morocco and Tunisia and compare the autumn start and spring finish of local harvest periods.',
      examples: ['fao-artichoke-mar-mar003', 'fao-artichoke-tun-tun004'],
      article: '/journal/data/planting-matches-and-harvest-gaps',
    },
  ],
  [
    'bambara-groundnut',
    {
      question:
        'Where does a December planting overlap lead to two separate harvests?',
      answer:
        'Zimbabwe’s Region 1 and Zambia’s Region I both include December 1 to 15 for planting Bambara groundnut. The Zimbabwean harvest ends April 15 and the Zambian one starts May 1. Similar regional labels belong to different national systems.',
      description:
        'See how Bambara groundnut planting and harvest dates differ in Zimbabwe and Zambia and compare records from five other countries.',
      examples: [
        'fao-bambara-groundnut-zwe-zwe001',
        'fao-bambara-groundnut-zmb-zmb003',
      ],
      article: '/journal/data/planting-matches-and-harvest-gaps',
    },
  ],
  [
    'bitter-gourd',
    {
      question:
        'Does Pakistan’s selected harvest cover the Bangladesh bitter gourd window?',
      answer:
        'The PAK014 period runs from May 1 through August 31. The BGD001 record starts June 20 and closes August 20. Both include those 62 dates, even though their planting periods meet for only the first fifteen days of March.',
      description:
        'Compare bitter gourd dates in Bangladesh and Pakistan, find their common harvest period and export the seasonal records from six countries.',
      examples: ['fao-bitter-gourd-bgd-bgd001', 'fao-bitter-gourd-pak-pak014'],
      article: '/journal/data/fruit-calendars-without-a-picking-peak',
    },
  ],
  [
    'black-gram',
    {
      question: 'Which black gram harvests meet in February?',
      answer:
        'Myanmar’s MMR001 record opens February 1. In Sri Lanka’s dry zone, the first season closes February 8. The eight shared dates come from two entries with separate planting periods. Keep the Sri Lankan season number when comparing exports.',
      description:
        'Compare Sri Lanka’s first dry-zone black gram harvest with Myanmar’s February start and explore the separate entries for Central Asia.',
      examples: ['fao-black-gram-mmr-mmr001', 'fao-black-gram-lka-lka001-1'],
      article: '/journal/data/planting-matches-and-harvest-gaps',
    },
  ],
  [
    'buckwheat',
    {
      question: 'When does Nepal’s mountain buckwheat season finish?',
      answer:
        'In the mountain zone, sweet buckwheat harvest runs September 15 to October 15. The hill window opens November 15 and continues through January 15. The Terai shares that closing date but starts a month later than the hills.',
      description:
        'Follow sweet buckwheat harvest from Nepal’s mountains to the hills and Terai. Compare planting dates and the two windows that cross New Year.',
      examples: [
        'fao-buck-wheat-sweet-npl-npl003',
        'fao-buck-wheat-sweet-npl-npl002',
      ],
      article: '/journal/data/millet-quinoa-and-the-calendar-boundary',
    },
  ],
  [
    'caraway',
    {
      question: 'Can the Egyptian caraway records identify an earlier zone?',
      answer:
        'The Delta and reclaimed land of Middle Egypt both have October 1 to November 1 planting and April 10 to May 1 harvest. All twelve records repeat that pattern. A finer distinction would require field or district observations.',
      description:
        'Check the Egyptian caraway calendar across twelve zones and see how the Delta harvest overlaps with anise from Bangladesh.',
      examples: [
        'fao-caraway-carum-egy-egy001',
        'fao-caraway-carum-egy-egy008',
      ],
      article: '/journal/data/spice-harvests-and-the-length-of-a-season',
    },
  ],
  [
    'cardamom',
    {
      question: 'What does October 15 mean for cardamom in Nepal?',
      answer:
        'The first harvest in the hill zone closes on October 15, when the second planting begins. That second entry lists planting through November 15 and gives no harvest period. An empty field cannot establish the date of the next picking.',
      description:
        'Read both cardamom seasons in Nepal’s hills, including the October planting with no reported harvest, and compare the ginger calendar.',
      examples: ['fao-cardamom-npl-npl002-1', 'fao-cardamom-npl-npl002-2'],
      article: '/journal/data/spice-harvests-and-the-length-of-a-season',
    },
  ],
  [
    'cashew',
    {
      question: 'Can cashew planting be compared in Zambia and Kenya?',
      answer:
        'Zambia’s Region I lists an October through December harvest and leaves planting blank. The Kenyan KEN024 entry covers the year for both activities. All 92 Zambian harvest dates fit, but the planting comparison remains unknown.',
      description:
        'Compare the Zambian cashew harvest with the full-year Kenya record and check which entries have no planting dates.',
      examples: ['fao-cashew-zmb-zmb003', 'fao-cashewnut-ken-ken024'],
      article: '/journal/data/fruit-calendars-without-a-picking-peak',
    },
  ],
  [
    'celery',
    {
      question: 'How much of May is common to the two celery harvests?',
      answer:
        'In Chile’s arid zone, celery harvest fills May. On Tajikistan’s central slopes it starts May 10 and extends to June 10. May 10 through 31 gives 22 shared dates. The planting periods occupy different parts of February, March and April.',
      description:
        'Compare Chilean and Tajik celery harvest dates in May and explore 46 regional entries with planting windows and individual source dates.',
      examples: ['fao-celery-chl-chl002', 'fao-celery-tjk-tjk008'],
      article: '/journal/data/spice-harvests-and-the-length-of-a-season',
    },
  ],
  [
    'chives',
    {
      question:
        'How far apart are the starts of chive harvest in these two zones?',
      answer:
        'In Morocco’s MAR002 zone harvest starts April 20. The first North Coast Lowland period in Timor-Leste opens June 25, 66 days later. The Moroccan harvest closes May 15, so the two entries have no harvest dates in common.',
      description:
        'Compare chive harvests in Morocco and Timor-Leste and see how a full-year record in Mozambique affects a seasonal comparison.',
      examples: ['fao-chives-mar-mar002', 'fao-chives-tls-tls001-1'],
      article: '/journal/data/spice-harvests-and-the-length-of-a-season',
    },
  ],
  [
    'coriander',
    {
      question:
        'Does the Terai coriander harvest include all of the Delta dates?',
      answer:
        'The Egyptian Delta’s April 10 to May 1 period contains 22 dates. Every one appears within the 244-date October 15 to June 15 window in Nepal’s Terai. Looking in the opposite direction, Egypt covers about nine percent of that interval.',
      description:
        'Compare the short Egyptian Delta coriander harvest with Nepal’s Terai interval across New Year and review the Mauritius records.',
      examples: ['fao-coriander-egy-egy001', 'fao-coriander-npl-npl001'],
      article: '/journal/data/spice-harvests-and-the-length-of-a-season',
    },
  ],
  [
    'cumin',
    {
      question: 'Which cumin harvest starts first in spring?',
      answer:
        'In Nepal’s Terai the harvest opens March 15 and closes April 15. Middle Egypt opens April 10 and closes May 1. The last six dates of the Terai harvest are the first six dates of the Egyptian period.',
      description:
        'Find the six harvest dates common to cumin in Middle Egypt and Nepal’s Terai and examine the incomplete second hill season.',
      examples: ['fao-cumin-egy-egy007', 'fao-cumin-npl-npl001'],
      article: '/journal/data/spice-harvests-and-the-length-of-a-season',
    },
  ],
  [
    'finger-millet',
    {
      question:
        'Can an October planting start identify a finger millet harvest month?',
      answer:
        'Both Sri Lanka’s intermediate zone and Zimbabwe’s Region 3 open planting on October 1. The Sri Lankan record places harvest in January. The Zimbabwean one extends from April through June. Use the zone as well as the planting date.',
      description:
        'Check the October start of finger millet planting in Sri Lanka and Zimbabwe and compare January harvest with the April to June period.',
      examples: [
        'fao-finger-millet-lka-lka002',
        'fao-finger-millet-zwe-zwe004',
      ],
      article: '/journal/data/millet-quinoa-and-the-calendar-boundary',
    },
  ],
  [
    'fonio',
    {
      question:
        'How many dates do the Senegalese and Malian fonio harvests share?',
      answer:
        'Senegal’s pastoral zone opens August 20 and Mali’s Sudano Guinean zone opens September 1. The first closes October 20. September and the first twenty dates of October form a 50-date intersection.',
      description:
        'Compare fonio planting in Senegal and Mali and find the shared September and October harvest dates across two growing zones.',
      examples: ['fao-fonio-milet-sen-sen005', 'fao-fonio-milet-mli-mli004'],
      article: '/journal/data/millet-quinoa-and-the-calendar-boundary',
    },
  ],
  [
    'foxtail-millet',
    {
      question:
        'Why can two February foxtail millet records share just one date?',
      answer:
        'February 28 closes the R5 harvest in Mozambique and opens the BGD001 harvest in Bangladesh. Counting both endpoints keeps that one common date. The selected planting periods have sixteen overlapping dates in November.',
      description:
        'Check the February boundary for foxtail millet harvests in Mozambique and Bangladesh, then browse Kenya’s growing zones.',
      examples: [
        'fao-millet-foxtail-moz-moz0r5',
        'fao-millet-foxtail-bgd-bgd001',
      ],
      article: '/journal/data/millet-quinoa-and-the-calendar-boundary',
    },
  ],
  [
    'ginger',
    {
      question:
        'Which ginger records share planting dates but close harvest in different years?',
      answer:
        'Planting covers April 15 to May 15 in Nepal’s hills and coastal Guinea. The Nepal window for harvest closes December 15. The Guinea record runs from November 20 across New Year to January 10. Their common harvest lasts 26 calendar dates.',
      description:
        'Compare ginger harvest dates in Nepal and Guinea, check the December overlap with Cameroon and download the regional windows.',
      examples: ['fao-ginger-npl-npl002', 'fao-ginger-gin-gin001'],
      article: '/journal/data/spice-harvests-and-the-length-of-a-season',
    },
  ],
  [
    'grapefruit',
    {
      question:
        'Can the Jordan Valley records distinguish two grapefruit peaks?',
      answer:
        'The Middle and Northern Jordan Valley entries both span January 1 to December 31 for planting and harvest. They give no weekly or monthly breakdown. A ranking of the two valleys by first picking date would need a more detailed series.',
      description:
        'Review grapefruit calendar coverage in two Jordan Valley zones and see why a full-year record cannot locate a peak picking week.',
      examples: ['fao-grapefruit-jor-jor002', 'fao-grapefruit-jor-jor001'],
      article: '/journal/data/fruit-calendars-without-a-picking-peak',
    },
  ],
  [
    'jerusalem-artichoke',
    {
      question: 'When is Jerusalem artichoke harvested in Egypt’s Delta?',
      answer:
        'The single Delta entry gives October 20 to November 20, following a planting window of February 10 to April 1. It cannot establish the range across Egypt. The globe artichoke comparison below uses a separate crop and identifies each record by zone.',
      description:
        'See the sole Jerusalem artichoke calendar for Egypt’s Delta, its February planting start and the October to November harvest interval.',
      examples: ['fao-jerusalem-artichoke-egy-egy001'],
      article: '/journal/data/planting-matches-and-harvest-gaps',
    },
  ],
  [
    'jute',
    {
      question: 'Does jute harvest in Zambia extend into Nepal’s Terai window?',
      answer:
        'Zambia’s Region I lists February and March. Nepal’s Terai harvest opens July 15 and closes August 15. Their planting periods also differ, with December in Zambia and March to April in Nepal. Jute mallow has a separate calendar.',
      description:
        'Compare the jute harvest in Zambia and Nepal, check seasonal planting dates and distinguish the separate jute mallow records.',
      examples: ['fao-jute-npl-npl001', 'fao-jute-zmb-zmb003'],
      article: '/journal/data/planting-matches-and-harvest-gaps',
    },
  ],
  [
    'jute-mallow',
    {
      question: 'Which jute mallow harvest runs through New Year?',
      answer:
        'Egypt’s Delta record runs September 15 through April 1. In the Middle Jordan Valley the interval is May 31 to July 30. The two harvests share no dates. The source lists this crop as Egyptian mallow in both records.',
      description:
        'Check jute mallow harvest dates for the Egyptian Delta and Middle Jordan Valley and compare records in Sudan and Gabon.',
      examples: [
        'fao-egyptian-mallow-egy-egy001',
        'fao-egyptian-mallow-jor-jor002',
      ],
      article: '/journal/data/planting-matches-and-harvest-gaps',
    },
  ],
  [
    'lupin',
    {
      question: 'What do two November lupin planting windows have in common?',
      answer:
        'In Sudan’s SDN001 zone planting opens November 1. The Egyptian Delta interval ends November 10. Those ten common dates lead to distinct harvest periods, February 1 to 15 in Sudan and March 20 to April 20 in the Delta.',
      description:
        'Compare lupin planting in Egypt and Sudan, inspect the separate harvest periods and see a third seasonal pattern in Ecuador.',
      examples: ['fao-lupin-egy-egy001', 'fao-lupin-sdn-sdn001'],
      article: '/journal/data/planting-matches-and-harvest-gaps',
    },
  ],
  [
    'mandarin',
    {
      question:
        'Where does the mandarin calendar give a distinct harvest peak?',
      answer:
        'Neither the Middle Jordan Valley nor mainland Equatorial Guinea narrows harvest beyond January through December. Ethiopia’s entries are equally broad. Counting more zones increases geographic coverage without resolving the timing of peak deliveries.',
      description:
        'Check the breadth of mandarin planting and harvest entries for Jordan, Ethiopia and Equatorial Guinea and see how they compare with grapefruit.',
      examples: ['fao-mandarin-jor-jor002', 'fao-mandarin-gnq-gnq002'],
      article: '/journal/data/fruit-calendars-without-a-picking-peak',
    },
  ],
  [
    'olive',
    {
      question:
        'What can the Chilean olive record tell us that the Jordanian one cannot?',
      answer:
        'Chile’s Mediterranean zone lists September and October for planting and May through August for harvest. The Middle Jordan Valley covers the full year. The 123 harvest dates in common all come from the shorter Chilean period.',
      description:
        'Compare the May to August olive harvest in Chile’s Mediterranean zone with the full-year entries for eight Jordanian growing zones.',
      examples: ['fao-olive-chl-chl003', 'fao-olive-jor-jor002'],
      article: '/journal/data/fruit-calendars-without-a-picking-peak',
    },
  ],
  [
    'pear',
    {
      question:
        'How far apart are pear harvests in Jordan’s southern and northern highlands?',
      answer:
        'The Southern Highlands run from May 1 to June 1. The Northern Highlands open June 1 and close July 1. The two periods share June 1 alone. A month-level map would show June for both without explaining this boundary.',
      description:
        'Follow pear harvest from southern to northern Jordan, compare highland planting periods and check the one date shared by both harvests.',
      examples: ['fao-pear-jor-jor006', 'fao-pear-jor-jor004'],
      article: '/journal/data/fruit-calendars-without-a-picking-peak',
    },
  ],
  [
    'pineapple',
    {
      question: 'Which months fall outside both pineapple harvest periods?',
      answer:
        'Liberia’s coastal plains cover November through February. Mainland Equatorial Guinea covers July and August. March through June and September through October fall outside both entries. The six-month gap is split into two intervals.',
      description:
        'Find the pineapple harvest months for Liberia and Equatorial Guinea and compare their seasonal entries with broader records in other zones.',
      examples: ['fao-pineapple-lbr-lbr001', 'fao-pineapple-gnq-gnq002'],
      article: '/journal/data/fruit-calendars-without-a-picking-peak',
    },
  ],
  [
    'plantain',
    {
      question: 'How does plantain planting change between two Liberian zones?',
      answer:
        'The coastal plains record gives April and May. The lower tropical forest entry gives October and November. These planting windows have no dates in common even though both harvest intervals span the year.',
      description:
        'Compare plantain planting in Liberia’s coastal plains and tropical forest zones and see what the full-year harvest entries establish.',
      examples: ['fao-plantain-lbr-lbr001', 'fao-plantain-lbr-lbr003'],
      article: '/journal/data/fruit-calendars-without-a-picking-peak',
    },
  ],
  [
    'quinoa',
    {
      question: 'Do the two Bolivian quinoa entries share a harvest date?',
      answer:
        'In the Altiplano, one quinoa harvest closes May 31 and the next begins June 1. Together they cover April, May and June continuously. Their two planting windows begin in August and October respectively.',
      description:
        'Read both quinoa seasons in Bolivia’s Altiplano and compare their consecutive harvest windows with the March entry in Chile.',
      examples: ['fao-quinoa-bol-bol001-1', 'fao-quinoa-bol-bol001-2'],
      article: '/journal/data/millet-quinoa-and-the-calendar-boundary',
    },
  ],
  [
    'red-clover',
    {
      question:
        'Which part of red clover harvest is common to the coast and uplands?',
      answer:
        'In North Korea’s eastern coastal zone the harvest opens May 20. The northern uplands open May 30. Both close June 30, leaving 32 common dates. The records give no separate dates for successive cuttings.',
      description:
        'Compare the May start of red clover harvest on the eastern coast and in the northern uplands of North Korea and export both planting intervals.',
      examples: ['fao-red-clover-prk-prk003', 'fao-red-clover-prk-prk002'],
      article: '/journal/data/millet-quinoa-and-the-calendar-boundary',
    },
  ],
  [
    'rocket',
    {
      question:
        'How does rocket harvest fit inside the Egyptian planting period?',
      answer:
        'The Delta and reclaimed land entries both list August 15 through February 25 for planting. The full September 15 to December 31 harvest falls inside that recurring interval. The source provides no cutting frequency for individual plots.',
      description:
        'Compare the autumn rocket harvest with the longer planting calendar across twelve Egyptian zones and download the source rows.',
      examples: [
        'fao-rocket-roquette-egy-egy001',
        'fao-rocket-roquette-egy-egy008',
      ],
      article: '/journal/data/spice-harvests-and-the-length-of-a-season',
    },
  ],
  [
    'scarlet-eggplant',
    {
      question:
        'Do the two Zambian subregions show different scarlet eggplant dates?',
      answer:
        'Regions IIa and IIb both give February 1 through July 31 planting and May 1 through October 31 harvest. Region III also needs to be read from its own record. The source uses the name Impwa for these entries.',
      description:
        'Check Impwa or scarlet eggplant planting and harvest in Zambia and compare the seasonal records for Regions IIa and IIb.',
      examples: ['fao-impwa-zmb-zmb004', 'fao-impwa-zmb-zmb002'],
      article: '/journal/data/fruit-calendars-without-a-picking-peak',
    },
  ],
  [
    'sugarcane',
    {
      question:
        'When do two identical sugarcane planting periods give different harvests?',
      answer:
        'Bangladesh’s BGD001 record and Central Punjab in Pakistan share February 15 to March 15 for planting. The harvests coincide only from January 15 to 31. The dates do not identify the age of a particular cane stand.',
      description:
        'Compare sugarcane harvests in Pakistan and Bangladesh and browse 94 records across 27 countries, including entries without planting dates.',
      examples: ['fao-sugarcane-bgd-bgd001', 'fao-sugarcane-pak-pak001'],
      article: '/journal/data/planting-matches-and-harvest-gaps',
    },
  ],
  [
    'swiss-chard',
    {
      question:
        'Does Chile’s Mediterranean entry contain Nepal’s whole chard harvest?',
      answer:
        'The Terai interval runs from December 15 to March 15. The Chilean harvest opens November 15 and closes May 15. All 91 Terai harvest dates fit inside it, counting February as 28 days.',
      description:
        'Explore Swiss chard harvest across New Year in Nepal and Chile, compare planting periods and download the regional calendar.',
      examples: ['fao-chard-npl-npl001', 'fao-chard-chl-chl003'],
      article: '/journal/data/spice-harvests-and-the-length-of-a-season',
    },
  ],
  [
    'teff',
    {
      question:
        'Why do two teff harvests close together despite separate plantings?',
      answer:
        'In Ethiopia’s humid zone the recorded harvest opens September 15. Eritrea’s moist highland opens October 15. Both close October 30. The shared closing date follows spring planting in the Ethiopian entry and a June to July window in Eritrea.',
      description:
        'Compare teff planting in Eritrea and Ethiopia, identify the sixteen common harvest dates and inspect zone records from Guinea and Mozambique.',
      examples: ['fao-tef-eri-eri001', 'fao-teff-eth-eth006'],
      article: '/journal/data/millet-quinoa-and-the-calendar-boundary',
    },
  ],
  [
    'tomatillo',
    {
      question: 'What is known about the second tomatillo season in the Delta?',
      answer:
        'The second Egyptian Delta entry gives a November through February harvest without a planting interval. The first harvest ends September 30, so October lies between them. The January 20 planting start belongs to the first entry alone.',
      description:
        'Check both Egyptian tomatillo seasons, including a winter harvest with missing planting dates, and export the separate source records.',
      examples: [
        'fao-husk-tomato-egy-egy001-1',
        'fao-husk-tomato-egy-egy001-2',
      ],
      article: '/journal/data/fruit-calendars-without-a-picking-peak',
    },
  ],
  [
    'triticale',
    {
      question: 'When do Algeria and Tunisia share triticale harvest dates?',
      answer:
        'The Tunisian TUN001 window covers the second half of June. In Algeria’s DZA005 zone harvest opens June 20 and continues through July 30. The intersection contains eleven dates, even though the planting intervals are separate.',
      description:
        'Compare triticale harvest in Algeria and Tunisia with planting windows in Morocco and Central Asia. See where the June dates coincide.',
      examples: ['fao-triticale-dza-dza005', 'fao-triticale-tun-tun001'],
      article: '/journal/data/millet-quinoa-and-the-calendar-boundary',
    },
  ],
  [
    'upland-cotton',
    {
      question:
        'Which Ethiopian upland cotton harvest extends into Mali’s December period?',
      answer:
        'The humid ETH006 record runs December 20 through February 15. Mali’s MLI004 harvest closes December 31. The overlap covers twelve dates. Switching to Ethiopia’s arid ETH001 entry removes the intersection entirely.',
      description:
        'Compare upland cotton in Ethiopia and Mali and see how a change from the humid to the arid zone changes the harvest overlap.',
      examples: [
        'fao-upland-cotton-eth-eth006',
        'fao-upland-cotton-mli-mli004',
      ],
      article: '/journal/data/planting-matches-and-harvest-gaps',
    },
  ],
  [
    'white-clover',
    {
      question: 'Which white clover planting window closes first?',
      answer:
        'North Korea’s northern uplands give September 1 through 30. On the eastern coast planting starts September 20 and continues to October 10. Eleven dates in September are common to both. The two harvests end on June 30.',
      description:
        'Find white clover planting and harvest windows in North Korea, compare coastal and upland zones and check the corresponding red clover dates.',
      examples: ['fao-white-clover-prk-prk003', 'fao-white-clover-prk-prk002'],
      article: '/journal/data/millet-quinoa-and-the-calendar-boundary',
    },
  ],
  [
    'yam',
    {
      question:
        'Does the yam harvest in Nepal fit inside the Liberian coastal window?',
      answer:
        'Nepal’s Terai harvest runs November 15 to December 15. All 31 dates fall inside Liberia’s November to March window on the coastal plains. Planting intersects as well, from June 15 through June 30.',
      description:
        'Compare yam harvests in Nepal and Liberia, see when their planting periods overlap and explore the remaining records in thirteen countries.',
      examples: ['fao-yam-lbr-lbr001', 'fao-yam-npl-npl001'],
      article: '/journal/data/planting-matches-and-harvest-gaps',
    },
  ],
]);
