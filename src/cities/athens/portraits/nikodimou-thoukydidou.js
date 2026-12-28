// Ναυάρχου Νικοδήμου with Θουκυδίδου in Πλάκα. Measured on Mapillary 356387556461280, 383293753711640, 123170376811374, 3097832343866662, 667711134529920, 543401083800567, 498924815309568 and 313748610883127 (April 2022).
// The map draws the plots, not the houses: the white mansion and the yellow house stand back from its line, and their fences run along it.
import { BIG, DOOR, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-340, 200];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const WHITE = 0xf6f3ea, TRIM = 0xf4f2ec, IRON = 0x24262a, RUBBLE = 0x7c705f, PIER = 0xb39a78;
const leaves = (g, x, y, w, h, col, gap) => { ground2(g, x, y, w, h, col); (g.fillStyle = gap); for (let k = y + 5; k < y + h - 3; k += 6) g.fillRect(x + 4, k, w - 8, 2); };
const ground2 = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const vault = (g, x, y, w, h) => { g.beginPath(), g.moveTo(x, y + h), g.lineTo(x, y + w / 2), g.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0), g.lineTo(x + w, y + h), g.closePath(); };
function arch(g, w, h) {
  ground(g, w, h, '#f6f3ea'), vault(g, 4, 4, w - 8, h), (g.fillStyle = '#fbfaf5'), g.fill(), vault(g, 18, 18, w - 36, h), (g.fillStyle = '#b9bbb8'), g.fill();
  g.save(), vault(g, 22, 22, w - 44, h), g.clip(), ground(g, w, h, '#dcdcd6');
  for (let k = 0; k < 4; k++) leaves(g, 24 + ((w - 48) * k) / 4, h * 0.3, (w - 48) / 4 - 3, h * 0.68, '#e6e6e0', '#a9aca8');
  (g.fillStyle = '#8d9290'), g.fillRect(0, h * 0.28, w, 4), g.fillRect(w / 2 - 2, 0, 4, h), g.restore();
}
function portal(g, w, h) {
  ground(g, w, h, '#f6f3ea'), vault(g, 4, 4, w - 8, h), (g.fillStyle = '#fbfaf5'), g.fill(), vault(g, 20, 20, w - 40, h), (g.fillStyle = '#5d2a1f'), g.fill();
  for (const x of [28, w / 2 + 3]) for (const [a, b] of [[0.32, 0.36], [0.72, 0.24]]) ground2(g, x, h * a, w / 2 - 32, h * b, '#7d3c2b'), ground2(g, x + 7, h * a + 7, w / 2 - 46, h * b - 14, a < 0.5 ? '#2a2322' : '#6b3224');
  vault(g, 32, 32, w - 64, w * 0.36), (g.fillStyle = '#2f2624'), g.fill();
}
const shutters = (frame, col, gap, broken) => (g, w, h) => { ground(g, w, h, frame); for (let k = 0; k < 2; k++) leaves(g, 9 + ((w - 14) * k) / 2, 9, (w - 14) / 2 - 4, h - 12, col, gap); if (broken) ground2(g, w * 0.56, h * 0.55, w * 0.3, h * 0.2, '#1d1813'); };
function rubble(g, w, h) {
  ground(g, w, h, '#4a443d'); const r = dice(23);
  for (let y = -4; y < h; y += 13) for (let x = -14 * r(); x < w; ) {
    const a = 12 + 20 * r(), t = y + 5 * r(), b = 10 + 6 * r(); (g.fillStyle = ['#655c51', '#5a5148', '#6f665a', '#625d57', '#5f5548'][(r() * 5) | 0]);
    g.beginPath(), g.moveTo(x + 3 * r(), t + 2 * r()), g.lineTo(x + a * 0.6, t - 2 * r()), g.lineTo(x + a - 1, t + 4 * r()), g.lineTo(x + a - 2 - 3 * r(), t + b), g.lineTo(x + a * 0.3, t + b + 1), g.lineTo(x, t + b - 3 * r()), g.fill(), (x += a);
  }
}
const ribs = (g, w, h, a, b, step) => { ground(g, w, h, a), (g.fillStyle = b); for (let x = 0; x < w; x += step) g.fillRect(x, 0, step * 0.4, h); };
const scrawl = (g, x, y, a, b, n, col, thick, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + b / 2); for (let k = 0; k < n; k++) g.quadraticCurveTo(x + (a * (k + r())) / n, y + b * r() * 1.3, x + (a * (k + 1)) / n, y + b * r()); g.stroke(); };

