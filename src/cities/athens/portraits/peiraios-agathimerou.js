// Πειραιώς with Αγαθημέρου, by the Benaki Museum. Measured on Mapillary 3591131174434822 and 986429439479140 (January 2023), 2228433143982887, 763675554742167, 1178213589398470, 343325107962104 and 438297591730214 (August 2022),
// 747356436453274, 484392576775786, 940508256641535, 4718151084979552, 544543373939294, 134011152567946 and 731566371596122 (February 2022).
import { BIG, DOOR, MARKET, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-2268, 119];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const blind = (o) => Object.fromEntries(Object.entries(o).map(([k, l]) => [k, [[l, 'blind']]]));
const strokes = (g, col, x, y, w, h, n, seed, thick) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round');
  for (let k = 0; k < n; k++) { const a = x + (w * (k + 0.2)) / n, b = w / n; g.beginPath(), g.moveTo(a, y + h * r()), g.bezierCurveTo(a + b * r(), y, a + b * r(), y + h, a + b * (0.6 + 0.6 * r()), y + h * r()), g.stroke(); }
};

const CREAM = 0xf0dda9, TILE = 0x9a6a52, FRAME = 0xe4e0d4;
function barred(g, w, h) {
  ground(g, w, h, '#e4e0d4'), (g.fillStyle = '#5f7257'), g.fillRect(w * 0.16, h * 0.08, w * 0.68, h * 0.84), (g.fillStyle = '#2b302b'), g.fillRect(w * 0.22, h * 0.11, w * 0.56, h * 0.78);
  (g.fillStyle = '#5f7257'), g.fillRect(w * 0.48, h * 0.11, w * 0.04, h * 0.78), g.fillRect(w * 0.22, h * 0.36, w * 0.56, h * 0.025);
  (g.fillStyle = '#8b8d80'); for (let k = 0; k < 7; k++) g.fillRect(w * (0.2 + 0.1 * k), h * 0.1, 2, h * 0.8); for (let k = 0; k < 7; k++) g.fillRect(w * 0.18, h * (0.14 + 0.12 * k), w * 0.64, 2);
}
const scrawl = (g, w, h) => { ground(g, w, h, '#f0dda9'), strokes(g, '#c2474f', 4, h * 0.2, w * 0.45, h * 0.65, 7, 5, 5), strokes(g, '#c2474f', w * 0.52, h * 0.05, w * 0.46, h * 0.8, 5, 11, 6); };
const black = (g, w, h) => { ground(g, w, h, '#f0dda9'), strokes(g, '#3a3634', 4, h * 0.15, w - 10, h * 0.7, 6, 23, 4); };
const yellow = {
  name: 'peiraios-agathimerou yellow', at: AT, seed: 12340, levels: 1, gf: 7, fh: 3, back: 0, first: 9, paint: CREAM, slab: [0.1, TILE],
  ring: [[8, 3.4, 1], [17.1, -4.8, 1], [39.1, 20.1, 0], [29.9, 28.2, 1]],
  frames: { N: { wall: 0 }, K: { wall: 1 }, A: { wall: 3 } },
  storeys: blind({ 0: 12.25, 1: 33.24, 3: 33.07 }),
  plain: [['N', 0, null, -0.8, 7, 0, CREAM], ['K', 0, null, -0.8, 7, 0, CREAM], ['A', 0, null, -0.8, 7, 0, CREAM]],
  panes: [],
  boxes: [
    ['N', 0, 12.25, 7, 8.7, -1.2, 0, CREAM], ['N', -0.2, 12.45, 8.7, 8.95, -1.3, 0.25, FRAME], ['N', -0.35, 12.6, 8.95, 9.2, -1.4, 0.42, FRAME],
    ...[[0, 0.65], [11.6, 12.25]].flatMap(([a, z]) => [['N', a, z, 1.7, 8.7, 0, 0.14, 0xcfc6b0], ['N', a - 0.06, z + 0.06, -0.8, 1.7, 0, 0.22, 0xd8c79c]]),
    ['A', 1.4, 33, 7.04, 7.2, -0.5, 0.3, TILE], ['K', 0, 31.8, 7.04, 7.2, -0.5, 0.3, TILE], ['A', 1.15, 1.27, -0.4, 7, 0, 0.12, 0xd8c79c], ['A', 13.4, 13.52, -0.4, 6.95, 0, 0.12, 0xd9c48a],
  ],
  floors: [['A', [[1.4, 0], [33, 0], [33, -12.2], [1.4, -12.2]], 7.21, false, TILE]],
  rails: [['N', 0.1, 12.2, -0.1, 1, 1.6, 'bars', 0x4a3830], ['N', -8, -0.4, -0.1, 2.5, -0.6, 'bars', 0x9aa57c]],
  boards: [...[2.55, 6.1, 9.6].flatMap((u) => [['N', u - 0.85, u + 0.85, 1.4, 3.85, 0.05, 'pa barred'], ['N', u - 0.85, u + 0.85, 5, 7.45, 0.05, 'pa barred']]),
    ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => ['A', 1.9 + 3.15 * k, 3.2 + 3.15 * k, 1.4, 3.4, 0.05, 'pa barred']), ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => ['K', 2.4 + 3.6 * k, 3.8 + 3.6 * k, 1.1, 3.9, 0.05, 'pa barred']),
    ['N', 1.6, 7.2, 0.35, 1.35, 0.03, 'pa scrawl'], ['A', 6.6, 8.1, 0.5, 1.3, 0.03, 'pa black'], ['N', 7.1, 8.6, 1.5, 2.3, 0.03, 'pa black'], ['N', 10.75, 11.4, 3, 3.4, 0.04, 'pa street']],
  pictures: { 'pa barred': [136, 200, barred], 'pa scrawl': [420, 75, scrawl], 'pa black': [130, 70, black], 'pa street': [72, 44, (g, w, h) => { ground(g, w, h, '#27508c'), (g.fillStyle = '#dfe6ee'), g.fillRect(24, 7, 24, 4), g.fillRect(12, 18, 48, 6), g.fillRect(14, 31, 44, 5); }] },
  street: [['clear', 'N', 1, 7.3, 4.5, 'tree'], ['clear', 'N', 7, 7.3, 4.5, 'tree'], ['clear', 'N', 24.5, 7.8, 2, 'tree'], ['clear', 'N', -5, 6.5, 4, 'tree'], ...[9.5, 15, 19.7].map((u) => ['orange', 'A', u, 1.3, 0.6]), ['palm', 'K', 30.5, 4.7, 1], ['bush', 'K', 28.5, 5.2, 0.7], ['bush', 'K', 31.6, 6, 0.6]],
};

