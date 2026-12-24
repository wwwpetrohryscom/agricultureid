import {
  concentrationStudies,
  concentrationArticles,
} from './concentration-studies';
import {
  diversificationStudies,
  diversificationArticles,
} from './diversification-studies';
import { resilienceStudies, resilienceArticles } from './resilience-studies';
import { gapStudies, gapArticles } from './gap-studies';
import { supplyStudies, supplyArticles } from './supply-studies';
import {
  availabilityStudies,
  availabilityArticles,
  availabilityCalendars,
} from './availability-studies';
import {
  matrixStudies,
  matrixArticles,
  matrixCalendars,
} from './matrix-studies';
import {
  crossBorderStudies,
  crossBorderArticles,
  crossBorderCalendars,
} from './cross-border';
import {
  internationalStudies,
  internationalArticles,
  internationalCalendars,
} from './international';
// These editorial comparisons pin source record IDs. Dates, CSV rows and
// overlap counts are resolved from the same FAO records as the calendars.
export const seasonReviewed = '2026-12-24';
export type SeasonStudy = {
  slug: string;
  title: string;
  question: string;
  answer: string;
  note: string;
  journal: string;
  records: string[];
  pairs: [number, number][];
};
export const seasonStudies: SeasonStudy[] = [
  ...concentrationStudies,
  ...diversificationStudies,
  ...resilienceStudies,
  ...gapStudies,
  ...supplyStudies,
  ...availabilityStudies,
  ...matrixStudies,
  ...crossBorderStudies,
  ...internationalStudies,
  {
    slug: 'egypt-delta-herbs',
    title: 'Dill, black cumin, parsley and purslane in Egypt',
    question: 'Which herbs share the same harvest dates in the Delta?',
    answer:
      'Dill and parsley share a September 15 to December 31 harvest in the Delta. Black cumin shares 32 planting dates with dill but no harvest dates.',
    note: 'Purslane bridges parts of two harvests. It shares April 15 to May 1 with black cumin and September 15 to October 31 with dill. Those two stretches are separate. A single spring-to-autumn range for the whole group would hide the gap between them.',
    journal: 'how-much-of-a-harvest-window-is-shared',
    records: [
      'fao-dill-egy-egy001',
      'fao-black-cumin-egy-egy001',
      'fao-parsley-egy-egy001',
      'fao-purslane-egy-egy001',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 3],
    ],
  },
  {
    slug: 'algeria-fennel-strawberry',
    title: 'Fennel and strawberry seasons on Algeria’s coast',
    question: 'How far does the harvest shift along the coast?',
    answer:
      'In western Algeria, strawberry harvest ends July 31 and fennel starts November 1. On the central and eastern coast the cutoffs move to August 31 and December 1.',
    note: 'The western pair leaves 92 dates between the harvests, from August through October. Farther east, September through November comprise 91 dates. Both fennel windows continue into the following calendar year. The strawberry planting start stays on July 1 in both records.',
    journal: 'how-much-of-a-harvest-window-is-shared',
    records: [
      'fao-fennel-dza-dza002',
      'fao-strawberry-dza-dza002',
      'fao-fennel-dza-dza001',
      'fao-strawberry-dza-dza001',
    ],
    pairs: [
      [0, 1],
      [2, 3],
      [0, 2],
      [1, 3],
    ],
  },
  {
    slug: 'north-korea-welsh-onion-tobacco',
    title: 'Welsh onion and tobacco on North Korea’s east coast',
    question: 'How much of each onion harvest falls inside the tobacco window?',
    answer:
      'The tobacco harvest in the eastern coastal zone covers 21 dates of each of the first two Welsh onion harvests. It shares only October 20 with the third.',
    note: 'The first onion window begins five days before tobacco harvest. The second lies wholly inside it. The third begins on the final tobacco date. Adding the three intersections gives 43 distinct dates because the onion windows themselves are separate.',
    journal: 'how-much-of-a-harvest-window-is-shared',
    records: [
      'fao-tobbaco-prk-prk003',
      'fao-welsh-onion-prk-prk003-1',
      'fao-welsh-onion-prk-prk003-2',
      'fao-welsh-onion-prk-prk003-3',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [0, 3],
    ],
  },
  {
    slug: 'timor-leste-lowland-harvests',
    title: 'Arrowroot, jackfruit and two spinaches in Timor-Leste',
    question:
      'Which crops connect the April and June harvests on the south coast?',
    answer:
      'Water spinach overlaps the end of jackfruit harvest by six dates. Arrowroot shares six dates with the first Malabar spinach harvest in the South Coast Lowland.',
    note: 'May 26 through 29 separates the end of water spinach from the start of arrowroot. The second Malabar spinach harvest starts August 25, a month after the first window closes. Neither gap establishes a local food shortage. This selection covers four crops in one zone.',
    journal: 'second-seasons-and-missing-harvest-dates',
    records: [
      'fao-jackfrruit-tls-tls006',
      'fao-wateconvolvulus-tls-tls006',
      'fao-arrowroot-tls-tls006',
      'fao-indian-spinach-tls-tls006-1',
      'fao-indian-spinach-tls-tls006-2',
    ],
    pairs: [
      [0, 1],
      [1, 2],
      [2, 3],
      [2, 4],
      [3, 4],
    ],
  },
  {
    slug: 'nepal-turmeric-niger-seed',
    title: 'Turmeric and niger seed harvests in Nepal',
    question: 'Why does the same date mark a finish and a start?',
    answer:
      'November 15 closes turmeric harvest in the Terai and opens it in the hills. The Terai niger seed harvest overlaps the local turmeric window for 15 dates.',
    note: 'Both turmeric planting windows run from April 15 through May 15. The Terai harvest begins a month earlier. Comparing hill turmeric with Terai niger seed instead gives 31 shared harvest dates but describes two different production zones.',
    journal: 'second-seasons-and-missing-harvest-dates',
    records: [
      'fao-tarmeric-npl-npl001',
      'fao-tarmeric-npl-npl002',
      'fao-niger-seed-npl-npl001',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 2],
    ],
  },
  {
    slug: 'ethiopia-safflower-niger-seed',
    title: 'Two safflower and niger seed seasons in Ethiopia',
    question: 'Can both pairs of oilseed harvests be compared?',
    answer:
      'In Ethiopia’s moist zone, the first safflower and niger seed harvests share July 23 to 30. The second pair has 19 planting dates in common and separate harvests.',
    note: 'Both niger seed harvests occupy July 23 to August 15. The first safflower harvest ends July 30 and the second opens September 25. Distinguish the repeated niger seed dates from two separate stretches of field work.',
    journal: 'second-seasons-and-missing-harvest-dates',
    records: [
      'fao-safflower-eth-eth004-1',
      'fao-niger-seed-eth-eth004-1',
      'fao-safflower-eth-eth004-2',
      'fao-niger-seed-eth-eth004-2',
    ],
    pairs: [
      [0, 1],
      [2, 3],
      [0, 2],
    ],
  },
  {
    slug: 'liberia-cocoa-coffee-oil-palm',
    title: 'Cocoa, coffee and oil palm planting in Liberia',
    question:
      'What changes between the coastal plains and lower tropical forest?',
    answer:
      'All three crops share May and June planting on Liberia’s coastal plains and April and May in the lower tropical forest. Both zones report full-year harvest windows.',
    note: 'May is the only planting month common to both zones for all three crops. Coffee is recorded as a broad crop category. The entries give no separate dates for arabica or robusta, and a shared planting period says nothing about when a new stand will first bear fruit.',
    journal: 'full-year-harvest-windows-and-peak-supply',
    records: [
      'fao-cocoa-lbr-lbr001',
      'fao-coffee-lbr-lbr001',
      'fao-oil-palm-lbr-lbr001',
      'fao-cocoa-lbr-lbr003',
      'fao-coffee-lbr-lbr003',
      'fao-oil-palm-lbr-lbr003',
    ],
    pairs: [
      [0, 1],
      [1, 2],
      [3, 4],
      [4, 5],
      [0, 3],
    ],
  },
  {
    slug: 'gabon-pepper-welsh-onion',
    title: 'Black pepper and two Welsh onion seasons in Gabon',
    question: 'Which calendar can narrow a harvest enquiry to specific months?',
    answer:
      'Gabon’s GAB003 record gives black pepper a full year. Welsh onion harvest falls in February and March for one season and September and October for the other.',
    note: 'The first onion period runs for 44 dates on a 365-day calendar and the second for 45. A full-year pepper entry contains both by definition. It gives no evidence that pepper picking peaks in either onion season. The source labels the planting and harvest operations independently of any crop year.',
    journal: 'full-year-harvest-windows-and-peak-supply',
    records: [
      'fao-pepper-black-gab-gab003',
      'fao-welsh-onion-gab-gab003-1',
      'fao-welsh-onion-gab-gab003-2',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 2],
    ],
  },
  {
    slug: 'mauritius-lychee-asparagus',
    title: 'Lychee and asparagus calendars in Mauritius',
    question: 'Do the coastal and inland entries identify different seasons?',
    answer:
      'The coastal belt and inland records agree on March through May planting for asparagus. Lychee planting and both crops’ harvest windows cover the whole year.',
    note: 'The two zones repeat the same pattern. Counting them twice would add no timing detail. For a question about planting asparagus the calendar isolates 92 dates. For a question about the busiest week of lychee deliveries it supplies no weekly volumes.',
    journal: 'full-year-harvest-windows-and-peak-supply',
    records: [
      'fao-litchi-mus-mus001',
      'fao-asparagus-mus-mus001',
      'fao-litchi-mus-mus002',
      'fao-asparagus-mus-mus002',
    ],
    pairs: [
      [0, 1],
      [2, 3],
      [1, 3],
    ],
  },
  {
    slug: 'jordan-highland-fruit',
    title: 'Guava, fig and pomegranate in Jordan’s Northern Highlands',
    question: 'Which fruits have a dated autumn overlap?',
    answer:
      'Guava and pomegranate share 46 harvest dates in Jordan’s Northern Highlands, from September 15 through October 30. Fig has a full-year entry.',
    note: 'The first 16 dates of guava harvest fall before the pomegranate opening. The final dates coincide. Guava and pomegranate also share January and February 1 for planting. The full-year fig window cannot distinguish an early from a late autumn harvest peak.',
    journal: 'three-ways-fruit-harvests-meet',
    records: [
      'fao-guava-jor-jor004',
      'fao-pomegranate-jor-jor004',
      'fao-fig-jor-jor004',
    ],
    pairs: [
      [0, 1],
      [0, 2],
      [1, 2],
    ],
  },
  {
    slug: 'eritrea-hazelnut-highland-lowland',
    title: 'Highland and lowland hazelnut harvests in Eritrea',
    question: 'Does earlier planting also mean earlier harvest?',
    answer:
      'The moist highland planting window starts 41 days earlier than the lowland one. Lowland hazelnut harvest nevertheless opens 21 days earlier, on October 30.',
    note: 'The two harvests share November 20 through 30. The lowland record has 21 earlier dates and the highland has 15 later dates. These are recurring windows for a tree crop. Subtracting a planting date from a harvest date would give a misleading time to maturity.',
    journal: 'three-ways-fruit-harvests-meet',
    records: [
      'fao-filbert-hazelnut-eri-eri001',
      'fao-filbert-hazelnut-eri-eri003',
    ],
    pairs: [[0, 1]],
  },
  {
    slug: 'equatorial-guinea-mango',
    title: 'Island and mainland mango seasons in Equatorial Guinea',
    question: 'Is there a gap between the two recorded mango harvests?',
    answer:
      'Mango harvest runs from April through May in the island zone and June through August on the mainland. The windows are consecutive with no dates in common.',
    note: 'May 31 and June 1 are consecutive dates. The island window contains 61 dates and the mainland 92. Together they span 153 dates. A buyer would still need daily dispatch records, transit times and information on fruit grades to establish continuity at a destination.',
    journal: 'three-ways-fruit-harvests-meet',
    records: ['fao-mango-gnq-gnq001', 'fao-mango-gnq-gnq002'],
    pairs: [[0, 1]],
  },
];
export const seasonPath = (s: SeasonStudy) => '/compare/seasons/' + s.slug;
export const seasonArticles = new Map<string, string>([
  ...concentrationArticles,
  ...diversificationArticles,
  ...resilienceArticles,
  ...gapArticles,
  ...supplyArticles,
  ...availabilityArticles,
  ...matrixArticles,
  ...crossBorderArticles,
  ...internationalArticles,
  [
    '/journal/data/how-much-of-a-harvest-window-is-shared',
    'When overlapping planting dates lead to separate harvests',
  ],
  [
    '/journal/data/second-seasons-and-missing-harvest-dates',
    'What a second planting season tells us about harvest',
  ],
  [
    '/journal/data/full-year-harvest-windows-and-peak-supply',
    'Can a full-year harvest calendar reveal a supply peak?',
  ],
  [
    '/journal/data/three-ways-fruit-harvests-meet',
    'Fruit harvests that meet, overlap or finish in reverse order',
  ],
]);
export type CalendarFeature = {
  question: string;
  answer: string;
  description: string;
  examples: [string] | [string, string];
  article: string;
};
export const seasonalCalendars = new Map<string, CalendarFeature>([
  ...availabilityCalendars,
  ...matrixCalendars,
  ...crossBorderCalendars,
  ...internationalCalendars,
  [
    'arrowroot',
    {
      question: 'How do the two Northern Upland arrowroot seasons differ?',
      answer:
        'Timor-Leste’s first Northern Upland entry lists February 28 to March 30 planting and a short February 28 to March 8 harvest. The second pairs October 30 to November 30 planting with a June 8 to July 8 harvest. The recurring dates give no elapsed time to maturity.',
      description:
        'Compare both Northern Upland arrowroot seasons in Timor-Leste with the South Coast Lowland harvest and download all five zone records.',
      examples: ['fao-arrowroot-tls-tls003-1', 'fao-arrowroot-tls-tls003-2'],
      article: '/journal/data/second-seasons-and-missing-harvest-dates',
    },
  ],
  [
    'asparagus',
    {
      question: 'When does asparagus harvest narrow to a few months?',
      answer:
        'Mauritius reports a full year for its Coastal Belt. The Mediterranean zone of Chile gives September 15 to December 15, with planting between September and December. These entries also differ in age. Chile’s dates were updated in 2025 and Mauritius’s in 2021.',
      description:
        'Compare Chile’s September to December asparagus harvest with Mauritius, Uganda and Tunisia. See planting windows, dates of updates and a CSV download.',
      examples: ['fao-asparagus-mus-mus001', 'fao-asparagus-chl-chl003'],
      article: '/journal/data/full-year-harvest-windows-and-peak-supply',
    },
  ],
  [
    'black-cumin',
    {
      question: 'Does the New Valley black cumin window differ from the Delta?',
      answer:
        'Both Egyptian entries put planting between October 1 and November 1 and harvest between April 10 and May 1. In fact all twelve zone records repeat these dates. The table gives no evidence of an earlier harvest in the oasis.',
      description:
        'Check October planting and April harvest for black cumin in Egypt’s Delta and New Valley, compare all twelve zones and see which herbs overlap.',
      examples: ['fao-black-cumin-egy-egy001', 'fao-black-cumin-egy-egy011'],
      article: '/journal/data/how-much-of-a-harvest-window-is-shared',
    },
  ],
  [
    'black-pepper',
    {
      question: 'Where does the black pepper calendar give a distinct harvest?',
      answer:
        'Gabon’s GAB003 entry spans the year. In Guinea’s north-western zone GIN003, harvest runs from September 20 to December 20. The Guinea record can narrow a seasonal enquiry to four months, while the Gabon entry cannot identify a peak.',
      description:
        'Find dated black pepper harvest windows in Guinea and compare them with the broad records in Gabon and Senegal. Download individual zone and season data.',
      examples: ['fao-pepper-black-gab-gab003', 'fao-pepper-black-gin-gin003'],
      article: '/journal/data/full-year-harvest-windows-and-peak-supply',
    },
  ],
  [
    'cocoa',
    {
      question: 'Which month do Liberia’s cocoa planting windows share?',
      answer:
        'The coastal plains and upper highland tropical forest start on May 1 and finish June 30. The lower tropical forest starts April 1 and finishes May 31. Only May falls within all three. Every harvest entry covers the year.',
      description:
        'Compare cocoa planting in three Liberian zones. Find the shared month, check the limits of the harvest data and export the FAO entries.',
      examples: ['fao-cocoa-lbr-lbr001', 'fao-cocoa-lbr-lbr003'],
      article: '/journal/data/full-year-harvest-windows-and-peak-supply',
    },
  ],
  [
    'coffee',
    {
      question:
        'Do coffee harvest records identify a peak in Liberia or Timor-Leste?',
      answer:
        'The Liberian coastal entry covers the whole year. In Timor-Leste’s Northern Upland the harvest window covers June, with planting crossing New Year from December 30 to January 30. The calendar groups coffee types together and gives no weekly volumes.',
      description:
        'Explore coffee planting and harvest by zone in Liberia, Timor-Leste, Ethiopia and Zambia. Compare full-year records with shorter periods and export CSV.',
      examples: ['fao-coffee-lbr-lbr001', 'fao-coffee-tls-tls003'],
      article: '/journal/data/full-year-harvest-windows-and-peak-supply',
    },
  ],
  [
    'dill',
    {
      question: 'Does dill planting continue after the listed harvest closes?',
      answer:
        'Egypt’s Delta and Middle Egypt records both put planting from August 15 to February 25. Harvest closes December 31. Counting forward from January 1 gives 56 further planting dates in that same recurring interval, with no harvest listed there.',
      description:
        'Read Egypt’s dill planting window across New Year, compare it with the September to December harvest and download the twelve regional records.',
      examples: ['fao-dill-egy-egy001', 'fao-dill-egy-egy007'],
      article: '/journal/data/how-much-of-a-harvest-window-is-shared',
    },
  ],
  [
    'fennel',
    {
      question: 'How does the Algerian fennel harvest cross New Year?',
      answer:
        'The west coast lists November 1 to January 31. The central and eastern coast starts a month later on December 1 and runs to February 28. December and January are common to both. Planting also shifts from a June to a July start.',
      description:
        'Compare summer fennel planting and winter harvest on Algeria’s western, central and eastern coasts. Check both sides of New Year in the zone table.',
      examples: ['fao-fennel-dza-dza002', 'fao-fennel-dza-dza001'],
      article: '/journal/data/how-much-of-a-harvest-window-is-shared',
    },
  ],
  [
    'fig',
    {
      question:
        'Can the Jordan records identify the first month of fig harvest?',
      answer:
        'The Northern Highlands and Middle Badia both carry January 1 to December 31 for planting and harvest. All seven entries have that same breadth. A local picking schedule needs evidence with finer timing, such as a dated series of market arrivals.',
      description:
        'Compare fig records across seven zones of Jordan and see why a full-year harvest entry cannot establish a local peak or first picking date.',
      examples: ['fao-fig-jor-jor004', 'fao-fig-jor-jor008'],
      article: '/journal/data/three-ways-fruit-harvests-meet',
    },
  ],
  [
    'guava',
    {
      question: 'Which Jordanian highland zone opens guava harvest first?',
      answer:
        'The Southern Highlands open on August 15, fifteen days ahead of the Northern Highlands. The closing dates move by the same amount, from October 15 to October 30. Both records give January and February for planting.',
      description:
        'Compare the August start of guava harvest across Jordan’s highlands and contrast those windows with the broader Jordan Valley entries.',
      examples: ['fao-guava-jor-jor006', 'fao-guava-jor-jor004'],
      article: '/journal/data/three-ways-fruit-harvests-meet',
    },
  ],
  [
    'hazelnut',
    {
      question: 'When do the two Eritrean hazelnut harvests meet?',
      answer:
        'The moist lowland harvest starts October 30 and finishes November 30. The moist highland window runs from November 20 to December 15. Their eleven shared dates fall at the end of November, even though their planting periods are separate.',
      description:
        'Check hazelnut planting and harvest in Eritrea’s moist highland and lowland zones. See the eleven shared dates and export both calendar rows.',
      examples: [
        'fao-filbert-hazelnut-eri-eri001',
        'fao-filbert-hazelnut-eri-eri003',
      ],
      article: '/journal/data/three-ways-fruit-harvests-meet',
    },
  ],
  [
    'jackfruit',
    {
      question: 'How far apart are the two upland jackfruit harvest endpoints?',
      answer:
        'Both upland records in Timor-Leste open on February 28. In the north the harvest closes April 30, while the southern period extends through August 1. Both give October 1 to November 1 planting, so the planting dates alone do not reveal this difference.',
      description:
        'Compare jackfruit harvest endpoints in northern and southern Timor-Leste, from the uplands to the coastal lowlands, with six downloadable records.',
      examples: ['fao-jackfrruit-tls-tls003', 'fao-jackfrruit-tls-tls004'],
      article: '/journal/data/second-seasons-and-missing-harvest-dates',
    },
  ],
  [
    'lychee',
    {
      question:
        'Can the Mauritius calendar separate coastal and inland lychee picking?',
      answer:
        'The FAO entries for both zones run from January 1 through December 31 for each operation. This source gives no narrower picking period. Separate coastal and inland delivery records would be needed to compare their busiest weeks.',
      description:
        'Check the scope of lychee planting and harvest records for the Coastal Belt and Inlands of Mauritius and see where a seasonal peak remains unknown.',
      examples: ['fao-litchi-mus-mus001', 'fao-litchi-mus-mus002'],
      article: '/journal/data/full-year-harvest-windows-and-peak-supply',
    },
  ],
  [
    'malabar-spinach',
    {
      question: 'How long is the gap between Malabar spinach harvests?',
      answer:
        'In Timor-Leste’s South Coast Lowland the first harvest closes July 25 and the next begins August 25. Thirty dates fall between the two intervals. FAO uses the name Indian spinach for these records. The water spinach calendar covers a different crop.',
      description:
        'Compare two Malabar spinach seasons in Timor-Leste, check the Indian spinach source label and download all 44 regional records including Central Asia.',
      examples: [
        'fao-indian-spinach-tls-tls006-1',
        'fao-indian-spinach-tls-tls006-2',
      ],
      article: '/journal/data/second-seasons-and-missing-harvest-dates',
    },
  ],
  [
    'mango',
    {
      question: 'Do the island and mainland mango harvests overlap?',
      answer:
        'In Equatorial Guinea the island harvest closes May 31 and the mainland one opens June 1. They follow each other without sharing a date. Several Zambian records provide harvest only, so the table leaves those planting dates blank.',
      description:
        'Follow the mango harvest from island to mainland in Equatorial Guinea and see which Zambian zone records lack planting dates. Export the regional table.',
      examples: ['fao-mango-gnq-gnq001', 'fao-mango-gnq-gnq002'],
      article: '/journal/data/three-ways-fruit-harvests-meet',
    },
  ],
  [
    'niger-seed',
    {
      question: 'When is the second Ethiopian niger seed harvest?',
      answer:
        'The ETH004 entry pairs June 5 to 23 planting with July 23 to August 15 harvest. The first planting starts March 6 and leads to the same harvest dates. Together they cover 24 distinct harvest days.',
      description:
        'Compare the two Ethiopian niger seed planting periods and their shared July to August harvest. Check seasons in Nepal and Myanmar and download local dates.',
      examples: ['fao-niger-seed-eth-eth004-1', 'fao-niger-seed-eth-eth004-2'],
      article: '/journal/data/second-seasons-and-missing-harvest-dates',
    },
  ],
  [
    'oil-palm',
    {
      question:
        'Do Liberia’s oil palm records narrow planting more than harvest?',
      answer:
        'Planting opens on April 1 in the lower tropical forest and May 1 on the coastal plains. Both windows contain 61 dates and overlap throughout May. Harvest extends across the full year in both zones, providing no estimate of peak bunch deliveries.',
      description:
        'Compare oil palm planting across Liberia’s forest and coastal zones with dates in Cameroon and Uganda. See the limits of year-round harvest windows.',
      examples: ['fao-oil-palm-lbr-lbr001', 'fao-oil-palm-lbr-lbr003'],
      article: '/journal/data/full-year-harvest-windows-and-peak-supply',
    },
  ],
  [
    'parsley',
    {
      question:
        'How does parsley timing differ between the Delta and Jordan’s Middle Highlands?',
      answer:
        'Egypt’s Delta lists a September 15 to December 31 harvest. Jordan’s Middle Highlands give March 26 to May 16. Their harvests share no dates. The planting intervals do intersect, from February 5 to 25, across these two locations.',
      description:
        'See when parsley planting overlaps in Egypt and Jordan, compare autumn and spring harvest windows and download thirteen entries by growing zone.',
      examples: ['fao-parsley-egy-egy001', 'fao-parsley-jor-jor005'],
      article: '/journal/data/how-much-of-a-harvest-window-is-shared',
    },
  ],
  [
    'pomegranate',
    {
      question: 'When do northern Jordan’s pomegranate harvests overlap?',
      answer:
        'Northern Badia gives September 1 to October 1. The Northern Highlands give September 15 to October 30. The shared interval contains 17 dates. Both planting periods cross New Year, beginning in November and December respectively.',
      description:
        'Compare the Northern Badia and Northern Highlands pomegranate records in Jordan, check winter planting and export all eight harvest windows.',
      examples: ['fao-pomegranate-jor-jor007', 'fao-pomegranate-jor-jor004'],
      article: '/journal/data/three-ways-fruit-harvests-meet',
    },
  ],
  [
    'purslane',
    {
      question: 'Which part of Egypt’s purslane harvest coincides with dill?',
      answer:
        'The Delta and New Valley records run from April 15 to October 31 for harvest. Dill joins that window on September 15, leaving 47 shared dates. The remaining dill harvest after October 31 falls outside the purslane period.',
      description:
        'Find purslane planting and harvest dates in Egypt, compare the Delta and New Valley and locate the autumn overlap with dill in the FAO calendar.',
      examples: ['fao-purslane-egy-egy001', 'fao-purslane-egy-egy011'],
      article: '/journal/data/how-much-of-a-harvest-window-is-shared',
    },
  ],
  [
    'safflower',
    {
      question: 'How much time separates the two Ethiopian safflower harvests?',
      answer:
        'In the moist zone the first harvest closes July 30 and the second opens September 25. The 56 intervening dates include July 31, August and the first 24 days of September. The second planting period already begins in May.',
      description:
        'Compare two safflower seasons in Ethiopia and explore sowing and harvest dates across 39 regional records, including a partial entry in Bangladesh.',
      examples: ['fao-safflower-eth-eth004-1', 'fao-safflower-eth-eth004-2'],
      article: '/journal/data/second-seasons-and-missing-harvest-dates',
    },
  ],
  [
    'strawberry',
    {
      question:
        'Does strawberry harvest end at the same time along Algeria’s coast?',
      answer:
        'Both coastal records start June 1. The western entry ends July 31 and the central and eastern entry continues through August 31. In Chile’s Mediterranean zone, the second planting has no matching harvest dates in the source.',
      description:
        'Compare strawberry harvest periods along Algeria’s coast and review the two Chilean planting windows. Export dates for Algeria, Chile and Jamaica.',
      examples: ['fao-strawberry-dza-dza002', 'fao-strawberry-dza-dza001'],
      article: '/journal/data/how-much-of-a-harvest-window-is-shared',
    },
  ],
  [
    'tobacco',
    {
      question: 'Which tobacco harvest crosses the end of the year?',
      answer:
        'Zimbabwe’s Region 3 gives December 1 to March 31. The eastern coastal entry for North Korea covers June 30 to October 20. These are distinct local calendars with different update dates, so combining them into one interval would obscure the seasonal gap.',
      description:
        'Compare tobacco harvest periods in Zimbabwe, Chad and North Korea and check how the listed seasons relate to three Welsh onion harvests.',
      examples: ['fao-tobbaco-prk-prk003', 'fao-tobbaco-zwe-zwe004'],
      article: '/journal/data/how-much-of-a-harvest-window-is-shared',
    },
  ],
  [
    'turmeric',
    {
      question:
        'What changes between turmeric seasons in Nepal’s hills and Terai?',
      answer:
        'The two zones both list April 15 to May 15 for planting. Harvest opens October 15 in the Terai and November 15 in the hills. The first ends on the day the second starts, so November 15 belongs to both harvest periods.',
      description:
        'Find the shared turmeric planting window in Nepal and compare the single date common to the Hill and Terai harvest periods in the FAO records.',
      examples: ['fao-tarmeric-npl-npl001', 'fao-tarmeric-npl-npl002'],
      article: '/journal/data/second-seasons-and-missing-harvest-dates',
    },
  ],
  [
    'water-spinach',
    {
      question: 'When does water spinach harvest shift inland in Timor-Leste?',
      answer:
        'The North Coast Lowland shows April 25 to May 25. In the Northern Upland the window moves to May 30 through June 30. May 26 to 29 sits between the two harvest periods. The upland planting window also starts one month later.',
      description:
        'Check lowland and upland water spinach harvests in Timor-Leste, distinguish them from Malabar spinach and download six FAO zone records.',
      examples: [
        'fao-wateconvolvulus-tls-tls001',
        'fao-wateconvolvulus-tls-tls003',
      ],
      article: '/journal/data/second-seasons-and-missing-harvest-dates',
    },
  ],
  [
    'welsh-onion',
    {
      question:
        'How many separate Welsh onion harvests appear on the eastern coast?',
      answer:
        'North Korea’s eastern coastal entry has three periods. The first runs June 25 to July 20, the second August 10 to 30 and the third October 20 to 30. A continuous June to October interval would conceal two gaps. Gabon lists two seasons per zone.',
      description:
        'Compare three Welsh onion harvests in North Korea with two seasons in Gabon and check how the gaps change the overlap with other crops.',
      examples: [
        'fao-welsh-onion-prk-prk003-1',
        'fao-welsh-onion-prk-prk003-3',
      ],
      article: '/journal/data/how-much-of-a-harvest-window-is-shared',
    },
  ],
]);
