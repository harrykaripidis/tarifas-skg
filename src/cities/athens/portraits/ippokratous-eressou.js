// Ιπποκράτους with Ερεσσού. Measured on Mapillary 681434976449023, 1451467565271795, 1211553682915352, 381864080513602, 504283191425452, 353497020176761, 2907010722929504, 131870212496734, 341494021378860,
// 398617615128272, 809759386650794, 360339429474609 and 142589761638609 (April 2022), and on 680474530057191, 1128983747645199, 922957945275301, 870418130393273 and 476527600813431 (November 2021).
// The photographs show the streets wider than the map has them, so widths along the fronts are stretched to the walls of the map.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [353, -986];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const storeys = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();

/** Fat letters that are none: round shapes side by side with an outline. */
const blobs = (g, x, y, w, h, n, fill, line, seed) => {
  const r = dice(seed), b = w / n; (g.lineJoin = 'round'), (g.lineWidth = Math.max(3, h * 0.05));
  for (let k = 0; k < n; k++) {
    const a = x + k * b, t = y + h * 0.16 * r(), l = y + h * (0.86 + 0.14 * r());
    g.beginPath(), g.moveTo(a + b * 0.1, l), g.bezierCurveTo(a - b * 0.15, y + h * 0.5, a, t, a + b * 0.5, t), g.bezierCurveTo(a + b * 1.1, t, a + b * 1.1, y + h * 0.5, a + b * 0.95, l), g.lineTo(a + b * 0.6, l), g.lineTo(a + b * (0.45 + 0.1 * r()), y + h * 0.55), g.lineTo(a + b * 0.4, l), g.closePath();
    (g.fillStyle = fill), g.fill(), (g.strokeStyle = line), g.stroke(), g.beginPath(), g.moveTo(a + b * (0.3 + 0.2 * r()), t + h * 0.18), g.lineTo(a + b * (0.35 + 0.4 * r()), t + h * (0.25 + 0.15 * r())), g.stroke();
  }
};
/** Hand-writing that says nothing: every sign is two or three strokes thrown at random. */
const scrawl = (g, x, y, w, h, col, seed, thick = 3) => {
  const r = dice(seed * 977 + 13), n = Math.max(3, Math.round(w / h / 0.8)), b = w / n; (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = g.lineJoin = 'round'), g.beginPath();
  for (let k = 0; k < n; k++) {
    const X = () => x + b * (k + 1.05 * r()), Y = () => y + h * r();
    g.moveTo(x + b * (k + 0.2), y + h * 0.1 * r()), g.lineTo(x + b * (k + 0.1 + 0.2 * r()), y + h * (0.8 + 0.2 * r())), g.moveTo(X(), Y()), g.bezierCurveTo(X(), y, x + b * (k + 1), Y(), X(), y + h); if (r() > 0.4) g.moveTo(X(), Y()), g.lineTo(X(), Y());
  }
  g.stroke();
};
const louvres = (col, dark) => (g, w, h) => { ground(g, w, h, dark); for (const x of [0.04, 0.53]) { (g.fillStyle = col), g.fillRect(w * x, h * 0.03, w * 0.43, h * 0.94), (g.fillStyle = dark); for (let y = h * 0.1; y < h * 0.92; y += 6) g.fillRect(w * (x + 0.07), y, w * 0.29, 2.5); } };
const roller = (col, dark, tag) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); if (tag) blobs(g, w * 0.08, h * 0.42, w * 0.84, h * 0.42, 5, tag[0], tag[1], 9), scrawl(g, w * 0.1, h * 0.16, w * 0.6, h * 0.14, tag[1], 5); };
/** Windows behind an iron grille; bars white on the old houses. */
const barred = (back, bar, step) => (g, w, h) => { ground(g, w, h, back), (g.fillStyle = bar); for (let x = 2; x < w; x += step) g.fillRect(x, 0, 3, h); for (const y of [0, 0.33, 0.66, 0.97]) g.fillRect(0, h * y, w, 4); };

