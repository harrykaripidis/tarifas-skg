// The house at the fork in Ζωγράφου, zografou-h3. Mapillary 1647870566063084 and 803487371919905 (both July 2024, at night).
// Both photographs show the front well behind the line of the map, with a kiosk and a tree before it: that is why the ring is drawn in at the fork.
// The long wall on the avenue is hidden in both, so it has only shutters and no names.
import { BIG, DOOR, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [3182, -128];
const CREAM = 0xe6dcc4, STONE = 0x9a958c, DARK = 0x5d4d47;

/** The glass of the shop: mauve frames, two lit screens and the drinks poster on the left. */
function shop(g, w, h) {
  const m = w / 5.1; ground(g, w, h, '#6d6474');
  const pane = (u, a, top, low) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, top), f.addColorStop(1, low), (g.fillStyle = f), g.fillRect(u * m, h * 0.06, a * m, h * 0.9); };
  pane(0.1, 0.75, '#23282b', '#14181a'), pane(0.95, 1, '#d8c9a4', '#6b5a45'), pane(2.05, 0.95, '#4b4660', '#2b2834'), pane(3.1, 0.75, '#b99c86', '#5f4a3f'), pane(3.95, 1.05, '#3e3a55', '#24222d');
  (g.fillStyle = '#7fae3a'); for (let k = 0; k < 3; k++) g.fillRect((0.32 + 0.11 * k) * m, h * 0.3, 0.05 * m, h * 0.2);
  for (const [u, a, y, b] of [[2.1, 0.85, 0.14, 0.27], [4.05, 0.8, 0.09, 0.6]]) {
    const f = g.createLinearGradient(u * m, 0, (u + a) * m, h * b); f.addColorStop(0, '#2f6bff'), f.addColorStop(0.5, '#8fe6ff'), f.addColorStop(1, '#2a55f0');
    (g.fillStyle = '#1622a8'), g.fillRect(u * m - 4, h * y - 4, a * m + 8, h * b + 8), (g.fillStyle = f), g.fillRect(u * m, h * y, a * m, h * b);
  }
}
/** Round sign: a blue crescent, its lettering cannot be read. */
function swirl(g, w, h) {
  ground(g, w, h, '#e6dcc4'); const c = w / 2, r = h * 0.44;
  (g.fillStyle = '#1d5be0'), g.beginPath(), g.arc(c, h / 2, r, 0, 7), g.fill(), (g.fillStyle = '#58c8f5'), g.beginPath(), g.arc(c - r * 0.12, h * 0.46, r * 0.8, 0, 7), g.fill(), (g.fillStyle = '#e6dcc4'), g.beginPath(), g.arc(c - r * 0.35, h * 0.38, r * 0.76, 0, 7), g.fill();
  ['#35b24a', '#35b24a', '#e2662c', '#e2662c'].forEach((col, k) => ((g.fillStyle = col), g.fillRect(w * (0.14 + 0.13 * k), h * (0.4 - 0.05 * k), w * 0.08, h * 0.13)));
}
function script(g, w, h) {
  ground(g, w, h, '#cfd6e4'), (g.strokeStyle = '#2f86f2'), (g.lineWidth = h * 0.14), (g.lineCap = 'round'), g.beginPath(), g.moveTo(w * 0.06, h * 0.6);
  for (let k = 0; k < 7; k++) g.quadraticCurveTo(w * (0.1 + 0.12 * k), h * (k % 2 ? 0.95 : 0.05), w * (0.17 + 0.12 * k), h * 0.55); g.stroke();
}
function tag(g, w, h) {
  ground(g, w, h, '#e6dcc4'), (g.strokeStyle = '#2a2624'), (g.lineWidth = 5), (g.lineCap = 'round'), g.beginPath();
  g.moveTo(w * 0.1, h * 0.35), g.lineTo(w * 0.24, h * 0.72), g.lineTo(w * 0.33, h * 0.3), g.moveTo(w * 0.36, h * 0.3), g.lineTo(w * 0.66, h * 0.22), g.moveTo(w * 0.5, h * 0.26), g.lineTo(w * 0.52, h * 0.75), g.moveTo(w * 0.68, h * 0.3), g.lineTo(w * 0.78, h * 0.68), g.lineTo(w * 0.93, h * 0.15), g.stroke();
}
function ices(g, w, h) {
  ground(g, w, h, '#f0c21c'); (g.fillStyle = '#8b5a2c'); for (let k = 0; k < 5; k++) g.beginPath(), g.ellipse(w * (0.45 + 0.1 * k), h * (0.45 + 0.1 * (k % 2)), w * 0.035, h * 0.2, 0.5, 0, 7), g.fill();
  for (const x of [0.18, 0.85]) (g.fillStyle = '#c8202c'), g.beginPath(), g.ellipse(w * x, h * 0.45, w * 0.11, h * 0.3, 0, 0, 7), g.fill(), says(g, 'ΚΡΙ ΚΡΙ', w * x, h * 0.46, w * 0.19, 'plain', h * 0.22, '#ffffff', 800);
}
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };

