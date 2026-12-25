import { test, expect, type Page } from '@playwright/test';
const library = '/my-agricultureid',
  compare = '/compare/custom';
async function open(page: Page, path: string) {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto(path);
  await page.getByRole('button', { name: 'Reject analytics' }).click();
}
test('A crop comparison accepts two to four unique profiles, filters and resets', async ({
  page,
}) => {
  await open(page, compare + '?type=crop&ids=wheat,wheat,constructor,barley');
  const results = page.getByRole('region', { name: 'Comparison results' });
  await expect(results).toContainText('Wheat');
  await expect(results).toContainText('Barley');
  await expect(page.getByText('2 of 4 selected')).toBeVisible();
  await page.getByLabel('Find profiles').fill('corn');
  await page.getByLabel('Add a profile').selectOption('maize');
  await page.getByLabel('Add a profile').selectOption('rice');
  await expect(results.locator('thead th')).toHaveCount(5);
  expect(
    await results
      .locator('table')
      .evaluate((t) => t.scrollWidth <= t.parentElement!.clientWidth),
  ).toBe(true);
  await expect(page.getByLabel('Add a profile')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
  await page.getByRole('button', { name: 'Remove Wheat', exact: true }).click();
  await expect(results.locator('thead th')).toHaveCount(4);
  await page.getByRole('button', { name: 'Clear selection' }).click();
  await expect(results).toHaveCount(0);
});
test('Costs respect each lot and label and keep prices out of links and storage', async ({
  page,
}) => {
  await open(page, compare + '?type=fertilizer&ids=urea,ammonium-sulfate');
  const a = page.locator('[data-product="urea"]'),
    b = page.locator('[data-product="ammonium-sulfate"]');
  await a.getByLabel('Urea Price').fill('23');
  await b.getByLabel(/Price/).fill('10,50');
  await b.getByLabel(/Mass/).fill('25');
  await expect(a).toContainText('1 USD / kg N');
  await expect(b).toContainText('2 USD / kg N');
  await expect(a).toContainText('Lowest cost');
  await page
    .getByRole('combobox', { name: 'Currency', exact: true })
    .selectOption('UAH');
  await page
    .getByRole('combobox', { name: 'Nutrient', exact: true })
    .selectOption('S');
  await expect(b).toContainText('1.75 UAH / kg S');
  await expect(a).toContainText('Enter the percentage');
  await a.getByLabel('Urea S (%)').fill('102');
  await expect(a).toContainText('from 0 to 100');
  await a.getByLabel('Urea Price').fill('847.392');
  expect(page.url()).not.toContain('847');
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain(
    '847.392',
  );
  await page.getByRole('button', { name: 'Reset inputs' }).click();
  await expect(a.getByLabel('Urea Price')).toHaveValue('');
});
test('Saved crops and products flow into My Farm, tools, calendars and a comparison', async ({
  page,
}) => {
  await open(page, '/crops');
  await page.locator('[data-save="/crops/wheat"]').click();
  await page.goto(library + '#crops');
  const collection = page.locator('ul[aria-label="My Crops"]');
  await expect(collection).toContainText('Wheat');
  const input = page.getByLabel('Find or add crops');
  await input.fill('maize');
  await page.locator('[data-save="/crops/maize"]').click();
  await input.clear();
  await collection.getByLabel('Compare Wheat').check();
  await collection.getByLabel('Compare Maize').check();
  await page.getByRole('link', { name: /Compare selected/ }).click();
  await expect(page.getByText('2 of 4 selected')).toBeVisible();
  await expect(page.locator('main table th[scope="col"]')).toHaveCount(3);
  await page.goto(library + '#fertilizers');
  await page.locator('[data-save="/fertilizers/urea"]').click();
  await page.goto('/tools/fertilizer-nutrient-calculator');
  await page.locator('[data-page-actions] [data-save]').click();
  await page.goto(library + '#farm');
  await page.setViewportSize({ width: 1360, height: 900 });
  const links = page.locator('nav[aria-label="Farm collections"] a');
  await expect(links).toHaveCount(3);
  expect(
    await links.evaluateAll(
      (nodes) => new Set(nodes.map((n) => n.getBoundingClientRect().top)).size,
    ),
  ).toBe(1);
  await expect(
    page.getByRole('heading', { name: 'My Farm Dashboard' }),
  ).toHaveCSS('color', 'rgb(255, 255, 255)');
  await page.setViewportSize({ width: 320, height: 844 });
  await expect(
    page.getByRole('region', { name: 'My Fertilizers' }),
  ).toContainText('Urea');
  await expect(page.getByRole('region', { name: 'Saved tools' })).toContainText(
    /fertilizer nutrient/i,
  );
  await page
    .getByRole('region', { name: 'Calendars for my crops' })
    .locator('[data-save="/crop-calendars/wheat"]')
    .click();
  await page.reload();
  await expect(
    page.getByRole('region', { name: 'Saved calendars' }),
  ).toContainText('Wheat');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});
for (const [dir, count] of [
  ['breeds', 71],
  ['cultivars', 78],
  ['soils', 21],
] as const) {
  test(
    dir + ' cards open the right profile, save and compare',
    async ({ page }) => {
      await open(page, '/' + dir);
      await page
        .getByRole('button', {
          name: count === 21 ? 'Show 9 more' : 'Show all ' + count,
        })
        .click();
      const cards = page.locator('[data-reference-card]');
      await expect(cards).toHaveCount(count);
      await cards.first().locator('[data-save]').click();
      await expect(cards.first().locator('[data-save]')).toHaveAttribute(
        'aria-pressed',
        'true',
      );
      await cards
        .first()
        .getByRole('link', { name: /^Compare / })
        .click();
      await expect(page.getByText('1 of 4 selected')).toBeVisible();
      await page.getByLabel('Add a profile').selectOption({ index: 1 });
      await expect(page.locator('main table')).toBeVisible();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(320);
    },
  );
}
