// The Sample Drawer's model: eight materials, four finishes, six paint colours,
// how each looks new and after some years in daylight, and the drawn grain of
// each sample. Plain data and arithmetic with a seeded random generator — no
// Math.random, no Date — so the page written at build time and the browser
// draw exactly the same SVG (hydration). The material and finish ids are the
// option ids of the `materials` and `finish` questions in src/site/niche.ts.
//
// Honesty: the facts below are general, widely published characteristics of
// each timber (how it looks, how it changes in light, how it is looked after).
// Colours are drawn, not measured; real boards vary. Cost is RELATIVE to the
// other samples only and never a price.

export type MaterialId = 'oak' | 'ash' | 'walnut' | 'cherry' | 'maple' | 'fir' | 'birch-ply' | 'painted';
export type FinishId = 'oiled' | 'lacquered' | 'white-oil' | 'painted';
export type PaintId = 'chalk' | 'stone' | 'sage' | 'green' | 'ink' | 'oxblood';
type Grain = 'cathedral' | 'straight' | 'banded' | 'ply' | 'flat';

export interface Material {
  id: MaterialId;
  name: string;
  /** The longer name on the sample's card. */
  full: string;
  grain: Grain;
  /** Open-grained timber shows its grain through paint as a texture. */
  open: boolean;
  /** Raw, new colours: the board, its paler earlywood and its darker latewood lines. */
  ground: string;
  early: string;
  late: string;
  /** Small dark flecks (cherry's gum flecks), if any. */
  fleck?: string;
  /** Where its colour goes in daylight, and how far (0–1) in "some years". */
  aged: string;
  ageBy: number;
  finishes: FinishId[];
  /** Relative to the other samples here: 1 lower, 2 middle, 3 higher. Never a price. */
  cost: 1 | 2 | 3;
  character: string;
  daylight: string;
  suits: string;
  care: string;
  seed: number;
}

