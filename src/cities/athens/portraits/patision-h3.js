// Πατησίων: the rounded interwar house with Coffee Lab and the ψητοπωλείο, and the white block with Everest beside it. Mapillary 570784998047017, 123414043501564, 337301951694495, 424327676364944, 3177438039167556 (February 2022).
// The photographs lie some 3.5 m south of the map along the avenue; the steps in the walls agree with the map, so the map's lines count and what the photographs show is moved on to them.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [90, -5270];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Short straight frames along an arc, because rails and boards only run straight. */
const chords = (name, wall, u, o, r, a, z, n) => Object.fromEntries(Array.from({ length: n }, (_, k) => {
  const p = (t) => { const w = ((a + ((z - a) * t) / n) * Math.PI) / 180; return [u + r * Math.sin(w), o + r * Math.cos(w)]; };
  return [name + k, { wall, from: p(k), to: p(k + 1) }];
}));
const span = (r, a, z, n) => 2 * r * Math.sin((((z - a) / n / 2) * Math.PI) / 180);

const CREAM = 0xe0d6c0, LIP = 0xd3c8b2, IRON = 0xa9a9a4, NAVY = 0x1d2140, AWN = 0x1f7a50, MAROON = 0x43201f;
const shutters = (grille) => (g, w, h) => {
  ground(g, w, h, '#c9bea6'), (g.fillStyle = '#5f6264'), g.fillRect(w * 0.05, h * 0.03, w * 0.9, h * 0.94);
  for (let k = 0; k < 4; k++) { const x = w * (0.07 + 0.22 * k); (g.fillStyle = '#7d8182'), g.fillRect(x, h * 0.05, w * 0.2, h * 0.9), (g.fillStyle = '#55595c'); for (let y = h * 0.09; y < h * 0.92; y += 6) g.fillRect(x + 4, y, w * 0.2 - 8, 2.5); }
  if (grille) { (g.fillStyle = '#e0dfda'); for (let k = 0; k <= 8; k++) g.fillRect(w * (0.05 + 0.11 * k), h * 0.03, 2.5, h * 0.94); for (const y of [0.03, 0.27, 0.5, 0.73, 0.95]) g.fillRect(w * 0.05, h * y, w * 0.9, 2.5); }
};
function bear(g, x, y, r) {
  (g.fillStyle = '#5a93c4'); for (const s of [-1, 1]) g.beginPath(), g.arc(x + s * r * 0.75, y - r * 0.7, r * 0.36, 0, 7), g.fill();
  g.beginPath(), g.ellipse(x, y, r, r * 1.05, 0, 0, 7), g.fill(), (g.fillStyle = '#eef0f0'), g.beginPath(), g.ellipse(x, y + r * 0.4, r * 0.6, r * 0.55, 0, 0, 7), g.fill();
  (g.fillStyle = '#15182a'); for (const s of [-1, 1]) g.beginPath(), g.arc(x + s * r * 0.4, y - r * 0.2, r * 0.13, 0, 7), g.fill(); g.beginPath(), g.ellipse(x, y + r * 0.22, r * 0.2, r * 0.13, 0, 0, 7), g.fill();
}
function coffee(g, w, h) { ground(g, w, h, '#15161d'), bear(g, w / 2, h * 0.36, h * 0.25), says(g, 'Coffee Lab', w / 2, h * 0.82, w * 0.8, 'slab', h * 0.27, '#f0efea'); }
function bar(g, w, h) {
  ground(g, w, h, '#14151a'); const r = dice(7); (g.fillStyle = '#2b2a2c'), g.fillRect(w * 0.05, h * 0.05, w * 0.9, h * 0.9);
  for (let k = 0; k < 26; k++) (g.fillStyle = ['#6f7f86', '#8a6a44', '#c9c4b5', '#3f6f97'][k % 4]), g.fillRect(w * (0.08 + 0.8 * r()), h * (0.3 + 0.12 * (k % 3)), 8, 11);
  (g.fillStyle = '#8c5f35'), g.fillRect(w * 0.05, h * 0.66, w * 0.9, h * 0.05); for (let k = 0; k < 12; k++) (g.fillStyle = k % 2 ? '#77502c' : '#5f3f24'), g.fillRect(w * (0.07 + 0.073 * k), h * 0.71, w * 0.066, h * 0.25);
  (g.fillStyle = '#15161d'), g.fillRect(w * 0.48, 0, 6, h * 0.66);
}
const TAUPE = '#75695a', LEAF = '#1f8a55';
const board = (lines) => (g, w, h) => { ground(g, w, h, '#a39a78'); (g.strokeStyle = '#6a5f50'), (g.lineWidth = 5), g.strokeRect(0, 0, w, h); lines.forEach((t, k) => says(g, t, w / 2, h * ((k + 0.6) / (lines.length + 0.15)), w * 0.86, 'comic', h * (0.9 / lines.length) * 0.85, LEAF)); };
function ariston(g, w, h) {
  ground(g, w, h, TAUPE); (g.fillStyle = '#d9682a'), g.beginPath(); [[0.03, 0.55], [0.07, 0.3], [0.11, 0.32], [0.13, 0.1], [0.17, 0.36], [0.155, 0.6], [0.18, 0.8], [0.12, 0.72], [0.08, 0.86]].forEach(([x, y], k) => g[k ? 'lineTo' : 'moveTo'](w * x, h * y)), g.fill();
  (g.fillStyle = LEAF), g.fillRect(w * 0.02, h * 0.5, w * 0.16, h * 0.13), (g.fillStyle = '#d8d6b5'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.03 + 0.016 * k), h * 0.54, w * 0.01, h * 0.05);
  says(g, 'Το', w * 0.25, h * 0.4, w * 0.07, 'comic', h * 0.3, LEAF), says(g, 'ΑΡΙΣΤΟΝ', w * 0.58, h * 0.32, w * 0.56, 'slab', h * 0.52, LEAF, 800), says(g, 'ΨΗΤΟΠΩΛΕΙΟ', w * 0.7, h * 0.77, w * 0.54, 'slab', h * 0.36, LEAF, 800);
}
function counter(g, w, h) {
  ground(g, w, h, '#2a1d1b'), (g.fillStyle = '#4a2a27'), g.fillRect(0, h * 0.6, w, h * 0.4), (g.fillStyle = '#c3bfb4'), g.fillRect(0, h * 0.1, w, 5), g.fillRect(0, h * 0.55, w, h * 0.05);
  (g.fillStyle = '#8f9290'), g.fillRect(w * 0.05, h * 0.14, w * 0.9, h * 0.4), (g.fillStyle = '#33302e'), g.fillRect(w * 0.08, h * 0.18, w * 0.84, h * 0.32);
  (g.fillStyle = '#e8c46a'), g.fillRect(w * 0.12, h * 0.2, w * 0.76, 4), (g.fillStyle = '#b5743a'); for (const x of [0.6, 0.78]) g.fillRect(w * x, h * 0.25, w * 0.09, h * 0.22);
  (g.fillStyle = '#e4e0d0'), g.fillRect(w * 0.08, h * 0.2, w * 0.2, h * 0.28), (g.fillStyle = '#9c988e'), g.fillRect(w * 0.3, h * 0.7, w * 0.4, h * 0.14);
}
const menu = (g, w, h) => { ground(g, w, h, '#dcd3bd'), (g.fillStyle = '#9c3325'), g.fillRect(w * 0.1, h * 0.05, w * 0.8, h * 0.12); for (const y of [0.3, 0.52, 0.74]) (g.fillStyle = '#b9772f'), g.beginPath(), g.ellipse(w / 2, h * y, w * 0.32, h * 0.07, 0, 0, 7), g.fill(), (g.fillStyle = '#55504a'), g.fillRect(w * 0.2, h * (y + 0.09), w * 0.6, 3); };
const timber = (g, w, h) => { const r = dice(5); for (let x = 0; x < w; x += 9) (g.fillStyle = ['#6b3019', '#74361d', '#5f2a16', '#7b3b20'][Math.floor(r() * 4)]), g.fillRect(x, 0, 9, h), (g.fillStyle = '#3f1b0e'), g.fillRect(x, 0, 1.5, h); g.fillRect(0, 0, w, 6); };

