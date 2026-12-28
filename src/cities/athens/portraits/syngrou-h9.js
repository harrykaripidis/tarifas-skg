// Office slab on Συγγρού above the BP station (15_31/153). Measured on Mapillary 2345009012625884 and 699836092739048 (November 2025) for the avenue, 402081648341384, 4882931235153931 and 1116192892488012 (November 2021) for the sides, 497069701966609 (February 2022).
// The map draws slab, station and garage as one block of one height: here the ring is the high part alone, and the station, the parking and the lower wing are boxes against it.
import { BIG, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [-584, 1116];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const blot = (g, r, x, y, a, col) => { (g.fillStyle = col), g.beginPath(); for (let k = 0; k < 9; k++) { const t = (k / 9) * 6.283, b = a * (0.45 + 0.75 * r()); g.lineTo(x + Math.cos(t) * b * 1.25, y + Math.sin(t) * b); } g.fill(); };

function peel(g, w, h) {
  const r = dice(77), dark = h * 0.37; ground(g, w, h, '#c6c4be');
  for (let k = 0; k < 1100; k++) blot(g, r, w * r(), (h - dark) * r(), 1.5 + 6 * r() * r(), ['#b9a28b', '#d2d0ca', '#b39a82', '#d6d4cf'][k % 4]);
  for (let k = 0; k < 11; k++) { const x = w * r(), y = (h - dark) * (0.12 + 0.75 * r()); for (let j = 0; j < 26; j++) blot(g, r, x + 80 * (r() - 0.5), y + 50 * (r() - 0.5), 2 + 7 * r(), '#b59c84'); }
  (g.fillStyle = '#1d1e27'), g.fillRect(0, h - dark, w, dark);
  for (let k = 0; k < 40; k++) blot(g, r, w * r(), h - dark * r(), 10 + 14 * r(), k % 2 ? '#252a3d' : '#17171c');
  for (let k = 0; k < 800; k++) { const y = r(); blot(g, r, w * r(), h - dark * (1 - y), 1 + 5 * r() * r() + 3 * y * r(), ['#c4c0b8', '#b5a897', '#cfccc6'][k % 3]); }
  (g.fillStyle = 'rgba(90,86,80,.25)'); for (let y = 0; y < h; y += h / 5) g.fillRect(0, y, w, 1.5);
  (g.fillStyle = '#25232a'), g.fillRect(w * 0.595, 0, 5, h);
}
const scrawl = (back, slat, seed) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, back); (g.fillStyle = slat); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2);
  for (let k = 0; k < 9; k++) { const x = w * (0.04 + 0.1 * k); (g.strokeStyle = ['#c9c9cc', '#3a3440', '#b9a4b6', '#d5d5d3'][k % 4]), (g.lineWidth = 3 + 5 * r()), g.beginPath(), g.moveTo(x, h * (0.4 + 0.4 * r())); for (let j = 0; j < 6; j++) g.quadraticCurveTo(x + w * 0.12 * r(), h * (0.25 + 0.7 * r()), x + w * 0.1 * r(), h * (0.3 + 0.6 * r())); g.stroke(); }
};
const roller = (g, w, h) => { ground(g, w, h, '#dcdcd8'); (g.fillStyle = '#b3b4b1'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); };
function network(g, w, h) {
  ground(g, w, h, '#d9dade'); (g.fillStyle = '#1c3f86'), g.beginPath(), g.moveTo(w * 0.36, h * 0.14), g.lineTo(w * 0.64, h * 0.14), g.lineTo(w * 0.64, h * 0.8), g.lineTo(w * 0.52, h * 0.8), g.lineTo(w * 0.47, h), g.lineTo(w * 0.44, h * 0.8), g.lineTo(w * 0.36, h * 0.8), g.fill();
  says(g, 'ΔΕΔΔΗΕ', w * 0.5, h * 0.48, w * 0.24, 'plain', h * 0.5, '#f4f5f7', 800);
}
function volta(g, w, h) { ground(g, w, h, '#17924a'); says(g, 'VOLTA', w * 0.58, h * 0.54, w * 0.42, 'plain', h * 0.8, '#f3f6f2', 800), says(g, '4u', w * 0.83, h * 0.3, w * 0.08, 'plain', h * 0.42, '#f3f6f2', 800); }
function shop(g, w, h) {
  ground(g, w, h, '#15191b'); const m = w / 7.8;
  for (const [u, a] of [[0.1, 1.3], [1.5, 1.6], [3.3, 1.6], [5, 0.8], [5.9, 1.8]]) (g.fillStyle = '#2a3133'), g.fillRect(u * m, h * 0.14, a * m, h * 0.82), (g.fillStyle = 'rgba(205,220,215,.1)'), g.fillRect((u + a * 0.55) * m, h * 0.14, a * 0.25 * m, h * 0.82);
  (g.fillStyle = '#e9ece4'), g.fillRect(3.5 * m, h * 0.2, 1.2 * m, h * 0.06), (g.fillStyle = '#17924a'), g.fillRect(0.1 * m, h * 0.14, 1.3 * m, h * 0.26), g.fillRect(3.4 * m, h * 0.3, 1.4 * m, h * 0.07), g.fillRect(5.9 * m, h * 0.14, 1.8 * m, h * 0.24);
  says(g, 'VOLTA', 0.75 * m, h * 0.27, 1.1 * m, 'plain', h * 0.11, '#eef3ec', 800), says(g, 'VOLTA', 6.8 * m, h * 0.26, 1.5 * m, 'plain', h * 0.12, '#eef3ec', 800), (g.fillStyle = '#2f62b5'), g.fillRect(6 * m, h * 0.46, 1.2 * m, h * 0.2);
}
function flower(g, w, h) {
  ground(g, w, h, '#eef0ea'); const x = w / 2, y = h / 2;
  for (const [a, col] of [[0.48, '#0d8a45'], [0.38, '#6fb52c'], [0.27, '#f2dc2e'], [0.15, '#fbfbf3']]) { (g.fillStyle = col), g.beginPath(); for (let k = 0; k < 36; k++) { const t = (k / 36) * 6.283, b = w * a * (k % 2 ? 0.82 : 1); g.lineTo(x + Math.cos(t) * b, y + Math.sin(t) * b); } g.fill(); }
}
function aegean(g, w, h) {
  ground(g, w, h, '#1d2c63'); says(g, 'Parking 24h', w * 0.11, h * 0.55, w * 0.16, 'plain', h * 0.42, '#e8eaf0'), says(g, 'AEGEAN', w * 0.52, h * 0.55, w * 0.17, 'plain', h * 0.68, '#eef0f4', 800), says(g, 'Πλυντήριο 24h', w * 0.84, h * 0.55, w * 0.17, 'plain', h * 0.42, '#e8eaf0');
  for (const x of [0.385, 0.66]) (g.fillStyle = '#eef0f4'), g.beginPath(), g.arc(w * x, h / 2, h * 0.38, 0, 7), g.fill(), (g.fillStyle = '#c23a35'), g.beginPath(), g.arc(w * x, h / 2, h * 0.2, 0, 7), g.fill();
  (g.fillStyle = '#d5d8de'), g.beginPath(), g.moveTo(w * 0.24, h * 0.25), g.lineTo(w * 0.34, h * 0.25), g.lineTo(w * 0.34, h * 0.75), g.lineTo(w * 0.22, h * 0.75), g.fill();
}

