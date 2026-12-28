// Ευελπίδων with Λευκάδος. Measured on Mapillary 821895839182639, 859174591728038, 392793636329636, 132913342779918, 1972076132991519, 1238525876948869 (July 2022), 3252524278350512 and 349285643949646 (April 2022).
// The map draws two of the houses up to where the photographs show the open paved corner: their fronts stand 6 to 8 m further back here, and the pylon of the transformer has the room that is left.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [424, -2250];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (col, dark, step = 7) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += step) g.fillRect(0, y, w, 2); };
/** Strokes that nobody can read, for graffiti and for signs the photographs leave unclear. */
const scrawl = (g, x, y, w, h, col, thick, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h / 2); const n = Math.round((w / h) * 5); for (let k = 1; k <= n; k++) g.quadraticCurveTo(x + (w * (k - r())) / n, y + h * r(), x + (w * k) / n, y + h * (k % 2 ? 0.1 + 0.3 * r() : 0.6 + 0.4 * r())); g.stroke(); };
const strokes = (g, x, y, w, h, col, seed) => { const r = dice(seed); g.fillStyle = col; for (let a = x; a < x + w; ) { const b = h * (0.35 + 0.3 * r()); g.fillRect(a, y, h * 0.16, h), g.fillRect(a, y + h * (r() > 0.5 ? 0 : 0.42), b, h * 0.16), (a += b + h * 0.2); } };

