'use client';
import { useState } from 'react';
import {
  areaValue,
  realDate,
  jobs,
  type Job,
  type Field,
} from '@/lib/library/planner';
import type { FarmProfile } from './Farm';
import { useLibrary } from './LibraryControls';

export const btn =
  'inline-flex min-h-11 items-center justify-center rounded-lg border border-forest-100 bg-white px-3 py-2 text-sm font-semibold text-forest-900 hover:bg-forest-50';
export const primary =
  'inline-flex min-h-11 items-center justify-center rounded-lg bg-forest-800 px-4 py-2 text-sm font-semibold text-white hover:bg-forest-900';
export const control =
  'mt-1 block min-h-12 w-full min-w-0 max-w-full overflow-hidden text-ellipsis rounded-lg border border-ink-200 bg-white px-2.5 py-2 text-base font-normal text-ink-900';
export const panel =
  'min-w-0 rounded-2xl border border-forest-100 bg-white p-4 sm:p-5';
export const title = 'font-serif text-xl font-bold text-forest-950';
const formBox =
  'mt-4 grid min-w-0 grid-cols-1 gap-4 rounded-2xl border border-forest-200 bg-forest-50 p-4 text-sm font-semibold text-ink-800 sm:grid-cols-2 sm:p-5 [&_label]:min-w-0';
