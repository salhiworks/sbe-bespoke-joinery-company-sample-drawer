// Shared by the tests: the website's addresses and small helpers.
import { expect, type Page } from '@playwright/test';

export const PAGES = [
  '/',
  '/services/',
  '/services/bespoke-kitchens/',
  '/services/alcove-units/',
  '/services/wardrobes-and-dressing-rooms/',
  '/services/libraries-and-studies/',
  '/services/window-seats-and-understairs/',
  '/services/larders-and-utility/',
  '/services/freestanding-furniture/',
  '/projects/',
  '/projects/an-oak-veneered-kitchen-wall/',
  '/projects/a-painted-alcove-unit/',
  '/projects/a-walk-in-dressing-room/',
  '/projects/a-window-seat-in-a-bay/',
  '/projects/a-wall-of-dark-timber-shelving/',
  '/projects/timber-drawer-dividers/',
  '/projects/shelves-beside-a-chimney-breast/',
  '/projects/a-tall-painted-cupboard/',
  '/projects/plywood-larder-shelves/',
  '/projects/a-panelled-wardrobe/',
  '/about/',
  '/areas/',
  '/contact/',
  '/quote/',
  '/privacy/',
];
export const WIDTHS = [1440, 1280, 768, 390, 320];

/** Whether this is the demo build (the live rehearsal runs the same tests against a live build). */
export const isDemo = () => !process.env.TRIDARN_URL;

/** Errors React or the page reports (a hydration mismatch shows here). */
export function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error' && !/Failed to load resource: the server responded with a status of 404/.test(m.text())) errors.push(m.text());
  });
  return errors;
}

/** How far the page scrolls sideways (0 = it fits). */
export const sideways = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

/** Every request the page makes. */
export function recordRequests(page: Page): string[] {
  const urls: string[] = [];
  page.on('request', (r) => urls.push(r.url()));
  return urls;
}

/**
 * A plain, single-colour PNG — a synthetic test image, never a photograph. The
 * before/after test uploads two of these as an owner would upload a real pair
 * (the bundled demo has no before/after: no genuine matching stock pair exists).
 */
export async function solidPng(width: number, height: number, [r, g, b]: [number, number, number]): Promise<Buffer> {
  const zlib = await import('node:zlib');
  const row = Buffer.alloc(1 + width * 3);
  for (let x = 0; x < width; x++) row.set([r, g, b], 1 + x * 3);
  const raw = Buffer.concat(Array.from({ length: height }, () => row));
  const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  const crc = (buf: Buffer) => { let c = 0xffffffff; for (const byte of buf) c = crcTable[(c ^ byte) & 0xff]! ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const chunk = (type: string, data: Buffer) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([len, td, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4); ihdr.set([8, 2, 0, 0, 0], 8);
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

/** Wait for a step's heading before acting on it (a "Continue" click can be lost under heavy load otherwise). */
export async function atStep(page: Page, name: RegExp) {
  await expect(page.getByRole('heading', { level: 2, name })).toBeVisible({ timeout: 15_000 });
}

/**
 * "Continue" to the step named `to`. Under heavy load a click can be lost
 * (Batch 02, WebKit and Firefox): if the form is provably still on the step
 * `from` after a while, press Continue again — never when it has moved on.
 */
export async function continueTo(page: Page, from: RegExp, to: RegExp) {
  const next = page.getByRole('heading', { level: 2, name: to });
  const here = page.getByRole('heading', { level: 2, name: from });
  for (let attempt = 0; attempt < 3; attempt++) {
    await page.getByRole('button', { name: 'Continue' }).click();
    try {
      await expect(next).toBeVisible({ timeout: 8_000 });
      return;
    } catch {
      if (!(await here.isVisible())) break;
    }
  }
  await atStep(page, to);
}

/** The brief for a table, filled in up to its last step ("Check & send"): the shortest way through. */
export async function tableToCheck(page: Page, { area = 'Canton', name = 'Rowan Example', email = 'rowan@tridarn-visitor.example' } = {}) {
  await page.goto('/quote/?service=freestanding-furniture', { waitUntil: 'networkidle' });
  await expect(page.getByRole('radio', { name: /Freestanding furniture/ })).toBeChecked();
  await page.getByRole('radio', { name: 'A dining or kitchen table' }).check();
  await continueTo(page, /The piece/, /The room/);
  await page.getByLabel('Area or town').fill(area);
  await continueTo(page, /The room/, /Timber & finish/);
  await continueTo(page, /Timber & finish/, /Timing & budget/);
  await page.getByRole('radio', { name: 'Just an idea — collecting thoughts' }).check();
  await page.getByRole('radio', { name: 'No rush — sometime in the next year' }).check();
  await page.getByRole('radio', { name: 'I would rather talk it through' }).check();
  await continueTo(page, /Timing & budget/, /Your details/);
  await page.getByLabel('Your name').fill(name);
  await page.getByRole('textbox', { name: /^Email/ }).fill(email);
  await continueTo(page, /Your details/, /Check & send/);
}
