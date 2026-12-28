// Σόλωνος, the mirror-glass showroom NIKOTIAN (h4). Measured on Mapillary 1002051810434792 and 948179545862973 (April 2022), 4591268130996070 and 360367345866124 (November 2021).
// In the street it is some 14 m wide and also covers the lot of 31571; here it has the 8.7 m of its own lot, so there are five columns of glass of the true width instead of nine.
import { ground, says } from './draw.js';

const AT = [-99, -963];
const METAL = 0x8d92a1, STONE = 0xc4ae90, PALE = 0xa9aaa9;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

// Painted and not a pane: panes stand upright, and this glass leans back over three metres of depth.
function mirror(g, w, h) {
  const f = g.createLinearGradient(0, 0, w * 0.25, h); f.addColorStop(0, '#5a86bf'), f.addColorStop(0.45, '#6680ab'), f.addColorStop(1, '#74829f'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const r = dice(31), a = w / 5, b = h / 7;
  for (let i = 0; i < 5; i++) for (let k = 0; k < 7; k++) (g.fillStyle = r() > 0.5 ? `rgba(225,238,255,${0.09 * r()})` : `rgba(30,45,80,${0.12 * r()})`), g.fillRect(i * a, k * b, a, b);
  (g.fillStyle = 'rgba(214,204,184,.75)'); for (const [x, y, l] of [[0.02, 0.966, 0.3], [0.1, 0.95, 0.16], [0.62, 0.97, 0.3]]) g.fillRect(w * x, h * y, w * l, h * (1 - y));
  (g.fillStyle = '#5d6780'); for (let k = 1; k < 7; k++) g.fillRect(0, k * b - 1, w, 2);
  (g.fillStyle = '#b4bac4'); for (let i = 0; i <= 5; i++) g.fillRect(i * a - 2, 0, 4, h);
}
function band(g, w, h) {
  ground(g, w, h, '#b9b3a2'); const r = dice(7);
  for (let k = 0; k < 22; k++) (g.fillStyle = ['#59707a', '#d9d2c0', '#7e8c86', '#3f4c55'][k % 4]), g.fillRect(w * r(), h * (0.1 + 0.4 * r()), 8 + 16 * r(), h * 0.45);
  (g.fillStyle = '#4b7288'), g.fillRect(0, 0, w, h * 0.12), (g.fillStyle = '#6c7078'), g.fillRect(0, h * 0.92, w, h * 0.08);
  for (let i = 0; i <= 5; i++) g.fillRect((w * i) / 5 - 2, 0, 4, h);
}
function sheets(g, w, h) {
  ground(g, w, h, '#8d92a1'); (g.fillStyle = '#5f6474'); for (let k = 1; k < 7; k++) g.fillRect(0, (h * k) / 7, w, 2);
}
function blade(g, w, h) {
  ground(g, w, h, '#70737d');
  [...'NIKOTIAN'].forEach((c, k) => says(g, c, w * 0.78, h * (0.06 + 0.068 * k), w * 0.34, 'plain', h * 0.07, '#e6e8ec', 700));
  says(g, 'ΠΙΑΝΑ', w * 0.72, h * 0.94, w * 0.52, 'plain', h * 0.052, '#e6e8ec', 700);
}
function gate(g, w, h) {
  ground(g, w, h, '#1d1c1d'); const r = dice(12);
  for (let k = 0; k < 16; k++) (g.fillStyle = ['#3a3532', '#4a3a2e', '#2b3134'][k % 3]), g.fillRect(w * r(), h * (0.3 + 0.45 * r()), 20 + 40 * r(), h * 0.16);
  (g.fillStyle = 'rgba(214,220,220,.5)'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.44 + 0.05 * k), h * 0.3, w * 0.035, h * 0.08);
  (g.strokeStyle = 'rgba(150,145,138,.35)'), (g.lineWidth = 1), g.beginPath();
  for (let x = -h; x < w; x += 8) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h);
  g.stroke(), (g.fillStyle = '#77736d'); for (const x of [0, 0.27, 0.55, 0.83, 0.985]) g.fillRect(w * x, 0, w * 0.015, h);
  g.fillRect(0, h * 0.97, w, h * 0.03);
}
function plaque(g, w, h) {
  ground(g, w, h, '#b9a487'), (g.strokeStyle = '#94826a'), (g.lineWidth = 3), g.strokeRect(2, 2, w - 4, h - 4), says(g, 'NIKOTIAN', w / 2, h * 0.36, w * 0.75, 'plain', h * 0.2, '#6d6255', 400);
  (g.fillStyle = '#85786a'); for (const [y, l] of [[0.58, 0.3], [0.68, 0.5], [0.78, 0.4]]) g.fillRect(w * (0.5 - l / 2), h * y, w * l, 3);
}
const slabs = (g, w, h) => { ground(g, w, h, '#c4ae90'); (g.fillStyle = '#a8937a'); for (let k = 1; k < 7; k++) g.fillRect(0, (h * k) / 7, w, 1.5); };

