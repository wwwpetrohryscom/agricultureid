// Cost per kg on the label basis. P₂O₅ and K₂O are intentionally kept in
// their commercial reporting units. A blend's whole price is used each time.
export const bases = [
  'N',
  'P₂O₅',
  'K₂O',
  'S',
  'Ca',
  'Mg',
  'B',
  'Cu',
  'Mn',
  'Zn',
  'Fe',
] as const;
export type Basis = (typeof bases)[number];
export function labelPercent(
  analysis: string | null | undefined,
  nutrient: Basis,
) {
  if (!analysis || /variable|typically|\bto\b/i.test(analysis)) return '';
  const triple = analysis.match(
    /^~?(\d+(?:\.\d+)?)-(\d+(?:\.\d+)?)-(\d+(?:\.\d+)?)(?=$|[\s,-])/,
  );
  const slot = bases.indexOf(nutrient);
  if (slot >= 0 && slot < 3) return triple?.[slot + 1] ?? '';
  const extras = analysis.matchAll(
    /(?:^|[\s(~+,-])(\d+(?:\.\d+)?)\s*%?\s*(Ca|Mg|S|Cu|Mn|Zn|B|Fe)\b/g,
  );
  for (const match of extras) if (match[2] === nutrient) return match[1]!;
  return '';
}
export function decimal(value: string) {
  const number = value.trim().replace(',', '.');
  if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(number)) return null;
  const v = Number(number);
  return Number.isFinite(v) ? v : null;
}
export function costFor(price: string, mass: string, grade: string) {
  const cost = decimal(price),
    kg = decimal(mass),
    share = decimal(grade);
  if (!grade.trim()) return { hint: 'Enter the percentage on the label.' };
  if (share === null || share > 100)
    return { hint: 'Use a percentage from 0 to 100.' };
  if (share === 0) return { hint: 'No declared amount on this basis.' };
  if (!mass.trim()) return { hint: 'Enter the weight in kg.' };
  if (kg === null || kg <= 0)
    return { hint: 'Weight must be greater than zero.' };
  const nutrientKg = (kg * share) / 100;
  if (!price.trim())
    return { hint: 'Enter the price for this weight.', nutrientKg };
  if (cost === null) return { hint: 'Use a price of zero or more.' };
  const unit = cost / nutrientKg;
  if (
    !Number.isFinite(unit) ||
    !Number.isFinite(nutrientKg) ||
    nutrientKg === 0
  )
    return { hint: 'Check the weight and price.' };
  return { unit, nutrientKg };
}
