// Ιωνίας with Ολυμπίας and Μιχαήλ Βόδα. Measured on Mapillary 1191847288287870, 155482770270099, 961510947865861, 1984600431740036, 500097245234313, 5228947953839487, 538164534497417, 119989690665061 and 716064406092142 (April 2022).
// The map draws the balconies of the butcher's house and of the bakery's as if they were walls: two photos each put the ground floors one to two metres further back.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-638, -3421];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (col, dark, step = 7) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += step) g.fillRect(0, y, w, 2); };
const blob = (g, x, y, a, b, col) => { (g.fillStyle = col), g.beginPath(), g.ellipse(x, y, a, b, 0, 0, 7), g.fill(); };
const scrawl = (g, r, x, y, w, h, col, thick) => { (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * r()); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 8, y + h * r(), x + (w * k) / 8, y + h * r()); g.stroke(); };
const strokes = (g, r, x, y, w, col, n) => { (g.fillStyle = col); for (let k = 0; k < n; k++) g.fillRect(x + (w * k) / n, y, (w / n) * (0.4 + 0.4 * r()), 3); };

// Under the balconies the shade turns a plain wall nearly black beside the pictures on it: there the wall is a picture as well.
const flat = (col) => [8, 8, (g, w, h) => ground(g, w, h, col)];
const arches = (g, w, h) => {
  ground(g, w, h, '#e9e2bd');
  for (const [k, words] of [[0, 'Αρτοποιία'], [1, 'Ζαχαροπλαστική']]) {
    const x = w * (0.05 + 0.47 * k), b = w * 0.43, m = x + b / 2;
    (g.fillStyle = '#cfcaa4'), g.beginPath(), g.moveTo(x, h * 0.36), g.ellipse(m, h * 0.36, b / 2, h * 0.31, 0, Math.PI, 0), g.fill();
    (g.fillStyle = '#231a18'), g.fillRect(x, h * 0.38, b, h * 0.44), (g.fillStyle = 'rgba(214,150,80,.55)');
    for (const y of [0.58, 0.68]) g.fillRect(x + 5, h * y, b - 10, h * 0.03);
    (g.fillStyle = '#6b1a26'), g.fillRect(x, h * 0.75, b, h * 0.09), strokes(g, dice(5 + k), x + 8, h * 0.79, b - 16, '#efe0d0', 7);
    says(g, words, m, h * 0.46, b * 0.92, 'brush', h * 0.1, '#f4efe4'), (g.fillStyle = '#f4efe4'), g.fillRect(m - b * 0.17, h * 0.535, b * 0.34, 2);
  }
};
const bakeryDoor = (g, w, h) => {
  ground(g, w, h, '#b9a08a'), (g.fillStyle = '#9c5230'), g.fillRect(0, 0, w, h * 0.14), (g.fillStyle = '#1f1512'), g.fillRect(w * 0.24, h * 0.16, w * 0.52, h * 0.84);
  (g.fillStyle = '#c98b45'); for (const y of [0.36, 0.48, 0.6]) g.fillRect(w * 0.3, h * y, w * 0.4, h * 0.035);
  for (const x of [0.02, 0.78]) (g.fillStyle = '#ece5c6'), g.fillRect(w * x, h * 0.16, w * 0.2, h * 0.84), (g.fillStyle = '#6d6a60'), g.fillRect(w * (x + 0.04), h * 0.22, w * 0.12, h * 0.5);
};
const bricks = (g, w, h) => { ground(g, w, h, '#d9b6a6'); (g.fillStyle = '#b8917f'); for (let y = 0, k = 0; y < h; y += 15, k++) g.fillRect(0, y, w, 1.5), g.fillRect(k % 2 ? w * 0.35 : w * 0.75, y, 1.5, 15); };
const lattice = (g, w, h) => { ground(g, w, h, '#4c5254'); (g.fillStyle = '#d6d8d4'); for (const x of [0, 0.48, 0.95]) g.fillRect(w * x, 0, w * 0.05, h); for (let k = 0; k <= 5; k++) g.fillRect(0, (h * 0.985 * k) / 5, w, 5); };

