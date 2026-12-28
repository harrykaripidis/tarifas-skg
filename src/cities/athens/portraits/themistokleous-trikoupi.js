// Θεμιστοκλέους with Σπύρου Τρικούπη and Ανδρέα Μεταξά at the foot of Exarchia square. Measured on Mapillary 679322403211174, 2140921579389283, 484219363105053, 287947586785241, 657155728933150, 4838245172920370
// (November 2021 to March 2022) and on 687741608943411, 376210031048806, 1269454053581297 and 681027062950752 (April 2022). The compass and place of the last four are off, so from them come shapes, order and colours, not metres.
import { WINDOW, ground, says } from './draw.js';

const AT = [-30, -1185];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const px = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
/** Tags that nobody can read. */
const scrawl = (g, x, y, w, h, n, cols, seed, thick = 2) => {
  const r = dice(seed); g.lineCap = 'round';
  for (let k = 0; k < n; k++) {
    let a = x + w * r(), b = y + h * r(); const s = h * (0.06 + 0.1 * r()); (g.strokeStyle = cols[k % cols.length]), (g.lineWidth = thick * (0.6 + r())), g.beginPath(), g.moveTo(a, b);
    for (let i = 0; i < 6; i++) g.quadraticCurveTo(a + s * (r() - 0.3), b - s * 2 * (r() - 0.5), (a += s * 0.8), b + s * (r() - 0.5)); g.stroke();
  }
};
const bars = (g, x, y, w, h, step, col) => { for (let a = x; a <= x + w; a += step) px(g, a, y, 3, h, col); px(g, x, y, w, 4, col), px(g, x, y + h * 0.5, w, 3, col), px(g, x, y + h - 4, w, 4, col); };

