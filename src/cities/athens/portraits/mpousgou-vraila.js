// Μπούσγου with Αρ. Βραΐλα. Measured on Mapillary 368577392135844, 799025597783647, 1093468107939728 (July 2022) and 3285130048372249 (August 2022).
// The newer ones, 1175550300717547, 2172769109833547, 1842995009823738 and 1063801239290252 (May 2025), are blurred night drives: they give the Βραΐλα side and its trees, no more.
// The acting school stands back under the first balcony on both streets and round the corner, so its ground floor is on frames of its own.
import { BIG, DOOR, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [478, -1876];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Sprayed strokes that look like letters and are none. */
const scrawl = (g, x, y, w, h, n, col, thick, seed) => {
  const r = dice(seed), a = w / n; (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round'), (g.lineJoin = 'round'), g.beginPath();
  for (let k = 0; k < n; k++) { g.moveTo(x + a * (k + 0.1), y + h * (0.1 + 0.3 * r())); for (let j = 0; j < 3; j++) g.lineTo(x + a * (k + 0.1 + 0.7 * r()), y + h * r()); }
  g.stroke();
};
const tag = (back, fill, line, n, seed) => (g, w, h) => {
  ground(g, w, h, back); const r = dice(seed), a = w / n;
  for (let k = 0; k < n; k++) { g.beginPath(), g.ellipse(a * (k + 0.5), h * (0.45 + 0.1 * r()), a * 0.52, h * (0.36 + 0.06 * r()), 0.5 * r() - 0.25, 0, 7), (g.fillStyle = fill), g.fill(), (g.strokeStyle = line), (g.lineWidth = h * 0.045), g.stroke(); }
  scrawl(g, w * 0.04, h * 0.25, w * 0.92, h * 0.45, n, line, h * 0.04, seed + 3);
};
const shutter = (col, dark, frame) => (g, w, h) => { ground(g, w, h, frame); (g.fillStyle = col), g.fillRect(6, 6, w - 12, h - 12), (g.fillStyle = dark); for (let y = 10; y < h - 8; y += 6) g.fillRect(6, y, w - 12, 2); g.fillRect(w / 2 - 2, 6, 4, h - 12); };

const TEAL = '#1f8580', WINE = 0x6b2338, SLATE = '#59616b';
function stage(g, w, h) {
  const m = w / 6.92, Y = (y) => h - (y / 4.4) * h; ground(g, w, h, SLATE);
  for (const x of [0.8, 2.5]) {
    (g.fillStyle = '#e4e1da'), g.fillRect(x * m, Y(2.45), 0.85 * m, 2.35 * m), (g.fillStyle = '#17191c'), g.fillRect((x + 0.09) * m, Y(2.36), 0.67 * m, 2.2 * m);
    (g.fillStyle = x < 1 ? '#d8d5c4' : '#b4552f'), g.fillRect((x + 0.17) * m, Y(1.95), 0.5 * m, 0.62 * m), (g.fillStyle = '#777'); for (let k = 0; k < 4; k++) g.fillRect((x + 0.22) * m, Y(1.85 - 0.12 * k), 0.38 * m, 3);
  }
  (g.fillStyle = TEAL), g.fillRect(3.8 * m, 0, 2.7 * m, Y(0.35)), (g.fillStyle = '#176a6b'), g.fillRect(3.8 * m, 0, 0.35 * m, Y(0.35));
  const blob = (x, y, a, b, turn, col) => { g.beginPath(), g.ellipse(x * m, Y(y), a * m, b * m, turn, 0, 7), (g.fillStyle = col), g.fill(), (g.strokeStyle = '#20282c'), (g.lineWidth = 2), g.stroke(); };
  // the painted figure of the stage: a white costume with a wide skirt, above a smaller one in checks
  blob(5.35, 4.05, 0.24, 0.27, 0.2, '#ddd8cd'), blob(5.3, 3.55, 0.36, 0.36, 0, '#e9e5dc'), blob(5.5, 3, 0.75, 0.42, -0.1, '#e9e5dc'), blob(4.75, 3.6, 0.42, 0.1, -0.7, '#e9e5dc');
  (g.fillStyle = '#8b2f3c'); for (let k = 0; k < 6; k++) g.fillRect((4.88 + 0.21 * k) * m, Y(3.02), 0.1 * m, 0.22 * m); for (const x of [5.3, 5.62]) (g.fillStyle = '#e9e5dc'), g.fillRect(x * m, Y(2.62), 0.13 * m, 0.45 * m);
  blob(4.55, 1.95, 0.17, 0.2, 0, '#ddd8cd'), blob(4.6, 1.5, 0.28, 0.32, 0.3, '#e9e5dc');
  for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) (g.fillStyle = (i + j) % 2 ? '#8d3440' : '#e9e5dc'), g.fillRect((4.35 + 0.12 * i + 0.03 * j) * m, Y(1.25 - 0.12 * j), 0.12 * m, 0.12 * m);
  scrawl(g, 5.1 * m, Y(1.7), 1.2 * m, 0.5 * m, 5, '#5cc7b6', 3, 7), scrawl(g, 5.2 * m, Y(0.95), 1.1 * m, 0.4 * m, 5, '#203a44', 3, 9);
}
function corner(g, w, h) { ground(g, w, h, TEAL), (g.fillStyle = '#17696a'), g.fillRect(0, 0, w * 0.3, h); (g.fillStyle = '#e6e2d9'), g.fillRect(w * 0.62, h * 0.42, w * 0.2, h * 0.4); (g.fillStyle = '#2a3338'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.64 + 0.035 * k), h * 0.46, 4, h * 0.32); scrawl(g, w * 0.06, h * 0.35, w * 0.48, h * 0.35, 6, '#d9dcd8', 4, 21); }
function painted(g, w, h) {
  ground(g, w, h, '#6d6b69'); for (const [a, b, c] of [[0, 0.34, '#2a8e98'], [0.34, 0.6, '#7d7a80'], [0.6, 1, '#6c5688']]) (g.fillStyle = c), g.fillRect(w * a, h * 0.25, w * (b - a), h * 0.75);
  tagOn(g, w * 0.02, h * 0.36, w * 0.3, h * 0.52, '#c9d3d3', 31), tagOn(g, w * 0.63, h * 0.38, w * 0.33, h * 0.5, '#b4a6c4', 33), scrawl(g, w * 0.37, h * 0.4, w * 0.2, h * 0.4, 6, '#c9bf3e', 4, 35);
}
function tagOn(g, x, y, w, h, col, seed) { scrawl(g, x, y, w, h, 5, '#25262b', h * 0.24, seed), scrawl(g, x, y, w, h, 5, col, h * 0.15, seed); }
function school(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#5c5148'), f.addColorStop(0.5, '#3b3634'), f.addColorStop(1, '#23211f'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#1a1817'), g.fillRect(w * 0.1, h * 0.2, w * 0.13, h * 0.26), g.fillRect(w * 0.22, h * 0.26, w * 0.07, h * 0.14), g.fillRect(w * 0.13, h * 0.46, w * 0.03, h * 0.4), (g.fillStyle = '#8f8475'), g.beginPath(), g.arc(w * 0.29, h * 0.33, h * 0.085, 0, 7), g.fill();
  says(g, 'ΣΧΟΛΗ ΥΠΟΚΡΙΤΙΚΗΣ', w * 0.53, h * 0.62, w * 0.5, 'plain', h * 0.15, '#f1ede6', 800), says(g, 'ΣΤΗΝ ΚΑΜΕΡΑ', w * 0.53, h * 0.78, w * 0.4, 'plain', h * 0.15, '#f1ede6', 800);
  (g.fillStyle = 'rgba(240,235,228,.6)'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.3 + 0.052 * k), h * 0.91, w * 0.04, 3);
}

