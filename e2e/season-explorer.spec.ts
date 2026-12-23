import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
test.use({ viewport: { width: 320, height: 820 } });
for (const [crop, match, count] of [
  ['soybean', 'Illinois', 174],
  ['maize', 'Louisiana', 99],
  ['rice', 'Arkansas', 181],
  ['sorghum', 'Kansas', 203],
  ['sunflower', 'Zambia', 149],
  ['oilseed-rape', 'Zimbabwe', 47],
  ['sugar-beet', 'Morocco', 58],
  ['potato', 'season 2', 254],
] as const) {
  test(
    crop + ' shows both examples and exports all source rows',
    async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto('/crop-calendars/' + crop);
      const reject = page.getByRole('button', { name: 'Reject analytics' });
      if (await reject.isVisible()) await reject.click();
      const panel = page.locator('#compare-seasons');
      await expect(panel.locator('fieldset')).toHaveCount(2);
      await expect(panel.locator('[aria-live]').last()).toContainText(match);
      await expect(panel.locator('a[href^="/journal/"]')).toHaveCount(1);
      const pending = page.waitForEvent('download');
      await panel.getByRole('button', { name: /Download all/ }).click();
      const file = await pending;
      expect(file.suggestedFilename()).toBe(crop + '-planting-harvest.csv');
      const csv = await readFile(await file.path(), 'utf8');
      expect(csv.trim().split(/\r?\n/)).toHaveLength(count + 1);
      expect(csv).toContain('/crop-calendars/' + crop + '#');
      const a = panel.getByRole('group', { name: 'Record A' });
      const selected = await a.locator('select').last().inputValue();
      const countries = a.getByLabel('Country');
      await countries.selectOption({
        index:
          (await countries.evaluate(
            (e) => (e as HTMLSelectElement).selectedIndex,
          )) === 0
            ? 1
            : 0,
      });
      await expect(a.locator('select').last()).not.toHaveValue(selected);
      await panel.getByRole('button', { name: 'Reset examples' }).click();
      await expect(a.locator('select').last()).toHaveValue(selected);
      await a.getByText('View source row').click();
      await expect(page.locator('tr:target')).toHaveAttribute('id', selected);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(320);
      expect(errors).toEqual([]);
    },
  );
}
test('missing harvest and a full year stay distinct from concentrated activity', async ({
  page,
}) => {
  await page.goto('/crop-calendars/sunflower');
  const a = page.getByRole('group', { name: 'Record A' });
  await a.getByLabel('Country').selectOption('EGY');
  await a.locator('select').last().selectOption('fao-sunflower-egy-egy001-2');
  await expect(a.getByText('Not reported')).toBeVisible();
  await page.goto('/crop-calendars/oilseed-rape');
  await a.getByLabel('Country').selectOption('ZMB');
  await expect(
    a.getByText('Full year recorded. No peak identified.'),
  ).toHaveCount(2);
});
