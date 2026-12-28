// 3ης Σεπτεμβρίου with Κοδριγκτώνος. Measured on Mapillary 795602918616900, 2851376111665836, 117303381381047, 642896647738222, 620758343342542, 950135346064819, 598897535375148, 3689041874659112
// and 924044365348409 (June 2023), and on 667493160986975, 559375105499016, 1033561280607289 (April 2022), 774163260470281 and 1074509786759689 (August 2022) for what cars and trees hid later.
// The block on the south-west stands 3 m further back from Κοδριγκτώνος than the map has it: only so do its shops fall in the same place from two cameras.
// The block with the pet shop is 3 m longer than on the map, and its neighbour begins that much later.
import { BIG, CLOTHES, DOOR, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-342, -2252];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const IRON = 0x24262a;
const N = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
const roller = (col, dark, tag) => (g, w, h) => {
  ground(g, w, h, col), (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2);
  if (tag) { const r = dice(7); (g.lineCap = 'round'), (g.lineJoin = 'round'); for (const [c, b] of [['#e4e2ea', 13], [tag, 8]]) { const q = dice(9); (g.strokeStyle = c), (g.lineWidth = b); for (let k = 0; k < 4; k++) g.beginPath(), g.ellipse(w * (0.17 + 0.22 * k), h * (0.42 + 0.1 * q()), w * 0.08, h * (0.16 + 0.08 * q()), q(), 0, 5 + q()), g.stroke(); } (g.strokeStyle = '#e4e2ea'), (g.lineWidth = 2); for (let k = 0; k < 9; k++) g.beginPath(), g.moveTo(w * r(), h * 0.85), g.lineTo(w * r(), h * (0.75 + 0.2 * r())), g.stroke(); }
};
const net = (back, wire) => (g, w, h) => { ground(g, w, h, back); (g.strokeStyle = wire), (g.lineWidth = 1.3), g.beginPath(); for (let x = -h; x < w; x += 9) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); };
/** Plaster cut like courses of stone. tags: scribbles in red and black, [x, y] as parts of the whole. */
const courses = (col, dark, light, n, tags = []) => (g, w, h) => {
  ground(g, w, h, col); for (let k = 1; k < n; k++) (g.fillStyle = dark), g.fillRect(0, (h * k) / n, w, 2), (g.fillStyle = light), g.fillRect(0, (h * k) / n + 2, w, 1);
  const r = dice(23); for (const [x, y, c] of tags) { (g.strokeStyle = c), (g.lineWidth = 1.5), g.beginPath(), g.moveTo(w * x, h * y); for (let k = 0; k < 11; k++) g.lineTo(w * x + k * 4, h * (y - 0.05 + 0.1 * r())); g.stroke(); }
};

/** The short open side of a balcony: a hand rail on four bars. */
const side = (f, u, y) => [[f, u, u + 0.04, y + 0.87, y + 0.92, 0, 0.9, IRON], ...[0.15, 0.4, 0.65, 0.86].map((o) => [f, u, u + 0.03, y, y + 0.87, o, o + 0.03, IRON])];
/** A tall window with its two shutters folded back. */
const casement = (leaf) => (g, w, h) => {
  ground(g, w, h, leaf), (g.fillStyle = 'rgba(40,40,40,.28)'); for (let y = 6; y < h - 6; y += 6) g.fillRect(3, y, w * 0.2, 2), g.fillRect(w * 0.78, y, w * 0.2, 2);
  (g.fillStyle = '#e2ddd2'), g.fillRect(w * 0.23, 0, w * 0.54, h), (g.fillStyle = '#3a4247'); for (const x of [0.27, 0.52]) g.fillRect(w * x, h * 0.03, w * 0.21, h * 0.2), g.fillRect(w * x, h * 0.27, w * 0.21, h * 0.7);
};

