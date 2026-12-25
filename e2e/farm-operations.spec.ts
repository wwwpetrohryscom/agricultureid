import { test, expect, type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';
const key = 'agricultureid_farm_v1';
const field = {
  id: 'north',
  name: 'Field-91746',
  area: 10,
  unit: 'ha',
  crop: 'wheat',
  soil: '',
};
const tab = (page: Page, id: string) =>
  page.locator('main nav a[href="#' + id + '"]').click();
const click = (page: Page, name: string) =>
  page.getByRole('button', { name, exact: true }).click();
const plan = (page: Page) =>
  page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null'), key);
async function start(page: Page, view: string, empty = false) {
  await page.setViewportSize({ width: 320, height: 900 });
  const requests: string[] = [];
  page.on('request', (r) =>
    requests.push(r.url() + ' ' + (r.postData() ?? '')),
  );
  await page.goto('/my-agricultureid#' + view);
  await click(page, 'Reject analytics');
  if (!empty) {
    await page.evaluate(
      ({ key, field }) =>
        localStorage.setItem(
          key,
          JSON.stringify({
            fields: [field],
            tasks: [
              {
                id: 'one',
                field: field.id,
                day: '2025-08-03',
                kind: 'Harvest',
                done: false,
                label: 'Gather-93940',
              },
            ],
          }),
        ),
      { key, field },
    );
    await page.reload();
  }
  return async () => {
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(320);
    expect(requests.join(' ')).not.toMatch(/91746|93940|80472|89305|30674/);
  };
}
test('seed plans use input units, carry year to budgets and refresh after editing', async ({
  page,
}) => {
  const verify = await start(page, 'seed-plan');
  const main = page.locator('main');
  await page.getByLabel('Harvest year').selectOption('2026');
  await page.getByLabel('Currency').selectOption('UAH');
  await click(page, '+ Add seed plan');
  await page.getByLabel('Variety or lot').fill('Seed-80472');
  await page.getByLabel('Calculation method').selectOption('stand');
  await page.getByLabel('Target plants/m²').fill('300');
  await page.getByLabel('Thousand-seed weight (g)').fill('36');
  await page.getByLabel('Germination (%)').fill('90');
  await page.getByLabel('Field establishment (%)').fill('80');
  await page
    .getByRole('combobox', { name: 'Per', exact: true })
    .selectOption('bag');
  await page.getByLabel('Bag size').fill('25');
  await page.getByLabel('Price (UAH)').fill('300');
  await expect(main).toContainText('1,500 kg');
  await click(page, 'Save seed plan');
  await expect(main).toContainText('UAH 18,000.00');
  await tab(page, 'economics');
  await expect(page.getByLabel('Harvest year')).toHaveValue('2026');
  await expect(main).toContainText('UAH 18,000.00');
  await tab(page, 'seed-plan');
  await click(page, 'Edit Seed-80472');
  await page.getByLabel('Calculation method').selectOption('rate');
  await page.getByLabel('Seed rate (kg/ha)', { exact: true }).fill('150,5');
  await click(page, 'Save seed plan');
  await tab(page, 'farm');
  await expect(main).toContainText('UAH 18,060.00');
  await click(page, 'Complete Gather-93940');
  await expect(main).toContainText('Completed Gather-93940');
  await click(page, 'Undo');
  expect((await plan(page)).tasks[0].done).toBe(false);
  await verify();
  await tab(page, 'seed-plan');
  await click(page, 'Delete Seed-80472');
  await click(page, 'Confirm delete');
  await expect(page.getByLabel('Currency')).toBeEnabled();
  expect((await plan(page)).books?.length ?? 0).toBe(0);
});
test('soil tests compare matching samples and distinguish zero from missing', async ({
  page,
}) => {
  const verify = await start(page, 'soil-tests');
  for (const [date, ph] of [
    ['2024-06-11', '6'],
    ['2025-06-12', '6,4'],
  ] as const) {
    await click(page, '+ Add soil test');
    await page.getByLabel('Sample date').fill(date);
    await page.getByLabel('Depth from surface').fill('20');
    await page.getByLabel('Lab and method').fill('Water-89305');
    await page.getByLabel('pH', { exact: true }).fill('15');
    await click(page, 'Save soil test');
    await expect(page.locator('main [role=alert]')).toContainText(
      'Check results',
    );
    await page.getByLabel('pH', { exact: true }).fill(ph);
    await page.getByLabel('Phosphorus (P)').fill('0');
    await click(page, 'Save soil test');
  }
  await page.reload();
  await expect(page.locator('main')).toContainText('Change from 2024-06-11');
  await expect(page.locator('main')).toContainText('+0.4');
  expect((await plan(page)).tests[1]).toMatchObject({ p: 0, k: null, ph: 6.4 });
  await verify();
  await click(page, 'Delete soil test 2024-06-11');
  await click(page, 'Confirm delete');
  expect((await plan(page)).tests).toHaveLength(1);
});
test('inventory works without fields, blocks negative stock and survives backup and restore', async ({
  page,
}) => {
  const verify = await start(page, 'inventory', true);
  await click(page, '+ Add item');
  await page.getByLabel('Item name or lot').fill('Stock-30674');
  await page.getByLabel('Crop (optional)').selectOption('wheat');
  await page.getByLabel('Opening balance').fill('100');
  await page.getByLabel('Low stock at').fill('30');
  await click(page, 'Save item');
  await click(page, 'Receive Stock-30674');
  await page.getByLabel('Received (kg)').fill('20');
  await click(page, 'Save movement');
  await click(page, 'Use Stock-30674');
  await page.getByLabel('Used (kg)').fill('130');
  await click(page, 'Save movement');
  await expect(page.locator('main [role=alert]')).toContainText('negative');
  await page.getByLabel('Used (kg)').fill('90');
  await click(page, 'Save movement');
  await page.getByLabel('Low stock only').check();
  await expect(page.locator('main article')).toContainText('30 kg');
  await verify();
  await tab(page, 'backup');
  const [file] = await Promise.all([
    page.waitForEvent('download'),
    click(page, 'Download backup (.json)'),
  ]);
  const buffer = await readFile(await file.path());
  expect(JSON.parse(buffer.toString()).version).toBe(3);
  await page.evaluate((key) => localStorage.removeItem(key), key);
  await page.reload();
  await page.getByLabel('Backup file').setInputFiles({
    buffer,
    name: 'backup.json',
    mimeType: 'application/json',
  });
  await page.getByLabel(/I understand/).check();
  await click(page, 'Restore selected data');
  await expect(page.locator('main')).toContainText('Selected data restored');
  await tab(page, 'inventory');
  await expect(page.locator('main article')).toContainText('30 kg');
  expect((await plan(page)).stock[0].moves).toHaveLength(2);
  await click(page, 'Delete Stock-30674');
  await click(page, 'Confirm delete');
  expect(await plan(page)).toBeNull();
  await verify();
});