const OCHRE = '#d39a3e', PLASTER = 0xd9d0bd;
/** One bay of the hotel's café: a plastic blind above, squares of glass below. */
function bay(g, w, h) {
  ground(g, w, h, OCHRE); px(g, w * 0.07, h * 0.07, w * 0.86, h * 0.43, '#8d8a80'), px(g, w * 0.09, h * 0.085, w * 0.82, h * 0.4, '#d5d4cb');
  for (let k = 0; k < 6; k++) px(g, w * (0.15 + 0.13 * k), h * 0.09, 5, h * 0.39, 'rgba(120,120,112,.16)');
  px(g, w * 0.07, h * 0.56, w * 0.86, h * 0.38, '#e2ded3'); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) px(g, w * (0.09 + 0.21 * i), h * (0.575 + 0.12 * j), w * 0.19, h * 0.105, (i + j) % 3 ? '#39403f' : '#59625f');
}
function entrance(g, w, h) {
  ground(g, w, h, OCHRE); px(g, w * 0.05, h * 0.07, w * 0.9, h * 0.47, '#77746b'), px(g, w * 0.065, h * 0.085, w * 0.87, h * 0.42, '#d2d1c8'), px(g, w * 0.05, h * 0.52, w * 0.9, h * 0.035, '#5a2e20');
  px(g, w * 0.05, h * 0.57, w * 0.9, h * 0.43, '#1c1815'), px(g, w * 0.36, h * 0.6, w * 0.13, h * 0.4, '#c9601d'), px(g, w * 0.56, h * 0.62, w * 0.3, h * 0.24, '#4c5351'), px(g, w * 0.05, h * 0.94, w * 0.9, h * 0.06, '#7d4231');
}
const kiosk = (g, w, h) => { ground(g, w, h, '#c9541c'); for (let x = 0; x < w; x += 13) px(g, x, 0, 2, h, '#b84512'); px(g, w * 0.1, h * 0.22, w * 0.46, h * 0.5, '#e8e0d2'), px(g, w * 0.13, h * 0.25, w * 0.4, h * 0.44, '#2b2a28'), px(g, w * 0.66, h * 0.2, w * 0.24, h * 0.8, '#c24c14'); };
const submarine = (g, w, h) => { ground(g, w, h, '#cf4a17'), says(g, 'ORANGE SUBMARINE', w / 2, h * 0.54, w * 0.92, 'plain', h * 0.58, '#f3ead9'); };
const upright = (g, w, h) => { ground(g, w, h, '#23262b'); [...'HOTEL EXARCHION'].forEach((c, k) => says(g, c, w / 2, h * (0.045 + 0.065 * k), w, 'plain', h * 0.052, '#e9e6dc')); };
function painted(g, w, h) {
  ground(g, w, h, '#c98f38'); const r = dice(11);
  for (let k = 0; k < 9; k++) { const x = w * (0.05 + 0.1 * k); (g.fillStyle = ['#2f6f73', '#7f3440', '#3f7256'][k % 3]), g.beginPath(), g.arc(x + 25, h * 0.5, h * 0.24, 0, 7), g.fill(); }
  for (let k = 0; k < 12; k++) { const x = w * (0.02 + 0.075 * k), y = h * (0.42 + 0.1 * r()); g.beginPath(), g.moveTo(x, y), g.quadraticCurveTo(x + 40, y - 34, x + 48, y + 14), g.quadraticCurveTo(x + 24, y + 50, x + 46, h * 0.86), g.lineTo(x + 6, h * 0.84), g.closePath(), (g.fillStyle = '#c3c4bf'), g.fill(), (g.strokeStyle = '#17171a'), (g.lineWidth = 5), g.stroke(); }
  scrawl(g, 0, h * 0.6, w, h * 0.35, 14, ['#1b1b1d', '#8d2430'], 5);
}
const hotel = {
  name: 'themistokleous-trikoupi hotel', at: AT, seed: 27285, levels: 7, panes: [], gf: 5.6, fh: 3.1, back: 0, first: 1, paint: PLASTER, slab: [0.2, 0xd8d3c6], flats: { rail: 'bars', iron: 0x2b2a29, cloth: false },
  ring: [[-26.7, 0, 0], [-15.7, -7.1, 2], [-18.3, -9.3, 0], [-17.8, -14.6, 1], [-1.2, -12.3, 1], [-2.4, -4.6, 1], [-20.4, 7.6, 0]],
  frames: { T: { wall: 3 }, C: { wall: 4 }, H: { wall: 5 }, near: { wall: 5, from: [21.4, 0.95], to: [21.4, 0.2] }, far: { wall: 5, from: [21.2, 0.2], to: [21.2, 0.95] }, A: { wall: 3, from: [7, -3.2], to: [16.76, -3.2] }, L: { wall: 3, from: [7, 0], to: [7, -3.2] }, R: { wall: 3, from: [16.76, -3.2], to: [16.76, 0] } },
  storeys: { 3: [[3.2, 'blind'], [10, 'flats'], [16.77, 'flats']], 4: [[3, 'blind'], [7.1, 'flats'], [7.79, 'blind']], 5: [[7, 'flats'], [14, 'flats'], [20.9, 'flats'], [21.74, 'blind']] },
  plain: [['T', 0, 7, -0.8, 5.6, 0, 0xd8cdb4], ['C', 0, null, -0.8, 5.6, 0, 0xd39a3e], ['H', 0, null, -0.8, 5.6, 0, 0xd39a3e], ['A', 0, null, -0.8, 5.6, 0, 0xc98f38], ['L', 0, null, -0.8, 5.6, 0, 0xd9591a], ['R', 0, null, -0.8, 5.6, 0, 0xb98a48]],
  boxes: [...[7, 11.4, 15.9].map((u) => ['T', u, u + 0.7, -0.8, 5.6, -0.7, 0, 0xd8a552]), ['T', 7, 16.76, 4.5, 5.6, -0.35, 0, PLASTER],
    ['T', 0, 16.7, 24, 24.3, 0, 0.3, 0xd8d3c6], ['C', 0, 7.7, 24.01, 24.29, 0, 0.3, 0xd8d3c6], ['H', 0, 21.7, 24, 24.3, 0, 0.3, 0xd8d3c6], ['H', 21.2, 21.4, 6.6, 13, 0.2, 0.95, 0x23262b]],
  floors: [['T', [[7, 0], [16.76, 0], [16.76, -3.2], [7, -3.2]], 5.58, false, 0xb09468]],
  cloths: [['T', 1.3, 6.7, 4.9, 1.9, 1.7, 0xe0581a]],
  hedges: [['H', 1, 20.5, 1.3, 1.9]],
  rails: [['T', 0.4, 4.4, -0.1, 0.9, 2.3, 'bars', 0x3d3a36]],
  boards: [...[0, 1, 2, 3, 4, 5, 6].map((k) => ['H', 0.03 + 3.1 * k, 3.1 + 3.1 * k, 0, 4.8, 0.05, 'bay', 0.04]), ['C', 1.2, 7.1, 0, 4.8, 0.05, 'entrance', 0.08],
    ['T', 1.2, 6.8, 0, 3, 0.05, 'kiosk', 0.12], ['L', 0.75, 3.15, 0, 2.7, 0.05, 'kiosk', 0.12], ['L', 0.8, 3.15, 2.8, 3.2, 0.06, 'submarine', 0.3], ['T', 3.4, 6.8, 3.02, 3.55, 0.06, 'submarine', 0.3], ['A', 0.4, 9.6, 0, 2.9, 0.05, 'painted'],
    ['near', 0.04, 0.71, 6.65, 12.95, 0.03, 'upright', 0.35], ['far', 0.04, 0.71, 6.65, 12.95, 0.03, 'upright', 0.35]],
  pictures: { bay: [250, 387, bay], entrance: [380, 310, entrance], kiosk: [280, 150, kiosk], submarine: [330, 52, submarine], painted: [560, 176, painted], upright: [44, 433, upright] },
  street: [['clear', 'T', 12.1, 2.5, 2, 'tree'], ['mulberry', 'T', 16.2, 2.4, 1.1], ['bush', 'C', 1.4, 1.1, 0.7], ['bush', 'C', 6.6, 1.1, 0.8]],
  glows: [['C', 4, 1.2, 3, 2.8, 2, 1.2]],
};

