'use client';
import { useState } from 'react';
import { calendarFile, downloadFile } from '@/lib/library/calendar';
import { realDate, type Job, type Field } from '@/lib/library/planner';
import { btn, primary, panel, control, title } from './PlanForms';

export function CalendarExport({
  tasks,
  fields,
  month,
  field,
  openOnly,
}: {
  tasks: Job[];
  fields: Field[];
  month: string;
  field?: Field;
  openOnly: boolean;
}) {
  const [show, setShow] = useState(false);
  const [period, setPeriod] = useState('all'),
    [start, setStart] = useState(''),
    [end, setEnd] = useState('');
  const [names, setNames] = useState(true),
    [notice, setNotice] = useState('');
  if (!show)
    return (
      <button
        className={btn}
        onClick={() => {
          setShow(true);
          setNotice('');
        }}
      >
        Export calendar (.ics)
      </button>
    );
  const invalid =
    period === 'range' && (!realDate(start) || !realDate(end) || start > end);
  const selected = invalid
    ? []
    : tasks.filter(
        (t) =>
          period === 'all' ||
          (period === 'month'
            ? t.day.startsWith(month + '-')
            : t.day >= start && t.day <= end),
      );
  return (
    <section
      className={panel + ' mt-2 w-full bg-forest-50 text-sm font-normal'}
      aria-label="My Farm Calendar Export"
    >
      <h3 className={title}>My Farm Calendar Export</h3>
      <p className="mt-2 break-words">
        {field?.name ?? 'All fields and general tasks'} ·{' '}
        {openOnly ? 'Open tasks only' : 'Open and completed tasks'}
      </p>
      <div className="mt-3 grid min-w-0 gap-3 sm:grid-cols-3">
        <label className="min-w-0">
          Export period
          <select
            className={control}
            value={period}
            onChange={(e) => {
              setPeriod(e.target.value);
              setNotice('');
            }}
          >
            <option value="all">All dates</option>
            <option value="month">Displayed month · {month}</option>
            <option value="range">Date range</option>
          </select>
        </label>
        {period === 'range' && (
          <>
            <label className="min-w-0">
              From
              <input
                className={control}
                type="date"
                value={start}
                onChange={(e) => {
                  setStart(e.target.value);
                  setNotice('');
                }}
              />
            </label>
            <label className="min-w-0">
              Through
              <input
                className={control}
                type="date"
                value={end}
                onChange={(e) => {
                  setEnd(e.target.value);
                  setNotice('');
                }}
              />
            </label>
          </>
        )}
      </div>
      <label className="mt-2 flex min-h-11 items-center gap-2">
        <input
          type="checkbox"
          checked={names}
          className="h-5 w-5 accent-forest-800"
          onChange={(e) => setNames(e.target.checked)}
        />
        Include field names
      </label>
      <p className="text-ink-700">
        Import this file into Google Calendar, Apple Calendar or Outlook. Each
        task becomes an all-day event. Task titles remain visible. Later edits
        do not sync. Reimporting may create duplicates.
      </p>
      <p className="mt-3 font-semibold" role="status">
        {invalid
          ? 'Choose a start and end date in order.'
          : selected.length
            ? selected.length + (selected.length === 1 ? ' event' : ' events')
            : 'No tasks in this selection.'}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          disabled={!selected.length}
          className={primary + ' disabled:opacity-50'}
          onClick={() => {
            try {
              downloadFile(
                'agricultureid-calendar.ics',
                calendarFile(selected, fields, names),
                'text/calendar',
              );
              setNotice('Calendar file prepared. Check your downloads.');
            } catch {
              setNotice(
                'Could not prepare your calendar. Check browser downloads.',
              );
            }
          }}
        >
          Download ICS
        </button>
        <button className={btn} onClick={() => setShow(false)}>
          Close export
        </button>
      </div>
      {notice && (
        <p role="status" className="mt-3">
          {notice}
        </p>
      )}
    </section>
  );
}
