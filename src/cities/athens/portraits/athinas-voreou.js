// Αθηνάς with Βορέου and Πρωτογένους, measured on panoramas of June 2023 and December 2025 (Mapillary 1217147486954982, 1540079520595830, 1554745215857539, 1191666592936745, 1228151805394593, 673935785669756, 1410757459704188,
// 147041455049333, 162003260191896, 642053624178087, 554437629992333, 918106984006652, 788952192884597, 805749600947461, 3543955099216773, 161499913575472, 2072459363092388). Trees hide the upper storeys of Καύκας in all of them.
import { BIG, CAFE, CLOTHES, DOOR, MARKET, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-727, -296], BAND = 6;
const range = (n) => Array.from({ length: n }, (_, k) => k), dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Tags that nobody can read, over whatever is painted already. */
const spray = (g, w, h, inks, seed, n = 5) => {
  const r = dice(seed); g.lineCap = g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    g.strokeStyle = inks[k % inks.length], g.lineWidth = 2 + 4 * r(); let x = w * ((k + 0.2 * r()) / n), y = h * (0.35 + 0.45 * r()); g.beginPath(), g.moveTo(x, y);
    for (let q = 0; q < 5; q++) { const X = x + (w / n) * (0.32 * r() - 0.04), Y = y + h * 0.36 * (r() - 0.5); g.bezierCurveTo(x + 8, y - h * 0.16, X - 10, Y + h * 0.16, X, Y), (x = X), (y = Y); } g.stroke();
  }
};
/** Fat silver letters of no alphabet. */
const piece = (g, w, h, fill, line, seed, n = 4) => {
  const r = dice(seed); g.lineJoin = 'round', (g.lineWidth = Math.max(4, h * 0.035));
  for (let k = 0; k < n; k++) { const x = w * ((k + 0.5) / n), y = h * (0.55 + 0.08 * (r() - 0.5)), a = (w / n) * 0.6, b = h * 0.3; g.beginPath(), g.moveTo(x - a, y + b * r()), g.bezierCurveTo(x - a, y - b * 1.4, x - a * 0.1, y - b * 1.3, x + a * 0.2, y - b * r()), g.bezierCurveTo(x + a * 1.2, y - b, x + a, y + b * 0.6, x + a * 0.5, y + b), g.bezierCurveTo(x, y + b * (0.4 + r()), x - a * 0.4, y + b * 1.2, x - a, y + b * 0.7), (g.fillStyle = fill), g.fill(), (g.strokeStyle = line), g.stroke(), g.beginPath(), g.ellipse(x + a * 0.1, y, a * 0.16, b * 0.2, 0.3, 0, 7), g.stroke(); }
};
const slats = (g, w, h, col, dark, step = 8) => { ground(g, w, h, col); g.fillStyle = dark; for (let y = 0; y < h; y += step) g.fillRect(0, y, w, 2.5); };