const nikotian = {
  name: 'solonos-h4 nikotian', at: AT, seed: 31570, levels: 6, gf: 5.7, fh: 3.25, back: 0, first: 1, paint: METAL, slab: [0.1, METAL],
  // The front stands 2.5 m behind the building line: the glass leans and the porch lies in that depth.
  ring: [[-4.31, -2.5, 1], [0.15, 4.94, 0], [-12.6, 13.9, 2], [-17.4, 7.9, 2], [-15, 5.5, 0]],
  frames: {
    F: { wall: 0 }, L: { wall: 0, from: [0.62, 2.45], to: [1.7, 0.02] }, R: { wall: 0, from: [6.97, 0.02], to: [8.05, 2.45] },
    FL: { wall: 0, from: [0.6, 2.6], to: [0.6, 0] }, FR: { wall: 0, from: [8.07, 0], to: [8.07, 2.6] }, B: { wall: 0, from: [5.4, 1.1], to: [5.4, 3.6] },
  },
  storeys: { 0: [[8.67, 'blind']] },
  plain: [['F', 0, null, -0.8, 5.7, 0, STONE], ['L', 0, null, -0.8, 5.7, 0, STONE], ['R', 0, null, -0.8, 5.7, 0, STONE]],
  boxes: [
    ['F', 0, 0.6, -0.8, 5.5, 0, 2.55, STONE], ['F', 8.07, 8.67, -0.8, 5.5, 0, 2.55, STONE],
    ['F', 0, 0.6, 5.5, 24, 0, 2.62, METAL], ['F', 8.07, 8.67, 5.5, 24, 0, 2.62, METAL],
    ['F', 0.6, 8.07, 21.9, 22.05, 0, 0.16, PALE],
    ['F', 5.4, 5.83, 4.3, 12, 1.1, 3.6, 0x7d808a], ['F', 6.37, 6.8, 4.3, 12, 1.1, 3.6, 0x7d808a], ['F', 5.83, 6.37, 4.5, 11.8, 1.1, 3.42, 0xb3afa5],
  ],
  floors: [['F', [[0.6, 0], [8.07, 0], [8.07, 2.5], [0.6, 2.5]], 5.7, false, 0x8f8c88], ['F', [[0.6, 0], [8.07, 0], [8.07, 2.5], [0.6, 2.5]], 0.04, true, 0x9a8c7c]],
  boards: [
    ['F', 0.6, 8.07, 6.65, 21.95, 2.5, 'mirror', 0, 2.36], ['F', 0.6, 8.07, 5.7, 6.65, 2.5, 'band'],
    ['FL', 0, 2.6, 5.7, 24, 0.02, 'sheets'], ['FR', 0, 2.6, 5.7, 24, 0.02, 'sheets'], ['F', 0, 0.6, 5.5, 24, 2.64, 'sheets'], ['F', 8.07, 8.67, 5.5, 24, 2.64, 'sheets'],
    ['B', 0, 2.5, 4.3, 12, 0.02, 'blade'], ['F', 1.7, 6.97, 0.05, 4.4, 0.05, 'gate'],
    ['L', 0, 2.66, 0, 5.68, 0.02, 'slabs'], ['R', 0, 2.66, 0, 5.68, 0.02, 'slabs'], ['L', 0.7, 2.1, 1.9, 3, 0.05, 'plaque'], ['R', 0.56, 1.96, 1.9, 3, 0.05, 'plaque'],
  ],
  pictures: { mirror: [330, 684, mirror], band: [380, 48, band], sheets: [64, 460, sheets], blade: [180, 554, blade], gate: [480, 396, gate], plaque: [168, 132, plaque], slabs: [64, 280, slabs] },
  street: [['bollard', 'F', 2.6, 3.95], ['bollard', 'F', 5.4, 3.95]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_23': { 31570: nikotian } };
