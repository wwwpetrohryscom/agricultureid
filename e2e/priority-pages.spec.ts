import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test.use({ viewport: { width: 360, height: 800 } });

for (const [tool, target, value] of [
  ['irrigation-volume-calculator', 'irrigation-flow-time-calculator', '6.9444'],
  ['grain-moisture-shrink', 'water-removal-calculator', '697.7'],
  ['water-removal-calculator', 'grain-moisture-shrink', '6.977'],
  ['plant-density-calculator', 'row-spacing-calculator', '22.22'],
  ['seed-rate-calculator', 'packaging-quantity-estimator', '77'],
  ['moisture-content-converter', 'dry-matter-calculator', '60'],
  ['irrigation-flow-time-calculator', 'irrigation-volume-calculator', '450'],
  ['production-area-yield-calculator', 'yield-converter', '5,353.1'],
] as const) {
  test(
    tool + ' opens the second calculation with the stated assumptions',
    async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.goto('/tools/' + tool);
      const reject = page.getByRole('button', { name: 'Reject analytics' });
      if (await reject.isVisible()) await reject.click();
      await page
        .getByRole('link', { name: 'Check the result', exact: true })
        .click();
      await expect(page).toHaveURL(/#field-check$/);
      const guide = page.locator('section[aria-labelledby="field-check"]');
      await expect(guide.locator('dt')).toHaveCount(3);
      await guide.locator('a[href^="/tools/"]').click();
      await expect(page).toHaveURL(
        new RegExp('/tools/' + target + '\\?.+#calculator$'),
      );
      await expect(page.locator('#calculator dl')).toContainText(value);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        'https://agricultureid.com/tools/' + target,
      );
      await page.getByRole('button', { name: 'Reset', exact: true }).click();
      await expect(page.locator('#calculator dl')).toHaveCount(0);
      expect(errors).toEqual([]);
    },
  );
}

for (const [crop, gap] of [
  ['maize', '82712690'],
  ['wheat', '26807632'],
  ['paddy-rice', '10337864.16'],
] as const) {
  test(
    crop + ' CSV matches all five rows of the comparison',
    async ({ page }) => {
      await page.goto(
        '/agricultural-markets/' +
          (crop === 'paddy-rice' ? 'rice-paddy' : crop + '-grain'),
      );
      const reject = page.getByRole('button', { name: 'Reject analytics' });
      if (await reject.isVisible()) await reject.click();
      const panel = page.locator(
        'section[aria-labelledby="production-comparison"]',
      );
      const file = page.waitForEvent('download');
      await panel.getByRole('link', { name: /Download five years/ }).click();
      const download = await file;
      expect(download.suggestedFilename()).toBe(
        crop + '-production-2020-2024.csv',
      );
      const csv = (await readFile(await download.path(), 'utf8'))
        .trim()
        .split(/\r?\n/);
      expect(csv).toHaveLength(6);
      expect(csv[5]).toContain(gap);
      const rows = panel.locator('tbody tr');
      await expect(rows).toHaveCount(5);
      for (let i = 0; i < 5; i++) {
        const values = await rows.nth(i).locator('th,td').allTextContents();
        expect(csv[i + 1]).toContain(
          values.map((cell) => cell.replaceAll(',', '')).join('","'),
        );
      }
    },
  );
}
test.describe('Static pages', () => {
  test.use({ javaScriptEnabled: false });
  test('all priority answers and sources are available on small screens without scripts', async ({
    page,
  }) => {
    for (const [path, id, text] of [
      [
        'tools/irrigation-volume-calculator',
        'field-check',
        '6 hours 57 minutes',
      ],
      ['tools/grain-moisture-shrink', 'field-check', '14.89%'],
      ['tools/plant-density-calculator', 'field-check', '24,281'],
      ['tools/water-removal-calculator', 'field-check', '130.23 kg'],
      ['tools/seed-rate-calculator', 'field-check', '77 full bags'],
      ['tools/moisture-content-converter', 'field-check', '150%'],
      ['tools/irrigation-flow-time-calculator', 'field-check', '18 mm'],
      ['tools/production-area-yield-calculator', 'field-check', 'two-thirds'],
      ['crop-calendars/rice', 'season-progress', '29 percentage points ahead'],
      [
        'crop-calendars/soybean',
        'season-progress',
        '15 percentage points ahead',
      ],
      [
        'crop-calendars/sorghum',
        'season-progress',
        '7 percentage points ahead',
      ],
      [
        'agricultural-markets/rice-paddy',
        'production-comparison',
        '10,337,864.16',
      ],
      ['crop-calendars/maize', 'season-progress', '13 percentage points ahead'],
      ['crop-calendars/wheat', 'season-progress', '1 percentage point behind'],
      [
        'agricultural-markets/maize-grain',
        'production-comparison',
        '82,712,690',
      ],
      [
        'agricultural-markets/wheat-grain',
        'production-comparison',
        '26,807,632',
      ],
    ] as const) {
      const res = await page.goto('/' + path);
      expect(res?.status()).toBe(200);
      const panel = page.locator('section[aria-labelledby="' + id + '"]');
      await expect(panel).toContainText(text);
      expect(
        await panel.locator('a[href^="https://"]').count(),
      ).toBeGreaterThan(0);
      if (id === 'production-comparison') {
        const region = panel.getByRole('region', {
          name: 'Annual production comparison',
        });
        for (const width of [320, 375, 360]) {
          await page.setViewportSize({ width, height: 800 });
          expect(
            await region.evaluate((el) => el.scrollWidth <= el.clientWidth),
            path + ' at ' + width,
          ).toBe(true);
        }
      }
      if (id === 'season-progress') {
        await expect(panel.locator('a[href*=".pdf#page="]')).toHaveCount(2);
        await page.locator('a[href="#season-progress"]').click();
        await expect(page).toHaveURL(/#season-progress$/);
      }
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        path,
      ).toBe(true);
    }
  });
});