const CREAM = 0xd6cbb3, CREAM_ = '#a99d86', BROWN = 0x99735c, EAVE = 0x6a4034;
function householdSign(g, w, h) {
  ground(g, w, h, '#dcd8d2'); says(g, 'είδη οικιακής χρήσεως', w * 0.5, h * 0.31, w * 0.92, 'plain', h * 0.46, '#a8344a');
  ['#2f8a56', '#c43c3a', '#2f55a0', '#c98a2c', '#2f8a56', '#c43c3a', '#2f55a0'].forEach((c, k) => says(g, 'ΧΡΩΜΑΤΑ'[k], w * (0.055 + 0.05 * k), h * 0.76, w * 0.05, 'plain', h * 0.32, c)), says(g, 'ΕΡΓΑΛΕΙΑ · ΣΙΔΗΡΙΚΑ', w * 0.69, h * 0.76, w * 0.52, 'plain', h * 0.32, '#27396f');
}
function colours(g, w, h) { ground(g, w, h, '#dcd8d2'); ['#2f8a56', '#c43c3a', '#2f55a0', '#c98a2c', '#2f8a56', '#c43c3a', '#2f55a0'].forEach((c, k) => says(g, 'ΧΡΩΜΑΤΑ'[k], w * (0.14 + 0.12 * k), h * 0.5, w * 0.12, 'plain', h * 0.55, c)); }
const purple = (g, w, h) => {
  ground(g, w, h, CREAM_); const r = dice(31); (g.fillStyle = '#5a4596'); for (let k = 0; k < 26; k++) g.beginPath(), g.arc(w * r(), h * (0.34 + 0.55 * r()), 5 + 13 * r(), 0, 7), g.fill();
  blobs(g, w * 0.07, h * 0.36, w * 0.86, h * 0.58, 5, '#c5bdb3', '#c9b43a', 7), blobs(g, w * 0.08, h * 0.38, w * 0.84, h * 0.55, 5, '#c5bdb3', '#1d1b20', 7);
  scrawl(g, w * 0.25, h * 0.03, w * 0.65, h * 0.11, '#3d68a8', 3), scrawl(g, w * 0.3, h * 0.17, w * 0.66, h * 0.1, '#3d68a8', 8), scrawl(g, w * 0.05, h * 0.2, w * 0.3, h * 0.1, '#26262a', 12, 2);
};
const green = (g, w, h) => {
  ground(g, w, h, CREAM_); (g.fillStyle = '#2f9a7c'), g.beginPath(), g.moveTo(0, h * 0.8), g.lineTo(w * 0.1, h * 0.05), g.lineTo(w * 0.98, h * 0.12), g.lineTo(w * 0.96, h * 0.86), g.lineTo(w * 0.3, h * 0.92), g.fill();
  const r = dice(5); (g.lineWidth = 6), (g.lineJoin = 'miter'), (g.strokeStyle = '#14211e');
  for (let k = 0; k < 5; k++) { const x = w * (0.08 + 0.175 * k), b = w * 0.17; g.beginPath(), g.moveTo(x, h * 0.86), g.lineTo(x + b * 0.3 * r(), h * 0.14), g.lineTo(x + b * 0.6, h * 0.12), g.lineTo(x + b * 0.5, h * 0.42), g.lineTo(x + b, h * 0.18), g.lineTo(x + b * 0.85, h * 0.88), g.lineTo(x + b * 0.6, h * 0.8), g.lineTo(x + b * 0.45, h * 0.6), g.closePath(), (g.fillStyle = k % 2 ? '#3c8a73' : '#7d8a81'), g.fill(), g.stroke(); }
};
const vertical = (g, w, h) => { ground(g, w, h, CREAM_); for (let k = 0; k < 5; k++) blobs(g, w * 0.08, h * (0.03 + 0.19 * k), w * 0.36, h * 0.16, 1, '#3f8a63', '#1d1d20', 3 + k), scrawl(g, w * 0.56, h * (0.03 + 0.19 * k), w * 0.36, h * 0.14, '#1f2023', 11 + k, 7); };
const oldDoor = (g, w, h) => {
  ground(g, w, h, '#b9ad98'), (g.fillStyle = '#57504b'), g.fillRect(w * 0.14, h * 0.05, w * 0.72, h * 0.95), (g.fillStyle = '#23252a'), g.fillRect(w * 0.18, h * 0.08, w * 0.64, h * 0.16);
  for (const x of [0.18, 0.52]) (g.fillStyle = '#6d655e'), g.fillRect(w * x, h * 0.28, w * 0.3, h * 0.71), (g.fillStyle = '#20242a'), g.fillRect(w * (x + 0.06), h * 0.32, w * 0.18, h * 0.32), (g.strokeStyle = '#4a433e'), (g.lineWidth = 2), g.strokeRect(w * (x + 0.05), h * 0.7, w * 0.2, h * 0.24);
};
const cornerScrawl = (g, w, h) => { ground(g, w, h, '#a1967f'), scrawl(g, w * 0.1, h * 0.06, w * 0.7, h * 0.14, '#1f2126', 4, 4); for (let k = 0; k < 4; k++) scrawl(g, w * 0.1, h * (0.26 + 0.1 * k), w * 0.75, h * 0.07, '#c03c5a', 20 + k, 2.5); scrawl(g, w * 0.05, h * 0.72, w * 0.9, h * 0.2, '#28366e', 6, 6); };

