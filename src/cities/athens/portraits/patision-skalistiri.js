// Πατησίων with Σκαλιστήρη and Μυτιλήνης. Measured on Mapillary 588530559587840, 630058751711915, 3219277641621027, 757204428662884, 1270450040368559 and 1227681794678560 (July 2022),
// and on 519454109791016, 263722615880074, 117570354231401, 1411061862661007 and 136949058885104 (February 2022) for what the leaves hid later.
// All four corners stand on arcades, whose inner walls have frames of their own. Where February and July differ (the bank that left, the turquoise wall), July holds.
import { BIG, DOOR, OFFICE, PHARMACY, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [23, -3458];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const strokes = (g, x, y, w, size, col, seed) => { const r = dice(seed); (g.fillStyle = col); for (let a = x; a < x + w - size; a += size * (0.7 + 0.3 * r())) g.fillRect(a, y + size * 0.2 * r(), size * (0.25 + 0.3 * r()), size * (0.5 + 0.4 * r())); };
const scrawl = (g, x, y, w, h, col, seed, thick = 3) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), g.beginPath(), g.moveTo(x, y + h / 2); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 8, y + h * r(), x + (w * k) / 8, y + h * r()); g.stroke(); };
const dishes = (g, x, y, w, h, n, seed) => { const r = dice(seed), b = w / n; for (let k = 0; k < n; k++) (g.fillStyle = '#e9e6da'), g.beginPath(), g.ellipse(x + b * (k + 0.5), y + h / 2, b * 0.44, h * 0.44, 0, 0, 7), g.fill(), (g.fillStyle = ['#a4581f', '#7c3a1c', '#c08a2e', '#5e7a2c'][Math.floor(r() * 4)]), g.beginPath(), g.ellipse(x + b * (k + 0.5), y + h / 2, b * 0.3, h * 0.29, 0, 0, 7), g.fill(); };

function bismillah(g, w, h) {
  ground(g, w, h, '#0f8f4c');
  (g.fillStyle = '#e8f2ea'), g.beginPath(), g.arc(w * 0.13, h * 0.42, h * 0.17, Math.PI, 0), g.fill(), g.fillRect(w * 0.09, h * 0.42, w * 0.08, h * 0.13), (g.fillStyle = '#c33524'), g.fillRect(w * 0.055, h * 0.1, w * 0.022, h * 0.42);
  strokes(g, w * 0.24, h * 0.05, w * 0.34, h * 0.1, '#f2d23a', 5);
  (g.lineJoin = 'round'), (g.lineWidth = 7), (g.strokeStyle = '#f4f7f4');
  says(g, 'BISMILLAH', w * 0.44, h * 0.32, w * 0.46, 'plain', h * 0.27, '#f4f7f4', 800), g.strokeText('BISMILLAH', w * 0.44, h * 0.32, w * 0.46), says(g, 'BISMILLAH', w * 0.44, h * 0.32, w * 0.46, 'plain', h * 0.27, '#1c4f9c', 800);
  says(g, 'مطعم', w * 0.83, h * 0.28, w * 0.24, 'plain', h * 0.28, '#f4f7f4');
  says(g, 'ASIAN RESTAURANT', w * 0.38, h * 0.57, w * 0.62, 'plain', h * 0.19, '#f6f3e6', 800), strokes(g, w * 0.72, h * 0.5, w * 0.25, h * 0.12, '#f0a63a', 9);
  dishes(g, w * 0.02, h * 0.7, w * 0.96, h * 0.28, 8, 3);
}
const menu = (g, w, h) => { ground(g, w, h, '#128a48'), strokes(g, w * 0.12, h * 0.02, w * 0.8, h * 0.05, '#f2e9b8', 7); for (let k = 0; k < 4; k++) dishes(g, w * 0.03, h * (0.09 + 0.225 * k), w * 0.94, h * 0.19, 1, 11 + 5 * k); };
/** A shop deep in the shade of the arcade: pale sign, goods, papers on the panes. */
const shade = (sign, ink, seed) => (g, w, h) => {
  ground(g, w, h, '#2a2624'); (g.fillStyle = sign), g.fillRect(0, h * 0.03, w, h * 0.17), strokes(g, w * 0.14, h * 0.08, w * 0.7, h * 0.1, ink, seed);
  const r = dice(seed); (g.fillStyle = '#4c4945'), g.fillRect(w * 0.04, h * 0.24, w * 0.92, h * 0.7);
  for (let k = 0; k < 40; k++) (g.fillStyle = ['#8f3a30', '#b9b2a2', '#56656e', '#8d7a4a', '#2f3436'][k % 5]), g.fillRect(w * (0.06 + 0.8 * r()), h * (0.28 + 0.56 * r()), w * 0.07, h * 0.06);
  (g.fillStyle = '#1f1d1c'); for (const x of [0, 0.36, 0.64, 0.98]) g.fillRect(w * x, h * 0.2, w * 0.022, h * 0.8);
  (g.fillStyle = '#d8d4ca'), g.fillRect(w * 0.7, h * 0.42, w * 0.12, h * 0.16), (g.fillStyle = '#b3352c'), g.fillRect(w * 0.7, h * 0.42, w * 0.12, h * 0.05);
};
function clothes(g, w, h) {
  ground(g, w, h, '#211d1c'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#6b5f4c'), f.addColorStop(1, '#2b2523'), (g.fillStyle = f), g.fillRect(4, 4, w - 8, h - 8);
  const r = dice(23); for (let k = 0; k < 16; k++) (g.fillStyle = ['#141416', '#8d1f26', '#d9d5cc', '#34363c', '#5b2a2f'][k % 5]), g.fillRect(w * (0.05 + 0.056 * k), h * (0.42 + 0.06 * r()), w * 0.05, h * (0.24 + 0.14 * r()));
  (g.fillStyle = '#b8b2a6'), g.fillRect(w * 0.04, h * 0.405, w * 0.92, 3), (g.fillStyle = '#f3e7c0'); for (const x of [0.2, 0.5, 0.8]) g.fillRect(w * x, h * 0.1, w * 0.08, h * 0.02);
  scrawl(g, w * 0.3, h * 0.2, w * 0.4, h * 0.1, '#e8e2d6', 4, 2);
}
const pharmacy = (g, w, h) => { ground(g, w, h, '#15854a'); [...'ΦΑΡΜΑΚΕΙΟ'].forEach((c, k) => says(g, c, w / 2, h * (0.075 + 0.106 * k), w * 0.8, 'plain', h * 0.092, '#eef5ee')); };
const travel = (g, w, h) => { ground(g, w, h, '#e7e4de'), (g.strokeStyle = '#c23a3a'), (g.lineWidth = 5), g.beginPath(), g.ellipse(w / 2, h * 0.32, w * 0.3, h * 0.17, -0.12, 0, 7), g.stroke(), strokes(g, w * 0.16, h * 0.54, w * 0.7, h * 0.2, '#b8343a', 31), strokes(g, w * 0.2, h * 0.82, w * 0.6, h * 0.09, '#7d7a78', 8); };
const hair = (g, w, h) => { ground(g, w, h, '#a9a596'), says(g, 'ΚΟΜΜΩΣΕΙΣ', w * 0.2, h * 0.54, w * 0.3, 'plain', h * 0.72, '#35332e'), says(g, 'COIFFURE', w * 0.7, h * 0.54, w * 0.27, 'plain', h * 0.72, '#35332e'); };
const slats = (g, w, h) => { ground(g, w, h, '#4a382c'); (g.fillStyle = '#33261e'); for (let y = 3; y < h; y += 6) g.fillRect(0, y, w, 2); (g.fillStyle = '#6a5442'), g.fillRect(0, 0, w, 4), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h), g.fillRect(w / 2 - 3, 0, 6, h); };
const papers = (g, w, h) => { ground(g, w, h, '#d9d7d2'), (g.fillStyle = '#2e6fae'), g.fillRect(0, 0, w, h * 0.2); for (let k = 0; k < 5; k++) strokes(g, w * 0.08, h * (0.26 + 0.14 * k), w * 0.85, h * 0.07, k % 2 ? '#3a4a66' : '#9a3a35', 13 + k); };

