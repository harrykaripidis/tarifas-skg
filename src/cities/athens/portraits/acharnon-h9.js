// Αχαρνών, the old public building with the pediment beside the church square. Mapillary 518859669781875, 391455242827082 and 140590095195323 (February 2022), 514109266823729 (April 2022).
// The straightened photographs show the front 24.7 m long and the map 28.8 m: all measures are enlarged to the length of the map, heights too, or the windows would come out squat.
import { ground, says } from './draw.js';

const AT = [-490, -3340];
const OCHRE = 0xd0c3a4, STONE = 0x8f8371, JOINT = 0xb3a78f, MARBLE = 0xcfcabd, TRIM = 0xd9d0b8, TILE = 0x7a5546;

function shutter(g, w, h) {
  ground(g, w, h, '#7d9591');
  for (let k = 0; k < 4; k++) for (let r = 0; r < 3; r++) (g.fillStyle = '#39443f'), g.fillRect(w * (0.07 + 0.235 * k), h * (0.04 + 0.325 * r), w * 0.13, h * 0.27);
  (g.fillStyle = '#566f6b'), g.fillRect(w / 2 - 1.5, 0, 3, h), (g.strokeStyle = '#a9bfba'), (g.lineWidth = 5), g.strokeRect(0, 0, w, h);
}
function grille(g, w, h) {
  ground(g, w, h, '#23282a'), (g.strokeStyle = '#b9bcb2'), (g.lineWidth = 4), g.strokeRect(w * 0.14, h * 0.06, w * 0.72, h * 0.88);
  (g.fillStyle = '#b9bcb2'); for (const x of [0.36, 0.5, 0.64]) g.fillRect(w * x - 2, h * 0.06, 4, h * 0.88); for (const y of [0.34, 0.63]) g.fillRect(w * 0.14, h * y, w * 0.72, 3);
  (g.fillStyle = '#0f1011'); for (let k = 0; k <= 10; k++) g.fillRect((w - 4) * (k / 10), 0, 4, h); for (const y of [0.1, 0.5, 0.88]) g.fillRect(0, h * y, w, 4);
}
function triple(g, w, h) { ground(g, w, h, '#d3c9b0'); for (let k = 0; k < 3; k++) (g.fillStyle = '#6f8a86'), g.fillRect(w * (0.02 + 0.345 * k), 0, w * 0.27, h), (g.fillStyle = '#2d3433'), g.fillRect(w * (0.05 + 0.345 * k), h * 0.05, w * 0.21, h * 0.9); }
function gate(g, w, h) {
  ground(g, w, h, '#1c211e'), (g.fillStyle = '#23735b'), g.fillRect(0, h * 0.42, w, h * 0.58), g.fillRect(0, h * 0.19, w, h * 0.03);
  for (let k = 0; k <= 16; k++) g.fillRect((w - 4) * (k / 16), h * 0.19, 4, h * 0.25);
  (g.fillStyle = '#164a3b'), g.fillRect(w / 2 - 2, h * 0.19, 4, h * 0.81), g.fillRect(0, h * 0.7, w, 3);
  for (const x of [0.17, 0.67]) (g.fillStyle = '#e6e4dc'), g.fillRect(w * x, h * 0.5, w * 0.17, h * 0.13), (g.strokeStyle = '#b3342c'), (g.lineWidth = 3), g.beginPath(), g.arc(w * (x + 0.085), h * 0.55, w * 0.045, 0, 7), g.stroke();
}
function door(g, w, h) {
  ground(g, w, h, '#26765d'), (g.fillStyle = '#17241f'), g.fillRect(w * 0.12, h * 0.05, w * 0.76, h * 0.12);
  for (const x of [0.17, 0.57]) (g.fillStyle = '#17201e'), g.fillRect(w * x, h * 0.29, w * 0.25, h * 0.41), (g.strokeStyle = '#1a5443'), (g.lineWidth = 3), g.strokeRect(w * x - 4, h * 0.77, w * 0.25 + 8, h * 0.16);
  (g.fillStyle = '#184d3d'), g.fillRect(w / 2 - 2, h * 0.2, 4, h * 0.8), g.fillRect(0, h * 0.19, w, 5);
}
const blue = (part) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, 0), [a, m, z] = part === 1 ? ['#1277b8', '#1c3f8c', '#1277b8'] : part === 0 ? ['#1b4a92', '#1a66ae', '#1277b8'] : ['#1277b8', '#1a66ae', '#1b4a92'];
  f.addColorStop(0, a), f.addColorStop(0.5, m), f.addColorStop(1, z), ground(g, w, h, f);
  if (part === 1) { (g.strokeStyle = '#e5402f'), (g.lineWidth = 6), g.beginPath(), g.moveTo(w * 0.27, h * 0.78), g.lineTo(w * 0.3, h * 0.42), g.lineTo(w * 0.325, h * 0.62), g.lineTo(w * 0.35, h * 0.42), g.lineTo(w * 0.38, h * 0.78), g.stroke(); says(g, 'οπαπ', w * 0.58, h * 0.52, w * 0.3, 'plain', h * 0.6, '#f4f6f8', 800); return; }
  for (let k = 0; k < 26; k++) { const d = (k * 7) % 13, x = part ? w - 10 - d * 9 : d * 9; (g.fillStyle = ['#5fb4dd', '#2f86c4', '#e9e3b4', '#3f9bd2'][k % 4 === 2 && k % 3 ? 1 : k % 4]), g.fillRect(x, ((k * 5) % 8) * h * 0.125, 8, 8); }
};
function entry(g, w, h) {
  const m = w / 3.85; ground(g, w, h, '#a5a7a5'), (g.fillStyle = '#86898a'); for (let y = 0; y < h; y += m * 0.6) g.fillRect(0, y, w, 2);
  (g.fillStyle = '#1b1e21'), g.fillRect(m * 1.3, h * 0.03, m * 1.15, h), (g.fillStyle = '#6e777a'), g.fillRect(m * 1.85, h * 0.1, 4, h), g.fillRect(m * 1.3, h * 0.16, m * 1.15, 4);
  (g.fillStyle = '#1d4f9a'), g.fillRect(m * 0.35, h * 0.13, m * 0.65, h * 0.38), (g.fillStyle = '#8fc0e2'), g.fillRect(m * 0.42, h * 0.2, m * 0.5, 5), (g.fillStyle = '#e8d56a'), g.fillRect(m * 0.42, h * 0.32, m * 0.5, 9), (g.fillStyle = '#d8ecd4'), g.fillRect(m * 0.42, h * 0.41, m * 0.5, 9);
  (g.fillStyle = '#26327e'), g.fillRect(m * 2.85, h * 0.13, m * 0.95, h * 0.24), (g.fillStyle = '#7d9fd8'); for (let k = 0; k < 6; k++) g.fillRect(m * (2.95 + 0.27 * (k % 3)), h * (0.17 + 0.09 * (k >> 1 > 1)), m * 0.18, 7);
}
function led(g, w, h) {
  ground(g, w, h, '#0d0f12'); for (const [y, c] of [[0.1, '#2fe07a'], [0.55, '#f0402f']]) (g.strokeStyle = c), (g.lineWidth = 6), g.beginPath(), g.moveTo(w * 0.15, h * (y + 0.34)), g.lineTo(w * 0.35, h * y), g.lineTo(w * 0.5, h * (y + 0.2)), g.lineTo(w * 0.65, h * y), g.lineTo(w * 0.85, h * (y + 0.34)), g.stroke();
}

