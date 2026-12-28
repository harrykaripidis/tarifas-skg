// Τριών Ιεραρχών with Κυκλώπων in Πετράλωνα. Measured on Mapillary 1103942663504071, 686015135933302, 990139198315050, 504800074602090, 998121347765912, 329263849284769, 580997759971177 and 504374441023267 (February 2022).
// The map draws these houses as wide as their balconies: the walls here stand back by 0.8 to 3.7 m, measured from two places each, or Κυκλώπων would be half as wide as it is.
import { BIG, CAFE, DOOR, PHARMACY, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-2207, 931];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
/** Tags that say nothing: loops of a spray can. */
const scrawl = (g, x, y, w, h, col, seed, thick = 3) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round'), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 1; k <= 7; k++) g.quadraticCurveTo(x + (w * (k - 0.2 - 0.6 * r())) / 7, y + h * r(), x + (w * k) / 7, y + h * r());
  g.stroke();
};
/** Fat letters with an outline, on slats or on a wall. */
const fat = (g, x, y, w, h, n, inside, line, seed, thick = 0.045) => {
  const r = dice(seed), b = w / n; (g.lineJoin = 'round'), (g.lineWidth = Math.max(3, h * thick)), (g.strokeStyle = line), (g.fillStyle = inside);
  for (let k = 0; k < n; k++) {
    const a = x + k * b, t = y + h * 0.15 * r(), z = y + h * (0.85 + 0.15 * r());
    const shape = [[[0.05, 0], [0.92, 0.04], [0.88, 0.28], [0.4, 0.3], [0.4, 0.42], [0.8, 0.44], [0.78, 0.62], [0.42, 0.62], [0.4, 1], [0.08, 0.96]], [[0.2, 0.04], [0.8, 0], [0.96, 0.3], [0.9, 0.8], [0.7, 1], [0.2, 0.96], [0.04, 0.7], [0.06, 0.25]], [[0.08, 0], [0.42, 0.03], [0.44, 0.68], [0.92, 0.7], [0.9, 1], [0.06, 0.97]], [[0.05, 0.1], [0.5, 0], [0.94, 0.12], [0.86, 0.34], [0.5, 0.3], [0.45, 0.66], [0.92, 0.64], [0.88, 0.94], [0.3, 1], [0.04, 0.7]]][k % 4];
    g.beginPath(); for (const [p, q] of shape) g.lineTo(a + b * p, t + (z - t) * q); g.closePath(), g.fill(), g.stroke();
  }
};
const slats = (g, w, h, col, dark, step = 8) => { ground(g, w, h, col); for (let y = 3; y < h; y += step) box(g, dark, 0, y, w, 2); };

// ---- the empty single-storey house

/** Shop window of the ruin: torn posters behind a rusty frame. */
const posters = (dark, seed) => (g, w, h) => {
  ground(g, w, h, dark ? '#2b2724' : '#9a9184'); const r = dice(seed), cols = dark ? ['#8f9a9c', '#a4563f', '#c4c0b6', '#4f7f8c', '#6b665f'] : ['#d5d2ca', '#e4e1d9', '#1f1e1d', '#c2bdb2', '#4fa0a8', '#dbc33c', '#cfcac0'];
  for (let k = 0; k < 40; k++) { const a = w * (0.08 + 0.15 * r()), b = h * (0.1 + 0.16 * r()); g.save(), g.translate(w * (0.03 + 0.85 * r()), h * (0.15 + 0.6 * r())), g.rotate(0.24 * (r() - 0.5)), box(g, cols[Math.floor(r() * cols.length)], 0, 0, a, b), g.restore(); }
  for (let k = 0; k < 4; k++) scrawl(g, w * 0.7 * r(), h * (0.6 + 0.15 * r()), w * 0.3, h * 0.15, k % 2 ? '#2a2826' : '#b8b4aa', seed + k, 2);
  const f = '#6d5a3f'; box(g, f, 0, 0, w, h * 0.12), box(g, f, 0, h * 0.93, w, h * 0.07); for (const x of [0, 0.32, 0.66, 0.97]) box(g, f, w * x, 0, w * 0.03, h);
  if (dark) { (g.strokeStyle = '#4c4038'), (g.lineWidth = 2), g.beginPath(); for (let y = 0; y < h; y += 22) g.moveTo(w * 0.7, y), g.lineTo(w, y + 22), g.moveTo(w, y), g.lineTo(w * 0.7, y + 22); g.stroke(); }
};
/** What is left of the yard wall: plaster fallen off red bricks. */
function ruin(g, w, h) {
  ground(g, w, h, '#75503f'); const r = dice(23);
  for (let y = 0; y < h; y += 8) for (let x = (y % 16) - 16; x < w; x += 20) box(g, ['#7c4b3b', '#6a4436', '#875a47', '#5c4036'][Math.floor(r() * 4)], x, y, 18, 6);
  (g.fillStyle = '#a08d78'), g.beginPath(), g.moveTo(0, h * 0.06), g.lineTo(w * 0.55, h * 0.12), g.lineTo(w * 0.6, h * 0.3), g.lineTo(w * 0.72, h * 0.38), g.lineTo(w * 0.62, h * 0.55), g.lineTo(w * 0.4, h * 0.6), g.lineTo(w * 0.3, h * 0.78), g.lineTo(0, h * 0.84), g.fill();
  for (let k = 0; k < 16; k++) (g.fillStyle = 'rgba(60,48,40,.16)'), g.beginPath(), g.ellipse(w * r(), h * r(), 14 + 26 * r(), 10 + 24 * r(), 0, 0, 7), g.fill();
  box(g, '#1e1b19', w * 0.36, h * 0.24, w * 0.2, h * 0.28), box(g, '#6b5b49', w * 0.45, h * 0.24, 5, h * 0.28), scrawl(g, w * 0.05, h * 0.4, w * 0.24, h * 0.2, '#3a3431', 7);
  (g.fillStyle = '#5a4a40'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w, 0), g.lineTo(w, h * 0.05), g.lineTo(0, h * 0.02), g.fill();
}
const oldDoor = (g, w, h) => { ground(g, w, h, '#4a3a30'), box(g, '#2a2624', w * 0.1, h * 0.03, w * 0.8, h * 0.2); for (const x of [0.1, 0.53]) box(g, '#6a4c3a', w * x, h * 0.28, w * 0.37, h * 0.68), box(g, '#33302e', w * (x + 0.07), h * 0.32, w * 0.23, h * 0.34); scrawl(g, w * 0.1, h * 0.7, w * 0.8, h * 0.2, '#a9a59c', 5, 2); };
const tag = (col, seed) => (g, w, h) => { ground(g, w, h, '#6b6057'); scrawl(g, w * 0.08, h * 0.1, w * 0.84, h * 0.35, col, seed), scrawl(g, w * 0.08, h * 0.5, w * 0.84, h * 0.4, '#3a3532', seed + 3); };

