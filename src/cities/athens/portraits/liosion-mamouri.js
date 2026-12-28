// Λιοσίων with Μαμούρη. Measured on Mapillary 382333850514705, 163539486085111, 413741857286627, 3094309490819948, 358782999578677, 1273603239792515, 571069284452571, 1027436878129242, 435630925002835 and 1114496346038194 (all February 2022).
// The photos place every front about 2 m behind the wall of the map, so widths come from two photos crossed, not from one.
// Three blocks and the paint shop are open at the street and have their shops on an inner wall: hence the frames A.
import { BIG, CAFE, DOOR, MARKET, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-983, -1762];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); };
const scrawl = (g, x, y, a, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = a * 0.05), g.beginPath(), g.moveTo(x, y); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + a * (k / 9 - 0.1), y - a * 0.45 * r(), x + (a * k) / 9, y + a * 0.25 * (r() - 0.5)); g.stroke(); };

function stone(g, w, h) {
  ground(g, w, h, '#4c433b'); const r = dice(23), tint = ['#675b50', '#5d5047', '#736758', '#51463e', '#64514a', '#7d7263', '#574e47'];
  for (let y = 0; y < h; ) {
    const a = 6 + 8 * r();
    for (let x = -10 * r(); x < w; ) { const b = 8 + 22 * r(); (g.fillStyle = tint[(7 * r()) | 0]), g.fillRect(x + 1, y + 1 + 2 * r(), b - 2, a - 2), (x += b); }
    y += a;
  }
}
function steel(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#a9b2b5'), f.addColorStop(0.35, '#7d888e'), f.addColorStop(1, '#5d6972'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#49525a'); for (const x of [0, 0.49, 0.98]) g.fillRect(w * x, 0, 3, h); g.fillRect(0, h * 0.3, w, 2);
  (g.fillStyle = '#d8c832'), g.fillRect(w * 0.3, h * 0.48, w * 0.3, h * 0.07), scrawl(g, w * 0.1, h * 0.86, w * 0.7, '#a83a3e', 5);
}
function plateDoor(g, w, h) {
  ground(g, w, h, '#626d7c'), (g.fillStyle = '#a5a69f'), g.fillRect(0, 0, w, h * 0.23), (g.fillStyle = '#d8c832'), g.fillRect(w * 0.32, h * 0.47, w * 0.24, h * 0.05);
  (g.strokeStyle = '#1d2024'), (g.lineWidth = 4), g.beginPath(), g.ellipse(w / 2, h * 0.7, w * 0.43, h * 0.11, 0, 0, 7), g.stroke(), scrawl(g, w * 0.18, h * 0.71, w * 0.66, '#1d2024', 9);
}
function oldDoor(g, w, h) {
  ground(g, w, h, '#3b2e27'); (g.fillStyle = '#4e3d33'); for (const x of [0.06, 0.53]) for (const [y, a] of [[0.03, 0.15], [0.2, 0.13], [0.42, 0.28], [0.74, 0.2]]) g.fillRect(w * x, h * y, w * 0.41, h * a);
  (g.fillStyle = '#17191a'); for (const x of [0.13, 0.6]) g.fillRect(w * x, h * 0.44, w * 0.27, h * 0.24); (g.fillStyle = '#6b5546'), g.fillRect(0, h * 0.355, w, h * 0.035);
}
function shutter(g, w, h) {
  ground(g, w, h, '#5f564d'); (g.fillStyle = '#8b8073'); for (const x of [0.05, 0.56]) for (let y = 5; y < h - 5; y += 6) g.fillRect(w * x, y, w * 0.39, 3); (g.fillStyle = '#17181a'), g.fillRect(w * 0.45, 0, w * 0.1, h);
}

