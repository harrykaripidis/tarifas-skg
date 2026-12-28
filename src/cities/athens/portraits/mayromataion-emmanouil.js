// Μαυροματαίων with Αντωνιάδου, opposite the Πεδίον του Άρεως. Measured on Mapillary 574991294353200, 818493969517664, 364961465661548 (July 2022) and 1110305162935011, 457930876353013, 623813392480078,
// 435721121985568, 1501237866982647, 469405005219273, 518833866668124 (August 2022) and 6131160830233974 (July 2022). There are no shops: two blocks of flats behind their gardens, and the back of the University of Economics. See src/world/portrait.js for what the numbers are.
// The places that come with the photos of Αντωνιάδου are too far from the walls, so what they show was made smaller until the houses were as long as on the map.
import { DOOR, ground, says } from './draw.js';

const AT = [-170, -1998];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const each = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();

const grime = (g, w, h, r, n = 26) => { for (let k = 0; k < n; k++) (g.fillStyle = k % 3 ? 'rgba(60,50,40,.10)' : 'rgba(235,225,205,.12)'), g.fillRect(w * r(), h * r(), w * 0.12 * r() + 6, h * 0.3 * r() + 6); };
/** Strokes that nobody can read. */
const tag = (g, x, y, w, h, col, thick, r) => {
  (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * 0.5);
  for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - 0.8 * r())) / 8, y + h * r(), x + (w * k) / 8, y + h * (0.15 + 0.7 * r()));
  g.stroke();
};
/** Fat letters without a meaning, one into the other. */
const fat = (g, x, y, w, h, n, fill, line, r) => {
  const b = w / n; g.lineJoin = 'round';
  for (let k = 0; k < n; k++) { const X = x + k * b, t = h * 0.14 * r(); g.beginPath(), g.moveTo(X + b * 0.05, y + t), g.lineTo(X + b * 0.95, y + h * 0.08 * r()), g.lineTo(X + b * (0.7 + 0.3 * r()), y + h * 0.42), g.lineTo(X + b * 1.02, y + h - t), g.lineTo(X + b * 0.1 * r(), y + h * 0.95), g.lineTo(X + b * 0.3, y + h * 0.55), g.closePath(), (g.fillStyle = fill), g.fill(), (g.strokeStyle = line), (g.lineWidth = Math.max(2.5, h * 0.05)), g.stroke(); }
};
const bars = (g, x, y, w, h, n) => { (g.fillStyle = '#17181a'), g.fillRect(x, y, w, h), (g.fillStyle = '#8d8f8c'); for (let k = 0; k <= n; k++) g.fillRect(x + (w * k) / n - 1.5, y, 3, h); g.fillRect(x, y + h * 0.3, w, 3), g.fillRect(x, y + h * 0.75, w, 3); };
/** A window or a balcony door in its frame. shut: how far the roller shutter is down. */
const sash = (frame, roll, shut, leaves) => (g, w, h) => {
  ground(g, w, h, frame); const a = w * 0.08, b = h * 0.05, W = w - 2 * a, H = h - 2 * b, f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5a6468'), f.addColorStop(0.5, '#23282c'), f.addColorStop(1, '#40494c');
  (g.fillStyle = f), g.fillRect(a, b, W, H), (g.fillStyle = 'rgba(226,222,210,.45)'), g.fillRect(a + W * 0.08, b, W * 0.26, H), g.fillRect(a + W * 0.7, b, W * 0.22, H);
  (g.fillStyle = '#e8e6df'); for (let k = 0; k <= leaves; k++) g.fillRect(a + (W * k) / leaves - 2.5, b, 5, H); g.fillRect(a, b + H - 5, W, 5);
  (g.fillStyle = roll), g.fillRect(a, b, W, H * shut), (g.fillStyle = 'rgba(0,0,0,.28)'); for (let y = b; y < b + H * shut; y += 5) g.fillRect(a, y, W, 1.6);
};
const balcony = (f, u0, u1, y, out, slab, rail, thick = 0.2) => ({ boxes: [[f, u0, u1, y - thick, y + 0.05, 0, out, slab]], rails: [[f, u0, u1, y + 0.05, 0.95, out - 0.04, 'bars', rail], [`${f} ${u0}<`, 0, null, y + 0.05, 0.95, 0, 'bars', rail], [`${f} ${u1}>`, 0, null, y + 0.05, 0.95, 0, 'bars', rail]] });
const sides = (f, wall, list) => Object.fromEntries(list.flatMap(([u0, u1, out]) => [[`${f} ${u0}<`, { wall, from: [u0, 0], to: [u0, out] }], [`${f} ${u1}>`, { wall, from: [u1, out], to: [u1, 0] }]]));
const cooler = (f, u, y, o = 0) => [f, u, u + 0.85, y, y + 0.6, o, o + 0.32, 0xd3d2ca];
const FLOORS = [0, 1, 2, 3];
const plate = (g, w, h) => { ground(g, w, h, '#1f3f8a'), says(g, 'ΑΝΤΩΝΙΑΔΟΥ', w / 2, h * 0.52, w * 0.88, 'plain', h * 0.4, '#eef0f2'); };
/* The Πεδίον του Άρεως is what a driver sees on the whole other side: a dark wood. Its low wall and fence are missing, since nothing built may stand 20 m from its house. The two houses stand in one line, so each carries the piece before it. */
const wood = (a, n) => each(n, (k) => [['clear', 'E', a + 3.2 * k, 21.5, 2.6, 'tree'], ['thicket', 'E', a + 3.2 * k, 23.6, k % 3 ? 0.55 : 0.7], ...(k % 2 ? [['pine', 'E', a + 3.2 * k, 26.5 + (k % 3), k % 4 === 1 ? 1.3 : 1]] : [])]);

