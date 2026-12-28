// Αγορακρίτου with Αλκαμένους by Αττική. Measured on Mapillary 5301337006641889, 946853192892262, 659806648842515 and 1062698427773204 (August 2022), and on 1124400278407874, 284063177274226, 569582674502399, 988639861780958 (April 2022),
// 419683963303414, 739663780392377, 299581918953536 and 151859660689579 (February 2022) for what the leaves hid later. See src/world/portrait.js for what the numbers are.
// The positions of these cameras are off by some metres: widths are fitted to the walls of the map, heights to doors.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-890, -2336];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const glass = (g, x, y, w, h, a = '#5d6b70', b = '#22292d') => { const f = g.createLinearGradient(x, y, x + w * 0.5, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const slats = (g, x, y, w, h, col, dark, step = 7) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 3; k < y + h; k += step) g.fillRect(x, k, w, 2); };

/** The old wooden shutters of the orange house: two leaves, louvres above and below. */
const louvre = (g, w, h) => {
  ground(g, w, h, '#8d8a86');
  for (const x of [0.06, 0.53]) for (const [y, a] of [[0.04, 0.43], [0.51, 0.45]]) slats(g, w * x, h * y, w * 0.41, h * a, '#6b6967', '#3b3a3a', 6);
};
const irondoor = (g, w, h) => {
  ground(g, w, h, '#3a3b3e'), (g.fillStyle = '#121316'), g.fillRect(w * 0.08, h * 0.03, w * 0.84, h * 0.95);
  (g.strokeStyle = '#4b4d50'), (g.lineWidth = 2), g.strokeRect(w * 0.12, h * 0.05, w * 0.37, h * 0.9), g.strokeRect(w * 0.51, h * 0.05, w * 0.37, h * 0.9);
  for (const x of [0.3, 0.7]) for (const y of [0.22, 0.45, 0.68]) g.beginPath(), g.ellipse(w * x, h * y, w * 0.11, h * 0.09, 0, 0, 7), g.stroke();
};
const scrawl = (g, w, h, col, seed, n, thick) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath(); for (let k = 0; k < n; k++) { const x = w * (0.08 + (0.84 * k) / n); g.moveTo(x, h * (0.3 + 0.4 * r())), g.bezierCurveTo(x + w * 0.1 * r(), h * r(), x + w * 0.12, h * r(), x + w * 0.09 * r(), h * (0.3 + 0.4 * r())); } g.stroke(); };
const tag = (g, w, h) => { g.clearRect(0, 0, w, h), ground(g, w, h, '#8e9196'), (g.fillStyle = '#ab6e52'), g.fillRect(0, 0, w, h * 0.62), scrawl(g, w, h, 'rgba(60,45,45,.75)', 5, 8, 2); };

