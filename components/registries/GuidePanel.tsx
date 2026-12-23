import { SiteLink } from '@/components/navigation/SiteLink';
import { registryGuidance } from '@/lib/registries/studies';

interface Guide {
  description: string;
  question: string;
  answer: string;
  example: string;
  steps: string[];
  links: [string, string][];
  source?: keyof typeof registryGuidance;
}
const guides: Record<string, Guide> = {
  '/countries/united-states/agricultural-authorities': {
    description:
      'Find US agricultural authorities by state and task. Separate EPA label records from USDA crop statistics and state-level contacts.',
    question: 'Which US office can answer my question?',
    answer:
      'Start with the record you need. EPA’s Pesticide Product Label System provides label documents. USDA NASS publishes crop statistics through Quick Stats. For a state programme, start with the state directory below and check the office named in the current programme notice.',
    example:
      'A farm adviser needs a historical label and a county yield series for the same year. Save the stamped date and EPA number with the label. For the yield series, retain the county, year, commodity and unit. The location of the farm alone cannot identify the correct source for both questions.',
    steps: [
      'Locate a federal record by its product number or data item.',
      'Use the state entry to find the appropriate local contact for a state-specific question.',
      'For a dated claim, retain both the reporting period and the date of the decision or publication.',
    ],
    links: [
      ['/agricultural-registries/epa-ppls', 'EPA label records'],
      ['/agricultural-registries/usda-nass-quickstats', 'USDA Quick Stats'],
      [
        '/compare/registries/pesticide-labels-us-canada',
        'US and Canadian label searches',
      ],
      [
        '/journal/guides/comparing-crop-area-and-output',
        'Journal · Comparing yield figures',
      ],
      [
        '/journal/markets/us-cost-of-production-forecasts-2026-2027',
        'US cost forecasts by crop',
      ],
    ],
    source: 'epa',
  },
  '/countries/canada/agricultural-authorities': {
    description:
      'Find Canadian agricultural authorities by province. Check Health Canada label search options, federal record details and local programme contacts.',
    question: 'Where should a Canadian label or programme inquiry begin?',
    answer:
      'Health Canada offers a searchable collection of pesticide labels. Choose a product information field for a known record or use the full text to explore an unfamiliar name. For a provincial agricultural programme, use the province in the directory to find the issuing office.',
    example:
      'An Ontario buyer receives a US product sheet with a familiar trade name. Record the US reference as supplied. Search for the intended Canadian product independently and match its Canadian identifier. A provincial programme number belongs in a separate file.',
    steps: [
      'Confirm the province or territory and the question being asked.',
      'For a label, preserve the search field, exact identifier and document date.',
      'For a programme, verify the issuing office and intake year on the provincial site.',
    ],
    links: [
      [
        '/agricultural-registries/health-canada-pesticide-label-search',
        'Canadian pesticide labels',
      ],
      [
        '/compare/registries/pesticide-labels-us-canada',
        'Canadian and US label differences',
      ],
      [
        '/journal/guides/reading-pesticide-label-histories',
        'Journal · Which label did the supplier send?',
      ],
      [
        '/journal/inputs/a-product-name-is-not-an-authorisation',
        'Checking a commercial product name',
      ],
    ],
    source: 'ca',
  },
  '/countries/australia/agricultural-authorities': {
    description:
      'Find Australian agricultural authorities by state and territory. Use APVMA PubCRIS for product records and identify the office behind a local programme.',
    question: 'Which Australian records belong at national and state level?',
    answer:
      'For a registered agricultural or veterinary chemical product, APVMA’s PubCRIS gives the national record and the holder associated with it. For a state or territory service, check the jurisdiction below and confirm the current office on the service page.',
    example:
      'A distributor in one state supplies a farm in another. Keep the purchaser, distributor and registered holder in separate fields. Use the farm location to investigate a local programme and the product identifier to check the national record.',
    steps: [
      'Write down the product name or the exact title of the local service.',
      'For a product, compare its identifier and holder with the PubCRIS entry.',
      'For a local question, check the issuing state or territory and the date on the notice.',
    ],
    links: [
      ['/agricultural-registries/apvma-pubcris', 'APVMA PubCRIS'],
      [
        '/compare/registries/pubcris-hse-product-registers',
        'Australian and UK product records',
      ],
      [
        '/journal/guides/reading-pesticide-label-histories',
        'Journal · Tracing a supplied label',
      ],
      [
        '/journal/features/reading-a-pesticide-register',
        'Reading a pesticide register',
      ],
    ],
    source: 'au',
  },
  '/agricultural-registries/eurostat-agriculture': {
    description:
      'Check Eurostat crop production definitions, distinguish sown from harvested hectares and reconcile unit scales with FAOSTAT and USDA Quick Stats.',
    question: 'Which area figure belongs with a Eurostat harvest?',
    answer:
      'Read the metadata for the exact crop category. Eurostat describes sown area for cereals grown for grain and harvested area for fresh vegetables. An area field can therefore change meaning as you switch crops in a table.',
    example:
      'A hypothetical table gives 2.4 thousand tonnes of output and 600 hectares. Convert the output to 2,400 tonnes before dividing. The result is 4 t/ha on the area basis you selected. Label the ratio as calculated and check the basis of any published yield alongside it.',
    steps: [
      'Save the dataset code, country, crop item and reference year.',
      'Record the unit scale and the area definition before exporting.',
      'Keep the observation flag and extraction date with any revised figure.',
    ],
    links: [
      [
        '/compare/registries/eurostat-faostat-crop-area',
        'Eurostat and FAOSTAT area definitions',
      ],
      [
        '/compare/registries/nass-eurostat-crop-production',
        'USDA and Eurostat output measures',
      ],
      ['/tools/production-area-yield-calculator', 'Check the calculation'],
      [
        '/journal/crops/wheat-in-the-official-record',
        'Wheat in the official record',
      ],
    ],
    source: 'estat',
  },
  '/agroecological-zones/koppen-dsb': {
    description:
      'Read the Köppen Dsb climate class for crop planning. Compare snowmelt, seasonal water and frost timing with local records and dated drought reports.',
    question: 'How should a grower interpret a Dsb climate map?',
    answer:
      'Dsb describes a continental climate with a dry, warm summer. A seasonal shortage of rainfall can be part of the local climate. A drought report asks how conditions compare with what is usual for a particular place and time.',
    example:
      'Consider a valley and an upland field in the same mapped zone. A later thaw can delay field access in the upland site, while an earlier start in the valley may expose a crop to a longer dry interval. Check each site against local records before choosing a planting window.',
    steps: [
      'Compare elevation and local frost records with the nearest representative station.',
      'Separate water available at planting from rainfall expected later in the season.',
      'Keep a dated drought observation with its own geography and severity threshold.',
    ],
    links: [
      ['/climate/frost', 'Frost exposure'],
      [
        '/countries/united-states/regions/washington',
        'Washington’s regional climate',
      ],
      [
        '/journal/climate/how-to-read-the-drought-monitor',
        'Journal · Reading the drought map',
      ],
      [
        '/journal/news/drought-monitor-week-of-25-august-2026',
        'A historical weekly snapshot',
      ],
    ],
  },
  '/tools/packaging-quantity-estimator': {
    description: 'Compare filled and spare packages for the same lot.',
    question: 'How does a change of bag size affect the order?',
    answer:
      'For the same 1,020 kg lot, 20 kg bags at 100% fill take exactly 51 bags. With a 5% reserve the order is 54. At 25 kg nominal capacity and 96% fill, the order drops to 45. That is nine fewer packages, but the costs still depend on the price per bag.',
    example:
      'For a 25 kg bag at 96% fill, the usable capacity is 24 kg. A lot of 1,008 kg fills 42 bags exactly. Adding 1 kg requires a 43rd filled bag. A zero remainder in the exact case means the final bag is full.',
    steps: [
      'Enter the total mass in kilograms, converting tonnes first.',
      'Keep the lot constant while changing the bag capacity and usable fill.',
      'Compare total packages ordered with filled packages to identify the spare count.',
    ],
    links: [
      ['/tools/storage-capacity-estimator', 'Estimate storage capacity'],
      ['/tools/seed-rate-calculator', 'Calculate seed needs'],
      [
        '/journal/guides/comparing-crop-area-and-output',
        'Journal · Check the units on a harvest figure',
      ],
    ],
  },
};
export const guideDescriptions: Record<string, string> = Object.fromEntries(
  Object.entries(guides).map(([k, v]) => [k, v.description]),
);
export function GuidePanel({ path }: { path: string }) {
  const g = guides[path];
  if (!g) return null;
  const src = g.source ? registryGuidance[g.source] : null;
  return (
    <section
      aria-labelledby="record-guide"
      className="mt-7 rounded-card border border-ink-100 bg-white p-4 sm:p-6"
    >
      <h2
        className="font-serif text-xl text-forest-950 sm:text-2xl"
        id="record-guide"
      >
        {g.question}
      </h2>
      <div className="mt-4 grid gap-5 lg:grid-cols-3">
        <div className="space-y-3 leading-7 text-ink-700 lg:col-span-2">
          <p>{g.answer}</p>
          <p>{g.example}</p>
        </div>
        <div className="rounded-lg bg-olive-50 p-4">
          <h3 className="font-semibold text-forest-950">Quick check</h3>
          <ol className="mt-2 list-decimal space-y-2 pl-4 text-sm leading-6 text-ink-800">
            {g.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 border-t border-ink-100 pt-4 text-sm font-medium text-forest-800 underline underline-offset-4">
        {src && (
          <li>
            <a href={src.url} rel="noreferrer">
              {src.organization} · {src.title}
            </a>
          </li>
        )}
        {g.links.map(([url, label]) => (
          <li key={url}>
            <SiteLink href={url}>{label}</SiteLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