const CONCRETE = 0xd3cbbb, CREAM = 0xdcc9a4, GREEN = 0x1b8a63;
const DECKS = [0, 1, 2, 3, 4, 5].map((k) => 4.5 + 3 * k);
/** The long balconies: [front, from, to, how much higher, so that floors that cross at the bend do not flicker, windows]. */
const SIDES = [['B', -0.22, 7.85, 0, 3], ['C', -0.22, 3.97, 0.02, 1], ['V', 0.1, 25.67, 0, 9]];
const theatre = {
  name: 'mpousgou-vraila theatre', at: AT, seed: 31672, levels: 7, gf: 4.5, fh: 3, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.24, CONCRETE],
  // not the style of flats, though it is that: the number of this house makes the game put a scaffold before those, so its balconies are made by hand
  style: 2,
  ring: [[2.5, 16.8, 1], [3.85, 9, 1], [6.1, 6, 1], [29, -5.1, 0], [33.5, 4.3, 2], [21.7, 11.2, 1], [20.4, 19.9, 2], [8.8, 17.4, 0]],
  frames: { B: { wall: 0 }, C: { wall: 1 }, V: { wall: 2 }, Y: { wall: 5 }, A: { wall: 0, from: [1, -1.8], to: [7.92, -1.8] }, I: { wall: 1, from: [-0.374, -2.43], to: [3.82, -2.05] }, L: { wall: 2, from: [0, -2], to: [24, -2] }, end: { wall: 0, from: [7.92, -1.8], to: [7.92, 0] }, far: { wall: 2, from: [0, 0], to: [0, -2] } },
  storeys: { 0: [[7.92, 'blind']], 1: [[3.75, 'blind']], 2: [[25.45, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.5, 0, 0x59616b], ['I', 0, null, -0.8, 4.5, 0, 0x59616b], ['L', 0, null, -0.8, 4.5, 0, 0x4d4a47], ['end', 0, null, -0.8, 4.5, 0, 0xcdb994], ['far', 0, null, -0.8, 4.5, 0, 0xcdb994], ['Y', 0, null, -0.8, 4.5, 0, CREAM]],
  panes: [['L', 1, 4.6, 0.2, 3, 0.05, BIG, SMALL, 2], ['L', 5.8, 7.3, 0, 2.6, 0.05, DOOR], ['L', 8.6, 12, 0.6, 3, 0.05, BIG, SMALL, 2],
    ...SIDES.flatMap(([f, a, z, , n]) => DECKS.slice(0, 5).map((y, k) => [f, a + 0.8, z - 0.8, y + 0.1, y + 2.45, 0.04, WINDOW, 0, n, k + 1]))],
  boxes: [['B', 0.3, 4.6, 2.75, 4.48, -1.78, -0.35, 0x59616b], ['I', 0.05, 4.1, 2.35, 2.95, 0, 0.35, 0x4c5a72], ...[2.6, 8, 13.4, 18.8].map((u) => ['V', u, u + 0.5, -0.8, 4.5, -0.65, -0.15, 0xc9b27a]),
    ...SIDES.flatMap(([f, a, z, up]) => DECKS.flatMap((y) => [[f, a, z, y - 0.2 + up, y + 0.02 + up, 0, 0.85, CONCRETE], [f, a, z, y - 0.2 + up, y + 0.8 + up, 0.85, 0.95, CONCRETE]]))],
  floors: [['B', [[-0.1, 0], [7.92, 0], [7.92, -1.85], [0.9, -1.85]], 4.47, false, 0xb3aa99], ['C', [[0, 0], [3.75, 0], [3.85, -2.1], [-0.4, -2.45]], 4.46, false, 0xb3aa99], ['V', [[0, 0], [25.45, 0], [24.1, -2.05], [0, -2.05]], 4.47, false, 0xb3aa99]],
  rails: SIDES.flatMap(([f, a, z, up]) => DECKS.map((y) => [f, a, z, y + 0.8 + up, 0.35, 0.9, 'bars', 0x4a4038])),
  cloths: [['B', 0.1, 7.7, 10.15, 1.5, 0.9, GREEN], ['B', 0.1, 7.7, 13.15, 1.5, 1.2, GREEN], ['C', 0.2, 3.5, 10.15, 1.4, 1, 0x22a06f], ['C', 0.2, 3.5, 13.15, 1.4, 0.7, 0x22a06f], ['V', 17.5, 25, 10.15, 1.5, 0.8, GREEN], ['V', 9, 17, 7.15, 1.5, 0.8, 0x2b5f55], ['V', 9, 17, 13.15, 1.5, 0.8, GREEN], ['V', 1, 8.6, 10.15, 1.5, 0.6, 0x2b5f55], ['V', 17.5, 25, 16.15, 1.4, 0.4, GREEN]],
  rounds: [['A', 0.36, 0.1, 0.33, -0.4, 4.45, WINE], ['A', 3.55, 0.1, 0.25, -0.4, 4.45, WINE], ['A', 6.62, 0.1, 0.27, -0.4, 4.45, WINE], ['I', 3.0, 0.15, 0.4, -0.4, 4.45, WINE]],
  boards: [['A', 0, 6.92, 0, 4.4, 0.05, 'stage'], ['I', 0.1, 2.6, 0, 2.33, 0.05, 'corner'], ['B', 0.4, 4.1, 3.25, 4.44, -0.31, 'school', 0.12], ['L', 13, 23.8, 0, 2.6, 0.05, 'painted']],
  pictures: { stage: [623, 396, stage], corner: [250, 233, corner], school: [407, 131, school], painted: [620, 149, painted] },
  street: [['clear', 'V', 6.2, 5, 2, 'tree'], ['clear', 'V', 15.7, 4.8, 2, 'tree'], ['mulberry', 'V', 21.5, 3.9, 0.8], ['bush', 'V', 16.6, 3.8, 1.3], ['bush', 'V', 13.6, 3.8, 1.2], ['mulberry', 'V', 9.4, 3.9, 0.9]],
  glows: [['B', 2.4, 0.4, 2.4, 2, 2, 0.8]],
};