const RUST = 0xab6e52, DADO = 0x8e9196, PORTAL = 0x9a9b9d, TILE = 0x91402f;
const orange = {
  name: 'agorakritou-alkamenous orange', at: AT, seed: 6862, levels: 2, gf: 5.2, fh: 4.6, back: 0, first: 9, paint: RUST, slab: [0.2, TILE],
  ring: [[17.5, -4.2, 1], [4.6, -5.4, 1], [5.5, -17.3, 0], [13, -16.7, 2], [12.8, -14.2, 2], [16.6, -13.9, 2], [16.4, -11.2, 2], [18.2, -11, 0]],
  frames: { S: { wall: 0 }, W: { wall: 1 } },
  storeys: { 0: [[12.96, 'blind']], 1: [[11.93, 'blind']] },
  plain: [['S', 0, null, -0.8, 1.7, 0, DADO], ['S', 0, null, 1.7, 5.2, 0, RUST], ['W', 0, null, -0.8, 1.7, 0, DADO], ['W', 0, null, 1.7, 5.2, 0, RUST]],
  boxes: [
    ['S', 0, 12.95, 5.2, 5.34, 0, 0.06, 0x9e6148], ['W', 0, 11.92, 5.2, 5.34, 0, 0.06, 0x9e6148],
    ['S', -0.7, 12.95, 9.55, 9.8, 0, 0.75, 0xa95c3c], ['W', 0, 12.6, 9.55, 9.8, 0, 0.74, 0xa95c3c], ['S', -0.8, 12.95, 9.82, 10.12, 0, 0.86, TILE], ['W', 0, 12.7, 9.82, 10.12, 0, 0.85, TILE],
    ['S', -1.05, 3.8, 5.45, 5.7, 0, 1.1, 0x9e6148], ['W', 7.1, 12.96, 5.45, 5.7, 0, 1.1, 0x9e6148], ['S', 9.5, 12.9, 5.45, 5.7, 0, 1.1, 0x9e6148], ['W', 0, 2.7, 5.45, 5.7, 0, 1.1, 0x9e6148],
    ['S', 4.1, 4.75, -0.8, 3.9, 0, 0.35, PORTAL], ['S', 6.3, 7, -0.8, 3.9, 0, 0.35, PORTAL], ['S', 8.55, 9.2, -0.8, 3.9, 0, 0.35, PORTAL], ['S', 4.75, 8.55, 3.45, 3.9, 0, 0.33, PORTAL], ['S', 3.95, 9.35, 3.92, 4.08, 0, 0.8, 0xb4b5b6],
    ['S', 4, 9.3, -0.4, 0.3, 0, 1.15, 0xc9c5ba], ['S', 4.1, 9.2, 0.3, 0.6, 0, 0.8, 0xcfcabf], ['S', 4.2, 9.1, 0.6, 0.9, 0, 0.45, 0xd4cfc4],
    ['S', 10.15, 11.65, 2.52, 2.65, 0, 0.12, 0xa55f3e], ['S', 1.75, 3.25, 2.52, 2.65, 0, 0.12, 0xa55f3e], ...[1.6, 5.4, 9.3].map((u) => ['W', u - 0.75, u + 0.75, 2.52, 2.65, 0, 0.12, 0xa55f3e]),
    ['S', 9.75, 10.35, 7.9, 8.4, 0, 0.35, 0xd6d6d0], ['W', 7.6, 8.3, 7.4, 7.9, 0, 0.35, 0xd6d6d0], ['S', 12.7, 12.85, -0.4, 9.5, 0, 0.12, 0x9d5a3d],
  ],
  rails: [['S', -1, 3.75, 5.7, 1, 1.03, 'ornate', 0x33302e], ['W', 7.15, 12.9, 5.7, 1, 1.03, 'ornate', 0x33302e], ['S', 9.55, 12.85, 5.7, 1, 1.03, 'ornate', 0x33302e], ['W', 0.1, 2.65, 5.7, 1, 1.03, 'ornate', 0x33302e]],
  boards: [
    ['S', 4.85, 6.2, 0.9, 3.4, 0.05, 'door'], ['S', 7.1, 8.45, 0.9, 3.4, 0.05, 'door'], ['S', 1.9, 3.1, 2.65, 4.75, 0.05, 'louvre'], ['S', 10.3, 11.5, 2.65, 4.75, 0.05, 'louvre'],
    ['S', 2, 3.05, 5.72, 8.5, 0.05, 'louvre'], ['S', 4.9, 6.1, 6.5, 8.5, 0.05, 'louvre'], ['S', 7.2, 8.4, 6.5, 8.5, 0.05, 'louvre'], ['S', 10.5, 11.55, 5.72, 8.5, 0.05, 'louvre'],
    ...[1.6, 5.4, 9.3].map((u) => ['W', u - 0.6, u + 0.6, 2.65, 4.75, 0.05, 'louvre']), ['W', 0.9, 2, 5.72, 8.4, 0.05, 'louvre'], ['W', 4.7, 6, 6.4, 8.4, 0.05, 'louvre'], ['W', 8.7, 9.8, 5.72, 8.4, 0.05, 'louvre'],
    ['S', 0.3, 1.8, 1.3, 2.3, 0.04, 'tag'], ['S', 0.2, 0.7, 3.3, 3.6, 0.05, 'blue'], ['S', 9.5, 9.72, 3, 3.2, 0.05, 'blue'],
  ],
  pictures: { louvre: [100, 180, louvre], door: [120, 225, irondoor], tag: [165, 110, tag], blue: plate(50, 30, '#2c56a0', [['▬▬▬', 0.35, 'plain', 9, '#e8ecf4'], ['▬▬', 0.7, 'plain', 8, '#e8ecf4']]) },
  street: [['clear', 'S', 4.4, 2.1, 1.5, 'tree'], ['clear', 'S', 12.9, 2.2, 1.5, 'tree'], ['mulberry', 'S', 0.5, 2.1, 0.9], ['mulberry', 'S', 9.7, 2.1, 1]],
};

const flag = { en: (g, x, y, w, h) => { (g.fillStyle = '#23356f'), g.fillRect(x, y, w, h), (g.strokeStyle = '#fff'), (g.lineWidth = h * 0.16), g.beginPath(), g.moveTo(x, y), g.lineTo(x + w, y + h), g.moveTo(x + w, y), g.lineTo(x, y + h), g.stroke(), (g.fillStyle = '#fff'), g.fillRect(x + w * 0.4, y, w * 0.2, h), g.fillRect(x, y + h * 0.35, w, h * 0.3), (g.fillStyle = '#c22a33'), g.fillRect(x + w * 0.44, y, w * 0.12, h), g.fillRect(x, y + h * 0.42, w, h * 0.16); },
  fr: (g, x, y, w, h) => ['#2b3f8f', '#f1f1ee', '#cf3038'].forEach((c, k) => ((g.fillStyle = c), g.fillRect(x + (w * k) / 3, y, w / 3 + 1, h))),
  de: (g, x, y, w, h) => ['#1c1a1a', '#cf2f2b', '#eebf2d'].forEach((c, k) => ((g.fillStyle = c), g.fillRect(x, y + (h * k) / 3, w, h / 3 + 1))) };