/* The bank in the old mansion */
const CREAM = 0xf0dcae, TRIM = 0xf3efe6, MARBLE = 0xb9bbb9, IRON = 0x1f2224;
const mark = (g, x, y, r) => {
  g.strokeStyle = g.fillStyle = '#ffffff', g.lineWidth = r * 0.16, g.beginPath(), g.arc(x, y, r, 0, 7), g.stroke();
  g.lineWidth = r * 0.3, g.beginPath(), g.moveTo(x - r * 0.55, y), g.lineTo(x + r * 0.5, y), g.moveTo(x + r * 0.45, y - r * 0.55), g.lineTo(x - r * 0.1, y), g.lineTo(x + r * 0.45, y + r * 0.6), g.stroke();
  g.beginPath(), g.moveTo(x - r * 0.72, y), g.lineTo(x - r * 0.2, y - r * 0.5), g.lineTo(x - r * 0.2, y + r * 0.5), g.fill();
};
const lintel = (f, u, y, half = 1) => [[f, u - half, u + half, y, y + 0.2, 0, 0.2, TRIM], [f, u - half - 0.12, u + half + 0.12, y + 0.2, y + 0.34, 0, 0.38, TRIM], [f, u - half + 0.05, u - half + 0.27, y - 0.4, y, 0, 0.18, TRIM], [f, u + half - 0.27, u + half - 0.05, y - 0.4, y, 0, 0.18, TRIM]];
// its corner is round: three short walls instead of an edge
const WALLS = [['W', 0.9, 17.65], ['N', 0, 7.47], ['M', 0, 6.61], ['turnW', 0, 0.69], ['turnN', 0, 0.69]];
const bank = {
  name: 'athinas-voreou bank', at: AT, seed: 2592, levels: 2, gf: 6.4, fh: 5.6, back: 0, first: 9, paint: CREAM,
  ring: [[10.28, 6.78, 1], [17.6, 8.3, 1], [22.7, 12.5, 0], [19.8, 17.2, 2], [19.1, 21.1, 2], [20.6, 21.4, 0], [17.9, 25.8, 2], [15.2, 25.4, 2], [15.1, 25.7, 0], [5.9, 23.9, 1], [9.22, 7.48, 1], [9.6, 6.91, 1]],
  frames: { N: { wall: 0 }, M: { wall: 1 }, W: { wall: 9, from: [-0.9, 0], to: [16.77, 0] }, turnW: { wall: 10 }, turnN: { wall: 11 }, bladeL: { wall: 9, from: [0.1, 0.2], to: [0.1, 1.25] }, bladeR: { wall: 9, from: [0.25, 1.25], to: [0.25, 0.2] } },
  storeys: { 0: [[7.48, 'blind']], 1: [[6.61, 'blind']], 9: [[16.75, 'blind']], 10: [[0.69, 'blind']], 11: [[0.69, 'blind']] },
  plain: WALLS.map(([f, a]) => [f, a, null, -0.8, 6.4, 0, CREAM]),
  panes: [['W', 6.75, 8.15, 0, 3.3, 0.05, DOOR]],
  boxes: [
    ...WALLS.flatMap(([f, a, l]) => [[f, a, l, -0.8, 0.95, 0, 0.1, MARBLE], [f, a, l, 11.05, 11.3, 0, 0.12, TRIM]]),
    // the door between its four pilasters, and the gable over it
    ...[4.7, 6.35, 8.2, 9.85].map((u) => ['W', u, u + 0.38, 0, 3.6, 0, 0.26, TRIM]), ['W', 4.55, 10.4, 3.6, 3.95, 0, 0.32, TRIM], ['W', 4.4, 10.55, 3.95, 4.1, 0, 0.48, TRIM], ['W', 6, 8.9, 4.1, 4.3, 0, 0.36, TRIM], ['W', 6.7, 8.2, 4.3, 4.48, 0, 0.36, TRIM],
    ...[['W', 2.2], ['W', 14.1], ['N', 5.7], ['N', 2.1], ['M', 1.9], ['M', 4.5]].flatMap(([f, u]) => lintel(f, u, 3.65)), ['M', 0.95, 2.85, 3.99, 4.14, 0, 0.32, TRIM], ['M', 1.3, 2.5, 4.14, 4.3, 0, 0.3, TRIM], ...[['W', 2.2], ['W', 14.1], ['N', 5.7], ['N', 2], ['M', 1.9], ['M', 4.5]].flatMap(([f, u]) => lintel(f, u, 10.15, 0.85)), ...[4.8, 6.4, 8.2, 9.8].map((u) => ['W', u, u + 0.32, 6.95, 10.2, 0, 0.18, TRIM]), ['W', 4.65, 10.3, 10.2, 10.5, 0, 0.36, TRIM], ['W', 6.3, 8.65, 10.5, 10.72, 0, 0.3, TRIM],
    ['W', 4.5, 10.4, 6.68, 6.95, 0, 1.05, TRIM], ...[4.8, 7.3, 9.8].map((u) => ['W', u, u + 0.28, 6.15, 6.68, 0, 0.65, TRIM]), ['N', 0.6, 3.4, 6.68, 6.95, 0, 1.05, TRIM], ...[0.9, 2.8].map((u) => ['N', u, u + 0.28, 6.15, 6.68, 0, 0.65, TRIM]),
    ['W', 1.02, 1.13, 4.55, 5.85, 0.1, 1.28, 0x1c2f5e],
  ],
  sweeps: [
    { path: [['M', 0], ['M'], ['N'], ['turnN'], ['turnW'], ['W', null]], col: TRIM, profile: [[0, 5.95], [0.1, 5.98], [0.12, 6.4], [0.3, 6.5], [0.32, 6.66], [0, 6.7]] },
    { path: [['M', 0], ['M'], ['N'], ['turnN'], ['turnW'], ['W', null]], col: TRIM, profile: [[0, 11.7], [0.2, 11.8], [0.25, 12], [0.65, 12.15], [0.7, 12.4], [0, 12.45]] },
    { path: [['M', 0], ['M'], ['N'], ['turnN'], ['turnW'], ['W', null]], col: CREAM, profile: [[-0.3, 12.4], [0.05, 12.4], [0.05, 13.1], [-0.3, 13.15]] },
  ],
  rails: [['W', 4.5, 10.4, 6.95, 1, 1, 'ornate', IRON], ['N', 0.6, 3.4, 6.95, 1, 1, 'ornate', IRON]],
  boards: [
    ...[['W', 2.2], ['W', 14.1], ['N', 5.7], ['N', 2.1], ['M', 4.5]].map(([f, u]) => [f, u - 0.85, u + 0.85, 0.75, 3.65, 0.12, 'tall']), ['M', 1.05, 2.75, 0, 3.65, 0.12, 'tall'], ...[5.72, 9.03].map((u) => ['W', u - 0.6, u + 0.75, 0.3, 3.55, 0.06, 'tall']),
    ...[['W', 2.2], ['W', 14.1], ['N', 5.7], ['M', 1.9], ['M', 4.5]].map(([f, u]) => [f, u - 0.72, u + 0.72, 7.75, 10.15, 0.05, 'upper']), ...[5.75, 7.45, 9.05].map((u) => ['W', u - 0.6, u + 0.65, 6.95, 10.2, 0.05, 'upper']), ['N', 1.28, 2.72, 6.95, 10.15, 0.05, 'upper'],
    ['W', 5.7, 9.3, 4.95, 5.6, 0.07, 'letters', 0.12], ['N', 2.1, 5.7, 4.95, 5.6, 0.07, 'letters', 0.12], ['bladeL', 0, 1.05, 4.6, 5.8, 0.02, 'mark', 0.5], ['bladeR', 0, 1.05, 4.6, 5.8, 0.02, 'mark', 0.5],
  ],
  pictures: {
    tall: [130, 222, (g, w, h) => { ground(g, w, h, '#f3efe6'), slats(g, w, h, '#4c5a5e', '#39454a', 7), (g.fillStyle = '#f3efe6'), g.fillRect(0, 0, w * 0.1, h), g.fillRect(w * 0.9, 0, w * 0.1, h), g.fillRect(0, 0, w, h * 0.04), (g.fillStyle = '#2a3034'), g.fillRect(w * 0.2, h * 0.36, w * 0.6, h * 0.64), (g.fillStyle = '#c9d0ce'), g.fillRect(w * 0.24, h * 0.39, w * 0.25, h * 0.58), g.fillRect(w * 0.52, h * 0.39, w * 0.25, h * 0.58); }],
    upper: [104, 176, (g, w, h) => { ground(g, w, h, '#f3efe6'), (g.fillStyle = '#3c464a'), g.fillRect(w * 0.13, h * 0.05, w * 0.74, h * 0.95), (g.fillStyle = '#5b676a'); for (let y = h * 0.09; y < h * 0.96; y += 6) g.fillRect(w * 0.18, y, w * 0.29, 3), g.fillRect(w * 0.53, y, w * 0.29, 3); }],
    letters: plate(360, 65, '#f0dcae', [['ALPHA BANK', 0.52, 'plain', 52, '#3d4a57']]), mark: [120, 137, (g, w, h) => (ground(g, w, h, '#1c2f5e'), mark(g, w / 2, h / 2, w * 0.33))],
  },
  // the street trees are in full leaf in the photographs of December, when the game's mulberries are bare: evergreen kinds stand in for them, here and before the other houses
  street: [['clear', 'W', 3.9, 5.7, 2, 'tree'], ['pine', 'W', 10.4, 5.2, 1], ['pine', 'W', 16.9, 5.2, 1]],
  glows: [['W', 7.4, 1.3, 3, 1.8, 1.9, 2]],
};

/* The office house beyond it, yellow panels between white fins */
const STRAW = 0xe9c983, PIER = 0xe9e6de;
const straw = {
  name: 'athinas-voreou straw', at: AT, seed: 2593, levels: 6, gf: 5.6, fh: 3.35, back: 0, first: 9, paint: 0xe6e2d8,
  ring: [[2.1, 42.9, 1], [5.9, 23.9, 0], [15.1, 25.7, 2], [13.3, 35.1, 2], [21.1, 36.6, 2], [24.6, 30.4, 0], [31.8, 35.2, 2], [22, 52.6, 0], [6.9, 45, 0]],
  frames: { W: { wall: 0 } },
  storeys: { 0: [[19.38, 'blind']] },
  plain: [['W', 0, null, -0.8, 5.6, 0, 0x57504a]],
  panes: [...range(5).map((k) => ['W', 0.4, 19, 6.9 + k * 3.35, 8.75 + k * 3.35, 0.04, BAND, 0, 7, k + 1]), ['W', 1, 4.8, 0, 3.2, 0.04, BIG, CLOTHES, 2], ['W', 6, 9.6, 0, 3.2, 0.04, BIG, SMALL], ['W', 10.8, 14.4, 0, 3.2, 0.04, BIG, CAFE, 2], ['W', 15.4, 18.6, 0, 3.2, 0.04, BIG, CLOTHES]],
  boxes: [...range(5).map((k) => ['W', 0.3, 19.1, 5.75 + k * 3.35, 6.85 + k * 3.35, 0, 0.1, STRAW]), ...range(8).map((k) => ['W', 0.2 + k * 2.68, 0.4 + k * 2.68, 5.6, 22.3, 0, 0.42, PIER]), ['W', 0, 19.38, 5.1, 5.75, 0, 0.4, PIER], ['W', 0, 19.38, 22.2, 23, -0.3, 0.42, PIER], ...range(5).map((k) => ['W', 0.1 + k * 4.68, 0.6 + k * 4.68, -0.8, 5.1, 0, 0.42, PIER])],
  boards: [['W', 0.9, 4.9, 3.3, 4.2, 0.08, 'red', 0.25]],
  pictures: { red: [200, 45, (g, w, h) => { ground(g, w, h, '#a3242a'), (g.fillStyle = '#f0e6d8'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.12 + k * 0.085), h * 0.3, 5, h * 0.4), k % 2 && g.fillRect(w * (0.12 + k * 0.085), h * 0.46, 13, 4); }] },
  glows: [['W', 8, 1.3, 3.4, 2, 1.9, 1.6]],
};

