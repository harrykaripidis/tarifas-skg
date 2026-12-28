// Πατησίων at Πλατεία Αμερικής, both corners of the side street. Measured on Mapillary 814510473050600, 1320389931828105, 110756704982628, 631244351576307, 3208182046112390 (July 2022) and 563154805594030 (April 2022).
// Seen from two places each, the walls stand 1.3 to 2.4 m further back from the side street than the map has them: its ring of the low shop follows the canopy, not the wall.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [-61, -2990];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const roller = (col, dark, word) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); if (word) says(g, word, w / 2, h * 0.16, w * 0.8, 'plain', h * 0.13, '#8d8b92', 400); };

const NAVY = '#191f3a';
/** The dog's head of the coffee shop. */
function dog(g, x, y, r) {
  (g.fillStyle = '#3f9fd0'), g.beginPath(), g.arc(x - r * 0.75, y - r * 0.6, r * 0.38, 0, 7), g.arc(x + r * 0.75, y - r * 0.6, r * 0.38, 0, 7), g.fill();
  g.beginPath(), g.ellipse(x, y, r * 0.9, r, 0, 0, 7), g.fill(), (g.fillStyle = '#e9eef2'), g.beginPath(), g.ellipse(x + r * 0.3, y - r * 0.15, r * 0.36, r * 0.42, 0.3, 0, 7), g.ellipse(x, y + r * 0.5, r * 0.45, r * 0.36, 0, 0, 7), g.fill();
  (g.fillStyle = '#14182c'), g.beginPath(), g.ellipse(x, y + r * 0.35, r * 0.2, r * 0.13, 0, 0, 7), g.arc(x + r * 0.33, y - r * 0.15, r * 0.1, 0, 7), g.arc(x - r * 0.33, y - r * 0.15, r * 0.1, 0, 7), g.fill();
}
const coffee = (g, w, h) => { ground(g, w, h, NAVY), dog(g, w * 0.5, h * 0.36, h * 0.19), says(g, 'Coffee Lab', w / 2, h * 0.75, w * 0.8, 'brush', h * 0.2, '#eef0f2'); };
const long = (g, w, h) => { ground(g, w, h, NAVY), dog(g, h * 0.6, h * 0.5, h * 0.33), says(g, 'Coffee Lab', w * 0.6, h * 0.5, w * 0.68, 'brush', h * 0.62, '#eef0f2'); };
const black = (words) => (g, w, h) => { ground(g, w, h, '#25272b'), (g.fillStyle = '#58c13c'), g.fillRect(0, h * 0.92, w, h * 0.08); for (const [t, x, y, wide, size] of words) says(g, t, w * x, h * y, w * wide, 'plain', h * size, '#e6e8e8', 400); };

