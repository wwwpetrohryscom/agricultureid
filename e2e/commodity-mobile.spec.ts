import { test, expect } from '@playwright/test';

test.use({ viewport: { width: 320, height: 800 }, javaScriptEnabled: false });

test('long FAOSTAT dataset names wrap inside the commodity page', async ({
  page,
}) => {
  await page.goto('/commodities/groundnuts');
  const source = page
    .getByRole('link', { name: /Trade_DetailedTradeMatrix/ })
    .first();
  await expect(source).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
});
