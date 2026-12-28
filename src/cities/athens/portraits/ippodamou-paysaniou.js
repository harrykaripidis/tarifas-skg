// Ιπποδάμου with Παυσανίου and Φαίδρου. Measured on Mapillary 835354714229142, 2928614567446468, 1613028882472163 and 703398648069183 (December 2022), and on 2811476119154748, 546520520334152, 3246879278888400 and 123624783674820 (February 2022) for what leaves and cars hid later.
// The street signs and the lettering over the shop on the corner cannot be read for certain, or name a person: they are strokes only.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [873, 594];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const strokes = (g, x, y, w, size, col, seed) => { const r = dice(seed); g.fillStyle = col; for (let a = x; a < x + w - size * 0.5; a += size * 0.72) g.fillRect(a, y, size * 0.11, size), g.fillRect(a, y + size * (r() < 0.5 ? 0 : 0.42), size * 0.45, size * 0.11), r() < 0.6 && g.fillRect(a + size * 0.36, y, size * 0.11, size); };
const scrawl = (g, x, y, w, h, col, seed, wide = 3) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath(), g.moveTo(x, y + h / 2); for (let k = 1; k <= 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 9, y + h * r(), x + (w * k) / 9, y + h * r()); g.stroke(); };
const blob = (g, col, pts) => { (g.fillStyle = col), g.beginPath(), g.moveTo(...pts[0]); for (let k = 1; k < pts.length; k++) { const n = pts[(k + 1) % pts.length]; g.quadraticCurveTo(...pts[k], (pts[k][0] + n[0]) / 2, (pts[k][1] + n[1]) / 2); } g.closePath(), g.fill(); };

function profile(g, w, h) {
  ground(g, w, h, '#5f6668');
  says(g, 'PROFILE', w * 0.26, h * 0.54, w * 0.42, 'plain', h * 0.6, '#c21f1c', 700);
  says(g, 'haute coiffure', w * 0.74, h * 0.48, w * 0.44, 'brush', h * 0.5, '#d0211c');
}
function corner(g, w, h) {
  ground(g, w, h, '#cdc8bb'), strokes(g, w * 0.04, h * 0.5, w * 0.5, h * 0.24, '#4a4440', 5), strokes(g, w * 0.6, h * 0.14, w * 0.36, h * 0.16, '#a33a30', 8), strokes(g, w * 0.6, h * 0.42, w * 0.36, h * 0.16, '#a33a30', 9), strokes(g, w * 0.6, h * 0.7, w * 0.3, h * 0.16, '#a33a30', 11);
}
function black(g, w, h) {
  ground(g, w, h, '#15171a'); (g.fillStyle = 'rgba(190,205,210,.13)'), g.fillRect(w * 0.1, 0, w * 0.13, h), g.fillRect(w * 0.6, 0, w * 0.1, h);
  for (let k = 0; k < 4; k++) strokes(g, w * 0.5, h * (0.28 + 0.13 * k), w * 0.36, h * 0.05, '#8f3a30', 20 + k);
  (g.fillStyle = '#d5d3cb'); for (const x of [0, 0.34, 0.965]) g.fillRect(w * x, 0, w * 0.035, h);
}
function grille(g, w, h) { ground(g, w, h, '#30322f'), (g.fillStyle = '#d6d3c8'); for (let x = 2; x < w; x += 11) g.fillRect(x, 0, 4, h); for (const y of [0, 0.36, 0.68, 0.97]) g.fillRect(0, h * y, w, 5); }
function fan(g, w, h) {
  ground(g, w, h, '#d9d7cd'); (g.fillStyle = '#4a4c4b'), g.beginPath(), g.arc(w * 0.4, h * 0.5, h * 0.37, 0, 7), g.fill();
  (g.strokeStyle = '#b9b9b2'), (g.lineWidth = 2); for (const r of [0.12, 0.21, 0.3]) g.beginPath(), g.arc(w * 0.4, h * 0.5, h * r, 0, 7), g.stroke();
}
const blue = (g, w, h) => { ground(g, w, h, '#23499a'), strokes(g, w * 0.12, h * 0.2, w * 0.5, h * 0.18, '#dfe5ee', 3), strokes(g, w * 0.12, h * 0.55, w * 0.76, h * 0.24, '#dfe5ee', 6); };

