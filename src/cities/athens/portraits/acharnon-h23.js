// Αχαρνών, the grey block with the red triangle. Measured on Mapillary 1408284429616980 and 1047325406137244 (February 2022), with 384995189837283 and 330390859072460 for the side wall and the pavement.
// The map has the front 2.9 m too far to the left: there the photographs show a low shutter between the block and its neighbour, and the front ends 2.1 m further right.
import { ground, says } from './draw.js';

const AT = [-387, -5205];
const RED = '#c2271f', GREY = '#4d5053', DARK = '#36383a';
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const W = 26.55, FOOT = 5.4, TOP = 20.7;
function triangle(g, w, h) {
  const X = (u) => (u / W) * w, Y = (y) => h - ((y - FOOT) / (TOP - FOOT)) * h, r = dice(7);
  ground(g, w, h, GREY);
  (g.fillStyle = RED), g.beginPath(), g.moveTo(X(13.66), Y(20.8)), g.lineTo(X(22.9), Y(FOOT)), g.lineTo(X(3.7), Y(FOOT)), g.fill();
  (g.fillStyle = 'rgba(25,25,28,.3)'); for (const y of [9.2, 10.2, 13.4, 17]) g.fillRect(0, Y(y), w, 1);
  for (let k = 0; k < 26; k++) (g.fillStyle = 'rgba(205,205,200,.13)'), g.fillRect(w * r(), 0, 2 + 3 * r(), 6 + 12 * r());
  (g.fillStyle = DARK), g.fillRect(X(0.5), Y(13.1), X(3.4), Y(5.6) - Y(13.1));
}

const words = (text, size, col) => (g, w, h) => { ground(g, w, h, DARK); says(g, text, -9999, 0, w, 'plain', size, col, 800); const wide = (w * 0.985) / g.measureText(text).width; g.save(), g.translate(w / 2, h * 0.54), g.scale(wide, 1), g.fillText(text, 0, 0), g.restore(); };
/** Strip windows in white aluminium, most with pale curtains drawn: the glass of the game would look too new here. */
const strip = (n, seed) => (g, w, h) => {
  const r = dice(seed), b = w / n; ground(g, w, h, '#30373b');
  for (let k = 0; k < n; k++) for (const half of [0, 1]) {
    const x = b * (k + half / 2), c = r(); if (c < 0.62) (g.fillStyle = ['#9aa09c', '#aeb0a8', '#848c8c'][Math.floor(r() * 3)]), g.fillRect(x, 0, b / 2, h * (c < 0.45 ? 1 : 0.6));
    (g.fillStyle = 'rgba(40,46,50,.25)'); for (let v = 3; v < b / 2; v += 6) g.fillRect(x + v, 0, 1.5, h);
  }
  (g.fillStyle = '#c9cccb'); for (let k = 0; k <= n; k++) g.fillRect(k * b - 2, 0, 4, h); for (let k = 0; k < n; k++) g.fillRect((k + 0.5) * b - 1, 0, 2, h); g.fillRect(0, 0, w, 3), g.fillRect(0, h - 3, w, 3), g.fillRect(0, 0, 3, h), g.fillRect(w - 3, 0, 3, h);
};
/** The small line: the dots between the trades are red. */
const trades = (list, last) => (g, w, h) => {
  ground(g, w, h, DARK); const b = w / list.length;
  list.forEach((t, k) => { says(g, t, b * (k + 0.48), h * 0.54, b * 0.86, 'plain', h * 0.66, '#c9cbcb'); if (!last || k < list.length - 1) (g.fillStyle = RED), g.beginPath(), g.arc(b * (k + 1) - 6, h * 0.54, 4, 0, 7), g.fill(); });
};

function checks(g, w, h) {
  ground(g, w, h, '#8f1d18'); const a = w / 6, b = h / 8;
  for (let y = 0; y < 8; y++) for (let x = 0; x < 6; x++) (g.fillStyle = (x * 5 + y * 3 + x * y) % 7 < 3 ? '#191a1c' : '#c92b22'), g.fillRect(x * a + 3, y * b + 3, a - 6, b - 6);
  (g.fillStyle = '#e4e4e0'), g.fillRect(w * 0.27, h * 0.36, w * 0.24, h * 0.26);
  (g.strokeStyle = '#b32620'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.39, h * 0.53, w * 0.075, 0, 7), g.stroke(), says(g, 'P', w * 0.39, h * 0.535, w * 0.1, 'plain', w * 0.1, '#222222');
}
function entrance(g, w, h) {
  ground(g, w, h, '#3b3e40'); const Y = (y) => h - (y / 4) * h;
  // its red lettering cannot be read on any photograph
  (g.fillStyle = '#a3231d'); for (let k = 0; k < 7; k++) g.fillRect(w * (0.45 + 0.055 * k), Y(3.1), w * 0.035, h * 0.045);
  (g.fillStyle = '#16191b'), g.fillRect(0, Y(2.55), w, h);
  for (let k = 0; k < 4; k++) (g.fillStyle = 'rgba(165,180,185,.2)'), g.fillRect(w * (0.05 + 0.25 * k), Y(2.4), w * 0.12, h * 0.3);
  (g.fillStyle = RED), g.fillRect(0, Y(1), w, 7), g.fillRect(0, Y(0.28), w, h); for (let k = 0; k <= 4; k++) g.fillRect((w - 6) * (k / 4), Y(1), 6, h);
  (g.fillStyle = '#e2e2dd'), g.fillRect(w * 0.3, Y(1.35), w * 0.14, h * 0.07);
}

