// Σπύρου Τρικούπη with Τοσίτσα in Εξάρχεια. Measured on Mapillary 521346836013304, 726064121751797, 1011909542766272, 517946506378866 and 150273820829472 (April 2022), and on 3186835534922027, 484341140015502
// and 323044559838396 (November 2021) for the neoclassical house and the arcades that parked cars hide later.
// Three of the houses are cut out at the crossing and stand on arcades whose inner wall goes on in the line of the cut: that is why those ground floors have frames of their own.
import { BIG, CLOTHES, DOOR, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [7, -1382];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (g, w, h, col, dark, step = 7) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += step) g.fillRect(0, y, w, 2); };
/** Fat letters that nobody can read, in the box x, y, a, b. */
const blob = (g, r, x, y, a, b, fill, edge, n = 4) => {
  (g.lineJoin = 'round'), (g.lineCap = 'round');
  for (let k = 0; k < n; k++) {
    const t = a / n, X = (v) => x + t * (k + 0.2 + 0.62 * v), Y = (v) => y + b * (0.18 + 0.64 * v), up = r() > 0.5 ? 1 : 0;
    g.beginPath(), g.moveTo(X(r() * 0.3), Y(up)), g.quadraticCurveTo(X(r()), Y(0.5 * r()), X(0.2 + 0.3 * r()), Y(1 - up)), g.quadraticCurveTo(X(1.3 * r()), Y(0.4 + 0.5 * r()), X(0.8 + 0.2 * r()), Y(r() > 0.5 ? 0 : 1)), g.lineTo(X(0.5 + 0.5 * r()), Y(0.3 + 0.4 * r()));
    (g.strokeStyle = edge), (g.lineWidth = b * 0.36), g.stroke(), (g.strokeStyle = fill), (g.lineWidth = b * 0.24), g.stroke();
  }
};
const scrawl = (g, r, x, y, a, b, col, n = 6) => { (g.strokeStyle = col), (g.lineWidth = 2.2), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + b / 2); for (let k = 1; k <= n * 2; k++) g.quadraticCurveTo(x + (a * (k - r())) / n / 2, y + b * r(), x + (a * k) / n / 2, y + b * (k % 2 ? 0.35 * r() : 1 - 0.45 * r())); g.stroke(); };
const posters = (g, r, x, y, a, b, n) => { for (let k = 0; k < n; k++) { const p = x + (a - 20) * r(), q = y + (b - 26) * r(); (g.fillStyle = ['#e9e6dd', '#d8d4c8', '#b8362c', '#2f8f4e', '#e6d23a', '#33302e'][Math.floor(r() * 6)]), g.fillRect(p, q, 20, 26), (g.fillStyle = 'rgba(40,40,40,.55)'); for (let i = 0; i < 4; i++) g.fillRect(p + 3, q + 4 + i * 5, 14, 2); } };
const tagged = (seed, col, dark, fill, edge) => (g, w, h) => { const r = dice(seed); slats(g, w, h, col, dark); blob(g, r, w * 0.05, h * 0.42, w * 0.9, h * 0.42, fill, edge), scrawl(g, r, w * 0.15, h * 0.14, w * 0.5, h * 0.14, '#1d1d20'); };
const pier = (seed, wall, letter) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, wall), scrawl(g, r, w * 0.1, h * 0.1, w * 0.8, h * 0.08, '#26262a', 3), blob(g, r, w * 0.12, h * 0.21, w * 0.76, h * 0.16, letter, '#1c3f3c', 1);
  posters(g, r, 2, h * 0.42, w - 4, h * 0.42, 9), scrawl(g, r, 2, h * 0.87, w, h * 0.09, '#3a2f3a', 4);
};
/** Pictures take no shadow: what hangs in an arcade or on a front that lies in the shade gets its shade painted in. */
const dim = (a, draw) => (g, w, h) => { draw(g, w, h), (g.fillStyle = `rgba(22,18,16,${a})`), g.fillRect(0, 0, w, h); };
const louvres = (col, dark) => (g, w, h) => { ground(g, w, h, dark); for (const x of [0.04, 0.52]) { (g.fillStyle = col), g.fillRect(w * x, 2, w * 0.44, h - 4), (g.fillStyle = dark); for (let y = 8; y < h - 8; y += 6) if (Math.abs(y - h * 0.5) > 5) g.fillRect(w * (x + 0.07), y, w * 0.3, 2.5); } };
const grille = (g, w, h) => { ground(g, w, h, '#24262a'), (g.fillStyle = '#3a3d40'), g.fillRect(w * 0.05, h * 0.25, w * 0.42, h * 0.7), g.fillRect(w * 0.53, h * 0.25, w * 0.42, h * 0.7); (g.strokeStyle = 'rgba(160,160,155,.5)'), (g.lineWidth = 1.2), g.beginPath(); for (let x = -h; x < w; x += 11) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); };