function soyou(g, w, h) {
  ground(g, w, h, '#c9cbcb'); const K = '#33363a';
  says(g, 'So', w * 0.17, h * 0.42, w * 0.2, 'plain', h * 0.44, K, 500), says(g, 'YoU', w * 0.44, h * 0.42, w * 0.27, 'plain', h * 0.44, K, 500);
  (g.fillStyle = K), g.fillRect(w * 0.285, h * 0.14, 3, h * 0.66), says(g, 'by IDER', w * 0.43, h * 0.82, w * 0.2, 'plain', h * 0.15, K), says(g, 'OUTLET', w * 0.8, h * 0.5, w * 0.28, 'plain', h * 0.18, K, 500);
}
function ider(g, w, h) {
  ground(g, w, h, '#b9bab9'), says(g, 'Shop on line', w * 0.19, h * 0.5, w * 0.24, 'plain', h * 0.24, '#3a3c3e', 500);
  (g.fillStyle = '#a8202f'), g.fillRect(w * 0.36, h * 0.1, w * 0.24, h * 0.8), says(g, 'IDER', w * 0.48, h * 0.54, w * 0.21, 'slab', h * 0.6, '#f2ece6'), strokes(g, w * 0.68, h * 0.42, w * 0.22, h * 0.17, '#55585a', 5);
}
function dolls(g, w, h) {
  ground(g, w, h, '#24272a'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, 'rgba(150,165,165,.4)'), f.addColorStop(1, 'rgba(30,34,36,.2)'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const doll = (x, coat) => { const q = h * 0.01, P = (col, ...p) => { (g.fillStyle = col), g.beginPath(); for (const [a, b] of p) g.lineTo(x + a * q, b * q); g.fill(); }; (g.fillStyle = '#cfc6ba'), g.beginPath(), g.ellipse(x, h * 0.31, h * 0.022, h * 0.034, 0, 0, 7), g.fill(); P('#b9b0a5', [-1, 33], [1, 33], [1, 38], [-1, 38]), P('#b9b0a5', [-6, 40], [-4, 39], [-5, 62], [-7, 62]), P('#b9b0a5', [6, 40], [4, 39], [6, 50], [9, 60], [7, 61]), P('#4a4e55', [-4, 60], [4, 60], [3.5, 90], [1, 90], [0, 66], [-2, 90], [-4, 90]), P(coat, [-5.5, 38], [5.5, 38], [3.6, 50], [5.4, 65], [-5.4, 65], [-3.6, 50]); };
  doll(w * 0.1, '#e8e3da'), doll(w * 0.23, '#a12c3c'), doll(w * 0.77, '#ded9d2'), doll(w * 0.9, '#6d7378');
  (g.fillStyle = '#8b8d8c'), g.fillRect(w * 0.4, 0, w * 0.24, h), (g.strokeStyle = '#3c3f40'), (g.lineWidth = 2), g.beginPath(); for (let k = -8; k < 9; k++) g.moveTo(w * 0.4, h * k * 0.12), g.lineTo(w * 0.64, h * k * 0.12 + w * 0.24), g.moveTo(w * 0.64, h * k * 0.12), g.lineTo(w * 0.4, h * k * 0.12 + w * 0.24); g.stroke();
  (g.fillStyle = '#d6cdb9'), g.fillRect(w * 0.37, 0, w * 0.035, h), g.fillRect(w * 0.635, 0, w * 0.035, h), g.fillRect(0, h * 0.93, w, h * 0.07);
}
function reed(g, w, h) { ground(g, w, h, '#ad8566'); const r = dice(9); for (let x = 0; x < w; x += 2) (g.fillStyle = r() > 0.5 ? 'rgba(80,50,35,.28)' : 'rgba(235,205,170,.28)'), g.fillRect(x, 0, 1 + r(), h); (g.fillStyle = 'rgba(70,45,30,.4)'), g.fillRect(0, h * 0.3, w, 2), g.fillRect(0, h * 0.7, w, 2); }
function tagged(g, w, h) { ground(g, w, h, '#d5ccb8'); scrawl(g, w * 0.1, h * 0.1, w * 0.8, h * 0.24, '#2e4a86', 4, 3), scrawl(g, w * 0.14, h * 0.45, w * 0.6, h * 0.16, '#26282b', 3, 7), scrawl(g, w * 0.2, h * 0.7, w * 0.6, h * 0.12, '#55585c', 2, 12); }
function redtag(g, w, h) { ground(g, w, h, '#d5ccb8'); scrawl(g, w * 0.08, h * 0.12, w * 0.8, h * 0.36, '#b3223a', 6, 21), scrawl(g, w * 0.1, h * 0.55, w * 0.4, h * 0.24, '#2b2d30', 3, 8), (g.fillStyle = '#e7e4dc'), g.fillRect(w * 0.88, 0, w * 0.12, h); }
function bubble(g, w, h) { ground(g, w, h, '#d9cfbd'); scrawl(g, w * 0.3, h * 0.03, w * 0.4, h * 0.2, '#3a3a3c', 3, 31); for (const [y, s] of [[0.28, 14], [0.62, 19]]) scrawl(g, w * 0.08, h * y, w * 0.8, h * 0.3, '#3a1c22', 17, s), scrawl(g, w * 0.08, h * y, w * 0.8, h * 0.3, '#c22a40', 11, s); }

const RED = '#a01238';
const team = (g, x, y, w, h) => { const f = g.createLinearGradient(0, y, 0, y + h); f.addColorStop(0, '#c2413f'), f.addColorStop(0.55, '#e09a45'), f.addColorStop(1, '#b56a35'), (g.fillStyle = f), g.fillRect(x, y, w, h), says(g, 'Logistics', x + w * 0.5, y + h * 0.4, w * 0.88, 'plain', h * 0.32, '#3a1a20'), says(g, 'TEAM', x + w * 0.68, y + h * 0.74, w * 0.5, 'plain', h * 0.26, '#a3102f'); };
const shut = (g, x, y, w, h) => { (g.fillStyle = '#8d9896'), g.fillRect(x, y, w, h), (g.fillStyle = '#6a7674'); for (let k = y + 4; k < y + h; k += 8) g.fillRect(x, k, w, 2); };
function redshop(g, w, h) { ground(g, w, h, RED); shut(g, w * 0.03, h * 0.34, w * 0.44, h * 0.58), shut(g, w * 0.53, h * 0.34, w * 0.44, h * 0.58), team(g, w * 0.52, h * 0.02, w * 0.46, h * 0.29), (g.fillStyle = '#e6e2dc'), g.beginPath(), g.ellipse(w * 0.25, h * 0.45, w * 0.07, h * 0.05, 0, 0, 7), g.fill(), (g.fillStyle = '#d8c22e'), g.fillRect(w * 0.88, h * 0.42, w * 0.08, h * 0.45); }
function pink(g, w, h) {
  const f = g.createLinearGradient(0, h * 0.35, 0, h); f.addColorStop(0, '#b5244f'), f.addColorStop(1, '#d3788f'), ground(g, w, h, '#a3123c'), (g.fillStyle = f), g.fillRect(0, h * 0.35, w, h * 0.65);
  for (const [t, y] of [['Λογιστικά', 0.41], ['Φορολογικά', 0.47], ['Εργατικά', 0.53]]) says(g, t, w * 0.36, h * y, w * 0.55, 'plain', h * 0.042, '#f2d9df', 500);
  (g.strokeStyle = '#e9b3c1'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.83, h * 0.45, w * 0.07, 0, 7), g.stroke(); scrawl(g, w * 0.15, h * 0.66, w * 0.5, h * 0.1, '#6d3a78', 3, 17), (g.fillStyle = '#8f1236'), g.fillRect(w * 0.12, h * 0.8, w * 0.76, h * 0.17);
}
const patch = (g, w, h) => { ground(g, w, h, '#e0a03c'), says(g, 'delissimo', w * 0.5, h * 0.4, w * 0.86, 'comic', h * 0.5, '#f8ecd2'), strokes(g, w * 0.22, h * 0.76, w * 0.56, h * 0.12, '#f3e2bd', 6); };
const bank = (g, w, h) => { ground(g, w, h, '#e4e4e0'), (g.fillStyle = '#d58a4a'), g.fillRect(0, h * 0.45, w * 0.3, 4), g.fillRect(w * 0.72, h * 0.45, w * 0.28, 4), strokes(g, w * 0.34, h * 0.28, w * 0.2, h * 0.4, '#1d8f8b', 13), says(g, 'BANK', w * 0.63, h * 0.5, w * 0.12, 'plain', h * 0.55, '#1d8f8b'); };
const atm = (g, w, h) => { ground(g, w, h, '#168d90'); for (const x of [0.08, 0.56]) (g.fillStyle = '#d9dddb'), g.fillRect(w * x, h * 0.2, w * 0.34, h * 0.44), (g.fillStyle = '#20343c'), g.fillRect(w * (x + 0.06), h * 0.26, w * 0.22, h * 0.15), (g.fillStyle = '#d9c23a'), g.fillRect(w * x, h * 0.06, w * 0.34, h * 0.08); (g.fillStyle = '#e6e6e2'), g.fillRect(w * 0.47, 0, w * 0.05, h); };
const redsign = (g, w, h) => { ground(g, w, h, '#a81e38'), strokes(g, w * 0.07, h * 0.25, w * 0.84, h * 0.5, '#e7b9bf', 23); };

const IVORY = 0xd9cdb6, IRON = 0x6f5d5d, WHITE = 0xe3e1da;
const LIFTS = [0, 1.95, 3.9, 5.85, 7.8, 9.75, 11.7];
const [L, R, NEAR, FAR] = [0.4, 2.1, 6.1, 4.4];
/** The lattice of the pylon: stairs of small boxes stand for the slanting bars, since boxes cannot lean. */
const lattice = LIFTS.slice(0, -1).flatMap((y, k) => [0, 1, 2, 3, 4].flatMap((n) => { const a = (k % 2 ? 4 - n : n) * 0.34, b = y + n * 0.39; return [['I', L + a, L + a + 0.27, b, b + 0.34, NEAR - 0.06, NEAR - 0.01, IRON], ['I', L + 0.01, L + 0.06, b, b + 0.34, FAR + a, FAR + a + 0.27, IRON], ['I', R - 0.06, R - 0.01, b, b + 0.34, FAR + a, FAR + a + 0.27, IRON]]; }));
const outlet = {
  name: 'eyelpidon-leykados ider', at: AT, seed: 25081, levels: 7, gf: 5.6, fh: 3, back: 0, first: 1, sun: true, paint: 0xd8c6ab, slab: [0.24, 0xe2ded4],
  flats: { rail: 'bars', iron: 0xe4e2dc, cloth: 0x2d7458, stripes: false },
  ring: [[-8.7, -20.8, 1], [-16.6, -17.9, 1], [-17.7, -18.1, 1], [-23, -22.2, 0], [-17.5, -28.8, 2], [-14.3, -28.4, 2], [-10.5, -25.1, 2]],
  frames: { I: { wall: 0 }, K: { wall: 1 }, S: { wall: 2 }, W: { wall: 6 } },
  storeys: { 0: [[8.41, 'flats', { deep: 1.3 }]], 1: [[1.12, 'blind']], 2: [[6.7, 'flats', { deep: 1.3 }]], 6: [[4.66, 'blind']] },
  plain: [['I', 0, null, -0.8, 5.6, 0, IVORY], ['K', 0, null, -0.8, 5.6, 0, IVORY], ['S', 0, null, -0.8, 5.6, 0, IVORY], ['W', 0, null, -0.8, 5.6, 0, IVORY]],
  panes: [['S', 0.4, 2.5, 0, 3.1, 0.05, DOOR], ['S', 3.2, 6.5, 4.5, 5.35, 0.05, WINDOW, 0, 2, 1], ['I', 0.4, 7.8, 4.4, 5.3, 0.05, WINDOW, 0, 4, 1]],
  boxes: [
    ['S', 3.05, 6.68, 3.3, 4.4, 0, 0.3, 0xc9cbcb], ['I', 0.05, 7.95, 3.25, 4.25, 0, 0.35, 0xb9bab9], ['S', 2.65, 3.05, -0.8, 3.3, 0, 0.12, IVORY], ['I', 7.95, 8.38, -0.8, 5.5, 0, 0.12, IVORY],
    ...[[L, FAR], [L, NEAR - 0.14], [R - 0.14, FAR], [R - 0.14, NEAR - 0.14]].map(([u, o]) => ['I', u, u + 0.14, -0.6, 12, o, o + 0.14, IRON]),
    ...LIFTS.slice(1).flatMap((y) => [['I', L + 0.14, R - 0.14, y, y + 0.09, NEAR - 0.1, NEAR - 0.02, IRON], ['I', L + 0.14, R - 0.14, y, y + 0.09, FAR + 0.02, FAR + 0.1, IRON], ['I', L + 0.02, L + 0.1, y, y + 0.09, FAR + 0.14, NEAR - 0.14, IRON], ['I', R - 0.1, R - 0.02, y, y + 0.09, FAR + 0.14, NEAR - 0.14, IRON]]),
    ...lattice, ['I', L - 0.35, R + 0.35, 11.79, 11.9, FAR + 0.3, FAR + 0.42, IRON], ['I', L - 0.35, R + 0.35, 11.79, 11.9, NEAR - 0.42, NEAR - 0.3, IRON],
    ['I', 0.75, 1.75, 6.1, 7.7, 4.75, 5.75, 0x5d6163], ['I', 0.7, 1.8, -0.6, 1.7, 4.7, 5.8, 0x2f5a4c],
  ],
  cloths: [['I', 0.1, 7.9, 3.2, 1.3, 0.45, 0xd8ccb8]],
  boards: [['S', 3.1, 6.63, 3.33, 4.37, 0.33, 'elk soyou', 0.25], ['I', 0.1, 7.9, 3.28, 4.22, 0.38, 'elk ider', 0.3], ['I', 0.35, 7.9, 0, 3.05, 0.05, 'elk dolls', 0.25], ['S', 3.15, 6.5, 0, 3.25, 0.05, 'elk pale', 0.05], ['K', 0.06, 1.06, 0.3, 3, 0.04, 'elk tagged'], ['W', 0.3, 3.1, 0.1, 2.5, 0.04, 'elk redtag'],
    ['I', 0, 8.35, 5.75, 6.75, 1.4, 'elk reed'], ['S', 0, 6.65, 5.75, 6.75, 1.4, 'elk reed'], ['I', 1, 1.5, 0.7, 1.4, 5.83, 'elk bill']],
  pictures: { 'elk soyou': [380, 112, soyou], 'elk ider': [690, 100, ider], 'elk dolls': [540, 272, dolls], 'elk pale': [160, 160, (g, w, h) => { ground(g, w, h, '#2e3634'), (g.fillStyle = '#8fa39c'), g.fillRect(3, 3, w - 6, h * 0.68), (g.fillStyle = '#c4c8c4'), g.fillRect(0, 0, 4, h), g.fillRect(w - 4, 0, 4, h); }], 'elk tagged': [110, 290, tagged], 'elk redtag': [250, 210, redtag], 'elk reed': [360, 56, reed], 'elk bill': [50, 70, (g, w, h) => { ground(g, w, h, '#c6512f'), (g.fillStyle = '#23252a'), g.fillRect(8, 10, w - 16, h * 0.5); }] },
  glows: [['I', 3.3, 1.2, 3, 3, 2, 1]],
};

const OCHRE = 0xd2b48c, SLATE = 0x718590;
const curve = [['C', 3, 3.25], ['D', 4, 3.56], ['G', 5, 4.66], ['H', 6, 6.24], ['J', 7, 5.81], ['M', 8, 6.07], ['O', 9, 7.55]];
const office = {
  name: 'eyelpidon-leykados office', at: AT, seed: 25077, levels: 6, gf: 7, fh: 3.1, back: 0, first: 1, paint: OCHRE, slab: [0.2, 0xb9b1a2],
  ring: [[7.5, -48.3, 2], [1.1, -33.5, 0], [2.15, -29.4, 2], [-0.6, -28.6, 2], [-2.9, -30.9, 2], [-5.7, -33.1, 2], [-9.5, -35.8, 2], [-14.6, -39.4, 2], [-19.8, -42, 2], [-25.5, -44.1, 1], [-32.9, -45.6, 2], [-23.2, -61.7, 2]],
  frames: { Q: { wall: 2 }, ...Object.fromEntries(curve.map(([f, wall]) => [f, { wall }])) },
  storeys: { 2: [[2.86, 'blind']], ...Object.fromEntries(curve.map(([, wall, long]) => [wall, [[long, 'blind']]])) },
  plain: [['Q', 0, null, -0.8, 7, 0, 0x4a5460], ...curve.map(([f]) => [f, 0, null, -0.8, 7, 0, OCHRE])],
  panes: [
    ['Q', 0.1, 2.7, 4.7, 7, 0.05, BIG, OFFICE, 2, 1], ...[0, 1, 2, 3, 4].map((k) => ['Q', 0.1, 2.7, 7.05 + 3.1 * k, 10.05 + 3.1 * k, 0.05, BIG, OFFICE, 2, k + 1]),
    ...curve.flatMap(([f, , long]) => [['C', 'D'].includes(f) ? null : [f, 0.5, long - 0.4, 0, 3.4, 0.05, SHOP, SMALL, 2], [f, 0.5, long - 0.4, 4, 6.5, 0.05, BIG, OFFICE, 2, 1], ...[0, 1, 2, 3, 4].flatMap((k) => (f === 'G' && k < 4 ? [[f, 0.5, 4, 7.7 + 3.1 * k, 9.6 + 3.1 * k, 0.04, BIG, OFFICE, 2, k + 1]] : [long * 0.25, long * 0.75].map((u) => [f, u - 0.5, u + 0.5, 8.1 + 3.1 * k, 9.5 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1])))]).filter(Boolean),
  ],
  boxes: curve.flatMap(([f, , long]) => [[f, 0.02, 0.42, -0.8, 6.7, 0, 0.3, SLATE], ...(long > 4 ? [[f, long / 2 - 0.2, long / 2 + 0.2, -0.8, 6.7, 0, 0.3, SLATE]] : []), ...[0, 1, 2, 3, 4].map((k) => [f, 0, long, 7.35 + 3.1 * k, 7.39 + 3.1 * k, 0, 0.03, 0xa98e6c])]),
  boards: [['C', 0.45, 3.2, 0, 3.95, 0.06, 'elk redshop', 0.05], ['D', 0.45, 3.5, 0, 3.95, 0.06, 'elk redshop', 0.05]],
  pictures: { 'elk redshop': [480, 400, redshop] },
};

const mul = (u, o, size) => ['mulberry', 'F', u, o, size];
const block = {
  name: 'eyelpidon-leykados block', at: AT, seed: 25082, levels: 6, gf: 6.9, fh: 3, back: 0, first: 1, sun: true, paint: 0xe2dccf, slab: [0.36, 0xeceae4],
  flats: { rail: 'glass', iron: 0x4a5257, cloth: 0xc98a45, stripes: false },
  ring: [[39.6, -42, 1], [39, -32.2, 1], [4, -22.1, 2], [1.1, -33.5, 2], [4.5, -34.6, 2], [6.1, -41, 2], [8.3, -41.5, 2], [7.7, -46, 2], [15.5, -48.4, 2], [17.7, -41.9, 2], [16.6, -41.3, 2], [17.4, -37.5, 2], [22.1, -37.5, 0]],
  frames: { Z: { wall: 0 }, F: { wall: 1 }, B: { wall: 2 }, X: { wall: 1, from: [-2, 0.02], to: [0, 0.02] }, Y: { wall: 2, from: [4.35, 2], to: [11.74, 2] } },
  storeys: { 0: [[9.82, 'blind']], 1: [[1.7, 'blind'], [12.2, 'flats'], [22.6, 'flats'], [33, 'flats'], [36.43, 'blind']], 2: [[11.77, 'blind', { worn: 0.35 }]] },
  plain: [['F', 0, null, -0.8, 6.9, 0, WHITE], ['Z', 0, null, -0.8, 6.9, 0, WHITE], ['B', 0, null, -0.8, 6.9, 0, 0xd9cfbd, 0.35]],
  panes: [
    ['F', 1.8, 4.2, 0, 3.1, 0.05, SHOP, CAFE], ['F', 4.6, 9.8, 0, 3.4, 0.05, BIG, CAFE, 3], ['F', 0.4, 6.8, 4.95, 6.5, 0.05, BIG, OFFICE, 3, 1], ['F', 7.4, 17.8, 4.95, 6.5, 0.05, BIG, OFFICE, 5, 1], ['F', 18.4, 24.8, 4.95, 6.5, 0.05, BIG, OFFICE, 3, 1], ['F', 28.4, 33.3, 4.95, 6.7, 0.05, BIG, OFFICE, 4, 1],
    ['F', 10.6, 12.8, 0, 3, 0.05, SHOP, OFFICE], ['F', 13.3, 14.5, 0, 2.6, 0.05, DOOR], ['F', 30, 35.6, 0, 3.2, 0.05, BIG, SMALL, 3],
  ],
  boxes: [
    ['F', 0, 1.7, -0.8, 4.15, 0, 0.06, 0x6f7a35], ['F', 0, 30, 4.15, 4.85, 0, 0.7, WHITE], ['F', 30, 36.4, 4.15, 4.85, 0, 0.4, WHITE], ['F', 29.8, 35.7, 3.25, 3.85, 0, 0.9, 0xa81e38],
    ...[10, 15.2, 24.8, 29.4].map((u) => ['F', u, u + 0.4, -0.8, 4.15, 0, 0.35, WHITE]), ['F', 0.05, 36.4, 21.9, 22.6, -0.3, 0.1, 0xeceae4],
    ['B', 4.37, 11.72, -0.8, 4.6, 0, 1.98, 0xa3123c],
    ['F', 15.8, 20.2, 2.75, 2.87, 3.4, 4.9, 0xc9cdca], ['F', 15.85, 15.95, -0.3, 2.75, 3.5, 3.6, 0x3a4042], ['F', 20.05, 20.15, -0.3, 2.75, 3.5, 3.6, 0x3a4042], ['F', 16.6, 19.4, 0.4, 0.48, 3.5, 3.95, 0x3a4042],
  ],
  cloths: [['F', 1.5, 7, 4.1, 1.8, 1.1, 0xd9a271], ['F', 2, 9, 21.7, 1.5, 0.7, 0xcf8d45], ['F', 13, 22, 21.7, 1.5, 0.7, 0xcf8d45], ['F', 26, 32, 15.7, 1.5, 0.9, 0xd0913f]],
  rails: [['F', 17.4, 23.4, -0.1, 0.95, 6.5, 'bars', 0x2f3132]],
  boards: [
    ['X', 0.02, 1.96, 0, 4.6, 0.04, 'elk pink', 0.05], ['Y', 0.04, 3.65, 0, 4.55, 0.04, 'elk redshop', 0.05], ['Y', 3.72, 7.35, 0, 4.55, 0.04, 'elk redshop', 0.05], ['B', 8.5, 11.4, 4.75, 6.7, 0.04, 'elk bubble'], ['F', 2.6, 5.9, 3.25, 3.9, 0, 'elk patch', 0, 'cloth'],
    ['F', 15.7, 29.3, 4.2, 4.8, 0.74, 'elk bank', 0.25], ['F', 16.6, 19.3, 0, 2.8, 0.05, 'elk atm', 0.3], ['F', 19.5, 24.7, 0, 3.6, 0.05, 'elk shutter'], ['F', 25.4, 29.2, 0, 3.6, 0.05, 'elk shutter'], ['F', 25.3, 28.1, 4.9, 6.6, 0.05, 'elk shutter'], ['F', 29.9, 35.6, 3.28, 3.82, 0.94, 'elk redsign', 0.25],
  ],
  pictures: { 'elk pink': [220, 500, pink], 'elk redshop': [480, 400, redshop], 'elk bubble': [290, 195, bubble], 'elk patch': [330, 110, patch], 'elk bank': [700, 40, bank], 'elk atm': [200, 210, atm], 'elk shutter': [120, 180, slats('#8c8d8c', '#686a6b')], 'elk redsign': [400, 40, redsign] },
  street: [
    ['clear', 'F', 16.7, 11.9, 2.5, 'tree'], ['clear', 'F', 35.7, 11.9, 2.5, 'tree'],
    mul(0.6, 5.7, 1), mul(5.4, 5.7, 1.05), mul(10.9, 5.7, 1.05), mul(17, 5.7, 1), mul(21.5, 5.7, 0.95), mul(26.2, 5.7, 0.65), mul(33, 5.7, 1), mul(-11.2, 3.4, 1.15), ['orange', 'F', -25.8, 8.3, 1.1],
    ['bush', 'F', 8.8, 3.4, 0.8], ['planter', 'F', 2.2, 3.2], ['planter', 'F', 13, 4.6], ['scooter', 'F', 21, 4], ['scooter', 'F', 22.3, 4], ['scooter', 'F', 23.6, 4], ['scooter', 'F', 24.7, 4],
    ['bollard', 'F', -18, 5.3], ['bollard', 'F', -17.7, 5.8], ['bollard', 'F', -17.3, 6.4], ['bollard', 'F', -15.6, 6.8],
  ],
  glows: [['F', 5, 1.4, 3, 3.4, 2.1, 1], ['F', 18, 1.2, 2.6, 1.8, 2, 0.8], ['F', 32.6, 1.3, 2.8, 2.6, 2, 0.8]],
};

export const PORTRAITS = { '19_17': { 25081: outlet, 25082: block, 25077: office } };
