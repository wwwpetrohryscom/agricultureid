import Link from 'next/link';
import { SiteLink } from './SiteLink';
import { GRAIN_STUDY, SOY_STUDY } from '@/lib/comparison/methods';

type Ref = [string, string];
/** All destinations are visible in the static document. In particular large
 * registry pages should only be downloaded when the visitor chooses one. */
export function ReferenceLinks({
  title,
  links,
}: {
  title: string;
  links: Ref[];
}) {
  if (!links.length) return null;
  return (
    <section aria-label={title} className="mt-7 border-t border-ink-100 pt-4">
      <h2 className="font-serif text-xl font-bold text-forest-950">{title}</h2>
      <ul className="mt-2 grid gap-x-6 gap-y-2 text-sm leading-6 sm:grid-cols-2">
        {links.map(([href, label]) => (
          <li key={href}>
            {href.startsWith('/journal/') ? (
              <SiteLink
                className="font-medium text-forest-800 underline underline-offset-2"
                href={href}
              >
                {label}
              </SiteLink>
            ) : (
              <Link
                href={href}
                prefetch={false}
                className="font-medium text-forest-800 underline decoration-olive-400 underline-offset-2 hover:text-forest-950"
              >
                {label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

const matrix: Ref = [
  '/datasets/faostat-trade-matrix',
  'FAOSTAT bilateral trade data and coverage',
];
const borders: Ref = [
  '/agricultural-trade',
  'Check agricultural border requirements',
];
const changes: Ref = [
  '/agricultural-changes',
  'Browse changes in the official records',
];
const soy: Ref = [
  SOY_STUDY,
  'How acreage changed the Brazil–US soybean comparison',
];
const cereals: Ref = [
  GRAIN_STUDY,
  'Why Ukraine harvested less grain despite higher yields',
];
const tools: Record<string, Ref> = {
  bulk: [
    '/tools/bulk-density-calculator',
    'Measure bulk density from weight and volume',
  ],
  blend: [
    '/tools/commodity-blending-calculator',
    'Calculate a weighted blend of two lots',
  ],
  recovery: [
    '/tools/processing-recovery-calculator',
    'Estimate output after processing',
  ],
  store: [
    '/tools/storage-capacity-estimator',
    'Estimate capacity from volume and bulk density',
  ],
  trade: [
    '/tools/trade-unit-value-calculator',
    'Calculate trade value per unit',
  ],
  units: ['/tools/unit-converters', 'Convert units of mass, volume and area'],
};
const fromTool: Record<string, string[]> = {
  'bulk-density-calculator': ['store', 'units'],
  'storage-capacity-estimator': ['bulk', 'units'],
  'unit-converters': ['bulk', 'trade'],
  'grain-moisture-shrink': ['blend', 'store'],
  'moisture-content-converter': ['blend', 'recovery'],
  'post-harvest-loss-calculator': ['recovery', 'store'],
  'commodity-blending-calculator': ['recovery', 'units'],
  'processing-recovery-calculator': ['blend', 'trade'],
  'trade-unit-value-calculator': ['units'],
  'packaging-quantity-estimator': ['store', 'bulk'],
};
export function NextCalculation({ slug }: { slug: string }) {
  const links = (fromTool[slug] ?? []).map((k) => tools[k]!);
  if (slug === 'production-area-yield-calculator')
    return (
      <ReferenceLinks
        title="How national harvests compare"
        links={[soy, cereals]}
      />
    );
  if (slug === 'trade-unit-value-calculator') links.push(matrix);
  return <ReferenceLinks title="Related calculations" links={links} />;
}

const guides: Record<string, [string, Ref[]]> = {
  'agricultural-trade': [
    'Border checks and trade records',
    [
      ['/agricultural-registries/eu-traces-nt', 'EU TRACES NT'],
      ['/agricultural-registries/ippc-pest-reports', 'IPPC pest reports'],
      ['/agricultural-registries/woah-wahis', 'WOAH animal health information'],
      [
        '/agricultural-regulations/us-plant-export-phytosanitary',
        'US plant export certification',
      ],
      matrix,
    ],
  ],
  'agricultural-biosecurity': [
    'Notification systems and border checks',
    [
      ['/agricultural-registries/ippc-pest-reports', 'IPPC pest reports'],
      ['/agricultural-registries/woah-wahis', 'WOAH animal health information'],
      ['/agricultural-registries/eu-traces-nt', 'EU TRACES NT'],
      borders,
    ],
  ],
  'agricultural-markets': [
    'Interpreting production and trade',
    [
      soy,
      cereals,
      matrix,
      tools.trade!,
      ['/agricultural-registries/faostat', 'FAOSTAT data coverage'],
    ],
  ],
  'agricultural-inputs': [
    'National registers and changes',
    [
      [
        '/journal/features/reading-a-pesticide-register',
        'How to read a product authorisation register',
      ],
      [
        '/agricultural-registries/ctgb-toelatingen',
        'Netherlands · Ctgb authorisations',
      ],
      [
        '/agricultural-registries/mapa-registro-fitosanitarios',
        'Spain · MAPA plant protection register',
      ],
      [
        '/agricultural-regulations/eu-pesticide-authorisation',
        'EU product authorisation checks',
      ],
      changes,
    ],
  ],
  'agricultural-regulations': [
    'Find the relevant system',
    [
      [
        '/journal/regulations/bixlozone-approved-in-the-eu',
        'EU active substance approval and product authorisation in the bixlozone case',
      ],
      borders,
      changes,
      [
        '/agricultural-registries/usda-organic-integrity',
        'USDA Organic Integrity Database',
      ],
      ['/agricultural-registries/eu-traces-nt', 'EU TRACES NT'],
    ],
  ],
  'data-health': [
    'Follow the evidence',
    [
      changes,
      ['/agricultural-registries/faostat', 'FAOSTAT source profile'],
      [
        '/journal/guides/verified-partial-and-not-yet-indexed',
        'How to interpret verification and coverage labels',
      ],
    ],
  ],
  'climate-and-water': [
    'Climate and water sources',
    [
      [
        '/journal/climate/how-to-read-the-drought-monitor',
        'How to read the U.S. Drought Monitor',
      ],
      [
        '/agricultural-registries/noaa-ncei-climate-normals',
        'US climate normals at NOAA',
      ],
      ['/agricultural-registries/usdm-drought-monitor', 'US Drought Monitor'],
      ['/agricultural-registries/faostat', 'FAOSTAT irrigation data'],
    ],
  ],
  'variety-registration': [
    'Plant identity and variety listings',
    [
      [
        '/agricultural-registries/geves-catalogue-officiel',
        'French official variety catalogue',
      ],
      [
        '/agricultural-regulations/eu-plant-variety-marketing',
        'EU plant variety checks',
      ],
      [
        '/agricultural-registries/usda-grin-global',
        'USDA GRIN germplasm records',
      ],
      ['/agricultural-registries/usda-plants', 'USDA PLANTS profiles'],
      [
        '/journal/crops/wheat-in-the-official-record',
        'Wheat in official crop and variety records',
      ],
    ],
  ],
  trade: [
    'From trade records to calculations',
    [matrix, borders, tools.trade!, tools.units!],
  ],
  'post-harvest': [
    'Check a stored or processed lot',
    [tools.store!, tools.bulk!, tools.recovery!, tools.blend!],
  ],
};
export function ReferenceGuide({ section }: { section: string }) {
  const record = guides[section];
  if (!record) return null;
  return <ReferenceLinks title={record[0]} links={record[1]} />;
}
