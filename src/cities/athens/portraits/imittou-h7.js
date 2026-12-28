// The Play shop on Υμηττού where a side street leaves it at a sharp corner. Mapillary 813646622931984, 1693361464354853, 708753437097882, 443464844465121, 3051821488461629 (May 2022) and 147672687839953 (February 2022).
// The photographs disagree by a metre or two about where the pilasters stand: the widths here are what two crossing views agree on.
import { WINDOW, ground, says } from './draw.js';

const AT = [814, 1242];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const PALE = '#dfe8d0', NAVY = '#21386b';
const BLADES = ['#f6c544', '#f0a02e', '#e8702a', '#d8392c', '#b3202c', '#7c2342', '#2b3a78', '#1f5c9e', '#2486b4', '#1f9a94', '#2f9a55', '#74b23f', '#b9cc42'];
/** The wheel of coloured blades; r is its outer radius. */
function swirl(g, x, y, r) {
  const n = BLADES.length, at = (a, q) => [x + Math.cos(a) * r * q, y + Math.sin(a) * r * q];
  BLADES.forEach((col, k) => {
    const a = -Math.PI / 2 + (k * 2 * Math.PI) / n;
    (g.fillStyle = col), g.beginPath(), g.moveTo(...at(a - 0.8, 0.36)), g.quadraticCurveTo(...at(a - 0.5, 0.98), ...at(a + 0.3, 1)), g.quadraticCurveTo(...at(a - 0.02, 0.72), ...at(a - 0.8, 0.36)), g.fill();
  });
}
/** The word with the small wheel at its upper right; wide is the width of both. */
function play(g, x, y, wide) {
  says(g, 'play', x - wide * 0.18, y, wide * 0.6, 'plain', wide * 0.33, NAVY, 800), says(g, 'οπαπ', x + wide * 0.05, y + wide * 0.21, wide * 0.3, 'plain', wide * 0.085, NAVY);
  swirl(g, x + wide * 0.34, y - wide * 0.09, wide * 0.17);
}
function pale(g, x, y, w, h) {
  (g.fillStyle = PALE), g.fillRect(x, y, w, h), (g.strokeStyle = 'rgba(150,180,140,.28)'), (g.lineWidth = 2);
  for (let b = y + 14, k = 0; b < y + h - 6; b += 24, k++) for (let a = x + 12 + (k % 2) * 13; a < x + w - 6; a += 26) g.beginPath(), g.arc(a, b, 5, 0, 7), g.stroke();
}
const frame = (g, x, y, w, h) => ((g.strokeStyle = '#f4f4ef'), (g.lineWidth = 8), g.strokeRect(x, y, w, h));

