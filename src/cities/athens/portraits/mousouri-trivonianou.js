// Μάρκου Μουσούρη with Τριβωνιανού in Μετς. Measured on Mapillary 469722711540680, 210901097868624, 679553446818110 (November 2021), 181642667624888, 562735042091699, 174796918417298, 358670876480971 (May 2022)
// and 644555144145449, 465351765757838, 507759637996043 (December 2022). The recorded places of the photos are some metres off, so widths come from what is seen in two of them.
// The map gives the low house and the one with the yellow rails six and seven storeys: the photos show one and two.
import { BIG, CAFE, DOOR, SMALL, film, ground, plate, says } from './draw.js';

const AT = [298, 1023];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Spray paint that nobody can read. */
const spray = (g, r, x, y, a, b, col, thick, n = 5) => {
  (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round'), (g.lineJoin = 'round');
  for (let k = 0; k < n; k++) {
    const c = x + (a * (k + 0.5)) / n, d = (a / n) * 0.55;
    g.beginPath(), g.moveTo(c - d * r(), y + b * r()), g.bezierCurveTo(c + d, y + b * r(), c - d, y + b * r(), c + d * r(), y + b * r()), g.lineTo(c - d * r(), y + b * r()), g.stroke();
  }
};
const dirt = (g, r, w, h, col, n) => { g.fillStyle = col; for (let k = 0; k < n; k++) g.beginPath(), g.ellipse(w * r(), h * r(), w * 0.05 * r() + 4, h * 0.14 * r() + 3, 0, 0, 7), g.fill(); };
const slats = (g, x, y, a, b, col, dark) => { (g.fillStyle = col), g.fillRect(x, y, a, b), (g.fillStyle = dark); for (let k = y + 4; k < y + b - 3; k += 5) g.fillRect(x + 3, k, a / 2 - 5, 1.6), g.fillRect(x + a / 2 + 2, k, a / 2 - 5, 1.6); g.fillRect(x + a / 2 - 1, y, 2, b); };
const shutters = (col, dark) => (g, w, h) => slats(g, 0, 0, w, h, col, dark);
function tiles(g, w, h) {
  ground(g, w, h, '#5f2a22');
  for (let x = 0; x < w; x += 18) { const f = g.createLinearGradient(x, 0, x + 17, 0); f.addColorStop(0, '#5e2d23'), f.addColorStop(0.45, '#84402f'), f.addColorStop(1, '#4d241c'), (g.fillStyle = f), g.fillRect(x, 0, 16, h); }
  (g.fillStyle = 'rgba(40,18,14,.55)'), g.fillRect(0, h * 0.48, w, 3);
}
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); };

