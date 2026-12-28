// Λιοσίων, the old white block on the corner over the square. Measured on Mapillary 461599169107613, 959064361646071, 338205925019971 and 664061211592894 (February 2022), with 729855328350968, 382333850514705 and 1100922177418267 for the whole.
// The photographs put its Λιοσίων front some two metres short of the map's: widths are stretched to the map so that it still meets the paint shop.
import { ground } from './draw.js';

const AT = [-987, -1812];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const stains = (g, w, h, n, seed, cols) => { const r = dice(seed); for (let k = 0; k < n; k++) { (g.fillStyle = cols[k % cols.length]), g.beginPath(), g.ellipse(w * r(), h * r(), 6 + 26 * r(), 8 + 34 * r(), r(), 0, 7), g.fill(); } };
/** Loops that look like a tag and spell nothing. */
const tag = (g, x, y, w, h, col, seed, thick = 3) => {
  const r = dice(seed), n = Math.max(3, Math.round(w / h * 1.6)); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * 0.6);
  for (let k = 0; k < n; k++) { const a = x + (w * k) / n, b = w / n; g.lineTo(a + b * 0.3 * r(), y + h * 0.15 * r()), g.quadraticCurveTo(a + b * 1.3, y + h * r() * 0.5, a + b * 0.4, y + h * (0.45 + 0.2 * r())), g.lineTo(a + b * (0.7 + 0.3 * r()), y + h * (0.8 + 0.2 * r())); }
  g.stroke();
};
const slats = (g, x, y, w, h, col, dark, step = 7) => { box(g, x, y, w, h, col), (g.fillStyle = dark); for (let k = y + 3; k < y + h - 1; k += step) g.fillRect(x, k, w, 1.5); };
const grille = (g, x, y, w, h) => { box(g, x, y, w, h, '#34383a'); (g.fillStyle = '#6f7476'); for (let k = 0; k <= 8; k++) g.fillRect(x + (w * k) / 8 - 1, y, 2.5, h); for (let k = 0; k <= 3; k++) g.fillRect(x, y + (h * k) / 3 - 1, w, 2.5); };
const posters = (g, x, y, w, h, seed) => { const r = dice(seed); for (let k = 0; k < 6; k++) { const a = x + (k % 3) * w * 0.33, b = y + (k > 2 ? h * 0.5 : 0) + 5 * r(); box(g, a, b, w * 0.31, h * 0.46, ['#dfe3e0', '#79b9c4', '#e9e7df', '#3a3d42', '#cfd8d6', '#8cc3cb'][k]); for (let j = 0; j < 4; j++) box(g, a + 4, b + 6 + j * h * 0.1, w * (0.12 + 0.14 * r()), 3, k === 3 ? '#c9c9c4' : '#4a5054'); } };

/** Leaves of a louvred shutter, ajar over a dark room. */
const louvre = (gap) => (g, w, h) => {
  ground(g, w, h, '#d5d7d2'), box(g, 7, 7, w - 14, h - 12, '#17191c'); const b = (w - 14) * (1 - gap) / 2;
  for (const x of [7, w - 7 - b]) slats(g, x, 7, b, h - 12, '#8b949b', '#596168', 6), (g.strokeStyle = '#6a7681'), (g.lineWidth = 3), g.strokeRect(x + 1.5, 8.5, b - 3, h - 15), box(g, x, h * 0.5, b, 5, '#74818c');
  if (gap > 0.2) box(g, w / 2 - 2, 7, 4, h - 12, '#7c8790');
};