function long(g, w, h) {
  pale(g, 0, 0, w, h); const c = w / 3, a = h * 0.37, b = h * 0.48;
  for (let k = 0; k < 3; k++) frame(g, k * c, b, c, h - b), frame(g, k * c, a, c, b - a);
  frame(g, 0, 0, w * 0.4, a), frame(g, w * 0.4, 0, w * 0.1, a), frame(g, w * 0.5, 0, w * 0.1, a), frame(g, w * 0.6, 0, w * 0.4, a);
  swirl(g, w * 0.2, a * 0.5, a * 0.4), swirl(g, w * 0.8, a * 0.5, a * 0.4), play(g, c * 0.5, h * 0.72, c * 0.78), swirl(g, w / 2, h * 0.73, c * 0.42), play(g, c * 2.5, h * 0.74, c * 0.78);
}
function side(g, w, h) {
  pale(g, 0, 0, w, h); const a = h * 0.38, b = h * 0.48;
  for (const k of [0, 1]) frame(g, (k * w) / 2, 0, w / 2, a), frame(g, (k * w) / 2, a, w / 2, b - a), frame(g, (k * w) / 2, b, w / 2, h - b);
  play(g, w * 0.25, a * 0.55, w * 0.4), swirl(g, w * 0.75, a * 0.52, w * 0.2), swirl(g, w * 0.25, h * 0.73, w * 0.21), play(g, w * 0.75, h * 0.72, w * 0.4);
}
function badge(g, x, y, r) { // what it says cannot be read
  (g.fillStyle = '#e65a96'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.strokeStyle = '#7fd3d3'), (g.lineWidth = r * 0.14), g.stroke();
  (g.strokeStyle = '#fbeef2'), (g.lineWidth = r * 0.13), g.beginPath(); for (let k = 0; k < 4; k++) g.moveTo(x - r * 0.6 + k * r * 0.32, y + r * 0.2), g.lineTo(x - r * 0.42 + k * r * 0.32, y - r * 0.25); g.stroke();
}
function shown(g, w, h) {
  pale(g, 0, 0, w, h); const m = h * 0.48; frame(g, 0, 0, w, m);
  (g.fillStyle = '#a9b0ab'), g.fillRect(w * 0.12, h * 0.07, w * 0.42, h * 0.1), (g.fillStyle = '#6c7674'); for (let k = 0; k < 6; k++) g.fillRect(w * 0.14, h * (0.08 + 0.015 * k), w * 0.38, 3);
  play(g, w * 0.5, h * 0.3, w * 0.76);
  const f = g.createLinearGradient(0, m, w, h); f.addColorStop(0, '#39484a'), f.addColorStop(1, '#14191d'), (g.fillStyle = f), g.fillRect(0, m, w, h - m);
  (g.fillStyle = '#1d2c44'), g.fillRect(w * 0.5, m + 24, w * 0.4, h * 0.13), badge(g, w * 0.27, h * 0.79, w * 0.2);
  (g.fillStyle = '#56bcc0'), g.beginPath(), g.moveTo(0, h); for (let k = 0; k <= 12; k++) g.lineTo((w * k) / 12, h * (k % 2 ? 0.93 : 0.95)); g.lineTo(w, h), g.fill(); frame(g, 0, m, w, h - m);
}
function entrance(g, w, h) {
  ground(g, w, h, '#ecdcae'); swirl(g, w * 0.5, h * 0.19, w * 0.31);
  (g.fillStyle = '#f6f7f4'), g.fillRect(w * 0.04, h * 0.37, w * 0.92, h * 0.13), play(g, w * 0.5, h * 0.43, w * 0.56);
  (g.fillStyle = '#f1f1ec'), g.fillRect(w * 0.08, h * 0.53, w * 0.84, h * 0.47), (g.fillStyle = '#27343a'), g.fillRect(w * 0.13, h * 0.55, w * 0.34, h * 0.43), badge(g, w * 0.3, h * 0.77, w * 0.13);
  (g.fillStyle = '#e9f0ef'), g.fillRect(w * 0.22, h * 0.6, w * 0.15, h * 0.06), pale(g, w * 0.53, h * 0.55, w * 0.35, h * 0.43), swirl(g, w * 0.705, h * 0.76, w * 0.13), (g.fillStyle = '#8c9699'), g.fillRect(w * 0.44, h * 0.72, 4, h * 0.1);
}
function hall(g, w, h) {
  ground(g, w, h, '#d3c8b4'); const r = dice(11), m = w / 7.1; (g.strokeStyle = 'rgba(38,36,38,.8)'), (g.lineWidth = 3);
  for (const [a, z] of [[0.4, 2.7], [6, 6.9]]) for (let k = 0; k < 13; k++) { let x = m * (a + (z - a) * r()), y = h * (0.35 + 0.42 * r()); g.beginPath(), g.moveTo(x, y); for (let j = 0; j < 4; j++) g.lineTo((x += m * 0.34 * (r() - 0.4)), (y += m * 0.5 * (r() - 0.5))); g.stroke(); }
  const x = m * 3.1, d = m * 2.6, y = h * 0.28, t = h * 0.53; (g.fillStyle = '#35537c'), g.fillRect(x, y, d, t), (g.fillStyle = '#496c98'), g.fillRect(x + d * 0.38, y + 8, d * 0.52, t - 8);
  (g.fillStyle = '#aab3ae'); for (const a of [0.07, 0.22]) for (let k = 0; k < 5; k++) g.fillRect(x + d * a, y + t * (0.06 + 0.17 * k), d * 0.11, t * 0.13);
}
/** Blue blinds hang behind most of its windows, so they are painted: panes of the game would be dark. */
const blinds = (n) => (g, w, h) => {
  ground(g, w, h, '#eceae4'); const b = w / n;
  for (let k = 0; k < n; k++) { const f = g.createLinearGradient(k * b, 0, k * b + b, h); f.addColorStop(0, k % 3 ? '#7896ad' : '#64829b'), f.addColorStop(1, '#a3bccb'), (g.fillStyle = f), g.fillRect(k * b + 4, 5, b - 8, h - 10); }
};
const grille = (g, w, h) => { ground(g, w, h, '#2c3330'); (g.fillStyle = '#7e8a80'); for (let x = 4; x < w; x += 10) g.fillRect(x, 0, 3, h); g.fillRect(0, h / 2, w, 3); };

