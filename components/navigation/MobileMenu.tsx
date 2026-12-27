'use client';
import { useEffect, useRef, useState } from 'react';
import { SiteLink } from './SiteLink';
import type { Destination } from '@/lib/navigation';
export function MobileMenu({
  links,
  groups,
}: {
  links: Destination[];
  groups: { id: string; title: string; links: Destination[] }[];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const media = window.matchMedia('(min-width:1024px)');
    const resize = () => {
      if (media.matches) dialog.current?.close();
    };
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    media.addEventListener('change', resize);
    return () => {
      document.body.style.overflow = old;
      media.removeEventListener('change', resize);
    };
  }, [open]);
  const close = () => dialog.current?.close();
  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls="mobile-menu"
        onClick={(event) => {
          // WebKit does not always focus a tapped button. Give the native
          // dialog a reliable focus target to restore on dismissal.
          event.currentTarget.focus({ preventScroll: true });
          dialog.current?.showModal();
          setOpen(true);
        }}
        className="flex h-11 w-11 items-center justify-center rounded-lg text-forest-950 hover:bg-forest-50"
      >
        <span className="sr-only">Open menu</span>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M3 5h18M3 12h18M3 19h18" />
        </svg>
      </button>
      <dialog
        id="mobile-menu"
        ref={dialog}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        aria-label="Site menu"
        className="m-0 ml-auto h-dvh max-h-dvh w-full max-w-md overflow-y-auto overscroll-contain bg-white text-ink-900 backdrop:bg-forest-950/50"
      >
        <div className="min-h-full px-4 pb-8">
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ink-100 bg-white py-3">
            <span className="font-serif text-xl font-bold text-forest-900">
              AgricultureID
            </span>
            <button
              type="button"
              onClick={close}
              className="rounded-md px-3 py-3 text-sm font-medium text-forest-900"
            >
              Close menu ✕
            </button>
          </div>
          <nav aria-label="Quick links" className="my-4 grid grid-cols-2 gap-2">
            {links.map((l) => (
              <SiteLink
                href={l.href}
                key={l.href}
                onClick={close}
                className="rounded-lg bg-forest-50 px-3 py-3 text-sm font-semibold text-forest-900"
              >
                {l.label}
              </SiteLink>
            ))}
            <SiteLink
              href="/my-agricultureid"
              onClick={close}
              className="rounded-lg bg-forest-800 px-3 py-3 text-sm font-semibold text-white"
            >
              My AgricultureID
            </SiteLink>
          </nav>
          <SiteLink
            href="/explore"
            className="flex items-center justify-between rounded-lg bg-forest-800 px-4 py-3 font-semibold text-white"
            onClick={close}
          >
            All topics <span aria-hidden="true">→</span>
          </SiteLink>
          <a
            className="flex items-center justify-between rounded-lg bg-forest-50 p-3 font-semibold text-forest-900"
            href={'/my-agricultureid#farm'}
            onClick={close}
          >
            My Farm Dashboard <span aria-hidden="true">→</span>
          </a>
          <div className="my-2 grid grid-cols-[2fr_3fr] gap-2 text-sm text-forest-900">
            <a
              className="flex min-h-11 items-center justify-center rounded-lg border border-forest-100 font-semibold"
              onClick={close}
              href="/my-agricultureid#fields"
            >
              My Fields
            </a>
            <a
              className="flex min-h-11 items-center justify-center rounded-lg border border-forest-100 font-semibold"
              onClick={close}
              href="/my-agricultureid#calendar"
            >
              My Farm Calendar
            </a>
            <a
              className="flex min-h-11 items-center justify-center rounded-lg border border-forest-100 px-1 text-center font-semibold"
              onClick={close}
              href="/my-agricultureid#history"
            >
              Field history
            </a>
            <a
              className="flex min-h-11 items-center justify-center rounded-lg border border-forest-100 px-1 text-center font-semibold"
              onClick={close}
              href="/my-agricultureid#rotation"
            >
              Crop rotation
            </a>
            {(
              [
                ['seed-plan', 'Seed plan'],
                ['fertilizer-plan', 'Fertilizer plan'],
                ['soil-tests', 'Soil tests'],
                ['inventory', 'Inventory'],
                ['farm-map', 'Farm map'],
                ['field-operations', 'Field operations'],
                ['machinery', 'Machinery'],
                ['fuel-tracker', 'Fuel tracker'],
                ['costs', 'Farm costs'],
                ['budget-planner', 'Budget planner'],
                ['analytics', 'Farm analytics'],
                ['economics', 'Farm economics'],
                ['yields', 'Yield analytics'],
                ['reports', 'Farm reports'],
              ] as const
            ).map(([id, label]) => (
              <a
                key={id}
                className="flex min-h-11 items-center justify-center rounded-lg border border-forest-100 px-1 text-center font-semibold"
                onClick={close}
                href={'/my-agricultureid#' + id}
              >
                {label}
              </a>
            ))}
            <a
              className="flex min-h-11 items-center justify-center rounded-lg border border-forest-100 text-center font-semibold"
              onClick={close}
              href="/my-agricultureid#backup"
            >
              Backup &amp; Restore
            </a>
          </div>
          {groups.map((g) => (
            <details key={g.id} className="border-b border-ink-100">
              <summary className="cursor-pointer py-4 font-medium text-forest-950">
                {g.title}
              </summary>
              {g.links
                .filter((l) => l.href !== '/journal')
                .map((l) => (
                  <SiteLink
                    href={l.href}
                    key={l.href}
                    className="block rounded-md px-4 py-3 text-sm text-forest-800 hover:bg-forest-50"
                    onClick={close}
                  >
                    {l.label}
                  </SiteLink>
                ))}
            </details>
          ))}
        </div>
      </dialog>
    </div>
  );
}
