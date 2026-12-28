// Πατησίων with Μηθύμνης. Measured on Mapillary 662957945008334, 405021968113675, 329024775996160, 338445571607005, 683454069574259 and 796431528160542 (April 2022),
// and on 110789238314490, 2257080444455629 and 188079820246285 (July 2022) for what cars hid earlier. See src/world/portrait.js for what the numbers are.
// The upper floors stand over an arcade on the avenue; the shops are on the inner line, which is why the ground floors have frames of their own.
// Two shops carry their owners' names in the street: here only the trade is written.
import { BAKERY, BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-86, -2940];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const glass = (g, x, y, w, h, a = '#3d4847', b = '#15191b') => { const f = g.createLinearGradient(x, y, x + w * 0.5, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const oval = (g, col, x, y, a, b) => ((g.fillStyle = col), g.beginPath(), g.ellipse(x, y, a, b, 0, 0, 7), g.fill());
const slats = (col, dark, step = 7) => (g, w, h) => { ground(g, w, h, col); for (let y = 3; y < h; y += step) box(g, dark, 0, y, w, 2.5); };
const cross = (g, col, x, y, r) => (box(g, col, x - r * 0.33, y - r, r * 0.66, r * 2), box(g, col, x - r, y - r * 0.33, r * 2, r * 0.66));
const goods = (g, seed, n, cols, x, y, w, h, a, b) => { const r = dice(seed); for (let k = 0; k < n; k++) box(g, cols[k % cols.length], x + r() * (w - a), y + Math.floor(r() * 4) * (h / 4) + h / 4 - b, a, b); };

const ORANGE = '#e08a1c';
function nightWindow(g, w, h) {
  ground(g, w, h, ORANGE); const b = w / 3;
  for (let k = 0; k < 3; k++) glass(g, k * b + 6, 8, b - 12, h * 0.24, '#4a4c48', '#1c1f20'), glass(g, k * b + 6, h * 0.31, b - 12, h * 0.65);
  box(g, '#e9e7df', b * 1.25, h * 0.36, b * 0.5, h * 0.14);
}
function nightDoor(g, w, h) {
  ground(g, w, h, ORANGE); for (const x of [0, 0.5]) glass(g, w * x + 7, 8, w / 2 - 12, h * 0.2), glass(g, w * x + 7, h * 0.26, w / 2 - 12, h * 0.7);
  box(g, '#e9e7df', w * 0.14, h * 0.4, w * 0.22, h * 0.1), box(g, ORANGE, w * 0.4, h * 0.6, w * 0.2, 6);
}
function psilika(g, w, h) {
  ground(g, w, h, '#2f4f9c'), box(g, '#eceff2', w * 0.2, h * 0.08, w * 0.66, h * 0.44), says(g, 'Lycachat', w * 0.56, h * 0.3, w * 0.42, 'plain', h * 0.24, '#2c57a8'), oval(g, '#2c57a8', w * 0.28, h * 0.3, h * 0.11, h * 0.11), oval(g, '#eceff2', w * 0.28, h * 0.29, h * 0.06, h * 0.06);
  oval(g, '#c5342f', w * 0.09, h * 0.27, h * 0.13, h * 0.13), says(g, 'ΨΙΛΙΚΑ - ΑΝΑΨΥΚΤΙΚΑ', w * 0.65, h * 0.68, w * 0.64, 'plain', h * 0.16, '#f2f4f7'), says(g, 'ΤΣΙΓΑΡΑ - ΠΟΤΑ', w * 0.65, h * 0.87, w * 0.6, 'plain', h * 0.16, '#f2f4f7');
}
function corner(g, w, h) {
  ground(g, w, h, '#8e867c'), glass(g, w * 0.27, h * 0.12, w * 0.68, h * 0.86, '#3a2f29', '#14110f'), box(g, '#b5322c', w * 0.27, 0, w * 0.68, h * 0.13);
  goods(g, 7, 60, ['#c04a37', '#d2a63c', '#4f7a58', '#cfcabd', '#3f62a0'], w * 0.3, h * 0.16, w * 0.62, h * 0.8, 14, 17);
  goods(g, 9, 14, ['#ece9df', '#c7483a', '#3d5ea3'], w * 0.02, 0, w * 0.22, h * 0.9, 22, 26), box(g, '#17130f', w * 0.52, h * 0.3, w * 0.2, h * 0.68);
}
function voda(g, w, h) {
  ground(g, w, h, '#38322e'); const b = w * 0.5; glass(g, 6, h * 0.12, b - 12, h * 0.86, '#3b3432', '#191616'), box(g, '#8d1620', 0, h * 0.17, b, h * 0.17);
  oval(g, '#f3eeee', b * 0.17, h * 0.255, h * 0.045, h * 0.045), oval(g, '#8d1620', b * 0.18, h * 0.262, h * 0.022, h * 0.022), says(g, 'vodafone', b * 0.62, h * 0.255, b * 0.66, 'plain', h * 0.085, '#f3eeee');
  box(g, '#cfc7b8', b, 0, w - b, h), box(g, '#7c1822', b + 4, h * 0.1, w * 0.28, h * 0.22), glass(g, b + 6, h * 0.34, w * 0.27, h * 0.64), box(g, '#b2242c', b + 6, h * 0.34, 5, h * 0.64), box(g, '#b2242c', b + w * 0.27, h * 0.34, 5, h * 0.64);
}
function chemist(g, w, h) {
  ground(g, w, h, '#d9d9cf'); for (const [x, a] of [[0.04, 0.3], [0.56, 0.4]]) glass(g, w * x, h * 0.36, w * a, h * 0.62, '#77827d', '#39403e'), goods(g, 5 + a * 10, 40, ['#e4e4dc', '#9fb9a9', '#c7a35b', '#b9595a'], w * x + 5, h * 0.42, w * a - 10, h * 0.5, 9, 13);
  box(g, '#c23a34', w * 0.03, h * 0.35, 5, h * 0.63), box(g, '#c23a34', w * 0.34, h * 0.35, 5, h * 0.63);
  cross(g, '#16a04a', w * 0.45, h * 0.32, h * 0.2), says(g, 'Φαρμακείο', w * 0.77, h * 0.24, w * 0.42, 'plain', h * 0.115, '#16a04a');
}
function wash(g, w, h) {
  ground(g, w, h, ORANGE); for (const x of [0.02, 0.52]) { glass(g, w * x, h * 0.02, w * 0.46, h * 0.22, '#3c3b3a', '#1d1c1c'); for (let k = 0; k < 4; k++) oval(g, '#77736d', w * (x + 0.07 + k * 0.11), h * 0.13, h * 0.05, h * 0.05), oval(g, '#26272a', w * (x + 0.07 + k * 0.11), h * 0.13, h * 0.034, h * 0.034); }
  says(g, 'easywash', w * 0.5, h * 0.32, w * 0.4, 'plain', h * 0.115, '#1c4b86', 800);
  for (const [x, a] of [[0.03, 0.2], [0.27, 0.17], [0.52, 0.45]]) glass(g, w * x, h * 0.41, w * a, h * 0.57, '#a59d86', '#4b4a45'); for (let k = 0; k < 4; k++) oval(g, '#c9cbc9', w * (0.58 + 0.11 * k), h * 0.79, h * 0.062, h * 0.062), oval(g, '#1e2022', w * (0.58 + 0.11 * k), h * 0.79, h * 0.043, h * 0.043);
  box(g, '#d2322a', w * 0.6, h * 0.46, w * 0.14, h * 0.05);
}
const lozenge = (g, w, h) => { ground(g, w, h, '#1c8a4c'), cross(g, '#8dffb4', w / 2, h / 2, h * 0.36), cross(g, '#0f4a2a', w / 2, h / 2, h * 0.2); };
const strokes = (back, col) => (g, w, h) => { ground(g, w, h, back); const r = dice(11); for (const y of [0.2, 0.6]) for (let x = 0.08; x < 0.88; x += 0.07) box(g, col, w * x, h * y + r() * 4, w * 0.05, h * 0.2); };
const kerastase = plate(240, 80, '#e6e2dc', [['ΠΩΛΟΥΝΤΑΙ ΟΛΑ ΤΑ ΠΡΟΪΟΝΤΑ', 0.3, 'plain', 14, '#6b625c'], ['K  KERASTASE', 0.68, 'slab', 28, '#a2503f']]);

const TAUPE = 0xa4958a, WINE = 0x67352f, AMBER = 0xe08a1c, PIER = 0xb9afa2;
const six = [0, 1, 2, 3, 4, 5], up = (gf, fh) => (front, u0, u1) => six.map((k) => [front, u0, u1, gf + fh * k, gf + fh * (k + 1) - 0.03, 0.04, WINDOW, 0, 1, k + 1]);
const upA = up(4.5, 2.8);
const night = {
  name: 'patision-mithymnis night', at: AT, seed: 14338, levels: 7, gf: 4.5, fh: 2.8, back: 0, first: 1, sun: false, paint: TAUPE, slab: [0.2, 0xbdb3a6], worn: 0.4, flats: { rail: 'bars', iron: 0x6d6862, cloth: 0x2f5548 },
  ring: [[-35.2, -3, 1], [-12.3, 0.8, 1], [-12.9, 3.6, 1], [-8.2, 4.5, 1], [-11.7, 23.2, 0], [-17.3, 22.2, 2], [-28.4, 19.9, 2], [-27.6, 15.4, 2], [-38, 13.4, 0], [-36.5, 4.4, 0]],
  frames: { N: { wall: 0 }, C: { wall: 1 }, M: { wall: 2 }, P: { wall: 3 }, A: { wall: 3, from: [0, -4.78], to: [19.03, -4.78] }, end: { wall: 3, from: [0, 0], to: [0, -4.78] } },
  storeys: { 0: [[1, 'blind'], [9.4, 'flats', { deep: 1.1 }], [12.6, 'blind'], [22.4, 'flats', { deep: 1.1 }], [23.21, 'blind']], 1: [[2.86, 'blind']], 2: [[4.79, 'blind']], 3: [[0.3, 'blind'], [7.4, 'flats', { deep: 1.2 }], [11, 'blind'], [18.2, 'flats', { deep: 1.2 }], [19.03, 'blind']] },
  plain: [['N', 0, 5.9, -0.8, 4.5, 0, WINE], ['N', 5.9, null, -0.8, 4.5, 0, 0xa69c90, 0.45], ['C', 0, null, -0.8, 4.5, 0, WINE], ['A', 0, 15.5, -0.8, 4.5, 0, 0xc9c1b3], ['A', 15.5, null, -0.8, 4.5, 0, WINE], ['end', 0, null, -0.8, 4.5, 0, PIER]],
  panes: [...upA('M', 1.5, 3.5), ...upA('P', 8.1, 10.4), ...upA('N', 9.8, 12.2), ['N', 10.3, 11.9, 0, 2.5, 0.05, DOOR], ['N', 13, 15.8, 0.1, 2.8, 0.05, BIG, SMALL], ['N', 20, 22.4, 0.1, 2.8, 0.05, BIG, SMALL]],
  boxes: [
    ['N', 0, 5.9, 2.45, 3.2, 0, 0.16, AMBER], ['C', 0, 2.86, 2.45, 3.2, 0, 0.16, AMBER], ['A', 15.5, 19.03, 2.45, 3.2, 0, 0.16, AMBER], ['N', 9.75, 10.2, -0.8, 4.4, 0, 0.12, PIER], ['N', 12, 12.45, -0.8, 4.4, 0, 0.12, PIER],
    ...[0, 3.66, 7.3, 11, 14.65, 18.38].map((u) => ['P', u, u + 0.62, -0.8, 4.5, -0.62, 0, PIER]), ['P', 0, 19.03, 4.15, 4.5, -0.3, 0, 0xaaa094], ['M', 0.65, 4.78, 4.16, 4.5, -0.25, 0, 0xaaa094],
    ['P', 7.4, 11, 4.32, 4.52, 0, 1.2, 0xbdb3a6], ['N', 6.6, 7.4, 2.75, 3.3, 0.12, 0.45, 0xcfcfc9],
    ['P', 0, 19.03, 21.3, 21.55, 0, 0.8, 0xbdb3a6], ['M', 0, 4.78, 21.31, 21.54, 0, 0.5, 0xbdb3a6], ['C', 0, 2.86, 21.31, 21.54, 0, 0.4, 0xbdb3a6], ['N', 0, 23.2, 21.3, 21.55, 0, 0.7, 0xbdb3a6],
  ],
  floors: [['P', [[0, 0], [19.03, 0], [19.03, -4.8], [0, -4.8]], 4.48, false, 0x9b9084]],
  rails: [['P', 7.4, 11, 4.52, 0.95, 1.16, 'bars', 0x6d6862]],
  boards: [['N', 0.45, 3.35, 0.1, 2.4, 0.06, 'window', 0.12], ['N', 3.9, 5.2, 1, 2.35, 0.06, 'window', 0.12], ['C', 0.55, 2.35, 0, 2.42, 0.06, 'door', 0.15], ['A', 15.9, 18.7, 0.1, 2.4, 0.06, 'window', 0.12],
    ['N', 4.1, 5.6, 2.47, 3.18, 0.19, 'dn', 0.3], ['C', 0.75, 2.25, 2.47, 3.18, 0.19, 'dn', 0.3], ['N', 0.3, 1.8, 2.47, 3.18, 0.19, 'dn', 0.3],
    ['N', 5.92, 9.65, 2.75, 4.3, 0.12, 'psilika', 0.25], ['N', 5.95, 9.65, 0, 2.7, 0.06, 'corner', 0.25], ['N', 13, 16.6, 3, 4.1, 0.12, 'yellow', 0.1], ['N', 16.6, 19.6, 0, 2.9, 0.06, 'roll'],
    ['A', 0.02, 4.2, 0, 4.3, 0.06, 'voda', 0.3], ['A', 4.2, 9.7, 0, 4.3, 0.06, 'chemist', 0.45], ['A', 9.7, 15.5, 0, 4.3, 0.06, 'wash', 0.35],
    ['P', 4.4, 7.2, 3.6, 4.12, -0.1, 'farm', 0.7], ['P', 7.25, 8.15, 3.35, 4.1, 0.12, 'lozenge', 0.9], ['P', 14.8, 17.2, 4.7, 5.5, 1.3, 'kerastase']],
  pictures: { window: [230, 180, nightWindow], door: [180, 240, nightDoor], dn: plate(150, 70, ORANGE, [['DAY &', 0.3, 'plain', 32, '#5a2a22'], ['NIGHT', 0.74, 'plain', 32, '#5a2a22']]), psilika: [373, 155, psilika], corner: [296, 216, corner], yellow: [240, 74, strokes('#d8c23a', '#6d7f3a')], roll: [120, 116, slats('#6f6a62', '#4c4843')],
    voda: [294, 301, voda], chemist: [385, 301, chemist], wash: [406, 301, wash], farm: plate(280, 52, '#cfcfc4', [['ΦΑΡΜΑΚΕΙΟ', 0.54, 'plain', 44, '#138a40']]), lozenge: [90, 75, lozenge], kerastase },
  glows: [['A', 7, 1.4, 3.4, 2.4, 2.8, 1.8], ['A', 12.6, 1.4, 3.4, 2.4, 2.2, 1.2], ['C', 1.4, 1.2, 2.8, 2, 1.8, 1.1], ['N', 7.8, 1.2, 2.8, 2, 1.9, 1.5]],
  street: [
    ['clear', 'N', -1.6, 7.3, 2, 'tree'], ['clear', 'N', 6, 6.9, 2, 'tree'], ['clear', 'N', 21, 7.3, 2, 'tree'], ['clear', 'M', 3.4, 10.2, 2, 'tree'],
    ['kiosk', 'N', 1.5, 10.5, 3.8], ['mulberry', 'N', 10, 12, 1.1], ['mulberry', 'N', 17, 11, 1.1], ['mulberry', 'N', 24, 12, 1], ['mulberry', 'N', 4, 17, 1.1], ['mulberry', 'N', 13, 19, 1.2],
    ['bollard', 'M', 0.6, 1.8], ['bollard', 'M', 2, 1.8], ['bollard', 'M', 3.4, 1.8],
  ],
};

function logo(g, w, h) {
  ground(g, w, h, '#dca63a'), box(g, '#6d2320', 0, 0, w, h * 0.1), box(g, '#7a5a35', 0, h * 0.8, w, h * 0.2);
  oval(g, '#b2282a', w / 2, h * 0.36, h * 0.25, h * 0.24), oval(g, '#f3c33d', w / 2, h * 0.38, h * 0.18, h * 0.16);
  (g.lineJoin = 'round'), (g.lineWidth = h * 0.12), (g.strokeStyle = '#a81f26'), says(g, 'χωριάτικο', w / 2, h * 0.64, w * 0.6, 'plain', h * 0.3, '#fff', 800), g.strokeText('χωριάτικο', w / 2, h * 0.64, w * 0.6), g.fillText('χωριάτικο', w / 2, h * 0.64, w * 0.6);
  says(g, 'το', w * 0.24, h * 0.42, w * 0.1, 'plain', h * 0.2, '#a81f26', 800);
}
function bread(g, w, h) {
  ground(g, w, h, '#6b4d38'); const r = dice(3); for (let k = 0; k < 70; k++) oval(g, ['#7d5b43', '#5a3f2e', '#8a6a50'][k % 3], r() * w, r() * h, 13, 9);
  glass(g, w * 0.1, 0, w * 0.8, h * 0.86, '#5e4a35', '#241c15'); for (let y = 0; y < 3; y++) { box(g, '#d9cdb4', w * 0.12, h * (0.33 + 0.2 * y), w * 0.76, 4); for (let k = 0; k < 9; k++) oval(g, ['#c98d3f', '#a8642a', '#dcb06a'][(k + y) % 3], w * (0.17 + 0.083 * k), h * (0.295 + 0.2 * y), w * 0.036, h * 0.035); }
  box(g, '#ffe3a0', w * 0.12, h * 0.03, w * 0.76, 5);
}
function seasons(g, w, h) {
  ground(g, w, h, '#17191a'), says(g, 'Οπωροπωλεία', w * 0.24, h * 0.1, w * 0.42, 'plain', h * 0.1, '#e9e9e4'), says(g, 'Χυμοπωλεία', w * 0.78, h * 0.1, w * 0.38, 'plain', h * 0.1, '#e9e9e4');
  oval(g, '#e6cf35', w * 0.5, h * 0.48, w * 0.31, h * 0.3), oval(g, '#2c9a4b', w * 0.5, h * 0.48, w * 0.29, h * 0.265), oval(g, '#e9f0e4', w * 0.5, h * 0.48, w * 0.25, h * 0.2);
  says(g, '4', w * 0.36, h * 0.47, w * 0.12, 'plain', h * 0.42, '#2c9a4b', 800), says(g, 'ΕΠΟΧΕΣ', w * 0.57, h * 0.49, w * 0.3, 'plain', h * 0.21, '#2c9a4b', 800), box(g, '#d8c33a', w * 0.55, h * 0.84, w * 0.4, 5), box(g, '#d8c33a', w * 0.05, h * 0.9, w * 0.35, 4);
}
function fruit(g, w, h) {
  ground(g, w, h, '#17191a'), glass(g, w * 0.17, 0, w * 0.66, h, '#2c2b25', '#0f100e'); const r = dice(21);
  for (let y = 0; y < 4; y++) for (let k = 0; k < 13; k++) oval(g, ['#d9762a', '#c03a2c', '#5f9a3d', '#e0b93a'][(y + Math.floor(k / 3)) % 4], w * (0.21 + 0.048 * k), h * (0.55 + 0.11 * y) + 3 * r(), w * 0.026, h * 0.03);
  for (const x of [0.02, 0.85]) box(g, '#2b2e2d', w * x, h * 0.1, w * 0.13, h * 0.5), oval(g, '#e6cf35', w * (x + 0.065), h * 0.18, w * 0.05, h * 0.04), oval(g, '#c9c3b4', w * (x + 0.065), h * 0.42, w * 0.045, h * 0.07);
}
const YELLOW = 0xdca63a, ROCK = 0x6b4d38, DUN = 0x94897d, upB = up(4.2, 2.9);
const bakery = {
  name: 'patision-mithymnis bakery', at: AT, seed: 7101, levels: 7, gf: 4.2, fh: 2.9, back: 0, first: 1, sun: false, paint: DUN, slab: [0.2, 0xb7ac9b], style: 0, worn: 0.4, flats: { rail: 'bars', iron: 0x4b4743, cloth: 0x2f5f4a },
  ring: [[15.5, 9.5, 1], [16.1, 6.7, 1], [29.2, 9.4, 0], [27.5, 17.4, 2], [22.3, 20.3, 0], [8.6, 17.3, 1], [10.7, 8.5, 1]],
  frames: { C: { wall: 0 }, N: { wall: 1 }, W: { wall: 5 }, M: { wall: 6 }, A: { wall: 5, from: [0, -4.92], to: [5.6, -4.92] }, side: { wall: 5, from: [5.6, -4.92], to: [5.6, -1.4] }, F: { wall: 5, from: [5.6, -1.4], to: [9.04, -1.4] }, end: { wall: 5, from: [9.04, -1.4], to: [9.04, 0] } },
  storeys: { 0: [[2.86, 'blind']], 1: [[0.4, 'blind'], [6.4, 'flats', { deep: 1.2 }], [9.8, 'blind'], [12.9, 'flats', { deep: 1.1 }], [13.37, 'blind']], 5: [[2, 'blind'], [7.3, 'flats', { deep: 1.4 }], [9.04, 'blind']], 6: [[4.9, 'blind']] },
  plain: [['C', 0, null, -0.8, 4.2, 0, ROCK], ['N', 0, 10.65, -0.8, 4.2, 0, 0x8f8272, 0.7], ['N', 10.65, null, -0.8, 4.2, 0, ROCK], ['A', 0, null, -0.8, 4.2, 0, ROCK], ['side', 0, null, -0.8, 4.2, 0, 0x202223], ['F', 0, null, -0.8, 4.2, 0, 0x17191a], ['end', 0, null, -0.8, 4.2, 0, DUN]],
  panes: [...upB('M', 1.6, 3.6), ...upB('N', 7.1, 9.2), ['N', 8.2, 9.8, 0, 2.7, 0.05, DOOR], ['N', 0.6, 3, 0.3, 2.5, 0.05, SHOP, SMALL], ['N', 3.6, 5, 0, 2.5, 0.05, DOOR], ['N', 5.8, 7.4, 1.1, 2.4, 0.05, SHOP, OFFICE], ['A', 2.9, 5.2, 0, 2.5, 0.05, BIG, BAKERY]],
  boxes: [
    ['C', 0, 2.86, 2.55, 3.85, 0, 0.2, YELLOW], ['N', 10.65, 13.37, 2.55, 3.85, 0, 0.2, YELLOW], ['A', 0, 5.6, 2.55, 3.85, 0, 0.2, YELLOW], ['N', 9.95, 10.6, 1.4, 2.2, 0, 0.35, 0xc9c9c2], ['N', 9.95, 10.6, 2.3, 3.1, 0, 0.35, 0xc9c9c2],
    ['W', 1.8, 2.4, -0.8, 4.2, -0.6, 0, 0xc4bcae], ['W', 7.45, 7.8, -0.8, 4.2, -0.35, 0, 0x3a4450], ['W', 0, 9.04, 3.9, 4.2, -0.3, 0, DUN], ['M', 0, 4.6, 3.91, 4.2, -0.25, 0, DUN],
    ['W', 0, 9.04, 21.6, 21.85, 0, 0.7, 0xb7ac9b], ['M', 0, 4.91, 21.61, 21.84, 0, 0.4, 0xb7ac9b], ['N', 0, 13.37, 21.6, 21.85, 0, 0.7, 0xb7ac9b],
  ],
  floors: [['W', [[0, 0], [9.04, 0], [9.04, -4.95], [0, -4.95]], 4.18, false, 0xb9ad98]],
  boards: [['C', 0.05, 2.81, 2.56, 3.84, 0.23, 'logo', 0.35], ['N', 10.7, 13.3, 2.56, 3.84, 0.23, 'logo', 0.35], ['A', 0.1, 2.8, 2.56, 3.84, 0.23, 'logo', 0.35], ['A', 2.85, 5.55, 2.56, 3.84, 0.23, 'logo', 0.35],
    ['C', 0.05, 2.81, 0, 2.5, 0.06, 'bread', 0.35], ['N', 10.7, 13.3, 0, 2.5, 0.06, 'bread', 0.35], ['A', 0.1, 2.8, 0, 2.5, 0.06, 'bread', 0.35],
    ['F', 0.02, 3.42, 2.6, 4.05, 0.08, 'seasons', 0.35], ['side', 0.05, 3.5, 2.6, 4.05, 0.08, 'seasons', 0.35], ['F', 0.02, 3.42, 0, 2.58, 0.06, 'fruit', 0.25], ['side', 0.3, 3, 0, 2.58, 0.06, 'fruit', 0.25]],
  pictures: { logo: [270, 128, logo], bread: [240, 217, bread], seasons: [340, 145, seasons], fruit: [272, 206, fruit] },
  glows: [['A', 2.8, 1.4, 3.4, 2.4, 2.8, 1.8], ['C', 1.4, 1.2, 2.8, 2, 1.9, 1.4], ['F', 1.7, 1.2, 2.8, 2, 1.9, 1.2]],
  street: [['bollard', 'W', 0.6, 1.9], ['bollard', 'W', 2.2, 1.9], ['bollard', 'W', 3.8, 1.9], ['mulberry', 'W', 32, 2.6, 1], ['mulberry', 'W', 39, 2.6, 1], ['mulberry', 'W', 46, 2.6, 1]],
};

const PINK = '#b3389a';
const pleats = (g, w, h) => { ground(g, w, h, PINK); for (let x = 0; x < w; x += w / 8) box(g, '#92297d', x, 0, 2, h); };
function lingerie(g, w, h) {
  ground(g, w, h, '#d6cfc6'); for (const [x, a] of [[0.02, 0.4], [0.44, 0.22], [0.68, 0.3]]) glass(g, w * x, h * 0.03, w * a, h * 0.95, '#4a3c3c', '#1d1718');
  goods(g, 13, 26, ['#9d2430', '#d8b93a', '#2a2424', '#caa3b8'], w * 0.03, h * 0.05, w * 0.37, h * 0.65, 17, 30), goods(g, 15, 18, ['#d8b93a', '#5f8a45', '#b3389a'], w * 0.69, h * 0.05, w * 0.27, h * 0.65, 17, 24);
  const r = dice(5); for (const [x, a] of [[0.03, 0.36], [0.69, 0.27]]) for (let k = 0; k < 14; k++) oval(g, ['#c86ea8', '#8f7fc0', '#e6c3d8'][k % 3], w * (x + 0.02 + a * r()), h * (0.8 + 0.14 * r()), 11, 10);
  (g.strokeStyle = '#e0559a'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.55, h * 0.47), g.bezierCurveTo(w * 0.43, h * 0.32, w * 0.5, h * 0.2, w * 0.55, h * 0.3), g.bezierCurveTo(w * 0.6, h * 0.2, w * 0.67, h * 0.32, w * 0.55, h * 0.47), g.stroke();
}
// The poster in the street shows a model: here only its flowers and colours.
function poster(g, w, h) { ground(g, w, h, '#857a82'); const r = dice(8); for (let k = 0; k < 26; k++) oval(g, ['#d873ae', '#e9c6da', '#b3389a', '#4a4247'][k % 4], w * (0.35 + 0.65 * r()), h * (0.45 + 0.5 * r()), 13, 12); oval(g, '#2a2427', w * 0.4, h * 0.25, w * 0.2, h * 0.13); }
function hall(g, w, h) {
  ground(g, w, h, '#c9b48c'), glass(g, w * 0.03, h * 0.04, w * 0.94, h * 0.94, '#8a7350', '#33261a');
  for (const x of [0.02, 0.2, 0.38, 0.62, 0.78, 0.96]) box(g, '#8a4f27', w * x, 0, 6, h); for (const y of [0, 0.3, 0.97]) box(g, '#8a4f27', 0, h * y, w, 6);
}
function club(g, w, h) { ground(g, w, h, '#24272d'), (g.font = `italic 700 ${h * 0.24}px serif`), (g.textAlign = 'center'), (g.textBaseline = 'middle'), (g.lineWidth = 2), (g.strokeStyle = '#e8d6cf'), g.strokeText('CLUB', w / 2, h * 0.62, w * 0.8); }
function alpha(g, w, h) {
  ground(g, w, h, '#c3c5c5'), box(g, '#1d3f78', w * 0.14, 0, h * 1.05, h); const x = w * 0.14 + h * 0.52; (g.strokeStyle = '#e9edf2'), (g.lineWidth = 4), g.beginPath(), g.arc(x, h / 2, h * 0.33, 0, 7), g.stroke(), cross(g, '#e9edf2', x, h * 0.52, h * 0.2);
  says(g, 'ALPHA BANK', w * 0.47, h * 0.54, w * 0.44, 'plain', h * 0.62, '#1d3f78');
}
const canvas = (word, face) => (g, w, h) => { ground(g, w, h, '#cdc8ba'), says(g, word, w / 2, h * 0.4, w * 0.8, face, h * 0.3, '#3a3936'), box(g, '#b9b3a4', 0, h * 0.8, w, 3); for (let x = 0; x < w; x += 14) oval(g, '#6f665b', x, h, 5, 6); };
function bank(g, w, h) { ground(g, w, h, '#8f9190'), box(g, '#5d6062', 0, 0, w, h * 0.2); for (const x of [0.03, 0.67]) { box(g, '#3a3c3b', w * x, h * 0.27, w * 0.3, h * 0.7); for (let y = 0.3; y < 0.95; y += 0.045) box(g, '#555857', w * x, h * y, w * 0.3, 2); } glass(g, w * 0.4, h * 0.27, w * 0.2, h * 0.7), box(g, '#b9bdbd', w * 0.44, h * 0.5, w * 0.12, h * 0.16); }

const SAND = 0xd3bf9c, PALE = 0xcfc8bb, SALMON = 0xc99a7c, upC = up(4.7, 3);
const blinds = (front, u0, u1) => six.map((k) => [front, u0, u1, 5.75 + 3 * k, 7.3 + 3 * k, 0.05, 'blinds']);
const arcade = {
  name: 'patision-mithymnis arcade', at: AT, seed: 28087, levels: 7, gf: 4.7, fh: 3, back: 0, first: 1, sun: true, paint: SAND, slab: [0.2, 0xd6cfc1], worn: 0.25, flats: { rail: 'bars', iron: 0xb9b6ae, cloth: 0x2f7a5a },
  ring: [[45.9, 3.3, 1], [18.2, -1.7, 1], [19.2, -5.8, 1], [15.1, -6.7, 1], [19, -25.8, 0], [31.1, -23.4, 2], [30.4, -20, 2], [45, -18.2, 2], [43.9, -12.8, 2], [47.8, -8.8, 0]],
  frames: { S: { wall: 0 }, C: { wall: 1 }, M: { wall: 2 }, P: { wall: 3 }, A: { wall: 3, from: [0, -4.2], to: [19.49, -4.2] }, end: { wall: 3, from: [0, 0], to: [0, -4.2] } },
  storeys: { 0: [[3.2, 'blind'], [12, 'flats', { deep: 1.5 }], [20.6, 'flats', { deep: 1.5 }], [22.4, 'blind'], [28.15, 'flats', { deep: 1.4 }]], 1: [[4.22, 'blind']], 2: [[4.2, 'blind']], 3: [[2.6, 'blind'], [10.4, 'flats', { deep: 1.4 }], [14, 'blind'], [19.2, 'flats', { deep: 1.4 }], [19.49, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.7, 0, PALE], ['C', 0, null, -0.8, 4.7, 0, PALE], ['A', 0, 11.6, -0.8, 4.7, 0, 0x7d7a74], ['A', 11.6, null, -0.8, 4.7, 0, 0xb07a4e], ['end', 0, null, -0.8, 4.7, 0, PALE]],
  panes: [...upC('S', 0.9, 3), ['A', 0.6, 3.4, 0.1, 2.9, 0.05, BIG, CAFE], ['A', 12, 15, 0.1, 2.8, 0.05, BIG, SMALL], ['A', 15.6, 19, 0.1, 2.8, 0.05, BIG, SMALL], ['C', 0.15, 1.3, 0, 2.6, 0.05, SHOP, SMALL]],
  boxes: [
    ...[0, 3.8, 7.6, 11.4, 15.1, 18.87].map((u) => ['P', u, u + 0.62, -0.8, 4.7, -0.62, 0, 0xc9c8c4]), ['P', 0, 19.49, 4.35, 4.7, -0.3, 0, PALE], ['M', 0.62, 4.2, 4.36, 4.7, -0.25, 0, PALE], ['M', 0.02, 0.6, 2, 4, 0, 0.05, 0x55504a],
    ['C', 1.45, 4.27, 2.55, 4.6, 0, 0.35, 0xb3389a], ['S', 0, 3.4, 2.75, 4.6, 0, 0.35, 0xb3389a], ['S', 5, 11.7, 4.15, 4.68, 0, 0.3, 0x2c2a29], ['S', 3.45, 4.1, 2.9, 3.5, 0, 0.35, 0xc9c9c2], ['S', 5, 5.35, -0.8, 4.15, 0, 0.12, 0xd9c9a2], ['S', 16.4, 19.5, 2.3, 4.6, 0, 1.1, 0x24272d], ['S', 19.5, 28.1, 3.4, 4.25, 0, 0.35, 0xc3c5c5],
    ...six.flatMap((k) => [['C', 2.3, 4, 4.7 + 3 * k, 4.85 + 3 * k, 0, 0.8, 0xd6cfc1], ['P', 0.2, 2.5, 4.75 + 3 * k, 5.65 + 3 * k, 0, 0.03, k % 2 ? 0xdccd9f : SALMON], ['P', 10.6, 13.8, 4.75 + 3 * k, 5.65 + 3 * k, 0, 0.03, k % 2 ? 0xdccd9f : SALMON], ['M', 2.5, 4.1, 4.75 + 3 * k, 5.65 + 3 * k, 0, 0.03, 0xd9d6cd]]),
    ['P', 0, 19.49, 22.7, 22.95, 0, 0.8, 0xd6cfc1], ['M', 0, 4.2, 22.71, 22.94, 0, 0.4, 0xd6cfc1], ['C', 0, 4.22, 22.71, 22.94, 0, 0.4, 0xd6cfc1], ['S', 0, 28.15, 22.7, 22.95, 0, 0.9, 0xd6cfc1],
  ],
  floors: [['P', [[0, 0], [19.49, 0], [19.49, -4.22], [0, -4.22]], 4.68, false, 0xa39a8c]],
  rails: six.map((k) => ['C', 2.3, 4, 4.85 + 3 * k, 0.9, 0.77, 'bars', 0xb9b6ae]),
  cloths: [['C', 1.45, 4.2, 2.56, 0.9, 0.5, 0xb3389a], ['P', 14.4, 19, 7.5, 1.4, 0.4, 0xcdbfa2]],
  boards: [...blinds('P', 0.3, 2.4), ...blinds('P', 10.7, 13.7), ...blinds('M', 2.55, 4.05), ...six.map((k) => ['C', 2.7, 3.6, 4.87 + 3 * k, 7.1 + 3 * k, 0.05, 'blinds']),
    ['C', 1.5, 4.2, 2.57, 4.58, 0.38, 'pleats'], ['S', 0.05, 3.35, 2.77, 4.58, 0.38, 'pleats'], ['C', 1.5, 4.05, 0, 2.5, 0.06, 'lingerie', 0.3], ['S', 0.4, 3.1, 0.3, 2.6, 0.06, 'poster'],
    ['S', 5.35, 11.6, 0, 4.1, 0.06, 'hall', 0.12], ['S', 12.4, 16.2, 0.1, 4.3, 0.06, 'grille'], ['S', 16.45, 19.45, 2.32, 4.58, 1.13, 'club'], ['S', 19.55, 28.05, 3.42, 4.23, 0.38, 'alpha', 0.4],
    ['S', 17.2, 18.8, 0, 2.25, 0.06, 'grille'], ['S', 19.8, 21.6, 0, 3.35, 0.06, 'roll'], ['S', 22.1, 24.9, 0, 3.35, 0.06, 'roll'], ['S', 25.3, 28, 0, 3.35, 0.06, 'roll'],
    ['P', 12.05, 15.07, 2.6, 4.32, -0.15, 'flowers', 0.05], ['P', 15.75, 18.85, 2.6, 4.32, -0.15, 'jewels', 0.05], ['A', 4, 11.4, 0, 3.9, 0.06, 'bank'], ['A', 0.3, 3.7, 3, 3.6, 0.06, 'cafe', 0.1],
    ['P', 14.6, 16.9, 4.95, 5.7, 1.5, 'physio']],
  pictures: { blinds: [80, 60, slats('#80604a', '#644937', 6)], pleats: [140, 90, pleats], lingerie: [300, 270, lingerie], poster: [190, 162, poster], hall: [330, 216, hall], grille: [120, 130, slats('#6c655c', '#2f2b28', 6)], club: [230, 173, club], alpha: [690, 66, alpha], roll: [110, 130, slats('#4a4744', '#2c2a28', 6)],
    flowers: [240, 136, canvas('άνθη', 'brush')], jewels: [240, 136, canvas('JEWELLERY', 'slab')], bank: [370, 195, bank], cafe: [240, 42, strokes('#3b3a3d', '#a9a7a4')], physio: plate(230, 75, '#e8e8e4', [['ΦΥΣΙΚΟΘΕΡΑΠΕΙΑ', 0.3, 'plain', 23, '#31404f'], ['PHYSICAL THERAPY', 0.7, 'plain', 20, '#31404f']]) },
  glows: [['C', 2.8, 1.2, 2.8, 2, 1.9, 1.3], ['A', 17, 1.4, 3.4, 2.4, 2.4, 1.2], ['S', 8.4, 1.2, 3, 2.4, 2.4, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_15': { 14338: night, 7101: bakery, 28087: arcade } };
