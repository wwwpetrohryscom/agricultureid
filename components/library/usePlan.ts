'use client';
import { hasFarm } from '@/lib/library/operations';
import { useState, useEffect, useRef } from 'react';
import {
  readPlan,
  blankPlan,
  PLAN_KEY,
  type Plan,
} from '@/lib/library/planner';
const warning =
  'Browser storage is unavailable or full. Nothing was saved. Check your browser settings and try again.';
export function usePlan() {
  const [snapshot, setSnapshot] = useState<{
    plan: Plan;
    raw: string | null;
  }>();
  const [error, setError] = useState('');
  const [changed, setChanged] = useState(0);
  const previous = useRef<string | null | undefined>(undefined);
  useEffect(() => {
    function refresh() {
      try {
        const raw = window.localStorage.getItem(PLAN_KEY);
        if (raw === previous.current) return;
        if (previous.current !== undefined) setChanged((c) => c + 1);
        try {
          const plan = readPlan(raw);
          previous.current = raw;
          setSnapshot({ raw, plan });
          setError('');
        } catch {
          previous.current = undefined;
          setSnapshot(undefined);
          setError(
            'The saved plan could not be read. Its contents have been left untouched.',
          );
        }
      } catch {
        previous.current = undefined;
        setSnapshot(undefined);
        setError(warning);
      }
    }
    function sync(e: StorageEvent) {
      if (e.key === PLAN_KEY || e.key === null) refresh();
    }
    refresh();
    window.addEventListener('storage', sync);
    window.addEventListener('pageshow', refresh);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('pageshow', refresh);
    };
  }, []);
  function save(plan: Plan) {
    if (!snapshot) return false;
    try {
      if (window.localStorage.getItem(PLAN_KEY) !== snapshot.raw) {
        setError(
          'This plan changed in another tab. Refresh the page to see the latest version.',
        );
        return false;
      }
      const raw = hasFarm(plan) ? JSON.stringify(plan) : null;
      const checked = readPlan(raw);
      if (raw === null) window.localStorage.removeItem(PLAN_KEY);
      else window.localStorage.setItem(PLAN_KEY, raw);
      previous.current = raw;
      setSnapshot({ raw, plan: checked });
      setError('');
      return true;
    } catch {
      setError(warning);
      return false;
    }
  }
  return {
    ready: !!snapshot,
    plan: snapshot?.plan ?? blankPlan,
    error,
    save,
    changed,
  };
}
