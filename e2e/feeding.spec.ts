import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test('Local livestock, inventory, group demand, costs and v8 recovery', async ({
  page: p,
}) => {
  test.setTimeout(110000);
  await p.setViewportSize({ width: 320, height: 820 });
  const requests: string[] = [];
  p.on('request', (r) => requests.push(r.url() + ' ' + (r.postData() ?? '')));
  await p.goto('/feed-crops?crop=maize');
  await p.getByRole('button', { name: 'Reject analytics' }).click();
  const main = p.locator('main');
  const button = (name: string) =>
    main.getByRole('button', { name, exact: true }).click();
  const fill = (name: string, value: string) =>
    main.getByLabel(name, { exact: true }).fill(value);
  const tab = (name: string) =>
    main
      .getByRole('navigation', { name: 'Feed workflow' })
      .getByRole('link', { name, exact: true })
      .click();
  await expect(main.locator('[data-analysis="13883"]')).toContainText(
    '32.5% as fed',
  );
  await main.locator('[data-analysis="13883"] a').click();
  await expect(
    main.locator('select[name=node],select:has(option[value="13883"])').first(),
  ).toHaveValue('13883');
  await button('Use reference values');
  await expect(
    main.getByLabel('Dry matter (% as fed)', { exact: true }),
  ).toHaveValue('32.5');
  await fill('Lot name', 'Crop-18404');
  await fill('Opening weight (kg as fed)', '1100');
  await fill('Price / tonne as fed (optional)', '70');
  await fill('Dry matter (% as fed)', '35');
  await fill('Crude protein (% DM, optional)', '10');
  await button('Save feed lot');
  await button('Record movement');
  await fill('Weight (kg as fed)', '1200');
  await button('Save movement');
  await expect(main.getByRole('alert')).toContainText('negative');
  await fill('Weight (kg as fed)', '100');
  await button('Save movement');
  await expect(main).toContainText('1,000 kg');
  await tab('Livestock');
  await fill('Group name', 'Cows-33241');
  await fill('Head count', '10');
  await fill('Target kg DM / head / day (optional)', '4');
  await button('Save group');
  await tab('Balance');
  await fill('As-fed kg / head / day', '10');
  await button('Save allocation');
  await expect(main).toContainText('10 full days');
  await expect(main).toContainText('Short by 2,000 kg');
  await expect(main).toContainText('0.5 kg DM below');
  await expect(main).toContainText('210.00 for 30 days');
  await p.reload();
  await expect(main).toContainText('Short by 2,000 kg');
  await tab('Costs');
  await main
    .locator('select:has(option:text-is("Enter a quote"))')
    .selectOption({ label: 'Crop-18404' });
  await button('Calculate cost');
  await expect(main).toContainText('200.00');
  await expect(main).toContainText('2.00');
  expect(await p.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
  await p.goto('/my-agricultureid#backup');
  const [file] = await Promise.all([
    p.waitForEvent('download'),
    button('Download backup (.json)'),
  ]);
  const buffer = await readFile(await file.path());
  const saved = JSON.parse(buffer.toString());
  expect(saved.version).toBe(8);
  await p.evaluate(() => localStorage.removeItem('agricultureid_farm_v1'));
  await p.reload();
  await p
    .getByLabel('Backup file')
    .setInputFiles({ name: 'farm.json', mimeType: 'application/json', buffer });
  await expect(main).toContainText('Feed allocations');
  await p.getByLabel(/I understand/).check();
  await button('Restore selected data');
  await expect(main).toContainText('Selected data restored');
  expect(
    await p.evaluate(() =>
      JSON.parse(localStorage.getItem('agricultureid_farm_v1')!),
    ),
  ).toEqual(saved.plan);
  expect(requests.join(' ')).not.toMatch(/Crop-18404|Cows-33241/);
});
