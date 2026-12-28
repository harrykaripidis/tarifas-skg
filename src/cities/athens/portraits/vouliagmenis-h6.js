// Vouliagmenis, the low corner house with the terrace (17_31/1267). Mapillary 126231719946282, 1187995551982507, 452049679976031, 624688555616003, 152086040771632 (July 2022), 324388483118993, 541972014021144 (February 2022).
// The map has one block of seven storeys here; the photographs show three low houses grown together. The ring carries only the ground floor, and what stands on it is made of boxes.
// The straightened side wall came out too large: its metres are drawn in by 0.85 towards the camera, where two photographs agree.
import { WINDOW, ground } from './draw.js';

const AT = [-146, 1236];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const CREAM = 0xe6dcbc, PINK = 0xdcae92, OCHRE = 0xc7965f, RED = 0x8c4838, SLAB = 0xd9cfbd, GREEN = '#6f8a7c';

/** Folding grille before dark glass. */
const grille = (frame, low) => (g, w, h) => {
  ground(g, w, h, '#2a2624'), (g.strokeStyle = '#8b8276'), (g.lineWidth = 1.2), g.beginPath();
  for (let x = -h; x < w; x += 13) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h);
  g.stroke();
  if (low) { (g.fillStyle = '#8d8069'), g.fillRect(0, h * 0.66, w, h * 0.34), (g.fillStyle = '#4b4238'); for (let y = h * 0.68; y < h - 6; y += 13) for (let x = 6; x < w - 8; x += 13) g.fillRect(x, y, 9, 9); (g.fillStyle = frame), g.fillRect(w * 0.5 - 4, 0, 8, h * 0.66); }
  (g.strokeStyle = frame), (g.lineWidth = 12), g.strokeRect(0, 0, w, h), (g.fillStyle = frame), g.fillRect(0, h * (low ? 0.64 : 0.17), w, 6);
};
const stars = (n) => (g, w, h) => {
  ground(g, w, h, '#2b2a27'); const b = w / n; (g.strokeStyle = '#8f9c90'), (g.lineWidth = 2);
  for (let k = 0; k < n; k++) for (let j = 0; j < 2; j++) { const x = k * b, y = (j * h) / 2; g.strokeRect(x, y, b, h / 2), g.beginPath(), g.moveTo(x, y), g.lineTo(x + b, y + h / 2), g.moveTo(x + b, y), g.lineTo(x, y + h / 2), g.moveTo(x + b / 2, y), g.lineTo(x + b / 2, y + h / 2), g.stroke(); }
  (g.strokeStyle = GREEN), (g.lineWidth = 14), g.strokeRect(0, 0, w, h), (g.fillStyle = GREEN); for (let k = 1; k < n; k++) g.fillRect(k * b - 5, 0, 10, h);
};
const shutters = (col, open) => (g, w, h) => {
  ground(g, w, h, open ? '#3a302b' : col); const leaf = open ? w * 0.24 : w / 2;
  if (open) (g.fillStyle = '#e4ddd0'), g.fillRect(leaf, 0, w - 2 * leaf, h), (g.fillStyle = '#4a4440'), g.fillRect(leaf + 9, 9, w / 2 - leaf - 13, h - 18), g.fillRect(w / 2 + 4, 9, w / 2 - leaf - 13, h - 18);
  for (const x of [0, w - leaf]) { (g.fillStyle = col), g.fillRect(x, 0, leaf, h), (g.fillStyle = 'rgba(0,20,10,.4)'); for (let y = 8; y < h - 8; y += 7) g.fillRect(x + 5, y, leaf - 10, 3); }
};
const frenchDoor = (g, w, h) => { ground(g, w, h, '#33291f'); (g.fillStyle = '#5f7568'), g.fillRect(0, 0, w * 0.24, h), g.fillRect(w * 0.86, 0, w * 0.14, h), (g.strokeStyle = '#94704a'), (g.lineWidth = 7); for (const x of [0.28, 0.57]) g.strokeRect(w * x, h * 0.04, w * 0.27, h * 0.92), g.strokeRect(w * x, h * 0.3, w * 0.27, h * 0.34); };
const scrawl = (g, x, y, s, col, seed, n = 7) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = s * 0.13), (g.lineCap = 'round'), g.beginPath(), g.moveTo(x, y); for (let k = 0; k < n; k++) g.bezierCurveTo(x + s * (k * 0.5 + r()), y - s * r() * 1.3, x + s * (k * 0.5 - 0.3 * r()), y + s * r() * 0.6, x + s * 0.5 * (k + 1), y - s * r() * 0.6); g.stroke(); };
/** The bird painted on the corner: 2.1 m wide, 2.9 m high. */
function bird(g, w, h) {
  ground(g, w, h, '#dfd4b3'); const m = w / 2.1, P = (pts) => { g.beginPath(); pts.forEach(([x, y], k) => (k ? g.lineTo(x * m, h - y * m) : g.moveTo(x * m, h - y * m))), g.closePath(); };
  (g.fillStyle = '#b8694c'), g.fillRect(0, h - 0.42 * m, w, 0.42 * m), (g.fillStyle = '#35a67e'), g.beginPath(), g.ellipse(1.72 * m, h - 1.65 * m, 0.24 * m, 0.34 * m, 0, 0, 7), g.fill();
  g.beginPath(), g.moveTo(0.5 * m, h - 1.5 * m), g.bezierCurveTo(0.45 * m, h - 2.4 * m, 1.3 * m, h - 2.45 * m, 1.42 * m, h - 1.7 * m), g.lineTo(1.98 * m, h - 0.7 * m), g.lineTo(1.7 * m, h - 0.78 * m), g.lineTo(1.72 * m, h - 0.3 * m), g.lineTo(1.1 * m, h - 0.42 * m), g.lineTo(0.95 * m, h - 0.08 * m), g.lineTo(0.75 * m, h - 0.42 * m), g.lineTo(0.18 * m, h - 0.22 * m), g.closePath();
  (g.fillStyle = '#c9c7c0'), g.fill(), (g.strokeStyle = '#25272a'), (g.lineWidth = 0.055 * m), g.stroke();
  P([[0.55, 2.0], [0.08, 1.62], [0.3, 1.6], [0.12, 1.4], [0.6, 1.5]]), (g.fillStyle = '#d8582c'), g.fill(), (g.lineWidth = 0.03 * m), g.stroke();
  g.beginPath(), g.arc(0.88 * m, h - 1.95 * m, 0.1 * m, 0, 7), (g.fillStyle = '#eceae4'), g.fill(), g.stroke(), (g.fillStyle = '#25272a'), g.beginPath(), g.arc(0.86 * m, h - 1.94 * m, 0.04 * m, 0, 7), g.fill();
  g.beginPath(), g.moveTo(1.15 * m, h - 1.5 * m), g.lineTo(1.3 * m, h - 0.75 * m), g.lineTo(1.42 * m, h - 1.0 * m), g.stroke(), scrawl(g, 0.25 * m, h - 2.62 * m, 0.22 * m, '#b3273a', 5, 5);
}
const tags = (seed, col, back) => (g, w, h) => { ground(g, w, h, back); scrawl(g, w * 0.08, h * 0.62, h * 0.42, col, seed, Math.floor((w / h) * 2)); };
/** Old pictures are pasted on it: here only their colours. */
function collage(g, w, h) { ground(g, w, h, '#cbbd98'); const r = dice(23); for (let k = 0; k < 110; k++) (g.fillStyle = ['#d9cda8', '#8a7a5c', '#b5a478', '#5f5542', '#e3d9ba', '#a08e68'][k % 6]), g.fillRect(w * r() - 12, h * r() - 9, 16 + 22 * r(), 12 + 16 * r()); (g.fillStyle = '#7c4034'), g.fillRect(0, h - 5, w, 5); }
function redSign(g, w, h) { ground(g, w, h, '#7c4034'); const r = dice(9); (g.fillStyle = 'rgba(235,190,150,.55)'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.3 - 0.05 * k), h * (0.3 + 0.15 * k), w * (0.3 + 0.2 * r()), 3); }
const unit = (g, w, h) => { ground(g, w, h, '#d5d2c8'); (g.fillStyle = '#55534e'), g.beginPath(), g.arc(w * 0.38, h * 0.52, h * 0.38, 0, 7), g.fill(), (g.strokeStyle = '#b8b5ab'), (g.lineWidth = 2); for (const r of [0.12, 0.24, 0.33]) g.beginPath(), g.arc(w * 0.38, h * 0.52, h * r, 0, 7), g.stroke(); };

