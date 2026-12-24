// Context only. No dates from these documents are substituted into the calendar.
export const nationalSources = {
  bo5: {
    label:
      'Bolivia · Ministry of Productive Development, wheat sector analysis',
    url: 'https://siip.produccion.gob.bo/noticias/files/2024-f0723-LIBRO-complejo-productivo-TRIGO-.pdf',
  },
  chl: {
    label: 'Chile · INIA, Supernova-INIA oats',
    url: 'https://www.inia.cl/wp-content/uploads/2024/08/NVV16_Cereales_Avena-Supernova-INIA.pdf',
  },
  cam: {
    label: 'Cameroon · MINADER, Calendrier agricole 2022',
    url: 'https://www.minader.cm/wp-content/uploads/2022/03/Calendrier_Agricole_FR_2022-1.pdf',
  },
  al4: {
    label: 'Algeria · University of Biskra, protected cropping study, Table 16',
    url: 'https://archives.univ-biskra.dz/bitstream/123456789/25206/1/Usages%20des%20produits%20phytosanitaires%20dans%20les%20cultures%20sous%20serres%20des%20Ziban%20%28Alg%C3%A9rie%29%20et%20%C3%A9valuation%20des%20cons%C3%A9quences%20environnementales%20possibles.pdf',
  },
  jor2: {
    label:
      'Jordan · Department of Statistics, Agricultural Statistics 2019, Table 5.1.6',
    url: 'https://dosweb.dos.gov.jo/DataBank/Agri/Agr_2019.pdf',
  },
  my4: {
    label: 'Myanmar · Global New Light of Myanmar, Pwintbyu field report',
    url: 'https://www.gnlm.com.mm/butter-bean-prices-rise-almost-three-times-in-pwintbyu-township/',
  },
  moz: {
    label: 'Mozambique · IIAM, Eyope cultivar sheet',
    url: 'https://www.agricultura.gov.mz/wp-content/uploads/2020/09/Variedade-EYOPE-min.pdf',
  },
  mau: {
    label: 'Mauritius · FAREI, Guide agricole, Arouille',
    url: 'https://www.farei.mu/apmis/guide/crops/arouille.html',
  },
  npl: {
    label: 'Nepal · Ministry of Education, Horticulture Crop Production',
    url: 'https://giwmscdnone.gov.np/media/pdf_upload/Compress-Combine-7.%20Grade%2010%20Horticulture%20Crop%20Production_hjwyrk0.pdf',
  },
  npl2: {
    label: 'Nepal · Government crop calendar, row 28',
    url: 'https://giwmscdnone.gov.np/media/app/public/75/posts/1685945574_13.pdf',
  },
  nep3: {
    label:
      'Nepal · National Agriculture Genetic Resources Centre, 2017 proceedings',
    url: 'https://giwmscdnone.gov.np/media/app/public/75/posts/1685029690_48.pdf',
  },
  p3: {
    label: 'DPR Korea · National Biodiversity Strategy, 1998',
    url: 'https://faolex.fao.org/docs/pdf/prk224164.pdf',
  },
  rwa2: {
    label: 'Rwanda · Ministry of Agriculture, Irrigation Master Plan',
    url: 'https://www.minagri.gov.rw/fileadmin/user_upload/Minagri/Publications/Policies_and_strategies/Rwanda_Irrigation_Master_Plan.pdf',
  },
  st3: {
    label: 'São Tomé and Príncipe · Agricultural policy framework (CPADR)',
    url: 'https://www.fao.org/fileadmin/templates/cplpunccd/Biblioteca/bib_STP_/Microsoft_Word_-_Cap_1-6.pdf',
  },
  tim4: {
    label: 'Timor-Leste · Seeds of Life, sweet potato survey, Tables 44–45',
    url: 'https://seedsoflifetimor.org/wp-content/uploads/2013/10/SOSEK-commodity-report-FINAL-October-07.pdf',
  },
  tun: {
    label: 'Tunisia · APIA, protected vegetables',
    url: 'https://www.apia.com.tn/medias/files/abri.pdf',
  },
  za5: {
    label:
      'Zambia · Central Statistical Office, environment statistics, Table 2.4',
    url: 'https://www.zamstats.gov.zm/wp-content/uploads/2023/12/Compedium-of-Environment-Statistics-FDES-2013.pdf',
  },
} as const;
export const nationalReviews = new Map<
  string,
  { source: keyof typeof nationalSources; page: number; note: string }
