// Fixed historical case studies. Percentages describe the week ending on the
// date below, not the issue date. Each issue prints its own five-year period.
type ProgressPoint = {
  stage: 'Planted' | 'Harvested';
  week: string;
  percent: number;
  average: number;
  period: string;
  source: string;
  page: number;
};

export const SEASON_PROGRESS = new Map<
  string,
  {
    label: string;
    title: string;
    description: string;
    context: string;
    points: [ProgressPoint, ProgressPoint];
  }
>([
  [
    'maize',
    {
      label: 'Iowa corn',
      title:
        'How did Iowa corn planting and harvest compare with average in 2024?',
      description:
        'Find maize planting and harvest dates by region. Compare Iowa corn dates in the USDA handbook with reported planting and harvest progress in 2024.',
      context:
        'Iowa planting was behind its five-year average in early May, yet harvest was ahead in mid-October. The planting figure covers corn statewide. The handbook above lists the usual dates for corn grown for grain.',
      points: [
        {
          stage: 'Planted',
          week: 'May 5, 2024',
          percent: 47,
          average: 53,
          period: '2019–2023',
          source: 'usda-progress-1824',
          page: 1,
        },
        {
          stage: 'Harvested',
          week: 'Oct 13, 2024',
          percent: 45,
          average: 32,
          period: '2019–2023',
          source: 'usda-progress-4124',
          page: 1,
        },
      ],
    },
  ],
  [
    'wheat',
    {
      label: 'Kansas winter wheat',
      title: 'How did the 2024–25 Kansas winter wheat season progress?',
      description:
        'Find wheat planting and harvest dates by region. Follow Kansas winter wheat from fall 2024 planting to the 2025 harvest with USDA figures.',
      context:
        'Kansas growers planted this winter wheat in autumn 2024 and harvested it in 2025. The five-year average moves forward one year between reports. Spring wheat follows a different calendar.',
      points: [
        {
          stage: 'Planted',
          week: 'Oct 20, 2024',
          percent: 78,
          average: 79,
          period: '2019–2023',
          source: 'usda-progress-4224',
          page: 6,
        },
        {
          stage: 'Harvested',
          week: 'Jun 29, 2025',
          percent: 53,
          average: 56,
          period: '2020–2024',
          source: 'usda-progress-2625',
          page: 9,
        },
      ],
    },
  ],
  [
    'rice',
    {
      label: 'Arkansas rice',
      title: 'How early did Arkansas plant rice in 2024?',
      description:
        'Find Arkansas rice planting and harvest dates from USDA. Compare reported progress in April and September 2024 with the five-year state averages.',
      context:
        'By April 14, Arkansas growers had planted 46% of their rice acreage. The five-year average for that date was 17%. By September 22, harvest was three-quarters complete.',
      points: [
        {
          stage: 'Planted',
          week: 'Apr 14, 2024',
          percent: 46,
          average: 17,
          period: '2019–2023',
          source: 'usda-progress-1524',
          page: 3,
        },
        {
          stage: 'Harvested',
          week: 'Sep 22, 2024',
          percent: 75,
          average: 56,
          period: '2019–2023',
          source: 'usda-progress-3824',
          page: 8,
        },
      ],
    },
  ],
  [
    'soybean',
    {
      label: 'Illinois soybean',
      title: 'How far along was soybean harvest in Illinois in October 2024?',
      description:
        'Look up Illinois soybean planting and harvest dates and compare the May and October 2024 USDA progress figures with the 2019–2023 averages.',
      context:
        'Illinois farmers planted 31% of soybean acreage by May 5, close to the usual 30%. By October 13 they had harvested 62% of the crop, compared with a five-year average of 47%.',
      points: [
        {
          stage: 'Planted',
          week: 'May 5, 2024',
          percent: 31,
          average: 30,
          period: '2019–2023',
          source: 'usda-progress-1824',
          page: 2,
        },
        {
          stage: 'Harvested',
          week: 'Oct 13, 2024',
          percent: 62,
          average: 47,
          period: '2019–2023',
          source: 'usda-progress-4124',
          page: 3,
        },
      ],
    },
  ],
  [
    'sorghum',
    {
      label: 'Kansas grain sorghum',
      title: 'When did the Kansas sorghum harvest pass halfway in 2024?',
      description:
        'See usual Kansas grain sorghum harvest dates, the most active weeks, and USDA planting and harvest progress in June and October 2024.',
      context:
        'Kansas sorghum harvest rose from 39% complete on October 13 to 53% on October 20. The weekly reports place the halfway point between those dates. The five-year average on October 20 was 46%.',
      points: [
        {
          stage: 'Planted',
          week: 'Jun 9, 2024',
          percent: 54,
          average: 44,
          period: '2019–2023',
          source: 'usda-progress-2324',
          page: 5,
        },
        {
          stage: 'Harvested',
          week: 'Oct 20, 2024',
          percent: 53,
          average: 46,
          period: '2019–2023',
          source: 'usda-progress-4224',
          page: 4,
        },
      ],
    },
  ],
]);
