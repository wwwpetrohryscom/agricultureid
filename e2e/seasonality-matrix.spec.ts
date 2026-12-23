import { test, expect, type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';
const path = '/global-crop-seasonality-matrix';
async function open(page: Page, hash = '') {
  await page.goto(path + hash);
  await page.getByRole('button', { name: 'Reject analytics' }).click();
  return page.locator('#matrix');
}
test('opens the two lemon rows, excludes the full year and exports all countries', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 820 });
  const box = await open(page, '#crop=lemon');
  const row = box.locator('[data-matrix-row=GNQ]');
  await expect(
    row.getByRole('button', { name: /Jan .*1 record/ }),
  ).toBeVisible();
  await row.getByRole('button', { name: /Oct .*2 records/ }).click();
  const dialog = page.getByRole('dialog', { name: /Lemon/ });
  await expect(dialog.getByRole('link', { name: 'Source row' })).toHaveCount(2);
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await box.getByRole('checkbox').check();
  await expect(row.getByRole('button', { name: /Jan/ })).toHaveCount(0);
  await expect(
    row.getByRole('button', { name: /Oct .*1 record/ }),
  ).toBeVisible();
  const [d] = await Promise.all([
    page.waitForEvent('download'),
    box.getByRole('button', { name: /Download matrix/ }).click(),
  ]);
  const csv = await readFile(await d.path(), 'utf8');
  expect(csv).toContain('"Excluded"');
  expect(csv).toContain('"GNQ"');
  expect(csv.trim().split('\n')).toHaveLength(4);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});
test('restores a planting view and handles page, crop and activity changes', async ({
  page,
}) => {
  const box = await open(page, '#country=CHL&activity=planting&seasonal=1');
  await expect(
    box.getByRole('heading', { name: /Chile · Planting/ }),
  ).toBeVisible();
  await expect(box.getByRole('checkbox')).toBeChecked();
  const first = box.locator('[data-matrix-row]').first();
  const key = await first.getAttribute('data-matrix-row');
  await box.getByRole('button', { name: 'Next' }).click();
  await expect(first).not.toHaveAttribute('data-matrix-row', key!);
  await box.getByRole('button', { name: 'Previous' }).click();
  await expect(first).toHaveAttribute('data-matrix-row', key!);
  await box.getByLabel('Activity').selectOption('harvest');
  await box
    .getByRole('combobox', { name: 'Compare', exact: true })
    .selectOption('crop');
  await box
    .getByRole('combobox', { name: 'Crop', exact: true })
    .selectOption('emmer');
  await expect(box.locator('[data-matrix-row=ETH]')).toHaveCount(1);
  await box.getByRole('button', { name: 'Reset' }).click();
  await expect(
    box.getByRole('heading', { name: /Cotton · Harvest/ }),
  ).toBeVisible();
  await expect(box.getByRole('checkbox')).not.toBeChecked();
  expect(new URL(page.url()).hash).toBe('');
});
test('handles unavailable links and recovers after an interrupted request', async ({
  page,
}) => {
  await page.route('**/records/cotton.json', (r) => r.abort(), { times: 1 });
  const box = await open(page, '#crop=nothing');
  await expect(box).toContainText('unavailable');
  await box.getByRole('button', { name: 'Retry' }).click();
  await expect(box.locator('[data-matrix-row]').first()).toBeVisible();
});
test('provides local records and studies without scripting', async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto(path);
  await expect(page.locator('#matrix')).toBeHidden();
  await expect(page.locator('main a[href^="/compare/seasons/"]')).toHaveCount(
    16,
  );
  await expect(
    page.locator('main a[href^="/crop-calendars/orange#"]'),
  ).toHaveCount(2);
  await page.close();
});
