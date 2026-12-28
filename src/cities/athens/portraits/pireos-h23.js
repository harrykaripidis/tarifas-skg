// The ΚΡΗΝΗ block on Πειραιώς. Measured on Mapillary 156589810137056, 168187565607274, 1663541473994991, 1296621934198789, 1080328869211942 and 448288746986760 (February 2022).
// The photos of the side street lie some 3 m off the map, so widths there are shares of the whole wall and not metres read off.
import { BIG, DOOR, SMALL, ground, says } from './draw.js';

const AT = [-2686, 510];
const RED = '#c4203c';
const flames = (g, x, y, s, cols) => { g.lineWidth = s * 0.12; cols.forEach((c, k) => { const X = x + (k - 1) * s * 0.52, t = k === 1 ? 1.15 : 0.9; g.strokeStyle = c; g.beginPath(), g.moveTo(X, y - s * 0.55 * t), g.bezierCurveTo(X + s * 0.5, y + s * 0.1, X + s * 0.35, y + s * 0.5, X, y + s * 0.5), g.bezierCurveTo(X - s * 0.35, y + s * 0.5, X - s * 0.5, y + s * 0.1, X, y - s * 0.55 * t), g.stroke(); }); };
const WHITE3 = ['#f4f1f0', '#f4f1f0', '#f4f1f0'];

function big(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#4c4a80'), f.addColorStop(1, '#7fa3b8'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = RED), g.beginPath(), g.roundRect(w * 0.18, h * 0.1, w * 0.65, h * 0.8, h * 0.16), g.fill();
  flames(g, w * 0.335, h * 0.5, h * 0.5, WHITE3), says(g, 'ΚΡΗΝΗ', w * 0.55, h * 0.5, w * 0.29, 'plain', h * 0.62, '#f6f3f2', 800), says(g, 'ΥΔΡΑΥΛΙΚΑ Α.Ε.', w * 0.765, h * 0.74, w * 0.115, 'plain', h * 0.17, '#f6f3f2');
}
const slats = (g, w, h, n) => { ground(g, w, h, '#a39b90'); (g.fillStyle = '#7f776d'); for (let k = 0; k < n; k++) g.fillRect((w * k) / n, 0, 1.5, h); };
const fascia = (text) => (g, w, h) => { slats(g, w, h, 18), says(g, text, w / 2, h * 0.5, w * 0.94, 'plain', h * 0.33, '#2b3c68'); };
const logo = (g, w, h) => { slats(g, w, h, 14), flames(g, w * 0.2, h * 0.48, h * 0.58, ['#b8402f', '#c9632f', '#6f9a35']), says(g, 'ΚΡΗΝΗ', w * 0.66, h * 0.44, w * 0.56, 'plain', h * 0.58, '#24459a', 800), says(g, 'ΥΔΡΑΥΛΙΚΑ Α.Ε.', w * 0.6, h * 0.86, w * 0.4, 'plain', h * 0.17, '#3b3f55'); };

const drop = (g, w, y0, y1) => { (g.fillStyle = RED), g.beginPath(), g.roundRect(w * 0.1, y0, w * 0.8, y1 - y0, [6, 6, w * 0.4, w * 0.4]), g.fill(); const d = y1 - y0; flames(g, w / 2, y0 + d * 0.33, w * 0.38, WHITE3), says(g, 'ΚΡΗΝΗ', w / 2, y0 + d * 0.67, w * 0.7, 'plain', w * 0.21, '#f6f3f2', 800), says(g, 'ΥΔΡΑΥΛΙΚΑ Α.Ε.', w / 2, y0 + d * 0.8, w * 0.5, 'plain', w * 0.07, '#f6f3f2'); };
function tallBanner(g, w, h) {
  ground(g, w, h, '#76a9bd'), drop(g, w, h * 0.02, h * 0.45);
  [['#5fa05a', 'ΘΕΡΜΑΝΣΗ'], ['#8f3f78', 'ΚΛΙΜΑΤΙΣΜΟΣ'], ['#dd8840', 'ΦΥΣΙΚΟ ΑΕΡΙΟ'], ['#3a78b4', 'ΕΙΔΗ ΥΓΙΕΙΝΗΣ']].forEach(([c, t], k) => { const y = h * (0.48 + 0.13 * k); (g.fillStyle = '#e6e6e2'), g.fillRect(0, y - 4, w, 4), (g.fillStyle = c), g.fillRect(0, y, w, h * 0.13 - 4), says(g, t, w / 2, y + h * 0.06, w * 0.88, 'plain', 25, '#f3f1ea'); });
}
function sideBanner(g, w, h) {
  ground(g, w, h, '#8fa5b3'), drop(g, w, h * 0.03, h * 0.7);
  [['#6f9f78', 'ΘΕΡΜΑΝΣΗ'], ['#9a5f80', 'ΚΛΙΜΑΤΙΣΜΟΣ'], ['#c97f5e', 'ΦΥΣΙΚΟ ΑΕΡΙΟ'], ['#5f86ae', 'ΕΙΔΗ ΥΓΙΕΙΝΗΣ']].forEach(([c, t], k) => { const y = h * (0.73 + 0.062 * k); (g.fillStyle = c), g.fillRect(0, y, w, h * 0.055), says(g, t, w / 2, y + h * 0.03, w * 0.8, 'plain', 15, '#eceae4'); });
}

