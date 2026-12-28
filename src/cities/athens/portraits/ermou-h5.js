// Ερμού, the pink house over UK MOBILE and the antiques. Mapillary 1690854651343852, 796987561966356, 2329803853881915, 2320199101494011, 637267881770731 (June 2023), 2225373847601707 (April 2022).
// The map has one block of five storeys here. In truth only its eastern part has an upper floor and the rest is a row of low shops: the ring is cut to the tall part, and the shops hang on frames that go on in the line of its front.
import { SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-922, -154];
const PINK = 0xcdb5ad, TRIM = 0xd9cfc6, BLACK = 0x24221f, RUST = 0x5b4a3e, CONCRETE = 0x8f8b82, RED = '#43100f';
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scribble = (g, r, x, y, w, h, col, thick) => {
  (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + w * ((k - 0.7) / 8), y + h * r(), x + (w * k) / 8, y + h * r());
  g.stroke();
};
/** Small goods on shelves. */
const shelves = (g, r, x, y, w, h, rows, cols) => {
  for (let k = 0; k < rows; k++) {
    const Y = y + (h * (k + 1)) / rows;
    for (let a = x + 3; a < x + w - 9; a += 9 + 7 * r()) (g.fillStyle = cols[Math.floor(r() * cols.length)]), g.fillRect(a, Y - (h / rows) * 0.62, 7, (h / rows) * 0.5);
    (g.fillStyle = '#76817f'), g.fillRect(x, Y - 4, w, 2);
  }
};