const grillSign = (items) => (g, w, h) => {
  ground(g, w, h, '#4a0f13'); const x = items ? w * 0.6 : w * 0.53, r = h * 0.43;
  (g.strokeStyle = '#d0702b'), (g.lineWidth = 2), g.beginPath(), g.ellipse(x, h * 0.5, r * 1.3, r, 0, 0, 7), g.stroke(), blob(g, x, h * 0.5, r * 1.22, r * 0.93, '#ddd8cb');
  says(g, 'ΣΤΑΘΜΟΣ', x, h * 0.25, r * 1.7, 'plain', h * 0.17, '#26211f', 800), (g.fillStyle = '#57534d'), g.fillRect(x - r * 0.8, h * 0.4, r * 1.6, h * 0.22), (g.fillStyle = '#ddd8cb');
  for (let k = 0; k < 6; k++) g.fillRect(x - r * 0.72 + k * r * 0.25, h * 0.44, r * 0.16, h * 0.08);
  says(g, 'των γεύσεων', x, h * 0.77, r * 1.5, 'plain', h * 0.12, '#26211f'), says(g, 'Ψησταριά', w * 0.85, h * 0.8, w * 0.27, 'brush', h * 0.26, '#dd8231');
  blob(g, w * 0.88, h * 0.4, w * 0.085, h * 0.17, '#ddd8cb');
  if (items) items.forEach((t, k) => says(g, '• ' + t, w * 0.22, h * (0.16 + 0.17 * k), w * 0.38, 'comic', h * 0.15, '#eee6da'));
  else says(g, 'Άριστη', w * 0.17, h * 0.36, w * 0.26, 'comic', h * 0.2, '#eee6da'), says(g, 'Ποιότητα!', w * 0.17, h * 0.6, w * 0.28, 'comic', h * 0.2, '#eee6da');
};
const stones = (g, w, h) => { const r = dice(9); ground(g, w, h, '#5f5348'); for (let y = 0; y < h; y += 13) for (let x = -10 * r(); x < w; ) { const b = 14 + 18 * r(); (g.fillStyle = ['#86725d', '#97846c', '#74614f', '#a08a6d'][Math.floor(r() * 4)]), g.fillRect(x, y, b - 2, 11), (x += b); } };
const grillFront = (g, w, h) => {
  stones(g, w, h); const m = w / 8.3;
  (g.fillStyle = '#1d1210'), g.fillRect(m * 0.35, 0, m * 2.7, h), (g.fillStyle = '#3c241d'); for (const x of [0.4, 1, 1.75]) g.fillRect(m * x, 0, m * 0.1, h);
  (g.fillStyle = '#d6dcda'), g.fillRect(m * 2.25, h * 0.06, m * 0.55, h * 0.62); for (let k = 0; k < 5; k++) for (let i = 0; i < 5; i++) (g.fillStyle = ['#b32c26', '#39693f', '#28262a', '#c78a2d'][(i + k) % 4]), g.fillRect(m * (2.29 + 0.1 * i), h * (0.13 + 0.105 * k), m * 0.07, h * 0.07);
  (g.fillStyle = '#17191b'), g.fillRect(m * 3.75, 0, m * 3.75, h * 0.44), (g.fillStyle = '#c98f4c'); for (let k = 0; k < 5; k++) g.fillRect(m * (4 + 0.7 * k), h * 0.07, m * 0.16, 4);
  (g.fillStyle = '#75563b'), g.fillRect(m * 4, h * 0.3, m * 3.2, h * 0.06);
};
const lift = (g, w, h) => { ground(g, w, h, '#c6b9a8'); says(g, 'THE LIFT', w / 2 + 3, h * 0.55 + 3, w * 0.96, 'slab', h * 0.82, '#4f463f', 800), says(g, 'THE LIFT', w / 2, h * 0.55, w * 0.96, 'slab', h * 0.82, '#f3f0ea', 800); };
const tagged = (g, w, h) => { slats('#a3a29c', '#7a7974')(g, w, h); (g.fillStyle = '#2f302f'); for (const x of [0.06, 0.38, 0.7]) g.fillRect(w * x, h * 0.25, w * 0.24, 9), g.fillRect(w * (x + 0.14), h * 0.25, 10, h * 0.45), g.fillRect(w * x, h * 0.62, w * 0.18, 9); };

