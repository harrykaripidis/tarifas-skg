// Ακαδημίας with Θεμιστοκλέους, measured on panoramas of 2021 to 2025 (Mapillary 2009160343211575, 1625301845019692, 841657305507116, 872612305474077, 870288008889703, 861197340224815, 521641559586573, 360817648965448, 3210096029235631),
// and on 809492985395972, 525425692316725, 331700228951426, 1312230159298123, 1199849917494727 and 667140177687473 for trees, railings and the arcades.
// The number of storeys follows the photographs: the map gives the houses fewer.
import { BIG, CAFE, DOOR, OFFICE, PHARMACY, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-270, -1026];
/** A window deep in a concrete frame. */
const DEEP = 18;
const range = (n) => Array.from({ length: n }, (_, k) => k);
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Swollen letters that say nothing, as on every shutter of the street. */
function swollen(g, x, y, w, h, fill, line, seed, n = 4) {
  const r = dice(seed);
  g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    const a = x + (w * k) / n, b = (w / n) * 1.12, t = y + h * 0.16 * r(), u = y + h * (0.86 + 0.14 * r());
    g.beginPath(), g.moveTo(a + b * 0.2 * r(), u), g.quadraticCurveTo(a - b * 0.15, (t + u) / 2, a + b * 0.25, t), g.quadraticCurveTo(a + b * 0.8, t - h * 0.1, a + b * (0.7 + 0.3 * r()), t + h * 0.35), g.quadraticCurveTo(a + b * 0.5, (t + u) / 2, a + b, t + h * 0.7), g.quadraticCurveTo(a + b * 0.9, u + h * 0.05, a + b * 0.45, u), g.closePath();
    (g.fillStyle = fill), g.fill(), (g.strokeStyle = line), (g.lineWidth = 5), g.stroke();
    g.lineWidth = 3, g.beginPath(), g.moveTo(a + b * 0.35, t + h * 0.3), g.lineTo(a + b * 0.55, t + h * (0.4 + 0.2 * r())), g.stroke();
  }
}
const shutter = (back, dark, ...art) => [230, 220, (g, w, h) => { ground(g, w, h, back); for (let y = 0; y < h; y += 9) (g.fillStyle = dark), g.fillRect(0, y, w, 3); for (const [x, y, a, b, fill, line, seed, n] of art) swollen(g, w * x, h * y, w * a, h * b, fill, line, seed, n); }];

