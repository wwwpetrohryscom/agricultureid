import { ReferenceLinks } from '@/components/navigation/ReferenceLinks';
import { regionProfiles } from '@/lib/geo/registry';
import { regionPath as worldPath } from '@/lib/geo/paths';
import {
  regionPath,
  regionsForCountry,
  zonesSorted,
  zonePath,
} from '@/lib/geo/region-registry';
import type { CountryAgricultureProfile } from '@/types/geo';
import type { RegionProfile, AgroecologicalZone } from '@/types/region';

export function CountryRegions({
  profile,
}: {
  profile: CountryAgricultureProfile;
}) {
  const world = regionProfiles().find((r) =>
    r.countryCodes.includes(profile.countryCode),
  );
  return (
    <>
      {world && (
        <ReferenceLinks
          title="Regional context"
          links={[[worldPath(world.slug), world.name + ' agriculture']]}
        />
      )}
      <ReferenceLinks
        title={'Explore farming regions in ' + profile.name}
        links={regionsForCountry(profile.slug).map((r) => [
          regionPath(r),
          r.name + ' · ' + r.officialCode,
        ])}
      />
    </>
  );
}
export function NearbyProfiles({ region }: { region: RegionProfile }) {
  const siblings = regionsForCountry(region.countrySlug);
  const i = siblings.findIndex((r) => r.slug === region.slug);
  const items = siblings.filter((_, idx) => Math.abs(i - idx) === 1);
  return (
    <ReferenceLinks
      title="Other regions in this country"
      links={items.map((r) => [regionPath(r), r.name + ' · ' + r.officialCode])}
    />
  );
}

const contrasts: Record<string, string[]> = {
  Af: ['Am', 'Aw'],
  Am: ['Af', 'Aw'],
  Aw: ['Af', 'Am', 'BSh'],
  BWh: ['BWk', 'BSh'],
  BWk: ['BWh', 'BSk', 'ET'],
  BSk: ['BWk', 'BSh'],
  BSh: ['BWh', 'BSk'],
  Cwa: ['Dwa', 'Cfa'],
  Dwa: ['Cwa', 'Dfa'],
  Dfa: ['Dwa', 'Dfb'],
  Dfb: ['Dfc', 'Dfa'],
  Dfc: ['ET', 'Dfb'],
  ET: ['Dfc', 'BWk'],
  Dsb: ['Dfc', 'Csb'],
  Cfa: ['Cwa', 'Cfb'],
  Cfb: ['Cfa', 'Csb'],
  Csa: ['Csb', 'BSh'],
  Csb: ['Csa', 'Cfb'],
};
export function ZoneComparisons({ zone }: { zone: AgroecologicalZone }) {
  const codes = contrasts[zone.classification] ?? [];
  return (
    <ReferenceLinks
      title="Compare climate patterns"
      links={zonesSorted()
        .filter((z) => codes.includes(z.classification))
        .map((z) => [zonePath(z), z.classification + ' · ' + z.name])}
    />
  );
}