const CREAM = 0xd6d0c4, BAND = 0xc6b9a8;
const lifted = {
  name: 'ionias-olympias lift', at: AT, seed: 16231, levels: 4, gf: 5.6, fh: 3.6, back: 0, first: 9, sun: false, paint: CREAM, slab: [0.2, BAND], worn: 0.25,
  ring: [[6.93, -21.1, 1], [3.8, -6.7, 1], [2.2, -4.5, 1], [-4.6, -4.5, 1], [-4.6, -9.9, 1], [1.2, -20.9, 2]],
  frames: { E: { wall: 0 }, K: { wall: 1 }, S: { wall: 2 }, W: { wall: 3 }, B: { wall: 4 } },
  storeys: { 0: [[14.74, 'blind']], 1: [[2.72, 'blind']], 2: [[6.8, 'blind']], 3: [[5.4, 'blind']], 4: [[12.44, 'blind']], 5: [[5.73, 'blind']] },
  plain: [['E', 0, 4.1, -0.8, 5.6, 0, 0xd8cfbc], ['E', 4.1, 6, -0.8, 5.6, 0, 0x8f8a80], ['E', 6, null, -0.8, 5.6, 0, 0x6d9c8c], ['K', 0, null, -0.8, 5.6, 0, 0xd8cfbc], ['S', 0, null, -0.8, 5.6, 0, 0xdedad0], ['W', 0, null, -0.8, 5.6, 0, 0xd2cec4], ['B', 0, null, -0.8, 5.6, 0, 0xb9b4aa]],
  panes: [
    ...[[6.2, 7.8, 1], [10.2, 11.45, 2], [13.1, 14.5, 3]].flatMap(([a, z, k]) => [['E', 0.3, 14.4, a, z, 0.04, BIG, OFFICE, 12, k], ['K', 0.2, 2.5, a, z, 0.04, BIG, OFFICE, 2, k], ['S', 0.6, 6.6, a, z, 0.04, BIG, OFFICE, 6, k]]),
  ],
  boxes: [
    ...[[7.85, 10.15], [11.5, 13.05], [14.55, 16.5]].flatMap(([a, z]) => [['E', -0.02, 14.74, a, z, 0, 0.12, BAND], ['K', -0.05, 2.75, a + 0.01, z - 0.01, 0, 0.11, BAND], ['S', 0, 6.85, a, z, 0, 0.12, 0xd3cabb]]),
    ['E', -0.29, 14.74, 5.28, 5.62, 0, 1.4, 0xbdb5a8], ['K', -0.71, 3.01, 5.29, 5.61, 0, 1.39, 0xc7c0b3], ['S', -0.8, 7.5, 5.28, 5.62, 0, 1.4, 0xd8d3c8],
    ['E', 0.45, 4, 3.95, 4.65, 0, 0.35, 0xeae5b6], ['S', 2, 6.75, 3.95, 4.65, 0, 0.35, 0xeae5b6], ['K', 0.15, 2.6, 3.96, 4.64, 0, 0.3, 0xeae5b6],
    ...[1, 5, 10.4].map((u) => ['E', u, u + 0.9, 9.5, 10.1, 0.12, 0.5, 0xd8d8d2]),
    // The low shop beyond the house stands on the same piece of the map.
    ['E', 14.78, 17.4, -0.8, 5, -2.3, -0.02, 0x8d887e], ['E', 14.78, 17.5, 2.9, 3.4, -0.02, 0.5, 0xcfcabd], ['E', 15, 15.9, 3.7, 4.3, -0.02, 0.35, 0xd3d3cc],
    ['S', -5, -0.02, -0.8, 1.7, -0.3, -0.1, 0xd3d8c2],
  ],
  rails: [['E', -0.28, 14.7, 5.62, 0.95, 1.32, 'bars', 0x5a6480], ['K', -0.67, 2.98, 5.62, 0.95, 1.32, 'bars', 0x5a6480], ['S', -0.75, 7.46, 5.62, 0.95, 1.32, 'bars', 0x7a4440]],
  cloths: [['E', 0.4, 4.05, 3.94, 0.6, 0.35, 0xcfc3b2], ['K', 0.1, 2.62, 3.94, 0.6, 0.35, 0xcfc3b2], ['S', 2, 6.7, 3.94, 0.6, 0.35, 0xd6cbb8], ['E', 5.95, 14.7, 3.5, 1.5, 0.7, 0x561a2c]],
  boards: [
    ['E', 0.45, 3.75, 0.9, 3.6, 0.06, 'arches', 0.25], ['S', 2.5, 6.2, 0.9, 3.6, 0.06, 'arches', 0.25], ['K', 0.35, 2.4, 0, 3.55, 0.06, 'door', 0.3],
    ['E', 0, 0.42, -0.2, 3.9, 0.05, 'bricks'], ['E', 3.78, 4.1, -0.2, 3.9, 0.05, 'bricks'], ['S', 1.85, 2.47, -0.2, 3.9, 0.05, 'bricks'], ['S', 6.23, 6.8, -0.2, 3.9, 0.05, 'bricks'],
    ['E', 4.45, 5.85, 0.3, 4.6, 0.06, 'lattice'], ['E', 6.05, 14.35, -0.1, 3.1, 0.06, 'grill', 0.2], ['E', 6.6, 9.2, 3.62, 4.57, 0.1, 'signA', 0.35], ['E', 10.2, 13.6, 3.62, 4.57, 0.1, 'signB', 0.35],
    ['E', 14.95, 17.3, 0.1, 2.75, 0.03, 'tagged'], ['E', 0.1, 6, 7.95, 9.2, 0.16, 'lift', 0.15], ['K', 0, 2.72, -0.2, 5.28, 0.03, 'pale'], ['S', 0, 6.8, -0.2, 5.28, 0.03, 'pale'], ['E', 0, 4.1, 3.9, 5.28, 0.03, 'pale'], ['E', 4.1, 6, -0.2, 5.28, 0.03, 'grey'], ['E', 6, 14.74, 3.1, 5.28, 0.03, 'teal'], ['S', 0.35, 1.3, 0, 2.6, 0.05, 'side'],
  ],
  pictures: { pale: flat('#b9b2a4'), grey: flat('#79756d'), teal: flat('#5a8276'), arches: [269, 208, arches], door: [139, 240, bakeryDoor], bricks: [50, 330, bricks], lattice: [112, 344, lattice], grill: [511, 197, grillFront], signA: [312, 114, grillSign()], signB: [408, 114, grillSign(['καλαμάκι', 'πίτα', 'σχάρας', 'σκεπαστή', 'ποικιλίες'])], tagged: [188, 212, tagged], lift: [354, 75, lift], side: plate(80, 218, '#d9d9bd', [['P', 0.42, 'plain', 20, '#3a3f45']]) },
  glows: [['K', 1.4, 1.2, 3, 2.4, 2, 1.1], ['E', 10, 1.4, 3, 5, 2, 1.1]],
  street: [...[1.5, 5.5, 9.5, 13.5].map((u) => ['clear', 'E', u, 2.6, 2.4]), ['bush', 'W', -3.6, 7.9, 1.1], ['bush', 'W', -1.6, 7.2, 0.9], ['bush', 'W', 0.6, 6.4, 1.1]],
};

