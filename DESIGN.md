# Tridarn Joinery & Cabinetry — design

**Tridarn Joinery & Cabinetry (Cardiff, UK) is a fictional demonstration
business.** The name is the *cwpwrdd tridarn*, the three-tier Welsh press
cupboard: one piece of furniture, made by a joiner for one house. Its contact
details are a reserved `.example` domain and an Ofcom drama-range Cardiff
number (029 2018 0614); its sample work is illustrated with credited stock
photographs (PHOTOS.md).

**Starter:** `bespoke-joinery-company-sample-drawer` · **Design:** The Sample
Drawer · **Concepts:** `concepts/bespoke-joinery-company-sample-drawer/` (three
directions; why this one won).

## The business (research, 2026-11-29)

What a bespoke joiner sells, and how a customer asks for it — from the
published “how we work” pages of UK joiners and kitchen makers, Country Life's
guide to commissioning bespoke furniture, a UK carpentry guide, and furniture
makers' notes on how timber changes colour:

- **Kinds of work:** kitchens (whole kitchens, cabinetry around an existing
  layout, single pieces such as an island, larder or dresser, new fronts);
  built-in storage — alcove units either side of a chimney breast (the
  bread-and-butter job in Cardiff's bay-fronted terraces), fitted wardrobes
  and dressing rooms, libraries, shelving and studies, window seats, eaves and
  under-stairs; larders, utility and boot rooms; freestanding furniture.
- **The sequence is always similar:** an enquiry, a visit and a measured
  survey, drawings (elevations) and a written quotation, agreement (often a
  deposit, then stage payments — the owner's terms, not the website's), making
  in the workshop, then fitting. So the brief asks for a visit and a
  quotation, never an order, and the receipt says nothing is made until the
  drawings and the quotation are agreed.
- **Fitted furniture is finishing work.** It is measured and fitted once
  walls are plastered and dry, and planned around builders, plasterers,
  electricians and plumbers. The brief asks the state of the room (lived in,
  being decorated, part of building work, not built yet) with that help text.
- **Sizes are the joiner's job.** Walls are not square, alcoves differ and
  floors fall away; the joiner measures everything on the visit. The brief's
  “rough sizes” are optional, and say so.
- **Making times vary** with the workshop's diary (published examples run
  from about six to eight weeks from the final survey). The site promises no
  date: the reply gives the current making time, the quotation a date to plan
  around.
- **Timber and finish are the hardest choices — and the most consequential.**
  Cherry darkens markedly, fastest in its first year, so uneven light leaves
  shadows; black walnut lightens a little; oak changes only mildly, warming
  towards honey; maple and ash yellow. Painted tulipwood and MDF stay stable
  under paint; open-grained oak and ash show their grain through paint. This
  is the Sample Drawer's purpose.
- **What not to ask before replying:** the full address (an area and a
  postcode district are enough), access or alarm codes, when the home is
  empty, bank details. The engine takes no attachments: photos and drawings
  are asked for in the reply.