/* The glass office house with the paint shop on its side */
const TAN = 0xddb48c, RUST = 0xcfb48e, SPAN = 0x827d74, NOIR = 0x26282a, UP = range(6).map((k) => 5.9 + k * 3.25);
const swirl = (g, w, h) => { ground(g, w, h, '#4c9e3c'), (g.fillStyle = '#23357c'), g.beginPath(), g.moveTo(0, h), g.lineTo(0, h * 0.74), g.bezierCurveTo(w * 0.4, h * 0.95, w * 0.7, h * 0.9, w, h * 0.55), g.lineTo(w, h), g.fill(); };
const rounded = (g, x, y, w, h, r, col) => { (g.fillStyle = col), g.beginPath(), g.moveTo(x + r, y), g.arcTo(x + w, y, x + w, y + h, r), g.arcTo(x + w, y + h, x, y + h, r), g.arcTo(x, y + h, x, y, r), g.arcTo(x, y, x + w, y, r), g.fill(); };
const leaf = (g, x, y, s) => { g.strokeStyle = '#4c9e3c', g.lineWidth = s * 0.13, g.strokeRect(x - s * 0.42, y - s * 0.55, s * 0.84, s * 0.62), g.beginPath(), g.moveTo(x, y + s * 0.05), g.lineTo(x, y + s * 0.5), g.stroke(); for (const d of [-1, 1]) g.beginPath(), g.ellipse(x + d * s * 0.27, y + s * 0.42, s * 0.24, s * 0.12, -d * 0.5, 0, 7), g.stroke(); };
const vechro = (g, w, h) => { swirl(g, w, h), rounded(g, w * 0.05, h * 0.16, w * 0.52, h * 0.62, 20, '#f2f3f1'), rounded(g, w * 0.6, h * 0.16, w * 0.35, h * 0.62, 20, '#f2f3f1'), leaf(g, w * 0.14, h * 0.44, h * 0.36), says(g, 'VECHRO', w * 0.38, h * 0.42, w * 0.33, 'plain', h * 0.24, '#23357c', 500), says(g, 'PAINTS', w * 0.38, h * 0.65, w * 0.2, 'plain', h * 0.1, '#4c9e3c', 500), says(g, 'ΧΡΩΜΑΤΑ', w * 0.775, h * 0.38, w * 0.3, 'plain', h * 0.17, '#23357c'), says(g, 'ΒΕΡΝΙΚΙΑ', w * 0.775, h * 0.6, w * 0.3, 'plain', h * 0.17, '#23357c'); };
const poster = (roller) => (g, w, h) => {
  swirl(g, w, h), slats(g, w, h * 0.3, '#a3a4a2', '#777876'), (g.strokeStyle = '#b52f35'), (g.lineWidth = 6); for (let x = -w * 0.02; x < w; x += w * 0.24) g.beginPath(), g.ellipse(x + w * 0.12, h * 0.1, w * 0.12, h * 0.16, 0, 0.1, 3.0), g.stroke();
  rounded(g, w * 0.07, h * 0.36, w * 0.86, h * 0.5, 22, '#dfe3e2');
  if (roller) g.save(), g.translate(w * 0.36, h * 0.58), g.rotate(-0.4), (g.fillStyle = '#3f78b8'), g.fillRect(-24, -54, 34, 96), (g.fillStyle = '#c8a04c'), g.fillRect(10, -5, 70, 8), g.restore(); else leaf(g, w * 0.3, h * 0.52, h * 0.16), says(g, 'VECHRO', w * 0.3, h * 0.72, w * 0.4, 'plain', h * 0.075, '#23357c', 500), (g.fillStyle = '#a9b8b4'), g.fillRect(w * 0.58, h * 0.6, w * 0.26, h * 0.2), g.fillRect(w * 0.56, h * 0.5, w * 0.08, h * 0.3);
};
const office = {
  name: 'athinas-voreou office', at: AT, seed: 13372, levels: 7, gf: 5.9, fh: 3.25, back: 0, first: 9, paint: TAN, worn: { E: 0.3, N: 0.4 },
  ring: [[-23.9, -9.5, 1], [-13, -9.3, 1], [-13.4, -6.9, 1], [-8.3, -6.1, 1], [-11.5, 11.9, 0], [-25.8, 9.2, 2], [-24.8, 2.3, 2], [-22, 2.5, 2], [-21.8, 0.3, 2], [-23.6, 0.4, 0]],
  frames: { N: { wall: 0 }, turn: { wall: 1 }, F: { wall: 2 }, E: { wall: 3 }, kF: { wall: 3, from: [15.4, 4], to: [18, 4] }, kR: { wall: 3, from: [18, 4], to: [18, 1.9] }, kB: { wall: 3, from: [18, 1.9], to: [15.4, 1.9] }, kL: { wall: 3, from: [15.4, 1.9], to: [15.4, 4] } },
  storeys: { 0: [[1.2, 'blind'], [10.9, 'blind', { tint: SPAN }]], 1: [[2.43, 'blind']], 2: [[5.16, 'blind']], 3: [[17.4, 'blind', { tint: SPAN }], [18.28, 'blind']] },
  plain: [['N', 0, 8.7, -0.8, 5.9, 0, 0x4c9e3c], ['N', 8.7, null, -0.8, 5.9, 0, 0x4e453f], ['turn', 0, null, -0.8, 5.9, 0, 0x4c9e3c], ['F', 0, null, -0.8, 5.9, 0, 0x5c5650], ['E', 0, null, -0.8, 5.9, 0, 0x5c5650]],
  panes: [
    ...UP.flatMap((y, k) => [['E', 0.35, 17.2, y + 1.1, y + 3.05, 0.04, BAND, 0, 5, k + 1], ['N', 1.4, 10.7, y + 1.1, y + 3.05, 0.04, BAND, 0, 3, k + 1]]),
    ['E', 0.9, 4.2, 0, 3.1, 0.04, BIG, CAFE], ['E', 9.3, 12.6, 0, 3.1, 0.04, BIG, MARKET], ['E', 13.5, 17.3, 0, 3.1, 0.04, BIG, MARKET], ['F', 0.4, 4.4, 0, 3.3, 0.04, BIG, SMALL], ['turn', 0.3, 2.2, 0, 3.2, 0.04, SHOP, SMALL], ['N', 9, 10.5, 0, 2.7, 0.04, DOOR],
  ],
  boxes: [
    ['E', 0, 18.28, 4.85, 6.2, 0, 0.3, RUST], ['F', 0, 5.16, 4.85, 6.2, 0, 0.12, TAN], ['N', 0, 10.9, 5.65, 6.5, 0, 0.12, RUST],
    ...range(6).map((k) => ['E', 0.2 + k * 3.4, 0.34 + k * 3.4, 6.2, 25.3, 0, 0.18, NOIR]), ...range(4).map((k) => ['N', 1.25 + k * 3.15, 1.45 + k * 3.15, 6.5, 25.3, 0, 0.3, NOIR]), ...UP.flatMap((y) => [['E', 0.3, 17.3, y + 2.45, y + 2.52, 0.04, 0.1, NOIR], ['N', 1.4, 10.8, y + 2.45, y + 2.52, 0.04, 0.1, NOIR]]),
    ['E', 0, 18.28, 25.2, 26.1, -0.3, 0.14, TAN], ['F', 0, 5.16, 25.2, 26.1, -0.3, 0.05, TAN], ['N', 0, 10.9, 25.2, 26.1, -0.3, 0.14, TAN],
    ...[0.05, 4.4, 8.6, 12.8, 17.55].map((u) => ['E', u, u + 0.65, -0.8, 4.85, 0, 0.4, 0xd5cec0]), ['F', 4.45, 5.16, -0.8, 4.85, 0, 0.1, 0xd5cec0], ['N', 0, 8.7, -0.8, 0.5, 0, 0.08, 0xa5563f], ['N', 8.8, 10.8, 2.9, 3.1, 0, 1.1, 0x3a322d], ['kF', 0, 2.6, -0.8, 3.06, -2.1, 0, 0x3a4468], ['kF', 0.1, 2.5, 3.06, 3.6, -2, -0.1, 0x232548],
  ],
  rails: [['E', 0, 18.28, 26.1, 0.8, -0.1, 'bars', 0x8a8c8c]],
  street: [['clear', 'E', 16.9, 2.9, 2.4], ['clear', 'E', 5.3, 3.9, 2, 'tree'], ['orange', 'E', 5.5, 3.9, 2.2], ['orange', 'E', 10.8, 3.9, 2.2], ...[1.2, 3.2, 7.4, 9.2, 12.6, 14.2].map((u) => ['bollard', 'E', u, 4.3])],
  // the game's own kiosk has a striped awning; this one is known by its navy tent and the flags for sale
  sweeps: [
    { path: [['kF', 1.3], ['kF'], ['kR'], ['kB'], ['kL'], ['kF', 1.3]], col: 0xd9d8e4, profile: [[0, 3.05], [1.05, 2.5], [1.05, 2.46], [0, 2.95]] },
    { path: [['kF', 1.3], ['kF'], ['kR'], ['kB'], ['kL'], ['kF', 1.3]], col: 0x232548, profile: [[1.03, 2.52], [1.09, 2.52], [1.09, 2.22], [1.03, 2.22]] },
  ],
  boards: [
    ['N', 0, 8.7, 3.65, 5.6, 0.1, 'vechro', 0.3], ['turn', 0, 2.43, 3.65, 5.6, 0.1, 'side', 0.3], ['F', 0.2, 4.4, 3.45, 4.75, 0.08, 'stores', 0.2], ['N', 0.6, 4.1, 0.5, 3.6, 0.06, 'room', 0.12], ['N', 4.8, 8.2, 0.5, 3.6, 0.06, 'roller', 0.12], ['N', 4.12, 4.78, 0.5, 3.6, 0.07, 'scribbled'],
    ['E', 9.3, 12.7, 3.25, 4.75, 0.1, 'orangeWhite', 0.25], ['E', 13.5, 17.4, 3.25, 4.75, 0.1, 'kraft', 0.3], ['E', 0.9, 4.2, 3.25, 4.2, 0.1, 'grey', 0.1], ['E', 5.1, 8.4, 3.2, 3.9, 0.1, 'vive', 0.15], ['E', 5.1, 8.4, 0, 3.15, 0.07, 'pinkTags'],
    ['kF', 0.1, 2.5, 3.08, 3.58, -0.06, 'motion', 0.25], ['kR', 0.1, 2, 3.08, 3.58, -0.06, 'motion', 0.25], ['kL', 0.1, 2, 3.08, 3.58, -0.06, 'motion', 0.25],
    ['kF', 0.05, 2.55, 0.2, 2.4, 0.04, 'flags', 0.1], ['kR', 0.05, 2.05, 0.2, 2.4, 0.04, 'flags', 0.1], ['kL', 0.05, 2.05, 0.2, 2.4, 0.04, 'wares', 0.2], ['kB', 0.05, 2.55, 0.2, 2.4, 0.04, 'wares', 0.2],
  ],
  pictures: {
    vechro: [760, 170, vechro], side: [240, 192, (g, w, h) => { swirl(g, w, h), rounded(g, w * 0.08, h * 0.12, w * 0.84, h * 0.6, 18, '#f2f3f1'), leaf(g, w * 0.26, h * 0.4, h * 0.3), says(g, 'VECHRO', w * 0.63, h * 0.42, w * 0.5, 'plain', 32, '#23357c', 500); }], room: [300, 266, poster(false)], roller: [300, 266, poster(true)],
    scribbled: [60, 280, (g, w, h) => { ground(g, w, h, '#dfe3e2'), spray(g, w, h * 0.7, ['#1d1e22', '#b52f35'], 17, 2), spray(g, w, h * 1.3, ['#5a3a84', '#1d1e22'], 29, 2); }],
    stores: [330, 102, (g, w, h) => { ground(g, w, h, '#5b4034'), (g.fillStyle = '#7d5a48'), g.fillRect(6, 6, w - 12, h - 12), says(g, 'STORES - ΤΕΝΤΕΣ', w / 2, h * 0.5, w * 0.8, 'plain', 30, '#efe6d8'); }],
    orangeWhite: [270, 119, (g, w, h) => { ground(g, w, h, '#eeebe4'), (g.fillStyle = '#d8442c'), g.fillRect(0, 0, w, h * 0.22), g.beginPath(), g.arc(w * 0.18, h * 0.6, 22, 0, 7), g.fill(), says(g, 'ΕΡΓΑΛΕΙΑ', w * 0.6, h * 0.6, w * 0.6, 'plain', 34, '#2c4f7c'); }],
    kraft: [300, 115, (g, w, h) => { ground(g, w, h, '#23404c'), (g.fillStyle = '#d5382c'), g.fillRect(0, 0, w, h * 0.5), (g.fillStyle = '#f0ede6'), g.beginPath(), g.moveTo(w, 0), g.lineTo(w, h * 0.5), g.lineTo(w * 0.6, h * 0.5), g.fill(), says(g, 'KRAFT', w * 0.3, h * 0.26, w * 0.5, 'fat', 40, '#ffffff'), says(g, 'PAINT EXPERT', w * 0.6, h * 0.75, w * 0.6, 'plain', 25, '#e6ecec'), (g.fillStyle = '#d5382c'), g.beginPath(), g.arc(w * 0.16, h * 0.75, 18, 0, 7), g.fill(); }],
    vive: plate(330, 70, '#17181c', [['Vivechrom', 0.52, 'plain', 42, '#e8e8e6']]),
    pinkTags: [240, 230, (g, w, h) => { slats(g, w, h, '#4a4747', '#353333'), piece(g, w, h * 1.2, '#b8475a', '#2a1d22', 53, 4); }],
    motion: [260, 54, (g, w, h) => { ground(g, w, h, '#232548'), says(g, 'motion', w / 2, h * 0.5, w * 0.7, 'plain', 38, '#f2f2f6'); }],
    flags: [270, 238, (g, w, h) => { ground(g, w, h, '#2a2c38'); for (const [x, y, a] of [[0.03, 0.04, 0.3], [0.36, 0.08, 0.28], [0.68, 0.03, 0.3]]) { const X = w * x, Y = h * y, A = w * a, B = h * 0.72; for (let k = 0; k < 9; k++) (g.fillStyle = k % 2 ? '#e9edf2' : '#2458a8'), g.fillRect(X + (A * k) / 9, Y, A / 9 + 1, B); (g.fillStyle = '#2458a8'), g.fillRect(X, Y, A * 0.55, B * 0.3), (g.fillStyle = '#e9edf2'), g.fillRect(X + A * 0.22, Y, A * 0.11, B * 0.3), g.fillRect(X, Y + B * 0.12, A * 0.55, B * 0.06); } (g.fillStyle = '#c9a52e'), g.fillRect(0, h * 0.82, w, h * 0.18); }],
    wares: [230, 238, (g, w, h) => { ground(g, w, h, '#23252c'); const r = dice(37); for (let y = 0; y < 6; y++) for (let x = 0; x < 9; x++) (g.fillStyle = ['#b8453a', '#d8b540', '#3f74b0', '#d9d6cc', '#4f8a5a'][Math.floor(r() * 5)]), g.fillRect(w * (0.03 + x * 0.107), h * (0.05 + y * 0.155), w * 0.085, h * 0.11); }],
    grey: plate(230, 66, '#d9d6cd', [['CAFÉ', 0.52, 'thin', 38, '#4a4540']]),
  },
  glows: [['E', 7, 1.3, 3.6, 2.4, 2, 1.4], ['E', 14, 1.3, 3.4, 2.2, 2.1, 1.9], ['N', 4.4, 1.2, 2.8, 1.5, 2, 1.8]],
};