export const MATERIALS: Material[] = [
  {
    id: 'oak',
    name: 'Oak',
    full: 'European oak',
    grain: 'cathedral',
    open: true,
    ground: '#d4ae7d',
    early: '#c99c66',
    late: '#9d7044',
    aged: '#b9813f',
    ageBy: 0.22,
    finishes: ['oiled', 'lacquered', 'white-oil', 'painted'],
    cost: 2,
    character: 'Open, pronounced grain: arches on a crown-cut board, straight lines and silvery flecks on a quarter-sawn one.',
    daylight: 'Changes little: it warms slowly towards honey over the years, a little more where it is oiled.',
    suits: 'Doors, worktops, tables, shelves and frames — hard-wearing and easy to repair.',
    care: 'Wipe, don’t soak. An oiled top can be cleaned back and re-oiled where it wears.',
    seed: 11,
  },
  {
    id: 'ash',
    name: 'Ash',
    full: 'European ash',
    grain: 'cathedral',
    open: true,
    ground: '#e8d6b0',
    early: '#dcc596',
    late: '#a5865a',
    aged: '#d6b678',
    ageBy: 0.26,
    finishes: ['oiled', 'lacquered', 'white-oil', 'painted'],
    cost: 2,
    character: 'Pale, with strong, straight grain and an open texture that still shows through paint.',
    daylight: 'Yellows gently towards straw.',
    suits: 'Doors, frames and furniture that should look light; it bends well for curved parts.',
    care: 'Hard like oak, and refinishes as well. Ash dieback has made good British ash scarcer — we say what is available.',
    seed: 23,
  },
  {
    id: 'walnut',
    name: 'Walnut',
    full: 'American black walnut',
    grain: 'straight',
    open: false,
    ground: '#5f4332',
    early: '#735240',
    late: '#3b281d',
    aged: '#8b6446',
    ageBy: 0.46,
    finishes: ['oiled', 'lacquered'],
    cost: 3,
    character: 'Deep chocolate and grey-brown with lively figure; the pale sapwood is usually left out.',
    daylight: 'Lightens and warms a little towards golden brown — the opposite of most timbers.',
    suits: 'Furniture, desks, panelled doors, handles and details beside a paler timber.',
    care: 'Oil or lacquer. Everyday marks show less on its dark face.',
    seed: 37,
  },
  {
    id: 'cherry',
    name: 'Cherry',
    full: 'American cherry',
    grain: 'cathedral',
    open: false,
    ground: '#d09a76',
    early: '#c68a63',
    late: '#a96a45',
    fleck: '#4d2c1c',
    aged: '#8a4528',
    ageBy: 0.58,
    finishes: ['oiled', 'lacquered'],
    cost: 3,
    character: 'Fine, even grain, pinkish brown when cut, with small dark flecks.',
    daylight: 'Darkens markedly to a deep red-brown, fastest in the first months.',
    suits: 'Furniture, warm-looking kitchens and fine, detailed work.',
    care: 'Oil or lacquer. In its first months, keep things off it in strong light so it darkens evenly.',
    seed: 41,
  },
  {
    id: 'maple',
    name: 'Maple',
    full: 'Hard maple',
    grain: 'straight',
    open: false,
    ground: '#efe4ca',
    early: '#e7d9b9',
    late: '#d2bd96',
    aged: '#e1c38b',
    ageBy: 0.42,
    finishes: ['oiled', 'lacquered', 'white-oil'],
    cost: 2,
    character: 'Very pale and close-grained, almost without figure.',
    daylight: 'Turns a soft, creamy yellow.',
    suits: 'Drawers and cupboard interiors, worktops and modern pieces.',
    care: 'Hard and dense, but marks show on its pale face, so a matt lacquer is common.',
    seed: 53,
  },
  {
    id: 'fir',
    name: 'Douglas fir',
    full: 'Douglas fir',
    grain: 'banded',
    open: false,
    ground: '#ecca9f',
    early: '#e4bd8f',
    late: '#b8744a',
    aged: '#c8864f',
    ageBy: 0.4,
    finishes: ['oiled', 'lacquered', 'white-oil'],
    cost: 1,
    character: 'Straight, striped grain — pale bands between orange-brown lines — and softer than the hardwoods.',
    daylight: 'Deepens to a warm orange.',
    suits: 'Shelving, simple doors and panelling, and a Scandinavian look.',
    care: 'Dents more easily than oak; a hard-wax oil helps it wear well.',
    seed: 67,
  },
  {
    id: 'birch-ply',
    name: 'Birch plywood',
    full: 'Birch plywood',
    grain: 'ply',
    open: false,
    ground: '#eddfc0',
    early: '#e4d2ad',
    late: '#cfb88d',
    aged: '#ddc28c',
    ageBy: 0.3,
    finishes: ['oiled', 'lacquered', 'white-oil', 'painted'],
    cost: 1,
    character: 'Thin layers of birch glued crossways: a pale face, and a striped edge that is often left on show.',
    daylight: 'Yellows a little.',
    suits: 'Carcasses, drawer boxes and shelves, and contemporary doors with the edge exposed.',
    care: 'Stable — it barely moves with the seasons. Lacquer keeps the edges clean.',
    seed: 71,
  },
  {
    id: 'painted',
    name: 'Painted',
    full: 'Painted tulipwood or MDF',
    grain: 'flat',
    open: false,
    ground: '#e9e4d8',
    early: '#e9e4d8',
    late: '#e9e4d8',
    aged: '#e9e4d8',
    ageBy: 0,
    finishes: ['painted'],
    cost: 1,
    character: 'A smooth, even surface in any colour: tulipwood for solid frames and mouldings, MDF for flat panels — both stay true under paint.',
    daylight: 'Holds its colour; paint can be touched up, or changed years later.',
    suits: 'Shaker-style kitchens, alcove cupboards, wardrobes — anything in a colour.',
    care: 'Wipe clean. A chip can be touched in, and a room repainted.',
    seed: 83,
  },
];