// A pane of the layer WINDOW brings a piece of wall along; these openings are smaller than that, so they are painted.
function sash(g, w, h) { ground(g, w, h, '#d8d5cb'); for (const x of [0.08, 0.53]) (g.fillStyle = '#2c3437'), g.fillRect(w * x, h * 0.06, w * 0.39, h * 0.88), (g.fillStyle = 'rgba(190,205,210,.18)'), g.fillRect(w * (x + 0.05), h * 0.06, w * 0.12, h * 0.88); }

const S1 = 2.9, CONCRETE = 0xb3a893, PALE = 0xd6d1c4;
const up = [1, 2, 3, 4, 5].map((k) => S1 + 3.05 * k);
const block = {
  name: 'ippodamou-paysaniou profile', at: AT, seed: 17275, levels: 7, gf: S1, fh: 3.05, back: 1, first: 1, paint: CONCRETE, slab: [0.24, 0xc9c1af], worn: 0.3,
  flats: { rail: 'bars', iron: PALE, cloth: 0x2c4f94, stripes: false },
  ring: [[-7.9, -18.3, 0], [3.5, -26.2, 2], [6.6, -21.8, 2], [5, -20.7, 2], [16, -18.7, 2], [16.2, -20.3, 2], [33, -16.6, 1], [30, -3.1, 1], [-2.2, -9.3, 1]],
  frames: { E: { wall: 6 }, S: { wall: 7 }, W: { wall: 8 } },
  storeys: { 6: [[6.9, 'flats'], [13.83, 'flats']], 7: [[1.2, 'blind'], [9.5, 'flats', { deep: 1, cloth: false }], [13.2, 'blind'], [22.8, 'flats', { deep: 1 }], [32.79, 'flats', { deep: 1, cloth: false }]], 8: [[0.4, 'blind'], [9.6, 'flats', { deep: 1, cloth: 0x3d6b58 }], [10.63, 'blind']] },
  plain: [['S', 0, 9.5, -0.8, S1, 0, 0x949a9a], ['S', 9.5, null, -0.8, S1, 0, 0xa89d89], ['W', 0, null, -0.8, S1, 0, 0xb9b3a5], ['E', 0, null, -0.8, S1, 0, 0xa89d89]],
  panes: [
    ['S', 0.75, 1.55, 0.02, 2.2, 0.05, DOOR], ['S', 1.75, 3.25, 0.35, 2.2, 0.05, SHOP, SMALL], ['S', 3.85, 6.7, 0.35, 2.3, 0.05, BIG, SMALL, 2], ['S', 7.7, 9.2, 0.35, 2.3, 0.05, SHOP, SMALL],
    ['W', 3.7, 6.3, 0.2, 2.1, 0.05, SHOP, SMALL], ['W', 0.6, 3, 0.2, 2.2, 0.05, BIG, OFFICE],
    ...up.map((y, k) => ['S', 9.9, 12.8, y, y + 3, 0.04, WINDOW, 0, 1, k + 2]),
  ],
  boxes: [
    ['S', 6.75, 7.6, -0.8, 2.75, 0, 0.05, 0xc2c5c4], ['S', 0, 0.3, -0.8, 2.75, 0, 0.1, PALE], ['W', 10.42, 10.63, -0.8, 2.75, 0, 0.1, PALE], ['W', 6.35, 7.05, -0.8, 2.75, 0, 0.08, 0xc9c5ba],
    ['S', 9.45, 9.8, -0.8, 5.7, 0, 0.18, CONCRETE], ['S', 12.95, 13.3, -0.8, 5.7, 0, 0.18, CONCRETE], ['S', 9.6, 13.2, -0.4, 0.12, 0, 0.9, 0xb9b4a8],
    ['S', 9.8, 12.95, 0.12, 5.6, 0, 0.05, 0x1b1512], ['S', 9.8, 12.95, 2.75, 2.9, 0.05, 0.11, 0x5a2e1b], ['S', 9.8, 12.95, 1.35, 1.52, 0.05, 0.11, 0x5a2e1b], ['S', 9.8, 10.25, 0.12, 2.75, 0.05, 0.1, 0x5a2e1b], ['S', 12.25, 12.42, 0.12, 2.75, 0.05, 0.1, 0x5a2e1b],
    ['S', 0.12, 1.02, 3.2, 3.95, 0.04, 0.42, 0xd9d7cd], ['S', 0.12, 0.98, 4.1, 4.8, 0.04, 0.42, 0xd9d7cd],
    ...up.map((y) => ['S', 9.52, 13.18, y - 0.22, y, 0, 0.99, 0xc9c1af]),
  ],
  rails: up.map((y) => ['S', 9.52, 13.18, y, 0.96, 0.95, 'bars', PALE]),
  boards: [
    ['S', 0.32, 3.7, 2.28, 2.8, 0.12, 'profile', 0.12], ['W', 6.4, 10.4, 2.15, 2.8, 0.12, 'corner'], ['W', 8.2, 10.4, 0.1, 2.12, 0.06, 'black'], ['W', 7.1, 8.1, 0, 2.12, 0.06, 'grille'], ['W', 3.7, 6.3, 2.2, 2.75, 0.12, 'orange'],
    ['S', 11, 11.6, 3.9, 4.26, 0.08, 'number'], ...[14.6, 17.6, 21, 24.4, 27.8].map((u) => ['S', u, u + 1.25, 1, 2.35, 0.05, 'sash']), ...[1.4, 5, 8.6, 11.4].map((u) => ['E', u, u + 1.25, 1, 2.35, 0.05, 'sash']), ['S', 0.14, 1, 3.22, 3.93, 0.44, 'fan'], ['S', 0.14, 0.96, 4.12, 4.78, 0.44, 'fan'], ['W', 9.85, 10.4, 3.7, 4.1, 0.05, 'blue'],
  ],
  pictures: {
    profile: [406, 62, profile], corner: [440, 72, corner], black: [220, 202, black], grille: [100, 212, grille], sash: [125, 135, sash], number: [60, 36, (g, w, h) => { ground(g, w, h, '#17120f'), says(g, '35', w / 2, h / 2, w * 0.8, 'plain', h * 0.7, '#a88a34'); }], fan: [86, 71, fan], blue: [66, 48, blue],
    orange: [260, 55, (g, w, h) => { ground(g, w, h, '#a8402a'), (g.fillStyle = '#d4d0c6'), g.fillRect(w * 0.5, h * 0.1, w * 0.47, h * 0.8), strokes(g, w * 0.55, h * 0.35, w * 0.36, h * 0.3, '#41403d', 14); }],
  },
  glows: [['S', 2.4, 1.2, 2.6, 2.4, 1.6, 1.3]],
  street: [['clear', 'S', 3.2, 2.3, 1.5, 'tree'], ['clear', 'S', 8.3, 2.5, 1.5, 'tree'], ['bush', 'S', 3.4, 2.4, 0.9], ['mulberry', 'S', 8.3, 2.5, 1], ['mulberry', 'W', 8.2, 1.7, 0.9], ['mulberry', 'W', 4, 1.7, 0.9]],
};

