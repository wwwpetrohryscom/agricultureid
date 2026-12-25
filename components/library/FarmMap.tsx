'use client';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useRef, useState } from 'react';
import {
  geometry,
  fromGeoJSON,
  toGeoJSON,
  isPoint,
  maxCorners,
  type Point,
} from '@/lib/library/boundaries';
import {
  type Plan,
  type Field,
  hectares,
  replaceById,
} from '@/lib/library/planner';
import { downloadFile } from '@/lib/library/calendar';
import { num } from '@/lib/library/accounts';
import { btn, control, primary, panel, title } from './PlanForms';
import { hint, line } from './AccountForms';
import { retry } from './RecordTools';

type Props = {
  plan: Plan;
  field: Field;
  select: (id: string) => void;
  save: (p: Plan) => boolean;
};
const latlng = ([lng, lat]: Point): L.LatLngTuple => [lat, lng];
function point(p: L.LatLng): Point {
  return [Number(p.lng.toFixed(7)), Number(p.lat.toFixed(7))];
}
const grid = {
  backgroundColor: '#f5f7ea',
  backgroundImage:
    'linear-gradient(#7296812e 1px, transparent 1px),linear-gradient(90deg, #7296812e 1px, transparent 1px)',
  backgroundSize: '32px 32px',
};
function measure(points: Point[]) {
  try {
    return { data: geometry(points) };
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : 'Check the field corners.',
    };
  }
}
function coords(value: string) {
  const s = value.trim().replace(',', '.');
  return /^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s) ? Number(s) : NaN;
}
function fit(map: L.Map, points: Point[]) {
  if (points.length === 1) map.setView(latlng(points[0]!), 17);
  else if (points.length)
    map.fitBounds(points.map(latlng), { padding: [40, 40], maxZoom: 19 });
}
export default function FarmMap({ plan, save, field, select }: Props) {
  const node = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<L.Map>();
  const boundaries = plan.boundaries ?? [];
  const current = boundaries.find((b) => b.field === field.id);
  const [draft, setDraft] = useState<Point[]>();
  const [layers, setLayers] = useState(false),
    [tileError, setTileError] = useState(false);
  const [lat, setLat] = useState(''),
    [lon, setLon] = useState(''),
    [message, setMessage] = useState(''),
    [error, setError] = useState(''),
    [confirm, setConfirm] = useState(false),
    [sync, setSync] = useState(false);
  const [center, setCenter] = useState<Point>([0, 0]);
  const [zoom, setZoom] = useState(16);
  const [pending, setPending] = useState(false);
  const points = draft ?? current?.points ?? [];
  const { data, error: issue } = measure(points);
  const editing = draft !== undefined;
  const first = useRef(current?.points ?? boundaries.flatMap((b) => b.points));
  function clear() {
    setError('');
    setMessage('');
    setConfirm(false);
  }
  function update(next: Point[] | undefined) {
    clear();
    setSync(false);
    setDraft(next);
  }
  function add(p: Point) {
    clear();
    if (!isPoint(p))
      return setError(
        'Use latitude from −85 to 85 and longitude from −180 to 180.',
      );
    if (points.length >= maxCorners)
      return setError('Maximum 256 corners per field.');
    update([...points, p]);
  }
  useEffect(() => {
    if (!node.current) return;
    const m = L.map(node.current, {
      minZoom: 2,
      maxZoom: 21,
      maxBounds: [
        [-85, -180],
        [85, 180],
      ],
      maxBoundsViscosity: 1,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      zoomAnimation: false,
      fadeAnimation: false,
      attributionControl: false,
    }).setView([0, 0], 16);
    L.control.scale({ imperial: false }).addTo(m);
    const position = () => {
      setCenter(point(m.getCenter()));
      setZoom(m.getZoom());
    };
    m.on('moveend', position);
    const observer = new ResizeObserver(() => m.invalidateSize());
    observer.observe(node.current);
    fit(m, first.current);
    position();
    setMap(m);
    return () => {
      observer.disconnect();
      m.remove();
    };
  }, []);
  useEffect(() => {
    if (!map || !layers) return;
    const tiles = L.tileLayer(
      'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        maxNativeZoom: 19,
        maxZoom: 21,
        noWrap: true,
        updateWhenIdle: true,
        keepBuffer: 0,
      },
    );
    tiles.on('tileerror', () => setTileError(true));
    tiles.addTo(map);
    return () => {
      tiles.remove();
    };
  }, [map, layers]);
  useEffect(() => {
    if (!map) return;
    const group = L.layerGroup().addTo(map);
    const draw = (e: L.LeafletMouseEvent) => {
      if (!editing) return;
      if (zoom < 12) {
        setError('Zoom in closer before adding a corner.');
        return;
      }
      add(point(e.latlng));
    };
    map.on('click', draw);
    for (const b of boundaries) {
      if (b.field === field.id) continue;
      L.polygon(b.points.map(latlng), {
        color: '#475d76',
        fillOpacity: 0.16,
        weight: 2,
        interactive: false,
        dashArray: '5 4',
      }).addTo(group);
    }
    const color = points.length > 2 && issue ? '#a23b20' : '#006341';
    if (points.length > 1) {
      const coords = points.map(latlng);
      const style = {
        color,
        fillColor: '#139665',
        fillOpacity: 0.28,
        weight: 3,
        interactive: false,
      };
      (points.length > 2
        ? L.polygon(coords, style)
        : L.polyline(coords, style)
      ).addTo(group);
    }
    if (editing)
      points.forEach((corner, i) => {
        const marker = L.marker(latlng(corner), {
          draggable: true,
          autoPan: false,
          title: 'Corner ' + (i + 1),
          icon: L.divIcon({
            className: '',
            iconSize: [26, 26],
            iconAnchor: [13, 13],
            html:
              '<span style="display:grid;place-items:center;width:26px;height:26px;border-radius:100%;background:#fff;border:2px solid ' +
              color +
              ';color:#12382d;font-weight:700">' +
              (i + 1) +
              '</span>',
          }),
        });
        marker.on('dragend', () => {
          const next = point(marker.getLatLng());
          if (!isPoint(next)) {
            marker.setLatLng(latlng(corner));
            setError('Corner outside map limits.');
            return;
          }
          const copy = [...points];
          copy[i] = next;
          update(copy);
        });
        marker.addTo(group);
      });
    return () => {
      map.off('click', draw);
      group.remove();
    };
  });
  const position: Point = [coords(lon), coords(lat)];
  function centre() {
    clear();
    if (!isPoint(position))
      return setError(
        'Enter both coordinates in decimal degrees, latitude first.',
      );
    map?.setView(latlng(position), 17);
  }
  async function load(file: File) {
    clear();
    setPending(true);
    try {
      if (file.size > 1024 * 1024)
        throw Error('Use a GeoJSON file under 1 MiB.');
      const imported = fromGeoJSON(await file.text());
      update(imported);
      if (map) fit(map, imported);
      setMessage('Preview imported. Check the boundary before saving.');
    } catch (err) {
      setError(
        err instanceof SyntaxError
          ? 'Cannot read this GeoJSON.'
          : err instanceof Error
            ? err.message
            : 'Please check this file.',
      );
    } finally {
      setPending(false);
    }
  }
  function commit(remove = false) {
    if (!remove && (!data || !draft)) return;
    const others = boundaries.filter((b) => b.field !== field.id);
    const fields =
      sync && data && !remove
        ? replaceById(plan.fields, {
            ...field,
            area: Number(
              (data.ha / (field.unit === 'ha' ? 1 : 0.40468564224)).toFixed(6),
            ),
          })
        : plan.fields;
    if (
      !save({
        ...plan,
        fields,
        boundaries: remove ? others : [...others, { field: field.id, points }],
      })
    )
      return setError(retry);
    update(undefined);
    setMessage(
      remove
        ? 'Boundary removed. Field details kept.'
        : 'Boundary saved in this browser.',
    );
  }
  return (
    <div className="mt-4">
      <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <label className="min-w-0 text-sm font-semibold">
          Field
          <select
            className={control}
            disabled={editing || pending}
            value={field.id}
            onChange={(e) => {
              clear();
              const id = e.target.value;
              select(id);
              const b = boundaries.find((b) => b.field === id);
              if (b && map) fit(map, b.points);
            }}
          >
            {plan.fields.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>
        </label>
        <div className="flex flex-wrap gap-2">
          {!editing && (
            <button
              className={primary}
              disabled={pending}
              onClick={() => update(current?.points ?? [])}
            >
              {current ? 'Edit boundary' : '+ Draw boundary'}
            </button>
          )}
          {editing && (
            <button
              className={btn}
              onClick={() => {
                update(undefined);
                if (map && current) fit(map, current.points);
              }}
            >
              Cancel
            </button>
          )}
          {!!points.length && (
            <button className={btn} onClick={() => map && fit(map, points)}>
              Fit field
            </button>
          )}
          {boundaries.length > 1 && !editing && (
            <button
              className={btn}
              onClick={() =>
                map &&
                fit(
                  map,
                  boundaries.flatMap((b) => b.points),
                )
              }
            >
              Fit all
            </button>
          )}
        </div>
      </div>
      <div className="mt-4 grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
        <section className="min-w-0" aria-label="Boundary editor">
          <div className="relative isolate overflow-hidden rounded-2xl border border-forest-200">
            <div
              ref={node}
              role="region"
              aria-label="Interactive field map"
              // Leaflet adds container and touch classes here. Replacing the
              // class attribute during editing would strip its tile sizing rules.
              className="h-[340px] w-full sm:h-[440px]"
              style={{ ...grid, cursor: editing ? 'crosshair' : undefined }}
            />
            <div className="pointer-events-none absolute right-3 top-3 z-[1000] rounded-lg bg-white px-2 py-1 text-xs font-bold text-forest-900 shadow-sm">
              {editing ? 'Drawing · ' + points.length : 'N ↑'} ·{' '}
              {layers ? 'Map' : 'Local grid'}
            </div>
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 z-[500] -translate-x-1/2 -translate-y-1/2 text-xl font-bold text-forest-950"
              aria-hidden="true"
            >
              +
            </div>
            <div className="flex flex-wrap justify-between gap-1 bg-white px-3 py-2 text-xs">
              <span>
                Centre {center[1]}, {center[0]} · z{zoom}
              </span>
              {layers ? (
                <a
                  href="https://www.openstreetmap.org/copyright"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline"
                >
                  © OpenStreetMap contributors
                </a>
              ) : (
                <span>Leaflet · WGS84</span>
              )}
            </div>
          </div>
          {editing && (
            <div className={line + ' mt-2'}>
              <button
                className={btn}
                disabled={zoom < 12}
                onClick={() => add(center)}
              >
                Add centre point
              </button>
              <button
                className={btn + ' disabled:opacity-50'}
                disabled={!points.length}
                onClick={() => update(points.slice(0, -1))}
              >
                Undo point
              </button>
            </div>
          )}
          <p className={hint + ' mt-2'}>
            {editing
              ? 'Tap the map to add at least three corners. Drag the numbered points to adjust. The last edge closes automatically.'
              : 'Drag to pan. Zoom with + and − or pinch. Set the centre below or import a polygon to start.'}{' '}
            {zoom < 12 ? 'Zoom to level 12 or closer to draw.' : ''}
          </p>
          <div className={panel + ' mt-3'}>
            <h3 className={title}>Go to coordinates</h3>
            <div className="mt-2 grid grid-cols-2 gap-2 text-sm font-semibold [&_label]:min-w-0">
              <label>
                Latitude
                <input
                  className={control}
                  value={lat}
                  placeholder="49.12345"
                  onChange={(e) => setLat(e.target.value)}
                />
              </label>
              <label>
                Longitude
                <input
                  className={control}
                  value={lon}
                  placeholder="31.12345"
                  onChange={(e) => setLon(e.target.value)}
                />
              </label>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button className={btn} onClick={centre}>
                Go to centre
              </button>
              {editing && (
                <button
                  className={btn}
                  onClick={() => {
                    if (isPoint(position))
                      map?.setView(latlng(position), Math.max(zoom, 16));
                    add(position);
                  }}
                >
                  Add coordinates
                </button>
              )}
            </div>
            <p className={hint + ' mt-2'}>
              Decimal degrees. A blank grid starts at 0°, 0°. Choose your actual
              location before drawing.
            </p>
          </div>
        </section>
        <div className="min-w-0 space-y-3">
          <section className={panel} aria-label="Field measurements">
            <h3 className={title + ' break-words'}>{field.name}</h3>
            <div
              className="mt-3 rounded-xl bg-forest-900 p-4 text-white"
              aria-live="polite"
            >
              <p className="text-sm">
                {editing ? 'Draft area' : 'Mapped area'}
              </p>
              <p className="mt-1 break-words font-serif text-3xl font-bold">
                {data ? num(data.ha) + ' ha' : '—'}
              </p>
              {data && (
                <p className="mt-1 text-sm">
                  {num(data.ha / 0.40468564224)} ac ·{' '}
                  {num(Number(data.perimeter.toFixed(1)))} m perimeter
                </p>
              )}
              <p className="mt-3 border-t border-white/25 pt-2 text-sm">
                Recorded area · {num(hectares(field))} ha
              </p>
            </div>
            {editing && (
              <>
                <p className={hint + ' mt-2'}>
                  {data
                    ? points.length +
                      ' corners · Estimated from the drawn boundary.'
                    : issue}
                </p>
                {data && (
                  <label className="mt-2 flex items-start gap-2 text-sm">
                    <input
                      type="checkbox"
                      className="mt-1 h-5 w-5 shrink-0 accent-forest-800"
                      checked={sync}
                      onChange={(e) => setSync(e.target.checked)}
                    />
                    Update field area too. Existing budget areas stay fixed.
                    Yield estimates without a budget can change.
                  </label>
                )}
                <button
                  className={primary + ' mt-3 w-full disabled:opacity-50'}
                  disabled={!data || pending}
                  onClick={() => commit()}
                >
                  Save boundary
                </button>
                {!!points.length && (
                  <details className="mt-2">
                    <summary className="cursor-pointer py-3 font-semibold">
                      Corners ({points.length})
                    </summary>
                    <ol className="max-h-60 overflow-auto">
                      {points.map((p, i) => (
                        <li className={line + ' text-xs'} key={i}>
                          <button
                            className="min-h-11 underline"
                            onClick={() => map?.panTo(latlng(p))}
                          >
                            {i + 1}. {p[1]}, {p[0]}
                          </button>
                          <button
                            aria-label={'Remove corner ' + (i + 1)}
                            className="min-h-11 text-red-800"
                            onClick={() =>
                              update(points.filter((_, idx) => idx !== i))
                            }
                          >
                            Remove
                          </button>
                        </li>
                      ))}
                    </ol>
                  </details>
                )}
              </>
            )}
            {!editing && current && (
              <>
                <button
                  className={btn + ' mt-3 w-full'}
                  onClick={() =>
                    downloadFile(
                      'field-boundary.geojson',
                      toGeoJSON(current.points),
                      'application/geo+json',
                    )
                  }
                >
                  Download GeoJSON
                </button>
                {confirm ? (
                  <div className="mt-2 text-sm">
                    Remove this boundary? Your field will remain.
                    <div className={line + ' mt-2'}>
                      <button
                        className={btn + ' text-red-800'}
                        onClick={() => commit(true)}
                      >
                        Confirm removal
                      </button>
                      <button className={btn} onClick={clear}>
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    className="mt-2 min-h-11 text-sm font-semibold text-red-800"
                    onClick={() => setConfirm(true)}
                  >
                    Remove boundary
                  </button>
                )}
              </>
            )}
            {!editing && (
              <label className="mt-3 block text-sm font-semibold">
                Import GeoJSON
                <input
                  type="file"
                  accept=".geojson,.json"
                  disabled={pending}
                  className="mt-2 block min-h-11 w-full min-w-0 text-xs"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    e.target.value = '';
                    if (f) void load(f);
                  }}
                />
              </label>
            )}
            <p className={hint}>
              One 2D polygon without holes, up to 256 corners. For planning
              only. GeoJSON and backups contain coordinates.
            </p>
          </section>
          <section className={panel}>
            <h3 className={title}>Map background</h3>
            <p className={hint + ' my-2'}>
              The grid works locally. Turning on OpenStreetMap sends your
              visible area, IP address and site origin to its tile servers. Your
              field names stay in this browser.
            </p>
            <button
              className={btn}
              aria-pressed={layers}
              onClick={() => {
                setTileError(false);
                if (
                  !layers &&
                  !points.length &&
                  !boundaries.length &&
                  !center[0] &&
                  !center[1]
                )
                  map?.setZoom(2);
                setLayers(!layers);
              }}
            >
              {layers ? 'Switch to local grid' : 'Show OpenStreetMap'}
            </button>
            {layers && tileError && (
              <p className={hint} role="status">
                Some map tiles are unavailable. Use the local grid or try again
                later.
              </p>
            )}
          </section>
          <a href="#field-operations" className={btn}>
            Field operations →
          </a>
        </div>
      </div>
      {(error || message) && (
        <p
          role={error ? 'alert' : 'status'}
          className={
            'sticky bottom-4 z-10 mt-3 rounded-xl p-3 text-sm shadow ' +
            (error ? 'bg-amber-100 text-amber-950' : 'bg-forest-900 text-white')
          }
        >
          {error || message}
        </p>
      )}
    </div>
  );
}
