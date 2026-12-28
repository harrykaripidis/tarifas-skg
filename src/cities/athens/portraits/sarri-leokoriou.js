// Σαρρή with Λεωκορίου in Ψυρρή. Measured on Mapillary 158520936644508, 702079274170872, 164507185967214, 1091744624739536, 461604932432654, 535379721330436, 4814522852006656 and 528336685561935 (all April 2022).
// The photos put the walls of the low shop 3 m and those of the record shop about 1 m behind the map's, each time from two cameras: the rings follow the photos.
import { ground, says } from './draw.js';

const AT = [-1170, -304];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const long = (ring, i) => { const a = ring[i], b = ring[(i + 1) % ring.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
const blind = (ring) => Object.fromEntries(ring.map((_, i) => [i, [[+long(ring, i).toFixed(2), 'blind']]]));

const slats = (g, x, y, w, h, col, dark, step = 5) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 2; k < y + h; k += step) g.fillRect(x, k, w, 1.4); };
/** A tag nobody can read: a few hooked strokes side by side. */
const tag = (g, x, y, w, h, col, seed, thick = 2) => {
  const r = dice(seed * 7919 + 3), n = Math.max(2, Math.min(6, Math.round((w / h) * 1.5))), a = w / n; r(), (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = g.lineJoin = 'round'), g.beginPath();
  for (let k = 0; k < n; k++) { const X = () => x + a * (k + 1.15 * r()), Y = () => y + h * r(); g.moveTo(X(), y + h * 0.15 * r()), g.lineTo(X(), y + h * (0.8 + 0.2 * r())), g.quadraticCurveTo(X(), Y(), X(), Y()), g.lineTo(X(), Y()); }
  g.stroke();
};
/** Fat letters that are none: five blown-up shapes that lean into each other. */
const FAT = [
  [[-1, -0.9], [0.2, -1.1], [1, -0.5], [0.3, -0.1], [1, 0.4], [0.7, 1], [-0.9, 0.9], [-0.6, 0]],
  [[-0.9, -1], [-0.2, -0.9], [-0.1, 0.4], [1, 0.3], [0.9, 1], [-0.9, 1], [-1.1, 0.2]],
  [[-1, -0.6], [0, -1.1], [1, -0.8], [0.8, -0.3], [-0.1, -0.3], [1, 0.3], [0.6, 1], [-1, 0.9], [-0.8, 0.4], [0.1, 0.4], [-0.9, 0.1]],
  [[-1, -1], [-0.3, -0.9], [0, -0.3], [0.4, -1], [1, -0.9], [0.9, 1], [0.3, 0.9], [0, 0.4], [-0.4, 1], [-1, 0.9]],
  [[-0.2, -1.1], [0.8, -0.9], [1, 0], [0.7, 0.9], [-0.3, 1.1], [-1, 0.5], [-0.9, -0.6]],
];
const fat = (g, x, y, w, h, col, edge, k = 0) => {
  const f = FAT[(k * 3 + Math.round(x / 7)) % 5], a = w * 0.5, b = h * 0.5, at = (i) => [f[i % f.length][0] * a, f[i % f.length][1] * b], half = (i) => [(at(i)[0] + at(i + 1)[0]) / 2, (at(i)[1] + at(i + 1)[1]) / 2];
  g.save(), g.translate(x + a, y + b), g.rotate(((k % 3) - 1) * 0.12), g.scale(k % 2 ? -1 : 1, k % 3 ? -1 : 1), (g.fillStyle = col), (g.strokeStyle = edge), (g.lineWidth = Math.max(2, h * 0.05)), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(...half(0));
  for (let i = 1; i <= f.length; i++) g.quadraticCurveTo(...at(i), ...half(i)); g.closePath(), g.fill(), g.stroke();
  if (f.length < 9) g.beginPath(), g.ellipse(0, b * 0.15, a * 0.16, b * 0.22, 0.4, 0, 7), (g.fillStyle = edge), g.fill(); g.restore();
};
const posters = (g, x, y, w, h, seed) => { const r = dice(seed + 11); for (let k = 0; k < 9; k++) (g.fillStyle = ['#d9d2c4', '#8c2f4d', '#c9bb52', '#b9b9b6', '#2e2c2f', '#a63b36'][k % 6]), g.fillRect(x + (w - 13) * r(), y + (h - 18) * r(), 10, 14); };

