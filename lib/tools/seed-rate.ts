// Shared by the calculator registry and local seed budgets.
export function seedsPerSquareMetre(
  plants: number,
  germ: number,
  estab: number,
) {
  const g = germ / 100,
    e = estab / 100;
  if (g <= 0 || e <= 0)
    throw new Error('Germination and establishment must be > 0');
  return plants / (g * e);
}
export const seedKgPerHectare = (seeds: number, tsw: number) =>
  (seeds * tsw) / 100;