const PINK = 0xe0a596, PINKS = '#e0a596';
const porthole = (g, w, h) => { ground(g, w, h, PINKS); const c = w / 2; for (const [r, col] of [[0.49, '#c98f83'], [0.42, '#e9dcd2'], [0.37, '#5f6c70']]) (g.fillStyle = col), g.beginPath(), g.arc(c, c, w * r, 0, 7), g.fill(); (g.fillStyle = '#d8d2c8'), g.fillRect(c - 2, w * 0.14, 4, w * 0.72), g.fillRect(w * 0.14, c - 2, w * 0.72, 4); };
const red = (g, w, h) => { ground(g, w, h, PINKS), scrawl(g, w * 0.03, h * 0.05, w * 0.92, h * 0.27, 19, '#c4302b', 3, 41), scrawl(g, w * 0.22, h * 0.42, w * 0.55, h * 0.2, 11, '#c4302b', 3, 43), scrawl(g, w * 0.02, h * 0.62, w * 0.42, h * 0.3, 7, '#d99233', 5, 45), scrawl(g, w * 0.66, h * 0.7, w * 0.32, h * 0.24, 8, '#c4302b', 3, 47); };
const iron = (g, w, h) => { ground(g, w, h, '#2b2320'), (g.strokeStyle = '#6b5a4c'), (g.lineWidth = 2), g.beginPath(); for (let x = -h; x < w; x += 12) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(), g.strokeRect(3, 3, w - 6, h - 6), g.strokeRect(w * 0.62, 3, 2, h - 6); };
const pink = {
  name: 'mpousgou-vraila pink', at: AT, seed: 31669, levels: 2, gf: 4.2, fh: 3.4, back: 0, first: 1, paint: PINK, slab: [0.2, 0xd39a8c], worn: 0.25,
  ring: [[1, 24.7, 1], [2.5, 16.8, 0], [8.8, 17.4, 2], [8.3, 20.5, 2], [12.5, 21.7, 0], [11.6, 26.5, 0]],
  frames: { P: { wall: 0 } },
  storeys: { 0: [[8.04, 'blind']] },
  plain: [['P', 0, null, -0.8, 4.2, 0, PINK]],
  panes: [['P', 1.3, 3, 4.35, 6.7, 0.04, WINDOW, 0, 1, 1]],
  boxes: [
    ['P', 0.6, 3.8, 3.7, 4.3, 0, 1.1, PINK], ['P', 4, 6.6, 4.2, 4.95, 0, 0.4, PINK], ['P', 4, 6.6, 6.95, 7.5, 0, 0.4, PINK], ['P', 4, 4.25, 4.95, 6.95, 0, 0.4, PINK], ['P', 6.35, 6.6, 4.95, 6.95, 0, 0.4, PINK], ['P', 4.25, 6.35, 4.95, 6.95, 0, 0.03, 0x5b3a33],
    ['P', 6.7, 7.95, 4.6, 6.9, 0, 0.03, 0x6e3a3c], ['P', 4.2, 6.6, 2.1, 2.22, 0, 0.6, 0xcfc3b2], ['P', 6.75, 8.04, 2.25, 2.37, 0, 0.6, 0xcfc3b2], ['P', 4.3, 4.5, -0.4, 2.1, 0, 0.12, 0xc9a973], ['P', 5.6, 6, -0.4, 2.1, 0, 0.12, 0xc9a973], ['P', 4.4, 5.7, -0.4, 0.12, 0, 0.35, 0xcfc8ba],
    ['P', 0.3, 1.8, 0.08, 0.36, 0, 0.04, 0x94613a], ['P', 2, 2.5, 0.05, 0.36, 0, 0.03, 0x2a211e], ['P', 2.7, 3.2, 0.05, 0.36, 0, 0.03, 0x2a211e], ['P', 0, 8.04, 7.5, 7.75, 0, 0.12, 0xd39a8c],
  ],
  rails: [['P', 0.65, 3.75, 4.3, 0.8, 1.04, 'ornate', 0x3d4a45]],
  cloths: [['P', 1, 3.4, 6.9, 1.2, 0.6, 0xe6e2d8]],
  boards: [['P', 1.05, 3.25, 1.8, 3.05, 0.06, 'blind'], ['P', 4.6, 5.4, 2.85, 3.65, 0.03, 'hole'], ['P', 6.9, 7.7, 2.9, 3.7, 0.03, 'hole'], ['P', 4.5, 5.6, 0.12, 2.08, 0.05, 'iron'], ['P', 6.95, 7.75, 0, 2.2, 0.05, 'wood'], ['P', 1.1, 4.2, 0.55, 1.65, 0.03, 'red'], ['P', 0.2, 0.6, 2.5, 2.8, 0.04, 'street']],
  pictures: { blind: [200, 114, shutter('#d9d6cc', '#a9a69c', '#c9beb2')], hole: [90, 90, porthole], iron: [100, 178, iron], wood: [72, 198, (g, w, h) => { ground(g, w, h, '#4a2119'), (g.fillStyle = '#9fb0b0'), g.fillRect(w * 0.55, h * 0.08, w * 0.3, h * 0.84); }], red: [341, 121, red], street: [48, 36, (g, w, h) => { ground(g, w, h, '#1f4b97'), (g.fillStyle = '#dfe6ee'), g.fillRect(6, 9, 36, 4), g.fillRect(9, 18, 30, 7); }] },
};