const TEAL = '#2697ab', NAVY = '#24469a';
const poster = (g, x, y, w) => { (g.fillStyle = '#e9ecf2'), g.fillRect(x, y, w, w * 1.35), (g.fillStyle = NAVY), g.fillRect(x + 2, y + 2, w - 4, w * 0.75), (g.fillStyle = '#d9b9a4'), g.fillRect(x + w * 0.55, y + w * 0.3, w * 0.3, w * 0.4), (g.fillStyle = '#9aa3b8'); for (let k = 0; k < 3; k++) g.fillRect(x + 5, y + w * (0.88 + 0.14 * k), w - 10, 3); };
const strokes = (g, x, y, w, n, step, col, r) => { (g.fillStyle = col); for (let k = 0; k < n; k++) g.fillRect(x, y + k * step, w * (0.55 + 0.4 * r()), step * 0.4); };
function langs(g, w, h) { // three bays, the door in the last one
  ground(g, w, h, '#eceae4'); const b = w * 0.3, x = [w * 0.01, w * 0.325, w * 0.64], top = h * 0.24;
  [['en', 'ΑΓΓΛΙΚΑ'], ['fr', 'ΓΑΛΛΙΚΑ'], ['de', 'ΓΕΡΜΑΝΙΚΑ']].forEach(([f, t], k) => {
    const a = k === 2 ? w * 0.35 : b; (g.fillStyle = TEAL), g.fillRect(x[k], 0, a, top), flag[f](g, x[k], 0, a * 0.62, top * 0.52), (g.fillStyle = '#3c5560'), g.fillRect(x[k] + a * 0.72, top * 0.1, a * 0.12, top * 0.42), says(g, t, x[k] + a / 2, top * 0.77, a * 0.94, 'plain', top * 0.36, '#fff', 800);
    glass(g, x[k], h * 0.26, a, h * 0.14, '#6d7a7d', '#3a4448'), glass(g, x[k], h * 0.42, a, h * 0.56);
  });
  poster(g, x[1] + b * 0.4, h * 0.55, b * 0.32), (g.fillStyle = '#eceae4'), g.fillRect(w * 0.815, h * 0.24, 6, h), (g.fillStyle = '#14181b'), g.fillRect(w * 0.65, h * 0.43, w * 0.16, h * 0.57), (g.fillStyle = '#d8efee'), g.fillRect(w * 0.86, h * 0.6, w * 0.1, h * 0.2), (g.fillStyle = TEAL), g.fillRect(w * 0.86, h * 0.6, w * 0.1, h * 0.05);
}
function pc(g, w, h) {
  ground(g, w, h, '#eceae4'), (g.fillStyle = '#48b1c4'), g.fillRect(4, 0, w - 8, h * 0.32), (g.fillStyle = '#f3efe6'), g.fillRect(w * 0.12, h * 0.1, w * 0.66, h * 0.18), (g.fillStyle = '#c84a3c'), g.fillRect(w * 0.25, h * 0.14, w * 0.2, h * 0.1), (g.fillStyle = '#5d80b8'), g.fillRect(w * 0.5, h * 0.13, w * 0.18, h * 0.12);
  says(g, 'ΠΛΗΡΟΦΟΡΙΚΗ', w / 2, h * 0.05, w * 0.88, 'plain', h * 0.062, '#c22f37', 800), glass(g, 4, h * 0.34, w - 8, h * 0.64), poster(g, w * 0.32, h * 0.66, w * 0.3);
}
function entry(g, w, h) {
  ground(g, w, h, '#eceae4'); const r = dice(9); (g.fillStyle = '#a9b6b6'), g.fillRect(0, 0, w, h * 0.29);
  says(g, 'ΞΕΝΕΣ ΓΛΩΣΣΕΣ', w / 2, h * 0.055, w * 0.9, 'plain', h * 0.065, '#e9f0f0', 800), strokes(g, w * 0.08, h * 0.11, w * 0.26, 7, h * 0.023, '#a5484c', r), strokes(g, w * 0.68, h * 0.11, w * 0.26, 7, h * 0.023, '#3f5aa0', r);
  (g.fillStyle = '#3a549f'), g.beginPath(), g.moveTo(w * 0.42, h * 0.12), g.lineTo(w * 0.58, h * 0.12), g.lineTo(w * 0.57, h * 0.2), g.lineTo(w * 0.5, h * 0.26), g.lineTo(w * 0.43, h * 0.2), g.fill(), (g.fillStyle = '#e8d9dc'), g.fillRect(w * 0.45, h * 0.14, w * 0.1, h * 0.02), g.fillRect(w * 0.485, h * 0.14, w * 0.03, h * 0.09);
  glass(g, w * 0.02, h * 0.31, w * 0.96, h * 0.15, '#59666a', '#30393d');
  for (const x of [0.02, 0.7]) glass(g, w * x, h * 0.48, w * 0.28, h * 0.12), (g.fillStyle = '#b9bcb8'), g.fillRect(w * x, h * 0.62, w * 0.28, h * 0.24);
  (g.fillStyle = '#dfe2de'), g.fillRect(w * 0.32, h * 0.48, w * 0.36, h * 0.52), (g.fillStyle = '#b9c4c0'), g.fillRect(w * 0.35, h * 0.5, w * 0.3, h * 0.3), poster(g, w * 0.41, h * 0.55, w * 0.17), (g.fillStyle = '#c3cdc6'), g.fillRect(w * 0.35, h * 0.83, w * 0.3, h * 0.15);
}
function bay(g, w, h) {
  ground(g, w, h, '#e4e2dc'); (g.fillStyle = TEAL), g.fillRect(4, 0, w - 8, h * 0.3), says(g, 'Κέντρο επιτυχιών', w / 2, h * 0.05, w * 0.88, 'plain', h * 0.05, '#e2f3f5'), strokes(g, w * 0.1, h * 0.11, w * 0.5, 6, h * 0.029, '#d5eef0', dice(31)), (g.fillStyle = '#d9d2a8'), g.fillRect(w * 0.7, h * 0.12, w * 0.18, h * 0.15);
  glass(g, 4, h * 0.32, w - 8, h * 0.16), glass(g, 4, h * 0.5, w - 8, h * 0.13, '#3c464a', '#20272a'), slats(g, 4, h * 0.65, w - 8, h * 0.33, '#7c8587', '#677073', 5);
}
const vertical = (g, w, h) => { const t = 'ΦΡΟΝΤΙΣΤΗΡΙΑ', s = h / t.length; [...t].forEach((c, k) => { (g.fillStyle = '#6b7178'), g.fillRect(0, k * s, w, s), (g.fillStyle = '#eef2f6'), g.fillRect(3, k * s + 2, w - 6, s - 4), says(g, c, w / 2, (k + 0.54) * s, w * 0.8, 'plain', s * 0.82, '#2c63a8', 800); }); };