/* The old hotel with its furrowed plaster */
const BUTTER = 0xf0dfb8;
const hotel = {
  name: 'athinas-voreou hotel', at: AT, seed: 13395, levels: 5, gf: 7.3, fh: 3.3, back: 0, first: 9, paint: BUTTER, worn: 0.15,
  ring: [[-11.5, 11.9, 1], [-14.3, 28.4, 0], [-23.5, 26.3, 0], [-22.3, 19.3, 0], [-26.5, 18.4, 2], [-24.6, 9.4, 0]],
  frames: { E: { wall: 0 } },
  storeys: { 0: [[16.74, 'blind']] },
  plain: [['E', 0, 3.4, -0.8, 7.3, 0, 0x8f8d85], ['E', 3.4, null, -0.8, 7.3, 0, 0xd9c99f]],
  panes: [...[[0.8, 3], [3.7, 5.6], [8.8, 10.1], [11.8, 13.3], [13.7, 15.4]].map(([a, z]) => ['E', a, z, 3.75, 5.4, 0.04, BAND, 0, 1, 1]), ['E', 3.6, 5.55, 0.2, 3.35, 0.05, SHOP, CLOTHES], ['E', 6.6, 8.2, 0, 3.35, 0.05, SHOP, CLOTHES], ['E', 8.6, 10, 0.2, 3.35, 0.05, SHOP, CLOTHES], ['E', 11.8, 15.3, 0.4, 2.55, 0.05, SHOP, CAFE, 2]],
  boxes: [
    ['E', -0.05, 16.74, 6.5, 7.15, 0, 1.7, 0x9aa09f], ...range(21).map((k) => ['E', 0, 16.74, 7.7 + k * 0.48, 7.75 + k * 0.48, 0, 0.025, 0xb9a67c]), ['E', 0, 16.74, 17.3, 17.6, 0, 0.2, BUTTER], ['E', 0, 16.74, 17.9, 18.1, 0, 0.14, BUTTER], ['E', 0, 16.74, 20.4, 20.8, 0, 0.5, BUTTER], ['E', 0, 16.74, 20.8, 21.3, 0, 1.3, BUTTER], ['E', 0, 0.35, 7.3, 20.4, 0, 0.14, BUTTER], ['E', 16.4, 16.74, 7.3, 20.4, 0, 0.14, BUTTER],
    ['E', 11.4, 16.5, 3.45, 3.57, 0, 0.35, 0xcdbd94],
  ],
  rails: [['E', 0.3, 2.9, 7.15, 0.95, 1.45, 'ornate', IRON], ['E', 6, 11, 7.15, 0.95, 1.45, 'ornate', IRON], ['E', 13.8, 16.4, 7.15, 0.95, 1.45, 'ornate', IRON]],
  boards: [
    ...range(5).flatMap((k) => { const u = 1.75 + k * 3.31; return [['E', u - 0.6, u + 0.6, 7.35, 9.9, 0.045, 'brown'], ['E', u - 0.6, u + 0.6, 11.2, 13.3, 0.045, 'brown'], ['E', u - 0.6, u + 0.6, 14.4, 16.5, 0.045, 'brown'], ['E', u - 0.55, u + 0.55, 18.5, 19.9, 0.045, 'brown']]; }),
    ['E', 0.1, 2.1, 0, 3.2, 0.05, 'grille'], ['E', 2.35, 3.2, 1, 3.1, 0.06, 'outlet'], ['E', 6.1, 8.6, 3.6, 4.75, 0.12, 'second', 0.15], ['E', 5.65, 6.5, 0.2, 3.3, 0.1, 'outlet'], ['E', 10.15, 11.65, 0, 3.3, 0.1, 'cash', 0.35], ['E', 11.75, 15.45, 2.6, 3.4, 0.14, 'tea', 0.4], ['E', 15.5, 16.4, 0.4, 2.3, 0.08, 'menus', 0.1],
  ],
  pictures: {
    brown: [90, 170, (g, w, h) => { ground(g, w, h, '#dccb9f'), (g.fillStyle = '#4c3f35'), g.fillRect(w * 0.1, h * 0.04, w * 0.8, h * 0.96), (g.fillStyle = '#75665a'); for (let y = h * 0.08; y < h * 0.96; y += 6) g.fillRect(w * 0.14, y, w * 0.2, 3), g.fillRect(w * 0.66, y, w * 0.2, 3); (g.fillStyle = '#20201f'), g.fillRect(w * 0.37, h * 0.06, w * 0.26, h * 0.94); }],
    grille: [230, 240, (g, w, h) => { slats(g, w, h, '#77746c', '#55534d'), spray(g, w, h, ['#25262a', '#9aa0a2'], 61, 3); }],
    second: [300, 138, (g, w, h) => { ground(g, w, h, '#e4dfd6'), says(g, 'Second', w * 0.42, h * 0.27, w * 0.6, 'plain', 42, '#26262a'), says(g, 'Glance', w * 0.6, h * 0.62, w * 0.6, 'plain', 42, '#a03a4c'), (g.strokeStyle = '#a03a4c'), (g.lineWidth = 6), g.beginPath(), g.arc(w * 0.2, h * 0.62, 15, 0, 7), g.stroke(), (g.fillStyle = '#6b6764'), g.fillRect(w * 0.12, h * 0.86, w * 0.76, 4); }],
    outlet: [95, 230, (g, w, h) => { ground(g, w, h, '#e2ded8'), (g.fillStyle = '#2b2f55'), g.fillRect(0, h * 0.76, w, h * 0.24); for (const y of [0.06, 0.13, 0.5, 0.58, 0.66]) g.fillRect(w * 0.14, h * y, w * 0.7, 7); (g.fillStyle = '#a03a4c'), g.beginPath(), g.arc(w / 2, h * 0.33, 24, 0, 7), g.fill(); }],
    cash: [170, 374, (g, w, h) => { ground(g, w, h, '#25304e'), (g.fillStyle = '#e39a22'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w, 0), g.lineTo(w, h * 0.28), g.lineTo(0, h * 0.42), g.fill(), says(g, 'ATM', w / 2, h * 0.14, w * 0.7, 'fat', 54, '#ffffff'), (g.fillStyle = '#e8ebf0'), g.fillRect(w * 0.24, h * 0.42, w * 0.52, h * 0.55), (g.fillStyle = '#15181f'), g.fillRect(w * 0.28, h * 0.44, w * 0.44, h * 0.51), (g.fillStyle = '#6fa0c8'), g.fillRect(w * 0.36, h * 0.48, w * 0.28, h * 0.1), says(g, 'ATM', w / 2, h * 0.82, w * 0.4, 'fat', 26, '#e39a22'); }],
    menus: [90, 190, (g, w, h) => { ground(g, w, h, '#3f78c0'); for (let y = 0; y < 5; y++) for (let x = 0; x < 3; x++) (g.fillStyle = (x + y) % 2 ? '#dfe6ee' : '#a9c6e4'), g.fillRect(w * (0.07 + x * 0.3), h * (0.04 + y * 0.19), w * 0.25, h * 0.15); }],
    tea: [320, 95, (g, w, h) => { ground(g, w, h, '#1c3360'), says(g, 'ONE TEA', w * 0.62, h * 0.52, w * 0.62, 'plain', 46, '#ffffff'); for (const x of [0.11, 0.21]) (g.fillStyle = '#ffffff'), g.beginPath(), g.arc(w * x, h * 0.5, 19, 0, 7), g.fill(), (g.fillStyle = '#1c3360'), g.beginPath(), g.arc(w * x - 6, h * 0.46, 4, 0, 7), g.arc(w * x + 6, h * 0.46, 4, 0, 7), g.fill(); }],
  },
  street: [['orange', 'E', 1.5, 3.9, 2.2], ...[0.2, 2.9, 4.4].map((u) => ['bollard', 'E', u, 4.3])],
  glows: [['E', 13.5, 1.3, 2.6, 2, 2, 2.1], ['E', 6.8, 1.3, 2.8, 3, 2, 1.8]],
};