function sonne(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#a9cfe0'), f.addColorStop(1, '#3f8fb8'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  says(g, 'S', w * 0.2, h * 0.42, w * 0.2, 'plain', h * 0.4, '#1f2f6b', 800), says(g, 'NNE', w * 0.72, h * 0.42, w * 0.42, 'plain', h * 0.36, '#1f2f6b', 800);
  (g.strokeStyle = '#d0352c'), (g.lineWidth = 4), g.beginPath(); for (let k = 0; k < 12; k++) { const a = (k * Math.PI) / 6; g.moveTo(w * 0.4 + Math.cos(a) * h * 0.13, h * 0.42 + Math.sin(a) * h * 0.13), g.lineTo(w * 0.4 + Math.cos(a) * h * 0.23, h * 0.42 + Math.sin(a) * h * 0.23); } g.stroke();
  (g.fillStyle = '#d0352c'), g.beginPath(), g.arc(w * 0.4, h * 0.42, h * 0.11, 0, 7), g.fill(), says(g, 'Aktion', w * 0.78, h * 0.72, w * 0.3, 'plain', h * 0.17, '#c22d2d');
}
const solar = (g, w, h) => { ground(g, w, h, '#a9c6d2'); for (let k = 0; k < 6; k++) (g.fillStyle = k === 2 ? '#9c3340' : '#26365e'), g.fillRect(w * (0.05 + 0.155 * k), h * (0.2 + 0.05 * (k % 2)), w * 0.12, h * 0.4), (g.fillStyle = '#e4e8e8'), g.fillRect(w * (0.05 + 0.155 * k), h * 0.16, w * 0.12, h * 0.05); (g.fillStyle = '#33669a'), g.fillRect(0, h * 0.75, w, h * 0.1); };
const nibe = (g, w, h) => { ground(g, w, h, '#9fb0ac'), says(g, 'NIBE', w * 0.6, h * 0.25, w * 0.55, 'slab', h * 0.3, '#a8323a'), (g.strokeStyle = '#a8323a'), (g.lineWidth = 5), g.strokeRect(w * 0.12, h * 0.16, h * 0.16, h * 0.16), says(g, 'ΑΝΤΛΙΕΣ ΘΕΡΜΟΤΗΤΑΣ', w / 2, h * 0.52, w * 0.9, 'slab', h * 0.13, '#2c3138'), (g.fillStyle = '#b02c3a'), g.fillRect(w * 0.08, h * 0.76, w * 0.84, h * 0.15); };
const vaillant = (g, w, h) => { ground(g, w, h, '#9dc4b4'), (g.fillStyle = '#1f7f63'), g.fillRect(w * 0.13, h * 0.13, h * 0.2, h * 0.2), says(g, 'Vaillant', w * 0.6, h * 0.24, w * 0.62, 'plain', h * 0.25, '#1f7f63', 800), (g.fillStyle = 'rgba(30,90,75,.5)'); for (const y of [0.48, 0.6, 0.78]) g.fillRect(w * 0.14, h * y, w * 0.72, h * 0.045); };
const baxi = (g, w, h) => { ground(g, w, h, '#7fb9bd'), says(g, 'BAXI', w * 0.25, h * 0.15, w * 0.38, 'plain', h * 0.17, '#2a5a94', 800), (g.fillStyle = '#e2e8e6'), g.fillRect(w * 0.5, h * 0.2, w * 0.28, h * 0.52), (g.fillStyle = '#6f8a92'), g.fillRect(w * 0.55, h * 0.62, w * 0.18, h * 0.04), (g.fillStyle = '#4b8792'), g.fillRect(w * 0.08, h * 0.82, w * 0.84, h * 0.06); };
const taps = (g, w, h) => { ground(g, w, h, '#92cbbd'); (g.fillStyle = '#2c6b90'), g.fillRect(w * 0.12, h * 0.1, w * 0.6, h * 0.09); for (let k = 0; k < 9; k++) (g.fillStyle = ['#5b686b', '#b3433e', '#dfe5e2'][k % 3]), g.fillRect(w * (0.14 + 0.25 * (k % 3)), h * (0.32 + 0.19 * Math.floor(k / 3)), w * 0.17, h * 0.09); };
const k2 = (g, w, h) => { ground(g, w, h, '#8fc9b9'), says(g, 'K', w * 0.24, h * 0.45, w * 0.36, 'plain', h * 0.72, '#22282b', 800), says(g, '2', w * 0.56, h * 0.45, w * 0.34, 'plain', h * 0.72, '#c03038', 800), (g.fillStyle = '#c03038'), g.fillRect(w * 0.45, h * 0.8, w * 0.5, h * 0.12); };

