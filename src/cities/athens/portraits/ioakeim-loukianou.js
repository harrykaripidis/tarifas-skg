// Πατριάρχου Ιωακείμ with Λουκιανού in Κολωνάκι. Measured on Mapillary 776916396996503, 1151029285674177, 5581379765222896, 340332971299006, 1650817061937666 (April 2022, bare trees)
// and on 659014925344063, 3068365070158871, 1121339981934305, 364611252336645, 893796907957488, 1821593514696841 (November 2021).
// The photos stand some 3 m off along both streets, so places on the walls come from the widths of the houses and not from the camera.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [765, -265];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));

const parapet = (f, u0, u1, y, o, col) => [[f, u0, u1, y - 0.2, y + 0.06, 0, o, col], [f, u0, u1, y + 0.06, y + 0.9, o - 0.12, o, col]];
/** The balconies run round the corner: a quarter of a drum joins those of the two streets. The front must have the corner at its left end. */
const round = (f, y, r, col, top = 0.9) => [f, 0, 0, r, y - 0.2, y + top, col, -90, 0];
const floorsOf = (n, gf, fh, from = 0) => Array.from({ length: n - from }, (_, k) => gf + fh * (k + from));
const cells = (f, u0, u1, ys, fh, o = 0.04) => ys.map((y, k) => [f, u0, u1, y, y + fh - 0.02, o, WINDOW, 0, 1, k + 1]);

const slats = (col, dark) => (g, w, h) => { ground(g, w, h, col); for (let y = 3; y < h; y += 7) box(g, dark, 0, y, w, 2); };
function gate(g, w, h) {
  ground(g, w, h, '#d6cdbd'), box(g, '#17181a', w * 0.13, h * 0.1, w * 0.74, h * 0.9);
  (g.strokeStyle = '#6d6a63'), (g.lineWidth = 2); for (let k = 0; k <= 8; k++) g.beginPath(), g.moveTo(w * (0.15 + 0.0875 * k), h * 0.12), g.lineTo(w * (0.15 + 0.0875 * k), h), g.stroke();
  for (const y of [0.32, 0.6, 0.8]) box(g, '#77736b', w * 0.13, h * y, w * 0.74, 4);
}

