// Πατησίων with Ιππολύτου: the pink office block over the Regina shop. Measured on Mapillary 438436078326334 (July 2022), 763421454817757, 250772027142572, 254631456737908 and 487856116277192 (February 2022).
// The map draws the block and the flats behind it in Ιππολύτου as one house; the photographs show a low yard between two buildings, hence the notch in the south side.
import { type } from '../../../world/letters.js';
import { BIG, DOOR, MARKET, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [49, -3956];
const CONCRETE = 0xa89e95, TAN = 0xb09182, MAROON = 0x98595d, WHITE = 0xd9d6cf, BEIGE = 0xcdc3b3, FASCIA = 0xdfdbd5, BLUE = 0x2350a0, SILL = 0xd8d2ca;

const slanted = (g, text, x, y, size, line) => {
  g.save(), g.translate(x, y), g.transform(1, 0, -0.22, 1, 0, 0);
  (g.font = type('slab', size, 800)), (g.textAlign = 'center'), (g.textBaseline = 'middle'), (g.lineJoin = 'round');
  (g.strokeStyle = '#f3efee'), (g.lineWidth = line), g.strokeText(text, 0, 0), (g.fillStyle = '#c3202f'), g.fillText(text, 0, 0), g.restore();
};
function regina(g, w, h) {
  ground(g, w, h, '#1f4fa3'), (g.strokeStyle = '#c9cfda'), (g.lineWidth = 4), g.strokeRect(2, 2, w - 4, h - 4);
  slanted(g, 'Regina', w * 0.47, h * 0.4, h * 0.56, h * 0.07), slanted(g, 'Stores', w * 0.68, h * 0.8, h * 0.27, h * 0.04);
}
function words(g, w, h) {
  ground(g, w, h, '#dfdbd5'), (g.fillStyle = '#2350a0'), g.fillRect(0, h * 0.47, w, h * 0.08);
  says(g, 'ΧΑΡΤΙΚΑ • ΑΠΟΡΡΥΠΑΝΤΙΚΑ', w / 2, h * 0.25, w * 0.94, 'slab', h * 0.33, '#b3222e'), says(g, 'ΕΙΔΗ ΓΙΑ ΤΟ ΣΠΙΤΙ', w / 2, h * 0.79, w * 0.74, 'slab', h * 0.33, '#b3222e');
}
const strokes = (g, x, y, wide, size, col) => { g.fillStyle = col; for (let a = 0, k = 0; a < wide; k++) { const b = size * (0.5 + ((k * 7) % 5) * 0.3); g.fillRect(x + a, y, Math.min(b, wide - a), size * 0.6), (a += b + size * 0.35); } };
function care(g, w, h) {
  ground(g, w, h, '#eceff1'), (g.fillStyle = '#2f9fd0'), g.fillRect(w * 0.05, h * 0.2, w * 0.66, h * 0.5);
  g.fillStyle = '#eceff1'; for (const x of [0.2, 0.54]) g.beginPath(), g.arc(w * x, h * 0.2, w * 0.1, 0, Math.PI), g.fill();
  strokes(g, w * 0.1, h * 0.36, w * 0.54, h * 0.07, '#e9f5fa');
  ['ΜΟΝΑΔΑ', 'ΦΡΟΝΤΙΔΑΣ', 'ΗΛΙΚΙΩΜΕΝΩΝ'].forEach((t, k) => says(g, t, w * 0.38, h * (0.47 + 0.085 * k), w * 0.58, 'plain', h * 0.08, '#f4fafc'));
  strokes(g, w * 0.05, h * 0.76, w * 0.7, h * 0.05, '#5b7fa6'), strokes(g, w * 0.05, h * 0.86, w * 0.85, h * 0.075, '#c8504a');
  for (let k = 0; k < 7; k++) (g.fillStyle = '#cf6a62'), g.beginPath(), g.arc(w * 0.78, h * (0.12 + 0.085 * k), w * 0.012, 0, 7), g.fill(), strokes(g, w * 0.81, h * (0.105 + 0.085 * k), w * 0.14, h * 0.035, '#8b98a5');
}
function card(g, w, h) {
  ground(g, w, h, '#2a2c55'), (g.fillStyle = '#c9c9d2'), g.fillRect(0, 0, w, h * 0.2), says(g, 'ΖΗΤΗΣΤΕ ΤΗΝ REGINA CARD ΚΑΙ ΚΕΡΔΙΣΤΕ', w / 2, h * 0.11, w * 0.95, 'slab', h * 0.13, '#33365f');
  says(g, '5%', w * 0.5, h * 0.55, w * 0.3, 'plain', h * 0.42, '#a8324a', 800), slanted(g, 'Regina', w * 0.8, h * 0.45, h * 0.2, 2);
}
function branches(g, w, h) {
  ground(g, w, h, '#c4c9d2'); for (let k = 0; k < 7; k++) for (const x of [0.03, 0.52]) (g.fillStyle = '#20398f'), g.fillRect(w * x, h * (0.01 + k / 7), w * 0.45, h * 0.12), strokes(g, w * (x + 0.08), h * (0.035 + k / 7), w * 0.28, h * 0.022, '#cfd6ea'), strokes(g, w * (x + 0.05), h * (0.075 + k / 7), w * 0.35, h * 0.018, '#aab6da');
}

const glass = (n) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#4d5570'), f.addColorStop(0.5, '#2c3144'), f.addColorStop(1, '#23263a'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(170,180,205,.16)'), g.fillRect(w * 0.58, 0, w * 0.2, h), (g.fillStyle = '#33222d'); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 4, 0, 8, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h - 5, w, 5);
};
function scrawl(g, w, h) {
  ground(g, w, h, '#d9d6cf'), (g.lineCap = 'round');
  for (const [col, y, t] of [['#86cf45', 0.12, 5], ['#3b3f63', 0.68, 3]]) { (g.strokeStyle = col), (g.lineWidth = t), g.beginPath(), g.moveTo(w * 0.2, h * y); for (let k = 1; k < 9; k++) g.quadraticCurveTo(w * (0.15 + 0.7 * ((k * 5) % 4) / 3), h * (y + 0.03 * k), w * (0.2 + 0.6 * ((k * 3) % 5) / 4), h * (y + 0.028 * k + 0.02 * (k % 2))); g.stroke(); }
}