/** The boy with the blue hair, as wide as the bare side wall. */
function boy(g, w, h) {
  const m = w / 9, X = (u) => u * m, Y = (y) => h - y * m, p = (...a) => a.map(([u, y]) => [X(u), Y(y)]); ground(g, w, h, '#b3a899');
  blob(g, '#86b3bd', p([0.1, 2], [0.1, 6], [1, 6.6], [4, 6.6], [5, 5.6], [5.2, 3.4], [8.4, 4.4], [8.8, 3], [7.6, 1.4], [5.4, 1.2], [3, 1]));
  blob(g, '#9dbcc0', p([5, 3.8], [6.4, 4.6], [8, 4], [7.4, 2.4], [5.6, 2]));
  blob(g, '#c39a3e', p([0.3, 1], [0.4, 2.6], [1.3, 3.6], [2.6, 3.2], [3.9, 2.8], [4.4, 1.6], [4.2, 0.8], [2, 0.7]));
  blob(g, '#dcb95c', p([0.8, 1.4], [1.1, 3], [2, 2.8], [2.6, 1.6], [1.8, 1.1]));
  blob(g, '#b88f74', p([1.2, 3], [1.1, 4.4], [1.9, 5.6], [3.2, 6.1], [3.6, 5.2], [3.8, 4.5], [3.5, 3.7], [2.7, 3.2], [1.8, 2.8]));
  blob(g, '#d0ab8e', p([1.9, 3.6], [1.9, 5], [3, 5.8], [3.4, 5.1], [3.3, 4.2], [2.7, 3.6]));
  blob(g, '#a8735c', p([0.9, 3.9], [0.9, 4.6], [1.4, 4.6], [1.5, 4], [1.2, 3.6]));
  blob(g, '#3f8d9d', p([0.4, 4.4], [0.4, 5.9], [1.2, 6.9], [2.8, 7], [3.7, 6.4], [3.4, 5.9], [2.6, 6], [2, 5.5], [1.5, 5.1], [1.3, 4.7], [0.9, 4.8]));
  blob(g, '#5fb0ba', p([0.7, 5.2], [1, 6.3], [2.2, 6.7], [3, 6.4], [2, 6.1], [1.3, 5.4]));
  const q = dice(19); for (let k = 0; k < 90; k++) { const a = 0.45 + 3 * q(), y = 5 + 1.75 * q(), t = a / 3.4; if (y < 4.6 + 1.3 * t) continue; (g.strokeStyle = ['#2f7484', '#6fb6bd', '#94c8c9', '#3a8796'][k % 4]), (g.lineWidth = 2 + 4 * q()), g.beginPath(), g.moveTo(X(a), Y(y)), g.quadraticCurveTo(X(a + 0.3), Y(y + 0.25), X(a + 0.5 + 0.3 * q()), Y(y - 0.35 * q())), g.stroke(); }
  blob(g, '#5a2c26', p([2.7, 4], [2.9, 4.5], [3.5, 4.5], [3.5, 4], [3.1, 3.8])); (g.fillStyle = '#e8e2d6'), g.fillRect(X(2.95), Y(4.4), m * 0.42, m * 0.1);
  for (const [u, y] of [[2.5, 5.15], [3.32, 5.2]]) (g.fillStyle = '#e4ddd0'), g.beginPath(), g.ellipse(X(u), Y(y), m * 0.17, m * 0.1, 0, 0, 7), g.fill(), (g.fillStyle = '#2c2a2a'), g.beginPath(), g.arc(X(u) + 2, Y(y), m * 0.08, 0, 7), g.fill();
  (g.fillStyle = '#9b6650'), g.fillRect(X(3.05), Y(4.85), m * 0.3, m * 0.12);
  const r = dice(77); for (let k = 0; k < 260; k++) (g.fillStyle = ['rgba(179,168,153,.2)', 'rgba(225,215,200,.12)', 'rgba(70,90,95,.1)'][k % 3]), g.beginPath(), g.ellipse(w * r(), h * r(), m * (0.1 + 0.45 * r()), m * (0.03 + 0.1 * r()), -0.7 + r(), 0, 7), g.fill();
  scrawl(g, X(0.05), Y(2.9), m * 0.8, m * 0.6, '#8f2c33', 7), scrawl(g, X(0.1), Y(2), m * 0.6, m * 0.4, '#2a2a30', 12);
  (g.fillStyle = '#a7a39a'), g.fillRect(0, Y(0.9), w, m * 0.9), (g.fillStyle = '#b8913d'), g.fillRect(X(5), Y(0.7), w, m * 0.25);
  (g.fillStyle = '#e2e2dd'), g.fillRect(X(4.55), Y(5), m * 0.75, m * 1.25), (g.fillStyle = '#3b4548'), g.fillRect(X(4.65), Y(4.9), m * 0.35, m * 1.05);
}
function tiles(g, w, h) { ground(g, w, h, '#8a4a34'); for (let x = 0; x < w; x += 14) (g.fillStyle = '#b06a4c'), g.fillRect(x + 2, 0, 6, h), (g.fillStyle = '#4f2a20'), g.fillRect(x + 11, 0, 3, h); (g.fillStyle = 'rgba(50,25,18,.45)'); for (let y = h / 4; y < h; y += h / 4) g.fillRect(0, y, w, 3); }
function pickets(g, w, h) { ground(g, w, h, '#2b211a'), (g.fillStyle = '#5b3f2b'); for (let x = 3; x < w; x += 20) g.fillRect(x, 0, 11, h); g.fillRect(0, h * 0.2, w, 7), g.fillRect(0, h * 0.75, w, 7); }
function porch(g, w, h) {
  ground(g, w, h, '#4d4f4b'), (g.fillStyle = '#8f9a98'), g.fillRect(w * 0.05, h * 0.08, w * 0.9, h * 0.42), (g.fillStyle = '#d8d6ce');
  for (const x of [0.03, 0.34, 0.65, 0.94]) g.fillRect(w * x, h * 0.05, 5, h * 0.5); g.fillRect(0, h * 0.05, w, 5); for (let x = 2; x < w; x += 11) g.fillRect(x, h * 0.52, 5, h * 0.48); g.fillRect(0, h * 0.5, w, 6), g.fillRect(0, h * 0.95, w, 6);
}

