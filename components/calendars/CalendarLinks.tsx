import { calendarPeers, hasCalendar } from '@/lib/calendars/connections';
import { calendarStudies, analyses } from '@/lib/calendars/studies';
import { cropCalendarPath } from '@/lib/calendars/registry';
import { ReferenceLinks } from '@/components/navigation/ReferenceLinks';
import { identityForCrop } from '@/lib/crops/identity';

function label(slug: string) {
  return identityForCrop(slug)!.primaryCommonName;
}

export function PeerCalendars({ crop }: { crop: string }) {
  return (
    <ReferenceLinks
      title="Compare related crop calendars"
      links={calendarPeers(crop).map(({ slug, shared }) => [
        cropCalendarPath(slug),
        label(slug) +
          (shared
            ? ' · ' +
              shared +
              (shared === 1 ? ' country' : ' countries') +
              ' in common'
            : ' planting and harvest dates'),
      ])}
    />
  );
}
export function CropCalendars({
  crops,
  title,
  country,
}: {
  crops: string[];
  title: string;
  country?: string;
}) {
  return (
    <ReferenceLinks
      title={title}
      links={crops
        .filter((c) => hasCalendar(c, country))
        .map((c) => [
          cropCalendarPath(c) + (country ? '#country-' + country : ''),
          label(c) + ' planting and harvest dates',
        ])}
    />
  );
}
export function CountryCalendars({
  code,
  name,
}: {
  code: string;
  name: string;
}) {
  return (
    <CropCalendars
      country={code}
      title={'Seasonal records for ' + name}
      crops={Array.from(calendarStudies.keys())}
    />
  );
}
export function MarketCalendar({ market }: { market: string }) {
  const entry = Array.from(calendarStudies).find(
    ([, s]) => s.market === market,
  );
  if (!entry) {
    const slug =
      market === 'buckwheat-grain'
        ? 'buckwheat'
        : market === 'green-coffee'
          ? 'coffee'
          : null;
    return slug ? (
      <CropCalendars title="From planting to harvest" crops={[slug]} />
    ) : null;
  }
  const [slug, s] = entry;
  return (
    <ReferenceLinks
      title="From planting to harvest"
      links={[
        [cropCalendarPath(slug), label(slug) + ' calendar by growing area'],
        [s.article, analyses.get(s.article)!],
      ]}
    />
  );
}
export function SeasonArticles() {
  return (
    <ReferenceLinks
      title="Seasonal analysis from AgricultureID Journal"
      links={Array.from(analyses)}
    />
  );
}
