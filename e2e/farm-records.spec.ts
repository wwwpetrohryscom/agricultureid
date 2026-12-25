import { test, expect, type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';
const key = 'agricultureid_farm_v1',
  library = 'agricultureid_library_v1',
  root = '/my-agricultureid';
const old = {
  fields: [
    {
      id: 'one',
      name: 'North-99061',
      area: 13.12,
      unit: 'ha',
      crop: 'wheat',
      soil: 'loam-soil',
    },
  ],
  tasks: [
    {
      id: 'one',
      field: 'one',
      day: '2028-02-29',
      kind: 'Scouting',
      label: 'Огляд, тест-914',
      done: true,
    },
    {
      id: 'two',
      field: '',
      day: '2028-03-03',
      kind: 'Other',
      label: 'General work',
      done: false,
    },
  ],
};
const saved = [
  { path: '/crops/wheat', title: 'Wheat' },
  { path: '/fertilizers/urea', title: 'Urea' },
];
async function start(page: Page, tab: string) {
  await page.setViewportSize({ width: 320, height: 848 });
  await page.goto(root + '#' + tab);
  await page.getByRole('button', { name: 'Reject analytics' }).click();
  await page.evaluate(
    ({ key, library, old, saved }) => {
      localStorage.setItem(key, JSON.stringify(old));
      localStorage.setItem(
        library,
        JSON.stringify({
          remember: true,
          saved,
          recent: [{ path: '/crops/maize', title: 'Maize' }],
        }),
      );
    },
    { key, library, old, saved },
  );
  await page.reload();
}
const button = (p: Page, name: string) =>
  p.getByRole('button', { name, exact: true });
const tab = (p: Page, id: string) =>
  p.locator('main nav a[href="#' + id + '"]');
const value = (p: Page) =>
  p.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? 'null'), key);