const WHITE = 0xe6e4de, IRON = 0x2c2c2e;
const school = {
  name: 'agorakritou-alkamenous school', at: AT, seed: 8591, levels: 6, gf: 4.4, fh: 3, back: 0, first: 1, paint: WHITE, slab: [0.24, 0xdcdad4], flats: { rail: 'ornate', iron: IRON, cloth: false },
  ring: [[-14.6, -19.2, 2], [-9.8, -18.8, 2], [-9.4, -23.5, 0], [-6, -23.2, 1], [-6.5, -17.2, 2], [-3.1, -16.9, 1], [-3.87, -8.7, 1], [-6.5, -6.5, 1], [-15.5, -7.3, 0]],
  frames: { D: { wall: 3 }, R: { wall: 4 }, E: { wall: 5 }, C: { wall: 6 }, S: { wall: 7 }, V: { wall: 7, from: [8.3, 1.55], to: [8.3, 2.35] }, U: { wall: 7, from: [8.5, 2.35], to: [8.5, 1.55] }, X: { wall: 5, from: [7.5, 0.3], to: [7.5, 1.5] }, Y: { wall: 5, from: [7.68, 1.5], to: [7.68, 0.3] } },
  storeys: { 3: [[2.2, 'blind'], [6.02, 'flats']], 5: [[8.24, 'flats']], 6: [[3.43, 'flats']], 7: [[9.04, 'flats']] },
  plain: [['S', 0, null, -0.8, 4.4, 0, WHITE], ['C', 0, null, -0.8, 4.4, 0, WHITE], ['E', 0, null, -0.8, 4.4, 0, WHITE], ['D', 0, null, -0.8, 4.4, 0, WHITE], ['R', 0, null, -0.8, 4.4, 0, WHITE]],
  boxes: [
    ['S', 8.31, 8.49, 4.9, 12.7, 1.5, 2.4, 0x7a8087], ['S', 6.1, 6.75, 2.55, 3.05, 0, 0.35, 0xd6d6d0], ['S', 0.2, 0.85, 3, 3.5, 0, 0.35, 0xd6d6d0],
    ['D', 2.5, 4.1, -0.4, 0.3, 0, 1.6, 0xb5b3ae], ['D', 2.5, 4.1, 0.3, 0.6, 0, 1.2, 0xb9b7b2], ['D', 2.5, 4.1, 0.6, 0.9, 0, 0.8, 0xbdbbb6], ['D', 1.8, 2.3, 2.6, 3.1, 0, 0.3, 0xd6d6d0],
  ],
  panes: [['D', 2.75, 3.85, 0.9, 3.4, 0.05, DOOR]],
  rails: [['D', 4.1, 5.9, 0.2, 1, 1.55, 'bars', IRON]],
  boards: [
    ['S', 1.1, 5.9, 0.3, 4, 0.05, 'langs', 0.12], ['S', 6.9, 8.4, 0.6, 4, 0.05, 'pc', 0.12], ['C', 0.25, 3.2, 0, 4, 0.05, 'entry', 0.12], ['E', 5.9, 7.5, 0.6, 4, 0.05, 'bay', 0.1], ['E', 3.9, 5.5, 0.6, 4, 0.05, 'bay', 0.1],
    ['C', -0.1, 3.5, 4.55, 5.7, 1.64, 'banner', 0.2], ['C', 0.1, 3.4, 7.55, 8.55, 1.64, 'red', 0.2],
    ['V', 0, 0.8, 5, 12.6, 0.02, 'vertical', 0.3], ['U', 0, 0.8, 5, 12.6, 0.02, 'vertical', 0.3],
  ],
  pictures: {
    langs: [528, 407, langs], pc: [165, 374, pc], entry: [325, 440, entry], bay: [150, 320, bay], vertical: [64, 608, vertical],
    banner: plate(396, 126, NAVY, [['ΚΕΝΤΡΑ ΞΕΝΩΝ ΓΛΩΣΣΩΝ', 0.3, 'plain', 31, '#fff'], ['ΑΓΓΛΙΚΑ - ΓΑΛΛΙΚΑ - ΓΕΡΜΑΝΙΚΑ', 0.7, 'plain', 21, '#fff']]), red: plate(330, 100, '#c1212f', [['νέο φροντιστήριο', 0.52, 'plain', 38, '#fff']]),
  },
  street: [['clear', 'S', 8.2, 1.8, 2, 'tree'], ['clear', 'S', -0.5, 1.8, 1.6, 'tree'], ['mulberry', 'S', -0.3, 2.1, 0.8], ['bollard', 'C', 0.6, 2.2], ['bollard', 'C', 2.8, 2.2], ['bollard', 'E', 6.6, 1.9]],
};