export const FINISHES: Array<{ id: FinishId; name: string; past: string; note: string }> = [
  { id: 'oiled', name: 'Oiled', past: 'oiled', note: 'Hard-wax oil soaks in and leaves a low sheen. It deepens the colour a little, and a worn patch can be cleaned and re-oiled without starting again.' },
  { id: 'lacquered', name: 'Matt lacquer', past: 'lacquered', note: 'A clear matt lacquer keeps timber close to its raw colour and makes a tougher skin; a repair means sanding and re-coating the panel.' },
  { id: 'white-oil', name: 'White oil', past: 'white-oiled', note: 'An oil with a little white pigment that keeps pale timber pale and slows its yellowing.' },
  { id: 'painted', name: 'Painted', past: 'painted', note: 'Paint over timber or MDF. On open-grained oak and ash the grain still shows through as a texture; on tulipwood, MDF and plywood it lies smooth.' },
];

export const PAINTS: Array<{ id: PaintId; name: string; value: string }> = [
  { id: 'chalk', name: 'Chalk', value: '#e9e4d8' },
  { id: 'stone', name: 'Stone', value: '#cbc1ae' },
  { id: 'sage', name: 'Sage', value: '#98a58c' },
  { id: 'green', name: 'Bottle green', value: '#2e4a3e' },
  { id: 'ink', name: 'Ink blue', value: '#2b3a52' },
  { id: 'oxblood', name: 'Oxblood', value: '#6b2c26' },
];

export const COST_LABEL = { 1: 'Among the less costly here', 2: 'In the middle', 3: 'Among the more costly here' } as const;

export const materialById = (id: string) => MATERIALS.find((m) => m.id === id) ?? null;
export const finishById = (id: string) => FINISHES.find((f) => f.id === id) ?? null;
export const paintById = (id: string) => PAINTS.find((p) => p.id === id) ?? null;

// ---- Colour -----------------------------------------------------------------

const rgb = (hex: string): [number, number, number] => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const hex = (c: [number, number, number]) => '#' + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
/** a → b by t (0–1), in sRGB: enough for drawn samples. */
export const mix = (a: string, b: string, t: number): string => {
  const x = rgb(a);
  const y = rgb(b);
  return hex([0, 1, 2].map((i) => x[i]! + (y[i]! - x[i]!) * t) as [number, number, number]);
};
const grey = (c: string, t: number): string => {
  const [r, g, b] = rgb(c);
  const l = 0.3 * r + 0.59 * g + 0.11 * b;
  return hex([r + (l - r) * t, g + (l - g) * t, b + (l - b) * t]);
};

export interface SampleLook {
  ground: string;
  early: string;
  late: string;
  edge: string;
  fleck: string;
  /** How visible the grain lines are (0 under smooth paint). */
  grain: number;
}

/**
 * The colours of one sample: a material, a finish, a paint (for "painted") and
 * whether it is shown new or after some years in daylight.
 */
export function lookOf(m: Material, finish: FinishId, paint: PaintId, aged: boolean): SampleLook {
  const paintValue = paintById(paint)?.value ?? PAINTS[0]!.value;
  if (finish === 'painted' || m.grain === 'flat') {
    const ground = paintValue;
    const dark = mix(paintValue, '#000000', 0.16);
    return { ground, early: ground, late: dark, edge: mix(paintValue, '#000000', 0.22), fleck: dark, grain: m.open ? 0.5 : 0 };
  }
  // Timber changes under its finish: white oil slows it.
  const age = aged ? m.ageBy * (finish === 'white-oil' ? 0.45 : 1) : 0;
  const finishOf = (c: string) => {
    const a = mix(c, m.aged, age);
    if (finish === 'oiled') return mix(mix(a, '#c0853a', 0.16), '#2a1708', 0.07);
    if (finish === 'white-oil') return grey(mix(a, '#f4f0e8', 0.36), 0.2);
    return mix(a, '#ffffff', 0.04);
  };
  const ground = finishOf(m.ground);
  return { ground, early: finishOf(m.early), late: finishOf(m.late), edge: mix(ground, '#000000', m.grain === 'ply' ? 0.05 : 0.2), fleck: finishOf(m.fleck ?? m.late), grain: 1 };
}

