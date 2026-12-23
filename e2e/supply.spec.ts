import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
const path = '/global-crop-supply-calendar';
test('compares origins at 320px, retains selections and exports each date once', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 820 });
  await page.goto(path);
  await page.getByRole('button', { name: 'Reject analytics' }).click();
  const box = page.getByRole('region', { name: 'Harvest coverage' });
  await expect(box.getByText('Covered days')).toContainText('365');
  await expect(box.getByText(/Overlap days$/)).toContainText('109');
  await expect(box.locator('[data-month]')).toHaveCount(12);
  await box.getByRole('button', { name: 'Remove Myanmar' }).click();
  await expect(box.getByText('Gap days')).toContainText('105');
  await page.reload();
  await expect(box.getByText('Gap days')).toContainText('105');
  await box.getByLabel('Add an origin').selectOption('MMR');
  await expect(box.getByText('Covered days')).toContainText('365');
  const download = page.waitForEvent('download');
  await box.getByRole('button', { name: 'Daily CSV' }).click();
  const csv = await readFile(await (await download).path(), 'utf8');
  expect(csv.trim().split('\n')).toHaveLength(366);
  expect(csv).toContain('sunflower,Jan 1,MLI SWZ MAR MMR,no,1,MMR');
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
  await box.getByRole('button', { name: 'Rice' }).click();
  await expect(
    box.getByRole('heading', { name: /Rice · 2 origins/i }),
  ).toBeVisible();
  await box.getByLabel('Include full-year records').check();
  await expect(page).toHaveURL(/origins=EGY,PAK&annual=1/);
});
test('recovers after a failed crop request and validates a shared selection', async ({
  page,
}) => {
  await page.route('**/records/sunflower.json', (r) => r.abort(), { times: 1 });
  await page.goto(path + '#crop=sunflower&origins=XXX');
  await page.getByRole('button', { name: 'Reject analytics' }).click();
  const box = page.getByRole('region', { name: 'Harvest coverage' });
  await box.getByRole('button', { name: 'Retry' }).click();
  await expect(box.getByRole('alert')).toContainText('unavailable');
  await box.getByRole('button', { name: 'Sunflower' }).click();
  await expect(box.getByRole('alert')).toHaveCount(0);
  await box.locator('details').first().locator('summary').click();
  await expect(
    box.locator('details').first().getByRole('link').first(),
  ).toHaveAttribute('href', /\/crop-calendars\/sunflower#fao-sunflower-mli/);
});
