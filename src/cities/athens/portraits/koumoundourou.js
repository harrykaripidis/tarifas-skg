// Πειραιώς with Μυλλέρου by Πλατεία Κουμουνδούρου, measured on panoramas of 2022 and 2023 (Mapillary 598783378895658, 1852291381823908, 942478083460329, 1170324170183468, 1119708308637073,
// 313290334213460) that were stood upright first. See src/world/portrait.js for what the numbers are.
import { BIG, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [-1236, -591];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const line = (g, col, wide, ...pts) => { (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath(), pts.forEach(([x, y], k) => g[k ? 'lineTo' : 'moveTo'](x, y)), g.stroke(); };
const glass = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.6, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const many = (n, f) => Array.from({ length: n }, (_, k) => f(k));
/** Tags that nobody can read. */
function tags(g, x, y, w, h, s, n, cols, wide = 2) {
  const r = dice(s); g.lineCap = g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    let a = x + w * 0.8 * r(), b = y + h * (0.15 + 0.7 * r()); const q = 9 + 13 * r(); g.strokeStyle = cols[k % cols.length], g.lineWidth = wide * (0.6 + 0.8 * r()), g.beginPath(), g.moveTo(a, b);
    for (let j = 0; j < 5; j++) r() < 0.4 ? g.lineTo((a += q * (0.5 * r() - 0.05)), b + q * (1.8 * r() - 0.9)) : g.bezierCurveTo(a - q * r(), b - q * 1.7 * r(), a + q * 1.5 * r(), b - q * r(), (a += q * (0.2 + 0.7 * r())), b + q * (1.4 * r() - 0.5)); g.stroke();
  }
}
/** A row of fat shapes like letters, that spell nothing. */
function fat(g, x, y, w, h, n, s, fill, edge, wide = 5) {
  const r = dice(s), q = w / n; g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    const a = x + k * q, c = q * 0.94, t = y + h * 0.1 * r(), u = 0.3 + 0.15 * r(); g.beginPath();
    [[[0, 0], [1, 0.1 * r()], [1, u], [0.45, u + 0.02], [0.45, 0.5], [0.95, 0.52], [1, 1], [0.6, 1], [0.55, 0.72], [0.4, 0.74], [0.38, 1], [0, 0.97]], [[0.1, 0.1], [0.45, 0], [0.5, 0.65], [0.95, 0.6], [1, 1], [0.1 * r(), 0.95]], [[0, 0.05], [0.4, 0], [0.55, 0.45], [0.65, 0], [1, 0.08], [0.8, 0.95], [0.3, 1]],
     [[0.05, 0], [0.95, 0.05], [1, 0.3], [0.5, 0.28], [0.52, 0.4], [0.9, 0.42], [0.88, 0.62], [0.5, 0.62], [0.5, 0.76], [1, 0.74], [0.98, 1], [0, 0.96]], [[0.3, 0], [0.7, 0.03], [1, 1], [0.66, 0.98], [0.6, 0.7], [0.4, 0.7], [0.32, 1], [0, 0.96]]][Math.floor(5 * r())].forEach(([p, v], j) => { const X = a + (k % 2 ? 1 - p : p) * c, Y = t + v * h * 0.92; j ? g.lineTo(X, Y) : g.moveTo(X, Y); });
    g.closePath(), (g.strokeStyle = edge), (g.lineWidth = wide * 2), g.stroke(), (g.fillStyle = fill), g.fill();
  }
}

