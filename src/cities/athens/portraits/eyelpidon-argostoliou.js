// Ευελπίδων with Αργοστολίου, opposite the Πεδίον του Άρεως. Measured on Mapillary 595958895649701, 1547450039025775 (August 2022), 600215288206082, 609470600569932, 604116004622234 (July 2022)
// and 597805741710991, 1940647462798266, 1269683740466304, 1054141038570716 (April 2022).
// The map draws the two corner houses out to the edge of the terrace and of the veranda: here the walls stand 2.5 m further back, as in the photos, and those two are built before them.
// The ouzeri of April had been painted white and had lost its sign by July: the newer state is built.
import { BIG, CAFE, DOOR, MARKET, OFFICE, SHOP, WINDOW, ground, plate, says } from './draw.js';

const AT = [648, -2310];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawl = (g, x, y, a, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = 3), g.beginPath(), g.moveTo(x, y); for (let k = 0; k < 9; k++) g.quadraticCurveTo(x + a * r(), y + a * (r() - 0.5), x + (a * k) / 8, y + a * (r() - 0.5)); g.stroke(); };

function archon(g, w, h) {
  ground(g, w, h, '#e4ddd0'); (g.fillStyle = '#b3202a'), g.beginPath(), g.ellipse(w / 2, h * 0.45, w * 0.3, h * 0.36, 0, 0, 7), g.fill(), g.fillRect(w * 0.08, h * 0.24, w * 0.84, h * 0.42);
  (g.fillStyle = '#2a2324'), g.fillRect(w * 0.04, h * 0.44, w * 0.92, h * 0.24);
  says(g, 'Ο ΑΡΧΟΝΤΑΣ', w / 2, h * 0.34, w * 0.7, 'slab', h * 0.17, '#f4ece0'), says(g, 'ΤΗΣ ΣΟΥΒΛΑΣ', w / 2, h * 0.57, w * 0.84, 'slab', h * 0.18, '#f4ece0');
}
function quoin(g, w, h) { ground(g, w, h, '#b5a044'); (g.fillStyle = '#5d5227'); const s = h / 13; for (let k = 0; k <= 13; k++) g.fillRect(0, k * s, w, 2.5), g.fillRect(w * (k % 2 ? 0.32 : 0.66), k * s, 2.5, s); }
function bill(g, w, h) { ground(g, w, h, '#7a2d22'); g.fillStyle = '#cfc6b8'; g.fillRect(5, 6, w - 10, h - 12); (g.fillStyle = '#b3202a'), g.fillRect(8, h * 0.1, w - 16, h * 0.16); (g.fillStyle = '#6b4a35'), g.fillRect(8, h * 0.36, w - 16, h * 0.32); }
function hatch(g, w, h) { ground(g, w, h, '#ddcd9d'); (g.fillStyle = '#a4966c'), g.fillRect(3, 0, 2, h), g.fillRect(w - 5, 0, 2, h); for (let k = 0; k < 6; k++) g.fillRect(w * 0.3, h * (0.1 + 0.025 * k), w * 0.4, 3); scrawl(g, w * 0.2, h * 0.45, w * 0.6, '#1d1c1e', 5), scrawl(g, w * 0.2, h * 0.72, w * 0.6, '#1d1c1e', 9); }