const old = {
  name: 'ippokratous-eressou old', at: AT, seed: 21108, levels: 2, gf: 7.8, fh: 4.2, back: 0, first: 9, sun: true, paint: BROWN, slab: [0.2, 0x7a6558], worn: 0.5,
  ring: [[16.2, -5.8, 0], [21.1, 2, 2], [19.8, 2.8, 0], [23, 7.9, 0], [12.5, 14.4, 1], [4.4, 1.4, 1]],
  frames: { E: { wall: 4 }, I: { wall: 5 } },
  storeys: { 4: [[15.29, 'blind']], 5: [[13.83, 'blind']] },
  plain: [['E', 0, null, -0.8, 7.8, 0, CREAM, 0.5], ['I', 0, null, -0.8, 7.8, 0, 0xcdc3ae, 0.4]],
  panes: [
    ['E', 1.9, 3.3, 8.9, 11, 0.04, WINDOW, 0, 1, 1], ['E', 7.2, 8.8, 8.2, 11, 0.04, WINDOW, 0, 1, 1], ['E', 11.5, 12.9, 8.9, 11, 0.04, WINDOW, 0, 1, 1],
    ...[0.9, 3.6, 6.3, 9, 11.7].map((u) => ['I', u, u + 1.2, u > 5 && u < 10 ? 8.2 : 8.9, 11, 0.04, WINDOW, 0, 1, 1]), ['I', 3.5, 4.7, 0, 2.7, 0.05, DOOR], ['I', 11.4, 12.4, 0.8, 2.5, 0.05, SHOP, SMALL],
  ],
  boxes: [
    ['E', -0.3, 15.29, 11.85, 12.1, 0, 0.7, EAVE], ['I', 0, 14.1, 11.87, 12.08, 0, 0.68, EAVE], ['E', 0, 15.29, 7.72, 7.88, 0, 0.06, 0xb7a68c], ['I', 0, 13.83, 7.73, 7.87, 0, 0.06, 0xb7a68c],
    ['E', 5.6, 10.4, 8, 8.2, 0, 1.1, 0x5c4a42], ['E', 6.2, 6.5, 7.4, 8, 0, 0.8, 0x6b564b], ['E', 9.5, 9.8, 7.4, 8, 0, 0.8, 0x6b564b], ['I', 5.6, 10.9, 8, 8.2, 0, 1, 0x8d7462],
    ['E', 0.03, 3.6, 2.85, 3.6, 0, 0.8, 0xc9c5bf], ['I', 12, 13.8, 2.86, 3.59, 0, 0.8, 0xc9c5bf], ['E', 6.6, 9.4, -0.4, 0.22, 0, 1, 0x9a9488], ['E', 6.9, 9.1, 0.22, 0.44, 0, 0.6, 0xa39d91],
    ['E', 6.75, 7, 0.44, 4.8, 0, 0.12, 0xc3b8a4], ['E', 9, 9.25, 0.44, 4.8, 0, 0.12, 0xc3b8a4], ['E', 6.7, 9.3, 4.8, 5.05, 0, 0.22, 0xc3b8a4], ['E', 15, 15.12, -0.4, 11.8, 0, 0.12, 0xb5ab9a], ['E', 11.5, 12.4, 0, 0.45, 0, 0.04, 0x1c1b1a],
  ],
  rails: [['E', 5.65, 10.35, 8.2, 1, 1.05, 'ornate', 0x23262b], ['I', 5.65, 10.85, 8.2, 1, 0.95, 'ornate', 0x23262b], ['E', 3.2, 5.4, -0.1, 0.95, 1.35, 'bars', 0x222426], ['E', 12.2, 14.4, -0.1, 0.95, 1.35, 'bars', 0x222426]],
  cloths: [['I', 11.2, 13.6, 2.8, 0.9, 0.35, 0xb9ad9b]],
  boards: [
    ['E', 0.05, 3.58, 2.87, 3.58, 0.83, 'household'], ['I', 12.02, 13.78, 2.88, 3.57, 0.83, 'colours'], ['E', 0.05, 1.5, 0, 2.8, 0.05, 'vertical'], ['E', 1.6, 2.9, 0.7, 2.7, 0.05, 'dull'], ['E', 3, 6.55, 0.25, 4, 0.05, 'purple'], ['E', 9.4, 14.8, 0.5, 3.1, 0.05, 'green'],
    ['E', 7, 9, 0.44, 4.8, 0.05, 'oldDoor'], ['E', 2.5, 3.8, 4.2, 6.4, 0.06, 'shutters'], ['E', 11.4, 12.7, 4.2, 6.4, 0.06, 'shutters'], ['I', 11.6, 12.8, 4.2, 6.4, 0.06, 'shutters'],
    ['I', 9.9, 10.9, 0.9, 2.7, 0.06, 'whiteBars'], ['I', 8.4, 9.4, 0, 2.7, 0.06, 'whiteBars'], ['I', 6.7, 7.7, 0.9, 2.7, 0.06, 'whiteBars'], ['I', 0.4, 1.7, 0, 2.8, 0.06, 'shutters'], ['I', 2.6, 7.4, 3.05, 3.65, 0.1, 'rites'], ['I', 12.5, 13.78, 0, 2.6, 0.05, 'cornerScrawl'],
  ],
  pictures: {
    household: [424, 86, householdSign], colours: [200, 80, colours], vertical: [120, 230, vertical], dull: [60, 90, roller('#77736d', '#5a5753')], purple: [330, 345, purple], green: [470, 226, green], oldDoor: [150, 325, oldDoor], shutters: [70, 120, louvres('#2f7f66', '#1c4b3e')],
    whiteBars: [60, 110, barred('#4a4642', '#dcd9d1', 11)], rites: plate(480, 60, '#ddd8cb', [['ΓΡΑΦΕΙΟ ΤΕΛΕΤΩΝ', 0.52, 'plain', 38, '#33508f']]), cornerScrawl: [120, 240, cornerScrawl],
  },
  street: [['clear', 'I', -1.8, 1.2, 3], ['clear', 'I', 4, 1.5, 4, 'stuff'], ['orange', 'I', -10, 1.4, 1.1], ['orange', 'I', -4.5, 1.4, 1.1], ['orange', 'I', 1.9, 1.4, 1.1], ['orange', 'I', 5.6, 1.4, 1.2], ['orange', 'I', 10, 1.4, 1.2], ['bollard', 'E', 1.4, 1.35], ['bollard', 'E', 2.4, 1.35], ['bollard', 'E', 10.6, 1.35]],
};

