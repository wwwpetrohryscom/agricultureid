// Reviewed illustrations. The underlying dates stay in the FAO and NASS records.
type Study = {
  question: string;
  answer: string;
  description: string;
  examples: [string, string];
  article: string;
  market: string;
};
const iowa = '/journal/data/iowa-corn-soybean-fieldwork';
const south = '/journal/crops/rice-sorghum-harvest-overlap';
const africa = '/journal/crops/sunflower-rapeseed-zimbabwe-zambia';
const egypt = '/journal/data/egypt-potato-sugar-beet-seasons';
export const analyses = new Map([
  [iowa, 'How Iowa corn and soybean fieldwork overlaps'],
  [south, 'Rice and sorghum harvest overlap in three US states'],
  [africa, 'Comparing sunflower and rapeseed in Zimbabwe and Zambia'],
  [egypt, 'How two potato seasons change the sugar beet comparison in Egypt'],
]);

export const calendarStudies = new Map<string, Study>([
  [
    'soybean',
    {
      question:
        'Do Iowa and Illinois soybeans follow the same planting calendar?',
      answer:
        'The 2010 USDA handbook puts the start of planting on May 2 in both states, with the busiest work beginning on May 8. The most active interval ended on June 2 in Iowa and June 12 in Illinois. At harvest, Illinois started its busiest period two days earlier and finished six days later.',
      description:
        'Compare soybean planting and harvest dates in Iowa and Illinois, check 2024 progress and download regional sowing windows for other growing areas.',
      examples: ['soybean-all-us-ia', 'soybean-all-us-il'],
      article: iowa,
      market: 'soybeans',
    },
  ],
  [
    'maize',
    {
      question: 'How far apart are the Iowa and Louisiana corn harvests?',
      answer:
        'For corn grown for grain, the USDA handbook places the end of the usual Louisiana harvest on September 12 and the start in Iowa on September 21. Louisiana’s planting window also opens earlier, on March 13 compared with April 19 in Iowa.',
      description:
        'Compare corn for grain in Iowa and Louisiana. See usual maize planting and harvest dates, weekly progress in Iowa and a downloadable regional calendar.',
      examples: ['maize-all-us-ia', 'maize-all-us-la'],
      article: iowa,
      market: 'maize-grain',
    },
  ],
  [
    'rice',
    {
      question:
        'How much earlier does rice harvesting start in Louisiana than Arkansas?',
      answer:
        'The USDA all-rice calendar opens harvest on July 27 in Louisiana and August 29 in Arkansas, a gap of 33 days. The two most active harvest periods overlap for just seven dates, September 9–15. These dates cover rice in the field, before milling.',
      description:
        'Check rice planting and harvest dates across regions. Compare Louisiana with Arkansas, see Arkansas progress in 2024 and download the calendar.',
      examples: ['rice-all-us-la', 'rice-all-us-ar'],
      article: south,
      market: 'rice-paddy',
    },
  ],
  [
    'sorghum',
    {
      question: 'Why do the Texas sorghum planting and harvest dates overlap?',
      answer:
        'The Texas grain sorghum record shows planting through July 5 and harvest starting June 25. Those eleven shared dates describe activity across a state. Different fields can be at different stages. Kansas has a narrower planting window and a September harvest start.',
      description:
        'Compare grain sorghum planting and harvest in Texas and Kansas. Read the June–July overlap, check Kansas progress and download regional windows.',
      examples: ['sorghum-all-us-tx', 'sorghum-all-us-ks'],
      article: south,
      market: 'sorghum-grain',
    },
  ],
  [
    'sunflower',
    {
      question: 'When do sunflower sowing windows cross New Year?',
      answer:
        'In Zimbabwe’s Zone IIa, FAO gives December 1 to January 31 as a single sowing window. In Zambia’s Region III it runs from November 15 to December 15. Both harvest windows open on April 1. The Zimbabwe record extends through May, one month longer.',
      description:
        'Compare sunflower sowing and harvest dates in Zimbabwe and Zambia, follow a season across New Year and download FAO records by growing zone.',
      examples: ['fao-sunflower-zwe-zwe002', 'fao-sunflower-zmb-zmb001'],
      article: africa,
      market: 'sunflower-seed',
    },
  ],
  [
    'oilseed-rape',
    {
      question: 'When is rapeseed harvested in Bangladesh and Zimbabwe?',
      answer:
        'FAO lists January 15 to February 15 in the Old Himalayan Piedmont Plain of Bangladesh and April 1 to September 30 in Zimbabwe’s Zone IIa. The Bangladesh harvest follows an October–November sowing window across New Year. The source calls this crop Colza (rapeseed).',
      description:
        'Compare rapeseed sowing and harvest dates in Bangladesh and Zimbabwe. See how FAO records oilseed rape across growing zones and download the data.',
      examples: [
        'fao-colza-rapeseed-bgd-bgd001',
        'fao-colza-rapeseed-zwe-zwe002',
      ],
      article: africa,
      market: 'rapeseed',
    },
  ],
  [
    'sugar-beet',
    {
      question: 'When does autumn-sown sugar beet reach harvest?',
      answer:
        'In Egypt’s Delta, the FAO entry pairs October 1–20 sowing with harvest from April 10 to May 1 the following year. In Morocco’s MAR001 zone, the wider September–December sowing period leads into a June–July harvest. A calendar year splits both seasons.',
      description:
        'Compare sugar beet sowing and harvest windows in Egypt and Morocco. Follow autumn sowing into the next year and download FAO dates by region.',
      examples: ['fao-beet-sugar-egy-egy001', 'fao-beet-sugar-mar-mar001'],
      article: egypt,
      market: 'sugar-beet',
    },
  ],
  [
    'potato',
    {
      question: 'Why does Egypt’s Delta have two potato harvest windows?',
      answer:
        'FAO records two planting seasons in the same Delta zone. The January 1–February 1 planting has an April 20–May 30 harvest. The September 15–October 15 planting has a December 15–January 20 harvest. Keep the two pairs together when comparing potato supply across months.',
      description:
        'See both potato seasons in Egypt’s Delta. Compare planting and harvest dates, follow the December–January window and download regional FAO records.',
      examples: ['fao-potato-egy-egy001-1', 'fao-potato-egy-egy001-2'],
      article: egypt,
      market: 'ware-potatoes',
    },
  ],
]);
