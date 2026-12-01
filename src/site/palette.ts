// Tridarn's colours.
//  - ACCENTS are painted-cabinet colours for buttons and links on plaster
//    (#ebe8e1), on the chalk-painted panels (#f6f4ef) and on the oak drawer
//    front (#d9c3a0). Every one keeps white text readable on it and stays
//    readable as text on all three (WCAG AA, 4.5:1 or more; measured ratios
//    beside each: as text on plaster / on panel / on oak / white text on it).
//    The owner picks one in the dashboard and cannot pick anything else.
//    Walnut is the default (Batch 03 review, 2026-11-29): Bottle green, the
//    first default, was nearly the same green as another starter's button.
//  - On the bog-oak carcass bands and the baize-lined Sample Drawer, buttons
//    are oak (#d9c3a0) with ink text (10.18:1) whatever the accent, so no
//    accent ever has to stand on a dark ground.
//  - The timber and paint colours of the Sample Drawer are drawing colours
//    (SVG fills next to written names), never text, so they are not the owner's.

export const ACCENTS = [
  { value: '#5b3a24', label: 'Walnut' }, // 8.27 / 9.21 / 5.91 / 10.12
  { value: '#24483b', label: 'Bottle green' }, // 8.31 / 9.25 / 5.94 / 10.17
  { value: '#7a2a24', label: 'Oxblood' }, // 7.86 / 8.75 / 5.61 / 9.61
  { value: '#263a5c', label: 'Ink blue' }, // 9.32 / 10.37 / 6.66 / 11.40
  { value: '#2a221c', label: 'Bog oak' }, // 12.77 / 14.21 / 9.12 / 15.62
] as const;

export const DEFAULT_ACCENT = ACCENTS[0].value;

/** A darker shade of an approved accent for hover and pressed states. */
export function accentHover(value: string): string {
  const n = parseInt(value.slice(1), 16);
  const ch = (shift: number) => Math.round(((n >> shift) & 255) * 0.78);
  return `#${[16, 8, 0].map((s) => ch(s).toString(16).padStart(2, '0')).join('')}`;
}