const sash = (foot) => (g, w, h) => { ground(g, w, h, '#ecebe6'); for (const x of [0.08, 0.54]) { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#8fa3b5'), f.addColorStop(1, '#4b5762'), (g.fillStyle = f), g.fillRect(w * x, h * 0.05, w * 0.38, h * 0.9), (g.fillStyle = '#ecebe6'), foot && g.fillRect(w * x, h * (1 - foot), w * 0.38, 5); } };

const GREIGE = 0xb9b1a8, SLATE = 0x5d5b60, RAIL = 0xe2dfd8, CREAM = 0xc6bba9;
const up = [0, 1, 2, 3].map((k) => 4.6 + 3.15 * k);
const block = {
  name: 'patision-h4 174', at: AT, seed: 28091, levels: 5, gf: 4.6, fh: 3.15, back: 0, first: 1, sun: true, paint: GREIGE, slab: [0.2, CREAM],
  flats: { rail: 'bars', iron: RAIL, cloth: false },
  ring: [[17.75, 7.1, 0], [16.9, 12, 2], [16.2, 13.6, 0], [15.6, 16.9, 2], [12.1, 16.6, 2], [11.6, 21.4, 2], [12.8, 21.8, 2], [11.2, 27.7, 2], [4.1, 26.2, 2], [4.6, 24.2, 2], [2.4, 23.7, 2], [1.7, 25.7, 0], [-6, 24.2, 1], [-1.07, 6.5, 1], [3.9, 7.5, 1], [4.5, 4.7, 1]],
  frames: { W: { wall: 12 }, K: { wall: 13 }, J: { wall: 14 }, N: { wall: 15 }, A: { wall: 12, from: [-0.33, -4.5], to: [18.37, -4.5] }, end: { wall: 12, from: [18.37, -4.5], to: [18.37, 0] }, L: { wall: 12, from: [3.3, 0], to: [3.3, 1.2] }, R: { wall: 12, from: [15.3, 0], to: [15.3, 1.2] } },
  storeys: { 12: [[18.37, 'blind']], 13: [[5.07, 'blind']], 14: [[2.86, 'blind']], 15: [[9, 'flats'], [13.47, 'blind']] },
  plain: [['A', 0, 5.6, -0.8, 4.6, 0, 0x181b2b], ['A', 5.6, null, -0.8, 4.6, 0, 0x5d5f6c], ['end', 0, null, -0.8, 4.6, 0, SLATE], ['J', 0, null, -0.8, 4.6, 0, 0x2c2e3b], ['N', 0, 7.5, -0.8, 4.6, 0, 0x8b867f], ['N', 7.5, null, -0.8, 4.6, 0, 0x2c2e3b]],
  panes: [
    ['A', 0.4, 5.3, 0.1, 2.7, 0.05, BIG, CAFE, 3], ['A', 5.9, 7.7, 0.1, 2.7, 0.05, BIG, OFFICE], ['A', 8.6, 10.8, 0, 2.7, 0.05, DOOR], ['J', 0.4, 2.5, 0.1, 2.6, 0.05, BIG, CAFE], ['N', 8, 13, 0.1, 2.6, 0.05, BIG, CAFE, 3], ['N', 1, 3.4, 0, 2.7, 0.05, DOOR], ['N', 4.2, 7, 0.2, 2.7, 0.05, BIG, SMALL],
  ],
  boxes: [
    ...[[0, 0.5], [3.7, 4.15], [7.4, 7.9], [11.1, 11.55], [14.2, 14.65], [17.95, 18.35]].map(([a, z]) => ['W', a, z, -0.8, 4.4, -0.5, 0, SLATE]),
    ['W', 0, 18.37, 4.36, 4.6, -0.45, 0, SLATE], ['K', 0, 4.6, 4.3, 4.6, -0.3, 0, GREIGE], ['K', 0, 0.5, -0.8, 4.3, -0.3, 0, 0x2c2e3b],
    ...up.map((y) => ['W', 3.3, 15.3, y - 0.1, y + 0.1, 0, 1.2, CREAM]), ...up.map((y) => ['K', 1.9, 4.1, y - 0.1, y + 0.1, 0, 0.95, CREAM]),
    ['W', 3.3, 15.3, 17.08, 17.3, 0, 1.2, CREAM], ['K', 1.9, 4.1, 17.08, 17.3, 0, 0.95, CREAM],
    ['W', 0.52, 2.95, 2.1, 4.34, -0.16, -0.06, 0x191f3a], ['W', 4.35, 7.35, 3.4, 4.34, -0.1, 0, 0x2b2b2b], ['W', 7.9, 17.95, 3.5, 4.34, -0.12, -0.04, 0x25272b],
    ['W', 4.2, 4.95, 2.25, 2.85, -0.1, 0.25, 0xd3d3cd], ['W', 11.25, 11.4, 3.55, 4.25, 0.02, 0.6, 0x1f5a3a],
  ],
  floors: [['W', [[0, 0], [18.37, 0], [18.37, -4.5], [-0.33, -4.5]], 4.56, false, 0xa39a90]],
  rails: [...up.flatMap((y) => [['W', 3.3, 15.3, y + 0.1, 0.95, 1.16, 'bars', RAIL], ['L', 0, 1.16, y + 0.1, 0.95, 0, 'bars', RAIL], ['R', 0, 1.16, y + 0.1, 0.95, 0, 'bars', RAIL], ['K', 1.9, 4.1, y + 0.1, 0.95, 0.9, 'bars', RAIL]]), ['W', 0, 18.37, 17.3, 0.7, -0.15, 'bars', 0xc9c5bd]],
  cloths: [['W', 0.55, 2.95, 2.1, 0.9, 0.4, 0x1b2140], ['A', 0.3, 5.4, 2.95, 1.1, 0.5, 0x1b2140], ['J', 0.2, 2.7, 2.95, 1.2, 0.6, 0x1b2140], ['N', 7.8, 13.2, 2.95, 1.2, 0.6, 0x1b2140]],
  boards: [
    ['W', 0.52, 2.95, 2.12, 4.32, -0.03, 'coffee', 0.3], ['W', 4.35, 7.35, 3.42, 4.32, 0.03, 'union', 0.5], ['W', 7.92, 11.08, 3.52, 4.32, -0.01, 'square', 0.3], ['W', 11.57, 14.18, 3.52, 4.32, -0.01, 'pharmacy', 0.3], ['W', 14.67, 17.93, 3.52, 4.32, -0.01, 'cosmetics', 0.3],
    ['A', 0.3, 4.6, 3.05, 4.1, 0.06, 'long', 0.3], ['A', 5.8, 7.9, 3, 3.5, 0.06, 'travel', 0.1], ['A', 11.3, 14.5, 0, 3.4, 0.06, 'chemist'], ['A', 14.9, 18.1, 0, 3.4, 0.06, 'chemist'],
    ['J', 0.1, 2.76, 3.1, 3.85, 0.06, 'long', 0.3], ['N', 8.6, 12.6, 3.1, 4.1, 0.06, 'long', 0.3],
    // Pictures and not panes: a WINDOW pane is a whole bay with a small window in it, and these are wide, with white frames. About half have the roller shutter down.
    ...up.flatMap((y, k) => [['W', 1.1, 2.35], ['W', 15.75, 17], ['J', 0.8, 2.05], ['N', 10.7, 11.95]].map(([f, a, z], i) => [f, a, z, y + 1, y + 2.4, 0.04, (k + i) % 4 && k ? 'blind' : 'sash', (k + i) % 4 || k > 2 ? 0 : 0.12])),
    ...up.flatMap((y, k) => [['W', 5, 6.4], ['W', 8.6, 10], ['W', 12.3, 13.7], ['K', 2.35, 3.65]].map(([f, a, z], i) => [f, a, z, y + 0.12, y + 2.4, 0.04, (k + 2 * i) % 3 === 1 ? 'drawn' : 'french', (k + 2 * i) % 3 === 2 ? 0.12 : 0])),
  ],
  pictures: {
    coffee: [265, 240, coffee], long: [440, 110, long], union: plate(330, 99, '#f4dc12', [['WesternUnion\\\\WU', 0.52, 'plain', 38, '#1c1c1a']]), travel: plate(200, 48, '#5e6168', [['TRAVEL AGENCY', 0.54, 'plain', 20, '#d4d6d8']]),
    square: [350, 90, black([['174', 0.22, 0.48, 0.25, 0.5], ['Πλατεία', 0.68, 0.27, 0.5, 0.33], ['Αμερικής', 0.68, 0.65, 0.5, 0.33]])], pharmacy: [290, 90, black([['Pharmacy', 0.5, 0.48, 0.9, 0.56]])], cosmetics: [360, 90, black([['Cosmetics', 0.5, 0.48, 0.8, 0.56]])],
    chemist: [260, 276, roller('#4c4c55', '#393941', 'φαρμακείο')], blind: [90, 100, roller('#dcdcd8', '#c4c4c0')], drawn: [90, 146, roller('#dcdcd8', '#c4c4c0')], sash: [90, 100, sash(0)], french: [90, 146, sash(0.3)],
  },
  glows: [['A', 2.8, 1.3, 3.4, 3, 2.2, 1.4], ['N', 10.5, 1.3, 3, 2.6, 2, 1.2]],
  street: [['clear', 'W', -1.3, 12.2, 2.5], ...[1.5, 4.5, 7.5, 10.5].map((u) => ['bollard', 'W', u, 3.1])],
};

const GREEN = '#2f8a4e', RED = '#c8283c';
const italy = (under) => (g, w, h) => {
  ground(g, w, h, '#dcdcd8'); const y = h * 0.4, s = h * 0.62;
  for (const x of [0.05, 0.95]) (g.lineWidth = 6), [[GREEN, 2.1, 4.2], ['#f6f6f4', 4.2, 5.2], [RED, 5.2, 8.4]].forEach(([c, a, z]) => ((g.strokeStyle = c), g.beginPath(), g.ellipse(w * x, y, h * 0.12, h * 0.22, 0, a, z), g.stroke()));
  const f = (x, wide) => { const c = g.createLinearGradient(x, 0, x + wide, 0); c.addColorStop(0, GREEN), c.addColorStop(0.36, GREEN), c.addColorStop(0.38, '#fbfbf8'), c.addColorStop(0.62, '#fbfbf8'), c.addColorStop(0.64, RED), c.addColorStop(1, RED); return c; };
  // White letters vanish on the pale board but for their grey edge.
  for (const [t, x, wide] of [['ITALY', 0.27, 0.32], ['OUTLET', 0.68, 0.4]]) [[-2, 0], [2, 0], [0, -2], [2, 3]].forEach(([p, q]) => says(g, t, w * x + p, y + q, w * wide, 'plain', s, '#6d706f', 800)), says(g, t, w * x, y, w * wide, 'plain', s, f(w * (x - wide / 2), w * wide), 800);
  says(g, under, w * 0.5, h * 0.86, w * 0.84, 'plain', h * 0.2, '#4a4c4e');
};
const price = (g, w, h) => { ground(g, w, h, RED), says(g, 'ΡΟΥΧΑ', w * 0.6, h * 0.16, w * 0.6, 'plain', h * 0.17, '#f4f1ec'), says(g, '2,99€', w * 0.5, h * 0.58, w * 0.94, 'plain', h * 0.55, '#f8f6f2', 800); };
const display = (seed) => (g, w, h) => {
  ground(g, w, h, '#23282a'); const r = dice(seed), f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5c6764'), f.addColorStop(1, '#262a2b'), (g.fillStyle = f), g.fillRect(6, 6, w - 12, h - 12);
  for (let k = 0; k < 12; k++) (g.fillStyle = ['#2f3b52', '#8a8f8c', '#c9b63c', '#6b3340', '#3a3a3c'][k % 5]), g.fillRect(w * (0.06 + 0.8 * r()), h * (0.36 + 0.06 * r()), w * 0.08, h * (0.22 + 0.16 * r()));
  says(g, 'BRAND CLOTHES', w * 0.5, h * 0.52, w * 0.6, 'plain', h * 0.055, '#e9ebea'), says(g, 'MEN & WOMEN', w * 0.5, h * 0.58, w * 0.6, 'plain', h * 0.055, '#e9ebea'), says(g, '2,99€', w * 0.5, h * 0.72, w * 0.7, 'plain', h * 0.2, '#f1f2f1', 800);
};
const joys = (g, w, h) => { ground(g, w, h, '#d9d6cd'); g.save(), g.translate(w * 0.5, h * 0.5), g.rotate(-0.22), says(g, "joy's", 4, 4, w * 0.8, 'brush', h * 0.86, '#7f8fa6'), says(g, "joy's", 0, 0, w * 0.8, 'brush', h * 0.86, '#cf2f4a'), g.restore(); };
/** Whitewashed shutter, sprayed and pasted over: strokes only, no words. */
const sprayed = (seed) => (g, w, h) => {
  ground(g, w, h, '#d5d2cb'); const r = dice(seed);
  for (let k = 0; k < 9; k++) (g.fillStyle = ['#8b8f95', '#c7c7c4', '#5d6066', '#d0b43a', '#e8e6e0'][k % 5]), g.fillRect(w * (0.03 + 0.1 * k), h * (0.5 + 0.06 * r()), w * 0.09, h * (0.16 + 0.12 * r()));
  const scrawl = (col, wide, y, tall, n) => { (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath(), g.moveTo(w * 0.06, h * y); for (let k = 1; k <= n; k++) g.quadraticCurveTo(w * (0.04 + (0.9 * k) / n), h * (y - tall + 2 * tall * r()), w * (0.06 + (0.86 * k) / n), h * (y + tall * (r() - 0.5))); g.stroke(); };
  scrawl('#c23340', 8, 0.2, 0.16, 9), scrawl('#3a3b3e', 3, 0.38, 0.07, 14), scrawl('#46a07c', 4, 0.79, 0.03, 7), scrawl('#2f3033', 3, 0.9, 0.06, 13);
};
function shabby(g, w, h) {
  ground(g, w, h, '#a89a86'), (g.fillStyle = '#6d6254'), g.fillRect(w * 0.1, h * 0.08, w * 0.8, h * 0.88); (g.fillStyle = '#b5a78f'), g.fillRect(w * 0.13, h * 0.3, w * 0.33, h * 0.64), (g.fillStyle = '#3b352e'), g.fillRect(w * 0.13, h * 0.1, w * 0.74, h * 0.16), g.fillRect(w * 0.5, h * 0.3, w * 0.37, h * 0.62);
  (g.strokeStyle = '#7a6d5b'), (g.lineWidth = 2), g.beginPath(); for (let k = 0; k < 9; k++) g.moveTo(w * (0.5 + 0.045 * k), h * 0.3), g.lineTo(w * (0.5 + 0.045 * k), h * 0.92); g.stroke();
  (g.fillStyle = '#d8cfc4'), g.fillRect(w * 0.17, h * 0.4, w * 0.2, h * 0.17), (g.fillStyle = '#a4505a'), g.fillRect(w * 0.2, h * 0.47, w * 0.13, h * 0.05);
}

const BROWN = 0x866d5e, IRON = 0x24231f, PLASTER = 0xc4b9a8;
const outlet = {
  name: 'patision-h4 outlet', at: AT, seed: 30908, levels: 2, gf: 4, fh: 1.2, back: 0, first: 1, sun: true, paint: PLASTER, slab: [0.2, PLASTER],
  // The parapet counts as a storey: a house of one alone has no wall of the game that could be worn.
  worn: { W: 0.6, S: 0.4 },
  ring: [[7.46, -26.16, 0], [17.8, -24.9, 0], [12.95, -5.28, 1], [2.33, -7.1, 1]],
  frames: { S: { wall: 2 }, W: { wall: 3 }, C: { wall: 3, from: [21.2, 2.6], to: [22.85, 0.915] } },
  storeys: { 2: [[10.77, 'blind']], 3: [[19.73, 'blind']] },
  plain: [['W', 0, 7.6, -0.8, 4, 0, PLASTER, 0.6], ['W', 7.6, null, -0.8, 4, 0, BROWN, 0], ['S', 0, 8.9, -0.8, 4, 0, BROWN, 0], ['S', 8.9, null, -0.8, 4, 0, 0xb3a591, 0.8]],
  panes: [['W', 11.1, 13.2, 0, 3.3, 0.05, BIG, CLOTHES, 2], ['S', 1.6, 3.4, 0, 3.4, 0.05, BIG, CLOTHES]],
  boxes: [
    ['W', 7.25, 21.2, 3.86, 4.06, 2.45, 2.58, IRON], ['S', -1.2, 6.2, 3.86, 4.06, 2.85, 2.98, IRON], ['C', 0, 2.36, 3.86, 4.06, -0.13, -0.02, IRON],
    ['W', 7.25, 21.2, 4.06, 4.9, 2.4, 2.58, 0xdcdcd8], ['S', -1.2, 6.2, 4.06, 4.9, 2.8, 2.98, 0xdcdcd8], ['C', 0, 2.36, 4.06, 4.9, -0.18, -0.02, 0xdcdcd8],
    ...[7.4, 10.75, 13.5, 17.15, 19.5].map((u) => ['W', u, u + 0.07, 3.7, 3.9, 0, 2.5, IRON]), ...[0.2, 3.7, 6.1].map((u) => ['S', u, u + 0.07, 3.7, 3.9, 0, 2.9, IRON]),
    ['W', 0.1, 7.2, 3.7, 3.95, 0, 1.9, 0xa7aaa9], ['S', 6.3, 10.77, 3.8, 3.92, 0, 2.2, 0x57483d], ['S', 4, 5.15, 2.75, 3.4, 0, 0.4, 0xd6d3ca], ['W', 7.48, 7.95, 2.8, 3.4, 0, 0.35, 0xc9c7bf],
  ],
  floors: [false, true].flatMap((top) => [['W', [[7.25, 0], [7.25, 2.6], [21.2, 2.6], [19.73, 0]], top ? 4.08 : 3.98, top, 0x6a6258], ['W', [[19.73, 0], [21.2, 2.6], [22.85, 0.915], [22.85, 0.915]], top ? 4.08 : 3.98, top, 0x6a6258], ['S', [[0, 0], [-1.2, 3], [6.2, 3], [6.2, 0]], top ? 4.08 : 3.98, top, 0x6a6258]]),
  cloths: [['W', 7.6, 10.85, 3.85, 1.9, 1.45, 0xd9d6cd], ['W', 10.95, 14.2, 3.85, 1.9, 1.45, 0xd9d6cd], ['W', 14.3, 17.2, 3.85, 1.9, 0.75, 0xd9d6cd], ['W', 17.3, 19.7, 3.85, 1.9, 0.75, 0xd9d6cd]],
  boards: [
    ['W', 7.27, 11.45, 4.08, 4.88, 2.61, 'brand', 0.4], ['W', 11.45, 12.2, 4.08, 4.88, 2.61, 'price', 0.4], ['W', 12.2, 16.35, 4.08, 4.88, 2.61, 'greek', 0.4], ['W', 16.35, 17.1, 4.08, 4.88, 2.61, 'price', 0.4], ['W', 17.1, 21.18, 4.08, 4.88, 2.61, 'brand', 0.4],
    ['S', -1.18, 2.1, 4.08, 4.88, 3.01, 'brand', 0.4], ['S', 2.1, 2.85, 4.08, 4.88, 3.01, 'price', 0.4], ['S', 2.85, 6.18, 4.08, 4.88, 3.01, 'greek', 0.4],
    ['W', 8.05, 10.4, 0.2, 3.3, 0.06, 'one', 0.25], ['W', 13.8, 16.9, 0.2, 3.3, 0.06, 'two', 0.25], ['W', 17.4, 19, 0.2, 3.3, 0.06, 'one', 0.25], ['S', 5.9, 8, 0.2, 3.4, 0.06, 'one', 0.25],
    ['W', 0.6, 3.85, 0, 3.5, 0.06, 'left'], ['W', 4, 7.3, 0, 3.5, 0.06, 'right'], ['S', 9.1, 10.7, 0, 3.4, 0.06, 'shabby'],
    ...[[7.9, 10.6], [11.2, 13.9], [14.6, 16.9], [17.5, 19.5]].map(([a, z], k) => ['W', a, z, k < 2 ? 2.6 : 3.2, 3.75, 0, 'joys', 0, 'cloth']),
  ],
  pictures: { brand: [420, 84, italy('BRAND CLOTHES • MEN & WOMEN')], greek: [420, 84, italy('ΕΠΩΝΥΜΑ ΡΟΥΧΑ • ΑΝΔΡΙΚΑ • ΓΥΝΑΙΚΕΙΑ')], price: [80, 84, price], one: [230, 300, display(5)], two: [300, 300, display(23)], left: [320, 340, sprayed(11)], right: [320, 340, sprayed(29)], shabby: [160, 330, shabby], joys: [220, 110, joys] },
  glows: [['W', 13, 1.4, 3.6, 3, 2.2, 1.4], ['S', 3, 1.4, 3, 2.6, 2.2, 1.2]],
  street: [['clear', 'W', 15.2, 11.5, 2], ['clear', 'W', 22.8, 11.8, 2.5], ...[1, 3.4, 5.8, 8.2, 10.6, 15, 17.4, 19.8].map((u) => ['bollard', 'W', u, 4.4])],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_15': { 28091: block }, '17_14': { 30908: outlet } };
