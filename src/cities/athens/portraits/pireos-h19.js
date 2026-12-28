// Πειραιώς 207, the brown block of the kitchenware shop. Measured on Mapillary 923246508959199 (January 2023), 919343505404720, 165728489255996, 1335319656957045, 4935896649819623, 503037361498946 and 1079612965951757 (February 2022).
// The straightened photos make the wall on the side street 20.4 m long and 16 m high, the map 24.9 and 19.6: both are off by the same factor, so the camera stood further away than noted and the map is right.
import { ground, says } from './draw.js';

const AT = [-3113, 792];
const BROWN = 0x7c6c57, DARK = 0x6b5c49, SALMON = 0xae6e60, STONE = 0xa39181, BRONZE = 0x3a2a22;
const GF = 6, FH = 3.4, LEVELS = 5, TOP = GF + FH * (LEVELS - 1);

// The glass lies behind the grid, and the grid may not stand further out than the wall of the map: so the wall goes in between the corner piers, by as much as the grid is deep.
const IN = 0.5, DEEP = 0.9, PIER = 0.6;
const P4 = [23.5, 10.2], P5 = [9, 30.4], P6 = [-29.2, 5.4], P7 = [-29.4, -3.1], P8 = [-8.1, -16.9];
const on = (a, b, u, o, sort) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (b[0] - a[0]) / l, z = (b[1] - a[1]) / l; return [+(a[0] + x * u + z * o).toFixed(3), +(a[1] + z * u - x * o).toFixed(3), sort]; };
const span = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const L4 = span(P4, P5), L5 = span(P5, P6), L6 = span(P6, P7), L7 = span(P7, P8);
// The long wall has a point in the middle: nothing on a house may be further than 20 m from a point of its ring.
const ring = [
  [-1.4, -10.4, 2], [-5.7, -4.3, 2], [11, 7.5, 2], [14.3, 2.5, 0],
  on(P4, P5, 0, -IN, 1), on(P4, P5, L4 - PIER, -IN, 2), on(P4, P5, L4 - PIER, 0, 1),
  [...P5, 1], on(P5, P6, PIER, 0, 2), on(P5, P6, PIER, -DEEP, 1), on(P5, P6, L5 / 2, -DEEP, 1), on(P5, P6, L5 - PIER, -DEEP, 2), on(P5, P6, L5 - PIER, 0, 1),
  [...P6, 1], [...P7, 1], on(P7, P8, PIER, 0, 2), on(P7, P8, PIER, -IN, 1), on(P7, P8, L7, -IN, 2),
];
const long = ring.map((p, k) => span(p, ring[(k + 1) % ring.length]));
const E = long[4], N = long[9] + long[10], W = long[16];

/** The grid of one front: ribs, beams, sills, fins and the salmon panels between them. */
const grid = (f, len, n, deep, ends) => {
  const b = len / n, boxes = [], boards = [];
  for (let k = 0; k <= n; k++) {
    if ((k === 0 && !ends[0]) || (k === n && !ends[1])) continue;
    const a = k === 0 ? 0 : k === n ? len - 0.5 : k * b - 0.25;
    boxes.push([f, a, a + 0.5, -0.8, TOP + 0.3, 0, deep, BROWN]);
  }
  boxes.push([f, 0, len, -0.8, 0.12, 0, deep + 0.08, STONE], [f, 0, len, TOP - 0.25, TOP + 0.55, 0, deep + 0.03, BROWN]);
  for (let s = 0; s < LEVELS - 1; s++) {
    const y = GF + FH * s;
    boxes.push([f, 0, len, y - (s ? 0.2 : 0.5), y + 0.2, 0, deep - 0.03, BROWN], [f, 0, len, y + 0.2, y + 0.95, 0, deep * 0.5, SALMON], [f, 0, len, y + 0.95, y + 1.15, 0, deep - 0.06, DARK]);
    for (let k = 0; k < n; k++) {
      boards.push([f, k * b + 0.25, (k + 1) * b - 0.25, y + 1.15, y + FH - 0.2, 0.04, `pireos-h19 panes ${(k * 2 + s) % 3}`]);
      if (s < LEVELS - 2) for (const t of [1, 2]) { const m = k * b + 0.25 + ((b - 0.5) * t) / 3; boxes.push([f, m - 0.09, m + 0.09, y + 1.15, y + FH - 0.2, 0, deep - 0.1, BROWN]); }
    }
  }
  return { boxes, boards };
};
const w = grid('W', W, 5, IN, [true, false]), n = grid('N', N, 9, DEEP, [false, false]), e = grid('E', E, 5, IN, [false, true]);
const bay = (f, len, count, k, name) => [f, (k * len) / count + 0.02, ((k + 1) * len) / count - 0.02, 0.12, 5.5, 0.05, name];