const CREAM = 0xe6d6a8, PALE = 0xc8c5c0, WOOD = 0xbdb99f, FRAME = 0x6d2a20;
const storey = [0, 1, 2, 3].map((k) => 4.4 + 3.05 * k);
const souvla = {
  name: 'eyelpidon-argostoliou souvla', at: AT, seed: 3246, levels: 5, gf: 4.4, fh: 3.05, back: 0, first: 1, sun: true, paint: PALE, slab: [0.2, 0xd6d3cc],
  flats: { rail: 'bars', iron: 0xb4b4ae, cloth: 0x2c6b72, stripes: false },
  ring: [[-21.7, -26.4, 2], [-18.2, -27.2, 2], [-18.3, -28.4, 0], [-9, -29.8, 1], [-7.76, -21.28, 1], [-19.72, -18.72, 0]],
  frames: { R: { wall: 3 }, E: { wall: 4 } },
  storeys: { 3: [[3.05, 'flats'], [5.3, 'blind'], [8.3, 'flats'], [8.61, 'blind']], 4: [[2.9, 'flats'], [5.9, 'blind'], [12.23, 'flats']] },
  plain: [['R', 0, 5.9, -0.8, 4.4, 0, CREAM], ['R', 5.9, null, -0.8, 4.4, 0, 0x4a4440], ['E', 0, null, -0.8, 4.4, 0, CREAM]],
  panes: [
    ['R', 0.95, 2.35, 0, 2.4, 0.05, SHOP, CAFE, 3], ['R', 6.3, 8.1, 0, 2.7, 0.05, DOOR],
    ['E', 0.1, 1.5, 0, 2.4, 0.05, DOOR], ['E', 3.4, 4.8, 1.1, 2.3, 0.05, SHOP, CAFE, 2], ['E', 7.4, 9, 0, 2.4, 0.05, SHOP, CAFE, 2], ['E', 9.7, 11.3, 0.7, 2.4, 0.05, SHOP, CAFE, 2],
    ...storey.flatMap((y, k) => [['E', 3.9, 5, y + 1, y + 2.3, 0.04, WINDOW, 0, 1, k + 1], ['R', 3.75, 4.75, y + 1, y + 2.3, 0.04, WINDOW, 0, 1, k + 1]]),
    ['E', 6.75, 8.75, 0.85, 2.15, 3.35, SHOP, CAFE, 3],
  ],
  boxes: [
    ['R', 0.85, 2.45, 2.4, 2.52, 0, 0.1, FRAME], ['R', 0.85, 0.95, 0, 2.4, 0, 0.1, FRAME], ['R', 2.35, 2.45, 0, 2.4, 0, 0.1, FRAME],
    ['E', 3.3, 4.9, 2.3, 2.42, 0, 0.1, FRAME], ['E', 3.3, 4.9, 0.98, 1.1, 0, 0.1, FRAME], ['E', 7.3, 9.1, 2.4, 2.52, 0, 0.1, FRAME], ['E', 9.6, 11.4, 2.4, 2.52, 0, 0.1, FRAME],
    ['R', 0, 5.5, 2.72, 2.96, 0.12, 0.36, 0xa9adaf], ['R', 5.26, 5.5, 2.96, 4.1, 0.12, 0.36, 0xa9adaf], ['R', 5.3, 5.85, 0, 1.6, 0, 0.3, 0x7c868a],
    // the terrace: a fence of boards, a pergola, and the glass box where the spits turn
    ['E', 6.7, 8.8, 0, 0.83, 1.6, 3.3, 0xcfc8b2], ['E', 6.7, 8.8, 2.17, 2.45, 1.5, 3.4, 0xcfc8b2],
    ...[1.8, 4.6, 7.3, 9.8].map((u) => ['E', u, u + 0.17, -0.3, 2.75, 4.75, 4.92, WOOD]), ['E', 1.5, 10.3, 2.75, 2.95, 4.75, 4.92, WOOD],
    ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => ['E', 1.8 + 1.14 * k, 1.9 + 1.14 * k, 2.95, 3.09, 0.05, 5.3, WOOD]),
    ['E', 1.7, 10, -0.4, 0.3, 4.95, 5.1, 0xcdb58c], ...[0.4, 0.66, 0.92].flatMap((y) => [['E', 1.7, 10, y, y + 0.17, 4.97, 5.06, WOOD], ['E', 9.95, 10.03, y, y + 0.17, 1, 4.95, WOOD]]),
    ...[0.1, 0.36, 0.62, 0.88, 1.14].map((y) => ['E', -1.6, 1.6, y, y + 0.19, 4.97, 5.06, 0xc9c6b0]),
    ...[[2.8, 3.6], [5, 3.7]].flatMap(([u, o], k) => [['E', u, u + 1.3, 0.7, 0.76, o - 0.4, o + 0.4, 0xe9e8e4], ['E', u + 0.6, u + 0.7, -0.2, 0.7, o - 0.05, o + 0.05, 0xe9e8e4], ['E', u - 0.5, u - 0.1, 0, 0.9, o - 0.2, o + 0.2, k ? 0x4f8f86 : 0xc8322b], ['E', u + 1.4, u + 1.8, 0, 0.9, o - 0.2, o + 0.2, k ? 0xd9b944 : 0xb83a78]]),
    ['E', 0, 12.23, 16.6, 16.85, 0, 0.8, 0xd6d3cc], ['R', 0, 8.61, 16.61, 16.84, 0, 0.8, 0xd6d3cc],
  ],
  cloths: [['E', 6.1, 12, 16.4, 1.6, 1.1, 0x2b5f8c], ['E', 6.1, 12, 10.3, 1.7, 1.1, 0x2f7f78], ['R', 0.2, 2.9, 10.3, 1.6, 1.1, 0x2a6d86], ['R', 0.2, 2.9, 16.4, 1.5, 1, 0x8a4a3c]],
  boards: [
    ['R', 0.95, 2.35, 3.1, 4, 0.06, 'archon', 0.25], ['E', 0.15, 1.45, 2.9, 3.75, 0.06, 'archon', 0.25], ['E', 7.5, 8.8, 3.2, 4.05, 0.06, 'archon', 0.25], ['E', 4.5, 6.1, 3.12, 4.16, 5.1, 'archon', 0.35],
    ['R', 0.02, 0.57, 0, 4.2, 0.06, 'quoin'], ['R', 2.75, 3.25, 0, 4.2, 0.06, 'quoin'], ['E', 11.65, 12.2, 0, 4.2, 0.06, 'quoin'], ['E', 2.4, 2.95, 0, 4.2, 0.06, 'quoin'],
    ['R', 3.45, 4.05, 0.8, 2.3, 0.07, 'bill'], ['R', 4.5, 5.2, 0, 2.3, 0.06, 'hatch'], ['E', 6.4, 9.4, 4.55, 5.5, 1.5, 'tax', 0.1],
  ],
  pictures: { archon: [220, 143, archon], quoin: [55, 420, quoin], bill: [66, 165, bill], hatch: [77, 253, hatch], tax: plate(330, 104, '#e3cf2c', [['ΦΟΡΟΤΕΧΝΙΚΗ', 0.36, 'plain', 44, '#2b4a3c'], ['ΛΟΓΙΣΤΙΚΑ · ΦΟΡΟΛΟΓΙΚΑ', 0.76, 'plain', 17, '#2b4a3c']]) },
  glows: [['E', 5.5, 2.6, 3, 3, 2, 1.2], ['R', 1.6, 1.2, 2.4, 1.6, 2, 1]],
  // the median has a clipped hedge and no trees
  street: [['clear', 'E', 5, 11, 4, 'tree'], ['clear', 'E', 7.5, 17.8, 3, 'tree'], ['clear', 'E', 0.5, 25.9, 2.5, 'tree'], ['mulberry', 'E', 2.1, 5.7, 0.7], ...[-3, -2, -1, 0, 1, 2, 3, 4, 5].map((u) => ['thicket', 'E', u, 25.9, 0.14])],
};

