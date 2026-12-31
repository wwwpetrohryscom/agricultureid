import { useState } from 'react';
import { currencies } from '@/lib/library/accounts';
import { btn, control, panel } from './PlanForms';
export const grid =
  'mt-3 grid min-w-0 gap-3 text-sm font-semibold sm:grid-cols-2 lg:grid-cols-3 [&_label]:min-w-0';
export const box = panel + ' mt-4 space-y-3 break-words';
export const muted = 'text-sm leading-6 text-ink-600';
export const actions = 'flex flex-wrap items-end gap-2';
export const label = (s: string) =>
  s.replace(/-/g, ' ').replace(/^./, (x) => x.toUpperCase());

export function input(form: HTMLFormElement, name: string) {
  return (form.elements.namedItem(name) as HTMLInputElement).value.trim();
}
export function optional(form: HTMLFormElement, name: string) {
  return input(form, name) === '' ? null : Number(input(form, name));
}
export function N({
  name,
  value,
  caption,
  min = 0,
  max = 1e9,
  step = 0.001,
  optional = false,
}: {
  name: string;
  value?: number | null;
  caption: string;
  min?: number;
  max?: number;
  step?: number;
  optional?: boolean;
}) {
  return (
    <label>
      {caption}
      <input
        className={control}
        name={name}
        type="number"
        inputMode={step === 1 ? 'numeric' : 'decimal'}
        min={min}
        max={max}
        step={step}
        defaultValue={value ?? ''}
        required={!optional}
      />
    </label>
  );
}
export function Currency({ initial }: { initial?: string }) {
  return (
    <label>
      Currency
      <select
        name="currency"
        defaultValue={initial ?? 'USD'}
        className={control}
      >
        {currencies.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>
    </label>
  );
}
export function Text({
  name,
  value,
  caption,
  required = false,
}: {
  name: string;
  value?: string;
  caption: string;
  required?: boolean;
}) {
  return (
    <label>
      {caption}
      <input
        name={name}
        maxLength={100}
        defaultValue={value}
        required={required}
        className={control}
      />
    </label>
  );
}
export function Remove({ name, run }: { name: string; run: () => void }) {
  const [confirm, set] = useState(false);
  return confirm ? (
    <div className={actions}>
      <button
        className={btn + ' text-red-800'}
        onClick={() => {
          run();
          set(false);
        }}
      >
        Confirm removal
      </button>
      <button className={btn} onClick={() => set(false)}>
        Keep
      </button>
    </div>
  ) : (
    <button
      className={btn}
      aria-label={'Remove ' + name}
      onClick={() => set(true)}
    >
      Remove
    </button>
  );
}
export function Summary({ items }: { items: [string, string][] }) {
  return (
    <dl className="my-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
      {items.map(([k, v]) => (
        <div key={k} className="min-w-0 rounded-lg bg-forest-50 p-3">
          <dt className="text-xs text-ink-600">{k}</dt>
          <dd className="mt-1 break-words font-bold text-forest-950">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