const mansion = {
  name: 'nikodimou-thoukydidou mansion', at: AT, seed: 27969, levels: 3, gf: 3.6, fh: 4.1, back: 0, first: 9, paint: WHITE, slab: [0.2, TRIM], style: 0,
  ring: [[-22.4, -13.9, 2], [-15.3, -15.3, 2], [-16, -18.4, 2], [-8.57, -19.91, 1], [-5.79, -5.85, 1], [-20.23, -3.04, 2]],
  frames: { T: { wall: 3 }, S: { wall: 4 } },
  storeys: { 3: [[14.33, 'blind']], 4: [[14.71, 'blind']] },
  plain: [['T', 0, null, -0.8, 3.6, 0, 0xefece4], ['S', 0, null, -0.8, 3.6, 0, 0xefece4]],
  panes: [],
  boxes: [
    ['S', 0, 4.3, -0.8, 11.3, 0, 0.45, WHITE], ['S', 4.4, 14.7, 3.38, 3.62, 0, 1.35, TRIM], ['T', 1.6, 5.4, 3.38, 3.62, 0, 1, TRIM],
    ...[1, 1.7, 2.4, 3.1].flatMap((y) => [['S', 4.3, 14.7, y, y + 0.05, 0, 0.03, 0xb9b6ae], ['T', 0, 14.3, y, y + 0.05, 0, 0.03, 0xb9b6ae]]),
    ...[6.2, 9.4, 12.6].flatMap((u) => [['S', u - 1, u + 1, 7.72, 7.9, 0, 0.75, TRIM], ['S', u - 0.8, u - 0.55, 7.25, 7.72, 0, 0.45, TRIM], ['S', u + 0.55, u + 0.8, 7.25, 7.72, 0, 0.45, TRIM], ['S', u - 0.9, u + 0.9, 10.75, 10.95, 0, 0.2, TRIM]]),
    ['T', 1.7, 5.3, 7.72, 7.9, 0, 0.8, TRIM], ['T', 1.9, 2.15, 7.2, 7.72, 0, 0.5, TRIM], ['T', 4.85, 5.1, 7.2, 7.72, 0, 0.5, TRIM],
    ['S', 0, 4.3, 7.45, 7.65, 0.45, 0.6, TRIM], ['T', 0, 1.6, 7.45, 7.65, 0, 0.15, TRIM], ['T', 5.4, 14.3, 7.45, 7.65, 0, 0.15, TRIM], ['T', 0, 0.5, 3.6, 11.3, 0, 0.14, TRIM], ['T', 5.5, 5.75, 3.6, 11.3, 0, 0.14, TRIM], ['T', 1.25, 1.5, 3.6, 11.3, 0, 0.14, TRIM], ['T', 13.8, 14.3, 3.6, 11.3, 0, 0.14, TRIM],
    ...[4.75, 7.8, 11, 14.3].map((u) => ['S', u - 0.17, u + 0.17, 3.62, 11.3, 0, 0.14, TRIM]), ...[3.5, 6.3, 8.4, 10.4, 12].map((u) => ['T', u - 0.85, u + 0.85, 10.75, 10.95, 0, 0.2, TRIM]),
    // the hoops at the kerb
    ...[[1, 3.6], [8.3, 10.4]].flatMap(([a, z]) => [['S', a, z, 0.8, 0.85, 4.1, 4.15, IRON], ['S', a, a + 0.05, -0.3, 0.8, 4.1, 4.15, IRON], ['S', z - 0.05, z, -0.3, 0.8, 4.1, 4.15, IRON]]),
    ['S', -0.1, 14.8, 11.3, 11.8, 0, 0.75, TRIM], ['T', -0.3, 14.3, 11.3, 11.79, 0, 0.55, TRIM], ['S', 0, 14.7, 11.8, 12.5, -0.3, 0.02, TRIM], ['T', 0.3, 14.3, 11.8, 12.49, -0.3, 0.02, TRIM],
    // the round gable over the balcony of the side street, in steps
    ['T', 1.9, 5.1, 12.49, 12.9, -0.3, 0.12, TRIM], ['T', 2.2, 4.8, 12.9, 13.25, -0.3, 0.12, TRIM], ['T', 2.7, 4.3, 13.25, 13.5, -0.3, 0.12, TRIM],
    ['S', 0, 0.55, -0.8, 2.2, 2.7, 3.2, 0xe6e3dc], ['S', 2.8, 3.5, -0.8, 2.5, 2.6, 3.2, 0xcac8c4],
    ['S', 3.5, 4.75, -0.8, 1, 2.85, 3.15, RUBBLE], ['S', 7.7, 9.5, -0.8, 1, 2.85, 3.15, RUBBLE], ['S', 13.2, 16.1, -0.8, 1, 2.85, 3.15, RUBBLE], ['T', -3, 14, -0.8, 1, 1.15, 1.45, RUBBLE],
    ...[[4.75, 5.3, 2.1], [6.9, 7.7, 2.1], [9.5, 10.5, 2.4], [12.3, 13.2, 2.4]].flatMap(([a, z, y]) => [['S', a, z, -0.8, y, 2.65, 3.2, PIER], ['S', a - 0.06, z + 0.06, y, y + 0.14, 2.6, 3.26, 0xcbbfa8]]),
    ['S', 10.5, 12.3, -0.8, 0.25, 2.4, 2.9, 0xcfcabd], ['S', 10.5, 12.3, -0.8, 0.5, 1.9, 2.4, 0xcfcabd], ['S', 10.5, 12.3, -0.8, 0.75, 1.4, 1.9, 0xcfcabd],
  ],
  rails: [
    ['S', 4.4, 14.6, 3.62, 1, 1.3, 'ornate', IRON], ['S', 1.1, 3.3, 4.3, 1, 0.72, 'ornate', IRON], ['T', 1.7, 5.3, 3.62, 1, 0.95, 'ornate', IRON], ['T', 1.75, 5.25, 7.9, 0.95, 0.75, 'ornate', IRON],
    ...[6.2, 9.4, 12.6].map((u) => ['S', u - 0.95, u + 0.95, 7.9, 0.95, 0.7, 'ornate', IRON]),
    ['S', 0.55, 2.8, 0.05, 2.1, 3, 'bars', IRON], ['S', 5.3, 6.9, 0.05, 1.8, 3, 'bars', 0x17181a], ['S', 10.5, 12.3, 0.3, 1.9, 3, 'bars', IRON],
    ['S', 3.5, 4.75, 1, 1.1, 3, 'bars', IRON], ['S', 7.7, 9.5, 1, 1.1, 3, 'bars', IRON], ['S', 13.2, 16.1, 1, 1.1, 3, 'bars', IRON], ['T', -3, 14, 1, 1.1, 1.3, 'bars', IRON],
  ],
  boards: [
    ['S', 1.2, 3.2, 4.3, 7.8, 0.5, 'arch'], ['S', 5.35, 7.05, 3.7, 6.9, 0.05, 'arch'], ['S', 8.55, 10.25, 3.7, 6.9, 0.05, 'portal'], ['S', 11.75, 13.45, 3.7, 6.9, 0.05, 'arch'],
    ...[6.2, 9.4, 12.6].map((u) => ['S', u - 0.65, u + 0.65, 7.95, 10.6, 0.05, 'white']), ['S', 1.55, 2.85, 8.4, 10.8, 0.5, 'white'],
    ['S', 5.5, 6.9, 0.3, 2.9, 0.05, 'arch'], ['S', 11.9, 13.3, 0.3, 2.9, 0.05, 'arch'],
    ['T', 2.65, 4.35, 3.7, 6.9, 0.05, 'arch'], ['T', 7.6, 9.2, 3.9, 6.9, 0.05, 'arch'], ['T', 11.2, 12.8, 3.9, 6.9, 0.05, 'arch'], ...[1, 3.5, 8.4, 12].map((u) => ['T', u - 0.6, u + 0.6, 1.1, 2.9, 0.05, 'white']),
    ...[3.5, 6.3, 8.4, 10.4, 12].map((u) => ['T', u - 0.65, u + 0.65, 7.95, 10.6, 0.05, 'white']),
    ['S', 3.5, 4.75, 0, 1, 3.18, 'rubbleA'], ['S', 7.7, 9.5, 0, 1, 3.18, 'rubbleA'], ['S', 13.2, 16.1, 0, 1, 3.18, 'rubble'], ['T', -3, 2.6, 0, 1, 1.48, 'rubble'], ['T', 2.6, 8.3, 0, 1, 1.48, 'rubble'], ['T', 8.3, 14, 0, 1, 1.48, 'rubble'],
  ],
  pictures: { arch: [170, 320, arch], portal: [170, 320, portal], white: [130, 250, shutters('#f8f7f2', '#dfe0da', '#a5a9a6')], rubble: [420, 90, rubble], rubbleA: [160, 90, rubble] },
  street: [['clear', 'S', 7, 3.6, 6, 'tree'], ['bush', 'T', 0.5, 0.6, 0.9], ['mulberry', 'T', 2.4, 0.6, 0.7], ['mulberry', 'T', 9.5, 0.6, 0.55]],
};