/** The side on Λεωκορίου: panes in blue frames between piers with one fat letter each. */
function low(g, w, h) {
  const m = w / 12.6; ground(g, w, h, '#a9a49b');
  for (const [a, z, shut] of [[0.05, 1.3], [3, 4.2, 1], [5.2, 6.5], [7.7, 9], [10.1, 11.4]]) {
    const x = a * m, b = (z - a) * m; if (shut) { slats(g, x, 0, b, h, '#5d5f62', '#3d3f42'), tag(g, x + 6, h * 0.35, b - 12, h * 0.4, '#24262a', 5); continue; }
    (g.fillStyle = '#1f5f8c'), g.fillRect(x, 0, b, h), (g.fillStyle = '#22282c'), g.fillRect(x + 5, 4, b - 9, h - 9), (g.fillStyle = 'rgba(150,175,185,.25)'), g.fillRect(x + 8, 8, b * 0.3, h * 0.35);
    posters(g, x + 6, h * 0.36, b - 12, h * 0.36, a * 10), tag(g, x + 8, h * 0.24, b - 16, h * 0.08, '#e4e4df', a * 10 + 1, 2), (g.fillStyle = '#35588c'), g.fillRect(x + 5, h * 0.8, b - 9, h * 0.17), tag(g, x + 8, h * 0.83, b - 16, h * 0.1, '#5cc3a5', a * 10 + 2);
  }
  for (const [k, [u, a]] of [[1.45, 1.4], [4.25, 0.9], [6.6, 1.05], [9.05, 1]].entries()) fat(g, u * m, h * 0.42, a * m, h * 0.4, '#c08355', '#17130f', k + 1), tag(g, u * m, h * 0.24, a * m, h * 0.11, '#221f22', k + 20, 2);
  (g.fillStyle = '#27405f'), g.fillRect(11.42 * m, h * 0.72, w, h * 0.28); for (const [u, y, c] of [[11.75, 0.8, '#d8d8d2'], [12.25, 0.8, '#d9c22f'], [11.75, 0.92, '#c96a3c'], [12.25, 0.92, '#d8d8d2']]) (g.fillStyle = c), g.beginPath(), g.arc(u * m, h * y, 8, 0, 7), g.fill(), (g.fillStyle = '#15171b'), g.beginPath(), g.arc(u * m, h * y, 4, 0, 7), g.fill();
  (g.fillStyle = '#1b1a1d'), g.beginPath(), g.ellipse(11.85 * m, h * 0.55, 10, 19, 0, 0, 7), g.fill(), (g.fillStyle = '#ded8cf'), g.beginPath(), g.ellipse(11.87 * m, h * 0.53, 5, 8, 0, 0, 7), g.fill(), tag(g, 11.5 * m, h * 0.25, m, h * 0.14, '#3a3638', 31, 2);
}
/** The gable side on Σαρρή. */
function gable(g, w, h) {
  const m = w / 10.2; ground(g, w, h, '#e3e0d8'); (g.fillStyle = '#1f5f8c'), g.fillRect(0.45 * m, 0, 5.5 * m, h), (g.fillStyle = '#39434a'), g.fillRect(0.55 * m, 4, 5.3 * m, h);
  for (let k = 1; k < 4; k++) (g.fillStyle = '#1f5f8c'), g.fillRect((0.5 + 1.36 * k) * m, 0, 5, h);
  (g.fillStyle = '#2b79a8'), g.beginPath(), g.ellipse(3.1 * m, h * 0.24, 2.4 * m, h * 0.17, 0, 0, 7), g.fill();
  for (let k = 0; k < 6; k++) fat(g, (0.8 + 0.76 * k) * m, h * (0.1 + 0.03 * (k % 2)), 0.85 * m, h * 0.27, k % 2 ? '#b4cf35' : '#7fb93c', '#1c2f45', k);
  (g.fillStyle = '#e6e3dc'), g.beginPath(), g.ellipse(1.8 * m, h * 0.47, 0.36 * m, h * 0.12, 0, 0, 7), g.fill(), tag(g, 1.55 * m, h * 0.4, 0.5 * m, h * 0.14, '#17171a', 3);
  posters(g, 2.7 * m, h * 0.46, 2.8 * m, h * 0.3, 7), posters(g, 3.6 * m, h * 0.46, 2 * m, h * 0.3, 71), tag(g, 0.6 * m, h * 0.5, 0.9 * m, h * 0.12, '#38a890', 8);
  (g.fillStyle = '#d9d7d0'), g.fillRect(1.4 * m, h * 0.62, 0.9 * m, h * 0.38), tag(g, 1.45 * m, h * 0.66, 0.8 * m, h * 0.3, '#2a2a2c', 9);
  slats(g, 6.9 * m, 0, 1.15 * m, h, '#6d7074', '#4b4e52'), (g.fillStyle = '#1f5f8c'), g.fillRect(8.95 * m, 0, 1.05 * m, h), (g.fillStyle = '#23292d'), g.fillRect(9.03 * m, 4, 0.9 * m, h);
  (g.fillStyle = 'rgba(196,92,116,.8)'), g.beginPath(), g.ellipse(7.6 * m, h * 0.62, 2.3 * m, h * 0.1, 0, 0, 7), g.fill(); for (let k = 0; k < 4; k++) fat(g, (5.7 + k) * m, h * 0.68, m, h * 0.28, '#b9db37', '#6f9a2a', k + 2);
  tag(g, 8.1 * m, h * 0.18, 0.8 * m, h * 0.1, '#222', 12), tag(g, 8.1 * m, h * 0.33, 0.8 * m, h * 0.1, '#222', 13), tag(g, 9.1 * m, h * 0.45, 0.8 * m, h * 0.08, '#e8e8e4', 14), tag(g, 0.05 * m, h * 0.3, 0.4 * m, h * 0.3, '#333', 15);
}
/** The welder's: open, dark, with his sign on the left and one that has gone blind. */
function welder(g, w, h) {
  ground(g, w, h, '#16110f'); const m = w / 3.4; (g.fillStyle = '#2b2422'), g.fillRect(0.25 * m, h * 0.28, 1.1 * m, h * 0.6), g.fillRect(1.9 * m, h * 0.3, 0.7 * m, h * 0.55), (g.strokeStyle = '#8a8683'), (g.lineWidth = 3), g.beginPath(), g.moveTo(0.9 * m, h * 0.72), g.lineTo(1.15 * m, h * 0.38), g.stroke();
  (g.fillStyle = '#4c4a4b'), g.fillRect(2.5 * m, h * 0.45, 0.5 * m, h * 0.5); (g.fillStyle = '#5b6b2c'), g.fillRect(1.5 * m, h * 0.03, 1.6 * m, h * 0.1), tag(g, 1.6 * m, h * 0.05, 1.3 * m, h * 0.05, '#39431d', 4, 2);
  (g.fillStyle = '#e8ead9'), g.fillRect(0, 0, 1.45 * m, h * 0.17), (g.fillStyle = '#93b03a'), g.fillRect(3, 3, 1.45 * m - 6, h * 0.17 - 6), says(g, 'ΣΥΓΚΟΛΛΗΣΕΙΣ', 0.72 * m, h * 0.055, 1.35 * m, 'plain', h * 0.056, '#f4f5ea'), says(g, 'ΜΕΤΑΛΛΩΝ', 0.72 * m, h * 0.118, 1.2 * m, 'plain', h * 0.056, '#f4f5ea');
}
function brick(g, w, h) { ground(g, w, h, '#9a6c60'); (g.fillStyle = '#75483f'); for (let y = 0; y < h; y += 5) g.fillRect(0, y, w, 1); (g.fillStyle = '#a39a92'); for (const y of [0, 0.36, 0.7]) g.fillRect(0, h * y, w, 7); for (const x of [0, 0.3, 0.62, 0.97]) g.fillRect(w * x, 0, 8, h); (g.fillStyle = '#2b2221'), g.fillRect(w * 0.76, h * 0.12, w * 0.17, h * 0.2), g.fillRect(w * 0.76, h * 0.45, w * 0.17, h * 0.2), g.fillRect(w * 0.42, h * 0.5, 18, 16); }
function tiles(g, w, h) { ground(g, w, h, '#a4604a'); for (let x = 0; x < w; x += 8) (g.fillStyle = '#71392c'), g.fillRect(x, 0, 2.5, h), (g.fillStyle = '#bd7b62'), g.fillRect(x + 4, 0, 2, h); (g.fillStyle = 'rgba(60,30,24,.45)'); for (let y = 0; y < h; y += 14) g.fillRect(0, y, w, 2); }

