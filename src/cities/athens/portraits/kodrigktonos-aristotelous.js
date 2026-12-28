// Κοδριγκτώνος with Αριστοτέλους and Ρίζου. Measured on Mapillary 767776508168704, 172922682204944, 303043732073805, 924262921997290, 280568377872549, 2234389830097916 (June 2023), 1062407347970224, 501848395079707, 111969658192447, 187076553692888 (April 2022),
// 765736758004306, 455834619789891, 169021245655071 (July 2022) and 532876852171443, 4057613297796139, 509532537697783, 1094106107876785 (August 2022).
// The outlines of the map take in the balconies: two photos of one wall from different places put the striped house and the grey one further back, and their rings follow the photos.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-448, -2273];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawl = (g, x, y, w, h, col, seed, thick = 3) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round'), g.beginPath(), g.moveTo(x, y + h * r()); for (let k = 1; k <= 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 9, y + h * r(), x + (w * k) / 9, y + h * r()); g.stroke(); };
const slats = (g, x, y, w, h, col, dark, step = 7) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = 3; k < h; k += step) g.fillRect(x, y + k, w, 2); };
const lattice = (g, x, y, w, h, col, step = 9) => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1.3), g.beginPath(); for (let k = -h; k < w; k += step) g.moveTo(x + k, y), g.lineTo(x + k + h, y + h), g.moveTo(x + k + h, y), g.lineTo(x + k, y + h); g.stroke(), g.restore(); };

const kaba = (g, w, h) => { ground(g, w, h, '#d9dad6'), says(g, 'ΚΑΒΑ', w * 0.2, h * 0.5, w * 0.36, 'slab', h * 0.68, '#a32a35'), says(g, 'διονυσος', w * 0.69, h * 0.38, w * 0.56, 'plain', h * 0.52, '#2b3f7e', 800), says(g, 'ΚΡΑΣΙΑ - ΠΟΤΑ', w * 0.69, h * 0.8, w * 0.5, 'plain', h * 0.2, '#a32a35'); };
const bottles = (g, w, h) => {
  ground(g, w, h, '#1a1d1f'); const r = dice(9);
  for (let s = 0; s < 5; s++) { const y = h * (0.24 + 0.17 * s); (g.fillStyle = '#5a5148'), g.fillRect(0, y, w, 3); for (let x = 5; x < w; x += 9) (g.fillStyle = ['#3d5a3c', '#7a4a26', '#b59a5a', '#4a2430', '#8b9a94'][(r() * 5) | 0]), g.fillRect(x, y - 17, 5, 17), g.fillRect(x + 1.5, y - 23, 2, 7); }
  (g.fillStyle = '#c6c2b6'); for (const x of [0, 0.44, 0.52, 0.97]) g.fillRect(w * x, 0, w * 0.03, h); g.fillRect(0, h * 0.94, w, h * 0.06);
};
const assian = (g, w, h) => { ground(g, w, h, '#dfe5e0'), (g.fillStyle = '#3f8f78'), g.fillRect(0, h * 0.76, w, h * 0.24), says(g, 'ASSIAN OLYMPIC INTERNATIONAL', w / 2, h * 0.22, w * 0.94, 'plain', h * 0.24, '#2d4a6b', 800); for (let k = 0; k < 4; k++) (g.fillStyle = ['#c24b3c', '#4d7fae', '#d8b24a', '#54616b'][k]), g.fillRect(w * (0.06 + 0.1 * k), h * 0.42, w * 0.08, h * 0.26); scrawl(g, w * 0.5, h * 0.46, w * 0.42, h * 0.16, '#5b6a76', 5, 2); };
const tagged = (col, dark, a, b, seed) => (g, w, h) => { slats(g, 0, 0, w, h, col, dark, 8), scrawl(g, w * 0.12, h * 0.34, w * 0.76, h * 0.26, a, seed, 5), scrawl(g, w * 0.16, h * 0.62, w * 0.66, h * 0.18, b, seed + 7, 4); };
const food = (g, w, h) => { ground(g, w, h, '#17140f'), (g.strokeStyle = '#6b4220'), (g.lineWidth = 9), g.strokeRect(4, 4, w - 8, h - 8), says(g, 'Restaurant', w * 0.2, h * 0.34, w * 0.27, 'slab', h * 0.24, '#d8a83a'), says(g, 'fast  food', w * 0.8, h * 0.47, w * 0.29, 'slab', h * 0.25, '#d8a83a'), (g.strokeStyle = '#d8a83a'), (g.lineWidth = 3), g.beginPath(), g.moveTo(w * 0.42, h * 0.4), g.lineTo(w * 0.5, h * 0.18), g.lineTo(w * 0.54, h * 0.3), g.lineTo(w * 0.58, h * 0.22), g.lineTo(w * 0.63, h * 0.4), g.stroke(), scrawl(g, w * 0.41, h * 0.52, w * 0.22, h * 0.16, '#a9a294', 31, 2), scrawl(g, w * 0.09, h * 0.62, w * 0.2, h * 0.08, '#8d8574', 8, 1.5); };
const dishes = (g, w, h) => { ground(g, w, h, '#5d6638'); const r = dice(12); for (let y = 0; y < 3; y++) for (let x = 0; x < 6; x++) (g.fillStyle = '#e7dfcb'), g.beginPath(), g.ellipse(w * (0.1 + 0.16 * x), h * (0.2 + 0.3 * y), w * 0.06, h * 0.1, 0, 0, 7), g.fill(), (g.fillStyle = ['#b5622a', '#8d3a22', '#c99a3d'][(r() * 3) | 0]), g.beginPath(), g.ellipse(w * (0.1 + 0.16 * x), h * (0.2 + 0.3 * y), w * 0.04, h * 0.06, 0, 0, 7), g.fill(); };
const grate = (g, w, h) => { ground(g, w, h, '#1d1c1d'), lattice(g, 0, 0, w, h, '#3b3937'), (g.fillStyle = '#8d8f8e'), g.fillRect(w * 0.13, h * 0.42, w * 0.2, h * 0.58), (g.fillStyle = '#25282a'), g.fillRect(w * 0.15, h * 0.45, w * 0.16, h * 0.55), (g.fillStyle = '#77797a'), g.fillRect(w * 0.37, h * 0.42, w * 0.25, h * 0.5); };

