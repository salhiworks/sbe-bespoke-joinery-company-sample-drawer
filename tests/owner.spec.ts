// The owner's side, in the demo: the engine's own dashboard at /admin/ (never
// a starter's). A visitor's brief reaches the leads, a change of words
// published in the dashboard reaches the website at once, and a sample whose
// note the owner clears leaves the drawer.
import { expect, test, type Page } from '@playwright/test';
import { isDemo, tableToCheck } from './site';

test.beforeEach(() => {
  test.skip(!isDemo(), 'demo build only (the live rehearsal covers the live dashboard)');
});

async function signIn(page: Page) {
  await page.goto('/admin/');
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.getByRole('button', { name: 'Sign out' }).first().waitFor();
}

async function publish(page: Page) {
  await page.getByRole('button', { name: 'Save draft' }).click();
  await expect(page.getByText(/Draft saved/).first()).toBeVisible();
  await page.getByRole('button', { name: 'Publish' }).click();
  const confirm = page.getByRole('alertdialog', { name: /Publish your changes/ });
  await confirm.getByRole('button', { name: 'Publish' }).click();
  await expect(confirm).toBeHidden();
  await expect(page.getByText(/Published now/).first()).toBeVisible();
}

test('a brief sent on the website arrives in the demo dashboard’s leads', async ({ page }) => {
  await tableToCheck(page, { area: 'Radyr', name: 'Morwenna Example' });
  await page.getByRole('button', { name: 'Send request' }).click();
  const reference = (await page.locator('.receipt-reference').innerText()).trim();
  expect(reference).toMatch(/^DEMO/);
  await signIn(page);
  await page.goto('/admin/#/leads');
  const lead = page.getByRole('link', { name: /Morwenna Example/ }).first();
  await expect(lead).toBeVisible();
  await expect(lead).toContainText('Freestanding furniture');
  await lead.click();
  await expect(page.getByText(reference).first()).toBeVisible();
  await expect(page.getByText('Radyr').first()).toBeVisible();
});

test('the owner edits the headline and the accent, publishes, and the website shows them at once', async ({ page }) => {
  // The default accent is Walnut (Batch 03 review): before any change the buttons are walnut.
  await page.goto('/', { waitUntil: 'networkidle' });
  expect(await page.locator('.site').evaluate((el) => getComputedStyle(el).getPropertyValue('--accent').trim())).toBe('#5b3a24');
  await signIn(page);
  await page.goto('/admin/#/website');
  await page.getByRole('link', { name: 'Brand' }).first().click();
  await page.getByText('Oxblood', { exact: true }).click();
  await page.getByRole('link', { name: 'Home page — the cabinet front' }).first().click();
  await page.getByLabel('Headline', { exact: true }).fill('Cupboards that fit the wall.');
  await publish(page);
  await page.goto('/', { waitUntil: 'networkidle' });
  await expect(page.locator('html')).toHaveAttribute('data-live-data', 'updated');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Cupboards that fit the wall.');
  expect(await page.locator('.site').evaluate((el) => getComputedStyle(el).getPropertyValue('--accent').trim())).toBe('#7a2a24');
});

test('clearing a sample’s note in the dashboard takes it out of the drawer', async ({ page }) => {
  await signIn(page);
  await page.goto('/admin/#/website');
  await page.getByRole('link', { name: 'The Sample Drawer' }).first().click();
  await page.getByLabel(/^Douglas fir: your note/).fill('');
  await publish(page);
  await page.goto('/', { waitUntil: 'networkidle' });
  await expect(page.locator('html')).toHaveAttribute('data-live-data', 'updated');
  await expect(page.locator('#samples .sample-pick')).toHaveCount(7);
  await expect(page.locator('#samples').getByRole('button', { name: 'Douglas fir' })).toHaveCount(0);
  await expect(page.locator('.sample-info .kicker')).toHaveText('Sample 1 of 7');
});
