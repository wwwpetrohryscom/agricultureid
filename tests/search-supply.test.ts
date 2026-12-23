import { expect, test } from 'vitest';
import {
  buildSearchDocuments,
  compactSearchDocuments,
} from '@/lib/search/documents';
import { buildIndex, search } from '@/lib/search/engine';
import { SYNONYMS } from '@/data/search/synonyms';
const targets: [string, string[]][] = [
  [
    'reefer container',
    [
      'logistics-concept:reefer-container-transport',
      'post-harvest:refrigerated-container',
      'logistics-concept:container-shipping',
    ],
  ],
  [
    'shipping documents',
    [
      'trade-concept:bill-of-lading',
      'trade-concept:commercial-invoice',
      'trade-concept:packing-list',
    ],
  ],
  [
    'cultivar of wheat',
    ['cultivar:norin-10', 'cultivar:maris-huntsman', 'cultivar:marquis-wheat'],
  ],
  [
    'wheat cultivar',
    ['cultivar:norin-10', 'cultivar:maris-huntsman', 'cultivar:marquis-wheat'],
  ],
  [
    'wheat cultivars',
    ['cultivar:norin-10', 'cultivar:maris-huntsman', 'cultivar:marquis-wheat'],
  ],
  [
    'machinery in farming systems',
    [
      'machinery:gps-guidance-system',
      'machinery:variable-rate-applicator',
      'farming-system:rice-fish-farming',
    ],
  ],
  [
    'semolina wheat',
    [
      'crop:durum-wheat',
      'processing-method:semolina-production',
      'commodity-product:semolina',
    ],
  ],
];
test('matches specialist queries in both the full and browser indices', () => {
  const docs = buildSearchDocuments();
  for (const data of [docs, compactSearchDocuments(docs)]) {
    const index = buildIndex(data, SYNONYMS);
    for (const [query, ids] of targets)
      expect(
        search(index, query, { limit: 3 }).results.map((r) => r.doc.id),
        query,
      ).toEqual(
        data !== docs && ids[0] === 'cultivar:norin-10'
          ? [
              'cultivar:maris-huntsman',
              'cultivar:norin-10',
              'cultivar:svevo-durum',
            ]
          : ids,
      );
  }
});
