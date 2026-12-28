// The low tavern on Ούλωφ Πάλμε. Measured on Mapillary 1020728106345451 (July 2024, by night and blurred) and 472731314332689 (November 2021, from the side).
// Both cameras are some metres off their noted place, so widths were taken as shares of the front and heights from the door.
import { BIG, CAFE, SHOP, ground } from './draw.js';

const AT = [2405, -269];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** The name cannot be read on either photograph: only its colours and places are kept, as strokes. */
function sign(g, w, h) {
  ground(g, w, h, '#3a1a15'); const r = dice(11), m = w / 8.44;
  for (let y = 0; y < h; y += 9) for (let x = (y % 2) * 8; x < w; x += 17) (g.fillStyle = ['#5e3226', '#512a20', '#6b3b2b'][Math.floor(r() * 3)]), g.fillRect(x, y, 15, 7);
  (g.fillStyle = '#2a1513'), g.fillRect(2.2 * m, h * 0.08, 3.6 * m, h * 0.84);
  const strokes = (a, z, tall, col) => { (g.strokeStyle = col), (g.lineWidth = 4), (g.lineCap = 'round'); for (let x = a * m; x < z * m - 8; x += 11 + 5 * r()) { const y = h / 2 + (r() - 0.5) * 4, t = tall * (0.35 + 0.15 * r()); g.beginPath(), g.moveTo(x, y - t), g.quadraticCurveTo(x + 9 * r(), y + (r() - 0.5) * t, x + 5 * (r() - 0.3), y + t), g.stroke(); } };
  strokes(2.4, 3.8, h * 0.56, '#efe9de'), strokes(3.86, 4.35, h * 0.32, '#efe9de'), strokes(4.42, 5.7, h * 0.56, '#d3372c');
}
function tiles(g, w, h) {
  ground(g, w, h, '#7c3f2b'); const r = dice(5);
  for (let x = 0; x < w; x += 14) { const f = g.createLinearGradient(x, 0, x + 14, 0); f.addColorStop(0, '#5a2a1e'), f.addColorStop(0.5, r() > 0.5 ? '#8a4c37' : '#7c412e'), f.addColorStop(1, '#5a2a1e'), (g.fillStyle = f), g.fillRect(x, 0, 13, h); }
  (g.fillStyle = 'rgba(40,16,10,.45)'); for (let y = h / 3; y < h; y += h / 3) g.fillRect(0, y, w, 3);
}
function planks(g, w, h) {
  ground(g, w, h, '#4b3024'); const r = dice(8);
  for (let y = 0; y < h; y += 15) (g.fillStyle = ['#543629', '#452b20', '#5c3c2c'][Math.floor(r() * 3)]), g.fillRect(0, y, w, 13), (g.fillStyle = '#2a1912'), g.fillRect(0, y + 13, w, 2);
}
function menu(g, w, h) { ground(g, w, h, '#e6e0d2'); g.fillStyle = '#8a8174'; for (let y = 12; y < h - 8; y += 9) g.fillRect(w * 0.15, y, w * (y % 2 ? 0.7 : 0.5), 3); }

const WOOD = 0x4b3024, FRAME = 0x33201a, GREY = 0x8b857b, TABLE = 0x6b4a34;
const table = (u, o) => [['S', u, u + 1.1, 0.7, 0.76, o, o + 0.7, TABLE], ['S', u + 0.08, u + 0.16, 0, 0.7, o + 0.3, o + 0.4, FRAME], ['S', u + 0.94, u + 1.02, 0, 0.7, o + 0.3, o + 0.4, FRAME]];
const tavern = {
  name: 'olof-palme-h1 tavern', at: AT, seed: 1100, levels: 1, gf: 3.9, fh: 3, back: 0, first: 1, sun: false, paint: 0x6e3528, slab: [0.12, 0x8a5a48],
  ring: [[2, -3.5, 1], [-1.8, 4, 0], [-9.8, 0.1, 2], [-6, -7.5, 0]],
  frames: { S: { wall: 0 } },
  storeys: { 0: [[8.44, 'blind']] },
  plain: [['S', 0, null, -0.8, 3.9, 0, WOOD]],
  panes: [['S', 0.6, 2.9, 0.5, 2.35, 0.04, BIG, CAFE], ['S', 3.4, 4.75, 0, 2.3, 0.04, SHOP, CAFE], ['S', 5.25, 7.9, 0.5, 2.35, 0.04, BIG, CAFE]],
  boxes: [
    ...[[0.52, 0.62], [2.86, 2.96], [5.18, 5.28], [6.5, 6.6], [7.86, 7.96]].map(([a, z]) => ['S', a, z, 0.4, 2.42, 0, 0.1, FRAME]),
    ...[[0.62, 2.86], [5.28, 7.86]].flatMap(([a, z]) => [['S', a, z, 0.4, 0.5, 0, 0.14, FRAME], ['S', a, z, 1.86, 1.93, 0, 0.09, FRAME], ['S', a, z, 2.33, 2.42, 0, 0.1, FRAME]]),
    ['S', 3.32, 3.42, 0, 2.38, 0, 0.1, FRAME], ['S', 4.72, 4.82, 0, 2.38, 0, 0.1, FRAME], ['S', 4.04, 4.1, 0, 2.3, 0, 0.09, FRAME],
    ['S', 0, 8.44, 3.62, 3.72, 0, 0.62, 0xcfc8ba],
    ['S', 7.3, 8.15, 4.1, 4.7, -0.9, -0.55, 0xd3d1ca],
    ...table(0.7, 2), ...table(5.6, 2), ...table(7, 2),
  ],
  cloths: [['S', 0.05, 3.3, 2.92, 1.5, 0.55, GREY, 0.22], ['S', 3.42, 8.4, 2.92, 1.5, 0.55, GREY, 0.22]],
  boards: [
    ['S', 0, 8.44, 2.96, 3.6, 0.08, 'sign', 0.35], ['S', 0, 8.44, 3.72, 4.12, 0.64, 'tiles', 0, 0.6],
    ['S', 0.02, 0.5, 0, 2.6, 0.03, 'planks'], ['S', 2.98, 3.3, 0, 2.6, 0.03, 'planks'], ['S', 4.84, 5.16, 0, 2.6, 0.03, 'planks'], ['S', 7.98, 8.42, 0, 2.6, 0.03, 'planks'],
    ['S', 3.02, 3.27, 1.45, 1.75, 0.06, 'menu'],
  ],
  pictures: { sign: [700, 53, sign], tiles: [700, 56, tiles], planks: [40, 208, planks], menu: [40, 48, menu] },
  glows: [['S', 1.8, 1.2, 2.6, 2.4, 1.9, 1.1], ['S', 4.1, 1.2, 2.4, 2.4, 1.9, 1.1], ['S', 6.6, 1.2, 2.8, 2.6, 1.9, 1.1]],
  // The young plane is seen left of the front on both photographs, not before the window where the map's stood.
  street: [['clear', 'S', 2.9, 4.2, 1.5, 'tree'], ['plane', 'S', 0.3, 4.2, 0.7]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '27_25': { 1100: tavern } };
