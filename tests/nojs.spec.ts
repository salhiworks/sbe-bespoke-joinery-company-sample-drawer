import { expect, test } from '@playwright/test';
import { PAGES } from './site';

// Search engines and visitors without JavaScript get complete pages.
test.use({ javaScriptEnabled: false });

test.describe('without JavaScript', () => {
  for (const path of PAGES) {
    test(`${path} is readable and linked`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).not.toBeEmpty();
      await expect(page.locator('header nav').first().getByRole('link', { name: 'Services' })).toHaveCount(1);
      await expect(page.locator('footer')).toContainText('Privacy and your brief');
      // Text, not an empty shell waiting for a script.
      expect((await page.locator('main').innerText()).length).toBeGreaterThan(200);
    });
  }

  test('the brief page offers the phone and email instead of a form that cannot work', async ({ page }) => {
    await page.goto('/quote/');
    await expect(page.getByText('The brief form needs JavaScript')).toBeVisible();
    await expect(page.getByRole('link', { name: /phone \(029 2018 0614\)/ })).toBeVisible();
    await expect(page.getByText('Loading the form…')).toBeHidden();
  });

  test('a service page carries its description, its quotation note and what is included', async ({ page }) => {
    await page.goto('/services/libraries-and-studies/');
    await expect(page.getByRole('heading', { level: 1, name: 'Libraries, shelving and studies' })).toBeVisible();
    await expect(page.getByText('Quoted after a visit').first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Included' })).toBeVisible();
    await expect(page.getByText('Floor-to-ceiling libraries and ladders')).toBeVisible();
  });

  test('the Sample Drawer still shows the drawn samples, and every sample’s facts as text', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.samples-tray .sample-block')).toHaveCount(8);
    await expect(page.locator('.samples-controls')).toBeHidden();
    await expect(page.locator('.tray-bar')).toBeHidden();
    const list = page.locator('.samples-list');
    await expect(list).toBeVisible();
    for (const name of ['European oak', 'European ash', 'American black walnut', 'American cherry', 'Hard maple', 'Douglas fir', 'Birch plywood', 'Painted tulipwood or MDF']) await expect(list.getByText(name, { exact: true })).toBeVisible();
    await expect(list).toContainText('Darkens markedly');
  });

  test('a project page shows its photograph, described', async ({ page }) => {
    await page.goto('/projects/a-painted-alcove-unit/');
    const photos = page.locator('.project-cover img, .gallery img');
    await expect(photos.first()).toBeVisible();
    for (const alt of await photos.evaluateAll((els) => els.map((e) => e.getAttribute('alt')))) expect(alt, 'every photograph is described').toBeTruthy();
  });

  test('the menu opens without JavaScript on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto('/');
    await page.locator('.nav-narrow summary').click();
    await expect(page.locator('.nav-narrow').getByRole('link', { name: 'Contact' })).toBeVisible();
  });
});