const TEAL = 0x1f7462, PINK = 0xb5a190, WOOD = 0x6b4220, TAUPE = 0xa8917f, IRON = 0x34332f;
const cafe = {
  name: 'kodrigktonos-aristotelous cafe', at: AT, seed: 11953, levels: 6, gf: 4.2, fh: 2.95, back: 0, first: 1, sun: true, paint: PINK, slab: [0.2, 0xb8b0a4], flats: { rail: 'bars', iron: 0x6c6a64, cloth: TEAL }, worn: 0.25,
  ring: [[22.8, -25.6, 2], [21.4, -18.3, 2], [22, -18.2, 2], [20.9, -12.7, 2], [22.6, -12.4, 0], [20.5, -2, 1], [6.5, -4.7, 1], [11.1, -27.9, 0]],
  frames: { S: { wall: 5 }, W: { wall: 6 } },
  storeys: { 5: [[5.1, 'blind'], [14.0, 'flats'], [14.25, 'blind']], 6: [[3.5, 'flats', { tint: 0xd8c48c }], [5.2, 'blind'], [14, 'flats'], [17.4, 'blind'], [22.6, 'flats'], [23.57, 'blind']] },
  plain: [['S', 0, 9.8, -0.8, 4.2, 0, 0x1d1916], ['S', 9.8, null, -0.8, 4.2, 0, 0x242223], ['W', 0, 4, -0.8, 4.2, 0, 0xcfc5a8], ['W', 4, 15.4, -0.8, 4.2, 0, 0xc6bcaa], ['W', 15.4, null, -0.8, 4.2, 0, 0x1c1613]],
  panes: [['S', 0.4, 2.8, 0.1, 2.7, 0.05, BIG, CAFE], ['S', 3.1, 6.2, 0.5, 2.5, 0.05, SHOP, CAFE, 2], ['W', 16, 19.2, 0.1, 2.9, 0.05, BIG, CAFE, 2], ['W', 19.7, 23.1, 0.1, 2.9, 0.05, BIG, CAFE, 2], ['W', 6.6, 7.6, 0, 2.4, 0.05, DOOR], ['W', 10.5, 12.1, 0.5, 2.6, 0.05, SHOP, SMALL], ['W', 12.9, 15, 0, 2.6, 0.05, DOOR, 0, 2]],
  boxes: [
    ['S', 3, 9.8, 2.6, 4.05, 0, 0.12, WOOD], ['S', 6.4, 9.7, 0, 1, 0, 0.35, WOOD], ['S', 9.55, 9.8, 0, 2.6, 0, 0.14, WOOD], ['S', 9.95, 10.75, 2.95, 3.6, 0.1, 0.45, 0xb9b8b2],
    ['W', 9.75, 10.2, -0.8, 4.2, 0, 0.22, 0x1f5b93], ['W', 12.2, 15.4, 3, 3.2, 0, 1.5, 0xc9bdae], ['W', 12.45, 12.75, -0.8, 3, 0, 0.2, 0xb9a994], ['W', 15.1, 15.4, -0.8, 3, 0, 0.2, 0xb9a994], ['W', 19.3, 19.6, -0.8, 3.3, 0, 0.2, 0x4a3524], ['W', 23.15, 23.5, -0.8, 4.2, 0, 0.2, 0x4a3524], ['W', 4, 4.2, -0.8, 4.2, 0, 0.12, 0x9c9486],
    ['W', 17.5, 22.5, 4.35, 5.2, 1.3, 1.36, 0x49301f], ['S', 0, 14.25, 21.9, 22.1, -2.5, 0.5, 0x8b8a80], ['S', 5.2, 14, 19, 19.7, -0.6, -0.2, 0x40603c],
  ],
  cloths: [['S', 5.3, 13.7, 6.95, 1.9, 1.5, TEAL], ['S', 5.3, 9.3, 12.8, 1.6, 0.9, TEAL], ['S', 5.3, 13.7, 18.7, 1.6, 0.9, 0x1d6a5e], ['W', 15.6, 19.5, 4.1, 3, 1.1, TAUPE], ['W', 19.6, 23.5, 4.1, 3, 1.1, 0xa38c7a], ['W', 0.3, 1.9, 2.75, 0.8, 0.45, 0x5d9594], ['W', 2.1, 3.7, 2.75, 0.8, 0.45, 0x5d9594], ['W', 9.6, 13.8, 6.95, 1.7, 1.1, TEAL], ['W', 17.6, 22.4, 6.95, 1.8, 1.2, 0x3a7767]],
  boards: [['S', 3.25, 7.9, 2.8, 3.95, 0.16, 'food', 0.25], ['S', 7.7, 9.5, 1.5, 2.55, 0.08, 'dishes', 0.2], ['S', 9.9, 14.1, 0, 3.9, 0.06, 'grate'], ['S', 6.4, 7.6, 1.05, 2.55, 0.06, 'hatch', 0.1],
    ['W', 0.05, 3.9, 2.8, 3.75, 0.12, 'kaba', 0.4], ['W', 0.15, 3.85, 0, 2.3, 0.06, 'bottles', 0.35], ['W', 5.2, 8.5, 2.7, 3.6, 0.1, 'assian', 0.15], ['W', 4.7, 6.3, 0, 2.5, 0.06, 'tagA'], ['W', 8, 9.6, 0, 2.5, 0.06, 'tagB'], ['W', 17, 21.5, 2.98, 3.2, 0.1, 'neon', 0.7]],
  pictures: { food: [540, 134, food], dishes: [200, 116, dishes], grate: [300, 280, grate], hatch: [100, 120, (g, w, h) => { ground(g, w, h, '#121314'), (g.fillStyle = '#4d4336'), g.fillRect(8, h * 0.5, w - 16, 5); }], kaba: [480, 118, kaba], bottles: [370, 220, bottles], assian: [380, 104, assian], tagA: [170, 260, tagged('#d2ccc0', '#aaa396', '#c2383a', '#4b5f8f', 3)], tagB: [170, 260, tagged('#d2ccc0', '#aaa396', '#35343a', '#4a4850', 23)], neon: [360, 18, (g, w, h) => { ground(g, w, h, '#2a1c6b'), (g.fillStyle = '#7e6cf0'), g.fillRect(0, h * 0.35, w, h * 0.3); }] },
  glows: [['W', 19.5, 1.6, 3, 5, 2.4, 1.5], ['S', 7.6, 1.3, 2.8, 4, 1.9, 1.3], ['W', 2, 1.2, 2.8, 2.6, 1.9, 1]],
  rails: [['W', 5.8, 12, -0.1, 0.95, 2.6, 'bars', IRON], ['W', 16, 21.5, -0.1, 0.95, 2.9, 'bars', IRON]],
  street: [['clear', 'W', 8.1, 1.1, 1.5, 'tree'], ['mulberry', 'W', 10.7, 1.9, 0.6], ['mulberry', 'W', -1.6, 1.9, 0.6], ['mulberry', 'S', 1.5, 1.9, 0.8], ['planter', 'W', 22, 1.4]],
};

