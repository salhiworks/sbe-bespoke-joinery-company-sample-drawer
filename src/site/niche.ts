// Tridarn's services and the questions its project brief asks for each — what
// a bespoke joiner needs before replying and arranging a visit (DESIGN.md,
// "The business"): the piece or the room, its state (built-in work is measured
// and fitted once walls are plastered and dry), rough sizes if the customer
// has them (never required: the joiner measures on the visit), the timbers
// and finish they like, how far along they are, when, and a budget band —
// never a price. An area and a postcode DISTRICT only, never a street address
// before the business replies; no access codes, no dates the home is empty,
// no attachments (photos and drawings are asked for in the reply).
// `service-business-engine setup` installs them in a new Supabase project;
// after that the owner changes them in the dashboard (Services, Request form)
// and this file is only used for the development preview and the demo.
// Option ids and question keys are permanent: change a label freely, never
// reuse an id for a different meaning. The `materials` and `finish` option ids
// are the Sample Drawer's ids (src/site/library.ts): keep them in step.
import { defineServiceNiche } from '@profitstudio/service-business-engine';

const options = (...pairs: Array<[string, string]>) => pairs.map(([id, label]) => ({ id, label }));

export const niche = defineServiceNiche({
  id: 'bespoke-joinery',
  label: 'Bespoke Joinery & Cabinetry',
  contact: { mode: 'email_or_phone', preferred: ['email', 'phone'] },
  location: { area: 'required', postcode: 'optional', address: 'hidden' },
  description: 'optional',
  questions: {
    // ---- The piece (one per kind of work) -----------------------------------
    kitchen_scope: {
      kind: 'select',
      label: 'What is the kitchen work?',
      required: true,
      options: options(
        ['whole', 'A whole kitchen — cabinetry, worktops and fitting'],
        ['cabinetry', 'Cabinetry around a layout we already have'],
        ['piece', 'One piece: an island, a larder, a dresser or a tall unit'],
        ['fronts', 'New doors and fronts on cabinets that stay'],
      ),
    },
    alcove_count: {
      kind: 'select',
      label: 'How many alcoves?',
      required: true,
      options: options(['one', 'One alcove'], ['pair', 'A pair, either side of a chimney breast'], ['more', 'More than two, or a whole wall']),
    },
    alcove_parts: {
      kind: 'multiSelect',
      label: 'What should go in them?',
      required: true,
      options: options(
        ['cupboards', 'Cupboards below'],
        ['shelves', 'Open shelves above'],
        ['desk', 'A desk or a workspace'],
        ['media', 'Room for a television, speakers or records'],
        ['seat', 'A seat'],
        ['lights', 'Lights in the shelves (wired by an electrician)'],
      ),
    },
    wardrobe_space: {
      kind: 'select',
      label: 'Where would the wardrobes go?',
      required: true,
      options: options(['wall', 'Along a wall'], ['recess', 'In an alcove or a recess'], ['eaves', 'Under a sloping ceiling'], ['walk-in', 'A walk-in wardrobe or a dressing room']),
    },
    wardrobe_doors: {
      kind: 'select',
      label: 'What kind of doors?',
      options: options(['hinged', 'Hinged doors'], ['sliding', 'Sliding doors'], ['open', 'Open — no doors'], ['unsure', 'Not sure — we would like advice']),
    },
    library_kind: {
      kind: 'select',
      label: 'What kind of shelving?',
      required: true,
      options: options(
        ['wall', 'A wall of shelves'],
        ['ceiling', 'Floor to ceiling, with a ladder'],
        ['around', 'Around a door, a window or a bed'],
        ['study', 'A study or home office with a desk'],
      ),
    },
    library_extras: {
      kind: 'multiSelect',
      label: 'Anything else with the shelves?',
      options: options(
        ['ladder', 'A library ladder and rail'],
        ['cupboards', 'Cupboards below the shelves'],
        ['desk', 'A built-in desk'],
        ['deep', 'Deep shelves for records or large books'],
        ['lights', 'Lit shelves (wired by an electrician)'],
      ),
    },
    space_kind: {
      kind: 'select',
      label: 'Which space?',
      required: true,
      options: options(['understairs', 'Under the stairs'], ['eaves', 'The eaves of a loft room'], ['window', 'A window seat or a bay'], ['corner', 'Another awkward corner']),
    },
    space_storage: {
      kind: 'multiSelect',
      label: 'What should it hold?',
      required: true,
      options: options(
        ['drawers', 'Pull-out drawers'],
        ['cupboards', 'Cupboards with doors'],
        ['shelves', 'Open shelves'],
        ['coats', 'Coats, shoes and boots'],
        ['seat', 'A seat with storage below'],
        ['desk', 'A small desk'],
      ),
    },
    utility_parts: {
      kind: 'multiSelect',
      label: 'What should the room do?',
      required: true,
      options: options(
        ['larder', 'A larder: shelves, drawers and a cool corner'],
        ['laundry', 'House a washing machine and a dryer'],
        ['sink', 'A sink unit'],
        ['boots', 'Coats, boots and a bench'],
        ['tall', 'Tall cupboards for brooms and the vacuum'],
        ['dog', 'A place for the dog'],
      ),
    },
    piece: {
      kind: 'select',
      label: 'What would you like made?',
      required: true,
      options: options(
        ['table', 'A dining or kitchen table'],
        ['sideboard', 'A sideboard, dresser or cabinet'],
        ['desk', 'A desk'],
        ['bookcase', 'A bookcase'],
        ['bed', 'A bed'],
        ['other', 'Something else — tell us in the notes'],
      ),
    },
    // ---- The room -----------------------------------------------------------
    room_state: {
      kind: 'select',
      label: 'What state is the room in?',
      help: 'Built-in pieces are measured and fitted once walls are plastered and dry, so we plan around your other trades.',
      required: true,
      options: options(
        ['as-is', 'Lived in, as it is'],
        ['decorating', 'Being decorated or replastered'],
        ['building', 'Part of building work — an extension, a loft or a renovation'],
        ['plans', 'Not built yet — we are working from plans'],
      ),
    },
    dimensions: {
      kind: 'text',
      label: 'Rough sizes, if you have them',
      help: 'For example “alcoves about 95 cm wide, ceiling about 2.7 m”, or a table for eight. No need to measure: we measure everything on the visit.',
      maxLength: 200,
    },
    // ---- Timber and finish (the Sample Drawer's ids) ------------------------
    materials: {
      kind: 'multiSelect',
      label: 'Timbers and materials you like',
      help: 'Choose any, or none. The Sample Drawer on the home page shows each one.',
      options: options(
        ['oak', 'Oak'],
        ['ash', 'Ash'],
        ['walnut', 'Walnut'],
        ['cherry', 'Cherry'],
        ['maple', 'Maple'],
        ['fir', 'Douglas fir'],
        ['birch-ply', 'Birch plywood'],
        ['painted', 'Painted (tulipwood or MDF)'],
        ['unsure', 'Not sure yet — guide us'],
      ),
    },
    finish: {
      kind: 'multiSelect',
      label: 'Finish',
      options: options(
        ['oiled', 'Oiled — a natural, low sheen'],
        ['lacquered', 'Matt lacquer — closest to the raw timber'],
        ['white-oil', 'White oil — keeps pale timber pale'],
        ['painted', 'Painted — a colour in mind, or chosen with us'],
        ['unsure', 'Not sure yet'],
      ),
    },
    // ---- Timing and budget --------------------------------------------------
    stage: {
      kind: 'select',
      label: 'Where are you with it?',
      required: true,
      options: options(
        ['idea', 'Just an idea — collecting thoughts'],
        ['brief', 'We know roughly what we want'],
        ['drawings', 'We have drawings or a design'],
        ['ready', 'Ready to go ahead once it is quoted'],
      ),
    },
    timing: {
      kind: 'select',
      label: 'When would you like it?',
      help: 'Each piece is made after its drawings are agreed. We tell you our current making time when we reply.',
      required: true,
      options: options(
        ['no-rush', 'No rush — sometime in the next year'],
        ['months', 'In the next three to six months'],
        ['date', 'By a date — building work or a move (say in the notes)'],
        ['soon', 'As soon as it can be made'],
      ),
    },
    budget: {
      kind: 'select',
      label: 'Roughly what budget do you have in mind?',
      help: 'A range helps us suggest the right timber and making. It is not a price: every piece is drawn and quoted for its room.',
      required: true,
      options: options(
        ['under-3k', 'Under £3,000'],
        ['3k-7k', '£3,000 to £7,500'],
        ['7k-15k', '£7,500 to £15,000'],
        ['15k-30k', '£15,000 to £30,000'],
        ['30k-60k', '£30,000 to £60,000'],
        ['over-60k', 'More than £60,000'],
        ['talk', 'I would rather talk it through'],
      ),
    },
  },
  services: [
    {
      slug: 'bespoke-kitchens',
      name: 'Kitchens',
      summary: 'Kitchens drawn for one room — painted, oiled timber or both — made to order and scribed to the walls you have.',
      description:
        'A kitchen made for its room rather than chosen from a range: the cabinets sized to the walls you have, the larder where the cold wall is, drawers where you reach most. It starts with a visit and a measured survey, then drawings and a written quotation; nothing is made until you have agreed both.\n\nWe make the cabinetry and fit it. Worktops in stone, plumbing, gas and electrics are by specialist trades — yours or people we work alongside — and we plan the order of work with them.\n\n- A visit and a measured survey\n- Drawings and a written quotation\n- Cabinets, larders, islands and dressers\n- Painted, oiled or lacquered fronts\n- Fitting and scribing to the walls',
      priceNote: 'Quoted from drawings, after a visit',
      questions: ['kitchen_scope', 'room_state', 'dimensions', 'materials', 'finish', 'stage', 'timing', 'budget'],
    },
    {
      slug: 'alcove-units',
      name: 'Alcove cupboards and shelves',
      summary: 'Cupboards and shelves either side of a chimney breast, made to fit alcoves that are never quite the same.',
      description:
        'The two alcoves beside a chimney breast are rarely the same width, and their walls are rarely straight. Alcove units are drawn for both and scribed to the plaster so they look as if they were always there: cupboards below, shelves above, and room for the things a living room really holds.\n\n- Both alcoves measured and drawn together\n- Cupboards, shelves, desks and seats\n- Room for a television, speakers or records\n- Painted or in natural timber\n- Scribed to uneven walls and skirting',
      priceNote: 'Quoted after a visit',
      questions: ['alcove_count', 'alcove_parts', 'room_state', 'dimensions', 'materials', 'finish', 'stage', 'timing', 'budget'],
    },
    {
      slug: 'wardrobes-and-dressing-rooms',
      name: 'Wardrobes and dressing rooms',
      summary: 'Fitted wardrobes for walls, recesses and sloping ceilings, and dressing rooms planned around what you keep.',
      description:
        'A fitted wardrobe uses the whole wall, up to the ceiling and into the corners a freestanding one leaves empty. Inside, it is planned around what you own: long and short hanging, shelves, drawers, shoes. Under a sloping ceiling the doors follow the slope.\n\n- Fitted wardrobes, floor to ceiling\n- Recesses and sloping ceilings\n- Walk-in wardrobes and dressing rooms\n- Interiors planned around your clothes\n- Hinged, sliding or open',
      priceNote: 'Quoted after a visit',
      questions: ['wardrobe_space', 'wardrobe_doors', 'room_state', 'dimensions', 'materials', 'finish', 'stage', 'timing', 'budget'],
    },
    {
      slug: 'libraries-and-studies',
      name: 'Libraries, shelving and studies',
      summary: 'Walls of shelves, floor-to-ceiling libraries with a ladder, and studies with a desk built in.',
      description:
        'Shelving that carries its load without bowing — the span, the depth and the timber chosen for the books — framed into the room around doors, windows and beds. A floor-to-ceiling library can have a ladder on a rail; a study can have its desk, cupboards and cable routes built in.\n\n- Shelves sized and spaced for what they hold\n- Floor-to-ceiling libraries and ladders\n- Studies with built-in desks\n- Shelving around doors and windows\n- Cupboards below, lit shelves on request',
      priceNote: 'Quoted after a visit',
      questions: ['library_kind', 'library_extras', 'room_state', 'dimensions', 'materials', 'finish', 'stage', 'timing', 'budget'],
    },
    {
      slug: 'window-seats-and-understairs',
      name: 'Window seats, eaves and under-stairs',
      summary: 'The awkward spaces — under the stairs, in the eaves, in a bay — turned into drawers, cupboards and seats.',
      description:
        'The space under a staircase, the low corners of a loft room and the bay of a window are where bespoke work earns its keep: no standard unit fits them. Pull-out drawers follow the stair line, eaves cupboards follow the slope, and a window seat lifts or pulls out to store what you need.\n\n- Under-stairs drawers and cupboards\n- Eaves storage in loft rooms\n- Window seats and bay seats\n- Coat and shoe storage in halls',
      priceNote: 'Quoted after a visit',
      questions: ['space_kind', 'space_storage', 'room_state', 'dimensions', 'materials', 'finish', 'stage', 'timing', 'budget'],
    },
    {
      slug: 'larders-and-utility',
      name: 'Larders, utility and boot rooms',
      summary: 'Hard-working rooms made to last: larders, laundry cupboards and boot rooms with a bench.',
      description:
        'The rooms that work hardest deserve the same care as the kitchen: a larder with shelves at the right heights, a utility room that houses the washing machine and dryer behind doors, a boot room with a bench and somewhere for wet coats.\n\n- Walk-in and cupboard larders\n- Laundry and utility cabinetry\n- Boot rooms, benches and hooks\n- Tall cupboards for cleaning things\n- Finishes chosen for hard wear',
      priceNote: 'Quoted after a visit',
      questions: ['utility_parts', 'room_state', 'dimensions', 'materials', 'finish', 'stage', 'timing', 'budget'],
    },
    {
      slug: 'freestanding-furniture',
      name: 'Freestanding furniture',
      summary: 'Tables, dressers, desks and bookcases made to order, sized for your room and the people who use them.',
      description:
        'Furniture made for one place and one household: a table sized to the room and the number of chairs, a dresser for the wall it will stand against, a desk at the height you sit. Each piece is drawn first and made in solid timber or with a veneered top where that is the better choice.\n\n- Dining and kitchen tables\n- Sideboards, dressers and cabinets\n- Desks and bookcases\n- Beds\n- Drawn first, then made',
      priceNote: 'Quoted from a drawing',
      questions: ['piece', 'dimensions', 'materials', 'finish', 'stage', 'timing', 'budget'],
    },
  ],
});

export default niche;
