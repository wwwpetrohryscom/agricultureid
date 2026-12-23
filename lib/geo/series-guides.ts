export const SERIES_REVIEWED = '2026-12-23';
export const SERIES_VERSION = '2026-07-01';
export function seriesDefinition(id: string) {
  return (
    'https://databank.worldbank.org/metadataglossary/world-development-indicators/series/' +
    id
  );
}
export function archivedSeries(id: string) {
  return (
    'https://raw.githubusercontent.com/wwwpetrohryscom/agricultureid/2d2f48f68864bde2e324bdead3acb420a86f1486/data/snapshots/worldbank__' +
    id +
    '__' +
    SERIES_VERSION +
    '.json'
  );
}
interface SeriesGuide {
  summary: string;
  name: string;
  question: string;
  definition: string;
  caution: string;
  use: string;
  term: string;
}
export const seriesGuides: Record<string, SeriesGuide> = {
  'AG.CON.FERT.ZS': {
    summary:
      'New Zealand recorded 1,291.13 kg of fertilizer nutrients per arable hectare in 2023. See how the land denominator affects this national ratio.',
    name: 'Fertilizer consumption',
    question: 'How much fertilizer was used per hectare of arable land?',
    definition:
      'The numerator counts mineral nutrients used in agriculture, including nitrogen, phosphate and potash. The denominator is all arable land in the economy. Manure and other traditional organic inputs fall outside this measure.',
    caution:
      'A small arable area can produce a high ratio. Keep the arable share beside it, particularly in grazing systems. A nutrient total differs from the gross weight of bags sold or a crop-specific application rate.',
    use: 'For a change in kg/ha, check both the national nutrient total and the number of arable hectares. A smaller area alone can raise the ratio.',
    term: 'fertilizer use dataset',
  },
  'AG.LND.AGRI.K2': {
    summary:
      'Brazil recorded 2,367,588 km² of agricultural land in 2023. Compare India and Canada, convert area to hectares and check what counts as farmland.',
    name: 'Agricultural area',
    question: 'How much land is used for agriculture?',
    definition:
      'This series counts arable land, permanent crops and permanent pasture in square kilometres. Orchards and long-term grazing land both contribute to the total.',
    caution:
      'Count a field once even if two crops are harvested there during the year. A sum of harvested areas across crops can cover the same field more than once.',
    use: 'Multiply square kilometres by 100 for hectares. For a land-use share, divide by the country’s land area in the same year, excluding inland water.',
    term: 'agricultural land area dataset',
  },
  'AG.LND.AGRI.ZS': {
    summary:
      'In 2023 agriculture occupied 60.06% of India’s land area and 28.33% of Brazil’s. See why a land share can rise as agricultural area falls.',
    name: 'Agricultural land share',
    question: 'What percentage of the land is agricultural?',
    definition:
      'The denominator is the country’s land area. The numerator combines arable land with land under permanent crops and permanent pastures. Extensive grazing can give a country a high share even where little land is ploughed.',
    caution:
      'A change from 30% to 33% adds three percentage points. The relative change is 10%. State the convention when quoting a change.',
    use: 'Check the area series alongside this fraction. A revision to total land area can move the ratio in the opposite direction to the agricultural area.',
    term: 'agricultural land share dataset',
  },
  'AG.LND.ARBL.HA.PC': {
    summary:
      'Romania had 0.4411 hectares of arable land per resident in 2023, compared with Poland’s 0.3053. Read the population and land definitions.',
    name: 'Arable hectares per person',
    question: 'How many hectares of arable land are there per resident?',
    definition:
      'Arable area is divided by the entire resident population. The measure includes temporary crops, temporary meadows and short fallows. Every resident enters the denominator regardless of occupation or land ownership.',
    caution:
      'A population change can shift the ratio even while the share of national land classed as arable barely moves. The ratio says little about parcel sizes or access to farmland.',
    use: 'Multiply hectares per person by 10,000 for square metres per person. Use the unrounded observation for the conversion, especially when comparing small ratios.',
    term: 'arable land per person dataset',
  },
  'AG.LND.ARBL.ZS': {
    summary:
      'Poland and Romania differed by less than 0.04 percentage points in arable land share in 2023. Compare the figures with Ukraine and download the data.',
    name: 'Arable land share',
    question: 'Which land counts as arable in this series?',
    definition:
      'This share includes land under temporary crops, market gardens, temporary meadows and temporary fallow. An orchard under permanent crops contributes to agricultural land but falls outside arable land.',
    caution:
      'For a double-cropped field, the physical plot contributes once to arable area. Dividing by all land, including forest and built areas, gives a different result from dividing by agricultural land alone.',
    use: 'Compare the shares at full precision before rounding. Rounding can overstate a narrow difference between countries.',
    term: 'arable land share dataset',
  },
  'AG.LND.FRST.ZS': {
    summary:
      'Forest accounted for 58.98% of Brazil’s land area in 2023. See how planted forest, fruit trees and other land uses enter the World Bank figures.',
    name: 'Forest area share',
    question: 'Do tree plantations count as forest area?',
    definition:
      'The series includes natural and planted forest stands with trees capable of reaching five metres at the site. Fruit plantations, trees within agricultural production systems and urban gardens fall outside this definition.',
    caution:
      'Forest and agricultural shares leave room for settlements, transport corridors and other land. A drop in forest share alongside a rise in agricultural share does not identify a conversion between those uses.',
    use: 'To investigate a particular transition, obtain a land-use change matrix for the same boundaries and dates. National totals cannot trace an individual parcel.',
    term: 'forest area dataset',
  },
  'AG.LND.IRIG.AG.ZS': {
    summary:
      'Greece reported 22.26% of its agricultural land as irrigated in 2022. Compare Spain and Türkiye and see how missing records affect the sample.',
    name: 'Irrigated agricultural land',
    question: 'What fraction of agricultural land receives irrigation?',
    definition:
      'The numerator covers agricultural areas deliberately supplied with water, including controlled flooding. Permanent pasture is part of the agricultural land denominator, even where irrigation mainly serves crops.',
    caution:
      'A share of agricultural land cannot tell you the volume of water applied. Irrigation depth, frequency and water source each require another record. Coverage varies substantially between reporting years.',
    use: 'Choose the intersection of reported years before comparing countries. Leave gaps empty. In particular, an absent observation provides no evidence of zero irrigation.',
    term: 'irrigated agricultural land dataset',
  },
  'AG.LND.PRCP.MM': {
    summary:
      'Spain’s 636 mm and Greece’s 652 mm are long-term annual precipitation averages. See why repeated entries cannot measure a season’s rainfall.',
    name: 'Average precipitation',
    question: 'Does the year identify rainfall measured that season?',
    definition:
      'The value is a long-term national mean of annual precipitation depth. Rain and solid precipitation contribute to the measure. A year labels the record in the series and may repeat the same climate average.',
    caution:
      'Equal entries a decade apart say nothing about drought in either season. A countrywide value also hides the location of cropland and the timing of rainfall.',
    use: 'For a water budget, start with dated observations for the field and the crop season. National precipitation can describe the setting but cannot establish effective rainfall or irrigation demand.',
    term: 'average precipitation dataset',
  },
  'AG.PRD.CROP.XD': {
    summary:
      'Australia recorded a crop production index of 146.08 in 2022. Compare six countries and calculate growth from a starting level other than 100.',
    name: 'Crop production index',
    question: 'How much did crop production change relative to the base?',
    definition:
      'The index combines crop quantities using fixed international price weights for 2014–2016. Seed originating in the crop sector is deducted to limit double counting. The base-period average is 100.',
    caution:
      'A level of 120 means the weighted volume is 20% above its own base. Two countries can both score 120 while producing very different tonnages.',
    use: 'For growth between two years, divide the later index by the earlier one, subtract one and multiply by 100. Subtracting the levels instead gives index points.',
    term: 'crop production index dataset',
  },
  'AG.PRD.FOOD.XD': {
    summary:
      'India’s food production index increased from 92.30 in 2012 to 127.82 in 2022. Compare food and crop output against the 2014–2016 base.',
    name: 'Food production index',
    question: 'Why can the food and crop indices move differently?',
    definition:
      'The food series follows agricultural output intended as food with nutritional value. Its coverage excludes coffee and tea. The basket therefore differs from the one used for all crops.',
    caution:
      'Domestic production is only one part of food availability. Trade, stocks and losses can all change the quantity reaching consumers. This index alone cannot establish food security.',
    use: 'Compare each series with its own 2014–2016 average. The difference between the two index levels cannot be converted into tonnes of non-food crops.',
    term: 'food production index dataset',
  },
  'AG.PRD.LVSK.XD': {
    summary:
      'Spain’s livestock index reached 118.70 in 2022. Compare the series with Argentina and Australia and distinguish production from herd size.',
    name: 'Livestock production index',
    question: 'Does a rising livestock index mean a larger herd?',
    definition:
      'The index aggregates livestock products such as meat and milk using fixed base-period weights. It tracks production volume relative to the country’s 2014–2016 average.',
    caution:
      'Animal numbers, output per animal and the mix of products can each change the result. A larger herd is only one possible explanation. A headcount series is needed to test it.',
    use: 'Read the index against 100 for a base-period comparison. To study a specific product, return to its physical unit and compare milk or meat separately.',
    term: 'livestock production index dataset',
  },
  'NV.AGR.TOTL.ZS': {
    summary:
      'Kenya’s agriculture, forestry and fishing share rose from 18.35% of GDP in 2014 to 22.44% in 2024. See how value added differs from sales.',
    name: 'Agriculture in GDP',
    question: 'How much of GDP comes from agriculture, forestry and fishing?',
    definition:
      'The numerator covers value added in agriculture, forestry and fishing. Intermediate inputs are deducted from output. The denominator is total gross domestic product for the economy.',
    caution:
      'A falling share can accompany rising sector output if the rest of the economy grows faster. Relative prices can also move the share even when physical production is unchanged.',
    use: 'Pair the GDP share with employment for the same year. To measure output per worker over time, obtain real value added and a consistent measure of labour input.',
    term: 'agriculture GDP share dataset',
  },
  'SL.AGR.EMPL.ZS': {
    summary:
      'Vietnam’s agricultural employment share fell by 20.46 percentage points between 2014 and 2024. Read the modeled ILO estimates and download the sample.',
    name: 'Agricultural employment',
    question: 'What share of workers are employed in agriculture?',
    definition:
      'The modeled ILO series expresses agricultural employment as a share of all employment. Its activity coverage includes forestry and fishing. Working in the sector and living in a rural area are separate classifications.',
    caution:
      'Estimation helps fill gaps across national labour statistics. Revisions can change earlier estimates, so keep the release version alongside the observation year when repeating a comparison.',
    use: 'Use total employment, rather than total population, to recover an approximate worker count. Avoid inferring individual job changes by subtracting two national shares.',
    term: 'agricultural employment dataset',
  },
  'SP.RUR.TOTL.ZS': {
    summary:
      'Rural residents made up 64.62% of India’s population in 2024. Compare Vietnam and Thailand and check how national settlement definitions affect the data.',
    name: 'Rural population',
    question: 'How is the rural population share calculated?',
    definition:
      'Rural residents are the population remaining after the nationally defined urban population is removed. Divide that remainder by the total population. National statistical offices may use different settlement criteria.',
    caution:
      'A boundary change or a new urban definition can change the share without a household moving. A lower percentage can also coexist with more rural residents when total population rises.',
    use: 'To study agricultural work among rural residents, use a survey that jointly records residence and industry. Subtracting the agricultural employment share cannot recover that group.',
    term: 'rural population dataset',
  },
};