// --- north-east: the empty offices of the social insurance behind a fence of iron sheets ---
const BUFF = 0xd9c48c, BUF = '#d9c48c', GROSS = 0xc6baa4;
/** The row of windows of one storey, 12 m by 1.35: old blinds, a few panes gone. */
const row = (s) => (g, w, h) => {
  const r = dice(s), n = 15, b = w / n; ground(g, w, h, '#77705f');
  for (let k = 0; k < n; k++) { const gone = r() < 0.16; if (gone) box(g, '#1c1a18', k * b + 1, 2, b - 2, h - 4); else { box(g, ['#a9a08c', '#b7ae99', '#968e7c'][Math.floor(3 * r())], k * b + 1, 2, b - 2, h - 4); for (let y = 5; y < h - 4; y += 4) box(g, 'rgba(70,64,52,.45)', k * b + 2, y + 2 * r(), b - 4, 1.4); } }
  for (let k = 0; k <= n; k += 3) box(g, '#c9bc98', k * b - 2, 0, 4, h);
};
const open = (g, w, h) => { ground(g, w, h, '#241f1b'); for (let k = 0; k <= 4; k++) box(g, '#9c9078', (k * (w - 10)) / 4, 0, 10, h); box(g, '#4a4136', 0, h * 0.8, w, h * 0.2); };
/** Iron sheets with letters sprayed all along, 10 m by 3.3. */
const fence = (s, fill, edge, n) => (g, w, h) => { const r = dice(s); ground(g, w, h, '#8d8c88'); for (let y = 0; y < h; y += 6) box(g, '#6f6e6b', 0, y, w, 2); for (let k = 0; k < 5; k++) box(g, '#5d5b58', w * r(), 0, 2, h); if (n) fat(g, w * 0.02, h * 0.3, w * 0.96, h * 0.62, n, s, fill, edge, 4), tags(g, 0, h * 0.05, w, h * 0.25, s, 5, ['#3f8f7c', '#26282b'], 2), tags(g, 0, h * 0.4, w, h * 0.5, s + 4, 4, ['#a83a4c'], 2); else tags(g, 0, h * 0.15, w, h * 0.8, s, 14, ['#26282b', '#7a4a6a', '#3f8f7c'], 3.2); };
function banner(g, w, h) { // the sheet of the builder down the front of the stairs, 5 m by 17
  ground(g, w, h, '#4d4e4c');
  for (const y of [0.02, 0.46]) { says(g, 'macon', w * 0.5, h * (y + 0.035), w * 0.8, 'round', h * 0.062, '#c9c8c0'), says(g, 'construction', w * 0.5, h * (y + 0.08), w * 0.7, 'thin', h * 0.024, '#a9a8a0'), box(g, '#cbc7b8', w * 0.03, h * (y + 0.11), w * 0.94, h * 0.2);
    for (let k = 0; k < 6; k++) line(g, '#4d4e4c', 5 + k, [w * 0.03, h * (y + 0.17 + k * 0.025)], [w * 0.35, h * (y + 0.12 + k * 0.034)], [w * 0.97, h * (y + 0.16 + k * 0.03)]); }
  box(g, '#3c3a36', 0, h * 0.8, w, h * 0.2); for (let k = 0; k < 6; k++) box(g, '#5a564e', w * (0.08 + k * 0.17), h * 0.8, 3, h * 0.2);
}
const scaffold = (g, w, h) => { ground(g, w, h, '#2c2722'); for (let k = 0; k < 5; k++) box(g, '#8d8069', 0, (k * h) / 5, w, h * 0.035); for (const x of [0.02, 0.34, 0.66, 0.94]) box(g, '#8d8069', w * x, 0, w * 0.045, h); for (let k = 0; k < 9; k++) box(g, '#b3aca0', (k * w) / 8, 0, 2, h); for (let k = 0; k < 10; k++) box(g, '#b3aca0', 0, (k * h) / 9, w, 2), line(g, '#8f897e', 1.5, [(k % 4) * w * 0.25, (k * h) / 9], [((k % 4) + 1) * w * 0.25, ((k + 1) * h) / 9]); };
const letters = (text, gone) => (g, w, h) => { ground(g, w, h, BUF); const n = text.length; [...text].forEach((c, k) => { if (!gone.includes(k)) says(g, c, (w * (k + 0.5)) / n, h * 0.54, w / n, 'plain', h * 0.86, '#44688c', 800); }); };
const FL = many(6, (k) => 5.15 + 2.74 * k), ika = {
  name: 'koumoundourou-ika', at: AT, seed: 6413, style: 2, levels: 8, gf: 4.9, fh: 2.74, back: 0, first: 99, paint: BUFF,
  // only the high part on Πειραιώς: the low wing behind it is a box
  ring: [[28, -27.5, 0], [1.8, -12.9, 1], [-0.6, -17.3, 1], [-3.3, -15.8, 1], [-8.2, -24.6, 2], [-0.4, -28.9, 2], [21.4, -40.6, 2]],
  frames: { S: { wall: 0 }, a: { wall: 1 }, b: { wall: 2 }, M: { wall: 3 }, back: { wall: 4 } },
  storeys: { 0: [[13, 'blind'], [20.4, 'blind', { tint: 0x5a554c }], [29.994, 'blind']], 1: [[5.012, 'blind']], 2: [[3.089, 'blind', { tint: GROSS }]], 3: [[10.072, 'blind', { tint: GROSS }]], 4: [[8.907, 'blind', { tint: GROSS }]], 5: [[24.741, 'blind', { tint: GROSS }]], 6: [[14.67, 'blind', { tint: GROSS }]] },
  plain: [['S', 0, null, -0.8, 4.9, -0.02, 0x3a352e], ['a', 0, null, -0.8, 4.9, 0, BUFF], ['b', 0, null, -0.8, 4.9, 0, GROSS], ['M', 0, null, -0.8, 4.9, 0, GROSS], ['back', 0, null, -0.8, 4.9, 0, GROSS]], panes: [],
  boxes: [
    ['S', 0, 13, 4, 5.1, 0, 0.12, BUFF], ['S', 20.4, 29.99, 4, 5.1, 0, 0.12, BUFF], ...[0.3, 3.4, 6.6, 9.8, 12.6, 20.8, 24, 27, 29.4].map((u) => ['S', u, u + 0.5, -0.6, 4, 0, 0.3, 0x9a8f7a]),
    ...FL.flatMap((y) => [['S', 0, 13, y + 1.36, y + 2.74, 0, 0.12, BUFF], ['S', 20.4, 29.99, y + 1.36, y + 2.74, 0, 0.12, BUFF]]), ['S', 0, 13, 23.1, 24.3, 0, 0.16, BUFF], ['S', 20.4, 29.99, 23.1, 24.3, 0, 0.16, BUFF], ['S', 0, 0.5, 4, 24.3, 0, 0.16, BUFF], ['S', 29.5, 29.99, 4, 24.3, 0, 0.16, BUFF],
    ['S', 13.4, 18.8, 3.6, 25.6, 0, 1.6, 0x4a4b49], ['M', 0, 10.06, 24.05, 24.6, -9, 0, GROSS],
    ['S', -0.4, 30.4, -0.8, 3.25, 1.75, 1.83, 0x8d8c88],
    ['S', 30.05, 38.2, -0.6, 15, -12, 0, 0x8d8069], ['S', 30.05, 38.2, -0.8, 2.8, 0.6, 0.66, 0x8d8c88], ['M', -34, -2.3, -0.8, 13.2, -22, -10.4, 0xb8aa84], ...many(3, (k) => ['M', -19.5, -3, 4.6 + 3 * k, 6.2 + 3 * k, -10.4, -10.34, 0x5b5a54]),
  ],
  boards: [
    ...FL.flatMap((y, k) => [['S', 0.5, 13, y, y + 1.36, 0.04, k % 2 ? 'rowA' : 'rowB'], ['S', 20.45, 29.5, y, y + 1.36, 0.04, k % 2 ? 'rowC' : 'rowA']]), ['S', 0.5, 13, 21.6, 23.1, 0.04, 'open'], ['S', 20.45, 29.5, 21.6, 23.1, 0.04, 'open'],
    ['S', 1.2, 12.6, 4.15, 4.95, 0.15, 'idryma'], ['S', 21, 28.6, 4.15, 4.95, 0.15, 'aliseon'], ['S', 13.6, 18.6, 7.4, 25.2, 1.63, 'banner'], ['S', 23.6, 26.6, 9.1, 11.6, 0.3, 'notice'], ['S', 15, 19, 3.35, 4.3, 1.88, 'architects'],
    ['S', -0.2, 11, -0.1, 3.2, 1.86, 'fenceA'], ['S', 11.1, 20.5, -0.1, 3.2, 1.86, 'fenceB'], ['S', 20.6, 30.3, -0.1, 3.2, 1.86, 'fenceC'], ['S', 30.1, 38.15, 0, 14.9, 0.04, 'scaffold'],
  ],
  pictures: { rowA: [430, 46, row(3)], rowB: [430, 46, row(41)], rowC: [340, 46, row(77)], open: [330, 44, open], idryma: [480, 34, letters('ΙΔΡΥΜΑ ΚΟΙΝΩΝΙΚΩΝ', [1, 11, 12, 13])], aliseon: [320, 34, letters('ΑΣΦΑΛΙΣΕΩΝ', [0, 1, 2])], banner: [110, 391, banner],
    notice: [110, 92, (g, w, h) => { ground(g, w, h, '#dfe2e2'), box(g, '#3f78ab', 0, h * 0.4, w, h * 0.6); for (let k = 0; k < 5; k++) box(g, k < 1 ? '#6d7274' : '#c9dbe8', w * 0.08, h * (0.14 + k * 0.17 + (k ? 0.12 : 0)), w * 0.8, 3); }], architects: plate(200, 48, '#dcd9d0', [['ΑΡΧΙΚΟΝ', 0.52, 'plain', 30, '#55585a']]),
    fenceA: [480, 142, fence(11, '#e6e4de', '#1d1d1f', 8)], fenceB: [340, 119, fence(29, '#c9c8c4', '#2a2b2e', 5)], fenceC: [300, 102, fence(53, '', '', 0)], scaffold: [150, 277, scaffold] },
};

