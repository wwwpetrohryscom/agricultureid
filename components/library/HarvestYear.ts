import { createContext, useContext } from 'react';
// In-memory selection shared across dashboard, plans, budgets and reports.
export const HarvestYear = createContext<{
  year?: number;
  requested?: string;
  request?: (id: string) => void;
  choose: (year?: number) => void;
}>({ choose: () => {} });
export function useHarvestYear(now: number) {
  const { year, choose } = useContext(HarvestYear);
  return { chosen: year ?? now, choose, selected: year !== undefined };
}
