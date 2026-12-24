import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
const route = '/global-crop-supply-concentration-explorer';
test('compares cucumber shares and retains the focus and export at 320px', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 820 });
  await page.goto(route);
  await page.getByRole('button', { name: 'Reject analytics' }).click();
  const box = page.getByRole('region', { name: 'Harvest concentration' });
  await expect(box.locator('[data-metric]')).toHaveText([
    '350 / 365',
    '259',
    '3,506',
  ]);
  await box.locator('[data-origin="CPV"]').click();
  await expect(box.locator('[data-focus]')).toContainText('304 days left');
  await expect(page).toHaveURL(/focus=CPV/);
  await page.reload();
  await expect(box.locator('[data-focus]')).toContainText('46 days lost');
  const file = page.waitForEvent('download');
  await box.getByText('Daily CSV').click();
  const csv = await readFile(await (await file).path(), 'utf8');
  expect(csv.trim().split('\n')).toHaveLength(366);
  expect(csv).toContain('Sep 5,CPV,CPV,1.000000,1');
  await box.locator('[data-origin="TUN"]').click();
  await expect(box.locator('[data-focus]')).toContainText('350 days left');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});
test('opens a country from a comparison and recovers from malformed links', async ({
  page,
}) => {
  await page.goto(
    '/compare/seasons/garlic-concentration-chad-ecuador-mauritius-pakistan',
  );
  await page.getByRole('button', { name: 'Reject analytics' }).click();
  await page.locator('[data-origin="MUS"] a').click();
  await expect(page.locator('[data-focus="MUS"]')).toContainText(
    '273 days left',
  );
  await page.goto(route + '#crop=garlic&origins=TCD,ECU&focus=PAK');
  await expect(
    page
      .getByRole('region', { name: 'Harvest concentration' })
      .getByRole('alert'),
  ).toBeVisible();
  await page.getByText('Reset to cucumber example').click();
  await expect(
    page
      .getByRole('region', { name: 'Harvest concentration' })
      .getByRole('alert'),
  ).toHaveCount(0);
});
test('shows source evidence for all three countries', async ({ page }) => {
  await page.goto(route + '#zone-check-CMR');
  await page.getByRole('button', { name: 'Reject analytics' }).click();
  await expect(page.locator('[data-check]')).toHaveCount(37);
  await page.locator('#zone-check-CMR summary').click();
  await expect(page.locator('[data-check="CMR003-0283"]')).toContainText(
    '6/31',
  );
  await expect(
    page
      .getByRole('region', { name: 'Harvest concentration' })
      .getByRole('alert'),
  ).toHaveCount(0);
});