const WHITE = 0xe2dfd5, SHADE = 0xdedacd;
const FH = 3.25, GF = 5.6, UP = [0, 1, 2];
/** One wall of the office block: ribs between narrow windows, and parapets that stand out before them. */
const ribbed = (f, long, bays, rows = UP) => {
  const b = long / bays, all = [...Array(bays).keys()], top = GF + FH * rows.length;
  return {
    boards: rows.flatMap((k) => all.map((i) => [f, b * i + 0.25, b * (i + 1) - 0.25, GF + FH * k + 1.02, GF + FH * k + 2.94, 0.04, b > 3 ? 'pa blinds' : 'pa blind'])),
    boxes: [...rows.map((k) => [f, 0, long, GF + FH * k - 0.3, GF + FH * k + 1, 0, 0.38, WHITE]), [f, 0, long, top - 0.3, top + 0.8, -0.2, 0.38, WHITE],
      ...all.flatMap((i) => [...[1, 2].filter(() => b > 3).map((j) => [f, b * (i + j / 3) - 0.07, b * (i + j / 3) + 0.07, GF, top, 0, 0.3, WHITE]), [f, b * i, b * i + 0.3, -0.8, top + 0.4, 0, 0.5, SHADE]])],
  };
};
const parts = [ribbed('F', 17.16, 4), ribbed('R', 2.58, 1), ribbed('S', 1.78, 1), ribbed('T', 2.94, 1), ribbed('G', 16.05, 4), ribbed('H', 2.96, 1)];
const TOP = GF + FH * 3;
const shutter = (letters, badge) => (g, w, h) => {
  ground(g, w, h, '#a3aaa8'); (g.fillStyle = '#8f9795'); for (let k = 1; k < 3; k++) g.fillRect((w * k) / 3, 0, 2, h);
  // the letters are made of dots, so they are cut out of a sheet of dots by drawing only where the letter is
  const s = h * 0.98, r = 4; g.save(), g.beginPath();
  for (let x = r; x < w; x += 11) for (let y = r; y < h; y += 11) g.moveTo(x + r, y), g.arc(x, y, r, 0, 7);
  g.clip(), letters.forEach(([t, x]) => says(g, t, w * x, h * 0.53, w * 0.5, 'plain', s, '#5d5268', 800)), g.restore();
  if (badge) (g.fillStyle = '#23262a'), g.fillRect(w * 0.4, h * 0.36, w * 0.16, h * 0.13), says(g, 'IKH', w * 0.48, h * 0.43, w * 0.14, 'plain', h * 0.09, '#eef0ee');
};
const blinds = (n) => (g, w, h) => { ground(g, w, h, '#d9d7cd'); for (let k = 0; k < n; k++) { const x = (w * k) / n + 5, b = w / n - 10, f = g.createLinearGradient(x, 0, x + b, h); f.addColorStop(0, '#76858c'), f.addColorStop(0.45, '#a9b5b8'), f.addColorStop(1, '#8b989c'), (g.fillStyle = f), g.fillRect(x, 6, b, h - 12), (g.fillStyle = '#c9cdca'), g.fillRect(x, 6, b, h * (0.25 + 0.2 * (k % 2))); } };
const green = (g, w, h) => { ground(g, w, h, '#9fc4b4'); (g.fillStyle = '#7fa899'), g.fillRect(0, h * 0.55, w, h * 0.45), (g.fillStyle = '#b9d6c9'), g.fillRect(w * 0.36, 0, w * 0.3, h); (g.fillStyle = '#dcdad0'); for (const x of [0, 0.34, 0.66, 0.985]) g.fillRect(w * x, 0, 5, h); g.fillRect(0, 0, w, 4), g.fillRect(0, h - 4, w, 4); };
const dark = (g, w, h) => { ground(g, w, h, '#77797a'); (g.fillStyle = '#66686a'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 3, h); };
const banner = (g, w, h) => { ground(g, w, h, '#2c2a55'), (g.fillStyle = '#d23a5c'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.35, 0), g.lineTo(w * 0.15, h), g.lineTo(0, h), g.fill(); (g.fillStyle = '#eceaf2'), g.fillRect(w * 0.4, h * 0.2, w * 0.5, h * 0.14), g.fillRect(w * 0.4, h * 0.45, w * 0.42, h * 0.1), g.fillRect(w * 0.4, h * 0.66, w * 0.48, h * 0.1); };
const office = {
  name: 'peiraios-agathimerou office', at: AT, seed: 28191, levels: 4, gf: GF, fh: FH, back: 0, first: 9, paint: WHITE, slab: [0.2, WHITE],
  ring: [[6.5, -30.5, 1], [-6.2, -19, 1], [-8.4, -17.5, 1], [-10.1, -17.5, 1], [-12.5, -19.3, 1], [-22.8, -31.6, 1], [-24.1, -34.3, 2], [-23.7, -36.9, 2], [-22.8, -39.8, 2], [-18.7, -44, 0], [-13.6, -48.1, 2], [-12.1, -49.7, 0]],
  frames: { F: { wall: 0 }, R: { wall: 1 }, S: { wall: 2 }, T: { wall: 3 }, G: { wall: 4 }, H: { wall: 5 } },
  storeys: blind({ 0: 17.16, 1: 2.58, 2: 1.78, 3: 2.94, 4: 16.05, 5: 2.96, 6: 2.68, 7: 2.98, 8: 5.94, 10: 2.22 }),
  plain: ['F', 'R', 'S', 'T', 'G', 'H'].map((f) => [f, 0, null, -0.8, GF, 0, WHITE]),
  panes: [['F', 0.5, 4.1, 0, 3, 0.05, SHOP, OFFICE], ['R', 0.4, 2.4, 0, 3, 0.05, SHOP, OFFICE], ['S', 0.35, 1.7, 0, 3, 0.05, DOOR], ['T', 0.4, 2.8, 0, 3, 0.05, SHOP, OFFICE], ['G', 12.4, 15.9, 0, 3, 0.05, SHOP, OFFICE],
  ],
  boxes: [...parts.flatMap((p) => p.boxes),
    ['F', 4.4, 17.1, TOP + 0.02, TOP + 3.3, -9, 0, WHITE], ['F', 4.3, 17.15, TOP + 3.05, TOP + 3.75, -9.1, 0.38, WHITE], ...[1, 2, 3].map((k) => ['F', 4.29 * k, 4.29 * k + 0.3, TOP, TOP + 3.6, 0, 0.5, SHADE]),
    ['F', 0, 17.1, 3.12, 3.4, 0, 0.42, SHADE], ['G', 0, 16, 3.12, 3.4, 0, 0.42, SHADE],
    ['R', -0.7, 2.7, 3.05, 3.45, 0, 1.5, 0xe9e7e0], ['S', -0.6, 2.4, 3.06, 3.44, 0, 1.49, 0xe9e7e0], ['T', -0.1, 3.4, 3.04, 3.46, 0, 1.48, 0xe9e7e0],
    ...[0, 1, 2, 3, 4, 5, 6].map((k) => ['F', 0.1, 4.2, TOP + 2.5, TOP + 2.62, -1.2 - 0.7 * k, -0.9 - 0.7 * k, 0x7c2c28]), ...[-5.3, -1].map((o) => ['F', 0.3, 0.42, TOP, TOP + 2.5, o, o + 0.12, 0x5d2320]),
    ...[8, 12.3, 16.4].map((u) => ['F', u - 0.85, u - 0.05, 3.42, 4.05, 0.1, 0.5, 0xd9d9d3])],
  boards: [...parts.flatMap((p) => p.boards), ['F', 4.75, 8.4, 0, 3.1, 0.06, 'pa ikh1'], ['F', 9.05, 12.7, 0, 3.1, 0.06, 'pa ikh2'], ['F', 13.3, 17, 0, 3.1, 0.06, 'pa ikh3'],
    ...[0, 1, 2, 3].flatMap((k) => [['F', 0.4 + 4.29 * k, 4.2 + 4.29 * k, 3.42, 5.2, 0.05, 'pa green'], ['G', 0.4 + 4.01 * k, 3.95 + 4.01 * k, 3.42, 5.2, 0.05, 'pa green']]), ['R', 0.35, 2.55, 3.48, 5.2, 0.05, 'pa green'], ['S', 0.35, 1.75, 3.48, 5.2, 0.05, 'pa green'], ['T', 0.35, 2.9, 3.48, 5.2, 0.05, 'pa green'],
    ...[0, 1, 2].map((k) => ['G', 0.4 + 4.01 * k, 3.95 + 4.01 * k, 0, 3.1, 0.05, 'pa dark']), ...[1, 2, 3].map((k) => ['F', 4.29 * k + 0.35, 4.29 * (k + 1) - 0.15, TOP + 1.05, TOP + 2.95, 0.05, 'pa blinds']), ['F', 1, 3.9, GF + FH * 2 + 0.9, GF + FH * 2 + 2.9, 0.45, 'pa banner']],
  pictures: { 'pa blinds': [260, 130, blinds(3)], 'pa blind': [150, 110, blinds(2)], 'pa ikh1': [330, 280, shutter([['I', 0.2], ['K', 0.62]])], 'pa ikh2': [330, 280, shutter([['H', 0.18], ['L', 0.8]], true)], 'pa ikh3': [330, 280, shutter([['A', 0.45]])], 'pa green': [170, 80, green], 'pa dark': [90, 78, dark], 'pa banner': [170, 116, banner] },
  street: [['clear', 'F', 13.6, 9.3, 2, 'tree'], ['clear', 'G', 4.2, 1.1, 1.5, 'tree'], ['clear', 'G', 13, 8.9, 2, 'tree'], ['clear', 'G', -3.9, 9.7, 2, 'tree'],
    ['mulberry', 'G', 3, 2.4, 1], ['mulberry', 'G', 7.6, 2.4, 0.75], ['mulberry', 'G', 10.8, 2.4, 0.75], ['bush', 'F', 17.6, 2.2, 1.3], ['bush', 'F', 18.6, 3.6, 1.2]],
};