const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Brown glass from floor to beam, with what is stacked behind it: 'ware' on shelves or 'cartons'. */
const glass = (what, door, seed) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w * 0.3, h); f.addColorStop(0, '#261e1b'), f.addColorStop(0.5, '#1b1513'), f.addColorStop(1, '#130f0e'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const r = dice(seed);
  if (what === 'cartons') for (let x = w * 0.08; x < w * 0.92;) { const a = w * (0.08 + 0.07 * r()), top = 1 + Math.floor(4 * r()); for (let k = 0; k < top; k++) (g.fillStyle = ['#3f2a1d', '#472f20', '#38251a'][Math.floor(3 * r())]), g.fillRect(x, h * (0.97 - 0.085 * (k + 1)), a - 2, h * 0.08); x += a; }
  else for (let k = 0; k < 4; k++) { (g.fillStyle = '#2c221d'), g.fillRect(w * 0.08, h * (0.6 + 0.1 * k), w * 0.84, 3); for (let x = w * 0.09; x < w * 0.9; x += w * 0.045) (g.fillStyle = ['#352c27', '#2e1f1a', '#3e3630', '#261f1e'][Math.floor(4 * r())]), g.fillRect(x, h * (0.6 + 0.1 * k) - h * (0.03 + 0.03 * r()), w * 0.034, h * 0.06); }
  (g.fillStyle = 'rgba(190,175,165,.045)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.4, 0), g.lineTo(w * 0.62, 0), g.lineTo(w * 0.32, h), g.fill();
  (g.fillStyle = '#35241d'); for (const x of [0.055, 0.5, 0.945]) g.fillRect(w * x - 3, 0, 6, h); for (const y of [0.33, 0.42]) g.fillRect(0, h * y, w, 5); g.fillRect(0, 0, w, 5), g.fillRect(0, h - 7, w, 7);
  if (door) (g.fillStyle = '#0e0a09'), g.fillRect(w * 0.3, h * 0.55, w * 0.4, h * 0.44), (g.strokeStyle = '#3d2a21'), (g.lineWidth = 5), g.strokeRect(w * 0.3, h * 0.55, w * 0.2, h * 0.44), g.strokeRect(w * 0.5, h * 0.55, w * 0.2, h * 0.44), (g.fillStyle = '#d5d2cb'), g.fillRect(w * 0.44, h * 0.9, w * 0.03, h * 0.02);
};
/** The windows upstairs have the same brown glass: rooms of the game behind clear panes would look blue. */
const upper = (seed) => (g, w, h) => {
  const r = dice(seed * 977);
  for (let k = 0; k < 3; k++) { const x = (w * k) / 3, f = g.createLinearGradient(x, 0, x + w / 5, h), a = Math.floor(10 * r()); f.addColorStop(0, `rgb(${46 + a},${36 + a},${36 + a})`), f.addColorStop(1, '#211a1a'), (g.fillStyle = f), g.fillRect(x, 0, w / 3, h); if (r() > 0.6) (g.fillStyle = 'rgba(150,130,120,.2)'), g.fillRect(x + w * 0.05, h * 0.55, w * 0.2, h * 0.45); }
  (g.fillStyle = '#33241e'); for (let k = 0; k <= 3; k++) g.fillRect((w * k) / 3 - 2, 0, 4, h); g.fillRect(0, 0, w, 3), g.fillRect(0, h - 3, w, 3);
};
/** Tags that say nothing. */
const scribble = (g, x, y, wide, high, col, seed, thick) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), g.beginPath(), g.moveTo(x, y + high / 2); for (let k = 1; k < 12; k++) g.quadraticCurveTo(x + wide * r(), y + high * r(), x + (wide * k) / 11, y + high * r()); g.stroke(); };
function gate(g, w, h) {
  ground(g, w, h, '#15110f'), (g.fillStyle = '#b9b487'), g.fillRect(0, h * 0.3, w, h * 0.7), (g.fillStyle = '#8f8b69'), g.fillRect(w * 0.5, h * 0.3, 3, h * 0.7), g.fillRect(0, h * 0.3, w, 5);
  scribble(g, w * 0.3, h * 0.45, w * 0.5, h * 0.1, '#a887a0', 5, 2), scribble(g, w * 0.14, h * 0.56, w * 0.5, h * 0.2, '#23343c', 9, 13), scribble(g, w * 0.14, h * 0.56, w * 0.5, h * 0.2, '#4f8a99', 9, 7);
}
const tagged = (seed) => (g, w, h) => { ground(g, w, h, '#7c6c57'); for (let k = 0; k < 5; k++) scribble(g, w * 0.12, h * (0.1 + 0.16 * k), w * 0.75, h * 0.13, k % 3 === 1 ? '#5c4a44' : '#c3c4c2', seed + k * 7, 3); };