const F = [0, 1], GF = 4.6, FH = 3.5, OUT = 3.3;
const bend = span(OUT - 0.06, -90, 0, 5), nook = span(1.24, 0, 90, 3);
const cream = {
  name: 'patision-h3 cream', at: AT, seed: 31327, levels: 3, gf: GF, fh: FH, back: 0, first: 1, paint: CREAM, slab: [0.22, LIP], worn: 0.22,
  ring: [[1.4, -5.8, 1], [1, -2.4, 2], [2, -2.3, 1], [1.1, 4.2, 2], [-0.3, 4, 1], [-0.82, 6.45, 1], [-3.55, 8.22, 1], [-5.6, 7.78, 2], [-6.1, 8.7, 1], [-10.7, 7.4, 2], [-10.3, 6, 1], [-12.9, 5.5, 0], [-9.4, -6.2, 2], [-7.1, -5.6, 2], [-6.8, -6.9, 0]],
  frames: { R: { wall: 0 }, B: { wall: 2 }, T: { wall: 3 }, L: { wall: 4 }, C: { wall: 5 }, S: { wall: 6 }, P: { wall: 8 }, Q: { wall: 10 }, A: { wall: 2, from: [0, -1], to: [9.95, -1] }, shed: { wall: 8, from: [2.2, 0], to: [2.2, 2.6] }, ...chords('c', 4, 0, -2.3, OUT - 0.06, -90, 0, 5), ...chords('p', 8, 1.2, 0, 1.09, -90, 90, 5), ...chords('n', 0, 2.05, 0, 1.24, 0, 90, 3) },
  storeys: { 0: [[3.42, 'blind']], 2: [[6.56, 'blind']], 4: [[2.5, 'blind']], 5: [[3.25, 'blind']], 6: [[2.1, 'blind']], 8: [[4.78, 'blind']], 10: [[2.65, 'blind']] },
  plain: [['A', 0, null, -0.8, GF, 0, 0x4a3029], ['T', 0, 0.45, -0.8, GF, 0, 0x17181f], ['L', 0, null, -0.8, GF, 0, 0x17181f], ['C', 0, null, -0.8, GF, 0, 0x17181f], ['S', 0, null, -0.8, GF, 0, 0xc9bb9c], ['P', 0, null, -0.8, GF, 0, 0xcdbf9f], ['Q', 0, null, -0.8, GF, 0, 0xcdbf9f]],
  panes: [['A', 1.2, 6.5, 0.9, 3.3, 0.05, SHOP, CAFE, 3], ['A', 6.7, 7.7, 0.1, 2.7, 0.05, DOOR], ['P', 0.3, 1.5, 0, 2.6, 0.05, DOOR], ['Q', 1.2, 2.3, 0, 2.4, 0.05, DOOR],
    ...F.flatMap((k) => { const y = GF + FH * k; return [['L', 0.6, 1.9, y + 0.1, y + 2.5, 0.04, WINDOW, 0, 1, k + 1], ['S', 0.5, 1.7, y + 0.1, y + 2.5, 0.04, WINDOW, 0, 1, k + 1]]; })],
  rounds: [['L', 0, -2.3, 2.3, GF, 12.55, CREAM, -90, 0], ['L', 0, -2.3, 2.6, 11.6, 11.82, LIP, -90, 0],
    ...F.flatMap((k) => { const y = GF + FH * k; return [['L', 0, -2.3, OUT, y - 0.2, y + 0.38, LIP, -90, 0], ['L', 0, -2.3, 2.33, y + 0.4, y + 2.5, 0, -62, -36, WINDOW, 1, 0, k + 1], ['R', 2.05, 0, 1.3, y - 0.2, y + 0.3, LIP, 0, 90], ['P', 1.2, 0, 1.15, y - 0.2, y + 0.35, LIP, -90, 90]]; })],
  boxes: [
    ...F.flatMap((k) => { const y = GF + FH * k; return [['L', 0, 2.5, y - 0.2, y + 0.38, 0, 1, LIP], ['S', 0, 2.1, y - 0.2, y + 0.38, 0, 1, LIP], ['R', 0, 2.05, y - 0.2, y + 0.3, 0, 1.3, LIP], ['R', 0.15, 0.95, y + 2.2, y + 2.8, 0, 0.35, 0xd8d8d2]]; }),
    ['L', 0, 2.5, 11.6, 11.82, 0, 0.3, LIP], ['S', 0, 2.1, 11.6, 11.82, 0, 0.3, LIP], ['B', -0.05, 6.6, 12.5, 12.75, -0.2, 0.1, LIP], ['B', 0, 6.55, 11.6, 12.5, -0.2, 0.01, CREAM],
    ['A', 1.1, 9.85, 3.3, 4.45, 0, 0.6, 0x75695a], ['A', 1.2, 6.5, 0, 1.1, 1.65, 1.73, MAROON], ['A', 1.2, 1.28, 0, 1.1, 0.02, 1.65, MAROON], ['A', 6.42, 6.5, 0, 1.1, 0.02, 1.65, MAROON], ['A', 6.6, 9.9, -0.4, 0.12, 0, 0.45, 0x9a5a40],
    ['P', 2.2, 7.6, 0, 2.7, -0.4, 2.6, 0x68301a], ['P', 2, 7.8, 2.7, 2.84, -0.4, 2.85, 0x3b3532], ['P', 0.1, 1.9, 2.8, 2.98, 0, 0.9, LIP],
  ],
  floors: [['B', [[0, 0], [9.95, 0], [9.95, -1.05], [0, -1.45]], GF - 0.02, false, 0xb8ab90]],
  rails: [...F.flatMap((k) => { const y = GF + FH * k + 0.38; return [['L', 0, 2.5, y, 0.55, 0.94, 'bars', IRON], ['S', 0, 2.1, y, 0.55, 0.94, 'bars', IRON], ['R', 0, 2.05, y - 0.08, 0.6, 1.24, 'bars', IRON], ...[0, 1, 2, 3, 4].map((n) => ['c' + n, 0, bend, y, 0.55, 0, 'bars', IRON]), ...[0, 1, 2, 3, 4].map((n) => ['p' + n, 0, span(1.09, -90, 90, 5), y - 0.03, 0.6, 0, 'bars', IRON]), ...[0, 1, 2].map((n) => ['n' + n, 0, nook, y - 0.08, 0.6, 0, 'bars', IRON])]; })],
  cloths: [['A', 1.1, 6.55, 3.25, 2.1, 0.85, AWN], ['A', 6.65, 9.85, 3.28, 1.6, 0.45, AWN], ['L', 0, 2.45, 3.3, 1.8, 0.7, NAVY], ['C', 0.1, 3.2, 3.3, 1.8, 0.7, NAVY]],
  boards: [['A', 1.1, 2.75, 3.3, 4.45, 0.62, 'trad', 0.3], ['A', 2.75, 8.1, 3.3, 4.45, 0.62, 'ariston', 0.3], ['A', 8.1, 9.85, 3.3, 4.45, 0.62, 'gyros', 0.3], ['A', 7.8, 9.3, 0.12, 2.8, 0.06, 'counter', 0.4], ['A', 9.35, 9.85, 1.1, 2.5, 0.06, 'menu', 0.1],
    ['C', 0.5, 2.75, 3.32, 4.55, 0.07, 'coffee', 0.4], ['L', 0.15, 2.35, 3.32, 4.52, 0.07, 'coffee', 0.4], ['C', 0.1, 3.15, 0, 3.1, 0.06, 'bar', 0.35], ['L', 0.05, 2.45, 0, 3.1, 0.06, 'bar', 0.35],
    ...F.flatMap((k) => { const y = GF + FH * k; return [['B', 1.4, 2.9, y + 1.1, y + 2.9, 0.05, k ? 'plainshut' : 'bars'], ['B', 4.4, 5.8, y + 1.1, y + 2.9, 0.05, k ? 'plainshut' : 'bars'], ['R', 1.05, 2.5, y + 0.3, y + 2.6, 0.05, 'plainshut']]; }),
    ...F.flatMap((k) => { const y = GF + FH * k; return [['P', 0.6, 1.8, y + 0.3, y + 2.6, 0.05, 'plainshut'], ['P', 2.5, 3.3, y + 1, y + 2.9, 0.05, 'plainshut'], ['P', 3.7, 4.5, y + 1, y + 2.9, 0.05, 'plainshut']]; }),
    ['P', 2.2, 7.6, 0, 2.7, 2.62, 'timber'], ['shed', 0, 2.6, 0, 2.7, 0.02, 'timber']],
  pictures: { bars: [150, 170, shutters(true)], plainshut: [150, 170, shutters(false)], coffee: [250, 136, coffee], bar: [290, 295, bar], trad: [190, 121, board(['Παρα', 'δοσια', 'κό'])], ariston: [600, 118, ariston], gyros: [200, 120, board(['γυράδ', 'ικο'])], counter: [165, 290, counter], menu: [60, 150, menu], timber: [400, 200, timber] },
  glows: [['A', 8.4, 1.4, 2.8, 1.8, 2, 1.2], ['C', 1.6, 1.3, 2.8, 2.4, 2, 1]],
  street: [['clear', 'B', 6.4, 7.5, 2, 'tree'], ['mulberry', 'B', 4.7, 5.2, 0.8], ['mulberry', 'B', 9, 5.2, 0.8], ['mulberry', 'P', 8.6, 3.6, 0.7], ['kiosk', 'L', -8, 6, 1.9]],
};

