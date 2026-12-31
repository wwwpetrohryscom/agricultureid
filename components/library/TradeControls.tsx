'use client';
import type { Trade, stock } from '@/lib/library/trade';
import type { RecordsProps } from './RecordTools';
import { control } from './PlanForms';
import { currencies, num } from '@/lib/library/accounts';
import { decimal } from '@/lib/comparison/nutrient-cost';
export type Desk = RecordsProps & {
  field: string;
  select: (id: string) => void;
  today: string;
  t: Trade;
  inventory: ReturnType<typeof stock>;
  crop: (slug: string) => string;
  place: (key: string) => string;
  name: (key: string) => string;
  commit: (t: Trade, message: string) => string | undefined;
  contract: string;
  deliver: (id: string) => void;
  sell: (lot: string, bin: string) => void;
  notice: (message: string) => void;
};
export const weight = (n: number) => num(n) + ' t';
export const amount = (text: string) => decimal(text) ?? NaN;
export const newest = (a: { day: string }, b: { day: string }) =>
  b.day.localeCompare(a.day);
export function Select({
  label,
  value,
  change,
  options,
  disabled = false,
}: {
  label: string;
  value: string;
  change: (s: string) => void;
  options: [string, string][];
  disabled?: boolean;
}) {
  return (
    <label className="min-w-0 text-sm font-semibold">
      {label}
      <select
        className={control}
        disabled={disabled}
        value={value}
        onChange={(e) => change(e.target.value)}
      >
        {options.map(([key, name]) => (
          <option key={key} value={key}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}
export function Currency({
  value,
  change,
  disabled,
}: {
  value: string;
  change: (s: string) => void;
  disabled?: boolean;
}) {
  return (
    <Select
      label="Currency"
      value={value}
      change={change}
      disabled={disabled}
      options={currencies.map((c) => [c, c])}
    />
  );
}
export function Input({
  label,
  value,
  change,
  date = false,
  max,
}: {
  label: string;
  value: string;
  change: (s: string) => void;
  date?: boolean;
  max?: string;
}) {
  return (
    <label className="min-w-0 text-sm font-semibold">
      {label}
      <input
        className={control + ' appearance-none'}
        type={date ? 'date' : 'text'}
        maxLength={80}
        max={max}
        autoComplete="off"
        value={value}
        onChange={(e) => change(e.target.value)}
      />
    </label>
  );
}
export const binOptions = (d: Desk): [string, string][] => [
  ['', 'Unassigned'],
  ...d.t.bins.map((b): [string, string] => [b.id, b.name]),
];
export const fieldOptions = (d: Desk): [string, string][] =>
  d.plan.fields.map((f) => [f.id, f.name]);