const RUST = '#a9502f', STUCCO = 0xaa6045, TRIM = 0xd8cfbf;
/** A sash window in its marble frame, blue-grey wood. */
const sash = (g, w, h) => { ground(g, w, h, '#d8cfbf'), px(g, w * 0.13, h * 0.08, w * 0.74, h * 0.9, '#4f626b'); for (const x of [0.18, 0.53]) for (const [y, a] of [[0.12, 0.2], [0.36, 0.27], [0.67, 0.27]]) px(g, w * x, h * y, w * 0.29, h * a, '#272f35'); };
const rows = (g, w, h) => { ground(g, w, h, RUST); for (let y = h * 0.2; y < h; y += h * 0.19) px(g, 0, y, w, 2, '#8e3517'); };
function door(g, w, h) { // the old front door, white once, with a grille over it
  ground(g, w, h, '#b9b6ae'); px(g, w * 0.13, h * 0.12, w * 0.74, h * 0.88, '#8f948f'), px(g, w * 0.15, h * 0.13, w * 0.7, h * 0.16, '#2a2c2d'); for (const x of [0.16, 0.51]) { px(g, w * x, h * 0.33, w * 0.33, h * 0.67, '#b4bcb8'); for (const y of [0.37, 0.7]) (g.strokeStyle = '#7f8986'), (g.lineWidth = 3), g.strokeRect(w * (x + 0.04), h * y, w * 0.25, h * 0.26); }
  scrawl(g, w * 0.16, h * 0.4, w * 0.6, h * 0.5, 16, ['#24262a', '#2f8a54', '#3a3f7a'], 9);
}
function mural(g, w, h) { // the woman in black and white beside the cellar window
  rows(g, w, h); const x = w * 0.17, y = h * 0.52, r = dice(41);
  (g.fillStyle = '#151515'), g.beginPath(), g.ellipse(x, y - h * 0.2, 36, 40, 0, 0, 7), g.fill(), g.beginPath(), g.ellipse(x, y + h * 0.2, 54, h * 0.27, 0, 0, 7), g.fill();
  (g.strokeStyle = '#d9d3c5'), (g.lineWidth = 1.6); for (let k = 0; k < 26; k++) { const a = k % 2 ? 1 : -1, b = x + a * (18 + 26 * r()), c = y + h * (0.38 * r() - 0.02); g.beginPath(), g.moveTo(x + a * 12, y - h * 0.3), g.quadraticCurveTo(x + a * 44, y - h * 0.1, b, c), g.stroke(), g.beginPath(), g.arc(b, c, 6, 0, 4.5), g.stroke(); }
  (g.fillStyle = '#e9e4d8'), g.beginPath(), g.ellipse(x + 3, y - h * 0.17, 16, 21, 0.25, 0, 7), g.fill(), g.beginPath(), g.moveTo(x - 27, y + h * 0.3), g.quadraticCurveTo(x - 32, y + h * 0.03, x, y + h * 0.02), g.quadraticCurveTo(x + 32, y + h * 0.03, x + 27, y + h * 0.3), g.lineTo(x + 14, y + h * 0.17), g.lineTo(x, y + h * 0.25), g.lineTo(x - 14, y + h * 0.17), g.closePath(), g.fill();
  px(g, x - 12, y - h * 0.2, 30, 4, '#151515'), px(g, x - 1, y - h * 0.12, 9, 3, '#151515');
  px(g, w * 0.4, h * 0.36, w * 0.09, h * 0.64, '#6d7470'), px(g, w * 0.415, h * 0.42, w * 0.06, h * 0.25, '#23282a'); scrawl(g, w * 0.02, h * 0.02, w * 0.96, h * 0.35, 16, ['#251d1b', '#2f7a50', '#2a3a6b'], 21), scrawl(g, w * 0.52, h * 0.3, w * 0.46, h * 0.6, 22, ['#251d1b'], 33);
}
function posters(g, w, h) {
  rows(g, w, h); const r = dice(8); for (let k = 0; k < 15; k++) { const x = w * (0.02 + 0.036 * k), y = h * (0.3 + 0.16 * r()); px(g, x, y, w * 0.034, h * 0.3, ['#d9d6cc', '#3a3f55', '#b9b3a4', '#8c3340'][k % 4]); for (let j = 0; j < 4; j++) px(g, x + 3, y + 7 + 10 * j, w * 0.022, 3, 'rgba(40,40,44,.6)'); }
  px(g, w * 0.6, h * 0.12, w * 0.16, h * 0.24, '#1c1b1c'), px(g, w * 0.58, h * 0.42, w * 0.2, h * 0.58, '#2a2424'), bars(g, w * 0.58, h * 0.42, w * 0.2, h * 0.56, 9, '#b9b6af'), px(g, w * 0.83, 0, w * 0.17, h, '#c9c2b4'); scrawl(g, w * 0.84, h * 0.05, w * 0.12, h * 0.85, 14, ['#26242a', '#5a3b7a'], 14);
}
function bar(g, w, h) {
  rows(g, w, h); px(g, 0, h * 0.03, w * 0.15, h * 0.97, '#1d1a1b'); says(g, 'Buy', w * 0.05, h * 0.14, w * 0.08, 'brush', h * 0.13, '#e8e4da'), says(g, 'or Die', w * 0.085, h * 0.27, w * 0.12, 'brush', h * 0.13, '#e8e4da'), says(g, 'THE BAR', w * 0.075, h * 0.43, w * 0.13, 'plain', h * 0.11, '#e8e4da'), scrawl(g, w * 0.01, h * 0.55, w * 0.12, h * 0.35, 7, ['#d9d4c8', '#5fae3c'], 3);
  px(g, w * 0.17, h * 0.03, w * 0.2, h * 0.2, '#1b1a1b'), px(g, w * 0.17, h * 0.27, w * 0.2, h * 0.73, '#2a2021'), bars(g, w * 0.17, h * 0.27, w * 0.2, h * 0.71, 11, '#a9a6a0');
  px(g, w * 0.4, h * 0.27, w * 0.11, h * 0.45, '#1b191a'); for (let k = 0; k < 5; k++) says(g, ['People', 'who don’t', 'care if they', 'sleep are', 'Lovers'][k], w * 0.455, h * (0.33 + 0.08 * k), w * 0.1, 'brush', h * 0.075, '#e4e0d6');
  px(g, w * 0.55, h * 0.3, w * 0.38, h * 0.7, '#3a1f1d'), bars(g, w * 0.55, h * 0.3, w * 0.38, h * 0.68, 12, '#a29f99'); (g.fillStyle = '#231c1b'), g.beginPath(), g.ellipse(w * 0.7, h * 0.15, w * 0.115, h * 0.12, 0, 0, 7), g.fill(), says(g, 'Buy or Die', w * 0.7, h * 0.16, w * 0.19, 'brush', h * 0.13, '#efe9db'), scrawl(g, w * 0.4, h * 0.03, w * 0.55, h * 0.2, 5, ['#23406b', '#251d1b'], 6);
}
function little(g, w, h) { // the sign cannot be read in any photo: strokes only
  ground(g, w, h, '#7d2b1f'); px(g, w * 0.08, h * 0.05, w * 0.84, h * 0.22, '#e4dfc9'); for (let k = 0; k < 9; k++) px(g, w * (0.14 + 0.08 * k), h * 0.1, w * 0.055, h * 0.04, '#33302c'), px(g, w * (0.16 + 0.076 * k), h * 0.18, w * 0.05, h * 0.03, '#6b5a34');
  px(g, w * 0.08, h * 0.3, w * 0.84, h * 0.7, '#181416'), px(g, w * 0.14, h * 0.36, w * 0.4, h * 0.42, '#4a1c22'), px(g, w * 0.62, h * 0.34, w * 0.24, h * 0.66, '#2c2527'), scrawl(g, w * 0.12, h * 0.4, w * 0.4, h * 0.35, 9, ['#b8404a', '#c9b98a'], 12);
}
const name = (g, w, h) => { ground(g, w, h, '#1f4a94'), says(g, 'ΟΔΟΣ', w / 2, h * 0.27, w, 'plain', h * 0.26, '#f0f0ea'), says(g, 'ΘΕΜΙΣΤΟΚΛΕΟΥΣ', w / 2, h * 0.66, w * 0.92, 'plain', h * 0.32, '#f0f0ea'); };
const OVER = [1.5, 4.2, 7, 9.8, 12.6];
const orange = {
  name: 'themistokleous-trikoupi orange', at: AT, seed: 21775, levels: 2, gf: 5.6, fh: 4.6, back: 0, first: 9, paint: STUCCO, slab: [0.2, TRIM], worn: 0.4,
  ring: [[-0.8, 5.8, 1], [7.3, 17.9, 0], [-2.3, 23.9, 0], [-10.2, 11.7, 1]],
  frames: { X: { wall: 0 }, S: { wall: 3 } },
  storeys: { 0: [[14.57, 'blind']], 3: [[11.1, 'blind']] },
  plain: [['X', 0, null, -0.8, 5.6, 0, 0xa8502f, 0.5], ['S', 0, null, -0.8, 5.6, 0, 0xa8502f, 0.4]],
  boxes: [
    ['X', 3, 14.6, 2.62, 2.76, 0, 0.14, TRIM], ['S', -0.1, 8.1, 2.62, 2.76, 0, 0.14, TRIM], ['X', 0, 14.6, 5.5, 5.75, 0, 0.18, TRIM], ['S', -0.1, 11, 5.51, 5.74, 0, 0.18, TRIM],
    ['X', 0, 14.65, 9.75, 10.2, 0, 0.35, TRIM], ['S', -0.2, 11, 9.76, 10.19, 0, 0.35, TRIM], ['X', 0, 14.65, 10.2, 10.36, -0.3, 0.42, 0xa8482f], ['S', -0.25, 11, 10.21, 10.35, -0.3, 0.42, 0xa8482f],
    ['X', 5.8, 11, 5.78, 5.95, 0, 1, TRIM], ['S', 4, 7.6, 5.78, 5.95, 0, 1, TRIM], ...[6.4, 10.2].map((u) => ['X', u, u + 0.25, 5.2, 5.78, 0, 0.7, TRIM]), ...[4.4, 6.95].map((u) => ['S', u, u + 0.25, 5.2, 5.78, 0, 0.7, TRIM]),
  ],
  cloths: [],
  panes: [['S', 8.35, 8.75, 4.2, 4.8, 0.04, WINDOW, 0, 1, 1], ['S', 9.5, 9.9, 4.2, 4.8, 0.04, WINDOW, 0, 1, 1]],
  rails: [['X', 5.85, 10.95, 5.95, 0.95, 0.96, 'ornate', 0x2f2d2c], ['S', 4.05, 7.55, 5.95, 0.95, 0.96, 'ornate', 0x2f2d2c]],
  boards: [['X', 0.1, 2.9, 0, 4.1, 0.05, 'door'], ['X', 2.95, 8.8, 0, 2.62, 0.05, 'mural'], ['X', 8.8, 14.55, 0, 2.62, 0.05, 'posters'], ['S', 0.03, 8, 0, 2.62, 0.05, 'bar', 0.12], ['S', 8.15, 11, 0, 3.4, 0.05, 'little', 0.15],
    ...OVER.slice(1).map((u) => ['X', u - 0.65, u + 0.65, 2.8, 5, 0.06, 'sash']), ...OVER.map((u) => ['X', u - 0.65, u + 0.65, 6.1, 8.6, 0.06, 'sash']), ...[2.1, 5.8].map((u) => ['S', u - 0.65, u + 0.65, 2.8, 5, 0.06, 'sash']), ...[2.1, 5, 6.7, 9.2].map((u) => ['S', u - 0.65, u + 0.65, 6.1, 8.6, 0.06, 'sash']),
    ['X', 13.6, 14.35, 3.1, 3.5, 0.05, 'name'], ['S', 0.2, 0.95, 3.1, 3.5, 0.05, 'name']],
  pictures: { door: [230, 336, door], mural: [530, 238, mural], posters: [520, 238, posters], bar: [700, 230, bar], little: [230, 274, little], sash: [96, 180, sash], name: [110, 58, name] },
  glows: [['S', 6, 1.2, 2.6, 2.2, 1.6, 1]],
};