/* The brown house to the north */
const MUD = 0xa39282, DIM = 0x8a7a6d, PALE = 0xb9ab98, STEEL = 0xaab0ad;
function footLeft(g, w, h) {
  ground(g, w, h, '#8f7a68'); const r = dice(5), m = w / 6.3, Y = (y) => h - (y / 3.5) * h; grime(g, w, h, r);
  (g.fillStyle = '#8b8780'), g.fillRect(0, Y(1.75), w, h), grime(g, w, h, r, 20);
  // round the door of number 5
  (g.fillStyle = '#131416'); for (const [x, y, q] of [[0.35, 1.2, 0.55], [1.1, 1.5, 0.5], [1.75, 1.35, 0.55], [2.05, 0.7, 0.5]]) g.beginPath(), g.arc(x * m, Y(y), q * m, 0, 7), g.fill();
  (g.strokeStyle = '#d9d9d4'), (g.lineWidth = 3); for (const [x, y, q] of [[0.3, 1.2, 0.36], [1.85, 1.3, 0.38], [2.1, 0.62, 0.32]]) g.beginPath(), g.arc(x * m, Y(y), q * m, 0.4, 5.6), g.stroke();
  bars(g, 0.55 * m, Y(1.75), 0.95 * m, 1.75 * m, 5), (g.fillStyle = '#2c5c9a'), g.fillRect(1.25 * m, Y(2.6), 0.2 * m, 0.14 * m);
  bars(g, 3.35 * m, Y(1.35), 0.8 * m, 1.1 * m, 6);
  (g.fillStyle = '#121214'), g.beginPath(), g.moveTo(2.75 * m, Y(1.8)), g.lineTo(3.2 * m, Y(2.9)), g.lineTo(w, Y(2.65)), g.lineTo(w, Y(1.75)), g.fill();
  (g.fillStyle = '#8d1a2a'), g.fillRect(3.15 * m, Y(2.72), w, 1.02 * m), fat(g, 3.25 * m, Y(2.66), 3.1 * m, 0.9 * m, 4, '#a3202f', '#dcdad4', r);
  for (let k = 0; k < 6; k++) tag(g, (4.35 + 0.95 * (k % 2)) * m, Y(1.35 - 0.36 * Math.floor(k / 2)), 0.85 * m, 0.26 * m, ['#26282a', '#2f5a48', '#33353a'][k % 3], 2, r);
}
function footRight(g, w, h) {
  ground(g, w, h, '#93806c'); const r = dice(9), m = w / 6.31, Y = (y) => h - (y / 3.5) * h; grime(g, w, h, r);
  (g.fillStyle = '#8f8b83'), g.fillRect(0, Y(1.75), 3.3 * m, h), (g.fillStyle = '#8d1a2a'), g.fillRect(0, Y(2.6), 0.85 * m, 0.88 * m), fat(g, 0, Y(2.55), 0.8 * m, 0.8 * m, 1, '#a3202f', '#dcdad4', r);
  bars(g, 0.25 * m, Y(1.4), 1 * m, 1.15 * m, 7);
  fat(g, 1.55 * m, Y(2.15), 1.9 * m, 1.95 * m, 3, '#b6b7b2', '#b31f2c', r), (g.fillStyle = '#b6b7b2'), (g.strokeStyle = '#b31f2c'), (g.lineWidth = 6), g.beginPath(), g.ellipse(3.25 * m, Y(0.6), 0.33 * m, 0.42 * m, 0, 0, 7), g.fill(), g.stroke();
  (g.fillStyle = '#c9cac5'), g.beginPath(), g.ellipse(2.5 * m, Y(1.2), 0.42 * m, 0.78 * m, 0, 0, 7), g.fill(), (g.lineWidth = 4), g.stroke(), g.beginPath();
  for (const s of [-1, 1]) g.moveTo((2.5 + s * 0.3) * m, Y(1.5)), g.quadraticCurveTo((2.5 + s * 0.18) * m, Y(1.68), (2.5 + s * 0.06) * m, Y(1.48)); g.moveTo(2.5 * m, Y(1.45)), g.lineTo(2.44 * m, Y(1.05)), g.lineTo(2.56 * m, Y(1.05)), g.moveTo(2.68 * m, Y(0.75)), g.arc(2.5 * m, Y(0.75), 0.18 * m, 0, 7), g.stroke();
  (g.fillStyle = '#5b5d5b'), g.fillRect(3.85 * m, Y(1.05), 0.5 * m, 0.95 * m);
  for (let k = 0; k < 11; k++) tag(g, (3.75 + 0.85 * (k % 3)) * m, Y(2.05 - 0.4 * Math.floor(k / 3)), 0.7 * m, 0.27 * m, ['#2b2c2e', '#b5313a', '#2f8a72', '#3a4a86', '#8c8a34'][k % 5], 2.2, r);
}
const brown = {
  name: 'mayromataion-emmanouil brown', at: AT, seed: 3739, levels: 6, gf: 3.7, fh: 3.1, back: 1, first: 9, paint: MUD,
  ring: [[-21.93, -29.59, 2], [-9.53, -27.29, 1], [-12.9, -9.4, 1], [-25.3, -11.7, 0]],
  frames: { E: { wall: 1 }, S: { wall: 2 }, ...sides('E', 1, [[0.1, 2.7, 0.9], [6, 10.8, 1], [14, 18.1, 1.1]]), ...sides('S', 2, [[5.2, 8, 1.1]]), 'E south': { wall: 1, from: [0, 0], to: [0, 3.2] }, 'E north': { wall: 1, from: [18.2, 3.2], to: [18.2, 0] } },
  storeys: { 1: [[2.9, 'blind', { tint: DIM }], [13.6, 'blind'], [18.2, 'blind', { tint: DIM }]], 2: [[2.7, 'blind', { tint: 0x93806f }], [5, 'blind', { tint: 0x9d8b7a }], [8.2, 'blind', { tint: DIM }], [10.2, 'blind', { tint: 0x9d8b7a }], [12.61, 'blind', { tint: 0x93806f }]] },
  plain: [['E', 0, null, -0.8, 3.7, 0, DIM], ['S', 0, null, -0.8, 3.7, 0, 0x93806f]],
  panes: [['E', 7.3, 8.9, 0, 2.5, 0.04, DOOR]],
  boxes: [
    ...FLOORS.flatMap((k) => [[0.1, 2.7, 0.9], [6, 10.8, 1], [14, 18.1, 1.1]].flatMap(([a, z, out]) => balcony('E', a, z, 3.7 + 3.1 * k, out, PALE, STEEL).boxes)),
    ...FLOORS.flatMap((k) => balcony('S', 5.2, 8, 3.7 + 3.1 * k, 1.1, PALE, STEEL).boxes),
    ...FLOORS.flatMap((k) => [[3.45, 5.15], [11.35, 13.05]].map(([a, z]) => ['E', a - 0.1, z + 0.1, 4.52 + 3.1 * k, 4.62 + 3.1 * k, 0, 0.16, PALE])), ...FLOORS.flatMap((k) => [[3.4, 4.9], [8.4, 9.9]].map(([a, z]) => ['S', a - 0.1, z + 0.1, 4.52 + 3.1 * k, 4.62 + 3.1 * k, 0, 0.18, 0x6f655b])),
    ['E', 2.9, 13.6, 3.45, 3.66, 0, 0.1, PALE], ['E', 0, 18.2, 15.85, 16.15, 0, 1.15, PALE], ['S', 0, 12.61, 15.85, 16.15, 0, 0.4, PALE],
    ['S', 2.76, 2.88, 0, 15.8, 0, 0.12, 0xb8b4ab], ['S', 10.1, 10.22, 0, 15.8, 0, 0.12, 0xb8b4ab], cooler('S', 1.2, 4), cooler('S', 10.7, 3.6), cooler('E', 6.3, 7, 0.1), cooler('E', 14.3, 5.6, 0.1),
    // the roof of canes over the terrace
    ['E', 3, 13.4, 18.65, 18.75, -2, 0.3, 0x5b554c], ...[3.1, 6.5, 9.9, 13.2].map((u) => ['E', u, u + 0.08, 16.15, 18.65, 0.1, 0.2, 0x4a4742]),
    // the garden: a low wall with a fence on it
    ['E', 0, 7.2, -0.6, 0.75, 3, 3.25, 0xc2a989], ['E', 9.2, 14.2, -0.6, 0.75, 3, 3.25, 0xc2a989], ['E', 19.2, 19.9, -0.6, 3.7, 2.9, 3.6, 0xb9b2a4], ['E', 19.1, 20, 3.7, 3.85, 2.8, 3.7, 0xc9c3b6], ['E', 0, 0.25, -0.6, 0.85, 0, 3.25, 0xc2a989], ['E', 17.95, 18.2, -0.6, 0.75, 0, 3.25, 0xc2a989], ['E', 7.1, 7.35, -0.6, 2.2, 3, 3.25, 0xc2a989], ['E', 9.05, 9.3, -0.6, 2.2, 3, 3.25, 0xc2a989],
    ['E', 7.35, 9.05, 0.1, 1.2, 3.08, 3.14, 0x1d1f20],
  ],
  rails: [
    ...FLOORS.flatMap((k) => [[0.1, 2.7, 0.9], [6, 10.8, 1], [14, 18.1, 1.1]].flatMap(([a, z, out]) => balcony('E', a, z, 3.7 + 3.1 * k, out, PALE, STEEL).rails)), ...FLOORS.flatMap((k) => balcony('S', 5.2, 8, 3.7 + 3.1 * k, 1.1, PALE, STEEL).rails),
    ['E', 0, 18.2, 16.15, 0.95, 1.1, 'bars', STEEL], ['S', 0, 12.61, 16.15, 0.95, 0.35, 'bars', STEEL], ['E', 0.2, 7.1, 0.75, 1.25, 3.14, 'bars', 0x1d1f20], ['E', 9.3, 14.2, 0.75, 1.25, 3.14, 'bars', 0x1d1f20], ['E', 14.2, 18, 0.1, 2.3, 3.14, 'bars', 0x1d1f20], ['E', 7.35, 9.05, 1.2, 1, 3.12, 'bars', 0x1d1f20], ['E south', 0, null, 0.85, 1.2, 0.03, 'bars', 0x1d1f20],
  ],
  cloths: [['E', 14.1, 18.1, 15.6, 1.5, 0.45, 0xd9d6cc], ['E', 6.4, 10.4, 12.7, 1.2, 0.5, 0xc9c2b2]],
  hedges: [['E', 0.6, 7, 2.6, 1.85], ['E', 9.5, 14, 2.6, 1.85], ['E south', 0.4, 2.7, -0.4, 1.9], ['E', 1, 3.4, 1.4, 2.9], ['E', 10.5, 13, 1.5, 2.5], ['E', 16.6, 17.8, 1.2, 2.2]],
  boards: [
    ...FLOORS.flatMap((k) => [['E', 0.6, 1.95, 3.78 + 3.1 * k, 6.1 + 3.1 * k, 0.05, k % 2 ? 'doorShut' : 'door', 0.12], ['E', 7.2, 9.3, 3.78 + 3.1 * k, 6.1 + 3.1 * k, 0.05, k === 1 ? 'doorShut' : 'door', 0.12], ['E', 14.6, 15.9, 3.78 + 3.1 * k, 6.1 + 3.1 * k, 0.05, k === 2 ? 'door' : 'doorShut', 0.05], ['E', 16.4, 17.7, 3.78 + 3.1 * k, 6.1 + 3.1 * k, 0.05, 'door', 0.12],
      ['E', 3.45, 5.15, 4.62 + 3.1 * k, 6.1 + 3.1 * k, 0.05, k % 3 ? 'shut' : 'open', 0.1], ['E', 11.35, 13.05, 4.62 + 3.1 * k, 6.1 + 3.1 * k, 0.05, k === 3 ? 'open' : 'shut', 0.05],
      ['S', 3.4, 4.9, 4.62 + 3.1 * k, 6.1 + 3.1 * k, 0.05, k % 2 ? 'shut' : 'open', 0.1], ['S', 8.4, 9.9, 4.62 + 3.1 * k, 6.1 + 3.1 * k, 0.05, k === 1 ? 'open' : 'shut', 0.05], ['S', 5.9, 7.3, 3.78 + 3.1 * k, 6.1 + 3.1 * k, 0.05, k % 2 ? 'door' : 'doorShut', 0.1]]),
    ['E', 11.4, 13.3, 1, 2.6, 0.05, 'grille', 0.1], ['E', 3.6, 5.2, 1, 2.6, 0.05, 'grille', 0.1], ['E', 14.5, 15.9, 1, 2.6, 0.05, 'grille', 0.1], ['E', 14.9, 15.7, 0.9, 1.7, 3.2, 'garage'], ['E', 16.4, 17.2, 0.9, 1.7, 3.2, 'garage'], ['S', 11.85, 12.5, 3.05, 3.4, 0.07, 'plate'], ['S', 0.02, 6.3, 0, 3.5, 0.04, 'footLeft'], ['S', 6.3, 12.59, 0, 3.5, 0.04, 'footRight'], ['S', 3.4, 5, 2.62, 3.62, 0.06, 'shut'], ['S', 8.4, 10, 2.3, 3.62, 0.06, 'shut'],
  ],
  rounds: [['E', 19.55, 3.25, 0.28, 3.85, 4.4, 0xe9e7e0]],
  street: [
    ['clear', 'E', 3, 8.3, 1.5, 'tree'], ['clear', 'E', 22, 8.2, 1.5, 'tree'], ['clear', 'E', -2.4, 4.5, 1.5, 'tree'], ['clear', 'S', 0.1, 2.1, 1.5, 'tree'],
    ['mulberry', 'E', 9.4, 7.2, 1.4], ['mulberry', 'E', 14.8, 7.2, 1.15], ['mulberry', 'E', 22, 7.2, 1.1], ['mulberry', 'S', 6.6, 1.8, 1.05], ['mulberry', 'S', 12.1, 1.8, 0.7],
    ['bush', 'E', 11.5, 1.9, 1.5], ['bollard', 'S', 13.4, 2.5], ['bollard', 'S', 14.8, 2.5],
    ...wood(1, 6), ['pine', 'E', 11, 26, 1.8],
  ],
  pictures: { plate: [130, 70, plate], garage: [90, 90, (g, w, h) => { ground(g, w, h, '#1d1f20'); for (const [q, c] of [[0.48, '#b9323a'], [0.37, '#2c55a0']]) (g.fillStyle = c), g.beginPath(), g.arc(w / 2, h / 2, w * q, 0, 7), g.fill(); ['ΕΙΣΟΔΟΣ', 'ΕΞΟΔΟΣ', 'ΓΚΑΡΑΖ'].forEach((s, k) => says(g, s, w / 2, h * (0.34 + 0.17 * k), w * 0.58, 'plain', h * 0.14, '#eef0f2')); }], door: [120, 200, sash('#dcd8cd', '#5b3b30', 0.25, 2)], doorShut: [120, 200, sash('#dcd8cd', '#573a30', 0.96, 2)], open: [130, 120, sash('#dcd8cd', '#5b3b30', 0.2, 2)], shut: [130, 120, sash('#dcd8cd', '#503a33', 0.96, 2)], grille: [120, 110, (g, w, h) => { ground(g, w, h, '#d5d0c4'), bars(g, 8, 8, w - 16, h - 16, 10); }], footLeft: [630, 350, footLeft], footRight: [630, 350, footRight] },
};