const CORNICE = 0x67424c, SAND = 0xa88f63;
const old = {
  name: 'liosion-mamouri stone', at: AT, seed: 26510, levels: 2, gf: 5.6, fh: 4.4, back: 0, first: 9, sun: false, paint: 0x807060, slab: [0.1, 0x807060], worn: 0.4,
  ring: [[-16.9, 7.3, 1], [-5.6, 5.1, 1], [-1.7, 16.2, 0], [-13.3, 19, 2], [-14.7, 13.2, 2], [-15.5, 13.4, 2]],
  frames: { M: { wall: 0 }, L: { wall: 1 }, X: { wall: 0, from: [11.51, 0], to: [14.9, 0] } },
  storeys: { 0: [[11.51, 'blind']], 1: [[11.76, 'blind']], 3: [[5.97, 'blind']], 4: [[0.82, 'blind']], 5: [[6.26, 'blind']] },
  plain: [['M', 0, null, -0.8, 5.6, 0, 0x7b6c5e], ['L', 0, null, -0.8, 5.6, 0, 0x7b6c5e]],
  panes: [],
  boxes: [
    ['M', -0.25, 11.6, 9.95, 10.85, 0, 0.22, CORNICE], ['L', -0.1, 12, 9.95, 10.85, 0, 0.22, CORNICE], ['M', -0.4, 11.65, 10.85, 11, 0, 0.42, 0x54393c], ['L', -0.1, 12.15, 10.85, 11, 0, 0.42, 0x54393c],
    ['M', 11.52, 14.9, -0.8, 7, -5.5, -0.05, 0x7b6c5e], ['M', 11.52, 14.95, 7, 7.15, -5.5, 0.1, 0x6b4a40],
    ['M', 0.2, 9.6, 4.32, 4.42, 0, 0.1, 0x9c8c78], ['L', 3.2, 7.1, 2.12, 2.26, 0, 0.12, SAND], ['L', 8, 11.7, 4.32, 4.42, 0, 0.1, 0xa3806c],
    ['L', 0.35, 0.72, -0.8, 1.75, 0, 0.12, SAND], ['L', 2.28, 2.65, -0.8, 1.75, 0, 0.12, SAND], ['L', 0.4, 2.6, 5.05, 5.35, 0, 0.18, 0xc4c1b8],
    ['L', 0.2, 2.8, 5.72, 5.88, 0, 0.85, 0x8c867c], ['L', 8.3, 11.3, 5.72, 5.88, 0, 0.85, 0x8c867c], ['L', 4.7, 6.2, 5.8, 6.4, 0, 0.09, 0xb9b6ad],
  ],
  rails: [['L', 0.25, 2.75, 5.88, 0.95, 0.8, 'ornate', 0x2b2a2a], ['L', 8.35, 11.25, 5.88, 0.95, 0.8, 'ornate', 0x2b2a2a], ['L', 4.4, 6.4, 2.3, 0.85, 0.35, 'bars', 0x2f2c2a]],
  boards: [
    ...[0, 5.755].flatMap((u) => [0, 5].map((y) => ['M', u, u + 5.755, y, y + 4.99, 0.04, 'stone'])), ...[0, 5.88].flatMap((u) => [0, 5].map((y) => ['L', u, u + 5.88, y, y + 4.99, 0.04, 'stone'])),
    ['X', 0, 3.38, 0, 3.49, 0.02, 'stone'], ['X', 0, 3.38, 3.5, 6.98, 0.02, 'stone'],
    ['M', 0.75, 2.4, 0, 4.3, 0.09, 'plateDoor'], ['M', 3.1, 4.7, 2.65, 4.3, 0.09, 'barred'],
    ...[0.95, 3.45, 5.85, 8.35].map((u) => ['M', u, u + 1.15, 6.4, 8.9, 0.09, 'shutter']),
    ['X', 1.2, 2.1, 4, 5.2, 0.06, 'hole'], ['X', 1.1, 2.3, 1.9, 2.75, 0.06, 'hole'],
    ['L', 0.75, 2.25, 0, 5, 0.09, 'oldDoor'], ['L', 4.75, 6.05, 2.3, 5.2, 0.09, 'shutter'], ['L', 4.85, 5.95, 0, 2.05, 0.09, 'green'], ['L', 7.2, 8.6, 0, 4.25, 0.09, 'steel'], ['L', 9.05, 11.45, 0, 4.25, 0.09, 'steel'],
    ...[0.9, 4.8, 9.2].map((u) => ['L', u, u + 1.2, 5.9, 8.9, 0.09, 'shutter']),
  ],
  pictures: {
    stone: [420, 360, stone], steel: [130, 260, steel], plateDoor: [165, 400, plateDoor], oldDoor: [130, 380, oldDoor], shutter: [80, 180, shutter],
    barred: [140, 145, (g, w, h) => { ground(g, w, h, '#a5a69f'), (g.fillStyle = '#23282a'), g.fillRect(6, h * 0.52, w - 12, h * 0.42), (g.fillStyle = '#4a5254'); for (let x = 12; x < w; x += 12) g.fillRect(x, h * 0.52, 1.5, h * 0.42); (g.fillStyle = '#c9c9c2'), g.fillRect(w * 0.48, h * 0.5, 6, h * 0.46); }],
    hole: [32, 32, (g, w, h) => ground(g, w, h, '#25211f')], green: [90, 160, (g, w, h) => { ground(g, w, h, '#2f4a43'), (g.fillStyle = '#263c37'), g.fillRect(w * 0.48, 0, 3, h), g.fillRect(0, h * 0.5, w, 3); }],
  },
  street: [['clear', 'L', 6.3, 2.4, 2, 'tree'], ['clear', 'L', -2.2, 2.4, 2, 'tree'], ['mulberry', 'L', 0.1, 2.5, 0.65], ['mulberry', 'L', 6.6, 2.5, 0.65], ...[-1.2, 1.7, 4.6, 9].map((u) => ['bollard', 'L', u, 2.7])],
};

