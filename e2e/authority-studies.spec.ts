import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import {
  authorityStudies,
  authorityCsv,
  studyPath,
} from '../lib/authorities/studies';

test.use({ viewport: { width: 320, height: 820 }, javaScriptEnabled: false });
for (const study of authorityStudies) {
  test(
    'compare official records without scripts ' + study.slug,
    async ({ page }) => {
      await page.goto(studyPath(study));
      await expect(
        page.getByRole('heading', { name: study.question }),
      ).toBeVisible();
      const panel = page.locator(
        'section[aria-labelledby="record-comparison"]',
      );
      await expect(panel.locator('tbody tr')).toHaveCount(4);
      await expect(
        panel.locator('a[href="/journal/regulations/' + study.journal + '"]'),
      ).toHaveCount(1);
      await page.evaluate(() => document.fonts.ready);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(320);
      const file = page.waitForEvent('download');
      await panel
        .getByRole('link', { name: 'Download comparison CSV' })
        .click();
      const download = await file;
      expect(download.suggestedFilename()).toBe(study.slug + '.csv');
      expect((await readFile(await download.path(), 'utf8')).trim()).toBe(
        authorityCsv(study).trim(),
      );
      for (const row of study.rows) {
        const path = '/agricultural-authorities/' + row.slug;
        await expect(panel.locator('a[href="' + path + '"]')).toHaveCount(1);
      }
      await panel
        .locator(
          'a[href="/agricultural-authorities/' + study.rows[0].slug + '"]',
        )
        .click();
      await page.evaluate(() => document.fonts.ready);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(320);
      const guide = page.locator('section[aria-labelledby="service-guide"]');
      await expect(
        guide.getByRole('heading', { name: study.rows[0].heading }),
      ).toBeVisible();
      await expect(
        guide.locator('a[href="' + studyPath(study) + '"]'),
      ).toHaveCount(1);
    },
  );
}