const DIRT = 0x6b6057, EDGE = 0x7c7266;
const ruined = {
  name: 'ierarchon ruin', at: AT, seed: 6483, levels: 1, gf: 4.4, fh: 3, back: 0, first: 1, paint: DIRT, slab: [0.2, EDGE], worn: 0.5,
  ring: [[20.1, -8.9, 2], [23.2, -7.2, 0], [21.9, 2.6, 1], [7.2, -3.55, 1], [11.1, -12.9, 0]],
  storeys: { 2: [[15.93, 'blind']], 3: [[10.13, 'blind']] },
  frames: { K: { wall: 2 }, H: { wall: 3 } },
  plain: [['K', 0, null, -0.8, 4.4, 0, DIRT, 0.5], ['H', 0, null, -0.8, 4.4, 0, 0x776a5e, 0.6]],
  boxes: [
    ['H', -0.1, 11, 4.36, 4.6, -0.5, 0.9, EDGE], ['K', -0.88, 11.4, 4.37, 4.59, -0.5, 0.88, EDGE],
    ['H', 9.55, 10.13, -0.8, 4.36, 0, 0.12, 0xa8967f], ['K', 0, 0.45, -0.8, 4.37, 0, 0.12, 0xa8967f], ['K', 3.8, 4.4, -0.8, 4.37, 0, 0.14, 0x7a6857],
    ['H', 1.2, 2.5, -0.8, 0.45, 0, 0.5, 0x9a8d7b], ['H', 1.3, 2.4, 0.45, 0.8, 0, 0.25, 0x9a8d7b], ['H', 6.3, 7.4, -0.8, 0.4, 0, 0.5, 0x9a8d7b],
    ['H', 3.1, 5.4, 0.3, 0.65, 0, 0.03, 0x24211f], ['H', 7.5, 9, 0.3, 0.6, 0, 0.03, 0x24211f],
    ['K', 5.7, 8, 3.2, 3.65, 0, 0.08, 0x8f8a7c],
  ],
  boards: [
    ['H', 1.4, 2.35, 0.8, 3.35, 0.05, 'oldDoor'], ['H', 3, 5.45, 1.1, 3.15, 0.05, 'pale'], ['H', 6.3, 8.8, 0.7, 3.15, 0.05, 'pale2'], ['H', 0.2, 1.1, 0.8, 2.2, 0.05, 'tagA'], ['H', 5.55, 6.2, 0.6, 2, 0.05, 'tagB'],
    ['K', 0.6, 3.6, 1.1, 3.4, 0.05, 'dark'], ['K', 5.85, 7.85, 0, 3.15, 0.05, 'oldDoor'], ['K', 8.6, 10.8, 0.6, 2.2, 0.05, 'tagB'], ['K', 11.45, 15.9, 0, 4.38, 0.05, 'ruin'],
  ],
  pictures: { oldDoor: [130, 260, oldDoor], pale: [240, 200, posters(false, 3)], pale2: [250, 245, posters(false, 19)], dark: [270, 207, posters(true, 11)], tagA: [90, 130, tag('#4c7a5c', 4)], tagB: [110, 120, tag('#b9b4aa', 9)], ruin: [445, 420, ruin] },
  street: [['bollard', 'H', 2.6, 2.4], ['bollard', 'H', 4.6, 2.4], ['mulberry', 'H', 9.6, 1.9, 0.45]],
};

/** The white wall over the ruin, with the big letters everybody sees from the crossing. */
const WHITE = 0xe4e1da;
const blank = {
  name: 'ierarchon white wall', at: AT, seed: 6494, levels: 5, gf: 3.6, fh: 3.1, back: 0, first: 1, paint: WHITE, slab: [0.22, 0xe9e6df], flats: { rail: 'bars', iron: 0x8c2f2c, cloth: 0xd9d6cd },
  ring: [[14.4, -24.4, 0], [24.9, -19.8, 2], [20.1, -8.9, 0], [9.6, -13.5, 1]],
  storeys: { 3: [[11.91, 'flats']] },
  frames: { P: { wall: 2 }, G: { wall: 3 } },
  plain: [['G', 0, null, -0.8, 3.6, 0, 0xb5b1a8]],
  panes: [['G', 1.2, 2.8, 0, 2.6, 0.05, DOOR]],
  boxes: [['G', 4, 11.2, -0.6, 2.9, 0, 0.03, 0x2b2a29], ['G', 7.4, 7.8, -0.8, 3.6, 0, 0.12, 0xc9c5bc], ['G', 11.3, 11.9, -0.8, 3.6, 0, 0.12, 0xc9c5bc]],
  boards: [['P', 0.3, 6.7, 5, 7.6, 0.04, 'letters']],
  pictures: { letters: [416, 168, (g, w, h) => { ground(g, w, h, '#e4e1da'), fat(g, w * 0.02, h * 0.18, w * 0.84, h * 0.76, 4, '#d6d4cd', '#2c2b2b', 31, 0.085), scrawl(g, w * 0.1, h * 0.02, w * 0.5, h * 0.1, '#55524e', 8, 2); for (const [x, y] of [[0.9, 0.62], [0.9, 0.82], [0.96, 0.62], [0.96, 0.82]]) (g.strokeStyle = '#3b3a3a'), (g.lineWidth = 4), g.strokeRect(w * x, h * y, w * 0.035, h * 0.1); }] },
};