const cazan = (marks) => (g, w, h) => { ground(g, w, h, '#dcdad3'), (g.letterSpacing = `${h * 0.09}px`), says(g, 'cazanovas', w * 0.5, h * 0.44, w * (marks ? 0.8 : 0.95), 'round', h * 0.98, '#25262a', 800), (g.strokeStyle = '#25262a'), (g.lineWidth = h * 0.07), g.strokeText('cazanovas', w * 0.5, h * 0.44, w * (marks ? 0.8 : 0.95)), (g.letterSpacing = '0px'); if (marks) for (const x of [0.045, 0.955]) (g.fillStyle = '#25262a'), g.fillRect(w * x - 9, h * 0.12, 18, h * 0.5), g.fillRect(w * x - 13, h * 0.72, 26, h * 0.14); };
const scribble = (g, w, h) => { ground(g, w, h, '#cfccc4'), scrawl(g, w, h, '#33343a', 21, 13, 3); };
const blinds = (g, w, h) => slats(g, 0, 0, w, h, '#4c4540', '#2e2a28', 6);
const CREAM = 0xcbc2af, FRAME = 0xdedbd2;
const hole = (f, u, y = 3.05) => [[f, u - 0.85, u + 0.85, y - 0.13, y, 0, 0.12, FRAME], [f, u - 0.85, u + 0.85, y + 1.5, y + 1.63, 0, 0.09, FRAME], [f, u - 0.85, u - 0.7, y, y + 1.5, 0, 0.08, FRAME], [f, u + 0.7, u + 0.85, y, y + 1.5, 0, 0.08, FRAME]];
const casanova = {
  name: 'agorakritou-alkamenous cream', at: AT, seed: 22575, levels: 6, gf: 5, fh: 3.05, back: 1, first: 1, paint: CREAM, slab: [0.26, 0xc9c4b8], flats: { rail: 'ornate', iron: 0xcfcac4, cloth: 0xaeb0ac, stripes: false },
  ring: [[-19.2, 3.9, 1], [-5, 5.5, 1], [-6.6, 16.9, 0], [-20.7, 15.2, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[7.1, 'flats'], [14.29, 'flats']], 1: [[4.2, 'flats'], [6.9, 'blind'], [11.51, 'flats']] },
  plain: [['N', 0, null, -0.8, 5, 0, CREAM], ['E', 0, null, -0.8, 5, 0, CREAM]],
  panes: [['N', 0.9, 5, 0.3, 1.95, 0.05, SHOP, SMALL, 3], ['N', 5.5, 8, 0.2, 1.95, 0.05, SHOP, SMALL, 2], ['E', 6.6, 10.7, 0.3, 1.95, 0.05, SHOP, SMALL, 3], ['E', 2, 6, 0.3, 1.95, 0.05, SHOP, SMALL, 3], ['N', 9, 11.3, 0.1, 4, 0.05, DOOR], ...[1, 2, 3, 4].map((k) => ['E', 5, 6.2, 2.9 + 3.05 * k, 4.4 + 3.05 * k, 0.04, WINDOW, 0, 1, k])],
  boxes: [
    ...[2.7, 6.8, 13.4].flatMap((u) => hole('N', u)), ...[3.1, 6, 9.6].flatMap((u) => hole('E', u)),
    ['N', 8.4, 8.95, -0.8, 4.65, 0, 0.16, 0x8c8d8c], ['N', 11.35, 11.9, -0.8, 4.65, 0, 0.16, 0x8c8d8c], ['N', 8.95, 11.35, 4.1, 4.65, 0, 0.16, 0x8c8d8c],
    ['N', 0, 0.7, -0.8, 2, 0, 0.1, 0xa9a7a2], ['E', 10.9, 11.5, -0.8, 2, 0, 0.1, 0xa9a7a2], ['E', 1.6, 5.75, 2.02, 2.65, 0, 0.1, 0xd4d1c9],
  ],
  rails: [['N', 0.9, 5, 0.2, 1.45, 0.16, 'bars', 0xe4e3de], ['E', 6.6, 10.7, 0.2, 1.45, 0.16, 'bars', 0xe4e3de], ['E', 2, 6, 0.2, 1.45, 0.16, 'bars', 0xe4e3de]],
  cloths: [['N', 5, 14, 7.88, 1.9, 1.1, 0xb4b6b3], ['N', 8.6, 14, 10.93, 1.7, 0.9, 0xb0b1ad]],
  boards: [['N', 0.75, 5.1, 2.02, 2.7, 0.08, 'cazan'], ['N', 5.15, 8.2, 2.02, 2.7, 0.08, 'scribble'], ['E', 5.8, 11.3, 2.02, 2.7, 0.08, 'cazan2'], ['N', 0.75, 1.35, 3.6, 4.05, 0.05, 'name'],
    ...[2.7, 6.8, 13.4].map((u) => ['N', u - 0.7, u + 0.7, 3.05, 4.55, 0.04, 'blinds']), ...[3.1, 6, 9.6].map((u) => ['E', u - 0.7, u + 0.7, 3.05, 4.55, 0.04, 'blinds'])],
  pictures: { cazan: [522, 82, cazan(false)], cazan2: [605, 75, cazan(true)], scribble: [244, 54, scribble], blinds: [110, 118, blinds], name: plate(60, 45, '#2c56a0', [['ΑΓΟΡΑΚΡΙΤΟΥ', 0.35, 'plain', 9, '#eef'], ['▬▬▬▬', 0.72, 'plain', 8, '#cdd6ea']]) },
  street: [['clear', 'N', 3.7, 2.8, 1.6, 'tree'], ['clear', 'N', 12.2, 2.8, 1.6, 'tree'], ['mulberry', 'N', 2.8, 2.7, 0.95], ['mulberry', 'N', 7.7, 2.7, 0.9], ['mulberry', 'N', 13.7, 2.7, 0.95]],
};