const MAUVE = 0xb98186, waves = (g, w, h) => { ground(g, w, h, '#c98f96'); for (let k = 0; k < 7; k++) { (g.strokeStyle = ['#3f8f78', '#e6ddd4', '#2b2b2f'][k % 3]), (g.lineWidth = h * 0.07), g.beginPath(); for (let x = -10; x <= w + 10; x += 8) g.lineTo(x, h * (0.12 + 0.13 * k) + Math.sin(x / 26 + k * 0.7) * h * 0.09); g.stroke(); } };
const mauve = {
  name: 'mpousgou-vraila mauve', at: AT, seed: 31660, levels: 6, gf: 3.8, fh: 3.1, back: 0, first: 1, paint: MAUVE, slab: [0.22, 0xc49397],
  flats: { rail: 'ornate', iron: 0xd9d5cf, cloth: false },
  ring: [[8.9, 40.6, 1], [-1.6, 38.9, 1], [-2.7, 36.4, 1], [1, 24.7, 0], [11.6, 26.5, 0]],
  frames: { S: { wall: 0 }, K: { wall: 1 }, M: { wall: 2 } },
  storeys: { 0: [[5.3, 'flats'], [10.64, 'flats']], 1: [[2.73, 'flats']], 2: [[3.4, 'blind'], [7.4, 'flats'], [12.27, 'flats']] },
  plain: ['S', 'K', 'M'].map((f) => [f, 0, null, -0.8, 3.8, 0, 0xa98a86, 0.3]),
  boards: [...[0, 1, 2, 3, 4].map((k) => ['M', 1, 2.4, 4.7 + 3.1 * k, 6.2 + 3.1 * k, 0.04, 'slats']), ...[1.2, 4.6, 8.6].map((u) => ['M', u, u + 1.2, 1.85, 3.2, 0.04, 'slats']), ['S', 2.2, 3.6, 1.95, 3.3, 0.04, 'slats'], ['S', 6.6, 8, 1.95, 3.3, 0.04, 'slats'],
    ['M', 0.5, 3, 0.35, 1.7, 0.04, 'silver'], ['M', 3.2, 7, 0.2, 1.75, 0.04, 'yellow'], ['K', 0.1, 2.63, 0.1, 1.8, 0.04, 'waves'], ['S', 0.1, 5, 0.1, 1.85, 0.04, 'waves']],
  panes: [],
  boxes: [['K', 0.9, 1.75, 2.5, 3.1, 0, 0.35, 0xd8d8d2]],
  pictures: { slats: [110, 124, shutter('#8b98a3', '#66727d', '#b9a9a6')], silver: [250, 135, tag('#a98a86', '#c9cbc9', '#1d1e20', 5, 51)], yellow: [360, 147, tag('#6b2f63', '#d3b13e', '#5b1f52', 5, 53)], waves: [400, 143, waves] },
};

