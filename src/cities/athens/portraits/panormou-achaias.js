// Πανόρμου with Αχαΐας in Αμπελόκηποι. Measured on Mapillary 721322722376641, 146391807960813, 384072780073080 (April 2022), 1303915226770099, 253378486988708, 627186765019627, 998324391117063 (January 2022),
// 1032761954040688, 481065107053867 (spring 2022) and 1269954480500347, 437892518384419, 2883465588628988, 598371448511871, 758250068561830, 166338532593903, 477217864231339 (July 2022).
// The map draws the edge of the balconies: the walls stand 1 to 3 m behind it, which two photos of each front from different places agree on.
import { BIG, CAFE, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [2328, -1883];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const glass = (g, x, y, w, h, a = '#39434a', b = '#14181b') => {
  const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h);
  (g.fillStyle = 'rgba(210,225,230,.1)'), g.beginPath(), g.moveTo(x + w * 0.15, y + h), g.lineTo(x + w * 0.45, y), g.lineTo(x + w * 0.65, y), g.lineTo(x + w * 0.35, y + h), g.fill();
};
const strokes = (g, x, y, w, h, col, seed = 5) => { const r = dice(seed); g.fillStyle = col; for (let k = x; k < x + w; k += h * (0.6 + r())) g.fillRect(k, y + h * 0.3 * r(), h * 0.45, h * 0.7); };
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const scrawl = (g, x, y, s, col) => { (g.strokeStyle = col), (g.lineWidth = s * 0.09), g.beginPath(), g.moveTo(x, y); const r = dice(23); for (let k = 0; k < 9; k++) g.quadraticCurveTo(x + s * (k * 0.35 + r() * 0.4), y - s * r(), x + s * (k * 0.35 + 0.3), y + s * 0.3 * r()); g.stroke(); };