/* The sooty house with the tools on its sign */
const SOOT = 0xa89a86, LEDGE = 0x857866;
const sooty = {
  name: 'athinas-voreou sooty', at: AT, seed: 6113, levels: 5, gf: 5.2, fh: 2.95, back: 0, first: 9, paint: SOOT, worn: 0.9,
  ring: [[-25.1, -27.9, 0], [-18.8, -26.8, 0], [-4.5, -23.8, 1], [-6.5, -14.5, 1], [-22, -15.1, 0]],
  frames: { E: { wall: 2 }, S: { wall: 3 }, ovalL: { wall: 3, from: [4.9, 0.2], to: [4.9, 1.6] }, ovalR: { wall: 3, from: [5, 1.6], to: [5, 0.2] } },
  storeys: { 2: [[9.51, 'blind']], 3: [[15.51, 'blind']] },
  plain: [['E', 0, null, -0.8, 5.2, 0, 0xb5afa4], ['S', 0, null, -0.8, 5.2, 0, 0x8f969b]],
  panes: [['E', 0.5, 3, 0, 3.4, 0.05, BIG, MARKET], ['E', 3.5, 6, 0.4, 3.4, 0.05, BIG, MARKET], ['E', 6.4, 7.7, 0, 3, 0.05, DOOR], ['S', 0.6, 3.6, 0, 3, 0.05, BIG, CAFE], ['S', 12.5, 14.5, 0.9, 3.2, 0.05, SHOP, MARKET]],
  boxes: [
    ['E', 0, 9.51, 4.9, 5.2, 0, 0.75, LEDGE], ['S', 11.6, 15.51, 4.9, 5.2, 0, 0.45, LEDGE], ['E', 0, 9.51, 7.95, 8.2, 0, 0.35, LEDGE], ['S', 2.6, 15.51, 7.95, 8.2, 0, 0.6, LEDGE], ['S', 2.6, 15.51, 9.55, 9.85, 0, 0.75, LEDGE], ['E', 0, 9.51, 16.6, 17.1, 0, 0.5, LEDGE], ['S', 0, 15.51, 16.6, 17.1, 0, 0.5, LEDGE],
    ['S', 14.75, 15.51, -0.8, 4.9, 0, 0.1, 0xe0ddd5], ['E', 0, 0.45, -0.8, 4.9, 0, 0.1, 0xe0ddd5], ['S', 12.3, 14.7, 0.3, 0.85, 0, 0.12, 0xc9c5bb],
    // the machines over the wall of letters
    ...[9.4, 10.9].map((u) => ['S', u, u + 1.25, 3.95, 4.95, 0.1, 0.65, 0xdcdad3]), ['S', 9.2, 12.3, 3.8, 3.92, 0, 0.75, 0x55524d], ['E', 6.6, 7.6, 8.45, 9.1, 0.05, 0.5, 0xd9d7d0],
  ],
  cloths: [['E', 0.3, 6.2, 4.75, 2, 0.7, 0xb3a78d], ['S', 0.3, 4.4, 4.7, 1.8, 0.8, 0xe6c23e]],
  boards: [
    ...[9, 11.9, 14.7].flatMap((y, k) => [2, 6.2].map((u) => ['E', u - 0.7, u + 0.7, y - 0.35, y + 1.3, 0.045, (k + u) % 2 > 1 ? 'dark' : 'broken'])), ...[11, 14].flatMap((y) => [1.6, 7.9, 12.9].map((u) => ['S', u - 0.75, u + 0.75, y - 0.35, y + 1.35, 0.045, u > 5 ? 'broken' : 'dark'])), ['S', 2.7, 15.3, 8.22, 9.52, 0.05, 'ribbon'],
    ['S', 6.3, 15.4, 5.35, 7.3, 0.08, 'tools', 0.08], ['E', 0.7, 7.4, 5.35, 7.75, 0.06, 'silver'], ['S', 4.6, 11.8, 0, 3.75, 0.06, 'wall'], ['S', 11.85, 12.45, 0, 3.75, 0.06, 'gold'], ['S', 12.5, 14.6, 3.35, 4.7, 0.12, 'olive', 0.1], ['E', 2.2, 4.4, 3.45, 4.1, 0.1, 'olive', 0.1],
    ['ovalL', 0, 1.4, 4.2, 5.3, 0.03, 'oval', 0.2], ['ovalR', 0, 1.4, 4.2, 5.3, 0.03, 'oval', 0.2], ['E', 7.9, 9.4, 0, 3.4, 0.06, 'shut'],
  ],
  pictures: {
    dark: [80, 94, (g, w, h) => { ground(g, w, h, '#8d8070'), (g.fillStyle = '#1b1917'), g.fillRect(w * 0.1, h * 0.09, w * 0.8, h * 0.84), (g.fillStyle = '#6b6156'); for (let y = h * 0.4; y < h * 0.9; y += 6) g.fillRect(w * 0.14, y, w * 0.34, 3); }],
    broken: [80, 94, (g, w, h) => { ground(g, w, h, '#8d8070'), (g.fillStyle = '#1b1917'), g.fillRect(w * 0.1, h * 0.09, w * 0.8, h * 0.84), (g.fillStyle = '#b5aa9a'); for (const x of [0.13, 0.33, 0.52, 0.71]) g.fillRect(w * x, h * 0.36, w * 0.05, h * 0.55); g.fillRect(w * 0.12, h * 0.62, w * 0.76, 4), g.fillRect(w * 0.12, h * 0.36, w * 0.76, 4); }],
    ribbon: [560, 58, (g, w, h) => { ground(g, w, h, '#3c3730'); for (let k = 0; k < 18; k++) (g.fillStyle = k % 7 === 4 ? '#5b5750' : '#c9cbc6'), g.fillRect((w * k) / 18 + 3, 5, w / 18 - 6, h - 10); }],
    tools: [700, 150, (g, w, h) => { ground(g, w, h, '#4b4845'), says(g, 'DEWALT', w * 0.27, h * 0.42, w * 0.34, 'fat', 62, '#dba53a'), (g.fillStyle = '#c9c5bc'), g.fillRect(w * 0.1, h * 0.74, w * 0.35, 5), (g.fillStyle = '#c9583c'), g.save(), g.translate(w * 0.6, h * 0.42), g.transform(1, 0, -0.5, 1, 0, 0); for (const x of [-16, 0, 16]) g.fillRect(x, -24, 9, 48); g.restore(), says(g, 'BLACK&', w * 0.77, h * 0.3, w * 0.26, 'fat', 46, '#d9d4c8'), says(g, 'DECKER', w * 0.77, h * 0.68, w * 0.26, 'fat', 46, '#d9d4c8'); }],
    silver: [440, 158, (g, w, h) => { ground(g, w, h, '#5d6a66'), spray(g, w, h, ['#4fa898', '#7fc4b4'], 9, 4), piece(g, w, h, '#c3c8c8', '#22282a', 23, 5); }],
    wall: [600, 312, (g, w, h) => { ground(g, w, h, '#868d92'), (g.fillStyle = '#e0a42c'), g.fillRect(0, h * 0.42, w, h * 0.42), piece(g, w * 0.98, h * 1.02, '#b9bcbc', '#17181a', 47, 4), spray(g, w, h, ['#e9e6dc', '#1c1d1f'], 71, 4); }],
    gold: [50, 312, (g, w, h) => { ground(g, w, h, '#d9a02e'), spray(g, w, h, ['#1c1d1f', '#f0e9d8'], 33, 2); }], olive: [180, 100, (g, w, h) => { ground(g, w, h, '#b7b48c'), (g.strokeStyle = '#6f7a3c'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.2, h * 0.8), g.quadraticCurveTo(w * 0.26, h * 0.4, w * 0.36, h * 0.2), g.stroke(); for (const [x, y] of [[0.2, 0.5], [0.33, 0.55], [0.26, 0.3]]) (g.fillStyle = '#8a964c'), g.beginPath(), g.ellipse(w * x, h * y, 13, 5, -0.7, 0, 7), g.fill(); (g.fillStyle = '#5e6338'), g.fillRect(w * 0.45, h * 0.44, w * 0.42, 5), g.fillRect(w * 0.45, h * 0.6, w * 0.3, 4); }],
    oval: [180, 141, (g, w, h) => { ground(g, w, h, '#8f969b'), (g.fillStyle = '#1b1b1c'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.49, h * 0.47, 0, 0, 7), g.fill(), (g.fillStyle = '#f0ede6'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.45, h * 0.41, 0, 0, 7), g.fill(), says(g, 'ΚΟΚΚΙΟΝ', w / 2, h * 0.5, w * 0.76, 'slab', 31, '#1b1b1c'); }],
    shut: [120, 260, (g, w, h) => { slats(g, w, h, '#7d5046', '#5c3a33'), spray(g, w, h, ['#dcd8ce', '#1c1d1f'], 87, 3); }],
  },
  street: [['clear', 'E', 8.6, 4.1, 2, 'tree'], ['orange', 'E', 1.7, 4.1, 2.2], ['orange', 'E', 7.8, 4.1, 2.2]],
  glows: [['E', 3, 1.3, 3.2, 2.3, 2, 1.4], ['S', 2, 1.2, 2.6, 2.4, 1.9, 1.2]],
};

