/** CDCB DHI K2-20 (February 2022), US rows, tables 1–5. Published pounds
 * and percentages are separate statistics. Do not infer pounds by multiplying
 * rounded breed averages. All records cover the 2020 calving cohort.
 */
export const DAIRY_RECORDS = [
  {
    id: 'holstein-friesian',
    table: 4,
    records: 2193001,
    milk: 28023,
    fatPct: 3.96,
    proteinPct: 3.15,
    fat: 1111,
    protein: 882,
  },
  {
    id: 'jersey-cattle',
    table: 5,
    records: 359470,
    milk: 20931,
    fatPct: 4.82,
    proteinPct: 3.68,
    fat: 1008,
    protein: 769,
  },
  {
    id: 'guernsey-cattle',
    table: 3,
    records: 3908,
    milk: 17916,
    fatPct: 4.55,
    proteinPct: 3.42,
    fat: 816,
    protein: 613,
  },
  {
    id: 'ayrshire-cattle',
    table: 1,
    records: 3710,
    milk: 20266,
    fatPct: 3.97,
    proteinPct: 3.17,
    fat: 805,
    protein: 642,
  },
  {
    id: 'brown-swiss',
    table: 2,
    records: 13815,
    milk: 23245,
    fatPct: 4.12,
    proteinPct: 3.36,
    fat: 958,
    protein: 780,
  },
] as const;
