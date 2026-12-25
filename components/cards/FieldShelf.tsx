'use client';
import { useState, type ReactNode } from 'react';
import Link from 'next/link';

export function FieldShelf({
  crops,
  fertilizers,
}: {
  crops: ReactNode;
  fertilizers: ReactNode;
}) {
  const [active, setActive] = useState(0);
  return (
    <section aria-label="Crop and fertilizer profiles">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-serif text-2xl font-bold text-forest-950 sm:text-3xl">
          Field guides
        </h2>
        <div
          role="group"
          aria-label="Guide type"
          className="inline-flex gap-1 rounded-xl bg-parchment-100 p-1"
        >
          {['Crops', 'Fertilizers'].map((name, i) => (
            <button
              type="button"
              className={
                'min-h-11 rounded-lg px-5 text-sm font-semibold ' +
                (active === i
                  ? 'bg-forest-800 text-white'
                  : 'text-forest-900 hover:bg-white')
              }
              key={name}
              onClick={() => setActive(i)}
              aria-pressed={i === active}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <ul className="grid gap-4 md:grid-cols-3">
        {active ? fertilizers : crops}
      </ul>
      <Link
        href={active ? '/fertilizers' : '/crops'}
        className="mt-4 inline-flex min-h-11 items-center font-semibold text-forest-800 underline underline-offset-4"
      >
        {active ? 'All fertilizers' : 'All crops'} →
      </Link>
    </section>
  );
}