const LOW = [[14.5, -7.7, 0], [22.5, 2.3, 2], [24.4, 5, 2], [14.6, 14.6, 1], [5.2, 0.8, 1]];
const WHITE = 0xe9e6de, TILE = 0x8f4f3c, ORANGE = 0xd9813a, RED = 0x9c3b34, BRICK = 0x9a6c60, CEMENT = 0xa39a92;
// The game sets a parapet of 0.9 m on every flat roof: gf is lower by that much, so that the roof of tiles begins where the parapet ends.
const shop = {
  name: 'sarri-leokoriou low', at: AT, seed: 9084, levels: 1, gf: 4.2, fh: 3, back: 0, first: 1, paint: 0xcfcac0, slab: [0.15, 0xb0a99d],
  ring: LOW, frames: { G: { wall: 3 }, L: { wall: 4 }, B: { wall: 3, from: [14.4, -14], to: [14.4, 0] } },
  panes: [],
  storeys: {},
  plain: [['L', 0, null, -0.8, 4.2, 0, 0xc4bfb5], ['G', 0, 10.2, -0.8, 4.2, 0, WHITE], ['G', 10.2, 14.4, -0.8, 4.2, 0, RED], ['G', 14.4, null, -0.8, 4.2, 0, 0x3a302d]],
  boxes: [
    ['L', 0, 12.66, 3.9, 4.35, 0, 0.07, ORANGE], ['G', -0.07, 10.2, 3.9, 4.35, 0, 0.07, ORANGE], ['L', 0, 12.7, 4.35, 5.1, -0.3, 0.03, 0xc4bfb5], ['L', 0, 12.75, 4.98, 5.12, 0, 0.3, 0xb9b4aa], ['G', 0, 10.2, 4.35, 5.1, -0.3, 0.02, WHITE], ['G', 10.2, 14.4, 4.15, 5.1, -0.3, 0.02, RED], ['G', 14.4, 16.7, 4.15, 5.1, -0.3, 0.02, 0x3a302d],
    ...Array.from({ length: 20 }, (_, k) => [['G', 0.255 * k, 10.2 - 0.255 * k, 5.1 + 0.055 * k, 5.155 + 0.055 * k, -0.25, 0.02, WHITE], ['G', 0.255 * k - 0.15, 10.35 - 0.255 * k, 5.18 + 0.055 * k, 5.25 + 0.055 * k, -0.6, -0.26, TILE]]).flat(),
    ['G', 10.2, 14.4, 5.1, 5.6, -9, 0.02, RED], ...Array.from({ length: 6 }, (_, k) => ['G', 10.2 + 0.35 * k, 14.4 - 0.35 * k, 5.6 + 0.13 * k, 5.73 + 0.13 * k, -9, 0.02, RED]),
    ['G', 10.2, 10.42, -0.8, 5.5, 0, 0.12, 0xb9b1a4], ['G', 10.7, 14.1, 4, 4.5, 0, 0.05, 0x241c1a], ['G', 10.5, 14.4, 3.5, 3.62, 0, 0.5, 0x4b2a26],
    ['G', 14.4, 16.7, 5.1, 11.2, -14, -1.6, BRICK], ...[5.1, 8].map((y) => ['G', 14.4, 16.7, y, y + 0.25, -1.6, 0.02, CEMENT]), ['G', 14.4, 14.7, 5.35, 11.2, -0.3, 0, CEMENT], ['G', 16.4, 16.7, 5.35, 11.2, -0.3, 0, CEMENT],
    ['G', 14.6, 16.6, 2.5, 2.7, 0, 0.6, 0x8c8a55], ['G', 14.6, 16.6, 0, 2.2, 0, 0.04, 0x4a4b50],
    // the bins of the street, which stand before these windows on both photos
    ...[7.4, 9.1].flatMap((u) => [['L', u, u + 1.4, 0.2, 1.15, 1.6, 2.6, 0x2c4a3a], ['L', u - 0.04, u + 1.44, 1.15, 1.27, 1.56, 2.64, 0x223b2f]]),
  ],
  boards: [['L', 0, 12.58, 0, 3.9, 0.04, 'low'], ['G', 0.02, 10.18, 0, 3.9, 0.04, 'gable'], ['G', 10.7, 14.1, 0, 3.45, 0.05, 'welder'], ['B', 0, 12.4, 5.1, 11.2, 0.03, 'brick'], ['L', -0.1, 12.85, 5.1, 6.24, 0.36, 'tiles', 0, 5.4]],
  pictures: { low: [690, 214, low], gable: [640, 245, gable], welder: [300, 304, welder], brick: [360, 176, brick], tiles: [512, 110, tiles] },
};

