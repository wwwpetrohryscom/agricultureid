'use client';
import { useEffect, useState } from 'react';
import { seasonExplorerPath } from '@/lib/calendars/overlap';
import type { HarvestRecord } from '@/lib/calendars/explorer';
export type Choice = {
  crop: string;
  name: string;
  countries: number;
  records: number;
};

export function useCropRecords(choice: Choice, ready: boolean) {
  const { crop } = choice;
  const [retry, setRetry] = useState(0);
  const [loaded, setLoaded] = useState<{
    key: string;
    rows?: HarvestRecord[];
  }>();
  useEffect(() => {
    if (!ready) return;
    const controller = new AbortController();
    fetch(seasonExplorerPath + '/records/' + crop + '.json', {
      signal: controller.signal,
    })
      .then(async (res) => {
        if (!res.ok) throw Error();
        const rows: HarvestRecord[] = await res.json();
        if (
          !Array.isArray(rows) ||
          rows.length !== choice.records ||
          !rows.every(
            (r) => r.crop === crop && r.id && r.code && r.country && r.place,
          )
        )
          throw Error();
        if (!controller.signal.aborted) setLoaded({ key: crop, rows });
      })
      .catch(() => {
        if (!controller.signal.aborted) setLoaded({ key: crop });
      });
    return () => controller.abort();
  }, [crop, ready, retry, choice.records]);
  const data = loaded?.key === crop ? loaded : undefined;
  return {
    data,
    reload: () => {
      setLoaded(undefined);
      setRetry((v) => v + 1);
    },
  };
}
