// The demo: a complete fictional Tridarn Joinery & Cabinetry, run entirely in
// the browser by the engine's Demo Engine (`npm run dev:demo`, `npm run
// build:demo`). It makes no Supabase or Resend request and is never indexed.
// Everything here is invented: the business, its contact details (a reserved
// .example domain and an Ofcom drama-range Cardiff number) and the requests.
// The projects are EXAMPLES of how Tridarn presents its work, illustrated with
// real stock photographs (Pexels, PHOTOS.md): each describes only what its
// photograph shows — no client, place, date or outcome is claimed, and no
// real place is attached to a project. No prices are set: a starting price is
// the owner's to choose (CUSTOMIZE.md).
import type { DemoOptions } from '@profitstudio/service-business-engine/demo';
import { niche } from './niche';
import { PHOTOS, type PhotoId } from './photos.generated';

const base = typeof import.meta.env === 'object' && import.meta.env.BASE_URL ? import.meta.env.BASE_URL : '/';
/** A bundled photo at its largest processed width (the website itself picks the right size). */
const photo = (id: PhotoId) => ({
  src: `${base}photos/${id}-${Math.max(...PHOTOS[id].widths)}.webp`,
  alt: PHOTOS[id].alt,
  width: PHOTOS[id].width,
  height: PHOTOS[id].height,
  role: 'detail' as const,
});
const EXAMPLE = 'An example of how a piece is presented here, illustrated with a stock photograph (credited in the starter) — not a piece this business made. The notes describe what the photograph shows and how this kind of work is usually done.';