/* The cream house to the south, with red walls behind its balconies */
const CREAM = 0xc6b69c, RED = 0x74262a, EDGE = 0xcfc5b2, IRON = 0x26282b, U1 = 4.2;
const EAST = [[0.3, 6.6, 1.1], [10, 17, 1.1]], NORTH = [[5, 9.4, 1.2], [18, 23.6, 1.2]], onE = (k) => (k ? EAST : [[0.3, 17, 1.1]]);
function porch(g, w, h) {
  ground(g, w, h, '#17181b'); const r = dice(21); (g.fillStyle = '#5d1b28'), g.fillRect(0, h * 0.08, w, h * 0.5); fat(g, 6, h * 0.1, w - 14, h * 0.8, 17, '#a5a3a6', '#7b2434', r);
}
const foot = (seed, big, wide) => (g, w, h) => {
  ground(g, w, h, '#a89780'); const r = dice(seed), m = w / wide; grime(g, w, h, r, 34);
  if (big) { g.lineCap = 'round'; for (const [col, d] of [['#1d2226', 0.56], ['#4a86b4', 0.48], ['#b4b1a8', 0.26]]) { (g.strokeStyle = col), (g.lineWidth = m * d); for (const [x, y, q, from, to] of [[1.95, 0.55, 0.62, -0.2, 3.5], [3.1, 0.66, 0.5, 2, 5.6], [4.05, 0.62, 0.45, 0.9, 5.2]]) g.beginPath(), g.arc(x * m, h * y, q * m, from, to), g.stroke(); } }
  for (let k = 0; k < 14; k++) tag(g, w * (0.02 + 0.9 * r()), h * (0.08 + 0.7 * r()), m * (0.6 + 0.6 * r()), h * 0.13, ['#25272a', '#b8433f', '#2b2d33', '#3f6f9a', '#4d4a48'][k % 5], 2.2, r);
};
const cream = {
  name: 'mayromataion-emmanouil cream', at: AT, seed: 2181, levels: 6, gf: U1, fh: 3.05, back: 1, first: 9, paint: CREAM,
  ring: [[-29.5, 19.4, 2], [-28.5, 14, 2], [-33, 13.1, 2], [-34, 18.6, 0], [-43.4, 16.9, 0], [-40.1, -1, 1], [-15.2, 3.5, 1], [-18.5, 21.4, 0]],
  frames: { N: { wall: 5 }, E: { wall: 6 }, ...sides('E', 6, [...EAST, ...onE(0)]), ...sides('N', 5, NORTH), 'E south': { wall: 6, from: [0, 0], to: [0, 3.2] }, 'E north': { wall: 6, from: [18.2, 3.2], to: [18.2, 0] }, porch: { wall: 5, from: [5.2, 0.8], to: [18.2, 0.8] } },
  storeys: { 6: [[0.3, 'blind'], [6.6, 'blind', { tint: RED }], [10, 'blind', { tint: 0xd2c8b6 }], [17, 'blind', { tint: RED }], [18.2, 'blind']], 5: [[5, 'blind'], [8.6, 'blind', { tint: RED }], [18, 'blind'], [23.4, 'blind', { tint: RED }], [25.3, 'blind']] },
  plain: [['E', 0, null, -0.8, U1, 0, 0xb5a58c], ['N', 0, null, -0.8, U1, 0, 0xb3a38b]],
  panes: [['E', 7.6, 10, 0, 2.5, 0.04, DOOR]],
  boxes: [
    ...FLOORS.flatMap((k) => onE(k).flatMap(([a, z, o]) => balcony('E', a, z, U1 + 3.05 * k, o, EDGE, IRON).boxes)), ...FLOORS.flatMap((k) => NORTH.flatMap(([a, z, o]) => balcony('N', a, z, U1 + 3.05 * k, o, EDGE, IRON).boxes)),
    ['N', 4.9, 23.6, U1 - 0.25, U1 + 0.04, 0, 0.7, EDGE], ['N', 0, 25.3, 16.2, 16.45, 0, 1.25, EDGE], ['E', 0, 18.2, 16.21, 16.44, 0, 1.25, EDGE],
    ...FLOORS.flatMap((k) => [[9.7, 11.6], [13.6, 15.5], [1.9, 3.2]].map(([a, z]) => ['N', a - 0.08, z + 0.08, U1 + 0.8 + 3.05 * k, U1 + 0.9 + 3.05 * k, 0, 0.12, EDGE])),
    ['N', 5.2, 18.2, -0.6, 1.15, 0, 0.78, 0xa89780], ['N', 5.2, 18.2, 1.15, 2.4, 0.6, 0.78, 0x17181b], ['N', 18.2, 23.4, 0.95, 1.55, 0, 0.1, 0xb9ad98], ['N', 24.9, 25.05, 0, 16, 0, 0.12, 0xa79c8c], ['N', 4.85, 4.97, 0, 16, 0, 0.12, 0xbcae97],
    cooler('N', 5, 3), cooler('N', 16.6, 6.8), cooler('N', 2, 8.1), cooler('E', 4.8, 4.3, 0.2), cooler('E', 12.4, 7.4, 0.2),
    ['E', 0, 18.2, -0.6, 0.8, 3, 3.25, 0xa8987f], ['E', 0, 0.25, -0.6, 0.8, 0, 3.25, 0xa8987f], ['E', 17.95, 18.2, -0.6, 0.8, 0, 3.25, 0xa8987f],
    ['E', 1.5, 16.6, 18.4, 18.5, -1.5, 0.6, 0xb9a98c],
  ],
  rails: [
    ...FLOORS.flatMap((k) => onE(k).flatMap(([a, z, o]) => balcony('E', a, z, U1 + 3.05 * k, o, EDGE, IRON).rails)), ...FLOORS.flatMap((k) => NORTH.flatMap(([a, z, o]) => balcony('N', a, z, U1 + 3.05 * k, o, EDGE, IRON).rails)),
    ['N', 0, 25.3, 16.45, 1, 1.2, 'bars', IRON], ['E', 0, 18.2, 16.45, 1, 1.2, 'bars', IRON], ['porch', 0, null, 2.4, 0.6, -0.05, 'bars', IRON], ['E', 0.2, 18, 0.8, 1.2, 3.14, 'bars', IRON], ['E north', 0, null, 0.8, 1.2, 0.03, 'bars', IRON], ['N', 18.6, 22.9, 0, 1, 0.75, 'bars', 0x5d7a60],
  ],
  cloths: [['N', 18.2, 23.4, 10, 1.3, 0.5, 0xc9bda6], ['E', 10.3, 16.8, 13.1, 1.2, 0.5, 0xc9bda6]],
  hedges: [['E', 0.6, 17.7, 2.6, 2.1], ['E north', 0.4, 2.8, -0.4, 2.6], ['E', 1.2, 6.5, 1.3, 2.9], ['E', 11, 17.4, 1.3, 3.3]],
  boards: [
    ...FLOORS.flatMap((k) => { const y = U1 + 0.07 + 3.05 * k, w = U1 + 0.9 + 3.05 * k, t = U1 + 2.4 + 3.05 * k; return [
      ['E', 0.9, 2.7, y, t, 0.05, k % 2 ? 'doorShut' : 'door', 0.12], ['E', 4, 5.9, y, t, 0.05, k === 2 ? 'door' : 'doorShut', 0.05], k ? ['E', 7.1, 9.5, w, t, 0.05, k === 2 ? 'slats' : 'wide', 0.12] : ['E', 7.2, 9.4, y, t, 0.05, 'door', 0.15], ['E', 10.9, 12.8, y, t, 0.05, k % 2 ? 'door' : 'doorShut', 0.1], ['E', 14.2, 16.1, y, t, 0.05, 'doorShut'],
      ['N', 6.1, 7.7, y, t, 0.05, k ? 'door' : 'doorShut', 0.1], ['N', 9.7, 11.6, w, t, 0.05, k % 2 ? 'wide' : 'slats', 0.1], ['N', 13.6, 15.5, w, t, 0.05, k === 1 ? 'slats' : 'wide', 0.1], ['N', 1.9, 3.2, w, t, 0.05, k === 1 ? 'slats' : 'wide', 0.08], ['N', 18.6, 20.1, y, t, 0.05, k ? 'door' : 'gate', 0.1], ['N', 20.9, 22.7, y, t, 0.05, k ? 'doorShut' : 'gate', 0.05]]; }),
    ...[[1.8, 3.2], [6.2, 7.9], [10.5, 12.2], [14.1, 16], [18.5, 20.5], [21.5, 23.4]].map(([a, z]) => ['N', a, z, 1.65, 3.25, 0.07, 'dark']),
    ['N', 0.02, 4.8, 0, 3.3, 0.04, 'blue'], ['porch', 0.02, 12.98, 1.18, 2.38, 0.03, 'porch'], ['porch', 0.02, 12.98, 0, 1.12, 0.03, 'low'], ['N', 18.3, 24.8, 0, 3.4, 0.04, 'far'], ['N', 19.6, 22.2, 0.97, 1.53, 0.13, 'flame'], ['N', 1.1, 1.75, 3.3, 3.65, 0.07, 'plate'],
  ],
  street: [
    ['clear', 'N', 4.3, 2.6, 1.5, 'tree'], ['clear', 'N', 21.3, 3, 1.5, 'tree'], ['clear', 'E', 3.3, 8.2, 1.5, 'tree'], ['clear', 'E', 12.8, 8.2, 1.5, 'tree'], ['clear', 'E', 20.7, 4.2, 1.5, 'tree'],
    ['mulberry', 'E', 11.9, 7.2, 1.7], ['mulberry', 'E', 6.2, 7.2, 1.2], ['mulberry', 'E', 18, 7.2, 1], ['mulberry', 'E', -3.5, 7.2, 1.2], ['mulberry', 'E', -9.7, 7.2, 1.6], ['mulberry', 'N', 3.6, 1.7, 0.9], ['mulberry', 'N', 13.2, 1.7, 0.85],
    ...[2, 5, 12.2, 14.8].map((u) => ['thicket', 'E', u, 1.7, 0.45]), ...[14, 16, 18].map((u) => ['bollard', 'E', u, 8.1]), ...each(8, (k) => [['bollard', 'E', 17 + 2 * k, 19]]),
    ...wood(-11, 14), ...[19.6, 24.6, 27].map((u) => ['cypress', 'E', u, 25.2, 1.4]),
  ],
  pictures: { plate: [130, 70, plate], flame: [260, 56, (g, w, h) => { ground(g, w, h, '#b9ad98'), fat(g, 4, 3, w - 12, h - 6, 5, '#e0a52c', '#b3261f', dice(14)); }], door: [120, 180, sash('#d8d2c4', '#6d5b4c', 0.3, 2)], doorShut: [120, 180, sash('#d8d2c4', '#6a5648', 0.97, 2)], wide: [150, 100, sash('#ddd8cc', '#8c8478', 0.15, 3)], slats: [150, 100, sash('#ddd8cc', '#7d756b', 0.92, 3)], dark: [130, 120, sash('#c9bfae', '#33201c', 0.98, 1)],
    gate: [120, 180, (g, w, h) => { ground(g, w, h, '#1d1719'), (g.strokeStyle = '#cfcdc6'), (g.lineWidth = 2.5); for (let x = 0; x <= w; x += 12) g.beginPath(), g.moveTo(x, 0), g.lineTo(x, h), g.stroke(); for (let y = 8; y < h; y += 20) for (let x = 0; x < w; x += 12) g.beginPath(), g.moveTo(x, y), g.lineTo(x + 12, y + 14), g.stroke(); g.strokeRect(2, 2, w - 4, h - 4); }],
    blue: [360, 248, foot(31, true, 4.78)], porch: [700, 65, porch], low: [560, 48, foot(77, false, 13)], far: [390, 204, foot(12, false, 6.5)] },
};

