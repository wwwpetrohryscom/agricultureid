import { test, expect, type Page } from '@playwright/test';

async function open(page: Page, path: string) {
  await page.setViewportSize({ width: 320, height: 820 });
  await page.goto(path);
  await page.getByRole('button', { name: 'Reject analytics' }).click();
}
test('Mobile menu supports keyboard dismissal and main task shortcuts', async ({
  page,
}) => {
  await open(page, '/');
  const menu = page.getByRole('button', { name: 'Open menu' });
  await menu.click();
  const dialog = page.getByRole('dialog', { name: 'Site menu' });
  // The nine directory sections are joined by five farm groups.
  await expect(dialog.locator('summary')).toHaveCount(14);
  const harvest = dialog
    .locator('details')
    .filter({ has: page.getByText('Harvest & sales', { exact: true }) });
  await harvest.locator('summary').click();
  for (const id of [
    'harvest-tracker',
    'grain-quality',
    'grain-storage',
    'sales-contracts',
    'crop-sales',
    'cash-flow',
  ]) {
    await expect(
      harvest.locator('a[href="/my-agricultureid#' + id + '"]'),
    ).toBeVisible();
  }
  await harvest.locator('summary').click();
  await dialog.locator('summary').nth(4).click();
  await expect(dialog.locator('details[open] a').first()).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await menu.click();
  await dialog.locator('nav a[href="/crop-calendars"]').click();
  const list = page.locator('[data-directory]');
  await expect(list.getByRole('status')).toContainText('of 148');
  await list.getByRole('searchbox').fill('corn');
  await expect(list.locator('a[href="/crop-calendars/maize"]')).toBeVisible();
  await list.getByRole('searchbox').fill('xyzxyzz');
  await expect(list.getByRole('status')).toContainText('No matches');
  await list.getByRole('button', { name: 'Clear filters' }).click();
  await list.getByRole('button', { name: /Show .* more/ }).click();
  await expect(list.locator('li')).toHaveCount(24);
  await expect(page.locator('body')).toHaveCSS('overflow-y', /visible|auto/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});
test('Links to seasonal comparisons open the right filter and allow refinement', async ({
  page,
}) => {
  await open(page, '/compare#season-directory');
  const groups = page.locator('[data-group-browser]');
  await expect(groups.getByRole('combobox')).toHaveValue('season-directory');
  await expect(groups.getByRole('status')).toContainText('of 152');
  await groups.getByRole('searchbox').fill('concentration');
  await expect(groups.locator('[data-browse-group]:visible')).toHaveCount(1);
  await expect(groups.getByRole('status')).toContainText('of 16');
  await groups.getByRole('button', { name: 'Show all 16' }).click();
  await expect(groups.locator('li:visible')).toHaveCount(16);
  await groups.getByRole('button', { name: 'Clear filters' }).click();
  await expect(groups.getByRole('combobox')).toHaveValue('');
  await expect(groups.locator('[data-browse-group]:visible')).toHaveCount(9);
});
test('Header search is keyboard accessible and full search puts results before mobile filters', async ({
  page,
}) => {
  await open(page, '/');
  const button = page.getByRole('button', {
    name: 'Search AgricultureID',
    exact: true,
  });
  await button.click();
  const field = page.locator('#site-search-input');
  await expect(field).toBeFocused();
  await field.fill('wheat');
  await expect(
    page.locator('#site-search-panel a[href="/crops/wheat"]'),
  ).toBeVisible({ timeout: 15000 });
  await field.press('Escape');
  await expect(button).toBeFocused();
  await page.getByLabel('Search all of AgricultureID').fill('wheat');
  await page.getByLabel('Search all of AgricultureID').press('Enter');
  await expect(page.locator('#site-search')).toHaveValue('wheat');
  await expect(page.locator('main ul.space-y-3 li a').first()).toBeVisible({
    timeout: 15000,
  });
  await expect(page.locator('#search-filters')).toBeHidden();
  await page.getByRole('button', { name: 'Show filters' }).click();
  await page.locator('#search-filters button[aria-pressed]').first().click();
  await page.getByRole('button', { name: /See results/ }).click();
  await expect(
    page.getByRole('button', { name: 'Show filters (1)' }),
  ).toBeVisible();
});
test.describe('Static calendar directory', () => {
  test.use({ javaScriptEnabled: false });
  test('All calendars and comparisons remain readable without JavaScript', async ({
    page,
  }) => {
    await page.goto('/crop-calendars');
    await expect(page.locator('main [data-directory] > ul > li')).toHaveCount(
      148,
    );
    await expect(page.locator('main #season-directory > ul > li')).toHaveCount(
      152,
    );
    await expect(
      page.locator('main [data-directory] a[href="/crop-calendars/wheat"]'),
    ).toBeVisible();
  });
});
test('Phone readers can jump between profile sections and open the crop calendar', async ({
  page,
}) => {
  await open(page, '/crops/wheat');
  const menu = page.locator('article header details');
  await menu.locator('summary').click();
  await menu.locator('a[href="#sources"]').click();
  await expect(page.locator('#sources')).toBeInViewport();
  await page.locator('article header a[href="/crop-calendars/wheat"]').click();
  await expect(page.locator('main h1')).toContainText('Wheat planting');
  await page.goto('/countries/ukraine');
  await menu.locator('summary').click();
  await menu.locator('a[href="#latest-data"]').click();
  await expect(page.locator('#latest-data')).toBeInViewport();
});

test('Topic directory leads to filtered countries, calculators and seasonal data', async ({
  page,
}) => {
  await open(page, '/explore');
  const topics = page.getByRole('navigation', { name: 'Topic directory' });
  await topics.locator('a[href="/countries"]').click();
  await page.getByLabel('Find a country').fill('Ukraine');
  await expect(page.locator('[data-browse-group] li:visible')).toHaveCount(1);
  await page.goBack();
  await topics.locator('a[href="/tools"]').click();
  await page.getByLabel('Find a calculator').fill('seed rate');
  await expect(
    page.locator('main a[href="/tools/seed-rate-calculator"]'),
  ).toBeVisible();
  await page.goBack();
  await topics.locator('a[href="/compare#season-directory"]').click();
  await expect(page.getByRole('combobox')).toHaveValue('season-directory');
  await expect(page.getByLabel('Find a comparison')).toBeInViewport();
});

test('Direct calendar shortcuts stay in view when the long list is paged', async ({
  page,
}) => {
  await open(page, '/crop-calendars#calendar-tools');
  await expect(page.getByLabel('Find a crop calendar')).toBeVisible();
  await expect(page.locator('#calendar-tools h3').first()).toBeInViewport();
  await page.goto('/crop-calendars#season-directory');
  await expect(page.getByLabel('Search seasonal comparisons')).toBeInViewport();
});
