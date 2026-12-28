// Παναγή Τσαλδάρη: the neoclassical house beside the plot of the Kerameikos. Measured on Mapillary 5185690351497728, 412175593674253 and 5082472398498295 (April 2022) and on 240924985187488 (January 2023), which has the newer colours.
// The wall stands some 0.8 m nearer to the street than on the map, so what the two cameras give for widths and heights was scaled back to a front of 12 m.
import { ground } from './draw.js';

const AT = [-1479, -445];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const PEACH = 0xe4c5a3, YELLOW = 0xe3c88a, STONE = 0xa8937c, MARBLE = 0xcdc5b7, TRIM = 0xe9d3b6, IRON = 0x34322f;
const GREEN = '#7d9287', DEEP = '#4b5c53';

const leaf = (g, x, y, w, h) => {
  (g.fillStyle = GREEN), g.fillRect(x, y, w, h), (g.fillStyle = '#4b5348'), g.fillRect(x + w * 0.22, y + h * 0.05, w * 0.56, h * 0.66);
  (g.fillStyle = '#87948a'); for (let k = y + h * 0.06; k < y + h * 0.7; k += 6) g.fillRect(x + w * 0.24, k, w * 0.52, 2);
  (g.strokeStyle = DEEP), (g.lineWidth = 2), g.strokeRect(x + 1, y + 1, w - 2, h - 2), g.strokeRect(x + w * 0.22, y + h * 0.76, w * 0.56, h * 0.18);
};
const shutters = (g, w, h) => { ground(g, w, h, DEEP); for (let k = 0; k < 4; k++) leaf(g, 4 + ((w - 8) * k) / 4, 5, (w - 8) / 4 - 1, h - 8); };
function door(g, w, h) {
  ground(g, w, h, '#3b4640'); const Y = (m) => h - (m / 4.1) * h;
  (g.fillStyle = '#59615a'), g.fillRect(5, Y(4.02), w - 10, h * 0.2), (g.fillStyle = '#7b857d');
  for (const x of [0.33, 0.66]) g.fillRect(w * x - 2, Y(4.02), 4, h * 0.2); g.fillRect(5, Y(3.6), w - 10, 3);
  (g.fillStyle = '#c9bfae'), g.fillRect(0, Y(3.17), w, h * 0.05), (g.fillStyle = '#4c4a40'), g.fillRect(5, Y(2.95), w - 10, h * 0.09);
  for (const x of [5, w / 2 + 1]) {
    const a = w / 2 - 6; (g.fillStyle = GREEN), g.fillRect(x, Y(2.58), a, h * 0.63);
    (g.fillStyle = '#343a36'), g.fillRect(x + a * 0.2, Y(2.4), a * 0.6, h * 0.29);
    (g.strokeStyle = DEEP), (g.lineWidth = 3), g.strokeRect(x + 1, Y(2.58), a - 2, h * 0.63), g.strokeRect(x + a * 0.2, Y(1.02), a * 0.6, h * 0.06), g.strokeRect(x + a * 0.2, Y(0.68), a * 0.6, h * 0.13);
  }
  (g.fillStyle = '#d9d8cf'), g.fillRect(w * 0.27, Y(0.98), w * 0.13, h * 0.03);
}
/** The foot of the wall with its barred cellar window at metre `at`, and what has been sprayed on it. */
const foot = (wide, at, seed) => (g, w, h) => {
  const m = w / wide, r = dice(seed); ground(g, w, h, '#a8937c');
  for (let k = 0; k < 26; k++) (g.fillStyle = ['rgba(120,92,72,.22)', 'rgba(222,205,184,.25)'][k % 2]), g.fillRect(w * r(), h * r(), 20 + 60 * r(), 6 + 16 * r());
  (g.fillStyle = 'rgba(95,72,58,.6)'), g.fillRect(0, h * 0.58, w, 2); for (let x = m * 0.8; x < w; x += m * 1.25) g.fillRect(x, h * 0.18, 2, h * 0.4), g.fillRect(x + m * 0.5, h * 0.58, 2, h * 0.42);
  (g.fillStyle = '#d3cabb'), g.fillRect(0, 0, w, h * 0.17), (g.fillStyle = '#25231f');
  for (let x = 0; x < w; x += 24) if (r() > 0.4) g.beginPath(), g.ellipse(x, h * 0.08, 8 + 14 * r(), h * 0.06, r(), 0, 7), g.fill();
  const x = (at - 0.62) * m, b = 1.24 * m; (g.fillStyle = '#d0c6b5'), g.fillRect(x - 5, h * 0.84, b + 10, h * 0.16), (g.fillStyle = '#23261f'), g.fillRect(x, h * 0.2, b, h * 0.64), (g.fillStyle = '#586358');
  for (let k = 0; k <= 9; k++) g.fillRect(x + (b * k) / 9 - 2, h * 0.2, 4, h * 0.64); g.fillRect(x, h * 0.36, b, 3), g.fillRect(x, h * 0.68, b, 3);
  scrawl(g, r, w * 0.03, h * 0.45, 7, h * 0.2), scrawl(g, r, w * 0.72, h * 0.42, 8, h * 0.18);
};
const scrawl = (g, r, x, y, n, s) => {
  (g.strokeStyle = '#1f1d1b'), (g.lineWidth = Math.max(2, s * 0.14)), (g.lineJoin = 'round');
  for (let k = 0; k < n; k++) { const a = x + k * s * 0.72; g.beginPath(), g.moveTo(a, y + s * r()), g.quadraticCurveTo(a + s * r(), y - s * 0.6, a + s * 0.5, y + s * r()), g.lineTo(a + s * (r() - 0.1), y + s * 0.6), g.stroke(); }
};
/** Sprayed on the paint itself, so its ground is that of the wall. */
const tags = (seed) => (g, w, h) => { ground(g, w, h, '#e3c88a'), scrawl(g, dice(seed), w * 0.06, h * 0.4, 7, h * 0.5); };
const teeth = (g, w, h) => { ground(g, w, h, '#e9d3b6'), (g.fillStyle = '#8d7259'); for (let x = 6; x < w; x += 20) g.fillRect(x, h * 0.3, 10, h * 0.6); g.fillRect(0, 0, w, h * 0.16); };
const gate = (g, w, h) => {
  ground(g, w, h, '#d8d0c2'); const x = w * 0.1, a = w * 0.8; (g.fillStyle = '#57494a'), g.beginPath(), g.moveTo(x, h), g.lineTo(x, h * 0.16), g.quadraticCurveTo(w / 2, -h * 0.04, x + a, h * 0.16), g.lineTo(x + a, h), g.fill();
  (g.strokeStyle = '#3a3132'), (g.lineWidth = 3), g.beginPath(), g.moveTo(w / 2, h * 0.07), g.lineTo(w / 2, h), g.moveTo(x, h * 0.55), g.lineTo(x + a, h * 0.55), g.stroke();
};

