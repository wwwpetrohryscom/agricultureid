import type { CountryStudy } from '@/lib/comparison/international';
import {
  countryStudies,
  studiesForSeries,
} from '@/lib/comparison/international';
import { SERIES_VERSION, seriesGuides, archivedSeries } from './series-guides';
import { getSnapshot } from './snapshots';
import { profilesSorted, getProfileByCode } from './registry';
import type { DatasetSnapshot } from '@/types/geo';

// A table and its editorial interpretation must describe the same release.
// Index existing rows only. A recorded zero is different from a missing row.
const indexes = new Map<string, Map<string, number>>();
function series(id: string) {
  const snapshot = getSnapshot(id);
  if (
    !snapshot ||
    snapshot.datasetVersion !== SERIES_VERSION ||
    !seriesGuides[id]
  )
    throw new Error('Review WDI study for ' + id + ' before changing releases');
  let values = indexes.get(id);
  if (!values) {
    values = new Map();
    for (const r of snapshot.rows) {
      const key = r.iso3 + '-' + r.year;
      if (values.has(key) || !Number.isFinite(r.value))
        throw new Error('Invalid WDI row ' + id + ' ' + key);
      values.set(key, r.value);
    }
    indexes.set(id, values);
  }
  return { snapshot, values };
}

export function pairedSeries(study: CountryStudy, id: string) {
  const { snapshot, values } = series(id);
  const end = study.end,
    start = end - 10;
  const rows = study.countries.map((code) => {
    const first = values.get(code + '-' + start),
      last = values.get(code + '-' + end);
    const profile = getProfileByCode(code);
    if (first == null || last == null || !profile)
      throw new Error('Missing shared endpoint for ' + code + ' ' + id);
    return { profile, first, last, change: last - first };
  });
  return { id, snapshot, rows, start, end };
}

type Point = {
  snapshot: DatasetSnapshot;
  iso: string;
  year: number;
  value: number | undefined;
};
function csv(points: Point[]) {
  const rows = [
    [
      'Country code',
      'Indicator',
      'Year',
      'Value',
      'Unit',
      'Status',
      'Source',
      'Release',
      'Retrieved',
      'License',
      'Archive',
    ],
    ...points.map(({ snapshot: s, iso, year, value }) => [
      iso,
      s.indicatorId,
      year,
      value ?? '',
      s.unit,
      value == null
        ? 'missing'
        : s.estimateFlag
          ? 'modeled estimate'
          : 'published',
      s.source,
      s.datasetVersion,
      s.retrievedAt,
      s.license,
      archivedSeries(s.indicatorId),
    ]),
  ];
  return (
    rows
      .map((row) =>
        row
          .map((cell) => '"' + String(cell).replaceAll('"', '""') + '"')
          .join(','),
      )
      .join('\r\n') + '\r\n'
  );
}

export function studyCsv(slug: string) {
  const study = countryStudies[slug]!;
  return csv(
    study.indicators.flatMap((id) => {
      const { snapshot, rows, start, end } = pairedSeries(study, id);
      return rows.flatMap((r) => [
        { snapshot, iso: r.profile.countryCode, year: start, value: r.first },
        { snapshot, iso: r.profile.countryCode, year: end, value: r.last },
      ]);
    }),
  );
}

export function profileSample(id: string) {
  const { snapshot, values } = series(id);
  const year = studiesForSeries(id)[0]![1].end;
  const points = profilesSorted().map(({ countryCode: iso }) => ({
    snapshot,
    iso,
    year,
    value: values.get(iso + '-' + year),
  }));
  return {
    year,
    covered: points.filter((p) => p.value != null).length,
    total: points.length,
    csv: csv(points),
  };
}
