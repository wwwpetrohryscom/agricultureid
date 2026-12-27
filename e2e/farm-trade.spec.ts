import { test, expect, type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';
const key = 'agricultureid_farm_v1';
const initial = {
  fields: [
    {
      id: 'one',
      name: 'Field-734917',
      area: 10,
      unit: 'ha',
      crop: 'wheat',
      soil: '',
    },
  ],
  tasks: [],
  books: [
    {
      field: 'one',
      year: 2024,
      ha: 10,
      currency: 'EUR',
      inputs: [],
      entries: [
        {
          id: 'seed',
          label: 'Seed invoice',
          unit: 'total',
          category: 'Seed',
          quantity: 1,
          price: 200,
        },
      ],
    },
  ],
};
const click = (p: Page, name: string) =>
  p.getByRole('button', { name, exact: true }).click();
const tab = (p: Page, id: string) =>
  p.locator('main nav a[href="#' + id + '"]').click();
const input = (p: Page, name: string) => p.getByLabel(name, { exact: true });
const fill = (p: Page, name: string, value: string) =>
  input(p, name).fill(value);
const choose = (p: Page, name: string, value: string) =>
  p.getByRole('combobox', { name, exact: true }).selectOption(value);
const stored = (p: Page) =>
  p.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null'), key);
async function open(p: Page, view: string, empty = false) {
  const requests: string[] = [];
  p.on('request', (req) =>
    requests.push(req.url() + ' ' + (req.postData() ?? '')),
  );
  await p.setViewportSize({ width: 320, height: 900 });
  await p.goto('/my-agricultureid#' + view);
  await click(p, 'Reject analytics');
  if (!empty) {
    await p.evaluate(
      ({ key, initial }) => localStorage.setItem(key, JSON.stringify(initial)),
      { key, initial },
    );
    await p.reload();
  }
  return async () => {
    expect(requests.join(' ')).not.toMatch(/734917|468312|962548/);
    expect(
      await p.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(320);
  };
}
test('from harvest through transfer, sale, cross-year receipts and v6 recovery', async ({
  page: p,
}) => {
  const verify = await open(p, 'harvest-tracker');
  const main = p.locator('main');
  await click(p, '+ Add harvest');
  await fill(p, 'Harvest date', '2024-12-10');
  await fill(p, 'Lot name', 'Lot-468312');
  await fill(p, 'Gross weight (t)', '52');
  await fill(p, 'Harvest loss (t)', '2');
  await fill(p, 'Moisture (%) · optional', '14.2');
  await click(p, 'Save harvest');
  await expect(main).toContainText('50 t net');
  expect((await stored(p)).seasons[0].yieldTonnes).toBe(5);
  await verify();
  await tab(p, 'grain-storage');
  await click(p, '+ Add location');
  await fill(p, 'Location name', 'Silo A');
  await fill(p, 'Capacity (t)', '30');
  await click(p, 'Save location');
  await click(p, 'Transfer');
  await fill(p, 'Movement date', '2024-12-12');
  await fill(p, 'Weight (t)', '35');
  await click(p, 'Save transfer');
  await expect(main.getByRole('alert')).toContainText('Capacity exceeded');
  await fill(p, 'Weight (t)', '25');
  await click(p, 'Save transfer');
  await expect(main).toContainText('Transfer saved');
  await verify();
  const silo = p
    .locator('main section')
    .filter({ has: p.getByRole('heading', { name: 'Silo A', exact: true }) })
    .last();
  await silo.getByRole('link', { name: 'Sell →' }).click();
  await expect(p.getByRole('heading', { name: 'New crop sale' })).toBeVisible();
  await expect(
    p
      .getByRole('combobox', { name: 'Stock lot and location' })
      .locator('option:checked'),
  ).toContainText('Silo A');
  await fill(p, 'Sale date', '2024-12-20');
  await fill(p, 'Payment due', '2025-01-15');
  await fill(p, 'Tonnes sold', '26');
  await fill(p, 'Price per tonne', '200');
  await fill(p, 'Buyer', 'Mill-962548');
  await fill(p, 'Paid on sale date · optional', '500');
  await click(p, 'Save sale');
  await expect(main.getByRole('alert')).toContainText('Insufficient stock');
  await fill(p, 'Tonnes sold', '15');
  await click(p, 'Save sale');
  await expect(main).toContainText('EUR 2,500.00');
  await click(p, '+ Record payment');
  await fill(p, 'Payment date', '2025-01-10');
  await fill(p, 'Amount received', '3100');
  await click(p, 'Save payment');
  await expect(main.getByRole('alert')).toContainText('exceed');
  await fill(p, 'Amount received', '1500');
  await click(p, 'Save payment');
  await expect(main).toContainText('EUR 1,000.00');
  expect((await stored(p)).books[0].entries).toHaveLength(2);
  await verify();
  await tab(p, 'cash-flow');
  await choose(p, 'Calendar year', '2025');
  await expect(main).toContainText('EUR 2,000.00');
  await expect(main).toContainText('EUR 3,000.00');
  await main.locator('summary').filter({ hasText: 'undated' }).click();
  await click(p, 'Mark paid');
  await fill(p, 'Paid on', '2025-01-14');
  await click(p, 'Apply date');
  await expect(main).toContainText('EUR 1,800.00');
  await verify();
  await tab(p, 'costs');
  await choose(p, 'Harvest year', '2024');
  await expect(main).toContainText('EUR 2,800.00');
  await expect(main).toContainText('EUR 4.00');
  await expect(main.getByRole('link', { name: 'Manage sale →' })).toBeVisible();
  await tab(p, 'backup');
  const [backup] = await Promise.all([
    p.waitForEvent('download'),
    click(p, 'Download backup (.json)'),
  ]);
  const buffer = await readFile(await backup.path());
  const data = JSON.parse(buffer.toString());
  expect(data.version).toBe(6);
  await p.evaluate((k) => localStorage.removeItem(k), key);
  await p.reload();
  await p
    .getByLabel('Backup file')
    .setInputFiles({ name: 'farm.json', mimeType: 'application/json', buffer });
  await p.getByLabel(/I understand/).check();
  await click(p, 'Restore selected data');
  await expect(main).toContainText('Selected data restored');
  await p.reload();
  await tab(p, 'grain-storage');
  await expect(main).toContainText('10 t / 30 t');
  expect(await stored(p)).toEqual(data.plan);
  await verify();
});
test('finds a tool on mobile and settles a forecast in place without a field', async ({
  page: p,
}) => {
  const verify = await open(p, 'harvest-tracker', true);
  const main = p.locator('main');
  await expect(main).toContainText('Start with a field');
  await fill(p, 'Find a farm tool', 'cash flow');
  await tab(p, 'cash-flow');
  await choose(p, 'Currency', 'UAH');
  await click(p, 'Set starting balance');
  await fill(p, 'Starting balance', '4500');
  await click(p, 'Save balance');
  await click(p, '+ Plan cash');
  await fill(p, 'Description', 'Fuel-468312');
  await fill(p, 'Amount (UAH)', '300');
  await click(p, 'Save cash entry');
  await expect(main).toContainText('UAH 4,200.00');
  await expect(main).toContainText('UAH 4,500.00');
  await click(p, 'Settle');
  await click(p, 'Save cash entry');
  const saved = await stored(p);
  expect(saved.trade.cash).toHaveLength(1);
  expect(saved.trade.cash[0].planned).toBe(false);
  await p.reload();
  await expect(main).toContainText('UAH 4,200.00');
  await click(p, 'Delete Fuel-468312');
  await click(p, 'Confirm delete');
  expect((await stored(p)).trade.cash).toHaveLength(0);
  await verify();
});