const fork = {
  name: 'zografou-h3 fork', at: AT, seed: 23575, levels: 7, gf: 5, fh: 2.95, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.24, 0xc9c1b0],
  flats: { rail: 'wall', iron: 0x77716a, cloth: false },
  ring: [[16.9, 1.7, 0], [10.2, 7.9, 2], [3.8, 5.8, 2], [4.9, 2.9, 2], [-0.7, -0.6, 2], [-2.7, 3.7, 0], [-14.2, -0.2, 1], [-6.27, -14.72, 1], [2.04, -16.49, 1]],
  frames: { W: { wall: 6 }, N: { wall: 7 }, E: { wall: 8 } },
  storeys: { 6: [[0.4, 'blind'], [8.4, 'flats'], [16, 'flats'], [16.54, 'blind']], 7: [[8.5, 'flats']], 8: [[0.5, 'blind'], [8, 'flats'], [15.6, 'flats'], [23.1, 'flats'], [23.49, 'blind']] },
  plain: [['N', 0, null, -0.8, 5, 0, CREAM], ['W', 0, null, -0.8, 5, 0, CREAM, 0.3], ['E', 0, null, -0.8, 5, 0, STONE]],
  panes: [['W', 1.2, 2.2, 2.2, 4.2, 0.05, WINDOW, 0, 1, 1], ['W', 7, 8.6, 0, 2.6, 0.05, DOOR], ['E', 19.6, 22.8, 0.2, 2.9, 0.05, BIG, SMALL, 2], ['E', 8.6, 10.2, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ['N', 0.3, 5.6, -0.4, 0.16, 0, 1.15, 0xc4beb2], ['N', 0.3, 5.6, 0.16, 0.31, 0, 0.8, 0xc4beb2], ['N', 0.3, 5.6, 0.31, 0.46, 0, 0.45, 0xc4beb2],
    ['N', 0.3, 5.5, 2.98, 3.12, 0, 0.12, DARK], ['N', 5.5, 5.75, -0.4, 4.98, 0, 0.07, DARK],
    ['N', 5.95, 6.95, -0.2, 1.35, 0.3, 0.7, 0xb9b4a8],
    // the kiosk is shut in both photographs, white slats under a dark roof: the game's own is always open and hides the shop
    ['N', 1.3, 3.4, -0.1, 2.55, 1.3, 2.9, 0xe4e5e2], ['N', 1.1, 3.7, 2.55, 2.72, 1.2, 3.5, 0x3a3230],
    ['N', 1.4, 3.6, -0.1, 0.92, 3, 3.6, 0xf0c21c], ['E', 0, 23.49, 3.1, 3.5, 0, 0.12, 0x85807a],
  ],
  cloths: [['N', 0.8, 3.2, 3.5, 1.3, 0.4, 0x4a3b38]],
  boards: [['N', 0.35, 5.45, 0.47, 2.97, 0.06, 'shop', 0.7], ['N', 3.6, 4.9, 3.72, 4.82, 0.12, 'swirl', 0.9], ['N', 3.35, 5.2, 3.16, 3.6, 0.14, 'script', 0.9], ['N', 6.1, 7.2, 2.7, 3.35, 0.03, 'tag'], ['N', 1.42, 3.58, 0.08, 0.88, 3.62, 'ices', 0.15], ['N', 1.35, 3.35, 0.95, 2.5, 2.92, 'slats', 0.5],
    ['E', 1, 4.2, 0, 3, 0.06, 'roller'], ['E', 4.7, 8, 0, 3, 0.06, 'roller'], ['E', 11, 14.6, 0, 3, 0.06, 'roller'], ['E', 15.2, 18.9, 0, 3, 0.06, 'roller']],
  pictures: { shop: [561, 275, shop], swirl: [143, 121, swirl], script: [203, 48, script], tag: [121, 72, tag], ices: [275, 88, ices], roller: [160, 150, roller('#8b8a86', '#62615d')], slats: [200, 155, roller('#eceeed', '#c3c8c9')] },
  glows: [['N', 2.4, 3.9, 2.4, 2, 2.2, 1.2], ['N', 4, 1.3, 3.4, 3, 2.4, 1.6], ['N', 5.4, 0.9, 2.4, 2, 4.4, 1.4]],
  street: [['clear', 'N', 2.4, 2, 2], ['mulberry', 'N', 2.1, 4.5], ['planter', 'N', 5.3, 1.6], ['mulberry', 'E', 13, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '30_26': { 23575: fork } };
