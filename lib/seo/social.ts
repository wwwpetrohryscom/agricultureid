import { createHash } from 'node:crypto';
import { SITE } from '@/lib/site';

export const dimensions = { width: 1200, height: 630 } as const;

// Change this revision when updating the artwork. Both the static export
// and the page metadata use this key, including client-side navigation.
export function socialImage(path: string, title: string) {
  const key = createHash('sha256')
    .update(JSON.stringify(['fields-1', path, title]))
    .digest('hex')
    .slice(0, 20);
  return {
    url: SITE.url + '/social/' + key + '.png',
    ...dimensions,
    type: 'image/png',
    alt: title,
  };
}