function shops(g, w, h) { // 6.2 m by 4.5 m
  const m = w / 6.2, Y = (y) => h - y * m; ground(g, w, h, '#96979b'), stains(g, w, h, 16, 5, ['rgba(70,68,70,.10)', 'rgba(215,215,215,.10)']);
  box(g, 0, 0, 0.85 * m, h, '#c4b79f'), g.save(), g.beginPath(), g.rect(0, 0, 0.85 * m, h), g.clip(), stains(g, 0.85 * m, h, 22, 9, ['rgba(165,120,80,.5)', 'rgba(120,110,98,.4)', 'rgba(225,218,200,.6)']), g.restore();
  tag(g, 0.1 * m, Y(0.75), 0.65 * m, 0.4 * m, '#3f9b83', 3); box(g, 0, 0, w, 0.45 * m, '#77787c');
  for (const x of [0.75, 3.4]) box(g, x * m, Y(3.6), 2.5 * m, 1.05 * m, '#6b6d72'), box(g, x * m + 3, Y(3.6) + 2, 2.5 * m - 6, 1.05 * m - 6, '#c3c5c8'), box(g, x * m + 3, Y(2.66), 2.5 * m - 6, 4, '#9b9da1');
  for (const x of [1.05, 3.7]) slats(g, x * m, Y(2.42), 2.25 * m, 2.42 * m, '#a9a8ae', '#85858c');
  const r = dice(21); for (let k = 0; k < 30; k++) box(g, (1.12 + 1.75 * r()) * m, Y(1.85 - 1.35 * r()), (0.15 + 0.25 * r()) * m, (0.12 + 0.2 * r()) * m, ['#c65aa2', '#d987bd', '#b04a93', '#8dbfd4'][k % 4]);
  tag(g, 1.15 * m, Y(1.8), 2 * m, 0.75 * m, '#efe3ee', 12, 5), tag(g, 1.15 * m, Y(1), 2 * m, 0.6 * m, '#7cc4d8', 14, 4), tag(g, 1.35 * m, Y(2.25), 1.4 * m, 0.28 * m, '#8b3f86', 15);
  box(g, 3.85 * m, Y(2.1), 1.85 * m, 1.35 * m, '#19171d'), tag(g, 3.95 * m, Y(1.95), 1.6 * m, 0.55 * m, '#a653b8', 17, 5), tag(g, 4 * m, Y(1.35), 1.5 * m, 0.5 * m, '#3fa06d', 18, 4), tag(g, 4 * m, Y(0.62), 1.5 * m, 0.4 * m, '#26262b', 19);
  box(g, 0, h - 0.16 * m, w, 0.16 * m, '#7d7a78');
}

function entrance(g, w, h) { // 2.6 m by 3.2 m
  const m = w / 2.6, Y = (y) => h - y * m; ground(g, w, h, '#a9c6cf'), box(g, 0.3 * m, Y(2.95), 2 * m, 2.95 * m, '#e9e0b9'), box(g, 0.55 * m, Y(2.7), 1.5 * m, 2.7 * m, '#d3c99f');
  box(g, 0.75 * m, Y(2.45), 1.05 * m, 2.3 * m, '#7f8b96'), box(g, 0.85 * m, Y(2.35), 0.85 * m, 0.4 * m, '#2c3238'), box(g, 0.85 * m, Y(1.85), 0.85 * m, 0.85 * m, '#3a424a'), box(g, 0.85 * m, Y(0.9), 0.85 * m, 0.6 * m, '#6c7883');
  box(g, 0.3 * m, Y(0.15), 2 * m, 0.15 * m, '#b7b2a6');
}

function yard(g, w, h) { // 7.3 m by 4.6 m: the lived-in half on the square
  const m = w / 7.3, Y = (y) => h - y * m; ground(g, w, h, '#d8cbb0'), stains(g, w, h, 26, 31, ['rgba(190,160,130,.22)', 'rgba(235,228,210,.35)', 'rgba(150,140,120,.14)']);
  const r = dice(8); for (let k = 0; k < 24; k++) box(g, w * r(), Y(0.55 * r()), 20 + 45 * r(), 8 + 16 * r(), ['#8a4a37', '#9b5c45', '#a39680'][k % 3]);
  for (const x of [1.95, 5]) { box(g, (x - 0.2) * m, Y(4.25), 1.75 * m, 2.1 * m, '#e6e2d6'), slats(g, x * m, Y(4.1), 1.35 * m, 1.95 * m, '#8b939a', '#565e66', 6), box(g, (x + 0.65) * m, Y(4.1), 3, 1.95 * m, '#4d5863'); }
  slats(g, 2.05 * m, Y(1.55), 1.4 * m, 1.3 * m, '#7b8288', '#4b5157', 6), grille(g, 5.35 * m, Y(1.95), 1 * m, 1.95 * m);
  (g.strokeStyle = '#26272a'), (g.lineWidth = 5), g.beginPath(); for (let k = 0; k <= 14; k++) { const a = (k / 14) * 6.283, q = k % 2 ? 1 : 0.86; g[k ? 'lineTo' : 'moveTo']((4.25 + 0.62 * q * Math.cos(a)) * m, Y(1.25 + 0.42 * q * Math.sin(a))); } g.stroke(), tag(g, 3.85 * m, Y(1.5), 0.85 * m, 0.45 * m, '#26272a', 41, 5);
  box(g, 7.02 * m, Y(2), 0.16 * m, 0.16 * m, '#2f4f86');
}

