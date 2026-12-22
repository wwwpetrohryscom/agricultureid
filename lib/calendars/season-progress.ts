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
    title: string;
    description: string;
    context: string;
    points: [ProgressPoint, ProgressPoint];
  }
>([
  [
    'maize',
    {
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
]);