/** Shelves behind glass, too far away to tell what is on them. */
const shelves = (frame, tint, seed) => (g, w, h) => {
  ground(g, w, h, '#1b1d1e'); const r = dice(seed); for (let y = h * 0.24; y < h * 0.9; y += h * 0.12) { for (let x = 6; x < w - 14; x += 13) (g.fillStyle = tint[(tint.length * r()) | 0]), g.fillRect(x, y + 5 * r(), 10, h * 0.085); (g.fillStyle = '#4a463f'), g.fillRect(0, y + h * 0.09, w, 2); }
  (g.fillStyle = frame); for (const x of [0, 0.32, 0.64, 0.97]) g.fillRect(w * x, 0, w * 0.03, h); g.fillRect(0, h * 0.15, w, h * 0.035), g.fillRect(0, h * 0.95, w, h * 0.05);
};
/** A sign whose words the photos do not give: its colours only. */
const blurred = (back, ink, seed) => (g, w, h) => { ground(g, w, h, back); const r = dice(seed); (g.fillStyle = ink); for (const y of [0.22, 0.5, 0.76]) for (let x = w * 0.08; x < w * 0.88; ) { const a = w * (0.03 + 0.05 * r()); g.fillRect(x, h * y, a, h * 0.1), (x += a + w * 0.02); } };
function mural(g, w, h) {
  ground(g, w, h, '#8d8b90'); (g.fillStyle = '#74508f'), g.beginPath(), g.moveTo(0, h), g.lineTo(w * 0.1, h * 0.35), g.lineTo(w * 0.45, h * 0.3), g.lineTo(w * 0.62, h * 0.05), g.lineTo(w * 0.8, h * 0.4), g.lineTo(w, h * 0.3), g.lineTo(w, h), g.fill();
  const r = dice(31); for (let k = 0; k < 15; k++) (g.fillStyle = ['#e4e2dc', '#cfd3bd', '#c9b6cf', '#a83f4a'][k % 4]), (g.strokeStyle = '#1e1b22'), (g.lineWidth = 4), g.beginPath(), g.ellipse(w * (0.08 + 0.84 * r()), h * (0.45 + 0.42 * r()), w * 0.055, h * (0.08 + 0.1 * r()), 3 * r(), 0, 7), g.fill(), g.stroke();
}