const grille = (g, x, y, w, h, bars) => { (g.fillStyle = '#24211f'), g.fillRect(x, y, w, h), (g.fillStyle = '#77716a'); for (let k = 1; k < bars; k++) g.fillRect(x, y + (h * k) / bars, w, 2); for (let k = 0; k <= 3; k++) g.fillRect(x + ((w - 2) * k) / 3, y, 2, h); };
function shutters(g, w, h) {
  const m = w / 14.43, Y = (y) => h - y * (h / 4); ground(g, w, h, '#b9ae97'); (g.fillStyle = '#cdb47c'), g.fillRect(5.6 * m, 0, 4 * m, h), (g.fillStyle = '#bd7257'), g.fillRect(9.6 * m, 0, w, h);
  grille(g, 0.15 * m, Y(3), 0.55 * m, 3 * (h / 4), 9), tag(g, 0.75 * m, Y(2.7), 0.45 * m, 70, '#2a2725', 2);
  (g.fillStyle = '#26262b'), g.fillRect(1.3 * m, Y(3.15), 4 * m, h); (g.fillStyle = '#51402c'), g.beginPath(), g.ellipse(3 * m, Y(2), 20, 40, 0.2, 0, 7), g.fill(), fat(g, 1.8 * m, Y(2.9), 0.9 * m, 52, '#4d8a83', '#1b2230', 1), fat(g, 1.9 * m, Y(1.6), 1 * m, 56, '#3b5f86', '#1b2230', 2);
  grille(g, 3.45 * m, Y(2.3), 1.85 * m, 2.1 * (h / 4), 8), tag(g, 3.55 * m, Y(2.95), 1.6 * m, 22, '#b9b7b2', 6, 3);
  (g.fillStyle = '#8f938f'), g.fillRect(5.05 * m, Y(1.35), 0.75 * m, h);
  for (const [a, z, s] of [[5.95, 9.45, 1], [10, 13.75, 4]]) { slats(g, a * m, Y(3.1), (z - a) * m, h, '#8a8986', '#676663', 4); for (let k = 0; k < 4; k++) fat(g, (a + 0.35 + 0.72 * k) * m, Y(1.95) + (k % 2) * 5, 0.8 * m, 62, '#94938f', '#1c1b1c', k + s); tag(g, (a + 0.3) * m, Y(2.75), 2.6 * m, 17, '#2b2a2b', s + 40); }
  (g.fillStyle = 'rgba(70,55,35,.35)'), g.fillRect(5.6 * m, Y(3.45), 8.8 * m, 5); tag(g, 0.4 * m, Y(3.65), 1.5 * m, 18, '#1f1e1e', 21), tag(g, 2.7 * m, Y(3.75), 1.3 * m, 22, '#3c5f8d', 22), tag(g, 5.9 * m, Y(3.75), 1 * m, 14, '#b23a34', 23), tag(g, 4.4 * m, Y(3.7), 0.9 * m, 14, '#26251f', 24);
}
function sarri(g, w, h) {
  const m = w / 6.67, Y = (y) => h - y * (h / 4); ground(g, w, h, '#aaa599'); grille(g, 2.55 * m, Y(2.9), 0.85 * m, 1.8 * (h / 4), 12); (g.fillStyle = '#8b867b'), g.fillRect(0, Y(0.7), w, h);
  (g.fillStyle = '#28262a'), g.fillRect(3.95 * m, Y(3.3), 1.85 * m, h), tag(g, 4.1 * m, Y(3.1), 1.4 * m, 20, '#8d8c89', 3), grille(g, 3.95 * m, Y(2.6), 1.85 * m, 2.5 * (h / 4), 10), tag(g, 3.5 * m, Y(2.2), 0.4 * m, 55, '#4f9fae', 5), tag(g, 5.9 * m, Y(2.4), 0.6 * m, 40, '#4a4745', 7), (g.fillStyle = '#56524d'), g.fillRect(5.6 * m, Y(3.85), 0.4 * m, 16);
}
function leaves(g, w, h) { ground(g, w, h, '#4b4a4a'); for (const x of [0.04, 0.52]) slats(g, w * x, 3, w * 0.44, h - 6, '#cfcfca', '#8f8f8b', 4); }
const swirl = (g, w, h) => { ground(g, w, h, '#a9a7a3'); tag(g, 8, 8, w - 16, h - 14, '#f0efec', 5, 8), tag(g, 8, 8, w - 16, h - 14, '#5e7f77', 5, 3); };

