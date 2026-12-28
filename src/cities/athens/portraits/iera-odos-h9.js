// The brick complex on the south side of Ιερά Οδός. Measured on Mapillary 252308801050987 (August 2023), 1061764804746805, 729619008054799 and 142415038344420 (April 2022, against the sun: for places, not for colours).
// The map draws the canopy as house: the brick front really stands 4.2 m behind that line, so the ring is cut back and the canopy hung before it.
import { BIG, OFFICE, SMALL, ground, says } from './draw.js';

const AT = [-1732, -430];
const BRICK = 0x4b332f, DARK = 0x2b2c31, STEEL = 0x4b5057, FASCIA = 0x84858c, KERB = 0x4d4e54, LEAF = 0x2c4221, BARK = 0x6a5c4c;
const LOW = 7.4, TOP = 18.9, HIGH = 22.4, STEP = 14.8;
const ring = [[-48.7, 67.4, 0], [-51, 66.2, 0], [-43.4, 53.8, 2], [-40.8, 55, 2], [-16.9, 13.6, 2], [-11.2, 1.1, 0], [-10.3, 0.1, 1], [16.1, 12.2, 2], [-6.2, 60.8, 2], [-10, 65, 1], [-15.1, 68.8, 1], [-19.1, 70.4, 1], [-21.7, 72.4, 1], [-29.2, 83.9, 1], [-50.8, 73.3, 0]];
const long = (k) => { const a = ring[k], b = ring[(k + 1) % ring.length]; return Math.hypot(b[0] - a[0], b[1] - a[1]); };
const END = long(6), REAR = [9, 10, 11, 12, 13], SIDES = [2, 3, 4, 7, 8];

const strips = [0.6, 2.03, 4.16, 5.55, 7.75, 9.18, 13.07, 14.5, 16.8, 18.2, 20.6, 22.1], WIDE = 0.9, SILL = 8.5, HEAD = 17.3;
/** The cladding between two heights: its joints are counted from the pavement, so that neighbouring pictures meet. */
const clad = (u0, u1, y0, y1, more) => (g, w, h) => {
  const X = (u) => ((u - u0) / (u1 - u0)) * w, Y = (y) => ((y1 - y) / (y1 - y0)) * h; ground(g, w, h, '#4b332f');
  for (let k = Math.floor(y0 / 0.3); k * 0.3 < y1; k++) {
    for (let j = Math.floor(u0 / 1.2); j * 1.2 < u1; j++) (g.fillStyle = ['rgba(255,190,170,.05)', 'rgba(0,0,0,.06)', 'rgba(0,0,0,0)'][(k * 5 + j * 7) % 3]), g.fillRect(X(j * 1.2 + (k % 2) * 0.6), Y(k * 0.3 + 0.3), X(u0 + 1.2), Y(y1 - 0.3));
    (g.fillStyle = 'rgba(30,10,10,.45)'), g.fillRect(0, Y(k * 0.3), w, 1.2);
  }
  // painted and not panes: the tinted glass only mirrors the sky, and the game would show lit rooms behind it
  for (const u of strips) {
    (g.fillStyle = '#1d2026'), g.fillRect(X(u - 0.1), Y(HEAD + 0.1), X(u0 + WIDE + 0.2), Y(SILL - 0.1) - Y(HEAD + 0.1));
    const f = g.createLinearGradient(0, Y(HEAD), 0, Y(SILL)); f.addColorStop(0, '#6d8ea6'), f.addColorStop(1, '#4c6c84'), (g.fillStyle = f), g.fillRect(X(u + 0.08), Y(HEAD), X(u0 + WIDE - 0.16), Y(SILL) - Y(HEAD));
    g.fillStyle = '#1d2026'; for (const y of [9.9, 11.2, 11.8, 13.2, 15.6]) g.fillRect(X(u), Y(y), X(u0 + WIDE), Math.max(2, Y(y1 - 0.09)));
  }
  if (more) more(g, X, Y);
};
const bolt = (g, X, Y) => {
  const sign = (dx, dy, col) => { g.beginPath(); for (const [u, y] of [[19.8, 10], [22.55, 11.6], [22.65, 10.95], [21.9, 10.4], [25.05, 10.5], [23.2, 8.2], [22, 8.2], [22.9, 9.8]]) g.lineTo(X(u + dx), Y(y + dy)); g.closePath(), (g.fillStyle = col), g.fill(); };
  sign(0.2, -0.2, 'rgba(15,8,10,.6)'), sign(0, 0, '#c9cbd2');
};
/** The dark wall under the canopy: sheets of metal above, two of them grey with a slanting sheen, and dark glass below. */
function under(g, w, h) {
  const X = (u) => (u / END) * w, Y = (y) => h - (y / 7) * h; ground(g, w, h, '#2a2425');
  for (const [a, b, col] of [[3.5, 10.3, '#33393d'], [10.3, 20.8, '#262021'], [20.8, 26.9, '#2f3239']]) {
    (g.fillStyle = col), g.fillRect(X(a), Y(6.9), X(b - a), Y(3.6) - Y(6.9)), g.save(), g.beginPath(), g.rect(X(a), Y(6.9), X(b - a), Y(3.6) - Y(6.9)), g.clip();
    g.fillStyle = 'rgba(190,205,210,.045)'; for (let u = a - 3; u < b; u += 1.5) g.beginPath(), g.moveTo(X(u), Y(6.9)), g.lineTo(X(u + 0.6), Y(6.9)), g.lineTo(X(u + 3.6), Y(3.6)), g.lineTo(X(u + 3), Y(3.6)), g.fill();
    g.restore(), (g.fillStyle = '#17171a'), g.fillRect(X(b) - 1, Y(6.9), 2, Y(3.6) - Y(6.9));
  }
  (g.fillStyle = '#17181b'), g.fillRect(X(3.5), Y(3.6), X(23.4), h);
}
function acro(g, w, h) {
  ground(g, w, h, '#15161c'); const a = w * 0.27; (g.fillStyle = '#2b2340'), g.fillRect(4, 4, a - 8, h - 8);
  [...'ACRO'].forEach((c, k) => says(g, c, a / 2, h * (0.17 + 0.22 * k), a * 0.7, 'plain', h * 0.2, '#d9b9d6', 800));
  for (const x of [0.3, 0.66]) { const f = g.createLinearGradient(w * x, 0, w * (x + 0.3), h); f.addColorStop(0, '#2a4f9a'), f.addColorStop(0.5, '#25306e'), f.addColorStop(0.75, '#a8344a'), f.addColorStop(1, '#1d2350'), (g.fillStyle = f), g.fillRect(w * x, h * 0.05, w * 0.31, h * 0.9); }
}
const shutter = (g, w, h) => { ground(g, w, h, '#6b625c'); g.fillStyle = '#514a46'; for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 2); g.fillRect(w / 2 - 1, 0, 3, h); };
const slots = (g, w, h) => { ground(g, w, h, '#393b41'); for (let k = 0; k < 4; k++) (g.fillStyle = '#15161a'), g.fillRect(w * (0.05 + 0.24 * k), h * 0.2, w * 0.18, h * 0.6), (g.fillStyle = '#8d949b'), g.fillRect(w * (0.05 + 0.24 * k), h * 0.2, w * 0.07, h * 0.5); };