// pictures do not take the shade that lies under the balconies of Μπούσγου, so those on that side are painted darker
const GREY = 0x8f8a88, GREYS = '#8f8a88', SHADE = '#5f5b5a';
const cellar = (g, w, h) => { ground(g, w, h, '#33271f'), (g.fillStyle = '#6a5140'); for (let x = 5; x < w - 6; x += 12) g.fillRect(x, 5, 7, h - 10); };
const grille = (g, w, h) => { ground(g, w, h, '#4d5052'), (g.strokeStyle = '#96938d'), (g.lineWidth = 3), g.beginPath(); for (let x = 4; x < w; x += 13) g.moveTo(x, 0), g.lineTo(x + 6, h / 2), g.lineTo(x, h); g.stroke(), g.strokeRect(2, 2, w - 4, h - 4), g.strokeRect(2, h / 2, w - 4, 1); };
const grey = {
  name: 'mpousgou-vraila grey', at: AT, seed: 31657, levels: 5, gf: 5, fh: 3.15, back: 0, first: 1, paint: GREY, slab: [0.24, 0xc9c6c0], worn: 0.15,
  flats: { rail: 'bars', iron: 0xd6d3cc, cloth: 0x8b7f78, stripes: false },
  ring: [[-43.9, 53.7, 1], [-42.7, 45.8, 1], [-18.2, 20.4, 1], [-8.3, 22.5, 1], [-10.6, 36.4, 0], [-24.7, 34.2, 2], [-26.1, 43.6, 2], [-26.8, 45.2, 2], [-31.9, 50.5, 2], [-32.5, 55.9, 0]],
  frames: { X: { wall: 0 }, W: { wall: 1 }, R: { wall: 2 }, Q: { wall: 3 } },
  storeys: { 0: [[7.9, 'flats']], 1: [[7, 'flats'], [14, 'flats'], [21, 'flats'], [28, 'flats'], [35.2, 'flats']], 2: [[0.6, 'blind'], [4.6, 'blind'], [10.1, 'flats']], 3: [[1.4, 'blind'], [7.8, 'flats'], [14.08, 'flats']] },
  plain: [...['X', 'W', 'R'].map((f) => [f, 0, null, -0.8, 5, 0, GREY, 0.15]), ['Q', 0, null, -0.8, 5, 0, 0xa39d99]],
  panes: [['R', 1.3, 2.6, 2.95, 4.35, 0.04, WINDOW, 0, 1, 1], ['R', 7.6, 8.6, 3.2, 4.3, 0.04, WINDOW, 0, 1, 1], ['W', 1, 2.1, 0.2, 3, 0.05, DOOR], ...[4, 9, 14, 19, 24, 29].map((u) => ['W', u, u + 1.4, 2.8, 4.3, 0.04, WINDOW, 0, 1, 1]), ['X', 2, 3.4, 2.8, 4.3, 0.04, WINDOW, 0, 1, 1], ['X', 5, 6.4, 2.8, 4.3, 0.04, WINDOW, 0, 1, 1]],
  boxes: [['R', 3.2, 4.1, 4.1, 4.7, 0, 0.4, 0xd5d3cc], ['Q', 3.9, 4.9, 4.15, 4.75, 0, 0.4, 0xd5d3cc], ['Q', 5.9, 6.4, 0.7, 1.35, 0, 0.03, 0x2b2422], ['R', 6.2, 6.8, 0.9, 1.5, 0, 0.03, 0x2b2422], ['Q', 8.4, 10.1, -0.4, 0.3, 0, 0.35, 0x9a948c], ['Q', 11.8, 13.5, -0.4, 0.3, 0, 0.35, 0x9a948c]],
  boards: [...[0, 1, 2, 3].map((k) => ['R', 1.7, 3.3, 5.9 + 3.15 * k, 7.4 + 3.15 * k, 0.04, 'blind']), ['Q', 2.4, 3.7, 2.65, 4.2, 0.05, 'grille'], ['Q', 8.7, 10, 2.65, 4.2, 0.05, 'grille'], ['Q', 12, 13.3, 2.65, 4.2, 0.05, 'dim'],
    ...[2.1, 8.6, 12].map((u) => ['Q', u, u + 1.3, 0.4, 1.35, 0.04, 'cellar']), ['R', 1.4, 2.5, 0.5, 1.35, 0.04, 'cellar'], ['Q', 8.2, 13.8, 1.42, 2.6, 0.04, 'long'], ['R', 0.1, 3.7, 1.5, 2.85, 0.04, 'round'], ['R', 8, 9.9, 1.5, 2.95, 0.04, 'round'], ['Q', 2.3, 5.6, 1.6, 2.4, 0.04, 'faint']],
  pictures: { blind: [130, 130, shutter('#b5ada2', '#8a8278', '#dedbd4')], dim: [110, 130, shutter('#8d877e', '#6a645c', '#a5a29b')], grille: [110, 130, grille], cellar: [110, 80, cellar], long: [560, 118, tag(SHADE, '#8f8b8c', '#2a1f25', 6, 61)], round: [360, 135, tag(GREYS, '#b9bdbf', '#17181a', 6, 63)], faint: [297, 72, (g, w, h) => { ground(g, w, h, SHADE), scrawl(g, 6, 5, w - 12, h * 0.4, 12, '#2f2a33', 3, 65), scrawl(g, 6, h * 0.55, w * 0.6, h * 0.35, 9, '#77707a', 2, 67); }] },
  street: [['palm', 'R', 0.9, 5, 0.55], ['palm', 'R', 0.6, 8.4, 0.45], ['bush', 'R', 1.4, 3.6, 0.9], ['bush', 'R', 3.6, 6, 1.4], ['mulberry', 'Q', 6, 2.4, 0.6]],
};

export const PORTRAITS = { '19_19': { 31672: theatre, 31669: pink, 31660: mauve, 31657: grey } };