const PALE = 0xdcdbd4;
const epsem = (g, w, h) => { ground(g, w, h, '#1f3d38'), says(g, 'ΕΨΕΜ', w * 0.63, h * 0.36, w * 0.66, 'plain', h * 0.52, '#eef0ec', 800), says(g, 'ΨΥΚΤΙΚΑ ΜΗΧΑΝΗΜΑΤΑ', w * 0.5, h * 0.8, w * 0.92, 'plain', h * 0.21, '#eef0ec'); (g.strokeStyle = '#eef0ec'), (g.lineWidth = 5); for (const r of [6, 14, 22]) g.beginPath(), g.arc(w * 0.14, h * 0.36, r, 0.6, 5.2), g.stroke(); };
const wares = (seed, main) => (g, w, h) => {
  ground(g, w, h, '#1c2422'); const r = dice(seed);
  for (let row = 0; row < 4; row++) { const y = h * (0.24 + 0.24 * row); for (let x = 6; x < w - 14; x += 15) if (r() > 0.2) { const t = h * (0.07 + 0.1 * r()); (g.fillStyle = r() < 0.6 ? main : ['#b9ab8c', '#cfd2cc', '#7c6a50'][Math.floor(3 * r())]), g.fillRect(x, y - t, 13, t); } (g.fillStyle = '#a9aeaa'), g.fillRect(0, y, w, 3); }
  (g.fillStyle = '#28513f'); for (let k = 0; k <= 4; k++) g.fillRect(((w - 7) * k) / 4, 0, 7, h); g.fillRect(0, 0, w, 6), g.fillRect(0, h - 7, w, 7);
};
const doors = (g, w, h) => {
  ground(g, w, h, '#4b2a27'); (g.fillStyle = '#2b2322'), g.fillRect(w * 0.36, 0, w * 0.28, h); (g.fillStyle = '#e8e6de'); for (const [x, y] of [[0.08, 0.3], [0.2, 0.28], [0.14, 0.56], [0.7, 0.2], [0.72, 0.42], [0.84, 0.55]]) g.fillRect(w * x, h * y, w * 0.08, h * 0.1);
  for (let k = 0; k < 6; k++) (g.fillStyle = '#c9c9c4'), g.fillRect(w * 0.42, h * (0.12 + 0.11 * k), w * (0.1 + 0.05 * (k % 3)), 5);
  (g.fillStyle = '#28513f'); for (const x of [0, 0.35, 0.49, 0.64, 0.98]) g.fillRect(w * x, 0, 7, h); g.fillRect(0, 0, w, 6);
};
const row = (g, w, h) => { ground(g, w, h, '#33493f'); for (let k = 0; k < 4; k++) { const x = (w * k) / 4 + 3, b = w / 4 - 6, f = g.createLinearGradient(x, 0, x + b, h); f.addColorStop(0, '#5d676b'), f.addColorStop(1, '#3b4448'), (g.fillStyle = f), g.fillRect(x, 4, b, h - 8), (g.fillStyle = '#7d8584'), g.fillRect(x, 4, b, h * [0.3, 0.12, 0.45, 0.2][k]); } };
const BAND = [6.5, 9.7, 12.9, 16.1];
const cooling = {
  name: 'peiraios-agathimerou cooling', at: AT, seed: 16520, levels: 5, gf: 6.5, fh: 3.2, back: 0, first: 9, paint: PALE, slab: [0.2, PALE],
  ring: [[4, 41.1, 2], [8.1, 37.9, 2], [5.9, 34.8, 2], [1.8, 38.7, 0], [-2.2, 34.2, 1], [11.6, 21, 1], [17.9, 28.3, 1], [14.3, 31.6, 1], [18.4, 38.7, 1], [7.9, 45.4, 0]],
  frames: { P: { wall: 4 }, G: { wall: 5 }, B: { wall: 6 }, C: { wall: 7 }, D: { wall: 8 }, W: { wall: 5, from: [-7, 0], to: [0, 0] } },
  storeys: blind({ 0: 5.27, 1: 3.78, 2: 5.65, 4: 19.11, 5: 9.74, 6: 4.91, 7: 8.16, 8: 12.5 }),
  plain: ['P', 'G', 'B', 'C', 'D'].map((f) => [f, 0, null, -0.8, 6.5, 0, PALE]),
  panes: [
    ['P', 6.8, 12.1, 4.3, 5.8, 0.04, BIG, OFFICE, 4], ['P', 13, 18.3, 4.3, 5.8, 0.04, BIG, OFFICE, 4], ['P', 13, 18.3, 0.6, 3, 0.05, BIG, SMALL, 3], ['G', 0.5, 4.5, 4.7, 5.8, 0.04, BIG, OFFICE, 4], ['G', 5.2, 9.2, 4.2, 5.8, 0.04, BIG, MARKET, 5]],
  boxes: [
    ...BAND.flatMap((y) => [['P', 0, 19.1, y - 0.15, y + 0.12, 0, 0.45, PALE], ['G', 0, 9.7, y - 0.14, y + 0.11, 0, 0.44, PALE]]), ['P', 0, 19.1, 19.1, 20.1, -0.3, 0.3, PALE], ['G', 0, 9.7, 19.11, 20.09, -0.3, 0.29, PALE],
    ['P', -1, 19.1, 3.35, 3.65, 0, 1.1, 0xe4e3dc], ['G', 0, 10.7, 3.34, 3.66, 0, 1.09, 0xe4e3dc], ['P', 6.7, 12.3, -0.3, 0.3, 0, 1.3, 0xb9b5aa], ['G', 0.7, 1.5, 3.7, 4.3, 0, 0.35, 0xcfcfc8], ['P', 0.4, 6, 3.1, 3.3, 0, 0.7, 0xd0cfc8],
    ['W', 0, 7, -0.8, 2.1, -0.25, 0, 0xd6d4cc], ['W', 0, 7, 2.1, 2.2, -0.3, 0.05, 0xc2c0b8]],
  rails: [['W', 0, 7, 2.2, 1.1, -0.12, 'bars', 0x6d706d]],
  boards: [...BAND.flatMap((y) => [...[0, 1, 2].map((i) => ['P', 0.6 + 6.2 * i, 5.9 + 6.2 * i, y + 0.95, y + 2.6, 0.04, 'pa row']), ['G', 0.5, 4.5, y + 0.95, y + 2.6, 0.04, 'pa row'], ['G', 5.2, 9.2, y + 0.95, y + 2.6, 0.04, 'pa row']]), ['P', 0.6, 5.9, 0.45, 3, 0.05, 'pa boxes', 0.12], ['P', 6.8, 12.1, 0.3, 3, 0.05, 'pa doors', 0.1], ['G', 0.5, 4.5, 0.45, 3, 0.05, 'pa cans', 0.12], ['G', 5.2, 9.2, 0.45, 3, 0.05, 'pa boxes', 0.12], ['P', 1, 5.2, 4.25, 5.95, 0.06, 'pa epsem', 0.12], ['P', 12.35, 12.75, 2.2, 2.45, 0.03, 'pa 139']],
  pictures: { 'pa row': [300, 94, row], 'pa epsem': [420, 170, epsem], 'pa boxes': [400, 200, wares(7, '#c3bda9')], 'pa cans': [360, 210, wares(19, '#2f8f63')], 'pa doors': [420, 214, doors], 'pa 139': plate(44, 28, '#dcdbd4', [['139', 0.55, 'plain', 22, '#3b3b3a']]) },
  street: [['mulberry', 'P', 12.9, 2.3, 0.9], ['mulberry', 'P', 16, 2.8, 1], ['thicket', 'P', 14.4, 3.8, 1], ['thicket', 'P', 17, 4, 1], ['bush', 'P', 6.2, 1.8, 0.35], ['bush', 'P', 9.4, 1.8, 0.4]],
};

