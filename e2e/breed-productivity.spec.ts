import { cultivarStudies } from '../lib/comparison/cultivar-studies';
import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { breedStudies } from '../lib/comparison/productivity';

test.use({ viewport: { width: 320, height: 820 } });
for (const [family, desk, studies] of [
  ['breeds', 'livestock', breedStudies],
  ['cultivars', 'crops', cultivarStudies],
] as const) {
  for (const [id, study] of Object.entries(studies)) {
    test('download and read ' + id, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (err) => errors.push(err.message));
      await page.goto('/compare/' + family + '/' + id);
      const reject = page.getByRole('button', { name: 'Reject analytics' });
      if (await reject.isVisible()) await reject.click();
      const panel = page.locator('section[aria-labelledby="productivity"]');
      await expect(
        panel.getByRole('heading', { name: study.question }),
      ).toBeVisible();
      await expect(panel.locator('tbody tr')).toHaveCount(study.rows.length);
      await expect(
        panel.locator('a[href="/journal/' + desk + '/' + study.journal + '"]'),
      ).toHaveCount(1);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(320);
      const region = panel.getByRole('region');
      expect(
        await region.evaluate((el) => el.scrollWidth - el.clientWidth),
      ).toBe(0);
      const pending = page.waitForEvent('download');
      await panel.getByRole('link', { name: 'Download CSV' }).click();
      const file = await pending;
      expect(file.suggestedFilename()).toBe(id + '.csv');
      const lines = (await readFile(await file.path(), 'utf8'))
        .trim()
        .split(/\r?\n/);
      expect(lines).toHaveLength(study.rows.length + 1);
      for (const [n, row] of study.rows.entries()) {
        expect(lines[n + 1]).toContain([row.name, ...row.values].join('","'));
        expect(lines[n + 1]).toContain(study.method);
        expect(lines[n + 1]).toContain('https://');
      }
      expect(errors).toEqual([]);
    });
  }
}
test.describe('static profiles', () => {
  test('follows a calendar link to a named line and its comparison', async ({
    page,
  }) => {
    await page.goto('/crop-calendars/sorghum');
    await page.locator('a[href="/cultivars/btx642-sorghum"]').first().click();
    await expect(page.locator('#trial-records')).toContainText('71 days');
    await page
      .locator('a[href="/compare/cultivars/btx623-btx642-sorghum"]')
      .first()
      .click();
    await expect(
      page.getByRole('region', { name: 'Cultivar comparison records' }),
    ).toContainText('96.5');
  });
  test.use({ javaScriptEnabled: false });
  test('opens the source comparison from a profile without scripting', async ({
    page,
  }) => {
    await page.goto('/breeds/kiko');
    await expect(page.locator('#production-records')).toContainText('22.0 kg');
    await page
      .locator('a[href="/compare/breeds/boer-kiko-weaning"]')
      .first()
      .click();
    await expect(
      page.getByRole('region', { name: 'Breed productivity records' }),
    ).toContainText('11.7');
  });
});
