import { ReferenceLinks } from '@/components/navigation/ReferenceLinks';
import {
  publishedRegistries,
  registriesForAuthority,
  registriesForCountry,
  registryPath,
} from '@/lib/registries/registry';
import {
  supportProgramsForAuthority,
  supportProgramsForCountry,
  supportPath,
} from '@/lib/support/registry';
import {
  complianceTopicsForAuthority,
  complianceTopicsForRegistry,
  complianceTopicsForCountry,
  compliancePath,
} from '@/lib/compliance/registry';
import {
  presentListingPages,
  presentSubstancePages,
  productListingPath,
  substanceListingPath,
} from '@/lib/inputs/registry';

const published = new Set(publishedRegistries().map((r) => r.id));
type Owner = { type: 'authority' | 'country'; id: string };
export function OfficialPaths({ type, id }: Owner) {
  const authority = type === 'authority';
  const regs = authority
    ? registriesForAuthority(id)
    : registriesForCountry(id);
  const support = authority
    ? supportProgramsForAuthority(id)
    : supportProgramsForCountry(id);
  const topics = authority
    ? complianceTopicsForAuthority(id)
    : complianceTopicsForCountry(id);
  return (
    <>
      <ReferenceLinks
        title="Official register profiles"
        links={regs
          .filter((r) => published.has(r.id))
          .map((r) => [registryPath(r.slug), r.officialName])}
      />
      <ReferenceLinks
        title="Regulatory checks"
        links={topics.map((t) => [compliancePath(t.slug), t.title])}
      />
      <ReferenceLinks
        title="Agricultural support programmes"
        links={support.map((s) => [supportPath(s.slug), s.officialName])}
      />
    </>
  );
}
const productRegisters: Record<string, string> = {
  'anses-ephy': 'France',
  'apvma-pubcris': 'Australia',
  'health-canada-pesticide-label-search': 'Canada',
};
const substanceRegisters: Record<string, string> = {
  'eu-pesticides-database': 'european-union',
  'apvma-pubcris': 'australia',
};
function productPages(country: string) {
  return presentListingPages()
    .filter((p) => p.jurisdiction === country)
    .map(
      (p) =>
        [
          productListingPath(p.pageSlug),
          p.familyLabel +
            (p.pages > 1 ? ' · page ' + p.page + ' of ' + p.pages : ''),
        ] as [string, string],
    );
}
export function CountryProducts({ country }: { country: string }) {
  if (!Object.values(productRegisters).includes(country)) return null;
  return (
    <ReferenceLinks
      title={'Product records in ' + country}
      links={productPages(country)}
    />
  );
}
export function RegistryPaths({ slug, id }: { slug: string; id: string }) {
  const market = productRegisters[slug],
    jurisdiction = substanceRegisters[slug];
  return (
    <>
      <ReferenceLinks
        title="Checks that use this register"
        links={complianceTopicsForRegistry(id).map((t) => [
          compliancePath(t.slug),
          t.title,
        ])}
      />
      {market && <CountryProducts country={market} />}
      {jurisdiction && (
        <ReferenceLinks
          title="Active substance records"
          links={presentSubstancePages()
            .filter((p) => p.slug === jurisdiction)
            .map((p) => [
              substanceListingPath(p.pageSlug),
              p.label + ' · page ' + p.page + ' of ' + p.pages,
            ])}
        />
      )}
    </>
  );
}
