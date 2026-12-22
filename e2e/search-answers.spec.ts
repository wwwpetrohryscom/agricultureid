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

test('each table loads its own scenario into the calculator, including its assumptions', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  for (const [slug, example, field, value, output] of [
    ['irrigation-volume-calculator', '10 mm', 'area', '1', '125'],
    ['grain-moisture-shrink', '15%', 'm0', '15', '1.163'],
    ['water-removal-calculator', '18%', 'm1', '18', '24.39'],
    ['plant-density-calculator', '10 cm', 'inrow', '0.10', '53,958'],
    ['seed-rate-calculator', '45', 'tsw', '45', '180'],
    ['irrigation-flow-time-calculator', '50', 'flow', '50', '2.5'],
  ] as const) {
    await page.goto('/tools/' + slug + '?source=test');
    const reject = page.getByRole('button', { name: 'Reject analytics' });
    if (await reject.isVisible()) await reject.click();
    const table = page.locator('section[aria-labelledby="reference-table"]');
    await table
      .getByRole('button', {
        name: new RegExp(' ' + example + ' in calculator$'),
      })
      .click();
    await expect(page.locator('#f-' + field)).toHaveValue(value);
    await expect(page.locator('#calculator dl')).toContainText(output);
    expect(new URL(page.url()).search).toBe('');
    await page.getByRole('button', { name: 'Reset', exact: true }).click();
    await expect(page.locator('#calculator dd')).toHaveCount(0);
  }
});
test('state answers, rice links and table values are present in mobile HTML without scripts', async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({
    javaScriptEnabled: false,
    baseURL,
    viewport: { width: 360, height: 800 },
  });
  for (const [slug, state, dates, num] of [
    ['maize', 'Iowa', 'Apr 19 – May 26', 9],
    ['wheat', 'Kansas', 'Sep 10 – Nov 1', 34],
    ['soybean', 'Illinois', 'May 2 – Jun 24', 25],
    ['rice', 'Arkansas', 'Apr 6 – Jun 2', 21],
    ['sorghum', 'Kansas', 'May 5 – Jul 15', 23],
  ] as const) {
    await page.goto('/crop-calendars/' + slug);
    const summary = page.locator('section[aria-labelledby="state-example"]');
    await expect(summary).toContainText(dates);
    await expect(
      summary.locator('a[href$=".pdf#page=' + num + '"]'),
    ).toHaveCount(1);
    const dest = await summary
      .getByRole('link', { name: 'See the ' + state + ' row' })
      .getAttribute('href');
    await expect(page.locator('tr' + dest)).toContainText(state);
    await expect(page.locator('tr' + dest)).toContainText(dates);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
  }
  for (const slug of ['brown-rice', 'milled-rice', 'rice-paddy']) {
    await page.goto('/agricultural-markets/' + slug);
    const panel = page.locator('section[aria-labelledby="rice-forms"]');
    await expect(
      panel.locator('a[href^="/agricultural-markets/"]'),
    ).toHaveCount(2);
    await expect(
      panel.locator('a[href="/agricultural-markets/' + slug + '"]'),
    ).toHaveCount(0);
  }
  await page.goto('/tools/plant-density-calculator');
  const table = page.locator('section[aria-labelledby="reference-table"]');
  await expect(table.locator('tbody tr')).toHaveCount(6);
  await expect(table).toContainText('26,979');
  await expect(table.locator('button')).toHaveCount(0);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.close();
});