const house = {
  name: 'vouliagmenis-h6 terrace', at: AT, seed: 1267, levels: 1, gf: 4.2, fh: 3, back: 0, first: 9, paint: CREAM, slab: [0.2, SLAB],
  ring: [[-6, 8.3, 2], [-9.5, 8.6, 0], [-9, 0.5, 1], [7, -0.2, 1], [8.9, 5, 0]],
  frames: { N: { wall: 2 }, E: { wall: 3 }, T: { wall: 2, from: [4.25, -5.4], to: [4.25, 0] }, C: { wall: 2, from: [12.2, -1.1], to: [16, -1.1] } },
  storeys: {},
  plain: [
    ['E', 0, null, -0.8, 4.2, 0, CREAM, 0.2],
    ['N', 0, 4.25, -0.8, 4.2, 0, CREAM, 0.1], ['N', 4.25, 12.2, -0.8, 4.2, 0, PINK, 0.35], ['N', 12.2, null, -0.8, 4.2, 0, OCHRE, 0.2],
    ['N', 4.25, 12.2, 4.2, 7, 0, PINK, 0.3], ['T', 0, 5.4, 4.2, 7, 0, 0xe6cfa0, 0.15], ['C', 0, 3.8, 4.2, 7.4, 0, PINK, 0.2],
  ],
  panes: [['T', 2.6, 4.2, 4.3, 6.5, 0.04, WINDOW, 0, 1, 1], ],
  // The game sets windows of its own into a wall that does not begin at the ground: the second colour of a wall is a thin box instead.
  boxes: [
    ['N', 4.25, 12.2, -0.8, 1.2, 0, 0.02, 0xc58c69], ['N', 12.2, 15.5, 1.9, 4.2, 0, 0.02, RED],
    ['N', 4.28, 12.2, 4.2, 7, -5.4, -0.03, PINK], ['N', 12.2, 15.97, 4.2, 7.4, -5.8, -1.13, PINK],
    ['N', 4, 12.3, 7, 7.16, -5.4, 0.35, SLAB], ['N', 4.4, 12.2, 7.16, 7.5, -5.2, -0.1, 0xd2ab93], ['N', 8.6, 11, 7.5, 9, -5, -2.4, 0xb9b1a4],
    ['N', 12.1, 16, 7.4, 7.6, -5.8, 0.3, SLAB], ['N', 4.25, 12.2, 4.12, 4.36, 0, 0.16, 0xd7b59b],
    ['N', 12.2, 16, 4.2, 4.4, -1.1, 0.95, 0xd9bb9b], ['N', 13.2, 14.6, 4.4, 5.2, 0.85, 0.95, PINK],
    ['N', 11.6, 15.5, 1.85, 1.99, 0, 0.85, 0x7c4034], ['N', 11.6, 15.5, 1.99, 2.65, 0.77, 0.85, 0xcbbd98], ['N', 15.5, 16, 1.85, 4.2, 0, 0.9, RED],
    ['N', -1.1, 4.3, 3.98, 4.2, 0, 1.1, SLAB], ['E', 0, 5.9, 3.99, 4.21, 0, 1.15, SLAB],
    ['E', 4.2, 6.3, 4.21, 5.05, 1.05, 1.14, 0xddd3c2], ['N', 1.9, 4.25, 4.2, 5, 1, 1.09, 0xddd3c2], ['N', 4.17, 4.25, 4.2, 5, 0, 1, 0xddd3c2],
    ['E', 0, 5.56, -0.8, 0.3, 0, 0.03, 0xa05a44], ['E', 3.6, 5.2, -0.8, 0.12, 0, 0.75, 0xa8705a], ['E', 3.6, 5.2, 0.12, 0.3, 0, 0.4, 0xa8705a],
    ['N', 5.8, 6.5, -0.3, 0.8, 0, 0.04, 0x3a2a24], ['N', 7.35, 8, 5.7, 6.15, 0, 0.25, 0xcfcabd], ['N', 12.4, 13.3, 2.75, 3.35, 0, 0.35, 0xd5d2c8], ['N', 2.1, 2.55, 3.6, 3.9, 0, 0.3, 0x45413c], ['T', 1.2, 2.1, 5.7, 6.3, 0, 0.32, 0xd5d2c8],
    ['N', 5.05, 5.4, 3.3, 3.6, 0, 0.12, 0x6d3a2e], ['N', 8.5, 8.85, 2.3, 2.6, 0, 0.02, 0x4a352b],
    ['E', 2.1, 2.6, 4.21, 4.75, 0.6, 1, 0x4f7a3c], ['N', 0.2, 0.8, 4.2, 4.85, 0.5, 0.95, 0x5a8443], ['N', 2.8, 3.8, 4.2, 5.3, 0.35, 0.9, 0x4f7a3c],
  ],
  rails: [['E', 0.05, 4.2, 4.21, 0.85, 1.1, 'bars', 0xe2ddd2], ['N', -0.9, 1.9, 4.2, 0.8, 1.05, 'bars', 0xe2ddd2], ['N', 12.2, 13.2, 4.4, 0.8, 0.9, 'bars', 0x8d8a82], ['N', 14.6, 16, 4.4, 0.8, 0.9, 'bars', 0x8d8a82]],
  cloths: [['C', 0.3, 3.75, 7.3, 1.9, 1, 0xd8d2c4]],
  boards: [
    ['E', 1.1, 2.9, 0.35, 2.85, 0.05, 'pane'], ['E', 3.8, 5, 0.3, 2.85, 0.05, 'gate'], ['E', 1.4, 2.8, -0.25, 0.25, 0.05, 'tagE'],
    ['N', 0.05, 2.15, 0, 2.9, 0.04, 'bird'], ['N', 2.25, 3.95, 0.75, 3.1, 0.05, 'gate'], ['N', 6.7, 9.1, 1.25, 1.85, 0.03, 'tagN'],
    ['N', 5.05, 7.05, 5.05, 6.4, 0.05, 'green'], ['N', 9.3, 11.3, 5.05, 6.4, 0.05, 'green'], ['N', 9.75, 10.85, 2.15, 3.95, 0.05, 'french'], ['N', 9.6, 11.2, 1.52, 2.05, 0.05, 'sign'], ['N', 9.55, 11.35, -0.15, 1.45, 0.05, 'stars'],
    ['N', 14.1, 15.45, 2.4, 3.95, 0.05, 'gridded'], ['N', 11.62, 15.48, 1.95, 2.65, 0.87, 'collage'], ['N', 14.5, 15.8, -0.3, 1.83, 0.05, 'entrance'], ['C', 0.5, 1.3, 5.2, 6.5, 0.05, 'entrance'], ['C', 2.4, 3.6, 4.42, 6.7, 0.05, 'gridded'], ['N', 12.4, 13.3, 2.75, 3.35, 0.37, 'unit'], ['T', 1.2, 2.1, 5.7, 6.3, 0.34, 'unit'],
  ],
  pictures: {
    pane: [160, 276, grille('#d6cbb0', true)], gate: [170, 250, grille('#4a3f38', false)], tagE: [140, 50, tags(31, '#e8e2dc', '#a05a44')], bird: [252, 348, bird], tagN: [250, 60, tags(12, '#4b4240', '#c9a082')],
    green: [200, 135, shutters('#3b7d5b', true)], french: [110, 200, frenchDoor], sign: [160, 60, redSign], stars: [180, 170, stars(2)], collage: [420, 87, collage], unit: [90, 65, unit],
    gridded: [135, 190, (g, w, h) => { ground(g, w, h, '#2c2725'); (g.strokeStyle = GREEN), (g.lineWidth = 4); for (let x = 0; x <= w; x += w / 6) g.strokeRect(x, 0, 0.1, h); for (let y = 0; y <= h; y += h / 6) g.strokeRect(0, y, w, 0.1); (g.lineWidth = 12), g.strokeRect(0, 0, w, h); }],
    entrance: [130, 225, (g, w, h) => { ground(g, w, h, '#4d3a3c'); (g.fillStyle = '#3a2220'), g.fillRect(w * 0.2, h * 0.1, w * 0.6, h * 0.9), (g.strokeStyle = '#7d5a50'), (g.lineWidth = 2); for (let y = h * 0.1; y < h; y += 26) g.strokeRect(w * 0.26, y, w * 0.48, 18); }],
  },
  street: [['clear', 'E', -0.2, 1.2, 1.5, 'tree'], ['lamp', 'E', 2, 1.4], ['bollard', 'N', -0.4, 1.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_31': { 1267: house } };
