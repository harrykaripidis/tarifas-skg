// Ιερά Οδός with Χαλκιδικής: the empty «Kapsis» store. Measured on Mapillary 693495551844318, 277647704548566, 347213027493274, 3143305892652528 and 712188160154194 (February 2022).
// The map draws the house about a metre too far out: two photographs of each front from different places put its walls 1.5 m and 0.7 m further back.
import { ground, says } from './draw.js';

const AT = [-2119, -662];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const CREAM = 0xe3c79c, PALE = 0xd9cfae, BLUE = 0x86a3b6, BAND = 0x7a90a8, GREY = 0x8d8d8b;

/** Letters that no one can read, as on the shutters: fat strokes with an outline. */
const scrawl = (g, seed, x, y, w, h, n, fill, line, thick) => {
  const b = w / n; g.lineJoin = g.lineCap = 'round';
  for (let k = 0; k < n; k++) for (const [col, wide] of [[line, thick * 1.7], [fill, thick]]) {
    const q = dice(seed + 31 * k), X = () => x + b * (k + 0.05 + 0.9 * q()); q(), (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath(), g.moveTo(x + b * (k + 0.15), y);
    g.bezierCurveTo(X(), y + h * 0.3, x + b * k, y + h * 0.6, x + b * (k + 0.2), y + h), g.quadraticCurveTo(X(), y + h * (0.8 + 0.3 * q()), x + b * (k + 0.85), y + h * (0.55 + 0.4 * q())), g.quadraticCurveTo(X(), y + h * 0.45, x + b * (k + 0.25 + 0.4 * q()), y + h * 0.45), g.lineTo(x + b * (k + 0.9), y + h * 0.12 * q()), g.stroke();
  }
};
const tag = (g, seed, x, y, w, h, col, wide = 3) => {
  const r = dice(seed * 977), n = Math.max(5, Math.round(w / h) * 3); (g.strokeStyle = col), (g.lineWidth = wide), (g.lineJoin = g.lineCap = 'round'), g.beginPath();
  for (let k = 0; k < n; k++) { const a = x + (w * k) / n, b = w / n; g.moveTo(a, y + h * 0.3 * r()), g.bezierCurveTo(a + b * 1.6 * r(), y + h * r(), a - b * 0.4, y + h * (0.6 + 0.4 * r()), a + b * r(), y + h), g.quadraticCurveTo(a + b * 1.5, y + h * r(), a + b * (0.6 + 0.6 * r()), y + h * 0.5 * r()); } g.stroke();
};
/** The empty upper floor shows nothing but the pale sky in its panes, in every photograph by day. */
const sky = (cols, rows) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w * 0.3, h); f.addColorStop(0, '#a9b8c0'), f.addColorStop(0.65, '#c3ccd0'), f.addColorStop(1, '#7c8a90'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(70,82,88,.55)'), g.fillRect(w * 0.1, h * 0.8, w * 0.3, h * 0.2), g.fillRect(w * 0.55, h * 0.87, w * 0.35, h * 0.13);
  (g.fillStyle = '#3d4449'); for (let k = 0; k <= cols; k++) g.fillRect((w * k) / cols - 1.5, 0, 3, h); for (let k = 0; k <= rows; k++) g.fillRect(0, (h * k) / rows - 1.5, w, 3);
};
const slats = (g, w, h) => { ground(g, w, h, '#e4e4e2'); (g.fillStyle = 'rgba(90,95,105,.16)'); for (let y = 6; y < h; y += 9) g.fillRect(0, y, w, 1.5); (g.fillStyle = 'rgba(110,100,85,.18)'), g.fillRect(0, h * 0.9, w, h * 0.1); };

