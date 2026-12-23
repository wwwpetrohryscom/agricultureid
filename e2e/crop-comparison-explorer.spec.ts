import { test, expect, type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test.use({ viewport: { width: 320, height: 900 } });
const path = '/crop-season-comparison-explorer';
async function open(page: Page, hash = '') {
  await page.goto(path + hash);
  await page.getByRole('button', { name: 'Reject analytics' }).click();
  const pane = page.locator('#comparison');
  await expect(
    pane.getByRole('combobox', { name: 'Crop', exact: true }).locator('option'),
  ).toHaveCount(149);
  return pane;
}
test('chooses okra in two countries, selects another zone, exports and resets', async ({
  page,
}) => {
  const requests: string[] = [];
  page.on('request', (req) => {
    if (req.url().includes(path + '/records/'))
      requests.push(new URL(req.url()).pathname);
  });
  const pane = await open(page);
  expect(requests).toEqual([]);
  await pane.getByRole('button', { name: /Okra/ }).click();
  const status = pane.getByRole('status');
  await expect(status).toContainText('31 days');
  await expect(status).toContainText('Jun 30 – Jul 30');
  const first = pane.getByRole('group', { name: 'First record' });
  await first
    .getByRole('combobox', { name: /State/ })
    .selectOption('fao-okra-npl-npl001');
  await expect(status).toContainText('No dates in common');
  await expect(status).toContainText('32 days');
  const pending = page.waitForEvent('download');
  await pane.getByRole('button', { name: /Download comparison/ }).click();
  const file = await pending;
  expect(file.suggestedFilename()).toBe('okra-NPL-JOR-seasons.csv');
  const rows = (await readFile(await file.path(), 'utf8'))
    .trim()
    .split(/\r?\n/);
  expect(rows).toHaveLength(3);
  expect(rows[1]).toContain('#fao-okra-npl-npl001",32,0');
  expect(requests).toEqual([path + '/records/okra.json']);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
  await pane.getByRole('button', { name: 'Reset' }).click();
  await expect(pane.getByRole('group')).toHaveCount(0);
});
test('restores a shared comparison, flags duplicate rows and keeps full years distinct from missing data', async ({
  page,
}) => {
  const pane = await open(
    page,
    '#crop=avocado&a=fao-avocado-chl-chl003&b=fao-avocado-tls-tls003',
  );
  await expect(pane.getByRole('status')).toContainText('1 day');
  await expect(pane.getByRole('status')).toContainText('Aug 1');
  await pane
    .getByRole('group', { name: 'Second record' })
    .getByRole('combobox', { name: 'Country' })
    .selectOption('CHL');
  await expect(pane.getByRole('status')).toContainText('Choose a different');
  await expect(pane.getByRole('button', { name: /Download/ })).toHaveCount(0);
  const crop = pane.getByRole('combobox', { name: 'Crop', exact: true });
  await crop.selectOption('date-palm');
  await expect(pane.getByRole('status')).toContainText('365 days');
  await expect(pane.getByRole('status')).toContainText('full-year window');
  await crop.selectOption('banana');
  const second = pane.getByRole('group', { name: 'Second record' });
  await second.getByRole('combobox', { name: 'Country' }).selectOption('COL');
  await second
    .getByRole('combobox', { name: /State/ })
    .selectOption('fao-banana-col-col001-2');
  await expect(pane.getByRole('status')).toContainText('15 days');
  await crop.selectOption('cassava');
  await second.getByRole('combobox', { name: 'Country' }).selectOption('MOZ');
  await second
    .getByRole('combobox', { name: /State/ })
    .selectOption('fao-cassava-moz-moz0r1');
  await expect(pane.getByRole('status')).toContainText('Unknown');
  await crop.selectOption('guar');
  await expect(pane.getByRole('status')).toContainText('Only one record');
  await expect(pane.getByRole('group')).toHaveCount(1);
});
test('invalid links, failed downloads and quick crop changes are recoverable', async ({
  page,
}) => {
  const pane = await open(page, '#crop=bad-input');
  await expect(pane.getByRole('alert')).toContainText('unavailable');
  await page.route('**/records/okra.json', (r) => r.abort(), { times: 1 });
  const crop = pane.getByRole('combobox', { name: 'Crop', exact: true });
  await crop.selectOption('okra');
  await pane.getByRole('button', { name: 'Retry' }).click();
  await expect(pane.getByRole('group')).toHaveCount(2);
  await page.route('**/records/banana.json', async (r) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    await r.continue().catch(() => {});
  });
  const req = page.waitForRequest('**/records/banana.json');
  await crop.selectOption('banana');
  await req;
  await crop.selectOption('guar');
  await expect(pane.getByRole('status')).toContainText('Only one record');
  await expect(pane.getByRole('link', { name: 'Source row' })).toHaveAttribute(
    'href',
    /guar#/,
  );
});
test('exposes local sources and international studies without JavaScript', async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 320, height: 820 },
  });
  await page.goto(path);
  await expect(page.locator('#comparison')).toBeHidden();
  await expect(
    page.locator('noscript a[href="/crop-calendars"]'),
  ).toBeVisible();
  await expect(page.locator('main a[href^="/compare/seasons/"]')).toHaveCount(
    12,
  );
  await page.close();
});
