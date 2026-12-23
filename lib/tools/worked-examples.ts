// Editorial examples, rendered on the server. Inputs enter the calculator only
// when the reader requests them. Tests compare each answer with the real tool.
export type WorkedExample = {
  question: string;
  snippet: string;
  answer: string;
  method: string;
  caveat: string;
  inputs: Record<string, string>;
  source: string;
  next: string;
};

export const EXAMPLES_UPDATED = '2026-12-22';
export const EXAMPLES = new Map<string, WorkedExample>([
  [
    'packaging-quantity-estimator',
    {
      snippet:
        'Packing 1,020 kg into 25 kg bags at 96% fill takes 43 bags. With a 5% reserve the order rises to 45. Check the last bag and compare sizes.',
      question: 'How many 25 kg bags will hold 1,020 kg at 96% fill?',
      answer:
        'You need 43 bags for the product. With a 5% reserve, order 45 bags. The last filled bag contains 12 kg.',
      method:
        'Each bag holds 25 × 0.96 = 24 kg. Divide 1,020 by 24 to get 42.5 bag equivalents. The first 42 hold 1,008 kg. Multiply 42.5 by 1.05 and round 44.625 up to 45 for the order.',
      caveat:
        'The estimate assumes a uniform lot. The allowance is applied before rounding. Spare bags leave the last filled bag unchanged.',
      inputs: { total: '1020', capacity: '25', fill: '96', reserve: '5' },
      source: 'nist',
      next: 'bulk-density-calculator',
    },
  ],
  [
    'irrigation-volume-calculator',
    {
      snippet:
        'A net 25 mm over 2 hectares requires 500 m³ of water. At 80% efficiency, supply 625 m³. Calculate volume and check pump time at 25 L/s.',
      question: 'How much water is 25 mm over 2 hectares at 80% efficiency?',
      answer:
        'The net volume is 500 m³. At 80% application efficiency, the gross volume is 625 m³.',
      method:
        'One millimetre over one hectare equals 10 m³ (10,000 litres). Multiply 25 × 2 × 10, then divide 500 by 0.80 to account for losses.',
      caveat:
        'The example assumes a target depth. Crop demand and effective rainfall determine how much irrigation a field needs.',
      inputs: { depth: '25', area: '2', eff: '80' },
      source: 'fao-water-depth',
      next: 'irrigation-flow-time-calculator',
    },
  ],
  [
    'irrigation-flow-time-calculator',
    {
      snippet:
        'A pump delivering 25 L/s takes 5 hours to supply 450 m³. Calculate time, volume or flow and check the net depth over two hectares.',
      question: 'How long does it take to pump 450 m³ at 25 L/s?',
      answer:
        'At a constant 25 L/s, the pump delivers 90 m³/h and takes 5 hours to deliver 450 m³.',
      method:
        'Multiply 25 by 3,600 seconds per hour and divide by 1,000 litres per cubic metre. Then divide 450 m³ by 90 m³/h.',
      caveat:
        'This measures flow at the pump. Interruptions and field losses can change the volume that reaches the roots.',
      inputs: { solve: 'time', flow: '25', volume: '450' },
      source: 'fao-pump-flow',
      next: 'irrigation-volume-calculator',
    },
  ],
  [
    'grain-moisture-shrink',
    {
      snippet:
        'Drying grain from 20% to 14% moisture on a wet basis removes 6.977% of the starting weight as water. Calculate shrink for other moisture levels.',
      question:
        'How much weight does grain lose when moisture falls from 20% to 14%?',
      answer:
        'With both readings on a wet basis, water loss accounts for 6.977% of the starting mass, about 69.77 kg per tonne.',
      method:
        'Divide the six percentage point drop by the final dry matter percentage. The shrink is (20 − 14) ÷ (100 − 14) × 100.',
      caveat:
        'Dry matter stays constant in this calculation. A buyer may use a different deduction for handling or other losses.',
      inputs: { basis: 'wet-basis', m0: '20', m1: '14' },
      source: 'purdue-water-shrink',
      next: 'water-removal-calculator',
    },
  ],
  [
    'water-removal-calculator',
    {
      snippet:
        'Drying 1,000 kg of grain from 20% to 14% wet-basis moisture removes 69.77 kg of water. Check the remaining grain, water and dry matter.',
      question:
        'How much water must leave 1,000 kg of grain to go from 20% to 14% moisture?',
      answer:
        'About 69.77 kg of water leaves the grain. The remaining grain weighs about 930.23 kg.',
      method:
        'At 20% moisture on a wet basis, 1,000 kg contains 800 kg of dry matter. At 14% moisture the same 800 kg represents 86% of the final mass. Subtract 800 ÷ 0.86 from 1,000 before rounding.',
      caveat:
        'Both readings use wet basis. The target is illustrative and does not establish a safe storage moisture.',
      inputs: {
        basis: 'wet-basis',
        unit: 'kg',
        mass: '1000',
        m0: '20',
        m1: '14',
      },
      source: 'purdue-water-shrink',
      next: 'grain-moisture-shrink',
    },
  ],
  [
    'dry-matter-calculator',
    {
      snippet:
        'Calculate dry matter and water mass in kg, tonnes or pounds, with a worked example for one tonne at 20% wet-basis moisture.',
      question: 'How much dry matter is in one tonne at 20% moisture?',
      answer:
        'One tonne at 20% moisture on a wet basis contains 800 kg of dry matter and 200 kg of water.',
      method:
        'Water makes up 0.20 × 1,000 kg. Subtract that 200 kg from the total mass to get the dry matter.',
      caveat:
        'A dry-basis moisture reading uses the mass of dry solids as its denominator and gives a different result.',
      inputs: { basis: 'wet-basis', unit: 'kg', mass: '1000', moisture: '20' },
      source: 'fao-grain-drying',
      next: 'moisture-content-converter',
    },
  ],
  [
    'moisture-content-converter',
    {
      snippet:
        'Convert 20% wet-basis moisture to 25% dry basis. Check the reverse formula, use a conversion table and see when dry-basis moisture exceeds 100%.',
      question: 'What is 20% wet-basis moisture on a dry basis?',
      answer: '20% wet-basis moisture equals 25% dry-basis moisture.',
      method:
        'In 100 kg of material, 20 kg is water and 80 kg is dry matter. Divide the 20 kg of water by 80 kg of dry solids and multiply by 100.',
      caveat:
        'Only the denominator changes. The conversion leaves the water and solids in the sample unchanged.',
      inputs: { basis: 'wet-basis', value: '20' },
      source: 'fao-grain-drying',
      next: 'dry-matter-calculator',
    },
  ],
  [
    'plant-density-calculator',
    {
      snippet:
        'At 75 cm between rows and 20 cm between plants, one acre holds about 26,979 plants. Calculate density and compare with live plants counted in a row.',
      question: 'How many plants fit per acre at 75 cm × 20 cm spacing?',
      answer:
        'A rectangular grid at this spacing holds about 26,979 plants per acre, or roughly 66,667 plants per hectare.',
      method:
        'Each position occupies 0.75 × 0.20 = 0.15 m². Divide 4,046.8564224 m² per acre or 10,000 m² per hectare by 0.15 m².',
      caveat:
        'This assumes one plant per position across the whole area. Headlands and missing plants reduce the actual stand.',
      inputs: { row: '0.75', inrow: '0.20' },
      source: 'nist-acre',
      next: 'row-spacing-calculator',
    },
  ],
  [
    'row-spacing-calculator',
    {
      snippet:
        'Calculate the gap between plants for a target density and row width. See the spacing for 50,000 plants per hectare in 80 cm rows.',
      question:
        'What in-row spacing gives 50,000 plants per hectare in 80 cm rows?',
      answer:
        'Leave 25 cm between positions for a theoretical density of 50,000 plants per hectare.',
      method:
        'Each position has 10,000 ÷ 50,000 = 0.20 m². Divide by the 0.80 m row width to obtain 0.25 m along the row.',
      caveat:
        'This geometry assumes a uniform grid and one surviving plant per position. The example is independent of crop and variety.',
      inputs: { row: '0.8', plants: '50000' },
      source: 'nc-state-planting',
      next: 'plant-density-calculator',
    },
  ],
  [
    'seed-rate-calculator',
    {
      snippet:
        'Calculate seeds/m² and kg/ha from plant density and seed weight. See why 160 kg/ha over 12 hectares requires 77 bags of 25 kg.',
      question:
        'How do you convert a target plant stand to kilograms of seed per hectare?',
      answer:
        'For a target of 288 plants/m², 90% germination and 80% establishment of germinated seeds, the result is 400 seeds/m² or 160 kg/ha at 40 g per thousand seeds.',
      method:
        'Divide 288 by (0.90 × 0.80). Multiply the resulting 400 seeds/m² by 40 g per 1,000 seeds to obtain 16 g/m², then multiply by 10 to convert to kg/ha.',
      caveat:
        'Use an establishment fraction conditional on germination. Applying germination again to an overall emergence figure would count losses twice.',
      inputs: { plants: '288', germ: '90', estab: '80', tsw: '40' },
      source: 'nc-state-planting',
      next: 'plant-density-calculator',
    },
  ],
  [
    'production-area-yield-calculator',
    {
      snippet:
        'Calculate tonnes per harvested hectare. See how 360 t from 60 ha gives 6 t/ha and how to average yields across fields of different sizes.',
      question:
        'What is the yield per hectare from 360 tonnes harvested on 60 hectares?',
      answer: 'The average yield is 6 t/ha, equivalent to 6,000 kg/ha.',
      method:
        'Divide the harvested mass of 360 tonnes by the 60 hectares that produced it. Multiply the result by 1,000 to express tonnes in kilograms.',
      caveat:
        'Match production and harvested area for the same crop and season. Planted area can include fields that were never harvested.',
      inputs: { solve: 'yield', production: '360', area: '60' },
      source: 'fao-harvested-yield',
      next: 'yield-converter',
    },
  ],
]);