const sills = [7.1, 10.05, 13, 15.95], ROOF = 19.55;
const WEST = [[1.05, 2.95, TAN], [3.5, 5.45, MAROON], [6.05, 8, MAROON], [8.6, 10.5, TAN]];
const SOUTH = [[0.55, 1.65, TAN], [2.05, 3.1, TAN], [3.65, 4.9, MAROON], [5.35, 6.6, MAROON], [7.1, 8.1, TAN], [8.5, 9.6, TAN]];
const lit = (i, k) => (i * 3 + k * 2) % 7 === 4;
const bays = (f, list) => ({
  plain: list.map(([a, z, col]) => [f, a, z, f === 'W' ? 6.25 : 5.4, 18.3, 0.03, col, 0.35]),
  // The glass is nearly black by day; the few real panes are there for the lamps at night.
  panes: list.flatMap(([a, z], i) => sills.flatMap((y, k) => (lit(i, k) ? [[f, a, z, y, y + 1.65, 0.06, BIG, OFFICE, 1, k + 1]] : []))),
  boards: list.flatMap(([a, z], i) => sills.flatMap((y, k) => (lit(i, k) ? [] : [[f, a, z, y, y + 1.65, 0.06, 'glass']]))),
  boxes: list.flatMap(([a, z]) => sills.map((y) => [f, a, z, y - 0.07, y, 0, 0.12, SILL])),
});
const west = bays('W', WEST), south = bays('S', SOUTH);
const cooler = (f, u, y, o) => [[f, u, u + 0.85, y, y + 0.75, o, o + 0.35, 0xc9c4b8], [f, u + 0.1, u + 0.6, y + 0.12, y + 0.63, o + 0.35, o + 0.37, 0x4b4a47]];