const PALE = 0xd9dcdb, STONE = 0xdcdad2;
const tall = (g, w, h) => { ground(g, w, h, '#26323a'), px(g, w * 0.08, h * 0.04, w * 0.84, h * 0.16, '#12181c'); for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) px(g, w * (0.1 + 0.205 * i), h * (0.24 + 0.115 * j), w * 0.18, h * 0.1, (i * 3 + j) % 7 ? '#0f1316' : '#3a3022'); px(g, w * 0.1, h * 0.84, w * 0.8, h * 0.13, '#1c272e'); };
const blue = (g, w, h) => { ground(g, w, h, '#dcdad2'), px(g, w * 0.13, h * 0.07, w * 0.74, h * 0.93, '#40525e'), px(g, w * 0.32, h * 0.1, w * 0.36, h * 0.87, '#20272c'), px(g, w * 0.48, h * 0.1, w * 0.04, h * 0.87, '#5b6d78'); for (let y = h * 0.12; y < h * 0.95; y += 7) px(g, w * 0.15, y, w * 0.15, 2, '#2f3d47'), px(g, w * 0.7, y, w * 0.15, 2, '#2f3d47'); };
const letters = (g, w, h) => { ground(g, w, h, '#d9dcdb'), says(g, 'ΔΙΠΛΟ', w / 2, h / 2, w * 0.95, 'plain', h * 0.7, '#2b3136'); };
const parasol = (g, w, h) => { ground(g, w, h, '#3a3a3b'); for (const x of [0.27, 0.75]) says(g, 'Καφέ Διπλό', w * x, h * 0.52, w * 0.4, 'brush', h * 0.8, '#d9d6cc'); };
const SIDE = [0, 1, 2, 3, 4, 5, 6].map((k) => 1.8 + 3.1 * k), FACE = [2.3, 4.9, 7.6, 10.3], SHADES = [2.4, 6.3];
const diplo = {
  name: 'themistokleous-trikoupi diplo', at: AT, seed: 3623, levels: 2, gf: 4.8, fh: 6.2, back: 0, first: 9, paint: PALE, slab: [0.2, STONE], worn: 0.15,
  ring: [[18, -9.8, 0], [30.4, 8.8, 0], [19.4, 16.1, 1], [7, -2.6, 1]],
  frames: { M: { wall: 2 }, D: { wall: 3 } },
  storeys: { 2: [[22.44, 'blind']], 3: [[13.15, 'blind']] },
  panes: [], cloths: [],
  plain: [['M', 0, null, -0.8, 4.8, 0, PALE, 0.3], ['D', 0, null, -0.8, 4.8, 0, PALE]],
  boxes: [
    ['M', 0, 22.4, 4.45, 4.8, 0, 0.22, STONE], ['D', 0, 13.2, 4.46, 4.79, 0, 0.22, STONE], ['M', 0, 22.4, 10.5, 11, 0, 0.35, STONE], ['D', 0, 13.3, 10.51, 10.99, 0, 0.35, STONE], ['M', 0, 22.4, 11, 11.16, -0.3, 0.42, 0xa8583f], ['D', 0, 13.3, 11.01, 11.15, -0.3, 0.42, 0xa8583f],
    ['D', 3.7, 8.8, 5.9, 6.08, 0, 1, STONE], ['D', 1, 11.9, 4.1, 4.16, 1.44, 1.5, 0x3b4246], ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => ['D', 1 + 1.2 * k, 1.05 + 1.2 * k, 4.11, 4.15, 0.02, 1.44, 0x3b4246]), ...SIDE.flatMap((u) => [['M', u - 1.25, u - 0.85, -0.8, 4.4, 0, 0.12, STONE], ['M', u + 0.85, u + 1.25, -0.8, 4.4, 0, 0.12, STONE]]),
    ...SHADES.flatMap((u) => [['D', u - 1.8, u + 1.8, 2.5, 2.75, 1.9, 5.3, 0x3a3a3b], ['D', u - 1, u + 1, 2.75, 3, 2.7, 4.5, 0x424243], ['D', u - 0.05, u + 0.05, -0.2, 2.5, 3.55, 3.65, 0x2b2b2c]]),
  ],
  rails: [['D', 3.75, 8.75, 6.08, 0.95, 0.96, 'ornate', 0x2f2d2c], ['D', 0.4, 8.6, -0.1, 0.9, 5.5, 'bars', 0x6a6f70]],
  boards: [...SIDE.map((u) => ['M', u - 0.8, u + 0.8, 0.1, 4.2, 0.05, 'tall', 0.12]), ...SIDE.map((u) => ['M', u - 0.7, u + 0.7, 6.5, 9.2, 0.05, 'blue']), ...FACE.map((u) => ['D', u - 0.95, u + 0.95, 0.1, 4.05, 0.05, 'tall', 0.3]), ...FACE.map((u) => ['D', u - 0.7, u + 0.7, 6.2, 9.2, 0.05, 'blue']),
    ['D', 11.6, 12.8, 2.05, 2.35, 0.04, 'letters'], ...SHADES.map((u) => ['D', u - 1.8, u + 1.8, 2.51, 2.74, 5.33, 'parasol'])],
  pictures: { tall: [140, 340, tall], blue: [96, 190, blue], letters: [130, 34, letters], parasol: [400, 26, parasol] },
  street: [['mulberry', 'D', 1.2, 6.2, 1.1], ['lamp', 'D', 12, 3.2], ['bush', 'D', 12.6, 0.9, 0.7], ['planter', 'D', 9.3, 5.4]],
  glows: [['D', 5, 1.4, 3.2, 4, 2.2, 1.2]],
};