const PINK = 0xecd9c6, SAND = 0xeadfc4;
const roll = (g, w, h) => { ground(g, w, h, '#d9d2c4'), ground2(g, 9, 9, w - 18, h - 14, '#46382f'), (g.fillStyle = '#2d241e'); for (let y = 12; y < h - 6; y += 7) g.fillRect(9, y, w - 18, 2.5); };
const carpet = (g, w, h) => {
  ground(g, w, h, '#33201d'); for (const [m, c] of [[5, '#7d6e57'], [9, '#5a2a2c'], [20, '#75664f'], [24, '#452420']]) ground2(g, m, m, w - 2 * m, h - 2 * m, c);
  const r = dice(9); for (let k = 0; k < 90; k++) ground2(g, 26 + (w - 56) * r(), 26 + (h - 56) * r(), 5, 4, ['#8c7c62', '#2b303b', '#6b4335'][k % 3]);
  (g.fillStyle = '#8f7a5e'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.2, h * 0.24, 0, 0, 7), g.fill(), (g.fillStyle = '#4a2623'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.13, h * 0.16, 0, 0, 7), g.fill();
};
const kilim = (g, x, y, w, h, s) => { const r = dice(s), c = ['#5a2823', '#262c3d', '#8a704a', '#3a1b19', '#94876f']; ground2(g, x, y, w, h, c[(r() * 2) | 0]); for (let k = y + 6; k < y + h - 6; k += 9) for (let a = x + 4; a < x + w - 6; a += 10) ground2(g, a, k, 7, 5, c[(r() * 5) | 0]); };
function showcase(g, w, h) { ground(g, w, h, '#e9e7e0'), ground2(g, 9, 9, w - 18, h - 14, '#1c2222'), kilim(g, w * 0.12, h * 0.35, w * 0.17, h * 0.58, 5), ground2(g, w * 0.46, h * 0.25, w * 0.2, h * 0.5, '#a9905a'), ground2(g, w * 0.49, h * 0.31, w * 0.14, h * 0.38, '#59603f'), kilim(g, w * 0.74, h * 0.45, w * 0.18, h * 0.48, 12), (g.fillStyle = 'rgba(190,215,215,.12)'), g.fillRect(w * 0.3, 9, w * 0.12, h - 18); }
function doorway(g, w, h) { ground(g, w, h, '#17110f'), ground2(g, w * 0.3, h * 0.12, w * 0.3, h * 0.88, '#2b201b'), ground2(g, w * 0.44, h * 0.12, 4, h * 0.88, '#77706a'), kilim(g, 0, 0, w * 0.27, h * 0.86, 3), kilim(g, w * 0.68, h * 0.42, w * 0.32, h * 0.58, 8), kilim(g, w * 0.72, h * 0.05, w * 0.24, h * 0.3, 21); }
function carpets(g, w, h) { ground(g, w, h, '#3d2820'), says(g, 'Oriental Carpets', w * 0.55, h * 0.32, w * 0.78, 'brush', h * 0.36, '#d8b844'), says(g, 'ΧΕΙΡΟΠΟΙΗΤΑ ΧΑΛΙΑ', w * 0.5, h * 0.76, w * 0.88, 'slab', h * 0.2, '#d8b844'); }
function upright(g, w, h) { ground(g, w, h, '#4a2a1f'); [['ORIENTAL CARPETS', 0.24], ['ΧΕΙΡΟΠΟΙΗΤΑ ΧΑΛΙΑ', 0.52], ['ΕΡΓΑ ΤΕΧΝΗΣ', 0.79]].forEach(([t, x]) => { const n = [...t], s = (h * 0.92) / n.length; n.forEach((c, k) => says(g, c, w * x, h * 0.04 + s * (k + 0.5), w * 0.24, 'slab', Math.min(s * 0.95, 17), '#cfab45')); }); }

