import { test, expect, type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';
const key = 'agricultureid_farm_v1';
const initial = {
  fields: [
    {
      id: 'one',
      name: 'Plot-95028',
      unit: 'ha',
      area: 10,
      crop: 'wheat',
      soil: '',
    },
  ],
  tasks: [],
};
const tab = (p: Page, id: string) =>
  p.locator('main nav a[href="#' + id + '"]').click();
const click = (p: Page, name: string) =>
  p.getByRole('button', { name, exact: true }).click();
const get = (p: Page, name: string) => p.getByLabel(name, { exact: true });
const stored = (p: Page) =>
  p.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null'), key);
async function open(p: Page, id: string, empty = false) {
  const requests: string[] = [];
  p.on('request', (req) =>
    requests.push(req.url() + ' ' + (req.postData() ?? '')),
  );
  await p.setViewportSize({ width: 320, height: 900 });
  await p.goto('/my-agricultureid#' + id);
  await click(p, 'Reject analytics');
  if (!empty) {
    await p.evaluate(
      ({ key, initial }) => localStorage.setItem(key, JSON.stringify(initial)),
      { key, initial },
    );
    await p.reload();
  }
  return async () => {
    expect(requests.join(' ')).not.toMatch(
      /95028|95029|95030|30\.223456|48\.456701/,
    );
    expect(
      await p.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(320);
  };
}
async function download(p: Page, name: string) {
  const [file] = await Promise.all([
    p.waitForEvent('download'),
    click(p, name),
  ]);
  return readFile(await file.path());
}
test('draws and refines a boundary, makes area changes optional and exchanges GeoJSON', async ({
  page: p,
}) => {
  const verify = await open(p, 'farm-map');
  await get(p, 'Latitude').fill('48.456701');
  await get(p, 'Longitude').fill('30.223456');
  await click(p, 'Go to centre');
  await click(p, '+ Draw boundary');
  const map = get(p, 'Interactive field map');
  for (const [x, y] of [
    [58, 100],
    [180, 100],
    [182, 254],
    [56, 243],
  ] as const)
    await map.click({ position: { x, y } });
  await expect(p.getByText('Corners (4)')).toBeVisible();
  await click(p, 'Undo point');
  await click(p, 'Save boundary');
  expect((await stored(p)).fields[0].area).toBe(10);
  const data = await download(p, 'Download GeoJSON');
  const json = JSON.parse(data.toString());
  expect(json.geometry.coordinates[0]).toHaveLength(4);
  expect(json.properties).toEqual({});
  await click(p, 'Remove boundary');
  await click(p, 'Confirm removal');
  await get(p, 'Import GeoJSON').setInputFiles({
    name: 'farm.geojson',
    mimeType: 'application/geo+json',
    buffer: data,
  });
  await p.getByLabel(/Update field area/).check();
  await click(p, 'Save boundary');
  await p.reload();
  await expect(p.getByText('Edit boundary')).toBeVisible();
  expect((await stored(p)).fields[0].area).not.toBe(10);
  await verify();
});
test('keeps the local grid private and requests tiles only while opted in', async ({
  page: p,
}) => {
  let tiles = 0;
  await p.route('https://tile.openstreetmap.org/**', async (route) => {
    tiles++;
    await route.abort();
  });
  const verify = await open(p, 'farm-map');
  await get(p, 'Latitude').fill('48.456701');
  await get(p, 'Longitude').fill('30.223456');
  await click(p, 'Go to centre');
  expect(tiles).toBe(0);
  await click(p, 'Show OpenStreetMap');
  await expect(p.getByText(/Some map tiles are unavailable/)).toBeVisible();
  expect(tiles).toBeGreaterThan(0);
  await click(p, 'Switch to local grid');
  await expect(p.locator('.leaflet-tile')).toHaveCount(0);
  const count = tiles;
  await get(p, 'Latitude').fill('47');
  await click(p, 'Go to centre');
  await p.reload();
  await expect(p.getByText('Show OpenStreetMap')).toBeVisible();
  expect(tiles).toBe(count);
  await verify();
});
test('one work entry updates fuel rates, machine hours, service and dashboard without double counting', async ({
  page: p,
}) => {
  const verify = await open(p, 'machinery');
  const main = p.locator('main');
  await click(p, '+ Add machine');
  await get(p, 'Machine name').fill('Tractor-95029');
  await get(p, 'Opening meter (h)').fill('100');
  await get(p, 'Service interval (h, optional)').fill('4');
  await click(p, 'Save machine');
  await tab(p, 'field-operations');
  await click(p, '+ Log operation');
  await p
    .getByRole('combobox', { name: 'Machine', exact: true })
    .selectOption({ label: 'Tractor-95029' });
  await get(p, 'Area worked (ha)').fill('8');
  await get(p, 'Hours (optional)').fill('4');
  await get(p, 'Litres used (optional)').fill('80');
  await get(p, 'Price per litre (optional)').fill('50,5');
  await p
    .getByRole('combobox', { name: 'Currency', exact: true })
    .selectOption('UAH');
  await get(p, 'Note (optional)').fill('Task-95030');
  await click(p, 'Save operation');
  await expect(main).toContainText('UAH 4,040.00');
  await tab(p, 'fuel-tracker');
  await expect(main).toContainText('10 L/ha');
  await expect(main).toContainText('20 L/h');
  await click(p, '+ Log purchase');
  await get(p, 'Litres bought').fill('400');
  await get(p, 'Price per litre (optional)').fill('49');
  await click(p, 'Save purchase');
  await expect(main).toContainText('UAH 19,600.00');
  await tab(p, 'farm');
  await expect(main).toContainText('80 L used');
  await expect(main).toContainText('Service due · Tractor-95029');
  await tab(p, 'machinery');
  await expect(main).toContainText('104 h');
  await click(p, 'Log service for Tractor-95029');
  await get(p, 'Service cost (optional)').fill('500');
  await click(p, 'Save service');
  await expect(main).toContainText('Service in 4 h');
  await tab(p, 'fuel-tracker');
  await p.getByRole('button', { name: /Edit Tillage/ }).click();
  await get(p, 'Litres used (optional)').fill('64');
  await click(p, 'Save operation');
  await tab(p, 'field-operations');
  await expect(main).toContainText('8 L/ha');
  expect((await stored(p)).runs).toHaveLength(3);
  await verify();
  await p.getByRole('button', { name: /Delete Tillage/ }).click();
  await click(p, 'Confirm delete');
  await tab(p, 'machinery');
  await expect(main).toContainText('100 h');
  await tab(p, 'fuel-tracker');
  await expect(main).not.toContainText('64 L');
});
test('standalone fuel works without fields and restores from a v4 backup', async ({
  page: p,
}) => {
  const verify = await open(p, 'fuel-tracker', true);
  await click(p, '+ Log fuel use');
  await get(p, 'Litres used').fill('-8');
  await click(p, 'Save fuel use');
  await expect(p.locator('main [role="alert"]')).toContainText('positive');
  await get(p, 'Litres used').fill('18.5');
  await click(p, 'Save fuel use');
  await tab(p, 'backup');
  const buffer = await download(p, 'Download backup (.json)');
  expect(JSON.parse(buffer.toString()).version).toBe(4);
  await p.evaluate((k) => localStorage.removeItem(k), key);
  await p.reload();
  await p
    .getByLabel('Backup file')
    .setInputFiles({ name: 'copy.json', mimeType: 'application/json', buffer });
  await p.getByLabel(/I understand/).check();
  await click(p, 'Restore selected data');
  await expect(p.locator('main')).toContainText('Selected data restored');
  await tab(p, 'fuel-tracker');
  await expect(p.locator('main')).toContainText('18.5 L');
  await verify();
});
test('tiles keep their dimensions and controls work across drawing mode changes', async ({
  page: p,
}) => {
  await p.route('https://tile.openstreetmap.org/**', (r) =>
    r.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><rect width="256" height="256" fill="#bea"/></svg>',
    }),
  );
  await open(p, 'farm-map');
  await get(p, 'Latitude').fill('48.86');
  await get(p, 'Longitude').fill('2.335');
  await click(p, 'Go to centre');
  await click(p, 'Show OpenStreetMap');
  const tile = p.locator('img.leaflet-tile-loaded').first();
  const check = async () => {
    await expect(tile).toHaveCSS('width', '256px');
    await expect(tile).toBeVisible();
    await expect(get(p, 'Interactive field map')).toHaveClass(
      /leaflet-container/,
    );
  };
  await check();
  await click(p, '+ Draw boundary');
  await check();
  await click(p, 'Cancel');
  await check();
});
