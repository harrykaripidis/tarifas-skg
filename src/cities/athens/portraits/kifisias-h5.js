// The Άνεσις theatre on Κηφισίας, one house of the avenue. Measured on Mapillary 520553856080272 (January 2022) and 152466320513377 (November 2021), with 508471364135561, 3000910436829284 and 3172822539595886 for the whole.
// The straightened sheet shows the front 1.15 times too large, since the real wall is nearer to the camera than the map has it: the numbers here are taken back by that.
// The steps lie inside the line of the house, under the canopy, because the pavement of the game is narrower than the real one.
import { BIG, OFFICE, WINDOW, ground, says } from './draw.js';

const AT = [2403, -1287], L = 14.13, DEEP = -3.4, FLOOR = 1.3;
const WALL = 0xdcd4c8, TAN = 0x96704a, DARK = 0x2c2a2b, STONE = 0x978674;
const strokes = (g, x, y, w, n, step, col) => { g.fillStyle = col; for (let k = 0; k < n; k++) g.fillRect(x + w * 0.08 * (k % 3), y + step * k, w * (1 - 0.16 * (k % 3)), step * 0.35); };

const name = (g, w, h) => { ground(g, w, h, '#dcd4c8'); says(g, 'Άνεσις', w / 2 + 4, h * 0.55 + 4, w * 0.96, 'slab', h * 0.82, '#6d1a2c', 800), says(g, 'Άνεσις', w / 2, h * 0.55, w * 0.96, 'slab', h * 0.82, '#a92540', 800); };
const swirl = (g, x, y, r, col) => { (g.strokeStyle = col), (g.lineWidth = r * 0.17); for (let k = 0; k < 12; k++) { const a = (k * Math.PI) / 6; g.beginPath(), g.moveTo(x + r * 0.35 * Math.cos(a), y + r * 0.35 * Math.sin(a)), g.quadraticCurveTo(x + r * 0.8 * Math.cos(a), y + r * 0.8 * Math.sin(a), x + r * Math.cos(a + 0.6), y + r * Math.sin(a + 0.6)), g.stroke(); } };
const play = (g, w, h) => { ground(g, w, h, '#2c2a2b'); says(g, 'play', w * 0.33, h * 0.42, w * 0.6, 'plain', h * 0.72, '#d9b45a', 700), says(g, 'οπαπ', w * 0.4, h * 0.87, w * 0.3, 'plain', h * 0.2, '#d9b45a', 700), swirl(g, w * 0.81, h * 0.46, h * 0.42, '#d9b45a'); };
const hall = (g, w, h) => {
  const m = w / 5.85; ground(g, w, h, '#1a1b1d'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#5a5c58'), f.addColorStop(0.45, '#34322e'), f.addColorStop(1, '#1d1a1a'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (const [x, y] of [[0.4, 0.3], [1.7, 0.24], [2.1, 0.36], [4.1, 0.28], [4.9, 0.22], [5.4, 0.34]]) (g.fillStyle = '#e8c878'), g.fillRect(x * m, h * y, m * 0.22, 4);
  for (const x of [1.35, 4.05]) (g.fillStyle = '#6b1d2c'), g.fillRect(x * m, h * 0.86, m * 1.1, h * 0.08);
  (g.fillStyle = '#b8923f'), g.fillRect(2.72 * m, h * 0.42, m * 0.5, h * 0.3), (g.fillStyle = '#7c2430'), g.fillRect(2.8 * m, h * 0.47, m * 0.34, h * 0.16);
  (g.fillStyle = 'rgba(205,215,215,.13)'), g.beginPath(), g.moveTo(4 * m, h), g.lineTo(4.7 * m, 0), g.lineTo(5.3 * m, 0), g.lineTo(4.6 * m, h), g.fill();
  (g.fillStyle = '#111214'); for (const x of [0, 1.15, 2.5, 3.5, 4.65, 5.8]) g.fillRect(x * m - 4, 0, 8, h); g.fillRect(0, 0, w, 7), g.fillRect(0, h - 8, w, 8);
  (g.strokeStyle = '#77797a'), (g.lineWidth = 4), g.strokeRect(2.58 * m, h * 0.09, m * 0.84, h * 0.89), (g.fillStyle = '#c9cbca'), g.fillRect(3.25 * m, h * 0.48, 5, h * 0.2);
};
const theatre = (g, w, h) => { ground(g, w, h, '#7d1730'); says(g, 'ΘΕΑΤΡΟ', w * 0.13, h * 0.17, w * 0.2, 'plain', h * 0.13, '#e9d9d4'), says(g, 'Άνεσις', w * 0.31, h * 0.58, w * 0.52, 'slab', h * 0.5, '#f2e9e4'), says(g, '&', w * 0.64, h * 0.6, w * 0.08, 'slab', h * 0.28, '#f2e9e4'), says(g, 'Άνεσις', w * 0.82, h * 0.52, w * 0.28, 'slab', h * 0.28, '#f2e9e4'), says(g, 'ΜΙΚΡΟ', w * 0.82, h * 0.76, w * 0.2, 'plain', h * 0.12, '#f2e9e4'); };
const small = (g, w, h) => { ground(g, w, h, '#e4e6e4'); says(g, 'Άνεσις', w / 2, h * 0.45, w * 0.86, 'slab', h * 0.42, '#54606a'); strokes(g, w * 0.2, h * 0.78, w * 0.6, 1, h * 0.2, '#8a9298'); };

// The banners show actors: here there are only their colours, and the titles that can be read.
const blur = (g, w, h, spots) => { for (const [x, y, r, col] of spots) { const f = g.createRadialGradient(w * x, h * y, 0, w * x, h * y, w * r * 1.35); f.addColorStop(0, col), f.addColorStop(0.55, `${col}b0`), f.addColorStop(1, `${col}00`), (g.fillStyle = f), g.fillRect(0, 0, w, h); } };
const jurors = (g, w, h) => { ground(g, w, h, '#25263c'); blur(g, w, h, [[0.25, 0.18, 0.3, '#77788c'], [0.72, 0.2, 0.3, '#66687e'], [0.3, 0.46, 0.32, '#6d6f84'], [0.72, 0.5, 0.3, '#7b7c8e'], [0.45, 0.72, 0.34, '#696b80']]); strokes(g, w * 0.1, h * 0.03, w * 0.8, 1, h * 0.03, '#b9bac8'), says(g, 'ΟΙ 12', w * 0.36, h * 0.86, w * 0.6, 'plain', h * 0.08, '#f0eff2', 800), says(g, 'ΕΝΟΡΚΟΙ', w * 0.5, h * 0.93, w * 0.86, 'plain', h * 0.065, '#f0eff2', 800); };
const love = (g, w, h) => { ground(g, w, h, '#2b2950'); blur(g, w, h, [[0.35, 0.36, 0.5, '#a9a8c2'], [0.7, 0.26, 0.42, '#8f8eb0'], [0.5, 0.6, 0.4, '#5d5b86']]); (g.strokeStyle = '#c4425e'), (g.lineWidth = 4); for (const y of [0.76, 0.83]) { g.beginPath(), g.moveTo(w * 0.16, h * y); for (let k = 1; k < 12; k++) g.lineTo(w * (0.16 + 0.06 * k), h * (y + (k % 2 ? -0.018 : 0.012))); g.stroke(); } strokes(g, w * 0.3, h * 0.93, w * 0.4, 1, h * 0.03, '#c9c8d8'); };
const doll = (g, w, h) => { ground(g, w, h, '#29234a'); says(g, 'ΤΟ', w * 0.5, h * 0.09, w * 0.3, 'plain', h * 0.06, '#d8487c', 800), says(g, 'ΚΟΥΚΛΟΣΠΙΤΟ', w * 0.5, h * 0.17, w * 0.9, 'plain', h * 0.085, '#d8487c', 800), strokes(g, w * 0.28, h * 0.24, w * 0.44, 2, h * 0.04, '#d8487c'); blur(g, w, h, [[0.32, 0.5, 0.2, '#c98a9e'], [0.68, 0.48, 0.2, '#8d6a92'], [0.32, 0.66, 0.2, '#e08aa6'], [0.7, 0.67, 0.2, '#e08aa6']]); strokes(g, w * 0.1, h * 0.83, w * 0.6, 4, h * 0.03, '#b9b3cc'); };
const divorce = (wide) => (g, w, h) => {
  ground(g, w, h, '#eceae4'); const t = wide ? [w * 0.28, w * 0.5, h * 0.17] : [w * 0.5, w * 0.86, h * 0.07];
  const pic = wide ? [w * 0.8, h * 0.55, h * 0.42] : [w * 0.55, h * 0.26, w * 0.32];
  (g.fillStyle = '#5fae9a'), g.beginPath(), g.ellipse(pic[0], pic[1], pic[2] * 1.15, pic[2] * 0.8, 0, 0, 7), g.fill(), (g.fillStyle = '#c9794a'), g.beginPath(), g.arc(pic[0], pic[1] - pic[2] * 0.45, pic[2] * 0.45, 0, 7), g.fill();
  const y = wide ? 0.4 : 0.53; says(g, 'ΤΟ ΥΠΕΡΟΧΟ', t[0], h * y, t[1], 'plain', t[2], '#c23a35', 800), says(g, 'ΜΟΥ ΔΙΑΖΥΓΙΟ', t[0], h * y + t[2] * 1.15, t[1], 'plain', t[2], '#c23a35', 800);
  if (wide) says(g, 'Άνεσις', t[0], h * 0.16, w * 0.3, 'slab', h * 0.15, '#6b7378'), (g.fillStyle = '#b9b6ae'), g.fillRect(w * 0.565, 0, 3, h); else says(g, 'Άνεσις', w * 0.5, h * 0.06, w * 0.6, 'slab', h * 0.05, '#6b7378'), strokes(g, w * 0.2, h * 0.75, w * 0.6, 5, h * 0.035, '#77777a');
};
const curtain = (g, w, h) => { ground(g, w, h, '#1f4a48'); blur(g, w, h, [[0.55, 0.45, 0.4, '#3f8a72']]); for (let k = 0; k < 9; k++) (g.fillStyle = k % 2 ? '#8d1f2b' : '#a92c37'), g.beginPath(), g.moveTo(w * 0.035 * k, 0), g.lineTo(w * 0.035 * (k + 1), 0), g.lineTo(w * 0.026 * (k + 1), h), g.lineTo(w * 0.026 * k, h), g.fill(); says(g, 'play', w * 0.16, h * 0.12, w * 0.2, 'plain', h * 0.1, '#f2e9e4'); says(g, '€', w * 0.68, h * 0.6, w * 0.3, 'plain', h * 0.36, '#e2c24e', 800), strokes(g, w * 0.4, h * 0.3, w * 0.42, 3, h * 0.07, '#e2c24e'); };

const fins = (a, z, n) => Array.from({ length: n }, (_, k) => { const u = a + ((z - a - 0.12) * k) / (n - 1); return ['F', u, u + 0.12, 8.6, 14.2, 0, 0.2, WALL]; });
const anesis = {
  name: 'kifisias-h5 anesis', at: AT, seed: 13640, levels: 4, gf: 6.3, fh: 2.97, back: 0, first: 9, paint: WALL, slab: [0.2, 0xcfc7ba],
  ring: [[5.2, -6.5, 0], [22.5, 8.3, 2], [32.2, 14.9, 0], [38.1, 19.3, 2], [30, 29.9, 2], [-4.1, 4.1, 1]],
  frames: { F: { wall: 5 }, A: { wall: 5, from: [0, DEEP], to: [L, DEEP] }, left: { wall: 5, from: [0, 0], to: [0, DEEP] }, right: { wall: 5, from: [L, DEEP], to: [L, 0] } },
  storeys: { 1: [[11.71, 'blind']], 3: [[13.33, 'blind']], 4: [[42.7, 'blind']], 5: [[L, 'blind']] },
  worn: { F: 0.35 },
  plain: [['A', 0, 2.5, -0.8, 6.3, 0, TAN], ['A', 2.5, 9.95, -0.8, 6.3, 0, DARK], ['A', 9.95, null, -0.8, 6.3, 0, TAN], ['left', 0, null, -0.8, 6.3, 0, TAN], ['right', 0, null, -0.8, 6.3, 0, TAN]],
  panes: [
    ['A', 11.5, 13.7, FLOOR, 3.8, 0.05, BIG, OFFICE, 2],
    ['F', 0.15, 1.8, 6.55, 8.05, 0.04, BIG, OFFICE, 1, 1], ['F', 2.3, 10.6, 6.55, 8.05, 0.24, BIG, OFFICE, 5, 1], ['F', 11.15, 13.95, 6.55, 8.05, 0.04, BIG, OFFICE, 2, 1], ['F', 3.1, 10.5, 9.3, 12.2, 0.24, WINDOW, 0, 4, 2],
  ],
  boxes: [
    ...[0, 1, 2, 3, 4, 5, 6].map((k) => ['F', 0, L, -0.8, FLOOR - 0.186 * k, DEEP, -1.9 + 0.28 * k, k % 2 ? 0x8c7b69 : STONE]),
    ['F', 0, L, 5.5, 6.15, DEEP, 1, 0xc4bcaf],
    ['F', 1.95, 10.9, 6.3, 18.6, -5, 0.2, WALL], ['F', 1.8, 11.05, 18.6, 18.8, -5.1, 0.4, 0xb9b0a4],
    ['F', 0.05, 1.9, 8.55, 14.25, 0, 0.03, 0x8f897f], ['F', 11, 14.05, 8.55, 14.25, 0, 0.03, 0x8f897f], ...fins(0.08, 1.88, 7), ...fins(11.02, 14.03, 11),
    ['F', 0, 1.95, 15.15, 15.4, -0.3, 0.12, 0xcfc7ba], ['F', 10.9, L, 15.15, 15.4, -0.3, 0.12, 0xcfc7ba],
    ['A', 2.5, 3.9, 2.35, 2.5, 0, 0.06, 0x8b8783], ['A', 2.5, 3.9, 3.2, 3.35, 0, 0.06, 0x8b8783], ['A', 2.6, 3.9, FLOOR, 1.75, 0.15, 0.6, 0x3b3836],
  ],
  hedges: [['A', 2.65, 3.85, 1.75, 0.5]],
  rails: [['F', 0, L, 6.15, 0.75, 0.94, 'glass', 0xc3d2cf], ['F', 3.5, 8.5, -0.1, 0.95, 1.95, 'bars', 0x3d3a36]],
  boards: [
    ['F', 3.75, 9.1, 14.7, 16.3, 0.23, 'kifisias-h5 name'], ['F', 2.75, 5.3, 8.65, 14.2, 0.36, 'kifisias-h5 jurors'], ['F', 5.5, 8.05, 8.65, 14.2, 0.36, 'kifisias-h5 love'], ['F', 8.25, 10.8, 8.65, 14.2, 0.36, 'kifisias-h5 doll'],
    ['F', 6.3, 10.55, 6.75, 8, 0.32, 'kifisias-h5 long'], ['F', 0.05, 1.35, 6.2, 7.1, 1.04, 'kifisias-h5 small'], ['F', 12.8, 14.1, 6.2, 7.1, 1.04, 'kifisias-h5 small'],
    ['A', 3.95, 9.8, FLOOR, 3.8, 0.05, 'kifisias-h5 hall', 0.35], ['A', 5.6, 8.6, 4, 5.1, 0.08, 'kifisias-h5 play', 0.6], ['A', 11.3, 14, 3.95, 5, 0.1, 'kifisias-h5 theatre', 0.4], ['A', 0.15, 2.45, 1.4, 3.8, 0.06, 'kifisias-h5 curtain', 0.15], ['A', 10.15, 11.25, 1.5, 3.8, 0.08, 'kifisias-h5 divorce', 0.15],
  ],
  pictures: {
    'kifisias-h5 name': [480, 144, name], 'kifisias-h5 jurors': [180, 392, jurors], 'kifisias-h5 love': [180, 392, love], 'kifisias-h5 doll': [180, 392, doll], 'kifisias-h5 long': [424, 125, divorce(true)], 'kifisias-h5 small': [130, 90, small],
    'kifisias-h5 hall': [600, 256, hall], 'kifisias-h5 play': [330, 121, play], 'kifisias-h5 theatre': [324, 126, theatre], 'kifisias-h5 curtain': [230, 240, curtain], 'kifisias-h5 divorce': [121, 253, divorce(false)],
  },
  glows: [['A', 7, 1.2, 3.2, 2.8, 2.1, 1.2], ['A', 12.6, 1.2, 2.8, 3, 2.3, 1.3]],
  street: [['mulberry', 'F', 2, 1.7, 0.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '27_21': { 13640: anesis } };
