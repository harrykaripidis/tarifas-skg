// The restaurant at the corner of Λεωφόρος Αλεξάνδρας, one house. Measured on Mapillary 1634049083620421, 297754869116426, 306804581663581 and 405771101420751 (February 2022).
// Seen from both streets the ring of the map is the tall house alone: the low shops stand before it on the pavement, so they are boxes on frames of their own, squeezed to the length of the map's wall.
import { WINDOW, ground, plate, says } from './draw.js';

const AT = [805, -1607];
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const RED = '#b3202c', GREEN = '#2f7d5a';

/** Letters on an arch, as on the board over the restaurant. */
const arch = (g, text, x, y, wide, rise, size, col) => { const n = text.length; for (let k = 0; k < n; k++) { const t = (k + 0.5) / n * 2 - 1; g.save(), g.translate(x + t * wide / 2, y + rise * t * t), g.rotate(t * rise * 4 / wide), says(g, text[k], 0, 0, wide, 'slab', size, col), g.restore(); } };
function restaurant(g, w, h) {
  const m = w / 4.5; ground(g, w, h, '#e9e6de');
  for (const [u, a] of [[0.2, 1.05], [1.4, 1.15], [2.7, 0.95], [3.75, 0.6]]) shade(g, u * m, h * 0.17, a * m, h * 0.77, '#6d6562', '#3a3130'), (g.fillStyle = 'rgba(215,225,228,.18)'), g.fillRect((u + a * 0.55) * m, h * 0.17, a * m * 0.2, h * 0.77);
  (g.fillStyle = '#b98a55'); for (const u of [0.45, 1.75, 3.9]) g.fillRect(u * m, h * 0.7, m * 0.35, h * 0.03), g.fillRect(u * m, h * 0.6, 4, h * 0.33), g.fillRect((u + 0.33) * m, h * 0.7, 4, h * 0.23);
  (g.fillStyle = '#d8792c'), g.fillRect(2.75 * m, h * 0.42, 0.85 * m, h * 0.36), (g.fillStyle = '#f1dfb8'), g.beginPath(), g.ellipse(3.17 * m, h * 0.57, m * 0.3, h * 0.08, 0, 0, 7), g.fill(), (g.fillStyle = '#8c4a24'), g.fillRect(2.98 * m, h * 0.55, m * 0.38, h * 0.04);
  (g.fillStyle = '#f2f1ec'), g.fillRect(0.55 * m, h * 0.36, m * 0.3, h * 0.06), g.fillRect(1.75 * m, h * 0.53, m * 0.45, h * 0.05);
  (g.fillStyle = '#d2382e'); for (let k = 0; k < 3; k++) g.fillRect(1.72 * m, h * (0.36 + 0.045 * k), m * (0.5 - 0.06 * k), h * 0.02);
  (g.fillStyle = '#8b8b86'), g.fillRect(2.45 * m, h * 0.55, 5, h * 0.12);
}
function hair(g, w, h) { // the poster in the window is a face: only its teal ground is kept
  ground(g, w, h, '#dedcd5'); shade(g, w * 0.05, h * 0.22, w * 0.42, h * 0.72, '#4a5a5a', '#1d2424'), shade(g, w * 0.52, h * 0.22, w * 0.42, h * 0.76, '#2c2d2d', '#0e0f10');
  shade(g, w * 0.06, h * 0.48, w * 0.4, h * 0.45, '#5fb5a6', '#123b3c'); (g.strokeStyle = '#35211b'), (g.lineWidth = 6); for (let k = 0; k < 5; k++) g.beginPath(), g.arc(w * (0.16 + 0.05 * k), h * 0.72, h * 0.12, 2.6, 5), g.stroke();
  ground(g, w, h * 0.17, '#1b1d1c'), (g.fillStyle = '#4aa860'), g.fillRect(w * 0.04, h * 0.03, w * 0.12, h * 0.11), says(g, 'HAIR', w * 0.4, h * 0.075, w * 0.35, 'plain', h * 0.075, '#dfe3df'), says(g, 'STYLE', w * 0.75, h * 0.075, w * 0.4, 'plain', h * 0.075, '#d27fa0');
}
function cafe(g, w, h) {
  ground(g, w, h, '#1a1b1c'); for (let k = 0; k < 4; k++) if (k !== 2) shade(g, w * (0.02 + 0.245 * k), h * 0.12, w * 0.225, h * 0.78, '#4b5152', '#191b1c'), (g.fillStyle = 'rgba(200,210,212,.14)'), g.fillRect(w * (0.09 + 0.245 * k), h * 0.12, w * 0.05, h * 0.78);
  shade(g, w * 0.51, h * 0.1, w * 0.225, h * 0.9, '#121314', '#050505');
  (g.fillStyle = '#c9cfb4'); for (const u of [0.12, 0.35, 0.83]) g.fillRect(w * u, h * 0.68, w * 0.07, 5), g.fillRect(w * u, h * 0.54, 4, h * 0.34), g.fillRect(w * (u + 0.065), h * 0.68, 4, h * 0.2);
  (g.fillStyle = '#d6d3ca'), g.fillRect(0, h * 0.94, w * 0.5, h * 0.06), g.fillRect(w * 0.75, h * 0.94, w * 0.25, h * 0.06);
}
const stripes = (g, x, y, w, h) => { (g.fillStyle = 'rgba(178,52,40,.75)'); for (let k = 0; k < 5; k++) g.fillRect(x, y + (h * k) / 5, w, h * 0.1); };
function glassSide(g, w, h) {
  ground(g, w, h, '#eceae4'); ground(g, w, h * 0.2, '#e0a243');
  for (let k = 0; k < 3; k++) { const x = w * (0.03 + 0.325 * k), a = w * 0.29; shade(g, x, h * 0.25, a, h * 0.68, '#93a09c', '#5b4038'), stripes(g, x, h * 0.72, a, h * 0.18); }
  arch(g, 'ΕΣΤΙΑΤΟΡΙΟ', w * 0.5, h * 0.4, w * 0.27, 7, h * 0.06, '#d9542b'), says(g, 'ΤΕΞΑΣ', w * 0.5, h * 0.5, w * 0.2, 'slab', h * 0.06, '#3f9a5c');
}
function street(g, w, h) {
  const m = w / 7.29, Y = (y) => h - (y / 4.2) * h; ground(g, w, h, '#dba452');
  (g.fillStyle = '#efe0bd'), g.fillRect(0, Y(2.95), 2.05 * m, h), g.fillRect(2.3 * m, 0, 0.12 * m, h), g.fillRect(6 * m, 0, 0.16 * m, h);
  shade(g, 0.8 * m, Y(2.6), 1.05 * m, 2.6 * m, '#5a4a3c', '#241d18'), shade(g, 2.6 * m, Y(2.9), 3.2 * m, 2.15 * m, '#8d9794', '#3a302a'), stripes(g, 2.6 * m, Y(1.35), 3.2 * m, 0.55 * m);
  (g.fillStyle = '#f0eee6'), g.fillRect(4.16 * m, Y(2.9), 5, 2.15 * m); (g.fillStyle = '#c98936'), g.fillRect(2.45 * m, Y(0.72), 3.5 * m, h);
  arch(g, 'ΕΣΤΙΑΤΟΡΙΟ', 4.2 * m, Y(2.35), 1.7 * m, 9, 0.2 * m, '#d9542b');
  (g.fillStyle = '#efeadb'), g.fillRect(2.5 * m, Y(3.85), 3.4 * m, 0.72 * m), says(g, 'ΕΣΤΙΑΤΟΡΙΟ - ΨΗΤΟΠΩΛΕΙΟ', 4.2 * m, Y(3.5), 3.1 * m, 'slab', 0.27 * m, '#8f2a2c');
}
function menu(g, w, h) {
  ground(g, w, h, '#eceee6'), says(g, 'το Τέξας', w / 2, h * 0.17, w * 0.85, 'slab', h * 0.2, GREEN);
  (g.fillStyle = '#5b7a6c'); for (let k = 0; k < 6; k++) g.fillRect(w * 0.08, h * (0.34 + 0.085 * k), w * (0.5 + 0.09 * ((k * 2) % 3)), h * 0.035);
  (g.fillStyle = '#b8683a'), g.beginPath(), g.ellipse(w * 0.84, h * 0.66, w * 0.09, h * 0.07, -0.5, 0, 7), g.fill(), (g.fillStyle = GREEN), g.fillRect(0, h * 0.88, w, h * 0.12);
}
function board(g, w, h) {
  ground(g, w, h, '#efede6'), arch(g, 'ΕΣΤΙΑΤΟΡΙΟ', w / 2, h * 0.24, w * 0.9, h * 0.12, h * 0.32, RED), says(g, 'το Τέξας', w * 0.55, h * 0.62, w * 0.5, 'slab', h * 0.25, GREEN);
  (g.fillStyle = RED), g.fillRect(0, h * 0.8, w, h * 0.2), says(g, "Διανομή κατ' οίκον", w / 2, h * 0.9, w * 0.8, 'plain', h * 0.13, '#f3eee6');
}
function dresser(g, w, h) {
  ground(g, w, h, '#e3b27c'), (g.fillStyle = '#2f9a94'), g.fillRect(w * 0.03, h * 0.08, w * 0.08, h * 0.84), says(g, 'ΚΟΜΜΩΤΗΡΙΟ', w * 0.45, h * 0.54, w * 0.6, 'plain', h * 0.5, '#4f7f78');
  (g.strokeStyle = '#6b5a49'), (g.lineWidth = 3), g.beginPath(); for (let k = 0; k < 16; k++) g.lineTo(w * (0.8 + 0.011 * k), h * (0.45 + (k % 2 ? 0.14 : -0.12))); g.stroke();
}
const shutter = (g, w, h) => { ground(g, w, h, '#77594a'); (g.fillStyle = '#5b4338'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const pale = (g, w, h) => { ground(g, w, h, '#d9d8d2'); (g.fillStyle = '#b5b4ae'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); };

const CREAM = 0xdccfa9, SALMON = 0xd9ac93, GREY = 0x5d5a57, SLAB = 0xcdbfa2, IRON = 0x8b9298, OUT = 3, TOP = 10.5;
const small = [['a', 0.3, 1.95], ['b', 9.2, 10.8]];
const texas = {
  name: 'alexandras-h9 texas', at: AT, seed: 7019, levels: 3, gf: 4.4, fh: 3.05, back: 0, first: 1, paint: SALMON, slab: [0.2, SLAB], worn: { M: 0.6, W: 0.4 },
  ring: [[5.2, 1.6, 2], [3.5, 8.4, 1], [-7.5, 5.4, 1], [-5.7, -1.7, 0]],
  frames: {
    E: { wall: 0 }, M: { wall: 1 }, W: { wall: 2 }, A: { wall: 1, from: [0, OUT], to: [11.4, OUT] }, WA: { wall: 1, from: [0, 0], to: [0, OUT] }, EA: { wall: 1, from: [11.4, OUT], to: [11.4, 0] },
    ...Object.fromEntries(small.flatMap(([n, a, z]) => [[n + 0, { wall: 1, from: [a, 0], to: [a, 0.85] }], [n + 1, { wall: 1, from: [z, 0.85], to: [z, 0] }]])),
    c0: { wall: 2, from: [0.9, 0], to: [0.9, 1] }, c1: { wall: 2, from: [6.3, 1], to: [6.3, 0] },
  },
  storeys: { 0: [[6.99, 'blind', { tint: CREAM }]], 1: [[3.3, 'blind', { tint: CREAM }], [8.9, 'blind', { tint: SALMON }], [11.49, 'blind', { tint: 0xd6b06a }]], 2: [[7.29, 'blind', { tint: CREAM }]] },
  plain: [['M', 0, null, -0.8, 4.4, 0, 0xcf9a4c], ['W', 0, null, -0.8, 4.4, 0, 0xcf9440], ['E', 0, null, -0.8, 4.4, 0, 0x8d877c]],
  panes: [
    ...small.flatMap(([, a, z]) => [0, 1].map((k) => ['M', a + 0.25, z - 0.25, 4.45 + 3.05 * k, 6.75 + 3.05 * k, 0.07, WINDOW, 0, 1, k + 1])),
    ['M', 3.7, 5.7, 5.1, 6.6, 0.07, WINDOW, 0, 1, 1], ['M', 6, 7.9, 5.1, 6.6, 0.07, WINDOW, 0, 1, 1],
    ['W', 0.5, 1.7, 5.3, 6.6, 0.07, WINDOW, 0, 1, 1], ['W', 4.6, 6, 4.45, 6.7, 0.07, WINDOW, 0, 1, 1], ['W', 1.6, 3, 7.5, 9.8, 0.05, WINDOW, 0, 1, 2], ['W', 4.2, 5.6, 7.5, 9.8, 0.05, WINDOW, 0, 1, 2],
  ],
  boxes: [
    ['M', 0, 11.49, 4.4, 7.4, 0, 0.04, GREY], ['W', 0, 7.29, 4.4, 7.4, 0, 0.04, GREY],
    ...small.flatMap(([, a, z]) => [0, 1].map((k) => ['M', a, z, 4.22 + 3.05 * k, 4.42 + 3.05 * k, 0, 0.88, SLAB])),
    ['W', 0.9, 6.3, 7.27, 7.47, 0, 1.03, SLAB], ['W', 0.9, 7.25, 4.22, 4.42, 0, 0.7, SLAB], ['W', 0.9, 6.3, TOP - 0.2, TOP, 0, 1.03, SLAB], ['M', 0.3, 1.95, TOP - 0.2, TOP, 0, 0.88, SLAB],
    ['M', 3.3, 11.49, TOP, TOP + 0.35, -0.2, 0.02, SALMON],
    ['M', 2.9, 6.6, TOP, 13.4, -4.6, -1.2, 0xdba58c], ['M', 1.5, 2.9, TOP, 12.1, -4.4, -1.4, 0xd8a08a],
    ['M', 2.1, 2.8, 4.75, 5.3, 0.04, 0.4, 0xd8d8d2], ['M', 3.4, 4, 7.6, 8.1, 0, 0.35, 0xd8d8d2], ['W', 0.1, 0.75, 3, 3.6, 0, 0.35, 0xd8d8d2],
    ['M', 0, 11.4, -0.8, 3.15, 0, OUT - 0.02, 0xd9d5ca], ['M', -0.1, 11.5, 3.15, 3.33, 0, OUT + 0.15, 0x9c5a45],
    ['A', 0, 4.6, -0.8, 0.16, 0, 1.1, 0xa8a196], ['A', 3.5, 4.6, 3.34, 3.7, -0.5, -0.3, 0xe2702a],
    ['A', 4.55, 4.7, -0.8, 3.15, 0, 0.1, 0xe4e1d8], ['A', 6.78, 6.93, -0.8, 3.15, 0, 0.1, 0xe4e1d8],
    ['A', 0.02, 1.32, 3.34, 4.4, -0.3, -0.2, 0xd9d9d2], ['A', 1.36, 3.86, 3.34, 4.12, -0.2, -0.1, 0xd9d9d2], ['A', 4.6, 9.1, 3.34, 4.2, -1.1, -1, 0xc79a69], ['A', 9.2, 11.3, 3.34, 3.95, -0.4, -0.3, 0xc9c5c0],
    ['M', 4.9, 5.6, -0.2, 1.25, 5.6, 5.95, 0x5f7f62],
  ],
  rounds: [['M', 4.45, -0.8, 0.13, TOP, 14.8, 0xc4c8ca], ['M', 5.6, -0.8, 0.11, TOP, 12.1, 0x6d6c69], ['M', 5.6, -0.8, 0.2, 12.1, 12.4, 0x4c4b49], ['A', 8.9, 0.5, 0.2, -0.1, 0.35, 0xa3452f]],
  rails: [
    ...small.flatMap(([n, a, z]) => [0, 1].flatMap((k) => [['M', a, z, 4.42 + 3.05 * k, 0.95, 0.85, 'bars', IRON], [n + 0, 0, 0.85, 4.42 + 3.05 * k, 0.95, 0, 'bars', IRON], [n + 1, 0, 0.85, 4.42 + 3.05 * k, 0.95, 0, 'bars', IRON]])),
    ...[7.47, TOP].flatMap((y) => [['W', 0.9, 6.3, y, 0.95, 1, 'bars', IRON], ['c0', 0, 1, y, 0.95, 0, 'bars', IRON], ['c1', 0, 1, y, 0.95, 0, 'bars', IRON]]),
    ['M', 0.3, 1.95, TOP, 0.95, 0.85, 'bars', IRON], ['W', 4.3, 7.2, 4.42, 0.95, 0.66, 'bars', IRON],
    ['M', 1.4, 7.4, -0.1, 0.95, 7.2, 'bars', 0x22382e], ['A', -0.9, 0, 0, 0.95, 0.9, 'bars', 0xe6e4dd],
  ],
  cloths: [['M', 0.35, 1.9, 6.95, 0.8, 0.5, 0x4b4a49], ['M', 3.6, 5.8, 6.9, 0.9, 0.6, 0x4b4a49], ['M', 5.9, 8, 6.9, 0.9, 0.6, 0x4b4a49], ['M', 9.25, 10.75, 6.95, 0.8, 0.5, 0x4b4a49], ['W', 0.4, 1.8, 6.95, 0.8, 0.5, 0x4b4a49],
    ['A', 0.05, 4.5, 3.1, 0.8, 0.3, 0xddcdb8], ['A', 4.75, 6.75, 3.32, 0.6, 0.25, 0xd5d2c9], ['A', 6.95, 11.4, 3.1, 1.6, 0.5, 0x38393b]],
  boards: [
    ['A', 0.02, 4.52, 0.16, 3, 0.03, 'restaurant', 0.12], ['A', 4.72, 6.76, 0, 2.95, 0.03, 'hair', 0.1], ['A', 6.95, 11.38, 0, 3, 0.03, 'cafe', 0.06], ['WA', 0.02, 2.98, 0, 3.1, 0.03, 'glassSide', 0.15], ['W', 0, 7.27, 0, 4.2, 0.04, 'street', 0.1],
    ['A', 0.02, 1.32, 3.34, 4.4, -0.17, 'menu', 0.15], ['A', 1.36, 3.86, 3.34, 4.12, -0.07, 'board', 0.3], ['A', 4.6, 9.1, 3.34, 4.2, -0.97, 'dresser', 0.1], ['A', 0.1, 4.45, 2.58, 2.8, 0.83, 'skewers', 0.1],
    ['M', 4.1, 5.5, 8.4, 9.7, 0.05, 'pale'], ['M', 6.2, 7.6, 8.4, 9.7, 0.05, 'shutter'],
  ],
  pictures: {
    restaurant: [540, 341, restaurant], hair: [220, 318, hair], cafe: [440, 298, cafe], glassSide: [330, 345, glassSide], street: [690, 397, street], menu: [156, 127, menu], board: [300, 94, board], dresser: [420, 80, dresser],
    skewers: plate(520, 27, '#ddcdb8', [['ΣΟΥΒΛΑΚΙΑ      το ΤΕΞΑΣ      ΣΟΥΒΛΑΚΙΑ', 0.54, 'slab', 22, '#b0453f']]), pale: [110, 102, pale], shutter: [110, 102, shutter],
  },
  glows: [['A', 2.2, 1.2, 3, 2.4, 2, 1.2]],
  street: [['clear', 'M', 2, 2, 3.5], ['clear', 'M', 6, 2, 3.5], ['clear', 'M', 10, 2, 3], ['mulberry', 'M', 7.9, 7, 1.5], ['mulberry', 'W', 8.6, 0.9, 0.8], ['bush', 'A', 8.9, 0.5, 0.35]],
};

export const PORTRAITS = { '21_20': { 7019: texas } };
