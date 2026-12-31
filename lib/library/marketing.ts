import type { Sale, Trade } from './trade';
import { currencies, rounded } from './accounts';
import { numberIn } from './operations';

export type Quality = {
  id: string;
  lot: string;
  day: string;
  moisture: number;
  target: number | null;
  protein: number | null;
  density: number | null;
  impurities: number | null;
  lab: string;
};
export type Contract = {
  id: string;
  reference: string;
  crop: string;
  buyer: string;
  day: string;
  due: string;
  quantity: number;
  price: number;
  currency: string;
};

// Wet-basis water removal only, per the grain moisture shrink calculator.
// Keep the estimate independent of storage movements and invoices.
export function drying(
  tonnes: number,
  moisture: number,
  target: number | null,
) {
  if (
    target === null ||
    !numberIn(moisture, 100) ||
    moisture >= 100 ||
    !numberIn(target, moisture) ||
    !numberIn(tonnes, 1e8)
  )
    return null;
  const after = Math.round((tonnes * 1000 * (100 - moisture)) / (100 - target));
  return {
    after: after / 1000,
    water: (Math.round(tonnes * 1000) - after) / 1000,
  };
}
export function fulfillment(c: Contract, sales: Sale[], today: string) {
  const deliveries = sales.filter((s) => s.contract === c.id);
  const kg = deliveries.reduce(
    (sum, s) => sum + Math.round(s.quantity * 1000),
    0,
  );
  const left = (Math.round(c.quantity * 1000) - kg) / 1000;
  const late = deliveries.some((s) => s.day > c.due);
  return {
    deliveries,
    delivered: kg / 1000,
    left,
    late,
    status:
      left === 0
        ? late
          ? 'Completed late'
          : 'Delivered'
        : c.due < today
          ? 'Overdue'
          : kg
            ? 'Part delivered'
            : 'Open',
    value: rounded(c.quantity * c.price, c.currency),
  };
}

export function readMarketing(
  input: Trade,
  trade: Trade,
  date: (s: string) => boolean,
  unique: (id: string) => void,
) {
  const lots = new Map(trade.lots.map((l) => [l.id, l]));
  if (input.quality !== undefined) {
    if (!Array.isArray(input.quality)) throw Error('Invalid quality records.');
    const rows = input.quality.map(
      ({
        id,
        lot,
        day,
        moisture,
        target,
        protein,
        density,
        impurities,
        lab,
      }) => {
        unique(id);
        const source = lots.get(lot);
        if (!source || !date(day) || day < source.day)
          throw Error(
            'Keep each quality test linked to a lot on or after harvest. Remove its tests before removing the lot.',
          );
        if (
          !numberIn(moisture, 100) ||
          moisture >= 100 ||
          (target !== null && !numberIn(target, moisture))
        )
          throw Error(
            'Use moisture below 100% and a drying target from zero up to the sample moisture.',
          );
        if (
          (density !== null && !numberIn(density, 200, 0.001)) ||
          [protein, impurities].some((v) => v !== null && !numberIn(v, 100)) ||
          typeof lab !== 'string' ||
          lab.length > 80
        )
          throw Error(
            'Check protein and impurities (0–100%), test weight (above 0 to 200 kg/hL) and sample label.',
          );
        return {
          id,
          lot,
          day,
          moisture,
          target,
          protein,
          density,
          impurities,
          lab,
        };
      },
    );
    if (rows.length) trade.quality = rows;
  }
  const refs = new Set<string>();
  const contracts = new Map<string, Contract>();
  if (input.contracts !== undefined) {
    if (!Array.isArray(input.contracts)) throw Error('Invalid contracts.');
    const labels = (s: string) =>
      typeof s === 'string' && s.trim().length > 0 && s.length <= 80;
    for (const {
      id,
      reference,
      crop,
      buyer,
      day,
      due,
      quantity,
      price,
      currency,
    } of input.contracts) {
      unique(id);
      if (
        !labels(reference) ||
        !labels(buyer) ||
        typeof crop !== 'string' ||
        !/^[a-z0-9-]{1,125}$/.test(crop) ||
        !date(day) ||
        !date(due) ||
        due < day
      )
        throw Error(
          'Choose a crop, reference, buyer and delivery deadline on or after signing.',
        );
      const ref = reference.trim().toLowerCase();
      if (refs.has(ref)) throw Error('Use a unique contract reference.');
      refs.add(ref);
      if (
        !numberIn(quantity, 1e8, 0.001) ||
        Math.round(quantity * 1000) / 1000 !== quantity ||
        !numberIn(price) ||
        !currencies.includes(currency) ||
        rounded(price * quantity, currency) <= 0
      )
        throw Error(
          'Enter positive tonnes (up to three decimals) and a positive price per tonne.',
        );
      contracts.set(id, {
        id,
        reference,
        crop,
        buyer,
        day,
        due,
        quantity,
        price,
        currency,
      });
    }
    if (contracts.size) trade.contracts = [...contracts.values()];
  }
  const remaining = new Map(
    [...contracts].map(([id, c]) => [id, Math.round(c.quantity * 1000)]),
  );
  for (const s of trade.sales) {
    if (s.contract === undefined) continue;
    const c = contracts.get(s.contract);
    if (!c)
      throw Error(
        'Unlink the deliveries in Crop Sales before removing their contract.',
      );
    if (
      s.day < c.day ||
      s.buyer !== c.buyer ||
      s.price !== c.price ||
      s.currency !== c.currency ||
      lots.get(s.lot)?.crop !== c.crop
    )
      throw Error(
        'Match the crop, buyer, price and currency. Delivery cannot precede signing.',
      );
    const left = remaining.get(c.id)! - Math.round(s.quantity * 1000);
    if (left < 0) throw Error('Delivered tonnes exceed the contract quantity.');
    remaining.set(c.id, left);
  }
}