// The words along this wall are a fan slogan: only their shapes and colours are kept.
const scribbled = (g, w, h) => {
  const r = dice(23), m = w / 11.4; ground(g, w, h, '#a99f98'), (g.fillStyle = '#cfcdca'), g.fillRect(0, 0, w, h * 0.12);
  for (let k = 0; k < 60; k++) blob(g, w * r(), h * (0.55 + 0.4 * r()), 8 + 20 * r(), 5 + 9 * r(), ['#8a7f78', '#6d8a8c', '#98a79b', '#b7a59a'][k % 4]);
  for (const x of [1.3, 4.2, 5.9, 9.4]) (g.fillStyle = '#6a4a40'), g.fillRect(x * m, h * 0.55, m * 1.2, h * 0.45), (g.fillStyle = '#4b332c'), g.fillRect((x + 0.58) * m, h * 0.55, 3, h * 0.45);
  (g.fillStyle = '#1b231d'), g.fillRect(0.1 * m, h * 0.06, 9.4 * m, h * 0.42); for (let k = 0; k < 30; k++) blob(g, m * 9.4 * r(), h * (0.08 + 0.42 * r()), 12, 7, '#1b231d');
  for (let k = 0, x = 0.25 * m; k < 15; k++) {
    const b = m * (0.42 + 0.2 * r()), tall = k === 7 || k === 8, y = h * (tall ? 0.04 : 0.1 + 0.03 * r()), a = h * (tall ? 0.46 : 0.34), col = tall ? '#2f9a50' : k < 5 ? '#dfe6dd' : '#2a8045';
    if (k === 5 || k === 7 || k === 9) x += m * 0.18;
    const n = 5, edge = Array.from({ length: n * 2 }, (_, i) => [x + (i < n ? i / (n - 1) : (2 * n - 1 - i) / (n - 1)) * b * 1.1, i < n ? y + a * 0.3 * r() : y + a * (0.72 + 0.28 * r())]);
    g.beginPath(), edge.forEach(([q, t]) => g.lineTo(q, t)), g.closePath(), (g.lineJoin = 'round'), (g.strokeStyle = '#aebfae'), (g.lineWidth = 3), g.stroke(), (g.fillStyle = col), g.fill();
    (g.strokeStyle = '#1b231d'), (g.lineWidth = 5), g.beginPath(), g.moveTo(x + b * (0.2 + 0.6 * r()), y + a), g.lineTo(x + b * (0.3 + 0.4 * r()), y + a * (0.3 + 0.2 * r())), g.stroke();
    x += b + m * 0.09;
  }
  for (const x of [0.4, 2.8, 7.3, 8.3, 10]) scrawl(g, r, x * m, h * 0.5, m * 1.1, h * 0.36, '#2d8f95', 7), scrawl(g, r, x * m, h * 0.52, m * 1.1, h * 0.36, '#7fc9c4', 2);
  scrawl(g, r, 9.7 * m, h * 0.1, m * 1.6, h * 0.3, '#5fae86', 5), scrawl(g, r, 10.4 * m, h * 0.6, m * 0.9, h * 0.3, '#7d3f8c', 4);
};
const tags = (g, w, h) => { ground(g, w, h, '#bdbbb6'); const r = dice(31); scrawl(g, r, 4, h * 0.2, w * 0.45, h * 0.6, '#3d63a8', 5), scrawl(g, r, w * 0.55, h * 0.2, w * 0.42, h * 0.6, '#3d63a8', 5); };
const torn = (g, w, h) => {
  const r = dice(41); ground(g, w, h, '#a3816f'), (g.fillStyle = '#c1bbb0'), g.fillRect(0, 0, w, h * 0.45);
  for (let k = 0; k < 260; k++) (g.fillStyle = ['#ccc7bc', '#aea89d', '#9d978d', '#c4bbac', '#b3a89b'][k % 5]), g.fillRect(w * r(), h * 0.42 * r(), 4 + 9 * r(), 3 + 7 * r());
  for (let k = 0; k < 8; k++) scrawl(g, r, w * 0.12 * k, h * (0.3 + 0.3 * r()), w * 0.09, h * 0.2, ['#3a3b3a', '#4b6f50', '#a34a48', '#4a7a9a'][k % 4], 3);
  for (const x of [0.12, 0.56]) (g.fillStyle = '#5d3d33'), g.fillRect(w * x, h * 0.56, w * 0.13, h * 0.36);
};
const awry = (g, w, h) => { ground(g, w, h, '#1d1817'); for (const x of [0.02, 0.52]) { (g.fillStyle = '#6e5346'), g.fillRect(w * x, 0, w * 0.45, h * 0.92), (g.fillStyle = '#4b372e'); for (let y = 4; y < h * 0.9; y += 6) g.fillRect(w * x, y, w * 0.45, 2); } };