- **Not claimed:** no prices (the brief's budget is a band the visitor
  chooses; the drawer's cost is relative to the other samples), no lead times,
  no FSC/PEFC or other certification, no guild or trade membership, no
  warranty, no suppliers, awards or press. The owner adds their own
  (CUSTOMIZE.md).

Sources read: Thos. Moser, “Cherry's beauty over time”; Room & Board, “How
wood changes color over time”; Dutchcrafters, “Cherry vs. walnut wood for
furniture”; Country Life, “How to commission bespoke furniture”; Plain English
Design, “Working with us”; the “how it works” pages of several UK joiners and
kitchen makers; a UK carpentry guide on first and second fix. No wording was
copied.

## The idea: a cabinet front, and the Sample Drawer

Bespoke joinery is judged by its details: a door that fits its opening with
the same narrow shadow gap all round, drawers that run true, an edge scribed
to a wall that wanders. The website is built as a piece of cabinetry.

**The cabinet front (the hero).** A bog-oak carcass holds a tall door (the
photograph, with a bronze handle), a chalk-painted panel with the headline,
three drawer fronts with pulls (Kitchens · Built-in storage · Furniture —
owner-editable, each a link) and a long oak drawer below: *The sample
drawer*. Every panel sits in the same 6 px shadow gap. A drawer front comes
forward a few pixels on hover, showing its shadow; nothing moves by itself.

**The Sample Drawer (the signature).** Pulled open, seen from above: maple
sides, a baize lining, the oak front with its pull nearest you, and eight
sample blocks lying in it — oak, ash, walnut, cherry, maple, Douglas fir,
birch plywood and painted tulipwood/MDF. Each is **drawn from its own grain**
(`src/site/library.ts`): crown-cut boards as nested cathedral arches flowing
through one shared distortion, walnut as lively straight figure, fir as
banded rift grain, plywood with its plies on the front edge, MDF smooth. The
drawings are seeded, so the build and the browser draw the same SVG; each
timber's grain is drawn once as a `<symbol>` and every sample `<use>`s it,
coloured through CSS custom properties.

- **Pick one up** (a button): it lifts and turns slightly in the tray, and its
  card shows it large, with the owner's note; the label below gives
  *Character*, *In daylight*, the chosen finish, *Suits*, *Looking after it*
  and *Cost* — “among the less costly here / in the middle / among the more
  costly here — relative to the other samples, never a price”.
- **Finish** (oiled, matt lacquer, white oil, painted) recolours the whole
  drawer; a timber not usually finished that way stays in its usual finish
  and the card says so. **Painted** brings six paint colours; on oak and ash
  the grain still shows through the paint, on tulipwood, MDF and plywood it
  does not.
- **Light: New / After years in daylight** recolours all eight at once —
  cherry deepens, walnut lightens, maple yellows, oak barely moves, paint
  holds. The colours are registered custom properties, so they change over
  0.6 s; under reduced motion, at once.
- **The tray** takes up to three samples (a timber in a finish, with its
  paint). *Start a brief with these samples* opens
  `/quote/?samples=cherry.oiled,oak.painted.sage`: the brief ticks those
  timbers and finishes once a piece that asks about them is chosen, and
  writes the tray into the note. Unknown samples in an address are ignored.
- **The owner** writes one note per sample in the dashboard; clearing a note
  takes that sample out of the drawer.
- **Accessibly:** samples are buttons with `aria-pressed`; finish, paint and
  light are native radio groups (arrow keys); the large sample is one
  `role="img"` named in words (“Drawn sample: American cherry, oiled, after
  some years in daylight”); the tray announces itself politely. Without
  JavaScript the drawer is still drawn and every sample's facts are listed as
  text.
- **Honestly:** “Drawn samples: real boards vary, and screens are not true to
  colour. Always see real timber in your own light.”

## The homepage, in order

1. **The cabinet front** (above).
2. **The Sample Drawer** on the bog-oak carcass.
3. **Services as a dresser** — the first four services as tall glazed doors
   (photograph in the glass, name, summary, a knob in the stile), an oak
   worktop overhanging the carcass, the rest as base cupboards below. On a
   phone every unit becomes a horizontal door.
4. **“Scribed to walls that were never straight.”** — two workshop
   photographs, a dashed pencil scribe line down the text, and the owner's
   points marked with tiny drawer fronts.
5. **Sample work** — catalogue cards: each photograph in a carcass frame with
   its title in a brass label holder, “Example” on each in the demo.
6. **“From a brief to the last screw”** — the process as a graduated chest of
   five drawers, each deeper than the last, with an oak top.
7. **Where we fit** — areas as drawer labels in brass holders (“CF11 ·
   Pontcanna”).
8. **Closing** on the carcass (“Tell us about the room.”) and the footer as
   the **plinth**, under a recessed toe-kick.

What it shares with no other starter: no left-text/right-photo hero, no
full-bleed photograph, no italic accent in the headline, no map, dial,
drawing set or swatch band; a framed grid of panels as the composition and a
drawn material library as the signature.

## Type

| Use | Face | Fallback (metric-matched, `scripts/measure-fonts.mjs`) |
|---|---|---|
| Headlines, names, numerals | **Brygada 1918** (variable, 500–600) — a 1918 Polish book face revived: crisp wedge serifs, bookish, no flourish | Georgia at `size-adjust: 104.7%` |
| Text and interface | **Albert Sans** (variable, 400–650) — a clean Scandinavian grotesque; letter-spaced capitals for drawer labels | Arial at 103.3% (regular), 97% (bold) |

One display family, one text family, roman only: 23.5 KB and 32 KB (latin).
Brygada is preloaded. The hero's size leaves room on every line so a late
font cannot re-wrap it (`tests/fonts.spec.ts`).

## Colour

| Token | Value | Use |
|---|---|---|
| Plaster | `#ebe8e1` | page — a cool off-white, not cream |
| Panel (chalk paint) | `#f6f4ef` | doors, drawer fronts, cards |
| Oak | `#d9c3a0` | the sample drawer's front, worktops, buttons on dark grounds (ink text 10.18:1) |
| Bog oak (carcass) | `#2a221c` | the carcass, shadow gaps, dark bands; text on it `#ede6d8` (12.58:1) or `#c9bda8` (8.43:1) |
| Baize | `#2f3e36` | the drawer's lining |
| Maple, brass | `#cdb48a`, `#b39058` | the drawer's sides, label holders (drawing colours only) |
| Ink / Muted | `#1e1915` / `#575049` | text — 14.24:1 / 6.48:1 on plaster, 4.63:1 muted on oak |
| Accent (owner's) | Walnut `#5b3a24` (default), Bottle green `#24483b`, Oxblood `#7a2a24`, Ink blue `#263a5c`, Bog oak `#2a221c` | buttons and links — painted-cabinet colours, each ≥ 5.61:1 as text on oak and ≥ 9.61:1 with white text (`src/site/palette.ts`) |

Timber and paint colours in the drawer are drawing colours next to written
names, never text. Focus: a 3 px accent ring (oak on dark grounds).

## The brief

Six steps, each a small drawer front in the progress row — pulled open while
it is the current step, closed and oiled once done (done steps are buttons
back to them):

1. **The piece** — the service, then what it is (the kitchen work; how many
   alcoves and what goes in them; where the wardrobes go and their doors; the
   kind of shelving; which awkward space and what it holds; what the room
   should do; which piece of furniture).
2. **The room** — area and postcode district (“An area and a postcode
   district only — no street address until you decide to go ahead”; a full
   postcode gets a gentle “Keep only CF11”), the state of the room, rough
   sizes if the visitor has them.
3. **Timber & finish** — timbers and materials, finish; the Sample Drawer's
   tray shown when it came from there.
4. **Timing & budget** — where they are with it (idea → ready to go ahead),
   when, a budget band (“It is not a price”), and a note.
5. **Your details** — name, email or phone, how to reply.
6. **Check & send** — a review grouped by step with “Change” links, and “This
   asks for a visit and a quotation — it is not an order.”

The receipt is a job ticket on oak: the reference set in Brygada, the time
received, what happens next. Every rule — validation, the request key,
retries, a paused or changed form, Turnstile — is the engine's form
controller's.

## Photography

Warm workshop light and close joinery: a pull saw across a board end, hands
paring a housing joint, a plane and its shavings, marking out with a pencil
and rule, oil brushed on a board, a rack of chisels; and rooms that show
fitted work — an oak-veneered kitchen wall, a painted alcove unit, a dressing
room, a window seat, a library wall, a larder shelf, a panelled wardrobe.
Seventeen Pexels photographs by eleven photographers (PHOTOS.md). They sit
**inside the cabinetry** — as the door's panel, behind the dresser's glass, in
carcass frames — never as full-bleed backgrounds. The one real place shown is
Cardiff's City Hall, on the Areas page only, never on a project.

## Motion

Drawer fronts and the dresser's doors move a few pixels on hover (a door
swings 5° on its hinge side); a picked-up sample lifts and turns; the drawer's
colours change over 0.6 s; link arrows nudge. Nothing runs on its own or
loops, and all of it stops under `prefers-reduced-motion` (`tests/a11y.spec.ts`).