const PALE = 0xd6d2c8, PILLAR = 0xaaa7a0, DARK = 0x4b4844;
const gold = {
  name: 'liosion-mamouri gold', at: AT, seed: 24693, levels: 6, gf: 5, fh: 3, back: 1, first: 1, sun: true, paint: PALE, slab: [0.28, 0xcfcac0],
  flats: { rail: 'ornate', iron: 0xc9c4b8, cloth: false },
  ring: [[27.8, -11.3, 2], [18.7, -8.4, 2], [20.3, -3.4, 0], [8.8, 0.2, 1], [4.3, -13.8, 1], [25.1, -19.6, 0]],
  frames: { W: { wall: 3 }, N: { wall: 4 }, A: { wall: 3, from: [0, -3.2], to: [14.7, -3.2] }, C: { wall: 3, from: [9.75, -1], to: [14.7, -1] }, side: { wall: 3, from: [9.75, -3.2], to: [9.75, -1] } },
  storeys: { 3: [[14.7, 'flats']], 4: [[13.2, 'flats'], [21.59, 'blind']] },
  plain: [['N', 0, 18.35, -0.8, 5, 0, 0x8d8b8b], ['A', 0, null, -0.8, 5, 0, DARK], ['C', 0, null, -0.8, 5, 0, 0x8f8b84], ['side', 0, null, -0.8, 5, 0, 0x77736d]],
  panes: [['C', 0.3, 4.3, 0.05, 2.75, 0.05, BIG, CAFE, 3]],
  boxes: [
    ...[[0, 0.6], [3.75, 4.45], [9.3, 9.95], [14.05, 14.7]].map(([a, z]) => ['W', a, z, -0.8, 4.7, -0.65, -0.02, PILLAR]), ['W', 0, 14.7, 4.7, 5, -0.35, -0.02, PILLAR], ['N', 18.35, 21.59, 4.7, 5, -0.35, -0.02, PILLAR],
    ['W', 9.25, 10, 1.4, 3.6, -0.02, 0.06, 0xdedcd6], ['W', 14, 14.65, 1.4, 3.6, -0.02, 0.06, 0xdedcd6],
    ...[0.2, 1.6, 2.95, 4.25].map((u) => ['C', u, u + 0.14, -0.2, 2.9, 0.05, 0.14, 0x59657a]), ['C', 0.2, 4.4, 2.78, 2.92, 0.05, 0.16, 0x59657a],
    ...[[14.2, 14.4], [18.9, 19.1], [15.4, 15.55], [17.75, 17.9]].map(([a, z]) => ['N', a, z, 6, 19.4, 0, 0.08, 0xc2beb4]), ['N', 14.2, 19.1, 19.4, 19.6, 0, 0.08, 0xc2beb4],
  ],
  floors: [['W', [[0, 0], [14.7, 0], [14.7, -3.25], [0, -3.25]], 4.98, false, 0x8b867d]],
  cloths: [
    ['W', 0.3, 7.2, 7.85, 1.4, 1.8, 0xc58a3a], ['W', 7.4, 14.3, 7.85, 1.4, 1.6, 0xb98a4c], ['W', 0.3, 7.2, 10.85, 1.4, 1.8, 0xc58a3a], ['W', 7.4, 14.3, 10.85, 1.4, 1.7, 0xa98a68], ['W', 0.3, 14.3, 16.85, 1.4, 0.5, 0xb99a6a],
    ['N', 0.4, 6.4, 16.85, 1.4, 0.8, 0x9b8468], ['N', 6.7, 12.8, 16.85, 1.4, 0.8, 0x9b8468], ['W', 0.65, 3.7, 4.65, 0.95, 0.25, 0x3f6f62], ['W', 4.5, 9.25, 4.65, 0.95, 0.25, 0x3f6f62], ['W', 10, 14, 4, 0.75, 0.6, 0x9d9a92],
  ],
  boards: [
    ['A', 0.4, 3.7, 0, 2.9, 0.06, 'goods', 0.25], ['A', 0.4, 3.7, 2.95, 3.5, 0.09, 'blue', 0.2], ['A', 4.5, 7, 0, 2.9, 0.06, 'books', 0.3], ['A', 7.2, 9.5, 0.3, 2.7, 0.06, 'goods', 0.2], ['A', 4.5, 9.5, 2.95, 3.5, 0.09, 'dark'],
    ['N', 7.6, 12.6, 0, 3.1, 0.06, 'mural'], ['N', 13.6, 18, 0, 2.7, 0.06, 'goods', 0.2], ['N', 13.6, 18, 2.75, 4.3, 0.08, 'photos', 0.15],
  ],
  pictures: {
    goods: [300, 270, shelves('#3b3f42', ['#8d8a7c', '#b0643c', '#4c6b57', '#c2b89a', '#54627a'], 7)], books: [230, 270, shelves('#97262a', ['#c9b25a', '#b5b0a2', '#a24a3c', '#5c7d92'], 12)],
    blue: [200, 34, blurred('#2f6695', '#d4dde3', 3)], dark: [200, 24, blurred('#2c2b2a', '#77726a', 4)], mural: [420, 260, mural], photos: [220, 80, blurred('#4b3a34', '#a3907a', 8)],
  },
  hedges: [],
  glows: [['A', 2.2, 1, 3, 2, 2, 1], ['A', 6.5, 1, 3, 2.4, 2, 1]],
  street: [['clear', 'W', 3, 4, 5, 'tree'], ['clear', 'W', 11, 4, 5, 'tree'], ['mulberry', 'W', 0.9, 3.9, 0.6], ['mulberry', 'W', 8, 3.9, 0.6], ['planter', 'W', 10.5, 0.7], ['planter', 'W', 13.5, 0.7], ...[9.5, 11.4, 13.3].map((u) => ['bollard', 'W', u, 4.1])],
};