const WHITE = 0xdfdfdc;
const white = {
  name: 'ionias-olympias white', at: AT, seed: 23370, levels: 2, gf: 5.4, fh: 3.9, back: 0, first: 9, sun: true, paint: WHITE, slab: [0.22, 0xd2d2ce], worn: 0.12,
  ring: [[1.6, 6.6, 1], [-0.7, 16.6, 0], [-13.7, 14.9, 1], [-8.5, 3.9, 1], [-0.2, 4.4, 1]],
  frames: { E: { wall: 0 }, W: { wall: 2 }, N: { wall: 3 }, K: { wall: 4 } },
  storeys: { 0: [[10.26, 'blind']], 2: [[12.17, 'blind']], 3: [[8.32, 'blind']], 4: [[2.84, 'blind']] },
  plain: [['E', 0, null, -0.8, 5.4, 0, 0xe0dccd], ['W', 0, null, -0.8, 5.4, 0, WHITE], ['N', 0, null, -0.8, 5.4, 0, 0xdedcd4], ['K', 0, null, -0.8, 5.4, 0, 0xe0dccd]],
  panes: [],
  boxes: [
    ['W', 0.2, 3.5, 5.45, 5.72, 0, 1.2, 0xd2d2ce], ['W', 0.2, 3.5, 9.5, 10.6, 0, 1.2, WHITE], ['W', 3.8, 8.85, 5.7, 10.5, 0, 0.9, WHITE], ['W', 9.1, 12.1, 5.45, 5.72, 0, 1.1, 0xd2d2ce],
    ['E', 4.7, 8.3, 5.3, 5.6, 0, 1.1, 0xd8d4c6], ['K', 0.1, 2.7, 5.3, 5.6, 0, 0.9, 0xd8d4c6], ['N', 4.4, 7.6, 5.3, 5.6, 0, 1.1, 0xd8d4c6], ['N', 0.05, 0.75, -0.5, 1.7, 0.1, 0.5, 0xbab8b0],
  ],
  rails: [['W', 0.25, 3.45, 5.72, 0.95, 1.14, 'bars', 0x6b4a48], ['W', 0.25, 3.45, 10.6, 0.5, 1.14, 'bars', 0x5a3d4a], ['W', 9.15, 12.05, 5.72, 0.95, 1.04, 'bars', 0x55504c], ['E', 4.75, 8.25, 5.6, 0.95, 1.04, 'bars', 0x4b4744], ['K', 0.15, 2.65, 5.6, 0.95, 0.84, 'bars', 0x4b4744], ['N', 4.45, 7.55, 5.6, 0.95, 1.04, 'bars', 0x4b4744]],
  cloths: [['W', 0.3, 3.4, 9.4, 1.2, 0.6, 0xb9a99c], ['E', 5, 8, 8.7, 1.1, 0.9, 0x2f7f6a], ['E', 2.6, 4.4, 8.3, 0.6, 1, 0x59402f]],
  boards: [
    ['W', 0.02, 11.42, 0, 2.95, 0.05, 'scribbled'], ['W', 1.25, 2.65, 3, 4.5, 0.06, 'shut'], ['W', 4.95, 6.7, 3, 4.55, 0.06, 'awry'], ['W', 9.4, 10.8, 3, 4.5, 0.06, 'shut'], ['W', 2.75, 4.85, 2.95, 3.55, 0.05, 'tags'], ['W', 6.8, 9.2, 2.95, 3.55, 0.05, 'tags'],
    ['W', 5.4, 7.3, 6.9, 8.6, 0.94, 'awry'], ['W', 1.1, 2.6, 5.75, 8, 0.05, 'shut'], ['W', 9.8, 11.3, 5.75, 8, 0.05, 'shut'], ['N', 1.2, 2.6, 5.75, 8, 0.05, 'shut'], ['N', 5.2, 6.7, 5.75, 8, 0.05, 'shut'], ['K', 0.7, 2.1, 5.75, 8, 0.05, 'shut'], ['E', 5.7, 7.2, 5.75, 8, 0.05, 'shut'], ['W', 0.15, 0.85, 3.3, 3.75, 0.06, 'blue'], ['E', 0.02, 10.2, 0, 2.9, 0.05, 'torn'], ['E', 2.8, 4.2, 3, 4.5, 0.06, 'shut'], ['E', 6, 7.4, 3, 4.5, 0.06, 'shut'], ['E', 8, 8.6, 3.8, 4.2, 0.06, 'plateE'], ['E', 0, 10.26, 2.92, 5.3, 0.03, 'chalk'], ['K', 0, 2.84, 2.92, 5.3, 0.03, 'chalk'],
    ['E', 2.8, 4.2, 6.3, 7.8, 0.06, 'shut'], ['N', 1.2, 2.6, 3, 4.5, 0.06, 'shut'], ['N', 5.2, 6.6, 3, 4.5, 0.06, 'shut'], ['N', 0.8, 8.3, 0, 2.9, 0.05, 'torn'], ['K', 0.05, 2.8, 0, 2.9, 0.05, 'torn'],
  ],
  pictures: { plateE: [60, 40, (g, w, h) => { ground(g, w, h, '#2f5f9c'), strokes(g, dice(3), 8, 13, 44, '#dfe6ec', 5), strokes(g, dice(6), 14, 24, 32, '#dfe6ec', 4); }], chalk: flat('#c4c0b3'), scribbled: [539, 139, scribbled], tags: [139, 38, tags], torn: [385, 123, torn], shut: [85, 92, slats('#5c4438', '#35261f')], awry: [108, 95, awry], blue: plate(77, 50, '#2f5f9c', [['ΙΩΝΙΑΣ', 0.52, 'plain', 17, '#eef2f5']]) },
  street: [['mulberry', 'E', 5.5, 2, 0.9]],
};

