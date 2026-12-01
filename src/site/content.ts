// The words, photos and choices the owner edits in the dashboard
// (/admin/ → Website). Every field has a default, so the website is complete
// before anything is edited — and every default is true of any bespoke joiner:
// no business name, no town, no certification, award or claim (the demo's
// Tridarn-and-Cardiff words are in demo.ts). Bounded on purpose: the owner
// changes content, never the layout. Field ids are permanent — rename a label,
// never an id. See CUSTOMIZE.md for what each section controls.
import { defineSiteContent } from '@profitstudio/service-business-engine';
import { ACCENTS, DEFAULT_ACCENT } from './palette';

const sampleNote = (id: string, label: string, text: string) => ({
  id: `samples.${id}`,
  type: 'longText' as const,
  label,
  default: text,
  maxLength: 240,
  help: 'Your own line on this sample’s card. Leave it empty to take the sample out of the drawer (e.g. if you never work in this timber).',
});

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your logo and the accent colour of buttons and links. The business name, phone and email are in Settings.',
      fields: [
        { id: 'brand.logo', type: 'image', label: 'Logo', default: null, aspect: 'wide, transparent background', help: 'Optional. A wide PNG or WebP on a transparent background, at least 400 px wide. Without one, the business name is set as the wordmark beside the three-tier mark.' },
        { id: 'brand.accent', type: 'color', label: 'Accent colour', default: DEFAULT_ACCENT, options: [...ACCENTS], help: 'Buttons and links — painted-cabinet colours. Every choice keeps text readable.' },
        { id: 'brand.descriptor', type: 'text', label: 'What you do, in a few words', default: 'Joinery & cabinetry', maxLength: 40, required: true, help: 'Shown beside your name in the header.' },
      ],
    },
    {
      id: 'home',
      label: 'Home page — the cabinet front',
      description: 'The top of the home page is drawn as a cabinet: a tall door (your photo), a panel with your headline, three drawer fronts and the sample drawer.',
      fields: [
        { id: 'home.eyebrow', type: 'text', label: 'Line above the headline', default: 'Bespoke joinery & cabinetry', maxLength: 60, help: 'For example what you make and where.' },
        { id: 'home.headline', type: 'text', label: 'Headline', default: 'Made for the room you have.', maxLength: 70, required: true },
        { id: 'home.intro', type: 'longText', label: 'Introduction', default: 'Kitchens, alcove cupboards, wardrobes, libraries and furniture — drawn for one room, made to order and scribed to walls that were never quite straight.', maxLength: 300 },
        { id: 'home.heroImage', type: 'image', label: 'The door’s photo', default: null, aspect: '4:5, portrait', help: 'Portrait, at least 1200 px wide: your bench, your hands at work or a piece you made. Without one, the bundled demonstration photograph is shown.' },
        { id: 'home.primaryCta', type: 'text', label: 'Main button', default: 'Start a brief', maxLength: 30, required: true, help: 'Opens the request form.' },
        {
          id: 'home.drawers',
          type: 'list',
          label: 'The three drawer fronts',
          itemLabel: 'Drawer',
          maxItems: 3,
          fields: [
            { id: 'title', type: 'text', label: 'Label', default: '', maxLength: 30, required: true },
            { id: 'note', type: 'text', label: 'Small line', default: '', maxLength: 60 },
            { id: 'link', type: 'link', label: 'Goes to', default: '/services/', allow: ['path', 'anchor'] },
          ],
          default: [
            { title: 'Kitchens', note: 'Cabinetry, larders, islands, dressers', link: '/services/bespoke-kitchens/' },
            { title: 'Built-in storage', note: 'Alcoves, wardrobes, libraries, under-stairs', link: '/services/' },
            { title: 'Furniture', note: 'Tables, sideboards, desks, beds', link: '/services/freestanding-furniture/' },
          ],
        },
      ],
    },
    {
      id: 'samples',
      label: 'The Sample Drawer',
      description: 'The drawer of drawn timber samples on the home page. The drawings, finishes and general timber facts are code (src/site/library.ts); the words here are yours.',
      fields: [
        { id: 'samples.show', type: 'toggle', label: 'Show the Sample Drawer', default: true },
        { id: 'samples.title', type: 'text', label: 'Title', default: 'The sample drawer', maxLength: 60 },
        { id: 'samples.intro', type: 'longText', label: 'Introduction', default: 'Eight timbers and materials, drawn from their grain. Pick one up, try a finish, see how it changes after a few years in daylight — then put up to three in your tray and start a brief with them.', maxLength: 300 },
        { id: 'samples.disclaimer', type: 'text', label: 'Small print under the drawer', default: 'Drawn samples: real boards vary, and screens are not true to colour. Always see real timber in your own light.', maxLength: 140 },
        sampleNote('oak', 'Oak: your note', 'A safe first choice for almost any room — and the one timber here that takes every finish, paint included.'),
        sampleNote('ash', 'Ash: your note', 'Ask what ash is available when you send your brief; supply changes from season to season.'),
        sampleNote('walnut', 'Walnut: your note', 'Often used where it is seen and touched most — a desk top, a pair of doors, the handles — beside a paler timber.'),
        sampleNote('cherry', 'Cherry: your note', 'Choose it for how it will look in five years, not on the day it is fitted.'),
        sampleNote('maple', 'Maple: your note', 'Lovely inside drawers and cupboards, where its pale face makes things easy to find.'),
        sampleNote('fir', 'Douglas fir: your note', 'A softer, warmer look at a gentler cost; best where it will not be knocked about.'),
        sampleNote('birch-ply', 'Birch plywood: your note', 'Often paired with painted fronts, or faced in a timber veneer with its striped edge left on show.'),
        sampleNote('painted', 'Painted: your note', 'Bring a colour you love, or choose one from real paint samples in your own light.'),
      ],
    },
    {
      id: 'homeSections',
      label: 'Home page — sections',
      fields: [
        { id: 'home.servicesTitle', type: 'text', label: 'Services: title', default: 'What we draw, make and fit', maxLength: 60 },
        { id: 'home.servicesIntro', type: 'longText', label: 'Services: introduction', default: 'From a single alcove to a whole kitchen — every piece drawn for its room before anything is cut.', maxLength: 300 },
        { id: 'home.craftTitle', type: 'text', label: 'Craft: title', default: 'Scribed to walls that were never straight.', maxLength: 80 },
        {
          id: 'home.craftBody',
          type: 'longText',
          label: 'Craft: text',
          default:
            'Older houses are not square. Floors fall away, plaster wanders, alcoves either side of the same chimney differ by a few centimetres. Bespoke joinery takes that in: every piece is measured in its room, drawn, and then scribed — its edges cut to follow the wall exactly — so it looks as if it was always there.\n\nWhat you see at the end is an even shadow gap around every door and drawer, and nothing filled with sealant to hide a mismatch.',
          maxLength: 900,
        },
        {
          id: 'home.craftPoints',
          type: 'list',
          label: 'Craft: points',
          itemLabel: 'Point',
          maxItems: 5,
          fields: [{ id: 'text', type: 'text', label: 'Point', default: '', maxLength: 120, required: true }],
          default: [
            { text: 'Measured in the room, never from a brochure' },
            { text: 'Drawn and agreed before any timber is cut' },
            { text: 'Scribed to the walls, floors and ceilings you have' },
            { text: 'An even gap around every door and drawer' },
          ],
        },
        { id: 'home.workTitle', type: 'text', label: 'Projects: title', default: 'Sample work', maxLength: 60 },
        { id: 'home.workIntro', type: 'longText', label: 'Projects: introduction', default: 'Kitchens, alcoves, wardrobes, shelving and furniture — the kind of work we draw, make and fit.', maxLength: 300 },
        { id: 'process.title', type: 'text', label: 'How it works: title', default: 'From a brief to the last screw', maxLength: 60 },
        {
          id: 'process.steps',
          type: 'list',
          label: 'How it works: steps',
          itemLabel: 'Step',
          maxItems: 5,
          fields: [
            { id: 'title', type: 'text', label: 'Step', default: '', maxLength: 60, required: true },
            { id: 'body', type: 'longText', label: 'Explanation', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'Your brief', body: 'The room, the piece, the timber you like, roughly when and roughly what budget. A few minutes, and it commits you to nothing.' },
            { title: 'A visit and a measure', body: 'We see the room, measure every wall and talk through how you will use it.' },
            { title: 'Drawings and a quotation', body: 'Scaled drawings and a written, itemised quotation to read in your own time. Changes are drawn again.' },
            { title: 'Made in the workshop', body: 'Nothing is cut until you have agreed the drawings and the price. Then the piece is made, finished and checked.' },
            { title: 'Fitted and scribed', body: 'Fitted to the walls you have, scribed where they wander, and the room left clean.' },
          ],
        },
        { id: 'home.closingTitle', type: 'text', label: 'Closing: title', default: 'Tell us about the room.', maxLength: 60 },
        { id: 'home.closingBody', type: 'longText', label: 'Closing: text', default: 'A brief is not an order. It starts the conversation; nothing is made until you have agreed the drawings and the quotation.', maxLength: 300 },
      ],
    },
    {
      id: 'about',
      label: 'About page',
      fields: [
        { id: 'about.title', type: 'text', label: 'Title', default: 'Joiners who draw before they cut.', maxLength: 80, required: true },
        { id: 'about.intro', type: 'longText', label: 'Introduction', default: 'We design, make and fit bespoke joinery: kitchens, built-in storage and freestanding furniture, each drawn for one room.', maxLength: 400 },
        {
          id: 'about.body',
          type: 'longText',
          label: 'Text',
          default:
            'Most of a piece is decided before any timber is cut: the visit, the measured survey, the drawings that show how it sits in the room and how it opens. We take the time those need, and you see and agree them before anything is made.\n\nThen the work moves to the bench — joints cut, panels fitted, every surface finished — and back to your room, where it is fitted and scribed to the walls you have.',
          maxLength: 2000,
        },
        { id: 'about.image', type: 'image', label: 'Photo', default: null, aspect: '3:2', help: 'Without one, the bundled demonstration photograph is shown.' },
        {
          id: 'about.principles',
          type: 'list',
          label: 'How we work',
          itemLabel: 'Principle',
          maxItems: 4,
          fields: [
            { id: 'title', type: 'text', label: 'Title', default: '', maxLength: 50, required: true },
            { id: 'body', type: 'longText', label: 'Text', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'Drawn for one room', body: 'Nothing comes from a range: every piece is measured, drawn and agreed for the room it will stand in.' },
            { title: 'Timber chosen with you', body: 'See real samples in your own light; we say plainly where one timber or finish suits better than another.' },
            { title: 'Quoted in writing', body: 'A written quotation from the drawings — what is made, in what, and how it is finished and fitted.' },
          ],
        },
      ],
    },
    {
      id: 'areas',
      label: 'Service areas page',
      description: 'The list of areas itself is in Settings → Service areas.',
      fields: [
        { id: 'areas.title', type: 'text', label: 'Title', default: 'Where we fit', maxLength: 60, required: true },
        { id: 'areas.intro', type: 'longText', label: 'Introduction', default: 'These are the areas where most of our work is fitted. Somewhere not listed? Send your brief anyway — we will tell you straight away whether we can help.', maxLength: 400 },
        { id: 'areas.image', type: 'image', label: 'Photo', default: null, aspect: '16:9', help: 'Without one, the bundled demonstration photograph is shown.' },
      ],
    },
    {
      id: 'contact',
      label: 'Contact page',
      description: 'Your phone number, email and address are in Settings → Business details.',
      fields: [
        { id: 'contact.intro', type: 'longText', label: 'Introduction', default: 'The quickest way to a visit and a quotation is the brief. For anything else — a question about timber, a date that has moved — call or email.', maxLength: 300 },
        { id: 'contact.hours', type: 'text', label: 'When you answer', default: '', maxLength: 80, help: 'Optional, e.g. “Monday to Friday, 8 am to 5 pm”. Leave empty to hide it.' },
      ],
    },
    {
      id: 'faq',
      label: 'Questions and answers',
      fields: [
        { id: 'faq.title', type: 'text', label: 'Title', default: 'Questions', maxLength: 60 },
        {
          id: 'faq.items',
          type: 'list',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 8,
          fields: [
            { id: 'question', type: 'text', label: 'Question', default: '', maxLength: 120, required: true },
            { id: 'answer', type: 'longText', label: 'Answer', default: '', maxLength: 600 },
          ],
          default: [
            { question: 'Is sending a brief the same as ordering?', answer: 'No. The form asks for a visit and a quotation. Nothing is made, and nothing is booked, until you have agreed the drawings and the written quotation.' },
            { question: 'Why are there no prices on the website?', answer: 'Because every piece is drawn for its room: two alcove units can differ in size, timber, finish and fitting. The budget range in the brief helps us suggest what fits it; the quotation comes from the drawings.' },
            { question: 'Do we need exact measurements?', answer: 'No. Rough sizes help if you have them, but we measure everything ourselves on the visit — walls, floors, ceilings and how far they are out.' },
            { question: 'How long does a bespoke piece take?', answer: 'It depends on the piece and on the workshop’s diary. We tell you our current making time when we reply, and the quotation gives a date to plan around.' },
            { question: 'Can you work around our builder or decorator?', answer: 'Yes. Built-in pieces are fitted once walls are plastered and dry, and usually before the final coat of paint; we plan the order of work with your other trades.' },
            { question: 'Where does your timber come from?', answer: 'Ask us: we will tell you where the boards for your piece come from, and whether they are certified.' },
            { question: 'Can we see real samples?', answer: 'Please do. Screens cannot show timber or paint truly; real samples, seen in your own light, are the only honest way to choose.' },
          ],
        },
      ],
    },
    {
      id: 'privacy',
      label: 'Privacy page',
      description: 'Check this text against how you actually handle requests before you publish.',
      fields: [
        {
          id: 'privacy.body',
          type: 'longText',
          label: 'Text',
          maxLength: 5000,
          default:
            'When you send a brief through this website, we receive what you enter: your name, your email address and/or phone number, your area (and the postcode district, if you give it), your answers about the piece and the room, and any notes. We use them only to reply to you, to arrange a visit and to prepare a quotation.\n\nWe do not ask for your full address, access or alarm codes, when your home will be empty, or bank details — please do not put them in the notes. If you have photos or drawings of the room, we will ask for them when we reply.\n\nYour brief is stored in this website’s own database, which only the owners of the business can open after signing in. It is never sold or used for advertising.\n\nThis website does not use advertising or tracking cookies, and the form does not save what you type in your browser. The Sample Drawer keeps your tray in the page’s address only.\n\nWe keep briefs for as long as we need them to reply, to quote and to keep basic business records, then delete them. To see, correct or delete what we hold about you, contact us using the details on the Contact page.',
        },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [
        { id: 'footer.note', type: 'text', label: 'Short line', default: 'Bespoke joinery, drawn for one room and made to fit it.', maxLength: 80 },
        { id: 'footer.legal', type: 'text', label: 'Legal line', default: '', maxLength: 160, help: 'Optional, e.g. your company name and registration number. Leave empty to hide it.' },
        { id: 'footer.instagram', type: 'link', label: 'Instagram address', default: '', allow: ['https'], help: 'Optional: https://www.instagram.com/…' },
        { id: 'footer.ownerLink', type: 'toggle', label: 'Show “Owner sign-in” in the footer', default: true },
      ],
    },
    {
      id: 'seo',
      label: 'Search engines',
      fields: [
        { id: 'seo.description', type: 'longText', label: 'Home page description', default: 'Bespoke kitchens, alcove cupboards, fitted wardrobes, libraries, window seats, larders and freestanding furniture — drawn for one room, made to order and fitted.', maxLength: 300, help: 'What search results show under your name: one or two plain sentences.' },
      ],
    },
  ],
});

export default siteContent;