const YELLOW = 0xd8b973;
function drop(g, w, h) { // grey shop of CBD oil, its sign a white drop
  ground(g, w, h, '#4b5054'); px(g, w * 0.07, h * 0.3, w * 0.4, h * 0.65, '#a9b3b3'), px(g, w * 0.09, h * 0.32, w * 0.36, h * 0.61, '#3b4748'); for (let k = 0; k < 11; k++) px(g, w * 0.13, h * (0.42 + 0.04 * k), w * (0.16 + 0.03 * (k % 3)), 3, '#d9dddb');
  px(g, w * 0.6, h * 0.24, w * 0.3, h * 0.76, '#a9b3b3'), px(g, w * 0.62, h * 0.26, w * 0.26, h * 0.74, '#54352b');
  const x = w * 0.4, y = h * 0.1; (g.fillStyle = '#f0f0ec'), g.beginPath(), g.moveTo(x, y - h * 0.09), g.quadraticCurveTo(x + w * 0.09, y + h * 0.03, x, y + h * 0.06), g.quadraticCurveTo(x - w * 0.09, y + h * 0.03, x, y - h * 0.09), g.fill(), px(g, w * 0.27, h * 0.175, w * 0.26, h * 0.075, '#f0f0ec'), says(g, 'CBDOIL', x, h * 0.215, w * 0.23, 'plain', h * 0.06, '#34383b');
}
function shops(g, w, h) {
  ground(g, w, h, '#d2a94f'); px(g, w * 0.06, h * 0.2, w * 0.19, h * 0.8, '#7d1f22'), px(g, w * 0.09, h * 0.26, w * 0.13, h * 0.74, '#33191a');
  for (const x of [0.33, 0.66]) px(g, w * x, h * 0.3, w * 0.24, h * 0.7, '#5c4128'), px(g, w * (x + 0.015), h * 0.33, w * 0.13, h * 0.5, '#2b2f2e'), px(g, w * (x + 0.16), h * 0.33, w * 0.065, h * 0.67, '#241f1c'), scrawl(g, w * (x + 0.02), h * 0.5, w * 0.1, h * 0.25, 7, ['#b98b3c', '#a5493a', '#8fb0a0'], 7 + x * 10);
  (g.fillStyle = '#3a261b'), g.beginPath(), g.arc(w * 0.45, h * 0.17, h * 0.1, Math.PI, 0), g.fill(), px(g, w * 0.4, h * 0.17, w * 0.1, h * 0.07, '#3a261b');
}
const yellow = {
  name: 'themistokleous-trikoupi yellow', at: AT, seed: 11458, levels: 3, gf: 3.9, fh: 3.3, back: 0, first: 9, paint: YELLOW, slab: [0.2, TRIM], worn: 0.25,
  ring: [[-2.3, 23.9, 2], [-12.6, 30.1, 0], [-20.4, 18.5, 1], [-10.2, 11.7, 0]],
  frames: { Y: { wall: 2 } }, storeys: { 2: [[12.26, 'blind']] },
  panes: [],
  plain: [['Y', 0, null, -0.8, 3.9, 0, 0xd2a94f, 0.3]],
  boxes: [['Y', 0, 12.2, 3.75, 3.95, 0, 0.2, TRIM], ['Y', 0, 12.2, 10.2, 10.5, 0, 0.4, TRIM], ['Y', 4.3, 7.3, 3.95, 10.2, 0, 0.6, 0xe0c582], ...[3.95, 7.25].flatMap((y) => [['Y', 0.6, 3.6, y + 0.02, y + 0.18, 0, 0.9, TRIM], ['Y', 8.2, 11.4, y + 0.02, y + 0.18, 0, 0.9, TRIM]])],
  rails: [3.95, 7.25].flatMap((y) => [['Y', 0.65, 3.55, y + 0.18, 0.95, 0.86, 'ornate', 0x2f2d2c], ['Y', 8.25, 11.35, y + 0.18, 0.95, 0.86, 'ornate', 0x2f2d2c]]),
  cloths: [['Y', 4.5, 6.5, 3.6, 1, 0.7, 0xa3262c]],
  boards: [['Y', 0.03, 4, 0, 3.7, 0.05, 'drop', 0.2], ['Y', 4.05, 12.2, 0, 3.7, 0.05, 'shops', 0.12], ...[4.2, 7.5].flatMap((y) => [[2.1, 0], [5.1, 0.6], [6.5, 0.6], [9.8, 0]].map(([u, o]) => ['Y', u - 0.5, u + 0.5, y + (o ? 0.7 : 0), y + 2.4, o + 0.05, 'shutter']))],
  pictures: { drop: [330, 308, drop], shops: [520, 236, shops], shutter: [70, 160, (g, w, h) => { ground(g, w, h, '#d9d2c0'), px(g, w * 0.12, h * 0.05, w * 0.76, h * 0.95, '#5b564c'), px(g, w * 0.48, h * 0.05, 3, h * 0.95, '#2b2925'); for (let y = h * 0.09; y < h; y += 7) px(g, w * 0.16, y, w * 0.68, 2, '#3c3831'); }] },
  street: [['clear', 'Y', 3.5, 2.2, 3, 'pole']],
  glows: [['Y', 2.2, 1.2, 2.4, 2, 1.7, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_22': { 27285: hotel, 21775: orange, 3623: diplo, 11458: yellow } };