// Cream house on the south-west corner: the restaurant under the striped awning
function roses(g, w, h) {
  ground(g, w, h, '#f0ece4'), box(g, '#26302d', w * 0.06, h * 0.22, w * 0.19, h * 0.78), box(g, '#93a59e', w * 0.09, h * 0.26, w * 0.13, h * 0.7);
  box(g, '#23262a', w * 0.36, h * 0.27, w * 0.5, h * 0.45), box(g, '#3d4a55', w * 0.38, h * 0.3, w * 0.24, h * 0.4);
  g.fillStyle = '#c2123f'; g.beginPath(), g.moveTo(w * 0.7, h * 0.36), g.lineTo(w * 0.77, h * 0.36), g.lineTo(w * 0.76, h * 0.5), g.lineTo(w * 0.8, h * 0.7), g.lineTo(w * 0.67, h * 0.7), g.lineTo(w * 0.71, h * 0.5), g.fill();
  says(g, 'ROSES ARE RED', w * 0.6, h * 0.12, w * 0.66, 'plain', h * 0.1, '#8d8a86', 500), box(g, '#cfc9be', 0, h * 0.93, w, h * 0.07);
}
function taverna(g, w, h) {
  ground(g, w, h, '#1b1512'); const r = dice(9);
  for (let k = 0; k < 6; k++) { const x = w * (0.01 + k / 6); box(g, '#4b2d1a', x, 0, 8, h), box(g, '#2c211b', x + 12, h * 0.08, w / 6 - 18, h * 0.62), box(g, 'rgba(230,160,70,.22)', x + 20, h * 0.14, w / 6 - 40, h * 0.3); }
  for (let k = 0; k < 40; k++) box(g, ['#c98a2f', '#e0b45a', '#8a4a22', '#a93a24'][k % 4], w * r(), h * (0.2 + 0.34 * r()), 7, 10);
  for (let k = 0; k < 9; k++) (g.strokeStyle = '#a9743a'), (g.lineWidth = 3), g.beginPath(), g.arc(w * (0.06 + 0.11 * k), h * 0.74, h * 0.1, Math.PI, 0), g.stroke(), box(g, '#cdbfa8', w * (0.03 + 0.11 * k), h * 0.76, w * 0.055, 4), box(g, '#3a2a20', w * (0.055 + 0.11 * k), h * 0.78, 5, h * 0.2);
}
const stripes = (a, b, n) => (g, w, h) => { ground(g, w, h, a); for (let k = 0; k < n; k++) box(g, b, (w * k) / n, 0, w / n / 2, h); };
function bags(g, w, h) {
  ground(g, w, h, '#1e1c1b'), box(g, '#5a4a3c', w * 0.04, h * 0.05, w * 0.92, h * 0.85); const r = dice(21);
  for (let row = 0; row < 3; row++) {
    box(g, '#d8cdb9', w * 0.05, h * (0.32 + 0.26 * row), w * 0.9, 4);
    for (let k = 0; k < 8; k++) { const x = w * (0.08 + 0.11 * k), y = h * (0.32 + 0.26 * row), b = 18 + 10 * r(), a = 16 + 14 * r(), c = ['#b5473c', '#d9b45a', '#4c7d78', '#e4ddd0', '#7a4630', '#c77f8a'][Math.floor(6 * r())]; box(g, c, x, y - a, b, a), (g.strokeStyle = c), (g.lineWidth = 2), g.beginPath(), g.arc(x + b / 2, y - a, b * 0.3, Math.PI, 0), g.stroke(); }
  }
  box(g, '#141414', w * 0.5 - 3, 0, 6, h), box(g, '#b9b2a4', 0, h * 0.93, w, h * 0.07);
}
function greek(g, w, h) { stripes('#e9e7e0', '#2c4f86', 14)(g, w, h), box(g, '#ddd8cb', w * 0.27, h * 0.2, w * 0.46, h * 0.55), says(g, 'ΕΛΛΗΝΙΚΟΝ', w / 2, h * 0.48, w * 0.42, 'plain', h * 0.4, '#3a3a3a'); }
function deli(g, w, h) { ground(g, w, h, '#1a2233'); box(g, '#2c1d18', w * 0.32, h * 0.12, w * 0.4, h * 0.8), box(g, '#d9d2c4', w * 0.4, h * 0.62, w * 0.3, h * 0.28); const r = dice(5); for (let k = 0; k < 20; k++) box(g, ['#b87a35', '#e0c184', '#8d3a28'][k % 3], w * (0.36 + 0.32 * r()), h * (0.2 + 0.36 * r()), 10, 9); box(g, '#2a9fb8', w * 0.77, 0, w * 0.23, h * 0.2), box(g, '#3a3f42', w * 0.79, h * 0.22, w * 0.18, h * 0.74); }

