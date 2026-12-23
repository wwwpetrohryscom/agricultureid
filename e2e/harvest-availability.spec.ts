import { test, expect, type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';
const path = '/global-harvest-availability-explorer';
async function open(page: Page, hash = '') {
  await page.goto(path + hash);
  await page.getByRole('button', { name: 'Reject analytics' }).click();
  return page.locator('#availability');
}
test('checks a single local week on mobile and exports only visible matches', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 820 });
  const box = await open(page);
  const burundi = box.locator('[data-country=BDI]');
  await expect(burundi.locator('summary')).toContainText('1 / 7 days');
  await burundi.locator('summary').click();
  await expect(burundi.getByRole('link')).toHaveAttribute(
    'href',
    '/crop-calendars/wheat#fao-wheat-bread-bdi-bdi003',
  );
  await box.getByLabel(/Require every/).check();
  await expect(burundi).toHaveCount(0);
  await expect(box.locator('[data-country=ETH]')).toBeVisible();
  const [d] = await Promise.all([
    page.waitForEvent('download'),
    box.getByRole('button', { name: 'Download CSV' }).click(),
  ]);
  const csv = await readFile(await d.path(), 'utf8');
  expect(csv).toContain('"Matched days"');
  expect(csv).toContain('fao-wheat-bread-eth-eth003-1');
  expect(csv).not.toContain('"BDI"');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});
test('restores a wrapped period, changes a whole month and handles invalid dates', async ({
  page,
}) => {
  const box = await open(
    page,
    '#crop=watermelon&from=12-20&to=01-10&seasonal=1',
  );
  await expect(box.getByRole('heading')).toContainText('crosses New Year');
  await expect(box.locator('[data-country=CHL] summary')).toContainText(
    '22 / 22 days',
  );
  await expect(box.getByLabel(/Hide full-year/)).toBeChecked();
  await box.getByLabel('Whole month').selectOption('2');
  await expect(box.getByLabel('Through day')).toHaveValue('28');
  await page.reload();
  await expect(box.getByLabel('Whole month')).toHaveValue('2');
  await page.goto(path + '#crop=tomato&from=02-29&to=03-10');
  await expect(box.getByRole('alert')).toContainText('invalid');
  await box.getByRole('button', { name: 'Reset' }).click();
  await expect(page).toHaveURL(new RegExp(path + '$'));
  await expect(box.getByRole('alert')).toHaveCount(0);
});
test('recovers after a missing file and never leaves old results after a crop change', async ({
  page,
}) => {
  await page.route('**/records/tomato.json', (r) => r.abort(), { times: 1 });
  const box = await open(page);
  await expect(box.locator('[data-result=wheat]')).toBeVisible();
  await box
    .getByRole('combobox', { name: 'Crop', exact: true })
    .selectOption('tomato');
  await expect(box.locator('[data-result=wheat]')).toHaveCount(0);
  await box.getByRole('button', { name: 'Retry' }).click();
  await expect(box.locator('[data-result=tomato]')).toBeVisible();
  await box
    .getByRole('combobox', { name: 'Crop', exact: true })
    .selectOption('emmer');
  await expect(box.getByText(/No matching harvest/)).toBeVisible();
  await expect(
    box.getByRole('button', { name: 'Download CSV' }),
  ).toBeDisabled();
});
test('exposes the example, sources and comparisons without scripts', async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto(path);
  await expect(page.locator('main a[href^="/compare/seasons/"]')).toHaveCount(
    16,
  );
  await expect(page.locator('main a[href^="/journal/data/"]')).toHaveCount(4);
  await expect(
    page.locator('noscript a[href="/crop-calendars"]'),
  ).toBeVisible();
  await page.close();
});