const STONE = 0xd2cfc8, DARK = 0x47474a, RED = '#c5172b';
const sign = (g, w, h) => { ground(g, w, h, '#4c4b4c'), says(g, 'everest', w / 2, h * 0.5, w * 0.74, 'plain', h * 1.05, RED, 900); (g.fillStyle = '#8d8c8a'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.08 + 0.2 * k), 3, 7, 8); };
const grille = (g, w, h) => { ground(g, w, h, '#55575a'), (g.fillStyle = '#c4c6c5'); for (let y = 4; y < h; y += 7) g.fillRect(0, y, w, 3.5); (g.fillStyle = '#e2e3e1'); for (let k = 0; k <= 12; k++) g.fillRect((w - 4) * (k / 12), 0, 4, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h - 5, w, 5); };
const poster = (g, w, h) => { ground(g, w, h, '#b81f2c'), (g.fillStyle = '#f1ece6'), g.beginPath(), g.arc(w / 2, h * 0.27, w * 0.34, 0, 7), g.fill(), (g.fillStyle = '#2a2224'), g.fillRect(w * 0.28, h * 0.22, w * 0.44, 7), g.fillRect(w * 0.28, h * 0.29, w * 0.44, 7), g.fillRect(w * 0.1, h * 0.56, w * 0.8, h * 0.38), (g.fillStyle = '#cfc8c2'); for (const y of [0.62, 0.7, 0.78]) g.fillRect(w * 0.2, h * y, w * 0.6, 3); };
const green = (g, w, h) => { ground(g, w, h, '#1f7f4c'), says(g, 'Groupama', w * 0.38, h * 0.54, w * 0.34, 'plain', h * 0.6, '#eef3ee'), (g.fillStyle = '#cfe3d5'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.6 + 0.026 * k), h * 0.42, w * 0.018, h * 0.22); };
const insurer = (g, w, h) => { ground(g, w, h, '#dcdcda'), (g.fillStyle = '#2b4fa0'), g.fillRect(w * 0.02, h * 0.16, w * 0.045, h * 0.68), (g.fillStyle = '#dcdcda'), g.beginPath(), g.arc(w * 0.055, h * 0.5, h * 0.2, 0, 7), g.fill(), says(g, 'ΕΥΡΩΠΑΪΚΗ ΠΙΣΤΗ', w * 0.54, h * 0.55, w * 0.88, 'plain', h * 0.74, '#2b4fa0', 800); };