function workshop(g, w, h) { // 7.8 m by 4.6 m: the shut shop round the corner
  const m = w / 7.8, Y = (y) => h - y * m; ground(g, w, h, '#918f8c'), stains(g, w, h, 24, 51, ['rgba(60,58,60,.10)', 'rgba(205,200,195,.10)']);
  box(g, 0.35 * m, Y(3.95), 1.35 * m, 1.35 * m, '#7b797d'), box(g, 0.45 * m, Y(3.35), 0.75 * m, 0.5 * m, '#b9b8b4'), slats(g, 0.5 * m, Y(3.3), 0.5 * m, 0.4 * m, '#8e8e8b', '#5b5b5a', 5);
  grille(g, 0.4 * m, Y(2.45), 1.25 * m, 1.25 * m), grille(g, 0.4 * m, Y(1.05), 1.25 * m, 1 * m);
  box(g, 3.2 * m, Y(3.95), 3.05 * m, 1.2 * m, '#747276'), box(g, 3.27 * m, Y(3.88), 2.91 * m, 1.06 * m, '#a19c98');
  box(g, 3.4 * m, Y(2.55), 2.8 * m, 2.55 * m, '#5d5b5f'), slats(g, 3.48 * m, Y(2.47), 2.64 * m, 2.47 * m, '#8d8a8c', '#6f6c70');
  tag(g, 3.55 * m, Y(2.3), 2.4 * m, 0.45 * m, '#4a3b56', 61, 6), tag(g, 3.6 * m, Y(1.75), 2.4 * m, 0.75 * m, '#3f9a68', 62, 7), tag(g, 3.7 * m, Y(1.65), 2.2 * m, 0.4 * m, '#6e2736', 63, 4), tag(g, 3.6 * m, Y(1.15), 2.4 * m, 0.4 * m, '#6e2736', 64, 4), tag(g, 3.6 * m, Y(0.6), 2.4 * m, 0.4 * m, '#c4b391', 65, 5);
  posters(g, 2.1 * m, Y(1.8), 1.25 * m, 0.9 * m, 71), tag(g, 2.2 * m, Y(2.2), 0.8 * m, 0.4 * m, '#3aa07a', 72, 4), tag(g, 2.15 * m, Y(0.7), 1.1 * m, 0.5 * m, '#3a393d', 73);
  g.save(), g.beginPath(), g.rect(6.45 * m, 0, 1.35 * m, h), g.clip(), stains(g, w, h, 60, 81, ['rgba(180,165,140,.35)', 'rgba(110,95,80,.25)']), g.restore();
  tag(g, 6.5 * m, Y(1.7), 0.5 * m, 0.9 * m, '#b2436d', 82), tag(g, 7.1 * m, Y(1.95), 0.55 * m, 1.1 * m, '#5a4a94', 83);
}

function leaves(g, w, h) {
  ground(g, w, h, '#46592f'); const r = dice(91);
  for (let k = 0; k < 260; k++) (g.fillStyle = ['#5f7a3f', '#38491f', '#748a4c', '#2c3a1c'][k % 4]), g.beginPath(), g.ellipse(w * r(), h * r(), 5, 2.5, 3 * r(), 0, 7), g.fill();
}