const GREEN = '#8fc098';
/** Green doors of two leaves with a light above. */
function leaves(g, w, h) {
  ground(g, w, h, GREEN), (g.fillStyle = '#5d6f6c'), g.fillRect(w * 0.1, h * 0.04, w * 0.8, h * 0.16), (g.fillStyle = '#6fa37b'), g.fillRect(0, h * 0.23, w, 4);
  for (const x of [0.1, 0.54]) (g.fillStyle = '#3d4a4a'), g.fillRect(w * x, h * 0.3, w * 0.36, h * 0.4), (g.fillStyle = 'rgba(215,228,224,.35)'), g.fillRect(w * (x + 0.05), h * 0.32, w * 0.12, h * 0.36), (g.strokeStyle = '#68a078'), (g.lineWidth = 2), g.strokeRect(w * x, h * 0.75, w * 0.36, h * 0.2), g.beginPath(), g.moveTo(w * x, h * 0.85), g.lineTo(w * (x + 0.18), h * 0.75), g.lineTo(w * (x + 0.36), h * 0.85), g.lineTo(w * (x + 0.18), h * 0.95), g.closePath(), g.stroke();
  (g.fillStyle = '#5f9870'), g.fillRect(w * 0.49, h * 0.25, 3, h * 0.75);
}
function music(g, w, h) {
  ground(g, w, h, '#1f2226'); (g.textAlign = 'center');
  [...'ΩΔΕΙΟ'].forEach((c, k) => says(g, c, w * 0.29, h * (0.12 + 0.075 * k), w * 0.3, 'slab', h * 0.075, '#eceae4')), [...'ΑΛΦΑ'].forEach((c, k) => says(g, c, w * 0.68, h * (0.17 + 0.075 * k), w * 0.3, 'slab', h * 0.075, '#eceae4'));
  (g.fillStyle = '#b98f68'), g.beginPath(), g.arc(w * 0.48, h * 0.58, w * 0.4, 0, 7), g.fill(), (g.strokeStyle = '#7a5838'), (g.lineWidth = 2), g.beginPath(), g.arc(w * 0.48, h * 0.58, w * 0.26, 0, 5), g.stroke();
  (g.fillStyle = '#c9c9c4'); for (let k = 0; k < 7; k++) g.fillRect(w * 0.12, h * (0.74 + 0.032 * k), w * (k % 2 ? 0.76 : 0.6), 3);
}
const PINK = 0xcfb2af, PALE = 0xcdc4c4, CREAMY = 0xd6d1c8;
const F3 = [5, 9.1, 13.2], doorsK = [1.75, 6.05, 10.45, 15.05, 19.85], midK = [2.45, 6.65, 11.2, 15.8, 20.5], midS = [2.6, 5.7, 8.8, 12];
const pinkWindows = (f, mids, tall) => F3.flatMap((y, s) => mids.map((u, k) => [f, u - 0.6, u + 0.6, y + (tall(k) ? 0.15 : 0.9), y + 3, 0.05, 'casement', (k + 2 * s) % 4 ? 0 : 0.1]));
const surrounds = (f, mids) => F3.flatMap((y) => mids.flatMap((u) => [[f, u - 0.85, u - 0.63, y + 0.15, y + 3.05, 0, 0.1, CREAMY], [f, u + 0.63, u + 0.85, y + 0.15, y + 3.05, 0, 0.1, CREAMY], [f, u - 0.95, u + 0.95, y + 3.05, y + 3.3, 0, 0.2, CREAMY]]));
/** A balcony on two brackets: slab, front railing and its two short sides. */
const balcony = (f, a, z, y) => [[f, a, z, y - 0.02, y + 0.18, 0, 0.95, CREAMY], [f, a + 0.3, a + 0.55, y - 0.5, y - 0.02, 0, 0.6, CREAMY], [f, z - 0.55, z - 0.3, y - 0.5, y - 0.02, 0, 0.6, CREAMY], ...side(f, a, y + 0.18), ...side(f, z - 0.04, y + 0.18)];
const balK = [[5, 8.3], [9.6, 12.9], [14.2, 17.5]], balS = [[4.7, 9.9], [7.4, 10.1], [7.4, 10.1]];
const pink = {
  name: 'septemvriou-kodrigktonos pink', at: AT, seed: 22486, levels: 4, gf: 5, fh: 4.1, back: 0, first: 9, sun: false, paint: PALE, slab: [0.2, CREAMY],
  ring: [[25.4, -16.9, 2], [25, -14.5, 2], [27.9, -14, 2], [28.3, -16.4, 0], [35.2, -15.3, 0], [32.8, -1.3, 1], [10.3, -5.1, 1], [12.6, -19, 0]],
  frames: { K: { wall: 5 }, S: { wall: 6 } },
  storeys: { 5: [[22.82, 'blind']], 6: [[14.09, 'blind']] },
  plain: [['K', 0, null, -0.8, 5, 0, PINK], ['S', 0, null, -0.8, 5, 0, PINK]],
  boxes: [
    ...['K', 'S'].flatMap((f) => { const L = f === 'K' ? 22.82 : 14.09; return [[f, 0, L, 4.72, 4.98, 0, 0.3, CREAMY], [f, 0, L, 12.85, 13.1, 0, 0.3, CREAMY], [f, 0, L, 16.45, 16.7, 0, 0.18, CREAMY], [f, 0, L, 17.05, 17.35, 0, 1.15, 0xc9c1b6], [f, 0, L, -0.8, 0.45, 0, 0.1, 0xc4a5a2]]; }),
    ...surrounds('K', midK), ...surrounds('S', midS),
    ...F3.flatMap((y) => balK.flatMap(([a, z]) => balcony('K', a, z, y))), ...F3.flatMap((y, k) => balcony('S', ...balS[k], y)),
    ['S', 1.8, 2.1, -0.8, 4.2, 0, 0.18, 0xc9c0b0], ['S', 3.65, 3.95, -0.8, 4.2, 0, 0.18, 0xc9c0b0], ['S', 1.7, 4.05, 3.85, 4.25, 0, 0.26, 0xc9c0b0],
    ['K', 0.25, 1.15, 5.75, 8.72, 0.02, 0.1, 0x1f2226],
  ],
  rails: [...F3.flatMap((y) => balK.map(([a, z]) => ['K', a, z, y + 0.18, 0.92, 0.92, 'ornate', IRON])), ...F3.map((y, k) => ['S', ...balS[k], y + 0.18, 0.92, 0.92, 'ornate', IRON])],
  cloths: [['K', 19.6, 21.5, 4.2, 0.9, 0.5, 0x4c5552], ['S', 5, 6.7, 4.2, 0.9, 0.5, 0x3a4441]],
  boards: [...pinkWindows('K', midK, (k) => k > 0 && k < 4), ...pinkWindows('S', midS, (k) => k === 1 || k === 2), ['K', 0.02, 22.8, 0.46, 4.7, 0.05, 'courses'], ['S', 4, 14.07, 0.46, 4.7, 0.05, 'coursesS'], ...doorsK.map((u, k) => ['K', u - (k ? 0 : 0.05), u + 1.35 + (k ? 0 : 0.35), 0.1, 3.95, 0.12, 'leaves', 0.05]), ...[5.2, 8.15, 11.35].map((u) => ['S', u, u + 1.35, 0.1, 3.95, 0.12, 'leaves', 0.05]),
    ['S', 2.1, 3.65, 0, 3.85, 0.06, 'portal'], ['K', 0.25, 1.15, 5.75, 8.72, 0.13, 'music', 0.12], ['K', 0.1, 0.65, 3.3, 3.75, 0.09, 'plaque']],
  pictures: {
    courses: [640, 119, courses('#cfb2af', '#ae8e8b', '#dcc5c2', 9)], coursesS: [283, 119, courses('#cfb2af', '#ae8e8b', '#dcc5c2', 9)], leaves: [110, 300, leaves], casement: [84, 190, casement('#a9a7a8')], music: [104, 343, music], plaque: plate(66, 54, '#2f5488', [['', 0.5, 'plain', 10, '#fff']]),
    portal: [130, 300, (g, w, h) => { ground(g, w, h, '#201f20'), (g.fillStyle = '#3b3633'), g.fillRect(w * 0.08, h * 0.25, w * 0.38, h * 0.72), g.fillRect(w * 0.54, h * 0.25, w * 0.38, h * 0.72), (g.fillStyle = '#8c6a35'), g.fillRect(w * 0.12, h * 0.3, w * 0.3, h * 0.4); }],
  },
  street: [['clear', 'S', 12.5, 4.7, 2, 'tree'], ['mulberry', 'S', 4.1, 3, 1.25], ['mulberry', 'S', 10.4, 3, 1], ['mulberry', 'K', 12.2, 1.4, 0.95], ['mulberry', 'K', 22.1, 1.4, 1], ['bollard', 'S', 13.2, 3.2], ['bollard', 'S', 6.2, 3.2]],
};

