import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { atStep, collectErrors, isDemo, recordRequests, tableToCheck } from './site';

// The optional security check (Cloudflare Turnstile, README → "A security
// check on the form"). Off — no VITE_TURNSTILE_SITE_KEY, the default — it
// leaves no trace. Built with a site key, the demo shows the engine's
// simulated check and still never contacts Cloudflare.
const CLOUDFLARE = /challenges\.cloudflare\.com/;
/** playwright.config.ts serves the demo built with Cloudflare's test site key (dist-turnstile/) here. */
const TURNSTILE_DEMO = 'http://127.0.0.1:4436';

test('Turnstile off (no site key): no security check, nothing from Cloudflare, and the form sends as before', async ({ page }) => {
  test.skip(!isDemo(), 'this build may have a site key; the demo build without one is the default');
  const errors = collectErrors(page);
  const urls = recordRequests(page);
  await tableToCheck(page, { name: 'Iso Example', email: 'iso@tridarn-visitor.example' });
  await expect(page.locator('.sbe-turnstile, [data-sbe-turnstile]')).toHaveCount(0);
  await expect(page.getByRole('group', { name: 'Security check' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.locator('.receipt')).toBeFocused();
  await expect(page.locator('.receipt')).toContainText('Demo brief recorded');
  expect(urls.filter((u) => CLOUDFLARE.test(u)), 'requests to Cloudflare').toEqual([]);
  await expect(page.locator('script[src*="challenges.cloudflare.com"], iframe[src*="challenges.cloudflare.com"]')).toHaveCount(0);
  expect(page.frames().filter((f) => CLOUDFLARE.test(f.url()))).toEqual([]);
  expect(errors).toEqual([]);
});

test.describe('built with a site key (Cloudflare’s test key), in the demo', () => {
  test.skip(!isDemo(), 'needs the local test build (playwright.config.ts)');
  test.use({ baseURL: TURNSTILE_DEMO });

  test('the simulated check sits before the send button, the brief is recorded, and Cloudflare is never contacted', async ({ page }) => {
    const errors = collectErrors(page);
    const urls = recordRequests(page);
    await tableToCheck(page, { name: 'Iso Example', email: 'iso@tridarn-visitor.example' });
    const check = page.getByRole('group', { name: 'Security check' });
    await expect(check).toBeVisible();
    await expect(check).toHaveAttribute('data-sbe-turnstile', 'simulated');
    await expect(check).toContainText('simulated in the demo');
    const send = page.getByRole('button', { name: 'Send request' });
    expect((await check.boundingBox())!.y).toBeLessThan((await send.boundingBox())!.y);
    await send.click();
    await expect(page.locator('.receipt')).toBeFocused();
    await expect(page.locator('.receipt')).toContainText('Demo brief recorded');
    const origin = new URL(TURNSTILE_DEMO).origin;
    expect(urls.filter((u) => !u.startsWith(origin) && !u.startsWith('data:') && !u.startsWith('blob:')), 'requests to another host').toEqual([]);
    await expect(page.locator('iframe')).toHaveCount(0);
    expect(errors).toEqual([]);
  });

  test('the check appears on the last step only', async ({ page }) => {
    await page.goto('/quote/', { waitUntil: 'networkidle' });
    await atStep(page, /The piece/);
    await expect(page.locator('[data-sbe-turnstile]')).toHaveCount(0);
  });

  test('axe: the check step with the simulated check', async ({ page, browserName }) => {
    // As in a11y.spec.ts: Firefox crashes the page when axe-core runs mid-form (test tooling, TESTING.md).
    test.skip(browserName === 'firefox', 'Firefox crashes when axe-core runs mid-form (test tooling, documented in TESTING.md)');
    await tableToCheck(page);
    await expect(page.getByRole('group', { name: 'Security check' })).toBeVisible();
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(', ')}`)).toEqual([]);
  });
});