/* Καύκας, under green balconies, and the bare office front beside them */
const STEEL = 0xa9b6bc;
const kaykas = {
  name: 'athinas-voreou kaykas', at: AT, seed: 6118, levels: 7, gf: 5.7, fh: 3, back: 0, first: 1, paint: 0xdedbd2, slab: [0.2, 0xe6e3da],
  flats: { rail: 'wall', iron: 0x2f9a5c, cloth: 0xdfe5e2, stripes: false },
  ring: [[-18.8, -26.8, 0], [-16.6, -37.2, 0], [-19.3, -37.7, 2], [-18.4, -42.3, 0], [-1.5, -38.6, 1], [-4.5, -23.8, 0]],
  frames: { E: { wall: 4 } },
  storeys: { 4: [[1.2, 'blind'], [7.4, 'flats'], [15.1, 'blind', { tint: STEEL }]] },
  plain: [['E', 0, 7.4, -0.8, 5.7, 0, 0x4b4642], ['E', 7.4, null, -0.8, 5.7, 0, 0x58595a]],
  panes: [...range(6).map((k) => ['E', 7.8, 14.8, 6.75 + k * 3, 8.35 + k * 3, 0.04, BAND, 0, 3, k + 1]), ['E', 0.8, 3.4, 0, 3.3, 0.04, BIG, OFFICE], ['E', 4.1, 6.8, 0, 3.3, 0.04, BIG, OFFICE], ['E', 8, 10.6, 0, 3.2, 0.04, BIG, CAFE]],
  boxes: [...range(6).map((k) => ['E', 7.5, 15.1, 5.75 + k * 3, 6.65 + k * 3, 0, 0.12, STEEL]), ...[0.1, 3.5, 6.9, 10.8, 14.5].map((u) => ['E', u, u + 0.55, -0.8, 5.2, 0, 0.4, 0xcfcbc1]), ['E', 0, 15.1, 5.2, 5.75, 0, 0.42, 0xc3c3be]],
  boards: [['E', 0.2, 7.2, 3.75, 5.15, 0.44, 'kaykas', 0.4], ['E', 11.4, 14.4, 0, 4.8, 0.05, 'garage'], ['E', 11.8, 14, 4.2, 4.75, 0.3, 'arrow', 0.1]],
  pictures: {
    kaykas: [660, 132, (g, w, h) => { ground(g, w, h, '#17468f'), (g.strokeStyle = '#ffffff'), (g.lineWidth = 11), g.beginPath(), g.arc(w * 0.2, h * 0.5, 30, 0.8, 5.5), g.stroke(), (g.fillStyle = '#ffffff'), g.beginPath(), g.arc(w * 0.2 + 10, h * 0.5, 9, 0, 7), g.fill(), says(g, 'ΚΑΥΚΑΣ', w * 0.58, h * 0.52, w * 0.6, 'plain', 82, '#ffffff'); }],
    garage: [180, 288, (g, w, h) => { slats(g, w, h, '#6f716f', '#4f514f', 10), spray(g, w, h, ['#c9c9c4', '#2a2b2e'], 95, 3); }], arrow: [180, 45, (g, w, h) => { ground(g, w, h, '#e6e6e0'), (g.fillStyle = '#4a4d50'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.1 + k * 0.09), h * 0.32, 9, h * 0.36); }],
  },
  glows: [['E', 3.8, 1.3, 3.4, 1.9, 2.1, 2.2]],
};