/** What all the shop windows share: dark inside, lamps, shelves, frame with a transom. */
function inside(g, w, h, seed, bars) {
  const f = g.createLinearGradient(0, 0, 0, h), r = dice(seed); f.addColorStop(0, '#3a4242'), f.addColorStop(0.35, '#22282a'), f.addColorStop(1, '#3d3a36'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(240,244,235,.75)'); for (let k = 0; k < w / 60; k++) g.fillRect(w * r(), h * (0.25 + 0.12 * r()), 22, 3);
  for (let k = 0; k < w / 9; k++) (g.fillStyle = ['#8d3a34', '#a69d8d', '#4d6672', '#6d5a46', '#2e3336'][k % 5]), g.fillRect(w * r(), h * (0.55 + 0.1 * (k % 4)), 8 + 16 * r(), h * 0.07);
  return () => { (g.fillStyle = '#74797b'); for (const b of bars) g.fillRect(b * (w - 6), 0, 6, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h * 0.2, w, 6), g.fillRect(0, h - 7, w, 7); };
}
const dummy = (g, x, y, s, col) => { (g.fillStyle = '#c9c2b8'), g.beginPath(), g.arc(x, y, s * 0.1, 0, 7), g.fill(), (g.fillStyle = col), g.fillRect(x - s * 0.17, y + s * 0.12, s * 0.34, s * 0.5), (g.fillStyle = '#25272b'), g.fillRect(x - s * 0.12, y + s * 0.62, s * 0.24, s * 0.55); };
function outlet(g, w, h) {
  const frame = inside(g, w, h, 5, [0, 1]);
  (g.fillStyle = '#3d9a3f'), g.fillRect(6, h * 0.23, w * 0.84, h * 0.4), (g.fillStyle = '#8e1c22'), g.fillRect(w * 0.53, 0, w * 0.09, h * 0.9);
  says(g, 'OUTLET STORE', w * 0.42, h * 0.3, w * 0.5, 'plain', h * 0.075, '#f1f3ee', 800);
  ['#5b2228', '#22252b', '#7c7f83', '#2c3346', '#26282b', '#8b2a2a', '#33363a'].forEach((c, k) => dummy(g, w * (0.1 + 0.125 * k), h * (0.43 + 0.03 * (k % 2)), h * 0.36, c));
  (g.fillStyle = '#d2a52c'), g.fillRect(w * 0.42, h * 0.78, w * 0.12, h * 0.15), frame();
}
function bazaar(g, w, h) {
  const frame = inside(g, w, h, 11, [0, 1]);
  (g.fillStyle = '#a06a3a'), g.fillRect(w * 0.12, h * 0.26, w * 0.7, h * 0.24);
  says(g, 'BAZAAR', w * 0.36, h * 0.29, w * 0.4, 'plain', h * 0.075, '#f0efe9');
  for (const [t, x, y] of [['ΜΟΚΕΤΕΣ', 0.52, 0.4], ['ΧΑΛΙΑ', 0.7, 0.49]]) g.save(), g.translate(w * x, h * y), g.rotate(-0.3 * (x < 0.6 ? 1 : -0.5)), says(g, t, 0, 0, w * 0.4, 'plain', h * 0.06, '#f0efe9'), g.restore();
  frame();
}
function offers(g, w, h) {
  const frame = inside(g, w, h, 31, [0, 0.455, 0.73, 1]);
  (g.fillStyle = '#4e9b4a'), g.fillRect(w * 0.07, h * 0.4, w * 0.13, h * 0.42), dummy(g, w * 0.06, h * 0.45, h * 0.36, '#7a2a2e'), dummy(g, w * 0.23, h * 0.44, h * 0.36, '#b8b2a6'), dummy(g, w * 0.32, h * 0.47, h * 0.36, '#93343a');
  says(g, 'ΠΡΟΣΦΟΡΕΣ', w * 0.24, h * 0.27, w * 0.24, 'plain', h * 0.06, '#f0efe9');
  (g.fillStyle = '#e8e8e4'), g.fillRect(w * 0.78, h * 0.6, w * 0.04, h * 0.09), g.fillRect(w * 0.84, h * 0.56, w * 0.04, h * 0.09), frame();
}
function goods(g, w, h) {
  const frame = inside(g, w, h, 47, [0, 0.3, 0.62, 1]);
  (g.strokeStyle = 'rgba(200,205,205,.5)'), (g.lineWidth = 2); for (let k = 0; k < 4; k++) g.beginPath(), g.moveTo(0, h * (0.56 + 0.1 * k)), g.lineTo(w, h * (0.56 + 0.1 * k)), g.stroke();
  for (const [x, y] of [[0.22, 0.28], [0.56, 0.27], [0.56, 0.41], [0.7, 0.28], [0.93, 0.28], [0.93, 0.42]]) {
    (g.fillStyle = '#eceeed'), g.beginPath(), g.arc(w * x, h * y, h * 0.06, 0, 7), g.fill();
    (g.strokeStyle = '#3b3f42'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * x - h * 0.025, h * (y - 0.025)), g.lineTo(w * x + h * 0.025, h * (y + 0.03)), g.stroke();
  }
  (g.fillStyle = '#c3262b'), g.fillRect(w * 0.36, h * 0.25, w * 0.15, h * 0.13), (g.fillStyle = '#f0dcdc'); for (let k = 0; k < 3; k++) g.fillRect(w * 0.38, h * (0.275 + 0.035 * k), w * 0.11, 4);
  frame();
}
const scribble = (g, w, h, col, seed, wide) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath(), g.moveTo(w * 0.05, h * 0.5); for (let k = 1; k < 13; k++) g.quadraticCurveTo(w * (0.07 * k), h * r(), w * (0.05 + 0.07 * k), h * (0.15 + 0.7 * r())); g.stroke(); };
const shutter = (g, w, h) => { ground(g, w, h, '#bfb78f'); (g.fillStyle = '#968f6c'); for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 2); scribble(g, w, h, '#5f8aa0', 9, 2), scribble(g, w, h, '#a9705c', 15, 2); };
const tag = (g, w, h) => { ground(g, w, h, '#b9b5aa'); (g.fillStyle = '#1d1d1e'); for (let k = 0; k < 7; k++) g.fillRect(w * (0.02 + 0.14 * k), h * 0.04, w * 0.08, h * 0.92), g.fillRect(w * (0.02 + 0.14 * k), h * (k % 3 ? 0.04 : 0.6), w * 0.13, h * 0.2); scribble(g, w, h, '#b9b5aa', 21, 4); };