const PEACH = 0xdcc7a6, TRIM = 0xcdbb9c, STONE = 0x9d8c74, IRON = 0x24262a;
/** Rough stones that have lost their plaster. */
function stones(g, w, h) {
  const r = dice(31); ground(g, w, h, '#7d6d58');
  for (let y = 0; y < h; ) { const t = 15 + 13 * r(); for (let x = -10 * r(); x < w; ) { const a = 22 + 40 * r(); (g.fillStyle = ['#a89780', '#94836b', '#b5a68d', '#86765f', '#9f8d72'][Math.floor(5 * r())]), g.beginPath(), g.roundRect(x + 2, y + 2, a - 3, t - 3, 5), g.fill(); x += a; } y += t; }
  (g.fillStyle = 'rgba(50,40,30,.18)'), g.fillRect(0, h * 0.72, w, h * 0.28);
}
function louvres(g, w, h) {
  ground(g, w, h, '#6d3f22');
  for (const x of [0.06, 0.53]) for (const [y, t] of [[0.04, 0.29], [0.36, 0.27], [0.66, 0.3]]) { (g.fillStyle = '#a8683c'), g.fillRect(w * x, h * y, w * 0.41, h * t), (g.fillStyle = '#5a3118'); for (let k = 0.02; k < t - 0.02; k += 0.028) g.fillRect(w * (x + 0.06), h * (y + k), w * 0.29, h * 0.012); }
}
// left end, right end and top of what is open on the ground floor
const HOLES = { A: [[1.3, 2.8, 2.5], [3.8, 5.9, 3.2], [6.4, 8.5, 3.2], [9.2, 11.2, 2.4]], T: [[1.4, 4.3, 2.5], [6.1, 8.6, 3.4], [10.4, 12.7, 3.4], [14.6, 16.8, 3.2]] };
const SEEN = { A: [2.1, 4.75, 7.35, 9.95], T: [3.3, 7.4, 11.6, 15.9] }, LONG = { A: 11.96, T: 19.47 }, RAILED = { A: [[3.7, 8.45]], T: [[2.2, 4.4], [14.8, 17]] };
const sides = ['A', 'T'];
const streetPlate = (name) => [110, 60, (g, w, h) => { ground(g, w, h, '#e8e6dd'), (g.fillStyle = '#1d3a6b'), g.fillRect(3, 3, w - 6, h - 6), says(g, 'ΟΔΟΣ', w / 2, h * 0.26, w * 0.5, 'plain', 14, '#f0eee6'), says(g, name, w / 2, h * 0.65, w * 0.86, 'plain', 22, '#f0eee6'); }];
const old = {
  name: 'akadimias-themistokleous old', at: AT, seed: 23738, levels: 3, gf: 4.6, fh: 3.8, back: 0, first: 9, style: 5, paint: PEACH, worn: 0.4,
  ring: [[-16.2, 29.9, 2], [-22.8, 19.8, 1], [-6.4, 9.3, 1], [0.3, 19.2, 0]],
  frames: { A: { wall: 2 }, T: { wall: 1 } }, storeys: { 2: [[11.96, 'blind']], 1: [[19.47, 'blind']] },
  plain: sides.map((s) => [s, 0, null, -0.8, 4.6, 0, STONE]), panes: [],
  boxes: sides.flatMap((s) => [
    [s, 0, LONG[s], 4.1, 4.45, 0, 0.12, TRIM], [s, 0, LONG[s], 4.45, 4.72, 0, 0.3, TRIM], [s, 0, LONG[s], 8.25, 8.4, 0, 0.08, TRIM], [s, 0, LONG[s], 11.75, 11.95, 0, 0.3, TRIM], [s, 0, LONG[s], 11.95, 12.2, 0, 0.45, 0x6f9c96],
    ...HOLES[s].map(([a, z, t]) => [s, a - 0.15, z + 0.15, t + 0.05, t + 0.35, 0, 0.16, TRIM]),
    ...SEEN[s].flatMap((u) => [4.9, 8.65].flatMap((y) => [[s, u - 0.85, u + 0.85, y + 2.55, y + 2.72, 0, 0.22, TRIM], [s, u - 0.72, u - 0.52, y + 0.05, y + 2.55, 0, 0.07, TRIM], [s, u + 0.52, u + 0.72, y + 0.05, y + 2.55, 0, 0.07, TRIM]])),
    ...SEEN[s].filter((u) => !RAILED[s].some(([a, z]) => u > a && u < z)).flatMap((u) => [5.3, 9.05].map((y) => [s, u - 0.8, u + 0.8, y, y + 0.14, 0, 0.2, TRIM])),
    ...RAILED[s].flatMap(([a, z]) => [4.75, 8.5].flatMap((y) => [[s, a, z, y, y + 0.17, 0, 0.95, TRIM], ...range(z - a > 3 ? 4 : 2).map((k) => { const n = z - a > 3 ? 3 : 1, u = a + 0.2 + (k * (z - a - 0.6)) / n; return [s, u, u + 0.2, y - 0.4, y, 0, 0.6, TRIM]; })])),
  ]),
  rails: [...sides.flatMap((s) => RAILED[s].flatMap(([a, z]) => [4.92, 8.67].map((y) => [s, a + 0.03, z - 0.03, y, 1, 0.9, 'ornate', IRON]))), ['A', -5.5, 0.6, -0.1, 0.95, 6.6, 'bars', IRON], ['A', 5, 11.4, -0.1, 0.95, 6.6, 'bars', IRON]],
  boards: [
    ...[0, 1, 2].map((k) => ['A', k * 3.987, (k + 1) * 3.987, 0, 4.1, 0.03, 'stones']), ...range(5).map((k) => ['T', k * 3.894, (k + 1) * 3.894, 0, 4.1, 0.03, 'stones']),
    ...sides.flatMap((s) => SEEN[s].flatMap((u) => [4.95, 8.7].map((y) => { const door = RAILED[s].some(([a, z]) => u > a && u < z); return [s, u - 0.52, u + 0.52, door ? y : y + 0.5, y + 2.5, 0.06, 'louvres']; }))),
    ['A', 11.32, 11.92, 2.62, 2.98, 0.06, 'plateA'], ['T', 0.3, 0.98, 2.62, 2.98, 0.06, 'plateT'],
    ['A', 1.3, 2.8, 0, 2.5, 0.06, 'walled'], ['A', 3.8, 5.9, 0, 3.2, 0.06, 'sheets'], ['A', 6.4, 8.5, 0, 3.2, 0.06, 'sheets'], ['A', 9.2, 11.2, 0, 2.4, 0.06, 'shop'], ['A', 9.2, 11.2, 2.85, 3.6, 0.06, 'bars'],
    ['T', 1.4, 4.3, 0, 2.5, 0.06, 'dark'], ['T', 1.4, 4.3, 2.9, 3.7, 0.06, 'bars'], ['T', 6.1, 8.6, 0, 3.4, 0.06, 'blue'], ['T', 10.4, 12.7, 0, 3.4, 0.06, 'red'], ['T', 14.6, 16.8, 0, 3.2, 0.06, 'green'],
  ],
  street: [['clear', 'A', 7.7, 6.2, 1.5, 'tree']],
  pictures: {
    plateA: streetPlate('ΑΚΑΔΗΜΙΑΣ'), plateT: streetPlate('ΘΕΜΙΣΤΟΚΛΕΟΥΣ'),
    stones: [300, 310, stones], louvres: [70, 160, louvres], bars: [160, 56, (g, w, h) => { ground(g, w, h, '#20242e'); (g.fillStyle = '#b9b4a6'); for (let k = 1; k < 7; k++) g.fillRect((w * k) / 7, 0, 3, h); for (const y of [0, 0.32, 0.64, 0.95]) g.fillRect(0, h * y, w, 3); }],
    walled: [110, 190, (g, w, h) => { ground(g, w, h, '#d3b98a'); g.strokeStyle = '#3a2f36', g.lineWidth = 3; for (let k = 0; k < 5; k++) g.beginPath(), g.moveTo(w * 0.2, h * (0.35 + 0.1 * k)), g.quadraticCurveTo(w * 0.4, h * (0.22 + 0.1 * k), w * 0.55, h * (0.37 + 0.1 * k)), g.lineTo(w * 0.8, h * (0.33 + 0.1 * k)), g.stroke(); }],
    sheets: [200, 300, (g, w, h) => { ground(g, w, h, '#15120f'); (g.fillStyle = '#8f949a'), g.fillRect(0, h * 0.12, w, h); for (let x = 0; x < w; x += 9) (g.fillStyle = '#6d7278'), g.fillRect(x, h * 0.12, 3, h); (g.lineJoin = 'round'), (g.lineWidth = 9), (g.strokeStyle = '#a63a3c'), (g.fillStyle = '#2fa3b4');
      for (const [x, a, y] of [[0.03, 0.36, 0.5], [0.36, 0.2, 0.46], [0.54, 0.42, 0.52]]) g.beginPath(), g.roundRect(w * x, h * y, w * a, h * (0.93 - y), 16), g.stroke(), g.fill();
      (g.lineWidth = 5), g.beginPath(); for (const [x, a, b] of [[0.15, 0.68, 0.92], [0.27, 0.68, 0.92], [0.21, 0.51, 0.64], [0.68, 0.62, 0.7], [0.68, 0.78, 0.85], [0.84, 0.64, 0.8]]) g.moveTo(w * x, h * a), g.lineTo(w * (x + 0.02), h * b); g.stroke();
      (g.strokeStyle = '#26262a'), (g.lineWidth = 5), g.beginPath(); for (let k = 0; k < 4; k++) g.moveTo(w * (0.08 + 0.23 * k), h * 0.24), g.quadraticCurveTo(w * (0.26 + 0.23 * k), h * 0.2, w * (0.17 + 0.23 * k), h * 0.38), g.quadraticCurveTo(w * (0.05 + 0.23 * k), h * 0.36, w * (0.2 + 0.23 * k), h * 0.29); g.stroke(); }],
    shop: [200, 240, (g, w, h) => { ground(g, w, h, '#e4d8b4'); (g.fillStyle = '#7a4a2a'), g.fillRect(0, 0, w, h * 0.14); swollen(g, 6, h * 0.24, w - 22, h * 0.42, '#efe9d8', '#1d1c1e', 41, 3); (g.fillStyle = '#2d2a2c'), g.beginPath(), g.ellipse(w * 0.5, h * 0.8, 30, 34, 0, 0, 7), g.fill(), (g.fillStyle = '#e4d8b4'), g.fillRect(w * 0.4, h * 0.77, w * 0.2, 10); }],
    dark: [260, 225, (g, w, h) => { ground(g, w, h, '#17181b'); (g.fillStyle = '#3b3129'), g.fillRect(0, 0, w, h * 0.08), g.fillRect(w * 0.49, 0, 6, h); swollen(g, 10, h * 0.2, w - 36, h * 0.62, '#1b1c20', '#d5d7da', 12, 3); }],
    blue: [230, 310, (g, w, h) => door(g, w, h, '#6a4326', [[0.3, 0.2, '#8f86b8', '#2a2442', 5], [0.54, 0.24, '#1c2f38', '#3fa3b8', 9], [0.83, 0.12, '#d9d5cb', '#1f1e20', 15]])],
    red: [210, 310, (g, w, h) => door(g, w, h, '#74492a', [[0.32, 0.17, '#2a2a2e', '#c9c7c2', 23], [0.52, 0.27, '#b8432f', '#201a1a', 27]])],
    green: [200, 290, (g, w, h) => { door(g, w, h, '#8a5a2c', []); (g.fillStyle = '#3f8f4e'), g.fillRect(w * 0.36, h * 0.55, w * 0.16, h * 0.42); swollen(g, 8, h * 0.28, w - 26, h * 0.22, '#33383c', '#a9b4b4', 35, 3); }],
  },
};
/** A wooden door with glass, and what has been sprayed on it. */
function door(g, w, h, wood, art) {
  ground(g, w, h, wood); (g.fillStyle = '#b9ad8a'), g.fillRect(w * 0.08, h * 0.05, w * 0.84, h * 0.17); (g.fillStyle = 'rgba(30,18,10,.55)'); for (const x of [0.08, 0.36, 0.64]) g.fillRect(w * x, h * 0.28, w * 0.26, h * 0.68);
  (g.fillStyle = wood), g.fillRect(w * 0.34, 0, 5, h * 0.24), g.fillRect(w * 0.63, 0, 5, h * 0.24);
  for (const [y, t, fill, line, seed] of art) swollen(g, 6, h * y, w - 22, h * t, fill, line, seed, 4);
}

