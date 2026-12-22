import { test, expect } from '@playwright/test';

test('density example loads on demand, resets and keeps the base canonical', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const path = '/tools/plant-density-calculator';
  await page.goto(path);
  const reject = page.getByRole('button', { name: 'Reject analytics' });
  if (await reject.isVisible()) await reject.click();
  const field = page.getByLabel('Row spacing (m)', { exact: true });
  await expect(field).toHaveValue('');
  await expect(
    page.getByRole('heading', { name: /How many plants fit per acre/ }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Load example' }).click();
  await expect(field).toHaveValue('0.75');
  await expect(
    page.locator('dd').filter({ hasText: 'plants/acre' }),
  ).toContainText('26,979');
  await page.getByRole('button', { name: 'Reset', exact: true }).click();
  await expect(field).toHaveValue('');
  await page.goto(path + '?row=1&inrow=1');
  await expect(
    page.locator('dd').filter({ hasText: 'plants/acre' }),
  ).toContainText('4,047');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://agricultureid.com' + path,
  );
});

test('readable without JavaScript on a narrow screen', async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({
    javaScriptEnabled: false,
    baseURL,
    viewport: { width: 360, height: 800 },
  });
  for (const [path, selector, content] of [
    ['/', 'main', 'Questions from the field'],
    ['/agricultural-data', 'main', 'Changes to official records'],
    [
      '/tools/irrigation-volume-calculator',
      'section[aria-labelledby="example"]',
      '625 m³',
    ],
    [
      '/agricultural-markets/wheat-grain',
      '#market-summary',
      'Wheat Grain production',
    ],
    ['/crop-calendars/maize', '#country-USA', 'Kansas'],
  ] as const) {
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator(selector)).toContainText(content);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
      path,
    ).toBe(true);
  }
  await expect(page.locator('main tbody tr')).toHaveCount(99);
  await page.locator('a[href="#country-USA"]').click();
  await expect(page).toHaveURL(/#country-USA$/);
  await page.close();
});

test('entity pages link to the curated comparisons they participate in', async ({
  page,
}) => {
  for (const [path, destination] of [
    ['/crops/wheat', '/compare/crops/temperate-cereals'],
    ['/countries/brazil', '/compare/countries/americas-grain-exporters'],
  ] as const) {
    await page.goto(path);
    await expect(
      page.locator('main a[href="' + destination + '"]'),
    ).toHaveCount(1);
  }
});