const BLOCK = 0x4d5053, SLATE = 0x36383a, FLAME = 0xc2271f, PLASTER = 0xa99880, LEDGE = 0x8d8a84;
const rows = [[6.95, 8.5], [11.45, 12.85], [14.6, 16.05], [18.4, 19.8]];
const red = {
  name: 'acharnon-h23 red', at: AT, seed: 31514, levels: 5, gf: 5.2, fh: 3.75, back: 0, first: 9, paint: BLOCK, slab: [0.2, BLOCK],
  flats: { rail: 'none', cloth: false },
  ring: [[38.1, -6, 2], [36.2, 0.1, 2], [29.2, -2.2, 2], [23.5, 16.3, 2], [-3.43, 11.5, 1], [4.53, -13.83, 2]],
  frames: { R: { wall: 3 }, N: { wall: 4 }, L: { wall: 5 } },
  storeys: { 3: [[27.35, 'blind', { tint: PLASTER, worn: 0.6 }]], 4: [[26.55, 'blind']], 5: [[34.47, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.2, 0, SLATE], ['R', 0, null, -0.8, 5.2, 0, PLASTER, 0.6], ['L', 0, null, -0.8, 5.2, 0, BLOCK]],
  boxes: [
    ['N', -0.1, 26.6, 5.12, 5.38, 0, 1.2, LEDGE],
    ...[7.25, 19.3].flatMap((u) => [['N', u, u + 0.35, 5.38, 11.5, 0, 0.14, FLAME], ['N', u, u + 0.35, 11.5, 20.7, 0, 0.14, BLOCK]]),
    ['N', 0, 26.55, 20.2, 20.7, -0.25, 0, BLOCK],
    ['N', 0, 0.45, -0.8, 4.4, 0, 0.16, FLAME], ['N', 3.9, 4.28, -0.8, 4.4, 0, 0.16, FLAME], ['N', 0.45, 3.9, 4, 4.4, 0, 0.16, FLAME],
    ['N', 18.72, 18.98, -0.8, 3.3, 0, 0.12, 0x5a5e61],
    ['N', -2.85, -0.03, -0.8, 3.5, -5, -0.6, 0xb8b09c],
  ],
  rails: [['N', 0.4, 26.1, 20.7, 0.65, -0.1, 'bars', 0x9a9c9c]],
  boards: [
    ['N', 0, 26.55, FOOT, TOP, 0.03, 'triangle'],
    ...rows.flatMap(([a, z], k) => [['N', 4.35, 7.15, a, z, 0.06, k % 2 ? 'two' : 'pair'], ['N', 7.7, 19.2, a, z, 0.06, k % 2 ? 'row' : 'line'], ['N', 19.75, 22.2, a, z, 0.06, k % 2 ? 'pair' : 'two']]),
    ['N', 22.6, 24, 6.95, 8.5, 0.06, 'one'], ['N', 22.7, 23.95, 18.4, 19.8, 0.06, 'one'], ['N', 1.4, 3.05, 17.6, 18.55, 0.06, 'one'], ['N', 4.6, 6.95, 10.5, 11.35, 0.06, 'two'],
    ...[5.8, 7.65, 9.5, 11.35].map((y, k) => ['N', 1.25, 3.15, y, y + 1.6, 0.06, k % 2 ? 'two' : 'pair']),
    ['N', 4.3, 26.5, 3.32, 5.1, 0.03, 'band'],
    ['N', 9.5, 15.15, 4, 4.8, 0.05, 'title 1'], ['N', 15.6, 21.4, 4, 4.8, 0.05, 'title 2'],
    ['N', 5.3, 11.9, 3.42, 3.8, 0.05, 'trades 1'], ['N', 11.9, 18.5, 3.42, 3.8, 0.05, 'trades 2'], ['N', 18.5, 25.1, 3.42, 3.8, 0.05, 'trades 3'],
    ['N', 0.45, 3.9, 0, 4, 0.05, 'entrance', 0.05], ['N', 4.4, 6.95, 0, 3.15, 0.05, 'checks'],
    ['N', 7.7, 11.05, 0.05, 3.3, 0.05, 'outlet', 0.45], ['N', 11.1, 13.5, 0.05, 3.3, 0.05, 'bazaar', 0.45], ['N', 13.55, 18.7, 0.05, 3.3, 0.05, 'offers', 0.45], ['N', 19, 25, 0.05, 3.3, 0.05, 'goods', 0.45],
    ['N', -2.7, -0.1, 0, 3.2, -0.57, 'shutter'], ['R', 0.4, 4, 0.2, 2.4, 0.04, 'tag'],
  ],
  pictures: {
    triangle: [532, 307, triangle], row: [460, 58, strip(8, 77)], line: [460, 58, strip(8, 1234)], pair: [112, 58, strip(2, 501)], two: [112, 58, strip(2, 90210)], one: [56, 58, strip(1, 345)], band: [8, 8, (g, w, h) => ground(g, w, h, DARK)], 'title 1': [644, 88, words('REAL HOME', 84, '#a9acad')], 'title 2': [644, 88, words('CARE STORE', 84, '#a9acad')],
    'trades 1': [690, 40, trades(['ΕΙΔΗ ΣΠΙΤΙΟΥ', 'ΑΞΕΣΟΥΑΡ ΚΙΝΗΤΩΝ'])], 'trades 2': [690, 40, trades(['ΡΟΥΧΑ ΑΝΔΡΙΚΑ ΓΥΝΑΙΚΕΙΑ ΠΑΙΔΙΚΑ', 'ΕΠΟΧΙΑΚΑ ΕΙΔΗ'])], 'trades 3': [690, 40, trades(['ΕΡΓΑΛΕΙΑ', 'ΓΥΑΛΙΚΑ', 'ΗΛΕΚΤΡΙΚΑ ΕΙΔΗ'], true)],
    entrance: [276, 320, entrance], checks: [230, 284, checks], outlet: [335, 325, outlet], bazaar: [240, 325, bazaar], offers: [515, 325, offers], goods: [600, 325, goods],
    shutter: [180, 220, shutter], tag: [230, 110, tag],
  },
  glows: [['N', 11, 1.3, 4, 2.8, 2, 1.4], ['N', 21, 1.3, 4, 2.8, 2, 1.4]],
  street: [['clear', 'N', 5.6, 7.7, 2.5, 'tree'], ['clear', 'N', 18.5, 8.9, 2.5, 'tree'], ['clear', 'N', 28, 8.9, 2.5, 'tree']],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_6': { 31514: red } };
