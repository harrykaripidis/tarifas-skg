// The low ironmonger's house in Αθηνάς. Measured on Mapillary 885476454150307, 1293920009444114 and 1556830255513968 (December 2025).
// The map puts the wall about 2 m too far from the cameras: widths and heights of the straightened photograph are taken at 0.6 for that reason.
// No photograph shows the storey above the canopy, so it is kept plain.
import { SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-707, -336];
const CREAM = 0xcdbd9f, STONE = 0xb9aa90, TIN = 0x4a4541;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawl = (g, r, x, y, w, h, col, thick) => {
  (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round'), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 1; k < 8; k++) g.quadraticCurveTo(x + (w * (k - r())) / 7, y + h * r() * 1.2 - h * 0.1, x + (w * k) / 7, y + h * r());
  g.stroke();
};

function door(g, w, h) {
  ground(g, w, h, '#8d7f6a'); const r = dice(7), x = w * 0.07, b = w * 0.86;
  (g.fillStyle = '#77706a'), g.fillRect(x, h * 0.03, b, h * 0.25), (g.fillStyle = '#a39b8f'), g.fillRect(x, h * 0.28, b, h * 0.025);
  (g.fillStyle = '#57524f'), g.fillRect(x, h * 0.305, b, h * 0.695);
  (g.strokeStyle = '#3b3735'), (g.lineWidth = 3);
  for (const k of [0, 1]) { const a = x + b * (0.06 + 0.5 * k); g.strokeRect(a, h * 0.34, b * 0.38, h * 0.32), g.strokeRect(a, h * 0.7, b * 0.38, h * 0.24); }
  g.fillRect(w * 0.5 - 1, h * 0.305, 3, h * 0.695);
  scrawl(g, r, w * 0.14, h * 0.37, w * 0.6, h * 0.07, '#c9c6c2', 2), scrawl(g, r, w * 0.12, h * 0.74, w * 0.26, h * 0.06, '#c9c6c2', 2), scrawl(g, r, w * 0.55, h * 0.72, w * 0.28, h * 0.07, '#d6d3cf', 2);
  (g.fillStyle = 'rgba(150,50,40,.55)'), g.fillRect(w * 0.4, h * 0.48, w * 0.08, h * 0.12);
}
function pillar(g, w, h) {
  ground(g, w, h, '#cdbd9f'); const r = dice(23);
  (g.fillStyle = '#ded9cd'), g.fillRect(w * 0.12, h * 0.55, w * 0.62, h * 0.27);
  for (let k = 0; k < 14; k++) (g.fillStyle = ['#8f8a86', '#5d6470', '#a5574a', '#bdb7ac'][k % 4]), g.fillRect(w * (0.12 + 0.35 * r()), h * (0.55 + 0.25 * r()), w * 0.26, h * 0.018);
  scrawl(g, r, w * 0.1, h * 0.28, w * 0.75, h * 0.12, '#2b2725', 4), scrawl(g, r, w * 0.15, h * 0.87, w * 0.6, h * 0.07, '#2b2725', 2);
}
function owl(g, w, h) {
  ground(g, w, h, '#c2b294'); const r = dice(5); (g.strokeStyle = '#2f2b29'), (g.lineWidth = 3);
  for (const x of [0.34, 0.66]) for (const q of [0.13, 0.045]) g.beginPath(), g.arc(w * x, h * 0.42, w * q, 0, 7), g.stroke();
  g.beginPath(), g.moveTo(w * 0.12, h * 0.9), g.quadraticCurveTo(w * 0.05, h * 0.2, w * 0.5, h * 0.22), g.quadraticCurveTo(w * 0.95, h * 0.2, w * 0.88, h * 0.9), g.stroke();
  scrawl(g, r, w * 0.15, h * 0.05, w * 0.35, h * 0.12, '#b0483c', 3);
}
function shut(g, w, h) {
  ground(g, w, h, '#a89880'); const r = dice(11); (g.fillStyle = '#8d7e69'), g.fillRect(0, 0, w, 6), g.fillRect(w * 0.5, 0, 3, h);
  for (const x of [0.12, 0.52]) (g.strokeStyle = '#2d2927'), (g.lineWidth = 4), [0.34, 0.42, 0.5].forEach((y) => (g.beginPath(), g.ellipse(w * (x + 0.17), h * y, w * 0.15, h * 0.032, 0, 0, 7), g.stroke()));
  scrawl(g, r, w * 0.15, h * 0.66, w * 0.5, h * 0.07, '#6b625a', 2);
}
/** Handles, hinges and knobs on boards the colour of honey, as they hang behind the glass. */
function wares(g, w, h) {
  ground(g, w, h, '#2a221a'); const r = dice(31);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) {
    const x = w * (0.02 + 0.327 * i), y = h * (0.02 + 0.245 * j), a = w * 0.305, b = h * 0.225;
    (g.fillStyle = ['#94703f', '#9f7b48', '#886436'][(i + j) % 3]), g.fillRect(x, y, a, b);
    for (let k = 0; k < 12; k++) { (g.fillStyle = ['#3a2c20', '#8c8478', '#d9c27c'][k % 3]); const tall = k % 2; g.fillRect(x + a * (0.06 + 0.15 * (k % 6)), y + b * (0.12 + 0.45 * Math.floor(k / 6) + 0.06 * r()), tall ? 4 : 9, tall ? b * 0.3 : 5); }
  }
}
const sign = (g, w, h) => {
  ground(g, w, h, '#d9d3b4'), (g.fillStyle = '#5f5a4c'), g.fillRect(0, h * 0.68, w, h * 0.32);
  says(g, 'ΦΡΑΓΚΟΣ - ΚΩΣΤΟΠΟΥΛΟΣ', w / 2, h * 0.36, w * 0.92, 'plain', h * 0.42, '#4a4a3c'), says(g, 'ΣΙΔΗΡΙΚΑ', w / 2, h * 0.85, w * 0.5, 'plain', h * 0.22, '#e6e0c8');
};

