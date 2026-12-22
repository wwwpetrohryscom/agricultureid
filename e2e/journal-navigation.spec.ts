import { expect, test } from '@playwright/test';

// The Journal runs on a separate Worker. Its HTML is the only supported
// navigation target, including when a link scrolls into view or is hovered.
for (const surface of [
  'desktop',
  'footer',
  'mobile',
  'search',
  'not-found',
  'market',
] as const) {
  test('opens Journal directly from ' + surface, async ({ page }) => {
    await page.setViewportSize({
      width: surface === 'mobile' ? 375 : 1340,
      height: 840,
    });
    const requests: string[] = [];
    page.on('request', (req) => {
      const p = new URL(req.url()).pathname;
      if (p.startsWith('/journal')) requests.push(req.resourceType() + ' ' + p);
    });
    const target =
      surface === 'market'
        ? '/journal/data/observed-estimated-revised-and-forecast'
        : '/journal';
    await page.route(/\/journal(?:\/[^?]*)?(?:\?.*)?$/, (route) =>
      route.fulfill({
        contentType: 'text/html',
        body: '<main>Journal document</main>',
      }),
    );
    await page.goto(
      surface === 'market'
        ? '/agricultural-markets/wheat-grain'
        : surface === 'not-found'
          ? '/missing-route-for-test'
          : '/',
    );
    await page.getByRole('button', { name: 'Reject analytics' }).click();
    if (surface === 'mobile')
      await page.getByRole('button', { name: 'Open menu' }).click();
    if (surface === 'search') {
      await page
        .getByRole('button', { name: 'Search AgricultureID', exact: true })
        .click();
      await page
        .getByLabel('Search routes and reference entries')
        .fill('Journal');
    }
    const area = {
      desktop: 'nav[aria-label="Primary"]',
      footer: 'footer',
      mobile: '#mobile-menu',
      search: '#site-search-panel',
      'not-found': 'main',
      market: 'main',
    }[surface];
    const link = page.locator(area + ' a[href="' + target + '"]');
    await link.hover({ timeout: 5000 });
    await link.click();
    await expect(page.getByText('Journal document')).toBeVisible();
    expect(requests).toEqual(['document ' + target]);
  });
}