const louvre = (col, dark) => (g, w, h) => { ground(g, w, h, '#cfc7b4'); for (const x of [0.06, 0.52]) slats(g, w * x, h * 0.03, w * 0.42, h * 0.94, col, dark, 6), (g.strokeStyle = col), (g.lineWidth = 5), g.strokeRect(w * x + 2, h * 0.03 + 2, w * 0.42 - 4, h * 0.94 - 4); };
const cellar = (g, w, h) => { ground(g, w, h, '#1c1213'), (g.strokeStyle = '#7a2329'), (g.lineWidth = 7), g.strokeRect(3, 3, w - 6, h - 6), (g.lineWidth = 3), g.beginPath(); for (let x = 12; x < w; x += 13) g.moveTo(x, 0), g.lineTo(x, h); g.stroke(); };
const portal = (g, w, h) => { ground(g, w, h, '#b7a88c'), (g.fillStyle = '#3b2119'), g.fillRect(w * 0.1, h * 0.05, w * 0.8, h * 0.95), (g.fillStyle = '#17181a'); for (const x of [0.17, 0.54]) g.fillRect(w * x, h * 0.3, w * 0.29, h * 0.4); g.fillRect(w * 0.17, h * 0.09, w * 0.66, h * 0.13), (g.strokeStyle = '#6a4030'), (g.lineWidth = 3), g.beginPath(); for (let k = 0; k < 10; k++) g.moveTo(w * (0.2 + 0.065 * k), h * 0.3), g.lineTo(w * (0.2 + 0.065 * k), h * 0.7); g.moveTo(w / 2, h * 0.25), g.lineTo(w / 2, h), g.stroke(); };
const flowers = (g, w, h) => { ground(g, w, h, '#e0a126'), says(g, 'Papasotiriou', w * 0.46, h * 0.46, w * 0.66, 'brush', h * 0.66, '#6b8f2e'), says(g, 'flowers', w * 0.88, h * 0.74, w * 0.2, 'plain', h * 0.28, '#a33a32'), (g.strokeStyle = '#a8323a'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.07, h * 0.4, h * 0.2, 0, 5), g.lineTo(w * 0.08, h * 0.9), g.stroke(); };
const heart = (g, w, h) => { ground(g, w, h, '#231819'), (g.strokeStyle = '#d8323a'), (g.lineWidth = 6), g.beginPath(), g.moveTo(w / 2, h * 0.8), g.bezierCurveTo(-w * 0.1, h * 0.4, w * 0.25, h * 0.02, w / 2, h * 0.34), g.bezierCurveTo(w * 0.75, h * 0.02, w * 1.1, h * 0.4, w / 2, h * 0.8), g.stroke(); };