/** A shutter somebody has painted over: big soft letters nobody can read. */
const sprayed = (back, fill, edge, seed, n) => (g, w, h) => {
  slats(g, 0, 0, w, h, '#77797a', '#55585a', 6); const r = dice(seed); (g.globalAlpha = 0.85); if (back) (g.fillStyle = back), g.fillRect(0, h * 0.18, w, h * 0.74);
  g.lineJoin = 'round';
  for (let k = 0; k < n; k++) { const x = w * (0.06 + (0.88 * k) / n), a = (w * 0.86) / n, y = h * (0.28 + 0.06 * r()), b = h * (0.5 + 0.08 * r()); const q = () => a * 0.22 * (r() - 0.5), P = [[x - a * 0.1 + q(), y + q()], [x + a * 0.6 + q(), y - a * 0.1 + q()], [x + a * 1.1 + q(), y + b * 0.3 + q()], [x + a * 0.75 + q(), y + b * 0.5], [x + a * 1.15 + q(), y + b + q()], [x + a * 0.1 + q(), y + b * 1.05 + q()], [x + a * 0.2 + q(), y + b * 0.55]]; g.beginPath(), P.forEach((c) => g.lineTo(...c)), g.closePath(), (g.fillStyle = fill[k % fill.length]), g.fill(), (g.strokeStyle = edge), (g.lineWidth = 5), g.stroke(), g.beginPath(), g.moveTo(x + a * 0.3, y + b * (0.3 + 0.3 * r())), g.quadraticCurveTo(x + a * 0.6, y + b * r(), x + a * 0.7, y + b * 0.6), (g.lineWidth = 4), g.stroke(); }
  scrawl(g, w, h, 'rgba(225,215,170,.6)', seed + 1, 9, 4), scrawl(g, w, h, edge, seed + 2, 7, 3);
  g.globalAlpha = 1; (g.fillStyle = 'rgba(40,42,44,.35)'); for (let y = 3; y < h; y += 6) g.fillRect(0, y, w, 1.5);
};
function greens(g, w, h) {
  ground(g, w, h, '#1d1f20'); const r = dice(12); (g.fillStyle = '#3f3a34'), g.fillRect(w * 0.04, h * 0.1, w * 0.4, h * 0.6);
  for (let row = 0; row < 3; row++) for (let k = 0; k < 11; k++) (g.fillStyle = ['#b8452f', '#5e8a3c', '#cf8a2e', '#8fa84a', '#7a3f56'][Math.floor(r() * 5)]), g.fillRect(w * (0.02 + 0.088 * k), h * (0.62 + 0.11 * row), w * 0.08, h * 0.09);
  (g.fillStyle = '#e9a52c'), g.fillRect(w * 0.55, h * 0.04, w * 0.28, h * 0.13), (g.fillStyle = '#7c2b22'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.58 + 0.038 * k), h * 0.075, w * 0.025, h * 0.055);
  (g.fillStyle = '#c33a34'), g.fillRect(w * 0.24, h * 0.14, w * 0.12, h * 0.05), (g.fillStyle = '#d8dcdc'), g.fillRect(w * 0.24, h * 0.21, w * 0.1, h * 0.1), g.fillRect(w * 0.72, h * 0.24, w * 0.12, h * 0.16);
}
const teal = (g, w, h) => slats(g, 0, 0, w, h, '#2f9a7c', '#237a62', 6);
const small = (g, w, h) => { ground(g, w, h, '#c9c6be'), slats(g, 0, 0, w, h * 0.68, '#85878a', '#63666a', 6), scrawl(g, w, h * 0.7, '#26272b', 8, 7, 3), (g.fillStyle = '#8f8c84'), g.fillRect(w * 0.48, h * 0.7, 3, h * 0.3); };