>([
  [
    'fao-wheat-bread-bol-bol003-2',
    {
      source: 'bo5',
      page: 33,
      note: 'The May–July account of winter cultivation in Santa Cruz gives context for the May sowing dates. It supplies no harvest endpoints for the second bread wheat season in BOL003.',
    },
  ],
  [
    'fao-oats-chl-chl004-3',
    {
      source: 'chl',
      page: 2,
      note: 'The May–August sowing recommendations vary by area and irrigation. Neither this cultivar nor its water regime can be established from the December–February harvest.',
    },
  ],
  [
    'fao-ginger-cmr-cmr004-2',
    {
      source: 'cam',
      page: 48,
      note: 'The ministry separates growing areas and reports ten-day intervals. The API calls this zone “Plateau South Cameroon”. A full year of ginger harvesting in the API cannot be assigned to this coastal September planting.',
    },
  ],
  [
    'fao-ginger-cmr-cmr005-2',
    {
      source: 'cam',
      page: 37,
      note: 'The ministry separates growing areas and reports ten-day intervals. The API calls this zone “Coastal lowlands”. The year-round ginger record cannot establish a highland harvest for the September planting.',
    },
  ],
  [
    'fao-pepper-chili-cmr-cmr003-2',
    {
      source: 'cam',
      page: 35,
      note: 'The ministry separates growing areas and reports ten-day intervals. The API calls this zone “High West plateaux”. The June–December picking period belongs to an uncertain geography.',
    },
  ],
  [
    'fao-rice-cmr-cmr004-2',
    {
      source: 'cam',
      page: 48,
      note: 'The ministry separates growing areas and reports ten-day intervals. The API calls this zone “Plateau South Cameroon”. The proposed May–June sowing window cannot be tied to the coastal rice harvest.',
    },
  ],
  [
    'fao-turnip-cmr-cmr003-2',
    {
      source: 'cam',
      page: 3,
      note: 'The ministry separates growing areas and reports ten-day intervals. The API calls this zone “High West plateaux”. No harvest window could be paired with the first half of September.',
    },
  ],
  [
    'fao-watermelon-cmr-cmr003-2',
    {
      source: 'cam',
      page: 36,
      note: 'The ministry separates growing areas and reports ten-day intervals. The API calls this zone “High West plateaux”. The April–July planting dates cannot be paired with the November–December harvest in this zone.',
    },
  ],
  [
    'fao-eggplant-dza-dza001-2',
    {
      source: 'al4',
      page: 142,
      note: 'The Biskra greenhouse survey describes sowing and transplanting. It cannot establish when coastal eggplant harvest starts or ends.',
    },
  ],
  [
    'fao-melon-jor-jor003',
    {
      source: 'jor2',
      page: 46,
      note: 'The table gives area and output by winter and summer crop. Sweet melon totals cannot locate the end of the spring harvest in the Southern Valley.',
    },
  ],
  [
    'fao-onion-jor-jor002-2',
    {
      source: 'jor2',
      page: 46,
      note: 'The table gives area and output by winter and summer crop. Dry and green onions are separate categories. Neither identifies a sowing period for this December–February harvest.',
    },
  ],
  [
    'fao-onion-jor-jor005-2',
    {
      source: 'jor2',
      page: 46,
      note: 'The table gives area and output by winter and summer crop. The national figures cannot establish whether the October–March planting range belongs to this highland season.',
    },
  ],
  [
    'fao-pumpkin-jor-jor002-2',
    {
      source: 'jor2',
      page: 46,
      note: 'The table gives area and output by winter and summer crop. Squash totals cannot distinguish the two possible pumpkin closing dates of March 30 and May 30.',
    },
  ],
  [
    'fao-tomato-jor-jor002-2',
    {
      source: 'jor2',
      page: 46,
      note: 'The table gives area and output by winter and summer crop. A tomato crop classified by season cannot yield picking dates for the August–January planting window.',
    },
  ],
  [
    'fao-watermelon-jor-jor003',
    {
      source: 'jor2',
      page: 46,
      note: 'The table gives area and output by winter and summer crop. Watermelon totals do not identify the harvest following this March–April planting.',
    },
  ],
  [
    'fao-bean-lima-mmr-mmr002-2',
    {
      source: 'my4',
      page: 0,
      note: 'The report places local winter butter bean picking before summer sesame. A township observation cannot pin down sowing for the Central Dry Zone harvest of Sep 01 - Oct 31.',
    },
  ],
  [
    'fao-bean-lima-mmr-mmr002-3',
    {
      source: 'my4',
      page: 0,
      note: 'The report places local winter butter bean picking before summer sesame. A township observation cannot pin down sowing for the Central Dry Zone harvest of Nov 01 - Jan 31.',
    },
  ],
  [
    'fao-cassava-moz-moz0r1',
    {
      source: 'moz',
      page: 2,
      note: 'Eyope matures about twelve months after sprouting. The variety and sprouting dates are unconfirmed in R1 (MOZ0R1). Adding a year to planting would give an unsupported harvest.',
    },
  ],
  [
    'fao-cassava-moz-moz0r2',
    {
      source: 'moz',
      page: 2,
      note: 'Eyope matures about twelve months after sprouting. The variety and sprouting dates are unconfirmed in R2 (MOZ0R2). Adding a year to planting would give an unsupported harvest.',
    },
  ],
  [
    'fao-taro-mus-mus002-2',
    {
      source: 'mau',
      page: 0,
      note: 'The guide describes September–December planting in humid areas, then 6–7 months for carri and 8–9 for violette. Without a type for Inlands (MUS002), neither the February nor the April harvest start is confirmed.',
    },
  ],
  [
    'fao-taro-mus-mus003-2',
    {
      source: 'mau',
      page: 0,
      note: 'The guide describes September–December planting in humid areas, then 6–7 months for carri and 8–9 for violette. Without a type for Central Plateau (Interior inlands) (MUS003), neither the February nor the April harvest start is confirmed.',
    },
  ],
  [
    'fao-cabbage-common-npl-npl002-2',
    {
      source: 'npl',
      page: 151,
      note: 'Maturity depends on cultivar, including Copenhagen Market in the hills. This September–November planting has no cultivar to tie it to a picking interval.',
    },
  ],
  [
    'fao-cauliflower-npl-npl001-2',
    {
      source: 'npl',
      page: 141,
      note: 'Early nursery sowing in August–September and mid-season sowing in October–November precede transplanting by several weeks. The September Terai record cannot be assigned a December 15 opening.',
    },
  ],
  [
    'fao-cauliflower-npl-npl001-3',
    {
      source: 'npl',
      page: 141,
      note: 'Early nursery sowing in August–September and mid-season sowing in October–November precede transplanting by several weeks. The October Terai record gives no support for a January–December harvest.',
    },
  ],
  [
    'fao-cauliflower-npl-npl002-3',
    {
      source: 'npl',
      page: 141,
      note: 'Early nursery sowing in August–September and mid-season sowing in October–November precede transplanting by several weeks. These nursery dates do not identify planting for the third hill season.',
    },
  ],
  [
    'fao-fenugreek-npl-npl002-3',
    {
      source: 'npl2',
      page: 1,
      note: 'Fenugreek is tabulated by month. It does not pair exact sowing dates with the October 1–March 15 harvest in the hills.',
    },
  ],
  [
    'fao-flax-npl-npl001-2',
    {
      source: 'nep3',
      page: 250,
      note: 'Linseed is described as a winter oilseed. The use and season alone cannot establish the flax harvest dates in the Terai.',
    },
  ],
  [
    'fao-chilli-dry-prk-prk001-2',
    {
      source: 'p3',
      page: 17,
      note: 'The pepper category does not distinguish a July 1 from an August 10 opening for dried chilli in Western lowlands (PRK001). A common September close leaves the start unresolved.',
    },
  ],
  [
    'fao-chilli-dry-prk-prk003-2',
    {
      source: 'p3',
      page: 17,
      note: 'The pepper category does not distinguish a July 1 from an August 10 opening for dried chilli in Eastern coastal (PRK003). A common September close leaves the start unresolved.',
    },
  ],
  [
    'fao-beet-sugar-rwa-rwa005-2',
    {
      source: 'rwa2',
      page: 44,
      note: 'The national plan distinguishes the growing areas. The API uses “Central Plateau” for the same number. Matching by place name also failed to confirm a planting period paired with May 01 - Jul 31.',
    },
  ],
  [
    'fao-corn-rwa-rwa004-3',
    {
      source: 'rwa2',
      page: 44,
      note: 'The national plan distinguishes the growing areas. The API uses “Congo-Nile Watershed Divide & Buberuka highlands” for the same number. Matching by place name also failed to confirm a harvest period paired with Sep 15 - Oct 15.',
    },
  ],
  [
    'fao-corn-rwa-rwa005-2',
    {
      source: 'rwa2',
      page: 44,
      note: 'The national plan distinguishes the growing areas. The API uses “Central Plateau” for the same number. Matching by place name also failed to confirm a planting period paired with Jun 01 - Jul 15.',
    },
  ],
  [
    'fao-potato-rwa-rwa003-2',
    {
      source: 'rwa2',
      page: 44,
      note: 'The national plan distinguishes the growing areas. The API uses “Birunga” for the same number. Matching by place name also failed to confirm a planting period paired with Jun 15 - Aug 31.',
    },
  ],
  [
    'fao-potato-rwa-rwa004-3',
    {
      source: 'rwa2',
      page: 44,
      note: 'The national plan distinguishes the growing areas. The API uses “Congo-Nile Watershed Divide & Buberuka highlands” for the same number. Matching by place name also failed to confirm a planting period paired with Oct 15 - Dec 15.',
    },
  ],
  [
    'fao-rice-rwa-rwa006-2',
    {
      source: 'rwa2',
      page: 44,
      note: 'The national plan distinguishes the growing areas. The API uses “Eastern Plateau & Eastern Savanna” for the same number. Matching by place name also failed to confirm a harvest period paired with Sep 01 - Oct 31.',
    },
  ],
  [
    'fao-sorghum-rwa-rwa006-2',
    {
      source: 'rwa2',
      page: 44,
      note: 'The national plan distinguishes the growing areas. The API uses “Eastern Plateau & Eastern Savanna” for the same number. Matching by place name also failed to confirm a harvest period paired with Dec 02 - Jan 31.',
    },
  ],
  [
    'fao-carrot-stp-stp002-2',
    {
      source: 'st3',
      page: 50,
      note: 'The carrot production context cannot explain a planting range running from February 15 back to February 1 for a single May 1 harvest.',
    },
  ],
  [
    'fao-corn-sweet-stp-stp004-2',
    {
      source: 'st3',
      page: 50,
      note: 'General maize information cannot confirm the sweetcorn planting dates. The French FAO zone directory identifies West-Bas, but the activity export and season table disagree on the planting interval.',
    },
  ],
  [
    'fao-sweet-potato-tls-tls001-2',
    {
      source: 'tim4',
      page: 69,
      note: 'The survey gives planting and harvest months by village and season. Neither those months nor village elevation identify exact harvest boundaries for the Nov 30 - Dec 30 planting in North Coast Lowland (TLS001).',
    },
  ],
  [
    'fao-sweet-potato-tls-tls004-2',
    {
      source: 'tim4',
      page: 69,
      note: 'The survey gives planting and harvest months by village and season. Neither those months nor village elevation identify exact harvest boundaries for the Oct 30 - Nov 30 planting in Southern Upland (TLS004).',
    },
  ],
  [
    'fao-sweet-potato-tls-tls005-2',
    {
      source: 'tim4',
      page: 69,
      note: 'The survey gives planting and harvest months by village and season. Neither those months nor village elevation identify exact harvest boundaries for the Nov 20 - Dec 30 planting in Southern Slopes (TLS005).',
    },
  ],
  [
    'fao-eggplant-tun-tun004-3',
    {
      source: 'tun',
      page: 3,
      note: 'The guide covers six to ten months of protected production. The growing system in Cap Bon is unspecified. An August–January planting range alone cannot establish the eggplant harvest.',
    },
  ],
  [
    'fao-pepper-chili-tun-tun004-2',
    {
      source: 'tun',
      page: 3,
      note: 'The guide covers six to ten months of protected production. The growing system in Cap Bon is unspecified. A January 15 or March 15 pepper opening cannot be selected from that duration.',
    },
  ],
  [
    'fao-watermelon-tun-tun004-2',
    {
      source: 'tun',
      page: 3,
      note: 'The guide covers six to ten months of protected production. The growing system in Cap Bon is unspecified. Both April 15 and May 1 are possible opening dates in the session data.',
    },
  ],
  [
    'fao-cashew-zmb-zmb001',
    {
      source: 'za5',
      page: 29,
      note: 'The rainfall table distinguishes I, IIa, IIb and III. The API gives Region I for this code. The Oct 01 - Dec 31 fruit harvest cannot establish when trees were planted.',
    },
  ],
  [
    'fao-cashew-zmb-zmb003',
    {
      source: 'za5',
      page: 29,
      note: 'The rainfall table distinguishes I, IIa, IIb and III. The API gives Region IIb for this code. The Oct 01 - Dec 31 fruit harvest cannot establish when trees were planted.',
    },
  ],
  [
    'fao-cucumber-zmb-zmb002-2',
    {
      source: 'za5',
      page: 29,
      note: 'The rainfall table distinguishes I, IIa, IIb and III. The API gives Region IIa for this code. Matching June 1–October 10 dates elsewhere do not resolve the zone of this cucumber season.',
    },
  ],
  [
    'fao-cucumber-zmb-zmb004-2',
    {
      source: 'za5',
      page: 29,
      note: 'The rainfall table distinguishes I, IIa, IIb and III. The API gives Region III for this code. Matching June 1–October 10 dates elsewhere do not resolve the zone of this cucumber season.',
    },
  ],
  [
    'fao-mango-zmb-zmb001',
    {
      source: 'za5',
      page: 29,
      note: 'The rainfall table distinguishes I, IIa, IIb and III. The API gives Region I for this code. The Oct 01 - Dec 31 fruit harvest cannot establish when trees were planted.',
    },
  ],
  [
    'fao-mango-zmb-zmb002',
    {
      source: 'za5',
      page: 29,
      note: 'The rainfall table distinguishes I, IIa, IIb and III. The API gives Region IIa for this code. The Dec 01 - Mar 15 fruit harvest cannot establish when trees were planted.',
    },
  ],
  [
    'fao-mango-zmb-zmb003',
    {
      source: 'za5',
      page: 29,
      note: 'The rainfall table distinguishes I, IIa, IIb and III. The API gives Region IIb for this code. The Oct 01 - Dec 31 fruit harvest cannot establish when trees were planted.',
    },
  ],
  [
    'fao-mango-zmb-zmb004',
    {
      source: 'za5',
      page: 29,
      note: 'The rainfall table distinguishes I, IIa, IIb and III. The API gives Region III for this code. The Dec 01 - Mar 15 fruit harvest cannot establish when trees were planted.',
    },
  ],
]);
export function nationalEvidence(id: string) {
  const entry = nationalReviews.get(id);
  if (!entry) return;
  const { label, url } = nationalSources[entry.source];
  return {
    label,
    href: url + (entry.page ? '#page=' + entry.page : ''),
    note: entry.note,
  };
}
