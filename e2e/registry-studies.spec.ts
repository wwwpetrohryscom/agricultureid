import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import {
  registryStudies,
  registryStudyPath,
  registryCsv,
} from '../lib/registries/studies';
test.use({ viewport: { width: 320, height: 845 } });
test.describe('registers without scripts', () => {
  test.use({ javaScriptEnabled: false });
  for (const study of registryStudies) {
    test(study.slug, async ({ page }) => {
      await page.goto(registryStudyPath(study));
      const panel = page.locator('section[aria-labelledby="registry-study"]');
      await expect(panel.locator('article dl:visible')).toHaveCount(2);
      await expect(
        panel.locator('a[href="/journal/guides/' + study.journal + '"]'),
      ).toHaveCount(1);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(320);
      const file = page.waitForEvent('download');
      await panel
        .getByRole('link', { name: 'Download comparison CSV' })
        .click();
      const download = await file;
      expect(download.suggestedFilename()).toBe(study.slug + '.csv');
      expect((await readFile(await download.path(), 'utf8')).trim()).toBe(
        registryCsv(study).trim(),
      );
      await page.setViewportSize({ width: 1150, height: 845 });
      await expect(panel.locator('tbody tr:visible')).toHaveCount(3);
      for (const r of study.rows)
        await expect(
          panel.locator('a[href="/agricultural-registries/' + r.slug + '"]'),
        ).toHaveCount(1);
    });
  }
});
test('reader links are fixed, explicit and independent of page parameters', async ({
  page,
}) => {
  const requests: string[] = [];
  page.on('request', (r) => {
    if (
      /(google\.com|claude\.ai|chatgpt\.com|perplexity\.ai|grok\.com)\//.test(
        r.url(),
      )
    )
      requests.push(r.url());
  });
  await page.goto('/tools/packaging-quantity-estimator?total=1193#calculator');
  await page.getByRole('button', { name: 'Reject analytics' }).click();
  await page.getByRole('button', { name: 'Load example' }).click();
  const panel = page.locator('footer aside[data-nosnippet]');
  await panel.locator('summary').click();
  const q = await panel.locator('details p').first().textContent();
  const urls = await panel
    .locator('a')
    .evaluateAll((nodes) => nodes.map((a) => a.getAttribute('href')!));
  expect(urls).toHaveLength(6);
  for (const url of urls.slice(0, 5))
    expect(new URL(url).searchParams.get('q')).toBe(q);
  expect(urls[5]).toBe(
    'https://www.google.com/preferences/favorites?q=agricultureid.com',
  );
  expect(urls.join('')).not.toContain('1193');
  expect(requests).toEqual([]);
});
