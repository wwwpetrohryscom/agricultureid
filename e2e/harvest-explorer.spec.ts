import { test, expect, type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test.use({ viewport: { width: 320, height: 820 } });
const path = '/harvest-calendar-explorer';
async function open(page: Page) {
  await page.goto(path);
  await page.getByRole('button', { name: 'Reject analytics' }).click();
  const panel = page.locator('#explorer');
  await expect(panel.getByLabel('Country').locator('option')).toHaveCount(59);
  return panel;
}
test('filters local windows without changing the URL and exports every match', async ({
  page,
}) => {
  const requests: string[] = [];
  page.on('request', (req) => {
    if (req.url().includes(path + '/records/'))
      requests.push(new URL(req.url()).pathname);
  });
  const panel = await open(page);
  expect(requests).toEqual([]);
  await panel.getByRole('button', { name: 'US · October' }).click();
  const cards = panel.getByRole('listitem');
  await expect(cards).toHaveCount(12);
  const pending = page.waitForEvent('download');
  await panel.getByRole('button', { name: 'Download matches (CSV)' }).click();
  const file = await pending;
  expect(file.suggestedFilename()).toBe('USA-harvest-October.csv');
  const csv = await readFile(await file.path(), 'utf8');
  const total = csv.trim().split(/\r?\n/).length - 1;
  expect(total).toBeGreaterThan(12);
  await expect(panel.getByRole('status')).toContainText(total + ' records');
  await panel.getByRole('button', { name: /Show more/ }).click();
  await expect(cards).toHaveCount(Math.min(total, 24));
  await panel
    .getByRole('combobox', { name: 'Crop', exact: true })
    .selectOption('maize');
  await panel.getByLabel('State or growing zone').selectOption('Iowa');
  await expect(cards).toHaveCount(1);
  await expect(cards).toContainText('Oct 5');
  await panel.getByLabel('Activity').selectOption('sow');
  await expect(panel.getByRole('status')).toContainText('No matching dates');
  expect(requests).toEqual([path + '/records/USA.json']);
  expect(new URL(page.url()).pathname + new URL(page.url()).search).toBe(path);
  await panel.getByRole('button', { name: 'Reset filters' }).click();
  await expect(panel.getByLabel('Country')).toHaveValue('');
  await expect(cards).toHaveCount(0);
});
test('keeps missing, annual and cross-year windows separate', async ({
  page,
}) => {
  const panel = await open(page);
  await panel.getByLabel('Country').selectOption('JOR');
  await panel
    .getByRole('combobox', { name: 'Crop', exact: true })
    .selectOption('grapefruit');
  await expect(panel.getByRole('listitem')).toHaveCount(2);
  await panel.getByLabel('Hide full-year windows').check();
  await expect(panel.getByRole('listitem')).toHaveCount(0);
  await panel.getByLabel('Country').selectOption('NPL');
  await panel
    .getByRole('combobox', { name: 'Crop', exact: true })
    .selectOption('cardamom');
  await expect(panel.getByRole('listitem')).toHaveCount(2);
  await panel.getByLabel('Country').selectOption('MOZ');
  await panel
    .getByRole('combobox', { name: 'Crop', exact: true })
    .selectOption('cassava');
  await expect(panel.getByRole('status')).toContainText(
    'Excluded for missing harvest dates · 2',
  );
  await panel.getByLabel('Country').selectOption('NPL');
  await panel
    .getByRole('combobox', { name: 'Crop', exact: true })
    .selectOption('buckwheat');
  await panel
    .getByRole('combobox', { name: 'Month', exact: true })
    .selectOption('0');
  await expect(panel.getByRole('listitem')).toHaveCount(2);
  await expect(panel.getByRole('listitem').first()).toContainText(
    'crossing New Year',
  );
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
});
test('recovers after a failed file and ignores a superseded request', async ({
  page,
}) => {
  const panel = await open(page);
  await page.route('**/records/NPL.json', (r) => r.abort(), { times: 1 });
  await panel.getByLabel('Country').selectOption('NPL');
  await panel.getByRole('button', { name: 'Retry' }).click();
  await expect(panel.getByRole('status')).toContainText('Nepal');
  await page.route('**/records/USA.json', async (r) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    await r.continue().catch(() => {});
  });
  const request = page.waitForRequest('**/records/USA.json');
  await panel.getByLabel('Country').selectOption('USA');
  await request;
  await panel.getByLabel('Country').selectOption('EGY');
  await expect(panel.getByRole('status')).toContainText('Egypt');
  await expect(panel.getByLabel('Country')).toHaveValue('EGY');
  await expect(panel.getByRole('listitem').first()).toContainText('FAO');
});
test('retains the source example and the complete calendar directory without scripting', async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({
    javaScriptEnabled: false,
    baseURL,
    viewport: { width: 320, height: 820 },
  });
  await page.goto(path);
  await expect(page.locator('#explorer')).toBeHidden();
  await expect(
    page.locator('noscript a[href="/crop-calendars"]'),
  ).toBeVisible();
  await expect(page.locator('main a[href*="maize-all-us-ia"]')).toBeVisible();
  await page.close();
});