// ---- the shop on the south-west corner
const OLIVE = 0x868a7c, MAROON = 0x5a2b35, WHITE = 0xe9e6de;
function teal(g, w, h) {
  film(2, '#a5cdc9')(g, w, h);
  (g.fillStyle = 'rgba(235,245,243,.35)'); for (const y of [0.28, 0.46]) g.fillRect(w * 0.08, h * y, w * 0.8, 3);
  (g.fillStyle = '#1b1e1f'), g.fillRect(0, h * 0.95, w, h * 0.05);
}
function lattice(g, w, h) { ground(g, w, h, '#5a2b35'), (g.strokeStyle = '#eeeae4'), (g.lineWidth = 5), g.beginPath(); for (let x = -h; x < w; x += 17) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(), g.strokeRect(2, 2, w - 4, h - 4); }
function marble(g, w, h) { ground(g, w, h, '#5d6b66'), (g.fillStyle = '#d8d2c4'), g.fillRect(w * 0.05, h * 0.03, w * 0.9, 3), (g.fillStyle = '#cbc4b2'), g.fillRect(w * 0.17, h * 0.1, w * 0.66, h * 0.9), (g.fillStyle = '#23272a'), g.fillRect(w * 0.38, h * 0.24, w * 0.24, h * 0.24), (g.fillStyle = '#8a7a50'), g.fillRect(w * 0.4, h * 0.6, w * 0.2, 5); }
const F = [4, 7.1, 10.2];
const shop = {
  name: 'mousouri-trivonianou shop', at: AT, seed: 1144, levels: 4, gf: 4, fh: 3.1, back: 1, first: 1, paint: 0xe5dbbf, slab: [0.24, WHITE],
  ring: [[-9.3, 9.5, 1], [-3.9, 7.2, 1], [0, 19.2, 0], [-5.4, 20.5, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[5.87, 'blind']], 1: [[12.66, 'blind']] },
  plain: [['N', 0, null, -0.8, 4, 0, OLIVE], ['E', 0, 8.7, -0.8, 4, 0, MAROON], ['E', 8.7, null, -0.8, 4, 0, OLIVE]],
  panes: [['E', 9, 10, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ...F.flatMap((y, k) => [['E', 0, 13.7, y - 0.12, y + 0.24, 0, 1.1, WHITE], ['N', -1.08, 5.85, y - 0.1, y + 0.22, 0, 1.08, WHITE], ...(k < 2 ? [['E', 3.7, 5.3, y + 0.24, y + 2.98, 0, 0.1, MAROON], ['E', 8, 9.5, y + 0.24, y + 2.98, 0, 0.1, MAROON], ['N', 0.6, 1.4, y + 2, y + 2.6, 0, 0.35, 0xd6d6cf]] : [])]),
    ['N', 0, 0.55, -0.8, 3.88, 0, 0.12, 0x9a9d90], ['N', 4.75, 5.05, -0.8, 3.88, 0, 0.12, 0x9a9d90], ['E', 12.3, 12.68, -0.8, 3.88, 0, 0.12, 0x9a9d90],
    ['N', 0.55, 4.75, -0.8, 0.2, 0, 0.1, 0xc9bfa8], ['E', 10.1, 12.3, -0.8, 0.2, 0, 0.1, 0xc9bfa8], ['E', 2, 6, 3, 3.35, 0, 0.3, 0xd5cfc2],
  ],
  rails: [...F.slice(0, 2).flatMap((y) => [['E', 0, 13.65, y + 0.24, 0.8, 1.04, 'bars', 0xf0eee9], ['N', -1.04, 5.8, y + 0.22, 0.8, 1.02, 'bars', 0xf0eee9]]), ['E', 0, 13.65, 10.44, 0.9, 1.04, 'bars', 0x5d7cab], ['N', -1.04, 5.8, 10.42, 0.9, 1.02, 'bars', 0x5d7cab]],
  cloths: [['E', 8.8, 12.4, 3.75, 1.3, 1.2, 0xb4b6b2]],
  boards: [
    ['N', 0.6, 4.7, 0.2, 3.35, 0.07, 'teal', 0.12], ['E', 10.15, 12.25, 0.2, 3.1, 0.07, 'teal', 0.12],
    ['E', 2.1, 5.9, 0, 3, 0.06, 'roller'], ['E', 0.3, 1.5, 0, 2.3, 0.06, 'grille'], ['E', 6.6, 8.3, 0, 2.7, 0.06, 'marble'], ['N', 5.15, 5.75, 2.2, 2.5, 0.05, 'street'],
    ...F.slice(0, 2).flatMap((y) => [['N', 2.2, 3.7, y + 0.26, y + 2.45, 0.05, 'white'], ...[1.3, 6, 10.3].map((u) => ['E', u, u + 1.4, y + 0.26, y + 2.45, 0.05, 'white']), ['E', 4.1, 4.9, y + 1.2, y + 2.1, 0.13, 'lattice'], ['E', 8.35, 9.15, y + 1.2, y + 2.1, 0.13, 'lattice']]),
  ],
  pictures: { teal: [400, 310, teal], roller: [200, 160, roller('#cfc7b2', '#a39b87')], grille: [90, 170, (g, w, h) => { ground(g, w, h, '#221b1d'), (g.fillStyle = '#b9b4a8'); for (let x = 4; x < w; x += 12) g.fillRect(x, 0, 3, h); g.fillRect(0, h * 0.3, w, 4), g.fillRect(0, h * 0.6, w, 4); }], marble: [140, 222, marble], white: [90, 140, shutters('#f1efea', '#c4c2bc')], lattice: [80, 90, lattice], street: plate(110, 55, '#24499b', [['ΤΡΙΒΩΝΙΑΝΟΥ', 0.5, 'plain', 16, '#eef1f6']]) },
  // orange trees stand for a dark evergreen: these have all their leaves in the photo of December, when the mulberries of the game are bare
  street: [
    ['clear', 'E', 3.1, 1.9, 1.5, 'tree'], ['orange', 'E', 2, 1.9, 1.3], ['orange', 'E', 5.6, 1.9, 1.3], ['orange', 'E', 8.6, 1.9, 1.2], ['bush', 'E', 10.6, 1.9, 0.7], ['planter', 'E', 9.6, 1.9],
  ],
  glows: [['E', 11, 1.2, 3, 2.4, 1.9, 0.9], ['N', 2.6, 1.2, 3, 2.6, 1.9, 0.8]],
};

// ---- the two storeys with the yellow rails, north-west
const CREAM = 0xdcd2b6, TEALWOOD = '#35656a';
const tagged = (leaves, seed) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, '#28494d'); const b = w / leaves;
  for (let k = 0; k < leaves; k++) (g.fillStyle = TEALWOOD), g.fillRect(k * b + 3, 3, b - 6, h - 3), (g.fillStyle = '#3f5656'), g.fillRect(k * b + b * 0.16, h * 0.08, b * 0.68, h * 0.56);
  spray(g, r, w * 0.04, h * 0.12, w * 0.92, h * 0.62, '#e6ebea', 3.5, leaves * 3);
};
const barred = (g, w, h) => { ground(g, w, h, '#6d6a60'), (g.fillStyle = '#3a3c3a'), g.fillRect(5, 5, w - 10, h - 10), (g.strokeStyle = '#a7a08e'), (g.lineWidth = 2), g.beginPath(); for (let x = -h; x < w; x += 15) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); };
const cafe = (g, w, h) => { ground(g, w, h, '#1b1c1d'), (g.fillStyle = '#4d4038'), g.fillRect(6, 6, w - 12, h * 0.2), (g.fillStyle = '#2f3334'); for (const x of [0.04, 0.36, 0.68]) g.fillRect(w * x, h * 0.25, w * 0.28, h * 0.7); says(g, 'ΚΑΦΕ', w * 0.5, h * 0.4, w * 0.4, 'slab', h * 0.1, '#c99a55'), (g.fillStyle = '#d8d3c4'), g.fillRect(w * 0.42, h * 0.74, w * 0.3, h * 0.13); };
const yellow = {
  name: 'mousouri-trivonianou yellow rails', at: AT, seed: 28885, levels: 2, gf: 3.8, fh: 3.3, back: 0, first: 1, paint: CREAM, slab: [0.28, 0xc9c6ba], worn: 0.25,
  ring: [[-24.6, 0.8, 2], [-18.3, -1.8, 2], [-19.2, -3.5, 0], [-10.4, -7.5, 1], [-6.7, 0.5, 1], [-22.4, 8.3, 0]],
  frames: { E: { wall: 3 }, S: { wall: 4 } },
  storeys: { 3: [[8.78, 'blind']], 4: [[17.5, 'blind']] },
  plain: [['S', 0, null, -0.8, 3.8, 0, 0xd3c9ae, 0.5], ['E', 0, null, -0.8, 3.8, 0, 0xd3c9ae, 0.5]],
  panes: [['S', 7.3, 8.4, 0, 2.5, 0.05, DOOR], ['E', 5.5, 6.7, 0, 2.7, 0.05, BIG, CAFE], ['E', 7.1, 8.4, 0, 2.7, 0.05, BIG, SMALL], ['E', 1, 2.5, 5, 6.5, 0.05, BIG, SMALL, 2]],
  boxes: [
    ['S', 0, 18.5, 3.62, 3.92, 0, 1.05, 0xd1cec3], ['E', -1.02, 8.78, 3.64, 3.9, 0, 1.03, 0xd1cec3],
    ['S', 0, 18.46, 4.42, 4.6, 0.98, 1.02, 0xd2a33a], ['E', -0.98, 8.78, 4.42, 4.6, 0.96, 1, 0xd2a33a],
    ['S', 0, 18.9, 7.02, 7.3, 0, 1.45, 0xaba89c], ['E', -1.42, 8.78, 7.04, 7.28, 0, 1.42, 0xaba89c],
    ['S', 11.3, 12.1, 2.75, 3.3, 0, 0.4, 0xd3d2c9], ['S', 4.9, 5.7, 2.75, 3.3, 0, 0.4, 0xd3d2c9],
    ['E', 0.7, 1.7, -0.4, 1.35, 0.1, 0.55, 0x9ea19a], ['E', 4.9, 5.3, -0.8, 3.62, 0, 0.12, 0xd3c9ae],
  ],
  rails: [['S', 0, 18.46, 3.92, 0.95, 1, 'bars', 0xb9ac8c], ['E', -0.98, 8.78, 3.9, 0.95, 0.98, 'bars', 0xb9ac8c]],
  boards: [
    ['S', 13.2, 15.8, 0, 2.7, 0.06, 'wide'], ['S', 11.6, 12.7, 0, 2.6, 0.06, 'leaf'], ['S', 9, 11, 0.7, 2.6, 0.06, 'barred'], ['S', 4.4, 6.4, 0.7, 2.6, 0.06, 'barred'], ['S', 1.2, 3.2, 0.7, 2.6, 0.06, 'barred'],
    ['E', 2, 4.8, 0, 2.9, 0.06, 'cafe', 0.15], ['S', 16.5, 17.1, 2.75, 3.05, 0.05, 'street'], ['E', 0.3, 0.95, 2.75, 3.05, 0.05, 'mousouri'],
    ['S', 14.2, 15.9, 4.9, 6.5, 0.05, 'brown'], ['S', 10.2, 11.2, 3.95, 6.4, 0.05, 'brown'], ['S', 5.6, 7.1, 4.9, 6.5, 0.05, 'brown'], ['S', 2, 3, 3.95, 6.4, 0.05, 'brown'], ['E', 4.4, 5.4, 3.95, 6.4, 0.05, 'brown'], ['E', 6.8, 8.1, 4.9, 6.5, 0.05, 'brown'],
  ],
  pictures: { wide: [290, 300, tagged(3, 91)], leaf: [120, 280, tagged(1, 37)], barred: [150, 142, barred], cafe: [300, 310, cafe], brown: [100, 140, shutters('#6b5140', '#46342a')], street: plate(110, 55, '#24499b', [['ΤΡΙΒΩΝΙΑΝΟΥ', 0.5, 'plain', 16, '#eef1f6']]), mousouri: plate(120, 55, '#24499b', [['Μ. ΜΟΥΣΟΥΡΗ', 0.5, 'plain', 17, '#eef1f6']]) },
  street: [['orange', 'E', 3, 1.9, 1.3], ['mulberry', 'E', 7.4, 1.9, 0.9], ...[1, 2.8, 4.6, 6.4, 8.2, 10].map((u) => ['bollard', 'S', u, 1.7])],
  glows: [['E', 3.6, 1.2, 2.6, 2, 1.8, 0.7]],
};