const ROUND = [[-21.4, -2.6, 2], [-23.1, -4.2, 2], [-19.2, -11.1, 1], [-7, -3.3, 1], [-6.6, -1.6, 1], [-6.9, 0.1, 1], [-11.9, 4.4, 0]];
const GREY = 0xa9a7a3, SLAB = 0xbab5ab, IRON = 0x3a3b42, IN = -2.05, TURN = -107;
// rails are straight: five of them make the bend, as frames on the circle that touches both walls
const bend = (r, a) => [r * Math.sin((a * Math.PI) / 180), IN + r * Math.cos((a * Math.PI) / 180)];
const bends = Object.fromEntries([0, 1, 2, 3, 4].flatMap((k) => [['O' + k, 3.18], ['T' + k, 2.1]].map(([n, r]) => [n, { wall: 2, from: bend(r, TURN + (k * -TURN) / 5), to: bend(r, TURN + ((k + 1) * -TURN) / 5) }])));
const round = {
  name: 'sarri-leokoriou round', at: AT, seed: 6615, levels: 2, gf: 4.1, fh: 3.8, back: 0, first: 1, paint: GREY, slab: [0.2, 0x9d9a94],
  ring: ROUND, frames: { C: { wall: 1 }, N: { wall: 2 }, X: { wall: 3 }, Y: { wall: 4 }, E: { wall: 5 }, ...bends },
  panes: [],
  storeys: blind(ROUND),
  plain: [['C', 0, null, -0.8, 7.9, 0, 0xcfc9b4], ['N', 0, null, -0.8, 4.1, 0, 0xb9ae97], ['X', 0, null, -0.8, 4.1, 0, 0xaaa599], ['Y', 0, null, -0.8, 4.1, 0, 0xaaa599], ['E', 0, null, -0.8, 4.1, 0, 0xaaa599]],
  rounds: [
    ['N', 0, IN, 2.05, -0.8, 7.9, 0xaca89f, TURN, 0, null], ['N', 0, IN, 3.25, 3.98, 4.22, SLAB, TURN, 0], ['N', 0, IN, 2.2, 7.9, 8.06, SLAB, TURN, 0],
    ['N', 0, IN, 2.08, 0.5, 2.95, 0x26221f, -84, -25], ...[0.9, 1.3, 1.7, 2.1, 2.5].map((y) => ['N', 0, IN, 2.11, y, y + 0.05, 0x7d766d, -84, -25]),
  ],
  boxes: [
    ['N', 0, 5.5, 3.98, 4.22, 0, 1.2, SLAB], ['E', 1.4, 6.72, 3.98, 4.22, 0, 1.2, SLAB], ['N', 11, 13.3, 4.05, 4.2, 0, 0.8, SLAB],
    ['N', 0, 14.43, 7.9, 8.06, -0.2, 0.15, SLAB], ['E', 0, 6.7, 7.9, 8.06, -0.2, 0.15, SLAB], ['N', 5.55, 14.43, 3.72, 3.84, 0, 0.12, 0x9b7a55], ['N', 6.9, 7, 4.3, 7.9, 0, 0.06, 0x8d8b88], ['N', 3.2, 4.15, 4.25, 6.75, 0, 0.03, 0x17171a],
  ],
  rails: [
    ['N', 0, 5.45, 4.22, 0.85, 1.13, 'bars', IRON], ['N', 5.5, 14.4, 8.06, 0.75, 0.05, 'bars', IRON], ['N', 0, 5.5, 8.06, 0.75, 0.05, 'bars', IRON], ['N', 11.05, 13.25, 4.2, 0.9, 0.75, 'bars', IRON], ['E', 1.45, 6.7, 4.22, 0.85, 1.13, 'bars', IRON], ['E', 1.4, 6.7, 8.06, 0.75, 0.05, 'bars', IRON],
    ...[0, 1, 2, 3, 4].flatMap((k) => [['O' + k, 0, 1.18, 4.22, 0.85, 0, 'bars', IRON], ['T' + k, 0, 0.78, 8.06, 0.75, 0, 'bars', IRON]]),
  ],
  boards: [['N', 0.02, 14.4, 0, 4, 0.04, 'shutters'], ['E', 0.02, 6.6, 0, 4, 0.04, 'sarri'], ['N', 7.2, 8.2, 4.9, 6.8, 0.04, 'leaves'], ['N', 11.9, 12.9, 4.25, 6.8, 0.04, 'leaves'], ['E', 3.3, 4.5, 4.25, 6.8, 0.04, 'leaves'], ['N', 0.3, 2.9, 5, 6.7, 0.04, 'swirl'], ['E', 4.9, 6.6, 5, 6.5, 0.04, 'swirl']],
  pictures: { shutters: [690, 191, shutters], sarri: [330, 198, sarri], leaves: [60, 110, leaves], swirl: [140, 90, swirl] },
};