export const demo: DemoOptions = {
  niche,
  storageKey: 'tridarn-demo',
  // The demo business's own words (the schema's defaults name no business or town).
  content: {
    'brand.descriptor': 'Drawn and made in Cardiff',
    'home.eyebrow': 'Bespoke joinery · Cardiff and the Vale',
    'about.intro': 'Tridarn designs, makes and fits bespoke joinery for homes in Cardiff and around it — alcove cupboards in bay-fronted terraces, kitchens, wardrobes under sloping ceilings, libraries and the occasional table.',
    'areas.intro': 'Most of our work is fitted in Cardiff’s older neighbourhoods and the towns just outside. Somewhere not listed? Send your brief anyway — we will tell you straight away whether we can help.',
    'footer.note': 'Bespoke joinery from Cardiff, drawn for one room and made to fit it.',
    'seo.description': 'Tridarn designs, makes and fits bespoke joinery in Cardiff: kitchens, alcove cupboards, fitted wardrobes, libraries, window seats, larders and furniture.',
  },
  business: {
    name: 'Tridarn Joinery & Cabinetry',
    locale: 'en-GB',
    timezone: 'Europe/London',
    currency: 'GBP',
    units: 'metric',
    countryCode: 'GB',
    email: 'hello@tridarn-joinery.example',
    phone: '029 2018 0614',
  },
  prices: {
    'bespoke-kitchens': { startingPriceMinor: null },
    'alcove-units': { startingPriceMinor: null },
    'wardrobes-and-dressing-rooms': { startingPriceMinor: null },
    'libraries-and-studies': { startingPriceMinor: null },
    'window-seats-and-understairs': { startingPriceMinor: null },
    'larders-and-utility': { startingPriceMinor: null },
    'freestanding-furniture': { startingPriceMinor: null },
  },
  areas: [
    { name: 'Pontcanna', postcodePrefixes: ['CF11'] },
    { name: 'Canton', postcodePrefixes: ['CF5'] },
    { name: 'Roath', postcodePrefixes: ['CF24'] },
    { name: 'Llandaff', postcodePrefixes: ['CF5'] },
    { name: 'Whitchurch', postcodePrefixes: ['CF14'] },
    { name: 'Cyncoed', postcodePrefixes: ['CF23'] },
    { name: 'Radyr', postcodePrefixes: ['CF15'] },
    { name: 'Penarth', postcodePrefixes: ['CF64'] },
  ],
  projects: [
    {
      slug: 'an-oak-veneered-kitchen-wall',
      title: 'An oak-veneered kitchen wall',
      summary: 'Example: a run of timber kitchen units with a pale wall cupboard opening above the sink.',
      story: `${EXAMPLE}\n\nA kitchen wall in one timber reads as furniture rather than a row of units: the grain runs on from door to door, and the edges are lipped in solid wood. The photograph shows a hand opening a pale timber wall cupboard of cups and plates above oak-veneered units and a steel sink.`,
      services: ['bespoke-kitchens'],
      featured: true,
      images: [photo('kitchen')],
    },
    {
      slug: 'a-painted-alcove-unit',
      title: 'A painted alcove unit',
      summary: 'Example: shelves above cupboards in the alcove beside a fireplace, painted white.',
      story: `${EXAMPLE}\n\nAn alcove unit is drawn with its twin on the other side of the chimney breast, even when the two alcoves are not the same width, and scribed to the plaster so no gap shows. The photograph shows a white painted alcove unit beside a fireplace: open shelves with plants and jars above cupboards with black handles.`,
      services: ['alcove-units'],
      featured: true,
      images: [photo('alcove')],
    },
    {
      slug: 'a-walk-in-dressing-room',
      title: 'A walk-in dressing room',
      summary: 'Example: dark cabinetry with timber shelves, drawers and a lit hanging space.',
      story: `${EXAMPLE}\n\nA dressing room is planned around what it will hold — long and short hanging, shelves for folded things, shallow drawers — before its doors and finishes are chosen. The photograph shows an empty walk-in dressing room of dark grey cabinetry with pale timber shelves, rows of drawers and a lit hanging space.`,
      services: ['wardrobes-and-dressing-rooms'],
      featured: true,
      images: [photo('dressing')],
    },
    {
      slug: 'a-window-seat-in-a-bay',
      title: 'A window seat in a bay',
      summary: 'Example: a cushioned seat built into a window bay, with shelves beside it.',
      story: `${EXAMPLE}\n\nA window seat turns the deepest part of a room into a place to sit, with storage under the lid or in drawers below. The photograph shows a cushioned window seat built into a bay, with a stack of square bookshelves beside it.`,
      services: ['window-seats-and-understairs'],
      featured: true,
      images: [photo('window-seat')],
    },
    {
      slug: 'a-wall-of-dark-timber-shelving',
      title: 'A wall of dark timber shelving',
      summary: 'Example: shelves and cupboards lined with sets of books, lit from below.',
      story: `${EXAMPLE}\n\nShelving for books is sized for its load: the span between supports and the thickness of each shelf are chosen so nothing bows under a full row. The photograph shows a wall of dark timber shelving and cupboards lined with sets of books, lit from below and by small reading lamps.`,
      services: ['libraries-and-studies'],
      featured: true,
      images: [photo('library')],
    },
    {
      slug: 'timber-drawer-dividers',
      title: 'Timber dividers in a cutlery drawer',
      summary: 'Example: an open kitchen drawer with solid timber dividers.',
      story: `${EXAMPLE}\n\nThe inside of a drawer is where bespoke work shows on a daily basis: dividers sized to what you keep, in a solid timber that can be wiped and re-oiled. The photograph shows an open drawer in a white kitchen unit, fitted with timber dividers holding spoons.`,
      services: ['bespoke-kitchens'],
      images: [photo('drawer')],
    },
    {
      slug: 'shelves-beside-a-chimney-breast',
      title: 'Shelves beside a chimney breast',
      summary: 'Example: built-in shelves in the recess beside a fireplace with a timber beam and a stone hearth.',
      story: `${EXAMPLE}\n\nShelves built into the recess beside a chimney breast are scribed to the wall and to the side of the breast, and painted to match the plaster, so they read as part of the room rather than furniture in it. The photograph shows built-in shelves, plastered and painted, in the recess beside a fireplace with a rough timber beam for a mantel, a stone jamb and a stone hearth.`,
      services: ['alcove-units'],
      images: [photo('chimney')],
    },
    {
      slug: 'a-tall-painted-cupboard',
      title: 'A tall painted cupboard',
      summary: 'Example: a deep blue floor-to-ceiling cupboard beside floating shelves.',
      story: `${EXAMPLE}\n\nA tall cupboard painted a strong colour becomes the piece a room is built around; timber edges show where the paint stops. The photograph shows a tall deep-blue cupboard with timber edges beside a column of floating timber shelves in a pale, empty room.`,
      services: ['wardrobes-and-dressing-rooms'],
      images: [photo('tall-cupboard')],
    },
    {
      slug: 'plywood-larder-shelves',
      title: 'Plywood larder shelves',
      summary: 'Example: glass jars and plates on pale plywood cupboard shelves.',
      story: `${EXAMPLE}\n\nBirch plywood makes strong, stable shelves for a larder, and its striped edge can be left on show. The photograph shows glass jars of salt and walnuts and a stack of dark plates on two pale plywood cupboard shelves.`,
      services: ['larders-and-utility'],
      images: [photo('larder')],
    },
    {
      slug: 'a-panelled-wardrobe',
      title: 'A panelled wardrobe',
      summary: 'Example: a tall freestanding wardrobe with raised and fielded panels.',
      story: `${EXAMPLE}\n\nA freestanding wardrobe is made to come apart, so it can be carried up the stairs and moved again later. The photograph shows a tall panelled timber wardrobe in a living room, beside two pale armchairs and a paper lantern.`,
      services: ['freestanding-furniture'],
      images: [photo('armoire')],
    },
  ],
  leads: [
    { name: 'Carys Pennant', service: 'alcove-units', ageHours: 4, status: 'new', area: 'Pontcanna', seen: false, note: 'Pair of alcoves in a bay-fronted terrace; cupboards below, shelves for records above.' },
    { name: 'Idris Hallworth', service: 'bespoke-kitchens', ageHours: 28, status: 'contacted', area: 'Llandaff' },
    { name: 'Tamsin Okafor', service: 'window-seats-and-understairs', ageHours: 80, status: 'quote_sent', estimatedValueMinor: 260000, area: 'Roath' },
    { name: 'Rhodri Vasquez', service: 'freestanding-furniture', ageHours: 170, status: 'won', estimatedValueMinor: 420000, area: 'Penarth' },
  ],
  owner: { email: 'owner@tridarn-joinery.example', password: 'tridarn-demo' },
};

export default demo;