const PINK = 0xd9ad9a, BEAM = 0xcfcabb, SLATE = 0x6c6d6b, SEA = 0x23806c;
const pink = {
  name: 'agorakritou-alkamenous pink', at: AT, seed: 21777, levels: 6, gf: 5, fh: 3.05, back: 0, first: 1, paint: PINK, slab: [0.28, 0xcac7bf], flats: { rail: 'bars', iron: 0xd6d6d0, cloth: SEA, stripes: false },
  ring: [[18.7, 8.2, 0], [17.9, 19.7, 2], [13.2, 19.1, 2], [12.5, 23.9, 0], [1.2, 22.4, 1], [3.3, 6.4, 1]],
  frames: { W: { wall: 4 }, N: { wall: 5 } },
  storeys: { 4: [[8, 'flats'], [16.14, 'flats']], 5: [[7.7, 'flats'], [15.5, 'flats']] },
  plain: [['N', 0, null, -0.8, 5, 0, SLATE], ['W', 0, null, -0.8, 5, 0, SLATE]],
  panes: [['W', 9.6, 11.6, 0.4, 3.2, 0.05, DOOR], ['W', 12.6, 15.5, 1, 3.1, 0.05, SHOP, OFFICE, 2]],
  boxes: [
    ['N', 3.3, 14.7, 4.05, 4.85, 0, 0.04, 0x34312e], ['W', 0.6, 5.2, 4.05, 4.85, 0, 0.04, 0x34312e], ['W', 5.6, 7, 4.1, 4.8, 0, 0.05, 0x9a8a68], ['W', 12.6, 15.6, 4.1, 4.8, 0, 0.04, 0x34312e],
    ['N', 0, 2.95, 3.6, 4.35, 0, 0.3, 0xaaa79f], ['N', 2.95, 15.5, 3.62, 4.05, 0, 0.3, BEAM], ['W', 0, 16.1, 3.62, 4.05, 0, 0.29, BEAM], ['N', 3.2, 14.6, 3.1, 3.55, 0, 0.2, 0x8e9090], ['W', 0.6, 7.1, 3.1, 3.55, 0, 0.2, 0x8e9090],
    ['N', 1.5, 2.3, 3.75, 4.3, 0.3, 0.6, 0xd2d2cc], ['N', 14.75, 15.45, -0.8, 3.6, 0, 0.12, 0xa8a69f], ['N', 10.4, 11, -0.8, 3.6, 0, 0.12, 0x9b9a94], ['N', 2.9, 3.3, -0.8, 3.6, 0, 0.12, 0xb0aea7],
    ['W', 7.2, 12, 4.05, 5, 0, 0.08, 0xc2bbaa], ['W', 7.2, 12.2, 3.36, 3.56, 0, 0.9, 0xd2cfc6], ['W', 9.1, 9.5, -0.8, 3.36, 0, 0.3, 0x6b2f1e], ['W', 11.65, 12.3, -0.8, 3.36, 0, 0.3, 0x7d3d20], ['W', 9.3, 12, -0.4, 0.2, 0, 0.9, 0xc6c3bb], ['W', 9.5, 11.65, 0.2, 0.4, 0, 0.5, 0xcbc8c0],
    ['W', 12.6, 15.6, -0.8, 0.95, 0, 0.1, 0xd6d3cb],
  ],
  rails: [['W', 12.5, 15.6, 1, 1.5, 0.25, 'bars', 0xe2e2de], ['W', 7.4, 9, 0.2, 2.6, 0.12, 'bars', 0xcfcabf]],
  cloths: [['N', 5.3, 10, 7.85, 2, 1.7, SEA], ['N', 10.2, 15.2, 7.85, 2, 1.7, 0x277d6c], ['W', 0.6, 7.6, 7.85, 2, 1.6, SEA], ['W', 8.3, 15.4, 7.85, 2, 1.3, 0x2a8873], ['N', 0.4, 4, 17, 1.8, 0.9, SEA]],
  boards: [['N', 0.25, 2.8, 0, 3.55, 0.05, 'teal'], ['N', 3.4, 6.9, 0, 3.1, 0.05, 'greens', 0.25], ['N', 7, 10.3, 0, 3.1, 0.05, 'wild'], ['N', 11.1, 14.6, 0, 3.1, 0.05, 'dark'], ['W', 0.6, 5, 0, 3.1, 0.05, 'blue'], ['W', 5.6, 7.1, 0, 3.1, 0.05, 'small'], ['W', 7.4, 9, 0, 3.3, 0.05, 'gate']],
  pictures: {
    teal: [140, 195, teal], greens: [315, 279, greens], wild: [264, 248, sprayed('#a8436c', ['#6d9a4a', '#8bab58', '#a9a052'], '#3c5a34', 3, 5)], dark: [280, 248, sprayed('#5a2b34', ['#4b4f63', '#83404a', '#64688a'], '#17181c', 15, 7)], blue: [352, 248, sprayed(null, ['#2f8fb4'], '#d5dfe2', 7, 4)],
    small: [135, 279, small], gate: [120, 248, (g, w, h) => { ground(g, w, h, '#5e2a1c'), (g.fillStyle = '#4d5150'), g.fillRect(5, h * 0.25, w - 10, h * 0.74), (g.fillStyle = '#cfcabf'), g.fillRect(w / 2 - 3, h * 0.25, 6, h * 0.75); }],
  },
  street: [['clear', 'N', 2.6, 2.7, 1.8, 'tree'], ['clear', 'N', 11.1, 2.7, 1.8, 'tree'], ['mulberry', 'N', 11.9, 2.5, 0.95]],
  glows: [['N', 5.1, 1.2, 2.6, 2, 1.9, 1.2]],
};

