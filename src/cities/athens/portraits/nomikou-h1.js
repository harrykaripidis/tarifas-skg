// Νομικού, the low yellow house and the red one beside it. Measured on Mapillary 1285245351984846, 5246592558685815 and 414027563858716 (February 2022). See src/world/portrait.js for what the numbers are.
// The map puts the party wall 1.4 m too far towards the red house: the photographs decide. Its step in the red front is the bay of the upper floors, which hangs over a straight ground floor.
import { WINDOW, ground, says } from './draw.js';

const AT = [-7, -3594];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const tag = (g, x, y, wide, high, col, thick, seed) => {
  const r = dice(seed), n = 9; (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y);
  for (let k = 1; k <= n; k++) g.quadraticCurveTo(x + (wide * (k - r())) / n, y + high * (r() - 0.5) * 1.6, x + (wide * k) / n, y + high * (r() - 0.5)); g.stroke();
};
const stains = (g, w, h, n, col, seed) => {
  const r = dice(seed);
  for (let k = 0; k < n; k++) { const x = w * r(), y = h * r() * 0.35, a = 4 + w * 0.05 * r(), b = h * (0.15 + 0.5 * r()), f = g.createLinearGradient(0, y, 0, y + b); f.addColorStop(0, `rgba(${col},.26)`), f.addColorStop(1, `rgba(${col},0)`), (g.fillStyle = f), g.fillRect(x, y, a, b); }
};
/** Metres to pixels for a picture `wide` metres wide with its foot at y = 0. */
const metres = (g, w, h, wide) => { const m = w / wide; return [m, (u0, u1, y0, y1, col) => ((g.fillStyle = col), g.fillRect(u0 * m, h - y1 * m, (u1 - u0) * m, (y1 - y0) * m))]; };

function yellowFront(g, w, h) {
  const [m, box] = metres(g, w, h, 7.45), Y = (y) => h - y * m; ground(g, w, h, '#e6d494');
  for (const y of [0.75, 1.5, 2.25, 3.05, 3.45, 4.1]) box(0, 7.45, y, y + 0.015, 'rgba(120,100,50,.3)');
  stains(g, w, h, 12, '110,90,50', 5), box(0, 7.45, 0, 0.22, '#b3a67c');
  box(0.95, 2.5, 0.12, 2.72, '#c9b679'), box(1.4, 2.45, 0.3, 2.62, '#25272a'), box(0.95, 2.5, 0.1, 0.3, '#cfc9b8');
  (g.strokeStyle = '#4e4a45'), (g.lineWidth = 2), g.beginPath(); for (let k = 0; k < 8; k++) g.moveTo((1.42 + 0.13 * k) * m, Y(2.6)), g.lineTo((1.42 + 0.13 * k) * m, Y(1.1)); for (let k = 0; k < 9; k++) g.moveTo(1.42 * m, Y(1.1 + 0.18 * k)), g.lineTo(2.43 * m, Y(1.1 + 0.18 * k)); g.stroke();
  box(2.56, 2.72, 2.1, 2.24, '#2d5fa8'), says(g, '1', 2.64 * m, Y(2.17), m * 0.14, 'plain', m * 0.13, '#fff');
  box(0.7, 1.95, 3.2, 3.62, '#bfae72'), box(0.76, 1.95, 3.26, 3.56, '#d9c684');
  box(3, 6.25, 3.46, 3.96, '#c8b67c'), box(3.07, 6.2, 3.54, 3.9, '#6e6046'), box(4.35, 4.7, 3.56, 3.88, '#6b2a1e'), box(4.85, 5.05, 3.56, 3.88, '#2a2320');
  box(3.12, 6.35, 0.55, 3.02, '#b9a872'), box(3.2, 4.22, 0.6, 2.95, '#a9ae6c'), box(3.2, 4.22, 0.6, 1.3, '#a4713f');
  box(4.3, 6.28, 0.95, 2.95, '#a96f3b'), box(4.35, 6.2, 0.98, 1.6, '#8f8a58'), box(5.3, 5.6, 0.98, 1.65, '#5c4436'), box(4.75, 5.1, 1, 1.5, '#b8b36f');
  g.save(), g.beginPath(), g.rect(4.3 * m, Y(2.95), 1.98 * m, 2 * m), g.clip(), (g.strokeStyle = '#3e3227'), (g.lineWidth = 2.2), g.beginPath();
  for (let k = -14; k < 14; k++) g.moveTo((4.3 + 0.2 * k) * m, Y(0.95)), g.lineTo((4.3 + 0.2 * k + 2.6) * m, Y(2.95)), g.moveTo((4.3 + 0.2 * k) * m, Y(2.95)), g.lineTo((4.3 + 0.2 * k + 2.6) * m, Y(0.95)); g.stroke(), g.restore();
  (g.strokeStyle = '#d6cfae'), (g.lineWidth = 4), g.strokeRect(4.28 * m, Y(2.97), 2.02 * m, 2.04 * m);
  tag(g, 3.35 * m, Y(2.6), 0.65 * m, 0.25 * m, '#33352c', 2, 7), tag(g, 3.3 * m, Y(2.25), 0.8 * m, 0.35 * m, '#23251f', 3, 11), tag(g, 3.4 * m, Y(1.75), 0.6 * m, 0.2 * m, '#ece9dc', 2, 23), tag(g, 3.3 * m, Y(0.8), 0.75 * m, 0.3 * m, '#1f1d1a', 4, 31);
  tag(g, 6.5 * m, Y(1.45), 0.3 * m, 0.25 * m, '#4b9a68', 3, 41), tag(g, 6.5 * m, Y(1.95), 0.2 * m, 0.4 * m, '#b9352e', 4, 43);
  box(6.78, 6.88, 1.6, 4.4, '#cdbd8c'), box(6.78, 6.9, 0.1, 1.6, '#3a2a20'), box(6.7, 6.98, 0, 0.5, 'rgba(70,40,25,.45)');
}