/** The empty shop: a net of iron before the pane, its frame red. */
function net(g, w, h) {
  ground(g, w, h, '#a9a69e'), (g.fillStyle = '#c9c6bd'), g.fillRect(0, 0, w, h * 0.12), (g.fillStyle = '#9b2f2c'), g.fillRect(w * 0.03, h * 0.12, w * 0.94, h * 0.88);
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5c625f'), f.addColorStop(0.5, '#8a8f8b'), f.addColorStop(1, '#2d302f'), (g.fillStyle = f), g.fillRect(w * 0.06, h * 0.15, w * 0.88, h * 0.82);
  (g.fillStyle = '#c4c4bb'), g.fillRect(w * 0.4, h * 0.3, w * 0.25, h * 0.2);
  (g.strokeStyle = 'rgba(50,46,46,.75)'), (g.lineWidth = 1.6), g.beginPath(); for (let x = -h; x < w; x += 10) g.moveTo(x, h * 0.13), g.lineTo(x + h * 0.87, h), g.moveTo(x + h * 0.87, h * 0.13), g.lineTo(x, h); g.stroke();
}
function snacks(g, w, h) {
  ground(g, w, h, '#241a17'), (g.fillStyle = '#4c423a'), g.fillRect(0, 0, w, h * 0.13), (g.fillStyle = '#3a2a22'), g.fillRect(w * 0.27, h * 0.16, w * 0.48, h * 0.54);
  (g.fillStyle = '#17120f'), g.fillRect(w * 0.02, h * 0.16, w * 0.21, h * 0.8), g.fillRect(w * 0.79, h * 0.16, w * 0.19, h * 0.8);
  for (const [x, a, s] of [[0.04, 0.17, 3], [0.81, 0.15, 7]]) for (let k = 0; k < 9; k++) strokes(g, w * x, h * (0.2 + 0.08 * k), w * a, h * 0.035, '#a99f8c', s + k);
  scrawl(g, w * 0.36, h * 0.2, w * 0.28, h * 0.08, '#f2c744', 6, 3), strokes(g, w * 0.4, h * 0.49, w * 0.3, h * 0.07, '#ff3b30', 12);
  (g.fillStyle = '#8c8880'), g.fillRect(w * 0.27, h * 0.7, w * 0.48, h * 0.28), (g.fillStyle = '#c0683a'), g.fillRect(w * 0.29, h * 0.6, w * 0.44, h * 0.06);
}
function redshop(g, w, h) {
  ground(g, w, h, '#d8d2c4'), (g.fillStyle = '#b4232a'), g.fillRect(0, 0, w, h * 0.12), scrawl(g, w * 0.28, h * 0.02, w * 0.4, h * 0.08, '#f3e8df', 15, 3);
  (g.fillStyle = '#24201f'), g.fillRect(w * 0.12, h * 0.15, w * 0.76, h * 0.81); (g.fillStyle = '#57524e'); for (let y = h * 0.17; y < h * 0.95; y += 9) g.fillRect(w * 0.12, y, w * 0.28, 2);
  (g.fillStyle = '#7e1a20'), g.fillRect(w * 0.5, h * 0.5, w * 0.34, h * 0.42), scrawl(g, w * 0.53, h * 0.54, w * 0.27, h * 0.15, '#f1e6dc', 21, 3), strokes(g, w * 0.54, h * 0.74, w * 0.27, h * 0.06, '#f1e6dc', 5), dishes(g, w * 0.52, h * 0.82, w * 0.3, h * 0.09, 4, 9);
  (g.fillStyle = '#e8e4da'), g.fillRect(w * 0.4, h * 0.13, w * 0.025, h * 0.85);
}
const door = (g, w, h) => { ground(g, w, h, '#e6e3da'), (g.fillStyle = '#3a3a38'), g.fillRect(w * 0.12, h * 0.06, w * 0.76, h * 0.14), (g.strokeStyle = '#a9a59a'), (g.lineWidth = 3), g.strokeRect(w * 0.12, h * 0.24, w * 0.36, h * 0.74), g.strokeRect(w * 0.52, h * 0.24, w * 0.36, h * 0.74), (g.fillStyle = '#4a4c4b'); for (const x of [0.3, 0.7]) g.beginPath(), g.ellipse(w * x, h * 0.45, w * 0.08, h * 0.11, 0, 0, 7), g.fill(); };
function gramma(g, w, h) {
  ground(g, w, h, '#9fce2f'), says(g, 'επιγραφες', w * 0.45, h * 0.11, w * 0.84, 'plain', h * 0.15, '#2c3a1c', 800);
  (g.strokeStyle = '#4a5a2a'), (g.lineWidth = 5), g.strokeText('ΓΡΑΜΜΑ', w * 0.5, h * 0.27, w * 0.8), says(g, 'ΓΡΑΜΜΑ', w * 0.5, h * 0.27, w * 0.8, 'plain', h * 0.15, '#f2f4ea', 800);
  strokes(g, w * 0.2, h * 0.38, w * 0.7, h * 0.05, '#2c3a1c', 4); (g.fillStyle = '#26282a'), g.fillRect(w * 0.2, h * 0.47, w * 0.64, h * 0.53); const r = dice(41); for (let k = 0; k < 26; k++) (g.fillStyle = k % 2 ? '#8f948f' : '#5f655f'), g.beginPath(), g.arc(w * (0.23 + 0.58 * r()), h * (0.5 + 0.46 * r()), 3 + 4 * r(), 0, 7), g.fill();
  strokes(g, w * 0.3, h * 0.7, w * 0.44, h * 0.09, '#c9ccc6', 19);
}
const trastor = (g, w, h) => { ground(g, w, h, '#eeeeea'), says(g, 'TRASTOR', w / 2, h * 0.46, w * 0.7, 'plain', h * 0.17, '#26282c', 500), strokes(g, w * 0.22, h * 0.68, w * 0.56, h * 0.045, '#8b8d90', 3); };
// of the upper line only the lower edge is on any photo
const ministry = (g, w, h) => { ground(g, w, h, '#17493f'), strokes(g, w * 0.24, h * 0.16, w * 0.54, h * 0.16, '#5f8a7c', 14), says(g, 'ΑΝΑΠΤΥΞΗΣ & ΤΡΟΦΙΜΩΝ', w / 2, h * 0.7, w * 0.92, 'plain', h * 0.32, '#dfe6da'); };