const ply = (g, w, h) => { ground(g, w, h, '#c98a55'); const c = ['#d08d55', '#c27a43', '#d9a878', '#b9c0bd', '#cf8447', '#d6bda0']; for (let k = 0; k < 22; k++) (g.fillStyle = c[(k * 7 + (k >> 2)) % 6]), g.fillRect((w * k) / 22 + 1, 0, w / 22 - 2, h); };
const panels = (g, w, h) => { ground(g, w, h, '#a9a69e'); (g.fillStyle = '#837f77'); for (let k = 0; k <= 13; k++) g.fillRect((w * k) / 13 - 1, 0, 2, h); (g.fillStyle = 'rgba(110,85,55,.2)'), g.fillRect(0, h * 0.85, w, h * 0.15); };
const gate = (g, w, h) => { ground(g, w, h, '#25221f'); (g.fillStyle = '#6e6458'); for (let x = 2; x < w; x += 9) g.fillRect(x, 0, 3, h); for (const y of [0, 0.48, 0.97]) g.fillRect(0, h * y, w, 5); };

// a railing of the game is too thick for these: the names behind must stay readable
const barred = (draw) => (g, w, h) => { draw(g, w, h), (g.fillStyle = '#c9c6be'); for (let x = 4; x < w; x += 14) g.fillRect(x, 0, 2, h); for (const y of [0.04, 0.5, 0.94]) g.fillRect(0, h * y, w, 3); };
// The offices show almost black glass by day; the rooms of the game would light it up.
function strip(g, w, h) {
  ground(g, w, h, '#2a2623'); const n = 9, b = w / n;
  for (let k = 0; k < n; k++) { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, ['#363a3b', '#434543', '#2f3335'][k % 3]), f.addColorStop(1, '#1b1d1e'), (g.fillStyle = f), g.fillRect(k * b + 3, 5, b - 6, h - 10); if (k % 4 === 1) (g.fillStyle = '#5a5650'), g.fillRect(k * b + 5, 7, b * 0.3, h - 14); }
}

const BAND = 0x9b938a, SIDE = 0xaa9b8f, PALE = 0xc6c6c1, DARK = 0x37332f;
const GF = 5.2, FH = 3.5, sill = [0, 1, 2, 3].map((k) => GF + FH * k), TOP = GF + 4 * FH;
// two courses with a groove between, as the side fronts have them
const ledge = (f, a, b, y, col) => [[f, a, b, y, y + 0.72, 0, 0.55, col], [f, a, b, y + 0.72, y + 0.84, 0, 0.42, 0x6f655c], [f, a, b, y + 0.84, y + 1.6, 0, 0.55, col]];

