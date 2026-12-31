import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
test('Compare, quote, measure and export feed results locally', async ({
  page,
}) => {
  test.setTimeout(110000);
  await page.setViewportSize({ width: 320, height: 820 });
  const sent: string[] = [];
  page.on('request', (r) => sent.push(r.url() + ' ' + (r.postData() ?? '')));
  await page.goto('/my-agricultureid#feed-mix-comparison');
  await page.getByRole('button', { name: 'Reject analytics' }).click();
  await page.evaluate(() => {
    const lot = {
      node: 0,
      opening: 100,
      dm: 50,
      protein: 10,
      price: 200,
      currency: 'EUR',
      moves: [],
      place: '',
    };
    const feeding = {
      days: 5,
      lots: [
        { ...lot, id: 'a', name: 'Wet5829' },
        { ...lot, id: 'b', name: 'Dry5829', dm: 90, protein: 20 },
      ],
      groups: [
        {
          id: 'g',
          name: 'Herd5829',
          animal: 'cattle',
          heads: 10,
          target: null,
          breed: '',
        },
      ],
      lines: [{ id: 'l', lot: 'a', kg: 5, group: 'g' }],
      recipes: [1, 2, 3, 4, 5].map((i) => ({
        id: 'r' + i,
        name: 'Mix5829-' + i,
        group: 'g',
        items: [
          { lot: 'a', kg: 5 },
          { lot: 'b', kg: i },
        ],
      })),
    };
    localStorage.setItem(
      'agricultureid_farm_v1',
      JSON.stringify({ fields: [], tasks: [], feeding }),
    );
  });
  await page.reload();
  const main = page.locator('main');
  const select = (name: string) => main.getByLabel(name, { exact: true });
  const tab = (name: string) =>
    main
      .getByRole('navigation', { name: 'Feed workflow' })
      .getByRole('link', { name, exact: true })
      .click();
  const button = (name: string) =>
    main.getByRole('button', { name, exact: true }).click();
  const width = async () =>
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(320);
  await expect(main).toContainText('Change from baseline');
  await select('Mix5829-3').check();
  await select('Mix5829-4').check();
  await expect(select('Mix5829-5')).toBeDisabled();
  await width();
  await tab('Purchases');
  await expect(select('Purchase weight (kg)')).toHaveValue('150');
  await select('Lead time (calendar days)').fill('3');
  await expect(main).toContainText('lead time starts in the past');
  await select('Supplier alias or note').fill('Supplier5829');
  await button('Save purchase');
  await expect(main).toContainText('Purchase scheduled');
  await expect(main).toContainText('30.00');
  await width();
  await tab('Calendar');
  await expect(main).toContainText('Supplier5829');
  await tab('Production');
  await select('Total output (group)').fill('120');
  await select('Consumed dry matter (kg, optional)').fill('100');
  await button('Save production');
  await expect(main).toContainText('Production saved');
  await width();
  await tab('Efficiency');
  await expect(main).toContainText('1 of 1 days matched');
  await expect(main).toContainText('0.8333');
  await width();
  await tab('Feed reports');
  await expect(main).toContainText('Production in period');
  await width();
  const download = async (label: string) => {
    const [file] = await Promise.all([
      page.waitForEvent('download', { timeout: 50000 }),
      button(label),
    ]);
    return readFile(await file.path());
  };
  const csv = await download('Download CSV · Production in period');
  expect(csv.toString()).toContain('Herd5829');
  expect(csv.toString()).toContain('120,100');
  expect((await download('Download PDF')).subarray(0, 5).toString()).toBe(
    '%PDF-',
  );
  await page.goto('/my-agricultureid#backup');
  const buffer = await download('Download backup (.json)');
  const saved = JSON.parse(buffer.toString());
  expect(saved.version).toBe(10);
  expect(saved.plan.feeding.lots[0].moves).toHaveLength(0);
  await page.evaluate(() => localStorage.removeItem('agricultureid_farm_v1'));
  await page.reload();
  await page
    .getByLabel('Backup file')
    .setInputFiles({ name: 'farm.json', mimeType: 'application/json', buffer });
  await page.getByLabel(/I understand/).check();
  await button('Restore selected data');
  await expect(main).toContainText('Selected data restored');
  await page.goto('/my-agricultureid#feed-efficiency');
  await expect(main).toContainText('0.8333');
  await tab('Purchases');
  await expect(main).toContainText('Supplier5829');
  expect(sent.join(' ')).not.toMatch(/Herd5829|Mix5829|Supplier5829|Dry5829/);
});