async function download(p: Page, name: string) {
  const event = p.waitForEvent('download');
  await button(p, name).click();
  const file = await event;
  return readFile(await file.path());
}
async function fit(p: Page) {
  expect(await p.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
}
test('old fields gain a rotation, recorded yield, deduplicated tasks and a field log', async ({
  page,
}) => {
  const requests: string[] = [];
  page.on('request', (r) => requests.push(r.url() + (r.postData() ?? '')));
  await start(page, 'fields');
  await page.getByRole('link', { name: 'History for North-99061' }).click();
  await expect(page.getByText('✓ Огляд, тест-914')).toBeVisible();
  await button(page, '+ Add record').click();
  await page.getByLabel('Harvest year').fill('2027');
  await page.getByLabel('Yield (t/ha').fill('5,9');
  await page.getByLabel('Notes (optional)').fill('Private-note-398521');
  await button(page, 'Save record').click();
  await expect(page.getByText('5.9 t/ha')).toBeVisible();
  await tab(page, 'rotation').click();
  await button(page, '+ Plan season').click();
  await page.getByLabel('Crop or fallow').selectOption('maize');
  await page.getByLabel('Harvest year').fill('2028');
  await page.getByLabel('Sowing date').fill('2028-04-14');
  await page.getByLabel('Harvest date').fill('2028-10-12');
  await fit(page);
  await button(page, 'Save season').click();
  await expect(page.getByText('Same family', { exact: true })).toBeVisible();
  await button(page, 'Copy dates to calendar (2)').click();
  await expect(
    page.getByText('Matching calendar tasks exist.', { exact: false }),
  ).toBeVisible();
  await fit(page);
  await button(page, 'Record results').click();
  await page.getByLabel('Yield (t/ha').fill('0');
  await button(page, 'Save record').click();
  await tab(page, 'history').click();
  await page.reload();
  await expect(page.getByText('0 t/ha', { exact: true })).toBeVisible();
  await expect(page.getByText('5.9 t/ha')).toBeVisible();
  await tab(page, 'fields').click();
  await button(page, 'Edit North-99061').click();
  await page.getByLabel('Field name').fill('Renamed-55756');
  await button(page, 'Save field').click();
  await expect(page.getByText('Renamed-55756', { exact: true })).toBeVisible();
  const state = await value(page);
  expect(state.seasons).toHaveLength(2);
  expect(state.tasks).toHaveLength(4);
  expect(JSON.stringify(requests)).not.toMatch(
    /Renamed-55756|Private-note-398521|North-99061|2028-10-12/,
  );
});
test('backup moves a farm and collections to a fresh browser without transferring recent history', async ({
  page,
  browser,
}) => {
  await start(page, 'backup');
  const buffer = await download(page, 'Download backup (.json)');
  const data = JSON.parse(buffer.toString());
  expect(data.plan).toEqual(old);
  expect(data.saved).toEqual(saved);
  expect(buffer.toString()).not.toContain('Maize');
  const dest = await browser.newPage({
    viewport: { width: 320, height: 844 },
    baseURL: new URL(page.url()).origin,
  });
  try {
    await dest.goto(root + '#backup');
    await button(dest, 'Reject analytics').click();
    const upload = dest.getByLabel('Backup file');
    await upload.setInputFiles({
      buffer: Buffer.from('{"version":77}'),
      name: 'broken.json',
      mimeType: 'application/json',
    });
    await expect(dest.locator('main [role=alert]')).toContainText(
      'Nothing was changed',
    );
    await upload.setInputFiles({
      buffer,
      name: 'backup.json',
      mimeType: 'application/json',
    });
    await expect(button(dest, 'Restore selected data')).toBeDisabled();
    await fit(dest);
    expect(await value(dest)).toBeNull();
    await dest.getByLabel(/I understand/).check();
    await button(dest, 'Restore selected data').click();
    await expect(dest.getByText(/Selected data restored/)).toBeVisible();
    await dest.reload();
    expect(await value(dest)).toEqual(old);
    expect(
      await dest.evaluate((k) => JSON.parse(localStorage.getItem(k)!), library),
    ).toEqual({ remember: false, recent: [], saved });
  } finally {
    await dest.close();
  }
});
test('iCalendar exports civil dates, respects task filters and excludes field names on request', async ({
  page,
}) => {
  await start(page, 'calendar');
  await button(page, 'Export calendar (.ics)').click();
  await page.getByLabel('Filter by field').selectOption('one');
  await page.getByLabel('Export period').selectOption('range');
  await page.getByLabel('From', { exact: true }).fill('2028-02-29');
  await page.getByLabel('Through', { exact: true }).fill('2028-02-29');
  await page.getByLabel('Open tasks only').check();
  await expect(button(page, 'Download ICS')).toBeDisabled();
  await page.getByLabel('Open tasks only').uncheck();
  await page.getByLabel('Include field names').uncheck();
  await fit(page);
  const text = (await download(page, 'Download ICS')).toString();
  expect(text).toContain('SUMMARY:Done · Огляд\\, тест-914');
  expect(text).not.toMatch(/General work|North-99061/);
  expect(text).toContain(
    'DTSTART;VALUE=DATE:20280229\r\nDTEND;VALUE=DATE:20280301',
  );
});
test('two harvests, fallow, delete confirmation and field isolation', async ({
  page,
}) => {
  await start(page, 'rotation');
  await button(page, '+ Plan season').click();
  await page.getByLabel('Harvest year').fill('2029');
  await page.getByLabel('Crop or fallow').selectOption('wheat');
  await button(page, 'Save season').click();
  await button(page, '+ Plan season').click();
  await page.getByLabel('Harvest year').fill('2029');
  await page.getByLabel('Order in year').selectOption('1');
  await page.getByLabel('Crop or fallow').selectOption('fallow');
  await button(page, 'Save season').click();
  await expect(page.locator('main [role=alert]')).toContainText(
    'already has a crop',
  );
  await page.getByLabel('Order in year').selectOption('2');
  await button(page, 'Save season').click();
  await expect(
    page.getByRole('heading', { name: 'Fallow', exact: true }),
  ).toBeVisible();
  await button(page, 'Delete Fallow 2029 #2').click();
  await button(page, 'Cancel').click();
  expect((await value(page)).seasons).toHaveLength(2);
  await tab(page, 'fields').click();
  await button(page, 'Delete North-99061').click();
  await expect(
    page.getByText('linked history', { exact: false }),
  ).toBeVisible();
  await button(page, 'Confirm delete').click();
  expect((await value(page)).seasons).toEqual([]);
  expect((await value(page)).tasks).toHaveLength(2);
  await tab(page, 'history').click();
  await expect(
    page.getByRole('heading', { name: 'Add your first field' }),
  ).toBeVisible();
});