function shutter(g, w, h) { ground(g, w, h, '#cfcabd'), (g.fillStyle = '#5f3a26'), g.fillRect(w * 0.07, h * 0.04, w * 0.86, h * 0.96), (g.fillStyle = '#48291a'); for (let y = h * 0.06; y < h; y += 6) g.fillRect(w * 0.07, y, w * 0.86, 2); }
const YELLOW = 0xd6bd86, WHITE = 0xd9d6cc, STONE = 0x7f786b;
const yellow = {
  name: 'ippodamou-paysaniou mural', at: AT, seed: 14463, levels: 5, gf: 3.9, fh: 3.1, back: 0, first: 1, paint: YELLOW, slab: [0.3, WHITE],
  flats: { rail: 'wall', iron: WHITE, cloth: 0x2f7a5c, stripes: false },
  ring: [[-6.4, 13.9, 0], [-15.4, 13, 2], [-15.4, 10.1, 2], [-20.1, 9.9, 2], [-19.9, 8, 2], [-16.8, 8.3, 2], [-16.8, 6.9, 2], [-18.2, 4.9, 2], [-8.9, -1.7, 1], [-4.3, 4.9, 1]],
  frames: { M: { wall: 7 }, C: { wall: 8 }, F: { wall: 9 } },
  storeys: { 7: [[2.3, 'blind'], [11.4, 'blind', { tint: 0xb3a899, worn: 0.4 }]], 8: [[0.5, 'blind'], [5.9, 'flats'], [8.02, 'blind']], 9: [[0.9, 'blind'], [8.6, 'flats'], [9.24, 'blind']] },
  plain: [['M', 0, 2.3, -0.8, 3.9, 0, YELLOW], ['M', 2.3, null, -0.8, 3.9, 0, 0xb3a899], ['C', 0, null, -0.8, 3.9, 0, YELLOW], ['F', 0, 6.4, -0.8, 3.9, 0, 0x5d5e59], ['F', 6.4, null, -0.8, 3.9, 0, YELLOW]],
  panes: [['F', 2.7, 4.9, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ['F', 0, 0.35, -0.8, 3.6, 0, 0.12, 0x77786f], ['F', 2.25, 2.6, -0.8, 3.6, 0, 0.12, 0x77786f], ['F', 5, 5.4, -0.8, 3.6, 0, 0.12, 0x77786f], ['C', 1.3, 5.1, 1.5, 1.72, 0, 0.6, WHITE],
    ['M', 4, 4.7, -0.6, 1.5, 2.2, 3, STONE], ['M', 6.3, 7, -0.6, 1.5, 2.2, 3, STONE], ['M', 7, 11.2, -0.6, 0.8, 2.5, 2.9, STONE], ['M', 2.5, 4, -0.6, 0.8, 2.5, 2.9, STONE],
    ...[4.25, 6.55].flatMap((u) => [['M', u, u + 0.16, 1.5, 2.35, 2.3, 2.46, 0x3a281d], ['M', u, u + 0.16, 1.5, 2.35, 2.75, 2.91, 0x3a281d]]),
    ['M', 3.75, 7.25, 2.3, 2.42, 1.75, 3.3, 0x4a3022], ['M', 3.8, 7.2, 2.42, 2.62, 2.05, 2.95, 0x8a4a34], ['M', 3.8, 7.2, 2.62, 2.8, 2.3, 2.7, 0x8a4a34],
  ],
  rails: [['C', 1.35, 5.05, 1.72, 0.85, 0.56, 'glass', 0x5e6d62]],
  boards: [['M', 2.34, 11.34, 0, 7.6, 0.05, 'boy'], ['M', 3.7, 7.3, 2.4, 2.95, 3.4, 'tiles', 0, 0.85], ['M', 4.72, 6.28, 0, 1.3, 2.6, 'pickets'], ['F', 0.4, 2.2, 0, 2.7, 0.07, 'porch'], ['C', 2.9, 5, 0, 1.45, 0.06, 'pickets2'], ['F', 6.9, 8, 0.3, 1.1, 0.04, 'pickets2'], ['C', 1.6, 2.6, 1.72, 3.6, 0.05, 'shutter'], ['C', 3.7, 4.7, 1.72, 3.6, 0.05, 'shutter'], ['F', 7.2, 7.8, 2.5, 2.9, 0.05, 'blue'], ['F', 6.7, 8.4, 1.4, 2.1, 0.04, 'tag'], ['C', 5.2, 6, 0, 1.1, 0.05, 'smear']],
  pictures: {
    boy: [540, 456, boy], tiles: [360, 90, tiles], pickets: [156, 130, pickets], porch: [198, 297, porch], pickets2: [210, 145, grille], shutter: [100, 188, shutter], blue: [66, 48, blue],
    tag: [170, 70, (g, w, h) => { ground(g, w, h, '#a18a5c'), scrawl(g, 8, 8, w - 16, h - 16, '#3a352c', 31, 3); }],
    smear: [80, 110, (g, w, h) => { ground(g, w, h, '#a18a5c'), blob(g, '#3d8fa8', [[8, 100], [6, 40], [30, 12], [70, 30], [74, 80], [50, 104]]); }],
  },
  street: [['orange', 'F', 5.6, 1.6, 0.8], ['mulberry', 'C', 1, 1.7, 1], ['mulberry', 'C', 6.2, 1.7, 0.9], ['mulberry', 'M', 10, 3.6, 1]],
};

function garage(g, w, h) { ground(g, w, h, '#6a655c'), (g.fillStyle = '#4b473f'); for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 2.5); }
function wrote(g, w, h) { ground(g, w, h, '#bcb8ad'), scrawl(g, 8, 6, w - 16, h * 0.3, '#26262a', 41, 4); for (let k = 0; k < 4; k++) scrawl(g, 12, h * (0.42 + 0.13 * k), w - 30, h * 0.09, '#3f4663', 50 + k, 2); }
function lobby(g, w, h) { ground(g, w, h, '#151313'), (g.fillStyle = '#8f8c84'); for (const x of [0, 0.3, 0.6, 0.97]) g.fillRect(w * x, 0, 5, h); g.fillRect(0, 0, w, 5), (g.fillStyle = '#4a231c'), g.fillRect(w * 0.63, 6, w * 0.33, h - 6); }