// ---- the low house with the tiled coping, south-east
const LIME = 0xcbbda0;
const plaster = (g, w, h, r) => { ground(g, w, h, '#cbbda0'), dirt(g, r, w, h, 'rgba(104,90,70,.2)', 55), dirt(g, r, w, h, 'rgba(232,222,200,.2)', 25), (g.fillStyle = 'rgba(80,70,58,.25)'), g.fillRect(0, h * 0.93, w, h * 0.07); };
function west(g, w, h) { // 10.4 m
  const r = dice(23), m = w / 10.4, Y = (y) => h - (y / 3.1) * h; plaster(g, w, h, r);
  (g.fillStyle = '#4a3a2c'), g.fillRect(1.1 * m, Y(2.1), 1.1 * m, 2.1 * m), (g.fillStyle = '#5d4a38'), g.fillRect(2.7 * m, Y(2.1), 1.3 * m, 1.7 * m);
  (g.fillStyle = '#33261d'), g.beginPath(), g.moveTo(5 * m, h), g.lineTo(5 * m, Y(1.7)), g.arc(5.6 * m, Y(1.7), 0.6 * m, Math.PI, 0), g.lineTo(6.2 * m, h), g.fill();
  (g.fillStyle = '#3c3a35'), g.fillRect(8.7 * m, Y(2.1), 1 * m, 2.1 * m);
  spray(g, r, 0.15 * m, Y(2), 0.7 * m, 1.6 * m, '#23221f', 9, 2), spray(g, r, 2.7 * m, Y(1.9), 1.5 * m, 1.3 * m, '#24221f', 4, 4), spray(g, r, 6.5 * m, Y(2.1), 2 * m, 1.1 * m, '#2a2825', 2.5, 9);
}
function north(g, w, h) { // 9 m, the corner on its right
  const r = dice(71), m = w / 9, Y = (y) => h - (y / 3.1) * h; plaster(g, w, h, r);
  (g.fillStyle = '#2c2925'), g.fillRect(5.6 * m, Y(2.35), 0.6 * m, 0.55 * m);
  spray(g, r, 0.4 * m, Y(1.9), 3.6 * m, 1.2 * m, '#3a3834', 2.5, 9), spray(g, r, 5.2 * m, Y(1.5), 2.1 * m, 0.9 * m, '#1f93ab', 11, 5), spray(g, r, 7 * m, Y(2.2), 0.9 * m, 0.9 * m, '#262421', 6, 3), spray(g, r, 7.3 * m, Y(2.85), 1.4 * m, 0.25 * m, '#2b2926', 3, 8);
}
function brick(g, w, h) { ground(g, w, h, '#a08a76'); const r = dice(5); for (let y = 0; y < h; y += 7) for (let x = -6 * r(); x < w; x += 13) (g.fillStyle = ['#a07d6b', '#8f6f60', '#ab917e', '#877365'][(r() * 4) | 0]), g.fillRect(x, y, 11, 5.5); }
const low = {
  name: 'mousouri-trivonianou low house', at: AT, seed: 15875, levels: 1, gf: 2.6, fh: 3, back: 0, first: 1, paint: LIME, slab: [0.1, 0xb9ab90],
  ring: [[22.1, -5.8, 0], [27.8, 6.8, 2], [11.3, 14.2, 1], [5.6, 1.7, 1]],
  frames: { W: { wall: 2 }, N: { wall: 3 }, B: { wall: 2, from: [10.5, -10], to: [10.5, 0] } },
  storeys: {},
  plain: [['W', 0, null, -0.8, 2.6, 0, LIME, 0.5], ['N', 0, null, -0.8, 2.6, 0, LIME, 0.6]],
  panes: [['W', 11.2, 12.2, 4.2, 6.2, 0.05, BIG, SMALL]],
  boxes: [
    ['W', 10.6, 13.7, 3.1, 7.4, -10, 0, 0xcbb9a0], ['W', 10.6, 13.7, 3.5, 3.72, 0, 1, 0xa4483f],
    ['W', 0.3, 0.42, 1.95, 2.05, 0, 0.8, 0x4a3a2c], ['W', 4.1, 4.22, 1.95, 2.05, 0, 0.8, 0x4a3a2c],
    ['N', 13.1, 14.7, 0.1, 1.35, 0.35, 1.35, 0x2560a8], ['N', 13.05, 14.75, 1.35, 1.48, 0.3, 1.4, 0x1c4c8b], ['N', 14.95, 16.5, 0.1, 1.3, 0.35, 1.3, 0x858a8c], ['N', 14.9, 16.55, 1.3, 1.42, 0.3, 1.35, 0x6d7274],
    // the traffic mirror opposite the side street: boxes make its round frame
    ['W', 1.46, 1.54, -0.4, 2.5, 2, 2.08, 0x8b8f90], ['W', 1.1, 1.9, 2.5, 3, 2, 2.06, 0xd8492c], ['W', 1.27, 1.73, 2.35, 3.15, 2.01, 2.05, 0xd8492c], ['W', 1.17, 1.83, 2.42, 3.08, 2.02, 2.07, 0xd8492c],
  ],
  rails: [['W', 10.6, 13.7, 3.72, 0.9, 0.96, 'bars', 0x8c3d37]],
  boards: [
    ['W', 0.02, 10.42, 0, 3.08, 0.05, 'west'], ['N', 9, 18, 0, 3.08, 0.05, 'north'], ['B', 0, 10, 3.1, 7.4, 0.04, 'brick'], ['W', 1.27, 1.73, 2.52, 2.98, 2.1, 'mirror'],
    ['W', 0.1, 4.4, 2.05, 2.5, 0.95, 'tiles', 0, 0.85], ['W', 4.7, 6.6, 2.4, 2.75, 0.45, 'tiles', 0, 0.38],
    ['W', 0, 5.2, 3.02, 3.46, 0.32, 'tiles', 0, 0.28], ['W', 5.2, 10.4, 3.02, 3.46, 0.32, 'tiles', 0, 0.28], ['N', 7, 12.5, 3.02, 3.46, 0.32, 'tiles', 0, 0.28], ['N', 12.5, 18, 3.02, 3.46, 0.32, 'tiles', 0, 0.28], ['N', 14.3, 15.5, 2.45, 2.7, 0.3, 'tiles', 0, 0.24],
  ],
  pictures: { west: [640, 191, west], north: [630, 217, north], mirror: [60, 60, (g, w, h) => { ground(g, w, h, '#aebcc4'), (g.fillStyle = '#59645f'), g.fillRect(0, h * 0.55, w, h * 0.45), (g.fillStyle = '#7f8a7a'), g.fillRect(0, h * 0.35, w * 0.3, h * 0.3); }], brick: [300, 130, brick], tiles: [396, 40, tiles] },
  street: [['clear', 'W', 6.5, 2, 6, 'tree'], ['mulberry', 'W', 5.2, 1.9, 1], ['mulberry', 'W', 8.5, 1.9, 1], ['mulberry', 'W', 12, 1.9, 1]],
};

