import { test, expect, type Page } from '@playwright/test';
const home = '/my-agricultureid',
  key = 'agricultureid_farm_v1';
async function open(page: Page, tab = 'fields') {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto(home + '#' + tab);
  await page.getByRole('button', { name: 'Reject analytics' }).click();
}
const add = (p: Page) => p.getByRole('button', { name: '+ Add field' });
const read = (p: Page) =>
  p.evaluate((k) => JSON.parse(localStorage.getItem(k) || 'null'), key);
test('create a field, check sourced windows and update next-year tasks without transmitting inputs', async ({
  page,
}) => {
  const requests: string[] = [];
  page.on('request', (r) => requests.push(r.url() + (r.postData() ?? '')));
  await open(page);
  await add(page).click();
  await page.getByLabel('Field name').fill('West-9362');
  await page.getByLabel('Area', { exact: true }).fill('12,75');
  await page
    .getByRole('combobox', { name: 'Crop', exact: true })
    .selectOption('wheat');
  await page.getByLabel('Soil type').selectOption('loam-soil');
  await page.getByLabel('Planned sowing').fill('2027-10-15');
  await page.getByLabel('Planned harvest').fill('2027-06-11');
  await page.getByRole('button', { name: 'Save field' }).click();
  await expect(page.locator('main [role=alert]')).toContainText('after sowing');
  await page.getByLabel('Planned harvest').fill('2028-06-11');
  await page.getByRole('button', { name: 'Save field' }).click();
  await expect(page.getByRole('article')).toContainText('12.75 ha');
  await page.reload();
  await page.getByRole('button', { name: 'Calendar for West-9362' }).click();
  await expect(
    page.getByRole('heading', { name: 'October 2027' }),
  ).toBeVisible();
  const zone = page.getByLabel('Region and season');
  await zone.selectOption({ index: 1 });
  await expect(page.getByText(/^Sowing · /)).toBeVisible();
  await expect(
    page.locator('p').filter({ hasText: /^Harvest · / }),
  ).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
  await page.getByRole('checkbox', { name: 'Complete Sowing' }).check();
  await page.getByRole('button', { name: /Harvest · West-9362/ }).click();
  await page.getByRole('button', { name: 'Edit Harvest' }).click();
  await page.getByLabel('Date', { exact: true }).fill('2028-06-15');
  await page.getByLabel('Task name').fill('Harvest-3647');
  await page.getByRole('button', { name: 'Save task' }).click();
  await expect(page.getByRole('region', { name: 'Agenda' })).toContainText(
    'Harvest-3647',
  );
  expect(JSON.stringify(requests)).not.toMatch(
    /West-9362|2027-10-15|2028-06-15|Harvest-3647/,
  );
  await page.goto(home + '#farm');
  await expect(page.getByRole('region', { name: 'Farm plan' })).toContainText(
    'Harvest-3647',
  );
  await page.goto(home + '#fields');
  await page.getByRole('button', { name: 'Edit West-9362' }).click();
  await page.getByLabel('Field name').fill('South');
  await page.getByRole('button', { name: 'Save field' }).click();
  await page.getByRole('button', { name: 'Delete South' }).click();
  await page.getByRole('button', { name: 'Confirm delete' }).click();
  const saved = await read(page);
  expect(saved.fields).toHaveLength(0);
  expect(saved.tasks).toMatchObject([
    { field: '', done: true },
    { field: '', day: '2028-06-15', label: 'Harvest-3647' },
  ]);
});
test('leap day and standalone tasks work across tabs without a field', async ({
  page,
  context,
}) => {
  await open(page, 'calendar');
  const second = await context.newPage();
  await second.goto(home + '#farm');
  await expect(second.getByRole('region', { name: 'Farm plan' })).toBeVisible();
  await page.getByRole('button', { name: '+ Add task' }).click();
  await page.getByLabel('Date', { exact: true }).fill('2028-02-29');
  await page
    .getByRole('combobox', { name: 'Activity', exact: true })
    .selectOption('Scouting');
  await page.getByLabel('Task name').fill('Inspect row 12');
  await page.getByRole('button', { name: 'Save task' }).click();
  await expect(second.getByRole('region', { name: 'Farm plan' })).toContainText(
    'Inspect row 12',
  );
  await page.getByRole('button', { name: 'Next month' }).click();
  await expect(page.getByRole('heading', { name: 'March 2028' })).toBeVisible();
  await page.getByRole('button', { name: 'Previous month' }).click();
  await page.getByRole('button', { name: /Feb 29, 2028/ }).click();
  await page.getByRole('button', { name: 'Delete Inspect row 12' }).click();
  await page.getByRole('button', { name: 'Confirm delete' }).click();
  expect(await read(page)).toBeNull();
  await expect(
    second.getByRole('region', { name: 'Farm plan' }),
  ).not.toContainText('Inspect row 12');
});
test('unreadable storage is kept intact', async ({ page }) => {
  await open(page);
  await page.evaluate((k) => localStorage.setItem(k, '{bad'), key);
  await page.reload();
  await expect(page.locator('main [role=alert]')).toContainText(
    'could not be read',
  );
  await expect(add(page)).toHaveCount(0);
  expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe('{bad');
});