function mobileSign(g, w, h) { // without its telephone number
  ground(g, w, h, '#bdbdc1');
  for (const [x, a, b] of [[0.045, '#b8483f', '#4a4f8c'], [0.875, '#5a3a86', '#d0683a']]) { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = '#23242c'), g.fillRect(w * x, h * 0.07, w * 0.08, h * 0.84), (g.fillStyle = f), g.fillRect(w * x + 4, h * 0.1, w * 0.08 - 8, h * 0.78); }
  says(g, 'UK MOBILE', w * 0.5, h * 0.22, w * 0.64, 'plain', h * 0.34, '#1f2f73', 800);
  says(g, 'ΠΩΛΗΣΕΙΣ ΑΝΤΑΛΛΑΓΕΣ', w * 0.5, h * 0.5, w * 0.66, 'slab', h * 0.19, '#4a5487');
  says(g, 'ΑΞΕΣΟΥΑΡ', w * 0.33, h * 0.71, w * 0.3, 'slab', h * 0.18, '#4a5487'), says(g, 'SERVICE', w * 0.68, h * 0.71, w * 0.26, 'slab', h * 0.18, '#b5503f');
  says(g, 'BUYING - SELL', w * 0.68, h * 0.9, w * 0.26, 'slab', h * 0.13, '#4a5487');
}
function mobile(g, w, h) {
  ground(g, w, h, '#17191a'); const r = dice(5), m = w / 5.2;
  const tiles = (x, wide, n) => { for (let k = 0; k < n; k++) { const y = (h * 0.93 * k) / n + 3, t = (h * 0.93) / n - 6; (g.fillStyle = k % 2 ? '#26292a' : '#c6c4c0'), g.fillRect(x, y, wide, t), scribble(g, r, x + 5, y + 5, wide - 10, t - 10, k % 2 ? '#c9d2d0' : '#2a2a2c', 3); } };
  tiles(0.03 * m, 1.05 * m, 5), tiles(2.72 * m, 0.6 * m, 6);
  (g.fillStyle = '#8b9191'), g.fillRect(1.15 * m, 0, 1.5 * m, h * 0.97), (g.fillStyle = '#0c0f10'), g.fillRect(1.25 * m, 6, 0.75 * m, h * 0.95);
  (g.fillStyle = '#28383a'), g.fillRect(2 * m, 6, 0.52 * m, h * 0.93), shelves(g, r, 2.02 * m, h * 0.1, 0.48 * m, h * 0.8, 6, ['#6d8d92', '#a9b4b2', '#3f5c66']), (g.fillStyle = '#c58a24'), g.fillRect(2.54 * m, h * 0.3, 0.1 * m, h * 0.6);
  (g.fillStyle = '#7c8483'), g.fillRect(3.4 * m, 0, 1.55 * m, h * 0.9), (g.fillStyle = '#152226'), g.fillRect(3.46 * m, 5, 1.43 * m, h * 0.87), shelves(g, r, 3.48 * m, 6, 1.4 * m, h * 0.85, 8, ['#5f9aa6', '#c8d2d0', '#3b6680', '#8fb0a6', '#a65648']);
}
function antiques(g, w, h) {
  ground(g, w, h, RED); const r = dice(9), m = w / 4.9, Y = (y) => h - y * m;
  says(g, 'Antiques', w * 0.46, Y(4.03), w * 0.56, 'brush', m * 0.62, '#b9a596'), says(g, 'Πετρόπουλος', w * 0.49, Y(3.4), w * 0.9, 'slab', m * 0.6, '#ddd0bd');
  for (const [u, a] of [[0.55, 1.5], [2.7, 1.55]]) {
    (g.fillStyle = '#0d0b0a'), g.fillRect(u * m, Y(2.95), a * m, 2.9 * m);
    for (let k = 0; k < 16; k++) (g.fillStyle = ['#4a3322', '#6b4b2e', '#38434a', '#7d6d55'][k % 4]), g.fillRect((u + 0.05 + (a - 0.4) * r()) * m, Y(0.35 + 1.5 * r()), 0.3 * m, 0.22 * m);
    (g.fillStyle = '#ffe2a4'); for (let k = 0; k < 3; k++) g.beginPath(), g.arc((u + 0.35 + 0.4 * k) * m, Y(2.72), 3, 0, 7), g.fill();
  }
  for (const [u, y, a, b, col] of [[0.06, 2.4, 0.42, 0.95, '#a9aba0'], [0.12, 1.3, 0.36, 0.5, '#8e8a76'], [2.15, 2.75, 0.48, 0.45, '#5d5a2c'], [2.18, 2.2, 0.42, 0.7, '#66784f'], [4.4, 1.7, 0.4, 0.5, '#7d5531']]) (g.fillStyle = '#2c1a12'), g.fillRect(u * m - 3, Y(y) - 3, a * m + 6, b * m + 6), (g.fillStyle = col), g.fillRect(u * m, Y(y), a * m, b * m);
  // the pale blue chair in the doorway is what one sees first from the road
  (g.strokeStyle = '#7fa9a4'), (g.lineWidth = 5), g.beginPath();
  for (const [a, b, c, d] of [[3.55, 0.1, 3.55, 1.5], [3.95, 0.1, 3.95, 1.5], [3.55, 1.45, 3.95, 1.45], [3.55, 1.15, 3.95, 1.15], [3.5, 0.62, 4.02, 0.62]]) g.moveTo(a * m, Y(b)), g.lineTo(c * m, Y(d));
  g.stroke();
}
function dark(g, w, h) {
  ground(g, w, h, '#1d1f1f'); const r = dice(3); (g.fillStyle = '#343a39'), g.fillRect(0, h * 0.13, w, h * 0.27), (g.fillStyle = '#59615f'), g.fillRect(w * 0.2, h * 0.2, w * 0.8, h * 0.17);
  scribble(g, r, w * 0.35, h * 0.26, w * 0.6, h * 0.05, '#2b302f', 4), (g.fillStyle = '#a5a9a6'), g.fillRect(0, h * 0.45, w, 4), (g.fillStyle = '#0b0c0c'), g.fillRect(w * 0.04, h * 0.47, w * 0.96, h * 0.5);
  for (let k = 0; k < 12; k++) (g.fillStyle = ['#5e4128', '#7d5b35', '#3b3a36'][k % 3]), g.fillRect(w * (0.08 + 0.8 * r()), h * (0.72 + 0.18 * r()), w * 0.13, h * 0.06);
}
function smokes(g, w, h) {
  ground(g, w, h, '#202222'); const m = w / 4.72, Y = (y) => h - y * m, r = dice(8);
  (g.fillStyle = '#0c0d0d'), g.fillRect(0, Y(2.6), 1.05 * m, 2.5 * m), (g.fillStyle = '#a5a9a6'), g.fillRect(0, Y(2.7), 0.9 * m, 4), (g.fillStyle = '#6d7a4a'), g.fillRect(0.6 * m, Y(2.6), 0.55 * m, 0.75 * m);
  (g.fillStyle = '#631b15'), g.fillRect(1.28 * m, 0, 0.66 * m, h), g.fillRect(4.56 * m, 0, 0.16 * m, h), scribble(g, r, 1.35 * m, Y(2.8), 0.5 * m, 0.6 * m, '#2a1210', 4);
  (g.fillStyle = '#191b1c'), g.fillRect(2 * m, Y(4.35), 2.52 * m, 1 * m), (g.fillStyle = '#7d6330'), g.beginPath(), g.moveTo(2.33 * m, Y(3.8)), g.lineTo(2.28 * m, Y(4.08)), g.lineTo(2.42 * m, Y(3.95)), g.lineTo(2.51 * m, Y(4.13)), g.lineTo(2.6 * m, Y(3.95)), g.lineTo(2.74 * m, Y(4.08)), g.lineTo(2.69 * m, Y(3.8)), g.fill();
  says(g, 'ELECTRONIC', 3.65 * m, Y(4.02), 1.35 * m, 'plain', m * 0.24, '#d5d6d3'), says(g, 'CIGARETTES', 3.65 * m, Y(3.75), 1.35 * m, 'plain', m * 0.24, '#d5d6d3');
  (g.fillStyle = '#101414'), g.fillRect(2 * m, Y(3.25), 2.52 * m, 3.2 * m), (g.fillStyle = '#7f8786'), g.fillRect(3.6 * m, Y(3.25), 5, 3.2 * m), g.fillRect(4.47 * m, Y(3.25), 6, 3.2 * m), shelves(g, r, 2.1 * m, Y(2), 1.4 * m, 0.8 * m, 2, ['#5b7268', '#8d9a92', '#39463f']);
  (g.fillStyle = '#ffdf9c'); for (let k = 0; k < 8; k++) g.beginPath(), g.arc((3.75 + 0.6 * r()) * m, Y(2.3 + 0.7 * r()), 3, 0, 7), g.fill();
}
const tin = (g, w, h) => { ground(g, w, h, '#63534a'); const r = dice(12); for (let x = 0; x < w; x += 6) (g.fillStyle = '#45382f'), g.fillRect(x, 0, 2.5, h); for (let k = 0; k < 26; k++) (g.fillStyle = k % 2 ? 'rgba(134,79,45,.35)' : 'rgba(150,146,138,.3)'), g.fillRect(w * r(), 0, 10 + 30 * r(), h); };
const casement = (g, w, h) => { ground(g, w, h, '#b9bdbb'); (g.fillStyle = '#5c5a5a'), g.fillRect(0, 0, w, h * 0.29); for (const x of [0.09, 0.54]) for (const y of [0.34, 0.68]) (g.fillStyle = '#3b4247'), g.fillRect(w * x, h * y, w * 0.37, h * 0.29); };
const shutters = (g, w, h) => { ground(g, w, h, '#8a9498'); for (const x of [0.08, 0.31, 0.56, 0.79]) for (let k = 0; k < 3; k++) (g.fillStyle = '#5c5450'), g.fillRect(w * x, h * (0.05 + 0.315 * k), w * 0.13, h * 0.27); (g.fillStyle = '#50585c'), g.fillRect(w * 0.495, 0, 2, h); };
const scrawl = (g, w, h) => { ground(g, w, h, '#c9b0a8'); const r = dice(21); for (let k = 0; k < 3; k++) scribble(g, r, w * (0.04 + 0.31 * k), h * 0.12, w * 0.3, h * 0.72, k === 1 ? '#5d6f74' : '#38383c', 6); };