export const id = () => crypto.randomUUID();
const slug = (p: FarmProfile) => p.path.split('/')[2]!;
function Actions({
  cancel,
  error,
  save,
}: {
  cancel: () => void;
  error: string;
  save: string;
}) {
  return (
    <div className="sm:col-span-2">
      {error && (
        <p role="alert" className="mb-3 text-red-800">
          {error}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <button className={primary} type="submit">
          {save}
        </button>
        <button type="button" className={btn} onClick={cancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}
export function FieldForm({
  existing,
  profiles,
  others,
  save,
  cancel,
}: {
  existing?: Field;
  profiles: FarmProfile[];
  others: Field[];
  save: (f: Field, tasks: Job[]) => void;
  cancel: () => void;
}) {
  const [error, setError] = useState('');
  const { saved } = useLibrary();
  const crops = profiles.filter((x) => x.path.startsWith('/crops/'));
  const favorites = crops.filter((x) => saved.some((s) => s.path === x.path));
  const options = (list: FarmProfile[]) =>
    list.map((x) => (
      <option key={x.path} value={slug(x)}>
        {x.title}
      </option>
    ));
  return (
    <form
      className={formBox}
      autoComplete="off"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const val = (k: string) => String(data.get(k) ?? '').trim();
        const name = val('name'),
          area = areaValue(val('area')),
          sow = val('sow'),
          harvest = val('harvest');
        if (!name) return setError('Enter a field name.');
        if (
          others.some(
            (f) =>
              f.id !== existing?.id &&
              f.name.toLowerCase() === name.toLowerCase(),
          )
        )
          return setError(
            'Choose a different name. You already have a field with this name.',
          );
        if (!area)
          return setError(
            'Enter an area greater than zero. Use a point or comma for decimals.',
          );
        if ((sow && !realDate(sow)) || (harvest && !realDate(harvest)))
          return setError('Enter a valid calendar date.');
        if (sow && harvest && sow > harvest)
          return setError(
            'Harvest must be on or after sowing. For winter crops, check the harvest year.',
          );
        const field = {
          id: existing?.id ?? id(),
          name,
          area,
          unit: val('unit') === 'ac' ? ('ac' as const) : ('ha' as const),
          crop: val('crop'),
          soil: val('soil'),
        };
        const tasks: Job[] = [];
        for (const [kind, day] of [
          ['Sowing', sow],
          ['Harvest', harvest],
        ] as const)
          if (day)
            tasks.push({
              id: id(),
              field: field.id,
              day,
              kind,
              label: kind,
              done: false,
            });
        setError('');
        save(field, tasks);
      }}
    >
      <h3 className={title + ' sm:col-span-2'}>
        {existing ? 'Edit field' : 'New field'}
      </h3>
      <label>
        Field name
        <input
          autoFocus
          className={control}
          name="name"
          required
          maxLength={80}
          defaultValue={existing?.name}
          placeholder="North field"
        />
      </label>
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_6.5rem] gap-2">
        <label>
          Area
          <input
            name="area"
            className={control}
            inputMode="decimal"
            maxLength={18}
            placeholder="12.5"
            required
            defaultValue={existing?.area}
          />
        </label>
        <label>
          Unit
          <select
            name="unit"
            className={control}
            defaultValue={existing?.unit ?? 'ha'}
          >
            <option value="ha">ha</option>
            <option value="ac">acres</option>
          </select>
        </label>
      </div>
      <label>
        Crop
        <select
          className={control}
          name="crop"
          defaultValue={existing?.crop ?? ''}
        >
          <option value="">No crop selected</option>
          {favorites.length > 0 && (
            <optgroup label="My Crops">{options(favorites)}</optgroup>
          )}
          <optgroup label={favorites.length ? 'Other crops' : 'All crops'}>
            {options(crops.filter((x) => !favorites.includes(x)))}
          </optgroup>
        </select>
      </label>
      <label>
        Soil type
        <select
          className={control}
          name="soil"
          defaultValue={existing?.soil ?? ''}
        >
          <option value="">Unknown or mixed</option>
          {options(profiles.filter((x) => x.path.startsWith('/soils/')))}
        </select>
      </label>
      {!existing && (
        <>
          <p className="font-normal text-ink-700 sm:col-span-2">
            Optional dates add tasks to My Farm Calendar. You can edit each task
            later.
          </p>
          <label>
            Planned sowing
            <input
              className={control}
              type="date"
              name="sow"
              min="1000-01-01"
              max="9999-12-31"
            />
          </label>
          <label>
            Planned harvest
            <input
              className={control}
              type="date"
              name="harvest"
              min="1000-01-01"
              max="9999-12-31"
            />
          </label>
        </>
      )}
      <Actions error={error} cancel={cancel} save="Save field" />
    </form>
  );
}

export function JobForm({
  initial,
  fields,
  save,
  cancel,
}: {
  initial: Job;
  fields: Field[];
  save: (j: Job) => void;
  cancel: () => void;
}) {
  const [error, setError] = useState('');
  return (
    <form
      className={formBox}
      autoComplete="off"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const day = String(data.get('day')),
          kind = data.get('kind') as Job['kind'];
        const label = String(data.get('label') ?? '').trim();
        if (!realDate(day)) return setError('Enter a valid date.');
        if (!label && kind === 'Other')
          return setError('Give this task a short name.');
        save({
          ...initial,
          id: initial.id || id(),
          label: label || kind,
          kind,
          field: String(data.get('field') ?? ''),
          day,
        });
      }}
    >
      <h3 className={title + ' sm:col-span-2'}>
        {initial.id ? 'Edit task' : 'New task'}
      </h3>
      <label>
        Date
        <input
          autoFocus
          type="date"
          name="day"
          className={control}
          defaultValue={initial.day}
          required
          min="1000-01-01"
          max="9999-12-31"
        />
      </label>
      <label>
        Field
        <select className={control} name="field" defaultValue={initial.field}>
          <option value="">General</option>
          {fields.map((f) => (
            <option key={f.id} value={f.id}>
              {f.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Activity
        <select name="kind" className={control} defaultValue={initial.kind}>
          {jobs.map((j) => (
            <option key={j}>{j}</option>
          ))}
        </select>
      </label>
      <label>
        Task name
        <input
          name="label"
          className={control}
          defaultValue={initial.label === initial.kind ? '' : initial.label}
          placeholder="Use activity name"
          maxLength={120}
        />
      </label>
      <Actions error={error} cancel={cancel} save="Save task" />
    </form>
  );
}