function ivy(g, w, h) {
  ground(g, w, h, '#d6d8d3'); (g.fillStyle = '#1b2322'), g.fillRect(0, h * 0.2, w, h * 0.42); (g.fillStyle = '#d6d8d3'); for (let k = 0; k <= 3; k++) g.fillRect((w * k) / 3 - 4, 0, 8, h);
  const r = dice(23), leaf = ['#23391d', '#2f4a25', '#3d5c2e', '#1a2a17'];
  for (let k = 0; k < 1900; k++) { const x = r(), low = 0.36 + 0.16 * Math.sin(x * 9) + (x > 0.16 && x < 0.38 ? 0.55 : 0), y = r() * low; (g.fillStyle = leaf[k % 4]), g.beginPath(), g.ellipse(x * w, y * h, 6 + 5 * r(), 5 + 3 * r(), r() * 3, 0, 7), g.fill(); }
}
function porch(g, w, h) {
  ground(g, w, h, '#d3d5d0'); const n = 4, b = w / n;
  for (let k = 0; k < n; k++) { const f = g.createLinearGradient(k * b, 0, k * b + b, h * 0.7); f.addColorStop(0, '#39474a'), f.addColorStop(1, '#141a1b'), (g.fillStyle = f), g.fillRect(k * b + 5, h * 0.14, b - 10, h * 0.48), (g.fillStyle = '#b4b7b2'), g.fillRect(k * b, h * 0.66, 2, h * 0.34); }
}
function panels(g, w, h) { ground(g, w, h, '#dedfda'); (g.fillStyle = '#b3b6b1'); for (const x of [0, 0.33, 0.66, 0.99]) g.fillRect(w * x, 0, 2, h); g.fillRect(0, 0, w, 3); }
function reeds(g, w, h) { ground(g, w, h, '#b08a5a'); const r = dice(7); for (let x = 0; x < w; x += 3) (g.fillStyle = ['#c79f6c', '#9a7548', '#d4b07d', '#84623c'][(r() * 4) | 0]), g.fillRect(x, 0, 2, h); (g.fillStyle = '#6f5334'), g.fillRect(0, h * 0.3, w, 2), g.fillRect(0, h * 0.75, w, 2); }