// The pavement rises to about 0.6 above the foot of the house, hence the height of planter, steps and doors.
/** An olive cut into cushions: the game has no such tree. */
const olive = (u, o, pads) => [['N', u, o, 0.17, 0.9, 2.1, BARK], ...pads.map(([du, y, ...z]) => [du, y + 0.55, ...z]).flatMap(([du, y, r, dO = 0]) => [['N', u + du * 0.55, o + dO, 0.07, 1.6, y, BARK], ['N', u + du, o + dO, r * 0.7, y - r * 0.3, y - 0.05, LEAF], ['N', u + du, o + dO, r, y - 0.05, y + r * 0.55, LEAF], ['N', u + du, o + dO, r * 0.68, y + r * 0.55, y + r * 0.95, 0x34502a]])];

const complex = {
  name: 'iera-odos-h9 brick', at: AT, seed: 251, levels: 5, gf: LOW, fh: (TOP - LOW) / 4, back: 0, first: 9, paint: BRICK, slab: [0.2, DARK], ring,
  frames: { N: { wall: 6 }, ...Object.fromEntries([...REAR, ...SIDES].map((k) => ['w' + k, { wall: k }])) },
  storeys: { 6: [[END, 'blind']], ...Object.fromEntries(SIDES.map((k) => [k, [[long(k), 'blind']]])), ...Object.fromEntries(REAR.map((k) => [k, [[long(k), 'flats', { rail: 'none', cloth: false }]]])) },
  plain: [['N', 0, null, -0.8, LOW, 0, 0x2a2425], ...[...REAR, ...SIDES].map((k) => ['w' + k, 0, null, -0.8, LOW, 0, 0x4a3532])],
  panes: [
    ['N', 4.6, 9.6, 0.4, 3.3, 0.09, BIG, OFFICE, 2], ['N', 13.6, 15.6, 0.6, 3.2, 0.09, BIG, SMALL],
  ],
  boxes: [
    ['N', STEP, END, TOP, HIGH, -11, 0, BRICK], ['N', STEP - 0.05, END, HIGH, HIGH + 0.12, -11, 0.06, DARK], ['N', 0, STEP, TOP, TOP + 0.12, -0.3, 0.06, DARK],
    ['N', -1.6, 27.9, 7.1, 7.38, 0, 4.2, DARK], ['N', -1.65, 27.95, 6.92, 7.36, 4.2, 4.32, FASCIA], ['N', -1.65, 27.95, 7.38, 7.52, 0, 4.36, DARK],
    ...[-1.3, 1.6, 4.5, 7.4, 10.3, 13.2, 16.1, 19, 21.9, 24.8, 27.5].map((u) => ['N', u, u + 0.2, 6.75, 7.1, 0.02, 4.15, 0x3a3b41]),
    ['N', -1.6, 3, -0.8, 5.3, 0.02, 3, 0x3c3e45], ['N', -1.65, 3.2, 5.3, 5.55, 0.02, 3.2, 0x4a4c54], ['N', -1.5, 4.6, 5.55, 6.75, 0.02, 1.6, 0x393b41],
    ['N', 28.75, END, -0.8, 7.1, 0, 4.2, DARK],
    ['N', 22.2, 28.7, -0.8, 0.85, 0.02, 5.6, 0x77777a], ['N', 22.2, 28.7, -0.8, 0.7, 5.6, 6.2, 0x828285],
    ['N', 8.7, 22.1, -0.8, 1.05, 4.6, 8.8, KERB], ['N', 8.9, 21.9, 1.05, 1.12, 4.8, 8.6, 0x34491f],
    ...[0.05, 3.4, 6.8, 10.4].flatMap((u) => [['N', u, u + 0.16, TOP, 22.3, -0.3, -0.14, STEEL], ['N', u, u + 0.16, TOP, 22.3, -4.3, -4.14, STEEL], ['N', u, u + 0.16, 22.12, 22.3, -4.14, -0.3, STEEL]]),
    ['N', 0.05, STEP, 22.13, 22.31, -0.31, -0.13, STEEL], ['N', 0.05, STEP, 22.13, 22.31, -4.31, -4.13, STEEL], ['N', 0.05, STEP, 20.2, 20.32, -0.28, -0.16, STEEL],
  ],
  rails: [['N', 0.2, STEP, TOP + 0.12, 0.95, -0.2, 'glass', 0x9fb4bd]],
  rounds: [
    ...olive(10.8, 7.9, [[-1.3, 2.5, 0.6], [-0.2, 3, 0.65, 0.2], [1.1, 2.7, 0.6, -0.2], [-0.9, 1.6, 0.45, 0.3]]),
    ...olive(15.4, 6.4, [[-0.9, 2.2, 0.5], [0, 2.7, 0.55, 0.2], [0.9, 2.3, 0.5, -0.2]]),
    ...olive(20.3, 7.9, [[-1.6, 2.5, 0.5], [-0.7, 2.8, 0.55, 0.2], [0.4, 3.1, 0.65], [1.2, 2.6, 0.5, -0.2]]),
  ],
  street: [
    ...[[-2.1, 15.6], [6.3, 14.9], [14.8, 14.2], [23.3, 13.6], [31.8, 12.9]].map(([u, o]) => ['clear', 'N', u, o, 2, 'tree']),
    ...[[12.6, 7.4, 0.6], [14, 7.8, 0.5], [17.2, 7.2, 0.7], [18.6, 7.6, 0.7], [21.3, 6.6, 0.7]].map((b) => ['bush', 'N', ...b]), ['scooter', 'N', 6.6, 6.6, 60],
  ],
  boards: [
    ['N', 0, END, LOW + 0.13, TOP, 0.04, 'brick'], ['N', STEP, END, TOP, HIGH, 0.04, 'crown'], ['N', 19.7, 25.3, 8, 11.7, 0.14, 'bolt'],
    ['N', 0, END, 0, 7, 0.05, 'under'], ['N', 22.6, 25.4, 0.87, 3.4, 0.12, 'acro', 0.35], ['N', -0.6, 2.2, 0, 3.1, 3.04, 'shutter'], ['N', 0, 4.4, 5.6, 6.7, 1.64, 'slots'],
  ],
  pictures: {
    brick: [697, 273, clad(0, END, LOW + 0.13, TOP)], crown: [342, 84, clad(STEP, END, TOP, HIGH)], bolt: [448, 296, clad(19.7, 25.3, 8, 11.7, bolt)],
    under: [640, 154, under], acro: [280, 266, acro], shutter: [200, 220, shutter], slots: [264, 66, slots],
  },
  glows: [['N', 24, 2, 4, 3, 2.6, 1.2], ['N', 7.2, 1.6, 4, 3, 2.4, 0.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '10_25': { 251: complex } };
