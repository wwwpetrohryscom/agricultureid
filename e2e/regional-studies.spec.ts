import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import {
  regionalStudies,
  regionalPath,
  regionalCsv,
} from '../lib/geo/potential';
test.use({ viewport: { width: 320, height: 845 }, javaScriptEnabled: false });
for (const s of regionalStudies)
  test(s.slug, async ({ page }) => {
    await page.goto(regionalPath(s));
    const panel = page.locator('section[aria-labelledby="regional-study"]');
    await expect(panel.locator('tbody tr:visible')).toHaveCount(
      s.rows.flatMap((r) => r.values).length,
    );
    await expect(
      panel.locator('a[href="/journal/data/' + s.journal + '"]'),
    ).toHaveCount(1);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(320);
    if (s.harvest) {
      await expect(panel.locator('figure')).toHaveCount(2);
      await expect(panel.locator('figure').last()).toContainText('Output');
      await expect(panel.locator('figure').last()).not.toContainText('%');
    }
    if (s.specialization) {
      await expect(panel.locator('figure')).toHaveCount(2);
      const details = panel.locator('article details').first();
      await details.locator('summary').click();
      await expect(details).toContainText(s.specialization.basis);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(320);
    }
    const event = page.waitForEvent('download');
    await panel.getByRole('link', { name: 'Download comparison CSV' }).click();
    const file = await event;
    expect(file.suggestedFilename()).toBe(s.slug + '.csv');
    expect((await readFile(await file.path(), 'utf8')).trim()).toBe(
      regionalCsv(s).trim(),
    );
    for (const r of s.rows) {
      await expect(panel.locator('a[href="' + r.path + '"]')).toHaveCount(1);
    }
    await page.goto(s.rows[0].path);
    await expect(
      page.locator('#regional-evidence a[href="' + regionalPath(s) + '"]'),
    ).toHaveCount(1);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(320);
  });