const CREAM = 0xf0e8d6, CREAM2 = 0xd9ccb2, RAILING = 0x2f3b34;
const cY = floorsOf(4, 4.4, 3.3), white = 0xe9e3d6;
const cream = {
  name: 'ioakeim-loukianou cream', at: AT, seed: 14373, levels: 5, gf: 4.4, fh: 3.3, back: 0, first: 1, paint: CREAM, slab: [0.18, white],
  ring: [[-16.6, 8.4, 1], [-5.7, 5.2, 1], [0, 25, 0], [-10.9, 28.1, 0]],
  frames: { I: { wall: 0 }, L: { wall: 1 } },
  flats: { rail: 'ornate', iron: 0xe4ddcf, cloth: false },
  storeys: { 0: [[4.4, 'blind'], [7.7, 'flats'], [11.32, 'flats', { rail: 'bars', cloth: false }]], 1: [[17.3, 'blind'], [20.56, 'flats']] },
  plain: [['I', 0, 8, -0.8, 4.4, 0, CREAM2], ['I', 8, null, -0.8, 4.4, 0, 0xcabfa8], ['L', 0, null, -0.8, 4.4, 0, 0xe4dbc8]],
  panes: [...cells('L', 1.2, 3.9, cY, 3.3), ...cells('L', 6.7, 9.4, cY, 3.3), ...cells('L', 13.2, 15.7, cY, 3.3), ...cells('I', 0.9, 3.8, cY, 3.3), ['I', 1, 4.3, 0.5, 2.9, 0.05, BIG, OFFICE, 2], ['I', 5.3, 7.2, 0, 2.9, 0.05, DOOR]],
  boxes: [
    ['L', 16.4, 16.75, 4.4, 17.6, 0, 0.15, CREAM2], ['L', 0, 0.3, -0.8, 17.6, 0, 0.12, CREAM2], ['L', 0, 20.6, 4.2, 4.42, 0, 0.3, white], ['I', 0, 8, 4.2, 4.42, 0, 0.3, white], ['I', 7.95, 8.15, -0.8, 17.6, 0, 0.2, 0xb8ad98],
    ['L', 0, 20.6, 17.5, 17.75, 0, 0.35, white], ['I', 0, 11.32, 17.5, 17.75, 0, 0.35, white],
    ['I', 0.7, 4.5, 2.95, 3.15, 0, 0.12, white], ['I', 5, 7.5, 2.95, 3.15, 0, 0.12, white],
    ['L', 1, 8.6, 17.8, 18.8, -1.1, -0.3, 0x4d6339], ['L', 11, 15.6, 17.8, 18.6, -1, -0.3, 0x5c6f42], ['I', 8.6, 10.9, 4.6, 5.5, 1, 1.25, 0x46593a],
    ['L', 3.95, 14.5, 2.62, 3.02, 2.65, 2.72, 0x28493d], ['L', 6.9, 7.8, 4.5, 5.1, 0.02, 0.4, 0xdedcd5], ['L', 2.1, 3, 7.8, 8.4, 0.02, 0.4, 0xdedcd5], ['L', 8.2, 9.1, 11.1, 11.7, 0.02, 0.4, 0xdedcd5],
  ],
  rounds: [4.1, 7.6, 11, 14.3].map((u) => ['L', u, 2.55, 0.04, -0.4, 3, 0x2a332f]),
  cloths: [['L', 3.95, 14.5, 4.2, 2.7, 1.2, 0x3f7560], ['I', 8.3, 11.3, 3.3, 1.3, 0.7, 0x2c4f86], ['I', 1.1, 3.6, 10.6, 0.9, 0.7, 0x2e3440]],
  rails: [['L', 12.7, 16.2, 4.42, 0.8, 0.5, 'ornate', white], ['I', 0.4, 4.4, 4.42, 0.8, 0.5, 'ornate', white], ['L', 0, 20.6, 17.75, 0.9, 0.25, 'ornate', white], ['I', 0, 11.3, 17.75, 0.9, 0.25, 'ornate', white], ['I', 2.4, 5, -0.1, 0.9, 3.4, 'bars', RAILING], ['I', 8.8, 11, -0.2, 0.9, 3.4, 'bars', RAILING]],
  boards: [['L', 0.35, 3.75, 0, 2.75, 0.06, 'roses', 0.06], ['L', 4, 14.5, 0, 2.9, 0.06, 'taverna', 0.25], ['L', 3.97, 14.48, 3.04, 4.16, 0, 'stripes', 0, 'cloth'], ['L', 15.4, 19.9, 0.3, 3.1, 0.06, 'bags', 0.35], ['I', 8.32, 11.28, 2.66, 3.24, 0, 'greek', 0, 'cloth'], ['I', 8.3, 11.25, 0, 2.6, 0.06, 'deli', 0.15]],
  pictures: { roses: [360, 290, roses], taverna: [680, 188, taverna], stripes: [680, 80, stripes('#dcdcd0', '#4d7f69', 44)], bags: [430, 268, bags], greek: [300, 70, greek], deli: [280, 247, deli] },
  glows: [['L', 9, 1.6, 6, 3, 2, 0.9], ['L', 17.6, 1.2, 3, 2.4, 1.9, 1]],
  street: [['mulberry', 'L', 1.6, 2.7, 0.7], ['mulberry', 'L', 14.9, 2.7, 0.8], ['mulberry', 'I', 2.6, 2.9, 0.75], ['mulberry', 'I', 7.6, 2.9, 0.85],
    ...[5.8, 9.3, 12.6].map((u) => ['planter', 'L', u, 2.5]), ['bollard', 'L', 17.5, 2.6], ['bollard', 'L', 19.2, 2.6], ['bollard', 'I', 1.2, 3.4]],
};