const BUFF = 0xd0c29c, BUFFER = 0xdbd1b4;
const midW = [0.95, 3.3, 5.8, 9, 11.9], midE = [1.9, 5, 7.9], F2 = [5, 9.1];
const frameOf = (f, mids) => F2.flatMap((y) => mids.flatMap((u) => [[f, u - 0.8, u - 0.6, y + 0.3, y + 3, 0, 0.1, BUFFER], [f, u + 0.6, u + 0.8, y + 0.3, y + 3, 0, 0.1, BUFFER], [f, u - 0.9, u + 0.9, y + 3, y + 3.22, 0, 0.18, BUFFER]]));
const buff = {
  name: 'septemvriou-kodrigktonos buff', at: AT, seed: 11957, levels: 3, gf: 5, fh: 4.1, back: 0, first: 9, sun: false, paint: BUFF, slab: [0.2, BUFFER],
  ring: [[-18.9, -21.2, 0], [-5.8, -18.7, 1], [-7.8, -8, 1], [-20.9, -10.4, 0]],
  frames: { E: { wall: 1 }, W: { wall: 2 } },
  storeys: { 1: [[10.88, 'blind']], 2: [[13.31, 'blind']] },
  // the last metre and a half towards the north belong to the grey neighbour, which the map cuts elsewhere
  plain: [['E', 0, 9.3, -0.8, 5, 0, BUFF], ['E', 9.3, null, -0.8, 13.2, 0.03, 0x9fa3a3], ['W', 0, null, -0.8, 5, 0, BUFF]],
  boxes: [
    ...[['E', 9.3], ['W', 13.31]].flatMap(([f, L]) => [[f, 0, L, 4.7, 4.95, 0, 0.22, BUFFER], [f, 0, L, 8.85, 9.05, 0, 0.12, BUFFER], [f, 0, L, 12.55, 12.75, 0, 0.12, BUFFER], [f, 0, L, 13, 13.3, 0, 0.8, BUFFER], [f, 0, L, -0.8, 1, 0, 0.08, 0xc4b68f]]),
    ...N(4, (k) => [['W', 0.5 + 3.5 * k, 1.9 + 3.5 * k, 13.3, 13.75, -0.4, 0, BUFFER]]), ...N(2, (k) => [['E', 1 + 4.5 * k, 2.6 + 4.5 * k, 13.3, 13.75, -0.4, 0, BUFFER]]),
    ...frameOf('W', midW), ...frameOf('E', midE),
    ...F2.flatMap((y) => [['W', 7.7, 10.3, y - 0.02, y + 0.16, 0, 0.9, BUFFER], ...side('W', 7.7, y + 0.16), ...side('W', 10.26, y + 0.16), ['E', 0.8, 3, y - 0.02, y + 0.16, 0, 0.9, BUFFER], ...side('E', 0.8, y + 0.16), ...side('E', 2.96, y + 0.16)]),
    ['W', 0.02, 0.2, -0.8, 3.9, 0, 0.16, BUFFER], ['W', 1.6, 1.8, -0.8, 3.9, 0, 0.16, BUFFER], ['W', 0, 1.82, 3.95, 4.15, 0, 0.22, BUFFER], ['W', 0.1, 1.7, 3.5, 3.56, 0, 0.7, 0x2a2b2d],
    ['W', 2, 2.7, 4.12, 4.62, 0, 0.35, 0xd5d5d0], ['W', 2.5, 4.2, 2.1, 2.22, 0, 0.4, 0xb79b6c],
  ],
  rails: F2.flatMap((y) => [['W', 7.7, 10.3, y + 0.16, 0.94, 0.88, 'ornate', IRON], ['E', 0.8, 3, y + 0.16, 0.94, 0.88, 'ornate', IRON]]),
  boards: [...F2.flatMap((y, s) => [...midW.map((u, k) => ['W', u - 0.58, u + 0.58, y + (u === 9 ? 0.2 : 0.75), y + 2.95, 0.05, 'casementB', (k + s) % 3 ? 0 : 0.1]), ...midE.map((u, k) => ['E', u - 0.58, u + 0.58, y + (u === 1.9 ? 0.2 : 0.75), y + 2.95, 0.05, 'casementB', (k + s) % 3 ? 0 : 0.1])]), ['W', 0.02, 13.3, 1, 4.7, 0.05, 'stone'], ['E', 0.02, 9.28, 1, 4.7, 0.05, 'stoneE'], ['W', 0.2, 1.6, 0, 3.9, 0.12, 'arch'], ['W', 2.75, 3.95, 2.25, 4.1, 0.1, 'grille'], ['W', 5.15, 6.2, 2.25, 4.1, 0.1, 'grille'],
    ...[2.6, 9.3].map((u) => ['W', u, u + 0.95, 0.35, 0.85, 0.11, 'cellar']), ...[0.8, 3.9, 5.4].map((u) => ['E', u, u + 0.9, 0.35, 0.85, 0.11, 'cellar']), ['E', 7.4, 8.5, 0, 3.4, 0.1, 'dark'], ['W', 12.4, 13.05, 3.2, 3.75, 0.09, 'plaque2'], ['E', 0.1, 0.7, 3.2, 3.75, 0.09, 'plaque2'], ['E', 9.45, 10.7, 2.3, 3.9, 0.08, 'greyWindow'], ['E', 9.45, 10.7, 6.2, 7.9, 0.08, 'greyWindow'], ['E', 9.45, 10.7, 10.3, 12, 0.08, 'greyWindow']],
  pictures: {
    stone: [400, 111, courses('#d0c29c', '#ab9d77', '#dfd4b4', 9)], stoneE: [370, 148, courses('#d0c29c', '#ab9d77', '#dfd4b4', 9, [[0.03, 0.72, '#2b2a2c'], [0.14, 0.86, '#a24a58'], [0.2, 0.8, '#a24a58'], [0.42, 0.85, '#a24a58']])],
    arch: [112, 300, (g, w, h) => { ground(g, w, h, '#e6d8b0'), (g.fillStyle = '#1c1b1d'), g.beginPath(), g.moveTo(w * 0.06, h * 0.96), g.lineTo(w * 0.06, h * 0.2), g.arc(w / 2, h * 0.2, w * 0.44, Math.PI, 0), g.lineTo(w * 0.94, h * 0.96), g.fill(), (g.strokeStyle = '#4a4646'), (g.lineWidth = 2); for (const x of [0.14, 0.54]) for (const y of [0.26, 0.6]) g.strokeRect(w * x, h * y, w * 0.32, h * 0.3); (g.fillStyle = '#cbbd98'), g.fillRect(0, h * 0.96, w, h * 0.04); }],
    casementB: [84, 170, casement('#8d8672')], grille: [90, 140, (g, w, h) => { ground(g, w, h, '#3b3a38'), (g.fillStyle = '#18181a'); for (let k = 0; k < 7; k++) g.fillRect(w * (0.05 + 0.14 * k), 0, 3, h); for (let k = 0; k < 5; k++) g.fillRect(0, h * (0.1 + 0.2 * k), w, 2); }],
    cellar: [70, 38, (g, w, h) => { ground(g, w, h, '#1f1d1b'), (g.fillStyle = '#4a4640'); for (let k = 0; k < 8; k++) g.fillRect(k * 9 + 3, 0, 2, h); }], dark: [80, 200, (g, w, h) => { ground(g, w, h, '#1b1a1b'), (g.fillStyle = '#34302e'), g.fillRect(w * 0.12, h * 0.22, w * 0.76, h * 0.74); }],
    plaque2: plate(60, 50, '#2f5488', [['', 0.5, 'plain', 10, '#fff']]), greyWindow: [60, 76, (g, w, h) => { ground(g, w, h, '#d4d5d2'), (g.fillStyle = '#26292c'), g.fillRect(4, 4, w / 2 - 6, h - 8), g.fillRect(w / 2 + 2, 4, w / 2 - 6, h - 8); }],
  },
  street: [['clear', 'E', -2.5, 1.1, 2, 'tree'], ['clear', 'E', 2, 5, 2, 'tree'], ['clear', 'W', 4.9, 2.4, 1.5, 'tree'], ['clear', 'W', 14.4, 2.5, 1.5, 'tree'], ['mulberry', 'E', 5.4, 1.9, 1.15], ['mulberry', 'W', 5.4, 2.5, 1], ['mulberry', 'W', 9.2, 2.5, 1.1], ['bollard', 'W', 12.8, 2.4], ['bollard', 'E', 0.3, 2.6], ['cabinet', 'W', 7.4, 0.6]],
};