const wood = (g, w, h, seed) => { const r = dice(seed); ground(g, w, h, '#cfae84'); for (let k = 0; k < 40; k++) (g.fillStyle = k % 2 ? 'rgba(150,110,70,.18)' : 'rgba(240,215,175,.2)'), g.fillRect(0, h * r(), w, 2 + 3 * r()); (g.strokeStyle = '#8b6b4a'), (g.lineWidth = 4), g.strokeRect(2, 2, w - 4, h - 4); };
const lamb = (g, x, y, r) => { blob(g, x, y, r, r, '#23402a'), blob(g, x, y, r * 0.9, r * 0.9, '#5f9a4c'), blob(g, x + r * 0.05, y + r * 0.4, r * 0.55, r * 0.32, '#eae6dc'), blob(g, x + r * 0.35, y + r * 0.02, r * 0.2, r * 0.26, '#f4f0e8'), (g.fillStyle = '#b3252b'), g.fillRect(x - r * 1.2, y - r * 0.05, r * 0.5, r * 0.35), g.fillRect(x + r * 0.75, y - r * 0.05, r * 0.45, r * 0.35); };
const carved = (g, text, x, y, wide, size) => { says(g, text, x + 3, y + 3, wide, 'slab', size, '#5a2a25', 800), says(g, text, x, y, wide, 'slab', size, '#c4433f', 800); };
const butcher = (g, w, h) => {
  wood(g, w, h, 3), carved(g, 'ΚΡΕΟΠ', w * 0.205, h * 0.42, w * 0.37, h * 0.62), carved(g, 'ΩΛΕΙΟ', w * 0.79, h * 0.38, w * 0.37, h * 0.56), lamb(g, w * 0.5, h * 0.42, h * 0.38);
  (g.fillStyle = '#23211f'), g.fillRect(w * 0.445, h * 0.8, w * 0.11, h * 0.15), says(g, 'Από το 1957', w * 0.5, h * 0.88, w * 0.1, 'comic', h * 0.12, '#f2eee6');
  says(g, 'Μόνο η Ποιότητα Εξασφαλίζει Απόλαυση!!', w * 0.21, h * 0.86, w * 0.4, 'comic', h * 0.15, '#3a2a22'), says(g, 'Ευροκρεαταγορά', w * 0.79, h * 0.82, w * 0.3, 'comic', h * 0.17, '#3a2a22');
};
const market = (g, w, h) => { wood(g, w, h, 7), blob(g, w * 0.3, h * 0.6, w * 0.27, h * 0.2, '#b3252b'), says(g, 'MARKET', w * 0.3, h * 0.61, w * 0.46, 'plain', h * 0.24, '#f3d443', 800), lamb(g, w * 0.76, h * 0.5, h * 0.3); };
const beasts = (g, r, n, w, y0, y1, big, cols) => { for (let k = 0; k < n; k++) { const x = w * (0.06 + 0.88 * r()), y = y0 + (y1 - y0) * r(), c = cols[k % cols.length]; blob(g, x, y, big, big * 0.55, c), blob(g, x + big, y - big * 0.4, big * 0.35, big * 0.3, c), (g.fillStyle = c), g.fillRect(x - big * 0.6, y, big * 0.18, big), g.fillRect(x + big * 0.5, y, big * 0.18, big); } };
const sheep = (g, w, h) => {
  ground(g, w, h, '#5b93cf'), blob(g, w * 0.4, h * 0.12, 40, 9, '#e6eef4'), (g.fillStyle = '#4f8a3a'), g.fillRect(0, h * 0.28, w, h * 0.22), beasts(g, dice(11), 9, w, h * 0.24, h * 0.42, 15, ['#f1ece2', '#e4ddcf', '#8d4a30']);
  (g.fillStyle = '#251d1b'), g.fillRect(0, h * 0.5, w, h * 0.24), (g.fillStyle = '#a5483c'); for (let k = 0; k < 12; k++) g.fillRect((w * k) / 12 + 3, h * 0.63, w / 16, h * 0.06);
  (g.fillStyle = '#58a03c'), g.fillRect(0, h * 0.74, w, h * 0.26), beasts(g, dice(12), 5, w, h * 0.83, h * 0.9, 13, ['#e9e3d6', '#a9683f']), says(g, 'AL WAHID', w * 0.2, h * 0.08, w * 0.3, 'plain', h * 0.09, '#b3252b', 800), says(g, 'MARKET', w * 0.2, h * 0.16, w * 0.3, 'plain', h * 0.08, '#b3252b', 800);
};
const meadow = (g, w, h) => { ground(g, w, h, '#2f4a2b'); const r = dice(15); for (let k = 0; k < 40; k++) blob(g, w * r(), h * 0.3 * r(), 16, 9, ['#3f6335', '#27401f', '#56783f'][k % 3]); (g.fillStyle = '#7fae34'), g.fillRect(0, h * 0.38, w, h * 0.62), beasts(g, r, 26, w, h * 0.46, h * 0.72, 7, ['#1f1f1d', '#2a2927', '#e8e4da']); says(g, 'Μόνο η Ποιότητα Εξασφαλίζει Απόλαυση', w / 2, h * 0.27, w * 0.92, 'comic', h * 0.11, '#e8b9bd'); };
const meatShop = (g, w, h) => {
  ground(g, w, h, '#2a2220'), (g.fillStyle = '#d9d6cf'), g.fillRect(0, h * 0.06, w * 0.28, h * 0.94), (g.fillStyle = '#7f1f1f'), g.fillRect(w * 0.32, h * 0.3, w * 0.64, h * 0.12), (g.fillStyle = '#e4ddd0'), g.fillRect(w * 0.32, h * 0.6, w * 0.64, h * 0.07), (g.fillStyle = '#b2483f'); for (let k = 0; k < 8; k++) g.fillRect(w * (0.34 + 0.077 * k), h * 0.52, w * 0.05, h * 0.07);
  strokes(g, dice(8), w * 0.03, h * 0.1, w * 0.8, '#2f55a5', 9), (g.fillStyle = '#d4d6d4'); for (const x of [0, 0.29, 0.6, 0.98]) g.fillRect(w * x, 0, 6, h);
};
const redPost = (g, w, h) => { ground(g, w, h, '#c01f24'), (g.fillStyle = '#191717'), g.fillRect(0, h * 0.62, w, h * 0.38); for (let k = 0; k < 3; k++) blob(g, w * 0.5, h * (0.12 + 0.17 * k), w * 0.3, h * 0.055, '#e8d8cc'), blob(g, w * 0.5, h * (0.12 + 0.17 * k), w * 0.2, h * 0.035, '#9c3a35'); };

