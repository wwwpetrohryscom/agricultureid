import type { RegionalStudy } from './potential';
export const yieldArticles = {
  'barley-area-share-and-yield':
    'What barley acreage leaves out of a supply forecast',
  'reading-corn-harvests-for-feed':
    'How much of a corn harvest can a feed buyer use?',
  'maize-soybean-harvested-area-and-yield':
    'When a larger crop share comes with a smaller harvest',
  'regional-specialization-in-rice-and-wheat':
    'Three ways to read a regional grain specialization',
} as const;
export const yieldSources = {
  barley21: {
    organization: 'Australian Bureau of Statistics',
    title: 'Agricultural Commodities, Australia, 2020–21 (XLSX)',
    url: 'https://www.abs.gov.au/statistics/industry/agriculture/agricultural-commodities-australia/2020-21/AGCDCASGS202021.xlsx',
    note: 'State wheat and barley area, barley production and sampling flags in Table 1.',
  },
  barley22: {
    organization: 'Australian Bureau of Statistics',
    title: 'Agricultural Commodities, Australia, 2021–22 (XLSX)',
    url: 'https://www.abs.gov.au/statistics/industry/agriculture/agricultural-commodities-australia/2021-22/AGCDCNAT_STATE202122.xlsx',
    note: 'State wheat and barley area, barley production and sampling flags in Table 1.',
  },
  cropsEU: {
    organization: 'Eurostat',
    title: 'Regional crops, apro_cpshr, 2023 and 2024 (JSON)',
    url: 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/apro_cpshr?lang=en&time=2023&time=2024&crops=C0000&crops=C1300&crops=C1500&crops=C1110&crops=C1120',
    note: 'Cereal areas and crop production at EU standard humidity, with geographical and product codes.',
  },
  silageCanada: {
    organization: 'Statistics Canada',
    title: 'Principal field crops, table 32-10-0359-01',
    url: 'https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=3210035901',
    note: 'Provincial corn silage production and yield, and harvested hectares of corn silage and tame hay.',
  },
  silageUS: {
    organization: 'USDA National Agricultural Statistics Service',
    title: 'Crop Production 2024 Summary, pages 9 and 11 (PDF)',
    url: 'https://esmis.nal.usda.gov/sites/default/release-files/k3569432s/nk324887m/qn59s0097/cropan25.pdf#page=9',
    note: 'Corn acres harvested for grain and silage, silage output and yield, 2023 and 2024.',
  },
  croppingBR: {
    organization: 'IBGE',
    title: 'Produção Agrícola Municipal, SIDRA 1612 (JSON)',
    url: 'https://apisidra.ibge.gov.br/values/t/1612/n3/52,51,31,41,43/v/216,214,112/p/2023,2024/c81/2711,2713',
    note: 'State-level soybean and grain maize area, output and yield, 2023 and 2024.',
  },
  foodgrains: {
    organization:
      'Directorate of Economics and Statistics, Government of India',
    title:
      'Agricultural Statistics at a Glance 2023, tables 2.3(b), 2.4(b) and 2.9(b) (PDF)',
    url: 'https://nccd.gov.in/uploads/Agricultural_Statistics_at_a_Glance_2023_64c3ac54bf.pdf#page=78',
    note: 'Two seasons of foodgrain area and the reported area, yield and harvest of maize and rice.',
  },
} as const;
// Each observation retains the output and area denominator alongside yield.
// A crop share is comparable only within its stated area definition.
export const yieldStudies: RegionalStudy[] = [
  {
    slug: 'australian-barley-yield-and-area',
    title: 'Barley in four Australian states',
    question:
      'Where did barley return more grain per hectare, and where did it occupy more land?',
    answer:
      'Tasmania averaged about 5.57 t/ha in 2021–22. Victoria had the largest barley share of the two grains, at 37.6%, and the largest harvest of these four states.',
    example:
      'South Australia grew barley on nearly 100,000 more hectares than Victoria. Victoria still harvested about 125,000 more tonnes because its average yield was higher.',
    limit:
      'The sample covers four states. Wheat and barley form the comparison area. A high ratio does not establish how much malting grain passed inspection.',
    journal: 'barley-area-share-and-yield',
    rows: [
      {
        label: 'Queensland',
        path: '/countries/australia/regions/queensland',
        values: [
          {
            period: '2020–21',
            figures: [227.397, 1.91, 19.1],
            base: 1193.529,
            production: 434.362,
          },
          {
            period: '2021–22',
            figures: [207.315, 2.977, 18.1],
            base: 1147.912,
            production: 617.25,
          },
        ],
        insight:
          'Queensland’s barley harvest grew by about 183,000 tonnes while its area contracted by roughly 20,000 hectares. The yield gain more than offset the smaller crop footprint.',
        check:
          'Match the delivery month to the district harvest. Ask what volume remains after local feed purchases and which lots meet the requested test weight.',
      },
      {
        label: 'South Australia',
        path: '/countries/australia/regions/south-australia',
        values: [
          {
            period: '2020–21',
            figures: [1030.847, 2.324, 36.0],
            base: 2861.821,
            production: 2395.385,
          },
          {
            period: '2021–22',
            figures: [969.847, 2.212, 32.6],
            base: 2977.911,
            production: 2145.56,
          },
        ],
        insight:
          'South Australia had the largest barley area of these four states in 2021–22. The area under wheat grew while barley hectares declined, bringing the two-crop barley share down to 32.6%.',
        check:
          'Check the intake split between malt and feed at the intended port. Apply the relevant grade share to the catchment harvest before sizing a shipment.',
      },
      {
        label: 'Tasmania',
        path: '/countries/australia/regions/tasmania',
        values: [
          {
            period: '2020–21',
            figures: [5.423, 5.687, 39.9],
            base: 13.596,
            production: 30.84,
          },
          {
            period: '2021–22',
            figures: [4.297, 5.574, 31.6],
            base: 13.6,
            production: 23.951,
            flag: '^ ABS area RSE 10% to under 25%',
          },
        ],
        insight:
          'Tasmania’s estimated barley yield exceeded five tonnes per hectare in both seasons. The 2021–22 crop came from about 4,300 hectares, so a modest area revision would move the average materially.',
        check:
          'Retain the ABS sampling flags. For a small contract, compare actual stored tonnes by grade with the loading schedule and the volume required per sailing.',
      },
      {
        label: 'Victoria',
        path: '/countries/australia/regions/victoria',
        values: [
          {
            period: '2020–21',
            figures: [1011.883, 2.884, 41.7],
            base: 2425.305,
            production: 2918.48,
          },
          {
            period: '2021–22',
            figures: [870.238, 2.609, 37.6],
            base: 2314.817,
            production: 2270.503,
          },
        ],
        insight:
          'Victoria maintained the largest barley share of this four-state group in both seasons. Its harvest contracted by about 648,000 tonnes as both area and yield fell.',
        check:
          'Separate barley committed to local feed demand from lots available to a maltster. Compare district protein results with the intended contract specification.',
      },
    ],
    ref: 'barley22',
    crop: 'Barley',
    columns: ['Area (1,000 ha)', 'Yield (t/ha)', 'Area share (%)'],
    specialization: {
      basis: 'barley and wheat area for grain',
      method:
        'Divide barley production by its area. The two ABS workbooks use crop area and production. Tasmania’s 2021–22 area estimates for both grains carry the ^ flag, indicating relative standard errors of 10% to under 25%.',
    },
  },
  {
    slug: 'germany-regional-barley-yields',
    title: 'Barley yields in four German states',
    question:
      'Which state led on barley yield and which devoted the most cereal area to it?',
    answer:
      'Mecklenburg-Vorpommern reached 7.732 t/ha in 2024. Bavaria had the largest barley area of the four states and the highest barley share at 29.8%.',
    example:
      'Lower Saxony harvested 72,000 additional tonnes even as its yield fell. Its barley area expanded by 22,900 hectares while its total cereal area contracted. Both movements lifted the share.',
    limit:
      'The barley series C1300 combines seasons. Compare winter and spring barley separately before using a regional figure to estimate local malting supply.',
    journal: 'barley-area-share-and-yield',
    rows: [
      {
        label: 'Bavaria',
        path: '/countries/germany/regions/bavaria',
        values: [
          {
            period: '2023',
            figures: [302.3, 6.21, 29.1],
            base: 1039.8,
            production: 1877.4,
          },
          {
            period: '2024',
            figures: [294.4, 5.73, 29.8],
            base: 987.5,
            production: 1686.8,
          },
        ],
        code: 'DE2',
        insight:
          'Bavaria devoted a larger fraction of cereal area to barley in 2024 despite a fall of 7,900 barley hectares. Total cereal area contracted by more than 52,000 hectares.',
        check:
          'Separate winter and spring barley in the district data. A malting buyer also needs germination results and the volume accepted by variety.',
      },
      {
        label: 'Lower Saxony',
        path: '/countries/germany/regions/lower-saxony',
        values: [
          {
            period: '2023',
            figures: [184.7, 6.794, 21.0],
            base: 879.9,
            production: 1254.9,
          },
          {
            period: '2024',
            figures: [207.6, 6.392, 26.2],
            base: 791.4,
            production: 1326.9,
          },
        ],
        code: 'DE9',
        insight:
          'Lower Saxony expanded barley hectares by about 12% while its overall cereal area fell. The larger barley area lifted output even with a lower yield.',
        check:
          'Check whether the increase came from additional farms or a change in rotations. Compare delivered tonnes at the intended intake points in both years.',
      },
      {
        label: 'Mecklenburg-Vorpommern',
        path: '/countries/germany/regions/mecklenburg-vorpommern',
        values: [
          {
            period: '2023',
            figures: [145.1, 7.712, 26.8],
            base: 542.4,
            production: 1119.0,
          },
          {
            period: '2024',
            figures: [149.4, 7.732, 28.2],
            base: 529.8,
            production: 1155.2,
          },
        ],
        code: 'DE8',
        insight:
          'Mecklenburg-Vorpommern yielded about 7.7 tonnes of barley per hectare in both observations. The rise in output mainly reflects 4,300 additional barley hectares.',
        check:
          'Check how much of the harvest enters each port corridor. Compare the grain available for loading with commitments to domestic feed buyers.',
      },
      {
        label: 'North Rhine-Westphalia',
        path: '/countries/germany/regions/north-rhine-westphalia',
        values: [
          {
            period: '2023',
            figures: [149.0, 8.009, 25.8],
            base: 578.4,
            production: 1193.3,
          },
          {
            period: '2024',
            figures: [155.7, 6.763, 29.6],
            base: 526.4,
            production: 1053.0,
          },
        ],
        code: 'DEA',
        insight:
          'North Rhine-Westphalia’s barley share approached Bavaria’s in 2024. Its yield dropped by about 1.25 t/ha, enough to outweigh an increase in barley area.',
        check:
          'Obtain district yields by season of sowing. Match the quantities offered to feed demand and grade requirements in the buyer’s delivery area.',
      },
    ],
    ref: 'cropsEU',
    crop: 'Barley',
    columns: ['Area (1,000 ha)', 'Yield (t/ha)', 'Area share (%)'],
    specialization: {
      basis: 'cereal area for grain including seed (C0000)',
      method:
        'Divide harvested production at EU standard humidity by crop area. Eurostat series HPRD_HUMD_EU_THS_T and AR_THS_HA use the same scale.',
    },
  },
  {
    slug: 'aragon-castilla-leon-barley',
    title: 'Aragon vs Castilla y León barley',
    question:
      'Where was barley a larger share of cereals after the 2024 recovery?',
    answer:
      'Aragon devoted 48.4% of its grain cereal area to barley in 2024, against 37.3% in Castilla y León. Castilla y León led on yield and output.',
    example:
      'Barley area declined in both regions. Castilla y León still added 1.248 million tonnes and Aragon about 484,000 tonnes over 2023. A recovery in yield outweighed the smaller area.',
    limit:
      'The two observations for C1300 establish a rebound. They cannot establish a typical yield or identify which weather or management factor caused it.',
    journal: 'barley-area-share-and-yield',
    rows: [
      {
        label: 'Aragon',
        path: '/countries/spain/regions/aragon',
        values: [
          {
            period: '2023',
            figures: [440.99, 1.466, 52.3],
            base: 843.06,
            production: 646.49,
          },
          {
            period: '2024',
            figures: [414.97, 2.723, 48.4],
            base: 858.05,
            production: 1130.0,
          },
        ],
        code: 'ES24',
        insight:
          'Aragon’s barley harvest rose by nearly half a million tonnes despite 26,020 fewer hectares. The yield recovery coincided with a smaller barley share of an expanding cereal area.',
        check:
          'Separate dryland observations from irrigated production. A longer sequence of harvests is needed to test whether the improved yield can be sustained.',
      },
      {
        label: 'Castilla y León',
        path: '/countries/spain/regions/castilla-y-leon',
        values: [
          {
            period: '2023',
            figures: [704.65, 2.045, 41.0],
            base: 1716.62,
            production: 1441.16,
          },
          {
            period: '2024',
            figures: [641.42, 4.193, 37.3],
            base: 1721.16,
            production: 2689.37,
          },
        ],
        code: 'ES41',
        insight:
          'Castilla y León produced about 2.69 million tonnes of barley in 2024. Its yield more than doubled from 2023, offsetting a reduction of 63,230 hectares.',
        check:
          'Compare the volume available in a low harvest with the capacity needed at peak intake. One season cannot set both limits for a storage project.',
      },
    ],
    ref: 'cropsEU',
    crop: 'Barley',
    columns: ['Area (1,000 ha)', 'Yield (t/ha)', 'Area share (%)'],
    specialization: {
      basis: 'cereal area for grain including seed (C0000)',
      method:
        'Divide harvested production at EU standard humidity by crop area. Eurostat series HPRD_HUMD_EU_THS_T and AR_THS_HA use the same scale.',
    },
  },
  {
    slug: 'canada-silage-corn-and-hay',
    title: 'Silage corn in four Canadian provinces',
    question:
      'Which province had the highest corn silage yield and the largest share in the forage comparison?',
    answer:
      'British Columbia had the highest 2024 yield at 51.761 t/ha. Ontario led on volume and the share of silage corn in the two selected forage areas.',
    example:
      'Ontario harvested 93,400 hectares of corn for silage in 2024, more than thirteen times British Columbia’s 7,000. That land difference outweighed British Columbia’s higher yield.',
    limit:
      'Tame hay and silage corn cover only part of the forage system. Compare dry matter and feed quality separately. The table measures harvested mass.',
    journal: 'reading-corn-harvests-for-feed',
    rows: [
      {
        label: 'British Columbia',
        path: '/countries/canada/regions/british-columbia',
        values: [
          {
            period: '2023',
            figures: [6.5, 44.146, 2.2],
            base: 300.7,
            production: 285.546,
          },
          {
            period: '2024',
            figures: [7.0, 51.761, 2.4],
            base: 289.4,
            production: 362.633,
          },
        ],
        insight:
          'British Columbia’s silage yield rose by 7.615 t/ha while harvested area increased by 500 hectares. The crop still accounted for only 2.4% of the two forage areas measured here.',
        check:
          'Check fresh weight and dry matter from the same cutting. Compare hauling distances to the dairy or storage pit before using provincial tonnes as a supply estimate.',
      },
      {
        label: 'Manitoba',
        path: '/countries/canada/regions/manitoba',
        values: [
          {
            period: '2023',
            figures: [34.1, 39.909, 6.5],
            base: 522.4,
            production: 1361.122,
          },
          {
            period: '2024',
            figures: [44.3, 34.56, 8.7],
            base: 511.8,
            production: 1529.435,
          },
        ],
        insight:
          'Manitoba harvested 10,200 additional hectares of silage corn in 2024. Even with a 5.349 t/ha decline in yield, the larger area lifted production by about 168,000 tonnes.',
        check:
          'Separate fields originally intended for silage from those cut after a change of harvest plan. Ask for actual cut dates and moisture for each lot.',
      },
      {
        label: 'Ontario',
        path: '/countries/canada/regions/ontario',
        values: [
          {
            period: '2023',
            figures: [102.5, 44.299, 14.0],
            base: 731.4,
            production: 4538.677,
          },
          {
            period: '2024',
            figures: [93.4, 39.467, 13.4],
            base: 697.9,
            production: 3684.428,
          },
        ],
        insight:
          'Ontario harvested the most silage corn of the four provinces in both years. In 2024 a smaller area and a lower yield together reduced output by roughly 854,000 tonnes.',
        check:
          'Use a local forage inventory to check carryover from the previous harvest. Express carryover and new silage on a common dry matter basis.',
      },
      {
        label: 'Quebec',
        path: '/countries/canada/regions/quebec',
        values: [
          {
            period: '2023',
            figures: [62.3, 37.106, 9.3],
            base: 669.2,
            production: 2312.555,
          },
          {
            period: '2024',
            figures: [63.9, 34.682, 9.3],
            base: 683.5,
            production: 2217.089,
          },
        ],
        insight:
          'Quebec’s silage share stayed near 9.3% even as the area of both selected forages expanded. Silage output fell by about 95,000 tonnes as reported yield declined.',
        check:
          'Compare bunker inventories before and after the harvest. Keep field yields separate from feed remaining after storage losses.',
      },
    ],
    ref: 'silageCanada',
    crop: 'Silage corn',
    columns: ['Area (1,000 ha)', 'Yield (t/ha)', 'Area share (%)'],
    specialization: {
      basis: 'combined harvested area of corn for silage and tame hay',
      method:
        'Published silage yields are converted from kg/ha to t/ha. Use the same vintage for production and area. Statistics Canada rounds each series separately.',
    },
  },
  {
    slug: 'california-wisconsin-corn-silage',
    title: 'California vs Wisconsin corn silage',
    question: 'Which state concentrated its corn harvest on silage?',
    answer:
      'Silage accounted for 87.7% of California’s corn acres harvested for grain or silage in 2024. Wisconsin recorded 19.8% but harvested 5.37 million more US tons of silage.',
    example:
      'Wisconsin cut 730,000 acres for silage against 355,000 in California. At 20 US tons per acre, that larger base produced 14.6 million US tons despite California’s higher yield of 26.',
    limit:
      'USDA reports fresh crop mass. Compare moisture, losses and distance to the ration site before treating that mass as usable feed. US short tons and metric tonnes differ.',
    journal: 'reading-corn-harvests-for-feed',
    rows: [
      {
        label: 'California',
        path: '/countries/united-states/regions/california',
        values: [
          {
            period: '2023',
            figures: [350.0, 26.0, 89.7],
            base: 390.0,
            production: 9100.0,
          },
          {
            period: '2024',
            figures: [355.0, 26.0, 87.7],
            base: 405.0,
            production: 9230.0,
          },
        ],
        insight:
          'California maintained 26 US tons of corn silage per acre in both years. Its silage share fell because the grain acreage expanded faster than the acres cut for silage.',
        check:
          'Match field weights to dry matter tests from the same cutting date. Use US short tons throughout the feed inventory or convert the full series together.',
      },
      {
        label: 'Wisconsin',
        path: '/countries/united-states/regions/wisconsin',
        values: [
          {
            period: '2023',
            figures: [780.0, 21.0, 19.9],
            base: 3920.0,
            production: 16380.0,
          },
          {
            period: '2024',
            figures: [730.0, 20.0, 19.8],
            base: 3690.0,
            production: 14600.0,
          },
        ],
        insight:
          'Wisconsin cut 50,000 fewer acres of silage corn in 2024. A decline of one US ton per acre contributed to a harvest reduction of 1.78 million US tons.',
        check:
          'Separate corn grown for grain from whole-plant silage in the farm records. Compare stored dry matter and feed losses before estimating months of supply.',
      },
    ],
    ref: 'silageUS',
    crop: 'Corn silage',
    columns: ['Area (1,000 acres)', 'Yield (US tons/acre)', 'Area share (%)'],
    specialization: {
      basis: 'corn acres harvested for either silage or grain',
      method:
        'Use the reported yield in US short tons per acre. The area comparison excludes any planted acres outside these two harvest categories.',
    },
  },
  {
    slug: 'france-grain-maize-yields',
    title: 'Grain maize in three French regions',
    question: 'Did a larger maize share coincide with higher yield in 2024?',
    answer:
      'Nouvelle-Aquitaine had the highest maize share at 39.9% of cereal area. Grand Est averaged 11.085 t/ha, the strongest yield of the three.',
    example:
      'Nouvelle-Aquitaine added 71,690 hectares to this crop category as regional cereal area fell. Yield declined by 1.404 t/ha. The harvest still grew by 93,070 tonnes.',
    limit:
      'Eurostat category C1500 includes corn-cob mix and excludes whole-plant silage. The regional aggregate cannot specify the share meeting a grain buyer’s contract.',
    journal: 'reading-corn-harvests-for-feed',
    rows: [
      {
        label: 'Centre-Val de Loire',
        path: '/countries/france/regions/centre-val-de-loire',
        values: [
          {
            period: '2023',
            figures: [105.11, 10.124, 9.1],
            base: 1153.08,
            production: 1064.17,
          },
          {
            period: '2024',
            figures: [124.8, 9.597, 11.2],
            base: 1118.84,
            production: 1197.7,
          },
        ],
        code: 'FRB',
        insight:
          'Centre-Val de Loire added 19,690 hectares of grain maize and corn-cob mix. The increase lifted production by about 134,000 tonnes despite a lower result per hectare.',
        check:
          'Break the total into grain and cob products. Ask the collection site for incoming moisture and days of available drying capacity.',
      },
      {
        label: 'Grand Est',
        path: '/countries/france/regions/grand-est',
        values: [
          {
            period: '2023',
            figures: [157.98, 10.227, 12.1],
            base: 1302.46,
            production: 1615.72,
          },
          {
            period: '2024',
            figures: [176.41, 11.085, 13.5],
            base: 1305.06,
            production: 1955.48,
          },
        ],
        code: 'FRF',
        insight:
          'Grand Est combined an expansion in maize area with a gain of about 858 kg/ha. The two changes lifted output by almost 340,000 tonnes, the largest gain of these three French regions.',
        check:
          'Check whether the yield gain persisted within the same districts. Separate a shift in the location of production from changes on comparable parcels.',
      },
      {
        label: 'Nouvelle-Aquitaine',
        path: '/countries/france/regions/nouvelle-aquitaine',
        values: [
          {
            period: '2023',
            figures: [365.26, 9.856, 31.2],
            base: 1172.0,
            production: 3599.98,
          },
          {
            period: '2024',
            figures: [436.95, 8.452, 39.9],
            base: 1094.11,
            production: 3693.05,
          },
        ],
        code: 'FRI',
        insight:
          'Nouvelle-Aquitaine grew maize and corn-cob mix on almost 40% of its grain cereal area in 2024. A substantial increase in area offset a drop in output per hectare.',
        check:
          'Ask for separate rainfed and irrigated series for the sourcing district. Check whether each series covers grain alone or also includes corn-cob mix.',
      },
    ],
    ref: 'cropsEU',
    crop: 'Grain maize and corn-cob mix',
    columns: ['Area (1,000 ha)', 'Yield (t/ha)', 'Area share (%)'],
    specialization: {
      basis: 'cereal area for grain including seed (C0000)',
      method:
        'Divide harvested production at EU standard humidity by crop area. Eurostat series HPRD_HUMD_EU_THS_T and AR_THS_HA use the same scale.',
    },
  },
  {
    slug: 'brazil-soybean-yields-and-maize-area',
    title: 'Soybeans in three Brazilian states',
    question:
      'Did the largest soybean producer also have the highest soybean share?',
    answer:
      'Mato Grosso harvested the most soybeans in this group in 2024. Goiás led on both yield and the soybean share of the two crops at 69.9%.',
    example:
      'All three states added soybean hectares while recording smaller harvests. Mato Grosso added about 371,000 hectares, yet production fell by about 6.03 million tonnes.',
    limit:
      'Soybeans are SIDRA product 2713 and grain maize is 2711. Harvested area counts crops across seasons. It cannot measure conversion of pasture or other land.',
    journal: 'maize-soybean-harvested-area-and-yield',
    rows: [
      {
        label: 'Goiás',
        path: '/countries/brazil/regions/goias',
        values: [
          {
            period: '2023',
            figures: [4560.73, 3.816, 67.6],
            base: 6742.37,
            production: 17405.06,
          },
          {
            period: '2024',
            figures: [4940.502, 3.436, 69.9],
            base: 7064.284,
            production: 16973.882,
          },
        ],
        code: '52',
        insight:
          'In Goiás, soybean area increased by almost 380,000 hectares while yield fell by 380 kg/ha. Even with the larger footprint, the harvest came in about 431,000 tonnes lower.',
        check:
          'Request separate soybean and subsequent maize harvest dates. A shared storage site needs the overlap in deliveries, which annual crop totals conceal.',
      },
      {
        label: 'Mato Grosso',
        path: '/countries/brazil/regions/mato-grosso',
        values: [
          {
            period: '2023',
            figures: [11981.285, 3.708, 61.7],
            base: 19410.811,
            production: 44425.783,
          },
          {
            period: '2024',
            figures: [12351.963, 3.109, 63.6],
            base: 19430.648,
            production: 38396.41,
          },
        ],
        code: '51',
        insight:
          'Mato Grosso had the largest soybean harvest in this three-state comparison. Its area increased again in 2024, but the fall in yield across more than twelve million hectares reduced output by about six million tonnes.',
        check:
          'Check which municipalities supply the terminal. Match warehouse receipts with transport commitments before translating a state harvest into monthly export capacity.',
      },
      {
        label: 'Minas Gerais',
        path: '/countries/brazil/regions/minas-gerais',
        values: [
          {
            period: '2023',
            figures: [2214.362, 3.82, 64.3],
            base: 3442.7,
            production: 8459.161,
          },
          {
            period: '2024',
            figures: [2273.439, 3.405, 67.5],
            base: 3366.432,
            production: 7740.542,
          },
        ],
        code: '31',
        insight:
          'Minas Gerais recorded a higher soybean share alongside a smaller combined soybean and grain maize area. Soybean hectares rose by roughly 59,000 while the combined area fell by about 76,000.',
        check:
          'Compare the two crop areas separately at municipal level. Check the sequence of crops on each field before drawing conclusions about expansion onto new land.',
      },
    ],
    ref: 'croppingBR',
    crop: 'Soybeans',
    columns: ['Area (1,000 ha)', 'Yield (t/ha)', 'Area share (%)'],
    specialization: {
      basis: 'combined harvested area of soybeans and grain maize',
      method:
        'IBGE reports yield in kg/ha. Divide by 1,000 for tonnes per hectare. A field harvested twice can contribute area to both crops.',
    },
  },
  {
    slug: 'parana-rio-grande-do-sul-maize',
    title: 'Paraná vs Rio Grande do Sul grain maize',
    question: 'How did the maize yield lead change between 2023 and 2024?',
    answer:
      'Paraná led by 1.525 t/ha in 2023. Rio Grande do Sul led by 0.149 t/ha in 2024, despite a much smaller maize share and crop volume.',
    example:
      'Rio Grande do Sul harvested 17,000 fewer hectares but produced about 545,000 more tonnes. Paraná expanded its maize area slightly and lost about 2.37 million tonnes of output.',
    limit:
      'The calculation uses grain maize (2711) and soybeans (2713). Separate maize seasons before drawing conclusions about sowing dates or the performance of a particular rotation.',
    journal: 'maize-soybean-harvested-area-and-yield',
    rows: [
      {
        label: 'Paraná',
        path: '/countries/brazil/regions/parana',
        values: [
          {
            period: '2023',
            figures: [2803.15, 6.38, 32.7],
            base: 8564.119,
            production: 17884.646,
          },
          {
            period: '2024',
            figures: [2824.772, 5.492, 32.9],
            base: 8593.854,
            production: 15514.499,
          },
        ],
        code: '41',
        insight:
          'Paraná’s maize share held close to one third of the two-crop area. A drop of 888 kg/ha in reported yield outweighed the extra 21,622 harvested hectares.',
        check:
          'Split early and later maize harvests in the receiving district. Ask for the moisture distribution of arriving grain before estimating drying capacity.',
      },
      {
        label: 'Rio Grande do Sul',
        path: '/countries/brazil/regions/rio-grande-do-sul',
        values: [
          {
            period: '2023',
            figures: [815.765, 4.855, 10.9],
            base: 7454.655,
            production: 3960.494,
          },
          {
            period: '2024',
            figures: [798.8, 5.641, 10.9],
            base: 7301.363,
            production: 4505.668,
          },
        ],
        code: '43',
        insight:
          'Rio Grande do Sul had a stable maize share to one decimal place. Its yield gained 786 kg/ha in 2024 and overtook Paraná’s despite a slight contraction in maize hectares.',
        check:
          'Verify the portion of grain consumed locally. Distinguish the quantity available to a merchant from the grain used on the farms that grew it.',
      },
    ],
    ref: 'croppingBR',
    crop: 'Grain maize',
    columns: ['Area (1,000 ha)', 'Yield (t/ha)', 'Area share (%)'],
    specialization: {
      basis: 'combined harvested area of soybeans and grain maize',
      method:
        'IBGE reports yield in kg/ha. Divide by 1,000 for tonnes per hectare. A field harvested twice can contribute area to both crops.',
    },
  },
  {
    slug: 'karnataka-maharashtra-maize',
    title: 'Karnataka vs Maharashtra maize',
    question: 'How far apart were these states on maize area share and yield?',
    answer:
      'In 2022–23 maize occupied about 24.7% of foodgrain area in Karnataka and 11.9% in Maharashtra. The yield difference was just 179 kg/ha.',
    example:
      'Karnataka added about 320,000 hectares as yield fell. Maharashtra added around 100,000 hectares and its reported yield rose. Both harvested more maize, through different combinations of area and yield.',
    limit:
      'Tables 2.3(b) and 2.9(b) cover foodgrains and maize. The irrigation column in the crop table belongs to 2021–22 and cannot explain the subsequent yield change.',
    journal: 'maize-soybean-harvested-area-and-yield',
    rows: [
      {
        label: 'Karnataka',
        path: '/countries/india/regions/karnataka',
        values: [
          {
            period: '2021–22',
            figures: [1590, 3.279, 19.9],
            base: 7980,
            production: 5220,
          },
          {
            period: '2022–23',
            figures: [1910, 3.092, 24.7],
            base: 7740,
            production: 5910,
          },
        ],
        insight:
          'Karnataka’s maize area increased by about 320,000 hectares while its foodgrain area declined. By 2022–23 maize accounted for nearly a quarter of that total.',
        check:
          'Separate planting seasons and districts before assessing how many tonnes can be delivered in a single month. Check moisture at the point of sale.',
      },
      {
        label: 'Maharashtra',
        path: '/countries/india/regions/maharashtra',
        values: [
          {
            period: '2021–22',
            figures: [1250, 2.865, 10.8],
            base: 11580,
            production: 3580,
          },
          {
            period: '2022–23',
            figures: [1350, 2.913, 11.9],
            base: 11310,
            production: 3920,
          },
        ],
        insight:
          'Maharashtra added about 100,000 hectares of maize and gained 48 kg/ha in yield. Both changes contributed to the larger harvest as the overall foodgrain area declined.',
        check:
          'For a feed purchase, compare arrivals from the same season and market catchment. Separate grain already contracted to processors from open offers.',
      },
    ],
    ref: 'foodgrains',
    crop: 'Maize',
    columns: ['Area (1,000 ha)', 'Yield (t/ha)', 'Area share (%)'],
    specialization: {
      basis: 'foodgrain area in the state',
      method:
        'Divide the published yield in kg/ha by 1,000. Area and production in the source are rounded to hundredths of a million. Retain the reported yield when the rounded totals give a different result.',
    },
  },
  {
    slug: 'madhya-pradesh-punjab-rice',
    title: 'Madhya Pradesh vs Punjab rice',
    question:
      'Which state harvested more rice per hectare, and how much foodgrain area did it use?',
    answer:
      'Punjab reported 4.193 t/ha in 2022–23 against 2.057 in Madhya Pradesh. Rice occupied 45.9% and 18.7% of their respective foodgrain areas.',
    example:
      'Madhya Pradesh reported 310,000 more hectares of rice than Punjab in 2022–23. Punjab still harvested about 5.97 million additional tonnes. The comparison reverses if the question is area alone.',
    limit:
      'The rice and foodgrain tables are 2.4(b) and 2.3(b). These state totals cannot establish water use per tonne. That requires matching irrigation and production observations.',
    journal: 'regional-specialization-in-rice-and-wheat',
    rows: [
      {
        label: 'Madhya Pradesh',
        path: '/countries/india/regions/madhya-pradesh',
        values: [
          {
            period: '2021–22',
            figures: [2110, 2.283, 13.2],
            base: 15930,
            production: 4810,
          },
          {
            period: '2022–23',
            figures: [3410, 2.057, 18.7],
            base: 18260,
            production: 7020,
          },
        ],
        insight:
          'Madhya Pradesh expanded rice area by about 1.30 million hectares between the observations. Output increased by 2.21 million tonnes despite a decline in reported yield.',
        check:
          'Check which districts contributed the additional area. Compare their yields with established rice districts and keep the reporting convention for rice consistent.',
      },
      {
        label: 'Punjab',
        path: '/countries/india/regions/punjab',
        values: [
          {
            period: '2021–22',
            figures: [2970, 4.34, 44.5],
            base: 6670,
            production: 12890,
          },
          {
            period: '2022–23',
            figures: [3100, 4.193, 45.9],
            base: 6760,
            production: 12990,
          },
        ],
        insight:
          'Punjab’s rice yield declined by 147 kg/ha while area grew by about 130,000 hectares. Production edged up by roughly 100,000 tonnes and the rice share approached 46%.',
        check:
          'Keep the rice harvest year with the relevant water records. Use a matched irrigation volume and area when assessing water productivity.',
      },
    ],
    ref: 'foodgrains',
    crop: 'Rice',
    columns: ['Area (1,000 ha)', 'Yield (t/ha)', 'Area share (%)'],
    specialization: {
      basis: 'foodgrain area in the state',
      method:
        'Divide the published yield in kg/ha by 1,000. Area and production in the source are rounded to hundredths of a million. Retain the reported yield when the rounded totals give a different result.',
    },
  },
  {
    slug: 'italian-durum-wheat-specialization',
    title: 'Durum wheat in Sicily, Lombardy and Emilia-Romagna',
    question:
      'Where did durum dominate cereals, and where did each hectare produce more?',
    answer:
      'Durum occupied 94.0% of Sicily’s grain cereal area in 2024. Emilia-Romagna produced 5.737 t/ha, more than twice Sicily’s 2.766 t/ha.',
    example:
      'Sicily reported close to four times the durum area of Emilia-Romagna. The higher yield in Emilia-Romagna narrowed the output gap to less than a factor of two.',
    limit:
      'Eurostat C1120 isolates durum. Grain quality, protein and semolina recovery still require lot tests. A regional harvest includes grain with different destinations.',
    journal: 'regional-specialization-in-rice-and-wheat',
    rows: [
      {
        label: 'Emilia-Romagna',
        path: '/countries/italy/regions/emilia-romagna',
        values: [
          {
            period: '2023',
            figures: [87.33, 4.759, 25.3],
            base: 345.52,
            production: 415.62,
          },
          {
            period: '2024',
            figures: [69.54, 5.737, 23.0],
            base: 302.13,
            production: 398.95,
          },
        ],
        code: 'ITH5',
        insight:
          'Emilia-Romagna’s durum yield increased by nearly one tonne per hectare in 2024. A contraction of 17,790 hectares still pushed the harvest below its 2023 total.',
        check:
          'Check grain protein and semolina extraction for the offered lots. The higher average field yield gives no information about mill acceptance.',
      },
      {
        label: 'Lombardy',
        path: '/countries/italy/regions/lombardy',
        values: [
          {
            period: '2023',
            figures: [17.28, 5.343, 5.3],
            base: 329.02,
            production: 92.32,
          },
          {
            period: '2024',
            figures: [16.31, 4.87, 5.0],
            base: 323.19,
            production: 79.43,
          },
        ],
        code: 'ITC4',
        insight:
          'Lombardy’s durum harvest fell by about 12,900 tonnes. The crop represented roughly one in twenty hectares devoted to cereals for grain in 2024.',
        check:
          'Search for suppliers by durum variety and collection site. A large total cereal harvest can include little grain suitable for a specific pasta contract.',
      },
      {
        label: 'Sicily',
        path: '/countries/italy/regions/sicily',
        values: [
          {
            period: '2023',
            figures: [282.35, 2.956, 94.0],
            base: 300.26,
            production: 834.65,
          },
          {
            period: '2024',
            figures: [277.55, 2.766, 94.0],
            base: 295.3,
            production: 767.7,
          },
        ],
        code: 'ITG1',
        insight:
          'Sicily kept a durum share near 94% in both observations. A modest loss in area and a lower yield combined to reduce the harvest by almost 67,000 tonnes.',
        check:
          'Compare grain test results from the intended harvest districts. For a milling plan, estimate accepted tonnes after grading and cleaning.',
      },
    ],
    ref: 'cropsEU',
    crop: 'Durum wheat',
    columns: ['Area (1,000 ha)', 'Yield (t/ha)', 'Area share (%)'],
    specialization: {
      basis: 'cereal area for grain including seed (C0000)',
      method:
        'Divide harvested production at EU standard humidity by crop area. Eurostat series HPRD_HUMD_EU_THS_T and AR_THS_HA use the same scale.',
    },
  },
  {
    slug: 'france-lublin-common-wheat-spelt',
    title: 'Common wheat in northern France and Lublin',
    question:
      'Where did wheat occupy the largest share of cereal area in 2024?',
    answer:
      'Hauts-de-France had the largest common wheat and spelt share at 73.0%. Normandie edged ahead on yield at 7.126 t/ha. Lublin recorded a 44.2% share.',
    example:
      'In Lublin the crop area declined by 7,530 hectares, while the cereal area fell by 25,510. The share increased because the total contracted faster.',
    limit:
      'C1110 includes spelt. The French regions use NUTS 1 totals and Lublin uses PL81 at NUTS 2. Shares describe crop mix within each boundary. Output volumes reflect different territorial scales.',
    journal: 'regional-specialization-in-rice-and-wheat',
    rows: [
      {
        label: 'Hauts-de-France',
        path: '/countries/france/regions/hauts-de-france',
        values: [
          {
            period: '2023',
            figures: [797.07, 8.776, 77.1],
            base: 1033.84,
            production: 6995.42,
          },
          {
            period: '2024',
            figures: [723.73, 7.02, 73.0],
            base: 991.12,
            production: 5080.23,
          },
        ],
        code: 'FRE',
        insight:
          'Hauts-de-France devoted nearly three quarters of its cereal area to common wheat and spelt in 2024. The smaller area and a lower yield reduced production by about 1.92 million tonnes.',
        check:
          'Ask for the share of the harvest meeting milling quality and the breakdown by grain type. The combined category cannot answer a bread wheat specification.',
      },
      {
        label: 'Normandie',
        path: '/countries/france/regions/normandie',
        values: [
          {
            period: '2023',
            figures: [442.82, 8.304, 70.2],
            base: 630.36,
            production: 3677.26,
          },
          {
            period: '2024',
            figures: [401.69, 7.126, 66.4],
            base: 605.0,
            production: 2862.47,
          },
        ],
        code: 'FRD',
        insight:
          'Normandie recorded a slightly higher wheat and spelt yield than Hauts-de-France in 2024. Its own output still fell by about 815,000 tonnes from the preceding harvest.',
        check:
          'Compare intake by collection zone and test weight class. A small regional yield advantage can coexist with a shortage of grain in the grade being sought.',
      },
      {
        label: 'Lublin',
        path: '/countries/poland/regions/lublin',
        values: [
          {
            period: '2023',
            figures: [313.48, 5.677, 43.7],
            base: 717.88,
            production: 1779.65,
          },
          {
            period: '2024',
            figures: [305.95, 5.537, 44.2],
            base: 692.37,
            production: 1693.98,
          },
        ],
        code: 'PL81',
        insight:
          'Lublin’s wheat and spelt area fell by 7,530 hectares in 2024. Its total grain cereal area fell faster, allowing the share to rise to 44.2% as production declined.',
        check:
          'Use Lubelskie code PL81 for the voivodeship. Check that the comparison district uses the same product definition and excludes durum wheat.',
      },
    ],
    ref: 'cropsEU',
    crop: 'Common wheat and spelt',
    columns: ['Area (1,000 ha)', 'Yield (t/ha)', 'Area share (%)'],
    specialization: {
      basis: 'cereal area for grain including seed (C0000)',
      method:
        'Divide harvested production at EU standard humidity by crop area. Eurostat series HPRD_HUMD_EU_THS_T and AR_THS_HA use the same scale.',
    },
  },
];