// ---- the brown block with the dry cleaner's and the chemist's
function mural(g, w, h) {
  slats(g, w, h, '#c9c2b4', '#a39c8f'); const r = dice(23), P = (col, ...p) => { (g.fillStyle = col), g.beginPath(), p.forEach(([x, y], k) => g[k ? 'lineTo' : 'moveTo'](w * x, h * y)), g.fill(); };
  P('#e2c04a', [0.08, 0.2], [0.24, 0.05], [0.2, 0.5], [0.1, 0.6]), P('#4f9db3', [0.2, 0.1], [0.36, 0.05], [0.3, 0.9], [0.17, 0.95]), P('#d9a3ad', [0.24, 0.75], [0.42, 0.12], [0.6, 0.85], [0.5, 0.95], [0.41, 0.4], [0.31, 0.95]), P('#2f6fa3', [0.44, 0.1], [0.58, 0.05], [0.56, 0.6]), P('#d8653a', [0.62, 0.1], [0.78, 0.06], [0.74, 0.55], [0.6, 0.6]), P('#3f8f7a', [0.68, 0.08], [0.76, 0.05], [0.77, 0.45], [0.67, 0.4]), P('#e0bd3c', [0.6, 0.5], [0.72, 0.45], [0.68, 0.9], [0.58, 0.85]), P('#8c5c9a', [0.8, 0.4], [0.97, 0.3], [0.98, 0.9], [0.82, 0.92]);
  for (let k = 0; k < 9; k++) (g.fillStyle = ['#e0bd3c', '#c9558a', '#e9e2d2'][k % 3]), g.beginPath(), g.arc(w * (0.4 + 0.02 * k + 0.02 * r()), h * (0.7 + 0.2 * r()), h * 0.08, 0, 7), g.fill();
  (g.strokeStyle = '#22242a'), (g.lineWidth = 2); for (let k = 0; k < 4; k++) g.beginPath(), g.ellipse(w * 0.06, h * 0.72, w * 0.045 * (k / 3), h * 0.22, 0, 0, 7), g.stroke();
  scrawl(g, r, w * 0.62, h * 0.12, w * 0.3, h * 0.6, '#2a2530', 7), (g.fillStyle = '#7b7469'), g.fillRect(w * 0.545, 0, w * 0.03, h);
}
const panel = (seed) => (g, w, h) => { ground(g, w, h, '#c4beb4'), scrawl(g, dice(seed), w * 0.2, h * 0.2, w * 0.55, h * 0.6, '#1d1d20', 4); };
function chemist(g, w, h) {
  ground(g, w, h, '#23262a'), (g.fillStyle = '#47b84a'), g.fillRect(w * 0.06, h * 0.4, h * 0.62, h * 0.18), g.fillRect(w * 0.06 + h * 0.22, h * 0.18, h * 0.18, h * 0.62), g.fillRect(w * 0.24, h * 0.76, w * 0.72, h * 0.09);
  says(g, 'φαρμακείο', w * 0.6, h * 0.42, w * 0.7, 'plain', h * 0.46, '#eef0ee');
}
const BROWN = 0x9c8b78, BAY = 0x806f5f, RUST = 0xbab3a8, DIM = 0x5d564f;
const bays = [0, 1, 2, 3, 4].map((k) => 4.7 + 3 * k);
const cleaner = {
  name: 'trikoupi-tositsa cleaner', at: AT, seed: 16970, levels: 6, gf: 4.7, fh: 3, back: 0, first: 1, sun: true, paint: BROWN, slab: [0.24, 0xa89a89], worn: 0.35, flats: { rail: 'bars', iron: RUST, cloth: 0x2d5a4a, stripes: false },
  ring: [[-8.1, 3.2, 1], [-8.8, 6.9, 1], [-5.9, 7.5, 1], [-8.7, 23.4, 0], [-20.7, 21.3, 2], [-19.7, 15.9, 2], [-18.5, 16.1, 2], [-17.8, 11.8, 2], [-20.8, 11.3, 2], [-19, 1.3, 1]],
  frames: { E: { wall: 0 }, J: { wall: 1 }, T: { wall: 2 }, N: { wall: 9 }, A: { wall: 2, from: [0, -2.97], to: [16.17, -2.97] }, end: { wall: 2, from: [0, 0], to: [0, -2.97] } },
  storeys: { 0: [[3.78, 'blind']], 1: [[2.97, 'blind']], 2: [[10.9, 'flats', { cloth: false }], [16.17, 'blind']], 9: [[4.2, 'blind'], [11.01, 'flats']] },
  plain: [['E', 0, null, -0.8, 4.7, 0, 0x6f675f], ['N', 0, null, -0.8, 4.7, 0, 0x857b70], ['A', 0, null, -0.8, 4.7, 0, DIM], ['end', 0, null, -0.8, 4.7, 0, 0x8fae3a]],
  panes: [['A', 12.1, 13.9, 0, 3.1, 0.05, DOOR], ['N', 7.2, 10.7, 3.95, 4.55, 0.05, SHOP, SMALL], ...bays.flatMap((y, k) => [['E', 0.3, 1.2, y + 0.1, y + 2.4, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [
    ...[0.1, 3.9, 7.7, 11.5, 15.52].map((u) => ['T', u, u + 0.6, -0.8, 4.7, -0.6, 0, 0xaa9a86]), ['T', 0, 16.17, 4.35, 4.7, -0.3, 0, BROWN], ['J', 0.6, 2.95, 4.36, 4.69, -0.25, 0, BROWN],
    ...bays.flatMap((y) => [['E', 0, 1.6, y - 0.02, y + 0.2, 0, 0.9, 0xa89a89], ['T', 10.95, 16.12, y + 0.1, y + 0.75, 0, 0.1, BAY], ['T', 12, 15.1, y + 0.8, y + 2.55, 0, 0.05, 0x9a8b7a], ['T', 12.1, 13.5, y + 0.88, y + 2.47, 0, 0.08, 0x5a463b], ['T', 13.6, 15, y + 0.88, y + 2.47, 0, 0.08, 0x5a463b]]),
    ['T', 10.95, 11.25, 4.7, 19.6, 0, 0.16, 0xaa9a86], ['N', 0.05, 0.4, 4.7, 19.6, 0, 0.1, 0xaa9a86], ['N', 3.75, 4.1, 4.7, 19.6, 0, 0.1, 0xaa9a86],
    ['N', 0, 6.85, 2.95, 3.15, 0, 0.35, 0x8b857c], ['N', 6.85, 7.1, -0.8, 4.6, 0, 0.12, 0x5a544e], ['T', 0, 16.17, 19.5, 19.75, 0, 0.9, 0xa89a89], ['N', 0, 11, 19.5, 19.75, 0, 0.9, 0xa89a89],
  ],
  floors: [['T', [[0, 0], [16.17, 0], [16.17, -3], [0, -3]], 4.68, false, 0x6d655c]],
  rails: bays.map((y) => ['E', 0.02, 1.58, y + 0.2, 0.9, 0.86, 'bars', RUST]),
  cloths: [['N', 4.4, 10.9, 19.4, 1.6, 0.9, 0x2d5a4a], ['N', 4.4, 10.9, 16.4, 1.5, 0.5, 0x33614f]],
  boards: [...bays.flatMap((y) => [['N', 1.1, 3.2, y + 0.85, y + 2.55, 0.05, 'blinds']]), ['N', 0.05, 6.8, 0, 2.95, 0.06, 'mural'], ['N', 0.1, 6.8, 3.17, 3.82, 0.08, 'cleaners', 0.05], ['N', 0.15, 3.2, 3.86, 4.6, 0.06, 'panelA'], ['N', 3.5, 6.7, 3.86, 4.6, 0.06, 'panelB'], ['N', 7.0, 10.95, 3.15, 3.9, 0.2, 'chemist', 0.6], ['N', 7.15, 10.7, 0, 3.1, 0.06, 'greenTag'],
    ['E', 0.05, 3.72, 0, 3.7, 0.06, 'blueTag'], ['A', 14.1, 16.1, 0, 3.2, 0.06, 'greyTag'], ['A', 0.4, 3.6, 0, 3.4, 0.06, 'limeTag'], ['A', 4.1, 7.4, 0, 3.2, 0.06, 'greyTag'], ['A', 7.9, 11.4, 0, 3.2, 0.06, 'limeTag'], ...[0.1, 3.9, 7.7, 11.5, 15.52].map((u) => ['T', u + 0.02, u + 0.58, 0, 2.6, 0.03, 'pierBrown'])],
  pictures: { blinds: [180, 110, (g, w, h) => { slats(g, w, h, '#5f4a3f', '#4a3931', 5), (g.strokeStyle = '#8f8172'), (g.lineWidth = 7), g.strokeRect(0, 0, w, h), (g.fillStyle = '#8f8172'), g.fillRect(w * 0.49, 0, 4, h); }], mural: [620, 270, mural], cleaners: plate(600, 60, '#a9a196', [['ΣΤΕΓΝΟΚΑΘΑΡΙΣΤΗΡΙΑ', 0.54, 'plain', 52, '#b3262a']]), panelA: [150, 38, panel(5)], panelB: [150, 38, panel(9)], chemist: [420, 80, chemist], greenTag: [270, 236, tagged(31, '#39413c', '#2b322e', '#5fc08a', '#1f4a34')],
    blueTag: [280, 280, dim(0.35, (g, w, h) => { const r = dice(41); slats(g, w, h, '#47515a', '#39424a'), blob(g, r, 8, h * 0.04, w - 16, h * 0.32, '#4a94ae', '#1d3e55'), blob(g, r, 8, h * 0.46, w - 16, h * 0.4, '#d9b93a', '#5a2a24'), scrawl(g, r, 10, h * 0.38, w * 0.8, h * 0.08, '#a5323a', 8); })],
    greyTag: [200, 200, dim(0.55, tagged(53, '#6b6862', '#55524d', '#d9d8d3', '#1d1d20'))], limeTag: [200, 200, dim(0.55, tagged(61, '#6f8a2c', '#5d7524', '#2a2c2a', '#c9d6a2'))], pierBrown: [60, 260, dim(0.35, pier(7, '#8d8070', '#bdb6a6'))] },
  glows: [['N', 9, 1.2, 3, 2, 1.6, 1]],
  street: [['mulberry', 'N', -0.3, 3.2, 0.6], ['mulberry', 'N', 8.8, 3.2, 0.8]],
};

// ---- the neoclassical house with the greengrocer
const YELLOW = 0xd0bf9d, CREAM = 0xddd0b4, IRON = 0x24221f;
function foot(g, w, h) {
  const m = w / 10.5, Y = (y) => h - y * m, r = dice(77); ground(g, w, h, '#bdae98');
  for (let k = 0; k < 9; k++) (g.fillStyle = 'rgba(120,175,150,.28)'), g.fillRect(w * r(), Y(2.5), m * 0.9, m * 0.7);
  for (const x of [1.3, 6.6]) { (g.fillStyle = '#2a2d33'), g.fillRect(x * m, Y(1.95), 1.3 * m, 1.8 * m), (g.strokeStyle = '#4a5160'), (g.lineWidth = 2), g.beginPath(); for (let k = 1; k < 5; k++) g.moveTo((x + 0.26 * k) * m, Y(1.95)), g.lineTo((x + 0.26 * k) * m, Y(0.15)); g.moveTo(x * m, Y(1.95)), g.lineTo((x + 1.3) * m, Y(0.15)), g.moveTo((x + 1.3) * m, Y(1.95)), g.lineTo(x * m, Y(0.15)), g.stroke(); }
  (g.fillStyle = '#7c8c82'), g.fillRect(3.85 * m, Y(2.15), 1.6 * m, 2.2 * m), (g.fillStyle = '#231d1a'), g.fillRect(4 * m, Y(1.95), 1.3 * m, 2 * m), (g.fillStyle = '#e4e0d6'), g.fillRect(4.35 * m, Y(1.6), 0.34 * m, 0.45 * m);
  for (const [x, a, y, b] of [[0.05, 1.1, 1.75, 1.6], [2.6, 1.15, 1.6, 1.5], [5.35, 1.15, 2.1, 2]]) blob(g, r, x * m, Y(y), a * m, b * m, '#8fcf7c', '#33276b', 1);
  blob(g, r, 8.3 * m, Y(2.3), 2.15 * m, 1.35 * m, '#c3c4c8', '#1d1d20', 3), (g.fillStyle = '#b5302a'), g.fillRect(2.95 * m, Y(2), 0.5 * m, 0.34 * m), g.fillRect(8.3 * m, Y(0.95), 0.6 * m, 0.45 * m), scrawl(g, r, 6.5 * m, Y(2.45), 1.6 * m, 0.35 * m, '#26262a'), scrawl(g, r, 9 * m, Y(0.8), 1.2 * m, 0.5 * m, '#8a2f2a');
}
function fruit(g, w, h) {
  ground(g, w, h, '#2c1a18'); const r = dice(19), F = ['#d9822b', '#c9362c', '#8fb03a', '#e0c23c', '#5f8f3c', '#b5282a'];
  (g.fillStyle = '#17181a'), g.fillRect(w * 0.03, h * 0.03, w * 0.45, h * 0.76), g.fillRect(w * 0.53, h * 0.03, w * 0.44, h * 0.94);
  for (let k = 0; k < 150; k++) (g.fillStyle = F[Math.floor(k / 9 + r()) % 6]), g.beginPath(), g.arc(w * (0.04 + 0.92 * r()), h * (0.5 + 0.08 * (k % 4) + 0.04 * r()), 6 + 4 * r(), 0, 7), g.fill();
  for (let k = 0; k < 8; k++) (g.fillStyle = ['#d9b93a', '#e6e2d4', '#8fb09a'][k % 3]), g.beginPath(), g.moveTo(w * (0.06 + 0.05 * k), h * 0.24 + 8 * Math.sin(k * 0.45)), g.lineTo(w * (0.1 + 0.05 * k), h * 0.24 + 8 * Math.sin(k * 0.45)), g.lineTo(w * (0.08 + 0.05 * k), h * 0.31 + 8 * Math.sin(k * 0.45)), g.fill();
  posters(g, r, w * 0.56, h * 0.12, w * 0.4, h * 0.42, 9), (g.fillStyle = '#8b98a6'), g.fillRect(0, h * 0.86, w * 0.5, h * 0.14), (g.fillStyle = '#3a211d'), g.fillRect(w * 0.48, 0, w * 0.05, h);
}
const corner = (g, w, h) => { const r = dice(88); ground(g, w, h, '#cfc3ab'), (g.fillStyle = '#2b5fa8'), g.fillRect(w * 0.25, h * 0.03, w * 0.5, h * 0.1), (g.fillStyle = '#dfe6ee'), g.fillRect(w * 0.32, h * 0.06, w * 0.36, 3), g.fillRect(w * 0.36, h * 0.09, w * 0.28, 3), scrawl(g, r, w * 0.12, h * 0.16, w * 0.75, h * 0.1, '#4a3f86', 6), scrawl(g, r, w * 0.12, h * 0.27, w * 0.7, h * 0.08, '#2c2a55', 5); for (const y of [0.4, 0.59, 0.78]) blob(g, r, w * 0.1, h * y, w * 0.8, h * 0.19, '#8d9299', '#1d1f22', 1); };
const balcony = (f, a, z, y, deep) => [f, a, z, y - 0.2, y, 0, deep, 0xcabd9f];
const neo = {
  name: 'trikoupi-tositsa neoclassical', at: AT, seed: 17764, levels: 3, gf: 6.2, fh: 4.5, back: 0, first: 9, sun: true, paint: YELLOW, slab: [0.2, CREAM], worn: 0.35,
  ring: [[-16.1, -30.7, 0], [1.6, -27.3, 1], [-1, -13.9, 1], [-18.7, -17.3, 0]],
  frames: { E: { wall: 1 }, S: { wall: 2 } },
  storeys: { 1: [[13.67, 'blind']], 2: [[18.04, 'blind']] },
  plain: [['E', 0, null, -0.8, 6.2, 0, 0xcabb9c, 0.4], ['S', 0, null, -0.8, 6.2, 0, 0xc0b199, 0.4]],
  panes: [['S', 0.55, 1.95, 4.4, 5.6, 0.05, SHOP, SMALL], ['S', 13.4, 16.7, 4.1, 4.85, 0.05, SHOP, SMALL], ['S', 1.6, 2.8, 11, 13.4, 0.04, WINDOW, 0, 1, 2]],
  boxes: [
    ['S', 2.35, 2.6, -0.8, 6.1, 0, 0.12, CREAM], ['S', 0, 0.35, -0.8, 6.1, 0, 0.12, CREAM], ['S', 12.95, 13.25, -0.8, 5.1, 0, 0.12, CREAM], ['S', 16.9, 18.04, -0.8, 5.1, 0, 0.12, CREAM], ['S', 13.25, 16.9, 4.95, 5.2, 0, 0.14, CREAM], ['S', 6.35, 8.3, 2.3, 2.45, 0, 0.35, 0x93a096], ['S', 6.75, 7.9, 2.45, 2.65, 0, 0.25, 0x93a096], ['S', 12.3, 12.42, 0, 14.4, 0, 0.12, 0x8b8272],
    ['S', 0, 12.3, 5.95, 6.15, 0, 0.12, CREAM], balcony('S', 0.9, 12, 6.3, 1), balcony('S', 14.2, 16.4, 6.3, 0.75), ...[4.2, 7, 9.6].map((u) => balcony('S', u, u + 2, 10.8, 0.7)), balcony('S', 3.9, 5.9, 2.65, 0.6), balcony('S', 9.1, 11.1, 2.65, 0.6),
    ...[3.3, 6.35, 9, 12.55].map((u) => ['S', u, u + 0.5, 6.35, 14.2, 0, 0.14, CREAM]), ['S', 1.35, 3.05, 9.4, 9.6, 0, 0.3, CREAM], ['S', 14.2, 16.2, 9.4, 9.6, 0, 0.3, CREAM], ['S', 14.7, 15.7, 9.6, 9.8, 0, 0.2, CREAM],
    ['S', 0, 18.04, 14.2, 14.5, 0, 0.3, CREAM], ['S', 0, 18.7, 14.5, 15.2, 0, 0.8, CREAM], ['E', 0, 13.67, 14.2, 14.5, 0, 0.3, CREAM], ['E', -0.78, 13.67, 14.51, 15.19, 0, 0.8, CREAM],
    ...[1.5, 6.4, 11.4].map((u) => ['E', u, u + 0.6, 6.35, 14.2, 0, 0.14, CREAM]), ['E', 0, 13.67, 5.95, 6.2, 0, 0.2, CREAM], ...[0, 6.3, 12.6].map((u) => ['E', u, u + 0.8, -0.8, 5.95, 0, 0.12, CREAM]),
    // the iron canopy that goes round the corner has lost its glass: only its frame is left
    ['S', 12.9, 19.6, 5.35, 5.45, 1.35, 1.42, IRON], ['S', 12.9, 19.6, 5.62, 5.7, 1.35, 1.42, IRON], ['E', -1.4, 5.8, 5.35, 5.45, 1.35, 1.42, IRON], ['E', -1.4, 5.8, 5.62, 5.7, 1.35, 1.42, IRON], ...[12.9, 15, 17.2].map((u) => ['S', u, u + 0.07, 5.5, 5.58, 0, 1.4, IRON]), ...[0.6, 3.2, 5.7].map((u) => ['E', u, u + 0.07, 5.5, 5.58, 0, 1.4, IRON]),
  ],
  rails: [['S', 0.95, 11.95, 6.3, 1, 0.95, 'ornate', IRON], ['S', 14.25, 16.35, 6.3, 1, 0.7, 'ornate', IRON], ...[4.2, 7, 9.6].map((u) => ['S', u + 0.05, u + 1.95, 10.8, 1, 0.65, 'ornate', IRON]), ['S', 3.95, 5.85, 2.65, 0.95, 0.55, 'ornate', IRON], ['S', 9.15, 11.05, 2.65, 0.95, 0.55, 'ornate', IRON]],
  boards: [['S', 0.45, 2.1, 0, 4.2, 0.06, 'neoDoor'], ['S', 2.7, 13, 0, 2.3, 0.05, 'foot'], ['S', 13.3, 16.85, 0.2, 3.5, 0.06, 'fruit', 0.35], ['S', 17, 17.95, 0, 4, 0.14, 'corner'],
    ...[4.3, 6.9, 9.6].map((u) => ['S', u, u + 1.3, 3.3, 5.6, 0.05, 'green']), ...[1.6, 4.6, 7.25, 9.85, 14.65].map((u) => ['S', u, u + 1.2, 6.4, 9.2, 0.05, 'olive']), ...[4.6, 7.4, 10, 14.65].map((u) => ['S', u, u + 1.2, 10.85, 13.4, 0.05, 'olive']),
    ...[3.3, 8.3].flatMap((u) => [['E', u, u + 1.5, 6.9, 9.3, 0.05, 'olive'], ['E', u, u + 1.5, 11, 13.5, 0.05, 'olive']]), ...[1.1, 7.4].flatMap((u) => [['E', u, u + 4.9, 0, 3.3, 0.05, 'grille'], ['E', u + 0.2, u + 4.7, 4.1, 5.2, 0.05, 'olive']])],
  pictures: { foot: [690, 151, foot], fruit: [390, 362, fruit], corner: [100, 400, corner], neoDoor: [120, 300, (g, w, h) => { ground(g, w, h, '#2c211d'), (g.strokeStyle = '#46352d'), (g.lineWidth = 4); for (const x of [0.08, 0.55]) for (const y of [0.05, 0.4, 0.72]) g.strokeRect(w * x, h * y, w * 0.36, h * 0.24); }], green: [90, 160, louvres('#7f9184', '#4f5e55')], olive: [80, 160, louvres('#a89d77', '#6b6349')], grille: [260, 180, grille] },
  glows: [['S', 15.1, 1.2, 2.6, 2.2, 1.8, 1]],
  street: [['clear', 'S', 5.1, 9.2, 2, 'tree'], ['clear', 'S', 13.6, 9.3, 2, 'tree'], ['mulberry', 'S', 3.9, 3.6, 0.7], ['mulberry', 'S', 7.3, 3.6, 0.7], ['mulberry', 'S', 12.3, 3.8, 0.65]],
};

// ---- the peach block with the striped awning
const PEACH = 0xc9aa92, OCHRE = 0xb98645, PALE = 0xb9c2c6;
const stories = [0, 1, 2, 3, 4, 5, 6].map((k) => 3.7 + 3.15 * k);
const peach = {
  name: 'trikoupi-tositsa peach', at: AT, seed: 17433, levels: 8, gf: 3.7, fh: 3.15, back: 1, first: 1, sun: true, paint: PEACH, slab: [0.3, 0xc2a48e], worn: 0.2, flats: { rail: 'bars', iron: PALE, cloth: 0x2b3d63, stripes: false },
  ring: [[19.9, -9.3, 1], [8.8, -11.4, 1], [9.4, -14.6, 2], [6.7, -15.1, 1], [10.6, -34.8, 0], [20.1, -33, 2], [18.7, -25.8, 2], [22.9, -25, 0]],
  frames: { S: { wall: 0 }, C: { wall: 1 }, J: { wall: 2 }, W: { wall: 3 }, A: { wall: 3, from: [0, -2.71], to: [20.09, -2.71] }, end: { wall: 3, from: [0, 0], to: [0, -2.71] } },
  storeys: { 0: [[8.3, 'flats', { tint: 0x9d8880 }], [11.28, 'blind']], 1: [[3.22, 'blind']], 2: [[2.71, 'blind']], 3: [[13.8, 'flats', { tint: 0x9d8880 }], [20.09, 'blind']] },
  plain: [['S', 0, null, -0.8, 3.7, 0, OCHRE], ['C', 0, null, -0.8, 3.7, 0, 0x9c8a78], ['A', 0, null, -0.8, 3.7, 0, 0x5f564f], ['end', 0, null, -0.8, 3.7, 0, 0x8f8175]],
  panes: [['S', 4.2, 6.3, 0, 2.9, 0.05, DOOR], ['S', 7.4, 10, 0.2, 2.75, 0.05, BIG, CLOTHES, 2], ['A', 14.9, 17, 0, 2.8, 0.05, BIG, SMALL], ['A', 9, 10.3, 0, 2.7, 0.05, DOOR], ...stories.slice(0, 6).flatMap((y, k) => [['S', 8.4, 11.1, y, y + 3.13, 0.04, WINDOW, 0, 1, k + 1], ['W', 14.1, 16.5, y + 0.82, y + 3.13, 0.04, WINDOW, 0, 1, k + 1], ['W', 16.6, 19, y + 0.82, y + 3.13, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [
    ...[0.1, 3.3, 6.6, 10.4, 13.7, 19.4].map((u) => ['W', u, u + 0.68, -0.8, 3.7, -0.65, 0, 0xb7a796]), ['W', 0, 20.09, 3.38, 3.7, -0.3, 0, 0xc2a48e], ['J', 0.02, 2, 3.39, 3.69, -0.25, 0, 0xc2a48e],
    ...stories.slice(0, 6).map((y) => ['W', 14.7, 18.4, y + 0.15, y + 0.8, 0, 0.05, 0x9d8880]), ['S', 3.35, 3.47, 0, 3.6, 0, 0.12, 0xd8d8d4], ['S', 7.2, 10.2, 0, 0.2, 0, 0.08, 0xd9d9d4],
  ],
  floors: [['W', [[0, 0], [20.09, 0], [20.09, -2.75], [0, -2.75]], 3.68, false, 0x8b7d70]],
  boards: [['S', 0.05, 3.15, 0, 2.9, 0.06, 'mesh'], ['S', 0.05, 3.3, 3, 3.6, 0.05, 'over'], ['S', 7, 10.6, 2.35, 3.35, 0.95, 'stripes', 0, 0.85], ['C', 0.1, 3.1, 0, 3.1, 0.06, 'mesh'], ['A', 1, 3.8, 0, 3, 0.06, 'dull'], ['A', 4.8, 8.2, 0, 3, 0.06, 'dull'], ['A', 11, 14.4, 0, 3, 0.06, 'dull'], ['A', 17.3, 19.8, 0, 3, 0.06, 'dull'],
    ...[0.1, 3.3, 6.6, 10.4, 13.7, 19.4].map((u) => ['W', u + 0.02, u + 0.66, 0, 2.5, 0.03, 'pierPeach'])],
  pictures: { mesh: [250, 240, (g, w, h) => { grille(g, w, h), scrawl(g, dice(15), w * 0.12, h * 0.6, w * 0.34, h * 0.2, '#5aa9c4', 8); }], over: [300, 56, (g, w, h) => { ground(g, w, h, '#a06f3c'), scrawl(g, dice(12), w * 0.08, h * 0.2, w * 0.84, h * 0.55, '#2a201a', 5); }], stripes: [256, 90, (g, w, h) => { ground(g, w, h, '#e2ddd0'), (g.fillStyle = '#8d8578'); for (let k = 0; k < 14; k++) g.fillRect((w * k) / 14, 0, w / 28, h); }], dull: [200, 180, dim(0.55, tagged(97, '#5a5650', '#484540', '#a7a39b', '#26262a'))], pierPeach: [66, 250, dim(0.35, pier(29, '#9f9080', '#b3aa9c'))] },
  glows: [['S', 8.7, 1.2, 2.4, 2, 1.6, 1]],
  street: [['mulberry', 'S', 4.35, 2.8, 0.8], ['mulberry', 'S', 10.9, 2.8, 0.8]],
};

// ---- the grey corner with Pottery Pop
const GREY = 0x8f867d, BUTTER = 0xd9c68e, INNER = 0x57514b;
const up = [0, 1, 2, 3, 4, 5].map((k) => 4.3 + 3.05 * k);
function pottery(g, w, h) {
  ground(g, w, h, '#3a1512'); (g.fillStyle = '#1b1614'), g.fillRect(w * 0.27, h * 0.05, w * 0.7, h * 0.82), (g.fillStyle = '#5a1d18'), g.fillRect(w * 0.03, h * 0.05, w * 0.2, h * 0.92), (g.fillStyle = '#1f1614'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.06, h * (0.09 + 0.2 * k), w * 0.14, h * 0.16);
  const r = dice(8); for (const y of [0.42, 0.62, 0.8]) { (g.fillStyle = '#a87f4c'), g.fillRect(w * 0.3, h * y, w * 0.64, 5); for (let k = 0; k < 9; k++) { const x = w * (0.33 + 0.07 * k), a = 6 + 5 * r(); (g.fillStyle = ['#d9cdb4', '#b5643c', '#6f8f96', '#e6e0d0'][Math.floor(r() * 4)]), g.beginPath(), g.ellipse(x, h * y - a, a * 0.75, a, 0, 0, 7), g.fill(), g.fillRect(x - a * 0.35, h * y - a * 2.3, a * 0.7, a * 0.6); } }
}
const butter = {
  name: 'trikoupi-tositsa pottery', at: AT, seed: 21152, levels: 7, gf: 4.3, fh: 3.05, back: 0, first: 1, sun: true, paint: GREY, slab: [0.24, 0xb3aca0], worn: 0.3, flats: { rail: 'bars', iron: 0x2a2826, cloth: false },
  ring: [[5, 5.6, 1], [17.2, 7.8, 0], [14.6, 22.2, 0], [-0.4, 19.5, 1], [1.7, 8.2, 1], [4.4, 8.7, 1]],
  frames: { N: { wall: 0 }, W: { wall: 3 }, J: { wall: 4 }, C: { wall: 5 }, A: { wall: 3, from: [0, -2.82], to: [11.53, -2.82] }, end: { wall: 3, from: [11.53, -2.82], to: [11.53, 0] } },
  storeys: { 0: [[0.8, 'blind'], [9.1, 'flats', { tint: BUTTER }], [12.35, 'blind']], 3: [[4, 'blind'], [11.53, 'flats']], 4: [[2.82, 'blind', { tint: BUTTER }]], 5: [[3.11, 'blind', { tint: BUTTER }]] },
  plain: [['N', 0, null, -0.8, 4.3, 0, 0xc9bfa8], ['C', 0, null, -0.8, 4.3, 0, 0x7d766d], ['A', 0, null, -0.8, 4.3, 0, INNER], ['end', 0, null, -0.8, 4.3, 0, 0x7d766d]],
  panes: [['N', 4.8, 6.7, 0, 2.9, 0.05, DOOR], ['A', 4.2, 5.6, 0, 2.7, 0.05, DOOR], ...up.flatMap((y, k) => [['N', 9.2, 11.8, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['W', 0.8, 3.3, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['C', 0.7, 2.1, y + 0.1, y + 2.4, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [
    ...[0.02, 2.8, 5.6, 8.3, 10.85].map((u) => ['W', u, u + 0.66, -0.8, 4.3, -0.66, 0, 0xa69e93]), ['W', 0, 11.53, 3.95, 4.3, -0.3, 0, GREY], ['J', 0, 2.2, 3.96, 4.29, -0.25, 0, GREY],
    ['N', 4.15, 4.65, -0.8, 3.7, 0, 0.12, 0xd2c8b2], ['N', 6.85, 7.3, -0.8, 3.7, 0, 0.12, 0xd2c8b2], ['N', 4.15, 7.3, 3.2, 3.7, 0, 0.14, 0xd2c8b2],
    ...up.map((y) => ['C', 0, 3.1, y - 0.02, y + 0.2, 0, 1.5, 0xb3aca0]), ['N', 0, 12.35, 22.5, 22.75, 0, 0.9, 0xb3aca0], ['W', 0, 11.53, 22.5, 22.75, 0, 0.9, 0xb3aca0], ['C', 0, 3.1, 22.51, 22.74, 0, 1.2, 0xb3aca0],
  ],
  floors: [['W', [[0, 0], [11.53, 0], [11.53, -2.85], [0, -2.85]], 4.28, false, 0x6f685f]],
  rails: up.map((y) => ['C', 0.03, 3.08, y + 0.2, 0.9, 1.45, 'bars', 0x2a2826]),
  boards: [['N', 0.1, 4.05, 3, 3.75, 0.1, 'pop', 0.15], ['N', 0.3, 3.95, 0, 2.95, 0.06, 'pots', 0.25], ['N', 8.4, 11.8, 3.05, 3.75, 0.1, 'greenSign', 0.05], ['N', 8.45, 11.75, 0, 3, 0.06, 'lattice'], ['N', 7.35, 8.3, 0, 2.8, 0.05, 'pierGrey'], ['N', 11.83, 12.33, 0, 2.8, 0.05, 'pierGrey'],
    ['C', 0.1, 3, 0, 3.2, 0.06, 'lattice'], ['A', 0.5, 3.8, 0, 3.1, 0.06, 'redGrille'], ['A', 6, 10.8, 0, 3.1, 0.06, 'redGrille'], ...[0.02, 2.8, 5.6, 8.3, 10.85].map((u) => ['W', u + 0.02, u + 0.64, 0, 3.2, 0.03, 'pierTeal']), ['J', 2.18, 2.8, 0, 3.2, 0.03, 'pierTeal']],
  pictures: { pop: plate(420, 80, '#e2d6bc', [['Pottery Pop', 0.4, 'comic', 50, '#2b211c'], ['CERAMICS', 0.84, 'plain', 14, '#2b211c']]), pots: [330, 266, pottery], greenSign: [300, 62, (g, w, h) => { ground(g, w, h, '#2f8f6c'), (g.fillStyle = '#d9e6de'), g.beginPath(), g.arc(h * 0.6, h * 0.5, h * 0.24, 0, 7), g.fill(), scrawl(g, dice(3), w * 0.25, h * 0.28, w * 0.6, h * 0.36, '#cfe3d8', 9); }],
    lattice: [250, 230, grille], redGrille: [250, 200, dim(0.35, (g, w, h) => { grille(g, w, h), (g.fillStyle = 'rgba(140,50,36,.35)'), g.fillRect(0, 0, w, h); })], pierGrey: [66, 230, pier(37, '#b3a998', '#8d8a86')], pierTeal: [66, 300, dim(0.35, pier(43, '#8f877c', '#3a9488'))] },
  glows: [['N', 2.1, 1.2, 2.8, 2.2, 1.6, 1]],
  street: [['mulberry', 'N', 1.1, 3.4, 0.7], ['mulberry', 'N', 7.7, 3.4, 0.75]],
};

// ---- the brown neighbour behind the planes
const COCOA = 0x84675a, BAND = 0xb5aea4;
const cocoa = {
  name: 'trikoupi-tositsa cocoa', at: AT, seed: 21146, levels: 8, gf: 3.6, fh: 3.05, back: 1, first: 2, sun: true, paint: COCOA, slab: [0.25, BAND], worn: 0.3, flats: { rail: 'wall', iron: BAND, cloth: false },
  ring: [[17.2, 7.8, 1], [32.1, 10.5, 2], [29.3, 25.6, 0], [18.5, 23.6, 2], [19.1, 20.3, 2], [15, 19.6, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[13.9, 'flats'], [15.16, 'blind']] },
  plain: [['N', 0, null, -0.8, 3.6, 0, 0x675b53]],
  panes: [['N', 7, 10.1, 0, 2.6, 0.05, BIG, SMALL, 2], ['N', 10.9, 14.6, 0, 2.7, 0.05, BIG, SMALL, 2]],
  boxes: [['N', 6.5, 10.3, 2.75, 3.15, 0, 0.25, 0x2c2a29], ['N', 0, 0.8, -0.8, 3.6, 0, 0.1, 0xa79d92]],
  cloths: [['N', 10.6, 15, 3.35, 1.6, 0.9, 0x37504a]],
  boards: [['N', 1, 3.3, 0, 2.4, 0.06, 'shutWhite'], ['N', 0.9, 5.9, 2.5, 3.2, 0.1, 'strip', 0.05], ['N', 3.7, 5.7, 0, 2.4, 0.06, 'limeShop', 0.1], ['N', 5.9, 6.8, 0, 2.6, 0.05, 'pierCocoa'], ['N', 10.2, 10.8, 0, 2.6, 0.05, 'pierCocoa']],
  pictures: { shutWhite: [180, 180, (g, w, h) => slats(g, w, h, '#c9c7c0', '#a9a7a0')], strip: [350, 48, (g, w, h) => { ground(g, w, h, '#26282c'), scrawl(g, dice(6), w * 0.05, h * 0.25, w * 0.35, h * 0.45, '#d9d6cc', 8), scrawl(g, dice(9), w * 0.52, h * 0.25, w * 0.4, h * 0.45, '#d9d6cc', 9); }], limeShop: [160, 190, (g, w, h) => { ground(g, w, h, '#8f9a2e'), (g.fillStyle = '#22261c'), g.fillRect(w * 0.1, h * 0.12, w * 0.8, h * 0.6), posters(g, dice(14), w * 0.12, h * 0.15, w * 0.76, h * 0.5, 6); }], pierCocoa: [80, 230, pier(59, '#8b7c70', '#c9c3b8')] },
  street: [['plane', 'N', 3.5, 3.4, 1], ['plane', 'N', 8.9, 3.4, 1.05]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_21': { 16970: cleaner, 17764: neo }, '18_21': { 17433: peach, 21152: butter, 21146: cocoa } };
