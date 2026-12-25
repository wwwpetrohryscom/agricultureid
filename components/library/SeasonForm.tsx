'use client';
import { useState } from 'react';
import { realDate } from '@/lib/library/planner';
import { validSeason, type SeasonRecord } from '@/lib/library/rotation';
import { btn, primary, control, title, id } from './PlanForms';
import type { FarmProfile } from './Farm';

export function SeasonForm({
  initial,
  existing,
  rows,
  crops,
  close,
  save,
}: {
  initial: SeasonRecord;
  existing: boolean;
  rows: SeasonRecord[];
  crops: FarmProfile[];
  close: () => void;
  save: (row: SeasonRecord) => void;
}) {
  const [crop, setCrop] = useState(initial.crop || 'fallow');
  const [error, setError] = useState('');
  const recorded = initial.status === 'recorded';
  return (
    <form
      className="mt-4 grid min-w-0 grid-cols-1 gap-4 rounded-2xl border border-forest-200 bg-forest-50 p-4 text-sm font-semibold text-ink-800 sm:grid-cols-2 sm:p-5 [&_label]:min-w-0"
      autoComplete="off"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const text = (key: string) => String(data.get(key) ?? '').trim();
        const y = text('yield').replace(',', '.');
        if (y && !/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(y))
          return setError(
            'Use a non-negative number for yield, or leave it blank.',
          );
        if (crop === 'choose') return setError('Choose a crop or fallow.');
        const row = {
          ...initial,
          id: initial.id || id(),
          crop: crop === 'fallow' ? '' : crop,
          year: Number(text('year')),
          slot: Number(text('slot')),
          notes: text('notes'),
          sow: text('sow'),
          harvest: text('harvest'),
          yieldTonnes: y ? Number(y) : null,
        };
        if (!validSeason(row, realDate))
          return setError(
            'Check the year, dates and yield. Harvest must be in the selected year and cannot precede sowing.',
          );
        const others = rows.filter(
          (s) => s.id !== row.id && s.year === row.year,
        );
        if (others.some((s) => s.slot === row.slot))
          return setError(
            'That position already has a crop. Choose a different position or edit the existing season.',
          );
        if (
          others.some(
            (s) =>
              s.harvest &&
              row.harvest &&
              (s.harvest < row.harvest
                ? s.slot > row.slot
                : s.harvest > row.harvest && s.slot < row.slot),
          )
        )
          return setError(
            'Choose a position that follows the harvest dates for this year.',
          );
        setError('');
        save(row);
      }}
    >
      <h3 className={title + ' sm:col-span-2'}>
        {recorded
          ? existing
            ? 'Edit field record'
            : 'Record a season'
          : existing
            ? 'Edit planned season'
            : 'Plan a season'}
      </h3>
      <label>
        Harvest year
        <input
          autoFocus
          className={control}
          name="year"
          type="number"
          min={1000}
          max={9999}
          defaultValue={initial.year}
          required
        />
      </label>
      <label>
        Order in year
        <select name="slot" className={control} defaultValue={initial.slot}>
          {Array.from({ length: 12 }, (_, i) => (
            <option key={i} value={i + 1}>
              {i === 0 ? '1 · First crop' : i + 1 + ' · Following crop'}
            </option>
          ))}
        </select>
      </label>
      <label className="sm:col-span-2">
        Crop or fallow
        <select
          value={crop}
          onChange={(e) => setCrop(e.target.value)}
          className={control}
          required
        >
          <option value="choose" disabled>
            Choose a crop
          </option>
          <option value="fallow">Fallow · no crop</option>
          {crops.map((p) => (
            <option key={p.path} value={p.path.slice(7)}>
              {p.title}
            </option>
          ))}
        </select>
      </label>
      {crop !== 'fallow' && (
        <>
          <label>
            Sowing date (optional)
            <input
              className={control}
              type="date"
              name="sow"
              defaultValue={initial.sow}
            />
          </label>
          <label>
            Harvest date (optional)
            <input
              className={control}
              type="date"
              name="harvest"
              defaultValue={initial.harvest}
            />
          </label>
          {recorded && (
            <label className="sm:col-span-2">
              Yield (t/ha, optional)
              <input
                className={control}
                name="yield"
                inputMode="decimal"
                maxLength={18}
                placeholder="e.g. 5.2"
                defaultValue={initial.yieldTonnes ?? ''}
              />
            </label>
          )}
        </>
      )}
      <label className="sm:col-span-2">
        Notes (optional)
        <textarea
          className={control + ' py-2'}
          rows={3}
          name="notes"
          maxLength={1000}
          defaultValue={initial.notes}
        />
      </label>
      <p className="text-sm font-normal leading-6 text-ink-600 sm:col-span-2">
        {recorded
          ? 'Enter actual dates and yield. Leave missing measurements blank.'
          : 'You can copy planned dates to the calendar after saving.'}{' '}
        Season records do not change the current crop or existing tasks.
      </p>
      {error && (
        <p className="text-red-800 sm:col-span-2" role="alert">
          {error}
        </p>
      )}
      <div className="flex flex-wrap gap-2 sm:col-span-2">
        <button type="submit" className={primary}>
          {recorded ? 'Save record' : 'Save season'}
        </button>
        <button type="button" className={btn} onClick={close}>
          Cancel
        </button>
      </div>
    </form>
  );
}