const GREIGE = 0xcac3b8, ORANGE = 0xd98f1f, WHITISH = 0xdedad0, PANE = 0x59666a;
const LIVE = { A: 18.09, T: 18.64 }, AIRS = [['T', 1.2, 0], ['T', 9, 0], ['T', 12.6, 1], ['T', 5.2, 1], ['T', 16.2, 2], ['T', 8.9, 3], ['T', 1.4, 4], ['A', 1.6, 0], ['A', 8, 1], ['A', 13.9, 0], ['A', 4.7, 2], ['A', 10.9, 3], ['A', 16.8, 2], ['A', 7.8, 5]];
function icons(g, w, h) {
  const r = dice(19); ground(g, w, h, '#2c2a22'); (g.fillStyle = '#c98d2b'), g.fillRect(0, 0, w * 0.09, h), g.fillRect(w * 0.9, 0, w * 0.1, h);
  for (const [y, t] of [[0.28, 0.2], [0.58, 0.32]]) for (let x = w * 0.11; x < w * 0.86; ) { const a = 17 + 14 * r(), b = h * t * (0.75 + 0.25 * r()), top = h * (y + t) - b; (g.fillStyle = ['#c79a3c', '#8d4a2b', '#d9c48c', '#4f6b62'][Math.floor(4 * r())]), g.fillRect(x, top, a, b), (g.fillStyle = '#e3bd62'), g.beginPath(), g.arc(x + a / 2, top + b * 0.32, a * 0.3, 0, 7), g.fill(), (g.fillStyle = '#5b3524'), g.fillRect(x + a * 0.28, top + b * 0.48, a * 0.44, b * 0.45); x += a + 6; }
  (g.fillStyle = '#8b8a80'), g.fillRect(0, h * 0.49, w, 3), g.fillRect(0, h * 0.91, w, 4);
}
const live = {
  name: 'akadimias-themistokleous live', at: AT, seed: 20763, levels: 9, gf: 6.4, fh: 3, back: 0, first: 9, style: 5, paint: GREIGE, worn: 0.3,
  ring: [[-21.2, -15.5, 1], [-11.3, -0.4, 1], [-14.9, 1.9, 2], [-13.3, 4.4, 1], [-28.9, 14.6, 2], [-36.7, 2.7, 2], [-29.7, -1.9, 2], [-33.5, -7.5, 0]],
  frames: { A: { wall: 0 }, T: { wall: 3 }, side: { wall: 1 }, step: { wall: 2 }, shopA: { wall: 0, from: [0.6, -4.4], to: [18.05, -4.4] }, shopT: { wall: 3, from: [0.05, -3.5], to: [18.5, -3.5] }, endA: { wall: 0, from: [18.05, -4.4], to: [18.05, 0] }, endT: { wall: 3, from: [0.05, 0], to: [0.05, -3.5] } },
  storeys: { 0: [[18.06, 'blind']], 3: [[18.64, 'blind']], 1: [[4.27, 'blind']], 2: [[2.97, 'blind']] },
  plain: [...['A', 'T', 'side', 'step'].map((s) => [s, 0, null, 3.6, 6.4, 0, WHITISH]), ['shopA', 0, 6.6, -0.6, 3.65, 0, ORANGE], ['shopA', 6.6, 11, -0.6, 3.65, 0, 0x55504a], ['shopA', 11, 14.2, -0.6, 3.65, 0, 0x3a3634], ['shopA', 14.2, null, -0.6, 3.65, 0, 0x5c2226], ['shopT', 10.6, null, -0.6, 3.65, 0, ORANGE], ['shopT', 7.6, 10.6, -0.6, 3.65, 0, 0x2a2624], ['shopT', 0, 7.6, -0.6, 3.65, 0, 0x8f3a2c], ['endA', 0, null, -0.6, 3.65, 0, 0xb5aea2], ['endT', 0, null, -0.6, 3.65, 0, 0xb5aea2]],
  panes: [
    ...range(8).flatMap((k) => [['A', 0.3, 17.8, 6.4 + 3 * k, 9.4 + 3 * k, 0.03, WINDOW, 0, 6, k + 1], ['T', 0.6, 18.1, 6.4 + 3 * k, 9.4 + 3 * k, 0.03, WINDOW, 0, 6, k + 1]]),
    ['A', 0.1, 18, 3.85, 6, 1.02, BIG, SMALL, 6], ['T', 0.1, 18.5, 3.85, 6, 1.02, BIG, SMALL, 6], ['side', 0.2, 4.1, 3.85, 6, 0.04, BIG, SMALL], ['step', 0.15, 2.8, 3.85, 6, 0.04, BIG, SMALL],
    ['shopA', 7.4, 10.2, 0, 2.7, 0.04, DOOR], ['shopT', 8, 10.2, 0, 2.7, 0.04, DOOR], ['shopA', 14.4, 17.2, 0.1, 2.7, 0.04, BIG, SMALL],
  ],
  boxes: [
    ...['A', 'T'].flatMap((s) => [[s, 0, LIVE[s], 3.55, 3.85, 0, 1, WHITISH], [s, 0.05, LIVE[s] - 0.05, 3.85, 6, 0, 0.98, PANE], [s, 0, LIVE[s], 6, 6.25, 0, 1.12, 0x8a8378], [s, 0, LIVE[s], 30.05, 30.35, 0, 0.6, WHITISH]]),
    ...['A', 'T'].flatMap((s) => range(7).map((k) => [s, 0, LIVE[s], 7.12 + 3 * k, 7.24 + 3 * k, 0, 0.12, 0xb3a596])),
    ...['A', 'T'].flatMap((s) => range(7).map((k) => [s, 0.12 + (k * (LIVE[s] - 0.3)) / 6, 0.18 + (k * (LIVE[s] - 0.3)) / 6, 3.85, 6, 1, 1.06, 0x3a3d3e])),
    ...AIRS.map(([s, u, k]) => [s, u, u + 0.8, 6.65 + 3 * k, 7.15 + 3 * k, 0.14, 0.44, 0xe0ddd5]),
    ...[0.02, 3.5, 7, 10.5, 14, 17.4].map((u) => ['A', u, u + 0.6, -0.7, 3.56, -0.65, -0.03, WHITISH]), ...[0.02, 3.6, 7.2, 10.8, 14.4, 18].map((u) => ['T', u, u + 0.6, -0.7, 3.56, -0.65, -0.03, WHITISH]),
    ['A', 10.5, 11.1, 0, 2.6, -0.64, -0.01, 0x3a8fc4], ['A', 17.4, 18, 0, 2.7, -0.64, -0.01, 0xb5452f],
  ],
  floors: [['A', [[0, 0], [18.09, 0], [18.09, -4.4], [0, -4.4]], 3.58, false, 0xc9c4bb], ['T', [[0, 0], [18.64, 0], [18.64, -3.5], [0, -3.5]], 3.57, false, 0xc9c4bb]],
  boards: [
    ['shopA', 0.5, 3, 0, 2.3, 0.05, 'pipe'], ['shopA', 4, 6.2, 0, 2.3, 0.05, 'moss'], ['shopA', 1, 2.3, 2.42, 3.55, 0.05, 'up', 0.4], ['shopA', 11.3, 13.8, 0, 2.5, 0.05, 'wide'],
    // the icons of a church supplier stand in the windows over the corner
    ['A', 0.18, 3.5, 3.9, 5.95, 1.04, 'icons', 0.25], ['A', 3.6, 6.9, 3.9, 5.95, 1.04, 'icons', 0.25], ['side', 0.25, 4.05, 3.9, 5.95, 0.06, 'icons', 0.25], ['A', 7.2, 13.2, 3.98, 4.4, 1.05, 'green'],
    ['shopT', 15.1, 17.8, 0, 2.3, 0.05, 'moss'], ['shopT', 11.3, 14.2, 0, 2.3, 0.05, 'pipe'], ['shopT', 15.8, 17.1, 2.42, 3.55, 0.05, 'up', 0.4], ['shopT', 0.6, 3.4, 0, 2.5, 0.05, 'wide'], ['shopT', 4.3, 7.1, 0, 2.5, 0.05, 'pipe'],
    ['A', 0.04, 0.6, 0.2, 2.5, 0, 'living'], ['A', 3.52, 4.08, 0.2, 2.5, 0, 'list'], ['A', 7.02, 7.58, 0.2, 2.5, 0, 'living'], ['T', 18.02, 18.58, 0.2, 2.5, 0, 'list'], ['T', 14.42, 14.98, 0.2, 2.5, 0, 'living'], ['T', 10.82, 11.38, 0.2, 2.5, 0, 'list'],
  ],
  pictures: {
    pipe: shutter('#8e938d', '#6b706b', [0.06, 0.24, 0.84, 0.5, '#2b2b2f', '#dfdfd8', 61, 4]), moss: shutter('#7f8f86', '#5d6c64', [0.06, 0.3, 0.84, 0.44, '#4f9c84', '#1c2c28', 67, 3]), wide: shutter('#3f3d3b', '#2c2a29', [0.05, 0.3, 0.86, 0.48, '#4a4846', '#c9c6be', 83, 3]), icons: [330, 204, icons], green: [420, 30, (g, w, h) => { ground(g, w, h, '#59666a'), (g.fillStyle = '#3f9a45'); const r = dice(8); for (let x = 6; x < w - 14; x += 15) if (r() < 0.85) g.fillRect(x, 7, 3, 16), g.fillRect(x, 7 + 13 * r(), 10, 3), g.fillRect(x + 7, 7, 3, 16); }],
    up: [140, 122, (g, w, h) => {
      ground(g, w, h, '#d98f1f'); g.beginPath(); for (let k = 0; k < 6; k++) { const a = (k * Math.PI) / 3; g[k ? 'lineTo' : 'moveTo'](w / 2 + w * 0.48 * Math.cos(a), h / 2 + h * 0.48 * Math.sin(a)); } (g.fillStyle = '#e9e3d5'), g.fill();
      g.lineCap = 'round', g.lineWidth = 11, g.strokeStyle = '#8c2f4c', g.beginPath(), g.moveTo(w * 0.29, h * 0.36), g.lineTo(w * 0.29, h * 0.5), g.arc(w * 0.38, h * 0.52, w * 0.09, Math.PI, 0, true), g.lineTo(w * 0.47, h * 0.36), g.stroke();
      g.strokeStyle = '#dc5a22', g.beginPath(), g.moveTo(w * 0.58, h * 0.8), g.lineTo(w * 0.58, h * 0.44), g.arc(w * 0.67, h * 0.46, w * 0.09, Math.PI, 3 * Math.PI), g.stroke(), (g.fillStyle = '#5c9a3a'), g.beginPath(), g.ellipse(w * 0.72, h * 0.25, 9, 4, -0.6, 0, 7), g.fill();
    }],
    living: [66, 260, (g, w, h) => { ground(g, w, h, '#c9d69a'); (g.fillStyle = '#e8b13a'), g.fillRect(0, 0, w, h * 0.2); says(g, 'Living', w / 2, h * 0.1, w * 0.88, 'comic', 24, '#5b8a2c'); (g.fillStyle = '#5d6b3f'); for (let y = 0.27; y < 0.5; y += 0.05) g.fillRect(w * 0.14, h * y, w * (0.45 + ((y * 100) % 3) * 0.1), 4); [['#8a2f4c', 0.6], ['#dd7a28', 0.7], ['#7fa336', 0.8]].forEach(([c, y], k) => ((g.fillStyle = c), g.beginPath(), g.arc(w * (0.35 + 0.15 * k), h * y, 12, 0, 7), g.fill())); }],
    list: [66, 260, (g, w, h) => { ground(g, w, h, '#dfe3d6'); for (const [y, c] of [[0.03, '#dfa33a'], [0.36, '#7d3a5e'], [0.68, '#c0583a']]) { (g.fillStyle = c), g.fillRect(4, h * y, w - 8, h * 0.28), (g.fillStyle = '#f1ead9'); for (let k = 0; k < 4; k++) g.fillRect(12, h * (y + 0.05 + 0.055 * k), w * (0.65 - 0.12 * (k % 2)), 4); } }],
  },
  street: [['mulberry', 'A', 14.2, 5, 1]],
  glows: [['A', 3, -1.5, 3, 2.4, 1.9, 1.2], ['T', 15.5, -1.2, 3, 2.4, 1.9, 1.2]],
};

