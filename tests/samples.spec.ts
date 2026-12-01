import { expect, test, type Page } from '@playwright/test';
import { collectErrors } from './site';

// The Sample Drawer: eight drawn samples, a finish for the whole drawer, the
// years in daylight, and a tray of up to three that opens the brief with them.
const drawer = (page: Page) => page.locator('#samples');
const ground = (page: Page, sel: string) => page.locator(sel).evaluate((el) => getComputedStyle(el).getPropertyValue('--g-ground').trim());

test('eight drawn samples; picking one up shows its card and its own grain', async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto('/', { waitUntil: 'networkidle' });
  const picks = drawer(page).locator('.sample-pick');
  await expect(picks).toHaveCount(8);
  await expect(drawer(page).getByRole('button', { name: 'Oak', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#sample-name')).toHaveText('European oak');
  await drawer(page).getByRole('button', { name: 'Walnut', exact: true }).click();
  await expect(drawer(page).getByRole('button', { name: 'Walnut', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#sample-name')).toHaveText('American black walnut');
  await expect(page.locator('.sample-spec')).toContainText('Lightens and warms a little');
  await expect(page.locator('.sample-spec')).toContainText('Among the more costly here — relative to the other samples, never a price.');
  // Every material draws its own grain once, and each sample uses it.
  expect(await page.locator('svg.grain-defs symbol').count()).toBe(8);
  await expect(page.locator('.sample-large use')).toHaveAttribute('href', '#grain-walnut');
  expect(errors).toEqual([]);
});

test('the years in daylight change the colours: cherry darkens, walnut lightens, paint holds', async ({ browser }) => {
  // Reduced motion: the colours change at once (no transition to wait for).
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/', { waitUntil: 'networkidle' });
  // A registered colour property reads back as rgb(…) (or #rrggbb in older engines).
  const lightness = (c: string) => {
    const rgb = c.startsWith('#') ? [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) : (c.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number);
    return 0.3 * rgb[0]! + 0.59 * rgb[1]! + 0.11 * rgb[2]!;
  };
  const block = (name: string) => `#samples .sample-pick:has-text("${name}") .sample-block`;
  const before = { cherry: await ground(page, block('Cherry')), walnut: await ground(page, block('Walnut')), painted: await ground(page, block('Painted')) };
  await page.getByRole('radio', { name: 'After years in daylight' }).check();
  await expect(page.locator('.sample-look')).toContainText('after years in daylight');
  const after = { cherry: await ground(page, block('Cherry')), walnut: await ground(page, block('Walnut')), painted: await ground(page, block('Painted')) };
  expect(lightness(after.cherry)).toBeLessThan(lightness(before.cherry) - 20);
  expect(lightness(after.walnut)).toBeGreaterThan(lightness(before.walnut) + 10);
  expect(after.painted).toBe(before.painted);
  await context.close();
});

test('finishes: paint brings the colour swatches, and a timber that is not usually painted says so', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await expect(page.getByRole('radio', { name: 'Sage' })).toHaveCount(0);
  await page.getByRole('radio', { name: 'Painted', exact: true }).check();
  await expect(page.getByRole('group', { name: 'Paint' }).getByRole('radio')).toHaveCount(6);
  await page.getByRole('radio', { name: 'Ink blue' }).check();
  await expect(page.locator('.sample-look')).toContainText('Painted Ink blue');
  await expect(page.locator('.sample-large')).toHaveAttribute('aria-label', /European oak, painted Ink blue, as new/);
  await drawer(page).getByRole('button', { name: 'Cherry', exact: true }).click();
  await expect(page.locator('.sample-look')).toContainText('cherry is not usually painted');
  await expect(page.locator('.sample-large')).toHaveAttribute('aria-label', /American cherry, oiled/);
});

test('the tray holds up to three samples and opens the brief with their timbers, finishes and a note', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const add = page.getByRole('button', { name: 'Put this sample in my tray' });
  await drawer(page).getByRole('button', { name: 'Cherry', exact: true }).click();
  await add.click();
  await expect(page.getByRole('button', { name: 'In your tray' })).toBeDisabled();
  await page.getByRole('radio', { name: 'Painted', exact: true }).check();
  await page.getByRole('radio', { name: 'Sage' }).check();
  await drawer(page).getByRole('button', { name: 'Oak', exact: true }).click();
  await add.click();
  await page.getByRole('radio', { name: 'White oil' }).check();
  await drawer(page).getByRole('button', { name: 'Ash', exact: true }).click();
  await add.click();
  await expect(page.locator('.tray-count')).toHaveText('3 of 3');
  await drawer(page).getByRole('button', { name: 'Maple', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Your tray is full' })).toBeDisabled();
  await page.getByRole('button', { name: 'Remove Ash, white oil' }).click();
  await expect(page.locator('.tray-count')).toHaveText('2 of 3');
  const start = page.getByRole('link', { name: 'Start a brief with these samples' });
  await expect(start).toHaveAttribute('href', '/quote/?samples=cherry.oiled,oak.painted.sage');
  await start.click();
  await expect(page.getByRole('heading', { level: 2, name: /The piece/ })).toBeVisible();
  // A piece that asks about timber: the tray's choices are ticked, and the tray is written into the note.
  await page.getByRole('radio', { name: /Libraries, shelving and studies/ }).check();
  await page.getByRole('radio', { name: 'A wall of shelves' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Area or town').fill('Roath');
  await page.getByRole('radio', { name: 'Lived in, as it is' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.locator('.tray-note')).toContainText('Cherry, oiled');
  await expect(page.locator('.tray-note')).toContainText('Oak, painted Sage');
  await expect(page.getByRole('checkbox', { name: 'Cherry', exact: true })).toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'Oak', exact: true })).toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'Walnut', exact: true })).not.toBeChecked();
  await expect(page.getByRole('checkbox', { name: /^Oiled/ })).toBeChecked();
  await expect(page.getByRole('checkbox', { name: /^Painted — a colour/ })).toBeChecked();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByLabel(/Anything else/)).toHaveValue('From the sample drawer: Cherry, oiled; Oak, painted Sage.');
});

test('an address with unknown samples is ignored, never guessed', async ({ page }) => {
  await page.goto('/quote/?service=bespoke-kitchens&samples=teak.oiled,walnut.painted,maple.white-oil', { waitUntil: 'networkidle' });
  await page.getByRole('radio', { name: /A whole kitchen/ }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Area or town').fill('Whitchurch');
  await page.getByRole('radio', { name: 'Lived in, as it is' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  // Teak is not in the drawer and walnut is not painted: only the white-oiled maple is taken.
  await expect(page.locator('.tray-note li')).toHaveCount(1);
  await expect(page.locator('.tray-note')).toContainText('Maple, white oil');
  await expect(page.getByRole('checkbox', { name: 'Maple', exact: true })).toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'Walnut', exact: true })).not.toBeChecked();
});
