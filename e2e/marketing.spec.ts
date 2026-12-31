import { test, expect, type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';
const key = 'agricultureid_farm_v1';
const initial = {
  fields: [
    {
      id: 'one',
      name: 'Field-14582',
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
      year: 2025,
      currency: 'EUR',
      ha: 10,
      inputs: [],
      entries: [
        {
          id: 'r',
          label: 'Rent',
          category: 'Land rent',
          unit: 'total',
          quantity: 1,
          price: 4000,
        },
      ],
    },
  ],
  trade: {
    lots: [
      {
        id: 'l',
        field: 'one',
        crop: 'wheat',
        name: 'Lot-47298',
        day: '2025-08-03',
        gross: 52,
        loss: 2,
        moisture: 20,
        bin: '',
        grade: '',
      },
    ],
    sales: [],
    cash: [],
    moves: [],
    bins: [],
    openings: [],
  },
};
const click = (p: Page, name: string) =>
  p.getByRole('button', { name, exact: true }).click();
const tab = (p: Page, name: string) =>
  p.locator('main nav a[href="#' + name + '"]').click();
const fill = (p: Page, label: string, s: string) =>
  p.getByLabel(label, { exact: true }).fill(s);
const choose = (p: Page, name: string, value: string) =>
  p.getByRole('combobox', { name, exact: true }).selectOption(value);
const saved = (p: Page) =>
  p.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? 'null'), key);
test('tests grain, records a partial delivery, reconciles actual and allocated results, restores v7', async ({
  page: p,
}) => {
  const requests: string[] = [];
  p.on('request', (req) =>
    requests.push(req.url() + ' ' + (req.postData() ?? '')),
  );
  await p.setViewportSize({ width: 320, height: 900 });
  await p.goto('/my-agricultureid#grain-quality');
  await click(p, 'Reject analytics');
  await p.evaluate(
    ({ key, initial }) => localStorage.setItem(key, JSON.stringify(initial)),
    { key, initial },
  );
  await p.waitForLoadState('networkidle');
  await p.reload();
  const main = p.locator('main');
  await click(p, '+ Add grain test');
  await fill(p, 'Sample date', '2025-08-04');
  await fill(p, 'Drying target (%) · optional', '21');
  await click(p, 'Save grain test');
  await expect(main.getByRole('alert')).toContainText('target');
  await fill(p, 'Drying target (%) · optional', '14');
  await fill(p, 'Protein (%) · optional', '12.3');
  await fill(p, 'Test weight (kg/hL) · optional', '77');
  await fill(p, 'Impurities (%) · optional', '1');
  await fill(p, 'Sample reference · optional', 'Sample-69174');
  await click(p, 'Save grain test');
  await expect(main).toContainText('46.512 t at 14% moisture');
  await tab(p, 'sales-contracts');
  await click(p, '+ Add contract');
  await fill(p, 'Contract reference', 'Ref-82613');
  await fill(p, 'Buyer', 'Mill-596268');
  await fill(p, 'Signed on', '2025-06-05');
  await fill(p, 'Deliver by', '2026-01-03');
  await fill(p, 'Contract tonnes', '25');
  await fill(p, 'Price per tonne', '200');
  await click(p, 'Save contract');
  await expect(main).toContainText('25 t remaining');
  await main.getByRole('link', { name: 'Record delivery →' }).click();
  await expect(
    main.getByRole('heading', { name: 'New crop sale' }),
  ).toBeVisible();
  await expect(main.locator('form')).toContainText('Mill-596268');
  await fill(p, 'Sale date', '2026-01-02');
  await fill(p, 'Tonnes sold', '26');
  await click(p, 'Save sale');
  await expect(main.getByRole('alert')).toContainText('exceed');
  await fill(p, 'Tonnes sold', '10');
  await click(p, 'Save sale');
  await expect(main).toContainText('Contract Ref-82613');
  await tab(p, 'sales-contracts');
  await expect(main).toContainText('15 t remaining');
  await click(p, 'Delete Ref-82613');
  await click(p, 'Confirm delete');
  await expect(main).toContainText('Unlink the deliveries');
  await tab(p, 'farm');
  await choose(p, 'Harvest year', '2025');
  await expect(main).toContainText('Field result · -EUR 2,000.00');
  await expect(main).toContainText('15 t to deliver');
  await tab(p, 'profitability');
  await expect(main).toContainText('Field results · 2025');
  for (const mode of ['Crop', 'Lot']) {
    await click(p, mode);
    await expect(main.locator('article').first()).toContainText('EUR 1,200.00');
    await expect(main.locator('article').first()).toContainText('60%');
    expect(await p.evaluate(() => document.documentElement.scrollWidth)).toBe(
      320,
    );
  }
  const before = await saved(p);
  expect(before.trade.sales[0].contract).toBe(before.trade.contracts[0].id);
  await tab(p, 'backup');
  const [file] = await Promise.all([
    p.waitForEvent('download'),
    click(p, 'Download backup (.json)'),
  ]);
  const buffer = await readFile(await file.path());
  expect(JSON.parse(buffer.toString()).version).toBe(7);
  await p.evaluate((k) => localStorage.removeItem(k), key);
  await p.waitForLoadState('networkidle');
  await p.reload();
  await p
    .getByLabel('Backup file')
    .setInputFiles({ name: 'farm.json', mimeType: 'application/json', buffer });
  await p.getByLabel(/I understand/).check();
  await click(p, 'Restore selected data');
  await expect(main).toContainText('Selected data restored');
  expect(await saved(p)).toEqual(before);
  expect(requests.join(' ')).not.toMatch(
    /Field-14582|Lot-47298|Sample-69174|Ref-82613|Mill-596268/,
  );
});
test('new farm has useful empty states, finds links by task and saves a contract before harvest', async ({
  page: p,
}) => {
  await p.setViewportSize({ width: 390, height: 844 });
  await p.goto('/my-agricultureid#grain-quality');
  await click(p, 'Reject analytics');
  const main = p.locator('main');
  await expect(main).toContainText('Start with a harvest lot');
  await fill(p, 'Find a farm tool', 'margin');
  await tab(p, 'profitability');
  await expect(main).toContainText('No field results');
  await fill(p, 'Find a farm tool', 'delivery');
  await tab(p, 'sales-contracts');
  await click(p, '+ Add contract');
  await choose(p, 'Crop', 'wheat');
  await fill(p, 'Contract reference', 'W-1');
  await fill(p, 'Buyer', 'Mill');
  await fill(p, 'Price per tonne', '8');
  await fill(p, 'Contract tonnes', '25');
  await click(p, 'Save contract');
  await expect(main).toContainText('25 t remaining');
  await p.reload();
  await expect(main).toContainText('W-1');
  await click(p, 'Edit W-1');
  await fill(p, 'Contract tonnes', '32');
  await click(p, 'Save contract');
  await expect(main).toContainText('32 t remaining');
  await click(p, 'Delete W-1');
  await click(p, 'Confirm delete');
  await expect(main).toContainText('Contract removed');
});
