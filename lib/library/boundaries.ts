import { Geodesic } from 'geographiclib-geodesic';

// WGS84, longitude before latitude, with an implicit closing edge.
export type Point = [number, number];
export type Boundary = { field: string; points: Point[] };
export const maxCorners = 256;
export function isPoint(p: unknown): p is Point {
  return (
    Array.isArray(p) &&
    p.length === 2 &&
    Number.isFinite(p[0]) &&
    Math.abs(p[0]) <= 180 &&
    Number.isFinite(p[1]) &&
    Math.abs(p[1]) <= 85
  );
}
function side([x, y]: Point, b: Point, c: Point) {
  return Math.sign((b[0] - x) * (c[1] - y) - (b[1] - y) * (c[0] - x));
}
function overlap(a: number, b: number, c: number, d: number) {
  return (
    Math.max(Math.min(a, b), Math.min(c, d)) <=
    Math.min(Math.max(a, b), Math.max(c, d))
  );
}
function cross(a: Point, b: Point, c: Point, d: Point) {
  return (
    overlap(a[0], b[0], c[0], d[0]) &&
    overlap(a[1], b[1], c[1], d[1]) &&
    side(a, b, c) * side(a, b, d) <= 0 &&
    side(c, d, a) * side(c, d, b) <= 0
  );
}
export function geometry(points: Point[]) {
  if (
    !Array.isArray(points) ||
    points.length < 3 ||
    points.length > maxCorners ||
    !points.every(isPoint)
  )
    throw Error('Use 3–256 corners within ±85° latitude and ±180° longitude.');
  const xs = points.map((p) => p[0]),
    ys = points.map((p) => p[1]);
  if (
    Math.max(...xs) - Math.min(...xs) > 2 ||
    Math.max(...ys) - Math.min(...ys) > 2
  )
    throw Error(
      'Keep each field within 2° of latitude and longitude, on one side of the date line.',
    );
  if (new Set(points.map((p) => p.join(','))).size !== points.length)
    throw Error(
      'Two corners coincide. Remove the duplicate. The closing edge is automatic.',
    );
  const poly = Geodesic.WGS84.Polygon(false);
  const at = (i: number) => points[i % points.length]!;
  for (let i = 0; i < points.length; i++) {
    const a = at(i),
      b = at(i + 1),
      c = at(i + 2);
    if (
      side(a, b, c) === 0 &&
      (a[0] - b[0]) * (c[0] - b[0]) + (a[1] - b[1]) * (c[1] - b[1]) > 0
    )
      throw Error('Edges cannot double back.');
    for (let j = i + 2; j < points.length; j++) {
      if (i === 0 && j === points.length - 1) continue;
      if (cross(a, b, at(j), at(j + 1)))
        throw Error('Edges cross. Move a corner or undo the last point.');
    }
    poly.AddPoint(a[1], a[0]);
  }
  const { area, perimeter } = poly.Compute(false, true);
  if (!area || Math.abs(area) < 1 || !Number.isFinite(perimeter))
    throw Error('Draw a field of at least 1 m².');
  return { ha: Math.abs(area) / 10000, perimeter };
}
export function toGeoJSON(points: Point[]) {
  geometry(points);
  return JSON.stringify({
    type: 'Feature',
    properties: {},
    geometry: { type: 'Polygon', coordinates: [[...points, points[0]]] },
  });
}
export function fromGeoJSON(raw: string): Point[] {
  const json = JSON.parse(raw.replace(/^\uFEFF/, ''));
  const feature =
    json?.type === 'FeatureCollection' && json.features?.length === 1
      ? json.features[0]
      : json;
  const poly = feature?.type === 'Feature' ? feature.geometry : feature;
  const ring = poly?.coordinates?.[0];
  if (
    poly?.type !== 'Polygon' ||
    poly.coordinates?.length !== 1 ||
    !Array.isArray(ring) ||
    ring.length > maxCorners + 1 ||
    !ring.every(isPoint) ||
    !ring.length ||
    ring[0]!.join(',') !== ring.at(-1)!.join(',')
  )
    throw Error('Choose a single closed 2D Polygon without holes.');
  const points = ring.slice(0, -1);
  geometry(points);
  return points;
}
export function readBoundaries(
  records: Boundary[] | undefined,
  fields: Set<string>,
) {
  if (records === undefined) return [];
  if (!Array.isArray(records)) throw Error('Expected boundary list');
  const seen = new Set<string>();
  return records.map(({ field, points }) => {
    if (!fields.has(field) || seen.has(field))
      throw Error('Invalid field reference');
    seen.add(field);
    geometry(points);
    return { field, points };
  });
}