const krini = {
  name: 'pireos-h23 krini', at: AT, seed: 32682, levels: 5, gf: GF, fh: FH, back: 0, first: 9, paint: PALE, slab: [0.2, BAND],
  ring: [[-2, -2, 1], [13.4, -14.1, 1], [26.2, 2.2, 1], [10.8, 14.3, 1]],
  frames: { F: { wall: 0 }, L: { wall: 1 }, B: { wall: 2 }, R: { wall: 3 } },
  storeys: { 0: [[19.59, 'blind']], 1: [[20.73, 'blind']], 2: [[19.59, 'blind']], 3: [[20.73, 'blind']] },
  worn: { L: 0.45, R: 0.35, F: 0.25, B: 0.5 },
  plain: [['F', 0, null, -0.8, GF, 0, DARK], ['L', 0, null, -0.8, GF, 0, PALE], ['B', 0, null, -0.8, GF, 0, SIDE], ['R', 0, null, -0.8, GF, 0, PALE]],
  panes: [
    ['F', 1.2, 13.6, 0.05, 3.35, 0.05, BIG, SMALL, 6], ['F', 13.7, 16.9, 0.05, 3.35, 0.05, DOOR, SMALL, 2], ['F', 17, 18.5, 0.05, 3.35, 0.05, BIG, SMALL],
  ],
  boxes: [
    ...sill.flatMap((y) => [['F', 0, 19.59, y, y + 1.6, 0, 0.3, BAND], ...ledge('L', 0, 16.4, y, SIDE), ...ledge('R', 4.4, 20.73, y, SIDE)]),
    ['F', 0, 19.59, TOP - 0.02, TOP + 0.7, -0.3, 0.3, BAND], ['L', 0, 16.4, TOP - 0.01, TOP + 0.69, -0.3, 0.55, SIDE], ['L', 16.4, 20.73, TOP - 0.01, TOP + 0.69, -0.3, 0.02, PALE], ['R', 4.4, 20.73, TOP - 0.01, TOP + 0.69, -0.3, 0.55, SIDE], ['R', 0, 4.4, TOP - 0.01, TOP + 0.69, -0.3, 0.02, PALE], ['B', 0, 19.59, TOP - 0.03, TOP + 0.68, -0.3, 0.02, SIDE],
    ['F', 9.45, 10.05, GF, sill[2], 0, 0.12, BAND], ['F', 0, 0.3, GF, TOP, 0, 0.12, PALE], ['F', 19.29, 19.59, GF, TOP, 0, 0.12, PALE],
    ['F', -0.9, 20.5, 3.4, 4.5, 0.02, 1.9, 0xa39b90], ['F', 18.6, 19.59, -0.8, 3.4, 0, 0.35, 0xa9bdb2], ['F', 0, 1.1, -0.8, 3.4, 0, 0.35, 0xa9bdb2],
    ['L', 5, 20.73, 2.72, 3.45, 0, 0.12, 0xd3d2cc], ['L', -0.2, 5, 3.4, 3.95, 0, 1.5, SIDE], ['L', 12.7, 13.6, 2.75, 3.4, 0.12, 0.45, 0xcfcfc8], ['R', 0, 20.73, 2.6, 3.2, 0, 0.12, 0xd3d2cc],
    // the low wall that holds the planted strip off the forecourt
    ['F', 4.1, 4.4, -0.6, 0.75, 2.4, 10.5, 0xb3a28e],
  ],
  rails: [['F', 17.3, 20.3, 0, 0.95, 2.3, 'bars', 0xb9b9b4], ['R', 0.3, 6.5, 0.1, 2.4, 0.3, 'bars', 0xc9c8c2], ['L', 0, 5, 3.95, 0.7, 1.4, 'bars', 0x55504a]],
  boards: [
    ...[0, 1].flatMap((k) => [['F', 0.35, 9.4], ['F', 10.1, 19.25], ['L', 0.3, 16.2], ['R', 4.6, 20.4]].map((w) => [...w, sill[k] + 1.6, sill[k] + FH, 0.05, 'strip'])),
    ['F', 0.4, 19.2, 4.5, 5.18, 0.05, 'strip'], ['R', 5.2, 19.8, 3.3, 5, 0.05, 'strip'], ['L', 8, 10.6, 3.5, 5.1, 0.08, 'dim'], ['L', 10.7, 13.2, 3.5, 5.1, 0.08, 'blinds'],
    ['F', 0.05, 19.54, 13.15, 15.45, 0.42, 'big', 0.3],
    ['F', -0.9, 7.2, 3.41, 4.49, 1.93, 'heat', 0.12], ['F', 7.2, 12.4, 3.41, 4.49, 1.93, 'logo', 0.2], ['F', 12.4, 20.5, 3.41, 4.49, 1.93, 'air', 0.12],
    ['F', 0.35, 19.25, sill[3] + 1.6, TOP, 0.06, 'panels'],
    ['R', 0.1, 4.3, 6.9, 19.6, 0.08, 'tall', 0.1], ['L', 16.5, 20.6, 11.6, 19.3, 0.08, 'side', 0.1],
    ...[2, 3].flatMap((k) => [['R', 4.6, 20.4, sill[k] + 1.6, sill[k] + FH, 0.06, 'ply'], ['L', 0.3, 16.2, sill[k] + 1.6, sill[k] + FH, 0.06, 'ply']]),
    ['L', 13.4, 15.9, 3.5, 5.15, 0.08, 'sonne'], ['L', 16, 20.5, 3.5, 5.15, 0.08, 'solar'], ['L', 0.3, 4.8, 0, 3.35, 0.06, 'gate'],
    ['L', 7.9, 10.5, 0.35, 2.65, 0.08, 'nibe'], ['L', 10.6, 13.2, 0.35, 2.65, 0.08, 'vaillant'], ['L', 13.4, 15.8, 0.35, 2.65, 0.08, 'baxi'], ['L', 15.9, 18.1, 0.35, 2.65, 0.08, 'taps'], ['L', 18.2, 20.55, 0.35, 2.65, 0.08, 'k2'],
    ['L', 5.2, 7.8, 0.35, 2.65, 0.08, 'shut'], ['L', 5.4, 7.7, 3.5, 5.1, 0.08, 'brown'],
  ],
  pictures: {
    big: [900, 106, big], heat: [560, 75, fascia('ΥΔΡΑΥΛΙΚΑ - ΘΕΡΜΑΝΣΗ - ΦΥΣΙΚΟ ΑΕΡΙΟ')], logo: [400, 83, logo], air: [560, 75, fascia('ΚΛΙΜΑΤΙΣΜΟΣ - ΕΙΔΗ ΥΓΙΕΙΝΗΣ - ΠΛΑΚΑΚΙΑ')],
    panels: [400, 40, panels], tall: [200, 605, tallBanner], side: [200, 376, sideBanner], ply: [400, 48, ply], sonne: [250, 165, sonne], solar: [360, 132, solar], gate: [225, 168, gate],
    nibe: [234, 207, barred(nibe)], vaillant: [234, 207, barred(vaillant)], shut: [234, 207, barred((g, w, h) => ground(g, w, h, '#6b5547'))],
    strip: [600, 120, strip], dim: [64, 40, (g, w, h) => { ground(g, w, h, '#8d8a83'), (g.fillStyle = '#2f3130'), g.fillRect(2, 2, w - 4, h - 4); }], blinds: [128, 80, (g, w, h) => { ground(g, w, h, '#c4c2bb'); for (const x of [0, 0.5]) (g.fillStyle = '#7d8380'), g.fillRect(w * x + 5, 5, w / 2 - 10, h - 10); }], baxi: [216, 207, baxi], taps: [198, 207, taps], k2: [212, 207, k2], brown: [32, 32, (g, w, h) => ground(g, w, h, '#6b5547')],
  },
  street: [['clear', 'F', 9.7, 16, 2.5, 'tree'], ['clear', 'F', 17.2, 15.6, 3, 'tree'], ['fan', 'F', 2.6, 6.6, 0.5], ['fan', 'F', 1, 8, 0.45], ['orange', 'F', 0.9, 4.6, 1], ['bush', 'F', 2.9, 9.4, 1], ['bush', 'F', 2.7, 4.2, 1]],
  glows: [['F', 8, 1.4, 4, 3, 2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. The forecourt lies on 7_28, which plants its trees only if it asks for this file too. */
export const PORTRAITS = { '7_28': {}, '7_29': { 32682: krini } };
