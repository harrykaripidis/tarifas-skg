// Λιοσίων with Σωζοπόλεως. Measured on Mapillary 2276302989212632, 5621087474608241, 663622181764214, 588152786316736, 746844709905988, 1252223068893325, 161457113130279 (July 2022)
// and 406947214870225, 794637891889954, 615652223250296 (April 2022), which show Σωζοπόλεως and the side of the car park.
import { BIG, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-1095, -2772];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Letters nobody can read: stands for numbers and names that are left out on purpose. */
const strokes = (g, x, y, w, h, col, seed) => { const r = dice(seed); g.fillStyle = col; for (let a = x; a < x + w - h * 0.6; a += h * 0.85) g.fillRect(a, y, h * 0.14, h), g.fillRect(a, y + h * (r() < 0.5 ? 0 : 0.43), h * 0.55, h * 0.14), r() < 0.6 && g.fillRect(a + h * 0.42, y, h * 0.14, h); };
const bars = (g, x, y, w, h, step, col, thick = 3) => { g.fillStyle = col; for (let a = x; a <= x + w; a += step) g.fillRect(a, y, thick, h); g.fillRect(x, y, w, thick), g.fillRect(x, y + h - thick, w, thick); };
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); g.fillStyle = dark; for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
/** Fat sprayed shapes in a row, without being letters. */
const spray = (back, seed, cols, edge, n) => (g, w, h) => {
  ground(g, w, h, back); const r = dice(seed), b = w / n; g.lineJoin = g.lineCap = 'round';
  for (let k = 0; k < n; k++) {
    const x = b * k, col = cols[Math.floor(k / 4) % cols.length];
    g.beginPath(), g.moveTo(x + b * 0.1, h * (0.75 + 0.15 * r()));
    for (let i = 0; i < 5; i++) g.quadraticCurveTo(x + b * (r() * 1.1), h * (0.1 + 0.8 * r()), x + b * (0.1 + 0.9 * r()), h * (i % 2 ? 0.8 : 0.2));
    (g.strokeStyle = edge), (g.lineWidth = h * 0.34), g.stroke(), (g.strokeStyle = col), (g.lineWidth = h * 0.23), g.stroke();
  }
};