const DUSK = 0x89847d, WHITEISH = 0xdedcd6;
const logo = (g, x, y, r) => { (g.fillStyle = '#f0b62a'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.strokeStyle = '#f6f3ea'), (g.lineWidth = r * 0.16), g.beginPath(), g.arc(x, y, r * 0.55, 0.6, 5), g.stroke(); };
function papers(g, w, h) {
  ground(g, w, h, '#23282b'); const r = dice(31); for (let y = 0; y < 9; y++) for (let x = 0; x < 13; x++) (g.fillStyle = ['#a3a8aa', '#737e8a', '#86514b', '#a8a48e', '#566c7b'][Math.floor(r() * 5)]), g.fillRect(w * (0.02 + x * 0.074), h * (0.02 + 0.094 * y), w * 0.06, h * 0.08);
  (g.fillStyle = '#2f7fb4'), g.fillRect(0, h * 0.88, w, h * 0.12);
}
const dusk = {
  name: 'septemvriou-kodrigktonos dusk', at: AT, seed: 4892, levels: 6, gf: 4.7, fh: 3.1, back: 0, first: 1, sun: true, paint: DUSK, slab: [0.24, 0xa89f92], worn: 0.6,
  flats: { rail: 'bars', iron: 0x6f655b, cloth: 0x2b5553, stripes: false },
  ring: [[-29.1, 1.6, 1], [-9.8, 5.7, 1], [-12.8, 19.8, 1], [-24.7, 17.3, 2], [-23.7, 12.5, 2], [-31.1, 10.9, 0]],
  frames: { K: { wall: 0 }, S: { wall: 1 }, B: { wall: 2 } },
  storeys: { 0: [[15.9, 'flats'], [19.73, 'blind', { tint: 0xc2ab94 }]], 1: [[14.41, 'flats']], 2: [[12.16, 'blind']] },
  plain: [['K', 0, 15.9, -0.8, 4.7, 0, 0x857d72], ['K', 15.9, null, -0.8, 4.7, 0, 0xc2ab94], ['S', 0, null, -0.8, 4.7, 0, 0x77736c], ['B', 0, null, -0.8, 4.7, 0, 0xa8a49b]],
  panes: [['S', 1.95, 4.1, 0.35, 2.55, 0.06, BIG, CLOTHES], ['S', 4.3, 6.75, 0.35, 2.55, 0.06, BIG, CLOTHES], ['S', 7.7, 8.9, 0.4, 2, 0.06, SHOP, SMALL], ['S', 9, 9.95, 0, 2.1, 0.05, DOOR], ['S', 10.5, 11.3, 0, 2.3, 0.05, DOOR], ['K', 7.2, 9.3, 0.4, 3.6, 0.06, DOOR], ['K', 17, 19, 0.2, 2.7, 0.06, BIG, SMALL], ...N(5, (k) => [['K', 16.4, 19.3, 4.7 + 3.1 * k, 7.78 + 3.1 * k, 0.05, WINDOW, 0, 1, k + 1]])],
  boxes: [
    ['S', 1.45, 1.8, -0.8, 4.2, 0, 0.16, WHITEISH], ['S', 6.95, 7.3, -0.8, 4.2, 0, 0.16, WHITEISH], ['S', 1.8, 6.95, 4, 4.2, 0, 0.16, WHITEISH], ['S', 1.8, 6.95, 2.55, 2.8, 0, 0.16, WHITEISH], ['S', 13.4, 14.41, -0.8, 4.7, 0, 0.12, 0x8d8880],
    ['K', 0, 0.55, -0.8, 4.7, 0, 0.12, 0x8d8880], ['K', 0.6, 3.75, 2.5, 2.95, 0, 0.45, 0xb0a47c], ['K', 6.75, 7.15, -0.8, 4.7, 0, 0.12, 0xa89a86], ['K', 9.35, 9.9, -0.8, 4.7, 0, 0.12, 0xa89a86], ['K', 7.15, 9.35, 0, 0.18, 0, 0.7, 0xb5ada0], ['K', 7.15, 9.35, 0.18, 0.36, 0, 0.4, 0xb5ada0],
    ['K', 10, 10.18, 2.7, 4.1, 0.05, 0.75, 0xe3d02c], ['K', 13.2, 15.6, 2.3, 2.6, 0, 0.35, 0x9a948b], ['K', 3.6, 4.05, 2.8, 3.25, 0, 0.4, 0xb9b6ac],
    ['K', 0, 15.9, 20.05, 20.3, 0, 1.3, 0xa89f92], ['S', 0, 14.41, 20.06, 20.29, 0, 1.3, 0xa89f92], ...N(5, (k) => [['K', 16.1, 19.6, 4.7 + 3.1 * k, 4.9 + 3.1 * k, 0, 1, 0xb09c88]]),
  ],
  rails: [['K', 0.6, 3.75, 3, 0.9, 0.3, 'bars', 0xa59d90], ['K', 13.3, 15.5, 0, 1.7, 0.2, 'bars', 0xb7b4ac], ['K', 10.1, 11.4, 0, 1.6, 0.2, 'bars', 0xb7b4ac], ...N(5, (k) => [['K', 16.1, 19.6, 4.9 + 3.1 * k, 0.95, 0.97, 'bars', 0x3f3b37]])],
  cloths: [['S', 7.3, 10.15, 3.95, 0.8, 0.35, 0xd6d0bf], ['S', 10.35, 13.5, 3.95, 1.1, 0.6, 0x2f7f74]],
  hedges: [['B', 1.6, 9, 0.3, 2.4]],
  boards: [['S', 0.02, 1.4, 0, 2.2, 0.06, 'tags'], ['S', 1.82, 6.93, 2.82, 3.98, 0.08, 'clothes', 0.05], ['S', 7.35, 10.1, 2.4, 3.55, 0.12, 'mobile', 0.3], ['S', 10.4, 13.35, 2.45, 2.85, 0.1, 'strip', 0.15], ['S', 11.4, 13.3, 0.1, 2.35, 0.07, 'papers', 0.06], ['S', 10.15, 10.45, 0, 1.7, 0.2, 'drinks'],
    ['K', 0.75, 3.6, 0.1, 2.45, 0.07, 'papers', 0.06], ['K', 4.1, 6.7, 0, 2.2, 0.07, 'yellow'], ['K', 4.05, 6.75, 2.25, 3.15, 0.3, 'peeled'], ['K', 4.2, 6.6, 3.25, 4.1, 0.06, 'dim'], ['K', 10.1, 11.7, 2.15, 2.8, 0.3, 'technics'], ['K', 10, 13.1, 0, 2.1, 0.06, 'tags'], ['K', 10, 15.6, 2.75, 4.1, 0.06, 'dim'], ['K', 13.2, 15.6, 0, 2.3, 0.06, 'dim'], ['B', 0.05, 1.5, 0, 2.6, 0.06, 'tags']],
  pictures: {
    tags: [160, 200, (g, w, h) => { ground(g, w, h, '#4a4844'); const r = dice(5); (g.lineWidth = 3); for (let k = 0; k < 14; k++) { (g.strokeStyle = ['#d8d6cf', '#a9a7a2', '#7fae57', '#b25046'][k % 4]), g.beginPath(), g.moveTo(w * r(), h * r()); for (let j = 0; j < 4; j++) g.quadraticCurveTo(w * r(), h * r(), w * r(), h * r()); g.stroke(); } }],
    clothes: [510, 116, (g, w, h) => { ground(g, w, h, '#efeeea'); const r = dice(12); for (let k = 0; k < 30; k++) { const x = w * (0.01 + 0.0265 * k), y = h * (0.12 + 0.42 * (k % 2)); if (x > w * 0.38 && x < w * 0.44) continue; (g.fillStyle = ['#2f3b52', '#a03a3a', '#22252a', '#5e6f86', '#c79a4a', '#7a4a6a'][Math.floor(r() * 6)]), g.fillRect(x, y, 13, h * 0.3), g.fillRect(x - 3, y, 19, h * 0.1); } (g.fillStyle = '#d9a78c'), g.fillRect(w * 0.84, 0, w * 0.16, h), (g.fillStyle = '#5a3526'), g.beginPath(), g.ellipse(w * 0.97, h * 0.4, w * 0.05, h * 0.5, 0.3, 0, 7), g.fill(); (g.fillStyle = '#dedcd6'), g.fillRect(w * 0.405, 0, w * 0.03, h); }],
    mobile: [330, 138, (g, w, h) => { ground(g, w, h, '#f1efe8'), logo(g, w * 0.18, h * 0.5, h * 0.34), says(g, 'MasterMobile.gr', w * 0.66, h * 0.36, w * 0.6, 'plain', h * 0.2, '#3a3a3c'), (g.fillStyle = '#9a9a98'), g.fillRect(w * 0.46, h * 0.58, w * 0.4, 5), g.fillRect(w * 0.42, h * 0.74, w * 0.48, 4); }],
    strip: [260, 36, (g, w, h) => { ground(g, w, h, '#e7e2d8'), (g.fillStyle = '#b2322c'), g.fillRect(0, 0, w, h * 0.35); }], papers: [220, 250, papers], drinks: [36, 180, (g, w, h) => { ground(g, w, h, '#a42a26'); for (let y = 6; y < h; y += 15) (g.fillStyle = y % 2 ? '#e3b23a' : '#e8e4da'), g.fillRect(5, y, w - 10, 8); }],
    yellow: [234, 198, (g, w, h) => { net('#2c2417', '#b08d2e')(g, w, h), (g.strokeStyle = '#d2a92c'), (g.lineWidth = 16), g.strokeRect(0, 0, w, h); }],
    peeled: [243, 81, (g, w, h) => { ground(g, w, h, '#d2a92c'), (g.fillStyle = '#9fb0a4'), g.fillRect(8, 8, w - 16, h - 16); const r = dice(3); (g.fillStyle = '#23282a'); for (let k = 0; k < 40; k++) g.fillRect(w * (0.07 + 0.74 * r()), h * (0.28 + 0.2 * r()), 16, 14 + 12 * r()); }],
    dim: [100, 60, (g, w, h) => { ground(g, w, h, '#33322f'), (g.fillStyle = '#6d6a62'); for (const x of [0, 0.32, 0.65, 0.97]) g.fillRect(w * x, 0, 4, h); }],
    technics: plate(176, 72, '#e3d02c', [['TECHNICS', 0.24, 'plain', 22, '#6d6a20'], ['ΟΛΟΚΛΗΡΩΜΕΝΑ ΣΥΣΤΗΜΑΤΑ', 0.56, 'plain', 12, '#33402a'], ['ΚΑΤΑΣΚΕΥΑΣΤΙΚΩΝ ΕΡΓΩΝ', 0.8, 'plain', 12, '#33402a']]),
  },
  glows: [['S', 8.7, 1.2, 2.8, 2.4, 1.8, 1.1], ['S', 4.3, 1.2, 3, 2.4, 1.9, 1], ['S', 12, 1.2, 2.6, 2, 1.8, 0.9]],
  street: [['clear', 'S', 6.4, 4.4, 2, 'tree'], ['clear', 'S', 14.4, 1, 3, 'tree'], ['clear', 'K', -0.3, 4.1, 2, 'tree'], ['clear', 'K', 9.3, 11.2, 0.2, 'tree'], ['mulberry', 'K', 18.4, 4, 1.05], ['bollard', 'S', 13.6, 3.6], ['bollard', 'S', 9.4, 3.6], ['bollard', 'K', 1.4, 5.2]],
};