// --- the bank with the language school above it
const GREY = 0x9b9a9e, CREAM = 0xe2d6c6;
const mark = (g, x, y, s) => { (g.strokeStyle = '#e3271f'), (g.lineWidth = s * 0.16), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x - s * 0.5, y + s * 0.3), g.lineTo(x - s * 0.1, y - s * 0.4), g.lineTo(x + s * 0.12, y + s * 0.2), g.lineTo(x + s * 0.3, y - s * 0.3), g.lineTo(x + s * 0.5, y + s * 0.35), g.lineTo(x - s * 0.4, y + s * 0.42), g.stroke(); };
function eurobank(g, w, h) { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#1b1f49'), f.addColorStop(1, '#3c4377'), (g.fillStyle = f), g.fillRect(0, 0, w, h), box(g, 0, h * 0.93, w, h * 0.07, '#b3262b'); says(g, 'EUROBANK', w * 0.47, h * 0.5, w * 0.3, 'plain', h * 0.46, '#ffffff', 800), mark(g, h * 0.5, h * 0.5, h * 0.6), mark(g, w - h * 0.5, h * 0.5, h * 0.6); }
function atm(g, w, h) { ground(g, w, h, '#20254f'), box(g, 0, 0, w * 0.06, h, '#c92a2a'), says(g, 'EUROBANK', w * 0.52, h * 0.09, w * 0.7, 'plain', h * 0.05, '#fff'); box(g, w * 0.18, h * 0.24, w * 0.66, h * 0.4, '#c4c7c9'), box(g, w * 0.26, h * 0.29, w * 0.4, h * 0.13, '#2f5674'), box(g, w * 0.26, h * 0.47, w * 0.5, h * 0.06, '#5d6266'), box(g, w * 0.18, h * 0.6, w * 0.66, h * 0.04, '#84898c'); }
function shutter(g, w, h) { roller('#87908f', '#707a7a')(g, w, h), mark(g, w * 0.5, h * 0.42, w * 0.5), box(g, 0, h * 0.18, w, 6, '#c9c8c0'); }
function doors(g, w, h) { ground(g, w, h, '#e4e2d8'); const b = w / 4; for (let k = 0; k < 4; k++) glass(g, b * k + b * 0.14, h * 0.27, b * 0.74, h * 0.66, k === 2 ? '#c5c9c4' : '#4b5557', k === 2 ? '#a9afab' : '#1b2022'), glass(g, b * k + b * 0.06, h * 0.03, b * 0.88, h * 0.18, '#7e9395', '#5b7274'); box(g, b * 0.93, h * 0.55, b * 0.12, h * 0.16, '#27306a'); }
function school(g, w, h) {
  ground(g, w, h, '#eef0f1'), box(g, 0, 0, w * 0.09, h, '#3a78bd'), box(g, w * 0.9, 0, w * 0.1, h, '#4d8fc9'); (g.fillStyle = '#f2d54a'); for (let k = 0; k < 12; k++) g.fillRect(w * 0.045 + h * 0.25 * Math.cos(k * 0.5236) - 2, h * 0.5 + h * 0.25 * Math.sin(k * 0.5236) - 2, 4, 4);
  const r = dice(9); for (let k = 0; k < 9; k++) box(g, w * 0.13 + (k % 3) * h * 0.16, h * (0.2 + 0.18 * Math.floor(k / 3)), h * 0.12, h * 0.13, ['#d9534a', '#e98f86', '#7a8fb8', '#8a6d9b'][Math.floor(r() * 4)]);
  says(g, 'ΚΕΝΤΡΟ ΞΕΝΩΝ ΓΛΩΣΣΩΝ', w * 0.56, h * 0.62, w * 0.6, 'plain', h * 0.34, '#4a4c52'), strokes(g, w * 0.55, h * 0.18, w * 0.22, h * 0.13, '#8b8d92');
}
const bank = {
  name: 'panormou-achaias bank', at: AT, seed: 19362, levels: 6, gf: 4.9, fh: 2.85, back: 1, first: 1, sun: true, paint: 0xd8cabb, slab: [0.45, CREAM], flats: { rail: 'bars', iron: 0x6b5a4c, cloth: false },
  ring: [[-28.5, -29.2, 2], [-21.6, -33.9, 1], [-8.15, -14.95, 1], [-15.3, -10.1, 0]],
  frames: { E: { wall: 1 }, P: { wall: 2 } },
  storeys: { 1: [[10, 'flats', { deep: 1.3 }], [23.23, 'flats']], 2: [[8.63, 'flats', { deep: 1.3 }]] },
  plain: [['P', 0, null, -0.8, 4.9, 0, GREY], ['E', 0, null, -0.8, 4.9, 0, 0xaaa79f]],
  panes: [['P', 0.5, 2.2, 3.95, 4.6, 0.04, BIG, OFFICE], ['P', 3.7, 7.9, 3.95, 4.7, 0.04, BIG, OFFICE, 3]],
  boxes: [
    ['P', 0, 0.35, -0.8, 4.9, 0, 0.25, 0xa8a7ab], ['P', 2.3, 3.5, -0.8, 3.1, 0, 0.12, 0xa3a2a7], ['P', 8.2, 8.63, -0.8, 4.9, 0, 0.25, 0xa8a7ab], ['P', 0.3, 8.3, 3.08, 3.9, 0, 0.5, 0x24295a],
    ['P', 0, 10.05, 4.72, 5.95, 1.32, 1.45, 0xe9ebec], ['E', -1.31, 10, 4.73, 5.94, 1.32, 1.45, 0xe9ebec], ['P', 0, 10.05, 7.6, 8.6, 1.32, 1.42, CREAM], ['E', -1.31, 10, 7.61, 8.59, 1.32, 1.42, CREAM],
    ['P', 3.6, 8.6, -0.8, 0.12, 0.02, 2.6, 0xc9c2b6], ['P', 0.2, 4.6, -0.8, 0.95, 2.7, 2.95, 0xb7b0a4], ['P', 4.35, 4.6, -0.8, 0.95, 0.6, 2.7, 0xb7b0a4],
    ['E', 4.85, 7.05, 1.12, 1.28, 0, 0.14, 0xd8d3c4], ['E', 10, 10.4, -0.8, 4.9, 0, 0.12, 0xa8a59d],
  ],
  cloths: [['E', 1.55, 4.05, 3.1, 0.55, 0.65, 0x23274f]],
  rails: [['P', 0.2, 2, 0.95, 0.5, 2.8, 'bars', 0x8b8f92], ['E', 7.4, 9.4, 0, 0.75, 1.95, 'bars', 0xc9cac8], ['E', 10.4, 12.4, 0, 0.75, 1.95, 'bars', 0xc9cac8]],
  boards: [['P', 0.3, 8.3, 3.1, 3.88, 0.52, 'eurobank', 0.7], ['P', 7.15, 8.15, 0.15, 2.95, 0.14, 'atm', 0.4], ['P', 0.5, 2.2, 0.3, 3, 0.05, 'shutter'], ['P', 3.65, 7.05, 0.13, 3.05, 0.05, 'doors', 0.15],
    ['P', 0.05, 10, 4.76, 5.92, 1.47, 'school', 0.15], ['E', -1.4, 9.9, 4.76, 5.92, 1.47, 'school', 0.15], ['P', 4.7, 10, 7.7, 8.55, 1.44, 'physio', 0.1], ['P', 3, 5.4, 10.75, 11.3, 1.36, 'let'],
    ['E', 1.6, 4, 0.2, 4.5, 0.05, 'bay', 0.08], ['E', 4.05, 10, 0, 4.6, 0.04, 'blinds']],
  pictures: { eurobank: [660, 64, eurobank], atm: [90, 250, atm], shutter: [110, 174, shutter], doors: [240, 206, doors], school: [600, 70, school], physio: plate(440, 70, '#1c9fc4', [['ΦΥΣΙΚΟΘΕΡΑΠΕΙΑ', 0.46, 'plain', 44, '#ffffff']]), let: [170, 40, (g, w, h) => { ground(g, w, h, '#efe9e4'), strokes(g, 8, 5, w - 16, 12, '#c43c3c'), strokes(g, 14, 22, w - 30, 10, '#c43c3c', 8); }],
    bay: [120, 215, (g, w, h) => { ground(g, w, h, '#ddd8c8'); box(g, w * 0.06, h * 0.02, w * 0.88, h * 0.09, '#77746d'); for (let k = 0; k < 3; k++) for (const [y, a] of [[0.14, 0.16], [0.34, 0.42], [0.79, 0.18]]) glass(g, w * (0.06 + k * 0.31), h * y, w * 0.27, h * a, '#9fb0ae', '#66777a'); }],
    blinds: [360, 278, (g, w, h) => { // the wall comes with the windows, or the scribble would lie on a patch of another grey
      ground(g, w, h, '#a5a29a'); for (const [x, a] of [[0.16, 0.32], [0.6, 0.16], [0.81, 0.15]]) { box(g, w * x - 5, h * 0.24 - 5, w * a + 10, h * 0.48 + 10, '#d8d3c4'), glass(g, w * x, h * 0.24, w * a, h * 0.48, '#8fa19c', '#5f706c'); (g.fillStyle = 'rgba(225,232,225,.22)'); for (let y = h * 0.25; y < h * 0.7; y += 5) g.fillRect(w * x, y, w * a, 2); }
      scrawl(g, w * 0.22, h * 0.88, 26, '#26262a'); }] },
  street: [['bush', 'P', 3.1, 1.7, 1], ['bush', 'P', 1.7, 1.8, 0.7], ['bollard', 'E', 1, 1.95], ['bollard', 'E', 3.2, 1.95], ['bollard', 'E', 5.4, 1.95],
    // the garden across Αχαΐας stands before a house that has no portrait, so it is measured from here
    ['clear', 'P', 24.1, 7.3, 3, 'tree'], ['mulberry', 'P', 26, 6.3, 1.1], ['mulberry', 'P', 22.4, 6.4, 1], ['bush', 'P', 19.8, 3.6, 1.2], ['bush', 'P', 22.8, 3.4, 1.1], ['thicket', 'P', 26, 3.6, 1], ['bush', 'P', 29, 4, 1.2]],
  glows: [['P', 5.4, 1.4, 2.6, 2.6, 1.8, 1]],
};

// --- the supermarket under the long block
const COAL = 0x54585e;
function bays(g, w, h) { ground(g, w, h, '#8f9296'); const b = w / 3; for (let k = 0; k < 3; k++) k === 1 ? glass(g, b * k + 5, h * 0.05, b - 10, h * 0.93) : glass(g, b * k + 5, h * 0.05, b - 10, h * 0.93, '#dfe3e2', '#b9bfbf'); box(g, 0, h * 0.62, w, h * 0.045, '#c8322a'), box(g, 0, 0, w, h * 0.04, '#3c3f44'); }
function letters(g, w, h) { ground(g, w, h, '#54585e'); (g.fillStyle = '#e9ecee'); const t = 'ΣΚΛΑΒΕΝΙΤΗΣ'; for (let k = 0; k < t.length; k++) says(g, t[k], w * (0.045 + 0.091 * k), h * 0.54, w * 0.075, 'plain', h * 0.86, '#e9ecee', 700); }
function sign(g, w, h) { ground(g, w, h, '#54585e'); (g.strokeStyle = '#f08a1d'), (g.lineWidth = h * 0.17), g.beginPath(), g.arc(w * 0.3, h * 0.36, h * 0.24, -0.4, 2.2), g.stroke(), g.beginPath(), g.arc(w * 0.68, h * 0.6, h * 0.24, 2.9, 5.4), g.stroke(); }
function chemist(g, w, h) { ground(g, w, h, '#1f6b3e'); box(g, 0, 0, w, h * 0.16, '#2b3a2c'), says(g, 'φαρμακείο', w * 0.5, h * 0.085, w * 0.9, 'plain', h * 0.12, '#f0c02c', 800); for (const [x, a] of [[0.05, 0.27], [0.37, 0.26], [0.68, 0.27]]) glass(g, w * x, h * 0.22, w * a, h * (x === 0.37 ? 0.76 : 0.5), x === 0.37 ? '#2a2f2e' : '#a9c4b4', x === 0.37 ? '#0f1212' : '#4c6a5a'); }
const slats = (g, w, h) => { ground(g, w, h, '#dedcd5'); (g.fillStyle = '#b9b6ad'); for (let y = 6; y < h; y += 12) g.fillRect(0, y, w, 2.5); };
const market = {
  name: 'panormou-achaias market', at: AT, seed: 19357, levels: 5, gf: 7.5, fh: 2.9, back: 1, first: 1, sun: true, paint: 0xb9b6b0, slab: [0.25, 0xc9cbcb], flats: { rail: 'wall', iron: 0xaeb3b5, cloth: 0xe39a3e, stripes: false },
  ring: [[-40.7, -13.2, 0], [-45, -19.2, 2], [-29.4, -30.2, 2], [-28.5, -29.2, 0], [-15.3, -10.1, 1], [-45.7, 11.4, 1], [-55.7, -2.5, 0]],
  frames: { P: { wall: 4 }, W: { wall: 5 } },
  storeys: { 4: [[35.2, 'flats', { deep: 1.4 }], [37.23, 'blind']] },
  plain: [['P', 0, 10.4, -0.8, 7.5, 0, 0xd5d2ca], ['P', 10.4, 13.7, -0.8, 7.5, 0, 0x8d7f70], ['P', 13.7, 17.4, -0.8, 7.5, 0, 0x77797b], ['P', 17.4, null, -0.8, 7.5, 0, COAL], ['W', 0, null, -0.8, 7.5, 0, 0xcfccc3]],
  panes: [['P', 11, 13.3, 0, 2.7, 0.05, DOOR], ['P', 19.6, 21.7, 0, 3.1, 0.05, BIG, MARKET], ['P', 18, 35.8, 6.1, 7.2, 0.04, BIG, OFFICE, 9], ['P', 1, 16.8, 5.4, 7, 0.04, BIG, OFFICE, 7]],
  boxes: [['P', 17.4, 36.6, 3.35, 3.6, 0, 0.35, 0x3b3e43], ['P', 17.4, 17.75, -0.8, 7.5, 0, 0.25, 0x8f9296], ...[22, 26.6, 31.2, 35.8].map((u) => ['P', u - 0.05, u + 0.35, -0.8, 3.35, 0, 0.22, 0x8f9296]), ['P', 10.5, 10.95, -0.8, 5, 0, 0.1, 0xcf6a2a], ['P', 0, 17.4, 4.6, 4.85, 0, 0.5, 0xb9b8b2]],
  cloths: [['P', 14, 20.5, 16, 1.6, 0.5, 0xe8983a], ['P', 21, 28, 16, 1.6, 0.6, 0xe39436], ['P', 28.4, 34.8, 16, 1.6, 0.7, 0xe8983a], ['P', 0.7, 7, 13.1, 1.6, 0.8, 0xd9b48a], ['P', 21, 34.8, 13.1, 1.6, 0.8, 0xe2a184], ['P', 0.7, 6.8, 10.2, 1.6, 0.8, 0xe0a05a], ['P', 17, 34.8, 10.2, 1.7, 0.8, 0xe6983c]],
  boards: [['P', 0.2, 10.3, 0, 4.3, 0.04, 'slats'], ['P', 14, 17, 0, 3.7, 0.06, 'chemist', 0.3], ...[22.35, 26.95, 31.55].map((u) => ['P', u, u + 4.2, 0, 3.3, 0.06, 'bays', 0.12]), ['P', 24.6, 35.6, 4.6, 5.6, 0.06, 'letters', 0.5], ['P', 18.6, 21.6, 4, 5.8, 0.06, 'sign', 0.5]],
  pictures: { slats: [160, 68, slats], chemist: [180, 222, chemist], bays: [240, 143, bays], letters: [700, 64, letters], sign: [180, 108, sign] },
  street: [['clear', 'P', 21.1, 7, 2.5, 'tree'], ...[8.5, 12.3, 15.7, 18.9, 22.6, 26, 29.4, 33].map((u, k) => ['mulberry', 'P', u, 4.2, [1, 0.9, 0.95, 0.8, 1.05, 0.85, 1, 0.9][k]])],
  glows: [['P', 20.6, 1.4, 3, 2.6, 2, 1.2], ['P', 15.5, 1.2, 2.4, 1.6, 2.1, 1.4]],
};

// --- the pawnbroker's corner
const FOAM = '#3c9a35';
const coins = (g, x, y, n, s) => { for (let k = 0; k < n; k++) box(g, x, y - k * s * 0.3, s, s * 0.26, k % 2 ? '#d8a02e' : '#f0c75a'); };
const rise = (g, x, y, s) => { (g.strokeStyle = '#c0201f'), (g.lineWidth = s * 0.09), (g.lineJoin = 'miter'), g.beginPath(), g.moveTo(x, y); for (const [a, b] of [[0.1, -0.16], [0.2, 0.1], [0.3, -0.2], [0.42, 0.12], [0.55, -0.05], [0.85, -0.42]]) g.lineTo(x + s * a, y + s * b); g.stroke(), (g.fillStyle = '#c0201f'), g.beginPath(), g.moveTo(x + s * 0.72, y - s * 0.42), g.lineTo(x + s * 1.02, y - s * 0.6), g.lineTo(x + s * 0.94, y - s * 0.22), g.fill(); };
const confetti = (g, w, h, n) => { const r = dice(31); for (let k = 0; k < n; k++) (g.fillStyle = ['#e6cf6a', '#cddb7a', '#f0dd8c'][k % 3]), g.beginPath(), g.arc(w * r(), h * r(), 4 + 6 * r(), 0, 7), g.fill(); };
function pawn(g, w, h) {
  ground(g, w, h, FOAM), confetti(g, w * 0.17, h * 0.8, 40), rise(g, w * 0.01, h * 0.5, w * 0.36);
  says(g, 'GOLD TRADE', w * 0.63, h * 0.14, w * 0.44, 'plain', h * 0.16, '#cf1d1f', 800), says(g, 'ΕΝΕΧΥΡΟΔΑΝΕΙΣΤΗΡΙΟ', w * 0.69, h * 0.27, w * 0.58, 'plain', h * 0.12, '#3b4450', 800), says(g, 'ΑΓΟΡΑ ΧΡΥΣΟΥ', w * 0.54, h * 0.39, w * 0.32, 'plain', h * 0.1, '#3b4450', 800);
  for (let k = 0; k < 5; k++) coins(g, w * (0.23 + 0.062 * k), h * 0.93, [8, 11, 9, 12, 7][k], w * 0.055); box(g, w * 0.02, h * 0.8, w * 0.19, h * 0.13, '#e0ab3a'), box(g, w * 0.05, h * 0.68, w * 0.14, h * 0.11, '#f2cc66');
  for (const [r, c] of [[0.16, '#6b3d14'], [0.14, '#c9882a'], [0.11, '#7a4a18']]) (g.fillStyle = c), g.beginPath(), g.ellipse(w * 0.79, h * 0.72, w * r, w * r * 0.62, 0, 0, 7), g.fill(); g.save(), g.translate(w * 0.79, h * 0.7), g.rotate(-0.15), box(g, -w * 0.075, -h * 0.09, w * 0.15, h * 0.17, '#f0c552'), g.restore();
}
function pawnfront(g, w, h) {
  ground(g, w, h, FOAM), confetti(g, w, h * 0.35, 26), rise(g, w * 0.04, h * 0.2, w * 0.5), says(g, 'GOLD TRADE', w * 0.7, h * 0.07, w * 0.5, 'plain', h * 0.07, '#cf1d1f', 800); for (let k = 0; k < 4; k++) coins(g, w * (0.3 + 0.13 * k), h * 0.34, 5 + (k % 2) * 2, w * 0.11);
  box(g, w * 0.17, h * 0.4, w * 0.66, h * 0.6, '#20241f'), glass(g, w * 0.6, h * 0.45, w * 0.2, h * 0.55), box(g, w * 0.19, h * 0.5, w * 0.38, h * 0.36, FOAM), rise(g, w * 0.21, h * 0.74, w * 0.3), says(g, 'ΕΝΕΧΥΡΑ', w * 0.38, h * 0.435, w * 0.36, 'plain', h * 0.045, '#d9352c', 800); const r = dice(6); for (const x of [0.02, 0.85]) for (let k = 0; k < 40; k++) box(g, w * (x + 0.1 * r()), h * (0.4 + 0.58 * r()), 7, 6, k % 2 ? '#e6cf6a' : '#caa63a');
}
function gyros(g, w, h) { ground(g, w, h, '#b7b2a6'), glass(g, w * 0.04, h * 0.05, w * 0.92, h * 0.93, '#3b3d3a', '#191a19'); (g.fillStyle = '#d9d8d2'); for (const x of [0.04, 0.34, 0.64, 0.93]) g.fillRect(w * x, h * 0.05, 7, h * 0.95); for (const [x, y] of [[0.4, 0.2], [0.4, 0.5], [0.7, 0.3]]) box(g, w * x, h * y, w * 0.2, h * 0.17, '#e8e8e4'), strokes(g, w * (x + 0.02), h * (y + 0.03), w * 0.15, h * 0.05, '#2c3d6b'); box(g, w * 0.06, h * 0.7, w * 0.27, h * 0.25, '#7d8286'); }
function layla(g, w, h) { ground(g, w, h, '#1f1e1f'); (g.strokeStyle = '#b79a62'), (g.lineWidth = 2), g.strokeRect(w * 0.33, h * 0.05, w * 0.34, h * 0.11), says(g, 'LAYLA', w * 0.5, h * 0.107, w * 0.28, 'slab', h * 0.07, '#d8bd85'); glass(g, w * 0.08, h * 0.25, w * 0.2, h * 0.7, '#2f2f30', '#121213'), glass(g, w * 0.34, h * 0.22, w * 0.56, h * 0.7, '#565a58', '#1d1c1a'); (g.fillStyle = '#c98f4c'); for (const x of [0.45, 0.6, 0.75]) g.beginPath(), g.arc(w * x, h * 0.4, 5, 0, 7), g.fill(); box(g, w * 0.36, h * 0.75, w * 0.52, h * 0.14, '#5a4030'); }
const GREENISH = 0x7fa596, FAWN = 0xb59a84;
const windows = (F, u0, u1, n) => [0, 1, 2, 3].flatMap((k) => Array.from({ length: n }, (_, i) => [F, u0 + ((u1 - u0) * i) / n, u0 + ((u1 - u0) * i) / n + 1.5, 4.8 + 3.1 * k, 7.85 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1]));
const pawnhouse = {
  name: 'panormou-achaias gold', at: AT, seed: 26440, levels: 5, gf: 4.8, fh: 3.1, back: 0, first: 1, sun: true, paint: FAWN, slab: [0.2, 0xb8ab9c], worn: 0.35, flats: { rail: 'bars', iron: 0x3a3b3a, cloth: GREENISH, stripes: false },
  ring: [[-14.2, 30, 1], [2.27, 19.05, 1], [7.9, 28.36, 0], [-1.2, 34.4, 2], [-3.5, 31.1, 2], [-11.1, 36.3, 0]],
  frames: { P: { wall: 0 }, A: { wall: 1 } },
  storeys: { 0: [[6.8, 'flats', { deep: 1.5 }], [13.9, 'blind'], [19.78, 'flats', { deep: 1.5 }]], 1: [[2, 'flats'], [6.2, 'blind'], [10.88, 'flats', { deep: 1.5 }]] },
  plain: [['P', 0, 8.6, -0.8, 4.8, 0, 0xc9c4b8], ['P', 8.6, 12.4, -0.8, 4.8, 0, 0x594840], ['P', 12.4, 17, -0.8, 4.8, 0, 0x2a2828], ['P', 17, null, -0.8, 4.8, 0, 0xd3cfc5], ['A', 0, null, -0.8, 4.8, 0, 0xe4e2dc]],
  panes: [['P', 9.2, 11.8, 0, 3.3, 0.05, DOOR], ['A', 0.1, 2, 0.4, 2, 0.05, SHOP, SMALL], ...windows('P', 8.2, 13.8, 2), ...windows('A', 3.4, 5, 1)],
  boxes: [['P', 0, 19.78, 4.5, 4.7, 0, 0.6, 0xb8ab9c], ['A', 0, 0.12, -0.8, 2.1, 0, 0.1, 0x8a4524], ['A', 2, 2.15, -0.8, 2.1, 0, 0.1, 0x8a4524], ['A', 0.12, 2, -0.8, 0.4, 0, 0.1, 0x8a4524], ['A', 3.9, 4.75, -0.1, 1.55, 0, 0.05, 0x1b1c1c], ['A', 3.3, 5.2, 1.72, 1.8, 0, 0.5, 0x9b9a92], ['A', 6.4, 8.4, 0, 0.42, 0, 0.04, 0x222322],
    // the pole at the kerb with the pawnbroker's sign, turned to those who drive along Πανόρμου
    ['A', 14, 14.12, -0.8, 2.95, -0.3, -0.18, 0x2b2c2e], ['A', 13.2, 15, 2.95, 3.75, -0.36, -0.12, 0x26272a], ['A', 11.2, 11.6, 2, 4.6, 0.2, 0.35, 0x2a2224],
    ['P', 14, 19.7, 17.2, 17.4, 0, 1.2, 0xb8ab9c]],
  cloths: [['P', 4.4, 8.4, 4.15, 2.1, 1.5, 0xb5ada0], ['P', 15.8, 19.7, 4.3, 2, 0.8, 0x8fa89a, 0.4], ['P', 14.2, 19.6, 13.9, 1.8, 1.3, 0x83aa9c], ['P', 14.2, 19.6, 10.8, 1.8, 1.3, 0x86a89b], ['P', 14.2, 19.6, 7.7, 1.8, 1.3, 0xaab0ac], ['P', 0.3, 6.6, 7.7, 1.6, 0.4, 0x3f8f76]],
  boards: [['P', 0.15, 4.2, 0, 4.4, 0.06, 'front', 0.45], ['P', 4.4, 8.4, 0, 3.2, 0.06, 'gyros', 0.3], ['P', 4.4, 8.4, 2.72, 3.95, 0, 'awning', 0, 'cloth'], ['P', 12.6, 16.9, 0, 4.3, 0.06, 'layla', 0.25], ['P', 17.4, 19.3, 0, 2.6, 0.05, 'roller'], ['P', 17.4, 19.3, 2.65, 3.4, 0.05, 'lime', 0.3],
    ['A', 2.85, 10.45, 1.75, 4.55, 0.1, 'pawn', 0.35], ['A', 6.2, 8.1, 1.4, 1.68, 0.06, 'wood'], ['A', 13.25, 14.95, 3, 3.7, -0.1, 'led', 0.9], ['A', 11.22, 11.58, 2.05, 4.55, 0.37, 'ledup', 0.9]],
  pictures: { front: [260, 282, pawnfront], pawn: [540, 199, pawn], gyros: [200, 160, gyros], layla: [260, 260, layla], roller: [80, 100, roller('#8a8d90', '#6d7073')],
    awning: [240, 102, (g, w, h) => { ground(g, w, h, '#b5ada0'), says(g, 'ΓΥΡΟΝΟΜΙΑ', w * 0.6, h * 0.58, w * 0.5, 'plain', h * 0.17, '#6f9a86'), says(g, 'ΡΟΥΜΕΛΗ', w * 0.62, h * 0.8, w * 0.5, 'plain', h * 0.21, '#6f9a86'); (g.fillStyle = '#6f9a86'), g.beginPath(), g.moveTo(w * 0.12, h * 0.85), g.lineTo(w * 0.23, h * 0.52), g.lineTo(w * 0.33, h * 0.85), g.fill(); }],
    lime: [180, 70, (g, w, h) => { ground(g, w, h, '#6f9c2c'), strokes(g, w * 0.25, h * 0.35, w * 0.5, h * 0.25, '#d94a6c'); }], wood: plate(210, 30, '#9b7747', [['ΕΡΓΑΣΤΗΡΙΟ ΚΟΡΝΙΖΩΝ', 0.54, 'slab', 17, '#4a2f16']]),
    led: plate(190, 78, '#1b1012', [['ΕΝΕΧΥΡΟ', 0.54, 'plain', 40, '#ff3a2c']]), ledup: [36, 250, (g, w, h) => { ground(g, w, h, '#1b1012'); [...'ΕΝΕΧΥΡΟ'].forEach((c, k) => says(g, c, w / 2, h * (0.08 + 0.14 * k), w, 'plain', 25, '#ff3a2c')); }] },
  street: [['mulberry', 'P', 2.7, 5.7, 0.95], ['orange', 'A', 1.3, 2, 1.1], ['planter', 'P', 13.5, 1.2]],
  glows: [['P', 6.4, 1.3, 3, 2.4, 2, 1.3], ['P', 14.8, 1.3, 2.8, 2, 1.8, 1.1], ['A', 6.6, 1.2, 3, 3, 1.6, 0.8]],
};

// --- the corner with the hairdresser's supplies, and the dairy beside it
const TEAL = 0x2b6b62;
function sofas(g, w, h) {
  ground(g, w, h, '#b98a50'), glass(g, w * 0.06, h * 0.26, w * 0.76, h * 0.7, '#4a4a46', '#1a1917'); box(g, w * 0.06, h * 0.1, w * 0.76, h * 0.15, '#6f6860'), strokes(g, w * 0.32, h * 0.14, w * 0.25, h * 0.05, '#4b4640'); (g.fillStyle = '#c9c2b4'); for (const x of [0.06, 0.36, 0.52, 0.81]) g.fillRect(w * x, h * 0.26, 5, h * 0.7);
  ['ΣΑΛΟΝΙΑ', 'ΚΑΝΑΠΕΔΕΣ', 'ΚΡΕΒΑΤΙΑ', 'ΣΤΡΩΜΑΤΑ'].forEach((t, k) => says(g, t, w * 0.2, h * (0.45 + 0.06 * k), w * 0.2, 'plain', h * 0.05, '#eceae4')); box(g, w * 0.1, h * 0.76, w * 0.24, h * 0.13, '#7a5c49'), box(g, w * 0.56, h * 0.78, w * 0.2, h * 0.12, '#6c4638');
  box(g, w * 0.7, h * 0.52, w * 0.13, h * 0.4, '#e9e4e4'); (g.fillStyle = '#d8315c'); for (let k = 0; k < 8; k++) g.fillRect(w * (0.71 + 0.06 * (k % 2)), h * (0.54 + 0.095 * Math.floor(k / 2)), w * 0.05, h * 0.07);
  (g.fillStyle = '#1f56a5'), g.beginPath(), g.arc(w * 0.91, h * 0.42, w * 0.065, 0, 7), g.fill(), says(g, 'Wolf', w * 0.91, h * 0.42, w * 0.11, 'brush', h * 0.08, '#fff');
}
const ego = (g, w, h) => { ground(g, w, h, '#17181a'); (g.textAlign = 'center'); says(g, 'alter', w * 0.33, h * 0.5, w * 0.4, 'plain', h * 0.62, '#69b843', 800), says(g, 'ego', w * 0.73, h * 0.5, w * 0.36, 'plain', h * 0.62, '#eef0ee', 800); };
function salon(g, w, h) { ground(g, w, h, '#17181a'), glass(g, w * 0.03, h * 0.02, w * 0.94, h * 0.95, '#a7b1aa', '#4b5350'); const r = dice(12); for (let k = 0; k < 40; k++) box(g, w * (0.08 + 0.82 * r()), h * (0.35 + 0.15 * (k % 4)), 9, 13, ['#dfe6df', '#7cb552', '#c56a8f', '#5d7d92'][k % 4]); box(g, w * 0.48, 0, 6, h, '#1d1e20'), box(g, w * 0.7, h * 0.35, w * 0.2, h * 0.26, '#7c4a86'), box(g, w * 0.3, h * 0.55, w * 0.12, h * 0.1, '#ead84b'), box(g, w * 0.04, h * 0.66, w * 0.92, 5, '#5fae3d'); }
function strip(g, w, h) { ground(g, w, h, '#d8dd3a'); for (let k = 0; k < 3; k++) (g.fillStyle = '#7f9a2a'), g.beginPath(), g.arc(w * 0.5, h * (0.25 + 0.3 * k), w * 0.2, 0, 7), g.fill(), strokes(g, w * 0.15, h * (0.08 + 0.3 * k), w * 0.65, h * 0.035, '#3f86b8', k + 3); }
const jade = (g, w, h) => { ground(g, w, h, '#5fa489'), glass(g, 4, 4, w - 8, h - 8, '#7cc0a4', '#4c8b73'); (g.fillStyle = '#e4e2da'); for (let k = 0; k <= 2; k++) g.fillRect((w * k) / 2 - 4, 0, 8, h); g.fillRect(0, 0, w, 6); };
const corner = {
  name: 'panormou-achaias corner', at: AT, seed: 28649, levels: 6, gf: 4.2, fh: 3.05, back: 1, first: 1, sun: true, paint: 0xcdb7a0, slab: [0.34, 0xddd8cd], flats: { rail: 'bars', iron: 0x858a88, cloth: TEAL, stripes: false },
  ring: [[10.9, 11.75, 1], [23.5, 2.9, 0], [33.7, 17.07, 1], [21.3, 25.7, 1]],
  frames: { P: { wall: 0 }, S: { wall: 2 }, A: { wall: 3 } },
  storeys: { 0: [[1, 'blind'], [8.2, 'flats', { deep: 1.5 }], [15.4, 'flats', { deep: 1.5 }]], 2: [[8.4, 'flats'], [15.1, 'blind']], 3: [[8.7, 'flats', { deep: 1.5 }], [17.4, 'flats', { deep: 1.5 }]] },
  plain: [['P', 0, 7, -0.8, 4.2, 0, 0xb98a50], ['P', 7, 11.7, -0.8, 4.2, 0, 0xe0ddd5], ['P', 11.7, null, -0.8, 4.2, 0, 0x1b1c1e], ['A', 0, 8.8, -0.8, 4.2, 0, 0x1b1c1e], ['A', 8.8, null, -0.8, 4.2, 0, 0xb59a80], ['S', 0, 8.4, 2, 4.2, 0, 0xa98567], ['S', 0, 8.4, -0.8, 2, 0, 0xd5d1c8], ['S', 8.4, null, -0.8, 4.2, 0, 0xdedbd3]],
  panes: [['P', 7.4, 8.4, 0, 2.7, 0.05, DOOR], ['P', 9.2, 10.8, 0.3, 2.6, 0.05, SHOP, CAFE], ['A', 12, 13.5, 0, 2.6, 0.05, DOOR]],
  boxes: [['A', 9.2, 10.9, 0.5, 2.8, 0, 0.05, 0x8f9894], ['A', 11.7, 13.8, 2.75, 2.9, 0, 0.7, 0xcfcac0], ['P', 7, 7.3, -0.8, 4.2, 0, 0.12, 0xb98a50], ['P', 15, 15.4, -0.8, 4.2, 0, 0.1, 0x232426], ['S', 3.8, 4.7, 2.7, 3.6, 0, 0.06, 0xd0c8ba], ['S', 0, 8.4, 1.9, 2.1, 0, 0.1, 0xe0dcd3]],
  cloths: [['P', 8.4, 15, 16.2, 1.8, 0.7, TEAL], ['P', 1.2, 8, 10.1, 1.8, 0.6, 0x2c7a66], ['P', 8.4, 15, 10.1, 1.8, 1, 0x28625c], ['A', 0.4, 8.4, 16.2, 1.8, 1, 0x28625c], ['A', 0.4, 8.4, 10.1, 1.8, 1, 0x28625c], ['A', 9, 17, 7.1, 1.8, 0.6, 0x2f9a78], ['A', 9, 17, 13.2, 1.8, 0.9, 0x28625c]],
  boards: [['P', 0.02, 6.95, 0, 4, 0.04, 'sofas', 0.12], ['P', 8.5, 10.3, 2.72, 3.85, 0.1, 'stegno', 0.6], ['P', 10.85, 11.65, 0.2, 2.6, 0.05, 'strip'], ['P', 11.9, 14.95, 2.9, 3.7, 0.08, 'ego', 0.7], ['P', 12, 14.9, 0, 2.85, 0.06, 'salon', 0.45],
    ['A', 0.6, 3.6, 2.9, 3.7, 0.08, 'ego', 0.7], ['A', 0.6, 3.5, 0, 2.85, 0.06, 'salon', 0.45], ['A', 5.4, 8.4, 2.9, 3.7, 0.08, 'ego', 0.7], ['A', 5.4, 8.3, 0, 2.85, 0.06, 'salon', 0.45], ['P', 12, 14.4, 4.4, 5.15, 1.58, 'teal'], ['A', 15, 17, 0, 1.8, 0.05, 'jade'], ['S', 0.3, 4.3, 0, 1.85, 0.05, 'jade'], ['S', 4.5, 8.2, 0, 1.85, 0.05, 'jade']],
  pictures: { sofas: [400, 230, sofas], ego: [300, 78, ego], salon: [180, 177, salon], strip: [80, 240, strip], jade: [160, 87, jade],
    stegno: [180, 113, (g, w, h) => { ground(g, w, h, '#3f9a3b'), says(g, 'stegno', w * 0.5, h * 0.52, w * 0.8, 'plain', h * 0.34, '#fff', 800), strokes(g, w * 0.2, h * 0.16, w * 0.6, h * 0.1, '#d9ecd2'), strokes(g, w * 0.25, h * 0.8, w * 0.5, h * 0.07, '#d9ecd2'); }],
    teal: [240, 75, (g, w, h) => { ground(g, w, h, '#eef2f0'), box(g, 0, h * 0.62, w, h * 0.38, '#3aa391'), strokes(g, w * 0.32, h * 0.18, w * 0.6, h * 0.26, '#53605d'), (g.strokeStyle = '#3aa391'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.14, h * 0.32, h * 0.19, 0, 5), g.stroke(); }] },
  street: [['clear', 'P', 13.3, 5.3, 2.5, 'tree'], ['mulberry', 'P', 5.8, 3.4, 0.6], ['orange', 'A', 3.9, 4, 1.4]],
  glows: [['P', 13.4, 1.3, 3, 2.6, 2, 1.3], ['A', 4.4, 1.3, 3.2, 3, 2, 1.2]],
};

function dairy(g, w, h) {
  ground(g, w, h, '#ece8e0'); const x = w * 0.47, y = h * 0.52; (g.fillStyle = '#c8242f'), g.beginPath(), g.arc(x, y - h * 0.1, h * 0.36, Math.PI, 0), g.fill(); (g.fillStyle = '#fff'); for (let k = 0; k < 5; k++) g.beginPath(), g.arc(x + h * 0.22 * Math.cos(Math.PI * (1.15 + 0.175 * k)), y - h * 0.12 + h * 0.22 * Math.sin(Math.PI * (1.15 + 0.175 * k)), h * 0.035, 0, 7), g.fill();
  (g.fillStyle = '#c8242f'), g.beginPath(), g.ellipse(x, y + h * 0.05, w * 0.165, h * 0.25, 0, 0, 7), g.fill(), (g.fillStyle = '#fff'), g.beginPath(), g.ellipse(x, y + h * 0.05, w * 0.153, h * 0.2, 0, 0, 7), g.fill();
  says(g, 'ΣΤΑΜΟΥ', x, y + h * 0.06, w * 0.27, 'plain', h * 0.3, '#22307c', 800), box(g, x - w * 0.09, h * 0.83, w * 0.18, h * 0.13, '#c8242f'), says(g, 'ΑΠΟ ΤΟ 1964', x, h * 0.9, w * 0.16, 'plain', h * 0.11, '#fff'), says(g, 'γαλακτοπωλείο', w * 0.15, h * 0.62, w * 0.25, 'plain', h * 0.16, '#2b3350', 800), says(g, 'από το 1964', w * 0.83, h * 0.66, w * 0.18, 'plain', h * 0.14, '#2b3350', 800);
}
const stamou = {
  name: 'panormou-achaias dairy', at: AT, seed: 28651, levels: 5, gf: 3.8, fh: 3, back: 0, first: 1, sun: true, paint: 0xc4b5a5, slab: [0.22, 0xd9d6cd], flats: { rail: 'bars', iron: 0xd2d0c8, cloth: 0xd9a04e, stripes: false },
  ring: [[23.5, 2.9, 1], [33.3, -3.9, 0], [42.9, 10.5, 1], [33.7, 17.07, 0]],
  frames: { P: { wall: 0 } },
  storeys: { 0: [[2.9, 'blind'], [11.4, 'flats', { deep: 1.4 }], [11.93, 'blind']] },
  plain: [['P', 0, 2.2, -0.8, 3.8, 0, 0x2a2b2e], ['P', 2.2, null, -0.8, 3.8, 0, 0xb9a79b]],
  panes: [['P', 0.1, 1.7, 0.1, 2.5, 0.05, SHOP, SMALL], ['P', 2.8, 4.9, 0, 3.2, 0.05, DOOR], ['P', 5.6, 7.7, 0.2, 2.5, 0.05, BIG, CAFE], ['P', 8.6, 11.2, 0, 2.5, 0.05, BIG, CAFE, 2]],
  boxes: [['P', 1.8, 2.2, -0.8, 3.1, 0, 0.12, 0x6d717c], ['P', 2.2, 2.6, -0.8, 3.8, 0, 0.2, 0xd5d1c8], ['P', 5, 5.45, -0.8, 3.8, 0, 0.12, 0x8a7a70], ['P', 11.3, 11.7, -0.8, 3.8, 0, 0.1, 0x8a7a70]],
  cloths: [['P', 3, 7, 6.65, 1.6, 1.4, 0xd7a552], ['P', 7.3, 11.2, 6.65, 1.6, 1.4, 0xd7a552], ['P', 3, 7, 12.65, 1.6, 1.2, 0x77736e], ['P', 7.3, 11.2, 12.65, 1.6, 1.2, 0x77736e], ['P', 3, 11.2, 15.65, 1.6, 0.6, 0xe0a13f]],
  boards: [['P', 5.45, 11.75, 2.6, 3.7, 0.14, 'dairy', 0.45], ['P', 0, 2.15, 2.6, 3.7, 0.08, 'black', 0.1]],
  pictures: { dairy: [630, 110, dairy], black: [150, 77, (g, w, h) => { ground(g, w, h, '#1e1f21'), strokes(g, w * 0.1, h * 0.35, w * 0.7, h * 0.22, '#9a9da0'); }] },
  glows: [['P', 8.6, 1.3, 3, 2.6, 2, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '27_19': { 28649: corner, 19362: bank, 26440: pawnhouse, 19357: market, 28651: stamou } };