function redGround(g, w, h) {
  const [m, box] = metres(g, w, h, 7.25), Y = (y) => h - y * m, r = dice(9); ground(g, w, h, '#7d5140');
  stains(g, w, h, 16, '50,25,18', 3), box(0, 7.25, 0.35, 1.12, '#73493a'); for (let k = 0; k < 6; k++) box(0, 7.25, 0.4 + 0.14 * k, 0.42 + 0.14 * k, 'rgba(50,28,20,.5)');
  for (let k = 0; k < 16; k++) { const u = 0.1 + 6.6 * r(); box(u, u + 0.5, 0.35 + 0.4 * r(), 0.8 + 0.3 * r(), 'rgba(150,84,38,.35)'); }
  box(0, 7.25, 0, 0.35, '#635c56'), box(6.75, 7.25, 0.35, 3.4, '#6d5238'), box(6.95, 7.1, 1, 2.6, '#585a34');
  for (const u of [0.75, 3.75]) {
    box(u - 0.06, u + 1.26, 1.16, 2.5, '#5a3428'), box(u, u + 1.2, 1.2, 2.44, '#5a2823'); for (let k = 0; k < 13; k++) box(u, u + 1.2, 1.24 + 0.092 * k, 1.265 + 0.092 * k, '#4a1d1a');
    box(u + 0.58, u + 0.62, 1.2, 2.44, '#3a1614'); for (let k = 0; k <= 10; k++) box(u + 0.115 * k, u + 0.115 * k + 0.028, 1.12, 2.5, '#1d1918'); for (const y of [1.25, 1.8, 2.38]) box(u - 0.04, u + 1.24, y, y + 0.03, '#1d1918');
  }
  const blob = (u, y, a, b, col, edge, thick) => { g.beginPath(), g.ellipse(u * m, Y(y), a * m, b * m, 0, 0, 7), (g.lineWidth = thick), (g.strokeStyle = edge), g.stroke(), (g.fillStyle = col), g.fill(); };
  for (const [u, a] of [[2.4, 0.33], [2.9, 0.42], [3.45, 0.33]]) blob(u, 0.85, a, 0.42, '#4f8a4a', '#15201a', 11);
  for (const [u, y] of [[2.3, 1], [3.52, 0.6]]) blob(u, y, 0.09, 0.07, '#27402a', '#15201a', 2); for (const [u, y] of [[2.6, 1.05], [3.2, 0.75], [3.6, 0.7]]) blob(u, y, 0.07, 0.06, '#5aa5b5', '#4f8a4a', 1);
  for (let k = 0; k < 4; k++) (g.fillStyle = '#8f8c62'), (g.strokeStyle = '#4e4a35'), (g.lineWidth = 3), g.beginPath(), g.moveTo((0.12 + 0.42 * k) * m, Y(0.3)), g.lineTo((0.2 + 0.42 * k) * m, Y(1.05)), g.lineTo((0.5 + 0.42 * k) * m, Y(0.98)), g.lineTo((0.36 + 0.42 * k) * m, Y(0.7)), g.lineTo((0.52 + 0.42 * k) * m, Y(0.32)), g.closePath(), g.fill(), g.stroke();
  (g.fillStyle = '#231f25'), (g.strokeStyle = '#b9b4bd'), (g.lineWidth = 3), g.beginPath(), g.moveTo(4.2 * m, Y(1.05)); for (const [u, y] of [[4.9, 1.08], [5.1, 0.85], [5.4, 1.1], [5.7, 0.8], [6.1, 1.2], [6.05, 0.85], [6.6, 0.75], [6, 0.6], [6.1, 0.25], [5.6, 0.5], [5, 0.2], [4.8, 0.65], [4.45, 0.7]]) g.lineTo(u * m, Y(y)); g.closePath(), g.fill(), g.stroke();
  tag(g, 4.85 * m, Y(0.7), 1.2 * m, 0.4 * m, '#b9b4bd', 2, 61), tag(g, 1.85 * m, Y(2.95), 1 * m, 0.45 * m, '#2b1c18', 4, 71), tag(g, 2.2 * m, Y(1.85), 0.5 * m, 0.3 * m, '#a3231f', 4, 73), tag(g, 2.75 * m, Y(1.85), 0.75 * m, 0.25 * m, '#2b1c18', 2, 79);
  tag(g, 0.03 * m, Y(2), 0.65 * m, 0.25 * m, '#3a241d', 2, 83), tag(g, 5.6 * m, Y(1.9), 0.7 * m, 0.35 * m, '#2b1c18', 3, 89), tag(g, 5.1 * m, Y(1.5), 0.6 * m, 0.2 * m, '#2b1c18', 2, 97);
}