const GREY = 0xaaa59d;
const meat = {
  name: 'ionias-olympias butcher', at: AT, seed: 21758, levels: 5, gf: 5.5, fh: 2.8, back: 0, first: 1, sun: true, paint: GREY, slab: [0.3, 0xc3c1bc], flats: { rail: 'bars', iron: 0xdededa, cloth: 0x2f7a62, stripes: false },
  ring: [[22.5, 18.1, 2], [18.2, 17.3, 2], [17.4, 21.3, 0], [9.9, 19.95, 1], [12.1, 6.25, 1], [24.1, 7.9, 0]],
  frames: { W: { wall: 3 }, N: { wall: 4 } },
  storeys: { 3: [[3.6, 'blind'], [13.87, 'flats']], 4: [[3.6, 'flats'], [7.3, 'blind'], [10.9, 'flats'], [12.11, 'blind']] },
  plain: [['W', 0, null, -0.8, 5.5, 0, 0xbdb9b1], ['N', 0, null, -0.8, 5.5, 0, 0x9f9a92]],
  panes: [...[1, 2, 3, 4].flatMap((k) => [['W', 1.3, 2.7, 2.75 + 2.8 * k, 5.4 + 2.8 * k, 0.04, WINDOW, 0, 1, k], ['N', 4.8, 6.2, 2.75 + 2.8 * k, 5.4 + 2.8 * k, 0.04, WINDOW, 0, 1, k]]), ['N', 6.9, 9, 0, 3, 0.05, DOOR], ['N', 0.5, 3.5, 0.2, 3, 0.05, SHOP, SMALL, 2]],
  boxes: [['W', 9.3, 10.6, 4.75, 5.4, 0, 0.45, 0xd6d6d1], ['W', 9.1, 12.4, 3.45, 3.85, 0, 0.06, 0x2a2c2b], ['W', 0, 13.8, -0.8, 0.35, 0, 0.04, 0xc9c5bc], ['N', 3.9, 6.5, 3.1, 3.7, 0, 0.15, 0xd9d8d2]],
  boards: [
    ['W', 0.02, 8.82, 3.38, 4.72, 0.14, 'butcher', 0.3], ['N', 9.4, 12.05, 3.38, 4.72, 0.14, 'market', 0.3], ['W', 0.02, 0.42, 0, 3.36, 0.08, 'post'], ['W', 4.05, 4.65, 0, 3.36, 0.08, 'post'], ['W', 8.38, 8.98, 0, 3.36, 0.08, 'post'], ['N', 11.65, 12.08, 0, 3.36, 0.08, 'post'],
    ['W', 0.5, 4, 0.4, 3.34, 0.06, 'meatShop', 0.35], ['W', 4.7, 8.34, 0.4, 3.34, 0.06, 'sheep', 0.2], ['W', 9.05, 12.5, 0.4, 3.4, 0.06, 'meadow', 0.12], ['N', 9.45, 11.6, 0.3, 3.34, 0.06, 'meatShop', 0.3], ['N', 4, 6.4, 0, 3, 0.06, 'blueRoller'],
  ],
  pictures: { butcher: [690, 105, butcher], market: [212, 107, market], post: [54, 300, redPost], meatShop: [216, 181, meatShop], sheep: [253, 203, sheep], meadow: [239, 208, meadow], blueRoller: [115, 145, slats('#27408a', '#1a2c63')] },
  glows: [['W', 2.3, 1.3, 3, 3, 2.1, 1]],
  street: [['mulberry', 'W', 4.2, 2, 0.8], ['mulberry', 'W', 8.5, 2, 0.8], ['mulberry', 'W', 12.6, 2, 0.8]],
};

const fruit = (g, w, h) => { ground(g, w, h, '#47632f'); const r = dice(19); for (let k = 0; k < w / 5; k++) blob(g, w * r(), h * (0.3 + 0.6 * r()), h * 0.17, h * 0.15, ['#b52a24', '#d98a2b', '#c9b13a', '#7a9c3c', '#8c2c3f'][k % 5]); };
const fruitMarket = (g, w, h) => { fruit(g, w, h), says(g, 'MARKET', w * 0.45, h * 0.5, w * 0.6, 'plain', h * 0.6, '#d8302a', 800); };
const bottles = (g, w, h) => { ground(g, w, h, '#8f2a26'); const r = dice(27); for (let y = 0; y < 5; y++) for (let x = 0; x < 4; x++) (g.fillStyle = ['#a5753a', '#b9ab98', '#5d3a20', '#4b5f45'][Math.floor(r() * 4)]), g.fillRect(w * (0.08 + 0.23 * x), h * (0.05 + 0.19 * y), w * 0.13, h * 0.13); };
const shelves = (n) => (g, w, h) => { ground(g, w, h, '#1f2322'); const r = dice(33 + n); for (let y = 0; y < 7; y++) for (let x = 0; x < w; x += 9) (g.fillStyle = ['#7a3a32', '#b7ab93', '#3e6673', '#a8863d', '#586b48'][Math.floor(r() * 5)]), g.fillRect(x, h * (0.08 + 0.13 * y), 7, h * 0.07); (g.fillStyle = '#c3c8c6'); for (let k = 0; k <= n; k++) g.fillRect(((w - 6) * k) / n, 0, 6, h); g.fillRect(0, 0, w, 5); };
const tiles = (g, w, h) => { ground(g, w, h, '#5b4033'); (g.strokeStyle = '#8a6b52'), (g.lineWidth = 2), g.beginPath(); for (let x = -h; x < w; x += 34) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); };
const chemist = (g, w, h) => { for (let x = 0; x < w; x += 12) (g.fillStyle = x % 24 ? '#1b1c1c' : '#cfd2cf'), g.fillRect(x, 0, 12, h); (g.fillStyle = '#1b1c1c'), g.fillRect(0, h * 0.7, w, h * 0.3), says(g, 'Φαρμακείο', w * 0.4, h * 0.38, w * 0.74, 'plain', h * 0.44, '#f4f6f4', 800), (g.fillStyle = '#1f8a56'), g.fillRect(w * 0.82, h * 0.05, h * 0.2, h * 0.6), g.fillRect(w * 0.82 - h * 0.2, h * 0.25, h * 0.6, h * 0.2); };
const snack = (g, w, h) => { ground(g, w, h, '#c4622b'), says(g, 'PICCO CAFÉ', w * 0.3, h * 0.17, w * 0.46, 'plain', h * 0.07, '#f3e6d6'), ['COFFEE', 'DONUTS', 'SNACKS'].forEach((t, k) => says(g, t, w * 0.82, h * (0.06 + 0.055 * k), w * 0.26, 'plain', h * 0.045, '#f0c95a')); for (const x of [0.1, 0.6]) { (g.fillStyle = '#34302d'), g.fillRect(w * x, h * 0.27, w * 0.32, h * 0.73), (g.fillStyle = '#b9b4a8'); for (let y = h * 0.29; y < h; y += 9) for (let k = 0; k < 9; k++) g.fillRect(w * (x + 0.01 + 0.034 * k), y, w * 0.018, 4); } };
const repairs = (g, w, h) => { ground(g, w, h, '#8d8b86'); (g.fillStyle = '#6a6863'); for (let y = h * 0.2; y < h; y += 7) g.fillRect(0, y, w, 2); (g.fillStyle = '#d2562a'), g.fillRect(0, 0, w, h * 0.19); for (const x of [0, 0.56, 0.93]) (g.fillStyle = '#c23b2a'), g.fillRect(w * x, h * 0.22, w * 0.07, h * 0.7); says(g, 'ΗΛΕΚΤΡΟΛΟΓΙΚΟ ΥΛΙΚΟ - ΗΛΕΚΤΡΟΝΙΚΑ', w / 2, h * 0.055, w * 0.94, 'plain', h * 0.06, '#fbeedd'), says(g, 'ΦΩΤΙΣΜΟΣ - COMPUTERS', w / 2, h * 0.125, w * 0.7, 'plain', h * 0.055, '#fbeedd'); };

