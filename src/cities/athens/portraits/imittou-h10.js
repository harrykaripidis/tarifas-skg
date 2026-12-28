// The old two-storey row on Υμηττού with the tyre shop at its corner. Mapillary 468662481423549, 636980327573066, 462867935559681 (November 2021) and 697416081354393, 186023463847488 (May 2022).
// The photographs lie some three metres off the map: positions are scaled so that both ends of the row fall on the ends of the map's wall.
import { BIG, DOOR, OFFICE, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [1685, 620];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const shutters = (col, dark, frame) => (g, w, h) => {
  ground(g, w, h, frame); (g.fillStyle = col), g.fillRect(5, 5, w - 10, h - 8);
  (g.fillStyle = dark); for (let y = 12; y < h - 10; y += 6) g.fillRect(10, y, w / 2 - 14, 2.5), g.fillRect(w / 2 + 4, y, w / 2 - 14, 2.5);
  g.fillRect(w / 2 - 1.5, 5, 3, h - 8);
};
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); };
function tiles(g, w, h) {
  ground(g, w, h, '#6b3a2c'); const r = dice(9);
  for (let x = 0; x < w; x += 9) (g.fillStyle = ['#9a5640', '#8a4a38', '#a9674c', '#7c4a3c'][Math.floor(r() * 4)]), g.fillRect(x, 0, 6, h);
}
function fruits(g, w, h) {
  ground(g, w, h, '#2c2e2e'); const r = dice(5);
  (g.strokeStyle = '#c9cbc6'), (g.lineWidth = 1.5);
  for (const x of [0.04, 0.1, 0.17, 0.32, 0.37, 0.56]) g.beginPath(), g.ellipse(w * x, h * (0.3 + 0.5 * r()), 17, 12, r() * 3, 0, 7), g.moveTo(w * x, h * 0.3), g.lineTo(w * x + 12, h * 0.12), g.stroke();
  const heap = (x, y, a, b, n) => { for (let k = 0; k < n; k++) (g.fillStyle = ['#c8372b', '#e0a52c', '#5f8f35', '#6d3a68', '#d8662c', '#d9cf6a'][k % 6]), g.beginPath(), g.arc(w * (x + a * r()), h * (y + b * r()), 9, 0, 7), g.fill(); };
  heap(0.36, 0.12, 0.14, 0.45, 34), heap(0.63, 0.66, 0.27, 0.25, 44), heap(0.95, 0.1, 0.05, 0.75, 16);
  says(g, 'Fruits', w * 0.25, h * 0.24, w * 0.14, 'brush', h * 0.25, '#58b83c'), says(g, '& Vegetables', w * 0.21, h * 0.5, w * 0.24, 'brush', h * 0.23, '#58b83c');
  says(g, '«το περιβόλι της', w * 0.74, h * 0.2, w * 0.36, 'comic', h * 0.2, '#58b83c'), says(g, 'Καισαριανής»', w * 0.76, h * 0.45, w * 0.3, 'comic', h * 0.2, '#58b83c');
}
function capriccio(g, w, h) {
  ground(g, w, h, '#17171a'); (g.strokeStyle = '#c98a3a'), (g.lineWidth = 4), (g.lineCap = 'round');
  for (let k = 0; k < 4; k++) g.beginPath(), g.moveTo(w * 0.07, h * (0.3 + 0.11 * k)), g.quadraticCurveTo(w * 0.15, h * (0.16 + 0.13 * k), w * 0.21, h * (0.46 + 0.09 * k)), g.stroke();
  says(g, 'AL CAPRICCIO', w * 0.61, h * 0.4, w * 0.7, 'slab', h * 0.36, '#ececec'), says(g, 'COFFEE  SNACK  CREPES', w * 0.55, h * 0.74, w * 0.5, 'plain', h * 0.17, '#cf9140');
  ['#2f8f4a', '#f2f2f0', '#c23a34'].forEach((c, k) => ((g.fillStyle = c), g.fillRect(w * 0.84 + k * 10, h * 0.65, 10, h * 0.2)));
}
function bar(g, w, h) {
  const m = w / 4.9; ground(g, w, h, '#1b1b1e');
  (g.fillStyle = '#e4e4e0'), g.fillRect(m * 0.85, 0, m * 2.6, h * 0.58), (g.fillStyle = '#b9bab7'); for (let y = 4; y < h * 0.58; y += 7) g.fillRect(m * 0.85, y, m * 2.6, 2);
  (g.fillStyle = '#2f5877'), g.fillRect(m * 0.85, h * 0.6, m * 1.7, h * 0.4), (g.fillStyle = '#8a5530'), g.fillRect(m * 0.8, h * 0.57, m * 3.4, h * 0.045);
  (g.fillStyle = '#f2b21c'), g.fillRect(m * 4.3, 0, m * 0.6, h);
  for (const u of [0.42, 3.85]) says(g, 'Al Capriccio', u * m, h * 0.36, m * 0.65, 'slab', m * 0.15, '#cf9140');
  (g.fillStyle = '#d9b233'); for (let k = 0; k < 3; k++) g.fillRect(m * 2.75, h * (0.68 + 0.08 * k), m * (0.8 - 0.15 * k), 4);
}
const mark = (g, x, y, s) => { (g.strokeStyle = '#2d4a8c'), (g.lineWidth = s * 0.09); for (let k = 0; k < 4; k++) g.beginPath(), g.moveTo(x + s * 0.14 * k, y + s), g.lineTo(x + s * (0.4 + 0.07 * k), y), g.stroke(); (g.strokeStyle = '#8a94a8'), g.beginPath(), g.moveTo(x + s * 0.55, y), g.lineTo(x + s, y + s), g.stroke(); };
function roof(g, w, h) {
  ground(g, w, h, '#dfe2e2'), mark(g, w * 0.05, h * 0.12, h * 0.42);
  says(g, 'ΑΝΩΣΗ Α.Ε.', w * 0.62, h * 0.42, w * 0.66, 'plain', h * 0.27, '#2d4a8c', 800), says(g, 'ΤΕΧΝΙΚΗ - ΚΑΤΑΣΚΕΥΑΣΤΙΚΗ', w * 0.5, h * 0.72, w * 0.92, 'plain', h * 0.13, '#3b4a66');
  (g.strokeStyle = '#a3a6a4'), (g.lineWidth = 4), g.strokeRect(0, 0, w, h);
}
function office(g, w, h) {
  ground(g, w, h, '#e6e8e8'); for (const x of [0.02, 0.84]) mark(g, w * x, h * 0.15, h * 0.6);
  says(g, 'ΑΝΩΣΗ Α.Ε.', w * 0.23, h * 0.4, w * 0.24, 'plain', h * 0.5, '#2d4a8c', 800), says(g, 'ΤΕΧΝΙΚΗ - ΚΑΤΑΣΚΕΥΑΣΤΙΚΗ', w * 0.23, h * 0.8, w * 0.28, 'plain', h * 0.2, '#3b4a66');
  says(g, 'ΠΩΛΗΣΕΙΣ ΔΙΑΜΕΡΙΣΜΑΤΩΝ', w * 0.63, h * 0.42, w * 0.34, 'plain', h * 0.3, '#4a5568'), says(g, 'ΑΝΩΣΗ', w * 0.94, h * 0.45, w * 0.1, 'plain', h * 0.4, '#2d4a8c', 800);
}
function officeWall(g, w, h) {
  ground(g, w, h, '#d9dbda'); (g.fillStyle = '#3b3d3e'); for (let k = 1; k < 6; k++) g.fillRect(0, (h * k) / 6, w, 2);
  const x = w * 0.27, b = w * 0.49; (g.fillStyle = '#8d979c'), g.fillRect(x, 0, b, h), (g.fillStyle = '#6d777c'); for (let k = 0; k < 24; k++) g.fillRect(x + (b * k) / 24, 0, 2, h);
  (g.fillStyle = '#4d565a'), g.fillRect(x + b * 0.32, 0, 4, h), g.fillRect(x + b * 0.68, 0, 4, h), (g.fillStyle = '#e8e8e2'), g.fillRect(x + b * 0.4, h * 0.3, b * 0.1, h * 0.08);
}
function rusty(g, w, h) {
  ground(g, w, h, '#35302b'); const r = dice(3); for (let k = 0; k < 40; k++) (g.fillStyle = ['#5a4a3c', '#6e6457', '#2a2624'][k % 3]), g.fillRect(w * r(), h * (0.3 + 0.6 * r()), 22, 12);
  (g.fillStyle = '#80776a'); for (let x = 2; x < w; x += 13) g.fillRect(x, 0, 3, h); for (const y of [0.02, 0.35, 0.7, 0.97]) g.fillRect(0, h * y, w, 4);
}
function tyres(g, w, h) {
  ground(g, w, h, '#17181a'); const r = dice(12), n = Math.round(w / 52);
  for (let k = 0; k < n; k++) for (let y = h - 14; y > h * 0.22 * r(); y -= 15) { const x = (k * w) / n + 4 * r(); (g.fillStyle = ['#2b2c2e', '#343537', '#232426'][Math.floor(r() * 3)]), g.beginPath(), g.roundRect(x, y, w / n - 3, 13, 6), g.fill(), (g.fillStyle = '#4a4b4d'), g.fillRect(x + 6, y + 3, w / n - 16, 1.5); }
}
function pirelli(g, w, h) { ground(g, w, h, '#e9a21e'), says(g, 'PIRELLI', w * 0.45, h * 0.36, w * 0.8, 'plain', h * 0.6, '#c4402a', 800), says(g, 'SERVICE', w * 0.45, h * 0.83, w * 0.5, 'plain', h * 0.24, '#3a2a18'); }
function dunlop(g, w, h) {
  ground(g, w, h, '#d9d873'); (g.fillStyle = '#ece52a'), g.fillRect(w * 0.72, 0, w * 0.28, h);
  g.beginPath(), g.arc(w * 0.09, h * 0.3, h * 0.11, 0, 7), (g.fillStyle = '#25272a'), g.fill(), says(g, 'DUNLOP', w * 0.4, h * 0.3, w * 0.5, 'plain', h * 0.24, '#25272a', 800);
}
function garage(g, w, h) {
  ground(g, w, h, '#8d8a7e'); for (let a = 0; a < 5; a++) for (let b = 0; b < 4; b++) (g.fillStyle = (a + b) % 3 ? '#6d746f' : '#a7aaa0'), g.fillRect((w * a) / 5 + 4, (h * b) / 4 + 4, w / 5 - 8, h / 4 - 8);
}
function scrawl(g, w, h) {
  ground(g, w, h, '#c9ab97'); (g.lineJoin = 'round'); const r = dice(21);
  for (const [col, wide] of [['#2d5f94', 26], ['#7fb2d6', 13]]) { (g.strokeStyle = col), (g.lineWidth = wide); const q = dice(8); g.beginPath(), g.moveTo(w * 0.1, h * 0.7); for (let k = 1; k < 13; k++) g.lineTo(w * (0.08 + 0.068 * k), h * (k % 2 ? 0.3 + 0.12 * q() : 0.7 + 0.14 * q())); g.stroke(); }
  (g.fillStyle = 'rgba(90,70,60,.25)'); for (let k = 0; k < 12; k++) g.fillRect(w * r(), h * 0.88, 30, h * 0.12);
}
function hexagon(g, w, h) {
  ground(g, w, h, '#c9c6bb'); (g.fillStyle = '#3f5f50'), g.beginPath(), g.moveTo(0, h / 2), g.lineTo(w * 0.22, 0), g.lineTo(w, 0), g.lineTo(w, h), g.lineTo(w * 0.22, h), g.fill();
  says(g, 'A', w * 0.62, h * 0.54, w * 0.5, 'slab', h * 1.05, '#27304f', 800);
}
function saint(g, w, h) {
  ground(g, w, h, '#cdc8bc'); (g.fillStyle = '#2b3355'), g.fillRect(0, 0, w * 0.2, h), (g.fillStyle = '#3f5f50'), g.beginPath(), g.moveTo(w * 0.2, 0), g.lineTo(w * 0.3, h / 2), g.lineTo(w * 0.2, h), g.fill(), says(g, 'N', w * 0.1, h * 0.54, w * 0.14, 'slab', h, '#cfd2cf', 800);
  (g.strokeStyle = '#26282a'), (g.lineWidth = 3); const r = dice(31); g.beginPath(), g.moveTo(w * 0.34, h * 0.6); for (let k = 0; k < 26; k++) g.quadraticCurveTo(w * (0.34 + 0.018 * k + 0.02 * r()), h * r(), w * (0.35 + 0.018 * k), h * (0.25 + 0.6 * r())); g.stroke();
}
const poster = (g, w, h) => { ground(g, w, h, '#c8246f'); (g.fillStyle = '#f0c9da'); for (const [y, a] of [[0.1, 0.5], [0.16, 0.66], [0.4, 0.5], [0.46, 0.4]]) g.fillRect((w * (1 - a)) / 2, h * y, w * a, h * 0.03); says(g, 'pop', w / 2, h * 0.68, w * 0.7, 'plain', h * 0.2, '#fff', 800); };

