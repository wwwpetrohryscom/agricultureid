import { isV4 } from './fieldwork';
import { hasFarm, isV3, targetPath } from './operations';
import { PLAN_KEY, readPlan, type Plan } from './planner';
import { KEY, decode, readable, MAX_SAVED, type Entry } from './store';

export const backupLimit = 12 * 1024 * 1024;
type Records = { plan: Plan; saved: Entry[] };
export type Backup = Records & {
  format: 'AgricultureID';
  version: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
  created: string;
};
export type Snapshot = { farm: string | null; library: string | null };
export function capture(store: Storage): Snapshot {
  return { farm: store.getItem(PLAN_KEY), library: store.getItem(KEY) };
}
function savedPages(list: unknown): Entry[] {
  const seen = new Set<string>();
  if (!Array.isArray(list) || list.length > MAX_SAVED)
    throw Error('Invalid collection');
  return list.map((row) => {
    if (
      !row ||
      typeof row.path !== 'string' ||
      !readable(row.path) ||
      seen.has(row.path) ||
      typeof row.title !== 'string' ||
      !row.title.trim() ||
      row.title.length > 240
    )
      throw Error('Invalid bookmark');
    seen.add(row.path);
    return { path: row.path, title: row.title };
  });
}
export function localRecords(snapshot: Snapshot): Records {
  const lib =
    snapshot.library === null ? { saved: [] } : JSON.parse(snapshot.library);
  return { plan: readPlan(snapshot.farm), saved: savedPages(lib.saved) };
}
function fileVersion(plan: Plan) {
  if (
    plan.feeding?.production?.length ||
    plan.feeding?.deliveries?.some((d) => d.quote) ||
    plan.feeding?.lots.some((l) => l.moves.some((m) => m.quote))
  )
    return 10;
  if (
    plan.feeding?.recipes?.length ||
    plan.feeding?.deliveries?.length ||
    plan.feeding?.enterprises?.length
  )
    return 9;
  if (plan.feeding) return 8;
  if (plan.trade?.quality?.length || plan.trade?.contracts?.length) return 7;
  if (plan.trade || plan.books?.some((b) => b.entries.some((e) => e.paidOn)))
    return 6;
  if (
    plan.books?.some(
      (b) =>
        b.targets?.length || b.entries.some((e) => e.category === 'Fertilizer'),
    )
  )
    return 5;
  return isV4(plan) ? 4 : isV3(plan) ? 3 : plan.books?.length ? 2 : 1;
}
export function exportBackup(snapshot: Snapshot): Backup {
  const { plan, saved } = localRecords(snapshot);
  return {
    format: 'AgricultureID',
    version: fileVersion(plan),
    created: new Date().toISOString(),
    plan,
    saved,
  };
}
export function importBackup(text: string, profiles: Set<string>): Backup {
  if (text.length > backupLimit) throw Error('Backup too large');
  const file = JSON.parse(text.replace(/^\uFEFF/, ''));
  if (
    file?.format !== 'AgricultureID' ||
    ![1, 2, 3, 4, 5, 6, 7, 8, 9, 10].includes(file.version) ||
    typeof file.created !== 'string' ||
    new Date(file.created).toISOString() !== file.created ||
    !file.plan
  )
    throw Error('Invalid format');
  const plan = readPlan(JSON.stringify(file.plan));
  if (
    fileVersion(plan) !== file.version ||
    plan.stock?.some(
      (item) => item.target && !profiles.has(targetPath(item)),
    ) ||
    plan.books?.some((b) =>
      b.seeds?.some((s) => !profiles.has('/crops/' + s.crop)),
    ) ||
    plan.books?.some((b) =>
      b.inputs.some((i) => !profiles.has('/fertilizers/' + i.product)),
    )
  )
    throw Error('Invalid budget references');
  const crops = [
    ...plan.fields,
    ...(plan.seasons ?? []),
    ...(plan.trade?.lots ?? []),
    ...(plan.trade?.contracts ?? []),
  ];
  if (
    crops.some((r) => r.crop && !profiles.has('/crops/' + r.crop)) ||
    plan.fields.some((f) => f.soil && !profiles.has('/soils/' + f.soil))
  )
    throw Error('Unknown reference');
  return {
    format: 'AgricultureID',
    version: file.version,
    created: file.created,
    plan,
    saved: savedPages(file.saved),
  };
}
function put(store: Storage, key: string, value: string | null) {
  if (value === null) store.removeItem(key);
  else store.setItem(key, value);
}
export function restore(
  store: Storage,
  expected: Snapshot,
  file: Backup,
  farm: boolean,
  bookmarks: boolean,
) {
  if (!farm && !bookmarks) throw Error('Select at least one group.');
  const current = capture(store);
  if (current.farm !== expected.farm || current.library !== expected.library)
    throw Error('Your data changed after the preview. Select the file again.');
  const nextFarm = farm
    ? hasFarm(file.plan)
      ? JSON.stringify(file.plan)
      : null
    : current.farm;
  // Never import a tracking preference or a Recently Viewed list.
  const lib = decode(current.library);
  const nextLibrary = bookmarks
    ? lib.remember || file.saved.length
      ? JSON.stringify({ ...lib, saved: file.saved })
      : null
    : current.library;
  if (nextLibrary && nextLibrary.length > 500000)
    throw Error('The saved list is too large.');
  const writes = (
    [
      [PLAN_KEY, current.farm, nextFarm],
      [KEY, current.library, nextLibrary],
    ] as const
  ).filter(([, prev, next]) => prev !== next);
  // Free space before growing either value. A single setItem is atomic,
  // but the two stores must be compensated if the second write fails.
  writes.sort(
    (a, b) =>
      (a[2]?.length ?? 0) -
      (a[1]?.length ?? 0) -
      ((b[2]?.length ?? 0) - (b[1]?.length ?? 0)),
  );
  let changed = 0;
  try {
    for (const [key, old, next] of writes) {
      if (store.getItem(key) !== old) throw Error();
      put(store, key, next);
      changed++;
    }
  } catch {
    try {
      for (const [key, old, next] of writes.slice(0, changed).reverse()) {
        if (store.getItem(key) !== next) throw Error();
        put(store, key, old);
      }
    } catch {
      throw Error(
        'Restore interrupted. Check both your plan and bookmarks before continuing.',
      );
    }
    throw Error(
      'Restore failed. Previous data kept. Check browser space and try again.',
    );
  }
}
