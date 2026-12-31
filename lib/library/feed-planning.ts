import {
  feedBalance,
  type Feeding,
  type Recipe,
  type Delivery,
} from './feeding';

type GroupPlan = ReturnType<typeof feedBalance>['groups'][number];

export function mixTotals(data: Feeding, recipe: Recipe) {
  const herd = data.groups.find((g) => g.id === recipe.group)!;
  const lines = recipe.items.map(({ lot, kg }) => ({
    id: lot,
    lot,
    kg,
    group: herd.id,
  }));
  const summary = feedBalance({ ...data, groups: [herd], lines }).groups[0]!;
  const kg = lines.reduce((s, l) => s + l.kg, 0);
  return {
    ...summary,
    kg,
    dryPercent: (summary.dm / kg) * 100,
    proteinPercent:
      summary.cp === null ? null : (summary.cp / summary.dm) * 100,
  };
}

export function applyRecipe(data: Feeding, r: Recipe, id: () => string) {
  return [
    ...data.lines.filter((l) => l.group !== r.group),
    ...r.items.map((item) => ({ ...item, id: id(), group: r.group })),
  ];
}
export function receive(data: Feeding, d: Delivery, today: string, id: string) {
  if (d.day > today || !data.deliveries?.some((v) => v.id === d.id))
    throw Error('Check the delivery date and status.');
  return {
    lots: data.lots.map((l) =>
      l.id !== d.lot
        ? l
        : {
            ...l,
            moves: [
              ...l.moves,
              {
                id,
                day: today,
                kind: 'in' as const,
                quantity: d.kg,
                note: d.note,
                ...(d.quote ? { quote: d.quote } : {}),
              },
            ],
          },
    ),
    deliveries: data.deliveries.filter((v) => v.id !== d.id),
  };
}

export function margin(plan: GroupPlan, data: Feeding) {
  const { group, costs, lines, unpriced } = plan;
  const budget = data.enterprises?.find((e) => e.group === group.id);
  if (!budget) return { problem: 'Add a group budget.' } as const;
  if (!lines.length)
    return { problem: 'Allocate feed to this group first.' } as const;
  if (unpriced)
    return { problem: 'Price every allocated lot to see the margin.' } as const;
  if (costs.size !== 1 || !costs.has(budget.currency))
    return {
      problem: 'Use the same currency for all feed and output prices.',
    } as const;
  const feed = costs.get(budget.currency)! * group.heads;
  const revenue = budget.price * budget.quantity;
  const cost = budget.other + feed;
  const net = revenue - cost;
  return {
    budget,
    feed,
    revenue,
    cost,
    net,
    perHead: net / group.heads,
    breakEven: cost / budget.quantity,
    period: net * data.days,
  };
}

export function plusDays(day: string, n: number) {
  const d = new Date(day + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

// Deliveries arrive before that day's draw. Each interval ends just before
// the next delivery. Unmet demand cannot be made up by a later truck.
export function forecast(data: Feeding, today: string) {
  const end = plusDays(today, data.days - 1);
  const deliveries = [...(data.deliveries ?? [])].sort((a, b) =>
    a.day.localeCompare(b.day),
  );
  const schedule = new Map<string, Delivery[]>();
  for (const d of deliveries) {
    if (d.day < today || d.day > end) continue;
    const rows = schedule.get(d.lot) ?? [];
    rows.push(d);
    schedule.set(d.lot, rows);
  }
  const { groups, lots } = feedBalance(data);
  const stock = lots.map((row) => {
    const { available, daily, lot } = row;
    let remaining = Math.round(available * 10000),
      missing = 0,
      expected = 0,
      position = 0;
    const use = Math.round(daily * 10000);
    const gaps: { day: string; through: string; kg: number }[] = [];
    function consume(until: number) {
      const count = until - position;
      const deficit = count * use - remaining;
      if (deficit > 0) {
        gaps.push({
          day: plusDays(today, position + Math.floor(remaining / use)),
          through: plusDays(today, until - 1),
          kg: deficit / 10000,
        });
        missing += deficit;
      }
      remaining = Math.max(0, -deficit);
      position = until;
    }
    for (const d of schedule.get(lot.id) ?? []) {
      consume(Math.round((Date.parse(d.day) - Date.parse(today)) / 86400000));
      const quantity = Math.round(d.kg * 10000);
      expected += quantity;
      remaining += quantity;
    }
    consume(data.days);
    return {
      ...row,
      gaps,
      missing: missing / 10000,
      expected: expected / 10000,
      closing: remaining / 10000,
    };
  });
  const gaps = stock
    .flatMap((r) => r.gaps.map((g) => ({ ...g, lot: r.lot })))
    .sort((a, b) => a.day.localeCompare(b.day));
  return { groups, stock, gaps, deliveries, end };
}