const WHITE = 0xdedcd2, MINT = 0xc6d8bd, GREY = 0xa39d92, LIME = 0x7f8c55;
const tiled = [0, 4.45, 8.85, 13.2];
const arcade = {
  name: 'ippokratous-eressou arcade', at: AT, seed: 10826, levels: 7, gf: 4.7, fh: 3, back: 0, first: 1, sun: true, paint: WHITE, slab: [0.24, 0xe2e0d8],
  flats: { rail: 'bars', iron: 0xe4e2da, cloth: false },
  ring: [[16.8, -15, 1], [0.7, -4.7, 1], [-1, -8.1, 1], [-3.2, -6.7, 1], [-10.4, -18.5, 0], [0, -25, 2], [2.5, -20.6, 2], [10.1, -25.9, 0]],
  // The ground floor stands back behind pillars; its walls meet at W 14.2, -4.2, which is I 1.99, -3.31.
  frames: { I: { wall: 0 }, N: { wall: 1 }, M: { wall: 2 }, W: { wall: 3 }, A: { wall: 3, from: [0, -4.2], to: [14.2, -4.2] }, B: { wall: 0, from: [1.99, -3.31], to: [12, -3.31] }, left: { wall: 3, from: [0, 0], to: [0, -4.2] }, right: { wall: 0, from: [12, -3.31], to: [12, 0] } },
  storeys: { 0: [[19.06, 'flats', { tint: 0xc58d5e }]], 1: [[3.82, 'blind', { tint: MINT }]], 2: [[2.61, 'blind']], 3: [[13.81, 'flats']] },
  plain: [['A', 0, 9, -0.8, 4.7, 0, 0x9a8f7e], ['A', 9, null, -0.8, 4.7, 0, 0x8d9470], ['B', 0, null, -0.8, 4.7, 0, LIME], ['left', 0, null, -0.8, 4.7, 0, GREY], ['right', 0, null, -0.8, 4.7, 0, GREY], ['I', 12, null, -0.8, 4.7, 0, 0x8c867c]],
  panes: [
    ...storeys(6, (k) => [['N', 1.3, 2.6, 5.6 + 3 * k, 7.1 + 3 * k, 0.04, WINDOW, 0, 1, k + 1], ['M', 0.8, 1.9, 5.6 + 3 * k, 7.1 + 3 * k, 0.04, WINDOW, 0, 1, k + 1]]),
    ['A', 5.2, 7.2, 0, 2.7, 0.05, DOOR], ['A', 9.6, 13.8, 0.7, 3.5, 0.05, BIG, OFFICE, 2], ['B', 0.4, 5, 0.6, 3.6, 0.05, BIG, OFFICE, 2],
  ],
  boxes: [
    ...tiled.map((u) => ['W', u, u + 0.6, -0.8, 4.7, -0.6, 0, 0xb9b3a7]), ...[0, 5.6, 11.4].map((u) => ['I', u, u + 0.6, -0.8, 4.7, -0.6, 0, 0xc9c5ba]), ['W', 13.2, 13.74, -0.8, 4.7, -3.1, -2.63, 0xc9c5ba],
    ['W', 0.6, 13.2, 4.35, 4.7, -0.3, -0.01, 0xc4c0b5], ['I', 0.6, 11.4, 4.35, 4.7, -0.3, -0.01, 0xc4c0b5],
    ['W', 0, 13.81, 22.7, 22.95, 0, 0.9, 0xe2e0d8], ['I', 0, 19.06, 22.7, 22.95, 0, 0.9, 0xe2e0d8], ['A', 7.6, 8.7, 0, 2.6, 0, 0.08, 0xb98a2c], ['A', 2.9, 4.3, 0, 2.4, 0, 0.06, 0x23805c],
  ],
  floors: [['W', [[0, 0], [13.81, 0], [13.76, -2.61], [14.2, -4.25], [0, -4.25]], 4.68, false, 0xa8a398], ['I', [[0, 0], [12, 0], [12, -3.35], [1.99, -3.35], [0.4, -3.78]], 4.68, false, 0xa8a398]],
  rails: [['A', 9.4, 14, 0, 0.9, 0.35, 'bars', 0xb98f2a], ['B', 0.3, 5.2, 0, 0.9, 0.35, 'bars', 0xb9b53a]],
  boards: [['A', 9.6, 13.8, 0.7, 1.7, 0.08, 'words'], ['B', 6, 9.6, 0, 3, 0.05, 'shut'], ['I', 12.6, 15.4, 0, 3.1, 0.05, 'shut'], ['I', 15.8, 18.6, 0, 3.1, 0.05, 'grille'], ['W', 4.47, 5.03, 0.1, 2, 0.02, 'bills'], ['W', 8.87, 9.43, 0.1, 2, 0.02, 'bills'], ['I', 5.62, 6.18, 0.3, 2.2, 0.02, 'bills']],
  pictures: {
    words: [380, 90, (g, w, h) => { ground(g, w, h, '#4a4c47'), blobs(g, w * 0.04, h * 0.12, w * 0.62, h * 0.7, 6, '#c9c6b9', '#2b2c2b', 15), scrawl(g, w * 0.7, h * 0.2, w * 0.26, h * 0.5, '#b0414a', 9); }],
    shut: [250, 210, roller('#3f3b35', '#2c2925', ['#8a7d79', '#6a2a33'])], grille: [200, 220, barred('#1f2021', '#54524c', 14)],
    bills: [60, 200, (g, w, h) => { ground(g, w, h, '#b3ada1'); for (let k = 0; k < 7; k++) scrawl(g, 6, h * (0.06 + 0.13 * k), w - 14, h * 0.08, k % 3 ? '#2a2a2c' : '#7a4a86', 2 + k, 2.5); }],
  },
  street: [['clear', 'I', 5, 1.5, 4, 'stuff'], ['clear', 'I', 14, 1.5, 5, 'stuff'], ['orange', 'I', 3.6, 1.4, 1.1], ['orange', 'I', 8.6, 1.4, 1.1], ['orange', 'I', 13.6, 1.4, 1.2]],
  glows: [['A', 6.2, 1, 3, 2, 2.2, 0.8]],
};

