import { test, expect, type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';

const key = 'agricultureid_farm_v1';
const field = {
  id: 'north',
  name: 'North-24310',
  area: 10,
  unit: 'ha',
  crop: 'wheat',
  soil: '',
};
const season = {
  id: 'first',
  year: 2026,
  field: 'north',
  slot: 1,
  crop: 'wheat',
  status: 'recorded',
  yieldTonnes: 5,
  sow: '',
  harvest: '',
  notes: 'private-4271',
};
const plan = {
  fields: [field, { ...field, id: 'south', name: 'South-10272', area: 30 }],
  tasks: [],
  seasons: [
    season,
    { ...season, id: 'second', field: 'south', yieldTonnes: 1 },
    { ...season, id: 'past', year: 2025, yieldTonnes: 0 },
    { ...season, id: 'unknown', year: 2024, yieldTonnes: null },
  ],
};
const tab = (page: Page, id: string) =>
  page.locator('main nav a[href="#' + id + '"]').click();
const button = (page: Page, name: string) =>
  page.getByRole('button', { name, exact: true });
async function start(page: Page, view: string) {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto('/my-agricultureid#' + view);
  await button(page, 'Reject analytics').click();
  await page.evaluate(
    ({ key, plan }) => localStorage.setItem(key, JSON.stringify(plan)),
    { key, plan },
  );
  await page.reload();
}
async function download(page: Page, name: string) {
  const [file] = await Promise.all([
    page.waitForEvent('download'),
    button(page, name).click(),
  ]);
  return readFile(await file.path());
}
test('budget includes fertilizer once and a user-confirmed crop sale, then restores', async ({
  page,
}) => {
  const requests: string[] = [];
  page.on('request', (req) =>
    requests.push(req.url() + ' ' + (req.postData() || '')),
  );
  await start(page, 'fertilizer-plan');
  const main = page.locator('main');
  await page.getByLabel('Harvest year').selectOption('2026');
  await page.getByLabel('Currency').selectOption('EUR');
  await button(page, '+ Add fertilizer').click();
  await page
    .getByRole('combobox', { name: 'Fertilizer', exact: true })
    .selectOption('urea');
  await expect(page.getByLabel('N (%)')).toHaveValue('46');
  await page.getByLabel('Product rate (kg/ha)').fill('120');
  await page.getByLabel('Price (EUR)').fill('500');
  await button(page, 'Save fertilizer').click();
  await expect(page.getByLabel('Currency')).toBeDisabled();
  await expect(main).toContainText('552 kg');
  await expect(main).toContainText('EUR 600.00');
  await tab(page, 'economics');
  await button(page, '+ Add cost').click();
  await page.getByLabel('Category').selectOption('Seed');
  await page.getByLabel('Amount (EUR)').fill('400');
  await button(page, 'Save entry').click();
  await expect(main).toContainText('EUR 1,000.00');
  await button(page, '+ Add income').click();
  await button(page, 'Use Wheat #1 · 50 t').click();
  await page.getByLabel('Unit price (EUR)').fill('200');
  await button(page, 'Save entry').click();
  await expect(main).toContainText('EUR 9,000.00');
  await tab(page, 'backup');
  const buffer = await download(page, 'Download backup (.json)');
  expect(JSON.parse(buffer.toString()).version).toBe(2);
  await page.evaluate((key) => localStorage.removeItem(key), key);
  await page.reload();
  await page.getByLabel('Backup file').setInputFiles({
    buffer,
    name: 'backup.json',
    mimeType: 'application/json',
  });
  await page.getByLabel(/I understand/).check();
  await button(page, 'Restore selected data').click();
  await expect(main).toContainText('Selected data restored');
  await page.reload();
  await tab(page, 'economics');
  await page.getByLabel('Harvest year').selectOption('2026');
  await expect(main).toContainText('EUR 9,000.00');
  await button(page, 'Edit Seed').click();
  await page.getByLabel('Amount (EUR)').fill('300');
  await button(page, 'Save entry').click();
  await expect(main).toContainText('EUR 9,100.00');
  await button(page, 'Delete Seed').click();
  await button(page, 'Confirm delete').click();
  await expect(main).toContainText('EUR 9,400.00');
  expect(requests.join('\n')).not.toMatch(
    /North-24310|South-10272|private-4271/,
  );
});
test('weighted yield, zero harvests and filters use only measured seasons', async ({
  page,
}) => {
  await start(page, 'yields');
  await button(page, 'Inspect 2026, 2 t/ha').click();
  await expect(page.locator('main')).toContainText('Harvests · 2026');
  await expect(button(page, 'Inspect 2025, 0 t/ha')).toBeVisible();
  await expect(page.getByRole('button', { name: /Inspect 2024/ })).toHaveCount(
    0,
  );
  await page.getByLabel('Chart measure').selectOption('tonnes');
  await expect(button(page, 'Inspect 2026, 80 t')).toBeVisible();
  await page
    .getByRole('combobox', { name: 'Field', exact: true })
    .selectOption('north');
  await expect(button(page, 'Inspect 2026, 5 t/ha')).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
});
test('farm report downloads locally as PDF and Excel with conservative defaults', async ({
  page,
}) => {
  const requests: string[] = [];
  page.on('request', (req) =>
    requests.push(req.url() + ' ' + (req.postData() || '')),
  );
  await start(page, 'reports');
  await page
    .getByRole('combobox', { name: 'Field', exact: true })
    .selectOption('north');
  await page.getByLabel('Harvest year').selectOption('2026');
  await expect(page.getByLabel('Include season notes')).not.toBeChecked();
  const workbook = await download(page, 'Download Excel (.xlsx)');
  expect(workbook.subarray(0, 2).toString()).toBe('PK');
  const pdf = await download(page, 'Download PDF');
  expect(pdf.subarray(0, 5).toString()).toBe('%PDF-');
  expect(requests.join('\n')).not.toMatch(
    /North-24310|South-10272|private-4271/,
  );
});
