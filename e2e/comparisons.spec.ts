import { test, expect } from '@playwright/test';

const note = '/journal/data/observed-estimated-revised-and-forecast';
for (const [path, selector, answer] of [
  ['/compare/crops/temperate-cereals', '#conditions', 'pH above 6.3'],
  ['/compare/breeds/dairy-cattle-breeds', '#milk', '103 lb'],
  [
    '/compare/countries/americas-grain-exporters',
    '#yield-year',
    '5,059.9 kg/ha',
  ],
  ['/climate-and-water', '#flag-heading', '1,238'],
] as const) {
  test(
    path + ' renders an accessible answer on a narrow screen',
    async ({ page }) => {
      const issues: string[] = [];
      page.on('pageerror', (e) => issues.push(e.message));
      await page.setViewportSize({ width: 320, height: 820 });
      await page.goto(path);
      const reject = page.getByRole('button', { name: 'Reject analytics' });
      if (await reject.isVisible()) await reject.click();
      const section = page.locator(selector).locator('..');
      await expect(section).toContainText(answer);
      await expect(page.locator('h1')).toHaveCount(1);
      if (selector === '#conditions' || selector === '#yield-year') {
        await section.locator('summary').click();
        await expect(section.locator('details[open]')).toBeVisible();
      }
      if (selector === '#conditions')
        await expect(section.locator('article')).toHaveCount(4);
      if (selector === '#yield-year') {
        await expect(section.locator('tbody tr')).toHaveCount(4);
        await expect(section.locator('tbody')).toContainText('5,336.5');
        await expect(section).toContainText('5.337 t/ha');
      }
      if (selector === '#milk') {
        await expect(section.locator('tbody tr')).toHaveCount(5);
        await expect(section.locator('tbody tr').nth(1)).toContainText('4.82');
        await expect(section.locator('[role="region"]')).toHaveAttribute(
          'tabindex',
          '0',
        );
      }
      if (selector === '#flag-heading' || selector === '#yield-year')
        await expect(section.locator('a[href="' + note + '"]')).toHaveCount(1);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(320);
      expect(issues).toEqual([]);
    },
  );
}
