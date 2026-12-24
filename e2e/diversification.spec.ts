import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
const route = '/global-crop-supply-diversification-explorer';
test('compares all cucumber groups, changes target, retains the pair and exports at 320px', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 820 });
  await page.goto(route);
  await page.getByRole('button', { name: 'Reject analytics' }).click();
  const box = page.getByRole('region', { name: 'Harvest diversification' });
  const numbers = box
    .getByRole('status', { name: 'Harvest counts' })
    .locator('strong');
  await expect(numbers).toHaveText(['365', '334', '31', '60']);
  await expect(box.locator('[data-month]')).toHaveCount(12);
  const csv = page.waitForEvent('download');
  await box.getByText('Combinations CSV').click();
  const s = await readFile(await (await csv).path(), 'utf8');
  expect(s.trim().split('\n')).toHaveLength(16);
  expect(s).toContain('MAR TCD,PAK TUN,334,31,yes,May 1 – May 31');
  await box.getByRole('button', { name: 'Increase target by one day' }).click();
  await expect(box.getByRole('slider')).toHaveValue('301');
  await box.getByRole('slider').press('Home');
  await expect(
    box.getByRole('button', { name: 'Decrease target by one day' }),
  ).toBeDisabled();
  await expect(
    box.getByText('How few countries can reach 1 day?'),
  ).toBeVisible();
  await box.getByRole('slider').press('End');
  await expect(
    box.getByText('How few countries can reach 365 days?'),
  ).toBeVisible();
  await box.getByLabel('Remove two countries').selectOption({ index: 0 });
  await expect(numbers).toHaveText(['365', '123', '242', '60']);
  await expect(page).toHaveURL(/target=365&drop=MAR,TCD/);
  await page.reload();
  await expect(numbers).toHaveText(['365', '123', '242', '60']);
  await box.getByText('Compare all 15 combinations').click();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});
test('opens a real exclusion from the barley study and handles bad links', async ({
  page,
}) => {
  await page.goto(
    '/compare/seasons/barley-four-origins-bolivia-chile-ecuador-uganda',
  );
  await page.getByRole('button', { name: 'Reject analytics' }).click();
  const choices = page
    .getByRole('region', { name: 'Country combinations' })
    .getByRole('link', { name: /Test without/ });
  await expect(choices).toHaveCount(6);
  await choices.first().click();
  const box = page.getByRole('region', { name: 'Harvest diversification' });
  await expect(
    box.getByRole('status', { name: 'Harvest counts' }).locator('strong'),
  ).toHaveText(['337', '123', '214', '15']);
  await page.goto(route + '#crop=barley&origins=BOL,CHL&drop=BOL,BOL');
  await expect(box.getByRole('alert')).toBeVisible();
  await box.getByText('Reset to cucumber example').click();
  await expect(box.getByRole('alert')).toHaveCount(0);
});
test('keeps the FAO directory and activity labels distinct for Zambia', async ({
  page,
}) => {
  await page.goto('/crop-calendars/cucumber');
  const note = page.locator('[data-aez="ZMB004"]');
  await expect(note).toContainText('Region IIa');
  await expect(note).toContainText('Region III');
  await expect(note).toContainText('21 match this number alone');
});