const TAN = 0x8c7b63, BASE = 0xd9d4c8, TRIM = 0x9f907a, EAVE = 0x7d6a54, RED = 0x7a2329, Y = [5.4, 9.2, 13];
const bay = (f, a, z) => [[f, a, z, 5.4, 17.6, 0, 0.7, TAN], [f, a - 0.7, z + 0.7, 17.6, 17.95, -2, 1.9, EAVE], [f, a - 0.15, z + 0.15, 12.75, 12.98, 0, 0.9, TRIM], [f, a - 0.1, z + 0.1, 5.2, 5.42, 0, 0.85, TRIM]];
const low = (f, list) => list.map(([a, z]) => [f, a, z, 2.55, 4.75, 0.07, 'pale']);
const shutters = (f, list, o = 0.06) => list.flatMap(([a, z]) => [[f, a, z, Y[0] + 0.7, Y[0] + 2.9, o, 'pale'], [f, a, z, Y[1] + 0.7, Y[1] + 2.9, o, 'russet']]);
const tan = {
  name: 'kodrigktonos-aristotelous tan', at: AT, seed: 3045, levels: 4, gf: 5.4, fh: 3.8, back: 0, first: 1, paint: TAN, slab: [0.2, TRIM], worn: 0.45,
  ring: [[-3.8, -20.6, 1], [-6.3, -7.4, 1], [-26, -11, 0], [-24.2, -20.8, 2], [-21.9, -20.4, 2], [-21.3, -23.9, 0]],
  frames: { E: { wall: 0 }, S: { wall: 1 } },
  storeys: { 0: [[13.44, 'blind']], 1: [[20.03, 'blind']] },
  plain: [['E', 0, null, -0.8, 5.4, 0, TAN, 0.35], ['S', 0, null, -0.8, 5.4, 0, TAN, 0.45]],
  panes: [['E', 1, 2.3, 13.8, 15.8, 0.04, WINDOW], ['E', 8.9, 10.5, 13.8, 15.8, 0.04, WINDOW], ['E', 4.8, 6.4, 13.5, 16.3, 0.74, WINDOW], ['S', 3.4, 5, 13.8, 15.8, 0.04, WINDOW], ['S', 11.5, 13, 13.8, 15.8, 0.04, WINDOW], ['S', 18.6, 19.6, 13.8, 15.8, 0.04, WINDOW], ['S', 7.4, 9.2, 13.5, 16.3, 0.74, WINDOW], ['S', 15.2, 17, 13.5, 16.3, 0.74, WINDOW]],
  boxes: [
    ['E', 0, 12.6, -0.8, 2.3, 0, 0.06, BASE], ['S', 2.6, 20.03, -0.8, 1.9, 0, 0.06, BASE], ['E', 0, 12.6, 1.5, 1.66, 0, 0.1, 0xa9ae9a],
    ...[2.9, 3.5, 4.1, 4.7].flatMap((y) => [['E', 0, 12.6, y, y + 0.04, 0, 0.03, 0x927a56], ['S', 0, 20.03, y, y + 0.04, 0, 0.03, 0x927a56]]), ['E', 12.75, 12.95, 0, 16.8, 0, 0.16, 0x8a7a66],
    ...bay('E', 3.9, 7.3), ...bay('S', 6.2, 10.3), ...bay('S', 14.2, 18),
    ['E', -0.05, 13.4, 16.5, 16.8, 0, 1.3, EAVE], ['S', 0, 21.3, 16.51, 16.79, 0, 1.3, EAVE],
    ['E', 0, 3.7, 5.2, 5.42, 0, 1.1, TRIM], ['E', 7.5, 11.6, 5.2, 5.42, 0, 1.1, TRIM], ['E', 0, 3.7, 9, 9.22, 0, 1.1, TRIM], ['E', 7.5, 11.6, 9, 9.22, 0, 1.1, TRIM], ['S', 18.2, 21.1, 5.21, 5.41, 0, 1.1, TRIM], ['S', 18.2, 21.1, 9.01, 9.21, 0, 1.1, TRIM], ['S', 2.8, 6, 9, 9.22, 0, 1, TRIM],
    ['S', 2.9, 5.1, 2, 2.14, 0, 0.45, TRIM], ['S', 6.2, 8.3, 2, 2.14, 0, 0.45, TRIM], ['S', 18.9, 19.8, 0, 1.7, 0.06, 0.6, RED], ['E', 2.75, 3.55, 3.7, 4.3, 0, 0.35, 0xcfcdc5], ['E', 3.6, 4.4, 2.05, 2.55, 0, 0.35, 0xcfcdc5],
  ],
  rails: [['E', 0, 3.7, 5.42, 0.9, 1.04, 'ornate', 0xc9b48f], ['E', 7.5, 11.6, 5.42, 0.9, 1.04, 'ornate', 0xc9b48f], ['S', 18.2, 21, 5.42, 0.9, 1.04, 'ornate', 0xc9b48f], ['E', 0, 3.7, 9.22, 0.9, 1.04, 'ornate', RED], ['E', 7.5, 11.6, 9.22, 0.9, 1.04, 'ornate', RED], ['S', 18.2, 21, 9.22, 0.9, 1.04, 'ornate', RED], ['S', 2.8, 6, 9.22, 0.9, 0.95, 'ornate', RED],
    ['E', 4.3, 6.9, 13, 0.8, 0.86, 'ornate', RED], ['S', 6.7, 9.8, 13, 0.8, 0.86, 'ornate', RED], ['S', 14.7, 17.5, 13, 0.8, 0.86, 'ornate', RED], ['S', 2.9, 5.1, 2.14, 0.9, 0.42, 'ornate', RED], ['S', 6.2, 8.3, 2.14, 0.9, 0.42, 'ornate', RED],
    ['E', 4, 13, -0.1, 0.95, 2.6, 'bars', IRON]],
  cloths: [['S', 12.4, 18.6, 3, 1.7, 0.5, 0x1f352b]],
  boards: [...low('E', [[0.95, 2.25], [4.1, 5.3], [5.5, 6.7], [9, 10.8]]), ...low('S', [[3.2, 4.8], [6.5, 8], [13.4, 14.8], [16.6, 18]]), ...shutters('E', [[1, 2.4], [8.9, 10.4]]), ...shutters('E', [[4.8, 6.4]], 0.76), ...shutters('S', [[3.6, 5], [11.6, 13], [18.6, 19.7]]), ...shutters('S', [[7.4, 9.2], [15.2, 17]], 0.76),
    ...[1, 4.7, 9.2].map((u) => ['E', u, u + 1.25, 0.55, 1.1, 0.12, 'cellar']), ['S', 6.5, 7.8, 0.5, 1.4, 0.12, 'cellar'], ['S', 2.9, 5, 0, 1.8, 0.1, 'redroll'], ['S', 9.6, 11.6, 0, 4, 0.1, 'portal'], ['S', 12.8, 14.1, 0, 2.2, 0.1, 'florist', 0.2], ['S', 17.2, 18.5, 0.6, 1.6, 0.1, 'heart', 0.4], ['E', 0.1, 2.7, 1.8, 2.25, 0.12, 'flowers', 0.15], ['E', 6.3, 8.9, 1.75, 2.1, 0.1, 'red']],
  pictures: { pale: [130, 200, louvre('#8f9696', '#687072')], russet: [130, 200, louvre('#6e473b', '#4a2c24')], cellar: [130, 58, cellar], redroll: [180, 155, (g, w, h) => slats(g, 0, 0, w, h, '#6b1f26', '#451318', 8)], portal: [200, 400, portal], florist: [130, 220, (g, w, h) => { ground(g, w, h, '#1b211d'); const r = dice(6); for (let k = 0; k < 60; k++) (g.fillStyle = ['#4f7a45', '#c96a86', '#e0c35a', '#e9e3dc', '#35593a'][k % 5]), g.beginPath(), g.arc(w * r(), h * (0.45 + 0.5 * r()), 4 + 5 * r(), 0, 7), g.fill(); }], heart: [130, 100, heart], flowers: [330, 57, flowers], red: [260, 35, (g, w, h) => { ground(g, w, h, '#d9d4c8'), scrawl(g, 8, 4, w - 16, h - 8, '#b8434a', 15, 2.5); }] },
  street: [['clear', 'S', 18.2, 2.2, 1.5, 'tree'], ['clear', 'S', 8.6, 9.3, 1.5, 'tree'], ['clear', 'S', 18.1, 9.4, 1.5, 'tree'], ['mulberry', 'S', 8.2, 2.5, 1.25], ['mulberry', 'S', 15.3, 2.5, 1.3], ['mulberry', 'E', 9.9, 1.9, 0.75], ['bollard', 'E', -0.3, 2.3], ['bollard', 'E', 2.3, 2.4], ['planter', 'S', 19.4, 1.5]],
};

