# For AI coding agents — the Tridarn Joinery & Cabinetry starter

A static website for a bespoke joinery and cabinetry business on the Service
Business Engine (`@profitstudio/service-business-engine` 1.0.0 from npm, pinned: `service-business-engine.lock.json`). Vite 8 + React 19 +
TypeScript, plain CSS. The engine's own rules come first — read them in the
installed package:

```
node_modules/@profitstudio/service-business-engine/docs/AGENT-GUIDE.md   rules for agents (secrets, setup, exit codes)
node_modules/@profitstudio/service-business-engine/docs/VITE.md          build, pages, hosting
node_modules/@profitstudio/service-business-engine/docs/API.md           every function
```

## Rules

1. **Engine boundaries.** Use only the package's public entries
   (`virtual:service-business-engine`, `…/form`, `…/react`, `…/demo`,
   `…/vite`, the root). Never import from `node_modules/…/dist/*` paths, never
   query a table, never put a secret anywhere in this folder. Never build a
   second dashboard: `/admin/` is the engine's.
2. **The form's rules are the engine's.** `src/quote/QuoteForm.tsx` lays out
   the controller's state; validation, request keys, retries, paused and
   changed forms stay in the controller.
3. **Pages are written at build time.** `src/site/templates.tsx` renders the
   same components as the browser from **published** data; `main.tsx` takes
   the HTML over (hydration). Anything that renders differently on the server
   and in the browser (dates of "now", random values, browser-only APIs during
   the first render) breaks it — use `useMounted()` for browser-only parts.
4. **Content is bounded.** New owner-editable content goes into
   `src/site/content.ts` with a default and a stable id; never an unrestricted
   page builder. Accent colours only from `ACCENTS` (contrast-checked).
5. **Honesty.** Tridarn and its sample work are demonstration content; the
   bundled photographs are real stock photographs (Pexels licence, PHOTOS.md),
   never presented as this business's work. Never generate photographs with
   AI, never add a visible stock credit or branding, never pair unrelated
   photos as a before and after, never attach a real place to a sample
   project. Never invent reviews, ratings, certifications (FSC/PEFC included),
   memberships, awards, press, suppliers, years in business, warranties or
   guarantees. Demo data stays fictional (`.example`, drama-range numbers).
   Joinery especially: **no prices** — the Sample Drawer's cost is relative to
   the other samples only, and the brief's budget is a band the visitor
   chooses; no lead times or delivery dates promised.
6. **The Sample Drawer is computed.** `src/site/library.ts` holds the timbers,
   finishes, paints, colours and the drawn grain as plain data and seeded
   arithmetic (no `Math.random`, no dates): the build and the browser must
   draw the same SVG. Its material and finish ids are the option ids of the
   `materials` and `finish` questions in `src/site/niche.ts`; keep them in
   step. Its timber facts are general, widely published characteristics —
   keep them that way (no health, strength or performance claims).
7. **The brief never collects what a joiner must not ask first.** An area and
   a postcode district only (no street address), no access or alarm codes,
   no dates the home stands empty, no bank details, no attachments (photos
   and drawings are asked for in the reply). Sizes are optional and never
   required. Do not add such questions.
8. **Modes never stand in for each other.** No demo or preview fallback in a
   live build; the demo makes no network request.
9. **Upgrading the engine** — README "Updating the engine"; always
   `npm run verify:engine` afterwards.
10. **The security check is the engine's and optional.** `src/quote/QuoteForm.tsx`
   uses `useTurnstile` + `<Turnstile>` (README, “A security check on the
   form”). Never load Cloudflare's script yourself; never put the Turnstile
   secret key in a `VITE_` variable (it goes in `.sbe/setup.env`). Off — no
   `VITE_TURNSTILE_SITE_KEY` — nothing renders and nothing loads.

## Checks before you finish

```bash
npm run typecheck && npm run build:demo && npm test
```