const up = (n, gf, fh, f) => Array.from({ length: n }, (_, k) => f(gf + fh * k, k + 1)).flat();

const DUN = 0xa89a89, PIER = 0x8d8f90, TRIM = 0xc4bbad, FRAME = 0xe4dfd4;
const win = (f, a, b, gf, fh, n) => ({ boxes: up(n, gf, fh, (y) => [[f, a - 0.14, b + 0.14, y + 0.85, y + 2.55, 0, 0.03, FRAME], [f, (a + b) / 2 - 0.05, (a + b) / 2 + 0.05, y + 0.98, y + 2.42, 0.03, 0.08, FRAME]]), panes: up(n, gf, fh, (y, s) => [[f, a, b, y + 0.98, y + 2.42, 0.05, BIG, 0, 1, s]]) });
const nw = [win('W', 11.4, 13.1, 4.2, 3.05, 5), win('S', 2.3, 3.9, 4.2, 3.05, 5), win('S', 5.7, 6.9, 4.2, 3.05, 5)];
const asian = {
  name: 'patision-skalistiri asian', at: AT, seed: 9869, levels: 6, gf: 4.2, fh: 3.05, back: 0, first: 1, paint: DUN, slab: [0.24, TRIM], worn: 0.25,
  flats: { rail: 'bars', iron: 0xb9b4a8, cloth: 0xcfc8b8, stripes: false },
  ring: [[22.8, -22.3, 2], [22.6, -14.4, 2], [24.5, -14.4, 0], [24.3, -3.9, 1], [16.8, -4.4, 1], [16.9, -8, 1], [12.5, -8.1, 1], [12.7, -22.5, 0]],
  frames: { S: { wall: 3 }, N: { wall: 4 }, T: { wall: 5 }, W: { wall: 6 }, A: { wall: 6, from: [0, -4.35], to: [14.36, -4.35] }, end: { wall: 6, from: [0, 0], to: [0, -4.35] } },
  storeys: { 3: [[7.5, 'blind']], 4: [[2.9, 'flats'], [3.6, 'blind']], 5: [[1.5, 'blind'], [4.42, 'flats']], 6: [[0.9, 'blind'], [10.1, 'flats'], [14.36, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.2, 0, 0xb5aca0], ['N', 0, null, -0.8, 4.2, 0, 0x6b2f2a], ['A', 0, null, -0.8, 4.2, 0, 0x5e4640], ['end', 0, null, -0.8, 4.2, 0, 0x8a8078]],
  panes: [...nw.flatMap((x) => x.panes), ['N', 0.3, 1.9, 0, 2.5, 0.05, SHOP, SMALL], ['A', 10.6, 12, 0, 2.5, 0.05, SHOP, SMALL], ['A', 12.3, 14, 0.5, 2.5, 0.05, BIG, SMALL]],
  boxes: [...nw.flatMap((x) => x.boxes),
    ...[[0, 1.1], [3.7, 4.4], [6.6, 7.4], [9.7, 10.4], [13.5, 14.36]].map(([a, z]) => ['W', a, z, -0.8, 4.2, -0.7, 0, PIER]),
    ['W', 0, 14.36, 3.95, 4.2, -0.3, 0, TRIM], ['T', 0, 4.42, 3.96, 4.2, -0.3, 0, TRIM],
    ['W', 10.2, 14.5, 4.15, 4.4, 0, 0.14, TRIM], ['T', -0.1, 1.5, 4.15, 4.4, 0, 0.14, TRIM], ['S', -0.1, 7.5, 4.15, 4.4, 0, 0.14, TRIM],
    ['S', 1.7, 6.9, 0.05, 2.45, 0, 0.06, 0xc3c8c8], ['W', 10.4, 13.5, 3.68, 3.94, -0.25, 0.05, 0xd5cbb6], ['W', 10.2, 14.4, 19.45, 19.7, 0, 0.3, TRIM], ['S', 0, 7.5, 19.45, 19.7, 0, 0.3, TRIM],
  ],
  floors: [['W', [[0, 0], [14.36, 0], [14.36, -4.4], [0, -4.4]], 4.18, false, 0xa39a8e]],
  rails: [['W', 10.45, 13.45, 0, 1.5, -0.15, 'bars', 0x2a2522], ['T', 0.9, 4.3, 0, 1.5, 0.1, 'bars', 0x2a2522]],
  cloths: [['N', 0.05, 3.5, 3.9, 3.6, 0.95, 0xd6cbb5], ['W', 6.9, 10, 13.1, 1.6, 0.8, 0xd9d4c6], ['W', 1.2, 3.8, 16.1, 1.5, 0.6, 0xc9cbc8]],
  boards: [['S', 1.7, 6.9, 2.45, 3.9, 0.12, 'ps asian', 0.25], ['A', 10.5, 14.1, 2.6, 3.7, 0.1, 'ps asian', 0.25], ['N', 0.1, 3.4, 2.65, 3.6, 0.08, 'ps asian', 0.25], ['S', 0.75, 1.55, 0.2, 2.9, 0.06, 'ps menu'], ['W', 9.75, 10.35, 1, 3.6, 0.05, 'ps menu'], ['W', 13.65, 14.25, 1, 3.6, 0.05, 'ps menu'],
    ['A', 1, 4.6, 0, 3.7, 0.06, 'ps shade', 0.1], ['A', 5.6, 9.6, 0, 3.7, 0.06, 'ps shade', 0.1], ['W', 6.7, 7.3, 0.9, 2.3, 0.04, 'ps papers'], ['W', 3.8, 4.3, 0.9, 2.2, 0.04, 'ps papers']],
  pictures: { 'ps asian': [600, 168, bismillah], 'ps menu': [70, 270, menu], 'ps shade': [290, 298, shade('#d9d6cf', '#b5322c', 17)], 'ps papers': [70, 160, papers] },
  glows: [['A', 12.4, 1.6, 2.8, 2, 2, 1.2]],
  street: [['clear', 'W', 7, 2.5, 9, 'tree'], ['mulberry', 'W', 3.6, 2.2, 1.4], ['bollard', 'W', 8, 3], ['bollard', 'W', 10.6, 3], ['basket', 'W', 12.6, 2.8], ['bollard', 'S', 0.6, 2.6], ['bollard', 'S', 2.6, 2.6]],
};

const CONCRETE = 0xb3aa9b, YELLOW = 0xdcc66a, CREAM = 0xd6c48c;
const yellow = {
  name: 'patision-skalistiri yellow', at: AT, seed: 9400, levels: 6, gf: 4.6, fh: 2.95, back: 0, first: 2, paint: CONCRETE, slab: [0.24, 0xc9c3b6], worn: 0.3,
  flats: { rail: 'bars', iron: 0x8d8b84, cloth: 0x3d7a62, stripes: false },
  ring: [[29, 15.6, 2], [23.5, 15.4, 2], [23.4, 18.5, 0], [21.4, 20.1, 0], [10, 18.2, 1], [11.6, 6.6, 1], [16.7, 6.8, 1], [17, 4, 1], [29.7, 4.6, 0]],
  frames: { W: { wall: 4 }, R: { wall: 5 }, C: { wall: 6 }, N: { wall: 7 }, A: { wall: 4, from: [0, -3.4], to: [11.7, -3.4] }, end: { wall: 4, from: [11.7, -3.4], to: [11.7, 0] } },
  storeys: { 4: [[11.7, 'flats']], 5: [[5.1, 'blind']], 6: [[2.83, 'flats']], 7: [[4.6, 'flats'], [9, 'flats'], [12.7, 'flats']] },
  plain: [['A', 0, null, -0.8, 4.6, 0, 0x7c7466], ['end', 0, null, -0.8, 4.6, 0, CREAM], ['R', 0, 1.75, -0.8, 4.6, 0, CONCRETE], ['C', 0, null, -0.8, 4.6, 0, YELLOW], ['N', 0, 7.6, -0.8, 4.6, 0, 0xaea08f], ['N', 7.6, null, -0.8, 4.6, 0, YELLOW]],
  panes: [['A', 0.4, 3.6, 0, 2.8, 0.05, BIG, PHARMACY, 2], ['A', 8.2, 10.6, 0, 2.7, 0.05, DOOR], ['N', 1, 2.3, 1.2, 2.7, 0.04, BIG], ['N', 3.6, 4.9, 1.2, 2.7, 0.04, BIG], ['N', 6, 7.1, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ...[[0, 0.75], [4, 4.7], [7.5, 8.1]].map(([a, z]) => ['W', a, z, -0.8, 4.6, -0.6, 0, 0x8a857b]), ['W', 11.1, 11.7, -0.8, 4.6, -0.6, 0, CREAM],
    ['W', 0, 11.7, 4.1, 4.6, -0.3, 0.02, 0xa9a596], ['R', 1.75, 5.1, 4.12, 4.6, -0.3, 0, 0xa9a596],
    ['A', 7.3, 8, -0.8, 4.6, 0, 0.12, CREAM], ['A', 8, 11.7, 3, 4.6, 0, 0.12, CREAM],
    ...[3.8, 7.6].map((u) => ['W', u, u + 0.4, 4.6, 7.4, 0, 0.12, CONCRETE]), ['N', 7.8, 9.7, 0.05, 2.9, 0, 0.06, 0xa9bfae], ['N', 7.6, 12.7, 4.35, 4.6, 0, 0.3, 0xc9c3b6], ['C', 0, 2.83, 4.36, 4.59, 0, 0.3, 0xc9c3b6],
    ['W', 0, 11.7, 19.35, 19.6, 0, 0.9, 0xc9c3b6], ['R', 0, 5.1, 19.36, 19.59, 0, 0.3, 0xc9c3b6],
  ],
  floors: [['W', [[0, 0], [11.7, 0], [11.7, -3.45], [0, -3.45]], 4.58, false, 0x9c978b]],
  cloths: [['C', 0.05, 2.78, 4.2, 1.2, 1.2, 0x7f7e7b], ['W', 0.4, 11.2, 19.1, 1.6, 0.6, 0xb9bfa0], ['W', 4, 11.2, 16.2, 1.6, 0.5, 0x2f7a5c], ['W', 0.4, 11.2, 13.2, 1.5, 0.5, 0x3c7f66]],
  boards: [['C', 0.2, 2.6, 0.1, 2.9, 0.06, 'ps clothes', 0.35], ['N', 9.9, 12.3, 0.1, 3.4, 0.06, 'ps clothes', 0.35], ['W', 0.1, 0.65, 0.3, 3.1, 0.06, 'ps pharmacy', 0.4], ['A', 4.4, 6.9, 2.7, 3.9, 0.08, 'ps travel', 0.1], ['A', 4.2, 7.1, 0, 2.6, 0.06, 'ps dim', 0.1],
    ['W', 0.3, 11.4, 4.12, 4.56, 0.06, 'ps hair'], ...[[0.2, 1.95], [2, 3.75], [4.25, 5.9], [5.95, 7.55], [8.05, 9.8], [9.85, 11.6]].map(([a, z]) => ['W', a, z, 4.75, 7.1, 0.09, 'ps slats']),
    ['C', 0.15, 2.7, 4.75, 7.1, 0.09, 'ps slats'], ['N', 7.9, 10.2, 4.75, 7.1, 0.09, 'ps slats'], ['N', 10.3, 12.5, 4.75, 7.1, 0.09, 'ps slats'], ['W', 4.05, 4.65, 0.8, 2.9, 0.05, 'ps notes'], ['W', 11.12, 11.68, 0.4, 3, 0.05, 'ps notes']],
  pictures: { 'ps clothes': [240, 280, clothes], 'ps pharmacy': [62, 310, pharmacy], 'ps travel': [240, 115, travel], 'ps dim': [230, 206, shade('#3b3634', '#8d8578', 29)], 'ps hair': [700, 30, hair], 'ps slats': [130, 160, slats], 'ps notes': [70, 200, papers] },
  glows: [['C', 1.4, 1.1, 2.6, 1.6, 2, 1.2], ['A', 2, 1.4, 3, 2, 2, 1]],
  street: [['clear', 'W', 6, 2.5, 8, 'tree'], ['mulberry', 'W', 2.4, 2.2, 1.4], ['mulberry', 'W', 6.8, 2.2, 1.5], ['mulberry', 'N', 11, 1.8, 0.6], ['bollard', 'W', 0.6, 3], ['bollard', 'W', 4.6, 3], ['bollard', 'W', 9, 3]],
};

const GREY = 0x9d9a94, DARK = 0x33323a, SAND = 0xd3c19a;
const LEVEL = 3.15, FOOT = 4.2, floor3 = (f) => up(3, FOOT, LEVEL, f);
const g1 = win('N', 5.4, 6.7, FOOT, LEVEL, 3), g2 = win('E', 17.6, 18.9, FOOT, LEVEL, 3);
const grey = {
  name: 'patision-skalistiri grey', at: AT, seed: 25182, levels: 5, gf: FOOT, fh: LEVEL, back: 1, first: 1, paint: GREY, slab: [0.24, 0xb1aea7], worn: 0.2,
  flats: { rail: 'ornate', iron: 0x6d6a64, cloth: 0xb9b3a4, stripes: false },
  ring: [[-22.4, 25.9, 2], [-21.5, 20.3, 2], [-19.2, 20.6, 2], [-19.1, 18.9, 2], [-21.1, 18.6, 0], [-18.7, 2.6, 1], [-6.3, 3.7, 1], [-10.5, 28.1, 0]],
  // the balconies go round the corner in a quarter circle: the railing follows it in two straight pieces
  frames: { N: { wall: 5 }, E: { wall: 6 }, A: { wall: 6, from: [12.6, -3.4], to: [24.6, -3.4] }, end: { wall: 6, from: [12.6, 0], to: [12.6, -3.4] }, P: { wall: 5, from: [-1.1, 0], to: [-0.78, 0.78] }, Q: { wall: 5, from: [-0.78, 0.78], to: [0, 1.1] } },
  storeys: { 5: [[12.44, 'blind']], 6: [[4.3, 'flats', { tint: SAND }], [8.6, 'flats', { tint: SAND }], [12.6, 'flats', { tint: SAND }], [24.75, 'blind']] },
  plain: [['N', 3.4, null, -0.8, FOOT, 0, 0xaeaba4], ['E', 0, 12.6, -0.8, FOOT, 0, 0xc9b98f], ['A', 0, null, -0.8, FOOT, 0, 0x4c4a4c], ['end', 0, null, -0.8, FOOT, 0, 0x6a675f]],
  panes: [...g1.panes, ...g2.panes, ['N', 9.6, 10.7, 0, 2.6, 0.05, DOOR],
    ...floor3((y, s) => [['N', 1.4, 2.8, y + 0.1, y + 2.35, 0.05, BIG, 0, 1, s], ['N', 9, 10.3, y + 0.1, y + 2.35, 0.05, BIG, 0, 1, s], ['E', 21.6, 23, y + 0.1, y + 2.35, 0.05, BIG, 0, 1, s], ['E', 14, 15.4, y + 0.98, y + 2.42, 0.05, BIG, 0, 1, s]])],
  boxes: [...g1.boxes, ...g2.boxes,
    ...[[12.6, 13.5], [15.6, 16.7], [18.9, 19.6], [23.7, 24.6]].map(([a, z]) => ['E', a, z, -0.8, FOOT, -0.7, 0, DARK]), ['N', 3.4, 4.3, -0.8, 3.9, 0, 0.12, DARK],
    ['E', 12.6, 24.6, 3.85, FOOT, -0.3, 0, 0xb1aea7], ['N', 0, 3.4, 3.86, FOOT, -0.3, 0, 0xb1aea7], ['N', 9.1, 11.3, 2.75, 2.92, 0, 0.7, 0x8f8c86], ['N', 11, 11.8, 2.95, 3.95, 0, 0.35, 0xd8d8d2],
    ...floor3((y) => [['N', 0, 4.1, y - 0.12, y + 0.1, 0, 1.1, 0xb1aea7], ['E', 20.5, 24.75, y - 0.12, y + 0.1, 0, 1.1, 0xb1aea7], ['N', 8, 11.4, y - 0.12, y + 0.1, 0, 1, 0xb1aea7], ['N', 10.6, 11.3, y + 1.9, y + 2.4, 0, 0.3, 0xd8d8d2]]),
    ...floor3((y) => [['N', 1.4, 2.8], ['N', 9, 10.3], ['E', 21.6, 23]].flatMap(([f, a, z]) => [[f, a - 0.12, z + 0.12, y + 0.1, y + 2.47, 0, 0.03, FRAME], [f, (a + z) / 2 - 0.05, (a + z) / 2 + 0.05, y + 0.1, y + 2.35, 0.03, 0.08, FRAME]])),
    ['N', 0, 12.4, 13.6, 13.85, 0, 0.35, 0xb1aea7], ['E', 12.6, 24.75, 13.6, 13.85, 0, 0.35, 0xb1aea7],
    ['E', 0.2, 5.2, 3.35, 3.5, 0, 1.3, 0x6b5a48],
  ],
  rounds: floor3((y) => [['N', 0, 0, 1.1, y - 0.12, y + 0.1, 0xb1aea7, -95, 0]]),
  floors: [['E', [[12.6, 0], [24.75, 0], [24.75, -3.45], [12.6, -3.45]], FOOT - 0.02, false, 0x9a978f]],
  rails: floor3((y) => [['N', 0, 4.1, y + 0.1, 0.95, 1.06, 'ornate', 0x8b8880], ['E', 20.5, 24.75, y + 0.1, 0.95, 1.06, 'ornate', 0x8b8880], ['P', 0, 0.84, y + 0.1, 0.95, -0.03, 'ornate', 0x8b8880], ['Q', 0, 0.84, y + 0.1, 0.95, -0.03, 'ornate', 0x8b8880], ['N', 8, 11.4, y + 0.1, 0.95, 0.96, 'ornate', 0x8b8880]]),
  cloths: [['N', 0.6, 4, 13.3, 1.3, 0.5, 0xb5b0a4], ['N', 8.1, 11.3, 13.3, 1.2, 0.5, 0xb5b0a4]],
  boards: [['N', 4.6, 7.8, 0.2, 3.6, 0.06, 'ps net'], ['A', 7.6, 10.9, 0.1, 3.6, 0.06, 'ps net'], ['A', 3.6, 6.9, 0.1, 3.6, 0.06, 'ps net'], ['E', 0.6, 5, 0, 3.3, 0.06, 'ps snacks', 0.3], ['E', 5.4, 7.1, 0, 2.9, 0.06, 'ps door'], ['E', 7.4, 12.4, 0, 3.7, 0.06, 'ps red', 0.2],
    ['N', 8.1, 9.3, 0.3, 1.1, 0.03, 'ps tag'], ['N', 12.7, 16.7, 0, 3.8, 0.14, 'ps gramma', 0.1]],
  pictures: { 'ps net': [290, 300, net], 'ps snacks': [420, 315, snacks], 'ps door': [140, 240, door], 'ps red': [420, 311, redshop], 'ps gramma': [380, 361, gramma], 'ps tag': [110, 74, (g, w, h) => { ground(g, w, h, '#aeaba4'), scrawl(g, 8, 8, w - 16, h - 16, '#b8433f', 5, 4); }] },
  glows: [['E', 2.8, 1.2, 2.8, 2, 2, 1]],
  street: [['clear', 'E', 12, 2.5, 14, 'tree'], ['mulberry', 'E', 3.6, 1.5, 1.1], ['mulberry', 'E', 8.8, 1.5, 1.1], ['orange', 'E', 14.5, 1.5, 2.5], ['mulberry', 'E', 19.4, 1.6, 0.7],
    ...[1.6, 6.2, 11.4, 16.6, 21.6].map((u) => ['bollard', 'E', u, 1.9]), ['bollard', 'N', 1.5, 2.2]],
};

const WHITE = 0xd3d1c9, BLACK = 0x23282c;
const lines = (f, us, y0, y1, o = 0.1) => us.map((u) => [f, u - 0.05, u + 0.05, y0, y1, 0.05, o, BLACK]);
const across = (f, a, z, ys, o = 0.09) => ys.map((y) => [f, a, z, y - 0.05, y + 0.05, 0.05, o, BLACK]);
const HIGH = [6.4, 8.4, 10.4, 12.4], LOW = [6.6, 8.6, 10.6, 12.9];
const rows = (f, a, z, n, ys) => ys.slice(1).map((y, k) => [f, a, z, ys[k], y, 0.04, BIG, OFFICE, n, 1 + k]);
const glass = {
  name: 'patision-skalistiri glass', at: AT, seed: 15509, levels: 4, gf: 6.4, fh: 2.8, back: 0, first: 9, paint: WHITE, slab: [0.2, WHITE],
  ring: [[-6.3, -15.3, 1], [-6.8, -8.4, 1], [-11.6, -8.7, 1], [-11.8, -5.9, 1], [-17, -6.2, 1], [-17.1, -5.3, 1], [-28.5, -6, 1], [-28.4, -7.4, 1], [-40.4, -8.1, 0], [-39.6, -20.6, 2], [-36.2, -20.4, 2], [-36.3, -19, 2], [-29.5, -18.6, 2], [-29.5, -19.2, 2], [-26.7, -19.1, 2], [-26.8, -16.6, 0]],
  frames: { E: { wall: 0 }, S: { wall: 1 }, F: { wall: 2 }, G: { wall: 3 }, a: { wall: 4 }, H: { wall: 5 }, b: { wall: 6 }, K: { wall: 7 }, A: { wall: 0, from: [0, -4.85], to: [6.92, -4.85] }, end: { wall: 0, from: [6.92, -4.85], to: [6.92, 0] } },
  storeys: { 0: [[6.92, 'blind']], 1: [[4.81, 'blind']], 2: [[2.81, 'blind']], 3: [[5.21, 'blind']], 4: [[0.91, 'blind']], 5: [[11.42, 'blind']], 6: [[1.4, 'blind']], 7: [[12.02, 'blind']] },
  plain: [['A', 0, null, -0.8, 6.4, 0, 0x9a7f6a], ['end', 0, null, -0.8, 6.4, 0, 0xa6a197], ...['F', 'G', 'a', 'H', 'b', 'K'].map((f) => [f, 0, null, -0.8, 6.4, 0, WHITE])],
  panes: [...rows('E', 0.75, 6.2, 4, HIGH), ...rows('S', 0.1, 4.1, 3, HIGH), ...rows('F', 0.05, 2.75, 2, LOW), ...rows('G', 0.1, 5.1, 4, LOW), ...rows('H', 0.8, 10.6, 6, LOW), ...rows('K', 0.8, 11.2, 6, LOW),
    ['E', 0.75, 6.2, 14.7, 17, 0.04, BIG, OFFICE, 4, 3], ['S', 0.4, 4.1, 14.9, 17, 0.06, BIG, OFFICE, 3, 3],
    ['A', 2.6, 5.2, 0, 2.8, 0.05, DOOR], ['H', 0.8, 10.6, 0.6, 5.4, 0.04, BIG, OFFICE, 5], ['K', 0.8, 11.2, 0.6, 5.4, 0.04, BIG, OFFICE, 5], ['F', 0.1, 2.7, 3, 5.4, 0.04, BIG, OFFICE, 2], ['G', 0.1, 5.1, 3, 5.4, 0.04, BIG, OFFICE, 3], ['G', 2.75, 5.1, 0.6, 2.95, 0.04, BIG, OFFICE, 2]],
  boxes: [
    ['E', 0.02, 6.9, 14.78, 19.2, -11, 0, WHITE], ['E', 0, 0.7, -0.8, 14.7, -0.7, 0.12, WHITE], ['E', 6.25, 6.92, -0.8, 14.7, -0.7, 0.12, WHITE], ['S', 4.15, 4.8, 6.4, 14.7, 0, 0.1, WHITE],
    ['E', 0, 6.92, 12.55, 14.6, 0, 0.5, WHITE], ['S', 0, 4.8, 12.56, 14.59, 0, 0.45, WHITE], ['E', -0.1, 7, 17.3, 18.2, 0, 0.3, WHITE], ['E', 1.8, 5.1, 18.2, 18.6, 0, 0.3, WHITE], ['E', 2.7, 4.2, 18.6, 19, 0, 0.3, WHITE],
    ...lines('E', [2.1, 3.5, 4.85], 6.4, 12.5), ...across('E', 0.75, 6.2, HIGH.slice(0, 3)), ...lines('S', [0.1, 1.45, 2.8], 6.4, 12.5), ...across('S', 0.1, 4.15, HIGH.slice(0, 3)),
    ...lines('F', [0.06, 1.4, 2.75], 0, 12.9), ...across('F', 0, 2.8, [3, 8.6, 10.6]), ...lines('G', [0.06, 1.3, 2.65, 3.9, 5.14], 0, 12.9), ...across('G', 0, 5.2, [3, 8.6, 10.6]), ...across('H', 0.8, 10.6, [3, 8.6, 10.6]),
    ['F', 0, 2.8, 5.45, 6.5, 0, 0.12, 0x2b3138], ['G', 0, 5.2, 5.45, 6.5, 0, 0.12, 0x2b3138],
    ['F', 0, 2.8, 13, 14.9, 0, 0.25, 0xc6c8c6], ['G', 0, 5.2, 13, 14.9, 0, 0.25, 0xc6c8c6], ['H', 0, 11.4, 13, 14.9, 0, 0.6, 0xc6c8c6], ['K', 0, 12, 13, 14.9, 0, 0.25, 0xc6c8c6],
    // the yellow bin for old clothes, by which the corner is known on every photo
    ['S', 2.9, 4.5, -0.3, 2.45, 2.5, 3.6, 0xe0a51c], ['S', 3.2, 4.2, 1.1, 1.9, 3.6, 3.63, 0x4b3a8c], ['S', 3.05, 4.35, 2, 2.25, 3.6, 3.64, 0x3a2a14],
  ],
  floors: [['E', [[0, 0], [6.92, 0], [6.92, -4.9], [0, -4.9]], 6.38, false, 0xa88f7c]],
  boards: [['E', 0.2, 6.7, 12.7, 14.4, 0.55, 'ps ministry'], ['F', 0.1, 2.72, 0.5, 2.95, 0.12, 'ps trastor'], ['G', 0.1, 2.6, 0.5, 2.95, 0.12, 'ps trastor'], ['E', 0.08, 0.62, 1.6, 2.7, 0.16, 'ps bills']],
  pictures: { 'ps ministry': [460, 120, ministry], 'ps trastor': [250, 234, trastor], 'ps bills': [66, 130, papers] },
  street: [['clear', 'E', 3, 2.5, 7, 'tree'], ['mulberry', 'E', 2.4, 1.5, 1.2], ...[0.4, 4, 6.4].map((u) => ['bollard', 'E', u, 1.9]), ['bollard', 'S', 1.6, 3.4]],
};

const ASH = 0xa3a099, rowsOf = [7.6, 11, 14.4];
const bays = [[0.7, 5.5], [6.4, 11.4]];
const ash = {
  name: 'patision-skalistiri ash', at: AT, seed: 15511, levels: 4, gf: 6.5, fh: 3.4, back: 0, first: 9, paint: ASH, slab: [0.2, 0xb4b1a9],
  ring: [[-6.4, -27.5, 1], [-6.3, -15.3, 0], [-21.8, -16.3, 2], [-21.2, -28.2, 2], [-17.8, -27.9, 0]],
  frames: { E: { wall: 0 } },
  storeys: { 0: [[12.2, 'blind']] },
  plain: [['E', 0, null, -0.8, 6.5, 0, 0x4a4540]],
  panes: [...rowsOf.flatMap((y, k) => bays.map(([a, z]) => ['E', a, z, y, y + 1.55, 0.05, BIG, OFFICE, 3, k + 1])), ['E', 0.8, 3, 0, 2.9, 0.05, SHOP, SMALL], ['E', 3.2, 5.4, 0.5, 2.9, 0.05, BIG, SMALL], ['E', 6.6, 11.2, 0.3, 2.9, 0.05, BIG, SMALL, 2]],
  boxes: [...[0, 5.6, 11.6].map((u) => ['E', u, u + 0.6, -0.8, 16.7, 0, 0.35, 0xb4b1a9]), ...[6.3, 9.75, 13.15, 16.45].map((y) => ['E', 0, 12.2, y, y + 0.3, 0, 0.3, 0xb4b1a9]),
    ...rowsOf.flatMap((y) => [1.2, 3.9, 7, 9.8].map((u) => ['E', u, u + 0.8, y - 0.72, y - 0.12, 0, 0.32, 0xd9d8d2])), ['E', 0.65, 5.55, 4.5, 6.1, 0, 0.2, 0xc98a3f], ['E', 6.25, 11.55, 4.5, 6.1, 0, 0.2, 0x8c7a62], ['E', 0.6, 11.6, 3.95, 4.2, 0, 1, 0x8f8c85]],
  boards: [['E', 0.9, 5.1, 3.05, 3.85, 0.1, 'ps food', 0.2], ['E', 6.6, 11.2, 3.05, 3.85, 0.1, 'ps food', 0.2]],
  pictures: { 'ps food': plate(340, 64, '#2a1d1a', [['ΕΣΤΙΑΤΟΡΙΟ', 0.34, 'plain', 26, '#d9cfba'], ['RESTAURANT', 0.75, 'plain', 20, '#b9ab90']]) },
  street: [['clear', 'E', 6, 2.5, 8, 'tree'], ['orange', 'E', 4.4, 1.5, 1.3], ['planter', 'E', 1.2, 0.8], ['planter', 'E', 6, 0.8], ['bollard', 'E', 2.4, 1.9], ['bollard', 'E', 7, 1.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_13': { 9869: asian, 9400: yellow, 25182: grey, 15511: ash }, '17_13': { 15509: glass } };