const DUN = 0xb0a798, BARS = 0xd2cfc5;
const low = (f, u, wide = 1.1) => [f, u, u + wide, 0.6, 1.8, 0.05, 'barred'];
const dun = {
  name: 'ippodamou-paysaniou dun', at: AT, seed: 30411, levels: 6, gf: 4.6, fh: 3, back: 1, first: 1, paint: DUN, slab: [0.24, 0xb8b0a2], worn: 0.4,
  flats: { rail: 'bars', iron: BARS, cloth: 0x3a5878, stripes: false },
  ring: [[3, 3.8, 1], [31.4, 9, 2], [29.5, 25, 0], [19.4, 23, 2], [20.1, 18.6, 2], [12.6, 17.3, 2], [11.9, 20.4, 0], [1, 18.6, 1]],
  frames: { N: { wall: 0 }, P: { wall: 7 } },
  storeys: { 0: [[0.6, 'blind'], [7.8, 'flats'], [15, 'flats'], [17.6, 'blind'], [23.2, 'flats'], [28.4, 'flats'], [28.87, 'blind']], 7: [[3.2, 'blind'], [10.4, 'flats'], [14.93, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.6, 0, 0xa59c8d], ['P', 0, 10.4, -0.8, 4.6, 0, 0xa59c8d], ['P', 10.4, null, -0.8, 4.6, 0, 0x9a9285]],
  panes: [],
  boxes: [['N', 5.9, 9.2, 3.05, 3.2, 0, 0.8, 0xb8b0a2], ['P', 3.6, 5.1, 2.5, 2.62, 0, 0.45, 0xb8b0a2], ['P', 3.65, 5.05, 2.62, 2.8, 0.12, 0.42, 0x8c2f36], ['N', 9.6, 10.4, 2.3, 2.85, 0.03, 0.36, 0xd9d7cd], ['N', 16, 16.8, 2.7, 3.2, 0.03, 0.36, 0xd9d7cd], ['P', 2.6, 3.4, 2, 2.5, 0.03, 0.36, 0xd9d7cd]],
  rails: [['P', 3.62, 5.08, 2.62, 0.7, 0.45, 'bars', 0x3a3733]],
  hedges: [['P', 3.7, 5, 2.8, 0.35]],
  boards: [
    ...[14.4, 17.2, 20.4, 23.6, 26.4].map((u) => ['N', u, u + 1.05, 2.9, 4.05, 0.05, 'sash']), ...[2, 4.6].map((u) => ['N', u, u + 1.1, 1.5, 2.8, 0.05, 'barred']),
    ...[1.3, 3.85, 7.4].map((u) => ['P', u, u + 1, 2.85, 4.05, 0.05, 'sash']), ['P', 11.3, 12.2, 2.9, 4, 0.05, 'shutter'], ...[1, 2, 3, 4].flatMap((k) => [['P', 1.2, 2.2, 2.6 + 3 * k, 3.9 + 3 * k, 0.05, 'shutter'], ['P', 12, 13, 2.6 + 3 * k, 3.9 + 3 * k, 0.05, 'shutter']]),
    ['N', 6.2, 8.9, 0, 2.95, 0.06, 'lobby'], ...[11, 13.8, 16.4, 19.6, 22.6, 25.8].map((u) => low('N', u)), ...[1.5, 3.2, 4.4, 7.2].map((u) => low('P', u, 0.9)), ['P', 10.9, 14.6, 0, 2.3, 0.05, 'garage'],
    ['P', 0.05, 1.4, 0.5, 1.95, 0.04, 'wrote'], ['P', 0.15, 0.75, 2.5, 2.9, 0.05, 'blue'], ['N', 28.05, 28.65, 2.7, 3.1, 0.05, 'blue'], ['N', 9.62, 10.38, 2.32, 2.83, 0.38, 'fan'], ['N', 16.02, 16.78, 2.72, 3.18, 0.38, 'fan'], ['P', 2.62, 3.38, 2.02, 2.48, 0.38, 'fan'],
  ],
  pictures: { sash: [105, 120, sash], shutter: [100, 130, shutter], lobby: [240, 262, lobby], barred: [110, 120, grille], garage: [220, 137, garage], wrote: [150, 160, wrote], blue: [66, 48, blue], fan: [86, 71, fan] },
  street: [['mulberry', 'N', 2.6, 1.8, 0.9], ['mulberry', 'N', 6.1, 1.9, 0.9], ['mulberry', 'N', 27.6, 1.8, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '21_29': { 17275: block, 14463: yellow, 30411: dun } };
