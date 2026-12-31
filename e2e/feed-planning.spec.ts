import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
test('Saved mixes, scheduling, margins and dashboard survive a backup', async ({
  page,
}) => {
  test.setTimeout(110000);
  await page.setViewportSize({ width: 320, height: 820 });
  const calls: string[] = [];
  page.on('request', (r) => calls.push(r.url() + ' ' + (r.postData() ?? '')));
  await page.goto('/my-agricultureid#feed-dashboard');
  await page.getByRole('button', { name: 'Reject analytics' }).click();
  const main = page.locator('main');
  const tab = (name: string) =>
    main
      .getByRole('navigation', { name: 'Feed workflow' })
      .getByRole('link', { name, exact: true })
      .click();
  const button = (name: string) =>
    main.getByRole('button', { name, exact: true }).click();
  const fill = (name: string, v: string) =>
    main.getByLabel(name, { exact: true }).fill(v);
  await tab('Livestock');
  await fill('Group name', 'Heifers-83618');
  await fill('Head count', '10');
  await button('Save group');
  await tab('Feed lots');
  for (const [name, dm, cp] of [
    ['Lot-A8266', '50', '10'],
    ['Lot-B8266', '90', '20'],
  ] as const) {
    await fill('Lot name', name);
    await fill('Opening weight (kg as fed)', '100');
    await fill('Price / tonne as fed (optional)', '200');
    await fill('Dry matter (% as fed)', dm);
    await fill('Crude protein (% DM, optional)', cp);
    await button('Save feed lot');
    await expect(main).toContainText(name);
  }
  await tab('Mixes');
  await fill('Mix name', 'Winter-28479');
  for (const i of [1, 2]) {
    await main
      .getByRole('combobox', { name: 'Ingredient ' + i, exact: true })
      .selectOption({ index: i });
    await fill('Kg / head / day · ' + i, i === 1 ? '5' : '2');
  }
  await expect(main).toContainText('14.186%');
  await button('Save mix');
  await button('Apply mix');
  await button('Confirm apply mix');
  await tab('Calendar');
  await fill('Planning period (days)', '5');
  await button('Update period');
  await expect(main).toContainText('Short by 150 kg');
  await fill('Expected weight (kg)', '200');
  await button('Save delivery');
  await expect(main).toContainText('Closing 50');
  await button('Receive delivery');
  await button('Confirm receive delivery');
  await expect(main).toContainText('Opening 300');
  await tab('Margins');
  await fill('Output unit', 'L');
  await fill('Units sold / group / day', '100');
  await fill('Price per unit', '1');
  await fill('Other costs / group / day', '30');
  await button('Save budget');
  await expect(main).toContainText('280.00');
  await tab('Overview');
  await page.reload();
  await expect(main).toContainText('56.00');
  await expect(
    main.getByRole('heading', { name: 'Allocated demand covered' }),
  ).toHaveCSS('color', 'rgb(255, 255, 255)');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
  await page.goto('/my-agricultureid#backup');
  const [file] = await Promise.all([
    page.waitForEvent('download'),
    button('Download backup (.json)'),
  ]);
  const buffer = await readFile(await file.path());
  const saved = JSON.parse(buffer.toString());
  expect(saved.version).toBe(9);
  await page.evaluate(() => localStorage.removeItem('agricultureid_farm_v1'));
  await page.reload();
  await page
    .getByLabel('Backup file')
    .setInputFiles({ name: 'farm.json', mimeType: 'application/json', buffer });
  await expect(main).toContainText('Feed mixes');
  await page.getByLabel(/I understand/).check();
  await button('Restore selected data');
  await expect(main).toContainText('Selected data restored');
  await page.goto('/my-agricultureid#feed-mix');
  await expect(main).toContainText('Winter-28479');
  expect(calls.join(' ')).not.toMatch(/Heifers-83618|Winter-28479|Lot-A8266/);
});
