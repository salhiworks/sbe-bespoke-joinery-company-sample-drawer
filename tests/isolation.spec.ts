import { expect, test } from '@playwright/test';
import { isDemo, PAGES, recordRequests, tableToCheck } from './site';

// The demo runs entirely in the browser: no request ever leaves for Supabase,
// Resend or any other host — not while browsing, using the Sample Drawer,
// sending a brief, or using the demo dashboard.
test('the demo never contacts Supabase, Resend or any third-party host', async ({ page, baseURL }) => {
  test.skip(!isDemo(), 'a live build talks to its own backend by design');
  test.setTimeout(180_000);
  const origin = new URL(baseURL!).origin;
  const urls = recordRequests(page);
  for (const path of PAGES) await page.goto(path, { waitUntil: 'networkidle' });
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Cherry', exact: true }).click();
  await page.getByRole('button', { name: 'Put this sample in my tray' }).click();
  await page.getByRole('link', { name: /Start a brief with this sample/ }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The piece/ })).toBeVisible();
  await tableToCheck(page, { name: 'Iso Example', email: 'iso@tridarn-visitor.example' });
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.locator('.receipt')).toBeVisible();
  await page.goto('/admin/');
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.getByRole('button', { name: 'Sign out' }).first().waitFor();
  for (const hash of ['#/leads', '#/website', '#/services', '#/projects', '#/settings']) {
    await page.goto(`/admin/${hash}`, { waitUntil: 'networkidle' });
  }
  const outside = urls.filter((u) => !u.startsWith(origin) && !u.startsWith('data:') && !u.startsWith('blob:'));
  expect(outside.filter((u) => /supabase|resend/i.test(u)), 'Supabase or Resend').toEqual([]);
  expect(outside, 'any other host').toEqual([]);
});