const PLASTER = 0xd3cfc5, STEEL = 0xaab6bc;
const pets = {
  name: 'septemvriou-kodrigktonos pets', at: AT, seed: 19777, levels: 6, gf: 4.3, fh: 3.05, back: 0, first: 2, sun: false, paint: PLASTER, slab: [0.2, 0xdad6cc],
  flats: { rail: 'bars', iron: STEEL, cloth: false },
  ring: [[5.33, 21.45, 1], [7.8, 8.7, 1], [19.6, 10.3, 0], [17.9, 20.6, 0], [17.3, 23.5, 0]],
  frames: { S: { wall: 0 }, K: { wall: 1 } },
  storeys: { 0: [[4.8, 'flats'], [9, 'blind'], [12.98, 'flats']], 1: [[0.6, 'blind'], [4.4, 'flats'], [7.7, 'blind'], [11.9, 'flats']] },
  plain: [['S', 0, 4.8, -0.8, 4.3, 0, 0xe0dfdb], ['S', 4.8, 9.3, -0.8, 4.3, 0, 0xcdc3b1], ['S', 9.3, null, -0.8, 4.3, 0, 0xd9d6cf], ['K', 0, 3, -0.8, 4.3, 0, 0xb3a893], ['K', 3, null, -0.8, 4.3, 0, 0xe0dfdb]],
  panes: [...N(5, (k) => [['S', 5.5, 8.3, 4.3 + 3.05 * k, 7.33 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['K', 4.65, 7.45, 4.3 + 3.05 * k, 7.33 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]]), ['S', 5.95, 7.5, 0.2, 3.3, 0.06, DOOR], ['K', 3.75, 6.85, 0.3, 2.9, 0.05, SHOP, SMALL]],
  boxes: [
    ['S', 0, 12.98, 4.28, 4.48, 0, 1.25, 0xdad6cc], ['K', 0, 11.9, 4.29, 4.47, 0, 1.25, 0xdad6cc], ['K', 11.88, 13.12, 4.29, 4.47, 0, 1.24, 0xdad6cc],
    ['S', 0, 12.98, 19.5, 19.75, 0, 0.9, 0xdad6cc], ['K', 0, 11.9, 19.51, 19.74, 0, 0.9, 0xdad6cc],
    ['S', 1.1, 4.4, 3.3, 3.62, 0, 0.3, 0xd2d3d2], ['K', 7.6, 10.9, 2.75, 3.1, 0, 0.3, 0xd2d3d2], ['K', 3, 3.6, -0.8, 4.28, 0, 0.12, 0xe6e5e1], ['K', 6.95, 7.45, -0.8, 4.28, 0, 0.12, 0xe6e5e1],
    ['S', 4.85, 9.25, 3.6, 3.75, 0, 0.12, 0xdbd2c1], ['S', 5.2, 5.85, 1.1, 2.2, 0.02, 0.2, 0xe2e2de], ['S', 9.35, 9.75, -0.8, 4.28, 0, 0.12, 0xe6e5e1],
    ['K', 0.6, 12.9, 4.55, 5.35, 1.14, 1.17, 0x34516f], ['K', 1.3, 2.9, 3.05, 3.45, 0, 0.5, 0x8f8878],
  ],
  rails: [['K', 0.6, 12.9, 4.48, 0.95, 1.2, 'bars', 0x34516f], ['S', 0, 12.98, 4.48, 0.95, 1.2, 'bars', STEEL], ['K', 1, 2.9, 0, 2.3, 0.1, 'bars', 0xe4e2da]],
  boards: [['S', 1.2, 4.35, 0.4, 3.28, 0.07, 'empty', 0.03], ['K', 7.75, 10.8, 0.7, 2.73, 0.07, 'empty', 0.03], ['S', 0.4, 0.95, 2.8, 3.3, 0.07, 'plaque3'], ['K', 3.7, 6.9, 3.2, 4.2, 0.14, 'reza', 0.25], ['K', 3.7, 6.9, 2.92, 3.18, 0.16, 'lime', 0.1], ['K', 0.1, 0.9, 0, 2.6, 0.06, 'greyDoor'], ['K', 1, 2.95, 0, 3, 0.05, 'hall'],
    ['S', 9.8, 12.9, 3.05, 4.05, 0.14, 'estate', 0.25], ['S', 9.8, 12.9, 0.1, 3, 0.07, 'mesh', 0.05], ['S', 5.95, 7.5, 3.3, 3.58, 0.07, 'greyDoor'], ['S', 7.8, 8.4, 2, 2.4, 0.07, 'brass']],
  pictures: {
    empty: [252, 230, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#7d837e'), f.addColorStop(1, '#4a4f4d'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = 'rgba(220,228,225,.13)'), g.fillRect(w * 0.1, 0, w * 0.2, h), (g.fillStyle = '#efefe9'), g.fillRect(w * 0.57, h * 0.33, w * 0.08, h * 0.13), (g.fillStyle = '#d8d8d4'), g.fillRect(0, h - 5, w, 5), g.fillRect(0, 0, 4, h), g.fillRect(w - 4, 0, 4, h); }],
    plaque3: plate(60, 54, '#2f5488', [['', 0.5, 'plain', 10, '#fff']]), lime: plate(64, 8, '#83c53a', []),
    reza: [370, 116, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#a8743f'), f.addColorStop(0.5, '#c79a5c'), f.addColorStop(1, '#b98a4a'), (g.fillStyle = f), g.fillRect(0, 0, w, h), says(g, 'Pet Shop Reza', w * 0.52, h * 0.2, w * 0.86, 'comic', h * 0.27, '#4a2a18');
      (g.fillStyle = '#1e1a18'), g.fillRect(w * 0.02, h * 0.4, w * 0.5, h * 0.56); for (let k = 0; k < 5; k++) { const x = w * (0.08 + 0.093 * k), y = h * (0.7 + 0.03 * (k % 2)); (g.fillStyle = ['#e9e2d6', '#c9a27a', '#efece6', '#8a5c3c', '#e3d9cb'][k]), g.beginPath(), g.arc(x, y, h * 0.12, 0, 7), g.ellipse(x, y + h * 0.18, h * 0.13, h * 0.1, 0, 0, 7), g.fill(), (g.fillStyle = '#1c1614'), g.fillRect(x - 6, y - 3, 3, 3), g.fillRect(x + 4, y - 3, 3, 3), g.fillRect(x - 2, y + 4, 4, 3); }
      (g.fillStyle = '#5b3520'); for (let k = 0; k < 5; k++) g.fillRect(w * 0.57, h * (0.46 + 0.1 * k), w * (0.3 + 0.08 * (k % 2)), 3); }],
    greyDoor: plate(60, 150, '#7f7e7a', []), hall: [120, 180, (g, w, h) => { ground(g, w, h, '#3b352d'), (g.fillStyle = '#5b5346'), g.fillRect(w * 0.2, h * 0.3, w * 0.6, h * 0.7); }], brass: plate(50, 34, '#8a5f36', []),
    estate: [350, 113, (g, w, h) => { ground(g, w, h, '#f0efec'), (g.fillStyle = '#c93a30'), g.fillRect(w * 0.32, h * 0.06, w * 0.66, h * 0.26), (g.fillStyle = '#27407e'), g.fillRect(w * 0.32, h * 0.35, w * 0.66, h * 0.24), says(g, 'ΓΕΝΙΚΕΣ ΑΣΦΑΛΕΙΕΣ', w * 0.65, h * 0.2, w * 0.6, 'plain', h * 0.19, '#fff'), says(g, 'ΚΤΗΜΑΤΟΜΕΣΙΤΙΚΕΣ ΥΠΗΡΕΣΙΕΣ', w * 0.65, h * 0.48, w * 0.62, 'plain', h * 0.17, '#fff'); for (const [x, c] of [[0.05, '#1d2a55'], [0.13, '#c93a30'], [0.21, '#1d2a55']]) (g.fillStyle = c), g.beginPath(), g.moveTo(w * x, h * 0.6), g.lineTo(w * (x + 0.05), h * 0.2), g.lineTo(w * (x + 0.08), h * 0.2), g.lineTo(w * (x + 0.03), h * 0.6), g.fill(); (g.fillStyle = '#9a9a98'), g.fillRect(w * 0.36, h * 0.74, w * 0.56, 5); }],
    mesh: [250, 234, (g, w, h) => { net('#2b302f', '#8d9290')(g, w, h), says(g, 'REAL ESTATE', w * 0.45, h * 0.14, w * 0.7, 'plain', h * 0.085, '#a9c8b4'), (g.fillStyle = '#c9a32f'), g.fillRect(w * 0.68, h * 0.4, w * 0.2, h * 0.36); }],
  },
  glows: [['K', 5.3, 1.2, 2.8, 2.4, 1.8, 1], ['S', 11.3, 1.2, 2.8, 2.2, 1.8, 0.9]],
  street: [['clear', 'K', 6.8, 3.6, 2, 'tree'], ['mulberry', 'S', 12.9, 2.6, 1.15], ['bollard', 'S', 0.6, 3.2], ['bollard', 'S', 3.8, 3.2], ['bollard', 'S', 7, 3.2]],
};

const long = {
  name: 'septemvriou-kodrigktonos long', at: AT, seed: 9821, levels: 6, gf: 4.4, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xb9b5ac, slab: [0.24, 0xbfbab0],
  flats: { rail: 'bars', iron: 0x85898a, cloth: 0xb8b3a6, stripes: false },
  ring: [[24.7, 21.8, 2], [22.6, 33.6, 0], [3.8, 30.4, 1], [5.33, 21.45, 0], [17.3, 23.5, 0], [17.9, 20.6, 0]],
  frames: { S: { wall: 2 } }, storeys: { 2: [[1, 'blind'], [9.07, 'flats']] },
  plain: [['S', 0, null, -0.8, 4.4, 0, 0x8f8b84]],
  panes: [['S', 5.95, 8.5, 0.1, 3.1, 0.06, DOOR, 0, 2]],
  boxes: [['S', 0.6, 1.45, -0.8, 4.2, 0, 0.12, 0x7a2027], ['S', 5.25, 5.85, -0.8, 3.7, 0, 0.12, 0x7a2027], ['S', 5.85, 8.95, 3.15, 3.85, 0, 0.15, 0x5a2327], ['S', 0.05, 0.9, 4.2, 4.9, 0.13, 0.5, 0xc9c8c2], ['S', 8.75, 9.05, 0, 3.1, 0, 0.1, 0xd9d3c6]],
  boards: [['S', 1.5, 5.2, 0, 3, 0.07, 'shut'], ['S', 1, 5.7, 3.35, 4.05, 0.16, 'old']],
  pictures: { shut: [330, 268, roller('#a5a6a6', '#7f8182', '#4b3a74')], old: [420, 63, (g, w, h) => { ground(g, w, h, '#ddd6c8'), says(g, 'ΝΑΝ', w * 0.14, h * 0.52, w * 0.24, 'slab', h * 0.8, '#7a2027'); const r = dice(8); (g.fillStyle = '#7a2027'); for (let k = 0; k < 12; k++) g.fillRect(w * (0.3 + 0.05 * k), h * 0.3, 5 + 7 * r(), h * 0.42); }] },
  street: [['mulberry', 'S', 5.2, 2.6, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_17': { 22486: pink, 11957: buff }, '16_18': { 4892: dusk, 19777: pets, 9821: long } };