/* The university */
const LIME = 0xd6d0c3, AXES = each(16, (k) => [1.9 + 3.4 * k]);
/** One of the long windows, over four storeys: blue panes in green bars, and a green panel at each floor. */
function long(g, w, h) {
  ground(g, w, h, '#2e6a58'); const r = dice(3), s = h / 4;
  for (let k = 0; k < 4; k++) { for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) (g.fillStyle = ['#39496b', '#47587c', '#2f3b56', '#8fa0ae'][Math.floor(3.4 * r())]), g.fillRect(3 + (i * (w - 3)) / 3, k * s + 3 + (j * s * 0.74) / 4, (w - 3) / 3 - 3, (s * 0.74) / 4 - 3); (g.fillStyle = '#4b8f79'), g.fillRect(3, k * s + s * 0.77, w - 6, s * 0.2); }
}
const cross = (rows) => (g, w, h) => { ground(g, w, h, '#1f4a3f'); for (let i = 0; i < 3; i++) for (let j = 0; j < rows; j++) { const x = 5 + (i * (w - 5)) / 3, y = 5 + (j * (h - 5)) / rows, a = (w - 5) / 3 - 5, b = (h - 5) / rows - 5; (g.fillStyle = ['#1a2422', '#22302f', '#3d4a5a'][(i + j) % 3]), g.fillRect(x, y, a, b); if (rows > 3) (g.strokeStyle = 'rgba(90,130,116,.7)'), (g.lineWidth = 1.5), g.beginPath(), g.moveTo(x, y), g.lineTo(x + a, y + b), g.moveTo(x + a, y), g.lineTo(x, y + b), g.stroke(); } };
const roller = (seed) => (g, w, h) => { ground(g, w, h, '#3a423f'), (g.fillStyle = '#1f4a3f'), g.fillRect(0, 0, w, h * 0.1), (g.fillStyle = 'rgba(0,0,0,.35)'); for (let y = h * 0.1; y < h; y += 5) g.fillRect(0, y, w, 1.8); const r = dice(seed); for (let k = 0; k < 4; k++) tag(g, w * (0.08 + 0.1 * r()), h * (0.42 + 0.13 * k), w * 0.7, h * 0.13, ['#b9bcb8', '#8a5560', '#5c9c98', '#a9aca8'][k], 2.5, r); };
/** The name in two languages with the head of the seal between them. */
function seal(g, w, h) {
  ground(g, w, h, '#d6d0c3'); (g.fillStyle = '#3c4a58'), g.fillRect(w * 0.46, h * 0.06, w * 0.09, h * 0.88), (g.fillStyle = '#a9b4bb'), g.beginPath(), g.ellipse(w * 0.505, h * 0.44, w * 0.026, h * 0.24, 0, 0, 7), g.fill(), g.fillRect(w * 0.49, h * 0.6, w * 0.035, h * 0.24);
  [['ΟΙΚΟΝΟΜΙΚΟ', 'ATHENS UNIVERSITY'], ['ΠΑΝΕΠΙΣΤΗΜΙΟ', 'OF ECONOMICS'], ['ΑΘΗΝΩΝ', 'AND BUSINESS']].forEach((l, k) => l.forEach((t, i) => says(g, t, w * (i ? 0.78 : 0.22), h * (0.2 + 0.3 * k), w * 0.4, 'plain', h * 0.25, '#4b4d4c')));
}
const school = {
  name: 'mayromataion-emmanouil school', at: AT, seed: 3737, levels: 7, gf: 5, fh: 3.47, back: 0, first: 9, paint: LIME,
  ring: [[-73.3, -40.4, 1], [-73.2, -41.1, 2], [-70, -40.5, 1], [-69.2, -44.7, 2], [-61.7, -43.2, 2], [-62.6, -39, 2], [-38.3, -34.1, 2], [-37.3, -39, 2], [-26.8, -36.9, 1], [-27.6, -32.9, 2], [-21.6, -31.7, 0], [-25.3, -11.7, 1], [-80.6, -23.1, 1], [-76.9, -41.2, 2]],
  frames: { S: { wall: 11 }, W: { wall: 12 }, a: { wall: 0 }, b: { wall: 2 }, c: { wall: 8 } },
  storeys: { 0: [[0.71, 'blind']], 2: [[4.28, 'blind']], 8: [[4.08, 'blind']], 11: [[14.1, 'blind'], [28.2, 'blind'], [42.3, 'blind'], [56.46, 'blind']], 12: [[18.47, 'blind']] },
  plain: ['S', 'W', 'a', 'b', 'c'].map((f) => [f, 0, null, -0.8, 5, 0, LIME]),
  panes: [],
  boxes: [
    ...each(17, (k) => [['S', Math.max(0, 1.15 + 3.4 * k - 2.2 + (k ? 0.35 : 0)), k === 16 ? 54.2 : 0.95 + 3.4 * k, 11.8, 23.2, 0, 0.28, LIME]]), ['S', 0, 54.2, 23.2, 25.8, 0, 0.28, LIME], ['S', 0, 54.2, 9.3, 11.8, 0, 0.28, LIME], ['S', 0, 56.46, 9.1, 9.18, 0, 0.3, 0xb5afa3], ['S', 0, 56.46, 25.7, 25.95, -0.1, 0.34, 0xc4beb1],
    // the gas pipe and its cupboard
    ['S', 54.4, 56, -0.3, 1, 0, 0.45, 0xa9a49a], ['S', 53.8, 53.98, 0, 1.4, 0.15, 0.33, 0xcaa765], ['S', 53.8, 55.6, 1.4, 1.58, 0.15, 0.33, 0xcaa765], ['S', 55.42, 55.6, 1, 1.4, 0.15, 0.33, 0xcaa765],
  ],
  boards: [
    ...AXES.map((u) => ['S', u - 0.95, u + 0.95, 11.8, 23.2, 0.05, 'long', 0.06]), ...AXES.map((u) => ['S', u - 1.05, u + 1.05, 6.4, 8.7, 0.05, 'middle', 0.06]), ...AXES.map((u, k) => ['S', u - 1.05, u + 1.05, k === 11 || k === 12 ? 0 : 0.5, 3.9, 0.05, k === 11 ? 'left' : k === 12 ? 'right' : 'grid']),
    ['S', 38.6, 43.4, 4.35, 5.75, 0.05, 'seal'], ...[2.6, 7, 11.4, 15.8].flatMap((u) => [['W', u - 0.95, u + 0.95, 11.8, 23.2, 0.05, 'long', 0.06], ['W', u - 1.05, u + 1.05, 0.5, 3.9, 0.05, 'grid']]),
  ],
  pictures: { long: [72, 400, long], middle: [120, 130, cross(3)], grid: [120, 190, cross(5)], left: [130, 230, roller(8)], right: [130, 230, roller(17)], seal: [480, 140, seal] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_18': { 3739: brown, 3737: school }, '17_19': { 2181: cream } };