const WHITE = 0xf0efea, TERRA = 0x5f3c30, CEMENT = 0xc9c2b6, YELLOW = 0xe3bd2c, PEACH = 0xe3c6b3, RED = 0xb87a6e;
const G = 3, E = 6.1;
/** A balcony of the row: slab and thin railing. */
const slab = (f, a, z) => [f, a, z, G - 0.2, G - 0.04, 0, 0.85, 0xb9b5ab];
const rail = (f, a, z, col) => [f, a, z, G - 0.04, 0.95, 0.8, 'bars', col];
const balA = [[0.5, 3.9, 0x55504a], [15.6, 18.1, 0x2f5a45], [25.3, 27.7, 0xd9d9d4], [34, 36.9, 0x9aa0a3], [37.9, 40.8, 0x6f7f76]];
const balB = [[0.8, 3.9, 0x6f7f76], [5.2, 8, 0x5b5348], [15.7, 18.6, 0x3f3b38], [19, 23.4, 0x55524e], [24.6, 27.4, 0x55524e], [29, 36.4, 0x4c3431], [38.3, 42.2, 0x4c3431], [44, 49, 0x55524e]];
const eave = (f, a, z) => [f, a, z, E - 0.06, E + 0.05, 0, 0.6, TERRA];
/** One picture of tiles for every eight metres, or they stretch. */
const roofing = (f, a, z) => { const n = Math.round((z - a) / 8), b = (z - a) / n; return Array.from({ length: n }, (_, k) => [f, a + b * k, a + b * (k + 1), E + 0.05, E + 0.38, 0.6, 'tiles', 0, 0.55]); };
/** From the street only the ends of the tiles are seen, so they need a face of their own. */
const lip = (f, a, z) => roofing(f, a, z).map(([, u, v]) => [f, u, v, E - 0.08, E + 0.1, 0.62, 'tiles']);
const blind = (to) => [[to, 'blind']];