function black(g, w, h) {
  slats(g, w, h), (g.fillStyle = 'rgba(120,195,200,.4)'), g.fillRect(w * 0.04, h * 0.42, w * 0.92, h * 0.45);
  tag(g, 5, w * 0.06, h * 0.05, w * 0.55, h * 0.22, '#b3372f', 7), (g.strokeStyle = '#b3372f'), (g.lineWidth = 8), g.beginPath(), g.moveTo(w * 0.62, h * 0.18), g.lineTo(w * 0.97, h * 0.1), g.stroke(), tag(g, 9, w * 0.62, h * 0.24, w * 0.25, h * 0.08, '#2e3f8c');
  scrawl(g, 23, w * 0.02, h * 0.4, w * 0.94, h * 0.44, 6, '#15161a', '#dfe6e6', 30);
}
function silver(g, w, h) { slats(g, w, h), scrawl(g, 41, w * 0.05, h * 0.4, w * 0.9, h * 0.44, 4, '#d3d5d8', '#17181b', 26), tag(g, 3, w * 0.55, h * 0.3, w * 0.4, h * 0.06, '#2b2c30'), tag(g, 8, w * 0.02, h * 0.88, w * 0.2, h * 0.08, '#444', 2); }
function violet(g, w, h) { slats(g, w, h), tag(g, 31, w * 0.08, h * 0.32, w * 0.4, h * 0.2, '#3b3d52'), tag(g, 12, w * 0.3, h * 0.46, w * 0.6, h * 0.26, '#5557a8', 8), tag(g, 77, w * 0.55, h * 0.3, w * 0.3, h * 0.12, '#4a4f86'); }
function entrance(g, w, h) {
  ground(g, w, h, '#dcdcd9'); (g.fillStyle = '#17181c'); for (const [a, b] of [[0.04, 0.1], [0.26, 0.09], [0.84, 0.09]]) g.fillRect(w * a, h * 0.06, w * b, h * 0.88);
  (g.fillStyle = '#23283f'), g.fillRect(w * 0.5, h * 0.17, w * 0.23, h * 0.83), (g.fillStyle = '#17181c'), g.fillRect(w * 0.1, h * 0.42, w * 0.08, h * 0.12), g.fillRect(w * 0.92, h * 0.42, w * 0.06, h * 0.12), tag(g, 6, w * 0.38, h * 0.05, w * 0.4, h * 0.07, '#33353d', 2);
}
const wall = (seed, loud) => (g, w, h) => {
  ground(g, w, h, '#e3c79c'), (g.fillStyle = 'rgba(120,95,60,.14)'), g.fillRect(0, h * 0.8, w, h * 0.2);
  tag(g, seed, w * 0.08, h * 0.22, w * 0.22, h * 0.26, '#4a4a48'), tag(g, seed + 4, w * 0.5, h * 0.2, w * 0.42, h * 0.1, '#3c3c3c');
  if (loud) tag(g, 19, w * 0.03, h * 0.3, w * 0.33, h * 0.5, '#4c55a5', 7), scrawl(g, 52, w * 0.38, h * 0.32, w * 0.5, h * 0.42, 5, '#d8d5cf', '#1d1d20', 13), tag(g, 90, w * 0.62, h * 0.25, w * 0.32, h * 0.2, '#4c55a5', 6), tag(g, 14, w * 0.6, h * 0.72, w * 0.34, h * 0.06, '#b03a35', 6);
  else tag(g, 63, w * 0.38, h * 0.5, w * 0.55, h * 0.32, '#9a8fb8', 6);
};
function pink(g, w, h) { ground(g, w, h, '#e3c79c'), scrawl(g, 88, w * 0.04, h * 0.12, w * 0.92, h * 0.74, 5, '#c2458c', '#4b2440', 24); }
function gate(g, w, h) { ground(g, w, h, '#8b8880'), tag(g, 21, w * 0.1, h * 0.15, w * 0.8, h * 0.6, '#3b3b3d', 4), (g.fillStyle = '#5c5a55'), g.fillRect(w * 0.49, 0, 3, h), g.fillRect(0, 0, w, 4); }
function blocks(g, w, h) { ground(g, w, h, '#b9b7a8'); const s = h / 3; for (let x = 0; x < w; x += s) for (let y = 0; y < 3; y++) (g.fillStyle = (x / s + y) % 2 < 1 ? '#6d7674' : '#7d8784'), g.fillRect(x + 1.5, y * s + 1.5, s - 3, s - 3); }
function sign(g, w, h) { ground(g, w, h, '#e3cda4'), (g.fillStyle = '#363e6b'), g.fillRect(w * 0.1, h * 0.66, w * 0.4, h * 0.09), says(g, 'Kapsis', w * 0.7, h * 0.48, w * 0.36, 'brush', h * 1.1, '#363e6b'); }
function eye(g, w, h) { ground(g, w, h, '#e3c79c'), (g.fillStyle = '#2a2c30'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.46, 0, 7), g.fill(); }

