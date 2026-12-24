// FAO crop activity export and country directories, checked 24 December 2026.
// A lookup by geographical name is a diagnostic only. Never change record keys or fill dates here.
const locations = {
  CM004: {
    code: 'CM',
    number: '004',
    api: 'Plateau South Cameroon',
    french: 'Plateau du Sud Cameroun',
    lookup: '005',
    name: 'Coastal lowlands',
    source: 'Coastal lands',
  },
  CM005: {
    code: 'CM',
    number: '005',
    api: 'Coastal lowlands',
    french: 'Basses terres côtières',
    lookup: '003',
    name: 'High West plateaux',
    source: 'Western highlands',
  },
  CM003: {
    code: 'CM',
    number: '003',
    api: 'High West plateaux',
    french: "Hauts plateaux de l'Ouest",
    lookup: '004',
    name: 'Plateau South Cameroon',
    source: 'Southern Cameroonian tray',
  },
  RW005: {
    code: 'RW',
    number: '005',
    api: 'Central Plateau',
    french: 'Plateau central',
    lookup: '004',
    name: 'Congo-Nile Watershed Divide & Buberuka highlands',
    source: 'Congo-Nile Watershed Divide & Buberuka highlands',
  },
  RW004: {
    code: 'RW',
    number: '004',
    api: 'Congo-Nile Watershed Divide & Buberuka highlands',
    french: 'Ligne de partage des eaux Congo-Nil et hauts plateaux de Buberuka',
    lookup: '003',
    name: 'Birunga',
    source: 'Birunga',
  },
  RW003: {
    code: 'RW',
    number: '003',
    api: 'Birunga',
    french: 'Birunga',
    lookup: '002',
    name: 'Impara & Kivu lake borders',
    source: 'Impara & Kivu lake borders',
  },
  RW006: {
    code: 'RW',
    number: '006',
    api: 'Eastern Plateau & Eastern Savanna',
    french: 'Plateau oriental et savane orientale',
    lookup: '005',
    name: 'Central Plateau',
    source: 'Central Plateau',
  },
  ST004: {
    code: 'ST',
    number: '004',
    api: 'Zone IV - West Netherlands',
    french: 'Zone IV - West-Bas',
    lookup: '004',
    name: 'Zone IV - West Netherlands',
    source: 'Zone IV - West-Bas',
  },
  ZM001: {
    code: 'ZM',
    number: '001',
    api: 'Region I',
    french: 'Région i',
    lookup: '004',
    name: 'Region III',
    source: 'Region III',
  },
  ZM003: {
    code: 'ZM',
    number: '003',
    api: 'Region IIb',
    french: 'Région IIB',
    lookup: '001',
    name: 'Region I',
    source: 'Region I',
  },
  ZM002: {
    code: 'ZM',
    number: '002',
    api: 'Region IIa',
    french: 'Région IIa',
    lookup: '003',
    name: 'Region IIb',
    source: 'Region IIb',
  },
  ZM004: {
    code: 'ZM',
    number: '004',
    api: 'Region III',
    french: 'Région III',
    lookup: '002',
    name: 'Region IIa',
    source: 'Region IIa',
  },
} as const;
const checks = new Map<
  string,
  { key: keyof typeof locations; paired?: string }
>([
  ['fao-ginger-cmr-cmr004-2', { key: 'CM004' }],
  ['fao-ginger-cmr-cmr005-2', { key: 'CM005' }],
  ['fao-pepper-chili-cmr-cmr003-2', { key: 'CM003' }],
  ['fao-rice-cmr-cmr004-2', { key: 'CM004' }],
  ['fao-turnip-cmr-cmr003-2', { key: 'CM003' }],
  ['fao-watermelon-cmr-cmr003-2', { key: 'CM003' }],
  ['fao-beet-sugar-rwa-rwa005-2', { key: 'RW005' }],
  ['fao-corn-rwa-rwa004-3', { key: 'RW004' }],
  ['fao-corn-rwa-rwa005-2', { key: 'RW005' }],
  ['fao-potato-rwa-rwa003-2', { key: 'RW003' }],
  ['fao-potato-rwa-rwa004-3', { key: 'RW004' }],
  ['fao-rice-rwa-rwa006-2', { key: 'RW006' }],
  ['fao-sorghum-rwa-rwa006-2', { key: 'RW006' }],
  ['fao-corn-sweet-stp-stp004-2', { key: 'ST004', paired: 'Sep 15 - Aug 01' }],
  ['fao-cashew-zmb-zmb001', { key: 'ZM001' }],
  ['fao-cashew-zmb-zmb003', { key: 'ZM003' }],
  ['fao-cucumber-zmb-zmb002-2', { key: 'ZM002' }],
  ['fao-cucumber-zmb-zmb004-2', { key: 'ZM004', paired: 'Jun 01 - Oct 10' }],
  ['fao-mango-zmb-zmb001', { key: 'ZM001' }],
  ['fao-mango-zmb-zmb002', { key: 'ZM002' }],
  ['fao-mango-zmb-zmb003', { key: 'ZM003' }],
  ['fao-mango-zmb-zmb004', { key: 'ZM004' }],
]);
export function zoneReview(id: string) {
  const row = checks.get(id);
  if (!row) return;
  const l = locations[row.key];
  const directory =
    'https://api-cropcalendar.apps.fao.org/api/v1/countries/' +
    l.code +
    '/aez?language=';
  const translated = l.lookup === l.number;
  return {
    ...l,
    translated,
    english: directory + 'en',
    local: directory + 'fr',
    finding: translated
      ? 'The French directory confirms West-Bas in Lemba district. The September 15 to August 1 planting interval for sweetcorn extends outside the February 15 to August 1 activity window. Planting remains open.'
      : row.paired
        ? 'Both lookups yield June 1 to October 10 for this cucumber harvest. The same period occurs in different regions, so its dates cannot establish which area the activity code identifies.'
        : 'The lookup by place returned no complete paired period for this crop and known season. Dates remain open.',
  };
}