const ROSE = 0xb08d7d, FASCIA = 0xc9b0a3, SOOT = 0x4a4643, BUFF = 0xcbb58c;
function yellow(g, w, h) {
  const m = w / 6.4, Y = (y) => h - y * m; ground(g, w, h, '#c3b9a0');
  (g.fillStyle = '#e4d6a0'), g.fillRect(0, Y(2.65), w, 2.65 * m), (g.fillStyle = '#d5c794'), g.fillRect(0, Y(3.3), w, 0.62 * m);
  (g.fillStyle = '#a89a68'); for (const u of [0.5, 0.95, 1.4, 1.85, 3.55, 3.95, 5.95, 6.3]) g.fillRect(u * m, Y(2.6), 3, 2.6 * m);
  g.beginPath(), g.moveTo(1.7 * m, Y(2.75)), g.quadraticCurveTo(2 * m, Y(3.6), 2.7 * m, Y(3.6)), g.lineTo(4.8 * m, Y(3.6)), g.quadraticCurveTo(5.4 * m, Y(3.6), 5.7 * m, Y(2.75)), (g.fillStyle = '#efe3b4'), g.fill();
  (g.fillStyle = '#b5a673'); for (const y of [2.9, 3.05, 3.2, 3.35]) g.fillRect(1.8 * m, Y(y), 3.8 * m, 3);
  bars(g, 0.8 * m, Y(3.5), 5 * m, 0.7 * m, 1.1 * m, '#8b8574', 4);
  (g.fillStyle = '#6c706c'), g.fillRect(2 * m, Y(2.4), 1.45 * m, 2.35 * m), (g.strokeStyle = '#c3c5bd'), (g.lineWidth = 1.5), g.save(), g.beginPath(), g.rect(2 * m, Y(2.4), 1.45 * m, 2.35 * m), g.clip(), g.beginPath();
  for (let a = -2.4 * m; a < 1.5 * m; a += 11) g.moveTo(2 * m + a, Y(2.4)), g.lineTo(2 * m + a + 2.4 * m, Y(0)), g.moveTo(2 * m + a + 2.4 * m, Y(2.4)), g.lineTo(2 * m + a, Y(0)); g.stroke(), g.restore();
  (g.fillStyle = '#2c2f2f'), g.fillRect(4.15 * m, Y(2.4), 1.7 * m, 2.35 * m), (g.fillStyle = '#8a8c86'), g.fillRect(4.98 * m, Y(2.4), 3, 2.35 * m), (g.fillStyle = '#e8e8e2'), g.fillRect(4.75 * m, Y(1.8), 0.2 * m, 0.2 * m), g.fillRect(5.3 * m, Y(1.9), 0.25 * m, 0.27 * m);
}
function wood(g, w, h) {
  const m = w / 8.4, Y = (y) => h - y * m, box = (a, z, lo, hi, col) => ((g.fillStyle = col), g.fillRect(a * m, Y(hi), (z - a) * m, (hi - lo) * m)); ground(g, w, h, '#2c2523');
  for (const [a, z] of [[0.9, 2.7], [3.2, 5.6], [6, 8.1]]) {
    box(a, z, 3.4, 4.5, '#3d332c'), box((a + z) / 2 - 0.04, (a + z) / 2 + 0.04, 3.4, 4.5, '#6b5139'), box(a, z, 0, 0.4, '#a08b68'), box(a, z, 0.4, 2.55, '#1d1a19');
    box(a + 0.3, a + 0.9, 0.45, 1.1, '#9a6a35'), box(a + 1, a + 1.6, 0.45, 0.95, '#b98246'); for (const u of [a, (a + z) / 2, z - 0.1]) box(u, u + 0.1, 0.4, 2.6, '#c2a468');
    bars(g, a * m, Y(2.2), (z - a) * m, 1.7 * m, 0.17 * m, '#75635a');
  }
  box(0.1, 0.75, 0, 2.4, '#8f9a94'), box(2.75, 3.15, 0, 2.7, '#77736d'), box(5.62, 5.98, 0, 4.6, '#3f3b3a'), box(8.12, 8.4, 0, 4.6, '#4a4746'), strokes(g, 2.8 * m, Y(1.7), 0.3 * m, 9, '#dad7d0', 3);
  box(0.1, 2.7, 2.65, 3.05, '#241c1a'), strokes(g, 0.6 * m, Y(2.97), 1.9 * m, 0.16 * m, '#7d6d57', 5), box(6, 8.1, 2.65, 3.05, '#241c1a'), strokes(g, 6.2 * m, Y(2.97), 1.7 * m, 0.16 * m, '#7d6d57', 8);
  box(2.75, 5.95, 2.65, 3.95, '#2a211f'), strokes(g, 3 * m, Y(3.85), 2.7 * m, 0.26 * m, '#6b5d4c', 9), says(g, 'ΠΑΡΚΕΤΑ - ΒΕΡΝΙΚΙΑ', 4.35 * m, Y(3.27), 3 * m, 'slab', 0.32 * m, '#c4ae88'), says(g, 'ΞΥΛΕΙΑ', 4.35 * m, Y(2.88), 1.3 * m, 'slab', 0.32 * m, '#c4ae88');
}
function inox(g, w, h) {
  const m = w / 3.2, Y = (y) => h - y * m, box = (a, z, lo, hi, col) => ((g.fillStyle = col), g.fillRect(a * m, Y(hi), (z - a) * m, (hi - lo) * m)); ground(g, w, h, '#3a3836');
  box(0.1, 3.1, 4, 4.6, '#4b5558'), box(1.05, 1.12, 4, 4.6, '#a5a8a6'), box(0, 3.2, 2.75, 4, '#85827d');
  says(g, 'ΕΞΟΠΛΙΣΜΟΣ ΜΑΖΙΚΗΣ ΕΣΤΙΑΣΗΣ', w / 2, Y(3.8), w * 0.92, 'plain', 0.21 * m, '#d6d3cc'), says(g, 'INOXLAND', w / 2 + 2, Y(3.42) + 2, w * 0.7, 'plain', 0.42 * m, '#c9c6c0', 900), says(g, 'INOXLAND', w / 2, Y(3.42), w * 0.7, 'plain', 0.42 * m, '#403d3b', 900);
  strokes(g, 0.4 * m, Y(3.1), 2.4 * m, 0.1 * m, '#aeaba5', 4), strokes(g, 0.15 * m, Y(2.9), 1 * m, 0.1 * m, '#e4e2dc', 6), strokes(g, 1.8 * m, Y(2.9), 1.2 * m, 0.1 * m, '#e4e2dc', 7);
  box(0.08, 3.12, 0, 2.7, '#a9aba8'), box(0.18, 0.95, 0.35, 2.3, '#353b3d'), box(1.08, 3.02, 0.35, 2.3, '#4e585a'), box(0.14, 3.06, 2.4, 2.66, '#2a2d2e');
  box(1.25, 1.9, 1.1, 1.8, '#4a7f9e'), box(1.3, 1.95, 0.4, 1, '#c3c8c8'), box(2.1, 2.95, 0.7, 1.7, '#a9b4b5'), box(2.15, 2.9, 1.2, 1.25, '#5d6668'), box(0.62, 0.68, 1, 1.5, '#d8d9d6'); bars(g, 0.14 * m, Y(2.66), 2.92 * m, 0.25 * m, 0.12 * m, '#8b8d8a', 2);
}
const lattice = (g, w, h) => { ground(g, w, h, '#23211f'); g.fillStyle = '#7a736a'; for (let y = 0, k = 0; y < h; y += 13, k++) { g.fillRect(0, y, w, 4); for (let x = (k % 2) * 14; x < w; x += 28) g.fillRect(x, y, 5, 13); } };
const strip = (g, w, h) => { ground(g, w, h, '#a5a19a'), strokes(g, w * 0.36, h * 0.2, w * 0.15, h * 0.6, '#35322f', 12), strokes(g, w * 0.08, h * 0.4, w * 0.14, h * 0.3, '#7d7972', 13), strokes(g, w * 0.62, h * 0.35, w * 0.2, h * 0.3, '#807b74', 14); };
// The map has a notch of three metres at the corner; four photographs show the shops going on in one line right up to Σωζοπόλεως.
const parquet = {
  name: 'liosion-sozopoleos parquet', at: AT, seed: 26306, levels: 6, gf: 5, fh: 3.1, back: 1, first: 1, sun: true, paint: ROSE, slab: [0.42, FASCIA],
  flats: { rail: 'wall', iron: 0x9f9b94, cloth: 0xcfc6b6, stripes: false },
  ring: [[6.6, -24.8, 0], [21.4, -25.1, 2], [21.5, -18.6, 2], [26.1, -18.6, 2], [25.6, -6.4, 1], [7.3, -6, 1]],
  frames: { W: { wall: 5 }, S: { wall: 4 } },
  storeys: { 4: [[0.3, 'blind'], [6.4, 'flats'], [12.4, 'flats'], [18.3, 'flats']], 5: [[0.8, 'blind'], [6.8, 'flats'], [12.8, 'flats'], [18.81, 'flats']] },
  plain: [['W', 0, 6.8, -0.8, 5, 0, BUFF], ['W', 6.8, null, -0.8, 5, 0, SOOT], ['S', 0, 11.2, -0.8, 5, 0, SOOT], ['S', 11.2, null, -0.8, 5, 0, 0xb99f7e]],
  panes: [['S', 0.5, 3.4, 0.4, 2.5, 0.05, BIG, SMALL], ['S', 0.5, 3.4, 2.9, 4.4, 0.05, BIG, OFFICE], ['S', 4.2, 6.6, 0.4, 2.5, 0.05, BIG, SMALL], ['S', 7.5, 10.5, 0, 3.2, 0.05, DOOR], ['S', 12.7, 17, 2.6, 4.2, 0.05, BIG, SMALL, 3], ['S', 11.4, 12.1, 0, 2.2, 0.05, DOOR]],
  boxes: [['S', 0, 0.4, -0.8, 5, 0, 0.12, 0x5d5a58], ['W', 18.45, 18.8, -0.8, 5, 0, 0.12, 0x5d5a58], ['S', 3.5, 4.1, -0.8, 5, 0, 0.12, 0x6a6765], ['S', 6.7, 7.3, -0.8, 5, 0, 0.12, 0x6a6765], ['S', 10.6, 11.2, -0.8, 5, 0, 0.12, 0x6a6765],
    ['S', 0.4, 3.5, 2.5, 2.8, 0, 0.08, 0x8f8f8c], ['S', 4.1, 6.7, 2.5, 2.8, 0, 0.08, 0x8f8f8c], ['S', 7.4, 11.7, 3.3, 3.5, 0, 1.5, 0xd9d3c8], ['S', 3.5, 4.4, 3.4, 4, 0.12, 0.5, 0xc9c8c2]],
  rails: [['S', 0.4, 3.5, 0.1, 2, 0.35, 'bars', 0xb9b5ad], ['S', 4.1, 6.7, 0.1, 2, 0.35, 'bars', 0xb9b5ad], ['S', 7.4, 10.6, 0, 1.9, 0.5, 'bars', 0xb9b5ad]],
  cloths: [['S', 12.9, 17.4, 4.7, 1.5, 1.4, 0x363d52], ['W', 6.6, 12, 11, 1.6, 1, 0xd6cdbd], ['W', 13, 18.2, 11, 1.6, 0.9, 0xd2c9b9], ['W', 7, 12.6, 7.9, 1.6, 1, 0x34557c], ['W', 13, 18.2, 14.1, 1.6, 0.9, 0xd6cdbd], ['S', 12.6, 17.8, 7.9, 1.6, 1.2, 0xb3a591]],
  boards: [['W', 0.3, 6.7, 0, 4.55, 0.06, 'yellow'], ['W', 6.85, 15.2, 0, 4.55, 0.06, 'wood', 0.05], ['W', 15.25, 18.43, 0, 4.6, 0.06, 'inox', 0.08], ['S', 7.4, 10.5, 3.6, 4.6, 0.06, 'lattice'], ['S', 4.2, 6.6, 2.85, 4.4, 0.06, 'teal'], ['S', 12.1, 18.2, 2.05, 2.55, 0.1, 'strip'], ['S', 12.3, 14.8, 0, 2, 0.06, 'shut'], ['S', 15.3, 17.9, 0, 2, 0.06, 'shut']],
  pictures: { yellow: [576, 410, yellow], wood: [700, 379, wood], inox: [352, 506, inox], lattice: [230, 74, lattice], teal: [170, 110, (g, w, h) => { ground(g, w, h, '#4d8791'), (g.fillStyle = '#8f9290'), g.fillRect(w * 0.5, 0, 4, h), (g.fillStyle = '#d5d5cf'), g.fillRect(0, 0, w * 0.48, h * 0.25); }], strip: [480, 40, strip], shut: [150, 120, roller('#77736b', '#524e48')] },
  street: [['mulberry', 'W', 13.7, 2.1, 0.9], ['bush', 'W', 14.7, 2.1, 0.7], ['bollard', 'W', 18.6, 2.4]],
  glows: [['W', 16.9, 1.2, 2.6, 2.4, 1.6, 0.8]],
};