test('paddy harvest and milled exports use the same trade table year but separate sources', async ({
  page,
}) => {
  await page.goto('/agricultural-markets/rice-paddy');
  const section = page.locator('section[aria-labelledby="rice-forms"]');
  await expect(section).toContainText('207,753,551.26 tonnes of paddy rice');
  await expect(section).toContainText('16,325,729.67 tonnes');
  await expect(section).toContainText('2023');
  await expect(section.locator('a[href$="#data/QCL"]')).toHaveCount(1);
  await expect(section.locator('a[href$="#data/TCL"]')).toHaveCount(1);
});

for (const [
  slug,
  mode,
  missing,
  key1,
  val1,
  key2,
  val2,
  output,
  next,
  needed,
  other,
] of [
  [
    'irrigation-flow-time-calculator',
    'time',
    'hours',
    'volume',
    '450',
    'flow',
    '25',
    '5',
    'volume',
    '5',
    '450',
  ],
  [
    'production-area-yield-calculator',
    'production',
    'production',
    'area',
    '60',
    'yield',
    '6',
    '360',
    'yield',
    '360',
    '6',
  ],
] as const) {
  test(
    slug +
      ' respects the visible mode on first input, switching, sharing and reset',
    async ({ page }) => {
      const path = '/tools/' + slug;
      await page.goto(path);
      const reject = page.getByRole('button', { name: 'Reject analytics' });
      if (await reject.isVisible()) await reject.click();
      const field = (key: string) => page.locator('#f-' + key);
      await expect(field('solve')).toHaveValue(mode);
      await expect(field(missing)).toHaveCount(0);
      await field(key1).fill(val1);
      await field(key2).fill(val2);
      const value = page.locator('#calculator dd').first();
      await expect(value).toContainText(output);
      await field('solve').selectOption(next);
      await field(missing).fill(needed);
      await expect(value).toContainText(other);
      await page.getByRole('button', { name: 'Copy shareable link' }).click();
      const url = new URL(page.url());
      expect(url.searchParams.get('solve')).toBe(next);
      expect(url.searchParams.has(next)).toBe(false);
      await page.reload();
      await expect(value).toContainText(other);
      await page.getByRole('button', { name: 'Reset', exact: true }).click();
      await expect(field('solve')).toHaveValue(mode);
      await expect(field(missing)).toHaveCount(0);
      await expect(value).toHaveCount(0);
      expect(new URL(page.url()).search).toBe('');
    },
  );
}

test('loads moisture and harvested area scenarios on a phone', async ({
  page,
}) => {
  for (const [slug, query, key, value, result] of [
    ['moisture-content-converter', '60%', 'value', '60', '150'],
    ['production-area-yield-calculator', '72', 'area', '72', '5,000'],
  ] as const) {
    await page.goto('/tools/' + slug);
    const reject = page.getByRole('button', { name: 'Reject analytics' });
    if (await reject.isVisible()) await reject.click();
    const table = page.locator('section[aria-labelledby="reference-table"]');
    await expect(table.locator('tbody tr')).toHaveCount(8);
    await table
      .getByRole('button', {
        name: new RegExp(' ' + query + ' in calculator$'),
      })
      .click();
    await expect(page.locator('#f-' + key)).toHaveValue(value);
    await expect(page.locator('#calculator dl')).toContainText(result);
  }
});