const flats = {
  name: 'nikodimou-thoukydidou carpets', at: AT, seed: 12078, levels: 4, gf: 4.6, fh: 3.05, back: 1, first: 1, sun: true, paint: SAND, slab: [0.2, 0xcfc6b2],
  flats: { rail: 'bars', iron: 0x3c3f42, cloth: false },
  ring: [[-13.9, 18.2, 2], [-20.5, 20.2, 2], [-23.9, 7.5, 1], [-2, 3.6, 1], [2.4, 16.9, 0], [-8.8, 20.4, 2], [-10.5, 14.9, 2], [-12.1, 15.3, 2], [-13.8, 17.7, 2]],
  frames: { N: { wall: 2 }, E: { wall: 3 } },
  storeys: { 2: [[1, 'blind'], [6.6, 'flats', { deep: 0.95 }], [14.2, 'flats', { deep: 0.95 }], [21.4, 'flats', { deep: 0.95 }], [22.26, 'blind']], 3: [[0.6, 'blind'], [7, 'flats', { deep: 0.95 }], [13.2, 'flats', { deep: 0.95 }], [14.03, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.6, 0, PINK], ['E', 0, null, -0.8, 4.6, 0, PINK]],
  panes: [],
  boxes: [['N', 0, 22.26, -0.8, 0.3, 0, 0.05, 0xcfc9bd], ['E', 0, 14.03, -0.8, 0.3, 0, 0.05, 0xcfc9bd], ['N', 17.8, 18.7, 3.6, 4.2, 0, 0.35, 0xd9d8d0], ['N', 8.1, 8.9, 3.4, 3.95, 0, 0.35, 0xd9d8d0]],
  boards: [
    ...[[1.8, 3.4], [6.4, 7.9], [9.6, 11.3], [13, 14.5], [16.2, 17.7], [19.3, 21]].map(([a, z]) => ['N', a, z, 2.95, 4.3, 0.05, 'roll']),
    ['N', 4.6, 5.3, 3.1, 4.1, 0.05, 'grille'], ['N', 6.8, 9.1, 0.4, 1.25, 0.07, 'low'], ['N', 9.7, 11.3, 0.4, 1.25, 0.07, 'low'], ['N', 14, 15.35, 0.4, 1.9, 0.07, 'showcase', 0.12], ['N', 16.3, 18.8, 0.4, 1.95, 0.07, 'showcase', 0.12],
    ['N', 11.7, 13.6, 0.6, 2.4, 0.07, 'carpet'], ['N', 15.5, 16.15, 0.5, 2.8, 0.09, 'upright'], ['N', 19.1, 21.9, 0, 2.15, 0.07, 'doorway', 0.1], ['N', 19.2, 21.9, 2.2, 2.9, 0.1, 'carpets'],
    ['E', 10.4, 12.4, 1.1, 2.9, 0.05, 'roll'], ['E', 6.6, 8.6, 1.1, 2.9, 0.05, 'roll'], ['E', 2, 4, 1.1, 2.9, 0.05, 'roll'],
  ],
  pictures: {
    roll: [160, 135, roll], carpet: [200, 190, carpet], showcase: [270, 170, showcase], doorway: [300, 230, doorway], carpets: [340, 90, carpets], upright: [84, 290, upright],
    grille: [70, 100, (g, w, h) => { ground(g, w, h, '#d5c8b8'); for (let y = 6; y < h - 10; y += 16) for (let x = 6; x < w - 10; x += 16) ground2(g, x, y, 10, 10, '#5f574f'); }],
    low: [190, 80, (g, w, h) => { ground(g, w, h, '#e4e0d6'), ground2(g, 7, 7, w - 14, h - 12, '#2a3334'), ground2(g, w / 2 - 3, 7, 6, h - 12, '#c9c6bd'); }],
  },
  // thin grey posts, unlike the black bollards that the game has
  rounds: [1, 3.4, 5.8, 8.2, 10.6, 13, 15.4, 17.8].map((u) => ['N', u, 1.1, 0.06, -0.3, 0.7, 0x85888a]),
  glows: [['N', 20.4, 1, 2.4, 1.6, 1.8, 1]],
  street: [['clear', 'N', 11, 1, 11, 'tree']],
};

const PIPE = 0x37493c, RUST = 0x6a4433, DARK = 0x1f3d33, SOOT = 0x34363a, TIN = 0xb4b5b5;
const scaffold = (f, a, z, o, top, n) => [...Array(n + 1).keys()].map((k) => { const u = a + ((z - a) * k) / n; return [f, u - 0.035, u + 0.035, -0.8, top, o - 0.07, o, PIPE]; }).concat([2.8, 4.5, 6.3, 8, 9.8].map((y, k) => [f, a, z, y, y + 0.07, o - 0.15, o - 0.08, k % 2 ? PIPE : RUST]));
function tags(g, w, h) { ribs(g, w, h, '#c3c2bd', '#a9a8a5', 9), scrawl(g, w * 0.5, h * 0.42, w * 0.1, h * 0.3, 7, '#7d5a9c', 7, 31), scrawl(g, w * 0.7, h * 0.3, w * 0.12, h * 0.45, 9, '#26262a', 4, 77), scrawl(g, w * 0.36, h * 0.72, w * 0.15, h * 0.22, 7, '#2b2a2c', 6, 12); }
function mural(g, w, h) {
  ribs(g, w, h, '#b9b8b3', '#a2a19e', 9); g.beginPath(), g.moveTo(0, h * 0.3), g.lineTo(w * 0.42, h * 0.3), g.lineTo(w * 0.52, h * 0.62), g.lineTo(w * 0.44, h), g.lineTo(0, h), (g.fillStyle = '#66733c'), g.fill();
  for (let k = 0; k < 4; k++) (g.fillStyle = '#3d2c58'), g.beginPath(), g.ellipse(w * (0.06 + 0.11 * k), h * 0.66, w * 0.06, h * 0.3, 0.2, 0, 7), g.fill(), (g.strokeStyle = '#a01f35'), (g.lineWidth = 7), g.stroke(), scrawl(g, w * (0.02 + 0.11 * k), h * 0.45, w * 0.08, h * 0.35, 4, '#d9d3da', 3, 41 + k);
  scrawl(g, w * 0.68, h * 0.4, w * 0.12, h * 0.3, 8, '#33323a', 4, 8);
}
const drape = (col, fold, light) => (g, w, h) => { ground(g, w, h, col); const r = dice(63); for (let k = 0; k < 16; k++) { const x = w * r(), a = 3 + 9 * r(); (g.fillStyle = k % 3 ? fold : light), g.beginPath(), g.moveTo(x, 0), g.lineTo(x + a, 0), g.lineTo(x + a * 2 * r(), h), g.lineTo(x - a * r(), h), g.fill(); } };
// The landmark that the game has for 18431 stays as it is. The walls of this portrait lie hidden inside it and only carry what stands round it: fence, pipes and nets.
const works = {
  name: 'nikodimou-thoukydidou scaffold', at: AT, seed: 18431, levels: 2, gf: 4.4, fh: 3, back: 0, first: 9, paint: 0xb39a6e, slab: [0.2, 0xa58d66],
  ring: [[4.28, 2.91, 1], [14.66, 1.17, 1], [16.35, 6.8, 1], [18.9, 15, 2], [21.6, 20.3, 2], [25, 19.3, 0], [25.5, 22.3, 0], [10.3, 25.5, 2], [9.3, 23.3, 1]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, G: { wall: 2 }, W: { wall: 8 } },
  storeys: { 0: [[10.52, 'blind']], 1: [[5.88, 'blind']], 2: [[8.59, 'blind']], 8: [[21, 'blind']] },
  plain: ['N', 'E', 'G', 'W'].map((f) => [f, 0, null, -0.8, 4.4, 0, 0xb59d70]),
  panes: [],
  boxes: [
    ...scaffold('N', -1.4, 11.7, 1.7, 10.6, 5), ...scaffold('E', 0.2, 7.4, 1.5, 10.6, 3), ...scaffold('W', -1.4, 13.6, 1.3, 10.6, 6),
    ['N', -1.5, 11.9, 6.75, 6.87, 1.5, 2.5, 0x5e452e], ['W', -1.7, 13.8, 4.85, 5, 1.1, 2, 0x42251f],
    ['N', -1.55, 11.85, -0.8, 2.5, 1.75, 1.8, TIN], ['E', 0.8, 7.55, -0.8, 2.6, 1.55, 1.6, TIN], ['E', 0.76, 0.81, -0.8, 2.6, 1.6, 2.2, TIN], ['G', 0, 9.38, -0.8, 2.6, 2.1, 2.15, TIN], ['W', -1.75, 13.8, -0.8, 2.5, 1.35, 1.4, TIN],
  ],
  rails: [['N', -1.4, 11.7, 6.9, 3.6, 1.76, 'net', DARK], ['N', -1.4, 9.4, 2.5, 4.2, 1.6, 'net', 0x5b4a36], ['W', -1.5, 13.6, 2.5, 2.3, 1.37, 'net', SOOT]],
  boards: [
    ['E', 0.2, 1.5, 2.6, 10.5, 1.57, 'soot'], ['E', 1.5, 5, 2.6, 10.3, 1.6, 'green'], ['E', 5, 7.4, 2.6, 10.5, 1.57, 'soot'], ['G', 4.6, 8.4, 2.6, 9.4, 2.4, 'green'],
    ['N', 9.6, 11.8, 2.5, 10.4, 1.79, 'dark'], ['N', -1.4, 0.8, 2.5, 5.2, 1.79, 'dark'], ['W', -1.6, 13.6, 5, 10.4, 1.38, 'dark'],
    ['N', -1.55, 11.85, 0, 2.5, 1.83, 'tags'], ['E', 0.8, 7.55, 0, 2.6, 1.63, 'tin'], ['G', 0, 4.7, 0, 2.6, 2.18, 'tin'], ['G', 4.7, 9.38, 0, 2.6, 2.18, 'tin'], ['W', -1.75, 13.8, 0, 2.5, 1.43, 'mural'],
  ],
  pictures: { tags: [700, 131, tags], mural: [700, 112, mural], tin: [340, 140, (g, w, h) => ribs(g, w, h, '#a9acb1', '#8d9096', 9)], green: [160, 320, drape('#174d37', '#103a29', '#205f46')], soot: [90, 320, drape('#33363a', '#26282c', '#44474b')], dark: [260, 260, drape('#1f3d33', '#162d26', '#2b5043')] },
  street: [['clear', 'N', 5, 2, 6, 'tree'], ['orange', 'G', 1.6, 1.2, 1], ['mulberry', 'G', 4, 1.2, 0.6]],
};

const YELLOW = 0xe4bb4c, COPING = 0x85847f;
function reeds(g, w, h) { ground(g, w, h, '#6d5c48'); const r = dice(51); for (let x = 0; x < w; x += 4) ground2(g, x, 5 * r(), 3, h, ['#a08c70', '#8a765c', '#b5a284', '#77654f'][(r() * 4) | 0]); ground2(g, 0, h * 0.3, w, 2, '#4d4032'), ground2(g, 0, h * 0.7, w, 2, '#4d4032'); }
const yellow = {
  name: 'nikodimou-thoukydidou yellow', at: AT, seed: 9554, levels: 3, gf: 3.6, fh: 3.2, back: 0, first: 9, paint: YELLOW, slab: [0.2, 0xd9ae42],
  ring: [[19.2, -21.5, 2], [20.74, -13.14, 1], [7.95, -10.8, 1], [6.4, -19.2, 2]],
  frames: { Y: { wall: 1 }, X: { wall: 2 } },
  storeys: { 1: [[13, 'blind']], 2: [[8.54, 'blind']] },
  plain: [['Y', 0, null, -0.8, 3.6, 0, YELLOW], ['X', 0, null, -0.8, 3.6, 0, YELLOW]],
  panes: [['Y', 4, 6, 0, 2.5, 0.05, DOOR], ['Y', 8, 10, 0.8, 2.5, 0.05, BIG, SMALL], ...[2, 6.1, 10.2].map((u) => ['Y', u, u + 1.4, 7.3, 9.4, 0.04, WINDOW, 0, 1, 2]), ['X', 2, 3.4, 4.3, 5.9, 0.04, WINDOW, 0, 1, 1], ['X', 5.4, 6.8, 4.3, 5.9, 0.04, WINDOW, 0, 1, 1], ['X', 5.4, 6.8, 7.4, 9.3, 0.04, WINDOW, 0, 1, 2]],
  boxes: [
    ['Y', 0, 13, 6.6, 7, 0, 0.9, 0xd9ae42], ['X', 0, 8.54, 6.62, 6.98, 0, 0.5, 0xd9ae42], ['Y', -0.8, 13.6, 10, 10.22, 0, 1.1, 0x9a5a3c], ['X', -0.4, 9.3, 10.01, 10.21, 0, 0.9, 0x9a5a3c], ['Y', 0.1, 0.5, 7, 10, 0.4, 0.8, YELLOW], ['Y', 12.4, 12.8, 7, 10, 0.4, 0.8, YELLOW],
    ...[2, 6.1, 10.2].map((u) => ['Y', u - 0.1, u + 1.5, 4.12, 4.2, 0, 0.12, 0x7a4b2c]),
    ['Y', -2, 3.4, -0.8, 1.5, 3.65, 3.95, RUBBLE], ['Y', -2.02, 3.4, 1.5, 1.68, 3.6, 4, COPING], ['X', 0, 12.4, -0.8, 1.5, 1.65, 1.95, RUBBLE], ['X', 0, 12.4, 1.5, 1.67, 1.6, 2, COPING],
    ...[3.4, 6.1].flatMap((u) => [['Y', u, u + 0.7, -0.8, 2.3, 3.35, 3.98, 0xb9b2a3], ['Y', u - 0.08, u + 0.78, 2.3, 2.5, 3.28, 4.04, 0x8f897d]]), ['Y', 6.8, 15.6, -0.8, 2, 3.7, 3.85, 0x85725a],
  ],
  rails: [['Y', 0, 13, 7, 0.95, 0.85, 'ornate', 0x5a3d2a], ['Y', 4.1, 6.1, 0.1, 1.95, 3.7, 'bars', 0x3b3f40], ['Y', -2, 3.4, 1.68, 1.25, 3.85, 'bars', IRON], ['X', 0, 12.4, 1.67, 1.25, 1.85, 'bars', IRON]],
  hedges: [['Y', -1.6, 3.2, 3.5, 3.2], ['X', 0.4, 11.8, 1.5, 3.2]],
  boards: [...[2, 6.1, 10.2].map((u) => ['Y', u, u + 1.4, 4.2, 5.9, 0.05, 'sash']), ['Y', -2, 3.4, 0, 1.5, 3.98, 'stone'], ['X', 0, 6.2, 0, 1.5, 1.98, 'stone'], ['X', 6.2, 12.4, 0, 1.5, 1.98, 'stone'], ['Y', 6.8, 11.2, 0, 2, 3.88, 'reeds'], ['Y', 11.2, 15.6, 0, 2, 3.88, 'reeds']],
  pictures: {
    stone: [420, 110, rubble], reeds: [360, 160, reeds],
    sash: [130, 160, (g, w, h) => { ground(g, w, h, '#8a5a30'), ground2(g, 5, 5, w - 10, h - 10, '#e9e6dc'); for (const x of [14, w / 2 + 6]) ground2(g, x, 14, w / 2 - 20, h - 28, '#4b585c'); ground2(g, 5, h * 0.45, w - 10, 7, '#e9e6dc'), (g.fillStyle = '#2b2724'); for (let y = h * 0.52; y < h - 8; y += 11) g.fillRect(4, y, w - 8, 2); }],
  },
  street: [['clear', 'Y', 6, 4.6, 8, 'tree'], ['orange', 'Y', 0.8, 2, 1.2], ['mulberry', 'Y', 8, 2.6, 0.6], ['mulberry', 'Y', 13.8, 2.2, 0.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_27': { 27969: mansion, 12078: flats, 18431: works, 9554: yellow } };