const BROWN = 0x6f675e, up = [1, 2, 3, 4];
const green = {
  name: 'ionias-olympias green', at: AT, seed: 2711, levels: 5, gf: 4.9, fh: 2.9, back: 0, first: 1, sun: true, paint: BROWN, slab: [0.3, 0xbdb6a8], flats: { rail: 'ornate', iron: 0xb9bdb8, cloth: 0x2b7560, stripes: false },
  ring: [[26.9, -19.5, 0], [24.1, -2.3, 1], [13.5, -3.6, 1], [17.9, -21.7, 0]],
  frames: { S: { wall: 1 }, W: { wall: 2 } },
  storeys: { 1: [[10.68, 'flats']], 2: [[4.3, 'flats', { tint: 0xd8d2c2 }], [7.1, 'flats'], [9.9, 'blind'], [13.7, 'flats'], [15.3, 'blind'], [18.62, 'flats']] },
  plain: [['S', 0, null, -0.8, 4.9, 0, 0x8a8277], ['W', 0, 4.4, -0.8, 4.9, 0, 0x8d877c], ['W', 4.4, 8.6, -0.8, 4.9, 0, 0xa8623a], ['W', 8.6, 10.5, -0.8, 4.9, 0, 0xc9c5bb], ['W', 10.5, null, -0.8, 4.9, 0, 0x8a8277]],
  panes: [...up.map((k) => ['W', 7.8, 9.2, 2.05 + 2.9 * k, 4.75 + 2.9 * k, 0.04, WINDOW, 0, 1, k]), ...up.map((k) => ['W', 13.85, 15.1, 2.05 + 2.9 * k, 4.75 + 2.9 * k, 0.04, WINDOW, 0, 1, k]), ['W', 9, 10.1, 0.2, 3, 0.05, DOOR], ['W', 0.1, 1.2, 0, 3, 0.05, DOOR]],
  cloths: [['S', 0.1, 10.5, 4.55, 1.8, 0.95, 0xd8c8ac], ['W', 14.6, 18.5, 4.55, 1.6, 0.9, 0xc9c0ae]],
  boards: [
    ['W', 0.6, 4.25, 3.15, 4.4, 0.16, 'chemist', 0.5], ['W', 1.75, 4.25, 0, 3.1, 0.06, 'roller'], ['W', 4.9, 8.55, 0, 4.1, 0.06, 'snack', 0.1], ['W', 10.6, 14, 0, 4, 0.06, 'repairs', 0.1],
    ['W', 14.15, 18.58, 3.3, 4, 0.12, 'fruitMarket', 0.35], ['W', 15.4, 17.6, 0, 3.25, 0.06, 'shelves', 0.4], ['W', 14.2, 15.3, 0, 3.25, 0.06, 'bottles', 0.25], ['W', 17.7, 18.58, 0, 3.25, 0.06, 'bottles', 0.25],
    ['S', 0.02, 5.8, 3.3, 4, 0.12, 'fruit', 0.35], ['S', 0.02, 1.1, 0, 3.25, 0.06, 'bottles', 0.25], ['S', 1.15, 5.3, 0, 3.25, 0.06, 'fridges', 0.45], ['S', 5.5, 7, 0, 3.25, 0.06, 'tiles'], ['S', 7.1, 10.5, 0, 3.25, 0.06, 'fridges', 0.4],
  ],
  pictures: { chemist: [330, 113, chemist], roller: [115, 143, slats('#2e2f30', '#1a1b1c')], snack: [254, 285, snack], repairs: [236, 277, repairs], fruitMarket: [293, 46, fruitMarket], fruit: [354, 43, fruit], bottles: [69, 208, bottles], shelves: [139, 205, shelves(2)], fridges: [256, 200, shelves(4)], tiles: [92, 200, tiles] },
  glows: [['S', 3.5, 1.3, 3, 4, 2.1, 1.1], ['W', 16.5, 1.3, 3, 2.4, 2.1, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_13': { 16231: lifted, 23370: white, 21758: meat, 2711: green } };