// --- north-west: six floors of flats over an arcade, a notch at the corner ---
const TAN = 0xb9a888, SHADE = 0x3a3733, POST = 0xcfc8b8;
const shutters = (s, n) => (g, w, h) => {
  const b = w / n; ground(g, w, h, '#4d4842');
  for (let k = 0; k < n; k++) { for (let y = 0; y < h; y += 5) box(g, '#a7a59d', k * b + 5, y, b - 10, 3.4), box(g, '#77756f', k * b + 5, y + 3.4, b - 10, 1.6); if (k % 2) fat(g, k * b + 14, h * 0.38, b - 28, h * 0.46, 3, s + k, ['#c9a42c', '#7f8f96', '#5d4a78'][(s + k) % 3], '#1e1d1e', 3); tags(g, k * b, h * 0.1, b, h * 0.8, s + 7 * k, 9, ['#1e1d1e', '#1e1d1e', '#3d5f9c', '#d8d5cc'], 2.4); }
};
const win = (kind) => (g, w, h) => { ground(g, w, h, '#a99a7c'), box(g, '#dcd9cf', 4, 4, w - 8, h - 6); if (kind) { box(g, kind, 8, 8, w - 16, h - 14); for (let y = 11; y < h - 8; y += 5) box(g, 'rgba(0,0,0,.14)', 8, y, w - 16, 1.4); } else { box(g, '#c9c2ae', 8, 8, w - 16, h * 0.3); for (const q of [0, 1]) glass(g, 8 + (q * (w - 12)) / 2, h * 0.36, w / 2 - 12, h * 0.56, '#5f6d70', '#23282a'); } };
const posted = (g, w, h) => { ground(g, w, h, '#cfc8b8'), tags(g, 0, 0, w * 1.05, h, 91, 16, ['#26282b', '#26282b', '#3f7f9c'], 2); };
const shopsign = (back, col, text) => plate(300, 50, back, [[text, 0.53, 'plain', 27, col]]);
const UP = many(6, (k) => 4.6 + 3 * k), BLOCK = many(7, (k) => 6.8 * k), KIND = ['w0', 'w1', 'w0', 'w2', 'w1', 'w0'];
const flats = {
  name: 'koumoundourou-flats', at: AT, seed: 4500, levels: 7, gf: 4.6, fh: 3, back: 0, first: 1, paint: TAN, slab: [0.3, 0xc4b89c],
  ring: [[-63.6, 3, 2], [-56.5, -0.8, 2], [-64.8, -15.9, 0], [-58.2, -19.5, 0], [-56.4, -16.4, 0], [-53.7, -17.9, 2], [-48.1, -7.7, 2], [-41, -11.6, 2], [-38.9, -7.8, 2], [-35.8, -9.5, 2], [-37.8, -13.2, 2], [-28.4, -18.3, 2], [-35, -30.2, 0], [-26.4, -34.9, 1], [-12.7, -10.1, 1], [-15.6, -8.5, 1], [-13.2, -4.4, 1], [-58.5, 20.8, 0], [-61.2, 16.3, 0], [-57.4, 14.2, 0]],
  frames: { E: { wall: 13 }, n1: { wall: 14 }, n2: { wall: 15 }, S: { wall: 16 }, Sb: { wall: 16, from: [0, -3.4], to: [47.4, -3.4] }, Eb: { wall: 13, from: [3.4, -3], to: [28.3, -3] }, sS: { wall: 16, from: [47.4, -3.4], to: [47.4, 0] }, sE: { wall: 13, from: [3.4, 0], to: [3.4, -3] } },
  storeys: { 16: [...BLOCK.flatMap((u) => [[u + 5.3, 'flats', { deep: 1.5 }], [u + 6.8, 'blind']]).slice(0, 13), [51.837, 'blind']], 15: [[4.751, 'blind']], 14: [[3.312, 'blind']], 13: [[3.4, 'blind'], [9.4, 'flats', { deep: 1.5 }], [10.6, 'blind'], [17, 'flats', { deep: 1.5 }], [18, 'blind'], [28.333, 'flats', { deep: 1.5 }]] },
  plain: [['Sb', 0, null, -0.7, 4.6, 0, SHADE], ['Eb', 0, null, -0.7, 4.6, 0, SHADE], ['sS', 0, null, -0.7, 4.6, 0, POST], ['sE', 0, null, -0.7, 4.6, 0, POST], ['S', 47.4, null, -0.8, 4.6, 0, POST], ['E', 0, 3.4, -0.8, 4.6, 0, POST], ['n1', 0, null, -0.8, 4.6, 0, POST], ['n2', 0, null, -0.8, 4.6, 0, POST]],
  panes: [['Sb', 0.5, 11, 0, 2.9, 0.05, BIG, SMALL, 3], ['Sb', 24, 34, 0, 2.9, 0.05, BIG, SMALL, 3], ['Eb', 12, 24, 0, 2.9, 0.05, BIG, OFFICE, 4]],
  boxes: [
    ...many(10, (k) => 0.1 + k * 5.2).map((u) => ['S', u, u + 0.6, -0.8, 4.2, -0.6, 0.02, POST]), ...[3.4, 8.8, 14, 19.4, 24.6, 27.7].map((u) => ['E', u, u + 0.6, -0.8, 4.2, -0.6, 0.02, POST]), ['S', 0, 51.8, 4.05, 4.6, -0.3, 0.05, 0xd6cfbe], ['E', 0, 28.33, 4.05, 4.6, -0.3, 0.05, 0xd6cfbe], ['n1', 0, 3.3, 4.05, 4.6, 0, 0.04, 0xd6cfbe], ['n2', 0, 4.75, 4.05, 4.6, 0, 0.04, 0xd6cfbe],
    // the joints of the plaster, and the machines for cold air in the notch
    ...UP.flatMap((y) => [['n2', 0, 4.7, y - 0.02, y + 0.03, 0, 0.02, 0xd2c5a8], ['S', 47.5, 51.8, y - 0.02, y + 0.03, 0, 0.02, 0xd2c5a8], ['n1', 0, 3.3, y - 0.02, y + 0.03, 0, 0.02, 0xd2c5a8]]), ...[1, 2, 3, 5].map((k) => ['n1', 2.4, 3.2, UP[k] + 0.2, UP[k] + 0.75, 0, 0.35, 0xdcdad2]), ...[2, 4].map((k) => ['n2', 0.3, 1.1, UP[k] + 0.2, UP[k] + 0.75, 0, 0.35, 0xdcdad2]),
  ],
  floors: [['S', [[0, 0], [47.4, 0], [47.4, -3.4], [0, -3.4]], 4.3, false, 0x8d8678], ['E', [[3.4, 0], [28.32, 0], [28.32, -3], [3.4, -3]], 4.3, false, 0x8d8678]],
  sweeps: [{ path: [['S', 0], ['S']], col: 0xb3a68a, profile: [[0, 22.5], [1.5, 22.6], [1.5, 22.8], [0, 22.95]] }, { path: [['E', 0], ['E']], col: 0xb3a68a, profile: [[0, 22.5], [1.5, 22.6], [1.5, 22.8], [0, 22.95]] }],
  boards: [
    ...UP.flatMap((y, k) => [['S', 49, 50.7, y + 0.95, y + 2.45, 0.04, KIND[k]], ['E', 0.9, 2.5, y + 0.95, y + 2.45, 0.04, KIND[(k + 1) % 6]], ['n1', 0.6, 2.2, y + 0.95, y + 2.45, 0.04, k === 3 ? 'w3' : KIND[(k + 2) % 6]], ['n2', 0.25, 1.75, y + 0.95, y + 2.45, 0.04, KIND[(k + 4) % 6]]]),
    ['n2', 0.55, 4.2, -0.05, 3, 0.04, 'shutA'], ['n1', 0.5, 3, -0.05, 3, 0.04, 'shutB'], ['S', 47.9, 51, -0.05, 3, 0.04, 'shutB'], ['E', 0.6, 3.1, -0.05, 3, 0.04, 'shutB'], ['Sb', 36, 47, 0, 2.9, 0.05, 'shutC'], ['Sb', 11.8, 23, 0, 2.9, 0.05, 'shutC'], ['Eb', 0.4, 11.4, 0, 2.9, 0.05, 'shutC'],
    ['n2', 0.55, 4.2, 3.1, 3.85, 0.06, 'black'], ['S', 47.9, 51, 3.1, 3.65, 0.06, 'black'], ['n1', 0.5, 3, 3.1, 3.55, 0.06, 'pale'], ['E', 0.4, 3.2, 3.1, 3.6, 0.06, 'export'], ['Sb', 38, 43, 3.05, 3.9, 0.06, 'black'], ['Sb', 26, 31, 3.05, 3.9, 0.06, 'red'], ['Sb', 14, 19, 3.05, 3.9, 0.06, 'pale'], ['Sb', 3, 8, 3.05, 3.9, 0.06, 'red'], ['Eb', 2, 7, 3.05, 3.9, 0.06, 'export'],
    ['S', 51.2, 51.8, 0, 2.6, 0.04, 'posted'], ['n2', 4.24, 4.73, 0, 2.4, 0.05, 'posted'], ['E', 0.02, 0.56, 0, 2.6, 0.04, 'posted'],
  ],
  pictures: { shutA: [260, 218, shutters(5, 2)], shutB: [200, 236, shutters(31, 2)], shutC: [420, 112, shutters(64, 5)], w0: [70, 64, win('')], w1: [70, 64, win('#c9c0a8')], w2: [70, 64, win('#dedcd4')], w3: [70, 64, win('#2f7550')], posted: [60, 250, posted],
    black: shopsign('#241f20', '#c9c4b8', '进出口有限公司'), red: shopsign('#8a2622', '#e6dcc4', '服装批发  ΕΝΔΥΜΑΤΑ'), pale: shopsign('#d3ccbc', '#4a4238', 'ΧΟΝΔΡΙΚΗ'), export: shopsign('#c2b594', '#4a4238', 'IMPORT & EXPORT') },
};

