'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { LIBRARY } from '@/lib/library/store';
import { useConsent } from '@/components/consent/context';
import { syncWebmasterID } from '@/lib/analytics/webmasterid';

/**
 * Consent-gated WebmasterID loader. Renders NOTHING — it injects the tracker
 * imperatively so the script never appears in the server-rendered HTML and is
 * requested only after an explicit analytics opt-in.
 *
 * - undecided or analytics=false → no script is present;
 * - analytics=true → the tracker is injected exactly once
 *   ({@link syncWebmasterID} is idempotent, so re-renders and client-side
 *   navigation never duplicate it);
 * - the effect also runs on leaving My AgricultureID so the stored decision
 *   applies again on public pages.
 *
 * Withdrawal from an active tracker is handled by ConsentProvider with a page
 * reload; this component simply reflects the current flag.
 */
export function Analytics() {
  const { hydrated, state } = useConsent();
  const path = usePathname();
  const privatePage = path === LIBRARY || path === '/compare/custom';

  useEffect(() => {
    // Personal lists use a separate full document, without the analytics SDK.
    if (!hydrated || privatePage) return;
    syncWebmasterID(document, state.analytics);
  }, [hydrated, state.analytics, privatePage]);

  return null;
}