const brick = (holes) => (g, w, h) => { ground(g, w, h, '#8e5f4a'); const r = dice(5); for (let y = 0, k = 0; y < h; y += 8, k++) for (let x = (k % 2) * -9; x < w; x += 18) (g.fillStyle = ['#86543f', '#99674f', '#8f5c47', '#7a4b39'][(r() * 4) | 0]), g.fillRect(x + 1, y + 1, 16, 6); if (holes) (g.fillStyle = '#3a221a'); if (holes) for (let y = 24, k = 0; y < h - 20; y += 16, k++) for (let x = 14 + (k % 2) * 13; x < w - 12; x += 26) g.fillRect(x, y, 8, 7); };
const vent = (seed, col) => (g, w, h) => { slats(g, 0, 0, w, h * 0.62, '#b9b6ad', '#8f8c84', 7), (g.fillStyle = '#cbc8c0'), g.fillRect(0, h * 0.62, w, h * 0.38), scrawl(g, w * 0.1, h * 0.12, w * 0.8, h * 0.36, col, seed, 4), scrawl(g, w * 0.1, h * 0.7, w * 0.75, h * 0.2, '#3a3a3e', seed + 4, 3); };
const gate = (g, w, h) => { ground(g, w, h, '#d3d0c7'), (g.fillStyle = '#26282a'), g.fillRect(w * 0.05, h * 0.46, w * 0.9, h * 0.54), (g.strokeStyle = '#a8a79f'), (g.lineWidth = 3), g.beginPath(); for (let x = 0.08; x < 0.95; x += 0.06) g.moveTo(w * x, h * 0.46), g.lineTo(w * x, h * 0.58); g.moveTo(w * 0.05, h * 0.58), g.lineTo(w * 0.95, h * 0.58), g.moveTo(w * 0.36, h * 0.58), g.lineTo(w * 0.36, h), g.moveTo(w * 0.66, h * 0.58), g.lineTo(w * 0.66, h), g.stroke(), scrawl(g, w * 0.38, h * 0.62, w * 0.52, h * 0.12, '#d8d8d4', 41, 5), scrawl(g, w * 0.42, h * 0.8, w * 0.4, h * 0.08, '#5fae9a', 17, 3); };