const INK = '#2c3c72', slabs = (g, w, h, joints) => { ground(g, w, h, '#d3d1cb'); (g.fillStyle = '#a9a69e'); for (const x of joints) g.fillRect(w * x, 0, 2, h); g.fillRect(0, h - 3, w, 3); };
const strip = (word) => [440, 88, (g, w, h) => { slabs(g, w, h, [0.36, 0.7]), says(g, word, w / 2, h * 0.53, w * 0.86, 'slab', h * 0.72, INK); }];
/** The name of the owners is only strokes here: red at first, the rest bleached. */
function owners(g, w, h) {
  slabs(g, w, h, [0.1, 0.24, 0.38, 0.5, 0.62, 0.74, 0.86]), says(g, 'ΑΦΟΙ', w * 0.17, h * 0.55, w * 0.13, 'slab', h * 0.55, '#a83a3c');
  for (let k = 0; k < 14; k++) { const x = w * (0.29 + 0.047 * k); (g.fillStyle = k < 6 ? '#a83a3c' : '#a3abb8'), g.fillRect(x, h * 0.28, 5, h * 0.46), g.fillRect(x, h * (k % 3 ? 0.28 : 0.7), w * 0.022, 4); if (k % 2) g.fillRect(x + w * 0.02, h * 0.28, 4, h * 0.46); }
}
function trade(g, w, h) { slabs(g, w, h, [0.43]), says(g, 'ΕΠΑΓΓΕΛΜΑΤΙΚΟΣ - ΟΙΚΙΑΚΟΣ', w / 2, h * 0.32, w * 0.95, 'slab', h * 0.34, INK), says(g, 'ΕΞΟΠΛΙΣΜΟΣ', w / 2, h * 0.72, w * 0.5, 'slab', h * 0.34, INK); }
function badge(g, w, h) {
  slabs(g, w, h, [0.5]), (g.strokeStyle = '#77786f'), (g.lineWidth = 4); for (const k of [1, 0.86]) g.beginPath(), g.ellipse(w / 2, h * 0.43, w * 0.42 * k, h * 0.35 * k, 0, 0, 7), g.stroke();
  g.beginPath(), g.moveTo(w * 0.27, h * 0.27), g.lineTo(w * 0.29, h * 0.42), g.quadraticCurveTo(w * 0.37, h * 0.5, w * 0.45, h * 0.42), g.lineTo(w * 0.47, h * 0.27), g.closePath(), g.moveTo(w * 0.37, h * 0.46), g.lineTo(w * 0.37, h * 0.6), g.moveTo(w * 0.29, h * 0.6), g.lineTo(w * 0.45, h * 0.6), g.stroke();
  g.beginPath(), g.moveTo(w * 0.58, h * 0.25), g.lineTo(w * 0.58, h * 0.6), g.moveTo(w * 0.53, h * 0.25), g.lineTo(w * 0.53, h * 0.36), g.lineTo(w * 0.63, h * 0.36), g.lineTo(w * 0.63, h * 0.25), g.moveTo(w * 0.72, h * 0.6), g.lineTo(w * 0.72, h * 0.25), g.quadraticCurveTo(w * 0.78, h * 0.35, w * 0.72, h * 0.43), g.stroke();
  says(g, 'ΠΕΙΡΑΙΩΣ 207', w / 2, h * 0.9, w * 0.85, 'slab', h * 0.1, '#77786f');
}