const BAYS = [['E', 1.9, 6.5], ['E', 7.9, 12.6], ['S', 0.5, 4.6], ['S', 6, 10.6], ['S', 12, 16.6]], UP = 4.9, STEP = 3.3;
const shrubs = (front, a, z, seed) => { const r = dice(seed), out = []; for (let u = a; u < z - 0.5; u += 0.55 + 0.5 * r()) out.push([front, u, u + 0.5 + 0.3 * r(), 19.2, 19.7 + 1.5 * r() * r(), 0.05 - 0.4 * r(), 0.5 + 0.25 * r(), [0x4d5f38, 0x5d6b41, 0x3f5232, 0x72744c][Math.floor(r() * 4)]]); return out; };
const white = {
  name: 'patision-h3 white', at: AT, seed: 32148, levels: 5, gf: UP, fh: STEP, back: 0, first: 9, paint: STONE, slab: [0.22, STONE], worn: 0.4,
  ring: [[-15.5, -27, 1], [1.33, -21.02, 1], [2.8, -18.7, 1], [1.4, -5.8, 0], [-10, -7.5, 2], [-12.5, -9.3, 2], [-12.2, -10.4, 2], [-13, -10.6, 2], [-12.2, -13.5, 2], [-19, -16.8, 0]],
  frames: { S: { wall: 0 }, K: { wall: 1 }, E: { wall: 2 } },
  storeys: { 0: [[17.87, 'blind']], 1: [[2.75, 'blind']], 2: [[12.98, 'blind']] },
  plain: [['S', 0, null, -0.8, UP, 0, STONE], ['K', 0, null, -0.8, UP, 0, STONE], ['E', 0, null, -0.8, UP, 0, STONE]],
  panes: BAYS.flatMap(([f, a, z], n) => [[f, a + 0.1, z - 0.1, 0.05, 2.5, 0.05, BIG, n < 3 ? CAFE : SMALL, 3], ...(n === 1 ? [] : [[f, a + 0.1, z - 0.1, 3.5, 4.75, 0.05, BIG, OFFICE, 3]]), ...[0, 1, 2, 3].map((k) => [f, a + 0.05, z - 0.05, UP + 1.1 + STEP * k, UP + 2.75 + STEP * k, 0.05, BIG, OFFICE, 4, k + 1])]),
  rounds: [['E', 12.95, -2.2, 2.55, -0.8, 19.4, STONE, 0, 77]],
  boxes: [
    ...[['E', 0, 1.9], ['E', 6.5, 7.9], ['E', 12.6, 12.96], ['S', 0, 0.5], ['S', 4.6, 6], ['S', 10.6, 12], ['S', 16.6, 17.85]].map(([f, a, z]) => [f, a, z, -0.8, 19.4, 0, 0.35, STONE]),
    ...BAYS.flatMap(([f, a, z]) => [[f, a, z, 2.55, 3.45, 0, 0.12, 0x4c4b4c], ...[0, 1, 2, 3].map((k) => [f, a, z, UP + 2.78 + STEP * k, UP + 3.2 + STEP * k, 0, 0.1, DARK]),
      ...[0, 1, 2, 3, 4].flatMap((k) => { const y = UP - 0.1 + STEP * k; return [[f, a, z, y, y + 0.22, 0, 0.45, 0x9b9891], [f, a, z, y + 0.22, y + 0.5, 0, 0.68, 0xb2afa8], [f, a, z, y + 0.5, y + 0.88, 0, 0.76, 0xc6c3bc], [f, a, z, y + 0.88, y + 1.1, 0, 0.6, 0xd5d2cb]]; })]),
    ...[[2.1, 0], [8.1, 0], [11.3, 0], [8, 1], [2, 3], [3.4, 3], [8, 3], [11, 3]].map(([u, k]) => ['E', u, u + 0.85, UP + 1.05 + STEP * k, UP + 1.7 + STEP * k, 0.06, 0.5, 0xd9d8d2]),
    ['E', 0.3, 11.5, 21.3, 21.45, -4.5, -0.2, 0x4d3a35], ['E', 0.3, 11.5, 18.2, 21.3, -4.5, -4.3, 0x5a4a42], ...[0.4, 4, 7.6, 11.2].map((u) => ['E', u, u + 0.12, 18.2, 21.3, -0.5, -0.38, 0x4d3a35]),
    ...shrubs('E', 0.5, 6.4, 11), ...shrubs('E', 7.9, 12.9, 23), ...shrubs('S', 0.6, 4.6, 31),
  ],
  cloths: [['E', 1.6, 6.6, 2.62, 1.5, 0.4, 0x686664], ['E', 7.7, 12.7, 2.62, 1.5, 0.4, 0x686664]],
  boards: [['E', 1.95, 6.45, 2.68, 3.42, 0.14, 'sign', 0.5], ['E', 7.95, 12.55, 2.68, 3.42, 0.14, 'sign', 0.5], ['S', 0.55, 4.55, 2.68, 3.42, 0.14, 'sign', 0.5], ['E', 8, 12.5, 3.5, 4.75, 0.06, 'grille'],
    ['E', 6.9, 7.5, 0.8, 2.2, 0.37, 'poster', 0.1], ['E', 0.9, 1.4, 0.8, 2.2, 0.37, 'poster', 0.1], ['E', 12.62, 12.94, 2.35, 2.62, 0.37, 'street'],
    ['E', 3.7, 11.6, 12.35, 13.3, 0.85, 'insurer', 0.3], ['E', 1.5, 6.4, 9.1, 9.7, 0.82, 'green', 0.2]],
  pictures: { sign: [460, 76, sign], grille: [450, 125, grille], poster: [70, 160, poster], street: [40, 34, (g, w, h) => { ground(g, w, h, '#234f94'), (g.fillStyle = '#dfe5ee'); for (const y of [0.25, 0.5, 0.72]) g.fillRect(w * 0.15, h * y, w * 0.7, 3); }], insurer: [640, 77, insurer], green: [390, 48, green] },
  glows: [['E', 4.2, 1.4, 3, 2.8, 2, 1.2], ['E', 10.2, 1.4, 3, 2.8, 2, 1.2]],
  street: [['clear', 'E', 6.5, 7.1, 2, 'tree'], ['clear', 'E', -3.8, 8.5, 2, 'tree'], ...[2, 5, 8, 11].map((u) => ['bollard', 'E', u, 7.2])],
};

export const PORTRAITS = { '18_5': { 31327: cream, 32148: white } };
