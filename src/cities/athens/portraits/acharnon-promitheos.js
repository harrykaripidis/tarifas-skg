// Αχαρνών with Προμηθέως. Measured on Mapillary 2989892424654110, 462566888952981, 1125581291612671, 949427375730987, 1110611863128162, 298726232436973 and 1192727604799859 (all February 2022).
// The photos stand about 4 m further south than their coordinates say, so the shops are placed from the party walls and not from the map's ends.
import { BIG, CLOTHES, DOOR, PHARMACY, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-500, -3955];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (col, dark, step = 7) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += step) g.fillRect(0, y, w, 2); };
const lattice = (g, x, y, w, h, col, step = 9) => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1.3), g.beginPath(); for (let k = -h; k < w; k += step) g.moveTo(x + k, y), g.lineTo(x + k + h, y + h), g.moveTo(x + k + h, y), g.lineTo(x + k, y + h); g.stroke(), g.restore(); };
/** Lettering that the photos show but do not let one read. */
const scrawl = (g, x, y, w, size, col, seed) => { const r = dice(seed); (g.fillStyle = col); for (let k = x; k < x + w; k += size * 0.75) g.fillRect(k, y + size * 0.3 * r(), size * (0.25 + 0.3 * r()), size * (0.5 + 0.3 * r())); };
const dummy = (g, x, y, s, col, skin = '#a39c92') => {
  (g.fillStyle = skin), g.beginPath(), g.ellipse(x, y - s * 0.93, s * 0.055, s * 0.07, 0, 0, 7), g.fill(), g.fillRect(x - s * 0.025, y - s * 0.88, s * 0.05, s * 0.08);
  (g.fillStyle = col), g.beginPath(), g.moveTo(x - s * 0.15, y - s * 0.8), g.lineTo(x + s * 0.15, y - s * 0.8), g.lineTo(x + s * 0.1, y - s * 0.45), g.lineTo(x + s * 0.12, y), g.lineTo(x + s * 0.02, y), g.lineTo(x, y - s * 0.38), g.lineTo(x - s * 0.02, y), g.lineTo(x - s * 0.12, y), g.lineTo(x - s * 0.1, y - s * 0.45), g.fill();
};