const WHITE = 0xe2e0d9, GREEN = 0x1f8464;
const green = {
  name: 'liosion-mamouri green', at: AT, seed: 24697, levels: 6, gf: 5, fh: 3.1, back: 1, first: 1, sun: true, paint: WHITE, slab: [0.3, 0xe6e4de],
  flats: { rail: 'bars', iron: 0x45474c, cloth: false },
  ring: [[27, -5.5, 2], [28.8, -0.1, 2], [31.3, -0.9, 2], [33.7, 6.7, 2], [13, 13.2, 1], [8.8, 0.2, 0]],
  frames: { W: { wall: 4 }, S: { wall: 3 }, A: { wall: 4, from: [0, -3.2], to: [13.66, -3.2] }, end: { wall: 4, from: [13.64, -3.2], to: [13.64, 0] } },
  storeys: { 3: [[21.7, 'blind']], 4: [[1, 'blind'], [12.9, 'flats'], [13.66, 'blind']] },
  plain: [['A', 0, null, -0.8, 5, 0, 0x55524d], ['end', 0, null, -0.8, 5, 0, 0xbab7af], ['S', 0, null, -0.8, 5, 0, 0xd9ccb0, 0.5]],
  panes: [['A', 5, 8.6, 0.05, 2.7, 0.05, BIG, MARKET, 2], ['A', 9.2, 12.9, 0.05, 2.9, 0.05, BIG, SMALL, 2]],
  boxes: [
    ...[[0, 0.75], [4.35, 4.95], [8.45, 9.1], [12.95, 13.62]].map(([a, z]) => ['W', a, z, -0.8, 4.7, -0.65, -0.02, 0xc6c5c0]), ['W', 0, 13.6, 4.7, 5, -0.35, -0.02, 0xc6c5c0],
    ['S', 3.3, 21.7, 2.35, 2.7, 0, 0.03, 0xb67f7a], ['S', 3.3, 21.7, 2.02, 2.35, 0, 0.03, 0x9fa9a8], ['S', 1, 21.7, 1.7, 2.02, 0, 0.03, 0xb8954f],
  ],
  floors: [['W', [[0, 0], [13.66, 0], [13.66, -3.25], [0, -3.25]], 4.98, false, 0xa3a099]],
  cloths: [1, 2, 3, 4].flatMap((k) => [['W', 1.3, 6.8, 4.85 + 3.1 * k, 1.4, k === 3 ? 0.5 : 1.8, GREEN], ['W', 7, 12.6, 4.85 + 3.1 * k, 1.4, 1.6, GREEN]]),
  boards: [
    ['A', 0.9, 4.2, 0, 2.6, 0.06, 'red', 0.2], ['A', 0.9, 4.2, 2.65, 2.95, 0.1, 'strip', 0.3], ['A', 0.9, 3.4, 3.05, 4.7, 0.08, 'olive', 0.1],
    ['A', 5, 8.6, 2.75, 3.15, 0.1, 'athina', 0.6], ['A', 5, 8.6, 3.25, 4.7, 0.08, 'market', 0.12], ['A', 9.2, 12.9, 3.25, 4.7, 0.08, 'market', 0.1],
    ['W', 12.98, 13.55, 2.7, 3.6, 0.02, 'notice'], ['W', 8.48, 9.05, 0.4, 2.7, 0.02, 'papers'],
  ],
  pictures: {
    red: [300, 236, shelves('#8a1f26', ['#3c3735', '#5b4d44', '#88796a'], 21)], strip: [260, 26, blurred('#c3c78a', '#7a2a24', 14)], olive: [220, 146, blurred('#5f5e30', '#2f2f1a', 15)],
    athina: plate(360, 40, '#bccb8a', [['ATHINA MINI MARKET', 0.54, 'plain', 30, '#b3202c']]), market: plate(330, 134, '#4a4f3c', [['ATHINA MINI MARKET', 0.3, 'plain', 30, '#a59f78']]),
    notice: [60, 90, blurred('#4f9c86', '#dfe8df', 16)], papers: [60, 230, (g, w, h) => { ground(g, w, h, '#b9b6b0'); const r = dice(18); for (let k = 0; k < 22; k++) (g.fillStyle = ['#e8e6e0', '#d3d8d9', '#6fa3a8', '#c9bfae'][k % 4]), g.fillRect(w * 0.7 * r(), h * 0.9 * r(), w * 0.4, h * 0.09); }],
  },
  glows: [['A', 6.8, 1, 3, 2.4, 2.1, 1.2], ['A', 11, 1, 3, 2.2, 1.9, 1]],
  street: [['clear', 'W', 5.5, 4.1, 3, 'tree'], ['clear', 'W', 14, 3.9, 2, 'tree'], ['mulberry', 'W', 9.4, 3.9, 0.6], ['mulberry', 'S', 2.2, 1.6, 0.9], ...[0.5, 2.6, 7.2, 11.3].map((u) => ['bollard', 'W', u, 4.1])],
};

function taxi(g, w, h) {
  ground(g, w, h, '#2f3c63'), says(g, 'ΦΩΤΕΙΝΟΣ', w / 2, h * 0.24, w * 0.9, 'plain', h * 0.23, '#e3c53a'), says(g, 'TAXI', w / 2, h * 0.52, w * 0.6, 'plain', h * 0.32, '#e3c53a', 800), says(g, 'αγορές - πωλήσεις', w / 2, h * 0.79, w * 0.86, 'plain', h * 0.15, '#e3c53a');
}
function cab(g, w, h) {
  ground(g, w, h, '#4b4e55'), (g.fillStyle = '#8f949b'), g.beginPath(), g.moveTo(0, h), g.lineTo(w * 0.5, h * 0.42), g.lineTo(0, h * 0.2), g.fill();
  (g.fillStyle = '#d9cf2e'), g.beginPath(), g.moveTo(w * 0.02, h * 0.5), g.lineTo(w * 0.05, h * 0.28), g.lineTo(w * 0.2, h * 0.1), g.lineTo(w * 0.42, h * 0.1), g.lineTo(w * 0.6, h * 0.3), g.lineTo(w * 0.62, h * 0.5), g.fill();
  (g.fillStyle = '#23272c'), g.beginPath(), g.moveTo(w * 0.12, h * 0.27), g.lineTo(w * 0.22, h * 0.14), g.lineTo(w * 0.4, h * 0.14), g.lineTo(w * 0.52, h * 0.28), g.fill(); for (const x of [0.15, 0.51]) g.beginPath(), g.arc(w * x, h * 0.5, h * 0.075, 0, 7), g.fill();
  says(g, 'ΑΓΟΡΕΣ - ΠΩΛΗΣΕΙΣ', w * 0.67, h * 0.68, w * 0.6, 'plain', h * 0.08, '#e8e8e4'), says(g, 'ΑΝΤΑΛΛΑΓΕΣ', w * 0.67, h * 0.79, w * 0.5, 'plain', h * 0.08, '#e8e8e4');
}
function tyres(g, w, h) {
  ground(g, w, h, '#d9d8d3'), says(g, '61', w / 2, h * 0.07, w * 0.8, 'plain', w * 0.6, '#26282a'); for (let k = 0; k < 4; k++) (g.fillStyle = '#26282a'), g.beginPath(), g.ellipse(w / 2, h * (0.25 + 0.2 * k), w * 0.34, h * 0.085, 0, 0, 7), g.fill(), (g.fillStyle = '#a8abad'), g.beginPath(), g.ellipse(w / 2, h * (0.25 + 0.2 * k), w * 0.2, h * 0.05, 0, 0, 7), g.fill();
}

