import { TOOL_BY_SLUG } from './tools';
import { EXAMPLES } from './worked-examples';

type FieldValues = Record<string, string>;
type Series = {
  title: string;
  scope: string;
  insight: string;
  column: string;
  outputs: [column: string, label: string, unit: string][];
  scenarios: [label: string, overrides: FieldValues][];
};

// Every scenario starts from the worked example on that same page. Resolve
// outputs by name and unit so that reordering tool results cannot swap columns.
const series = new Map<string, Series>([
  [
    'grain-moisture-shrink',
    {
      title: 'Grain drying weight loss table',
      scope:
        'Each batch finishes at 14% moisture on a wet basis. Shrink is the share of the original weight lost as water, with dry matter held constant.',
      column: 'Start moisture',
      outputs: [['Weight loss (%)', 'Mathematical moisture shrink', '%']],
      scenarios: [15, 16, 18, 20, 22, 25, 30].map((m) => [
        m + '%',
        { m0: String(m) },
      ]),
      insight:
        'For a fixed target of 14%, each extra percentage point of starting moisture adds about 1.163 percentage points of water shrink. Handling deductions vary by contract.',
    },
  ],
  [
    'water-removal-calculator',
    {
      title: 'How much water leaves a tonne of grain?',
      scope:
        'Start with 1,000 kg at 20% moisture. Compare six final moisture levels on a wet basis. All six batches retain 800 kg of dry matter.',
      column: 'Target moisture',
      outputs: [
        ['Water out (kg)', 'Water removed', 'kg'],
        ['Final mass (kg)', 'Final mass at the target', 'kg'],
      ],
      scenarios: [18, 16, 15, 14, 13, 12].map((m) => [
        m + '%',
        { m1: String(m) },
      ]),
      insight:
        'For a 10 tonne batch, multiply the water removed by ten. The values shown are rounded independently. These targets illustrate mass balance and do not specify storage conditions.',
    },
  ],
  [
    'plant-density-calculator',
    {
      title: 'Plant spacing chart for 75 cm rows',
      scope:
        'The distance between rows stays at 75 cm. Each position contains one plant, with no gaps or headlands.',
      column: 'In-row gap',
      outputs: [
        ['Plants/ha', 'Plant density', 'plants/ha'],
        ['Plants/acre', 'Per acre', 'plants/acre'],
      ],
      scenarios: [10, 15, 20, 25, 30, 40].map((cm) => [
        cm + ' cm',
        { inrow: (cm / 100).toFixed(2) },
      ]),
      insight:
        'Doubling the in-row gap from 15 to 30 cm halves the theoretical population. To estimate how much seed to buy, account separately for germination and establishment.',
    },
  ],
  [
    'irrigation-volume-calculator',
    {
      title: 'Irrigation water per hectare by depth',
      scope:
        'Compare net water on one hectare with the gross supply needed at 80% application efficiency. Each cubic metre equals 1,000 litres.',
      column: 'Net depth',
      outputs: [
        ['Net (m³)', 'Net irrigation volume', 'm³'],
        ['Gross (m³)', 'Gross volume (at 80% efficiency)', 'm³'],
      ],
      scenarios: [1, 5, 10, 15, 20, 25, 30, 50].map((d) => [
        d + ' mm',
        { depth: String(d), area: '1' },
      ]),
      insight:
        'At 80% efficiency, the gross supply is 25% above the net requirement. For 10 mm on one hectare, 125 m³ supplied delivers 100 m³ to the crop.',
    },
  ],
  [
    'irrigation-flow-time-calculator',
    {
      title: 'Pump hours for 450 cubic metres',
      scope:
        'Compare steady measured flow rates for a fixed delivery of 450 m³, before any losses between the pump and the field.',
      column: 'Flow (L/s)',
      outputs: [
        ['Delivery (m³/h)', 'Delivery rate', 'm³/h'],
        ['Hours', 'Run time', 'h'],
      ],
      scenarios: [5, 10, 15, 20, 25, 50].map((f) => [
        String(f),
        { flow: String(f) },
      ]),
      insight:
        'Two pumps that each deliver 25 L/s would need 2.5 hours if their combined measured flow stays at 50 L/s. Shared pipework can limit the combined flow.',
    },
  ],
  [
    'seed-rate-calculator',
    {
      title: 'Seed rate by thousand-seed weight',
      scope:
        'A target stand of 288 plants/m² with 90% germination and 80% establishment of germinated seeds requires 400 seeds/m². Only the weight of the seed lot varies.',
      column: '1,000 seeds (g)',
      outputs: [['Seed rate (kg/ha)', 'Seed rate', 'kg/ha']],
      scenarios: [25, 30, 35, 40, 45, 50, 55].map((g) => [
        String(g),
        { tsw: String(g) },
      ]),
      insight:
        'Raising thousand-seed weight from 35 g to 45 g adds 40 kg/ha at this seed count. Use the measured weight of the lot to convert a count into a purchase quantity.',
    },
  ],
  [
    'moisture-content-converter',
    {
      title: 'Wet-basis to dry-basis moisture conversion table',
      scope:
        'Each row describes a different sample. Both moisture columns describe the same water mass in that row. Dry matter is a percentage of total mass.',
      column: 'Wet basis',
      outputs: [
        ['Dry basis (%)', 'Moisture (dry basis)', '%'],
        ['Dry matter (%)', 'Dry matter', '%'],
      ],
      scenarios: [10, 12, 14, 15, 20, 25, 50, 60].map((m) => [
        m + '%',
        { value: String(m) },
      ]),
      insight:
        'For wet-basis moisture W in percent, dry-basis moisture is 100 × W ÷ (100 − W). At 100% wet basis no dry solids remain, so the ratio is undefined.',
    },
  ],
  [
    'production-area-yield-calculator',
    {
      title: 'Yield from 360 tonnes by harvested area',
      scope:
        'Hold production at 360 metric tonnes and vary the hectares harvested. Each row gives the implied yield for one area.',
      column: 'Area (ha)',
      outputs: [
        ['Yield (t/ha)', 'Implied yield', 't/ha'],
        ['Yield (kg/ha)', 'Implied yield', 'kg/ha'],
      ],
      scenarios: [30, 40, 45, 60, 72, 80, 90, 120].map((area) => [
        String(area),
        { area: String(area) },
      ]),
      insight:
        'Doubling harvested area from 60 ha to 120 ha with a fixed 360 t halves the yield from 6 to 3 t/ha. One tonne per hectare equals 1,000 kg/ha.',
    },
  ],
]);

export function referenceTable(slug: string) {
  const spec = series.get(slug);
  if (!spec) return;
  const tool = TOOL_BY_SLUG.get(slug);
  const example = EXAMPLES.get(slug);
  if (!tool || !example)
    throw new Error('Missing reference tool or example for ' + slug);
  const rows = spec.scenarios.map(([label, overrides]) => {
    const inputs = { ...example.inputs, ...overrides };
    const result = tool.compute(inputs);
    const values = spec.outputs.map(([, name, unit]) => {
      const match = result.outputs.find(
        (o) => o.label === name && o.unit === unit,
      );
      if (result.error || !match)
        throw new Error(
          'Invalid reference row for ' + slug + ' ' + label + ' ' + name,
        );
      return match.value;
    });
    return { label, inputs, values };
  });
  return {
    title: spec.title,
    scope: spec.scope,
    insight: spec.insight,
    columns: [spec.column, ...spec.outputs.map(([col]) => col)],
    rows,
  };
}
export type ReferenceTable = NonNullable<ReturnType<typeof referenceTable>>;