const TAN = 0xcabd9e, FRAME = 0xb9b1a0, BLACK = 0x232427;
const WALLS = { A: [18.92, 7], T: [18.32, 7] };
const optic = (g, w, h) => { ground(g, w, h, '#1b1c1f'); says(g, 'ενοραση', w * 0.5, h * 0.36, w * 0.86, 'tech', h * 0.46, '#eceae4'), says(g, 'ΟΠΤΙΚΑ - ΦΑΚΟΙ ΕΠΑΦΗΣ', w * 0.5, h * 0.78, w * 0.8, 'plain', h * 0.21, '#eceae4'); };
const tan = {
  name: 'akadimias-themistokleous tan', at: AT, seed: 11391, levels: 9, gf: 4.4, fh: 3.05, back: 0, first: 9, style: 5, paint: TAN,
  ring: [[37.1, -4.3, 2], [34.3, -2.6, 2], [33, -4.6, 2], [29.9, -2.7, 2], [34.8, 5.2, 0], [20, 14.8, 1], [9.9, -1.2, 1], [15.3, -4.7, 2], [14.2, -6.4, 1], [29.8, -16, 0]],
  frames: { A: { wall: 5 }, N: { wall: 6 }, J: { wall: 7 }, T: { wall: 8 }, shopA: { wall: 5, from: [3.2, -3.2], to: [18.88, -3.2] }, shopN: { wall: 6, from: [0.05, -3.2], to: [3.23, -3.2] }, endN: { wall: 6, from: [0.05, 0], to: [0.05, -3.2] }, endA: { wall: 5, from: [18.88, -3.2], to: [18.88, 0] } },
  storeys: { 5: [[18.92, 'blind']], 6: [[6.43, 'blind']], 7: [[2.02, 'blind']], 8: [[18.32, 'blind']] },
  plain: [['A', 0, null, 3.7, 4.4, 0, TAN], ['N', 0, null, 3.7, 4.4, 0, TAN], ['J', 0, null, -0.8, 4.4, 0, 0xb7a67e], ['T', 0, null, -0.8, 4.4, 0, 0x4a4844], ['shopA', 0, null, -0.6, 3.75, 0, BLACK], ['shopN', 0, null, -0.6, 3.75, 0, BLACK], ['endN', 0, null, -0.6, 3.75, 0, 0x8f8876], ['endA', 0, null, -0.6, 3.75, 0, 0x8f8876]],
  panes: [
    ...['A', 'T'].flatMap((s) => range(8).map((k) => [s, 0, WALLS[s][0], 4.4 + 3.05 * k, 7.45 + 3.05 * k, 0.03, DEEP, 0, WALLS[s][1], k + 1])),
    ['shopA', 4, 7.4, 0.1, 2.55, 0.04, BIG, SMALL], ['shopA', 8.2, 11, 0.1, 2.6, 0.04, BIG, OFFICE], ['shopA', 11.8, 15, 0.1, 2.6, 0.04, BIG, CAFE], ['shopN', 0.3, 2.9, 0.4, 2.55, 0.04, BIG, PHARMACY], ['T', 13.6, 17.6, 0.1, 2.7, 0.04, BIG, SMALL], ['T', 9.4, 12.6, 0, 2.7, 0.04, DOOR],
  ],
  boxes: [
    ...['A', 'T'].flatMap((s) => { const [l, n] = WALLS[s]; return [...range(n + 1).map((k) => { const u = Math.min(l - 0.22, Math.max(0, (k * l) / n - 0.11)); return [s, u, u + 0.22, 4.4, 28.8, 0, 0.45, FRAME]; }), ...range(9).map((k) => [s, 0, l, 4.3 + 3.05 * k, 4.52 + 3.05 * k, 0, 0.5, FRAME]), ...range(8).map((k) => [s, 0.1, l - 0.1, 4.55 + 3.05 * k, 5.35 + 3.05 * k, 0, 0.1, [0xd2b46c, 0xc9ac68, 0xd6bf88][k % 3]])]; }),
    ...[['A', 1.2, 0], ['A', 6.5, 1], ['A', 11.9, 1], ['A', 3.9, 3], ['A', 14.7, 2], ['A', 9.2, 4], ['A', 17.2, 4], ['T', 3.8, 0], ['T', 9.1, 1], ['T', 14.4, 1], ['T', 6.4, 3]].map(([s, u, k]) => [s, u, u + 0.8, 4.65 + 3.05 * k, 5.2 + 3.05 * k, 0.12, 0.42, 0xdcd9d0]),
    ...[0.02, 4.4, 9, 13.6, 18.3].map((u) => ['A', u, u + 0.58, -0.7, 3.72, -0.6, -0.02, 0xa9a49a]), ...[0.02, 3].map((u) => ['N', u, u + 0.55, -0.7, 3.72, -0.6, -0.02, 0xa9a49a]),
    ...[0.1, 4.4, 8.6, 12.8, 17.7].map((u) => ['T', u, u + 0.6, -0.7, 4.3, 0, 0.14, 0x9a958b]),
    // the signs at right angles to the wall
    ['N', 0.05, 0.25, 4.9, 7.3, 0, 1.1, 0x55524d],
  ],
  floors: [['A', [[0, 0], [18.92, 0], [18.92, -3.2], [0, -3.2]], 3.72, false, 0xb9a26f], ['N', [[0, 0], [6.43, 0], [6.43, -3.2], [0, -3.2]], 3.71, false, 0xb9a26f]],
  boards: [
    ['shopA', 0.05, 3.5, 2.65, 3.7, 0.05, 'optic', 0.35], ['shopN', 0.1, 3.12, 2.65, 3.7, 0.05, 'optic', 0.35], ['shopA', 0.4, 3.2, 0, 2.55, 0.05, 'painted'], ['shopA', 3.9, 7.5, 2.7, 3.6, 0.06, 'hair', 0.4], ['A', 7.2, 10.5, 4.6, 5.35, 0.53, 'yellow'], ['shopA', 15.3, 18.2, 0, 2.6, 0.05, 'ochre'],
    ['T', 5.3, 8.3, 0, 2.7, 0.05, 'closed'], ['T', 1, 4.1, 0, 2.7, 0.05, 'closed'],
  ],
  pictures: { optic: [360, 110, optic], painted: shutter('#8b7f78', '#665c57', [0.08, 0.2, 0.8, 0.28, '#b9473a', '#efe6dc', 71, 2], [0.08, 0.54, 0.8, 0.32, '#a9b4b8', '#33363c', 73, 3]), closed: shutter('#5b5a57', '#413f3d'),
    hair: [360, 90, (g, w, h) => { ground(g, w, h, '#a3202a'); says(g, 'ΚΟΜΜΩΤΗΡΙΟ', w * 0.5, h * 0.32, w * 0.86, 'slab', 38, '#f3ece4'); (g.fillStyle = '#f3ece4'), g.beginPath(), g.ellipse(w * 0.5, h * 0.76, 66, 17, 0, 0, 7), g.fill(), says(g, 'Style', w * 0.5, h * 0.77, 110, 'comic', 26, '#a3202a'); }],
    ochre: [160, 150, shutter('#b08a3e', '#86682c', [0.08, 0.34, 0.8, 0.4, '#5d4a86', '#e3d9c4', 29, 3])[2]],
    yellow: [330, 75, (g, w, h) => { ground(g, w, h, '#d6d92f'), says(g, 'ΗΛΑΚΑΤΗ', w / 2, h * 0.54, w * 0.9, 'plain', h * 0.72, '#2f7a3a'); }] },
  street: [['plane', 'A', 3.6, 4.2, 0.85]],
  rails: [['A', 2.5, 18.6, -0.1, 0.95, 4.75, 'bars', IRON]],
  glows: [['A', 5.5, 0.4, 3, 2.2, 2, 1.7], ['N', 3.4, 0.4, 2.6, 2, 2, 2]],
};