// ---- Grain --------------------------------------------------------------------

/** The face of every sample is drawn in this box; the edge below it. */
export const FACE = { w: 240, h: 150 } as const;

/** A small, seeded generator (mulberry32): the same numbers at build time and in the browser. */
function random(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n: number) => Math.round(n * 10) / 10;
const line = (pts: Array<[number, number]>) => 'M' + pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L');

export interface GrainStroke {
  d: string;
  /** 'late' (dark lines) or 'early' (soft bands). */
  tone: 'late' | 'early';
  width: number;
  opacity: number;
}
export interface GrainDrawing {
  strokes: GrainStroke[];
  flecks: Array<{ x: number; y: number; rx: number; ry: number }>;
}

const STEP = 12;

/** A gently wavy line across the face at height y. */
function wavy(rand: () => number, y: number, amp: number, freq: number): Array<[number, number]> {
  const phase = rand() * Math.PI * 2;
  const amp2 = amp * (0.4 + rand() * 0.6);
  const pts: Array<[number, number]> = [];
  for (let x = -6; x <= FACE.w + 6; x += STEP) pts.push([x, y + Math.sin(x * freq + phase) * amp2 + Math.sin(x * freq * 2.7 + phase * 1.7) * amp2 * 0.35]);
  return pts;
}

/** The drawn grain of a material's face: deterministic for its seed. */
export function grainOf(m: Material): GrainDrawing {
  const rand = random(m.seed);
  const strokes: GrainStroke[] = [];
  const flecks: GrainDrawing['flecks'] = [];
  const H = FACE.h;
  const W = FACE.w;
  if (m.grain === 'flat') return { strokes, flecks };

  if (m.grain === 'cathedral' || m.grain === 'ply') {
    const soft = m.grain === 'ply';
    // Straight grain across the whole face…
    for (let y = 2; y < H; y += (soft ? 9 : 5) + rand() * (soft ? 8 : 6)) {
      strokes.push({ d: line(wavy(rand, y, soft ? 2.2 : 1.4, 0.018)), tone: rand() > 0.55 ? 'late' : 'early', width: r1(0.5 + rand() * (soft ? 1.1 : 1.3)), opacity: r1(soft ? 0.35 + rand() * 0.25 : 0.4 + rand() * 0.35) });
    }
    // …and the nested arches of a crown-cut board, opening towards the right.
    // One shared, slow distortion makes the rings flow together; each ring
    // gets its own spacing, point and lean, as growth rings do.
    const cx = W * (0.3 + rand() * 0.18);
    const cy = H * (0.42 + rand() * 0.16);
    const rings = soft ? 7 : 12;
    const p1 = rand() * 6;
    const p2 = rand() * 6;
    const flow = (x: number, y: number) => Math.sin(x * 0.021 + p1) * 3.2 + Math.sin(x * 0.047 + y * 0.03 + p2) * 1.4;
    let apex = cx;
    let half = soft ? 9 : 4;
    for (let k = 0; k < rings; k++) {
      apex -= (soft ? 10 : 5.5) + rand() * (soft ? 7 : 6.5);
      half += (soft ? 7 : 4.2) + rand() * (soft ? 4 : 4.4);
      const reach = (soft ? 150 : 105) + rand() * 40;
      const point = 1.55 + rand() * 0.6;
      const lean = (rand() - 0.5) * 0.24;
      const pts: Array<[number, number]> = [];
      for (let t = -1; t <= 1.0001; t += 0.08) {
        const x = apex + reach * Math.abs(t) ** point;
        const y = cy + t * half * (1 + (t < 0 ? lean : -lean));
        pts.push([x, y + flow(x, y)]);
      }
      // Both arms run on, straight, to the right edge.
      const top = pts[0]!;
      const bottom = pts[pts.length - 1]!;
      const arm = (p: [number, number], dir: number): Array<[number, number]> => [p, [W + 8, p[1] + dir * 3]];
      const full = [...arm(top, -1).reverse(), ...pts.slice(1, -1), ...arm(bottom, 1)];
      strokes.push({ d: line(full), tone: 'late', width: r1((soft ? 0.7 : 0.9) + rand() * (soft ? 0.8 : 1.6)), opacity: r1(soft ? 0.45 : 0.6 + rand() * 0.35) });
      if (!soft && k % 2 === 0) strokes.push({ d: line(full), tone: 'early', width: r1(3 + rand() * 3), opacity: 0.35 });
    }
  } else if (m.grain === 'straight') {
    const walnut = m.id === 'walnut';
    for (let y = 1; y < H; y += (walnut ? 4 : 6) + rand() * (walnut ? 5 : 7)) {
      strokes.push({ d: line(wavy(rand, y, walnut ? 3.2 : 1.1, walnut ? 0.022 : 0.012)), tone: rand() > 0.4 ? 'late' : 'early', width: r1(0.5 + rand() * (walnut ? 1.8 : 0.9)), opacity: r1(walnut ? 0.45 + rand() * 0.45 : 0.3 + rand() * 0.3) });
    }
    if (walnut) for (let i = 0; i < 3; i++) strokes.push({ d: line(wavy(rand, 20 + rand() * (H - 40), 4, 0.02)), tone: 'early', width: r1(6 + rand() * 8), opacity: 0.32 });
  } else if (m.grain === 'banded') {
    // Rift-sawn fir: wide pale bands between strong latewood lines.
    for (let y = 3; y < H; y += 9 + rand() * 9) {
      const pts = wavy(rand, y, 0.8, 0.01);
      strokes.push({ d: line(pts), tone: 'late', width: r1(1.6 + rand() * 2.6), opacity: r1(0.7 + rand() * 0.25) });
      strokes.push({ d: line(pts.map(([x, yy]) => [x, yy + 2.6])), tone: 'late', width: 0.6, opacity: 0.35 });
    }
  }
  if (m.fleck) {
    for (let i = 0; i < 9; i++) flecks.push({ x: r1(10 + rand() * (W - 20)), y: r1(8 + rand() * (H - 16)), rx: r1(1.2 + rand() * 2.4), ry: r1(0.5 + rand() * 0.6) });
  }
  return { strokes, flecks };
}