const MID = [2.6, 6.05, 9.45];
/** A shuttered window with its frame of plaster and a small cornice on top. */
const frame = (f, c, y0, y1, top) => [[f, c - 0.83, c - 0.63, y0, y1 + 0.2, 0, 0.1, TRIM], [f, c + 0.63, c + 0.83, y0, y1 + 0.2, 0, 0.1, TRIM], [f, c - 0.63, c + 0.63, y1, y1 + 0.2, 0, 0.1, TRIM],
  ...(top ? [[f, c - 0.9, c + 0.9, y1 + 0.2, y1 + 0.5, 0, 0.08, PEACH], [f, c - 1.02, c + 1.02, y1 + 0.5, y1 + 0.68, 0, 0.3, TRIM]] : []), [f, c - 0.95, c + 0.95, y0 - 0.16, y0, 0, 0.22, TRIM]];
const steps = [...Array(12).keys()];
const house = {
  name: 'tsaldari-h4 neoclassical', at: AT, seed: 8544, levels: 2, gf: 5.9, fh: 6.1, back: 0, first: 9, paint: PEACH, slab: [0.2, TRIM],
  ring: [[-4.8, 2.4, 1], [5.7, -3.5, 1], [11.8, 7.1, 2], [2.6, 12.4, 1], [-0.9, 6.2, 2], [-2.2, 6.9, 1]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, S: { wall: 2 }, B: { wall: 3 }, C: { wall: 4 }, W: { wall: 5 }, left: { wall: 0, from: [4.4, 0], to: [4.4, 1] }, right: { wall: 0, from: [7.7, 1], to: [7.7, 0] } },
  storeys: { 0: [[12.04, 'blind']], 1: [[12.23, 'blind']], 2: [[10.62, 'blind']], 3: [[7.12, 'blind']], 4: [[1.48, 'blind']], 5: [[5.2, 'blind']] },
  plain: [
    ['N', 0, null, -0.8, 3.9, 0, YELLOW, 0.2], ['N', 0, null, 3.9, 5.9, 0, PEACH, 0.2], ['W', 0, null, -0.8, 3.9, 0, YELLOW, 0.3], ['W', 0, null, 3.9, 5.9, 0, PEACH, 0.2],
    ['E', 0, null, -0.8, 5.9, 0, 0xdfc09c, 0.2], ['S', 0, null, -0.8, 5.9, 0, PEACH], ['B', 0, null, -0.8, 5.9, 0, PEACH, 0.3], ['C', 0, null, -0.8, 5.9, 0, PEACH, 0.3],
  ],
  boxes: [
    ['N', -0.1, 5, -0.8, 1.35, 0, 0.12, STONE], ['N', 7.1, 12.14, -0.8, 1.35, 0, 0.12, STONE], ['W', 0, 5.2, -0.8, 1.35, 0, 0.1, STONE],
    ['N', 5, 5.35, -0.8, 4.75, 0, 0.2, MARBLE], ['N', 6.75, 7.1, -0.8, 4.75, 0, 0.2, MARBLE], ['N', 5.35, 6.75, 4.45, 4.75, 0, 0.2, MARBLE], ['N', 4.85, 7.25, 4.75, 4.95, 0, 0.32, MARBLE],
    ['N', 4.7, 7.4, -0.8, 0.17, 0, 0.85, MARBLE], ['N', 5, 7.1, 0.17, 0.35, 0, 0.5, MARBLE],
    ...[MID[0], MID[2]].flatMap((c) => [...frame('N', c, 2.2, 5), ...frame('N', c, 6.4, 9.35, true), ['N', c - 0.75, c + 0.75, 1.5, 1.95, 0, 0.05, 0xe9d29b]]), ...frame('N', MID[1], 5.9, 9.35, true).slice(0, 5),
    ...frame('W', 2.5, 2.2, 5), ...frame('W', 2.5, 6.4, 9.35, true),
    ['N', 0, 12.04, 1.98, 2.06, 0, 0.06, TRIM], ['N', 0, 4.4, 5.72, 5.9, 0, 0.12, TRIM], ['N', 7.7, 12.04, 5.72, 5.9, 0, 0.12, TRIM],
    ['N', 4.4, 7.7, 5.7, 5.9, 0, 1, MARBLE], ...[4.75, 5.95, 7.15].map((u) => ['N', u, u + 0.22, 5.2, 5.7, 0, 0.7, MARBLE]),
    ['N', -0.35, 12.39, 11.55, 11.8, 0, 0.4, TRIM], ['N', -0.5, 12.54, 11.8, 12.05, 0, 0.6, TRIM], ['W', 0, 5.2, 11.56, 11.79, 0, 0.35, TRIM], ['W', 0, 5.2, 11.81, 12.04, 0, 0.5, TRIM],
    ['N', 0, 12.04, 12.05, 12.75, -0.3, 0.02, PEACH], ['W', 0.3, 5.2, 12.04, 12.74, -0.3, 0.02, PEACH],
    // The roof has no slopes to be had, only boxes: steps this low are not seen from the road.
    ...steps.flatMap((k) => [['E', 0.4 + 0.52 * k, 12.2 - 0.46 * k, 12 + 0.17 * k, 12.17 + 0.17 * k, -0.25, 0, 0xdfc09c], ['E', 0.5 + 0.52 * k, 11.8 - 0.46 * k, 12 + 0.17 * k, 12.15 + 0.17 * k, -10 + 0.55 * k, -0.25, 0xa9694a]]),
    ['N', 12.06, 12.24, -0.8, 2.35, -0.3, 0, 0xd8d0c2], ['N', 13.46, 13.8, -0.8, 2.35, -0.3, 0, 0xd8d0c2], ['N', 12.24, 13.46, -0.8, 2.3, -0.25, -0.05, 0xd8d0c2],
  ],
  rails: [['N', 4.4, 7.7, 5.9, 0.95, 0.97, 'ornate', IRON], ['left', 0, 1, 5.9, 0.95, 0, 'ornate', IRON], ['right', 0, 1, 5.9, 0.95, 0, 'ornate', IRON], ['N', 0.6, 3.6, 0, 0.95, 2.3, 'bars', IRON]],
  boards: [
    ...[MID[0], MID[2]].flatMap((c) => [['N', c - 0.63, c + 0.63, 2.2, 5, 0.03, 'shutters'], ['N', c - 0.63, c + 0.63, 6.4, 9.35, 0.03, 'shutters']]), ['N', 5.42, 6.68, 5.9, 9.35, 0.03, 'shutters'],
    ['W', 1.87, 3.13, 2.2, 5, 0.03, 'shutters'], ['W', 1.87, 3.13, 6.4, 9.35, 0.03, 'shutters'], ['B', 2.4, 3.4, 7.2, 9, 0.03, 'shutters'],
    ['N', 5.35, 6.75, 0.35, 4.45, 0.04, 'door'], ['N', -0.1, 5, 0, 1.35, 0.14, 'footL'], ['N', 7.1, 12.14, 0, 1.35, 0.14, 'footR'],
    ['N', 0.1, 1.6, 1.4, 1.95, 0.03, 'tagL'], ['N', 10.4, 11.9, 1.4, 1.95, 0.03, 'tagR'], ...[0, 1, 2].map((k) => ['N', 4.013 * k, 4.013 * (k + 1), 11.05, 11.55, 0.04, 'teeth']), ['N', 12.24, 13.46, 0, 2.28, -0.03, 'gate'],
  ],
  pictures: { shutters: [140, 310, shutters], door: [160, 468, door], footL: [560, 148, foot(5.1, 2.7, 5)], footR: [556, 148, foot(5.04, 2.35, 11)], tagL: [165, 60, tags(23)], tagR: [165, 60, tags(31)], teeth: [400, 50, teeth], gate: [134, 250, gate] },
  street: [['clear', 'N', 6.2, 2, 1.5, 'tree'], ['lamp', 'N', 4.1, 2.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '12_25': { 8544: house } };