const STONE = 0xa59d94, WALL = 0x7d766e, PALE = 0xb9b7b1, WHITE = 0xdfe0dc, GREEN = 0x17814a, YELLOW = 0xc98f2c, POST = 0x6d625b;
const F = [0, 1, 2, 3, 4].map((k) => 5.4 + 3.1 * k);
/** Open galleries between stone bands, as the avenue and the yard both have them. */
const bands = (f, a, z, o, floors) => floors.map((y) => [f, a, z, y - 0.15, y + 0.85, 0, o, STONE]);
const posts = (f, a, z, n, y0, y1, o) => Array.from({ length: n - 1 }, (_, k) => a + ((z - a) * (k + 1)) / n).map((u) => [f, u - 0.07, u + 0.07, y0, y1, o - 0.2, o - 0.05, POST]);

const slab = {
  name: 'syngrou-h9 slab', at: AT, seed: 153, levels: 6, gf: 5.4, fh: 3.1, back: 0, first: 9, paint: PALE, slab: [0.2, STONE],
  ring: [[0.92, -4.31, 1], [23.46, -27.04, 0], [33.7, -16.9, 2], [27.5, -10.8, 2], [29.9, -7, 1], [19.2, 4.9, 1], [15.2, 0.87, 1], [10.63, 5.48, 1]],
  frames: {
    S: { wall: 0 }, U: { wall: 4 }, T: { wall: 5 }, R: { wall: 6 }, E: { wall: 7 },
    W: { wall: 4, from: [-0.1, 1.3], to: [14.26, 10.97] }, C: { wall: 7, from: [14.98, -2.68], to: [18.05, -7.85] },
    K: { wall: 7, from: [-1.5, 0], to: [-1.5, 3.6] }, L: { wall: 7, from: [-1.5, 3.6], to: [16.4, 3.6] }, G: { wall: 7, from: [16.4, 3.6], to: [18.8, -0.4] },
  },
  storeys: { 0: [[32.02, 'blind', { tint: WALL }]], 4: [[16.01, 'blind']], 5: [[5.68, 'blind']], 6: [[6.5, 'blind', { tint: WALL }]], 7: [[13.8, 'blind']] },
  plain: [['S', 0, null, -0.8, 5.4, 0, 0x57524d], ['U', 0, null, -0.8, 5.4, 0, PALE], ['T', 0, null, -0.8, 5.4, 0, PALE], ['R', 0, null, -0.8, 5.4, 0, PALE], ['E', 0, null, -0.8, 5.4, 0, WHITE]],
  panes: [
    ...F.map((y, k) => ['S', 3, 31, y + 0.1, y + 2.5, 0.04, BIG, OFFICE, 16, k + 1]), ...F.map((y, k) => ['R', 0.5, 6.1, y + 0.1, y + 2.5, 0.04, BIG, OFFICE, 4, k + 1]),
    ...F.flatMap((y, k) => [['T', 0.9, 2.1, y + 0.7, y + 2.3, 0.04, BIG, OFFICE, 1, k + 1], ['T', 3.6, 4.6, y + 0.7, y + 2.3, 0.04, BIG, OFFICE, 1, k + 1]]),
    ['U', 0.5, 15.5, F[4] + 0.1, F[4] + 2.5, 0.04, BIG, OFFICE, 8, 5],
    ['S', 3.2, 10.8, 3.4, 5, 0.05, BIG, OFFICE, 5],
    ['L', 2.2, 4.9, 0.6, 3.4, 0.05, BIG, SMALL, 3], ['L', 9.5, 13.4, 1.2, 4, 0.05, BIG, SMALL, 1], ...[0.5, 1.95, 3.4].map((u) => ['G', u, u + 0.8, 3.2, 4.5, 0.04, BIG, OFFICE, 1, 1]),
    ['C', 0.4, 5.6, 3.5, 4.7, 0.04, BIG, OFFICE, 5], ['W', 0.7, 9.6, 4.7, 6.1, 0.04, BIG, OFFICE, 6], ['W', 10.4, 16.6, 4.7, 6.1, 0.04, BIG, OFFICE, 4],
    ...[0, 1, 2].map((k) => ['W', 0.9, 16.4, 7.4 + 3.1 * k, 9.25 + 3.1 * k, 0.04, BIG, OFFICE, 8, k + 1]),
  ],
  boxes: [
    ...bands('S', 1.5, 32, 1.5, F), ['S', 1.5, 32, 20.6, 22.5, -0.3, 1.5, STONE], ['S', 1.5, 2.9, -0.8, 20.6, 0, 1.48, STONE], ['S', 31.1, 31.98, -0.8, 20.6, 0.95, 1.48, STONE], ...posts('S', 2.9, 31.1, 8, 6.2, 20.6, 1.5), ['S', 29.7, 31.1, -0.8, 5.25, 0, 0.3, STONE],
    ...bands('R', 0, 6.4, 1.1, F), ['R', 0, 6.4, 20.6, 22.5, -0.3, 1.1, STONE], ['R', 0.02, 0.6, 5.3, 20.6, 0.6, 1.08, STONE], ...posts('R', 0.6, 6.4, 3, 6.2, 20.6, 1.1),
    ...bands('U', 0, 16, 1, [F[4]]), ['U', 0, 16, 20.6, 22.5, -0.3, 1, STONE], ...posts('U', 0, 16, 5, 18.5, 20.6, 1),
    ['E', 0, 13.8, 20.9, 22.49, -0.3, 0, 0xc4c2bc], ['T', 0, 5.68, 20.9, 23.8, -4, 0, PALE],
    ['S', 10.2, 21.1, 3.1, 4.2, 0, 0.9, 0xd9dade], ['S', 21.1, 29.7, 3.1, 4.3, 0, 0.95, GREEN], ['S', 28.2, 29.5, -0.2, 1.15, 3.2, 4.1, 0x23589c], ['S', 26.7, 27.9, -0.2, 1.15, 3.2, 4.1, 0x2d4038],
    ['E', -1.5, 16.4, -0.8, 5, 0, 3.6, WHITE], ['E', -1.7, 16.6, 5, 5.7, 0, 4.1, WHITE], ['E', -1.75, 16.65, 5.12, 5.45, 0, 4.16, GREEN], ['L', 13.9, 14.4, -0.8, 5, 0, 0.45, WHITE],
    ['G', 0, 4.66, -0.8, 5, -5, 0, WHITE], ['G', 0, 4.7, 5, 5.7, -5, 0.3, WHITE], ['G', 0, 4.75, 5.12, 5.45, -5, 0.36, GREEN],
    ['C', 0, 6.01, -0.8, 5.2, -6, 0, PALE], ['C', 0.3, 5.7, 0, 2.6, 0, 0.03, 0x24262a], ['C', 0.2, 5.8, 2.75, 3.3, 0, 0.35, 0x24366f],
    ['W', 0, 17.3, -0.8, 17, -12, 0, STONE], ...[0, 1, 2].map((k) => ['W', 0, 17.3, 6.3 + 3.1 * k, 7.35 + 3.1 * k, 0, 0.9, STONE]), ['W', 0, 17.3, 15.4, 17.01, 0, 0.9, STONE], ['W', 0.01, 0.8, 6.4, 15.4, 0, 0.88, STONE], ['W', 16.5, 17.29, 6.4, 15.4, 0, 0.88, STONE], ...posts('W', 0.8, 16.5, 4, 7.3, 15.4, 0.9),
    ['W', 0.9, 9.6, -0.4, 3.3, 0, 0.03, 0x1b1d20], ['W', 10.4, 16.6, -0.4, 3.3, 0, 0.03, 0x1f2124], ['W', 0, 17.3, 3.4, 4.5, 0, 0.5, 0x1d2c63], ['W', 9.65, 10.35, -0.8, 3.4, 0, 0.3, 0xc9c7c0], ['W', 1, 1.7, -0.3, 1.7, 1.2, 1.7, 0xd8d8d6], ['W', 8.6, 9.3, -0.3, 1.7, 1.2, 1.7, 0xd8d8d6],
  ],
  rails: [...F.map((y) => ['S', 2.9, 31.1, y + 0.85, 0.35, 1.4, 'bars', 0x8c8882]), ...F.map((y) => ['R', 0.6, 6.4, y + 0.85, 0.3, 1, 'bars', 0x8c8882]), ['L', 0.2, 3.2, 0.2, 0.95, 1.2, 'bars', 0xd9dad6]],
  cloths: [['L', 1.2, 6.4, 4.8, 1.9, 1.5, 0xa39282], ['R', 0.7, 2.4, 11.5, 1.3, 0.5, YELLOW], ['R', 2.6, 4.4, 14.6, 1.3, 0.5, YELLOW], ['R', 0.7, 2.4, 17.7, 1.3, 0.5, YELLOW], ['R', 2.6, 4.4, 20.5, 1.3, 0.5, YELLOW], ['U', 3.4, 6.2, 20.5, 1.2, 0.5, YELLOW], ['U', 9.8, 12.6, 20.5, 1.2, 0.5, YELLOW], ['W', 4.9, 8.4, 15.3, 1.2, 0.5, YELLOW], ['W', 8.9, 12.3, 15.3, 1.2, 0.5, YELLOW]],
  boards: [
    ['E', 0.02, 13.78, 5.4, 20.9, 0.04, 'peel'], ['S', 11.4, 21.8, 0, 3.1, 0.06, 'shut'], ['S', 3, 11.3, 0, 3.2, 0.06, 'scrawl'], ['S', 10.22, 21.08, 3.12, 4.18, 0.93, 'network', 0.3], ['S', 21.12, 29.68, 3.12, 4.28, 0.98, 'volta', 0.8],
    ['S', 21.85, 29.65, 0, 3.1, 0.06, 'shop', 0.35], ['K', 0.5, 3.1, 0, 2.9, 0.05, 'roller'], ['K', 0.4, 3.2, 3.2, 4, 0.05, 'lube', 0.3], ['L', 15.2, 17.6, 0, 4.1, 0.05, 'roller'], ['L', 14.5, 17.8, 4.15, 4.95, 0.06, 'lube', 0.4], ['L', 9.2, 13.8, 4.1, 4.95, 0.3, 'green'], ['L', 7.2, 8.2, 1.4, 3.1, 0.06, 'poster'], ['L', 12.3, 13.7, 4.9, 6.3, 0.6, 'flower', 0.5],
    ['W', 0.05, 17.25, 3.42, 4.48, 0.53, 'aegean', 0.5], ['C', 0.4, 2.6, 2.8, 3.25, 0.38, 'parking', 0.3],
  ],
  pictures: {
    peel: [414, 465, peel], shut: [620, 186, scrawl('#6b645f', '#4d4844', 31)], scrawl: [420, 162, scrawl('#8f8c89', '#8a8784', 58)], network: [660, 66, network], volta: [660, 90, volta], roller: [150, 180, roller], aegean: [690, 44, aegean], flower: [130, 130, flower],
    shop: [468, 186, shop], lube: plate(260, 66, '#17814a', [['Λιπαντήριο', 0.54, 'plain', 36, '#eef4ec']]), green: plate(60, 20, '#17814a', []), poster: plate(80, 130, '#17814a', [['24h', 0.4, 'plain', 34, '#f0e6d8']]), parking: plate(180, 38, '#24366f', [['Parking', 0.54, 'plain', 26, '#eef0f4']]),
  },
  glows: [['S', 25.4, 2, 3.4, 3, 2.2, 1.3]],
  street: [['clear', 'S', 19.9, 2.8, 1.5, 'tree'], ['mulberry', 'S', 30.6, 3.9, 0.8], ['mulberry', 'S', 4.5, 2.8, 0.6], ['bush', 'S', 6.1, 2.8, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_31': { 153: slab } };