// ---- ΟΠΑΠ and the chemist

const CYAN = '#1f9fc0';
/** The little man of coloured balls. */
const man = (g, x, y, s) => { for (const [a, b, r, c] of [[0, -0.36, 0.12, '#2a62b4'], [0, -0.14, 0.13, '#3b3f9c'], [0, 0.06, 0.13, '#7a3a8c'], [-0.17, -0.2, 0.08, '#4aa04a'], [-0.31, -0.27, 0.07, '#8cc63f'], [0.17, -0.2, 0.08, '#4aa04a'], [0.31, -0.27, 0.07, '#8cc63f'], [-0.13, 0.22, 0.09, '#d8352c'], [-0.24, 0.36, 0.08, '#f0a02c'], [0.13, 0.22, 0.09, '#d8352c'], [0.24, 0.36, 0.08, '#f0a02c']]) (g.fillStyle = c), g.beginPath(), g.arc(x + a * s, y + b * s, r * s, 0, 7), g.fill(); };
const band = (star) => (g, w, h) => { ground(g, w, h, CYAN), box(g, '#7fd0e2', 0, h * 0.82, w, h * 0.07); if (star) box(g, '#3db4d2', 0, 0, h * 1.25, h), man(g, h * 0.62, h * 0.5, h * 0.95); says(g, 'οπαπ', star ? w * 0.89 : w * 0.11, h * 0.5, w * 0.16, 'plain', h * 0.55, '#f4fafb'); };
const film4 = (g, w, h) => { ground(g, w, h, '#dfe3e4'), box(g, '#5f6a68', 0, 0, w, h * 0.17), box(g, '#7c8f84', w * 0.08, h * 0.02, w * 0.84, h * 0.13), man(g, w / 2, h * 0.52, w * 0.62), box(g, '#8f9290', 0, 0, 4, h), box(g, '#8f9290', w - 4, 0, 4, h); };
const upright = (g, w, h) => { ground(g, w, h, '#eceeee'); g.save(), g.translate(w / 2, h / 2), g.rotate(Math.PI / 2), says(g, 'οπαπ', 0, 0, h * 0.86, 'plain', w * 0.85, '#27357f', 800), g.restore(); };
function chemist(g, w, h) {
  ground(g, w, h, '#3a3f3e'); const r = dice(12); box(g, '#59615d', 0, 0, w, h * 0.4);
  (g.strokeStyle = 'rgba(190,196,194,.35)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 12) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke();
  for (const [x, y, a, b, c] of [[0.01, 0.2, 0.11, 0.32, '#e8e8e4'], [0.01, 0.62, 0.21, 0.35, '#eef0ea'], [0.52, 0.45, 0.18, 0.5, '#241f22'], [0.73, 0.65, 0.2, 0.32, '#2d2628'], [0.72, 0.02, 0.26, 0.15, '#eeece6'], [0.75, 0.38, 0.08, 0.2, '#bfe0d2'], [0.58, 0.27, 0.09, 0.16, '#e9e9e6']]) box(g, c, w * x, h * y, w * a, h * b);
  (g.fillStyle = '#b07a58'), g.beginPath(), g.ellipse(w * 0.61, h * 0.66, w * 0.05, h * 0.1, 0, 0, 7), g.fill(); for (let k = 0; k < 6; k++) box(g, ['#2f8a56', '#d9c23a', '#c24a3a'][k % 3], w * (0.03 + 0.03 * k), h * (0.8 + 0.04 * r()), w * 0.02, h * 0.1), box(g, '#cfd3cf', w * (0.54 + 0.024 * k), h * 0.82, w * 0.018, h * 0.09);
}
const cases = (g, w, h) => { ground(g, w, h, '#b7a99a'); for (let k = 0; k < 4; k++) box(g, '#e6e6e2', 2, h * (0.02 + 0.25 * k), w - 4, h * 0.2), box(g, ['#8a5a48', '#93303a', '#2c3238', '#4a4f52'][k], w * 0.2, h * (0.06 + 0.25 * k), w * 0.6, h * 0.12); };
const grille = (g, w, h) => { ground(g, w, h, '#5b564f'); for (let y = 4; y < h; y += 9) box(g, '#2b2826', 5, y, w - 10, 5); };

/** Grey frames, a dark hall behind; what: [from, to, 'glass' | 'open' | 'door'] in parts of the width. */
const entry = (what, him, notes) => (g, w, h) => {
  ground(g, w, h, '#77716b');
  for (const [a, z, kind] of what) {
    box(g, kind === 'open' ? '#17181d' : '#4b5553', w * a + 4, h * 0.19, w * (z - a) - 8, h * 0.79), box(g, '#5d6764', w * a + 4, h * 0.02, w * (z - a) - 8, h * 0.14);
    if (kind === 'door') (g.strokeStyle = '#8f8a83'), (g.lineWidth = 9), g.strokeRect(w * a + 12, h * 0.23, w * (z - a) - 24, h * 0.72), box(g, '#8f8a83', w * a + 12, h * 0.6, w * (z - a) - 24, 8);
    if (kind === 'open') box(g, '#2b3448', w * a + 14, h * 0.24, w * (z - a) - 28, h * 0.12), box(g, '#54504c', w * a + 6, h * 0.8, w * (z - a) - 12, h * 0.17);
  }
  if (him) man(g, w * him, h * 0.62, h * 0.3);
  if (notes) for (let k = 0; k < 6; k++) box(g, k % 2 ? '#d7dcdc' : '#5b9fc4', w * (0.06 + 0.12 * (k % 3)), h * (0.45 + 0.22 * Math.floor(k / 3)), w * 0.1, h * 0.17);
};
const dull = (g, w, h) => { ground(g, w, h, '#6b6660'), box(g, '#5f706a', 6, 6, w - 12, h * 0.2), box(g, '#54655f', 6, h * 0.25, w - 12, h * 0.72), box(g, 'rgba(220,230,225,.08)', w * 0.2, h * 0.25, w * 0.25, h * 0.72); };
/** The school's windows: smoked glass, a pale blind above. */
const smoked = (blind) => (g, w, h) => { ground(g, w, h, '#26292a'), box(g, '#a7aaa2', 5, 5, w - 10, h * blind), box(g, '#3b4442', 5, h * (blind + 0.03), w - 10, h * (0.94 - blind)), box(g, '#1d2122', 5, h * 0.68, w - 10, h * 0.29), box(g, 'rgba(215,225,222,.12)', w * 0.3, h * (blind + 0.03), w * 0.16, h * 0.6), box(g, '#a9343c', w * 0.08, h * (blind + 0.1), w * 0.14, 6), box(g, '#d5d6d0', w * 0.62, h * 0.5, w * 0.08, h * 0.12); };

const PANEL = 0xbdb5ab, PLASTER = 0xc4b3a1, CASE = 0xb7a99a;
const opap = {
  name: 'ierarchon opap', at: AT, seed: 27949, levels: 5, gf: 4.4, fh: 3.2, back: 0, first: 1, sun: true, paint: 0xd3c3b2, slab: [0.28, 0xe2dcd2], flats: { rail: 'bars', iron: 0xaeb0ab, cloth: 0x2c7358 },
  ring: [[3.1, 5.8, 1], [23.35, 15, 0], [18.9, 24.7, 2], [8.5, 19.8, 2], [9, 22.6, 0], [-1.9, 24.6, 1], [-3.25, 19.9, 1]],
  storeys: { 0: [[22.24, 'flats']], 5: [[4.89, 'flats']], 6: [[15.46, 'flats']] },
  frames: { K: { wall: 0 }, S: { wall: 5 }, W: { wall: 6 } },
  plain: [['K', 0, 9.9, -0.8, 4.4, 0, PLASTER, 0.4], ['K', 9.9, null, -0.8, 4.4, 0, PANEL], ['W', 0, 9.75, -0.8, 4.4, 0, PANEL], ['W', 9.75, null, -0.8, 4.4, 0, CASE], ['S', 0, 4, -0.8, 4.4, 0, CASE], ['S', 4, null, -0.8, 4.4, 0, 0xe0dcd3]],
  panes: [
    ['K', 0.7, 2.6, 1.5, 3.4, 0.04, WINDOW], ['K', 3.3, 4.7, 1.5, 3.4, 0.04, WINDOW], ['K', 5.1, 6.9, 1.5, 3.4, 0.04, WINDOW], ['K', 7.6, 9.1, 0, 2.6, 0.04, DOOR],
    ['S', 0.15, 1, 0.1, 2.8, 0.05, SHOP, PHARMACY],
  ],
  boxes: [
    ['K', 0.7, 2.6, 1.42, 1.5, 0, 0.25, 0xd8d0c4], ['K', 5.1, 6.9, 1.42, 1.5, 0, 0.25, 0xd8d0c4], ['K', 10.2, 11.2, 3.5, 4.1, 0.02, 0.45, 0xd5d3cc], ['K', 11.4, 12.3, 3.55, 4.1, 0.02, 0.45, 0xd5d3cc],
    ['K', 17, 21.9, 3.2, 3.8, 0.02, 0.3, 0x1f9fc0], ['W', 1.75, 7.5, 3.1, 3.72, 0.02, 0.3, 0x1f9fc0],
    ['W', 3.55, 4.35, -0.8, 4.1, 0, 0.12, 0xb0a69c], ['W', 6.75, 7.4, -0.8, 4.1, 0, 0.12, 0xb0a69c], ['W', 8.95, 9.7, -0.8, 4.1, 0, 0.12, 0xb0a69c],
    ['W', 9.9, 13.5, 2.9, 3.28, 0, 0.12, 0x232a26], ['S', 1.9, 3.9, 2.85, 3.25, 0, 0.12, 0x232a26],
    ['W', 14.2, 14.75, 2.9, 4.3, 0.02, 0.35, 0x1f7a4a], ['W', 13.6, 15.35, 3.35, 3.88, 0.03, 0.34, 0x1f7a4a], ['S', 0.1, 0.9, 3.35, 3.88, 0.03, 0.34, 0x1f7a4a],
  ],
  rails: [['K', 0.7, 2.6, 1.5, 0.75, 0.24, 'bars', 0xb9b8b2], ['K', 5.1, 6.9, 1.5, 0.75, 0.24, 'bars', 0xb9b8b2]],
  cloths: [['K', 12, 21.5, 17.05, 1.6, 0.7, 0x1f7f86], ['K', 2, 12, 7.45, 1.5, 0.7, 0x2c7358], ['W', 0.4, 7.4, 7.45, 1.7, 1, 0x2c7358], ['W', 7.8, 15, 7.45, 1.7, 0.8, 0x2f7d5e], ['W', 0.4, 7.4, 10.65, 1.7, 0.9, 0x2a6a54], ['W', 7.8, 15, 13.85, 1.6, 0.7, 0x2c7358], ['S', 0.3, 4.6, 7.45, 1.6, 0.9, 0x2f9068], ['S', 0.3, 4.6, 10.65, 1.6, 0.9, 0x2f9068]],
  boards: [
    ...[14.1, 15.35, 16.6, 18.5].map((u) => ['K', u, u + 1.2, 1.15, 3.18, 0.06, 'film4', 0.12]), ['K', 20.3, 21.2, 0.9, 3.1, 0.06, 'upright', 0.12], ['K', 17, 21.9, 3.2, 3.8, 0.32, 'bandK', 0.5], ['K', 10.9, 12.7, 2.4, 3.45, 0.05, 'grille'], ['K', 10.6, 12.9, 1.1, 2.2, 0.05, 'tagK'],
    ['W', 0.5, 3.5, 0, 3.05, 0.05, 'entry', 0.2], ['W', 4.4, 6.7, 0, 3.05, 0.05, 'entry2', 0.2], ['W', 7.45, 8.85, 0.9, 3.7, 0.05, 'dull', 0.1], ['W', 1.75, 7.5, 3.1, 3.72, 0.32, 'bandW', 0.5], ['W', 9.9, 13.5, 3.36, 3.94, 0.05, 'name', 0.25], ['W', 9.9, 13.5, 2.92, 3.26, 0.14, 'led', 0.9], ['S', 1.92, 3.88, 2.87, 3.23, 0.14, 'led2', 0.9],
    ['W', 10.25, 13.6, 0.05, 2.85, 0.05, 'chemist', 0.35], ['W', 9.78, 10.18, 0.7, 2.3, 0.05, 'cases'], ['W', 13.7, 14.1, 0.7, 2.3, 0.05, 'cases'], ['S', 1.95, 3.85, 1, 2.8, 0.05, 'chemist', 0.2],
  ],
  pictures: {
    film4: [120, 203, film4], entry: [300, 305, entry([[0, 0.64, 'glass'], [0.66, 1, 'open']], 0, true)], entry2: [230, 305, entry([[0, 0.5, 'door'], [0.52, 1, 'glass']], 0.76, false)], dull: [140, 280, dull], upright: [90, 220, upright], bandK: [490, 60, band(false)], bandW: [575, 62, band(true)], grille: [130, 80, grille], tagK: [230, 110, (g, w, h) => { ground(g, w, h, '#bdb5ab'); for (let k = 0; k < 4; k++) scrawl(g, w * 0.08, h * 0.24 * k, w * (0.6 + 0.08 * k), h * 0.2, '#34302e', 40 + k, 2); }],
    name: plate(360, 58, '#b7a99a', [['ΦΑΡΜΑΚΕΙΟ', 0.54, 'slab', 50, '#1f5a3c']]), led: plate(360, 34, '#16211b', [['ΦΑΡΜΑΚΕΙΟ - ΠΑΡΑΦΑΡΜΑΚΑ', 0.55, 'plain', 22, '#3fe08a']]), led2: plate(196, 36, '#16211b', [['ΠΑΡΑΦΑΡΜΑΚΑ', 0.55, 'plain', 22, '#3fe08a']]), chemist: [335, 280, chemist], cases: [40, 160, cases],
  },
  glows: [['W', 11.8, 1.3, 3.2, 3.4, 1.8, 1.2], ['W', 4.4, 1.3, 3, 4, 2, 1]],
  street: [['mulberry', 'W', 0.4, 1.9, 0.6], ['bollard', 'W', 10.4, 1.9], ['bollard', 'W', 14.6, 1.9]],
};

// ---- the driving school and the insurer

const ROAD = '#23264f';
function school(g, w, h) {
  ground(g, w, h, ROAD); const m = h; (g.fillStyle = '#c8202c'), g.beginPath(), g.moveTo(m * 0.25, h * 0.08), g.lineTo(m * 0.46, h * 0.08), g.lineTo(m * 0.46, h * 0.7), g.lineTo(m * 1.05, h * 0.7), g.lineTo(m * 1.05, h * 0.92), g.lineTo(m * 0.25, h * 0.92), g.closePath(), g.fill(), (g.strokeStyle = '#efe9e4'), (g.lineWidth = 2), g.stroke();
  (g.fillStyle = '#cfd2d6'), g.beginPath(), g.ellipse(m * 0.98, h * 0.42, m * 0.42, h * 0.17, 0, 0, 7), g.ellipse(m * 0.98, h * 0.27, m * 0.24, h * 0.17, 0, 0, 7), g.fill(); for (const x of [0.75, 1.2]) (g.fillStyle = '#35373c'), g.beginPath(), g.arc(m * x, h * 0.55, h * 0.09, 0, 7), g.fill(); box(g, '#4b5266', m * 0.84, h * 0.18, m * 0.28, h * 0.13);
  const words = ['ΣΧΟΛΗ ΟΔΗΓΩΝ', w * 0.62, h * 0.32]; says(g, ...words, w * 0.68, 'plain', h * 0.48, '#cf2a34', 800), (g.lineJoin = 'round'), (g.lineWidth = 6), (g.strokeStyle = '#f3ece8'), g.strokeText(...words, w * 0.68), says(g, ...words, w * 0.68, 'plain', h * 0.48, '#cf2a34', 800);
  says(g, 'ΜΠΟΥΖΑ', w * 0.36, h * 0.77, w * 0.28, 'plain', h * 0.36, '#f4f1ee', 800); box(g, '#b8222c', w * 0.56, h * 0.62, w * 0.42, h * 0.3); for (let k = 0; k < 9; k++) box(g, '#e9d9d8', w * (0.58 + 0.043 * k), h * 0.68, w * 0.03, h * 0.06), box(g, '#e9d9d8', w * (0.58 + 0.043 * k), h * 0.81, w * 0.028, h * 0.05);
}
const insurer = (g, w, h) => { ground(g, w, h, '#17181b'); [...'ΑΣΦΑΛΕΙΕΣ'].forEach((c, k) => says(g, c, w / 2, h * (0.2 + 0.085 * k), w, 'plain', h * 0.075, '#e6e6e4')); };
const street = (name) => (g, w, h) => { ground(g, w, h, '#1f4f94'), (g.strokeStyle = '#dfe6ee'), (g.lineWidth = 2), g.strokeRect(3, 3, w - 6, h - 6), says(g, 'ΟΔΟΣ', w / 2, h * 0.32, w * 0.5, 'plain', h * 0.26, '#eef2f6'), says(g, name, w / 2, h * 0.66, w * 0.88, 'plain', h * 0.32, '#eef2f6'); };
const blueShutter = (g, w, h) => { slats(g, w, h, '#b9b3a6', '#8d887e'), fat(g, w * 0.03, h * 0.12, w * 0.92, h * 0.66, 3, '#2f7fb8', '#dfe8ee', 14), scrawl(g, w * 0.1, h * 0.82, w * 0.6, h * 0.12, '#3a3a3c', 21, 2); };
/** The insurer's window: blinds, a red line of lights and yellow notes. */
const insured = (g, w, h) => { ground(g, w, h, '#3d4442'), box(g, '#59625f', 0, 0, w, h * 0.3); for (let y = h * 0.5; y < h * 0.9; y += 9) box(g, '#a9adaa', w * 0.02, y, w * 0.3, 4); box(g, '#101113', 0, h * 0.27, w, 5), box(g, '#cfd0cd', w * 0.34, 0, 7, h), box(g, '#d92a2a', w * 0.4, h * 0.36, w * 0.28, h * 0.06), box(g, '#d9d23a', w * 0.4, h * 0.52, w * 0.16, h * 0.06), box(g, '#b9d23a', w * 0.4, h * 0.64, w * 0.16, h * 0.1), box(g, '#e4e4e0', w * 0.62, h * 0.58, w * 0.12, h * 0.14), box(g, '#17181b', 0, h * 0.95, w, h * 0.05); };

const CREAM = 0xecdfc4, NAVY = 0x232d3f, LIGHT = 0xd8d7d2;
const drive = {
  name: 'ierarchon school', at: AT, seed: 7663, levels: 3, gf: 4, fh: 3.15, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.28, 0xeadfc8], flats: { rail: 'bars', iron: 0x3a4248, cloth: LIGHT },
  ring: [[-5.2, -24.9, 0], [3.3, -21.2, 1], [-2.78, -7.13, 1], [-10.82, -10.15, 0]],
  storeys: { 1: [[15.33, 'flats', { deep: 1.2 }]], 2: [[8.59, 'flats', { deep: 1.2 }]] },
  frames: { E: { wall: 1 }, Q: { wall: 2 } },
  plain: [['E', 0, null, -0.8, 4, 0, 0x9d968a], ['Q', 0, 4.3, -0.8, 4, 0, 0xdcc48f], ['Q', 4.3, null, -0.8, 4, 0, 0x8d877d]],
  panes: [['E', 9.1, 10.2, 0, 2.75, 0.05, DOOR], ['E', 4.75, 6.55, 2.75, 3.7, 0.05, BIG, SMALL], ['Q', 1.4, 2.5, 0.9, 2.4, 0.04, WINDOW]],
  boxes: [
    ['E', 0, 0.58, -0.8, 3.95, 0, 0.12, 0x17181b], ['Q', 8, 8.7, -0.8, 3.95, 0, 0.12, 0x17181b], ['E', 3.95, 4.6, -0.8, 3.95, 0, 0.1, 0x1d1e20], ['E', 6.65, 7.2, -0.8, 3.95, 0, 0.1, 0x8a857c], ['E', 10.25, 10.95, 0, 2.75, 0, 0.1, 0xa8232f],
    ['E', 7.1, 14.4, 2.8, 3.85, 0.02, 0.5, 0x23264f], ['E', 0, 6, 4.3, 5.15, 1.24, 1.28, NAVY], ['Q', 0.3, 8.5, 4.3, 5.15, 1.24, 1.28, NAVY],
    ['E', 0.6, 4.2, 10.3, 13, -4.2, -1.1, 0xdcb9a4], ['E', 0.5, 4.3, 13, 13.15, -4.3, -1, 0xe6ddd0],
    ['E', 4.9, 14.8, 12.1, 12.4, -1.5, -1.2, 0xe8dcc0], ...[4.9, 7.3, 9.7, 12.1, 14.5].map((u) => ['E', u, u + 0.3, 10.3, 12.1, -1.5, -1.2, 0xe8dcc0]), ['E', 4.9, 14.8, 12.12, 12.38, -4.2, -3.9, 0xe8dcc0],
  ],
  rails: [['E', 0, 15.3, 10.3, 0.95, -0.15, 'bars', 0x4a5054], ['Q', 0, 8.5, 10.3, 0.95, -0.15, 'bars', 0x4a5054], ['E', 0.6, 4.2, 13.15, 0.8, -1.2, 'glass', 0xc3d3d6]],
  cloths: [['E', 0.3, 4.7, 3.9, 1.2, 0.85, 0xb39a7c], ['Q', 4.3, 8.4, 3.9, 1.2, 0.8, 0xb39a7c], ['E', 0.2, 5.4, 7, 1.7, 1.6, LIGHT], ['E', 5.6, 7.9, 7, 1.7, 1.6, LIGHT], ['E', 8.1, 15.1, 7, 1.7, 1.6, LIGHT], ['Q', 0.4, 8.4, 7, 1.7, 1.5, LIGHT], ['E', 8, 15.1, 10.15, 1.6, 1.2, LIGHT]],
  boards: [
    ['E', 0.06, 0.54, 0, 2.9, 0.14, 'insurer', 0.05], ['Q', 8.04, 8.54, 0, 2.9, 0.14, 'insurer', 0.05], ['Q', 8, 8.58, 2.95, 3.27, 0.15, 'kyklopon'], ['E', 0.65, 3.9, 0.15, 3.6, 0.05, 'insured', 0.25], ['Q', 4.4, 7.9, 0.15, 3.6, 0.05, 'insured', 0.25],
    ['E', 4.65, 6.6, 0, 2.7, 0.06, 'shutter'], ['E', 7.3, 9, 0.6, 2.75, 0.05, 'smokedA', 0.12], ['E', 11, 14.5, 0.4, 2.75, 0.05, 'smokedB', 0.15], ['E', 7.1, 14.4, 2.8, 3.85, 0.52, 'school', 0.35], ['Q', 2.9, 4, 1, 2, 0.05, 'tag'],
  ],
  pictures: { insurer: [60, 330, insurer], kyklopon: [90, 50, street('ΚΥΚΛΩΠΩΝ')], insured: [300, 318, insured], shutter: [215, 297, blueShutter], school: [695, 100, school], smokedA: [170, 215, smoked(0.42)], smokedB: [350, 235, smoked(0.12)], tag: [110, 100, (g, w, h) => { ground(g, w, h, '#dcc48f'), scrawl(g, w * 0.1, h * 0.2, w * 0.8, h * 0.5, '#4a7a60', 6); }] },
  glows: [['E', 11, 1.4, 3.2, 4, 2, 1.1], ['E', 2.4, 1.2, 3, 2.6, 1.9, 1]],
};