/* The city's own offices behind the trees of the square */
const TOWN = 0xefdcb8, FIN = 0xeeeae0, MOSS = 0x3f5a4c, LV = range(6).map((k) => 5.8 + k * 3.35);
const town = {
  name: 'athinas-voreou town', at: AT, seed: 24873, levels: 7, gf: 5.8, fh: 3.35, back: 0, first: 9, paint: TOWN, worn: 0.1,
  ring: [[46.2, -6.7, 2], [53.1, -0.7, 2], [48.9, 3.4, 2], [46.4, 6.6, 2], [43.7, 4.7, 2], [40.9, 8.5, 2], [43.6, 10.4, 0], [39.1, 16.5, 1], [25.2, 5.2, 1], [28.8, -14.6, 0], [32.6, -10.4, 0], [33.1, -10.9, 0], [41.8, -2.3, 2]],
  frames: { W: { wall: 8 }, S: { wall: 7 } },
  storeys: { 8: [[20.13, 'blind']], 7: [[17.91, 'blind']] },
  plain: [['W', 0, null, -0.8, 5.8, 0, 0x4f4a44], ['S', 0, null, -0.8, 5.8, 0, 0x4f4a44]],
  panes: [...LV.flatMap((y, k) => [...[3.6, 7.8, 12, 16.2].map((u) => ['W', u, u + 3.65, y + 1.05, y + 2.9, 0.04, BAND, 0, 1, k + 1]), ...[0.5, 4.8, 9.1, 13.4].map((u) => ['S', u, u + 3.7, y + 1.05, y + 2.9, 0.04, BAND, 0, 1, k + 1])]), ['W', 3.9, 7.2, 0, 3.4, 0.04, BIG, OFFICE, 2], ['W', 12.2, 15.4, 0, 3.4, 0.04, BIG, OFFICE, 2], ['S', 0.8, 4, 0, 3.4, 0.04, BIG, OFFICE], ['S', 5, 8.4, 0, 3.4, 0.04, BIG, SMALL], ['S', 9.4, 12.8, 0, 3.4, 0.04, BIG, CAFE]],
  boxes: [
    ...[3.05, 7.3, 11.5, 15.7, 19.75].map((u) => ['W', u, u + 0.5, 5.8, 25.9, 0, 0.3, FIN]), ...[0, 4.25, 8.55, 12.85, 17.2].map((u) => ['S', u, u + 0.5, 5.8, 25.9, 0, 0.3, FIN]), ...LV.flatMap((y) => [['W', 3.5, 19.8, y + 2.3, y + 2.4, 0.04, 0.1, MOSS], ['S', 0.5, 17.3, y + 2.3, y + 2.4, 0.04, 0.1, MOSS], ['W', 3.5, 19.8, y + 0.98, y + 1.08, 0, 0.12, MOSS], ['S', 0.5, 17.3, y + 0.98, y + 1.08, 0, 0.12, MOSS]]),
    // the machines under its windows
    ...LV.flatMap((y, r) => [4.3, 6.2, 9, 13.4, 17.6].filter((_, k) => (k * 2 + r) % 3).map((u) => ['W', u, u + 0.85, y + 0.25, y + 0.85, 0.03, 0.4, 0xdedcd5])),
    ['W', 0, 20.13, 5.3, 5.9, 0, 0.34, FIN], ['S', 0, 17.91, 5.3, 5.9, 0, 0.34, FIN], ['W', 0, 20.13, 25.7, 26.6, -0.3, 0.32, TOWN], ['S', 0, 17.91, 25.7, 26.6, -0.3, 0.32, TOWN], ...[0.05, 3.1, 7.6, 11.6, 15.7, 19.5].map((u) => ['W', u, u + 0.6, -0.8, 5.3, 0, 0.36, FIN]), ...[0.05, 4.2, 8.6, 13, 17.3].map((u) => ['S', u, u + 0.6, -0.8, 5.3, 0, 0.36, FIN]),
  ],
  boards: [['W', 6.4, 15.6, 15.95, 17.15, 0.42, 'city', 0.08]],
  pictures: { city: [560, 73, (g, w, h) => { ground(g, w, h, '#eeefee'), says(g, 'ΔΗΜΟΣ ΑΘΗΝΑΙΩΝ', w / 2, h * 0.53, w * 0.9, 'didot', 52, '#4a5a8c'); }] },
  glows: [['W', 9, 1.4, 3.2, 1.7, 1.8, 1.9]],
};

/** All pictures of a corner share one canvas with those round it: drawn at four fifths of the size that they are measured in, they stay sharp enough from the street. */
const less = (p) => ({ ...p, pictures: Object.fromEntries(Object.entries(p.pictures).map(([name, [w, h, draw]]) => [name, [Math.round(w * 0.79), Math.round(h * 0.79), (g) => (g.scale(0.79, 0.79), draw(g, w, h))]])) });

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_25': { 2592: less(bank), 2593: less(straw), 13372: less(office), 13395: less(hotel), 6113: less(sooty), 6118: less(kaykas), 24873: less(town) } };