const BLUE = 0x7f95a1, TEAL = 0x47727f, PINK = 0xead4d3, CREAM = 0xe8dfcb, SKY = 0x8ba6b8, WHITE = 0xe9e6df, TILE = 0xddd5cd, LEAF = 0x53623f;
const G = 7, F = 3.1, up = (k) => G + F * k, three = [0, 1, 2], five = [0, 1, 2, 3, 4];
const BU = 1.22, BO = -0.2, BR = 1.27;
const play7 = {
  name: 'imittou-h7 play', at: AT, seed: 32413, levels: 6, gf: G, fh: F, back: 0, first: 9, paint: PINK, slab: [0.2, WHITE],
  ring: [[-17, 8.2, 0], [-4.2, -5.4, 1], [-0.08, -2.56, 1], [0.74, -0.25, 1], [-13.5, 11.4, 0]],
  frames: { S: { wall: 1 }, E: { wall: 2 }, N: { wall: 3 }, A: { wall: 3, from: [0, -2.2], to: [7.1, -2.2] }, left: { wall: 3, from: [0, 0], to: [0, -2.2] }, right: { wall: 3, from: [7.1, -2.2], to: [7.1, 0] } },
  storeys: { 1: [[5, 'blind']], 2: [[2.45, 'blind', { tint: CREAM }]], 3: [[18.4, 'blind']] },
  plain: [['S', 0, null, -0.8, G, 0, TILE], ['E', 0, null, -0.8, G, 0, 0xecdcae], ['N', 7.1, null, -0.8, G, 0, TILE], ['N', 0, 7.1, 5.4, G, 0, PINK],
    ['A', 0, null, -0.8, 5.4, 0, 0xd3c8b4, 0.6], ['left', 0, null, -0.8, 5.4, 0, 0xcabfab, 0.6], ['right', 0, null, -0.8, 5.4, 0, BLUE]],
  floors: [['N', [[0, 0], [7.1, 0], [7.1, -2.25], [0, -2.25]], 5.38, false, 0xb9b2a6]],
  panes: [
    ...five.map((k) => ['N', 3.3, 4.1, up(k) + 1, up(k) + 1.8, 0.04, WINDOW, 0, 1, k + 1]),
  ],
  boxes: [
    ['N', 7.1, 8.1, -0.8, 22.9, 0, 0.35, BLUE], ['N', 14, 15.1, -0.8, 22.9, 0, 0.35, BLUE], ['N', 17.3, 18.38, -0.8, 22.9, 0, 0.35, BLUE], ['S', 0.02, 1.1, -0.8, 22.9, 0, 0.35, BLUE], ['S', 4.4, 5, -0.8, 22.9, 0, 0.35, BLUE],
    ['N', 0, 7.1, 5.4, 5.9, 0, 0.5, BLUE], ['N', 2.9, 3.05, 5.9, 21.6, 0, 0.08, WHITE], ['N', 4.35, 4.5, 5.9, 21.6, 0, 0.08, WHITE], ['N', 0, 7.1, 21.6, 22.7, 0, 0.6, CREAM],
    ...three.flatMap((k) => [['N', 8.1, 14, up(k) + 0.75, up(k) + 0.93, 0, 0.14, WHITE], ['N', 8.1, 14, up(k) + 2.62, up(k) + 2.8, 0, 0.14, WHITE], ['S', 1.7, 4.1, up(k) + 0.77, up(k) + 0.93, 0, 0.12, WHITE]]),
    ['N', 7.9, 14.3, 16.2, 17.45, 0, 1.5, TEAL], ['N', 9.2, 15.2, 19.3, 20.55, 0, 1.5, TEAL], ['N', 9.2, 15.2, 22.3, 22.55, 0, 1.5, TEAL], ['S', 1.5, 4.7, 16.2, 17.45, 0, 1.3, TEAL], ['S', 1.5, 4.7, 19.3, 20.55, 0, 1.3, TEAL],
    ['S', 1.2, 1.85, 7.7, 8.3, 0, 0.35, 0xd6d6d0],
    ['E', -0.1, 2.55, -0.8, 0.9, 0, 1.7, WHITE], ['E', -0.1, 2.55, -0.8, 0.6, 1.7, 2.05, WHITE], ['E', -0.1, 2.55, -0.8, 0.3, 2.05, 2.4, WHITE],
    ['A', 2.9, 5.9, -0.8, 0.86, 0, 1.2, 0xc9c1b2], ['A', 2.9, 5.9, -0.8, 0.57, 1.2, 1.6, 0xc9c1b2], ['A', 2.9, 5.9, -0.8, 0.28, 1.6, 2, 0xc9c1b2], ['A', 0.05, 2.9, -0.8, 0.8, 0, 2.1, 0xc4bcae],
  ],
  rounds: [
    ['E', BU, BO, 1.24, 5.6, 24.2, CREAM, -90, 90], ...three.map((k) => ['E', BU, BO, 1.27, up(k) + 0.9, up(k) + 2.6, SKY, -80, 80]),
    ...[-80, -48, -16, 16, 48, 80].map((a) => ['E', BU + BR * Math.sin((a * Math.PI) / 180), BO + BR * Math.cos((a * Math.PI) / 180), 0.08, 7.4, 16.2, WHITE]),
    ...[0.1, 2.35].flatMap((u) => [['E', u, 0.75, 0.2, 0.9, 1.7, 0xf0efea], ['E', u, 0.75, 0.04, 1.7, 2.4, 0x6b5a45], ['E', u, 0.75, 0.18, 2.3, 2.42, LEAF], ['E', u, 0.75, 0.3, 2.42, 2.75, LEAF], ['E', u, 0.75, 0.18, 2.75, 2.87, LEAF]]),
  ],
  boards: [...five.flatMap((k) => [['N', 8.3, 13.8, up(k) + 0.95, up(k) + 2.6, 0.04, 'imittou-h7 four'], ['S', 1.9, 3.9, up(k) + 0.95, up(k) + 2.5, 0.04, 'imittou-h7 two']]), ['N', 15.5, 16.9, up(4) + 0.9, up(4) + 2.4, 0.04, 'imittou-h7 two'],
    ['N', 8.1, 14, 1.5, 6.9, 0.06, 'imittou-h7 long', 0.12], ['N', 15.1, 17.3, 1.5, 6.9, 0.06, 'imittou-h7 shown', 0.2], ['S', 1.1, 4.4, 1, 6.7, 0.06, 'imittou-h7 side', 0.12], ['E', 0, 2.45, 0.9, 5.6, 0.06, 'imittou-h7 entrance', 0.3], ['A', 0, 7.1, 0, 4.5, 0.05, 'imittou-h7 hall'],
    ...[8.7, 11.6, 15.6].map((u) => ['N', u, u + 1.2, 0.5, 0.95, 0.05, 'imittou-h7 grille'])],
  pictures: { 'imittou-h7 four': [330, 99, blinds(4)], 'imittou-h7 two': [130, 100, blinds(2)], 'imittou-h7 long': [590, 540, long], 'imittou-h7 shown': [220, 540, shown], 'imittou-h7 side': [330, 570, side], 'imittou-h7 entrance': [245, 470, entrance], 'imittou-h7 hall': [426, 270, hall], 'imittou-h7 grille': [120, 45, grille] },
  glows: [['E', 1.2, 1.6, 2.8, 2.6, 2.4, 1.2]],
  street: [['clear', 'N', -1.2, 7, 1.5, 'tree'], ['clear', 'N', 8.3, 7.6, 1.5, 'tree'], ['clear', 'N', 17.8, 8.3, 1.5, 'tree'], ['mulberry', 'N', -1.8, 2.6, 0.55], ['bush', 'N', 1.6, 0.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '21_31': { 32413: play7 } };
