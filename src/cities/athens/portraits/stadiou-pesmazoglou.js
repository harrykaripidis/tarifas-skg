// Σταδίου with Πεσμαζόγλου. Measured on Mapillary 1414648530338360, 3820446328262495, 1190999686500465, 2053453195494605, 1909945973283731, 1118294476892639 and 641295585675454 (December 2025),
// and on 1657227284630472, 458013109456485, 421982836733759 and 162838363086486 (2022) for ground floors that cars and trees hide later.
// The straightened photos stand about 3 m off along Σταδίου and show the office blocks 1.4 times too small: widths are fitted to the walls of the map, heights to doors and people.
import { BAKERY, BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-346, -601];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const range = (n) => [...Array(n).keys()];
const long = (ring, k) => Math.hypot(ring[k][0] - ring[(k + 1) % ring.length][0], ring[k][1] - ring[(k + 1) % ring.length][1]);
const blind = (ring) => Object.fromEntries(ring.flatMap((q, k) => (q[2] ? [[k, [[long(ring, k), 'blind']]]] : [])));
/** What hangs on a front must be near a corner of the ring, so a long wall is cut in pieces; its frame then lies on the last piece, where u begins, and runs over all of them. */
const cut = (ring, parts) => {
  const out = [], frames = {};
  ring.forEach((q, k) => { const n = parts[k] ?? 1, z = ring[(k + 1) % ring.length]; for (let i = 0; i < n; i++) out.push([q[0] + ((z[0] - q[0]) * i) / n, q[1] + ((z[1] - q[1]) * i) / n, q[2]]); frames[k] = n > 1 ? { wall: out.length - 1, from: [0, 0], to: [long(ring, k), 0] } : { wall: out.length - 1 }; });
  return { ring: out, frames };
};
/** Pale glass with blinds, four or seven windows of an office: the panes of the shader are too dark for these fronts. Some are left free, so that there is light at night. */
const glass = (n, frame, seed) => (g, w, h) => {
  const r = dice(seed), b = w / n; ground(g, w, h, frame);
  for (let k = 0; k < n; k++) {
    const x = k * b + 4, a = b - 8; (g.fillStyle = ['#8d9aa1', '#a5adaf', '#7a8890', '#98a3a8'][(k * 3 + seed) % 4]), g.fillRect(x, 5, a, h - 10);
    (g.fillStyle = ['#c9c6bc', '#b9b9b3', '#d5d1c5'][k % 3]), g.fillRect(x, 5, a, (h - 10) * (0.15 + 0.6 * r())), (g.fillStyle = '#4c565c'), g.fillRect(x, h - 5 - h * 0.12, a, h * 0.12), (g.fillStyle = frame), g.fillRect(x + a / 2 - 2, 5, 4, h - 10);
  }
};
const scrawl = (g, x, y, w, h, col, seed, thick = 4) => {
  const r = dice(seed), n = Math.max(3, Math.round(w / h)); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round'), g.beginPath();
  for (let k = 0; k < n; k++) { const a = x + (w * k) / n, b = w / n; g.moveTo(a + b * 0.1, y + h * r()), g.lineTo(a + b * (0.3 + 0.3 * r()), y + h * r()), g.quadraticCurveTo(a + b, y + h * r(), a + b * 0.7, y + h * r()); }
  g.stroke();
};
const roller = (col, dark, marks) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); marks.forEach((c, k) => scrawl(g, w * 0.08, h * (0.5 + 0.13 * k), w * 0.8, h * 0.11, c, 31 + 7 * k, 3)); g.fillStyle = dark; g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h); };
/** A window sunk deep into the white wall: the reveal is painted, for the sun picks it out in every photo. */
const deep = (n) => (g, w, h) => {
  ground(g, w, h, '#e9e8e4');
  for (let k = 0; k < n; k++) {
    const a = (w * k) / n + (n > 1 ? w * 0.03 : 0), b = w / n - (n > 1 ? w * 0.06 : 0);
    (g.fillStyle = '#a9a49b'), g.fillRect(a, 0, b, h), (g.fillStyle = '#d3cdc2'), g.beginPath(), g.moveTo(a + b, 0), g.lineTo(a + b, h), g.lineTo(a + b * 0.72, h * 0.86), g.lineTo(a + b * 0.72, h * 0.24), g.fill();
    (g.fillStyle = '#39444c'), g.fillRect(a + b * 0.06, h * 0.24, b * 0.66, h * 0.62), (g.fillStyle = '#7f929c'), g.fillRect(a + b * 0.1, h * 0.3, b * 0.24, h * 0.5), (g.fillStyle = '#23292d'), g.fillRect(a + b * 0.37, h * 0.24, 3, h * 0.62);
  }
};
function hoarding(g, w, h) {
  ground(g, w, h, '#eef0f1'), (g.fillStyle = '#1f5fae'), g.fillRect(w * 0.55, 0, w * 0.45, h);
  (g.fillStyle = '#4e93d8'), g.beginPath(), g.moveTo(w * 0.62, h), g.lineTo(w * 0.8, 0), g.lineTo(w * 0.9, 0), g.lineTo(w * 0.72, h), g.fill();
  (g.fillStyle = '#12305c'), g.fillRect(w * 0.06, h * 0.38, h * 0.17, h * 0.17), (g.strokeStyle = '#eef0f1'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.06 + h * 0.085, h * 0.465, h * 0.045, 0, 7), g.stroke();
  says(g, 'ALPHA BANK', w * 0.34, h * 0.47, w * 0.32, 'plain', h * 0.11, '#12305c'); (g.fillStyle = '#9aa3aa'); for (let k = 0; k < 3; k++) g.fillRect(w * 0.12, h * (0.12 + 0.05 * k), w * (0.3 - 0.05 * k), 3);
}
function mast(g, w, h) { ground(g, w, h, '#23282c'), (g.strokeStyle = '#8b8f8e'), (g.lineWidth = 3), g.strokeRect(2, 0, w - 4, h), g.beginPath(); for (let y = 0; y < h; y += 14) g.moveTo(2, y), g.lineTo(w - 2, y + 7); g.stroke(); }
function sports(g, w, h) {
  ground(g, w, h, '#1b1d1f'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#4c4f50'), f.addColorStop(1, '#22262a'), (g.fillStyle = f), g.fillRect(8, 8, w - 16, h - 16);
  (g.fillStyle = '#f5f6f6'), g.beginPath(), g.moveTo(w * 0.2, h * 0.4), g.bezierCurveTo(w * 0.1, h * 0.58, w * 0.24, h * 0.6, w * 0.36, h * 0.54), g.lineTo(w * 0.86, h * 0.36), g.lineTo(w * 0.38, h * 0.48), g.bezierCurveTo(w * 0.26, h * 0.51, w * 0.18, h * 0.5, w * 0.2, h * 0.4), g.fill();
  (g.fillStyle = '#c9b18c'), g.fillRect(8, h * 0.9, w - 16, h * 0.05);
}
function gable(g, w, h) { ground(g, w, h, '#f0ebdf'); for (const [k, c] of [[0, '#b5ab96'], [0.1, '#f2ecdd'], [0.24, '#cfc5af']]) (g.fillStyle = c), g.beginPath(), g.moveTo(w * k, h * (1 - k * 0.6)), g.lineTo(w / 2, h * k * 1.2), g.lineTo(w * (1 - k), h * (1 - k * 0.6)), g.fill(); }
function ortho(g, w, h) {
  ground(g, w, h, '#58b531'), (g.fillStyle = '#8c1d2c'), g.fillRect(w * 0.84, 0, w * 0.16, h), says(g, 'ΚΟΙΝΗΣ', w * 0.4, h * 0.28, w * 0.5, 'plain', h * 0.36, '#a01c2b', 800), says(g, 'ΟΡΘΟΠΕΔΙΚΑ', w * 0.45, h * 0.7, w * 0.72, 'plain', h * 0.44, '#f4f7ef', 800);
  (g.fillStyle = '#f4f7ef'), g.beginPath(), g.arc(w * 0.07, h * 0.3, h * 0.17, 0, 7), g.fill();
}
const name = (text, latin) => plate(150, 80, '#1d4f9e', [[text, 0.38, 'plain', 25, '#ffffff'], [latin, 0.74, 'plain', 14, '#ffffff']]);
const pictures = {
  tan: [300, 360, roller('#8d7a65', '#65564a', ['#9c2f4a', '#3d3a3a', '#4c4650'])], black: [220, 260, roller('#2f3032', '#1d1e20', ['#a59d62'])],
  stadiou: name('ΣΤΑΔΙΟΥ', 'STADIOU'), pesmazoglou: name('ΠΕΣΜΑΖΟΓΛΟΥ', 'PESMAZOGLOU'),
};

const WHITE = 0xf0eee8, BAND = 0xc4c1ba, PALE = 0xe2dac9, MARBLE = 0x66676a, SOFFIT = 0xa9a49a;
const up = (gf, fh, n, from = 0) => range(n).slice(from).map((k) => [gf + fh * k, k + 1]);

const south = {
  name: 'stadiou-pesmazoglou south', at: AT, seed: 22184, levels: 9, gf: 5.2, fh: 3.1, back: 0, first: 1, paint: PALE, slab: [0.2, BAND],
  ring: [[-22.6, 37.9, 0], [-30.3, 26.4, 1], [-9.9, 12.8, 1], [-8.1, 15.4, 1], [-3.5, 12.4, 1], [2.4, 21.3, 0]],
  frames: { P: { wall: 1 }, J: { wall: 2 }, C: { wall: 3 }, S: { wall: 4 }, A: { wall: 4, from: [0, -3.5], to: [10.68, -3.5] }, Q: { wall: 1, from: [0, -3.17], to: [24.59, -3.17] }, endS: { wall: 4, from: [0, 0], to: [0, -3.5] }, endP: { wall: 1, from: [24.59, -3.17], to: [24.59, 0] } },
  plain: [['A', 0, null, -0.8, 5.2, 0, 0x8a8378], ['Q', 0, null, -0.8, 5.2, 0, 0x77736b], ['endS', 0, null, -0.8, 5.2, 0, PALE], ['endP', 0, null, -0.8, 5.2, 0, PALE], ['C', 3.5, null, -0.8, 5.2, 0, 0x77736b]],
  panes: [
    ['A', 4.3, 5.5, 0.1, 3.2, 0.05, SHOP, SMALL], ['A', 5.7, 7, 0, 3.1, 0.05, DOOR], ['A', 7.3, 10.3, 0.2, 3.2, 0.05, BIG, SMALL, 2],
    ['Q', 1, 4, 0.1, 3.3, 0.05, BIG, SMALL], ['Q', 5, 8.2, 0.1, 3.3, 0.05, BIG, SMALL, 2], ['Q', 9.2, 12.4, 0.1, 3.3, 0.05, BIG, OFFICE, 2], ['Q', 21.6, 24, 0, 2.8, 0.05, DOOR],
    ['P', 8.9, 12.6, 6, 8, 0.04, BIG, OFFICE, 2, 1], ['S', 0.5, 10.2, 5.7, 8.1, 0.04, BIG, OFFICE, 4, 1],
    ...up(5.2, 3.1, 8, 1).flatMap(([y, s]) => [['P', 0.3, 24.3, y + 0.85, y + 2.65, 0.04, BIG, OFFICE, 12, s], ['S', 0.4, 10.3, y + 0.85, y + 2.75, 0.04, BIG, OFFICE, 4, s]]),
  ],
  boxes: [
    ...[0, 4.05, 8.1, 12.15, 16.2, 20.25, 24].flatMap((u) => [['P', u, u + 0.58, -0.8, 5.2, -0.6, 0, 0xc9c3b7], ['P', u + 0.1, u + 0.45, 8.35, 30, 0, 0.28, 0xcfcac0]]),
    ...[2, 4.9, 7.7].map((u) => ['S', u, u + 0.5, -0.8, 5.2, -0.6, 0, 0xdedad0]), ['S', 9.98, 10.68, -0.8, 5.2, -0.6, 0, 0xdedad0],
    ...[0.05, 5.15, 10.25].map((u) => ['S', u, u + 0.4, 8.35, 30, 0, 0.2, WHITE]),
    ...up(5.2, 3.1, 8, 1).flatMap(([y]) => [['P', 0.02, 24.57, y + 0.45, y + 0.68, 0, 0.12, 0x5d554d], ['S', 0.02, 10.66, y + 0.4, y + 0.66, 0, 0.1, 0x6e5a4c]]),
    ['P', 0, 24.59, 5.2, 5.75, 0, 0.35, BAND], ['S', 0, 10.68, 5.2, 5.65, 0, 0.3, WHITE], ['C', 0, 5.45, 5.2, 5.95, 0, 0.3, 0x9d9c98], ['C', 0.15, 5.4, 5.95, 8.6, 0, 0.24, WHITE], ['C', 0.1, 5.42, 8.6, 9, 0, 0.3, 0x5c5b58],
    ['C', 1.95, 2, 5.95, 8.6, 0.24, 0.26, 0xaaa79f], ['C', 3.7, 3.75, 5.95, 8.6, 0.24, 0.26, 0xaaa79f],
    ['S', 0, 10.68, 29.9, 30.2, 0, 0.3, WHITE], ['P', 0, 24.59, 29.9, 30.2, 0, 0.4, BAND],
  ],
  floors: [['S', [[0, 0], [10.68, 0], [10.68, -3.5], [0, -3.5]], 5.17, false, SOFFIT], ['P', [[0, 0], [24.59, 0], [24.59, -3.17], [0, -3.17]], 5.17, false, SOFFIT]],
  rails: [['S', 0.5, 10.2, 5.65, 0.9, 0.25, 'bars', 0xc8c8c4], ['S', 1.8, 8.6, -0.1, 0.95, 4.5, 'bars', 0x3d3a36]],
  boards: [...up(5.2, 3.1, 8, 1).flatMap(([y, s]) => [...range(3).filter((k) => (k + 2 * s) % 7).map((k) => ['P', 0.3 + 8 * k, 8.3 + 8 * k, y + 0.85, y + 2.65, 0.08, 'glass']), ...(s % 4 ? [['S', 0.4, 10.3, y + 0.85, y + 2.75, 0.08, 'glass']] : [])]),
    ['S', 0.5, 10.2, 5.7, 8.1, 0.08, 'glass'], ['C', 0.3, 5.1, 5.25, 5.92, 0.33, 'spray'], ['A', 7.2, 10.4, 3.35, 4.35, 0.08, 'ortho', 0.35], ['A', 0.2, 3.9, 0, 4, 0.06, 'tan'], ['Q', 13, 16.6, 0, 3.5, 0.06, 'black'], ['Q', 17.2, 20.8, 0, 3.5, 0.06, 'black'],
    ['C', 0.05, 0.57, 2.8, 3.1, 0.03, 'pesmazoglou'], ['S', 10.05, 10.6, 2.8, 3.1, 0.03, 'stadiou']],
  pictures: { ...pictures, glass: [400, 90, glass(4, '#c9c5bb', 5)], spray: [480, 67, (g, w, h) => { ground(g, w, h, '#9d9c98'), scrawl(g, 12, 10, w * 0.4, h - 22, '#1d1c1c', 5, 6), scrawl(g, w * 0.5, 10, w * 0.4, h - 22, '#1d1c1c', 23, 6); }], ortho: [320, 100, ortho] },
  street: [['clear', 'P', 11.6, 1.8, 1.5, 'tree'], ['clear', 'P', 20, 1.9, 1.5, 'tree'], ['clear', 'C', 0.2, 5, 1.5, 'tree'], ['plane', 'S', 5.6, 3.6, 0.8],
    ...[2.4, 10.5, 14.6, 18.7].map((u) => ['orange', 'P', u, 0.9, 0.6])],
  glows: [['A', 8.8, 1.2, 3.2, 3, 2.2, 1.2]],
};

const west = {
  name: 'stadiou-pesmazoglou west', at: AT, seed: 8882, levels: 9, gf: 5, fh: 3.1, back: 1, first: 1, paint: WHITE, slab: [0.2, WHITE],
  ring: [[-37.8, -2.6, 2], [-35.6, 0.5, 2], [-34.2, -0.5, 2], [-40.8, -9.8, 0], [-24.8, -19.4, 1], [-21.4, -14.1, 1], [-13.6, -2.9, 1], [-18.2, 0.2, 2], [-16.5, 2.7, 1], [-35.2, 15, 0], [-44.3, 1.8, 2]],
  frames: { T: { wall: 4 }, S: { wall: 5 }, C: { wall: 6 }, J: { wall: 7 }, P: { wall: 8 }, A: { wall: 5, from: [0, -3.5], to: [13.63, -3.5] }, B: { wall: 4, from: [0, -3.5], to: [6.25, -3.5] }, Q: { wall: 8, from: [0, -2.97], to: [22.42, -2.97] }, endB: { wall: 4, from: [6.25, -3.5], to: [6.25, 0] }, endP: { wall: 8, from: [0, 0], to: [0, -2.97] } },
  plain: [['A', 0, null, -0.8, 5, 0, 0x4d4a47], ['B', 0, null, -0.8, 5, 0, 0x4d4a47], ['Q', 0, null, -0.8, 5, 0, 0x4a4846], ['endB', 0, null, -0.8, 5, 0, WHITE], ['endP', 0, null, -0.8, 5, 0, WHITE], ['C', 0, 2.04, -0.8, 5, 0, 0x5d5149]],
  panes: [
    ['C', 0.15, 1.95, 0.5, 3, 0.05, SHOP, BAKERY], ['A', 0.3, 4.6, 0.4, 3.1, 0.05, BIG, BAKERY, 2], ['A', 8.8, 11, 0, 3, 0.05, DOOR], ['Q', 17.6, 19.4, 0, 2.9, 0.05, DOOR],
    ['C', 0.3, 3.9, 5.6, 7.6, 0.04, BIG, OFFICE, 2, 1],
    ...up(5, 3.1, 7).flatMap(([y, s]) => [['S', 0.45, 13.6, y + 0.8, y + 2.8, 0.04, BIG, OFFICE, 9, s], ['T', 0.05, 4, y + 0.8, y + 2.8, 0.04, BIG, OFFICE, 3, s], ['P', 0.3, 22, y + 0.8, y + 2.8, 0.04, BIG, OFFICE, 14, s], ['J', 0.3, 2.4, y + 0.8, y + 2.7, 0.04, BIG, OFFICE, 2, s]]),
  ],
  boxes: [
    ...[3.2, 6.4, 9.6, 12.8].map((u) => ['S', u, u + 0.6, -0.8, 5, -0.6, 0, MARBLE]), ['S', 0, 0.55, -0.8, 5, -1.3, 0, WHITE], ['T', 2.6, 3.2, -0.8, 5, -0.6, 0, MARBLE], ['T', 5.65, 6.25, -0.8, 5, -0.6, 0, WHITE],
    ...[0.1, 4.4, 8.7, 13, 17.3, 21.7].map((u) => ['P', u, u + 0.65, -0.8, 5, -0.6, 0, MARBLE]),
    ...up(5, 3.1, 7).flatMap(([y]) => [['S', 0, 13.63, y - 0.02, y + 0.32, 0, 0.35, WHITE], ['T', 0, 4.2, y - 0.02, y + 0.32, 0, 0.35, WHITE], ['P', 0, 22.42, y - 0.02, y + 0.32, 0, 0.35, WHITE], ['J', 0, 2.97, y - 0.01, y + 0.31, 0, 0.3, WHITE]]),
    ['T', 4.2, 6.25, 5, 26.7, 0, 0.4, WHITE], ['S', 0, 13.63, 26.45, 26.75, 0, 0.5, WHITE], ['P', 0, 22.42, 26.45, 26.75, 0, 0.4, WHITE],
    ...[[1.4, 1], [5.5, 1], [9.6, 2], [12, 1], [15.7, 2], [19.8, 1], [17.2, 3], [18.4, 3], [19.6, 3], [7.2, 3], [3.1, 4], [12.8, 4], [20.2, 4], [9, 5], [16.4, 5], [20.4, 2]].map(([u, k]) => ['P', u, u + 0.85, 2.25 + 3.1 * k, 2.85 + 3.1 * k, 0.05, 0.42, 0xc9c8c2]),
    ...[[8.2, 1], [3.4, 2], [10.8, 3], [2.2, 4], [11.4, 5], [6.6, 3]].map(([u, k]) => ['S', u, u + 0.85, 2.25 + 3.1 * k, 2.85 + 3.1 * k, 0.05, 0.42, 0xc9c8c2]),
    ['P', 20.4, 21.1, -0.4, 1.9, -0.5, 0.1, 0xe0b41c], ['P', 20.5, 21, 0.9, 1.7, 0.1, 0.12, 0x4a4536],
  ],
  floors: [['S', [[0, 0], [13.63, 0], [13.63, -3.5], [0, -3.5]], 4.97, false, SOFFIT], ['T', [[0, 0], [6.25, 0], [6.25, -3.5], [0, -3.5]], 4.97, false, SOFFIT], ['P', [[0, 0], [22.42, 0], [22.42, -2.97], [0, -2.97]], 4.97, false, SOFFIT]],
  rails: [['S', 6, 13.6, -0.1, 0.95, 4.6, 'bars', 0x3d3a36]],
  boards: [...up(5, 3.1, 7).flatMap(([y, s]) => [...range(3).filter((k) => (k + 2 * s) % 7).map((k) => ['P', 0.3 + 7.23 * k, 7.53 + 7.23 * k, y + 0.8, y + 2.8, 0.08, 'glass']), ...range(2).filter((k) => (k + 2 * s) % 7).map((k) => ['S', 0.45 + 6.575 * k, 7.025 + 6.575 * k, y + 0.8, y + 2.8, 0.08, 'glass']), ...(s % 5 ? [['T', 0.05, 4, y + 0.8, y + 2.8, 0.08, 'glass']] : [])]),
    ['A', 5, 8.4, 0, 3.6, 0.06, 'black'], ['A', 11.3, 13.5, 0, 3.4, 0.06, 'black'], ['B', 0.6, 5.4, 0, 3.6, 0.06, 'black'], ...[0.8, 5, 9.2, 13.4].map((u) => ['Q', u, u + 3.6, 0, 3.6, 0.06, 'black']), ['C', 4.75, 5.35, 2.8, 3.12, 0.03, 'pesmazoglou'], ['S', 0.02, 0.53, 2.8, 3.1, 0.03, 'stadiou']],
  pictures: { black: pictures.black, glass: [400, 110, glass(4, '#e6e4de', 9)], stadiou: pictures.stadiou, pesmazoglou: pictures.pesmazoglou },
  street: [...[2.3, 10.8, 19.3].map((u) => ['clear', 'P', u, 3.1, 1.5, 'tree']), ['plane', 'S', 8.6, 3.9, 1.25], ...[6.7, 11, 15.3, 19.6].map((u) => ['orange', 'P', u, 0.9, 0.6]), ...[1, 2.8, 4.6].map((u) => ['bollard', 'C', u, 2.9]), ...[1, 2.8, 4.6].map((u) => ['bollard', 'S', u, 4.6])],
  glows: [['A', 2.4, 1.2, 3.2, 3, 2.2, 1.2]],
};

const fund = {
  name: 'stadiou-pesmazoglou fund', at: AT, seed: 22182, levels: 8, gf: 5.3, fh: 3.1, back: 0, first: 1, paint: 0xe3dfd6, slab: [0.2, WHITE],
  ring: [[-6.2, 45.6, 2], [-10.4, 48.5, 2], [-18.7, 35.4, 0], [2.4, 21.3, 1], [13.5, 37.7, 0], [-3.8, 49.2, 2]],
  frames: { S: { wall: 3 }, A: { wall: 3, from: [0, -2], to: [19.79, -2] }, a: { wall: 3, from: [0, 0], to: [0, -2] }, z: { wall: 3, from: [19.79, -2], to: [19.79, 0] } },
  plain: [['A', 0, null, -0.8, 5.3, 0, 0x7a6a5a], ['a', 0, null, -0.8, 5.3, 0, 0x8a7d6e], ['z', 0, null, -0.8, 5.3, 0, 0x8a7d6e]],
  panes: [['A', 16.8, 19.5, 0.3, 3.8, 0.05, BIG, SMALL, 2], ...up(5.3, 3.1, 7).map(([y, s]) => ['S', 0.4, 19.4, y + 1.1, y + 2.85, 0.04, BIG, OFFICE, 19, s])],
  boxes: [...range(20).map((k) => ['S', 0.36 + k, 0.44 + k, 5.4, 26.9, 0, 0.2, 0xc9c7c1]), ['S', 0, 0.3, 5.3, 27, 0, 0.24, WHITE], ['S', 19.5, 19.79, 5.3, 27, 0, 0.24, WHITE], ['S', 0, 19.79, 26.9, 27.2, 0, 0.35, WHITE], ['S', 0, 19.79, 5, 5.35, 0, 0.3, 0xb7a994],
    ...[4.6, 8.3, 12, 15.7].map((u) => ['S', u, u + 0.35, 4.7, 5, 0, 0.35, 0xd5d3cd])],
  floors: [['S', [[0, 0], [19.79, 0], [19.79, -2], [0, -2]], 5.05, false, 0xa39480]],
  rails: [['S', 0, 1.6, -0.1, 0.95, 4.5, 'bars', 0x3d3a36], ['S', 7.4, 18, -0.1, 0.95, 4.5, 'bars', 0x3d3a36]],
  boards: [...up(5.3, 3.1, 7).flatMap(([y, s]) => [0.4, 7.4].filter((u) => u < 1 || s % 5).map((u) => ['S', u, u + 7, y + 1.1, y + 2.85, 0.08, 'glass'])),
    ...[1, 2, 4, 5, 7].map((s) => ['S', 14.4, 19.4, 3.3 + 3.1 * s, 5.05 + 3.1 * s, 0.08, 'glass5']),
    ['A', 1, 3.8, 0, 2.7, 0.06, 'tan'], ['A', 1, 3.8, 2.75, 3.3, 0.07, 'fund'], ['A', 1, 3.8, 3.35, 4.5, 0.06, 'slats'], ...range(4).map((k) => ['A', 4.3 + 3 * k, 7.2 + 3 * k, 0, 4.4, 0.06, 'tan'])],
  pictures: { tan: pictures.tan, glass: [420, 105, glass(7, '#dedcd5', 3)], glass5: [300, 105, glass(5, '#dedcd5', 8)], slats: [160, 66, roller('#94836f', '#6b5c4f', [])], fund: plate(300, 58, '#211c19', [['ΜΕΓΑΡΟ Τ.Π.Δ.Υ.', 0.54, 'plain', 32, '#cdbd9a']]) },
  street: [['clear', 'S', 0.8, 3.7, 1.5, 'tree'], ['clear', 'S', 10.3, 3.8, 1.5, 'tree'], ['basket', 'S', 5, 4.2]],
};

const BLUE = 0x4a8fe0, STEEL = 0x4a3f3b, TAN = 0xc2b196;
const block = cut([[44.5, 48.2, 1], [13.2, 1.8, 1], [27.7, -7.8, 1], [25.8, -10.7, 1], [59.3, -33.1, 2], [76.4, -7.8, 2], [54.3, 6.9, 2], [55.4, 8.4, 2], [47.6, 13.6, 2], [62.7, 36, 2]], { 0: 3, 3: 2 });
const bank = {
  name: 'stadiou-pesmazoglou bank', at: AT, seed: 11269, levels: 5, gf: 8.2, fh: 3.6, back: 0, first: 1, paint: 0xe9e8e4, slab: [0.2, 0xe9e8e4],
  ring: block.ring,
  frames: { S: block.frames[0], P: block.frames[1], N: block.frames[2], R: block.frames[3], ...Object.fromEntries([4, 5, 6, 7, 8, 9].map((k) => ['w' + k, block.frames[k]])) },
  plain: [['S', 0, null, -0.8, 8.2, 0, 0x85878a], ['P', 0, null, -0.8, 8.2, 0, 0x47494b], ['N', 0, null, -0.8, 8.2, 0, TAN], ['R', 0, null, -0.8, 8.2, 0, 0xa8977d], ...[4, 5, 6, 7, 8, 9].map((k) => ['w' + k, 0, null, -0.8, 8.2, 0, 0xcfccc4])],
  // The map has one house where a lower classical one of tan stone follows in Πεσμαζόγλου: only its front can be told apart here.
  panes: range(7).flatMap((k) => [['R', 2 + 5.6 * k, 3.6 + 5.6 * k, 1.2, 4.2, 0.05, WINDOW, 0, 1, 1], ['R', 2 + 5.6 * k, 3.6 + 5.6 * k, 9.4, 12.6, 0.2, WINDOW, 0, 1, 1], ['R', 2 + 5.6 * k, 3.6 + 5.6 * k, 15.4, 17.8, 0.2, WINDOW, 0, 1, 3]]),
  boxes: [
    ['R', 0, 40.37, 8.2, 22.6, 0, 0.15, TAN], ['N', 0, 3.46, 8.2, 22.6, 0, 0.15, TAN], ['R', 0, 40.37, 7.8, 8.3, 0, 0.4, 0xcfc0a6], ['R', 0, 40.37, 19.4, 20, 0, 0.7, 0xcfc0a6], ...range(8).map((k) => ['R', 0.2 + 5.6 * k, 0.8 + 5.6 * k, 8.3, 19.4, 0.15, 0.32, 0xcfc0a6]),
    ['S', 0, 55.87, -0.6, 2.75, 1.25, 1.35, 0xe8eaeb], ['P', 9.2, 12.4, -0.6, 2.75, 1.25, 1.35, 0xe8eaeb], ['P', 15.4, 17.43, -0.6, 2.75, 1.25, 1.35, 0xe8eaeb],
    ['P', 12.6, 15.2, -0.6, 1.4, 0.8, 1.2, 0xa98a5c], ...range(10).map((k) => ['P', 11.2, 13, 3 + 1.95 * k, 3.08 + 1.95 * k, 0.05, 1.3, STEEL]),
    ...[11.2, 12.95].map((u) => ['P', u, u + 0.07, -0.6, 22.8, 1.2, 1.27, STEEL]), ...[13.4, 15.4, 17.3].map((u) => ['P', u, u + 0.07, -0.6, 8.6, 1.2, 1.27, STEEL]), ...[3, 5, 7].map((y) => ['P', 13, 17.4, y, y + 0.08, 0.05, 1.3, STEEL]),
    ['P', 2.2, 8.2, 22.9, 23.4, 0.3, 2, 0x5a5650],
  ],
  rails: [['S', 0, 55.87, 3.3, 10.4, 1.3, 'net', BLUE], ['P', 0, 3.7, 3, 19.8, 1.35, 'net', BLUE], ['P', 8.2, 11.1, 3, 19.8, 1.35, 'net', BLUE], ['P', 13.6, 16.2, 8.9, 1, 0.12, 'ornate', 0x2b2a29],
    ['S', 0, 55.87, 22.6, 1.3, -0.2, 'glass', 0xaebbc2], ['P', 0, 17.43, 22.6, 1.3, -0.2, 'glass', 0xaebbc2]],
  boards: [
    ...range(10).flatMap((k) => { const u = 5 + 5.05 * k; return [['S', u, u + 2.9, 15.9, 18.2, 0.04, 'deep'], ['S', u, u + 2.9, 19.5, 21.4, 0.04, 'deep2'], ['S', u, u + 2.9, 9.2, 14.2, 0.04, 'deep']]; }),
    ['P', 13.6, 16.2, 19.4, 21.2, 0.04, 'deep2'], ['P', 13.6, 16.2, 16.1, 17.9, 0.04, 'deep'], ['P', 13.6, 16.2, 9, 14.3, 0.04, 'deep'], ['P', 4.7, 6.7, 9, 14.3, 0.04, 'deep'],
    ['P', 3.8, 4.5, 0, 23, 1.5, 'mast'], ['P', 7.2, 7.9, 0, 23, 1.5, 'mast'],
    ...range(10).map((k) => ['S', 5.587 * k, 5.587 * (k + 1), 0, 2.75, 1.38, 'hoarding']), ['P', 9.2, 12.4, 0.1, 2.75, 1.38, 'hoarding'], ['P', 15.4, 17.43, 0.1, 2.75, 1.38, 'hoarding'],
  ],
  pictures: { deep: [170, 140, deep(1)], deep2: [190, 124, deep(2)], hoarding: [540, 266, hoarding], mast: [24, 700, mast] },
  street: [['clear', 'P', 10, 4.2, 1.8, 'tree']],
};

const CREAM = 0xf0ebdf, SAND = 0xc6b794, IRON = 0x232b27;
const LONG = 82.45, BAY = LONG / 15;
/** Tall windows between small pillars: a WINDOW pane of the shader would set much smaller ones into the wall. */
const tall = (n, stoneCol, frame) => (g, w, h) => {
  ground(g, w, h, stoneCol); const b = w / n;
  for (let k = 0; k < n; k++) {
    const x = k * b + b * 0.16, a = b * 0.68; (g.fillStyle = '#b9ae98'), g.fillRect(x - 4, 0, a + 8, h), (g.fillStyle = frame), g.fillRect(x, 5, a, h - 5), (g.fillStyle = '#3a454b');
    for (const [c, top, tallness] of [[0, 0.05, 0.22], [1, 0.05, 0.22], [0, 0.31, 0.65], [1, 0.31, 0.65]]) g.fillRect(x + a * (0.09 + 0.45 * c), h * top, a * 0.37, h * tallness);
  }
};
/** One bay between two giant pilasters: pair of windows under a gable, three small ones over it. */
const bay = (f, u, w) => [[f, u + w * 0.22, u + w * 0.78, 8.3, 11.8, 0.05, 'pair'], [f, u + w * 0.17, u + w * 0.83, 14.2, 17.2, 0.05, 'three']];
const stone = (f, u, w) => [['boxes', [f, u - 0.45, u + 0.45, 7.4, 18, 0, 0.3, 0xefe9da]], ['boxes', [f, u - 0.6, u + 0.6, -0.8, 7, 0, 0.25, SAND]], ['boards', [f, u + w * 0.17, u + w * 0.83, 11.85, 13, 0.12, 'gable']]];
const only = (list, kind) => list.filter((a) => a[0] === kind).map((a) => a[1]);
const main = range(15).flatMap((k) => stone('S', BAY * k + 0.62, BAY)), side = range(2).flatMap((k) => stone('P', 0.62 + 4.2 * k, 4.2)), back = [['w6', 7, 41.48], ['w7', 5, 28.47]];
const palace = cut([[15.3, -18.1, 1], [7.7, -13.1, 1], [5.1, -12.4, 1], [2.6, -14, 1], [-42.8, -82.8, 1], [-43.1, -85.5, 1], [-41.6, -87.5, 1], [-6.8, -110.1, 1], [16.9, -125.8, 0], [24.7, -114.1, 0], [-26.3, -81, 0], [-17.7, -68.3, 0], [-13.5, -61.3, 2], [9.7, -26.7, 0]], { 3: 4, 6: 2, 12: 2 });
const arsakeio = {
  name: 'stadiou-pesmazoglou arsakeio', at: AT, seed: 12910, levels: 3, gf: 7.4, fh: 5.6, back: 0, first: 9, paint: CREAM, slab: [0.2, CREAM],
  ring: palace.ring,
  frames: { P: palace.frames[0], E: palace.frames[1], F: palace.frames[2], S: palace.frames[3], w4: palace.frames[4], w5: palace.frames[5], w6: palace.frames[6], w7: palace.frames[7], w12: palace.frames[12] },
  plain: ['P', 'E', 'F', 'S', 'w4', 'w5', 'w6', 'w7', 'w12'].map((f) => [f, 0, null, -0.8, 7.4, 0, SAND]),
  panes: [
    ...range(15).filter((k) => ![11, 12, 14].includes(k)).map((k) => ['S', BAY * k + 1.7, BAY * k + 5, 0.2, 3.9, 0.05, BIG, SMALL, 2]),
    ['S', BAY * 14 + 1.7, BAY * 14 + 5, 0, 3.7, 0.05, DOOR, 0, 2],
    ...range(2).flatMap((k) => [['P', 1.6 + 4.2 * k, 3.9 + 4.2 * k, 0, 3.6, 0.05, DOOR]]),
    ...['E', 'F'].flatMap((f) => [[f, 0.45, 2.3, 4.5, 6.5, 0.05, BIG, SMALL]]),
    ...back.flatMap(([f, n, l]) => range(n).flatMap((k) => [[f, (l / n) * (k + 0.25), (l / n) * (k + 0.75), 0.2, 4, 0.05, BIG, SMALL]])),
  ],
  boxes: [
    ...only(main, 'boxes'), ...only(side, 'boxes'),
    ...[['S', LONG], ['P', 9.09], ['E', 2.73], ['F', 2.92], ['w4', 2.77], ['w5', 2.44], ['w6', 41.48], ['w7', 28.47]].flatMap(([f, l], k) => { const e = 0.004 * k; return [[f, 0, l, 7 + e, 7.45 + e, 0, 0.42, 0xefe9da], [f, 0, l, 13.2 + e, 13.5 + e, 0, 0.34, 0xefe9da], [f, 0, l, 18 + e, 18.5 + e, 0, 0.5, 0xefe9da], [f, 0, l, 18.5 + e, 18.85 + e, 0, 0.95, 0xf2ecdf], [f, 0, l, 18.85 + e, 19.7 + e, -0.4, 0, CREAM]]; }),
    ...[11, 14].flatMap((k) => [['S', BAY * k + 0.9, BAY * k + 5.7, 4.15, 4.55, 0.05, 2.1, IRON], ['S', BAY * k + 1, BAY * k + 5.6, 4.55, 4.7, 0.05, 1.7, 0x3a463f]]),
    ['S', BAY * 14 + 1.2, BAY * 14 + 5.4, 7.45, 7.65, 0.3, 1.1, 0xefe9da],
  ],
  rounds: range(15).flatMap((k) => [['S', BAY * k + 0.62, -0.2, 0.22, 19.7, 20.2, CREAM], ['S', BAY * k + 0.62, -0.2, 0.48, 20.2, 21.1, 0xefe9da]]),
  rails: [['S', BAY * 14 + 1.2, BAY * 14 + 5.4, 7.65, 1, 1.05, 'ornate', 0x2a2a28], ['S', 66, 78, -0.1, 0.95, 3.8, 'bars', 0x3d3a36]],
  boards: [
    ...range(15).filter((k) => k < 14).flatMap((k) => [...bay('S', BAY * k + 0.62, BAY), ['S', BAY * k + 1.9, BAY * k + 4.8, 4.75, 6.6, 0.05, 'grille']]), ...bay('S', BAY * 14 + 0.62, BAY - 0.62), ['S', BAY * 14 + 1.9, BAY * 14 + 4.8, 4.75, 6.6, 0.05, 'grille'],
    ...range(2).flatMap((k) => [...bay('P', 0.62 + 4.2 * k, 4.2), ['P', 1.6 + 4.2 * k, 3.9 + 4.2 * k, 4.3, 6.2, 0.05, 'grille']]), ...back.flatMap(([f, n, l]) => range(n).flatMap((k) => bay(f, (l / n) * k, l / n))),
    ...['E', 'F'].flatMap((f) => [[f, 0.4, 2.35, 8.3, 11.8, 0.05, 'one'], [f, 0.4, 2.35, 14.2, 17.2, 0.05, 'one']]),
    ...only(main, 'boards'), ...only(side, 'boards'), ['E', 0.4, 2.35, 0.1, 4, 0.06, 'sports', 0.35], ['F', 0.45, 2.45, 0.1, 4, 0.06, 'sports', 0.35], ...[11, 12].map((k) => ['S', BAY * k + 1.8, BAY * k + 4.9, 0.1, 3.9, 0.06, 'sports', 0.35]), ['P', 0.2, 0.9, 2.7, 3.07, 0.28, 'pesmazoglou'], ['S', LONG - 0.75, LONG - 0.1, 2.7, 3.05, 0.28, 'stadiou']],
  pictures: { pair: [210, 240, tall(2, '#f0ebdf', '#dcd6c8')], three: [230, 190, tall(3, '#f0ebdf', '#dcd6c8')], one: [110, 190, tall(1, '#f0ebdf', '#dcd6c8')], grille: [190, 122, tall(2, '#c6b794', '#4f6357')], gable: [230, 74, gable], sports: [230, 400, sports], stadiou: pictures.stadiou, pesmazoglou: pictures.pesmazoglou },
  glows: [['F', 1.4, 1.2, 3, 2.6, 2.2, 1], ['S', BAY * 11.6, 1.3, 3.2, 5, 2.2, 1]],
};

for (const house of [south, west, fund, bank, arsakeio]) house.storeys = blind(house.ring);

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_24': { 22184: south, 8882: west, 22182: fund, 11269: bank, 12910: arsakeio } };