const CHALK = 0xd6d2ca, WINE = 0x6d1f1a;
const TALL = [['T', 24.6, 8], ['M', 4.99, 1], ['A', 8.68, 3]];
const chalk = {
  name: 'akadimias-themistokleous chalk', at: AT, seed: 13170, levels: 9, gf: 5.2, fh: 3, back: 0, first: 9, style: 5, paint: CHALK,
  ring: [[18.2, -33.2, 2], [23.1, -35.6, 0], [28.9, -26.1, 1], [8.2, -12.8, 1], [6.5, -15.4, 1], [2.3, -12.7, 1], [-2.4, -20, 0]],
  frames: { T: { wall: 2 }, J: { wall: 3 }, M: { wall: 4 }, A: { wall: 5 }, in: { wall: 4, from: [2.5, -2.5], to: [29.5, -2.5] }, inA: { wall: 5, from: [0.05, -2.5], to: [6.22, -2.5] }, endA: { wall: 5, from: [0.05, 0], to: [0.05, -2.5] }, endT: { wall: 2, from: [24.55, -5.6], to: [24.55, 0] } },
  storeys: { 2: [[24.61, 'blind']], 3: [[3.11, 'blind']], 4: [[4.99, 'blind']], 5: [[8.68, 'blind']] },
  plain: [...['T', 'J', 'M', 'A'].map((s) => [s, 0, null, 4.3, 5.2, 0, CHALK]), ['in', 0, 13, -0.6, 4.35, 0, WINE], ['in', 13, null, -0.6, 4.35, 0, 0x4b4742], ['inA', 0, null, -0.6, 4.35, 0, WINE], ['endA', 0, null, -0.6, 4.35, 0, 0xbab5ac], ['endT', 0, null, -0.6, 4.35, 0, 0xbab5ac]],
  panes: [
    ...TALL.flatMap(([s, l, n]) => range(8).map((k) => [s, 0.15, l - 0.15, 5.2 + 3 * k, 8.2 + 3 * k, 0.03, WINDOW, 0, n, k + 1])),
    ['in', 0.4, 2.2, 0.1, 3, 0.04, BIG, CAFE], ['in', 3.4, 6.8, 0.1, 3, 0.04, BIG, CAFE], ['in', 7.6, 11.8, 0.1, 3, 0.04, BIG, CAFE], ['in', 15.5, 18.6, 0, 3.6, 0.04, DOOR], ['in', 19.2, 22.8, 0.1, 2.5, 0.04, BIG, SMALL], ['inA', 0.6, 5.6, 0.1, 3, 0.04, BIG, CAFE, 2],
  ],
  boxes: [
    // two thin grey bands to each storey, under and over its windows
    ...[...TALL, ['J', 3.11]].flatMap(([s, l]) => range(8).flatMap((k) => [[s, 0, l, 5.95 + 3 * k, 6.07 + 3 * k, 0, 0.09, 0x9c9a97], [s, 0, l, 7.72 + 3 * k, 7.82 + 3 * k, 0, 0.09, 0x9c9a97]])),
    ...[['T', 2.3, 0], ['T', 5.4, 1], ['T', 11.6, 1], ['T', 14.5, 0], ['T', 20.8, 2], ['T', 8.5, 3], ['T', 17.6, 4], ['T', 2.4, 4], ['A', 2.6, 1], ['A', 5.5, 2]].map(([s, u, k]) => [s, u, u + 0.8, 5.35 + 3 * k, 5.9 + 3 * k, 0.03, 0.4, 0xe6e4de]),
    ...[0.03, 6.1, 12.2, 18.3, 23.9].map((u) => ['T', u, u + 0.65, -0.7, 4.32, -0.7, -0.03, CHALK]), ['M', 0.03, 0.68, -0.7, 4.32, -0.7, -0.03, CHALK], ['A', 0.03, 0.65, -0.7, 4.32, -0.7, -0.03, CHALK],
    // the red joinery of the café
    ...[0, 2.4, 3.2, 7, 7.4, 12.1].map((u) => ['in', u, u + 0.2, 0, 4.2, 0, 0.14, 0x8f2f20]), ['in', 0, 12.3, 3.05, 3.2, 0, 0.14, 0x8f2f20],
    ['M', 0.68, 4.99, 3.2, 4.32, -0.2, -0.05, 0x5f5d5b], ['A', 0.65, 8, 3.3, 4.32, -0.2, -0.05, 0x5f5d5b],
  ],
  floors: [['T', [[0, 0], [24.61, 0], [24.61, -5.6], [0, -5.6]], 4.33, false, 0xb59a63], ['M', [[0, 0], [4.99, 0], [4.99, -2.5], [0, -2.5]], 4.32, false, 0xb59a63], ['A', [[0, 0], [8.68, 0], [8.68, -2.5], [0, -2.5]], 4.31, false, 0xb59a63]],
  hedges: [['T', 1.2, 5.6, -0.4, 0.75], ['T', 7.2, 11.6, -0.4, 0.75]],
  boards: [['M', 1.5, 4.2, 3.22, 4.3, -0.03, 'noire', 0.45], ['A', 5.6, 7.9, 3.32, 4.3, -0.03, 'noire', 0.45], ['A', 1.4, 3.7, 3.32, 4.3, -0.03, 'noire', 0.45], ['in', 12.4, 15.2, 0, 2.3, 0.05, 'closed'], ['in', 12.4, 15.2, 2.45, 3.9, 0.05, 'poster'], ['in', 19.1, 22.9, 2.55, 3.4, 0.06, 'libro', 0.1], ['in', 23.3, 26.9, 0, 2.3, 0.05, 'closed'], ['in', 23.3, 26.9, 2.4, 3.6, 0.06, 'vinyl', 0.1]],
  street: [9.5, 13.5, 17.4, 22.3].map((u, k) => ['plane', 'T', u, 3.2, [0.6, 0.5, 0.55, 0.65][k]]),
  pictures: {
    libro: [320, 72, (g, w, h) => { ground(g, w, h, '#17181a'), says(g, "LIBRO D'ORO", w / 2, h * 0.42, w * 0.84, 'slab', h * 0.46, '#c9b26a'), (g.fillStyle = '#8d8052'), g.fillRect(w * 0.2, h * 0.76, w * 0.6, 4); }],
    vinyl: [300, 100, (g, w, h) => { ground(g, w, h, '#1d1e20'); says(g, 'VINYL', w * 0.34, h * 0.2, w * 0.6, 'plain', h * 0.32, '#e4e2da', 800), says(g, 'RECORDS', w * 0.34, h * 0.5, w * 0.6, 'plain', h * 0.24, '#e4e2da', 800); ['BUY', 'SELL', 'TRADE'].forEach((t, k) => says(g, t, w * 0.84, h * (0.14 + 0.2 * k), w * 0.26, 'plain', h * 0.17, '#e4e2da')); (g.fillStyle = '#e4e2da'), g.fillRect(0, h * 0.68, w, h * 0.32), says(g, 'bowel of noise', w / 2, h * 0.84, w * 0.9, 'slab', h * 0.26, '#1d1e20'); }],
    poster: [200, 104, (g, w, h) => { ground(g, w, h, '#d8d2c0'), (g.fillStyle = '#b8642c'), g.fillRect(8, 6, w - 16, h - 12); for (let k = 0; k < 5; k++) (g.fillStyle = k % 2 ? '#e0b04a' : '#7a2f22'), g.fillRect(18 + 34 * k, 14, 26, 24); (g.fillStyle = '#f0dcb0'); for (let k = 0; k < 4; k++) g.fillRect(30 + 6 * k, 52 + 11 * k, w - 60 - 12 * k, 4); }],
    closed: shutter('#6a6762', '#4d4a46', [0.1, 0.42, 0.76, 0.34, '#3d3f45', '#a9a7a0', 91, 3]),
    noire: [300, 120, (g, w, h) => { ground(g, w, h, '#4b4948'); g.strokeStyle = g.fillStyle = '#eeeae2', g.lineWidth = 5, g.beginPath(), g.arc(w * 0.5, h * 0.3, 21, 0.1, Math.PI - 0.1), g.closePath(), g.fill(), g.beginPath(), g.arc(w * 0.5 + 25, h * 0.36, 8, 0, 7), g.stroke(); for (const d of [-10, 0, 10]) g.beginPath(), g.moveTo(w * 0.5 + d, h * 0.24), g.quadraticCurveTo(w * 0.5 + d + 6, h * 0.16, w * 0.5 + d, h * 0.06), g.stroke(); says(g, 'NOIRE', w * 0.5, h * 0.76, w * 0.8, 'tech', 48, '#eeeae2'); }] },
  glows: [['M', 3, 0.3, 3.4, 2.6, 1.7, 1], ['T', 5, -1.5, 3.6, 2.6, 1.7, 1], ['A', 4, 0.3, 3, 2.6, 1.7, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_22': { 23738: old, 20763: live, 13170: chalk }, '17_22': { 11391: tan } };
