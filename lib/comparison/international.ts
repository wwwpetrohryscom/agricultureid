import { SERIES_REVIEWED, seriesGuides } from '@/lib/geo/series-guides';
import type { ComparisonSeed } from '@/types/comparison';

export interface CountryStudy {
  title: string;
  countries: string[];
  indicators: string[];
  end: number;
  journal: string;
  question: string;
  answer: string;
  reading: string;
  limit: string;
  term: string;
}
export const dataArticles: Record<string, string> = {
  'agricultural-land-area-share-and-population':
    'Agricultural land by area, share and hectares per person',
  'irrigation-and-fertilizer-denominators':
    'What irrigation and fertilizer ratios leave out',
  'crop-food-livestock-index-gaps':
    'How crop, food and livestock indices move apart',
  'rural-residents-agricultural-employment-gdp':
    'Rural residents, agricultural jobs and value added',
};
export const countryStudies: Record<string, CountryStudy> = {
  'agricultural-land-brazil-india-canada': {
    title: 'Agricultural land in Brazil, India and Canada',
    countries: ['BRA', 'IND', 'CAN'],
    indicators: ['AG.LND.AGRI.K2', 'AG.LND.AGRI.ZS', 'AG.LND.FRST.ZS'],
    end: 2023,
    journal: 'agricultural-land-area-share-and-population',
    question: 'Does the largest agricultural area also have the highest share?',
    answer:
      'Brazil had 2,367,588 km² of agricultural land in 2023. India had less land in agriculture but a larger share of national land, 60.06% against 28.33%.',
    reading:
      'Brazil added 27,622 km² of agricultural land between the endpoints. India recorded 11,270 km² less. Canada recorded 9,670 km² less even as its share edged up. That last result is a reason to check the denominator before describing expansion.',
    limit:
      'The two land shares do not reveal which parcels changed use. Forest cover and farming occupy only part of total land.',
    term: 'Brazil India Canada agricultural land',
  },
  'arable-land-ukraine-poland-romania': {
    title: 'Arable land in Ukraine, Poland and Romania',
    countries: ['UKR', 'POL', 'ROU'],
    indicators: ['AG.LND.ARBL.ZS', 'AG.LND.ARBL.HA.PC'],
    end: 2023,
    journal: 'agricultural-land-area-share-and-population',
    question: 'How similar were Poland and Romania in 2023?',
    answer:
      'Arable land covered 36.58% of Poland and 36.54% of Romania in 2023. Romania had 0.4411 hectares per person, Poland 0.3053 and Ukraine 0.8726.',
    reading:
      'Poland and Romania differed by less than 0.04 percentage points on the unrounded land shares. Their per-person figures differed by about 0.136 hectares, or 1,360 m². Ukraine’s national share moved by only 0.25 points while its per-person measure rose by about 0.162 hectares.',
    limit:
      'The Ukrainian series describes land classification and a population ratio. It cannot establish how much land was accessible, sown or harvested during the war.',
    term: 'Ukraine Poland Romania arable land',
  },
  'irrigation-spain-greece-turkiye': {
    title: 'Irrigation in Spain, Greece and Türkiye',
    countries: ['ESP', 'GRC', 'TUR'],
    indicators: ['AG.LND.IRIG.AG.ZS', 'AG.LND.PRCP.MM'],
    end: 2022,
    journal: 'irrigation-and-fertilizer-denominators',
    question: 'Which country reported the biggest rise in irrigated share?',
    answer:
      'Greece went from 18.91% irrigated agricultural land in 2012 to 22.26% in 2022. Its rise of 3.35 percentage points just exceeded Türkiye’s 3.19.',
    reading:
      'Greece and Spain have long-term precipitation means only 16 mm apart. Their 2022 irrigated shares differed by almost eight percentage points. The Turkish series ends this comparison at 12.13%. Both endpoints were selected to match the available precipitation records.',
    limit:
      'A repeated precipitation figure is a climate average. Changes in irrigated share cannot establish changes in water withdrawals or weather in a particular season.',
    term: 'Spain Greece Turkey irrigation',
  },
  'fertilizer-new-zealand-netherlands-australia': {
    title: 'Fertilizer use in New Zealand, the Netherlands and Australia',
    countries: ['NZL', 'NLD', 'AUS'],
    indicators: ['AG.CON.FERT.ZS', 'AG.LND.ARBL.ZS'],
    end: 2023,
    journal: 'irrigation-and-fertilizer-denominators',
    question: 'Why is New Zealand’s figure so large per arable hectare?',
    answer:
      'In 2023 New Zealand recorded 1,291.13 kg of fertilizer nutrients per arable hectare. Arable land accounted for just 1.97% of national land.',
    reading:
      'The Netherlands had a much larger arable fraction at 29.97%. Australia recorded 4.03%. A national nutrient total divided by a relatively small area can produce a large ratio. The figures alone cannot apportion fertilizer use among crops and pastures.',
    limit:
      'This measure cannot serve as a fertilizer application recommendation. The denominator is arable land, and the numerator covers nutrients used across agriculture.',
    term: 'New Zealand Netherlands Australia fertilizer',
  },
  'crop-food-indices-brazil-india-thailand': {
    title: 'Crop and food indices in Brazil, India and Thailand',
    countries: ['BRA', 'IND', 'THA'],
    indicators: ['AG.PRD.CROP.XD', 'AG.PRD.FOOD.XD'],
    end: 2022,
    journal: 'crop-food-livestock-index-gaps',
    question: 'Where did food and crop production move in opposite directions?',
    answer:
      'Thailand’s crop index rose from 106.02 to 106.60 between 2012 and 2022. Its food production index fell from 106.29 to 104.20 over the same period.',
    reading:
      'The small net change in Thai crop output contrasts with Brazil’s 25.35-point increase and India’s 27.66-point increase. India’s food index rose by 35.52 points, more than its crop index. Each series has its own basket and base.',
    limit:
      'An index-point difference describes a change relative to a base. It cannot measure a difference in tonnes or identify the commodity responsible.',
    term: 'Brazil India Thailand food production',
  },
  'livestock-crops-australia-spain-argentina': {
    title: 'Livestock and crop indices in Australia, Spain and Argentina',
    countries: ['AUS', 'ESP', 'ARG'],
    indicators: ['AG.PRD.LVSK.XD', 'AG.PRD.CROP.XD'],
    end: 2022,
    journal: 'crop-food-livestock-index-gaps',
    question: 'Which sectors were above their base in 2022?',
    answer:
      'Australia’s 2022 crop index reached 146.08 and its livestock index 87.48. Spain showed the opposite pattern, with crops at 87.04 and livestock at 118.70.',
    reading:
      'Argentina recorded both indices above 100. Spain’s crop index was below its base even though it rose by 5.66 points from 2012. A comparison with the base period answers a different question from the ten-year change.',
    limit:
      'The 2014–2016 base is specific to each country and sector. The figures cannot rank the countries by the physical size of their livestock industries.',
    term: 'Australia Spain Argentina livestock production',
  },
  'rural-employment-india-vietnam-thailand': {
    title:
      'Rural population and farm employment in India, Vietnam and Thailand',
    countries: ['IND', 'VNM', 'THA'],
    indicators: ['SP.RUR.TOTL.ZS', 'SL.AGR.EMPL.ZS'],
    end: 2024,
    journal: 'rural-residents-agricultural-employment-gdp',
    question:
      'Did rural residence and agricultural employment change together?',
    answer:
      'Vietnam’s modeled agricultural employment share fell 20.46 percentage points from 2014 to 2024. The rural share of its population fell 6.54 points.',
    reading:
      'Thailand showed the reverse contrast. The rural share fell 15.56 points while the employment measure fell 4.51. India’s two shares fell by about three points each. Those changes describe populations with different denominators.',
    limit:
      'Rural definitions vary by country. Employment is an ILO modeled estimate. These separate series cannot identify workers who moved or changed industry.',
    term: 'India Vietnam Thailand rural employment',
  },
  'agriculture-gdp-jobs-ethiopia-kenya-nigeria': {
    title: 'Agriculture in GDP and jobs in Ethiopia, Kenya and Nigeria',
    countries: ['ETH', 'KEN', 'NGA'],
    indicators: ['NV.AGR.TOTL.ZS', 'SL.AGR.EMPL.ZS'],
    end: 2024,
    journal: 'rural-residents-agricultural-employment-gdp',
    question: 'Did agriculture’s shares of GDP and employment fall together?',
    answer:
      'From 2014 to 2024, agriculture’s GDP share rose in Kenya and Nigeria while its modeled employment share fell. Both shares declined in Ethiopia.',
    reading:
      'In Kenya the GDP share gained 4.09 points and the employment share lost 6.64. Nigeria recorded a 5.88-point rise in GDP share alongside a 6.50-point decline in employment share. The directions are visible without assuming that prices or hours worked stayed fixed.',
    limit:
      'Sector coverage includes forestry and fishing. The shares do not measure wages or labour productivity in constant prices. Employment values are modeled estimates.',
    term: 'Ethiopia Kenya Nigeria agriculture GDP',
  },
};
export const studiesForSeries = (id: string) =>
  Object.entries(countryStudies).filter(([, s]) => s.indicators.includes(id));
export const internationalComparisons: ComparisonSeed[] = Object.entries(
  countryStudies,
).map(([slug, study]) => ({
  slug,
  entityType: 'country',
  title: study.title,
  comparedEntityIds: study.countries,
  referenceYear: study.end,
  indicators: study.indicators,
  purpose: study.answer,
  reviewedAt: SERIES_REVIEWED,
  methodology:
    'Match the three country codes across all series in the archived World Development Indicators release. Compare ' +
    (study.end - 10) +
    ' with ' +
    study.end +
    ' using published entries for both dates. Changes use the stored numbers before rounding. No gaps are filled.',
  limitations: [study.limit],
  sourceReferences: study.indicators.map((id) => ({
    sourceId: 'wdi-' + id.toLowerCase().replaceAll('.', '-'),
    citedFor: seriesGuides[id]!.name + ' definition and unit (' + id + ').',
  })),
}));