const regent = {
  name: 'patision-h11 regina', at: AT, seed: 30898, levels: 5, gf: 5.55, fh: 3.5, back: 0, first: 1, sun: true, paint: CONCRETE, slab: [0.2, 0xcfc9be], worn: 0.3,
  ring: [[12.1, -12.4, 2], [12, -6.3, 2], [15.3, -6.3, 2], [15.3, -8, 2], [19.5, -7.6, 2], [19.4, -3.8, 2], [23.4, -3.7, 0], [21.7, 7.2, 1], [13.2, 6.2, 2], [13.2, -1, 2], [10.55, -1, 2], [10.55, 4.2, 1], [0.4, 3, 1], [0.4, -1.6, 1], [-4.5, -1.9, 1], [-4.5, -12.9, 0]],
  frames: { F: { wall: 7 }, G: { wall: 8 }, S: { wall: 11 }, B: { wall: 12 }, N: { wall: 13 }, W: { wall: 14 }, A: { wall: 14, from: [0, -4.9], to: [11.3, -4.9] }, end: { wall: 14, from: [0, 0], to: [0, -4.9] } },
  storeys: { 7: [[8.56, 'flats', { rail: 'wall', stripes: true, cloth: 0x7d6a5c, tint: 0xd8cfc0 }]], 8: [[7.2, 'blind', { tint: 0xd9b899 }]], 9: [[2.65, 'blind']], 10: [[5.2, 'blind', { tint: TAN }]], 11: [[10.22, 'blind']], 12: [[4.6, 'blind', { tint: 0xb9a596 }]], 13: [[4.91, 'blind', { tint: 0xb9a596 }]], 14: [[11, 'blind']] },
  plain: [['A', 0, 11.35, -0.8, 5.55, 0, BEIGE], ['B', 0, null, -0.8, 5.55, 0, BEIGE], ['S', 0, null, -0.8, 5.55, 0, TAN], ['F', 0, null, -0.8, 5.55, 0, 0xcfc6b6], ['G', 0, null, -0.8, 5.55, 0, 0xd9b899], ['end', 0, null, -0.8, 5.55, 0, 0x9b9488], ...west.plain, ...south.plain],
  panes: [
    ...west.panes, ...south.panes, 
    ['B', -10.2, -5.4, 0.15, 2.9, 0.05, SHOP, MARKET, 2], ['B', -4.45, -0.98, 0.15, 2.9, 0.05, SHOP, MARKET, 1], ['B', -0.95, 0.65, 0, 2.9, 0.05, SHOP, MARKET, 2], ['B', 0.7, 3.68, 0.15, 2.9, 0.05, SHOP, MARKET, 1],
    ['B', -10.2, -5.4, 4.05, 5.3, 0.05, BIG, MARKET, 1], ['B', -4.45, 3.68, 4.05, 5.3, 0.05, BIG, MARKET, 2],
    ['S', 0.5, 3.1, 0.15, 2.9, 0.05, SHOP, MARKET, 1], ['S', 3.65, 6.6, 0.15, 2.9, 0.05, SHOP, MARKET, 1], ['S', 7.1, 9.6, 0.15, 2.9, 0.05, SHOP, MARKET, 1],
    ['S', 0.5, 3.1, 4.05, 5.35, 0.05, BIG, MARKET, 1], ['S', 3.65, 6.6, 4.05, 5.35, 0.05, BIG, MARKET, 2], ['S', 7.1, 9.6, 4.05, 5.35, 0.05, BIG, MARKET, 1],
    ['S', 10.5, 12.3, 0.9, 2.2, 0.05, SHOP, SMALL], ['F', 0.8, 3.6, 0.1, 2.8, 0.05, SHOP, SMALL, 2], ['F', 4.4, 7.4, 0.1, 2.8, 0.05, SHOP, SMALL, 2],
  ],
  boxes: [
    ...west.boxes, ...south.boxes,
    ...[[0, 1.02], [5.48, 6.02], [10.52, 11]].map(([a, z]) => ['W', a, z, 5.55, ROOF, 0, 0.28, CONCRETE]), ...[[2.97, 3.48], [8.02, 8.58]].map(([a, z]) => ['W', a, z, 6.2, ROOF, 0, 0.28, CONCRETE]), ['W', 0, 11, 18.3, ROOF, 0, 0.2, CONCRETE],
    ...[[0, 0.52], [3.12, 3.63], [6.62, 7.08], [9.62, 10.22]].flatMap(([a, z]) => [['S', a, z, 5.5, ROOF, 0, 0.28, CONCRETE], ['S', a, z, -0.8, 5.5, 0, 0.24, WHITE]]), ...[[1.67, 2.03], [4.92, 5.33], [8.12, 8.48]].map(([a, z]) => ['S', a, z, 6.7, ROOF, 0, 0.28, CONCRETE]), ['S', 0, 10.22, 18.3, ROOF, 0, 0.2, CONCRETE],
    ...[[0.05, 0.75], [5.45, 6.15], [10.3, 11]].flatMap(([a, z]) => [['W', a, z, -0.8, 5.55, -0.65, 0, WHITE], ['W', a - 0.06, z + 0.06, -0.8, 0.85, -0.71, 0.06, WHITE]]),
    ['B', -11.1, -10.25, -0.8, 5.5, 0, 0.12, BEIGE], ['B', -5.35, -4.5, -0.8, 5.5, 0, 0.12, BEIGE], ['B', 3.72, 4.6, -0.8, 5.5, 0, 0.12, WHITE], ['B', 3.68, 4.64, -0.8, 0.85, 0, 0.17, WHITE],
    ['B', -10.25, 4.62, 2.92, 4, 0, 0.2, FASCIA], ['B', -10.25, 4.63, 3.41, 3.5, 0.2, 0.22, BLUE], ['S', 0, 9.8, 2.92, 4, 0, 0.3, FASCIA], ['S', 0, 9.8, 3.41, 3.5, 0.3, 0.32, BLUE],
    ['N', 1.9, 3.9, 4.6, 5.45, -0.2, 0, BLUE],
    ...cooler('B', -7.8, 4.3, 0.12), ...cooler('B', -6.5, 4.4, 0.12),
    ['S', 10.22, 12.75, -0.8, 3.9, -5, 0, 0xc4877c], ['S', 10.22, 12.8, 3.9, 4.1, -5, 0.5, 0xd6cdc0], ...cooler('S', 10.45, 2.6, 0.02), ...cooler('S', 11.5, 2.6, 0.02),
  ],
  floors: [['W', [[0, 0], [11, 0], [11, -4.92], [0, -4.92]], 5.53, false, 0xc2b8aa]],
  cloths: [['F', 0.6, 7.8, 3.7, 1.5, 0.9, 0x5e2440]],
  boards: [
    ...west.boards, ...south.boards, ...sills.map((y) => ['B', 1.3, 2.25, y, y + 1.9, 0.05, 'slit']),
    ['W', 5.5, 6.1, 0.95, 2.6, 0.03, 'scrawl'], ['W', 10.35, 10.95, 0.95, 2.6, 0.03, 'scrawl'],
    ['B', -8.4, -5.45, 3.05, 4.02, 0.26, 'regina', 0.5], ['B', -5.2, 0.55, 2.94, 3.98, 0.24, 'words', 0.25], ['B', 1.1, 4.1, 3.05, 4.02, 0.26, 'regina', 0.5],
    ['S', 0.08, 2.2, 3.02, 4.02, 0.36, 'regina', 0.5], ['S', 2.3, 6.55, 2.94, 3.98, 0.34, 'words', 0.25], ['S', 6.7, 8.5, 3.05, 3.98, 0.36, 'regina', 0.5],
    ['N', 1.93, 3.87, 4.63, 5.42, 0.02, 'regina', 0.5], ['N', 0.15, 4, 6.2, 9.8, 0.05, 'care'],
    ['S', 0.6, 3.05, 4.3, 5.3, 0.1, 'card'], ['S', 0.55, 1.65, 0.5, 2.85, 0.1, 'branches'],
    ['W', 10.38, 10.92, 2.65, 3.2, 0.03, 'plate'],
  ],
  pictures: { glass: [150, 130, glass(2)], slit: [70, 140, glass(1)], scrawl: [72, 198, scrawl], regina: [330, 108, regina], words: [640, 116, words], care: [400, 374, care], card: [290, 118, card], branches: [132, 282, branches], plate: plate(80, 80, '#24518c', [['ΟΔΟΣ', 0.2, 'plain', 14, '#e8eef5'], ['ΠΑΤΗΣΙΩΝ', 0.45, 'plain', 16, '#e8eef5'], ['PATISION', 0.68, 'plain', 14, '#e8eef5']]) },
  street: [['mulberry', 'W', 3.05, 2.4, 0.85], ['mulberry', 'W', 8.45, 2.4, 0.45], ['basket', 'W', 4, 2.5], ['bollard', 'W', 6.3, 2.7], ['bollard', 'W', 9.6, 2.7], ['bollard', 'W', 11.8, 2.7]],
  glows: [['B', 2.2, 1.3, 3.2, 3, 2, 1.1], ['B', -2.6, 1.3, 3.6, 3, 2, 1.1], ['B', -7.8, 1.3, 3.6, 3, 2, 1.1], ['S', 5, 1.2, 4, 2.4, 2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_11': { 30898: regent } };