const pilasters = [0.05, 1.25, 2.75, 3.58, 5.05, 5.9, 7.4, 8.2, 9.65, 10.68];
const tiles = (front, long) => Array.from({ length: Math.floor(long / 0.31) }, (_, k) => [front, 0.31 * k, 0.31 * k + 0.16, 10.36, 10.62, 0.36, 0.52, 0x7d6b5e]);
const planters = [['F', 1.2, 2.65], ['F', 2.8, 4.3], ['F', 4.65, 6.1], ['F', 6.55, 8.1], ['F', 8.65, 10.2], ['C', 2.9, 4.4]];
const pink = {
  name: 'ermou-h5 pink', at: AT, seed: 11754, levels: 2, gf: 5.2, fh: 5, back: 0, first: 9, paint: PINK, slab: [0.2, TRIM], worn: 0.5,
  ring: [[8.3, 13.1, 0], [-1.4, 9.5, 2], [0, -0.2, 1], [10.9, 1.8, 2]],
  frames: { W: { wall: 1 }, F: { wall: 2 }, A: { wall: 3 }, L: { wall: 2, from: [11.08, 0], to: [13.12, 0] }, C: { wall: 2, from: [13.12, 0], to: [17.83, -0.37] } },
  storeys: { 1: [[9.8, 'blind']], 2: [[11.08, 'blind']], 3: [[11.6, 'blind']] },
  plain: [['F', 0, null, -0.8, 5.2, 0, 0x2a2827], ['A', 0, null, -0.8, 5.2, 0, 0xd3bd92], ['W', 0, null, -0.8, 5.2, 0, PINK]],
  panes: [['A', 1.4, 2.6, 0.4, 3.9, 0.04, WINDOW, 0, 1, 0], ['A', 4.6, 5.8, 0.4, 3.9, 0.04, WINDOW, 0, 1, 0], ['A', 8.7, 11.3, 0.4, 2.9, 0.05, SHOP, SMALL]],
  boxes: [
    ...planters.map(([f, a, z]) => [f, a, z, -0.3, 0.52, 1.58, 2.22, 0x9a968b]),
    ['L', 0, 2.04, -0.8, 5.45, -8, 0, 0x55524d], ['C', 0, 4.72, -0.8, 6.05, -8, 0, CONCRETE], ['C', 0, 4.72, 5, 5.14, 0, 1.6, BLACK], ...[0.1, 1.5, 2.8, 4.2].map((u) => ['C', u, u + 0.12, 5.14, 5.85, 0, 0.14, 0xc9c6be]),
    ...pilasters.flatMap((u) => [['F', u, u + 0.36, 5.9, 8.72, 0, 0.07, PINK], ['F', u - 0.04, u + 0.4, 8.72, 8.93, 0, 0.13, TRIM]]),
    ...['F', 'A'].flatMap((f) => { const z = f === 'F' ? 11.08 : 11.6; return [[f, 0, z, 5.74, 5.9, 0, 0.1, TRIM], [f, 0, z, 8.93, 9.2, 0, 0.15, TRIM], [f, 0, z, 9.88, 10.02, 0, 0.18, TRIM], [f, 0, z, 10.02, 10.24, 0, 0.36, TRIM], [f, -0.1, z + 0.1, 10.24, 10.36, 0, 0.52, 0x75665b]]; }),
    ...tiles('F', 11.08), ...tiles('A', 11.6),
    ['F', 3.25, 8.2, 5.9, 6.06, 0, 0.95, 0x8d857b], ...[3.35, 5.6, 7.85].map((u) => ['F', u, u + 0.24, 5.45, 5.9, 0, 0.6, 0xa89d90]),
    ['F', 1.68, 2.72, 6.75, 6.85, 0, 0.12, TRIM], ['F', 8.58, 9.6, 6.75, 6.85, 0, 0.12, TRIM], ['F', 10.1, 10.65, -0.8, 5, 0, 0.12, 0x3f403f], ['A', 8.6, 11.4, 2.95, 3.4, 0, 0.3, 0x55544f],
  ],
  rails: [['F', 3.28, 8.17, 6.06, 1.05, 0.9, 'ornate', BLACK]],
  cloths: [['F', -0.4, 11.08, 5.42, 1.6, 0.35, RUST], ['L', 0, 2.04, 5.42, 1.6, 0.35, RUST]],
  hedges: planters.map(([f, a, z]) => [f, a + 0.08, z - 0.08, 1.9, 0.95]),
  boards: [
    ['F', 0.02, 5.2, 3, 4.1, 0.14, 'mobileSign', 0.12], ['F', 0.02, 5.2, 0, 3, 0.06, 'mobile', 0.15], ['F', 5.22, 10.08, 0, 4.7, 0.06, 'antiques', 0.1],
    ['L', 0.02, 2.02, 0, 4.9, 0.06, 'dark', 0], ['C', 0.02, 4.7, 0, 4.9, 0.06, 'smokes', 0.12],
    ['F', -0.4, 11.08, 5.08, 5.41, 0, 'tin', 0, 'cloth'], ['L', 0, 2.04, 5.08, 5.41, 0, 'tin', 0, 'cloth'],
    ['F', 1.7, 2.7, 6.85, 8.93, 0.04, 'casement'], ['F', 8.6, 9.58, 6.85, 8.93, 0.04, 'casement'], ['F', 3.96, 5.02, 6.06, 8.9, 0.04, 'shutters'], ['F', 6.28, 7.36, 6.06, 8.9, 0.04, 'shutters'],
    ...[1.8, 5.2, 8.7].map((u) => ['A', u, u + 1, 6.85, 8.93, 0.04, 'casement']), ['W', 1, 5.5, 6.7, 8.5, 0.03, 'scrawl'],
  ],
  pictures: { mobileSign: [676, 143, mobileSign], mobile: [572, 330, mobile], antiques: [539, 517, antiques], dark: [200, 490, dark], smokes: [500, 523, smokes], tin: [600, 40, tin], casement: [90, 188, casement], shutters: [96, 256, shutters], scrawl: [360, 144, scrawl] },
  glows: [['F', 2.6, 1.2, 3, 2.2, 1.9, 1], ['C', 3.3, 1.2, 2.4, 1.8, 1.9, 1.2]],
  street: [['clear', 'L', 1, 2, 2], ['clear', 'C', 2.5, 2, 2.6], ['bollard', 'F', 4.47, 1.95], ['bollard', 'F', 8.38, 1.95], ['bollard', 'C', 2.6, 1.95]],
};

export const PORTRAITS = { '14_26': { 11754: pink } };
