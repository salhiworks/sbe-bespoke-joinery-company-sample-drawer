#!/usr/bin/env node
// Visual review (PRODUCTION-WORKFLOW §8): every page type at 1440, 1280, 768,
// 390 and 320 px, the request form step by step, the receipt and the demo
// dashboard, as compressed JPEGs. Against a served demo build:
//   npm run build:demo && node scripts/serve.mjs dist --port 4196 &
//   node scripts/screens.mjs <out-dir> [http://127.0.0.1:4196] [--admin-only] [--widths=1440,390]
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';

const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const out = path.resolve(args[0] ?? 'screens');
const base = args[1] ?? 'http://127.0.0.1:4196';
fs.mkdirSync(out, { recursive: true });
const only = process.argv.find((a) => a.startsWith('--widths='));
const WIDTHS = only ? only.slice(9).split(',').map(Number) : [1440, 1280, 768, 390, 320];
const PAGES = {
  home: '/',
  services: '/services/',
  service: '/services/alcove-units/',
  projects: '/projects/',
  project: '/projects/a-painted-alcove-unit/',
  about: '/about/',
  areas: '/areas/',
  contact: '/contact/',
  privacy: '/privacy/',
  notfound: '/no-such-page/',
};
const sharp = (await import('sharp')).default;
const save = async (page, name, full = true) => {
  const buf = await page.screenshot({ fullPage: full, type: 'png', timeout: 180_000 });
  const meta = await sharp(buf).metadata();
  const w = Math.min(meta.width, 900);
  await sharp(buf).resize({ width: w }).jpeg({ quality: 58, mozjpeg: true }).toFile(path.join(out, `${name}.jpg`));
};
const browser = await chromium.launch();
const adminOnly = process.argv.includes('--admin-only');
for (const width of adminOnly ? [] : WIDTHS) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  page.setDefaultTimeout(180_000);
  for (const [name, url] of Object.entries(PAGES)) {
    await page.goto(base + url, { waitUntil: 'load', timeout: 180_000 });
    // Load the lazy photographs before a full-page capture.
    await page.evaluate(async () => {
      for (const img of document.querySelectorAll('img')) img.loading = 'eager';
      await Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; }))));
    });
    // Scroll through once so every photograph is decoded before the full-page capture.
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } window.scrollTo(0, 0); });
    await page.waitForTimeout(600);
    await save(page, `${name}-${width}`);
  }
  // The Sample Drawer in use: cherry after years in daylight, two samples in the tray.
  await page.goto(base + '/', { waitUntil: 'load', timeout: 180_000 });
  await page.getByRole('button', { name: 'Cherry' }).click();
  await page.getByRole('button', { name: 'Put this sample in my tray' }).click();
  await page.getByRole('radio', { name: 'After years in daylight' }).check();
  await page.getByRole('radio', { name: 'Painted', exact: true }).check();
  await page.getByRole('button', { name: 'Oak' }).click();
  await page.getByRole('button', { name: 'Put this sample in my tray' }).click();
  await page.waitForTimeout(900);
  const drawer = await page.locator('#samples').screenshot({ type: 'png', timeout: 180_000 });
  await sharp(drawer).resize({ width: Math.min(width, 900) }).jpeg({ quality: 62, mozjpeg: true }).toFile(path.join(out, `samples-in-use-${width}.jpg`));
  // The brief, step by step (from the Sample Drawer's tray: materials and finishes chosen).
  await page.goto(base + '/quote/?service=alcove-units&samples=cherry.oiled,oak.painted.sage', { waitUntil: 'load', timeout: 180_000 });
  await page.getByRole('heading', { level: 2, name: /The piece/ }).waitFor();
  await page.getByRole('radio', { name: 'A pair, either side of a chimney breast' }).check();
  await page.getByRole('checkbox', { name: 'Cupboards below' }).check();
  await page.getByRole('checkbox', { name: 'Open shelves above' }).check();
  await save(page, `quote-1-piece-${width}`);
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('heading', { level: 2, name: /The room/ }).waitFor();
  await page.getByLabel('Area or town').fill('Pontcanna');
  await page.getByLabel(/Postcode district/).fill('CF11 9AB');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('alert').waitFor();
  await save(page, `quote-2-room-error-${width}`);
  await page.getByRole('button', { name: 'Keep only CF11' }).click();
  await page.getByRole('radio', { name: 'Lived in, as it is' }).check();
  await page.getByLabel(/Rough sizes/).fill('Alcoves about 95 cm and 102 cm wide, ceiling about 2.8 m');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('heading', { level: 2, name: /Timber & finish/ }).waitFor();
  await save(page, `quote-3-timber-${width}`);
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('heading', { level: 2, name: /Timing & budget/ }).waitFor();
  await page.getByRole('radio', { name: 'We know roughly what we want' }).check();
  await page.getByRole('radio', { name: 'In the next three to six months' }).check();
  await page.getByRole('radio', { name: '£3,000 to £7,500' }).check();
  await save(page, `quote-4-plan-${width}`);
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Your name').fill('Rowan Example');
  await page.getByRole('textbox', { name: /^Email/ }).fill('rowan@tridarn-visitor.example');
  await save(page, `quote-5-you-${width}`);
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('heading', { level: 2, name: /Check & send/ }).waitFor();
  await save(page, `quote-6-check-${width}`);
  await page.getByRole('button', { name: 'Send request' }).click();
  await page.locator('.receipt').waitFor();
  await save(page, `quote-7-receipt-${width}`);
  await page.close();
}
// The demo dashboard (the engine's), signed in.
for (const width of [1440, 390]) {
  // Signed in at desktop width (the demo's sign-in button), then shown at this width.
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.setDefaultTimeout(180_000);
  await page.goto(base + '/admin/', { waitUntil: 'networkidle', timeout: 180_000 });
  await page.waitForTimeout(1500);
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.getByRole('button', { name: 'Sign out' }).first().waitFor({ timeout: 180_000 });
  await page.setViewportSize({ width, height: 900 });
  await page.waitForTimeout(1500);
  await save(page, `admin-leads-${width}`, false);
  await page.goto(base + '/admin/#/website', { waitUntil: 'load' });
  await page.waitForTimeout(1200);
  await save(page, `admin-website-${width}`, false);
  await page.close();
}
await browser.close();
console.log(`screens in ${out}`);