const TOPM = 10.6;
/** The stone of the museum: long slabs in rows of unequal height, each with its own red. */
const slabs = (seed) => (g, w, h) => {
  ground(g, w, h, '#87564e'); const r = dice(seed), tones = ['#b07a70', '#b98679', '#a56e65', '#bd9084', '#ad776f', '#a0675f', '#b37e73'];
  for (let y = 0; y < h;) { const t = 8 + 6 * Math.floor(2.5 * r()); for (let x = -60 * r(); x < w;) { const l = 50 + 90 * r(); (g.fillStyle = tones[Math.floor(7 * r())]), g.fillRect(x, y, l - 1, t - 1); (g.fillStyle = 'rgba(240,205,180,.16)'), g.fillRect(x + 4, y + t * (0.2 + 0.5 * r()), l - 12, 2); x += l; } y += t; }
};
const show = (g, w, h) => {
  const f = g.createLinearGradient(0, h, w, 0); f.addColorStop(0, '#6fc3c6'), f.addColorStop(0.5, '#c5dcdc'), f.addColorStop(0.75, '#eab4b0'), f.addColorStop(1, '#dc5559'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#f4f3ef'), g.fillRect(w * 0.1, h * 0.55, w * 0.28, h * 0.42), g.beginPath(), g.arc(w * 0.75, h * 0.8, w * 0.25, Math.PI, 0), g.fill(), g.fillRect(w * 0.5, h * 0.8, w * 0.5, h * 0.2), (g.fillStyle = '#4fa9b0'), g.fillRect(w * 0.4, h * 0.76, w * 0.3, h * 0.24);
  says(g, 'Μουσείο', w * 0.32, h * 0.33, w * 0.5, 'plain', h * 0.055, '#26343c'), says(g, 'Μπενάκη', w * 0.32, h * 0.4, w * 0.5, 'plain', h * 0.055, '#26343c');
};
const run = (f, n, w) => [...Array(n).keys()].map((k) => [f, k * w, (k + 1) * w, 0, TOPM, 0.04, k % 2 ? 'pa stone1' : 'pa stone2']);
const museum = {
  name: 'peiraios-agathimerou museum', at: AT, seed: 5615, levels: 1, gf: TOPM, fh: 3, back: 0, first: 9, paint: 0xa97268, slab: [0.1, 0xa97268],
  // the two long walls have points on the way, since whatever hangs on a wall must be near a point of the ring; S begins half way along M, since things in the street must be under 60 m from the start of their front
  ring: [[-54.3, -48.5, 1], [-36.2, -28.65, 1], [-18.1, -8.8, 1], [-35.63, 7, 1], [-53.17, 22.8, 1], [-70.7, 38.6, 1], [-106.9, -1.1, 1]],
  frames: { E: { wall: 1, from: [0, 0], to: [53.72, 0] }, M: { wall: 4, from: [0, 0], to: [70.8, 0] }, S: { wall: 4, from: [35, 0], to: [70.8, 0] }, X: { wall: 5 }, Y: { wall: 6 } },
  storeys: blind({ 0: 26.86, 1: 26.86, 2: 23.6, 3: 23.61, 4: 23.6, 5: 53.77, 6: 70.76 }),
  plain: ['E', 'M', 'X', 'Y'].map((f) => [f, 0, null, -0.8, TOPM, 0, 0xa97268]),
  panes: [['M', 39.5, 47, 0, 3.2, 0.1, BIG, OFFICE, 4]],
  boxes: [...[...Array(14).keys()].map((k) => ['M', 54, 55.7, 1.2 + 0.64 * k, 1.5 + 0.64 * k, 0, 0.09, 0x2a1f1c]), ['M', 0, 69.5, TOPM, TOPM + 0.7, -1.4, -1.2, 0xc9d0d0], ['E', 1.3, 53, TOPM, TOPM + 0.69, -1.4, -1.2, 0xc9d0d0], ['E', 5, 8.6, -0.3, 3.4, 0, 0.09, 0x9b9a92]],
  boards: [...run('M', 8, 8.84), ...run('E', 6, 8.955), ['M', 63.8, 67.2, 2.6, 8.4, 0.12, 'pa show']],
  pictures: { 'pa stone1': [354, 424, slabs(31)], 'pa stone2': [354, 424, slabs(77)], 'pa show': [340, 580, show] },
  street: [...[32, 24, 16, 8, 0].map((u) => ['clear', 'S', u, 7.5, 5, 'tree']), ['mulberry', 'S', 32.9, 7.3, 0.6], ...[24, 16, 8, 0].map((u) => ['mulberry', 'S', u, 7.3, 0.75]), ...[2.2, 3.9, 5.6, 7.2].map((o) => ['bollard', 'S', 35.6, o]), ...[31, 28, 25, 22, 19, 16, 13, 10].map((u) => ['bollard', 'S', u, 8.6])],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '9_27': { 12340: yellow }, '8_27': { 28191: office, 16520: cooling, 5615: museum } };