const WHITE = 0xdcddd8, SAGE = 0x9fb09b, SAND = 0xc6b192, BLUE = 0x7fa6bd;
const vine = {
  name: 'eyelpidon-argostoliou vine', at: AT, seed: 2791, levels: 6, gf: 6.2, fh: 3, back: 1, first: 1, sun: true, paint: SAND, slab: [0.24, 0xa98f7a],
  flats: { rail: 'wall', iron: 0xbfa78c, cloth: 0xc08a4c, stripes: false },
  ring: [[5.1, -30.6, 2], [5.4, -29.4, 2], [14.6, -31.9, 0], [15.95, -27.585, 1], [1.275, -23.745, 1], [0, -29.7, 0]],
  frames: { S: { wall: 3 }, W: { wall: 4 } },
  storeys: { 3: [[7.6, 'flats'], [15.17, 'flats']], 4: [[3.5, 'flats'], [6.09, 'blind', { tint: 0xd8c8a8 }]] },
  plain: [['S', 0, null, -0.8, 6.2, 0, WHITE], ['W', 0, null, -0.8, 6.2, 0, WHITE]],
  panes: [
    ['W', 0.15, 1, 0, 2.4, 0.05, DOOR], ['W', 2, 4.3, 1, 2.45, 0.05, BIG, CAFE, 3], ['W', 0.4, 1.6, 3.9, 5.4, 0.05, BIG, OFFICE], ['W', 2.4, 4.6, 3.9, 5.4, 0.05, BIG, OFFICE, 3],
    ['S', 0.6, 4.4, 3.9, 5.4, 0.05, BIG, OFFICE, 4], ['S', 5.4, 9.2, 3.9, 5.4, 0.05, BIG, OFFICE, 4], ['S', 10.2, 14.4, 3.9, 5.4, 0.05, BIG, OFFICE, 4],
    ['W', 6.4, 8.4, 1, 2.4, 0.16, SHOP, CAFE, 2],
  ],
  boxes: [
    ['S', 0, 15.17, -0.8, 3, 0, 2.6, WHITE], ['S', -0.1, 15.2, 3, 3.3, 0, 2.85, SAGE], ['W', -0.2, 6, 2.7, 2.92, 0, 1.1, SAGE],
    ...[['W', 2.4, 4.6], ['W', 0.4, 1.6], ['S', 0.6, 4.4], ['S', 5.4, 9.2], ['S', 10.2, 14.4]].flatMap(([f, a, z]) => [[f, a - 0.1, z + 0.1, 5.4, 5.52, 0, 0.1, BLUE], [f, a - 0.1, z + 0.1, 3.78, 3.9, 0, 0.1, BLUE], [f, a - 0.1, a, 3.9, 5.4, 0, 0.1, BLUE], [f, z, z + 0.1, 3.9, 5.4, 0, 0.1, BLUE]]),
    // the low white kerbs of the beds before the veranda
    ['S', 1.2, 6.2, -0.3, 0.25, 5.3, 5.45, 0xd9d8d2], ['S', 8, 15, -0.3, 0.25, 5.3, 5.45, 0xd9d8d2],
  ],
  rails: [['S', 1.2, 6.2, 0.25, 0.5, 5.38, 'bars', 0x2f3531], ['S', 8, 15, 0.25, 0.5, 5.38, 'bars', 0x2f3531]],
  cloths: [['S', 0.5, 7.2, 9, 1.7, 1.2, 0xc8792c], ['S', 8, 14.6, 9, 1.5, 0.8, 0xc47f3a], ['W', 0.3, 3.3, 12, 1.5, 0.9, 0xb98a55]],
  boards: [
    ['S', 0.05, 5.05, 0, 3, 2.66, 'ivy'], ['S', 5.1, 10.1, 0, 3, 2.66, 'porch'], ['S', 10.12, 15.1, 0, 3, 2.66, 'porch'],
    ['W', 1.95, 4.35, 0, 0.97, 0.06, 'panels'], ['W', 0, 3.2, 2.95, 3.65, 1.05, 'reeds'], ['W', 4.7, 5.35, 2.05, 2.5, 0.07, 'street'],
  ],
  pictures: { ivy: [450, 270, ivy], porch: [450, 270, porch], panels: [200, 80, panels], reeds: [320, 70, reeds], street: plate(110, 76, '#24457f', [['ΟΔΟΣ', 0.25, 'plain', 16, '#e8edf4'], ['ΑΡΓΟΣΤΟΛΙΟΥ', 0.6, 'plain', 18, '#e8edf4']]) },
  street: [
    ['clear', 'S', 4, 16, 5, 'tree'], ['clear', 'S', 11, 14, 5, 'tree'], ['clear', 'S', 3.7, 18.3, 3, 'tree'], ['mulberry', 'S', 8.2, 8.6, 1], ['pine', 'S', 14.6, 4.2, 1.2],
    ['thicket', 'S', 9.8, 4.1, 0.35], ['thicket', 'S', 11.8, 4.1, 0.35], ['bush', 'S', 2.4, 4.2, 0.6], ['bush', 'S', 4.8, 4.2, 0.6],
    ...[1.2, 3, 4.8, 6.6].map((u) => ['bollard', 'S', u, 10]),
  ],
};