const PLASTER = 0xcfb48c, GREY = 0x7d7d7b;
const grid = (g, w, h) => { ground(g, w, h, '#33393b'); g.fillStyle = '#8d9695'; for (let k = 0; k <= 3; k++) g.fillRect((w - 5) * k / 3, 0, 5, h); for (let k = 0; k <= 4; k++) g.fillRect(0, (h - 5) * k / 4, w, 5); (g.fillStyle = 'rgba(190,205,205,.25)'), g.fillRect(w * 0.36, h * 0.27, w * 0.6, h * 0.45); };
const pairs = [9.65, 16.2, 22.6, 28.8, 34.9, 40.8, 47.1].flatMap((u) => [u - 2, u + 0.15]);
const TEETH = [1.2, 7.9, 14.6, 21.3, 28, 34.6, 41.2, 47.5];
const factory = {
  name: 'liosion-sozopoleos factory', at: AT, seed: 11788, levels: 1, gf: 6, fh: 3, back: 0, first: 1, paint: PLASTER, slab: [0.2, 0xc9bda6],
  ring: [[39.6, 5.7, 1], [39.1, 16.5, 2], [24.5, 16.4, 2], [25.1, 57.7, 2], [9.5, 57.9, 1], [9.37, 40, 1], [9.23, 22, 1], [9.1, 3.9, 1]],
  frames: { W: { wall: 6, from: [0, 0], to: [54, 0] }, N: { wall: 7 }, E: { wall: 0 } },
  storeys: { 0: [[10.81, 'blind']], 4: [[17.9, 'blind']], 5: [[18.0, 'blind']], 6: [[18.1, 'blind']], 7: [[30.55, 'blind']] },
  plain: [['W', 0, null, 1.5, 6, 0, PLASTER, 0.3], ['W', 0, null, -0.8, 1.5, 0, GREY, 0.3], ['N', 0, null, 1.5, 6, 0, PLASTER, 0.5], ['N', 0, null, -0.8, 1.5, 0, GREY, 0.4], ['E', 0, null, -0.8, 6, 0, PLASTER, 0.4]],
  boxes: [['W', 0, 54, 5.35, 5.6, 0, 0.3, 0xd9ccb0], ['N', 0, 30.6, 5.36, 5.59, 0, 0.29, 0xd9ccb0], ...[12.8, 19.4, 25.6, 31.8, 38, 44.2, 50.5].map((u) => ['W', u, u + 0.14, -0.4, 5.35, 0, 0.14, 0x8a8782]),
    // A saw-tooth roof seen from the end: no sloping solid is to be had, so each tooth is made of steps low enough to read as a slope.
    ...TEETH.flatMap((u) => [0, 1, 2, 3, 4, 5, 6].map((k) => ['W', u + 0.9 * k, u + 0.9 * (k + 1), 5.9, 8.9 - 0.4 * k, -12, -1, k ? 0xd8c08f : 0xc9b080]))],
  boards: [...pairs.map((u) => ['W', u, u + 1.8, 1.85, 3.6, 0.05, 'grid']), ['W', 0.5, 2.1, 1.85, 3.6, 0.05, 'grid'], ['W', 2.7, 4.4, 1.85, 3.6, 0.05, 'grid'], ['W', 50.9, 52.6, 1.85, 3.6, 0.05, 'grid'],
    ...[2, 6, 10.5, 15, 19.5, 24, 27.6].map((u) => ['N', u, u + 1.5, 2.6, 4.1, 0.05, 'grid']),
    ['W', 0.1, 12.7, 0, 1.6, 0.05, 'tags1'], ['W', 13, 25.5, 0, 1.6, 0.05, 'tags2'], ['W', 25.8, 37.9, 0, 1.6, 0.05, 'tags3'], ['W', 38.2, 50.4, 0, 1.6, 0.05, 'tags2'], ['N', 26, 30.5, 0, 1.6, 0.05, 'tags4']],
  pictures: { grid: [96, 96, grid], tags1: [600, 76, spray('#8b837c', 21, ['#4f9a55', '#c46a52', '#a9b9b4', '#7e8f8a'], '#2b2a2c', 16)], tags2: [600, 76, spray('#7f7f7e', 57, ['#b4b6b6', '#8c5b86', '#c9c9c4'], '#2f2f33', 15)], tags3: [600, 76, spray('#83827f', 91, ['#8fb6c9', '#a5a7a7', '#4bb29a'], '#35536e', 14)], tags4: [220, 78, spray('#85817b', 33, ['#c9cbc8', '#6aa06a'], '#2b2a2c', 5)] },
  street: [['clear', 'W', 29.2, 4.1, 2, 'tree'], ['mulberry', 'W', 2.2, 2.3, 0.9], ['mulberry', 'W', 17.4, 2.4, 0.9], ['mulberry', 'W', 36.2, 2.3, 0.8], ['mulberry', 'W', 44.8, 2.3, 1], ['plane', 'W', -0.4, 18.6, 1]],
};

