import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
const route = '/global-crop-supply-resilience-explorer';
test('retains a dated loss after a net gain and exports it at 320px', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 820 });
  await page.goto(route);
  await page.getByRole('button', { name: 'Reject analytics' }).click();
  const box = page.getByRole('region', { name: 'Harvest resilience' });
  await expect(box.getByText('Revised calendar')).toContainText('302 of 365');
  await expect(box.locator('[data-month]')).toHaveCount(12);
  await expect(box.getByText(/Dec 13 – Dec 19$/)).toBeVisible();
  const download = page.waitForEvent('download');
  await box.getByRole('button', { name: 'Daily CSV' }).click();
  const csv = await readFile(await (await download).path(), 'utf8');
  expect(csv.trim().split('\n')).toHaveLength(366);
  expect(csv).toContain('Dec 13,no,TCD ETH PAK,TCD,BOL,TCD,,,Exposed');
  await box.getByLabel('Replacement country').selectOption('none');
  await page.reload();
  await expect(box.getByText('Revised calendar')).toContainText('170 of 365');
  await box.getByLabel('Test the loss of').selectOption('ETH');
  await box.getByLabel('Replacement country').selectOption('BOL');
  await expect(page).toHaveURL(/remove=ETH&replacement=BOL/);
  await box.getByLabel('Include full-year records').check();
  await expect(box.getByText('Revised calendar')).toContainText('365 of 365');
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
});
test('restores a comparison after a network error, switches origin and flags invalid links', async ({
  page,
}) => {
  await page.goto('/compare/seasons/potato-replacing-eritrea-with-chile');
  await page.getByRole('button', { name: 'Reject analytics' }).click();
  await page.route('**/records/potato.json', (r) => r.abort(), { times: 1 });
  await page.getByRole('link', { name: /Test another replacement/ }).click();
  const box = page.getByRole('region', { name: 'Harvest resilience' });
  await box.getByRole('button', { name: 'Retry' }).click();
  await expect(box.getByText('Revised calendar')).toContainText('277 of 365');
  await expect(box.getByLabel('Replacement country')).toHaveValue('CHL');
  await box.getByText('Test each starting origin').click();
  await box
    .getByRole('button', { name: /Mauritius0 days lost|Mauritius 0 days lost/ })
    .click();
  await expect(box.getByText('Revised calendar')).toContainText('365 of 365');
  await page.goto(route + '#crop=barley&origins=ZZZ');
  await expect(box.getByRole('alert')).toContainText('unavailable');
});
test('keeps the zone translation separate from the open date', async ({
  page,
}) => {
  await page.goto('/crop-calendars/sweetcorn');
  await page.getByRole('button', { name: 'Reject analytics' }).click();
  const panel = page.locator('details[data-zone-check]');
  await panel.getByText(/Zone translation confirmed/).click();
  await expect(panel).toContainText('Lemba');
  await expect(panel).toContainText('Planting remains open');
  await expect(panel.locator('a')).toHaveCount(2);
});