const GREY = 0xc6c0b4, SAIL = 0x2f7d66;
const cabs = {
  name: 'liosion-mamouri taxi', at: AT, seed: 27103, levels: 6, gf: 5.1, fh: 2.95, back: 0, first: 1, sun: true, paint: GREY, slab: [0.24, 0xcfcbc1],
  flats: { rail: 'bars', iron: 0xb5aca0, cloth: false },
  ring: [[-34.8, -9.3, 2], [-35.5, -12.4, 2], [-33, -12.5, 2], [-33.1, -15.3, 0], [-16.8, -18.2, 1], [-13, -6.2, 1], [-17.2, -5.1, 1], [-16.1, -0.4, 1], [-39.7, 4.2, 2], [-39.7, -7.6, 2]],
  frames: { E: { wall: 4 }, S: { wall: 5 }, F: { wall: 6 }, M: { wall: 7 }, A: { wall: 4, from: [0, -3], to: [12.58, -3] } },
  storeys: { 4: [[1, 'blind'], [11, 'flats'], [12.58, 'blind']], 5: [[4.34, 'blind', { worn: 0.5 }]], 6: [[4.82, 'flats']], 7: [[0.5, 'blind'], [8.3, 'flats'], [16.1, 'flats'], [24.04, 'flats']] },
  plain: [['A', 0, null, -0.8, 5.1, 0, 0x5a554f], ['S', 0, 1.35, -0.8, 5.1, 0, 0xaaa59b], ['F', 0, null, -0.8, 5.1, 0, 0x99948b], ['M', 0, null, -0.8, 5.1, 0, 0xaaa59b, 0.5]],
  panes: [['A', 0.9, 4.6, 0.05, 2.7, 0.05, BIG, SMALL, 2], ['A', 5.2, 7.8, 0.05, 2.7, 0.05, BIG, SMALL], ['F', 1.3, 4.6, 0.05, 2.5, 0.05, BIG, SMALL, 2], ['M', 17.6, 20.4, 0.05, 2.7, 0.05, BIG, SMALL, 2], ['M', 21, 23.6, 0.05, 2.7, 0.05, SHOP, SMALL], ['M', 13.6, 15.2, 0, 2.5, 0.05, DOOR]],
  boxes: [
    ...[[0, 0.6], [4.6, 5.05], [7.85, 8.3], [12, 12.56]].map(([a, z]) => ['E', a, z, -0.8, 4.8, -0.6, -0.02, 0x9c988f]), ['E', 0, 12.56, 4.8, 5.1, -0.35, -0.02, 0xaaa59b], ['S', 1.35, 4.34, 4.8, 5.1, -0.35, -0.02, 0xaaa59b],
  ],
  floors: [['E', [[0, 0], [12.58, 0], [12.58, -3.05], [0, -3.05]], 5.08, false, 0x8b867d]],
  cloths: [...[1, 2, 3].map((k) => ['E', 7.7, 10.7, 4.95 + 2.95 * k, 1.3, 1.8, SAIL]), ['E', 1.3, 7.4, 16.75, 1.4, 1.4, SAIL], ['E', 7.7, 10.7, 16.75, 1.4, 0.5, SAIL], ['E', 1.3, 10.7, 19.7, 1.4, 0.5, SAIL], ['F', 0.3, 4.5, 16.75, 1.4, 0.9, SAIL], ['F', 0.1, 4.7, 4.5, 1.6, 1, 0x3a6f60]],
  boards: [
    ['E', 0.95, 4.95, 2.75, 4.75, 0.1, 'taxi', 0.25], ['E', 5.25, 7.95, 2.75, 4.75, 0.1, 'cab', 0.2], ['E', 12, 12.56, 0.6, 3.9, 0.02, 'tyres'], ['E', 10.9, 12.5, 3.95, 4.95, 0.06, 'mini', 0.3],
    ['A', 8.5, 12.3, 0, 2.9, 0.06, 'shop', 0.3], ['A', 8.5, 12.3, 2.95, 3.5, 0.09, 'redsign', 0.3], ['F', 1.3, 4.6, 2.55, 3.35, 0.09, 'beds', 0.15],
    ['M', 3, 7, 0, 3, 0.06, 'roller'], ['M', 8.5, 12.5, 0, 3, 0.06, 'roller'],
  ],
  pictures: {
    taxi: [440, 220, taxi], cab: [300, 222, cab], tyres: [60, 350, tyres], mini: plate(170, 106, '#4d8f3c', [['MINI', 0.28, 'plain', 32, '#e9e4c8'], ['MARKET', 0.62, 'plain', 32, '#e0473a']]), roller: [160, 120, roller('#807c73', '#59554e')],
    shop: [300, 230, shelves('#7f2b27', ['#b8483a', '#d0b34e', '#5f8c5a', '#c9c5b9'], 26)], redsign: plate(300, 44, '#6d2224', [['MINI MARKET', 0.54, 'plain', 28, '#e0cfa9']]),
    beds: plate(330, 80, '#c8ccd2', [['ΕΠΙΠΛΟ', 0.25, 'plain', 24, '#33457a'], ['ΣΤΡΩΜΑΤΑ', 0.56, 'plain', 20, '#33457a'], ['FOM STROM', 0.84, 'plain', 18, '#a8323a']]),
  },
  glows: [['A', 10.4, 1, 3, 2.4, 2, 1.1], ['F', 3, 1, 2.6, 2, 1.9, 1]],
  street: [['clear', 'E', 13.3, 5.2, 2.5, 'tree'], ...[1.5, 5, 8.5, 11.8].map((u) => ['bollard', 'E', u, 6.4])],
  rails: [['M', 24.7, 25.9, 0, 0.85, 1.6, 'bars', 0xa8483a], ['M', 27, 28.2, 0, 0.85, 1.6, 'bars', 0xa8483a]],
};