// ---- the ochre house and its yellow wing, north-east
const PALE = 0xe2cf94;
function ochre(g, w, h) { // 13 by 7.2 m
  const m = w / 13, Y = (y) => h - y * m; ground(g, w, h, '#c1913f'), (g.fillStyle = 'rgba(92,62,20,.5)');
  for (let y = 1.4; y < 7; y += 0.42) g.fillRect(0, Y(y), w, 1.6);
  (g.fillStyle = '#8d8672'), g.fillRect(0, Y(1.2), w, 1.2 * m), (g.fillStyle = '#d3b678'), g.fillRect(0, Y(4.25), w, 0.28 * m), g.fillRect(0, 0, w, 0.25 * m);
  for (const u of [1.2, 4.4, 7.6, 10.6]) {
    for (const y of [4.7, 2]) (g.fillStyle = '#d3b678'), g.fillRect((u - 0.12) * m, Y(y + 1.92), 1.34 * m, 2.02 * m), slats(g, u * m, Y(y + 1.8), 1.1 * m, 1.8 * m, '#3f6b59', '#27483b');
    slats(g, u * m, Y(1), 1.1 * m, 0.75 * m, '#3f6b59', '#27483b');
  }
}
const gate = (g, w, h) => { ground(g, w, h, '#2a2d2a'), (g.fillStyle = '#6e746e'); for (let x = 4; x < w; x += 9) g.fillRect(x, h * 0.08, 2.5, h * 0.92); for (const y of [0.08, 0.35, 0.68, 0.96]) g.fillRect(0, h * y, w, 4); g.fillRect(w / 2 - 3, 0, 6, h); };
const brown = [0.7, 2.9, 5.4];
const wing = {
  name: 'mousouri-trivonianou ochre', at: AT, seed: 16185, levels: 2, gf: 4, fh: 3.2, back: 0, first: 1, paint: PALE, slab: [0.2, 0xd8c48c],
  ring: [[5.9, -24, 2], [6.8, -22.1, 1], [10.2, -24.3, 0], [16.2, -11.3, 1], [8.7, -7.5, 1], [6.9, -10.9, 1], [1.5, -8.3, 1], [-3.3, -20.4, 1]],
  frames: { S: { wall: 3 }, K: { wall: 4 }, G: { wall: 5 }, W: { wall: 6 } },
  storeys: { 1: [[4.05, 'blind']], 3: [[8.41, 'blind']], 4: [[3.85, 'blind']], 5: [[5.99, 'blind']], 6: [[13.02, 'blind']] },
  plain: [['S', 0, null, -0.8, 4, 0, PALE], ['K', 0, null, -0.8, 4, 0, PALE], ['G', 0, null, -0.8, 4, 0, PALE], ['W', 0, null, -0.8, 4, 0, 0xc1913f], [ 'S', 0, null, -0.8, 0.7, 0.03, 0xa99c7d]],
  boxes: [
    ['S', 0, 5, 7.2, 10.1, -5, 0, PALE], ['S', -0.35, 5.35, 10.1, 10.32, -5.3, 0.35, 0x9c4a38], ['S', -0.2, 8.4, 7.2, 7.4, 0, 0.3, 0x9c4a38], ['K', 0, 3.8, 7.21, 7.39, 0, 0.28, 0x9c4a38], ['S', 0, 8.4, 3.9, 4.05, 0, 0.08, 0xd2bd84],
    // the garden in front: the map has no plot, its wall follows the lines of the two fronts to where they meet
    ['W', 13.05, 13.4, -0.8, 2.6, -0.4, 0, 0x8f866f], ['W', 15, 15.3, -0.8, 2.6, -0.35, 0, 0x8f866f], ['W', 13.4, 15, -0.8, 0.3, -0.5, 0.3, 0xb3ada0], ['S', -6.1, -0.05, -0.8, 0.9, -0.3, 0, 0xcfc09a],
  ],
  hedges: [['S', -5.9, -0.3, -0.6, 1.6]],
  boards: [
    ['W', 0.02, 13, 0, 7.18, 0.05, 'ochre'], ['W', 13.4, 15, 0.3, 2.5, -0.1, 'gate'],
    ...brown.flatMap((u) => [['S', u, u + 1.3, 4.7, 6.5, 0.05, 'brown'], ['S', u, u + 1.3, 1.5, 3.3, 0.05, 'brown']]), ['S', 0.7, 2, 7.8, 9.5, 0.05, 'brown'], ['S', 2.9, 4.2, 7.8, 9.5, 0.05, 'brown'], ['K', 1.2, 2.6, 4.7, 6.5, 0.05, 'brown'], ['G', 2.2, 3.4, 4.7, 6.5, 0.05, 'blue'],
  ],
  pictures: { ochre: [585, 324, ochre], gate: [130, 178, gate], brown: [100, 140, shutters('#7a4c36', '#523022')], blue: [90, 135, shutters('#dfe6e8', '#8fa9b8')] },
  rounds: [['S', -5.4, 0.9, 0.16, -0.4, 9, 0x8d8a82]],
  street: [['mulberry', 'W', 11.6, 1.9, 1.1], ['mulberry', 'W', 7.4, 1.9, 1.1], ['mulberry', 'W', 3, 1.9, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '19_31': { 1144: shop, 28885: yellow, 15875: low, 16185: wing } };