const iron = {
  name: 'athinas-h7 iron', at: AT, seed: 11280, levels: 2, gf: 5.2, fh: 3, back: 0, first: 9, paint: CREAM, slab: [0.2, STONE], worn: 0.45,
  ring: [[0, 0.4, 1], [2.1, -9.9, 0], [8.8, -8.7, 0], [10.7, -5.8, 2], [9.4, 1.8, 0]],
  frames: { N: { wall: 0 }, B: { wall: 3 } },
  storeys: { 0: [[10.51, 'blind']], 3: [[7.71, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.2, 0, CREAM, 0.45], ['B', 0, null, -0.8, 5.2, 0, CREAM, 0.5]],
  panes: [['N', 1.1, 2.1, 5.9, 7.5, 0.04, WINDOW, 0, 1, 1], ['N', 4.7, 5.7, 5.9, 7.5, 0.04, WINDOW, 0, 1, 1], ['N', 8.1, 9.1, 5.9, 7.5, 0.04, WINDOW, 0, 1, 1], ['N', 8.05, 9.05, 0.05, 2.75, 0.05, SHOP, SMALL]],
  boxes: [
    ['N', 0, 0.62, -0.8, 5.05, 0, 0.14, CREAM], ['N', 0.72, 0.9, -0.8, 3.6, 0, 0.12, STONE], ['N', 2.2, 2.38, -0.8, 3.6, 0, 0.12, STONE], ['N', 0.66, 2.5, 3.6, 3.78, 0, 0.18, STONE],
    ['N', 0.9, 2.2, -0.8, 0.1, 0, 0.3, 0x9a9184], ['N', 4.08, 4.2, -0.4, 5, 0, 0.14, 0xa79f94], ['N', 4.4, 6.1, 3.5, 3.65, 0, 0.14, STONE],
    ['N', 6.3, 6.42, -0.8, 3, 0, 0.12, 0x3a342e], ['N', 10.35, 10.5, -0.8, 3, 0, 0.12, 0x3a342e],
    ['N', 0, 10.5, 5.05, 5.13, 0, 2.7, TIN], ['N', 0, 10.5, 4.95, 5.2, 2.7, 2.76, 0x6d655c],
    ...[0.2, 2.2, 4.3, 6.4, 8.4, 10.25].map((u) => ['N', u, u + 0.08, 4.93, 5.05, 0, 2.7, 0x35312e]),
    ['N', 0, 10.5, 8.05, 8.3, 0, 0.3, STONE],
  ],
  boards: [['N', 0.9, 2.2, 0.1, 3.6, 0.05, 'athinas-h7 door'], ['N', 0.03, 0.6, 0.3, 3, 0.16, 'athinas-h7 pillar'], ['N', 2.6, 4, 0.3, 2.9, 0.03, 'athinas-h7 owl'], ['N', 4.6, 5.95, 0, 2.75, 0.04, 'athinas-h7 shut'], ['N', 1.05, 2.05, 3.85, 4.85, 0.04, 'athinas-h7 eye'],
    ['N', 6.45, 8, 0.1, 2.85, 0.06, 'athinas-h7 wares', 0.35], ['N', 9.1, 10.33, 0.1, 2.85, 0.06, 'athinas-h7 wares', 0.35], ['N', 6.3, 10.5, 2.95, 3.75, 0.16, 'athinas-h7 sign', 0.15]],
  pictures: {
    'athinas-h7 door': [156, 420, door], 'athinas-h7 pillar': [70, 324, pillar], 'athinas-h7 owl': [154, 286, owl], 'athinas-h7 shut': [150, 300, shut], 'athinas-h7 wares': [186, 330, wares], 'athinas-h7 sign': [500, 95, sign],
    'athinas-h7 eye': [110, 110, (g, w, h) => { ground(g, w, h, '#c2b294'); for (const [q, c] of [[0.48, '#a3947b'], [0.36, '#8a7c66'], [0.29, '#35302c']]) (g.fillStyle = c), g.beginPath(), g.ellipse(w / 2, h / 2, w * q, h * q, 0, 0, 7), g.fill(); }],
  },
  glows: [['N', 8.4, 1.2, 3, 2.4, 1.9, 1]],
  // The trees of this pavement are in full leaf in December, when the game's mulberry stands bare: hence a big tree of the evergreen kind.
  street: [['orange', 'N', 6.8, 5, 1.7]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_25': { 11280: iron } };