const b7 = W / 5, blind = (k) => [[long[k], 'blind']], groove = (y) => ['G', 0, L6, y, y + 0.05, 0, 0.012, 0x4c4034];
const kitchen = {
  name: 'pireos-h19 kitchenware', at: AT, seed: 3228, levels: LEVELS, gf: GF, fh: FH, back: 0, first: 9, paint: BROWN, slab: [0.2, BROWN], worn: 0.3, ring,
  frames: {
    B0: { wall: 0 }, B1: { wall: 1 }, B2: { wall: 2 }, E: { wall: 4 }, E1: { wall: 5 }, E2: { wall: 6 }, N0: { wall: 7 }, N1: { wall: 8 }, N: { wall: 10, from: [0, 0], to: [N, 0] }, N2: { wall: 11 }, N3: { wall: 12 }, G: { wall: 13 }, W0: { wall: 14 }, W1: { wall: 15 }, W: { wall: 16 }, B3: { wall: 17 },
    // under the corner the glass goes in to a point
    V: { wall: 13, from: [1.7, -0.3], to: [5.4, -2.4] }, U: { wall: 13, from: [5.4, -2.4], to: [7.1, -0.3] },
  },
  storeys: Object.fromEntries(ring.flatMap((p, k) => (k === 3 ? [] : [[k, blind(k)]]))),
  plain: ['B0', 'B1', 'B2', 'B3', 'E', 'E1', 'E2', 'N0', 'N1', 'N', 'N2', 'N3', 'W0', 'W1', 'W', 'V', 'U'].map((f) => [f, 0, null, -0.8, GF, 0, ['E', 'N', 'W', 'V', 'U'].includes(f) ? BRONZE : BROWN]),
  panes: [],
  boxes: [
    ...w.boxes, ...n.boxes, ...e.boxes,
    ['G', 0, 1.7, -0.8, 5.5, -0.6, 0, BROWN], ['G', 7.1, L6, -0.8, 5.5, -0.6, 0, BROWN], ['G', 0, L6, 5.5, GF, -0.4, 0, BROWN], ['G', 0, L6, GF - 0.1, GF + 0.25, 0, 0.06, DARK], ['G', 0, L6, TOP - 0.25, TOP + 0.55, 0, 0.03, BROWN],
    ...[8.6, 8.8, 12.1, 12.4, 15.5, 15.8].map(groove),
    ['N', (N / 9) * 3, (N / 9) * 6, 3.4, 3.75, 0, DEEP + 1, BROWN],
  ],
  floors: [['G', [[0, 0], [L6, 0], [L6, -2.6], [0, -2.6]], 5.52, false, DARK], ['G', [[0, 0], [L6, 0], [L6, -2.6], [0, -2.6]], 0.1, true, STONE]],
  rails: [['W', 0, W, TOP + 0.55, 0.8, 0.3, 'bars', 0x8d8a84], ['E', 0, E, TOP + 0.55, 0.8, 0.3, 'bars', 0x8d8a84], ['G', 0, L6, TOP + 0.55, 0.8, -0.2, 'bars', 0x8d8a84]],
  boards: [
    ...w.boards, ...n.boards, ...e.boards,
    ...[0, 1, 2, 3, 4].map((k) => bay('W', W, 5, k, k === 0 ? 'pireos-h19 door' : 'pireos-h19 ware')),
    ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => bay('N', N, 9, k, k === 4 ? 'pireos-h19 door' : 'pireos-h19 ware')),
    ...[0, 1, 2, 3].map((k) => bay('E', E, 5, k, k === 2 ? 'pireos-h19 carton door' : 'pireos-h19 cartons')), bay('E', E, 5, 4, 'pireos-h19 gate'),
    ['V', 0, 4.25, 0.12, 5.5, 0.05, 'pireos-h19 ware'], ['U', 0, 2.7, 0.12, 5.5, 0.05, 'pireos-h19 door'],
    ['G', 0.05, 1.65, 0.3, 2.6, 0.03, 'pireos-h19 tag a'], ['G', 7.15, L6 - 0.05, 0.3, 2.6, 0.03, 'pireos-h19 tag b'],
    ...['ΥΑΛΙΚΑ', 'ΠΙΑΤΙΚΑ', 'ΜΑΧ/ΠΗΡΟΥΝΑ', 'ΜΑΓ. ΣΚΕΥΗ', 'ΠΛΑΣΤΙΚΑ'].map((t, k) => ['W', k * b7 + 0.15, (k + 1) * b7 - 0.15, 6.05, 7, IN + 0.06, `pireos-h19 ${t}`]),
    ['W', b7 + 0.1, 4 * b7 - 0.1, 9.45, 10.4, IN + 0.06, 'pireos-h19 owners'],
    ['G', 0.7, 7.4, 7.05, 8.2, 0.08, 'pireos-h19 trade'], ['G', 2.8, 5.1, 8.95, 11.5, 0.08, 'pireos-h19 badge'],
  ],
  pictures: {
    'pireos-h19 ware': [320, 350, glass('ware', false, 11)], 'pireos-h19 door': [320, 350, glass('ware', true, 23)], 'pireos-h19 cartons': [320, 350, glass('cartons', false, 7)], 'pireos-h19 carton door': [320, 350, glass('cartons', true, 31)], 'pireos-h19 gate': [320, 350, gate],
    ...Object.fromEntries([0, 1, 2].map((k) => [`pireos-h19 panes ${k}`, [240, 112, upper(k + 3)]])),
    'pireos-h19 tag a': [128, 184, tagged(3)], 'pireos-h19 tag b': [104, 184, tagged(19)],
    ...Object.fromEntries(['ΥΑΛΙΚΑ', 'ΠΙΑΤΙΚΑ', 'ΜΑΧ/ΠΗΡΟΥΝΑ', 'ΜΑΓ. ΣΚΕΥΗ', 'ΠΛΑΣΤΙΚΑ'].map((t) => [`pireos-h19 ${t}`, strip(t)])),
    'pireos-h19 owners': [700, 45, owners], 'pireos-h19 trade': [640, 110, trade], 'pireos-h19 badge': [207, 230, badge],
  },
  street: [['clear', 'W', -3.1, 7.5, 2, 'tree'], ['clear', 'W', 11.6, 7.9, 2, 'tree'], ['clear', 'W', 20.1, 7.7, 2, 'tree'], ['clear', 'E', 2.1, 8, 2, 'tree'], ['clear', 'E', 9.6, 7.9, 2, 'tree'],
    // weeds along the kerb
    ['bush', 'W', 6.9, 7.8, 0.3], ['bush', 'W', 12.4, 7.8, 0.3], ['bush', 'W', 22, 7.8, 0.35]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '5_30': { 3228: kitchen } };
