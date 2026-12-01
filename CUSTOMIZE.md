# Making Tridarn yours

Most of the website is the owner's to change in the dashboard, without code.
A few things are code on purpose: the layout, the brief's questions, the
colours a design can carry, the Sample Drawer's drawings and timber facts, the
bundled photographs.

## In the dashboard (`/admin/`)

**Settings** — the business's name (it is the wordmark — its first word large,
the rest in small capitals — the page titles and the footer), phone, email,
address, messaging link, the website's address, **Region and currency**
(language, time zone, currency — prices show only once a currency is chosen),
**Service areas** (name + postcode beginnings), taking online requests on or
off, **Email** (the sender name and address request emails come from — a
separate setting: change the sender name too when you rename the business).
The default words of the website name no business and no town: read every
section of **Website** anyway and make it yours.

**Services** — names, summaries, descriptions, starting price and price note,
a photo per service, which services are offered, and the brief's questions.
In a description, lines that start with `- ` become the **Included** list on
the service page; blank lines separate paragraphs. The home page sets the
first four services as tall doors above the dresser's worktop and the rest as
base cupboards below it — reorder services to choose which are which.

**Projects** — the portfolio ("Sample work"): title, place (a neighbourhood,
never a street address), month, services, summary, story and photos. Give a
pair of photos the roles **Before** and **After** with the same pair number and
the project page shows a before-and-after comparison. Only published projects
are public. Use your own photographs of your own work.

**Website** — the words and pictures of `src/site/content.ts`:

| Section | What it controls |
|---|---|
| Brand | logo (optional; otherwise the name is set as the wordmark beside the three-tier mark), accent colour (Walnut — the default — Bottle green, Oxblood, Ink blue, Bog oak — painted-cabinet colours, every one keeps text readable), the short line beside the name |
| Home page — the cabinet front | the line above the headline, the headline, the introduction, the door's photo (portrait), the main button, and the **three drawer fronts** (label, small line, where each goes) |
| The Sample Drawer | show it or not, its title, introduction and small print, and **your note on each sample** (oak, ash, walnut, cherry, maple, Douglas fir, birch plywood, painted). **Leave a note empty to take that sample out of the drawer** — e.g. clear “Douglas fir” if you never work in it. The drawings, the finishes and the general timber facts are code (below) |
| Home page — sections | the services title and introduction, “Scribed to walls…” title, text and up to five points, the sample-work introduction, the five drawers of “From a brief to the last screw”, the closing call to action |
| About page | title, introduction, text, photo, up to four principles |
| Service areas page | title, introduction, photo (the list itself is in Settings) |
| Contact page | introduction, when you answer (optional) |
| Questions and answers | up to eight, shown on Contact and on the brief page |
| Privacy page | the text. **Check it against how you really handle requests before publishing** |
| Footer | short line, legal line (company number…), Instagram, “Owner sign-in” link on or off |
| Search engines | the home page's description |

Save draft → Preview → Publish. Published words show at once; the pages search
engines read change at the next build (README, “Publishing”).

## Your registrations, memberships, timber and guarantees

The demo names none, because a demonstration business has none. If you hold
them, add them **in your own words** — in the About text, an answer in
Questions and answers, or the footer's legal line — only when they are true
and current:

- **Timber certification.** If you buy FSC®- or PEFC-certified timber and hold
  a chain-of-custody certificate (or buy certified boards for a piece), say
  so exactly as your certificate allows — the certification bodies set strict
  rules on how their names and logos may be used. The default answer to
  “Where does your timber come from?” only promises to tell the customer.
- **Trade memberships** (a guild or a trade association), insurance (public
  liability, and the details of your cover in writing), and any **guarantee or
  warranty** you give on workmanship: state them precisely, with their terms.
- **Building work.** Built-in joinery is usually not notifiable building work,
  but anything structural, in a listed building, or involving gas, plumbing or
  electrics belongs to the right trades and permissions; the default service
  text says other trades handle stone worktops, plumbing, gas and electrics.

Never copy wording or a logo from another business. Prices and making times
stay out of the website: every piece is drawn and quoted for its room, and the
quotation gives the date to plan around.

## Selling outside the UK

The demo business is in Cardiff, so the samples are British: English as
written in the UK, pounds, the London time zone, metres and postcodes. A
business elsewhere changes these in the dashboard, without code:

- **Settings → Region and currency.** *Language and region* (a code such as
  `en-US`, `en-IE`, `fr-FR`) sets how dates and amounts are written and
  the language every page declares (`<html lang>`, written into the pages at
  the next build). *Currency* — choose it before entering prices: it cannot
  change once amounts are recorded. *Time zone* — request times follow it (a
  new installation starts on UTC). *Measurements* — metric or imperial.
- **The budget bands** are written in pounds in the `budget` question
  (`src/site/niche.ts` for a new installation; afterwards in the dashboard,
  Services → the brief's questions). Rewrite them in your currency. The
  engine also has its own budget field (Settings → Request form); use one or
  the other, not both.
- **Postcode districts.** The brief asks for an area and, optionally, the
  first half of a UK postcode (“CF11”), and offers to shorten a full postcode
  to its district. Elsewhere, relabel “Postcode district” in
  `src/quote/QuoteForm.tsx` (the offer only recognises UK postcodes and stays
  silent otherwise).
- **Phone numbers.** Write the public phone (Settings → Contact methods) the
  way your customers dial it. Visitors may type any number of 6–15 digits.
- **Words that are code.** The form's own labels (“Postcode”, “Your name”…),
  the Sample Drawer's timber facts and the page furniture are English in
  `src/quote/QuoteForm.tsx`, `src/site/library.ts` and `src/components`.

## In the code

| To change | Edit | Then |
|---|---|---|
| The services and their questions for a **new** installation | `src/site/niche.ts` | `setup` installs them in a new project. On a running website, change them in the dashboard instead — never reuse an option id for a different meaning |
| The defaults of the dashboard's fields, or add a field | `src/site/content.ts` (+ the component that shows it) | Keep field ids: they are the stored keys |
| The accent colours the owner may choose | `src/site/palette.ts` → `ACCENTS` | Each must keep 4.5:1 contrast as text on plaster (`#ebe8e1`), on the panels (`#f6f4ef`) and on the oak drawer (`#d9c3a0`), and with white text on it — check before adding one |
| The Sample Drawer: a timber's facts, its colours new and aged, its finishes, a paint colour, or a new timber | `src/site/library.ts` (`MATERIALS`, `FINISHES`, `PAINTS`) | A new timber also needs its note field in `content.ts` (`samples.<id>`) and its option in `niche.ts` → `materials` (same id). Keep facts general and true; cost stays relative, never a price |
| Which step of the brief a question appears on | `src/quote/QuoteForm.tsx` → `PIECE_KEYS` (“The piece”), `ROOM_KEYS` (“The room”), `TIMBER_KEYS` (“Timber & finish”); every other question is on “Timing & budget” | — |
| Colours, type, spacing, the shadow gap | `src/styles/index.css` (tokens at the top) | DESIGN.md says what each is for |
| The demo | `src/site/demo.ts` | Fictional data only: `.example` addresses, drama-range phone numbers, no real place on a project |
| The address and indexing | `.env` → `SITE_URL`, `SITE_INDEXING=off` | — |

### Replacing the bundled photographs

The bundled photographs are real stock photographs under the Pexels licence
(PHOTOS.md; credits in ASSETS.md) — illustration, never your business's work.
They fill the home page, the service pages and the About, Areas and Contact
pages until the owner uploads photos in the dashboard — the dashboard's photos
always win. Projects never use bundled photos on a live website.

To change the bundled set itself: put your masters (at least 2000 px wide)
in a folder **outside** the repository, edit `photos.json` (one entry per
photo: id, master file, widths, crop, alternative text), then in this folder:

```bash
npm install --no-save sharp@0.34.5          # once: the image tool (not part of the website)
node scripts/process-photos.mjs --masters <folder>
```

It writes AVIF and WebP at three or four widths to `public/photos/` and the
registry `src/site/photos.generated.ts`. Update PHOTOS.md with where each
photo came from and its licence. Never hotlink; never use a photo whose
licence you cannot state.

### What to leave alone

- The brief's rules (validation, request keys, retries, a changed form, a
  paused business) belong to the engine's form controller. Change the layout
  in `src/quote/QuoteForm.tsx`, never the rules.
- `src/site/templates.tsx` renders the same components the browser does; the
  data it embeds is public data only. Never pass it anything private.
- The dashboard is the engine's (`/admin/`). Do not build another one.

## What the brief never asks

The brief asks for an area and a postcode district — never a street address —
and never for access or alarm codes, the dates a home will stand empty, or
bank details; it takes no attachments (ask for photos and drawings when you
reply). Rough sizes are optional: you measure on the visit. If you change the
questions in the dashboard, keep it that way; you collect the full address
once the customer has accepted a visit or a quotation.