const sandwich = (g, w, h) => { ground(g, w, h, '#6d1f24'); (g.strokeStyle = '#d2a45a'), (g.lineWidth = 3), g.beginPath(), g.arc(w / 2, h * 1.5, h * 1.05, Math.PI * 1.25, Math.PI * 1.75), g.stroke(), scrawl(g, w, h, '#d8b070', 40, 7, 2); };
const GREY = 0xb9b0a6;
const west = {
  name: 'agorakritou-alkamenous west', at: AT, seed: 8592, levels: 6, gf: 4.2, fh: 3, back: 0, first: 1, paint: 0xcfc9be, slab: [0.24, 0xcfccc4], flats: { rail: 'bars', iron: 0xd2d2cc, cloth: 0x2a6f9e, stripes: false },
  ring: [[-30.5, -20.9, 0], [-34, -21.2, 0], [-33.3, -29.5, 2], [-23.5, -28.7, 2], [-23.9, -24, 2], [-14.2, -23.2, 0], [-15.5, -7.3, 1], [-31.6, -8.8, 0]],
  frames: { S: { wall: 6 } },
  storeys: { 6: [[6.5, 'flats', { rail: 'wall', cloth: 0xc9c6bd }], [11.4, 'flats'], [16.17, 'flats']] },
  plain: [['S', 0, 6.5, -0.8, 4.2, 0, 0xc3beb4], ['S', 6.5, null, -0.8, 4.2, 0, GREY]],
  panes: [['S', 0.6, 3.6, 0.2, 3, 0.05, BIG, SMALL, 2], ['S', 4.2, 6, 0, 3, 0.05, DOOR], ['S', 7.1, 8.3, 1.7, 3.6, 0.05, WINDOW, 0, 1, 0], ['S', 8.9, 10.1, 1.7, 3.6, 0.05, WINDOW, 0, 1, 0], ['S', 7, 10.2, 0, 1.2, 0.05, SHOP, SMALL, 3], ['S', 10.5, 12.1, 0, 3.5, 0.05, DOOR], ['S', 12.5, 14.2, 0, 2.7, 0.05, SHOP, CAFE], ['S', 14.6, 15.9, 0.4, 2.8, 0.05, SHOP, SMALL]],
  boxes: [['S', 6.9, 10.3, 1.25, 1.45, 0, 0.6, 0xc9a77a], ['S', 12.2, 12.45, -0.8, 4.1, 0, 0.12, 0x1e6f63], ['S', 14.25, 14.55, -0.8, 4.1, 0, 0.12, 0x1e6f63], ['S', 15.92, 16.15, -0.8, 4.1, 0, 0.12, 0x1e6f63], ['S', 14.55, 15.92, 2.85, 3.6, 0, 0.1, 0x8f9391], ['S', 8.3, 8.9, 3.5, 3.95, 0, 0.35, 0xd6d6d0]],
  rails: [['S', 6.95, 10.25, 1.45, 0.8, 0.57, 'bars', 0xd6d6d0]],
  cloths: [['S', 6.8, 9, 7.05, 1.9, 1.4, 0x2a6f9e], ['S', 9.1, 11.3, 7.05, 1.9, 1.4, 0x2d74a4], ['S', 11.8, 16, 7.05, 1.5, 0.4, 0x27405f], ['S', 6.8, 11.2, 19.05, 1.8, 1, 0x1f7f8d]],
  boards: [['S', 12.5, 14.2, 2.8, 3.9, 0.08, 'sandwich', 0.3], ['S', 8.9, 9.7, 1.6, 2.1, 0.62, 'notice'], ['S', 10.35, 11.1, 2.3, 3.1, 0.4, 'notice']],
  pictures: { sandwich: [187, 121, sandwich], notice: [80, 54, (g, w, h) => { ground(g, w, h, '#e08a2c'), (g.fillStyle = '#2f4fa0'), g.fillRect(0, 0, w, h * 0.4), strokes(g, 8, h * 0.5, w - 16, 3, h * 0.15, '#7a3d14', dice(6)); }] },
  street: [['mulberry', 'S', 9.4, 2.1, 0.85]],
  glows: [['S', 13.3, 1.2, 2.6, 1.8, 1.9, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_17': { 6862: orange, 8591: school, 22575: casanova, 21777: pink, 8592: west } };