const WHITE = 0xf0f1ec, SLAB = 0xc9c7be, BLUE = 0xa5c3cc, IRON = 0x34383a;
const F1 = 4.8, F2 = 8.2, F3 = 11.6, TOP = 15;
const win = (front, u, floor, name = 'ajar', wide = 1.15) => [front, u, u + wide, floor + 0.85, floor + 2.6, 0.05, name];
const door = (front, u, floor, name = 'open') => [front, u, u + 1.2, floor + 0.05, floor + 2.6, 0.05, name];
const old = {
  name: 'liosion-h13 old', at: AT, seed: 26517, levels: 3, gf: F1, fh: 3.4, back: 0, first: 1, paint: WHITE, slab: [0.25, SLAB], worn: 0.3,
  ring: [[12.6, 2.8, 2], [10.2, 3.6, 2], [11.3, 6.7, 2], [14, 5.8, 2], [15.8, 10.9, 0], [1.1, 16.1, 1], [-3.8, 1.7, 1], [10.4, -3.4, 0]],
  frames: { L: { wall: 5 }, Q: { wall: 6 }, l1: { wall: 5, from: [9.7, 0], to: [9.7, 1.2] }, q1: { wall: 6, from: [7.6, 0], to: [7.6, 1.2] } },
  storeys: { 5: [[15.21, 'blind']], 6: [[15.09, 'blind']] },
  plain: [['L', 0, 6.2, -0.8, F1, 0, 0x96979b], ['L', 6.2, null, -0.8, F1, 0, WHITE, 0.4], ['Q', 0, 7.3, -0.8, F1, 0, 0xd8cbb0, 0.6], ['Q', 7.3, null, -0.8, F1, 0, 0x918f8c, 0.5]],
  boxes: [
    // The fourth storey stands only over the far end of the Λιοσίων front.
    ['L', 6.3, 15.1, F3, TOP, -9, 0.01, WHITE], ['L', 6.2, 15.14, TOP, TOP + 0.18, -9.05, 0.14, SLAB], ['L', 9.2, 13.8, F3 + 0.45, F3 + 0.6, 0, 0.45, SLAB],
    ['L', 0, 6.3, F3, F3 + 0.75, -0.25, 0.01, WHITE], ['Q', 0, 15.05, F3, F3 + 0.75, -0.25, 0.01, WHITE], ['Q', 14.3, 15.05, F3 + 0.75, F3 + 1.15, -0.25, 0.01, WHITE],
    ['L', -1.3, 6.1, F1 - 0.3, F1, 0, 1.3, SLAB], ['L', 6.1, 9.7, F1 - 0.24, F1, 0, 0.85, SLAB], ['Q', 7.6, 15.1, F1 - 0.3, F1, 0, 1.3, SLAB],
    ['L', -1.25, 9.7, F2 - 0.26, F2, 0, 1.25, SLAB], ['Q', 7.6, 15.1, F2 - 0.26, F2, 0, 1.25, SLAB], ['Q', 0, 7.6, F2 - 0.12, F2 + 0.04, 0, 0.14, SLAB], ['L', 9.7, 15.1, F2 - 0.12, F2 + 0.04, 0, 0.12, SLAB],
    ['L', 8.95, 15.1, 0.95, 1.2, 0, 0.05, BLUE], ['L', 8.95, 15.1, -0.8, 0.25, 0, 0.05, BLUE], ['L', 14.75, 15.1, 0.25, F1, 0, 0.06, BLUE],
    ...[9.45, 12].flatMap((u) => [['L', u, u + 0.2, 1.2, 3.6, 0, 0.05, BLUE], ['L', u + 1.3, u + 1.5, 1.2, 3.6, 0, 0.05, BLUE], ['L', u, u + 1.5, 3.6, 3.8, 0, 0.05, BLUE], ['L', u - 0.05, u + 1.55, 1.55, 1.65, 0, 0.16, SLAB]]),
    ...[1.55, 4.65].flatMap((u) => [['Q', u, u + 2.2, 1.98, 2.16, 0, 0.55, 0xcfc4ab]]), ['Q', 5.1, 6.7, 1.9, 1.96, 0, 0.7, 0x6d7378],
    ...[1.6, 4.7].flatMap((u) => [['Q', u, u + 2.1, 2.16, 2.42, 0.12, 0.5, 0x4a5f35], ['Q', u + 0.3, u + 0.9, 2.42, 2.56, 0.15, 0.45, 0x55693b], ['Q', u + 1.2, u + 1.85, 2.42, 2.52, 0.18, 0.47, 0x43572f]]),
    ...[2.1, 5.2].flatMap((u) => [['Q', u - 0.1, u + 1.25, F1 + 0.75, F1 + 0.85, 0, 0.14, SLAB], ['Q', u - 0.1, u + 1.25, F2 + 0.75, F2 + 0.85, 0, 0.14, SLAB]]),
    ...[9.65, 12.15].flatMap((u) => [['L', u - 0.1, u + 1.25, F1 + 0.75, F1 + 0.85, 0, 0.14, SLAB], ['L', u - 0.1, u + 1.25, F2 + 0.75, F2 + 0.85, 0, 0.14, SLAB]]),
  ],
  rails: [
    ['L', -1.25, 6.1, F1, 0.85, 1.24, 'bars', IRON], ['L', 6.1, 9.7, F1, 0.85, 0.8, 'bars', IRON], ['l1', 0, 0.8, F1, 0.85, 0, 'bars', IRON], ['Q', 7.6, 16.3, F1, 0.85, 1.24, 'bars', IRON], ['q1', 0, 1.2, F1, 0.85, 0, 'bars', IRON],
    ['L', -1.2, 9.7, F2, 0.85, 1.19, 'bars', IRON], ['l1', 0, 1.2, F2, 0.85, 0, 'bars', IRON], ['Q', 7.6, 16.3, F2, 0.85, 1.19, 'bars', IRON], ['q1', 0, 1.2, F2, 0.85, 0, 'bars', IRON],
  ],
  boards: [
    ['L', 0.02, 6.2, 0, 4.48, 0.06, 'shops'], ['L', 6.3, 8.9, 0, 3.2, 0.06, 'entrance'], ['Q', 0.02, 7.28, 0, 4.6, 0.06, 'yard'], ['Q', 7.32, 15.07, 0, 4.48, 0.06, 'workshop'],
    ['L', 9.65, 10.75, 1.65, 3.6, 0.04, 'ajar'], ['L', 12.2, 13.3, 1.65, 3.6, 0.04, 'shut'], ['L', 9.65, 10.75, 0.3, 0.9, 0.04, 'cellar'], ['L', 12.2, 13.3, 0.3, 0.9, 0.04, 'cellar'],
    ['Q', 1.58, 3.72, 1.88, 2.42, 0.57, 'leaves'], ['Q', 4.68, 6.82, 1.98, 2.42, 0.57, 'leaves'],
    ...[F1, F2].flatMap((y, k) => [door('L', 1.5, y, k ? 'ajar' : 'open'), door('L', 4.2, y, 'open'), door('L', 6.95, y, k ? 'shut' : 'open'), win('L', 9.65, y, k ? 'ajar' : 'shut'), win('L', 12.15, y, k ? 'shut' : 'open')]),
    ...[7, 9.65, 12.15].map((u, k) => win('L', u, F3, ['ajar', 'shut', 'ajar'][k])),
    ...[F1, F2].flatMap((y, k) => [win('Q', 2.1, y, k ? 'ajar' : 'open'), win('Q', 5.2, y, 'ajar'), door('Q', 8.6, y, k ? 'open' : 'shut'), door('Q', 11.7, y, 'ajar')]),
  ],
  pictures: { shops: [620, 448, shops], entrance: [260, 320, entrance], yard: [660, 418, yard], workshop: [700, 405, workshop], ajar: [104, 170, louvre(0.18)], open: [104, 170, louvre(0.45)], shut: [104, 170, louvre(0.02)], leaves: [210, 50, leaves], cellar: [100, 55, (g, w, h) => grille(g, 0, 0, w, h)] },
  street: [['clear', 'L', 7.9, 4.6, 1.5, 'tree'], ['mulberry', 'L', 12.4, 4.4, 0.6], ...[-0.5, 2.6, 10.6, 14.6].map((u) => ['bollard', 'L', u, 4.8]), ...[8.6, 11.6, 14.2].map((u) => ['bollard', 'Q', u, 1.5])],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_19': { 26517: old } };