// --- south: a car park where the map has a house, between the old yellow house and a ruin ---
const HONEY = 0xd6b672, HON = '#d6b672', CREST = 0xe2d6b8;
const kiosk = {
  // of that house only the hut at the yellow wall is left
  name: 'koumoundourou-hut', at: AT, seed: 25681, style: 1, levels: 1, gf: 2.6, fh: 2.6, back: 0, first: 99, paint: 0x8c6a42,
  ring: [[4.03, 29.33, 1], [6.65, 27.87, 1], [8.09, 30.45, 0], [5.47, 31.91, 1]].map(([x, z, s]) => [x - 0.8, z - 1.44, s]), frames: { N: { wall: 0 }, E: { wall: 1 }, W: { wall: 3 } }, storeys: { 0: [[2.999, 'blind']] },
  plain: [['N', 0, null, -0.8, 2.6, 0, 0x8c6a42], ['E', 0, null, -0.8, 2.6, 0, 0x8c6a42], ['W', 0, null, -0.8, 2.6, 0, 0x8c6a42]], panes: [], boxes: [['N', -0.2, 3.2, 2.55, 2.68, -2.8, 0.3, 0x8a3226]],
  boards: [['N', 0.02, 2.98, 0, 2.5, 0.03, 'hut']], pictures: { hut: [220, 184, (g, w, h) => { ground(g, w, h, '#a98248'), box(g, '#4a3a28', w * 0.45, h * 0.05, w * 0.5, h * 0.45), box(g, '#7c2a26', 0, h * 0.55, w, h * 0.45), box(g, '#1e2226', 0, h * 0.4, w * 0.2, h * 0.6), fat(g, w * 0.24, h * 0.6, w * 0.7, h * 0.34, 5, 7, '#26282b', '#d8d2c4', 2); }] },
};
/** The lower part of the bare wall, 14.4 m by 5.2. */
function gable(g, w, h) {
  const m = w / 14.4; ground(g, w, h, HON); box(g, '#e6dcc0', 0, h - 4.6 * m, w, 0.12 * m);
  fat(g, 0.2 * m, h - 4.3 * m, 2.9 * m, 1.6 * m, 4, 21, '#dad2bc', '#2b2a2a', 2.5), fat(g, 3.4 * m, h - 4.2 * m, 2.3 * m, 1.9 * m, 3, 9, '#a3586a', '#4a2a34', 2.5);
  box(g, '#ded6c4', 5.9 * m, h - 4 * m, 3 * m, 2.3 * m), says(g, 'ΜΕΤΑΦΟΡΙΚΗ', 7.4 * m, h - 3.6 * m, 2.8 * m, 'slab', 0.46 * m, '#a83226'), says(g, 'ΚΥΠΡΟΥ', 7.4 * m, h - 3.1 * m, 2 * m, 'slab', 0.38 * m, '#2f3238'); for (let k = 0; k < 4; k++) box(g, '#6d6a66', 6.4 * m, h - (2.7 - k * 0.24) * m, 2 * m, 2);
  g.lineWidth = 4, (g.strokeStyle = '#4b463c'), (g.lineJoin = 'round'); const r = dice(13); for (let k = 0; k < 6; k++) g.beginPath(), g.arc((9.6 + k * 0.85) * m, h - (3.6 + r()) * m, (0.4 + 0.3 * r()) * m, 2.4 + r(), 6.8 + r()), g.stroke();
  fat(g, 5.6 * m, h - 1.6 * m, 8.6 * m, 1.5 * m, 7, 45, '#cfccc6', '#232226', 4), tags(g, 0.2 * m, h - 2.7 * m, 3 * m, 0.6 * m, 3, 3, ['#2b2a2a'], 2);
}
const tag = (g, w, h) => { ground(g, w, h, HON), fat(g, w * 0.08, h * 0.12, w * 0.84, h * 0.74, 5, 71, '#b06a74', '#33262a', 3); };
const frame = (crown) => (g, w, h) => {
  ground(g, w, h, HON), box(g, '#e6dcc4', w * 0.1, h * 0.14, w * 0.8, h); if (crown) (g.fillStyle = '#e6dcc4'), g.beginPath(), g.moveTo(0, h * 0.14), g.lineTo(w / 2, 0), g.lineTo(w, h * 0.14), g.fill(), box(g, '#b79d68', w * 0.06, h * 0.135, w * 0.88, 2); else (g.fillStyle = '#e6dcc4'), g.beginPath(), g.arc(w / 2, h * 0.12, w * 0.1, 0, 7), g.fill();
  box(g, '#4a2420', w * 0.22, h * 0.2, w * 0.56, h), box(g, '#6d3a32', w * 0.25, h * 0.22, w * 0.23, h), box(g, '#6d3a32', w * 0.52, h * 0.22, w * 0.23, h);
};
const low = (g, w, h) => { ground(g, w, h, '#cdbf9e'), box(g, '#4a2420', w * 0.12, h * 0.05, w * 0.76, h * 0.95), box(g, '#63342c', w * 0.17, h * 0.08, w * 0.3, h), box(g, '#63342c', w * 0.53, h * 0.08, w * 0.3, h); };
const EU = [1.3, 4, 6.7, 9.4], old = {
  name: 'koumoundourou-old', at: AT, seed: 25679, style: 2, levels: 3, gf: 4.6, fh: 4.3, back: 0, first: 99, paint: HONEY,
  ring: [[9.4, 28.8, 1], [14.8, 38.4, 0], [2.13, 45.46, 2], [-3.27, 35.86, 1]], frames: { E: { wall: 0 }, N: { wall: 3 }, W: { wall: 2 } }, storeys: { 0: [[11.015, 'blind']], 3: [[14.505, 'blind']], 2: [[11.015, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.6, 0, 0xcdbf9e], ['N', 0, null, -0.8, 4.6, 0, HONEY], ['W', 0, null, -0.8, 4.6, 0, HONEY]], panes: [],
  boxes: [
    ...many(6, (k) => 0.9 + 0.6 * k).map((y) => ['E', 0, 11, y, y + 0.05, 0, 0.03, 0xa89a7a]), ['E', 0, 11.015, 4.5, 4.75, 0, 0.16, CREST], ['E', 0, 11.015, 8.8, 9.02, 0, 0.12, CREST], ['N', 0, 14.5, 8.85, 9, 0, 0.06, CREST], ['N', 0, 14.5, 12.8, 12.92, 0, 0.06, CREST], ['N', 0, 0.3, 4.6, 13.4, 0, 0.07, CREST],
    ['E', 3.2, 8.4, 8.95, 9.2, 0, 1.1, CREST], ['E', 3.2, 8.4, 9.2, 10.15, 0.95, 1.1, CREST], ...[3.6, 5.6, 7.6].map((u) => ['E', u, u + 0.3, 8.4, 8.95, 0, 0.8, CREST]), ['E', 9.1, 10.9, 4.75, 4.9, 0, 0.7, CREST],
    // the low part behind it, and its iron stairs
    ['N', 14.5, 20.6, -0.8, 2.1, -0.3, -0.05, 0xa89f90], ['N', 14.55, 19.9, -0.8, 9.4, -9.5, -1.6, HONEY], ...many(12, (k) => ['N', 14.7 + 0.36 * k, 15.1 + 0.36 * k, 7.6 - 0.3 * k, 7.72 - 0.3 * k, -1.6, -0.7, 0x2b2b2c]), ['N', 15.3, 16.2, 7.6, 9.2, -1.6, -1.56, 0x3a2624], ['N', 15.4, 16.3, 3.9, 5.5, -1.6, -1.56, 0x3a2624],
  ],
  rails: [['E', 9.1, 10.9, 4.9, 0.95, 0.68, 'ornate', 0x3a3733], ['N', 14.55, 19.9, 9.4, 0.9, -1.65, 'bars', 0x6a7f94]],
  sweeps: [{ path: [['N', 14.3], ['N', 14.5]], col: CREST, profile: [[0, 12.9], [0.1, 12.9], [0.1, 13.5], [-0.2, 13.5]] }, { path: [['E', 0], ['E']], col: CREST, profile: [[0, 12.4], [0.2, 12.45], [0.25, 12.9], [0.75, 13.05], [0.8, 13.3], [0, 13.35]] }, { path: [['E', 0], ['E']], col: 0xa5563c, profile: [[0.86, 13.28], [0.86, 13.4], [-2.5, 14.3], [-2.5, 13.3]] }],
  boards: [...EU.flatMap((u, k) => [['E', u - 0.75, u + 0.75, 9.25, 12.2, 0.04, 'crown'], ['E', u - 0.75, u + 0.75, k === 3 ? 4.92 : 5.2, 8.1, 0.04, 'plainer'], ['E', u - 0.6, u + 0.6, 1.3, 3.6, 0.05, 'low']]), ['N', 0.05, 14.45, 0, 5.2, 0.03, 'gable'], ['N', 0.8, 3.6, 5.5, 7.2, 0.03, 'tag']],
  pictures: { gable: [640, 231, gable], tag: [180, 110, tag], crown: [70, 138, frame(true)], plainer: [70, 140, frame(false)], low: [58, 112, low] },
};
/** The side of the ruin, 11.9 m by 9.8: rubble, the plaster of rooms that were there, a pasted picture and letters along its foot. */
function rubble(g, w, h) {
  const m = w / 11.87, r = dice(8); ground(g, w, h, '#8f7758');
  for (let k = 0; k < 900; k++) (g.fillStyle = ['#a68c69', '#7a6449', '#9b8262', '#6d5a43', '#b39b78'][k % 5]), g.beginPath(), g.ellipse(w * r(), h * r(), 2 + 5 * r(), 2 + 2.5 * r(), 3 * r(), 0, 7), g.fill();
  box(g, '#9a8a72', 4.9 * m, 0, 2.6 * m, 1.9 * m), box(g, '#a07a60', 4.9 * m, 1.9 * m, 2.6 * m, 2.6 * m), box(g, '#a88f70', 7.7 * m, 0.3 * m, 3.4 * m, 4.6 * m), box(g, '#8c4636', 8 * m, 1.5 * m, 0.7 * m, 2.1 * m), box(g, '#8c4636', 10.5 * m, 2.4 * m, 0.6 * m, 1 * m), box(g, '#7f6a50', 8.9 * m, 1.8 * m, 1.3 * m, 2.6 * m), box(g, '#a5855c', 5 * m, 4.8 * m, 1.6 * m, 2.9 * m), box(g, '#241f1a', 1.9 * m, 2.1 * m, 0.22 * m, 0.5 * m);
  for (let k = 0; k < 500; k++) (g.fillStyle = ['rgba(110,88,64,.5)', 'rgba(70,56,42,.35)', 'rgba(190,168,138,.4)'][k % 3]), g.beginPath(), g.ellipse(w * (0.4 + 0.6 * r()), h * 0.8 * r(), 2 + 12 * r(), 2 + 7 * r(), 3 * r(), 0, 7), g.fill();
  const x = 9.5 * m, y = 6.3 * m; box(g, '#c4c0b4', 8.1 * m, 4.9 * m, 2.8 * m, 2.9 * m); g.save(), g.beginPath(), g.rect(8.1 * m, 4.9 * m, 2.8 * m, 2.9 * m), g.clip(); for (let k = 9; k > 0; k--) (g.strokeStyle = '#4b5a60'), (g.lineWidth = 2.4), g.beginPath(), g.ellipse(x, y, k * 0.17 * m, k * 0.21 * m, 0, 0, 7), g.stroke(); (g.fillStyle = '#a5794c'), g.beginPath(), g.ellipse(x, y + 0.1 * m, 0.42 * m, 0.75 * m, 0, 0, 7), g.fill(), (g.fillStyle = '#3f6470'), g.beginPath(), g.ellipse(x, y + 0.35 * m, 0.24 * m, 0.5 * m, 0, 0, 7), g.fill(), g.restore();
  box(g, '#bdb8ab', 0, h - 1.95 * m, w, 1.95 * m), fat(g, 0.3 * m, h - 1.8 * m, 11 * m, 1.6 * m, 8, 37, '#c9c6bd', '#1d1c1d', 5), tags(g, 0, h - 2.1 * m, w, 0.5 * m, 4, 9, ['#a8323a'], 3), tags(g, 7.9 * m, h - 2.7 * m, 2 * m, 0.7 * m, 17, 3, ['#26282b'], 2);
}
/** Its front on Πειραιώς behind the red net of the scaffold, 12.1 m by 9.8. */
function net(g, w, h) {
  const m = w / 12.13; ground(g, w, h, '#a08c76'); for (const x of [0.6, 3.6, 6.6, 9.6]) box(g, '#5b4a40', x * m, 1.6 * m, 1.6 * m, 2.7 * m), box(g, '#b39f86', x * m, 1.4 * m, 1.6 * m, 0.2 * m), box(g, '#6a564a', x * m, 5.6 * m, 1.6 * m, 1.2 * m); box(g, '#8d7a66', 0, 4.8 * m, w, 0.45 * m), box(g, '#3a2724', 9.6 * m, 6.4 * m, 1.6 * m, 3.4 * m);
  fat(g, 0.3 * m, h - 2.5 * m, 8.8 * m, 2.2 * m, 5, 19, '#cfc8bc', '#26201f', 5); g.fillStyle = 'rgba(52,12,14,.72)', g.fillRect(0, 0, w, h * 0.78), (g.fillStyle = 'rgba(60,16,18,.42)'), g.fillRect(0, h * 0.78, w, h);
  g.strokeStyle = 'rgba(30,8,10,.6)', g.lineWidth = 3; for (let k = 0; k < 8; k++) g.beginPath(), g.moveTo((k * w) / 8, h * 0.12), g.quadraticCurveTo(((k + 0.5) * w) / 8, h * (0.3 + 0.05 * (k % 3)), ((k + 1) * w) / 8, h * 0.14), g.stroke();
}
const POLE = 0x5c1d1f, ruin = {
  name: 'koumoundourou-ruin', at: AT, seed: 25687, style: 1, levels: 2, gf: 5, fh: 4.8, back: 0, first: 99, paint: 0x8f7758,
  ring: [[-15.2, 30.2, 2], [-17.4, 26.1, 2], [-22.8, 29.1, 0], [-26.3, 22.8, 1], [-15.7, 16.9, 1], [-9.8, 27.2, 2]], frames: { N: { wall: 3 }, E: { wall: 4 } }, storeys: { 3: [[12.131, 'blind']], 4: [[11.87, 'blind']], 5: [[6.177, 'blind']] },
  plain: [['N', 0, null, -0.8, 5, 0, 0x8f7758], ['E', 0, null, -0.8, 5, 0, 0x8f7758]], panes: [],
  boxes: [...many(6, (k) => 0.1 + 2.36 * k).map((u) => ['N', u, u + 0.06, 0, 11, 0.95, 1.01, POLE]), ...[2.3, 4.6, 6.9, 9.2].map((y) => ['N', 0, 12.1, y, y + 0.06, 0.95, 1.01, POLE]), ['N', 0, 12.1, 4.9, 5.05, 0.1, 1.5, 0x43241f], ['E', 0, 5, 9.7, 9.95, -0.5, 0.02, 0x8f7758], ['E', 5, 7.4, 9.7, 10.4, -0.5, 0.02, 0x9a8a72], ['E', 7.4, 11.85, 9.7, 10.1, -0.5, 0.02, 0x97805f]],
  boards: [['E', 0, 11.86, 0, 9.75, 0.03, 'rubble'], ['N', 0, 12.12, 0, 9.75, 0.03, 'net']], pictures: { rubble: [430, 353, rubble], net: [310, 250, net] },
};
const CHALK = 0xcfcac0, ROW = (g, w, h) => { const b = w / 3; ground(g, w, h, '#c4bfb4'); for (let k = 0; k < 3; k++) { box(g, '#3b4650', k * b + 6, 4, b - 12, h - 8); for (let q = 0; q < 4; q++) glass(g, k * b + 9 + (q * (b - 16)) / 4, 7, (b - 16) / 4 - 3, h - 14, k + q === 3 ? '#26292b' : '#7d93b4', '#34445c'); } };
const offices = {
  name: 'koumoundourou-offices', at: AT, seed: 25686, style: 2, levels: 6, gf: 5, fh: 3.4, back: 0, first: 99, paint: CHALK,
  ring: [[-16.3, 40.6, 2], [-27.4, 46.8, 0], [-37.4, 29, 1], [-26.3, 22.8, 2]], frames: { N: { wall: 2 }, E: { wall: 3 }, Nb: { wall: 2, from: [0, -3.5], to: [12.7, -3.5] } }, storeys: { 2: [[12.714, 'blind']], 3: [[20.417, 'blind', { tint: 0xc9b79c }]] },
  plain: [['Nb', 0, null, -0.7, 5, 0, 0x5a5650], ['E', 0, null, -0.8, 5, 0, 0xc9b79c]], panes: [['Nb', 0.5, 8, 0, 3, 0.05, BIG, SMALL, 2]],
  boxes: [...[0, 4, 8.1, 12.2].map((u) => ['N', u, u + 0.5, -0.8, 4.9, -0.5, 0.02, CHALK]), ...many(5, (k) => ['N', 0, 12.7, 4.6 + 3.4 * k, 6 + 3.4 * k, 0, 0.12, 0xd6d1c6]), ['N', 0, 12.7, 21.9, 22.2, -1, 1.5, 0x8d8272], ['E', 9.5, 14.5, 22, 24, -6, -0.02, 0xc9b79c], ['E', 10.4, 19.6, 17.2, 21.4, 0, 0.02, 0xd2cabb], ['E', 11.6, 17, 14.9, 17.2, 0, 0.02, 0xcfc4b0], ['E', 9.4, 9.9, 14, 15.3, 0, 0.03, 0x2c2723], ['E', 9.4, 9.9, 17.4, 18.7, 0, 0.03, 0x2c2723]],
  floors: [['N', [[0, 0], [12.7, 0], [12.7, -3.5], [0, -3.5]], 4.95, false, 0xa5a096]],
  boards: [...many(5, (k) => ['N', 0.05, 12.65, 6 + 3.4 * k, 8 + 3.4 * k, 0.04, 'row']), ['Nb', 1, 7, 3.2, 4.4, 0.06, 'agency', 0.1], ['E', 14.6, 20.3, 10.8, 13.4, 0.03, 'grey']],
  pictures: { row: [360, 58, ROW], agency: plate(260, 54, '#6a2024', [['ΕΝΟΙΚΙΑΖΕΤΑΙ', 0.52, 'plain', 28, '#d9cfc0']]), grey: [230, 104, (g, w, h) => (ground(g, w, h, '#c9b79c'), fat(g, w * 0.04, h * 0.1, w * 0.92, h * 0.76, 4, 51, '#8b8b87', '#bdb6a6', 3))] },
};

// --- behind the yellow house: the white block with letters painted along its roof ---
const block = {
  name: 'koumoundourou-block', at: AT, seed: 25682, style: 2, levels: 7, gf: 4.4, fh: 3, back: 0, first: 99, paint: 0xd2cbbd,
  ring: [[14.8, 38.4, 1], [25.9, 58.1, 0], [7.3, 68.5, 2], [-3.8, 48.8, 2]], frames: { E: { wall: 0 }, N: { wall: 3 } }, storeys: { 0: [[11, 'blind'], [22.612, 'blind']], 3: [[21.302, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.4, 0, 0xb5ab9a], ['N', 0, null, -0.8, 4.4, 0, 0xd2cbbd]], panes: [['E', 1, 10.5, 0, 3, 0.04, BIG, SMALL, 3], ['E', 12, 21.5, 0, 3, 0.04, BIG, OFFICE, 3]],
  boxes: [...many(6, (k) => ['E', 0, 22.6, 4.3 + 3 * k, 5.4 + 3 * k, 0, 0.1, 0xd2cbbd]), ['E', 0, 22.6, 22.2, 23.2, 0, 0.1, 0xd2cbbd], ['N', 0, 21.3, 22.3, 24, -0.3, 0, 0xd2cbbd]],
  cloths: [['E', 12, 20.6, 4, 2.2, 1, 0x3f7f62]],
  boards: [...many(6, (k) => [['E', 0.1, 11.2, 5.4 + 3 * k, 7.2 + 3 * k, 0.04, 'line'], ['E', 11.4, 22.5, 5.4 + 3 * k, 7.2 + 3 * k, 0.04, 'line']]).flat(), ['N', 2, 14.5, 21.7, 23.9, 0.03, 'roof']],
  pictures: { line: [300, 50, ROW], roof: [380, 67, (g, w, h) => (ground(g, w, h, '#d2cbbd'), fat(g, w * 0.02, h * 0.1, w * 0.96, h * 0.8, 9, 33, '#a03a34', '#1f1e1f', 2.5))] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_24': { 6413: ika, 25681: kiosk, 25679: old, 25682: block }, '12_24': { 4500: flats, 25687: ruin, 25686: offices } };
