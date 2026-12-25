import { test, expect, type Page } from '@playwright/test';
const key = 'agricultureid_library_v1';
const library = '/my-agricultureid';
async function open(page: Page, path: string) {
  await page.setViewportSize({ width: 320, height: 820 });
  await page.goto(path);
  await page.getByRole('button', { name: 'Reject analytics' }).click();
}
const stored = (page: Page) =>
  page.evaluate((name) => localStorage.getItem(name), key);
test('Save crop and fertilizer cards, filter, reopen and remove in another tab', async ({
  page,
  context,
}) => {
  await open(page, '/crops');
  const first = page.locator('[data-field-card]').first();
  await expect(first).toHaveAttribute('data-field-card', 'wheat');
  await page.getByRole('button', { name: 'Sort A–Z' }).click();
  await expect(first).toHaveAttribute('data-field-card', 'abaca');
  await page.getByRole('button', { name: 'Featured first' }).click();
  await expect(first).toHaveAttribute('data-field-card', 'wheat');
  const search = page.getByLabel('Filter crops');
  await search.fill('corn');
  const card = page.locator('[data-field-card="maize"]');
  await expect(card).toContainText('Poaceae');
  await expect(
    card.getByRole('link', { name: 'Maize calendar' }),
  ).toHaveAttribute('href', '/crop-calendars/maize');
  await expect(card.locator('img')).toBeVisible();
  await expect(card.locator('[data-save]')).toHaveCSS('width', '44px');
  await card.locator('[data-save]').click();
  await expect(card.locator('[data-save]')).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page
    .getByRole('navigation', { name: 'Profile directories' })
    .getByText('Fertilizers')
    .click();
  await page.getByLabel('Filter fertilizers').fill('46-0-0');
  const urea = page.locator('[data-field-card="urea"]');
  await expect(urea).toContainText('Nitrogen');
  await expect(urea).toContainText('46-0-0');
  await urea.getByRole('button').click();
  await urea.locator('h3 a').click();
  await expect(page.locator('[data-page-actions] [data-save]')).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page.locator('header a[aria-label="My AgricultureID"]').first().click();
  await expect(page.locator('meta[name=robots]')).toHaveAttribute(
    'content',
    /noindex/,
  );
  await page.reload();
  const list = page.locator('main ul[aria-label="Saved pages"]');
  await expect(list.locator('li')).toHaveCount(2);
  await page.getByLabel('Filter by topic').selectOption({ label: 'Crops' });
  await expect(list.locator('li')).toHaveCount(1);
  await expect(list).toContainText('Maize');
  await page.getByText('Clear filters', { exact: true }).click();
  await page.getByLabel('Search your library').fill('UREA');
  await expect(list.locator('li')).toHaveCount(1);
  await page.getByLabel('Search your library').clear();
  const second = await context.newPage();
  await second.goto('/fertilizers/urea');
  await second.locator('[data-page-actions] [data-save]').click();
  await expect(list.locator('li')).toHaveCount(1);
  await expect(list).toContainText('Maize');
  await page.bringToFront();
  await page.getByRole('button', { name: 'Clear saved pages' }).click();
  await page.getByRole('button', { name: 'Cancel' }).click();
  await expect(list.locator('li')).toHaveCount(1);
  await page.getByRole('button', { name: 'Clear saved pages' }).click();
  await page.getByRole('button', { name: 'Confirm removal' }).click();
  await expect.poll(() => stored(page)).toBeNull();
});
test('History is opt in, ordered, deduplicated and independent of saved pages', async ({
  page,
}) => {
  await open(page, '/crops/wheat');
  await expect(page.locator('[data-page-actions]')).toBeVisible();
  expect(await stored(page)).toBeNull();
  await page
    .getByRole('link', { name: 'Recently Viewed', exact: true })
    .first()
    .click();
  await page.getByRole('button', { name: 'Turn on history' }).click();
  await expect(page.getByText('Recently Viewed is on')).toBeVisible();
  for (const path of [
    '/crops/wheat?private=1#sources',
    '/countries/ukraine',
    '/crops/wheat',
  ]) {
    await page.goto(path);
    await expect(page.locator('[data-page-actions]')).toBeVisible();
  }
  await page.locator('[data-page-actions] [data-save]').click();
  await page.goto('/search?q=not-for-history');
  await page.goto(library + '#recent');
  const recent = page.locator('main ul[aria-label="Recent pages"]');
  await expect(recent.locator('li')).toHaveCount(2);
  await expect(recent.locator('li').first()).toContainText('Wheat');
  expect(await stored(page)).not.toMatch(
    /private|sources|not-for-history|\/search/,
  );
  await recent
    .locator('li')
    .last()
    .getByRole('button', { name: /Remove from history/ })
    .click();
  await expect(recent.locator('li')).toHaveCount(1);
  await page.getByRole('button', { name: 'Clear history' }).click();
  await page.getByText('Confirm removal').click();
  await expect(page.getByText('Recently Viewed is on')).toBeVisible();
  await page.goto('/crop-calendars/maize');
  await expect(page.locator('[data-page-actions]')).toBeVisible();
  await page.goto(library + '#recent');
  await expect(recent.locator('li')).toHaveCount(1);
  await page.getByRole('button', { name: 'Turn off history' }).click();
  await page.getByRole('button', { name: 'Turn off and clear' }).click();
  await expect(
    page.getByRole('button', { name: 'Turn on history' }),
  ).toBeVisible();
  const data = JSON.parse((await stored(page))!);
  expect(data.remember).toBe(false);
  expect(data.recent).toEqual([]);
  expect(data.saved).toHaveLength(1);
});
test('Library handles denied browser storage without breaking the page or claiming success', async ({
  page,
}) => {
  await page.addInitScript((name) => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) {
      if (k === name)
        throw new DOMException('Storage full', 'QuotaExceededError');
      original.call(this, k, v);
    };
  }, key);
  await open(page, '/crops/wheat');
  const save = page.locator('[data-page-actions] [data-save]');
  await save.click();
  await expect(save).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('p[role=alert]')).toContainText(
    'could not be saved',
  );
  expect(await stored(page)).toBeNull();
});
test('Home switches between field guides and keeps both directories reachable', async ({
  page,
}) => {
  await open(page, '/');
  const guides = page.getByRole('region', {
    name: 'Crop and fertilizer profiles',
  });
  await expect(guides.locator('[data-field-card]')).toHaveCount(3);
  await guides
    .getByRole('button', { name: 'Fertilizers', exact: true })
    .click();
  await guides.locator('[data-field-card="urea"] [data-save]').click();
  await guides.getByRole('link', { name: 'All fertilizers' }).click();
  await expect(page.locator('main h1')).toHaveText('Fertilizers');
  await expect(page.locator('[data-directory] select option')).toHaveCount(7);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});
