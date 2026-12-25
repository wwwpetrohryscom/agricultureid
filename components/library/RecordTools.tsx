'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { btn, control, title } from './PlanForms';
import { box, Buttons, line } from './AccountForms';
import type { Plan } from '@/lib/library/planner';
import type { FarmProfile } from './Farm';
export type RecordsProps = {
  plan: Plan;
  save: (plan: Plan) => boolean;
  profiles: FarmProfile[];
};
export function RecordForm({
  heading,
  submit,
  cancel,
  children,
  commit,
}: {
  heading: string;
  submit: string;
  cancel: () => void;
  children: ReactNode;
  commit: () => string | void;
}) {
  const ref = useRef<HTMLFormElement>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    const form = ref.current;
    if (!form) return;
    form
      .querySelector<HTMLElement>('select,input')
      ?.focus({ preventScroll: true });
    form.scrollIntoView({ block: 'start' });
  }, []);
  return (
    <form
      ref={ref}
      className={box + ' scroll-mt-16'}
      onSubmit={(e) => {
        e.preventDefault();
        setError(commit() || '');
      }}
    >
      <h3 className={title + ' break-words sm:col-span-2'}>{heading}</h3>
      {children}
      <Buttons text={submit} error={error} cancel={cancel} />
    </form>
  );
}
export function RowActions({
  name,
  edit,
  remove,
  warning,
}: {
  name: string;
  edit: () => void;
  remove: () => void;
  warning?: string;
}) {
  const [confirm, setConfirm] = useState(false);
  if (confirm)
    return (
      <div className="w-full break-words rounded-xl bg-amber-50 p-3 text-sm text-amber-950">
        Delete {name}? {warning}
        <div className="mt-2 flex flex-wrap gap-2">
          <button
            className={btn + ' text-red-800'}
            onClick={() => {
              setConfirm(false);
              remove();
            }}
          >
            Confirm delete
          </button>
          <button className={btn} onClick={() => setConfirm(false)}>
            Cancel
          </button>
        </div>
      </div>
    );
  return (
    <div className={line}>
      <button className={btn} aria-label={'Edit ' + name} onClick={edit}>
        Edit
      </button>
      <button
        className={btn + ' text-red-800'}
        aria-label={'Delete ' + name}
        onClick={() => setConfirm(true)}
      >
        Delete
      </button>
    </div>
  );
}
export function ProfileSelect({
  kind,
  profiles,
  value,
  change,
  optional = false,
}: {
  kind: 'Crop' | 'Fertilizer';
  profiles: FarmProfile[];
  value: string;
  change: (key: string) => void;
  optional?: boolean;
}) {
  const prefix = kind === 'Crop' ? '/crops/' : '/fertilizers/';
  return (
    <label>
      {kind}
      {optional ? ' (optional)' : ''}
      <select
        className={control}
        value={value}
        onChange={(e) => change(e.target.value)}
      >
        <option value="">{optional ? 'No link' : 'Choose a crop'}</option>
        {profiles
          .filter((p) => p.path.startsWith(prefix))
          .map((p) => (
            <option key={p.path} value={p.path.slice(prefix.length)}>
              {p.title}
            </option>
          ))}
      </select>
    </label>
  );
}
export const asText = (n: number | null | undefined) =>
  n == null ? '' : String(n);
export const retry = 'Could not save. Check the message above before retrying.';