function bay(g, w, h) { // two floors of it, soot running down from the sills and the cornice
  const [, box] = metres(g, w, h, 4.5); ground(g, w, h, '#8f7863'); stains(g, w, h, 34, '55,40,32', 13);
  for (const y of [0, 3.1]) {
    box(0.1, 1.95, y + 1.05, y + 2.75, '#4b2a26'), box(0.2, 1.85, y + 1.1, y + 2.6, '#64403b'); for (let k = 0; k < 15; k++) box(0.2, 1.85, y + 1.14 + 0.1 * k, y + 1.165 + 0.1 * k, '#5a302d');
    box(0, 2.05, y + 0.95, y + 1.05, '#4d4640'); const r = dice(29 + y * 10); for (let k = 0; k < 15; k++) { const u = 1.95 * r(); box(u, u + 0.09, y + 0.95 - 0.8 * r(), y + 0.95, 'rgba(50,40,34,.3)'); }
    box(0, 4.5, y + 3.02, y + 3.06, 'rgba(45,35,30,.5)');
  }
}
function band(g, w, h) { ground(g, w, h, '#7f5342'), stains(g, w, h, 16, '45,28,22', 19), (g.fillStyle = '#4a3a33'), g.fillRect(0, 0, w, 4); for (const [x, y, a] of [[0.12, 0.6, 20], [0.52, 0.45, 13], [0.8, 0.3, 8]]) (g.fillStyle = '#77604f'), g.fillRect(w * x, h * y, a, a * 0.7); }