// Pink house with the bridal shop, south-east
function sposa(g, w, h) { ground(g, w, h, '#f3f1ee'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#c4d2d3'), f.addColorStop(1, '#e6e9e6'), (g.fillStyle = f), g.fillRect(w * 0.05, h * 0.06, w * 0.9, h * 0.86); says(g, 'SPOSA MODA', w / 2, h * 0.2, w * 0.84, 'slab', h * 0.15, '#8f7a4e'); }
const PINK = 0xe0bcab, PINK2 = 0xd8b09d, TAUPE = 0x94796a, MARBLE = 0xd9d3c8;
const pY = floorsOf(4, 3.2, 3.1);
// Ιωακείμ climbs along front N, over a metre by the bus shelter: its shelter, railings and low windows stand above 0 for that reason.
const pink = {
  name: 'ioakeim-loukianou pink', at: AT, seed: 15343, levels: 6, gf: 3.2, fh: 3.1, back: 1, first: 1, paint: PINK, slab: [0.2, PINK2],
  ring: [[12, 12.9, 1], [8.4, 1.2, 1], [23.1, -3.1, 0], [24.7, 2.4, 2], [22.2, 3.1, 2], [24.1, 9.4, 0]],
  frames: { W: { wall: 0 }, N: { wall: 1 } },
  storeys: { 0: [[12.28, 'blind']], 1: [[4.9, 'flats', { rail: 'wall', iron: 0x8d8e8b, cloth: false }], [15.31, 'blind']] },
  plain: [['W', 0, 11, -0.8, 2.6, 0, TAUPE], ['W', 0, 11, 2.6, 3.2, 0, PINK], ['W', 11, null, -0.8, 3.2, 0, 0x6d5a4c, 0.6], ['N', 0, 4.9, -0.8, 3.2, 0, 0x6f6c68], ['N', 4.9, null, -0.8, 2.1, 0, TAUPE], ['N', 4.9, null, 2.1, 3.2, 0, PINK]],
  panes: [
    ['W', 2.2, 4.1, -0.1, 2.3, 0.05, SHOP, SMALL], ['W', 5.5, 7.6, 0.9, 2.3, 0.05, BIG, SMALL], ['W', 9.2, 10.7, 0, 2.5, 0.05, DOOR],
    ...cells('W', 4.3, 7.1, pY.slice(1), 3.1, 0.6), ...cells('W', 8.7, 10.9, pY.slice(1), 3.1), ...cells('W', 0.3, 2.9, pY.slice(1), 3.1), ...cells('N', 11.8, 14.9, pY.slice(1), 3.1), ...cells('N', 6, 8.4, pY, 3.1),
    ['N', 10, 11.2, 2.3, 4.3, 0.05, DOOR], ...cells('N', 9.3, 11.5, pY.slice(1), 3.1), ['N', 0.6, 4.3, 0.9, 3, 0.05, BIG, SMALL, 2], ['N', 7.2, 8.3, 1.25, 2, 0.05, SHOP], ['N', 10.2, 11.2, 1.25, 2, 0.05, SHOP],
  ],
  boxes: [
    ['W', 3.1, 8.3, 2.95, 15.6, 0, 0.55, PINK], ['W', 0, 11, -0.8, 0.55, 0, 0.06, MARBLE], ['W', 8.9, 9.2, -0.8, 2.8, 0, 0.12, 0xb9ad9a], ['W', 10.7, 11, -0.8, 2.8, 0, 0.12, 0xb9ad9a], ['W', 8.9, 11, 2.55, 2.8, 0, 0.14, 0xb9ad9a],
    ...pY.slice(1).concat(15.6).flatMap((y) => [...parapet('W', 0, 3.1, y, 1.2, PINK2), ...parapet('N', 11.7, 15.31, y, 1.2, PINK2)]),
    ['W', 0, 8.3, 18.6, 18.85, -2, 0.9, PINK2], ['N', 11.7, 15.31, 18.6, 18.85, -2, 0.9, PINK2], ['W', 8.9, 9.8, 2.95, 3.5, 0.02, 0.4, 0xdedcd5],
    ['N', 8.1, 11.2, 3.7, 3.8, 2.2, 3.6, 0xc9ccc9], ['N', 8.15, 8.3, -0.3, 3.7, 2.3, 3.5, 0x3a3d3e], ['N', 11, 11.08, -0.3, 3.7, 2.3, 2.38, 0x3a3d3e], ['N', 8.5, 10.8, 1.6, 1.68, 2.35, 2.8, 0x3f3733], ['N', 14, 14.6, 0.2, 1.7, 2.6, 2.9, 0xe0b81e],
  ],
  rounds: pY.slice(1).concat(15.6).map((y) => round('W', y, 1.2, PINK2)).concat([['W', 0, 0, 0.9, 18.6, 18.85, PINK2, -90, 0]]),
  rails: [...pY.slice(1).concat(15.6).flatMap((y) => [['W', 0, 3.1, y + 0.9, 0.22, 1.12, 'bars', 0xe8e2da]]), ['N', 9.8, 11.4, 2.25, 0.9, 0.35, 'ornate', 0x2b2b2b], ['N', 0.3, 4.4, 1.3, 0.9, 3.5, 'bars', RAILING], ['N', 11.4, 13.4, 0.4, 0.9, 3.5, 'bars', RAILING]],
  cloths: [['W', 0.1, 3, 12.1, 1.15, 0.7, 0xe5dfd3]],
  boards: [['W', 0.05, 1.3, 3.5, 5.5, 0.06, 'sposa', 0.12], ['W', 4.5, 6.9, 3.5, 5.3, 0.62, 'sposa', 0.12], ['W', 9.3, 10.5, 3.7, 5.4, 0.06, 'pale', 0.05], ['W', 0.4, 1.5, 1.5, 2.1, 0.06, 'plaque']],
  pictures: { sposa: [230, 172, sposa], pale: [110, 150, (g, w, h) => (ground(g, w, h, '#efe9df'), box(g, '#b9c0bd', w * 0.09, h * 0.06, w * 0.82, h * 0.88), box(g, '#f2ede6', w * 0.3, h * 0.3, w * 0.36, h * 0.64))], plaque: plate(110, 60, '#a7abac', [['SPOSA', 0.36, 'plain', 18, '#e9ecec'], ['MODA', 0.7, 'plain', 16, '#e9ecec']]) },
  glows: [['W', 3.2, 1.2, 2.4, 2, 1.8, 0.8]],
  street: [['mulberry', 'W', 3.4, 3.4, 0.8], ['orange', 'W', 7.8, 1.4, 0.9], ['bush', 'W', 8.4, 2.3, 0.6], ['bush', 'W', 9.7, 2.3, 0.6], ['bush', 'W', 11, 2.3, 0.6], ['mulberry', 'N', 14.5, 2.9, 1.15], ['mulberry', 'N', 11.4, 3, 1], ['mulberry', 'N', 6.6, 3, 1], ['bollard', 'W', 1.4, 3.6], ['bollard', 'W', 5.4, 3.6]],
};

// Tan house with the glazed round corner, north-east; the kiosk stands beside it
function furnished(g, w, h) {
  ground(g, w, h, '#e2dac8'); for (const x of [0.04, 0.52]) { box(g, '#1d1916', w * x, h * 0.07, w * 0.44, h * 0.82), box(g, '#4a3423', w * (x + 0.02), h * 0.12, w * 0.4, h * 0.5), box(g, '#7d5a35', w * (x + 0.05), h * 0.56, w * 0.32, h * 0.07), box(g, '#a98247', w * (x + 0.1), h * 0.66, w * 0.2, h * 0.2), box(g, '#e8c987', w * (x + 0.2), h * 0.2, w * 0.05, h * 0.07), box(g, 'rgba(220,230,230,.1)', w * (x + 0.28), h * 0.07, w * 0.08, h * 0.82); }
}
function kand(g, w, h) {
  ground(g, w, h, '#191a1b'), says(g, 'KAND.', w * 0.74, h * 0.09, w * 0.3, 'plain', h * 0.08, '#eeeeec'), box(g, '#2c2a27', w * 0.05, h * 0.3, w * 0.5, h * 0.52), box(g, '#b08a3e', w * 0.1, h * 0.62, w * 0.4, h * 0.12), box(g, '#d8d4c9', w * 0.2, h * 0.56, w * 0.09, h * 0.08);
  box(g, '#0c0d0e', w * 0.62, h * 0.32, w * 0.3, h * 0.68), says(g, 'KAND.', w * 0.77, h * 0.26, w * 0.24, 'plain', h * 0.055, '#dddddb');
}
const TAN = 0xbd9f7c, TAN2 = 0xac8c6b, BROWN = 0x7a6653;
const tY = floorsOf(5, 3.3, 3.05);
// Ιωακείμ lies well below the zero of this house, which is up in Λουκιανού: hence the depths under 0 on front S.
const tan = {
  name: 'ioakeim-loukianou tan', at: AT, seed: 32300, levels: 6, gf: 3.3, fh: 3.05, back: 0, first: 1, paint: TAN, slab: [0.2, TAN2],
  ring: [[2, -19.5, 2], [7, -21.3, 1], [6.3, -22.6, 2], [12.3, -24, 2], [14.2, -19.7, 2], [15.6, -20.4, 0], [18.8, -11.4, 1], [5.6, -7.7, 1]],
  frames: { S: { wall: 6 }, W: { wall: 7 } },
  flats: { rail: 'bars', iron: 0x4a3f36, cloth: false },
  storeys: { 6: [[13.71, 'blind']], 7: [[2, 'blind'], [10.8, 'flats'], [12.34, 'blind']] },
  plain: [['S', 0, null, -1.9, 3.3, 0, BROWN], ['W', 0, null, -0.8, 3.3, 0, BROWN]],
  panes: [
    ...cells('S', 1.8, 5.2, tY, 3.05), ...cells('S', 5.4, 8.8, tY, 3.05), ...cells('S', 9.9, 12.9, tY, 3.05), ['S', 7.8, 9.4, -1.4, 2.7, 0.05, DOOR], ['W', 2, 4.6, 0.6, 2.6, 0.05, BIG, OFFICE], ['W', 8, 10.8, 0.4, 2.6, 0.05, BIG, OFFICE, 2],
  ],
  boxes: [
    ['S', 0, 1.2, 3.3, 18.55, 0, 0.9, TAN], ['W', 11.14, 12.34, 3.3, 18.55, 0, 0.9, TAN], ['S', 0, 13.7, 3.05, 3.3, 0, 1.2, 0x5d4d40],
    ...tY.flatMap((y) => parapet('S', 1.2, 9.3, y, 1.3, TAN2)), ['S', 1.2, 9.3, 18.4, 18.65, 0, 1.3, TAN2], ['S', 1.6, 8.6, 18.65, 19.8, -0.9, -0.2, 0x4d6339], ['S', 9.3, 13.7, 18.4, 18.65, 0, 0.3, TAN2], ['S', 7.5, 7.8, -1.9, 2.9, 0, 0.12, 0xd8cfbd], ['S', 9.4, 9.7, -1.9, 2.9, 0, 0.12, 0xd8cfbd], ['S', 7.5, 9.7, 2.72, 2.92, 0, 0.12, 0xd8cfbd],
  ],
  rounds: [['S', 0, 0, 0.9, 3.05, 18.65, TAN, -90, 0], ...tY.map((y, k) => ['S', 0, 0, 0.93, y + 0.9, y + 2.5, 0, -85, -5, BIG, 3, OFFICE, k + 1])],
  rails: [...tY.map((y) => ['S', 1.2, 9.3, y + 0.9, 0.2, 1.22, 'bars', 0x4a3f36]), ['S', 0.4, 13.6, 18.65, 1, 0.1, 'bars', 0xcfc8ba], ['S', 1, 2.6, -1.6, 0.9, 3.5, 'bars', RAILING], ['S', 3.8, 9, -1.6, 0.9, 3.5, 'bars', RAILING], ['S', 11.4, 13.6, -1.6, 0.9, 3.5, 'bars', RAILING]],
  boards: [['S', 1.7, 7.2, -1.1, 2.7, 0.06, 'furnished', 0.2], ['S', 10, 13.5, -1.4, 3, 0.06, 'kand', 0.12]],
  pictures: { furnished: [440, 304, furnished], kand: [270, 340, kand] },
  glows: [['S', 4.4, 1.2, 3.4, 2.2, 1.9, 0.8]],
  street: [['kiosk', 'W', 6.4, 2.2, 2.6], ['thicket', 'W', 0.8, 1.7, 0.45], ['orange', 'W', 2.6, 1.9, 1.1], ['mulberry', 'S', 0.3, 3, 0.95], ['mulberry', 'S', 6.2, 3, 0.85]],
};

// Pinkish house with the bookshop and the balconies that run round the corner, north-west
function booktique(g, w, h) {
  ground(g, w, h, '#4d413a');
  says(g, 'book', w * 0.44, h * 0.54, w * 0.3, 'plain', h * 0.52, '#c07f4c', 800), says(g, 'tique', w * 0.735, h * 0.54, w * 0.28, 'plain', h * 0.52, '#a87a55', 400);
}
function books(g, w, h) {
  ground(g, w, h, '#17191a'); const r = dice(31); box(g, '#0c0d0e', w * 0.2, h * 0.05, w * 0.22, h * 0.95), box(g, '#a3262a', w * 0.25, h * 0.42, w * 0.05, h * 0.36);
  for (let k = 0; k < 70; k++) { const left = k % 3 === 0; box(g, ['#d8d3c6', '#b5453b', '#3f7f86', '#d9a63f', '#6d8f4f'][Math.floor(5 * r())], left ? w * (0.02 + 0.14 * r()) : w * (0.48 + 0.46 * r()), h * (0.22 + 0.15 * Math.floor(5 * r())), 13, 17); }
  box(g, 'rgba(210,225,230,.16)', w * 0.6, 0, w * 0.13, h); for (const x of [0, 0.19, 0.43, 0.985]) box(g, '#9aa3a3', w * x, 0, 6, h); box(g, '#cfc9bf', 0, h * 0.95, w, h * 0.05);
}
function green(g, w, h) {
  ground(g, w, h, '#4fa181'); for (const [x, y, a, c] of [[0.2, 0.3, 0.13, '#a9433c'], [0.72, 0.28, 0.15, '#27694f'], [0.9, 0.36, 0.1, '#2f7a58']]) (g.fillStyle = c), g.beginPath(), g.ellipse(w * x, h * y, w * a, h * 0.13, 0, 0, 7), g.fill(), box(g, '#5d4333', w * x - 3, h * y, 6, h * 0.3);
  box(g, '#e9e5d8', w * 0.42, 0, w * 0.12, h * 0.6); const r = dice(8); for (let k = 0; k < 26; k++) box(g, ['#f0ece2', '#c74a3e', '#e2b84c', '#5b8fa0'][k % 4], w * (0.03 + 0.88 * r()), h * (0.6 + 0.24 * r()), 17, 22);
}
const swirl = (g, x, y, r) => ['#e2403a', '#f08a24', '#f3c62b', '#4caf50', '#2a9fd6', '#5a4fb0'].forEach((c, k) => { (g.strokeStyle = c), (g.lineWidth = r * 0.36), g.beginPath(), g.arc(x, y, r * 0.75, k * 1.047, k * 1.047 + 0.9), g.stroke(); });
function play(g, w, h) { ground(g, w, h, '#e8e6e0'), says(g, 'play', w * 0.32, h * 0.46, w * 0.3, 'plain', h * 0.66, '#2b4fa8', 800), swirl(g, w * 0.57, h * 0.5, h * 0.27); }
function poster(g, w, h) { ground(g, w, h, '#1d1424'); box(g, '#5a1f78', w * 0.52, h * 0.04, w * 0.46, h * 0.3); const r = dice(12); for (let k = 0; k < 16; k++) box(g, ['#b13fd0', '#e8e2ee', '#6d2f9a'][k % 3], w * r() * 0.9, h * (0.1 + 0.75 * r()), 24, 6); box(g, '#b13fd0', 0, h * 0.88, w, h * 0.08); }
function phoenix(g, w, h) { ground(g, w, h, '#45464a'), says(g, 'PHOENIX', w * 0.56, h * 0.42, w * 0.7, 'plain', h * 0.2, '#f1f1ef', 600), says(g, 'REALTY GREECE', w * 0.56, h * 0.62, w * 0.66, 'plain', h * 0.1, '#d5d5d3', 500), (g.fillStyle = '#c8352c'), g.beginPath(), g.ellipse(w * 0.13, h * 0.42, w * 0.035, h * 0.11, 0.3, 0, 7), g.fill(); }

const SAND = 0xdcc6a0, BAND = 0xd0b48e, CLAY = 0xb0968a;
const bY = floorsOf(4, 4.2, 3.2);
const book = {
  name: 'ioakeim-loukianou books', at: AT, seed: 15069, levels: 5, gf: 4.2, fh: 3.2, back: 0, first: 1, paint: SAND, slab: [0.2, BAND],
  ring: [[-31.7, -8.8, 0], [-22.4, -11.5, 0], [-14.6, -12.9, 1], [-11.5, -4, 1], [-28.7, 1.5, 0]],
  frames: { E: { wall: 2 }, S: { wall: 3 } },
  flats: { rail: 'bars', iron: 0x8b8a80, cloth: false },
  storeys: { 2: [[9.43, 'blind']], 3: [[4.7, 'flats'], [18.06, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.2, 0, CLAY], ['S', 0, 4.7, -0.8, 4.2, 0, 0xd8d3c8], ['S', 4.7, null, -0.8, 4.2, 0, 0xa8968a, 0.4]],
  panes: [
    ...cells('E', 0.2, 3.2, bY, 3.2), ...cells('E', 3.3, 6.2, bY, 3.2), ...cells('E', 6.7, 9.2, bY, 3.2), ...cells('S', 5, 7, bY, 3.2), ...cells('S', 10.4, 13.2, bY, 3.2, 0.64), ...cells('S', 14, 17.6, bY, 3.2),
    ['S', 0.3, 1.8, 0, 2.3, 0.05, SHOP, SMALL], ['S', 0.4, 2, 3.3, 4.1, 0.05, SHOP, OFFICE], ['S', 2.3, 4.3, 3.3, 4.1, 0.05, SHOP, OFFICE], ['S', 16.7, 17.95, 0.3, 2.5, 0.05, SHOP, SMALL],
  ],
  boxes: [
    ['S', 10, 13.5, 4.2, 17, 0, 0.6, SAND], ['S', 4.6, 4.75, -0.8, 17, 0, 0.12, 0x9c9186],
    ...bY.flatMap((y, k) => [...parapet('E', 0, k ? 6.5 : 8.8, y, 1.3, BAND), ...parapet('S', k ? 13.5 : 10, 18.06, y, 1.3, BAND)]),
    ...bY.flatMap((y, k) => [['E', 0, k ? 6.5 : 8.8, y + 0.4, y + 0.5, 1.3, 1.36, SAND]]),
    ['E', 0, 9.43, 16.9, 17.4, 0, 1.4, SAND], ['S', 13.5, 18.06, 16.9, 17.4, 0, 1.4, SAND], ['S', 4.7, 13.5, 16.95, 17.35, 0, 0.7, SAND],
    ['E', 0, 4.4, -0.8, 0.15, 0, 0.1, 0xd6cfc4], ['S', 16.4, 18.06, -0.8, 0.25, 0, 0.1, 0xd6cfc4],
  ],
  rounds: [...bY.map((y) => round('E', y, 1.3, BAND)), ['E', 0, 0, 1.4, 16.9, 17.4, SAND, -90, 0]],
  rails: [['E', 0, 8.8, 5.1, 0.35, 1.22, 'ornate', 0x2c2a28], ['S', 10, 18.06, 5.1, 0.35, 1.22, 'ornate', 0x2c2a28], ['S', 0.3, 5.6, -0.9, 0.9, 3.5, 'bars', RAILING], ['S', 15.6, 17.6, -0.7, 0.9, 3.5, 'bars', RAILING]],
  cloths: [['E', 6.8, 9.1, 13.4, 0.8, 0.6, 0xc06a5c]],
  boards: [
    ['E', 0.1, 4.4, 2.5, 3.7, 0.1, 'booktique', 0.12], ['E', 0.35, 4.2, 0.15, 2.5, 0.06, 'books', 0.25], ['E', 5.1, 7.7, 0.4, 2.3, 0.06, 'green', 0.15],
    ['S', 0.1, 4.6, 2.35, 3.25, 0.1, 'play', 0.3], ['S', 2.1, 4.4, 0.4, 2.1, 0.06, 'poster', 0.25], ['S', 5.5, 6.7, 1.7, 3.2, 0.06, 'slats'], ['S', 7.7, 9.6, 1.7, 3.2, 0.06, 'slats'], ['S', 12, 13.8, 0, 2.8, 0.06, 'gate'],
    ['S', 7.2, 9.95, 5.8, 8, 0.12, 'phoenix'],
  ],
  pictures: { booktique: [430, 120, booktique], books: [385, 235, books], green: [260, 190, green], play: [400, 80, play], poster: [230, 170, poster], slats: [120, 140, slats('#75594a', '#533d32')], gate: [170, 264, gate], phoenix: [275, 220, phoenix] },
  glows: [['E', 2.3, 1.2, 3, 2.4, 1.9, 0.9], ['S', 3, 1.2, 2.6, 2.2, 1.9, 0.8]],
  street: [['mulberry', 'E', 2.6, 3.5, 0.95], ['mulberry', 'E', 8.4, 3.4, 0.95], ['mulberry', 'S', 3.8, 2.8, 0.9], ['mulberry', 'S', 12.4, 2.8, 0.75], ['mulberry', 'S', 15.6, 2.9, 0.9], ['bollard', 'E', 0.6, 3.6], ['scooter', 'E', 6.4, 3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '21_26': { 14373: cream }, '21_25': { 15343: pink, 32300: tan }, '20_25': { 15069: book } };