function sign362(g, w, h) {
  ground(g, w, h, '#4b433f'); (g.fillStyle = '#d9d8a4'), g.fillRect(w * 0.2, 0, w * 0.56, h * 0.6), g.fillRect(0, h * 0.42, w, h * 0.56); (g.fillStyle = '#4fa06c'), g.fillRect(w * 0.03, h * 0.48, w * 0.94, h * 0.44);
  says(g, '362', w * 0.48, h * 0.24, w * 0.5, 'plain', h * 0.42, '#25302a'), says(g, 'grocery', w * 0.5, h * 0.69, w * 0.86, 'slab', h * 0.38, '#eef0dc');
}
function offers(g, w, h) {
  ground(g, w, h, '#1c1b1b'); (g.fillStyle = '#ecd21f'), g.fillRect(5, 5, w * 0.48 - 8, h - 10); (g.fillStyle = '#f3efe4'), g.fillRect(w * 0.05, h * 0.25, w * 0.1, h * 0.5);
  for (const [y, a] of [[0.35, -0.4], [0.68, -0.4]]) (g.fillStyle = '#c4622b'), g.beginPath(), g.ellipse(w * 0.31, h * y, w * 0.11, h * 0.09, a, 0, 7), g.fill();
  const r = dice(31); for (let k = 0; k < 16; k++) (g.fillStyle = ['#c98f4e', '#e0b878', '#8f5a2c'][k % 3]), g.beginPath(), g.ellipse(w * (0.55 + 0.4 * r()), h * (0.6 + 0.25 * r()), 13, 9, r(), 0, 7), g.fill();
  (g.fillStyle = '#5fae6d'), g.beginPath(), g.arc(w * 0.75, h * 0.2, h * 0.08, 0, 7), g.fill();
}
function hours(g, w, h) {
  ground(g, w, h, '#1d1e1f'); const t = (s, x, y, a, z) => says(g, s, w * x, h * y, w * a, 'plain', h * z, '#eceae4');
  t('7', 0.12, 0.16, 0.1, 0.22), t('ΗΜΕΡΕΣ ΤΗΝ', 0.18, 0.33, 0.3, 0.075), t('ΕΒΔΟΜΑΔΑ', 0.18, 0.42, 0.3, 0.075), t('8:00', 0.18, 0.66, 0.26, 0.15), t('11:30', 0.18, 0.84, 0.26, 0.15), t('ΑΝΟΙΚΤΑ', 0.53, 0.4, 0.3, 0.1), t('ΤΙΣ', 0.53, 0.52, 0.3, 0.1), t('ΚΥΡΙΑΚΕΣ', 0.53, 0.64, 0.3, 0.1);
  for (let k = 0; k < 3; k++) (g.fillStyle = '#efede6'), g.fillRect(w * 0.76, h * (0.06 + 0.31 * k), w * 0.2, h * 0.28), (g.fillStyle = '#e6b71e'), g.fillRect(w * 0.76, h * (0.24 + 0.31 * k), w * 0.2, h * 0.09), (g.fillStyle = '#b8432f'), g.fillRect(w * 0.79, h * (0.1 + 0.31 * k), w * 0.08, h * 0.1);
}
function slats(g, w, h) { ground(g, w, h, '#2b2c2d'); g.fillStyle = '#434547'; for (let x = 0; x < w; x += 7) g.fillRect(x, 0, 3, h); }
function flag(g, w, h) { for (let k = 0; k < 9; k++) (g.fillStyle = k % 2 ? '#e9edf2' : '#2458a6'), g.fillRect((w * k) / 9, 0, w / 9 + 1, h); (g.fillStyle = '#2458a6'), g.fillRect(0, 0, w * 0.56, h * 0.36); (g.fillStyle = '#e9edf2'), g.fillRect(w * 0.22, 0, w * 0.12, h * 0.36), g.fillRect(0, h * 0.15, w * 0.56, h * 0.06); }