const SAND = 0xb7a48f, PALE = 0xb5b3a2, EARTH = 0xa3876c;
const taxi = (g, w, h) => { ground(g, w, h, '#17161a'); (g.fillStyle = '#e0b52c'), g.beginPath(), g.moveTo(w * 0.05, h * 0.5), g.lineTo(w * 0.075, h * 0.2), g.lineTo(w * 0.2, h * 0.2), g.lineTo(w * 0.225, h * 0.5), g.fill(), says(g, 'TAXI', w * 0.138, h * 0.36, w * 0.12, 'plain', h * 0.25, '#17161a', 900); strokes(g, w * 0.34, h * 0.08, w * 0.52, h * 0.3, '#e0b52c', 31), says(g, 'ΑΓΟΡΕΣ - ΠΩΛΗΣΕΙΣ - ΕΝΟΙΚΙΑΣΕΙΣ', w * 0.6, h * 0.58, w * 0.62, 'plain', h * 0.17, '#e0b52c'), strokes(g, w * 0.44, h * 0.76, w * 0.3, h * 0.13, '#e0b52c', 32); };
const upright = (back, word, col) => (g, w, h) => { ground(g, w, h, back); [...word].forEach((c, k) => says(g, c, w / 2, h * ((k + 0.6) / (word.length + 0.2)), w * 0.8, 'plain', Math.min(w * 0.8, h / word.length), col, 900)); };
const cars = (g, w, h) => { ground(g, w, h, '#d9cfb0'); (g.fillStyle = '#d9542b'), g.beginPath(), g.ellipse(w * 0.3, h * 0.2, w * 0.16, h * 0.08, 0, 0, 7), g.fill(), g.fillRect(w * 0.2, h * 0.08, w * 0.17, h * 0.12), strokes(g, w * 0.5, h * 0.1, w * 0.3, h * 0.17, '#d9542b', 41); says(g, 'ΑΥΤΟΚΙΝΗΤΑ', w / 2, h * 0.47, w * 0.94, 'plain', h * 0.3, '#cf3a22', 900), (g.fillStyle = '#27355a'), g.fillRect(0, h * 0.65, w, h * 0.17), says(g, 'ΑΓΟΡΕΣ - ΠΩΛΗΣΕΙΣ - ΑΝΤΑΛΛΑΚΤΙΚΑ', w / 2, h * 0.74, w * 0.94, 'plain', h * 0.12, '#f0ede2'), strokes(g, w * 0.1, h * 0.86, w * 0.8, h * 0.09, '#cf3a22', 42); };
const floorsSign = (g, w, h) => { ground(g, w, h, '#c5c2ae'); g.fillStyle = '#aaa793'; for (let x = 4; x < w; x += 9) for (let y = 4; y < h; y += 9) g.fillRect(x, y, 3, 3); says(g, 'ΔΑΠΕΔΑ', w * 0.17, h * 0.5, w * 0.27, 'plain', h * 0.55, '#c2452f', 900), strokes(g, w * 0.36, h * 0.28, w * 0.26, h * 0.42, '#c2452f', 51), strokes(g, w * 0.7, h * 0.2, w * 0.2, h * 0.2, '#b0483a', 52), strokes(g, w * 0.66, h * 0.58, w * 0.3, h * 0.2, '#b0483a', 53); };
const autos = (g, w, h) => { ground(g, w, h, '#39474d'); (g.fillStyle = '#6f979f'), g.fillRect(0, 0, w, h * 0.36), (g.fillStyle = '#b5452f'), g.beginPath(), g.ellipse(w * 0.45, h * 0.17, w * 0.3, h * 0.06, 0, 0, 7), g.fill(), strokes(g, w * 0.1, h * 0.27, w * 0.8, h * 0.06, '#e8e6dc', 61), bars(g, 0, h * 0.4, w - 3, h * 0.6, 13, '#9ba19f', 3), (g.fillStyle = '#9ba19f'), g.fillRect(0, h * 0.68, w, 4); };
const mural = (g, w, h) => { ground(g, w, h, '#ab9379'); const r = dice(77); g.fillStyle = '#35579a'; for (let k = 0; k < 46; k++) g.beginPath(), g.arc(w * (0.04 + 0.92 * r()), h * (0.12 + 0.76 * r()), h * (0.05 + 0.08 * r()), 0, 7), g.fill(); g.lineJoin = g.lineCap = 'round'; 
  const shape = (x, k) => { g.beginPath(), g.moveTo(x, h * (0.78 - 0.1 * (k % 2))); for (const [a, b, c, d] of [[[0, 0.1, 0.09, 0.28], [0.13, 0.5, 0.02, 0.55], [0.1, 0.5, 0.12, 0.8]], [[0.02, 0.2, 0.06, 0.24], [0.1, 0.2, 0.1, 0.72], [0.05, 0.6, 0.02, 0.5]], [[0.12, 0.8, 0.11, 0.45], [0.06, 0.1, 0.01, 0.4], [0.05, 0.6, 0.13, 0.25]]][k % 3]) g.quadraticCurveTo(x + w * a, h * b, x + w * c, h * d); };
  for (const [col, thick] of [['#1d2030', 0.26], ['#bfc1c2', 0.18]]) for (let k = 0; k < 6; k++) shape(w * (0.07 + 0.145 * k), k), (g.strokeStyle = col), (g.lineWidth = h * thick), g.stroke();
};
const blind = (g, w, h) => { ground(g, w, h, '#7e4a3b'); g.fillStyle = '#653a2f'; for (let y = 3; y < h; y += 6) g.fillRect(0, y, w, 2); g.fillStyle = '#c5bcac'; g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h); };
const grille = (g, w, h) => { ground(g, w, h, '#3a3936'), bars(g, 0, 0, w - 4, h, 11, '#d3d0c6', 4), (g.fillStyle = '#d3d0c6'), g.fillRect(0, h * 0.5, w, 4); };
const carShops = {
  name: 'liosion-sozopoleos cars', at: AT, seed: 19710, levels: 5, gf: 5.2, fh: 2.95, back: 0, first: 1, sun: true, paint: SAND, slab: [0.24, 0xbfb5a6],
  flats: { rail: 'bars', iron: 0x8f8a82, cloth: 0xd2cabb, stripes: false },
  ring: [[-18.8, -35.5, 1], [-18.1, -12.5, 1], [-37.7, -17.4, 0], [-38.3, -35.2, 0]],
  frames: { E: { wall: 0 }, S: { wall: 1 } },
  storeys: { 0: [[7.6, 'flats'], [15.3, 'flats'], [23.01, 'flats']], 1: [[0.5, 'blind'], [10.3, 'flats'], [20.2, 'flats']] },
  plain: [['E', 0, 10.75, -0.8, 5.2, 0, PALE], ['E', 10.75, 13.4, -0.8, 5.2, 0, 0xb98f78], ['E', 13.4, 16.4, -0.8, 5.2, 0, 0x7f8794], ['E', 16.4, null, -0.8, 5.2, 0, 0x1d1c20], ['S', 0, 10.2, -0.8, 5.2, 0, EARTH, 0.4], ['S', 10.2, null, -0.8, 5.2, 0, PALE, 0.2]],
  panes: [['E', 1.1, 4.3, 0.3, 4.1, 0.05, BIG, OFFICE, 2], ['E', 11.1, 13.1, 0.1, 2.7, 0.05, SHOP, SMALL], ['E', 14, 15.5, 0, 2.8, 0.05, DOOR], ['E', 17.1, 19.2, 0.1, 3, 0.05, BIG, OFFICE], ['E', 19.8, 21.7, 0.1, 3, 0.05, BIG, OFFICE], ['S', 15, 18.9, 0.2, 4.2, 0.05, BIG, OFFICE, 2]],
  boxes: [['S', 2.8, 4.8, 1.9, 2.05, 0, 0.6, 0xcfc8ba], ['S', 13.2, 14.3, 3.6, 4.3, 0, 0.4, 0xd9d8d2]],
  rails: [['S', 2.85, 4.75, 2.05, 0.95, 0.56, 'bars', 0xc9b3a4], ['E', 0.2, 22.8, 17, 1.1, 0.5, 'bars', 0x9a9b98], ['S', 0.4, 20, 17, 1.1, 0.5, 'bars', 0x9a9b98], ['E', -0.5, 18, 0, 0.95, 11, 'bars', 0xd5d4cd], ['E', 17.5, 23, 0, 1, 5.5, 'bars', 0xc9a02a]],
  cloths: [['E', 0.4, 7.4, 16.8, 1.5, 1.1, 0xcfc8bb], ['E', 7.8, 15, 16.8, 1.5, 1.1, 0xcac3b6], ['E', 12.5, 19.5, 10.9, 1.5, 1.1, 0xc4bdb1], ['E', 9.5, 16.5, 7.95, 1.5, 1, 0x55565e], ['S', 2.5, 8.5, 10.9, 1.5, 0.8, 0xc9b79c], ['S', 12, 19, 7.95, 1.5, 0.9, 0xdcd5c8]],
  boards: [['E', 0.7, 4.7, 4.35, 5, 0.1, 'floorsE', 0.05], ['E', 4.9, 7.5, 4.2, 4.8, 0.1, 'red', 0.15], ['E', 5.3, 7.5, 0, 4.15, 0.06, 'autos', 0.05], ['E', 4.85, 5.25, 0.8, 4.1, 0.1, 'side'], ['E', 7.7, 10.7, 3.2, 4.7, 0.1, 'cars', 0.12], ['E', 7.8, 10.3, 0, 3.15, 0.06, 'shut'], ['E', 11, 13.2, 3, 4, 0.1, 'hair', 0.05],
    ['E', 16.5, 23, 3.4, 4.8, 0.12, 'taxi', 0.15], ...[16.55, 19.3, 21.9].map((u) => ['E', u, u + 0.45, 0.8, 3.3, 0.1, 'taxiUp', 0.1]),
    ['S', 10.3, 20.1, 4.4, 5.05, 0.12, 'floors', 0.05], ['S', 7.4, 14.6, 0.2, 2.7, 0.05, 'mural'], ...[0.7, 3, 6].map((u) => ['S', u, u + 1.6, u === 3 ? 2.1 : 2.9, 4.5, 0.05, 'blind']), ['S', 3, 4.6, 0.2, 1.6, 0.05, 'grille'], ['S', 6, 7.4, 0.2, 1.6, 0.05, 'grille']],
  pictures: { floorsE: plate(320, 52, '#c5c2ae', [['ΔΑΠΕΔΑ', 0.54, 'plain', 34, '#c2452f']]), red: plate(260, 60, '#a92c22', [['ΑΥΤΟΚΙΝΗΤΑ', 0.54, 'plain', 38, '#f0dfa8']]), autos: [165, 311, autos], side: [36, 297, upright('#d5d3c6', 'ΑΥΤΟΚΙΝΗΤΑ', '#b9402f')], cars: [300, 150, cars], shut: [150, 189, roller('#8b8f95', '#696d73')], hair: plate(220, 100, '#aebfc6', [['Κομμωτήριο', 0.5, 'brush', 44, '#34404e']]),
    taxi: [650, 140, taxi], taxiUp: [41, 225, upright('#17161a', 'TAXI', '#e0b52c')], floors: [686, 46, floorsSign], mural: [500, 174, mural], blind: [100, 100, blind], grille: [100, 88, grille] },
  street: [['mulberry', 'E', -2.4, 11.6, 1], ['mulberry', 'E', 8.5, 11.8, 1.1], ['mulberry', 'E', 14.5, 11.8, 1], ['orange', 'E', 13.2, 1.9, 1]],
  glows: [['E', 19.7, 1.2, 3, 3.4, 1.8, 0.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_15': { 26306: parquet, 19710: carShops }, '13_16': { 11788: factory } };