const box = (g, x, y, a, b) => { (g.fillStyle = '#17181c'), g.fillRect(x, y, a, b); for (const [k, r] of [[0.2, 0.2], [0.5, 0.3], [0.8, 0.3]]) (g.fillStyle = '#6f93b0'), g.beginPath(), g.arc(x + a / 2, y + b * k, a * r + 2, 0, 7), g.fill(), (g.fillStyle = '#1c2230'), g.beginPath(), g.arc(x + a / 2, y + b * k, a * r - 2, 0, 7), g.fill(); };
/** The front of the record shop on the crossing: two shutters under short awnings that carry the name, painted over from edge to edge. */
function records(g, w, h) {
  const m = w / 5.3, s = h / 3.7, Y = (y) => h - y * s; ground(g, w, h, '#d6bd85'); const x0 = 0.1 * m, x1 = 2.75 * m;
  (g.fillStyle = '#d98a35'), g.fillRect(x0, Y(2.9), 2.6 * m, 2.6 * s), (g.fillStyle = '#e8c84a'), g.beginPath(), g.moveTo(x0, Y(1.7)), g.lineTo(x0 + 1.3 * m, Y(2.7)), g.lineTo(x0 + 0.4 * m, Y(2.9)), g.lineTo(x0, Y(2.8)), g.fill();
  for (let k = 0; k < 4; k++) fat(g, x0 + (0.5 + 0.5 * k) * m, Y(2.85), 0.6 * m, 0.75 * s, '#274a63', '#152636', k); for (let k = 0; k < 5; k++) fat(g, x0 + 0.5 * k * m, Y(2 - 0.08 * (k % 2)), 0.66 * m, 1.55 * s, ['#62b5a4', '#7cc4b0', '#4d9fa0'][k % 3], '#24485a', k + 1);
  for (let k = 0; k < 6; k++) (g.strokeStyle = '#b8dccf'), (g.lineWidth = 2), g.beginPath(), g.arc(x0 + (0.3 + 0.42 * k) * m, Y(1.2 + 0.25 * (k % 2)), 13, k, k + 4), g.stroke();
  slats(g, x1 + 0.35 * m, Y(2.95), 1.85 * m, 2.7 * s, '#7f8f94', '#66757c', 4); for (let k = 0; k < 4; k++) fat(g, x1 + (0.38 + 0.44 * k) * m, Y(2.8), 0.5 * m, 0.7 * s, '#9aa5a6', '#38434c', k + 1), fat(g, x1 + (0.38 + 0.44 * k) * m, Y(1.75 - 0.06 * (k % 2)), 0.52 * m, 1 * s, k % 2 ? '#5a67b4' : '#7580c4', '#d6c43c', k + 2);
  box(g, x1 - 0.02 * m, Y(2.05), 0.33 * m, 1.75 * s), box(g, x1 + 2.22 * m, Y(2.05), 0.3 * m, 1.75 * s); (g.fillStyle = '#2f9e80'), g.fillRect(x1 + 2.2 * m, Y(2.95), 0.33 * m, 0.85 * s);
  for (const [x, a, t] of [[0.35, 2.3, 'IMANTAS'], [2.95, 2.2, 'RECORDS']]) (g.fillStyle = '#dcd3bd'), g.fillRect(x * m, Y(3.4), a * m, 0.42 * s), (g.fillStyle = '#a99c80'), g.fillRect(x * m, Y(3), a * m, 3), says(g, t, (x + a / 2) * m, Y(3.19), a * m * 0.9, 'plain', 0.36 * s, '#2a2417', 900), (g.strokeStyle = '#2a2417'), (g.lineWidth = 6), (g.lineJoin = 'round'), g.strokeText(t, (x + a / 2) * m, Y(3.19), a * m * 0.9), says(g, t, (x + a / 2) * m, Y(3.19), a * m * 0.9, 'plain', 0.36 * s, '#c9a63c', 900);
}
/** Σαρρή side: green shutters under dark letters, the woman with the violet hair, and the door of number 46. */
function hair(g, w, h) {
  const m = w / 9.27, s = h / 3.5, Y = (y) => h - y * s; ground(g, w, h, '#c4ab76');
  slats(g, 0.15 * m, Y(2.8), 1.05 * m, 2.7 * s, '#2f8a72', '#1f6555', 5), tag(g, 0.25 * m, Y(2.4), 0.8 * m, 1.9 * s, '#9ed8b8', 2, 4);
  slats(g, 1.35 * m, Y(2.95), 5.2 * m, 2.8 * s, '#24483f', '#1a3430', 5); (g.strokeStyle = '#c98a35'), (g.lineWidth = 5), g.beginPath(), g.arc(1.8 * m, Y(1.25), 11, 0, 5), g.moveTo(1.8 * m, Y(0.7)), g.lineTo(1.85 * m, Y(2.1)), g.arc(1.8 * m, Y(2), 7, 0, 3), g.stroke();
  for (const [n, u, y, a, b, c] of [[5, 2.2, 2.75, 0.42, 0.55, '#1d5f51'], [4, 2.25, 2.05, 0.5, 0.65, '#a34f77'], [3, 2.3, 1.4, 0.48, 0.55, '#8f4a4d'], [4, 2.2, 0.85, 0.52, 0.65, '#2f8168'], [3, 4.4, 2.8, 0.62, 0.8, '#2d8f78'], [3, 4.4, 1.85, 0.62, 1, '#2f4e9c'], [3, 4.5, 0.8, 0.6, 0.6, '#1f6f74']]) for (let k = 0; k < n; k++) fat(g, (u + a * k) * m, Y(y), a * 1.1 * m, b * s, c, '#131c2b', k + n);
  (g.fillStyle = '#4b1c33'), g.beginPath(), g.ellipse(6.75 * m, Y(1.3), 0.55 * m, 1.3 * s, 0, 0, 7), g.fill(), (g.fillStyle = '#4c3a86'), g.beginPath(), g.ellipse(7.15 * m, Y(2.1), 0.72 * m, 1.25 * s, 0.1, 0, 7), g.fill();
  (g.fillStyle = '#3f9f9c'), g.beginPath(), g.moveTo(7.05 * m, Y(2.8)), g.quadraticCurveTo(7.9 * m, Y(2.9), 7.85 * m, Y(1.7)), g.quadraticCurveTo(7.85 * m, Y(0.9), 7.5 * m, Y(0.8)), g.lineTo(7.4 * m, Y(0.3)), g.lineTo(6.5 * m, Y(0.2)), g.quadraticCurveTo(7.1 * m, Y(0.9), 7 * m, Y(1.5)), g.closePath(), g.fill();
  (g.fillStyle = '#5d479c'), g.beginPath(), g.moveTo(6.6 * m, Y(3)), g.quadraticCurveTo(7.6 * m, Y(3.5), 7.8 * m, Y(2.6)), g.quadraticCurveTo(7.2 * m, Y(2.7), 7.1 * m, Y(1.8)), g.quadraticCurveTo(7 * m, Y(1), 6.65 * m, Y(0.8)), g.quadraticCurveTo(6.4 * m, Y(2), 6.6 * m, Y(3)), g.fill();
  (g.fillStyle = '#162c38'); for (const u of [7.32, 7.7]) g.fillRect((u - 0.11) * m, Y(1.98), 0.2 * m, 5), g.fillRect((u - 0.13) * m, Y(2.12), 0.24 * m, 2); g.fillRect(7.57 * m, Y(1.55), 0.08 * m, 3), (g.fillStyle = '#256d78'), g.fillRect(7.44 * m, Y(1.22), 0.26 * m, 6);
  (g.fillStyle = '#4a4d4e'), g.fillRect(7.95 * m, Y(3.1), 1.15 * m, h); (g.fillStyle = '#26292a'), g.fillRect(8.02 * m, Y(1.95), 1 * m, h); (g.fillStyle = '#6a6e6f'); for (let k = 0; k < 7; k++) g.fillRect((8.05 + 0.15 * k) * m, Y(1.9), 2, 1.7 * s);
  says(g, 'ΣΑΡΡΗ 46', 8.52 * m, Y(2.75), m, 'plain', 0.24 * s, '#c0504a'), (g.fillStyle = '#deddd6'), g.fillRect(7.97 * m, Y(2.48), 1.1 * m, 0.45 * s), says(g, 'imantas', 8.52 * m, Y(2.26), m, 'plain', 0.3 * s, '#1d1c1c');
}
/** The side with the old furniture. */
function chairs(g, w, h) {
  const m = w / 9.5, s = h / 3.6, Y = (y) => h - y * s; ground(g, w, h, '#dcc78f'); (g.fillStyle = '#cdb67c'), g.fillRect(0, Y(3.6), 1.1 * m, 0.9 * s), (g.fillStyle = '#6d6658'), g.fillRect(0.1 * m, Y(2.4), 0.9 * m, h), (g.strokeStyle = '#c9c8c4'), (g.lineWidth = 2), g.beginPath(); for (let k = 0; k < 7; k++) g.moveTo((0.14 + 0.13 * k) * m, h), g.lineTo((0.14 + 0.13 * k) * m, Y(1.6 + 0.25 * Math.sin((k / 6) * Math.PI))); g.stroke();
  (g.fillStyle = '#6f8fb0'), g.fillRect(1.3 * m, Y(2.9), 0.32 * m, 0.22 * s); for (let k = 0; k < 4; k++) tag(g, 1.15 * m, Y(2.2 - 0.38 * k), 0.55 * m, 0.25 * s, ['#3f5a9c', '#3a3a3c', '#b0653a', '#6a4a86'][k], k + 3);
  (g.fillStyle = '#1b1512'), g.fillRect(1.8 * m, Y(3.1), 2.5 * m, h), slats(g, 1.85 * m, Y(3.05), 2.4 * m, 0.85 * s, '#8fa29a', '#6d7f78', 4); for (let k = 0; k < 3; k++) fat(g, (2 + 0.62 * k) * m, Y(2.95), 0.65 * m, 0.65 * s, '#c9c4c2', '#c0392f', k);
  (g.fillStyle = '#d8d4c8'), g.fillRect(2.6 * m, Y(2.15), 5, h), g.fillRect(3.35 * m, Y(2.15), 5, h), (g.fillStyle = '#47291d'), g.fillRect(3.55 * m, Y(2.1), 0.7 * m, h), (g.fillStyle = '#7b4a2c'), g.fillRect(1.9 * m, Y(0.9), 0.6 * m, 0.5 * s);
  tag(g, 4.6 * m, Y(2.4), 0.6 * m, 0.4 * s, '#333', 9), tag(g, 5.8 * m, Y(3.5), 1 * m, 0.25 * s, '#2a2725', 10);
  (g.fillStyle = '#5d5750'), g.fillRect(5.65 * m, Y(2.9), 1.25 * m, 2.4 * s), (g.strokeStyle = '#b5aea0'), (g.lineWidth = 1.2), g.save(), g.beginPath(), g.rect(5.65 * m, Y(2.9), 1.25 * m, 2.4 * s), g.clip(), g.beginPath(); for (let k = -20; k < 20; k++) g.moveTo((5.65 + 0.15 * k) * m, Y(2.9)), g.lineTo((5.65 + 0.15 * k) * m + 2.4 * s, Y(0.5)), g.moveTo((5.65 + 0.15 * k) * m + 2.4 * s, Y(2.9)), g.lineTo((5.65 + 0.15 * k) * m, Y(0.5)); g.stroke(), g.restore();
  slats(g, 7 * m, Y(2.75), 1.75 * m, h, '#c3b3ac', '#a4948f', 4), (g.fillStyle = '#8b6f78'), g.beginPath(), g.ellipse(7.85 * m, Y(1.7), 0.75 * m, 1 * s, 0, 0, 7), g.fill(), (g.fillStyle = '#e6ddd6'), g.beginPath(), g.ellipse(7.5 * m, Y(1.65), 0.4 * m, 0.72 * s, 0, 0, 7), g.fill();
  (g.fillStyle = '#2b2430'), g.fillRect(7.22 * m, Y(1.85), 0.2 * m, 5), g.fillRect(7.58 * m, Y(1.85), 0.2 * m, 5), (g.fillStyle = '#a34a4a'), g.fillRect(7.36 * m, Y(1.28), 0.24 * m, 5); for (let k = 0; k < 4; k++) fat(g, (8.3 + 0.24 * k) * m, Y(1.9 - 0.4 * (k % 3)), 0.5 * m, 0.75 * s, k % 2 ? '#5fb8a6' : '#d98a5b', '#3b6f86', k);
}
function rubble(g, w, h) { ground(g, w, h, '#a08a6c'); const r = dice(9); for (let k = 0; k < 420; k++) (g.fillStyle = ['#8b765a', '#b59d7c', '#7a6750', '#ab9274'][k % 4]), g.beginPath(), g.ellipse(w * r(), h * r(), 5 + 6 * r(), 3 + 3 * r(), 0, 0, 7), g.fill(); for (let k = 0; k < 5; k++) fat(g, (0.03 + 0.075 * k) * w, h * 0.08, w * 0.085, h * 0.36, '#3a86a0', '#232a3a', k), fat(g, (0.43 + 0.065 * k) * w, h * 0.22, w * 0.075, h * 0.3, '#8fa58a', '#33463e', k + 1), fat(g, (0.1 + 0.17 * k) * w, h * 0.68, w * 0.16, h * 0.3, k % 2 ? '#b04a4a' : '#d0ccc4', '#2b2226', k); }
const roll = (g, w, h) => slats(g, 0, 0, w, h, '#93948f', '#73746f', 5);