const ARCH = 2.3, STEPS = 12;
const arch = Array.from({ length: STEPS }, (_, k) => { const y = (ARCH * k) / STEPS, a = Math.sqrt(ARCH ** 2 - (y + ARCH / STEPS / 2) ** 2); return ['V', 2.4 - a, 2.4 + a, 8.5 + y, 8.5 + y + ARCH / STEPS, -0.9, 0.08, CREAM]; });
/** A bay between two pillars: strip of glass, grey hood over it. */
const bays = [['V', 4.8, 10.1], ['V', 11.3, 16.3], ['N', 1.2, 6.9], ['N', 8.1, 13.2], ['N', 14.4, 19.7]];
const kapsis = {
  name: 'iera-odos-h2 kapsis', at: AT, seed: 10577, levels: 2, gf: 4.6, fh: 3.9, back: 0, first: 9, paint: CREAM, slab: [0.2, PALE], worn: 0.25,
  ring: [[12.7, -36.1, 2], [14.1, -38.3, 1], [19.5, -35.2, 2], [18.1, -32.7, 1], [21.2, -30.9, 1], [0.56, -1.5, 1], [-14.66, -10, 2], [4.4, -41.2, 1]],
  frames: { a: { wall: 0 }, b: { wall: 1 }, c: { wall: 2 }, d: { wall: 3 }, N: { wall: 4 }, V: { wall: 5 }, w: { wall: 6 }, s: { wall: 7 } },
  storeys: { 0: [[2.61, 'blind']], 1: [[6.23, 'blind']], 2: [[2.87, 'blind']], 3: [[3.58, 'blind']], 4: [[35.92, 'blind']], 5: [[17.43, 'blind']], 6: [[36.56, 'blind']], 7: [[9.74, 'blind']] },
  plain: ['a', 'b', 'c', 'd', 'N', 'V', 'w', 's'].map((f) => [f, 0, null, -0.8, 4.6, 0, CREAM]),
  boxes: [
    ...arch,
    ...bays.flatMap(([f, a, z]) => [[f, a + 0.2, z - 0.2, 7.35, 7.8, 0, 0.75, GREY], [f, a + 0.45, z - 0.45, 7.8, 8.25, 0, 0.45, 0x9b9b98]]),
    ...bays.slice(0, 3).map(([f, a, z]) => [f, a, z, 3.88, 4.38, 0, 0.16, BAND]),
    ['V', 0, 0.75, -0.8, 8.5, 0, 0.08, CREAM], ['V', 4.15, 4.75, -0.8, 8.5, 0, 0.08, CREAM], ['V', 0.75, 4.15, 3.6, 5, 0, 0.05, BAND], ['V', 0.75, 16.4, -0.8, 0.6, 0, 0.14, 0xcfcdc6],
    ['N', 19.8, 35.92, 8.5, 8.95, -0.3, 0.02, CREAM], ['N', 28.4, 35.92, 8.95, 9.3, -0.3, 0.02, CREAM],
    ['N', 0.9, 31, -0.8, 0.5, 1.7, 1.9, 0xd9c49c], ['N', 0.9, 31, -0.8, 0.3, 0.02, 1.7, 0x5a4c37],
  ],
  rounds: [['V', 17, -0.4, 0.75, -0.8, 8.95, BLUE], ['V', 10.7, 0.05, 0.55, -0.8, 8.95, BLUE], ['N', 7.5, 0.05, 0.6, -0.8, 8.95, BLUE], ['N', 13.8, 0.05, 0.6, -0.8, 8.95, BLUE]],
  hedges: [['N', 1.2, 12, 0.95, 0.8], ['N', 12.6, 23, 0.95, 0.65], ['N', 23.5, 29.6, 0.95, 0.9]],
  boards: [
    ...bays.map(([f, a, z]) => [f, a, z, 5.2, 7.05, 0.04, 'strip']), ['V', 0.85, 4.05, 5.15, 7.9, 0.05, 'tall'], ['N', 22.7, 26.7, 5.25, 7.4, 0.04, 'tall'], ['N', 30.1, 32.1, 5.25, 7.4, 0.04, 'pair'],
    ['V', 0.8, 4.1, 0.6, 3.6, 0.07, 'entrance'], ['V', 4.8, 10.1, 0.6, 3.88, 0.06, 'black'], ['V', 11.3, 16.3, 0.6, 3.88, 0.06, 'silver'], ['N', 1.2, 6.9, 0.3, 3.88, 0.06, 'violet'],
    ['V', 5, 10, 4.45, 5.1, 0.05, 'sign'], ['V', 11.3, 16.3, 4.45, 5.1, 0.05, 'sign'], ['N', 1.6, 6.6, 4.45, 5.1, 0.05, 'sign'],
    ['N', 8.1, 13.2, 0.3, 3.85, 0.04, 'quiet'], ['N', 14.4, 19.7, 0.3, 3.85, 0.04, 'loud'], ['N', 8.1, 13.2, 3.87, 4.4, 0.06, 'blocks'], ['N', 14.4, 19.7, 3.87, 4.4, 0.06, 'blocks'], ['N', 12.65, 13.2, 3.3, 3.87, 0.06, 'block'], ['N', 19.15, 19.7, 3.3, 3.87, 0.06, 'block'],
    ['N', 30, 31.7, 0.3, 2.6, 0.05, 'gate'], ['N', 32.2, 35.6, 0.6, 2.2, 0.05, 'pink'], ['V', 2.15, 2.65, 9.1, 9.6, 0.1, 'eye'],
  ],
  pictures: { strip: [424, 148, sky(5, 2)], tall: [256, 200, sky(4, 3)], pair: [120, 129, sky(2, 2)], entrance: [297, 270, entrance], black: [477, 295, black], silver: [450, 295, silver], violet: [456, 286, violet], sign: [500, 65, sign], quiet: [408, 284, wall(27, false)], loud: [424, 284, wall(35, true)], blocks: [510, 54, blocks], block: [54, 57, blocks], gate: [136, 184, gate], pink: [306, 144, pink], eye: [40, 40, eye] },
  street: [['mulberry', 'V', 10.5, 7.8, 1.1], ['orange', 'V', 3, 7.8, 0.6], ['bush', 'V', 15.6, 7, 0.8], ['bush', 'V', 19, 6, 1.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '9_24': { 10577: kapsis } };
