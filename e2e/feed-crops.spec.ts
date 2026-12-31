import { test, expect } from '@playwright/test';

test('Feed crops connect breed, crop, livestock and product views', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 820 });
  await page.goto('/breeds/aberdeen-angus');
  await page.getByRole('button', { name: 'Reject analytics' }).click();
  const panel = page.locator('#feed-base');
  await expect(panel).toContainText('parent species');
  await panel.getByRole('link', { name: 'Maize · Whole-plant silage' }).click();
  await expect(page).toHaveURL(/crops\/maize#feed-base/);
  await expect(panel.getByRole('link', { name: 'Feedipedia' })).toHaveCount(4);
  await panel.getByRole('link', { name: 'Cattle' }).first().click();
  await expect(page).toHaveURL(/livestock\/cattle#feed-base/);
  await panel.getByRole('link', { name: /Explore .* feed forms/ }).click();
  await expect(page.locator('main select').first()).toHaveValue('cattle');
  await page.getByPlaceholder('Corn, lucerne, bran…').fill('corn silage');
  await expect(page.locator('main [role=status]')).toHaveText(
    '1 feed form · 1 crop',
  );
  await page.locator('main select').first().selectOption('chickens');
  await expect(page.getByText('No documented match')).toBeVisible();
  await page.getByRole('button', { name: 'Show all feeds' }).click();
  await expect(page.locator('main [role=status]')).toContainText('200 crops');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});

test('Compare two products across filters and keep farm inputs off the URL', async ({
  page,
}) => {
  await page.goto('/feed-crops?crop=maize');
  await page.getByRole('button', { name: 'Reject analytics' }).click();
  await expect(page.locator('main [role=status]')).toContainText(
    '4 feed forms',
  );
  await page
    .getByRole('button', { name: 'Compare Maize Whole-plant silage' })
    .click();
  const lot = page.locator('#dry-matter fieldset').first();
  await lot.getByLabel('DM (%)').fill('35');
  await lot.getByLabel('As fed (kg)').fill('1000');
  await lot.getByLabel('Price / t as fed').fill('70');
  await page.locator('main select').nth(1).selectOption('alfalfa');
  await page.getByRole('button', { name: 'Compare Alfalfa Hay' }).click();
  await expect(page.locator('#dry-matter fieldset')).toHaveCount(2);
  await expect(lot.locator('strong')).toHaveText(['350', '200']);
  await expect(page).toHaveURL(/feed-crops\?crop=alfalfa$/);
  await lot.getByLabel('DM (%)').fill('110');
  await expect(lot.getByRole('alert')).toBeVisible();
  await lot.getByRole('button', { name: /Remove/ }).click();
  await expect(lot).toContainText('Alfalfa');
  await page.reload();
  await expect(page.locator('#dry-matter')).toHaveCount(0);
});

test.describe('Feed reference without scripting', () => {
  test.use({ javaScriptEnabled: false });
  test('crop and animal links render in HTML', async ({ page }) => {
    await page.goto('/feed-crops');
    await expect(
      page.locator('main li a[href="/crops/maize#feed-base"]').first(),
    ).toBeVisible();
    await expect(
      page.locator('main li a[href="/livestock/cattle#feed-base"]').first(),
    ).toBeVisible();
    await expect(
      page.locator('main a[href="https://www.feedipedia.org/node/13883"]'),
    ).toBeVisible();
  });
});