const upper = [5.6, 8.7, 11.9, 15.05, 18.15, 21.9, 23.75, 25.6], first = [5.6, 8.7, 15.05, 18.15, 21.9, 23.75, 25.6];
const side = [1.6, 4.9, 8.2], back = [2, 6, 10, 14, 18, 22, 26, 30];
const STEP = 0.1, RISE = 22, half = (k) => 5.6 * (1 - k / RISE);
const courses = (front, a, z) => [0.72, 1.24, 1.76, 2.28].map((y) => [front, a, z, y, y + 0.09, 0, 0.02, JOINT]);

const old = {
  name: 'acharnon-h9 pediment', at: AT, seed: 24398, levels: 3, gf: 4.3, fh: 4.5, back: 0, first: 9, sun: false, paint: OCHRE, slab: [0.2, TRIM], worn: { F: 0.3 },
  ring: [[12, -12.1, 2], [11, -8.5, 2], [25.7, -4.4, 2], [26.1, -5.9, 2], [32.3, -4.2, 2], [31.8, -2.4, 2], [41.6, 0.3, 2], [41.9, -0.8, 2], [39.5, -1.5, 2], [41.8, -9.7, 2], [54.2, -6.4, 1], [45.6, 26.6, 2], [36.3, 24.1, 2], [38.5, 16.3, 2], [27.3, 13.2, 2], [26.7, 15.5, 2], [20.3, 13.8, 2], [20.9, 11.5, 2], [10, 8.5, 2], [7.8, 16.6, 1], [-3.5, 13.5, 1], [4.3, -14.3, 0]],
  frames: { F: { wall: 20 }, R: { wall: 19 }, B: { wall: 10 } },
  storeys: { 20: [[28.87, 'blind']], 19: [[11.72, 'blind']], 10: [[34.1, 'blind']] },
  plain: [['F', 0, null, -0.8, 2.85, 0, STONE, 0.3], ['F', 0, null, 2.85, 4.3, 0, OCHRE, 0.3], ['R', 0, null, -0.8, 2.85, 0, STONE, 0.3], ['R', 0, null, 2.85, 4.3, 0, OCHRE, 0.3], ['B', 0, null, -0.8, 4.3, 0, OCHRE]],
  boxes: [
    ...courses('F', 0, 0.8), ...courses('F', 3.95, 11.3), ...courses('F', 13.65, 28.85), ...courses('R', 0, 11.68),
    ['F', 3.95, 11.3, -0.8, 0.62, 0, 0.06, MARBLE], ['F', 13.65, 17.05, -0.8, 0.62, 0, 0.06, MARBLE], ['F', 20.9, 28.85, -0.8, 0.62, 0, 0.06, MARBLE], ['R', 0, 11.68, -0.8, 0.62, 0, 0.06, MARBLE],
    ['F', 3.95, 11.3, 2.85, 3.12, 0, 0.1, TRIM], ['F', 13.65, 14.4, 2.85, 3.12, 0, 0.1, TRIM], ['R', 0, 11.68, 2.85, 3.12, 0, 0.1, TRIM],
    ['F', 0.8, 1.28, -0.8, 4.2, 0, 0.12, TRIM], ['F', 3.67, 3.95, -0.8, 4.2, 0, 0.12, TRIM], ['F', 1.28, 3.67, 3.85, 4.2, 0, 0.12, TRIM],
    ['F', 11.3, 11.75, -0.8, 5.2, 0, 0.14, MARBLE], ['F', 13.35, 13.65, -0.8, 5.2, 0, 0.14, MARBLE], ['F', 11.75, 13.35, 4.75, 5.2, 0, 0.14, MARBLE],
    ['F', 11, 14, -0.8, 0.3, 0, 1.1, MARBLE], ['F', 11.2, 13.8, 0.3, 0.6, 0, 0.75, MARBLE], ['F', 11.4, 13.6, 0.6, 0.9, 0, 0.4, MARBLE],
    ['F', 17.05, 20.9, -0.8, 0, 0, 0.07, 0xa5a7a5], ['F', 1.28, 3.67, -0.8, 0, 0, 0.06, 0x23735b],
    ['F', 14.3, 28.87, 4.26, 4.36, 0, 1.5, 0x4b4742], ['F', 14.85, 27.65, 2.8, 3.65, 0, 0.2, 0x1b4a92],
    ...first.map((u) => ['F', u - 0.15, u + 1.3, 4.36, 4.5, 0, 0.14, TRIM]), ...upper.map((u) => ['F', u - 0.12, u + 1.27, 9.4, 9.53, 0, 0.12, TRIM]), ['F', 1.1, 3.5, 9.18, 9.3, 0, 0.12, TRIM], ['F', 1.1, 3.4, 5.62, 5.75, 0, 0.1, TRIM], ['F', 11.35, 13.55, 5.86, 5.99, 0, 0.1, TRIM],
    ['F', 7.25, 7.37, 0, 12.5, 0.02, 0.13, 0xb8a98a],
    ['F', -0.05, 28.87, 12.5, 12.75, 0, 0.25, TRIM], ['F', -0.05, 29.7, 12.95, 13.32, 0, 0.85, TRIM], ['F', -0.05, 29.75, 13.32, 13.44, -0.5, 0.92, TILE],
    ['R', 0, 11.68, 12.51, 12.74, 0, 0.25, TRIM], ['R', 0, 11.68, 12.96, 13.31, 0, 0.83, TRIM], ['R', 0, 11.68, 13.33, 13.43, -0.5, 0.9, TILE],
    // Boxes cannot lean, so the gable goes up in steps too low to be seen from the street.
    ...Array.from({ length: RISE }, (_, k) => {
      const y = 13.44 + STEP * k, a = 12 - half(k), z = 12 + half(k), rim = Math.min(0.8, half(k));
      return [['F', a, z, y, y + STEP, -3, 0.2, OCHRE], ['F', a, a + rim, y, y + STEP, 0.2, 0.75, TRIM], ['F', z - rim, z, y, y + STEP, 0.2, 0.75, TRIM]];
    }).flat(),
  ],
  rails: [['F', 14.6, 17.4, -0.1, 0.55, 9.6, 'bars', 0x2b2a28], ['F', 19.6, 24, -0.1, 0.55, 9.6, 'bars', 0x2b2a28]],
  boards: [
    ...first.map((u) => ['F', u, u + 1.15, 4.5, 7.5, 0.05, 'shutter']), ...upper.map((u) => ['F', u, u + 1.15, 9.53, 11.9, 0.05, 'shutter']),
    ['F', 1.35, 2.1, 9.3, 11.6, 0.05, 'shutter'], ['F', 2.6, 3.35, 9.3, 11.6, 0.05, 'shutter'], ['F', 1.2, 3.3, 5.75, 7.2, 0.05, 'triple'], ['F', 11.45, 13.45, 5.99, 7.35, 0.05, 'triple'],
    ...[[5.35, 6.8], [8.45, 9.9], [15, 16.45], [21.85, 23.3], [23.75, 25.2], [25.65, 27.1]].map(([a, z]) => ['F', a, z, 0.75, 2.65, 0.08, 'grille']),
    ['F', 1.28, 3.67, 0, 3.85, 0.06, 'gate'], ['F', 11.75, 13.35, 0.9, 4.75, 0.06, 'door'], ['F', 17.05, 20.9, 0, 2.8, 0.07, 'entry', 0.15],
    ['F', 14.85, 19.1, 2.8, 3.65, 0.23, 'blue0', 0.5], ['F', 19.1, 23.4, 2.8, 3.65, 0.23, 'blue1', 0.6], ['F', 23.4, 27.65, 2.8, 3.65, 0.23, 'blue2', 0.5], ['F', 28.1, 28.6, 2.9, 3.6, 0.12, 'led', 0.8],
    ...side.flatMap((u) => [['R', u, u + 1.15, 4.5, 7.5, 0.05, 'shutter'], ['R', u, u + 1.15, 9.53, 11.9, 0.05, 'shutter'], ['R', u - 0.15, u + 1.3, 0.75, 2.65, 0.08, 'grille']]),
    ...back.flatMap((u) => [['B', u, u + 1.15, 4.5, 7.5, 0.05, 'shutter'], ['B', u, u + 1.15, 9.53, 11.9, 0.05, 'shutter'], ['B', u, u + 1.3, 0.75, 2.65, 0.05, 'grille']]),
  ],
  pictures: { shutter: [120, 300, shutter], grille: [150, 196, grille], triple: [210, 144, triple], gate: [240, 386, gate], door: [170, 410, door], entry: [420, 306, entry], blue0: [430, 86, blue(0)], blue1: [430, 86, blue(1)], blue2: [430, 86, blue(2)], led: [64, 90, led] },
  glows: [['F', 21, 1.3, 3.4, 5, 2, 1]],
  street: [['clear', 'F', 3.5, 9.5, 1.5, 'tree'], ['mulberry', 'F', 7.2, 9, 0.55], ['mulberry', 'F', 12.3, 9, 1], ['mulberry', 'F', 18.1, 9, 1], ['bollard', 'F', 3.4, 9.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_13': { 24398: old } };