// ---- the taverna

const WINE = 0x4c2438, REDWOOD = 0x6f1f22, YELLOW = 0xdfbd78, BROWN = 0x54382a;
const trireme = (g, w, h) => { ground(g, w, h, '#33261f'), box(g, '#ead9ae', 5, 5, w - 10, h - 10), says(g, 'ΑΘΗΝΑΪΚΗ ΤΡΙΗΡΗΣ', w / 2, h * 0.33, w * 0.88, 'comic', h * 0.27, '#8a3a30'), says(g, '— 1962 —', w / 2, h * 0.53, w * 0.3, 'plain', h * 0.09, '#6a4a3a'), says(g, 'ΚΑΦΕ - ΤΣΙΠΟΥΡΑΔΙΚΟ', w / 2, h * 0.74, w * 0.8, 'comic', h * 0.18, '#5a3a30'); };
function ship(g, w, h) {
  ground(g, w, h, '#dfbd78'), (g.fillStyle = '#5c2f22'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.49, h * 0.48, 0, 0, 7), g.fill(), (g.strokeStyle = '#7d4834'), (g.lineWidth = 3), g.stroke(), (g.strokeStyle = '#c48a62');
  g.beginPath(), g.moveTo(w * 0.2, h * 0.52), g.quadraticCurveTo(w * 0.5, h * 0.82, w * 0.84, h * 0.4), g.moveTo(w * 0.36, h * 0.24), g.quadraticCurveTo(w * 0.62, h * 0.3, w * 0.62, h * 0.58), g.lineTo(w * 0.36, h * 0.56), g.closePath(); for (let k = 0; k < 9; k++) g.moveTo(w * (0.32 + 0.05 * k), h * 0.62), g.lineTo(w * (0.28 + 0.05 * k), h * 0.8); g.stroke();
}
const lattice = (g, w, h) => { ground(g, w, h, '#2b1c1a'); for (let x = 0; x <= 8; x++) box(g, '#7a3a2c', (x * (w - 5)) / 8, 0, 5, h); for (let y = 0; y <= 11; y++) box(g, '#7a3a2c', 0, (y * (h - 5)) / 11, w, 5); };
const shell = (g, w, h) => { ground(g, w, h, '#35302b'), (g.strokeStyle = '#c9b48a'), (g.lineWidth = 5); for (let k = 0; k < 4; k++) g.beginPath(), g.arc(w / 2, h * (0.36 * k - 0.1), w * 0.5, 0.1, 3.04), g.stroke(), g.beginPath(), g.arc(w / 2, h * (0.36 * k + 0.1), w * 0.5, 3.24, 6.18), g.stroke(); g.strokeRect(2, 2, w - 4, h - 4); };
const garage = (g, w, h) => { slats(g, w, h, '#77716a', '#57524c'), fat(g, w * 0.04, h * 0.3, w * 0.9, h * 0.58, 4, '#6a645e', '#d6d2cc', 27); };

