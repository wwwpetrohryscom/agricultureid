import { serializeToolParams } from './query-params';
import { EXAMPLES } from './worked-examples';

type FieldCheck = {
  question: string;
  answer: string;
  steps: [string, string][];
  takeaway: string;
  reference: string;
  action: string;
  target?: string;
  inputs: Record<string, string>;
};

// The follow-up links contain only fixed example values. Never carry the
// reader's values across tools or apply the example to the current form.
export const FIELD_CHECKS = new Map<string, FieldCheck>([
  [
    'irrigation-volume-calculator',
    {
      question: 'How long would a 25 L/s pump need for those two hectares?',
      answer:
        'Allow about 6 hours 57 minutes to deliver 625 m³ at a steady 25 L/s, assuming the pump feeds the field directly.',
      steps: [
        [
          'Pump output',
          '25 L/s × 3,600 seconds = 90,000 litres per hour, or 90 m³/h.',
        ],
        [
          'Time at full flow',
          '625 m³ ÷ 90 m³/h = 6.944 hours. Multiply the fractional hour by 60 to get the minutes.',
        ],
        [
          'Net depth check',
          '625 m³ × 0.80 = 500 m³, which gives 25 mm across 2 ha.',
        ],
      ],
      takeaway:
        'Stopping after pumping 500 m³ would leave 400 m³ available at 80% efficiency, equivalent to only 20 mm. Include any separate conveyance losses if the pump is upstream of the field inlet.',
      reference: 'fao-pump-flow',
      action: 'Check 625 m³ at 25 L/s',
      inputs: { solve: 'time', flow: '25', volume: '625' },
    },
  ],
  [
    'grain-moisture-shrink',
    {
      question:
        'Why does a six-point moisture drop cost more than 6% of the weight?',
      answer:
        'As the grain dries, the total mass used to calculate moisture falls too. Removing just 60 kg from a tonne at 20% moisture would leave the grain at 14.89% moisture.',
      steps: [
        ['Starting water', '1,000 kg × 20% = 200 kg of water.'],
        [
          'After losing 60 kg',
          '140 kg of water remains in 940 kg of grain. Dividing 140 by 940 gives 14.89% on a wet basis.',
        ],
        [
          'At the 14% target',
          'The 800 kg of dry matter accounts for 86% of the batch. The batch weighs 930.23 kg, a loss of 69.77 kg.',
        ],
      ],
      takeaway:
        'For the same moisture change in a 10 tonne load, water loss is about 697.7 kg. Scale from the unrounded fraction of 6 ÷ 86.',
      reference: 'fao-grain-drying',
      action: 'Check a 10 tonne load in kilograms',
      inputs: {
        unit: 'kg',
        basis: 'wet-basis',
        mass: '10000',
        m0: '20',
        m1: '14',
      },
    },
  ],
  [
    'water-removal-calculator',
    {
      question: 'How much water is still in the grain after drying?',
      answer:
        'About 130.23 kg of water remains in the 930.23 kg batch. The dry matter weighs 800 kg before and after drying.',
      steps: [
        [
          'Before drying',
          '800 kg dry matter + 200 kg water = 1,000 kg of grain.',
        ],
        [
          'After drying',
          '800 kg dry matter + 130.23 kg water = 930.23 kg of grain.',
        ],
        [
          'Water balance',
          '200 kg − 130.23 kg = 69.77 kg removed. The same loss is 6.977% of the starting batch.',
        ],
      ],
      takeaway:
        'To check the final moisture, divide 130.23 by 930.23. The result is about 14%. Using the original 1,000 kg as the denominator would give 13.02%, a share of the starting load.',
      reference: 'fao-grain-drying',
      action: 'Check the percentage lost from 20% to 14%',
      inputs: { basis: 'wet-basis', m0: '20', m1: '14' },
    },
  ],
  [
    'plant-density-calculator',
    {
      question: 'What if you count 45 plants in 10 metres of row?',
      answer:
        'With 75 cm rows, an average of 45 live plants per 10 metres gives an estimated 60,000 plants per hectare, or 24,281 per acre.',
      steps: [
        ['Sample area', '10 m of row × 0.75 m row width = 7.5 m².'],
        [
          'Stand count',
          '45 ÷ 7.5 = 6 plants/m². Multiply by 10,000 for a hectare or 4,046.8564224 for an acre.',
        ],
        [
          'Compare with spacing',
          'At 20 cm per position, 10 m of row represents 50 positions. A count of 45 is 90% of the planned population.',
        ],
      ],
      takeaway:
        'Average counts from equal lengths of row at several representative locations. An actual stand count includes gaps and doubles. It cannot identify the cause of missing plants.',
      reference: 'isu-stand-counts',
      action: 'Find the equivalent spacing for 60,000 plants/ha',
      inputs: { row: '0.75', plants: '60000' },
    },
  ],
  [
    'seed-rate-calculator',
    {
      question: 'How many 25 kg seed bags cover 12 hectares at 160 kg/ha?',
      answer:
        'You need 1,920 kg of seed. Buying 77 full bags of 25 kg supplies 1,925 kg, leaving 5 kg after sowing the planned area.',
      steps: [
        [
          'Check seed survival',
          '90% germination × 80% establishment = 72% overall survival. A target of 288 plants/m² therefore takes 400 seeds/m².',
        ],
        [
          'Scale the mass',
          'At 40 g per thousand seeds, 400 seeds/m² weigh 16 g/m². That is 160 kg/ha, or 1,920 kg for 12 ha.',
        ],
        [
          'Round at the end',
          '1,920 ÷ 25 = 76.8 bags. Use 76 full bags and 20 kg from the last bag.',
        ],
      ],
      takeaway:
        'The 5 kg surplus comes from rounding to whole bags. Any allowance for extra field area or handling losses is separate. Use the actual seed lot weight and bag size.',
      reference: 'manitoba-seeding-population',
      target: 'packaging-quantity-estimator',
      action: 'Check 1,920 kg in 25 kg bags',
      inputs: { total: '1920', capacity: '25', fill: '100', reserve: '0' },
    },
  ],
  [
    'moisture-content-converter',
    {
      question: 'Can dry-basis moisture exceed 100%?',
      answer:
        'Yes. A sample with 60 kg of water and 40 kg of dry solids has 60% moisture on a wet basis and 150% on a dry basis.',
      steps: [
        [
          'Wet basis',
          'Divide water by total mass. Here 60 ÷ (60 + 40) × 100 = 60%.',
        ],
        ['Dry basis', 'Divide water by dry solids. Here 60 ÷ 40 × 100 = 150%.'],
        [
          'Reverse the conversion',
          'For a dry-basis percentage D, wet-basis moisture is 100 × D ÷ (100 + D). With D = 150, the result is 60%.',
        ],
      ],
      takeaway:
        'At 100% dry-basis moisture the masses of water and dry solids are equal. That corresponds to 50% wet-basis moisture. The example illustrates two ways to express the same mass balance.',
      reference: 'fao-drying-principles',
      action: 'Check the water and solids in a 100 kg sample',
      inputs: {
        unit: 'kg',
        basis: 'dry-basis',
        mass: '100',
        moisturedb: '150',
      },
    },
  ],
  [
    'irrigation-flow-time-calculator',
    {
      question: 'What depth reaches 2 hectares after five hours at 25 L/s?',
      answer:
        'At 80% application efficiency, a steady inlet flow of 25 L/s for five hours gives an average net depth of 18 mm over 2 hectares.',
      steps: [
        [
          'Gross supply',
          '25 L/s × 3,600 seconds × 5 hours = 450,000 litres, or 450 m³.',
        ],
        [
          'Net volume',
          '450 m³ × 0.80 = 360 m³. The remaining 90 m³ accounts for application losses.',
        ],
        [
          'Depth check',
          'Divide 360 m³ by 20,000 m². That gives 0.018 m, or 18 mm. At 100% efficiency the same flow would deliver 22.5 mm.',
        ],
      ],
      takeaway:
        'The flow here is measured at the field inlet. If the measured value comes from the pump upstream, account separately for conveyance losses. Actual depth can vary across the field.',
      reference: 'fao-water-depth',
      action: 'Check 18 mm over 2 ha at 80% efficiency',
      inputs: { depth: '18', area: '2', eff: '80' },
    },
  ],
  [
    'production-area-yield-calculator',
    {
      question: 'How do you average yields across fields of different sizes?',
      answer:
        'A 20 ha field yielding 8 t/ha and a 40 ha field yielding 5 t/ha average 6 t/ha across the harvested area. Giving each field equal weight would overstate the result by 0.5 t/ha.',
      steps: [
        [
          'Add production',
          '20 ha × 8 t/ha = 160 t. The larger field produced 40 ha × 5 t/ha = 200 t. Total production was 360 t.',
        ],
        [
          'Weight by area',
          '360 t ÷ (20 ha + 40 ha) = 6 t/ha. The larger field accounts for two-thirds of the harvested area.',
        ],
        [
          'Check the denominator',
          'If 72 ha were planted but only 60 ha harvested, 360 ÷ 72 gives 5 t per planted hectare. The harvested yield remains 6 t/ha.',
        ],
      ],
      takeaway:
        'Combine the same crop and season with weights on a common moisture basis. The combined yield of 6 t/ha is about 5,353 lb/acre.',
      reference: 'fao-harvested-yield',
      action: 'Convert 6 t/ha to pounds per acre',
      inputs: { value: '6', from: 'tha', to: 'lbacre' },
    },
  ],
]);

export function followUpUrl(slug: string) {
  const check = FIELD_CHECKS.get(slug);
  const target = check?.target ?? EXAMPLES.get(slug)?.next;
  if (!check || !target) return;
  return (
    '/tools/' +
    target +
    '?' +
    serializeToolParams(target, check.inputs) +
    '#calculator'
  );
}