const WHITE = 0xd6d3cb, BLACK = 0x1f1f21, BRICK = 0x8c5d48;
const RIZOU = [[4, WHITE], [7.4, BLACK], [8.8, WHITE], [9.4, BLACK], [11, BRICK], [12.1, BLACK], [13.1, WHITE], [13.6, BLACK], [14.6, BRICK], [15.2, BLACK], [16.4, WHITE], [17.2, BLACK], [18.4, WHITE], [19.2, BLACK], [20.4, BRICK], [21.2, BLACK], [22.4, WHITE], [23.2, BLACK], [24.4, BRICK], [25, BLACK], [26.8, WHITE], [27.6, BLACK], [29, BRICK], [29.8, BLACK], [32.1, BRICK], [32.75, BLACK]];
const ARIST = [[0.3, WHITE], [1, BLACK], [1.7, BRICK], [2.1, BLACK], [3.1, WHITE], [4.2, BLACK], [5.4, WHITE], [6.3, BLACK], [8.4, BRICK], [9.2, BLACK], [10.6, WHITE], [11.3, BLACK], [14.02, WHITE]];
const each = (list, make) => list.flatMap(([to, col], k) => make(k ? list[k - 1][0] : 0, to, col));
const upper = (f, list) => each(list, (a, z, col) => (col === WHITE ? [] : [[f, a, z, 4.5, 8.4, 0, 0.03, col]]));
const bricks = (f, list) => each(list, (a, z, col) => (col === BRICK ? [[f, a, z, 0, 4.3, 0.03, z - a > 1.8 ? 'holes' : 'brick']] : []));
const clear = (f, list) => each(list, (a, z, col) => (col === WHITE && z - a > 0.9 && z - a < 2 ? [[f, a + 0.1, z - 0.1, 5, 7.6, 0.05, WINDOW]] : []));
const booth = (u) => [['R', u, u + 0.08, 0, 2.1, 3, 3.7, 0xe0b81e], ['R', u + 0.82, u + 0.9, 0, 2.1, 3, 3.7, 0xe0b81e], ['R', u, u + 0.9, 2.1, 2.3, 3, 3.7, 0xe0b81e], ['R', u + 0.08, u + 0.82, 0, 2.1, 3, 3.08, 0xd2ab1a], ['R', u + 0.2, u + 0.7, 0.9, 1.7, 3.08, 3.35, 0x2a4f94]];
const striped = {
  name: 'kodrigktonos-aristotelous striped', at: AT, seed: 4900, levels: 2, gf: 4.5, fh: 3.9, back: 0, first: 1, paint: WHITE, slab: [0.2, WHITE], worn: 0.15,
  ring: [[31.2, 35.75, 1], [15.2, 33, 0], [1.79, 30.2, 1], [3.6, 16.3, 1], [5.43, 15.54, 1]],
  frames: { B: { wall: 0 }, A: { wall: 2 }, C: { wall: 3 }, R: { wall: 4 } },
  storeys: { 0: [[16.23, 'blind']], 2: [[14.02, 'blind']], 3: [[1.98, 'blind']], 4: [[32.75, 'blind']] },
  plain: [['B', 0, null, -0.8, 4.5, 0, WHITE], ['C', 0, null, -0.8, 4.5, 0, WHITE], ...each(RIZOU, (a, z, col) => [['R', a, z > 32.7 ? null : z, -0.8, 4.5, 0, col]]), ...each(ARIST, (a, z, col) => [['A', a, z > 14 ? null : z, -0.8, 4.5, 0, col]])],
  panes: [...clear('R', RIZOU), ...clear('A', ARIST), ['C', 0.3, 1.7, 0.9, 2.6, 0.05, SHOP, OFFICE], ['R', 5.2, 6.4, 0, 2.3, 0.05, DOOR], ['R', 25.2, 26.6, 0.9, 2, 0.05, SHOP, OFFICE], ['R', 5, 6.6, 5, 7.6, 0.05, WINDOW]],
  boxes: [...upper('R', RIZOU), ...upper('A', ARIST),
    ['R', 4, 33.4, 4.25, 4.55, 0, 1.4, 0xdedbd3], ['A', -0.6, 14.02, 4.26, 4.54, 0, 1.4, 0xdedbd3], ['C', -0.3, 2.3, 4.27, 4.53, 0, 1.1, 0xdedbd3], ['R', 4, 33.4, 8.1, 8.6, 0, 1.4, 0xe2dfd7], ['A', -0.6, 14.02, 8.11, 8.59, 0, 1.4, 0xe2dfd7], ['C', -0.3, 2.3, 8.12, 8.58, 0, 1.1, 0xe2dfd7],
    ['R', 26, 26.8, 2.2, 2.9, 0.03, 0.4, 0xd2d1cb], ['R', 28.4, 29.2, 2.2, 2.9, 0.03, 0.4, 0xd2d1cb], ...booth(18.6), ...booth(19.6)],
  rails: [['R', 4, 33.2, 4.55, 0.95, 1.34, 'bars', 0x222224], ['A', -0.5, 14, 4.55, 0.95, 1.34, 'bars', 0x222224], ['C', -0.2, 2.2, 4.55, 0.95, 1.04, 'bars', 0x222224], ['A', 5.4, 14, -0.1, 0.95, 3.9, 'bars', IRON]],
  boards: [...bricks('R', RIZOU), ...bricks('A', ARIST), ['A', 2.15, 3.05, 0.1, 1.9, 0.05, 'ventA'], ['A', 4.25, 5.35, 0.1, 1.9, 0.05, 'ventB'], ['A', 9.25, 10.55, 0.1, 1.9, 0.05, 'ventA'], ['A', 11.4, 13.7, 0, 4.2, 0.05, 'gate'], ['R', 15.3, 16.3, 0.1, 1.9, 0.05, 'ventB'], ['R', 17.3, 18.3, 0.1, 1.9, 0.05, 'ventA'], ['R', 21.3, 22.3, 0.1, 1.9, 0.05, 'ventB'], ['R', 1.2, 3.8, 0.3, 1.5, 0.05, 'green']],
  pictures: { brick: [110, 400, brick(false)], holes: [220, 420, brick(true)], ventA: [120, 200, vent(3, '#b8434a')], ventB: [120, 200, vent(19, '#39383d')], gate: [240, 430, gate], green: [240, 110, (g, w, h) => { ground(g, w, h, '#d6d3cb'), scrawl(g, 14, 14, w * 0.8, h * 0.7, '#6fae3a', 27, 13), scrawl(g, 14, 14, w * 0.8, h * 0.7, '#2c3a24', 27, 3); }] },
  street: [['clear', 'A', 10.1, 2.8, 1.8, 'tree'], ['clear', 'R', 0.5, 4.4, 2, 'tree'], ['clear', 'R', 22.6, 6.3, 2, 'tree'], ['clear', 'R', 37, 5.8, 2, 'tree'], ['mulberry', 'A', 2.8, 3.3, 0.65], ['mulberry', 'A', 5.9, 3.3, 0.85], ['mulberry', 'A', 10, 3.3, 0.9]],
};