const bays = [[3.9, 5.95], [6.4, 8.4], [9, 10.95]];
const taverna = {
  name: 'ierarchon taverna', at: AT, seed: 29875, levels: 3, gf: 4.9, fh: 3.25, back: 0, first: 1, paint: 0xecdcb4, slab: [0.3, 0xc9b592], flats: { rail: 'bars', iron: 0x3b3a34, cloth: false },
  ring: [[-15.4, -2.43, 1], [-8.9, 0.67, 1], [-8.42, 2.6, 1], [-12.83, 12.85, 0], [-21.4, 8.7, 2]],
  storeys: { 0: [[4.7, 'flats'], [7.20, 'blind', { tint: 0xe9c6a4 }]], 1: [[1.99, 'flats']], 2: [[11.16, 'flats']] },
  frames: { A: { wall: 0 }, C: { wall: 1 }, T: { wall: 2 } },
  plain: [['A', 0, null, -0.8, 4.9, 0, YELLOW, 0.2], ['C', 0, null, -0.8, 4.9, 0, YELLOW], ['T', 0, 1, -0.8, 4.9, 0, 0xc9b592, 0.4], ['T', 1, 3.5, -0.8, 4.9, 0, 0xd3bf97], ['T', 3.5, null, -0.8, 4.9, 0, YELLOW]],
  panes: [...bays.map(([a, z]) => ['T', a, z, 0.85, 2.7, 0.05, SHOP, CAFE]), ['A', 0.2, 2, 0.95, 3.1, 0.05, SHOP, CAFE], ['C', 0.35, 1.65, 0.45, 2.75, 0.05, SHOP, CAFE], ['T', 1.4, 2.75, 0.3, 3, 0.06, DOOR], ['A', 5.4, 6.4, 5.9, 7.6, 0.04, WINDOW], ['A', 5.4, 6.4, 9.15, 10.85, 0.04, WINDOW]],
  boxes: [
    ...bays.flatMap(([a, z]) => [['T', a, z, 0.25, 0.85, 0, 0.08, REDWOOD], ['T', a - 0.06, a + 0.06, 0.25, 2.75, 0, 0.1, REDWOOD], ['T', z - 0.06, z + 0.06, 0.25, 2.75, 0, 0.1, REDWOOD], ['T', (a + z) / 2 - 0.05, (a + z) / 2 + 0.05, 0.85, 2.75, 0, 0.1, REDWOOD]]),
    ['A', 0.15, 2.05, 0.25, 0.95, 0, 0.08, REDWOOD], ['A', 0.15, 2.05, 3.1, 3.22, 0, 0.1, REDWOOD], ['A', 1.05, 1.15, 0.95, 3.1, 0, 0.1, REDWOOD], ['A', 0.15, 2.05, 2.45, 2.55, 0, 0.09, REDWOOD],
    ['C', 0.22, 0.36, 0.3, 2.8, 0, 0.1, REDWOOD], ['C', 1.64, 1.78, 0.3, 2.8, 0, 0.1, REDWOOD], ['C', 0, 1.99, -0.8, 0.22, 0, 0.75, 0xb8b2a6], ['C', 0.1, 1.89, 0.22, 0.42, 0, 0.4, 0xc2bcb0],
    ['T', 1.05, 1.4, -0.8, 3.15, 0, 0.12, 0x77736d], ['T', 2.75, 3.4, -0.8, 3.15, 0, 0.12, 0x77736d], ['T', 1.05, 3.4, 3.15, 3.3, 0, 0.25, 0x8b867e], ['T', 1.2, 2.95, -0.8, 0.28, 0, 0.4, 0x9a958c],
    ['A', 2.3, 4.2, -0.8, 0.5, 0, 0.8, 0xb0a998], ['A', 4.65, 6.3, 0.35, 1.95, 0, 0.06, 0x7a1f28], ['A', 0.6, 1.6, 3.7, 4.35, 0.05, 0.5, 0xdad8d0],
    // the arbour before the side door
    ...[1.75, 4.45].flatMap((u) => [['A', u, u + 0.14, -0.4, 2.9, 0.9, 1.04, BROWN], ['A', u - 0.02, u + 0.16, 2.9, 3.04, 0, 1.15, BROWN]]),
    ...[0.3, 0.92].flatMap((o) => [[1.85, 2.4, 3.04, 3.34], [2.3, 2.85, 3.3, 3.55], [2.75, 3.55, 3.5, 3.68], [3.45, 4, 3.3, 3.55], [3.9, 4.5, 3.04, 3.34]].map(([a, z, y, t]) => ['A', a, z, t - 0.13, t, o, o + 0.1, BROWN])), ...[2.1, 2.6, 3.15, 3.7, 4.2].map((u, k) => ['A', u - 0.04, u + 0.04, [3.36, 3.57, 3.7, 3.57, 3.36][k], [3.43, 3.64, 3.77, 3.64, 3.43][k], 0, 1.15, BROWN]),
    ['A', 7.2, 9.9, -0.8, 3.1, -0.35, -0.02, YELLOW], ['A', 7.2, 9.95, 3.1, 3.2, -0.4, 0.05, 0xcdb27c],
  ],
  cloths: [['T', 3.6, 7.3, 3.5, 1.5, 0.75, WINE], ['T', 7.35, 11.1, 3.5, 1.5, 0.75, WINE], ['C', 0.05, 1.95, 3.55, 1.3, 0.85, WINE]],
  boards: [['T', 7.7, 10.6, 3.78, 4.72, 0.1, 'trireme'], ['C', 0.15, 1.85, 4, 4.8, 0.06, 'ship'], ['C', 0.2, 1.8, 3.62, 3.92, 0.08, 'kafeneio', 0.1], ['T', 1.4, 2.75, 3.6, 4.7, 0.05, 'shell'], ['A', 2.4, 4.1, 0.5, 2.95, 0.05, 'lattice'], ['A', 6.6, 7.1, 2.6, 2.9, 0.05, 'kyklopon'], ['A', 7.4, 9.7, 0, 2.5, 0.01, 'garage'], ['A', 0.01, 0.14, 0.4, 2.4, 0.05, 'green']],
  pictures: { trireme: [300, 98, trireme], ship: [190, 90, ship], kafeneio: plate(160, 30, '#6a2126', [['ΚΑΦΕΝΕΙΟ', 0.54, 'comic', 23, '#f0e2c4']]), shell: [135, 110, shell], lattice: [170, 245, lattice], kyklopon: [90, 54, street('ΚΥΚΛΩΠΩΝ')], garage: [230, 250, garage], green: [26, 200, (g, w, h) => { ground(g, w, h, '#dfbd78'), scrawl(g, 2, h * 0.1, w - 4, h * 0.7, '#2f9a88', 12, 5); }] },
  glows: [['T', 7.4, 1.3, 2.4, 6, 1.9, 1.2], ['C', 1, 1.2, 2.4, 2, 1.8, 1.2]],
  street: [['mulberry', 'T', 5.1, 1.5, 0.65], ['mulberry', 'T', 12, 1.8, 0.65]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '9_30': { 6483: ruined, 6494: blank, 27949: opap, 7663: drive, 29875: taverna } };