const EARTH = 0xa58668, SAND = 0xcdbf9c;
const stock = (g, w, h) => {
  ground(g, w, h, '#26282a'); const r = dice(23); for (let k = 0; k < 40; k++) (g.fillStyle = ['#c9ccca', '#8a9094', '#a33a33', '#e0ddd2', '#4c6f94'][k % 5]), g.fillRect(w * 0.95 * r(), h * (0.24 + 0.17 * (k % 4)), 10 + 22 * r(), h * 0.12);
  (g.strokeStyle = 'rgba(150,150,148,.75)'), (g.lineWidth = 1.4), g.beginPath(); for (let x = -h; x < w + h; x += 13) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x, 0), g.lineTo(x - h, h); g.stroke();
};
/** Under the trade stands the owner's name on the real sign: here only strokes. */
const appliances = (g, w, h) => { ground(g, w, h, '#c4bda9'); says(g, 'ΗΛΕΚΤΡΙΚΕΣ ΣΥΣΚΕΥΕΣ', w / 2, h * 0.32, w * 0.92, 'slab', h * 0.36, '#6b6252'), (g.fillStyle = '#7b715f'); for (let k = 0; k < 14; k++) g.fillRect(w * (0.12 + 0.055 * k), h * 0.62, w * 0.032, h * (k % 3 ? 0.22 : 0.17)); };
const redShop = (g, w, h) => {
  ground(g, w, h, '#1e1517'); const r = dice(41); for (let k = 0; k < 24; k++) (g.fillStyle = ['#4a1c20', '#6b5334', '#3a2a2c'][k % 3]), g.fillRect(w * r(), h * (0.2 + 0.6 * r()), 12, 14); (g.fillStyle = '#5c1a1f');
  for (const x of [0, 0.32, 0.64, 0.975]) g.fillRect(w * x, 0, w * 0.025, h); g.fillRect(0, 0, w, h * 0.03), g.fillRect(0, h * 0.8, w, h * 0.2);
};
const pieces = (g, w, h) => { ground(g, w, h, '#a08467'); blobs(g, w * 0.02, h * 0.08, w * 0.48, h * 0.6, 5, '#b3a56c', '#5a5238', 13), blobs(g, w * 0.5, h * 0.3, w * 0.46, h * 0.66, 4, '#c0675c', '#4e2523', 17), scrawl(g, w * 0.55, h * 0.04, w * 0.35, h * 0.18, '#2b2927', 6, 2.5); };
const brown = {
  name: 'ippokratous-eressou brown', at: AT, seed: 21107, levels: 5, gf: 4.1, fh: 3.05, back: 0, first: 1, sun: true, paint: EARTH, slab: [0.2, 0x9c8a76], worn: 0.45,
  flats: { rail: 'bars', iron: 0xcfcac0, cloth: false },
  ring: [[-15.9, 15.4, 1], [-1, 5.9, 1], [8.1, 20.2, 0], [-2.8, 27.1, 2], [-3.8, 25.6, 2], [-7.7, 28.1, 0]],
  frames: { P: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[3.6, 'flats'], [6.6, 'blind'], [10.6, 'flats'], [14.1, 'blind'], [17.66, 'flats']], 1: [[8.2, 'flats'], [16.91, 'blind']] },
  plain: [['P', 0, null, -0.8, 4.1, 0, SAND], ['E', 0, 13.1, -0.8, 4.1, 0, 0xa08467, 0.5], ['E', 13.1, null, -0.8, 4.1, 0, SAND]],
  panes: [
    ...storeys(4, (k) => { const y = 4.1 + 3.05 * k; return [['P', 4.4, 5.9, y + 0.9, y + 2.4, 0.04, WINDOW, 0, 1, k + 1], ['P', 11.6, 13.1, y + 0.9, y + 2.4, 0.04, WINDOW, 0, 1, k + 1], ['E', 10.2, 10.9, y + 0.9, y + 2.3, 0.04, WINDOW, 0, 1, k + 1], ['E', 13.6, 15.2, y + 0.9, y + 2.4, 0.04, WINDOW, 0, 1, k + 1]]; }),
    ['P', 8.2, 10, 0, 2.9, 0.05, DOOR], ['P', 14.3, 16.8, 0.3, 2.95, 0.05, BIG, CAFE],
  ],
  boxes: [
    ['P', 0, 17.66, 3.05, 3.2, 0, 0.1, 0xb8aa88], ['P', 0, 17.66, 16.1, 16.45, 0, 0.3, 0xb09a80], ['E', 0, 16.91, 16.11, 16.44, 0, 0.3, 0xb09a80],
    ['P', 0.25, 3.6, 3.22, 3.95, 0, 0.14, 0xb4ab95], ['E', 13.2, 16.5, 3.22, 3.95, 0, 0.14, 0xb4ab95], ['P', 3.98, 6.9, 3.25, 3.9, 0, 0.08, 0xc98f36], ['P', 14.2, 17, 3.25, 3.9, 0, 0.1, 0x3c3c3d], ['E', 6.2, 7, 0, 2, 0, 0.03, 0x1f1c1a],
  ],
  boards: [
    ['P', 0.3, 3.55, 3.26, 3.91, 0.17, 'appliances'], ['E', 13.25, 16.45, 3.26, 3.91, 0.17, 'appliances'], ['P', 0.75, 3.4, 0.35, 3, 0.05, 'stock', 0.05], ['E', 13.4, 15.9, 0.35, 3, 0.05, 'stock', 0.05], ['E', 16.1, 16.75, 0.5, 2.6, 0.06, 'maker'],
    ['P', 4.1, 6.8, 0, 3, 0.05, 'red', 0.12], ['P', 10.9, 13.7, 0, 3, 0.05, 'red', 0.06], ['P', 11.9, 13.4, 3.3, 3.85, 0.06, 'mint'], ['P', 14.25, 16.95, 3.28, 3.87, 0.13, 'grey'], ['E', 7.2, 13, 0.5, 2.9, 0.05, 'pieces'], ['E', 0.4, 2.1, 1.1, 2.9, 0.05, 'whiteBars'], ['E', 3.4, 5.2, 1.1, 2.9, 0.05, 'whiteBars'],
  ],
  pictures: {
    appliances: [380, 76, appliances], stock: [280, 280, stock], red: [280, 310, redShop], pieces: [520, 215, pieces], whiteBars: [100, 100, barred('#3f3a36', '#cfcbc2', 11)],
    maker: [70, 226, (g, w, h) => { ground(g, w, h, '#d9d6cc'), (g.fillStyle = '#27466f'), g.beginPath(), g.ellipse(w / 2, h * 0.5, w * 0.34, h * 0.46, 0, 0, 7), g.fill(), g.translate(w / 2, h / 2), g.rotate(-Math.PI / 2), says(g, 'DeLonghi', 0, 0, h * 0.78, 'plain', w * 0.44, '#f0efe9'); }],
    mint: [150, 55, (g, w, h) => { ground(g, w, h, '#b9cdbb'), scrawl(g, w * 0.12, h * 0.3, w * 0.76, h * 0.35, '#3f6a55', 5, 2.5); }], grey: [270, 60, (g, w, h) => { ground(g, w, h, '#3f4041'), (g.fillStyle = '#cfcdc6'), g.beginPath(), g.arc(w * 0.14, h * 0.5, h * 0.24, 0, 7), g.fill(), scrawl(g, w * 0.27, h * 0.35, w * 0.6, h * 0.3, '#cfcdc6', 7, 3); }],
  },
  street: [['clear', 'P', 4, 1.5, 4, 'stuff'], ['clear', 'P', 12, 1.5, 5, 'stuff'], ['mulberry', 'P', 1.2, 1.4, 1], ['mulberry', 'P', 7.4, 1.4, 1], ['mulberry', 'P', 11, 1.4, 1], ['mulberry', 'P', 17.1, 1.4, 1]],
  glows: [['P', 5.4, 1.1, 2.8, 2, 2, 0.8], ['P', 15.5, 1.1, 2.6, 2, 2, 0.8]],
};

