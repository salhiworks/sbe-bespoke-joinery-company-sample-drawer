import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { atStep, PAGES } from './site';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const scan = async (page: Page) => (await new AxeBuilder({ page }).withTags(TAGS).analyze()).violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(', ')}`);

for (const path of [...PAGES, '/no-such-page/']) {
  test(`axe: ${path}`, async ({ page }) => {
    await page.goto(path, { waitUntil: 'networkidle' });
    expect(await scan(page)).toEqual([]);
  });
}

test('axe: the Sample Drawer in use — painted, after years in daylight, samples in the tray', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Walnut', exact: true }).click();
  await page.getByRole('radio', { name: 'Painted', exact: true }).check();
  await page.getByRole('radio', { name: 'After years in daylight' }).check();
  await page.getByRole('button', { name: 'Oak', exact: true }).click();
  await page.getByRole('button', { name: 'Put this sample in my tray' }).click();
  expect(await scan(page)).toEqual([]);
});

test('axe: the brief, step by step, with errors showing, and the receipt', async ({ page, browserName }) => {
  test.setTimeout(150_000);
  // Firefox 159 (Playwright's build) crashes the page when the form moves to its next step after axe-core
  // has run on it (Phase 07B: reproduced 4/4; the same steps WITHOUT axe pass in Firefox, and axe on every
  // page passes in Firefox). A test-tool crash, not a visitor-facing one: kept in Chromium and WebKit.
  test.skip(browserName === 'firefox', 'Firefox crashes after axe-core runs mid-form (test tooling, documented in TESTING.md)');
  await page.goto('/quote/?service=alcove-units', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Continue' }).click(); // errors shown
  expect(await scan(page)).toEqual([]);
  await page.getByRole('radio', { name: 'One alcove' }).check();
  await page.getByRole('checkbox', { name: 'Open shelves above' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await atStep(page, /The room/);
  await page.getByLabel(/Postcode district/).fill('CF5 1AA');
  await expect(page.getByRole('button', { name: 'Keep only CF5' })).toBeVisible();
  await page.getByRole('button', { name: 'Continue' }).click(); // errors on this step
  expect(await scan(page)).toEqual([]);
  await page.getByLabel('Area or town').fill('Llandaff');
  await page.getByRole('radio', { name: 'Lived in, as it is' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await atStep(page, /Timber & finish/);
  expect(await scan(page)).toEqual([]);
  await page.getByRole('button', { name: 'Continue' }).click();
  await atStep(page, /Timing & budget/);
  await page.getByRole('radio', { name: 'We have drawings or a design' }).check();
  await page.getByRole('radio', { name: 'As soon as it can be made' }).check();
  await page.getByRole('radio', { name: 'Under £3,000' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await atStep(page, /Your details/);
  await page.getByLabel('Your name').fill('Alex Example');
  await page.getByRole('textbox', { name: /^Phone/ }).fill('029 2018 0777');
  await page.getByRole('button', { name: 'Continue' }).click();
  await atStep(page, /Check & send/);
  expect(await scan(page)).toEqual([]);
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.locator('.receipt')).toBeVisible();
  expect(await scan(page)).toEqual([]);
});

test('keyboard: the skip link leads to the content and focus is always visible', async ({ page, browserName }) => {
  // Safari moves focus to links only with Option+Tab (its default setting).
  const tab = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.keyboard.press(tab);
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press(tab);
    const outline = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || el === document.body) return 'none';
      const s = getComputedStyle(el);
      return s.outlineStyle === 'none' || s.outlineWidth === '0px' ? 'none' : s.outlineStyle;
    });
    expect(outline).not.toBe('none');
  }
});

test('keyboard: the Sample Drawer works without a mouse', async ({ page, browserName }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const tab = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
  // The finish radios: arrow keys move along the group, as native radios do.
  await page.getByRole('radio', { name: 'Oiled', exact: true }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('radio', { name: 'Matt lacquer' })).toBeChecked();
  await expect(page.locator('.sample-look')).toContainText('Matt lacquer');
  // A sample is a button: Enter picks it up.
  const ash = page.getByRole('button', { name: 'Ash', exact: true });
  await ash.focus();
  await page.keyboard.press('Enter');
  await expect(ash).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#sample-name')).toHaveText('European ash');
  await page.keyboard.press(tab);
  await expect(page.locator(':focus')).toBeVisible();
});

test('reduced motion: no transition runs, and the samples change colour at once', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/');
  const duration = await page.locator('.link-arrow').first().evaluate((el) => getComputedStyle(el, '::after').transitionDuration);
  expect(duration).toBe('0s');
  expect(await page.locator('.sample-large').evaluate((el) => getComputedStyle(el).transitionDuration)).toBe('0s');
  await context.close();
});

test('touch targets: links and buttons in the header, the drawer, the form and the footer are at least 44 px high', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ['/', '/quote/', '/projects/a-painted-alcove-unit/']) {
    await page.goto(path, { waitUntil: 'networkidle' });
    const small = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('header a, header summary, main button, main .choice, main .link-arrow, main .segment span, main .swatch, main .tray-remove, footer .plinth-base a, .crumbs a')]
        .filter((el) => el.offsetParent !== null)
        .filter((el) => el.getBoundingClientRect().height < 44)
        .map((el) => `${el.tagName.toLowerCase()}.${el.className}: ${Math.round(el.getBoundingClientRect().height)}px "${el.textContent?.trim().slice(0, 30)}"`),
    );
    expect(small, path).toEqual([]);
  }
});