const closed = (g, w, h) => { ground(g, w, h, '#4b5055'); for (let k = 0; k < 3; k++) (g.fillStyle = '#5c5a58'), g.fillRect(w * (0.02 + 0.33 * k), h * 0.03, w * 0.3, h * 0.24), (g.fillStyle = '#2f3438'), g.fillRect(w * (0.02 + 0.33 * k), h * 0.36, w * 0.3, h * 0.6); lattice(g, 0, h * 0.36, w, h * 0.6, '#767b7e', 8), (g.fillStyle = '#7d858b'), g.fillRect(0, h * 0.29, w, h * 0.05); };
const blocks = (g, w, h) => { ground(g, w, h, '#e4e2da'), (g.fillStyle = '#4a4c4e'); for (let y = 0; y < 6; y++) for (let x = 0; x < 13; x++) g.fillRect(w * (0.02 + 0.077 * x) - (y % 2) * 4, h * (0.06 + 0.16 * y), w * 0.045, h * 0.08); };
const entry = (g, w, h) => { ground(g, w, h, '#ddd6c2'), (g.fillStyle = '#53595a'); for (let y = 0; y < 4; y++) g.fillRect(w * 0.05, h * (0.1 + 0.21 * y), w * 0.2, h * 0.16); for (const x of [0.4, 0.5, 0.72, 0.82]) g.fillRect(w * x, h * 0.2, w * 0.05, h * 0.22); (g.strokeStyle = '#a69f8c'), (g.lineWidth = 2), g.strokeRect(w * 0.32, h * 0.06, w * 0.32, h * 0.94), g.strokeRect(w * 0.64, h * 0.06, w * 0.32, h * 0.94); };
const mural = (g, w, h) => {
  ground(g, w, h, '#93938f'); (g.fillStyle = '#2b2c30'); for (let k = 0; k < 9; k++) g.beginPath(), g.moveTo(w * (0.1 + 0.035 * k), h * 0.36), g.lineTo(w * (0.13 + 0.035 * k), h * 0.08), g.lineTo(w * (0.145 + 0.035 * k), h * 0.34), g.fill();
  for (const [x, a, s] of [[0.03, 0.42, 3], [0.56, 0.2, 9], [0.8, 0.17, 14]]) (g.fillStyle = '#c3c6c4'), g.beginPath(), g.ellipse(w * (x + a / 2), h * 0.62, (w * a) / 2, h * 0.2, 0, 0, 7), g.fill(), scrawl(g, w * (x + 0.02), h * 0.46, w * (a - 0.04), h * 0.32, '#b4b83e', s, 11), scrawl(g, w * (x + 0.02), h * 0.46, w * (a - 0.04), h * 0.32, '#26272b', s, 5);
};
const flames = (g, w, h) => { ground(g, w, h, '#93938f'); for (const [x, top, col] of [[0.02, 0.3, '#6a5f8c'], [0.2, 0.05, '#d9822f'], [0.42, 0.25, '#c9632a'], [0.6, 0, '#e09a45'], [0.78, 0.35, '#6a5f8c']]) (g.fillStyle = col), g.beginPath(), g.moveTo(w * x, h), g.quadraticCurveTo(w * (x - 0.08), h * 0.5, w * (x + 0.1), h * top), g.quadraticCurveTo(w * (x + 0.08), h * 0.5, w * (x + 0.2), h), g.fill(); };
const GREY = 0x93938f;
const grey = {
  name: 'kodrigktonos-aristotelous grey', at: AT, seed: 5448, levels: 6, gf: 4.8, fh: 3.1, back: 0, first: 1, paint: GREY, slab: [0.24, 0xc9c9c4], flats: { rail: 'bars', iron: 0x55575a, cloth: false },
  ring: [[-10.34, 15.46, 1], [-11.6, 21.2, 0], [-25.2, 18.3, 2], [-24.4, 14.8, 2], [-28.5, 13.9, 0], [-28.1, 11.7, 1]],
  frames: { E: { wall: 0 }, N: { wall: 5 } },
  storeys: { 0: [[1.2, 'blind'], [5.6, 'flats'], [5.87, 'blind']], 5: [[18.15, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.8, 0, 0x737475], ['N', 0, null, -0.8, 4.8, 0, GREY]],
  panes: [0, 1, 2, 3, 4].flatMap((k) => [['E', 0.15, 1.05, 5.7 + 3.1 * k, 7.3 + 3.1 * k, 0.04, WINDOW], ['N', 5.2, 5.9, 5.7 + 3.1 * k, 7 + 3.1 * k, 0.04, WINDOW]]),
  boxes: [['E', 3.1, 5.9, 2.75, 2.95, 0, 0.9, 0x858b90]],
  boards: [['E', 0.05, 3, 0, 4, 0.06, 'closed'], ['E', 3.3, 5.4, 2.98, 4.1, 0.06, 'blocks'], ['E', 3.4, 5.3, 0, 2.7, 0.06, 'entry'], ['N', 0.5, 14.5, 0, 4.6, 0.05, 'mural'], ['N', 1.6, 4.3, 4.62, 7.2, 0.05, 'flames']],
  floors: [['N', [[0.2, 0.1], [17.6, 0.1], [17.6, 3.1], [0.2, 3.1]], 0.05, false, 0x9c8e5a]],
  pictures: { closed: [320, 430, closed], blocks: [220, 116, blocks], entry: [190, 270, entry], mural: [700, 230, mural], flames: [180, 172, flames] },
  rails: [['N', 0.1, 17.6, 0, 1.6, 3.2, 'bars', 0x9b9a94], ['E', -0.5, 5.4, -0.1, 0.95, 2.6, 'bars', IRON]],
  street: [['clear', 'E', 5.9, 1.7, 1.5, 'tree'], ['clear', 'N', 2.5, 13.6, 1.8, 'tree'], ['clear', 'N', 12, 13.5, 1.8, 'tree'], ['mulberry', 'E', 0.6, 1.9, 0.7], ['mulberry', 'E', 7.4, 1.9, 0.75], ['mulberry', 'N', 4.4, 5, 1.3], ['mulberry', 'N', 12.9, 5, 1.3], ['bush', 'N', 8.5, 1.6, 0.7], ['bush', 'N', 15, 1.6, 0.7]],
};

const STONE = 0xb3a898;
const expert = {
  name: 'kodrigktonos-aristotelous expert', at: AT, seed: 11952, levels: 6, gf: 5.2, fh: 2.95, back: 0, first: 1, sun: true, paint: STONE, slab: [0.2, 0xbdb6aa], flats: { rail: 'bars', iron: 0x8b8a85, cloth: 0x9a8f80 }, worn: 0.35,
  ring: [[24, -19.6, 2], [37.7, -16.9, 0], [34.3, 0.7, 1], [20.5, -2, 0]],
  frames: { S: { wall: 2 } },
  storeys: { 2: [[0.5, 'blind'], [13.6, 'flats'], [14.06, 'blind']] },
  plain: [['S', 0, null, -0.8, 5.2, 0, 0xbdb3a4, 0.4]],
  panes: [['S', 1.5, 4.1, 0.1, 3.4, 0.05, SHOP, SMALL], ['S', 5.1, 7.7, 0.1, 3, 0.05, SHOP, SMALL], ['S', 8.6, 10.9, 0, 4.7, 0.05, DOOR, 0, 2]],
  boxes: [['S', 0.1, 0.25, -0.8, 5.2, 0, 0.15, 0xc9c5ba], ['S', 7.4, 8.2, 3.6, 4.3, 0, 0.4, 0xcfcdc5]],
  boards: [['S', 1.3, 4.2, 3.5, 4, 0.12, 'expert', 0.4], ['S', 1.4, 4.1, 4.05, 5, 0.06, 'upper', 0.1], ['S', 5, 7.7, 3.05, 3.5, 0.12, 'hair', 0.4], ['S', 5, 7.3, 3.6, 5, 0.06, 'poster', 0.15], ['S', 11.6, 13.7, 0, 3.9, 0.06, 'bars']],
  pictures: { expert: plate(330, 57, '#5d5794', [['Computer eXpert', 0.52, 'plain', 32, '#e9e7f2']]), upper: plate(240, 85, '#6d6f76', [['Computer eXpert', 0.3, 'plain', 24, '#b7b9c4']]), hair: plate(320, 53, '#26262a', [['HAIR EXTENSION & BEAUTY', 0.52, 'plain', 24, '#efeeea']]), poster: [230, 140, (g, w, h) => { ground(g, w, h, '#cfd0cb'); for (let k = 0; k < 4; k++) (g.fillStyle = '#878a8c'), g.fillRect(w * 0.1, h * (0.2 + 0.13 * k), w * (0.4 - 0.05 * (k % 2)), 4); (g.fillStyle = '#6b3524'), g.beginPath(), g.ellipse(w * 0.76, h * 0.6, w * 0.09, h * 0.36, 0, 0, 7), g.fill(); }], bars: [170, 310, (g, w, h) => { ground(g, w, h, '#2b2826'), (g.fillStyle = '#5d554d'); for (let x = 5; x < w; x += 12) g.fillRect(x, h * 0.22, 3, h * 0.78); g.fillRect(0, h * 0.2, w, 7); }] },
  glows: [['S', 4.6, 1.2, 3, 4, 1.9, 1.1]],
  street: [['clear', 'S', 5.1, 10.8, 1.5, 'tree'], ['mulberry', 'S', 5, 2.2, 1.1], ['mulberry', 'S', 11.8, 2.2, 0.95]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_17': { 11953: cafe, 3045: tan, 5448: grey, 11952: expert }, '16_18': { 4900: striped } };
