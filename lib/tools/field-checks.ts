import { serializeToolParams } from './query-params';
import { EXAMPLES } from './worked-examples';

type FieldCheck = {
  question: string;
  answer: string;
  steps: [string, string][];
  takeaway: string;
  reference: string;
  action: string;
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
]);

export function followUpUrl(slug: string) {
  const check = FIELD_CHECKS.get(slug);
  const target = EXAMPLES.get(slug)?.next;
  if (!check || !target) return;
  return (
    '/tools/' +
    target +
    '?' +
    serializeToolParams(target, check.inputs) +
    '#calculator'
  );
}