const row = {
  name: 'imittou-h10 row', at: AT, seed: 4233, levels: 2, gf: G, fh: 3.1, back: 0, first: 9, paint: WHITE, slab: [0.2, 0xb9b5ab],
  worn: { A: 0.3, B: 0.4 },
  ring: [[5.2, -17, 2], [-19.3, -52, 1], [-18.5, -56.3, 1], [-12.1, -60.5, 1], [19.8, -14.4, 1], [-16.8, 11.8, 2], [-22.9, 3.3, 2]],
  frames: { C: { wall: 1 }, D: { wall: 2 }, B: { wall: 3 }, A: { wall: 4 },
    sign: { wall: 4, from: [34.2, 2.3], to: [34.2, 4.3] }, back: { wall: 4, from: [34.2, 4.3], to: [34.2, 2.3] } },
  storeys: { 0: blind(42.72), 1: blind(4.37), 2: blind(7.66), 3: [[4.2, 'blind'], [8.7, 'blind', { tint: YELLOW }], [15.4, 'blind', { tint: PEACH }], [28.3, 'blind'], [42.5, 'blind', { tint: RED }], [56.06, 'blind']], 4: blind(45.01), 5: blind(10.46), 6: blind(34.67) },
  plain: [
    ['A', 0, 5, -0.8, G, 0, 0xb7c1ca, 0.3], ['A', 5, 33.3, -0.8, G, 0, WHITE, 0.35], ['A', 33.3, 37.6, -0.8, G, 0, 0xc6d0d8, 0.2], ['A', 37.6, null, -0.8, G, 0, WHITE, 0.4],
    ['B', 0, 8.7, -0.8, G, 0, 0xdad6ca, 0.5], ['B', 8.7, 15.4, -0.8, G, 0, PEACH, 0.7], ['B', 15.4, 28.3, -0.8, G, 0, 0xe6e2da, 0.4], ['B', 28.3, 42.5, -0.8, G, 0, RED, 0.5], ['B', 42.5, null, -0.8, G, 0, WHITE, 0.5],
    ['C', 0, null, -0.8, G, 0, WHITE, 0.5], ['D', 0, null, -0.8, G, 0, WHITE, 0.5],
    ['A', 0, null, E, 7, 0, CEMENT, 0.8], ['B', 0, 12.2, E, 7, 0, CEMENT, 0.8], ['B', 12.2, 15.4, E, 7.7, 0, PEACH, 0.7], ['B', 15.4, 28.3, E, 6.9, 0, WHITE, 0.7], ['B', 28.3, 42.5, E, 7.5, 0, RED, 0.5], ['B', 42.5, null, E, 6.9, 0, WHITE, 0.5],
  ],
  panes: [
    ['A', 2.35, 3.3, 0.7, 2.1, 0.04, WINDOW, 0, 1, 0], ['A', 7.6, 8.8, 0.7, 1.9, 0.04, WINDOW, 0, 1, 0], ['A', 34, 36.5, 0, 2.3, 0.05, BIG, OFFICE, 2], ['A', 41.2, 42.9, 0, 2.4, 0.05, BIG, SMALL],
    ['B', 9.3, 10.6, 0, 2.4, 0.05, DOOR], ['B', 16.2, 18.6, 0, 2.5, 0.05, BIG, SMALL], ['B', 19.4, 20.6, 0, 2.4, 0.05, DOOR], ['B', 22, 25, 0.1, 2.5, 0.05, BIG, SMALL, 2], ['B', 29.4, 33.2, 0.1, 2.6, 0.05, BIG, SMALL, 2], ['B', 34.6, 38.6, 0.1, 2.6, 0.05, BIG, SMALL, 2], ['B', 40, 41.3, 0, 2.4, 0.05, DOOR], ['B', 44.5, 47, 0.8, 2.3, 0.04, WINDOW, 0, 1, 0], ['B', 49, 50.2, 0, 2.4, 0.05, DOOR],
  ],
  boxes: [
    ['A', 0, 45, E, 6.98, -0.25, -0.02, CEMENT], ['B', 0, 12.2, E, 6.97, -0.25, -0.02, CEMENT], ['B', 12.2, 15.4, E, 7.68, -3, -0.02, PEACH], ['B', 15.4, 28.3, E, 6.88, -0.25, -0.02, WHITE], ['B', 28.3, 42.5, E, 7.48, -0.25, -0.02, RED], ['B', 42.5, 56, E, 6.88, -0.25, -0.02, WHITE],
    eave('A', -0.1, 45.6), eave('B', 0, 12.2), eave('B', 15.4, 28.3), ['B', 12.1, 15.5, 7.6, 7.75, -3, 0.35, TERRA], ['B', 28.3, 42.5, 7.42, 7.56, 0, 0.25, 0x9a4f44], ['B', 10.4, 11.2, E, 8.1, -1.4, -0.7, 0xc2bcae],
    ...balA.map(([a, z]) => slab('A', a, z)), ...balB.map(([a, z]) => slab('B', a, z)),
    ['A', 4.85, 5.75, 4.2, 4.85, 0, 0.35, 0xc9cac5], ['A', 22.75, 23.5, 4, 4.6, 0, 0.35, 0xc9cac5], ['B', 14.5, 15.3, 4.3, 4.9, 0, 0.35, 0xc9cac5],
    ...[4.65, 14.1, 24.55, 33.25].map((u) => ['A', u, u + 0.1, 0, E - 0.06, 0, 0.1, 0xb4b3ad]), ['B', 4.15, 4.3, 0, E - 0.06, 0, 0.12, 0x5a4a3e],
    ['A', 6.1, 14.05, 2.35, 3.95, 0.02, 0.18, 0x2c2e2e], ['A', 14.25, 19, 2.2, 2.78, 0, 0.12, 0xd6d8d8], ['A', 19.1, 24.5, 2.65, 3.95, 0, 0.3, 0x17171a],
    ['A', 14.2, 19, 6.45, 8.55, 0.02, 0.12, 0x9a9d9b], ['A', 31.6, 36.5, 6.42, 7.75, 0.02, 0.2, 0xb9bab4], ['A', 31.75, 36.35, 6.55, 7.62, 0.2, 0.22, 0xcfd1cc],
    ['A', 37.95, 40.75, G, 3.75, 0.72, 0.76, 0x3f9a70],
    // the bus shelter
    ['A', 27.3, 32.3, 2.42, 2.55, 1.5, 3, 0x9ba3a6], ['A', 27.4, 27.52, 0, 2.42, 1.7, 2.8, 0x4a4f52], ['A', 29.2, 29.3, 0, 2.42, 1.65, 1.75, 0x3a3e40], ['A', 30.5, 31.9, 0.25, 2.3, 1.6, 1.75, 0x3a3e40], ['A', 28, 30.2, 0.45, 0.52, 1.8, 2.2, 0x33363a],
    ['A', 34.15, 34.25, 3, 4.1, 2.35, 4.25, 0xd5d8d8],
  ],
  rails: [...balA.map(([a, z, c]) => rail('A', a, z, c)), ...balB.map(([a, z, c]) => rail('B', a, z, c))],
  cloths: [['A', 7, 13.8, 2.33, 1.8, 0.45, 0xb9bfa2], ['A', 41, 45, 3.6, 3.4, 0.9, 0xe9b93a], ['B', 15.8, 21.6, 2.76, 2.2, 0.5, 0xdeddd6], ['B', 21.8, 28, 2.76, 2.2, 0.5, 0xdeddd6], ['B', 29, 35.4, 2.76, 2.2, 0.5, 0xdcc4bd], ['B', 35.6, 42, 2.76, 2.2, 0.5, 0xdcc4bd]],
  rounds: [
    ['A', 23.6, 2.5, 0.13, -0.2, 8.5, 0x2c3a36], ['A', 24.5, 2.5, 0.12, -0.2, 8.5, 0x6e5446], ['A', 34.2, 2.3, 0.08, -0.2, 4.2, 0x9aa1a4],
    ...[[37.9, 1.5], [38.6, 1.9], [39.3, 1.7], [40, 2], [40.7, 1.6]].map(([u, y]) => ['A', u, 0.75, 0.33, -0.1, y, 0x232427]),
    ...[[1.2, 1], [1.9, 1.2], [2.6, 1.1], [3.3, 1.3], [4, 1.2], [4.7, 0.9], [8.4, 1.1]].map(([u, y]) => ['B', u, 0.5, 0.33, -0.1, y, 0x232427]),
  ],
  boards: [
    ...lip('A', 0, 45), ...lip('B', 0, 12.2), ...lip('B', 15.4, 28.3),
    ...roofing('A', 0, 45), ...roofing('B', 0, 12.2), ...roofing('B', 15.4, 28.3),
    ['A', 1.8, 3.1, G, 5.35, 0.05, 'brown'], ['A', 6, 8.4, 3.97, 5.4, 0.05, 'brown'], ['A', 10.7, 12.6, 3.97, 5.4, 0.05, 'white'], ['A', 16.1, 17.3, G, 5.4, 0.05, 'green'], ['A', 21.4, 22.6, 3.97, 5.3, 0.05, 'grey'], ['A', 25.9, 27.1, G, 5.3, 0.05, 'grey'], ['A', 30.4, 31.9, 3.75, 5.3, 0.05, 'grey'], ['A', 34.8, 36.1, G, 5.3, 0.05, 'grey'], ['A', 38.6, 39.7, G, 5.3, 0.05, 'green'], ['A', 41.9, 43, 3.85, 5.3, 0.05, 'green'],
    ['B', 1.8, 2.8, G, 5.3, 0.05, 'green'], ['B', 5.9, 6.9, G, 5.3, 0.05, 'white'], ['B', 8.9, 9.8, 3.9, 5.2, 0.05, 'grey'], ['B', 16.2, 17.3, G, 5.2, 0.05, 'brown'], ['B', 19.7, 20.7, G, 5.2, 0.05, 'white'], ['B', 21.6, 22.6, G, 5.2, 0.05, 'grey'], ['B', 25.5, 26.5, G, 5.2, 0.05, 'grey'], ['B', 30, 31, G, 5.2, 0.05, 'white'], ['B', 34.3, 35.3, G, 5.2, 0.05, 'grey'], ['B', 39.4, 40.4, G, 5.2, 0.05, 'white'], ['B', 45.8, 46.9, G, 5.2, 0.05, 'grey'], ['B', 51, 52.4, 3.9, 5.2, 0.05, 'grey'],
    ['A', 6.12, 14.03, 2.37, 3.93, 0.2, 'fruits', 0.15], ['A', 9.4, 13.8, 0, 2.3, 0.05, 'roller'], ['A', 14.27, 18.98, 2.22, 2.76, 0.14, 'office', 0.15], ['A', 14.25, 19, 0, 2.18, 0.05, 'officeWall'],
    ['A', 19.12, 24.48, 2.67, 3.93, 0.32, 'capriccio', 0.6], ['A', 19.2, 24.1, 0, 2.62, 0.06, 'bar'], ['A', 25.2, 27.8, 0, 2.4, 0.05, 'rusty'], ['A', 14.22, 18.98, 6.47, 8.53, 0.14, 'roof'],
    ['A', 37.7, 41.1, 0, 2.2, 0.35, 'tyres'], ['A', 41, 44.98, 2.45, 3.25, 0.08, 'pirelli', 0.1], ['A', 42.95, 44.98, 0.7, 2.42, 0.07, 'goodyear'], ['A', 43.2, 44.9, 3.72, 4.6, 0.35, 'elastika', 0.2],
    ['A', 39.7, 42.8, 6.5, 6.98, 0.05, 'vourla'], ['A', 42.85, 45, 6.45, 6.98, 0.04, 'hexagon'], ['B', 0, 8, 6.45, 6.98, 0.04, 'saint'],
    ['A', 30.52, 31.88, 0.3, 2.28, 1.77, 'poster', 0.5], ['sign', 0.05, 1.95, 3.02, 4.08, 0.07, 'rites'], ['back', 0.05, 1.95, 3.02, 4.08, 0.07, 'rites'],
    ['B', 0.02, 4.1, 2.2, 2.77, 0.07, 'vulcan', 0.1], ['B', 0.02, 4.1, 0.4, 2.18, 0.06, 'dunlop'], ['B', 4.7, 8, 0, 2.6, 0.05, 'garage'], ['B', 11.4, 15, 0, 2.3, 0.04, 'scrawl'],
  ],
  pictures: {
    tiles: [400, 32, tiles], brown: [90, 170, shutters('#4a3a32', '#2c221e', '#cfcfc9')], white: [90, 170, shutters('#d2d2cb', '#8f918c', '#bdbdb6')], green: [90, 170, shutters('#2f5443', '#1b3329', '#8f938c')], grey: [90, 170, shutters('#8b929c', '#5b626d', '#b9bcbc')],
    fruits: [700, 138, fruits], roller: [200, 110, roller('#4d463e', '#2e2a26')], office: [580, 66, office], officeWall: [380, 184, officeWall], capriccio: [600, 141, capriccio], bar: [440, 235, bar], rusty: [180, 166, rusty], roof: [440, 190, roof], tyres: [360, 230, tyres],
    pirelli: [440, 88, pirelli], goodyear: plate(220, 186, '#27376b', [['GOODYEAR', 0.42, 'plain', 34, '#e8c52c']]), elastika: plate(190, 98, '#d9482a', [['ΕΛΑΣΤΙΚΑ', 0.3, 'plain', 28, '#f3d9a0'], ['● ●', 0.68, 'plain', 34, '#ece9e2']]),
    vourla: plate(310, 48, '#dcdcd6', [['ΒΟΥΡΛΙΩΤΙΚΑ', 0.34, 'plain', 25, '#4a3f8c'], ['ΜΕΖΕΔΟΠΩΛΕΙΟ', 0.76, 'plain', 14, '#4a3f8c']]), hexagon: [215, 53, hexagon], saint: [640, 42, saint], poster: [140, 204, poster],
    rites: plate(200, 111, '#dfe2e4', [['ΓΡΑΦΕΙΟ', 0.32, 'plain', 30, '#3a4a86'], ['ΤΕΛΕΤΩΝ', 0.68, 'plain', 30, '#3a4a86']]), vulcan: plate(420, 58, '#e6bd35', [['ΒΟΥΛΚΑΝΙΖΑΤΕΡ', 0.54, 'plain', 40, '#2b2620']]), dunlop: [380, 184, dunlop], garage: [230, 180, garage], scrawl: [260, 166, scrawl],
  },
  glows: [['A', 21.8, 1.2, 3.4, 2, 2.4, 1]],
  street: [
    ['clear', 'A', 6.3, 7.3, 1.5, 'tree'], ['clear', 'A', 15.8, 7.4, 1.5, 'tree'], ['clear', 'A', 44.3, 7.4, 1.5, 'tree'], ['clear', 'B', 34.6, 2.1, 1.5, 'tree'], ['clear', 'B', 42.1, 1.9, 1.5, 'tree'], ['clear', 'B', 49.6, 1.7, 1.5, 'tree'],
    ['orange', 'A', 12.4, 2.3, 0.55], ['planter', 'A', 18.7, 0.6], ['planter', 'A', 19.6, 2.5], ['planter', 'A', 21.4, 2.5], ['planter', 'A', 33.7, 0.6], ['planter', 'A', 36.9, 0.6], ['basket', 'A', 25.3, 2.4], ['scooter', 'A', 3.2, 2.2, 90],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '24_29': { 4233: row } };
