#!/usr/bin/env node
// Measures the `size-adjust` of each metric-matched fallback face in
// src/styles/index.css: the width of sample text in the web font divided by
// its width in the local fallback at the same size. Run against a served
// build (it loads the site's own fonts):
//
//   npm run build:demo && node scripts/serve.mjs dist --port 4196 &
//   node scripts/measure-fonts.mjs [http://127.0.0.1:4196/]
//
// Needs Playwright's Chromium. Copy the percentages into the @font-face rules.
import { chromium } from '@playwright/test';

const url = process.argv[2] ?? 'http://127.0.0.1:4196/';
const HEADLINES = ['Made for the room you have.', 'The sample drawer', 'What we draw, make and fit', 'Scribed to walls that were never straight.', 'Tell us about the room.'];
const TEXT = [
  'Kitchens, alcove cupboards, wardrobes, libraries and furniture — drawn for one room, made to order and scribed to walls that were never quite straight.',
  'Start a brief Open the sample drawer Services Sample work Samples About Areas Contact',
];
const CASES = [
  { use: 'display (Brygada 1918 500)', family: "'Brygada 1918 Variable'", weight: 500, stretch: '100%', fallback: 'Georgia', fallbackWeight: 400, samples: HEADLINES },
  { use: 'text (Albert Sans 400)', family: "'Albert Sans Variable'", weight: 400, stretch: '100%', fallback: 'Arial', fallbackWeight: 400, samples: TEXT },
  { use: 'text bold (Albert Sans 650)', family: "'Albert Sans Variable'", weight: 650, stretch: '100%', fallback: 'Arial', fallbackWeight: 700, samples: TEXT },
];

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(url, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
const results = await page.evaluate(async (CASES) => {
  const measure = (family, weight, stretch, text) => {
    const span = document.createElement('span');
    span.textContent = text;
    Object.assign(span.style, { position: 'absolute', whiteSpace: 'nowrap', fontFamily: family, fontWeight: String(weight), fontStretch: stretch, fontSize: '100px' });
    document.body.append(span);
    const w = span.getBoundingClientRect().width;
    span.remove();
    return w;
  };
  const out = [];
  for (const c of CASES) {
    await document.fonts.load(`${c.weight} 100px ${c.family}`);
    let web = 0;
    let local = 0;
    for (const t of c.samples) {
      web += measure(c.family, c.weight, c.stretch, t);
      local += measure(c.fallback, c.fallbackWeight, '100%', t);
    }
    out.push({ use: c.use, fallback: c.fallback, sizeAdjust: `${((web / local) * 100).toFixed(1)}%` });
  }
  return out;
}, CASES);
console.table(results);
await browser.close();
