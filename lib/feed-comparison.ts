export interface Lot {
  dm: string;
  weight: string;
  price: string;
}

export function asDryMatter({ dm, weight, price }: Lot) {
  function read(value: string) {
    const digits = value.trim().replace(',', '.');
    if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(digits)) return null;
    const n = Number(digits);
    return Number.isFinite(n) && n <= Number.MAX_SAFE_INTEGER ? n : null;
  }
  const percent = read(dm),
    kg = read(weight),
    cost = read(price);
  const fraction = percent && percent <= 100 ? percent / 100 : null;
  const amount = kg && fraction ? kg * fraction : null;
  const rate = cost !== null && fraction ? cost / fraction : null;
  const validRate =
    rate !== null && Number.isFinite(rate) && rate <= Number.MAX_SAFE_INTEGER;
  return {
    amount,
    rate: validRate ? rate : null,
    error:
      dm && !fraction
        ? 'Use a dry matter percentage above 0 and up to 100.'
        : weight && !kg
          ? 'Enter a positive weight in kilograms.'
          : price && (cost === null || (fraction && !validRate))
            ? 'Enter a valid non-negative price.'
            : null,
  };
}