const IRON = 0x2e2624, SOFFIT = 0x4a2a25;
const yellow = {
  name: 'nomikou-h1 yellow', at: AT, seed: 9133, levels: 1, gf: 4.5, fh: 3, back: 0, first: 9, paint: 0xe0ce90, slab: [0.2, 0xd8d2c2],
  ring: [[1.5, 0.9, 1], [8.9, 1.8, 0], [8.1, 12.4, 2], [2.9, 11.5, 2], [3.8, 6.3, 2], [0.8, 6, 0]],
  frames: { Y: { wall: 0 }, yard: { wall: 4 } },
  storeys: { 0: [[7.45, 'blind']] },
  plain: [['Y', 0, null, -0.8, 4.5, 0, 0xe0ce90]],
  boxes: [['Y', 0.1, 7, 4.3, 4.65, 0, 1, 0xd8d2c2], ['Y', 0, 2.55, 2.75, 2.9, 0, 0.65, 0xd9d3c4], ['Y', 0.95, 2.5, -0.4, 0.12, 0, 0.25, 0xc4beae], ['Y', 7.05, 7.4, -0.8, 4.5, 0, 0.1, 0xe0ce90],
    // Netting on posts: a railing of bars is far too dense for it.
    ...[0.15, 1.8, 3.5, 5.2, 6.88].map((u) => ['Y', u, u + 0.05, 4.65, 6.3, 0.9, 0.95, 0x77756f]), ...[5.05, 5.45, 5.85, 6.25].map((y) => ['Y', 0.15, 6.93, y, y + 0.015, 0.92, 0.935, 0x8a8882])],
  boards: [['Y', 0, 7.04, 0, 4.29, 0.04, 'nomikou yellow']],
  pictures: { 'nomikou yellow': [670, 386, yellowFront] },
  // It stands in the yard behind the house; the crown shows over the terrace.
  street: [['mulberry', 'yard', 1.4, 1.5, 1.4]],
};
const floors = [3.6, 6.7];
const red = {
  name: 'nomikou-h1 red', at: AT, seed: 9134, levels: 3, gf: 3.6, fh: 3.1, back: 0, first: 9, paint: 0x86563f, slab: [0.2, 0x8d6a56], worn: 0.7,
  ring: [[1.5, 1.2, 0], [0.8, 6.1, 0], [1.2, 6.3, 2], [-0.2, 16.4, 2], [-10.7, 14.9, 2], [-10.2, 11.5, 2], [-7.5, 11.9, 2], [-7, 8.5, 2], [-10, 8.1, 0], [-8.8, -0.2, 1]],
  frames: { R: { wall: 9 }, L: { wall: 0 } },
  storeys: { 9: [[10.4, 'blind']] },
  plain: [['R', 0, null, -0.8, 3.6, 0, 0x704a3b]],
  panes: [['L', 1.8, 3.1, 4.75, 6.1, 0.04, WINDOW, 0, 1, 1], ['L', 1.8, 3.1, 7.7, 9.1, 0.04, WINDOW, 0, 1, 2]],
  boxes: [
    ['R', 0, 0.2, -0.8, 3.42, 0, 0.3, 0x7f604d], ['R', 0.95, 1.7, -0.8, 3.42, 0, 0.3, 0x7f604d], ['R', 2.75, 3.14, -0.8, 3.42, 0, 0.3, 0x7f604d], ['R', 0.2, 0.95, -0.8, 1.2, 0, 0.26, 0x74523f], ['R', 0.2, 2.75, 2.5, 3.42, 0, 0.24, 0x5f3d31], ['R', 1.7, 2.75, -0.8, 0.15, 0, 0.35, 0x8f877c],
    ['R', 0, 10.38, 3.42, 3.6, 0, 1.08, SOFFIT], ['R', 5.9, 10.38, 3.6, 9.7, 0, 1.1, 0x8a735e],
    ...floors.flatMap((y) => [['R', 0, 5.9, y - 0.16, y + 0.45, 1, 1.1, 0x7f5342], ['R', 0, 0.1, y - 0.16, y + 0.45, 0, 1, 0x7f5342], ...[0.62, 0.85].map((a) => ['R', 0.03, 5.88, y + a, y + a + 0.05, 1.03, 1.08, IRON]), ...[0.03, 1.5, 2.95, 4.4, 5.8].map((u) => ['R', u, u + 0.06, y + 0.45, y + 0.86, 1.02, 1.09, IRON])]),
    ['R', 0, 5.9, 6.52, 6.7, 0, 1, SOFFIT], ['R', 0, 10.4, 9.7, 9.95, 0, 1.4, 0x8a6c58],
  ],
  boards: [['R', 3.15, 10.38, 0, 3.41, 0.04, 'nomikou scrawl'], ['R', 0.2, 0.95, 1.2, 2.5, 0.05, 'nomikou dark'], ['R', 1.7, 2.75, 0.15, 2.5, 0.05, 'nomikou dark'], ['R', 5.9, 10.38, 3.6, 9.69, 1.13, 'nomikou bay'], ...floors.flatMap((y) => [2.8, 4.6].map((u) => ['R', u, u + 1.1, y + 0.05, y + 2.25, 0.04, 'nomikou dark'])), ...floors.map((y) => ['R', 0, 5.89, y - 0.16, y + 0.45, 1.12, 'nomikou band'])],
  pictures: {
    'nomikou scrawl': [652, 308, redGround], 'nomikou bay': [270, 367, bay], 'nomikou band': [350, 36, band],
    'nomikou dark': [80, 130, (g, w, h) => { ground(g, w, h, '#2a1d1a'); (g.fillStyle = '#4a2822'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.06 + 0.24 * k), h * 0.04, w * 0.17, h * 0.92); }],
  },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_12': { 9133: yellow, 9134: red } };