const PINK = 0xe0d0c2, STRAW = 0xdac79c;
const cleaner = (g, w, h) => {
  ground(g, w, h, '#dedad6'); const r = h * 2.45; (g.fillStyle = '#6e1220'), g.fillRect(0, 0, r, h), says(g, 'TARAX', r / 2, h * 0.38, r * 0.84, 'slab', h * 0.46, '#f3ece6'), says(g, 'Wet & Dry clean', r / 2, h * 0.76, r * 0.8, 'slab', h * 0.2, '#f3ece6');
  says(g, 'ΚΑΘΑΡΙΣΤΗΡΙΑ', (w + r) / 2, h * 0.38, (w - r) * 0.88, 'slab', h * 0.5, '#9c2433'), says(g, 'ΚΑΘΑΡΙΖΟΝΤΑΙ: ΔΕΡΜΑΤΙΝΑ · ΝΥΦΙΚΑ · ΛΕΥΚΑ', (w + r) / 2, h * 0.78, (w - r) * 0.84, 'plain', h * 0.17, '#a34a52');
};
const blind = (g, w, h) => { ground(g, w, h, '#565c50'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, 'rgba(255,255,255,.18)'), f.addColorStop(1, 'rgba(40,50,40,.25)'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.strokeStyle = '#5d5f5c'), (g.lineWidth = 7), g.strokeRect(0, 0, w, h); };
const band = (g, w, h) => { ground(g, w, h, '#ad9e91'); for (let k = 0; k < 6; k++) scrawl(g, w * (0.02 + 0.16 * k), h * (0.15 + 0.2 * (k % 2)), w * 0.14, h * 0.5, ['#2b2b2d', '#8c4a78', '#3a3a3c'][k % 3], 30 + k, 4); blobs(g, w * 0.36, h * 0.3, w * 0.22, h * 0.6, 4, '#bfa9a8', '#8c4a5c', 19); };
/** Two jars and a head in blue on the bare side wall over the empty plot. */
function mural(g, w, h) {
  ground(g, w, h, '#e3e0da'); const B = '#8a93b8', D = '#363c5c'; (g.lineWidth = 5), (g.strokeStyle = D);
  const shape = (f) => { g.beginPath(), f(), (g.fillStyle = B), g.fill(), g.stroke(); };
  shape(() => { g.moveTo(w * 0.27, h * 0.1), g.lineTo(w * 0.43, h * 0.1), g.quadraticCurveTo(w * 0.5, h * 0.3, w * 0.42, h * 0.46), g.lineTo(w * 0.28, h * 0.46), g.quadraticCurveTo(w * 0.2, h * 0.3, w * 0.27, h * 0.1); });
  shape(() => { g.arc(w * 0.38, h * 0.55, w * 0.12, 0, Math.PI), g.closePath(); }), shape(() => g.rect(w * 0.03, h * 0.28, w * 0.13, h * 0.5));
  const r = dice(12); (g.fillStyle = D); for (let k = 0; k < 30; k++) g.beginPath(), g.arc(w * (0.62 + 0.25 * r()), h * (0.38 + 0.2 * r()), 13, 0, 7), g.fill();
  shape(() => g.ellipse(w * 0.75, h * 0.68, w * 0.1, h * 0.18, 0, 0, 7)), (g.fillStyle = D); for (const x of [0.71, 0.79]) g.fillRect(w * x - 7, h * 0.63, 14, 6); g.fillRect(w * 0.71, h * 0.77, w * 0.08, 6);
  for (let k = 0; k < 6; k++) g.beginPath(), g.moveTo(w * 0.57, h * 0.24), g.lineTo(w * (0.57 + 0.07 * Math.cos(k)), h * (0.24 + 0.12 * Math.sin(k))), g.stroke();
}
const pink = {
  name: 'ippokratous-eressou pink', at: AT, seed: 20493, levels: 8, gf: 4.2, fh: 3, back: 0, first: 1, sun: true, paint: PINK, slab: [0.18, 0xdcd2c8],
  flats: { rail: 'bars', iron: 0x3b3f42, cloth: false },
  ring: [[-27.4, -10.6, 2], [-17.6, -17.2, 1], [-7.6, -0.4, 1], [-17.4, 5.6, 0]],
  frames: { L: { wall: 0 }, E: { wall: 1 }, P: { wall: 2 } },
  storeys: { 0: [[11.8, 'blind', { tint: 0xe3e0da }]], 1: [[0.9, 'blind'], [5.7, 'flats'], [9.2, 'blind'], [14.2, 'flats'], [17.2, 'blind'], [19, 'flats'], [19.46, 'blind']], 2: [[5.1, 'blind'], [9.7, 'flats'], [11.51, 'blind']] },
  plain: [['P', 0, 3.1, -0.8, 4.2, 0, 0xd9cabc], ['P', 3.1, null, -0.8, 4.2, 0, STRAW], ['E', 0, 4.5, -0.8, 4.2, 0, STRAW], ['E', 4.5, null, -0.8, 4.2, 0, 0xd9c8b9], ['L', 0, null, -0.8, 4.2, 0, 0xb08a68, 0.8]],
  panes: [
    ...storeys(7, (k) => { const y = 4.2 + 3 * k; return [['P', 3.2, 4.6, y + 0.9, y + 2.3, 0.04, WINDOW, 0, 1, k + 1], ['E', 6.6, 8.3, y + 0.9, y + 2.3, 0.04, WINDOW, 0, 1, k + 1], ['E', 15, 16.3, y + 0.9, y + 2.3, 0.04, WINDOW, 0, 1, k + 1]]; }),
    ['P', 1.1, 2.9, 0, 3, 0.05, DOOR], ['P', 7.2, 10.4, 0.15, 3.05, 0.05, BIG, CLOTHES, 2], ['E', 1, 3.9, 0.15, 3.05, 0.05, BIG, CLOTHES, 2], ['E', 9.5, 10.7, 1.7, 3.2, 0.04, WINDOW, 0, 1, 0], ['E', 13.2, 14.4, 1.5, 3.2, 0.04, WINDOW, 0, 1, 0], ['E', 16.6, 18, 0.9, 3.2, 0.04, WINDOW, 0, 1, 0],
  ],
  boxes: [['P', 3.15, 11.3, 3.2, 4, 0, 0.14, 0xcfcac5], ['E', 0.75, 4.4, 3.2, 4, 0, 0.14, 0xcfcac5], ['E', 5, 6, 2.1, 2.8, 0, 0.35, 0xd6d6d0], ['P', 0, 11.51, 25.2, 25.45, 0, 0.35, 0xdcd2c8], ['E', 0, 19.46, 25.21, 25.44, 0, 0.35, 0xdcd2c8]],
  boards: [['P', 3.2, 11.25, 3.24, 3.96, 0.17, 'cleaner', 0.12], ['E', 0.8, 4.35, 3.24, 3.96, 0.17, 'cleanerSmall', 0.12], ['P', 4.1, 6.3, 0.1, 3.05, 0.05, 'blind'], ['E', 4.7, 16.2, 0.2, 1.4, 0.05, 'band'], ['L', 0.3, 7.3, 2.6, 5.9, 0.06, 'mural']],
  pictures: { cleaner: [680, 61, cleaner], cleanerSmall: [355, 72, cleaner], blind: [110, 148, blind], band: [560, 60, band], mural: [460, 217, mural] },
  glows: [['P', 8.8, 1.1, 2.8, 2.4, 2, 0.9], ['E', 2.4, 1.1, 2.8, 2.2, 2, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '19_23': { 21108: old, 21107: brown, 20493: pink }, '19_22': { 10826: arcade } };