const MARBLE = 0x35373c;
function clothes(g, w, h) {
  const f = g.createLinearGradient(0, 0, w * 0.3, h); f.addColorStop(0, '#2c4544'), f.addColorStop(0.45, '#182022'), f.addColorStop(1, '#101316'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#245a50'), g.fillRect(0, h * 0.4, w, h * 0.06); const r = dice(9);
  for (let k = 0; k < 6; k++) dummy(g, w * (0.1 + 0.16 * k), h * 0.93, h * (0.38 + 0.05 * r()), ['#20242c', '#3a3f4b', '#c9c6bf', '#16181d', '#56505a', '#262a35'][k]);
  for (let k = 0; k < 12; k++) (g.fillStyle = '#d9dcd6'), g.fillRect(w * r(), h * (0.62 + 0.25 * r()), 5, 7);
  (g.fillStyle = '#8d9698'), g.fillRect(0, 0, w, 4), g.fillRect(0, h - 6, w, 6), g.fillRect(w * 0.5, 0, 3, h);
}
function sideShops(g, w, h) {
  ground(g, w, h, '#c9c6bd'); for (let k = 0; k < 3; k++) { const x = w * (0.04 + 0.33 * k); (g.fillStyle = '#23292c'), g.fillRect(x, h * 0.24, w * 0.26, h * 0.72), (g.fillStyle = 'rgba(190,205,205,.18)'), g.fillRect(x + w * 0.05, h * 0.24, w * 0.06, h * 0.72), (g.fillStyle = '#8c8f8c'), g.fillRect(x + w * 0.13, h * 0.24, 3, h * 0.72); }
  (g.fillStyle = '#4a2224'), g.fillRect(w * 0.03, h * 0.08, w * 0.28, h * 0.12), scrawl(g, w * 0.06, h * 0.1, w * 0.2, h * 0.09, '#ff5b4a', 5);
}
const dark = {
  name: 'acharnon-promitheos dark', at: AT, seed: 8915, levels: 6, gf: 4.6, fh: 3.05, back: 1, first: 1, sun: true, paint: 0xbdb5a8, slab: [0.34, 0xdcdad6],
  flats: { rail: 'bars', iron: 0x7d8a92, cloth: false },
  ring: [[-41.3, 7, 1], [-11.4, 5, 1], [-8.1, 19.2, 0], [-19.5, 22, 2], [-20.3, 16.8, 2], [-24.5, 16.8, 2], [-24.3, 18.4, 2], [-29.7, 18.9, 2], [-30.1, 21.8, 0], [-43.7, 20.5, 1], [-42.2, 7.7, 1]],
  frames: { P: { wall: 0 }, A: { wall: 1 }, W: { wall: 9 }, C: { wall: 10 } },
  storeys: { 0: [[7.5, 'flats'], [15, 'flats'], [22.5, 'flats'], [29.96, 'flats']], 1: [[7.3, 'flats'], [14.57, 'flats']] },
  plain: [['P', 0, 12, -0.8, 4.6, 0, MARBLE], ['P', 12, null, -0.8, 4.6, 0, 0xbab5aa], ['A', 0, null, -0.8, 4.6, 0, MARBLE], ['W', 0, null, -0.8, 4.6, 0, 0xbab5aa], ['C', 0, null, -0.8, 4.6, 0, 0xbab5aa]],
  boxes: [
    ['A', 4, 14.6, 3.95, 4.3, 0, 0.9, 0xb4b3af], ['P', -0.02, 11.5, 3.96, 4.29, 0, 0.6, 0xb4b3af],
    ['A', 7.75, 7.95, -0.8, 3.95, 0, 0.16, 0xd9d7d2], ['A', 0.1, 3.8, 3.1, 3.9, 0, 0.14, 0xe4e6de],
  ],
  panes: [['A', 0.3, 3.7, 0.1, 3, 0.05, BIG, SMALL], ['P', 21.5, 23, 0, 2.6, 0.05, DOOR]],
  boards: [['A', 4.6, 7.7, 0.15, 3.9, 0.06, 'clothes', 0.12], ['A', 8.2, 11.1, 0.15, 3.9, 0.06, 'clothes', 0.12], ['A', 11.6, 14.05, 0.15, 3.9, 0.06, 'clothes', 0.12], ['P', 0.5, 3.5, 0.15, 3.9, 0.06, 'clothes', 0.12], ['P', 4, 7, 0.15, 3.9, 0.06, 'clothes', 0.12],
    ['A', 0.15, 3.75, 3.15, 3.85, 0.17, 'leaves', 0.15], ['P', 12.3, 20.8, 0, 3.9, 0.06, 'side', 0.12], ['P', 23.6, 29.6, 0, 3.9, 0.06, 'side', 0.12]],
  pictures: { clothes: [240, 290, clothes], side: [320, 160, sideShops], leaves: [270, 52, (g, w, h) => { ground(g, w, h, '#e6e9e0'); (g.fillStyle = '#3f9a45'); for (const x of [0.2, 0.32, 0.72, 0.84]) g.beginPath(), g.ellipse(w * x, h * 0.5, 17, 12, x * 5, 0, 7), g.fill(); }] },
  cloths: [['A', 0.4, 7, 16.5, 1.4, 1.1, 0x4fa08e], ['A', 7.6, 14.2, 16.5, 1.4, 1.1, 0x3f9584], ['P', 0.4, 7.2, 16.5, 1.4, 0.9, 0x4fa08e], ['A', 7.6, 13, 7.4, 1.3, 0.6, 0xcfccc4]],
  street: [['clear', 'A', 4, 11.8, 3, 'tree'], ['clear', 'A', 7.7, 12.2, 2.6, 'tree'], ['clear', 'A', 10.2, 11.9, 1.8, 'tree'], ['mulberry', 'A', 9.3, 3, 2]],
  glows: [['A', 9.6, 1.2, 3, 4.2, 2.2, 1]],
};

function gold(g, w, h) {
  ground(g, w, h, '#2f2f2b'), (g.fillStyle = '#e6d62a'), g.fillRect(0, 0, w, h * 0.17), g.fillRect(0, h * 0.19, w, h * 0.13);
  says(g, 'ΑΓΟΡΑΖΩ', w / 2, h * 0.09, w * 0.92, 'plain', h * 0.15, '#1b1b16', 800), says(g, 'ΧΡΥΣΟ', w / 2, h * 0.256, w * 0.9, 'plain', h * 0.125, '#1b1b16', 800);
  (g.fillStyle = '#7f9a37'), g.fillRect(w * 0.12, h * 0.36, w * 0.44, h * 0.62), says(g, 'ΑΓΟΡΑΖΩ ΧΡΥΣΟ', w * 0.34, h * 0.41, w * 0.4, 'plain', h * 0.045, '#20260f');
  for (let k = 0; k < 6; k++) scrawl(g, w * (0.2 + 0.02 * (k % 2)), h * (0.48 + 0.075 * k), w * 0.27, h * 0.045, '#2c3515', 3 + k);
  lattice(g, w * 0.6, h * 0.34, w * 0.38, h * 0.66, '#77736a', 8), (g.fillStyle = '#6d6a62'), g.fillRect(w * 0.575, h * 0.33, 5, h);
}
function chemist(g, w, h) {
  ground(g, w, h, '#3d4550'), (g.fillStyle = '#4be03c'), g.fillRect(0, h * 0.93, w, h * 0.07);
  const x = w * 0.1, y = h * 0.42, a = h * 0.1; g.fillRect(x - a, y - 3 * a, 2 * a, 6 * a), g.fillRect(x - 3 * a, y - a, 6 * a, 2 * a);
  says(g, 'Φαρμακείο', w * 0.58, h * 0.4, w * 0.74, 'round', h * 0.52, '#f4f7f5'), scrawl(g, w * 0.4, h * 0.72, w * 0.5, h * 0.13, '#b9c0c4', 8);
}
const NEW = [0, 1, 2, 3].map((k) => 4 + 3.05 * k);
const pharmacy = {
  name: 'acharnon-promitheos pharmacy', at: AT, seed: 8917, levels: 5, gf: 4, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xb9aea2, slab: [0.2, 0xc3b9ac],
  flats: { rail: 'bars', iron: 0x55544f, cloth: false },
  ring: [[-16.2, -12.3, 1], [-13.8, -2.7, 1], [-38.6, -0.5, 1], [-40.4, -4.1, 1], [-39.2, -11.1, 0]],
  frames: { A: { wall: 0 }, P: { wall: 1 }, C: { wall: 2 }, W: { wall: 3 } },
  storeys: { 0: [[7.9, 'flats'], [9.89, 'blind']], 1: [[8.2, 'flats'], [16.4, 'flats'], [24.9, 'flats']] },
  plain: [['A', 0, null, -0.8, 4, 0, 0xa9a197], ['P', 0, null, -0.8, 4, 0, 0xb5a899], ['C', 0, null, -0.8, 4, 0, 0xb5a899], ['W', 0, null, -0.8, 4, 0, 0xb5a899]],
  panes: [...NEW.map((y, k) => ['A', 7.95, 9.5, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1]), ['A', 5, 9.1, 0.1, 2.5, 0.05, BIG, PHARMACY, 2], ['P', 12, 13.6, 0, 2.6, 0.05, DOOR]],
  boxes: [['A', 4.5, 9.65, 2.62, 3.78, 0, 0.3, 0x3d4550], ['A', 4.55, 4.95, -0.8, 2.62, 0, 0.12, 0x5b6272], ['A', 9.2, 9.6, -0.8, 2.62, 0, 0.12, 0x5b6272], ['A', 4.1, 9.86, 3.82, 3.98, 0, 0.7, 0x77736d], ['A', 8.3, 9.1, 4.15, 4.75, 0, 0.35, 0xcfcdc6]],
  cloths: [['A', 0.8, 7.2, 6.75, 1.35, 1.35, 0xb7b6b5], ['A', 0.3, 3.9, 12.85, 1.4, 1, 0x1f7d62], ['A', 4, 7.8, 12.85, 1.4, 1, 0x23836a], ['P', 17, 24.4, 12.85, 1.4, 0.9, 0x1f7d62], ['A', 8.1, 9.3, 12.7, 0.6, 0.5, 0x23836a]],
  boards: [['A', 0.9, 4, 0, 3.75, 0.06, 'gold', 0.25], ['A', 4.5, 9.65, 2.62, 3.78, 0.32, 'chemist', 0.7], ['A', 0.9, 7.1, 5.5, 6.65, 0, 'books', 0, 'cloth'], ['P', 20.5, 24, 0, 3.2, 0.06, 'roller'], ['P', 15, 18.5, 0, 3.2, 0.06, 'roller'], ['P', 4, 8, 0, 3.2, 0.06, 'roller'],
    ['A', 9.25, 9.85, 3.1, 3.7, 0.75, 'cross', 0.9]],
  pictures: { gold: [290, 350, gold], chemist: [510, 115, chemist], roller: [140, 130, slats('#77736b', '#524e47')], books: plate(420, 80, '#b7b6b5', [['ΛΟΓΙΣΤΙΚΟ ΓΡΑΦΕΙΟ', 0.52, 'plain', 42, '#8a3040']]),
    cross: [60, 60, (g, w, h) => { ground(g, w, h, '#10201a'), (g.fillStyle = '#35f08a'), g.fillRect(w * 0.34, 3, w * 0.32, h - 6), g.fillRect(3, h * 0.34, w - 6, h * 0.32); }] },
  rails: [['A', 2.4, 4, 0, 0.9, 12.8, 'bars', 0x4b2c2e]],
  street: [['clear', 'A', 2.3, 12.7, 1.4, 'tree'], ['clear', 'A', 11.2, 12.7, 1.5, 'tree']],
  glows: [['A', 7, 1.3, 3.4, 3, 2.2, 1.3], ['A', 2.4, 1.3, 2.6, 2, 2.2, 0.7]],
};

const PALE = 0xd6cdc5, pale = '#d6cdc5';
const arch = (g, x, y, a, top) => { g.beginPath(), g.moveTo(x, y), g.lineTo(x, top + a / 2), g.arc(x + a / 2, top + a / 2, a / 2, Math.PI, 0), g.lineTo(x + a, y), g.closePath(); };
function arcade(g, w, h) {
  ground(g, w, h, pale); const m = w / 6.3;
  for (const [u, a] of [[0.35, 1.3], [1.72, 1.3], [3.09, 1.25], [4.41, 1.15]]) arch(g, u * m, h, a * m, h * 0.19), (g.fillStyle = '#1c1a1b'), g.fill();
  (g.fillStyle = '#1c1a1b'), g.fillRect(0.35 * m, h * 0.42, 5.21 * m, h), (g.fillStyle = '#7e2527'), g.fillRect(4.9 * m, h * 0.42, 0.6 * m, h * 0.35), (g.fillStyle = '#3a4a50'), g.fillRect(0.45 * m, h * 0.42, 0.5 * m, h * 0.5);
  (g.fillStyle = '#5c5a58'); for (let x = 0.4 * m; x < 5.5 * m; x += 9) g.fillRect(x, h * 0.66, 2, h * 0.34); g.fillRect(0.35 * m, h * 0.68, 5.2 * m, 3);
  (g.fillStyle = '#e8e6e0'), g.fillRect(0.45 * m, h * 0.7, 0.6 * m, h * 0.06), g.fillRect(2.4 * m, h * 0.7, 0.3 * m, h * 0.06), g.fillRect(4.6 * m, h * 0.7, 0.6 * m, h * 0.06);
  scrawl(g, 5.75 * m, h * 0.55, 0.4 * m, h * 0.07, '#8b8580', 4);
}
function fans(g, w, h) {
  ground(g, w, h, '#cdc3ba'); const m = w / 5.2;
  for (const u of [0.1, 1.42, 2.74, 4.06]) {
    const x = u * m, a = 1.05 * m, y = h * 0.06; arch(g, x, h * 0.98, a, y), (g.fillStyle = '#f3f1ec'), g.fill(), arch(g, x + 4, h * 0.5, a - 8, y + 4), (g.fillStyle = '#4f6d5a'), g.fill();
    (g.strokeStyle = '#f3f1ec'), (g.lineWidth = 3); for (const t of [0.25, 0.5, 0.75]) g.beginPath(), g.moveTo(x + a / 2, h * 0.5), g.lineTo(x + a / 2 - Math.cos(t * Math.PI) * a * 0.5, h * 0.5 - Math.sin(t * Math.PI) * a * 0.5), g.stroke();
    (g.fillStyle = '#4a5f70'), g.fillRect(x + 5, h * 0.56, a / 2 - 8, h * 0.36), g.fillRect(x + a / 2 + 3, h * 0.56, a / 2 - 8, h * 0.36);
  }
}
const SIX = [0, 1, 2, 3, 4, 5].map((k) => 4.2 + 3.05 * k);
const arches = {
  name: 'acharnon-promitheos arches', at: AT, seed: 8918, levels: 7, gf: 4.2, fh: 3.05, back: 0, first: 9, sun: true, paint: PALE, slab: [0.2, PALE],
  ring: [[-33, -19.8, 0], [-33.1, -18.5, 1], [-17.8, -18.4, 1], [-16.2, -12.3, 0], [-39.2, -11.1, 1], [-37.9, -19.6, 0]],
  frames: { N: { wall: 1 }, A: { wall: 2 }, W: { wall: 4 } },
  storeys: { 1: [[15.3, 'blind']], 2: [[6.3, 'blind']], 4: [[8.6, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.2, 0, PALE], ['A', 0, null, -0.8, 4.2, 0, PALE], ['W', 0, null, -0.8, 4.2, 0, PALE]],
  panes: [...SIX.flatMap((y, k) => [['N', 0.9, 14.4, y, y + 3.03, 0.04, WINDOW, 0, 5, k + 1], ['W', 0.5, 8.1, y, y + 3.03, 0.04, WINDOW, 0, 3, k + 1]])],
  boxes: [
    ...SIX.map((y) => ['A', 0.2, 5.75, y - 0.1, y + 0.1, 0, 0.22, 0xddd5ce]), ['A', 0, 0.22, 4.2, 22.4, 0, 0.14, PALE], ['A', 5.73, 6.28, 4.2, 22.4, 0, 0.14, PALE], ['A', 0, 6.3, 22, 22.9, 0, 0.3, 0xddd5ce],
    ...[0.4, 3.4, 6.1, 8.8, 11.5, 14.4].map((u) => ['N', u, u + 0.4, 4.2, 22.3, 0, 0.3, 0xddd5ce]),
  ],
  boards: [['A', 0, 6.28, 0, 4.05, 0.05, 'arcade'], ...SIX.map((y) => ['A', 0.4, 5.6, y + 0.8, y + 2.35, 0.05, 'fans'])],
  pictures: { arcade: [400, 258, arcade], fans: [364, 108, fans] },
  street: [['clear', 'A', 1.1, 12.7, 1.5, 'tree'], ['clear', 'A', 5, 12.2, 1.5, 'tree'], ['clear', 'A', 8.2, 12.8, 1.5, 'tree'], ['cypress', 'A', 15.4, 2.6, 1]],
};

const RED = '#c01528';
function grille(g, w, h) {
  ground(g, w, h, '#1b1a1c'), (g.fillStyle = '#8f1c26'), g.fillRect(0, h * 0.86, w, h * 0.14), g.fillRect(0, h * 0.24, w, 6), g.fillRect(0, 0, 6, h), g.fillRect(w - 6, 0, 6, h), g.fillRect(w / 2 - 4, h * 0.24, 8, h);
  for (let x = 12; x < w; x += 11) g.fillRect(x, h * 0.26, 2.5, h * 0.62); (g.fillStyle = '#d9d8d2'), g.fillRect(w * 0.12, h * 0.55, w * 0.1, h * 0.14), g.fillRect(w * 0.6, h * 0.5, w * 0.2, h * 0.12);
}
function school(g, w, h) {
  ground(g, w, h, '#3b2b20'); (g.fillStyle = '#1d1815'); for (let i = 0; i < 3; i++) for (let k = 0; k < 7; k++) g.fillRect(w * (0.05 + 0.1 * i), h * (0.2 + 0.1 * k), w * 0.07, h * 0.08);
  (g.fillStyle = '#17181b'), g.fillRect(w * 0.42, h * 0.08, w * 0.55, h * 0.88), lattice(g, w * 0.42, h * 0.08, w * 0.55, h * 0.88, '#6d6f72', 8);
  ['#c9473f', '#b9a045', '#3fa56a'].forEach((c, k) => { (g.fillStyle = c), g.beginPath(), g.arc(w * 0.66, h * (0.2 + 0.1 * k), h * 0.038, 0, 7), g.fill(); }), scrawl(g, w * 0.5, h * 0.82, w * 0.4, h * 0.05, '#c9c9c4', 6);
}
function learner(g, w, h) {
  ground(g, w, h, '#bcbab7'), (g.fillStyle = '#b8323c'), g.fillRect(w * 0.42, h * 0.16, w * 0.07, h * 0.42), g.fillRect(w * 0.42, h * 0.49, w * 0.22, h * 0.09);
  scrawl(g, w * 0.14, h * 0.64, w * 0.72, h * 0.08, '#6b6b70', 12), says(g, 'ΣΧΟΛΗ ΟΔΗΓΩΝ', w / 2, h * 0.88, w * 0.86, 'plain', h * 0.14, '#a8404a');
}
function sale(g, w, h) {
  ground(g, w, h, '#9aa09a'); for (let k = 0; k < 4; k++) { const x = w * (0.01 + 0.25 * k); (g.fillStyle = '#20262a'), g.fillRect(x, h * 0.03, w * 0.23, h * 0.94), says(g, k % 2 ? 'ΤΕΛΟΣ' : 'ΤΩΡΑ', x + w * 0.115, h * 0.13, w * 0.19, 'plain', h * 0.12, '#d8df3a'), says(g, 'ΕΥΚΑΙΡΙΕΣ', x + w * 0.115, h * 0.26, w * 0.2, 'plain', h * 0.09, '#d8df3a'), dummy(g, x + w * 0.08, h * 0.95, h * 0.5, '#6f7b88'), dummy(g, x + w * 0.16, h * 0.95, h * 0.48, '#4a3d44'); }
}
const ribs = (g, w, h) => { ground(g, w, h, '#c4c0b4'); (g.fillStyle = '#7e7b72'); for (let x = 4; x < w; x += 10) g.fillRect(x, 0, 3, h); };
const otto = (g, w, h) => { ground(g, w, h, '#c8c4ba'), says(g, 'OTTO/TREND', w * 0.5, h * 0.55, w * 0.94, 'slab', h * 0.6, '#9d2c33', 800), (g.fillStyle = '#a19d93'), g.fillRect(0, 0, 2, h), g.fillRect(0, h - 3, w, 3); };
function sweets(g, w, h) {
  ground(g, w, h, '#2b62a8'); const r = dice(21); for (let k = 0; k < 46; k++) (g.fillStyle = ['#d9423c', '#f2f0e8', '#e9b83a', '#5bb7d8', '#7b3f8c'][k % 5]), g.save(), g.translate(w * r(), h * (0.4 + 0.55 * r())), g.rotate(r() * 3), g.fillRect(-15, -6, 30, 12), g.restore();
  says(g, 'ΠΑΝΤΟΠΩΛΕΙΟ', w / 2, h * 0.24, w * 0.85, 'plain', h * 0.17, '#f3e9e4', 800);
}
function shelves(g, w, h) {
  ground(g, w, h, '#1d1c20'); const r = dice(33); for (let y = 0; y < 6; y++) for (let x = 0; x < 26; x++) (g.fillStyle = ['#c9473f', '#e2b13a', '#4f8bb5', '#d9d5cb', '#63a05c', '#b85b8e'][Math.floor(r() * 6)]), g.fillRect((w * x) / 26, h * (0.05 + 0.155 * y), w / 32, h * 0.11);
  (g.fillStyle = '#0f1013'), g.fillRect(w * 0.12, h * 0.04, w * 0.24, h);
}
function keys(g, w, h) { ground(g, w, h, '#f0ede2'), (g.fillStyle = '#e8c52c'), g.fillRect(0, h * 0.6, w, h * 0.4), says(g, 'ΚΛΕΙΔΑΡΑΣ', w / 2, h * 0.32, w * 0.86, 'slab', h * 0.5, '#c0242c', 800), says(g, 'ΚΛΕΙΔΙΑ - ΚΛΕΙΔΑΡΙΕΣ - ΡΟΛΛΑ', w / 2, h * 0.79, w * 0.86, 'plain', h * 0.2, '#2a2a30'); }
function moon(g, w, h) {
  ground(g, w, h, '#2c2358'), says(g, 'MOON', w * 0.27, h * 0.27, w * 0.4, 'serif', h * 0.36, '#b9b4d6'), says(g, 'Hair Salon', w * 0.62, h * 0.4, w * 0.3, 'brush', h * 0.27, '#e0c96a');
  (g.fillStyle = '#17132c'), g.fillRect(0, h * 0.64, w, h * 0.36); for (let k = 0; k < 8; k++) (g.fillStyle = '#a8917f'), g.beginPath(), g.ellipse(w * (0.09 + 0.117 * k), h * 0.83, h * 0.08, h * 0.12, 0, 0, 7), g.fill(), (g.fillStyle = '#1b1614'), g.fillRect(w * (0.09 + 0.117 * k) - h * 0.08, h * 0.69, h * 0.16, h * 0.08);
}
const BLUE = 0x35507c;
const school24 = {
  name: 'acharnon-promitheos school', at: AT, seed: 24929, levels: 6, gf: 4.5, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xd2bfa0, slab: [0.24, 0xcac4b8],
  flats: { rail: 'bars', iron: 0xb9b5aa, cloth: false },
  ring: [[21.6, -22.1, 2], [23.8, -22.4, 2], [25.9, -17.2, 2], [29.1, -19, 2], [29, -20.8, 2], [45.4, -21.7, 2], [46.3, -20.8, 0], [46.9, -7, 1], [12.5, -4.7, 1], [9, -18.4, 0]],
  frames: { P: { wall: 7 }, A: { wall: 8 } },
  storeys: { 7: [[11.5, 'flats'], [23, 'flats'], [34.48, 'flats']], 8: [[7, 'flats'], [14.14, 'flats']] },
  plain: [['A', 0, 8.2, -0.8, 4.5, 0, 0x4b4d52], ['A', 8.2, null, -0.8, 4.5, 0, 0x8f908b], ['P', 0, 11, -0.8, 4.5, 0, 0x8f908b], ['P', 11, null, -0.8, 4.5, 0, 0x4a4846]],
  panes: [['P', 6.6, 9.4, 0.1, 2.1, 0.05, SHOP, CLOTHES], ['P', 9.8, 10.9, 0, 2.1, 0.05, DOOR], ['P', 18.2, 20.6, 0, 2.7, 0.05, DOOR], ['P', 28.2, 33, 0.1, 2.35, 0.05, BIG, SMALL, 2]],
  boxes: [
    ['A', 5.6, 8.2, 3.05, 4.4, 0, 0.35, 0xc01528], ['A', 5.6, 5.85, -0.8, 3.05, 0, 0.12, 0xc01528], ['A', 7.95, 8.2, -0.8, 3.05, 0, 0.12, 0xc01528],
    ['A', 8.6, 14.14, 2.15, 3.2, 0, 0.3, 0xc8c4ba], ['P', 0, 10.6, 2.15, 3.2, 0, 0.3, 0xc8c4ba], ['P', 12, 16.5, 2.75, 4.4, 0, 0.9, 0x2b62a8], ['P', 22.2, 27.4, 3, 4.3, 0, 0.5, 0xe8e2c8], ['P', 28, 33.2, 2.5, 3.95, 0, 0.25, 0x2c2358], ['P', 21.5, 22, -0.8, 4.5, 0, 0.1, 0x8a8a88],
    ['P', 10.7, 11.6, 3.2, 4, 0, 0.45, 0xb9b9b4],
  ],
  cloths: [['A', 0.15, 3, 4.4, 1.5, 1.65, 0xc4c1bc], ['A', 3.05, 5.55, 4.4, 1.5, 1.65, 0xbcbab7], ['A', 5.6, 14, 7.35, 1.4, 0.7, 0xd6d4cd], ['A', 5, 13.8, 10.4, 1.5, 1.1, 0x6f8fae], ['A', 1, 8, 13.45, 1.4, 0.8, 0x1f8fa0], ['A', 5, 13.8, 16.5, 1.4, 0.4, 0x2c7f97],
    ['P', 6, 11.2, 7.35, 1.4, 1, BLUE], ['P', 12.6, 22.6, 7.35, 1.5, 1.3, BLUE], ['P', 13, 22.6, 10.4, 1.4, 0.7, BLUE], ['P', 23.4, 34, 10.4, 1.4, 0.8, 0x4d8088], ['P', 23.4, 34, 13.45, 1.4, 0.8, 0x4a5f7c], ['P', 1, 11, 16.5, 1.4, 0.6, 0x2f8f70]],
  boards: [['A', 0.5, 2.7, 0, 2.9, 0.06, 'grille'], ['A', 3.1, 5.5, 0, 2.9, 0.06, 'school', 0.06], ['A', 3.1, 5.5, 2.85, 4.3, 0, 'learner', 0, 'cloth'], ['A', 5.6, 8.2, 3.05, 4.4, 0.37, 'smoke', 0.3], ['A', 5.85, 7.95, 0, 3.05, 0.06, 'shut'],
    ['A', 8.7, 14.05, 0.05, 2.12, 0.06, 'sale', 0.15], ['A', 9.6, 13.4, 2.17, 3.18, 0.32, 'otto'], ['A', 8.6, 14.14, 3.2, 4.45, 0.06, 'ribs'], ['P', 0, 10.6, 3.2, 4.45, 0.06, 'ribs'], ['P', 0.6, 6.2, 0.05, 2.12, 0.06, 'sale', 0.15], ['P', 5.6, 9.4, 2.17, 3.18, 0.32, 'otto'],
    ['P', 12, 16.5, 2.75, 4.4, 0.92, 'sweets', 0.25], ['P', 12, 16.5, 0, 2.7, 0.06, 'shelves', 0.3], ['P', 22.2, 27.4, 3, 4.3, 0.52, 'keys', 0.3], ['P', 22.4, 27.2, 0, 2.95, 0.06, 'white'], ['P', 28, 33.2, 2.5, 3.95, 0.27, 'moon', 0.3]],
  pictures: { grille: [180, 235, grille], school: [200, 240, school], learner: [280, 215, learner], smoke: plate(300, 150, RED, [['NOBACCO', 0.52, 'plain', 62, '#f1eeea']]), shut: [130, 180, slats('#b3202e', '#86121f')], sale: [380, 146, sale], otto: [330, 88, otto], ribs: [400, 40, ribs], sweets: [330, 120, sweets], shelves: [230, 138, shelves], keys: [400, 100, keys], white: [180, 110, slats('#c9c5bb', '#97938a')], moon: [400, 112, moon] },
  rails: [['A', 0.5, 4, 0, 0.8, 5.4, 'bars', 0x35373a]],
  glows: [['P', 14.2, 1.3, 2.8, 2.8, 2, 1.2], ['P', 30.6, 1.2, 2.6, 2.6, 2, 1]],
};

function window24(g, w, h) {
  ground(g, w, h, '#23262d'), (g.fillStyle = '#e9e7e2'), g.fillRect(w * 0.3, h * 0.26, w * 0.36, h * 0.09); ['#4c4660', '#b8c3cf', '#d8d6d0', '#272b36', '#a98ea6'].forEach((c, k) => dummy(g, w * (0.12 + 0.19 * k), h * 0.95, h * 0.56, c));
  (g.strokeStyle = '#a9adb0'), (g.lineWidth = 5), g.strokeRect(2, 2, w - 4, h - 4), (g.fillStyle = '#c33139'), g.fillRect(w * 0.3, h * 0.02, w * 0.14, h * 0.07);
}
const NAVY = 0x23263a, TURQ = 0x2fae98, FOUR = [0, 1, 2, 3].map((k) => 4.2 + 3.05 * k);
const brooks = {
  name: 'acharnon-promitheos brooks', at: AT, seed: 24931, levels: 5, gf: 4.2, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xb9aa97, slab: [0.2, 0xcdc7bb], worn: 0.3,
  flats: { rail: 'bars', iron: 0xa8aaa4, cloth: 0x2f6f5a, stripes: false },
  ring: [[18.6, -37, 2], [20.1, -31.9, 2], [17.2, -30.9, 2], [17.1, -25.6, 2], [20.8, -26.3, 2], [21.6, -22.1, 0], [9, -18.4, 1], [5.2, -33.1, 0]],
  frames: { A: { wall: 6 } },
  storeys: { 6: [[0.4, 'blind'], [4.4, 'flats'], [11.7, 'blind'], [14.9, 'flats'], [15.18, 'blind']] },
  plain: [['A', 0, 0.4, -0.8, 4.2, 0, 0x9a948a], ['A', 0.4, 7.3, -0.8, 4.2, 0, NAVY], ['A', 7.3, 9.8, -0.8, 4.2, 0, 0x9d998f], ['A', 9.8, 12.3, -0.8, 4.2, 0, 0xbdbab2], ['A', 12.3, null, -0.8, 4.2, 0, TURQ]],
  panes: [...FOUR.flatMap((y, k) => [['A', 5, 7.6, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['A', 9, 11.6, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1]]), ['A', 7.9, 9.15, 0, 2.5, 0.05, DOOR], ['A', 10.2, 12, 0.2, 2.6, 0.05, SHOP, CLOTHES], ['A', 12.9, 14.6, 0.2, 2.75, 0.05, SHOP, CLOTHES]],
  boxes: [['A', 0, 15.18, 16.4, 16.65, 0, 1, 0xcdc7bb], ['A', 12.35, 12.8, -0.8, 3.7, 0, 0.12, TURQ], ['A', 14.7, 15.15, -0.8, 3.7, 0, 0.12, TURQ]],
  rails: [['A', 0.3, 15, 16.65, 0.9, 0.95, 'bars', 0xc9c7c0]],
  cloths: [['A', 0.3, 7.3, 4.15, 1.2, 0.5, NAVY], ['A', 9.8, 12.3, 4.1, 1.3, 1.2, 0xc6c3bc], ['A', 12.35, 15.1, 4.1, 1, 0.45, 0x149a78]],
  boards: [['A', 0.8, 7, 2.75, 3.4, 0.05, 'brooks', 0.6], ['A', 1.2, 4.1, 0.1, 2.65, 0.06, 'window', 0.2], ['A', 5, 6.9, 0.1, 2.5, 0.06, 'window', 0.2], ['A', 10, 12.1, 3.1, 3.9, 0, 'faint', 0, 'cloth'], ['A', 12.9, 14.6, 2.9, 3.25, 0.06, 'sign'], ['A', 0.8, 3, 7.7, 8.3, 1.32, 'doctor']],
  pictures: { brooks: plate(500, 56, '#23263a', [['BROOKS', 0.53, 'plain', 46, '#f1f1ee']]), window: [260, 230, window24], faint: [140, 52, (g, w, h) => { ground(g, w, h, '#c6c3bc'), scrawl(g, w * 0.2, h * 0.3, w * 0.6, h * 0.35, '#aeaba5', 7); }], sign: [170, 36, (g, w, h) => { ground(g, w, h, '#d9d2c6'), scrawl(g, w * 0.1, h * 0.25, w * 0.8, h * 0.55, '#a33a3a', 14); }], doctor: plate(180, 50, '#e6ecf0', [['ΔΕΡΜΑΤΟΛΟΓΟΣ', 0.5, 'plain', 20, '#3b6da0']]) },
  street: [['kiosk', 'A', 2, 4.2, 2.8]],
  glows: [['A', 4, 1.3, 2.9, 4, 2, 1.2], ['A', 13.7, 1.2, 2.6, 2, 2, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_11': { 8915: dark, 8917: pharmacy, 8918: arches }, '16_11': { 24929: school24, 24931: brooks } };
