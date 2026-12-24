import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
const route = '/global-crop-supply-gap-explorer';
test('compares a gap at 320px and retains it on reload', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 820 });
  await page.goto(route);
  await page.getByRole('button', { name: 'Reject analytics' }).click();
  const box = page.getByRole('region', { name: 'Harvest gaps' });
  await expect(box.getByText('Annual coverage')).toContainText('350 of 365');
  await expect(box.locator('[data-month]')).toHaveCount(12);
  await box.getByLabel('Focus on a gap').selectOption('2');
  await box.getByLabel('Compare another origin').selectOption('PAK');
  await page.reload();
  await expect(
    box
      .getByText('Pakistan · 0 of 11 days', { exact: false })
      .filter({ visible: true })
      .last(),
  ).toBeVisible();
  const download = page.waitForEvent('download');
  await box.getByRole('button', { name: 'Rankings CSV' }).click();
  expect(await readFile(await (await download).path(), 'utf8')).toContain(
    'PAK,"Pakistan",123,0,123,15',
  );
  await box.getByRole('button', { name: 'Add Pakistan' }).click();
  await expect(box.getByRole('heading')).toContainText('15 days');
  await box.getByLabel('Include full-year records').check();
  await expect(box.getByText('Annual coverage')).toContainText('365 of 365');
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
});
test('restores a comparison, checks a source and recovers after failure', async ({
  page,
}) => {
  await page.goto('/compare/seasons/barley-chile-uganda-ecuador');
  await page.getByRole('button', { name: 'Reject analytics' }).click();
  await page.route('**/records/barley.json', (r) => r.abort(), { times: 1 });
  await page.getByRole('link', { name: /Try another country/ }).click();
  const box = page.getByRole('region', { name: 'Harvest gaps' });
  await box.getByRole('button', { name: 'Retry' }).click();
  await expect(box.getByText('Annual coverage')).toContainText('306 of 365');
  await expect(box.getByLabel('Compare another origin')).toHaveValue('ECU');
  await box.locator('summary').click();
  await expect(box.locator('details a').first()).toHaveAttribute(
    'href',
    /crop-calendars\/barley#fao-/,
  );
  await page.goto(route + '#crop=barley&origins=ZZZ');
  await expect(box.getByRole('alert')).toContainText('unavailable');
});