const SNOW = 0xe2e3e0, SLATE = 0x4d5053, BROWN = 0x574c46;
const pane = { rail: 'glass', cloth: false, tint: SLATE };
const grocery = {
  name: 'eyelpidon-argostoliou grocery', at: AT, seed: 3248, levels: 7, gf: 4.7, fh: 3.15, back: 0, first: 1, sun: false, paint: 0xd5d6d3, slab: [0.3, 0x55585a],
  flats: { rail: 'glass', iron: 0xc3cfcc, cloth: false },
  ring: [[-46.3, -30.1, 0], [-41.9, -31.3, 2], [-40.4, -25.1, 2], [-30, -28.1, 2], [-31.6, -34.3, 0], [-24.3, -36.5, 2], [-19.1, -16.3, 1], [-41.2, -10.6, 0]],
  frames: { G: { wall: 6 } },
  storeys: { 6: [[0.35, 'blind'], [3.4, 'flats', pane], [3.75, 'blind'], [10.85, 'flats', pane], [11.95, 'blind'], [19.1, 'flats', pane], [19.45, 'blind'], [22.45, 'flats', pane], [22.82, 'blind']] },
  plain: [['G', 0, 7.7, -0.8, 4.7, 0, 0x77797a], ['G', 7.7, null, -0.8, 4.7, 0, BROWN]],
  panes: [['G', 0.5, 3, 0, 2.9, 0.05, BIG, OFFICE, 2], ['G', 11.2, 13, 0, 2.7, 0.05, SHOP, MARKET, 2], ['G', 16.7, 22, 0.75, 2.8, 0.05, SHOP, MARKET, 4]],
  boxes: [
    ...[[0, 0.35], [3.4, 3.75], [10.85, 11.95], [19.1, 19.45], [22.45, 22.82]].map(([a, z]) => ['G', a, z, 4.75, 23.6, 0, 1.5, SNOW]),
    ['G', 0, 22.82, 23.6, 24.1, 0, 1.55, SNOW], ['G', 0, 22.82, 4.25, 4.75, 0, 1.55, SNOW], ['G', 7.7, 8, -0.8, 4.25, 0, 0.9, 0xb9bab7], ['G', 22.45, 22.8, -0.8, 4.25, 0, 0.9, 0xb9bab7],
    ...[3.3, 3.9, 4.5, 5.1, 5.7].map((u) => ['G', u, u + 0.22, -0.5, 4.25, 0.2, 1.5, SNOW]), ['G', 6.2, 7.8, -0.5, 2, 2.4, 2.6, 0xd4d5d2], ['G', 0.6, 2.2, -0.5, 3, 2.5, 2.75, 0xdadbd9], ['G', 2.6, 6, -0.5, 0.55, 2.4, 2.7, SNOW],
    ['G', 15.4, 22.3, -0.3, 0.45, 5, 5.5, 0x9a6b3f],
    ['G', 18.55, 18.62, 0, 2.7, 3.4, 3.47, 0x3a3b3c],
  ],
  rounds: [['G', 18.6, 3.45, 1.75, 2.62, 2.8, 0x232425, 0, 360], ['G', 18.6, 3.45, 0.9, 2.8, 2.98, 0x232425, 0, 360]],
  hedges: [['G', 15.5, 22.2, 5.25, 1.05]],
  boards: [
    ['G', 11, 13.2, 2.95, 4.1, 0.95, 'sign362', 0.6], ['G', 8.1, 10.9, 0.95, 2.5, 0.07, 'offers', 0.25], ['G', 13.2, 16.5, 0.75, 2.6, 0.07, 'hours', 0.2],
    ['G', 8.1, 11.1, 0, 0.93, 0.06, 'slats'], ['G', 13.1, 16.6, 0, 0.73, 0.06, 'slats'], ['G', 16.7, 22, 0, 0.73, 0.06, 'slats'], ['G', 15.2, 17.8, 3.2, 3.55, 0.07, 'super', 0.2], ['G', 6.15, 6.65, 1.9, 3.7, 2.75, 'flag'],
  ],
  pictures: { sign362: [264, 138, sign362], offers: [308, 170, offers], hours: [363, 204, hours], slats: [350, 80, slats], super: plate(260, 35, '#574c46', [['Supermarket', 0.54, 'plain', 27, '#d8d4cc']]), flag: [54, 180, flag] },
  glows: [['G', 12, 1.4, 3.4, 3, 2.4, 1.4], ['G', 18.5, 1.4, 3.4, 3, 2.2, 1.2]],
  street: [['clear', 'G', 1.1, 12.1, 3, 'tree'], ['clear', 'G', 10, 12, 4, 'tree'], ['clear', 'G', 18, 12, 4, 'tree'], ['mulberry', 'G', 4, 6, 0.55], ['scooter', 'G', 14, 5.6], ['scooter', 'G', 17.2, 6.6], ['scooter', 'G', 19.2, 6.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '20_17': { 3246: souvla, 2791: vine, 3248: grocery } };
