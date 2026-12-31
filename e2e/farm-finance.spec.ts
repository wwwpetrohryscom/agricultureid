import { test, expect, type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';
const key = 'agricultureid_farm_v1';
const initial = {
  fields: ['one', 'two'].map((id) => ({
    id,
    name: 'Plot-95028-' + id,
    area: 10,
    unit: 'ha',
    crop: 'wheat',
    soil: '',
  })),
  tasks: [],
  boundaries: [
    {
      field: 'two',
      points: [
        [30.4039851, 49.5066],
        [30.4076, 49.5068],
        [30.40892, 49.50437],
        [30.4041, 49.50398],
      ],
    },
  ],
  seasons: [
    {
      field: 'two',
      id: 's',
      crop: 'wheat',
      year: 2026,
      slot: 1,
      status: 'recorded',
      yieldTonnes: 4,
      notes: '',
      sow: '',
      harvest: '',
    },
  ],
  machines: [
    {
      id: 'm',
      name: 'Diesel-95030',
      kind: 'Tractor',
      meter: 0,
      interval: null,
      fuel: 'Diesel',
    },
  ],
  runs: [
    {
      id: 'r',
      kind: 'Sowing',
      field: 'two',
      machine: 'm',
      day: '2026-03-16',
      note: '',
      fuel: 'Diesel',
      litres: 80,
      price: 2.5,
      hours: 4,
      ha: 10,
      currency: 'EUR',
    },
  ],
};
const click = (p: Page, name: string) =>
  p.getByRole('button', { name, exact: true }).click();
const tab = (p: Page, id: string) =>
  p.locator('main nav a[href="#' + id + '"]').click();
const choose = (p: Page, name: string, value: string) =>
  p.getByRole('combobox', { name, exact: true }).selectOption(value);
const stored = (p: Page) =>
  p.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null'), key);
async function open(p: Page, view: string) {
  const requests: string[] = [];
  p.on('request', (req) =>
    requests.push(req.url() + ' ' + (req.postData() ?? '')),
  );
  await p.setViewportSize({ width: 320, height: 900 });
  await p.goto('/my-agricultureid#' + view);
  await click(p, 'Reject analytics');
  await p.evaluate(
    ({ key, initial }) => localStorage.setItem(key, JSON.stringify(initial)),
    { key, initial },
  );
  await p.reload();
  await choose(p, 'Harvest year', '2026');
  return async () => {
    expect(requests.join(' ')).not.toMatch(
      /95028|95029|95030|30\.4039851|49\.5066|openstreetmap\.org/,
    );
    expect(
      await p.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(320);
  };
}
async function entry(
  p: Page,
  add: string,
  category: string,
  label: string,
  amount: string,
) {
  await click(p, add);
  await choose(p, 'Category', category);
  await p.getByLabel('Entry name (optional)').fill(label);
  await p.getByLabel('Amount (EUR)').fill(amount);
  await click(p, add.includes('Plan') ? 'Save target' : 'Save entry');
}
test('field map opens the selected budget, compares entered amounts and restores version 5', async ({
  page: p,
}) => {
  const verify = await open(p, 'farm');
  const main = p.locator('main');
  await expect(main).toContainText('My Farm Dashboard 4.0');
  await click(p, 'Select Plot-95028-two');
  await p.getByRole('link', { name: 'Budget planner →', exact: true }).click();
  await expect(
    p.getByRole('combobox', { name: 'Field', exact: true }),
  ).toHaveValue('two');
  await choose(p, 'Currency', 'EUR');
  await entry(p, '+ Plan cost', 'Labour', 'Target-95029', '900');
  await entry(p, '+ Plan income', 'Crop sale', 'Sales', '4000');
  await expect(main).toContainText('EUR 3,100.00');
  await verify();
  await tab(p, 'costs');
  await entry(p, '+ Add actual cost', 'Labour', 'Work', '1000');
  await click(p, 'Record fuel use');
  await expect(
    p.getByText('Fuel is already entered.', { exact: false }),
  ).toBeVisible();
  await expect(p.getByRole('button', { name: 'Record fuel use' })).toHaveCount(
    0,
  );
  await entry(p, '+ Add actual income', 'Crop sale', 'Sales', '3600');
  await expect(main).toContainText('EUR 2,400.00');
  await expect(main).toContainText('EUR 30.00');
  await verify();
  await tab(p, 'budget-planner');
  await expect(main).toContainText('EUR 100.00 above plan');
  await expect(main).toContainText('EUR 400.00 below plan');
  await tab(p, 'analytics');
  await expect(main).toContainText('8 L/ha');
  await expect(main).toContainText('20 L/h');
  await choose(p, 'Rank by', 'perTonne');
  await expect(main).toContainText('EUR 30.00');
  await verify();
  await tab(p, 'reports');
  await expect(p.getByLabel(/Include actual costs/)).toBeChecked();
  await tab(p, 'backup');
  const [backup] = await Promise.all([
    p.waitForEvent('download'),
    click(p, 'Download backup (.json)'),
  ]);
  const buffer = await readFile(await backup.path());
  expect(JSON.parse(buffer.toString()).version).toBe(5);
  await p.evaluate((key) => localStorage.removeItem(key), key);
  await p.reload();
  await p
    .getByLabel('Backup file')
    .setInputFiles({ name: 'farm.json', mimeType: 'application/json', buffer });
  await p.getByLabel(/I understand/).check();
  await click(p, 'Restore selected data');
  await expect(main).toContainText('Selected data restored');
  await p.reload();
  await tab(p, 'costs');
  await choose(p, 'Field', 'two');
  await choose(p, 'Harvest year', '2026');
  await expect(main).toContainText('EUR 2,400.00');
  expect((await stored(p)).books[0].targets).toHaveLength(2);
  await verify();
});
test('copies manual targets into a new season, edits and deletes independently', async ({
  page: p,
}) => {
  const verify = await open(p, 'budget-planner');
  await choose(p, 'Currency', 'EUR');
  await entry(p, '+ Plan cost', 'Seed', 'Seed-95029', '100');
  await choose(p, 'Harvest year', '2027');
  await click(p, 'Copy targets from 2026');
  await click(p, 'Edit Seed-95029');
  await p.getByLabel('Amount (EUR)').fill('250');
  await click(p, 'Save target');
  await expect(p.locator('main')).toContainText('EUR 250.00');
  await click(p, 'Delete Seed-95029');
  await click(p, 'Confirm delete');
  expect((await stored(p)).books).toHaveLength(1);
  await choose(p, 'Harvest year', '2026');
  await expect(p.locator('main')).toContainText('EUR 100.00');
  await verify();
});
