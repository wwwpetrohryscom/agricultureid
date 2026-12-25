import type {
  AnyContent,
  CropContent,
  FertilizerContent,
} from '@/types/content';

export const fertilizerGroups = {
  'mineral-nitrogen': {
    label: 'Nitrogen',
    mark: 'N',
    tone: 'bg-[#e2f1f3] text-[#185769]',
  },
  'mineral-phosphorus': {
    label: 'Phosphorus',
    mark: 'P',
    tone: 'bg-[#fff0d4] text-[#83521c]',
  },
  'mineral-potassium': {
    label: 'Potassium',
    mark: 'K',
    tone: 'bg-[#ece9f8] text-[#564182]',
  },
  'compound-npk': {
    label: 'Compound NPK',
    mark: 'NPK',
    tone: 'bg-[#e5eef9] text-[#284f82]',
  },
  'secondary-micronutrient': {
    label: 'Secondary & micronutrients',
    mark: '+',
    tone: 'bg-[#f7e9df] text-[#814633]',
  },
  organic: {
    label: 'Organic & biological',
    mark: '',
    tone: 'bg-[#e2efde] text-[#285733]',
  },
};
export function fertilizerInfo(item: FertilizerContent) {
  const group = item.fertilizerClass
    ? fertilizerGroups[item.fertilizerClass]
    : { label: item.category, mark: '', tone: 'bg-forest-50 text-forest-900' };
  const raw = item.typicalAnalysis;
  const grade = !raw
    ? null
    : raw.startsWith('Variable')
      ? 'Variable'
      : raw.length <= 36
        ? raw
        : null;
  const fact = (label: string) =>
    item.keyFacts.find((row) => row.label === label)?.value;
  return {
    ...group,
    grade,
    nutrients: fact('Nutrients supplied'),
    form: fact('Common form'),
    kind: fact('Fertilizer type') ?? fact('Product type'),
  };
}

// These are navigation groups. The supplied category and life cycle remain
// intact on the card, including details of crops grown in several ways.
export function cropGroup(item: CropContent) {
  const category = item.category;
  if (/cereal/i.test(category)) return 'Grains & pseudocereals';
  if (/pulse|legume/i.test(category)) return 'Pulses & legumes';
  if (/nut/i.test(category)) return 'Nuts';
  if (/fruit/i.test(category)) return 'Fruit';
  if (/root|tuber/i.test(category)) return 'Roots & tubers';
  if (/oilseed/i.test(category)) return 'Oilseeds';
  if (/herb|aromatic|spice/i.test(category)) return 'Herbs & spices';
  if (/vegetable/i.test(category)) return 'Vegetables';
  if (/forage|cover/i.test(category)) return 'Forage & cover crops';
  if (/beverage/i.test(category)) return 'Beverage crops';
  if (/fibre|fiber|industrial/i.test(category))
    return 'Fibre & industrial crops';
  return 'Specialty & tree crops';
}
export function cardSearch(item: AnyContent) {
  if (item.contentType === 'crop')
    return {
      group: cropGroup(item),
      keywords: [item.botanicalFamily, item.lifecycle, item.category].join(' '),
    };
  if (item.contentType === 'fertilizer') {
    const info = fertilizerInfo(item);
    return {
      group: info.label,
      keywords: [
        info.mark,
        info.nutrients,
        info.kind,
        info.form,
        item.typicalAnalysis,
      ].join(' '),
    };
  }
  if (item.contentType === 'breed' || item.contentType === 'cultivar') {
    const breed = item.contentType === 'breed';
    const parent = breed ? item.parentLivestock : item.parentCrop;
    const group = parent.slug
      .replace(/-/g, ' ')
      .replace(/^./, (c) => c.toUpperCase());
    return {
      group,
      keywords: [
        item.originCountry,
        item.originRegion,
        ...(breed
          ? [item.species, item.breedType, ...(item.primaryUses ?? [])]
          : [
              item.cultivarType,
              item.botanicalTaxon,
              ...(item.intendedUse ?? []),
            ]),
      ].join(' '),
    };
  }
  if (item.contentType === 'soil')
    return {
      group: item.category,
      keywords: [item.texture, ...item.suitedCrops.map((s) => s.slug)].join(
        ' ',
      ),
    };
  return { group: item.category, keywords: '' };
}
export function thumbnail(slug: string, kind: string = 'crop') {
  return '/_img/' + kind + '-' + slug + '-480.webp';
}