/** The ribbon of colours that runs along the signs of the paint shop. */
function ribbon(g, x, y, a, h) {
  const f = g.createLinearGradient(x, 0, x + a, 0); [['#d8374a', 0], ['#ec8a2e', 0.3], ['#e6cf3c', 0.5], ['#63b04a', 0.75], ['#4aa58c', 1]].forEach(([c, t]) => f.addColorStop(t, c));
  (g.strokeStyle = f), (g.lineWidth = h * 0.4), g.beginPath(), g.moveTo(x, y); for (let k = 1; k <= 24; k++) g.lineTo(x + (a * k) / 24, y + Math.sin(k * 0.65) * h * 0.4); g.stroke();
}
function vivechrom(g, w, h) {
  ground(g, w, h, '#eef0e2'), (g.fillStyle = '#1f4f8f'), g.fillRect(0, 0, w, h * 0.55), says(g, 'Vivechrom', w * 0.42, h * 0.32, w * 0.5, 'plain', h * 0.17, '#f4f6f8'), says(g, "let's colour", w * 0.83, h * 0.4, w * 0.24, 'plain', h * 0.09, '#dfe8f2');
  ribbon(g, w * 0.36, h * 0.12, w * 0.32, h * 0.12), ribbon(g, w * 0.03, h * 0.78, w * 0.4, h * 0.22), ribbon(g, w * 0.7, h * 0.78, w * 0.27, h * 0.22), says(g, 'MG', w * 0.57, h * 0.76, w * 0.16, 'slab', h * 0.18, '#6b7f62');
}
function vitex(g, w, h) {
  ground(g, w, h, '#dfe9c9'), (g.fillStyle = '#3f86bd'), g.fillRect(0, 0, w * 0.36, h), (g.fillStyle = '#f3f3ef'), (g.strokeStyle = '#c42f3a'), (g.lineWidth = h * 0.05), g.beginPath(), g.ellipse(w * 0.18, h * 0.5, w * 0.15, h * 0.26, 0, 0, 7), g.fill(), g.stroke();
  says(g, 'vitex', w * 0.18, h * 0.5, w * 0.24, 'plain', h * 0.24, '#24508e', 800), ribbon(g, w * 0.4, h * 0.5, w * 0.2, h * 0.26), says(g, 'MG', w * 0.7, h * 0.46, w * 0.16, 'slab', h * 0.24, '#6b7f62'), ribbon(g, w * 0.82, h * 0.5, w * 0.16, h * 0.26);
}
const fascia = (what) => (g, w, h) => {
  ground(g, w, h, '#7fc0a0'), (g.fillStyle = '#5b5f93'), g.fillRect(0, h * 0.88, w, h * 0.12), (g.fillStyle = '#eceff0'), g.beginPath(), g.roundRect(w * 0.04, h * 0.08, w * 0.8, h * 0.74, h * 0.1), g.fill();
  if (what === 'vechro') says(g, 'VECHRO', w * 0.5, h * 0.38, w * 0.5, 'plain', h * 0.38, '#5a6670'), says(g, 'PAINTS', w * 0.5, h * 0.67, w * 0.24, 'plain', h * 0.16, '#6fb58f'), (g.strokeStyle = '#63b07f'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.17, h * 0.4, h * 0.17, 0, 5), g.stroke();
  else ribbon(g, w * 0.08, h * 0.45, w * 0.24, h * 0.3), says(g, 'MG', w * 0.44, h * 0.45, w * 0.16, 'slab', h * 0.34, '#8d9c8a'), ribbon(g, w * 0.56, h * 0.45, w * 0.24, h * 0.3);
};
function post(g, w, h) {
  ground(g, w, h, '#e4e6e6'), (g.fillStyle = '#2f9c62'), g.fillRect(0, h * 0.82, w, h * 0.18), (g.fillStyle = '#8d2b48'), g.fillRect(w * 0.25, h * 0.05, w * 0.5, h * 0.13), (g.fillStyle = '#9aa3ab'); for (let k = 0; k < 6; k++) g.fillRect(w * 0.2, h * (0.24 + 0.045 * k), w * (0.6 - 0.06 * (k % 3)), h * 0.014);
  (g.strokeStyle = '#2f4f8c'), (g.lineWidth = w * 0.07), g.beginPath(), g.moveTo(w * 0.15, h * 0.66), g.lineTo(w * 0.45, h * 0.57), g.lineTo(w * 0.85, h * 0.66), g.stroke(), says(g, 'VECHRO', w / 2, h * 0.72, w * 0.84, 'plain', w * 0.2, '#2f4f8c');
}
const POSTS = [[0.1, 0.8], [5, 5.7], [10, 10.7], [15.15, 15.85]];
const paints = {
  name: 'liosion-mamouri paints', at: AT, seed: 26503, levels: 2, gf: 5, fh: 0.3, back: 0, first: 9, sun: false, paint: 0xc9cac8, slab: [0.1, 0xc9cac8],
  ring: [[11.8, -39.1, 0], [17.1, -24.1, 1], [2.4, -19, 1], [-2.9, -33.9, 0]],
  frames: { W: { wall: 2 }, S: { wall: 1 }, A: { wall: 2, from: [0, -5], to: [15.8, -5] }, end: { wall: 2, from: [0, 0], to: [0, -5] } },
  // With one storey the game closes the ground floor with a wall of its own: a low second one keeps the forecourt open.
  storeys: { 1: [[15.57, 'blind']], 2: [[15.89, 'blind']] },
  plain: [['A', 0, null, -0.8, 5, 0, 0xb7b9b9], ['end', 0, null, -0.8, 5, 0, 0xb7b9b9], ['S', 5, null, -0.8, 5, 0, 0x9b9c9c]],
  panes: [],
  boxes: [...POSTS.flatMap(([a, z]) => [['W', a, z, -0.8, 1, -0.75, -0.05, 0x7f8890], ['W', a, z, 3.4, 4.1, -0.75, -0.05, 0x8d9499]]), ...POSTS.map(([a, z]) => ['W', a - 0.04, z + 0.04, 1, 3.4, -0.79, -0.01, 0xe4e6e6]), ['W', -0.05, 15.85, 4.05, 5.15, -0.3, 0.1, 0xdfe3e2], ['S', -0.1, 5, 4.05, 5.15, -0.3, 0.1, 0xdfe3e2]],
  floors: [['W', [[0, 0], [15.8, 0], [15.8, -5.05], [0, -5.05]], 4.95, false, 0xc4c8c8]],
  boards: [
    ...POSTS.map(([a, z]) => ['W', a - 0.03, z + 0.03, 1.02, 3.38, 0.02, 'post']), ...[0, 5.28, 10.56].map((u, k) => ['W', u, u + 5.27, 4.07, 5.13, 0.13, k === 1 ? 'mg' : 'vechro', 0.15]), ['S', 0.1, 4.9, 4.07, 5.13, 0.13, 'mg', 0.1],
    ['A', 4.6, 9.6, 2.7, 4.7, 0.12, 'vivechrom', 0.8], ['A', 10, 15, 2.9, 4.6, 0.12, 'vitex', 0.8], ['A', 4.8, 9.4, 0, 2.6, 0.06, 'roller'], ['A', 10.1, 14.9, 0, 2.8, 0.06, 'roller'], ['A', 0.4, 4.2, 0, 3, 0.06, 'roller'],
  ],
  pictures: { post: [80, 262, post], vechro: [500, 100, fascia('vechro')], mg: [360, 72, fascia('mg')], vivechrom: [440, 176, vivechrom], vitex: [400, 136, vitex], roller: [160, 100, roller('#b5b8b9', '#878b8d')] },
  glows: [['A', 7, 1.5, 3, 3, 2.6, 1.3], ['A', 12.5, 1.5, 3, 3, 2.6, 1.3]],
  street: [['clear', 'W', 8, 3, 4, 'tree'], ['clear', 'W', 14, 3, 4, 'tree'], ['mulberry', 'W', 2, 2.6, 0.7]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_20': { 26510: old }, '14_19': { 24693: gold, 24697: green, 26503: paints }, '13_19': { 27103: cabs } };
