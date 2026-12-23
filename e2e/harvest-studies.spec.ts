import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test.use({ viewport: { width: 320, height: 820 } });
test.beforeEach(async ({ page }) => {
  page.on('pageerror', (e) => {
    throw e;
  });
});
test('both oilseed tables download with their source and units', async ({
  page,
}) => {
  await page.goto('/compare/crops/major-oilseeds');
  const reject = page.getByRole('button', { name: 'Reject analytics' });
  if (await reject.isVisible()) await reject.click();
  const section = page.locator('section[aria-labelledby="harvest-question"]');
  await expect(section.locator('tbody tr')).toHaveCount(8);
  await expect(section.locator('[role="region"][tabindex="0"]')).toHaveCount(2);
  await expect(
    section.locator(
      'a[href="/journal/markets/brazil-us-soybean-production-and-yield"]',
    ),
  ).toHaveCount(1);
  const pending = page.waitForEvent('download');
  await section
    .getByRole('link', { name: 'Download both tables (CSV)' })
    .click();
  const file = await pending;
  expect(file.suggestedFilename()).toBe('major-oilseeds-2024.csv');
  const rows = (await readFile(await file.path(), 'utf8'))
    .trim()
    .split(/\r?\n/)
    .map((s) => s.split(','));
  expect(rows).toHaveLength(9);
  expect(rows[0]?.slice(3, 6)).toEqual([
    'Production (t)',
    'Harvested area (ha)',
    'Yield (kg/ha)',
  ]);
  expect(
    rows
      .slice(1)
      .every((row) => row.length === 9 && row[6]?.includes('FAOSTAT')),
  ).toBe(true);
  expect(
    rows.filter((row) => row[2] === 'Soybeans').map((row) => row[0]),
  ).toEqual(['BRA', 'USA']);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
});
test('the Ukraine profile expands into five paired harvests', async ({
  page,
}) => {
  await page.goto('/countries/ukraine');
  const reject = page.getByRole('button', { name: 'Reject analytics' });
  if (await reject.isVisible()) await reject.click();
  const section = page.locator('#cereal-harvest');
  await section.locator('summary').click();
  await expect(section.locator('tbody tr')).toHaveCount(5);
  await expect(section.locator('tbody tr').last()).toContainText('55,651,880');
  await expect(
    section.locator('a[href="/journal/data/ukraine-cereal-yield-and-harvest"]'),
  ).toHaveCount(1);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
});