// ---- The tray: what the visitor takes into the brief --------------------------

export interface TrayItem {
  material: MaterialId;
  finish: FinishId;
  paint: PaintId | null;
}
export const TRAY_MAX = 3;

/** "oak.oiled", "painted.painted.sage" — the tray in an address (/quote/?samples=…). */
export const trayKey = (t: TrayItem) => [t.material, t.finish, ...(t.paint ? [t.paint] : [])].join('.');

/** The tray from an address, keeping only what the drawer knows. */
export function parseTray(value: string | null): TrayItem[] {
  const out: TrayItem[] = [];
  for (const part of (value ?? '').split(',')) {
    const [mat, fin, pnt] = part.split('.');
    const m = materialById(mat ?? '');
    if (!m || !fin || !m.finishes.includes(fin as FinishId)) continue;
    const paint = fin === 'painted' ? (paintById(pnt ?? '')?.id ?? 'chalk') : null;
    const item = { material: m.id, finish: fin as FinishId, paint };
    if (!out.some((o) => trayKey(o) === trayKey(item))) out.push(item);
    if (out.length === TRAY_MAX) break;
  }
  return out;
}

/** "Oak, oiled" · "Painted tulipwood or MDF, painted Sage". */
export function trayLabel(t: TrayItem): string {
  const m = materialById(t.material)!;
  const f = finishById(t.finish)!;
  if (t.finish === 'painted') return `${m.id === 'painted' ? m.full : m.name}, painted ${paintById(t.paint ?? 'chalk')?.name ?? ''}`.trim();
  return `${m.name}, ${f.name.toLowerCase()}`;
}