const RECORDS = [[0.8, -27.6, 2], [9.4, -18, 1], [2.6, -11.7, 1], [-2.6, -12.7, 1], [-6.9, -21.4, 2]];
const CREAM = 0xdfc994, EDGE = 0xe4dfd2, BARS = 0x5a5650;
const records46 = {
  name: 'sarri-leokoriou records', at: AT, seed: 5009, levels: 2, gf: 4.2, fh: 3.6, back: 0, first: 1, paint: CREAM, slab: [0.2, EDGE],
  ring: RECORDS, frames: { P: { wall: 0 }, S: { wall: 1 }, K: { wall: 2 }, W: { wall: 3 } },
  panes: [],
  storeys: blind(RECORDS),
  plain: [['P', 0, null, -0.8, 4.2, 0, 0xb39a70], ['S', 0, null, -0.8, 4.2, 0, 0xcdb47c], ['K', 0, null, -0.8, 4.2, 0, 0xd6bd85], ['W', 0, null, -0.8, 4.2, 0, 0xdcc78f]],
  boxes: [
    ['S', -0.55, 9.27, 4.2, 4.44, 0, 1.2, EDGE], ['K', -0.55, 5.85, 4.21, 4.43, 0, 1.2, EDGE], ['W', 0, 10.05, 4.2, 4.44, 0, 1.19, EDGE],
    ['S', -0.55, 4.2, 4.44, 5.3, 1.05, 1.2, EDGE], ['S', 7, 9.27, 4.44, 5.3, 1.05, 1.2, EDGE], ['K', -0.55, 0.6, 4.43, 5.29, 1.05, 1.2, EDGE], ['K', 4.9, 5.85, 4.43, 5.29, 1.05, 1.2, EDGE], ['W', 0, 2, 4.44, 5.3, 1.04, 1.19, EDGE], ['W', 6, 10.05, 4.44, 5.3, 1.04, 1.19, EDGE],
    ['S', -0.3, 9.3, 7.8, 8, -0.2, 0.6, EDGE], ['K', -0.3, 5.6, 7.81, 7.99, -0.2, 0.6, EDGE], ['W', 0, 9.8, 7.8, 8, -0.2, 0.59, EDGE],
    ['S', 1.4, 6.5, 2.98, 3.2, 0, 0.35, 0xd8d2c2], ['K', 2.25, 3.05, 4.5, 5.1, 0, 0.35, 0xd3d3ce], ['W', 6.9, 8.9, 2.85, 2.95, 0, 0.8, 0xd8d2c2],
    // tables of the second-hand shop, which stand outside whenever it is open
    ['W', 1.6, 2.8, 0.68, 0.74, 0.7, 1.4, 0xa9742f], ['W', 1.68, 1.76, 0, 0.68, 0.78, 0.86, 0x8a5a24], ['W', 2.64, 2.72, 0, 0.68, 0.78, 0.86, 0x8a5a24], ['W', 1.68, 1.76, 0, 0.68, 1.24, 1.32, 0x8a5a24], ['W', 2.64, 2.72, 0, 0.68, 1.24, 1.32, 0x8a5a24], ['W', 4.7, 5.5, 0, 0.85, 0.2, 0.7, 0x4a2f22],
  ],
  rails: [['S', 4.2, 7, 4.44, 0.86, 1.12, 'bars', BARS], ['K', 0.6, 4.9, 4.43, 0.86, 1.12, 'bars', BARS], ['W', 2, 6, 4.44, 0.86, 1.11, 'bars', BARS]],
  boards: [['K', 0, 5.28, 0, 3.7, 0.04, 'records', 0.05], ['S', 0, 9.25, 0, 3.5, 0.04, 'hair'], ['W', 0, 9.5, 0, 3.6, 0.04, 'chairs'], ['P', 3.2, 12.8, 0, 4.2, 0.04, 'rubble'],
    ['K', 0.7, 2.1, 4.44, 6.9, 0.04, 'roll'], ['K', 3.2, 4.6, 4.44, 6.9, 0.04, 'roll'], ['S', 1, 2.4, 4.44, 6.9, 0.04, 'roll'], ['S', 4.9, 6.2, 4.44, 6.9, 0.04, 'roll'], ['W', 2.6, 4, 4.44, 6.9, 0.04, 'roll'], ['W', 6.6, 8, 4.44, 6.9, 0.04, 'roll']],
  pictures: { records: [480, 335, records], hair: [690, 260, hair], chairs: [600, 227, chairs], rubble: [400, 175, rubble], roll: [50, 90, roll] },
  street: [['orange', 'S', 4.1, 1.35, 0.9], ['orange', 'S', 7.75, 1.3, 0.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_25': { 9084: shop, 6615: round, 5009: records46 } };
