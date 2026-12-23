import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { countryStudies } from '../lib/comparison/international';
import { datasetSlug } from '../lib/geo/paths';

test.use({ viewport: { width: 320, height: 820 } });
for (const [id, study] of Object.entries(countryStudies)) {
  test('read and download ' + id, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto('/compare/countries/' + id);
    const reject = page.getByRole('button', { name: 'Reject analytics' });
    if (await reject.isVisible()) await reject.click();
    const panel = page.locator(
      'section[aria-labelledby="international-study"]',
    );
    await expect(
      panel.getByRole('heading', { name: study.question }),
    ).toBeVisible();
    await expect(panel.locator('tbody tr')).toHaveCount(
      3 * study.indicators.length,
    );
    await expect(
      panel.locator('a[href="/journal/data/' + study.journal + '"]'),
    ).toHaveCount(1);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(320);
    const event = page.waitForEvent('download');
    await panel.getByRole('link', { name: 'Download comparison CSV' }).click();
    const csv = await event;
    expect(csv.suggestedFilename()).toBe(id + '.csv');
    const rows = (await readFile(await csv.path(), 'utf8'))
      .trim()
      .split('\r\n')
      .slice(1);
    expect(rows).toHaveLength(study.indicators.length * 6);
    for (const key of study.indicators) {
      for (const iso of study.countries) {
        for (const y of [study.end - 10, study.end]) {
          expect(
            rows.filter((r) =>
              r.startsWith('"' + iso + '","' + key + '","' + y + '",'),
            ),
          ).toHaveLength(1);
        }
      }
    }
    expect(errors).toEqual([]);
  });
}
test.describe('dataset navigation without scripts', () => {
  test.use({ javaScriptEnabled: false });
  test('opens the source and downloads a single-year sample', async ({
    page,
  }) => {
    const source = '/datasets/' + datasetSlug('AG.LND.ARBL.HA.PC');
    await page.goto('/agricultural-data/arable-land-per-person');
    await page
      .locator('a[href="' + source + '"]')
      .first()
      .click();
    const panel = page.locator('section[aria-labelledby="series-guide"]');
    await expect(panel).toContainText('0.8726');
    const event = page.waitForEvent('download');
    await panel.getByRole('link', { name: 'Download sample CSV' }).click();
    const file = await event;
    expect(
      (await readFile(await file.path(), 'utf8')).trim().split('\r\n'),
    ).toHaveLength(41);
    await panel
      .locator(
        'a[href="/compare/countries/arable-land-ukraine-poland-romania"]',
      )
      .click();
    await expect(page.locator('#international-study')).toContainText('Poland');
  });
});
