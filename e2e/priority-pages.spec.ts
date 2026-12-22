import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test.use({ viewport: { width: 360, height: 800 } });

for (const [tool, target, value] of [
  ['irrigation-volume-calculator', 'irrigation-flow-time-calculator', '6.9444'],
  ['grain-moisture-shrink', 'water-removal-calculator', '697.7'],
  ['water-removal-calculator', 'grain-moisture-shrink', '6.977'],
  ['plant-density-calculator', 'row-spacing-calculator', '22.22'],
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
] as const) {
  test(
    crop + ' CSV matches all five rows of the comparison',
    async ({ page }) => {
      await page.goto('/agricultural-markets/' + crop + '-grain');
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
  test('all eight answers and sources are available on small screens without scripts', async ({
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
