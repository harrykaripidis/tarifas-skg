// Κηφισίας with Μεσσηνίας in Αμπελόκηποι. Mapillary 1471412410027942, 1038519183498897, 581579790386654, 635893511262327, 205425758501751, 831103121367368 (August 2022),
// 4994372320689289, 151616100772138, 552815583046515, 505534201362753 (June 2022) and 268107205460203 (January 2022).
// The cameras on both sides of each front agree that the houses on Κηφισίας stand 1.5 to 2 m further back than the map has them: that is the room for the bank's garden, the hoops and the café's umbrellas.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [2690, -1663];
const slats = (g, x, y, w, h, col, dark, step = 7) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 3; k < y + h; k += step) g.fillRect(x, k, w, 2.5); };
const scrawl = (g, x, y, w, h, col) => { (g.strokeStyle = col), (g.lineWidth = 3), g.beginPath(), g.moveTo(x, y + h * 0.6); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - 0.6)) / 8, y + (k % 2 ? -h * 0.2 : h * 1.2), x + (w * k) / 8, y + h * (0.3 + 0.1 * (k % 4))); g.stroke(); };
const lines = (g, x, y, w, n, step, col) => { g.fillStyle = col; for (let k = 0; k < n; k++) g.fillRect(x, y + k * step, w * (0.6 + 0.13 * ((k * 5) % 4)), step * 0.4); };
const roller = (tag) => (g, w, h) => { ground(g, w, h, '#77777a'), slats(g, 5, h * 0.09, w - 10, h * 0.91, '#96979a', '#6c6d70'), (g.fillStyle = '#a5a6a6'), g.fillRect(0, 0, w, h * 0.09); if (tag) scrawl(g, w * 0.15, h * 0.5, w * 0.65, h * 0.13, '#5c4f86'); };

const YELLOW = '#f0ad16', BLUE = '#3d4796';
const emblem = (g, x, y, a) => { (g.fillStyle = BLUE), g.fillRect(x, y, a, a), (g.strokeStyle = YELLOW), (g.lineWidth = a * 0.08); for (const k of [0.1, 0.36, 0.62]) g.beginPath(), g.moveTo(x + a * (k - 0.06), y + a * 0.3), g.lineTo(x + a * (k + 0.3), y + a * 0.75), g.stroke(); };
const bank = (g, w, h) => { ground(g, w, h, YELLOW), emblem(g, w * 0.39, h * 0.22, h * 0.56); };
const atm = (g, w, h) => {
  ground(g, w, h, '#f2c112'), (g.fillStyle = '#8f9092'), g.fillRect(0, 0, w, h * 0.09), (g.fillStyle = '#c9ccce'), g.fillRect(w * 0.18, h * 0.13, w * 0.64, h * 0.42), (g.fillStyle = '#f4f5f2'), g.fillRect(w * 0.25, h * 0.15, w * 0.5, h * 0.07);
  (g.fillStyle = '#23304a'), g.fillRect(w * 0.27, h * 0.26, w * 0.4, h * 0.14), (g.fillStyle = '#6d7174'), g.fillRect(w * 0.27, h * 0.43, w * 0.4, h * 0.07), (g.fillStyle = BLUE), g.fillRect(w * 0.2, h * 0.58, w * 0.6, h * 0.05);
};
const vents = (g, w, h) => { ground(g, w, h, '#bdbab2'), slats(g, w * 0.12, h * 0.02, w * 0.76, h * 0.2, '#8d8b85', '#54524e', 6), slats(g, w * 0.12, h * 0.68, w * 0.76, h * 0.2, '#8a7f74', '#4a433d', 6), scrawl(g, w * 0.06, h * 0.45, w * 0.85, h * 0.1, '#6a559a'); };

const WOOD = 0x5e3423, KERB = 0x9d978b;
const pickets = (f, a, b, o) => [...Array.from({ length: Math.floor((b - a) / 0.32) }, (_, k) => [f, a + k * 0.32, a + k * 0.32 + 0.17, 0.05, 0.95, o, o + 0.03, WOOD]), [f, a, b, 0.62, 0.7, o - 0.05, o - 0.01, WOOD]];
const hoop = (f, u, w, o, col, h = 0.8) => [[f, u, u + 0.07, -0.4, h, o, o + 0.07, col], [f, u + w - 0.07, u + w, -0.4, h, o, o + 0.07, col], [f, u, u + w, h, h + 0.07, o, o + 0.07, col]];
const MARBLE = 0xbfbcb3, CONCRETE = 0xa7a195, IRON = 0x3b3d40;
const piraeus = {
  name: 'kifisias-messinias bank', at: AT, seed: 4283, levels: 7, gf: 4.3, fh: 3.07, back: 0, first: 1, sun: true, paint: 0xd3cec2, slab: [0.3, CONCRETE],
  flats: { rail: 'wall', iron: 0x464852, cloth: 0x1f7f59, stripes: false },
  ring: [[17, 18.4, 0], [8.1, 31.3, 2], [5.8, 29.8, 2], [3.6, 33, 0], [-6.07, 26.35, 1], [4.98, 10.35, 1]],
  frames: { K: { wall: 4 }, M: { wall: 5 }, a: { wall: 4, from: [3.4, 3.2], to: [3.4, 0.2] }, b: { wall: 4, from: [7.4, 0.2], to: [7.4, 3.2] }, c: { wall: 4, from: [14.8, 3.2], to: [14.8, 0.2] }, d: { wall: 4, from: [0, 0.2], to: [0, 3.2] } },
  storeys: { 4: [[4.3, 'blind'], [11.8, 'flats'], [19.45, 'flats']], 5: [[0.6, 'blind'], [6.7, 'flats'], [12.9, 'flats'], [14.47, 'blind']] },
  plain: [['K', 0, null, -0.8, 4.3, 0, MARBLE], ['M', 0, null, -0.8, 4.3, 0, MARBLE]],
  panes: [['M', 0.4, 2.5, 0, 2.9, 0.05, DOOR], ...[0, 1, 2, 3, 4, 5].map((k) => ['K', 2.9, 4.15, 4.32 + 3.07 * k, 7.35 + 3.07 * k, 0.04, WINDOW, 0, 1, k + 1])],
  boxes: [
    ['K', 0, 19.4, 3.45, 4.15, 0, 0.16, 0xd9d8d2], ['K', 0, 19.4, 3.86, 4.03, 0.16, 0.19, 0xf0ad16], ['M', 2.9, 14.45, 3.45, 4.15, 0, 0.16, 0xd9d8d2], ['M', 2.9, 14.45, 3.86, 4.03, 0.16, 0.19, 0xf0ad16],
    ['K', 5.55, 7.6, 3.2, 4.16, 0.19, 0.42, 0xf0ad16], ['M', 6.6, 8.7, 3.2, 4.16, 0.19, 0.42, 0xf0ad16],
    ...[1, 2, 3, 4, 5].map((k) => ['K', 0, 4.3, 4.3 + 3.07 * k - 0.05, 4.3 + 3.07 * k + 0.25, 0, 0.08, CONCRETE]), ['K', 0, 19.45, 22.72, 22.95, 0, 0.5, CONCRETE], ['M', 0, 14.47, 22.73, 22.94, 0, 0.5, CONCRETE],
    ['K', 0, 3.4, -0.4, 0.1, 0.2, 3.25, KERB], ['K', 7.4, 14.8, -0.4, 0.1, 0.2, 3.25, KERB],
    ...pickets('K', 0, 3.4, 3.2), ...pickets('K', 7.4, 14.8, 3.2), ...pickets('a', 0, 3, 0), ...pickets('b', 0, 3, 0), ...pickets('c', 0, 3, 0), ...pickets('d', 0, 3, 0),
    ...[0.6, 3].flatMap((u) => hoop('K', u, 1.2, 4.4, IRON)), ...[3.4, 6.2, 9.4].flatMap((u) => hoop('M', u, 1.1, 4.1, IRON)),
  ],
  cloths: [['K', 9.6, 12, 7.2, 1.5, 1.5, 0x159362], ['K', 12.3, 19, 7.2, 1.5, 0.7, 0x23805a], ['M', 1, 6.4, 7.2, 1.5, 1.3, 0x2a8a62], ['M', 7, 12.6, 7.2, 1.5, 1.3, 0x2a8a62]],
  boards: [
    ['K', 0.8, 3.75, 0, 3.4, 0.05, 'roller'], ['K', 4.6, 5.4, 1.9, 3.4, 0.05, 'roller'], ['K', 4.6, 5.4, 0, 1.9, 0.1, 'atm', 0.3], ['K', 5.55, 7.5, 0, 3.2, 0.05, 'roller'],
    ['K', 8.3, 9.05, 1.9, 3.4, 0.05, 'roller'], ['K', 8.3, 9.05, 0, 1.9, 0.1, 'atm', 0.3], ['K', 9.2, 11.3, 0, 3.4, 0.05, 'roller'], ['K', 11.95, 15.1, 0, 3.4, 0.05, 'roller'], ['K', 15.8, 18, 0, 3.4, 0.05, 'tagged'], ['K', 18.15, 19.4, 0, 3.4, 0.05, 'vents'],
    ['M', 3.3, 5.5, 0, 3.4, 0.05, 'roller'], ['M', 6.3, 9, 0, 3.2, 0.05, 'roller'], ['M', 9.8, 12.5, 0, 3.4, 0.05, 'tagged'],
    ['K', 5.57, 7.58, 3.22, 4.14, 0.45, 'bank', 0.5], ['M', 6.62, 8.68, 3.22, 4.14, 0.45, 'bank', 0.5],
  ],
  pictures: { roller: [220, 250, roller(false)], tagged: [220, 250, roller(true)], bank: [230, 105, bank], atm: [90, 214, atm], vents: [130, 340, vents] },
  street: [['clear', 'K', 3.7, 4.2, 2.5, 'tree'], ['clear', 'M', 13.5, 4, 3.5, 'stuff'], ['clear', 'K', 0.5, 4, 3, 'stuff'], ['mulberry', 'K', 10.5, 4.1, 0.75], ['bush', 'K', 1.2, 1.9, 1.1], ['bush', 'K', 2.6, 1.2, 0.8], ['bush', 'K', 8.2, 1.7, 1], ['bush', 'K', 10, 1.4, 0.6], ['bush', 'K', 12.8, 1.7, 1], ['mulberry', 'M', 2.9, 3.6, 0.8], ['mulberry', 'M', 8.9, 3.6, 0.9], ['mulberry', 'M', 13, 3.6, 1.1]],
};

const DUSK = 0x6d7482, APRICOT = 0xdfbc8a, CREAM = 0xdccda9;
const tickets = (g, w, h) => {
  ground(g, w, h, '#262a2e'); const m = w / 3.25;
  (g.fillStyle = '#e9e7e1'), g.fillRect(0, 0, m * 0.62, h); for (const [y, col, text, ink] of [[0.2, '#f2f0ea', 'RYANAIR', '#27418c'], [0.29, '#f2f0ea', 'easyJet', '#e2661d'], [0.38, '#cc2230', 'swiss', '#ffffff'], [0.5, '#e8e8ea', '', '#27418c']]) (g.fillStyle = col), g.fillRect(3, h * y, m * 0.62 - 6, h * 0.085), text && says(g, text, m * 0.31, h * (y + 0.045), m * 0.54, 'plain', h * 0.045, ink);
  (g.fillStyle = '#1f6fa8'), g.fillRect(4, h * 0.63, m * 0.62 - 8, h * 0.32), lines(g, m * 0.1, h * 0.7, m * 0.4, 5, 11, '#d3e6f2');
  (g.fillStyle = '#7fa3b5'), g.fillRect(m * 0.75, h * 0.1, m * 1.05, h * 0.24), (g.fillStyle = '#e4e2dc'), g.fillRect(m * 1.05, h * 0.36, m * 0.52, h * 0.44), lines(g, m * 1.1, h * 0.39, m * 0.42, 15, h * 0.026, '#4a4d50'), (g.fillStyle = '#9d3a35'), g.fillRect(m * 0.75, h * 0.6, m * 0.24, h * 0.26), (g.fillStyle = '#4a4440'), g.fillRect(m * 1.9, h * 0.3, m * 0.65, h * 0.5);
  (g.fillStyle = '#29286a'), g.fillRect(m * 2.68, 0, m * 0.57, h); for (const [y, col] of [[0.12, '#8f8fc4'], [0.3, '#c69a80'], [0.45, '#7e7eb8'], [0.6, '#7e7eb8'], [0.75, '#7e7eb8']]) (g.fillStyle = col), g.fillRect(m * 2.72, h * y, m * 0.49, h * 0.11); says(g, 'ΕΙΣΙΤΗΡΙΑ', m * 2.965, h * 0.335, m * 0.46, 'plain', h * 0.032, '#29286a'), says(g, 'TICKETS', m * 2.965, h * 0.375, m * 0.46, 'plain', h * 0.032, '#29286a');
  (g.fillStyle = '#d9d8d2'), g.fillRect(0, h * 0.965, w, h * 0.035);
};
const chemist = (g, w, h) => {
  ground(g, w, h, '#b9c0bf'), slats(g, 6, h * 0.2, w - 12, h * 0.76, '#aeb8b6', '#7d8886', 9), (g.fillStyle = '#4a2420'), g.fillRect(6, 6, w * 0.45, h * 0.2), says(g, 'CAUDALIE', w * 0.3, h * 0.13, w * 0.3, 'plain', h * 0.045, '#e9d9cf'), (g.fillStyle = '#3f4a55'), g.fillRect(w * 0.5, 6, w * 0.46, h * 0.2);
  for (const [x, col] of [[0.5, '#e8d21d'], [0.8, '#e6e8e6']]) (g.fillStyle = col), g.beginPath(), g.arc(w * x, h * 0.45, w * 0.065, 0, 7), g.fill(); (g.fillStyle = '#eef0ee'), g.fillRect(w * 0.7, h * 0.76, w * 0.14, h * 0.15), g.fillRect(w * 0.08, h * 0.64, w * 0.12, h * 0.1);
  (g.fillStyle = '#e3e6e4'); for (const x of [0, 0.33, 0.66, 0.985]) g.fillRect(w * x, 0, 5, h); g.fillRect(0, 0, w, 5);
};
const cross = (g, w, h) => { ground(g, w, h, '#10261b'); for (const [a, col] of [[0.36, '#23d873'], [0.2, '#0f3a22'], [0.12, '#5bffa0']]) (g.fillStyle = col), g.fillRect(w * (0.5 - a / 2), h * (0.24 - a / 2), w * a, h * (0.52 + a)), g.fillRect(w * (0.24 - a / 2), h * (0.5 - a / 2), w * (0.52 + a), h * a); };
const products = (g, w, h) => { ground(g, w, h, '#22272b'), (g.fillStyle = '#c9b78f'), g.fillRect(5, 5, w - 10, h * 0.2); for (let k = 0; k < 18; k++) (g.fillStyle = ['#c2323a', '#e4e2da', '#c95a4c'][k % 3]), g.fillRect(w * (0.1 + 0.055 * (k % 3)), h * (0.34 + 0.1 * Math.floor(k / 3)), w * 0.045, h * 0.075); (g.fillStyle = '#a9bdb2'), g.fillRect(w * 0.36, h * 0.4, w * 0.22, h * 0.52), (g.fillStyle = '#d8d6c4'), g.fillRect(w * 0.62, h * 0.4, w * 0.3, h * 0.52), (g.fillStyle = '#585f6c'), g.fillRect(w * 0.31, 0, 6, h), g.fillRect(0, h * 0.95, w, h * 0.05); };
/** Two photographs fill these windows. One shows a woman's face; here only its colours are left. */
const poster = (a, b, low) => (g, w, h) => { const f = g.createLinearGradient(0, 0, w * 0.3, h); f.addColorStop(0, a), f.addColorStop(0.55, b), f.addColorStop(1, low), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = 'rgba(30,24,20,.5)'); for (let k = 0; k < 4; k++) g.fillRect(0, h * (0.52 + 0.08 * k), w, 4); (g.strokeStyle = '#7d8390'), (g.lineWidth = 9), g.strokeRect(0, 0, w, h); };
const letters = (g, w, h) => { ground(g, w, h, '#6d7482'), says(g, 'φαρμακείο', w * 0.5 + 2, h * 0.5 + 3, w * 0.94, 'plain', h * 0.72, '#3e434d'), says(g, 'φαρμακείο', w * 0.5, h * 0.5, w * 0.94, 'plain', h * 0.72, '#d8dadc'); };
const small = { rail: 'bars', iron: 0xd8cdb4, cloth: 0x1f6b55, stripes: false };
const pharmacy = {
  name: 'kifisias-messinias pharmacy', at: AT, seed: 32282, levels: 6, gf: 4.5, fh: 3.2, back: 1, first: 1, sun: true, paint: APRICOT, slab: [0.24, CREAM], flats: small,
  ring: [[21.9, 7.7, 1], [10.95, -0.05, 1], [17.45, -9.4, 0], [26.3, -2.5, 2], [29.4, -2.1, 0]],
  frames: { M: { wall: 0 }, K: { wall: 1 }, x: { wall: 1, from: [7.3, 0.15], to: [7.3, 1.05] }, y: { wall: 1, from: [7.3, 1.05], to: [7.3, 0.15] } },
  storeys: { 0: [[1.3, 'blind'], [5.3, 'flats'], [8.8, 'blind'], [13.4, 'flats']], 1: [[0.5, 'blind'], [3.8, 'flats'], [7.3, 'blind'], [10.7, 'flats'], [11.38, 'blind']] },
  plain: [['M', 0, null, -0.8, 4.5, 0, DUSK], ['K', 0, 4.1, -0.8, 4.5, 0, 0xc9c3b4], ['K', 4.1, 7.2, -0.8, 4.5, 0, 0xd2cec4], ['K', 7.2, null, -0.8, 4.5, 0, DUSK]],
  panes: [['K', 5.45, 6.8, 0.15, 3.3, 0.05, DOOR], ...[0, 1, 2, 3].flatMap((k) => [['M', 6.1, 7.9, 4.52 + 3.2 * k, 7.68 + 3.2 * k, 0.04, WINDOW, 0, 1, k + 1], ['K', 4.7, 6.4, 4.52 + 3.2 * k, 7.68 + 3.2 * k, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [
    ['M', 0, 13.35, 3.95, 4.15, 0, 0.8, 0x4c4f56], ['K', 0, 7.1, 3.85, 4.1, 0, 0.35, 0x6a6258], ['K', 7.2, 11.38, 4.1, 4.3, 0, 0.7, 0x55585e],
    ['K', 4.15, 5.35, -0.8, 3.85, 0, 0.12, 0xdad7ce], ['K', 6.85, 7.2, -0.8, 3.85, 0, 0.12, 0xdad7ce], ['K', 7.35, 7.75, 0.7, 2.3, 0, 0.1, 0x4d5570], ['M', 9.3, 9.55, 0.5, 2.1, 0, 0.14, 0x2f3238],
    ['x', 0, 0.9, 2.9, 3.8, -0.05, 0.05, 0x10261b], ...[[0.9, 1.7], [4.4, 1.7], [8.6, 1.7]].flatMap(([u, w]) => hoop('K', u, w, 3, 0xd8cda6)),
  ],
  cloths: [['M', 1.5, 5.1, 13.7, 1.4, 0.8, 0x1f6b55], ['M', 9, 13.2, 16.9, 1.6, 1.3, 0x1c5f4d], ['K', 7.5, 10.5, 13.7, 1.4, 1.3, 0x267a60], ['K', 0.7, 3.6, 16.9, 1.4, 0.6, 0x1f6b55]],
  boards: [
    ['K', 0.1, 4.05, 0, 3.55, 0.06, 'tickets', 0.3], ['K', 7.95, 10.8, 0.1, 3.15, 0.06, 'chemist', 0.45], ['K', 7.75, 11.1, 3.25, 3.95, 0.08, 'letters', 0.2], ['x', 0, 0.9, 2.9, 3.8, 0.08, 'cross', 0.9], ['y', 0, 0.9, 2.9, 3.8, 0.08, 'cross', 0.9],
    ['M', 0.9, 4.5, 0.1, 3.3, 0.06, 'products', 0.35], ['M', 5, 9.1, 0.3, 3.3, 0.06, 'field', 0.1], ['M', 9.8, 12.3, 0.3, 3.3, 0.06, 'brown', 0.1],
  ],
  pictures: { tickets: [420, 378, tickets], chemist: [310, 330, chemist], letters: [370, 77, letters], cross: [110, 110, cross], products: [330, 293, products], field: [280, 205, poster('#6b6152', '#a08a5e', '#38313a')], brown: [180, 216, poster('#5a4636', '#b08a6c', '#4a3628')] },
  glows: [['K', 9.4, 1.4, 3.2, 2.6, 2.2, 1.3], ['K', 2.2, 1.4, 3, 2.4, 1.9, 1.2], ['M', 2.7, 1.2, 3, 2.2, 1.9, 1.3]],
  street: [['mulberry', 'K', 0.2, 4.1, 0.9], ['mulberry', 'K', 10.4, 4.1, 0.85], ['cabinet', 'K', -1.3, 4], ['mulberry', 'M', 4.6, 2.1, 0.8], ['mulberry', 'M', 11.8, 2.1, 0.9]],
};

const cola = (g, w, h) => { ground(g, w, h, '#e4e2dc'); for (const x of [0.1, 0.9]) (g.fillStyle = '#c3202b'), g.fillRect(w * (x - 0.09), h * 0.06, w * 0.18, h * 0.88), says(g, 'Coca-Cola', w * x, h * 0.5, w * 0.16, 'brush', h * 0.6, '#fbf3ee'); };
const vet = (g, w, h) => { ground(g, w, h, '#cfd42c'), (g.strokeStyle = '#23412c'), (g.lineWidth = 7), g.beginPath(), g.moveTo(w * 0.36, h * 0.1), g.lineTo(w * 0.5, h * 0.36), g.lineTo(w * 0.64, h * 0.1), g.stroke(); says(g, 'ΙΑΤΡΕΙΟ', w / 2, h * 0.5, w * 0.86, 'plain', h * 0.1, '#23412c'), says(g, 'ΜΙΚΡΩΝ ΖΩΩΝ', w / 2, h * 0.62, w * 0.86, 'plain', h * 0.1, '#23412c'), lines(g, w * 0.2, h * 0.74, w * 0.6, 4, h * 0.055, '#5d6a2c'); };
const PALE = 0xd9d4c8, shades = [[2.9, 6.9], [7.3, 11.3]];
const cafe = {
  name: 'kifisias-messinias cafe', at: AT, seed: 32286, levels: 6, gf: 4.7, fh: 3.1, back: 0, first: 1, sun: true, paint: 0xcfc7b5, slab: [0.24, 0xdeddd6], flats: { rail: 'bars', iron: 0xb9b8b2, cloth: 0x3f5a66, stripes: false },
  ring: [[17.45, -9.4, 1], [24.45, -18.95, 0], [36.3, -9.8, 2], [34.3, -7.2, 2], [31.5, -9.3, 2], [27.1, -3.6, 2], [26.3, -2.5, 0]],
  frames: { K: { wall: 0 }, f: { wall: 0, from: [0, 2.1], to: [11.8, 2.1] }, r: { wall: 0, from: [11.8, 2.1], to: [0, 2.1] } },
  storeys: { 0: [[2.6, 'blind'], [11.84, 'flats']] },
  plain: [['K', 0, 2.6, -0.8, 4.7, 0, 0xd8caa8], ['K', 2.6, null, -0.8, 4.7, 0, PALE]],
  panes: [['K', 3.1, 5.4, 0.1, 3.6, 0.05, BIG, CAFE], ['K', 6.1, 8.4, 0.05, 3.6, 0.05, BIG, CAFE], ['K', 9.5, 11.1, 0.05, 2.1, 0.08, DOOR], ['K', 9.5, 11.1, 2.4, 3.6, 0.08, SHOP, SMALL], ['K', 0.2, 1.2, 0.5, 1.8, 0.04, SHOP, OFFICE], ['K', 0.3, 1.9, 1.95, 4.65, 0.04, WINDOW, 0, 1, 1]],
  boxes: [['K', 9.1, 11.8, -0.8, 4.3, 0, 0.05, 0x858a9a], ['K', 8.5, 9.1, -0.8, 4.4, 0, 0.14, 0xe2dfd6], ['K', 5.45, 6.05, -0.8, 4.4, 0, 0.14, 0xe2dfd6], ['K', 2.6, 3.05, -0.8, 4.4, 0, 0.14, 0xe2dfd6], ['K', 2.3, 2.55, -0.8, 1.3, 0, 3, 0xdedbd2], ['K', 2.6, 11.84, 20.2, 20.45, 0, 1.3, 0xdeddd6]],
  rounds: shades.map(([a, z]) => ['K', (a + z) / 2, 2.1, 0.05, -0.4, 3.2, 0xdcdad4]),
  rails: [['K', 0, 2.25, -0.1, 1.1, 2.9, 'bars', 0x5c6064]],
  cloths: [['K', 2.9, 9, 4.35, 1.1, 0.5, 0xd9d6cc], ...shades.flatMap(([a, z]) => [['f', a, z, 3.2, 1.35, 0.7, 0xe4e2dc], ['r', 11.8 - z, 11.8 - a, 3.2, 1.35, 0.7, 0xe4e2dc]])],
  boards: [...shades.map(([a, z]) => ['K', a, z, 2.2, 2.5, 3.5, 'cola']), ['K', 1.35, 2.2, 0.5, 1.9, 0.06, 'vet']],
  pictures: { cola: [500, 40, cola], vet: [100, 165, vet] },
  hedges: [['K', 2.9, 6.9, 3.8, 0.9], ['K', 7.7, 11, 3.8, 0.9]],
  glows: [['K', 5.8, 1.3, 5, 2.4, 2.2, 1.1]],
};

const sweets = (g, w, h) => {
  ground(g, w, h, '#c9bfa6'); const m = w / 6.3, Y = (y) => h - (y / 3.8) * h; const cells = (y) => { (g.fillStyle = '#4d5355'), g.fillRect(0, Y(y + 0.42), w, 0.42 * m), (g.fillStyle = '#c3b897'); for (let k = 0; k < 8; k++) g.fillRect(w * (0.015 + 0.124 * k), Y(y + 0.33), w * 0.098, 0.24 * m); };
  cells(3.35), cells(2); says(g, 'ΖΑΧΑΡΟΠΛΑΣΤΕΙΟΝ', w * 0.24, Y(3.1), w * 0.36, 'slab', m * 0.24, '#4b3527'), says(g, 'ΧΑΝΜΠΑΛΗ', w * 0.24, Y(2.74), w * 0.38, 'slab', m * 0.42, '#4b3527'), says(g, 'PATISSERIE', w * 0.8, Y(3.1), w * 0.28, 'slab', m * 0.24, '#4b3527'), says(g, 'HANBALI', w * 0.8, Y(2.74), w * 0.3, 'slab', m * 0.42, '#4b3527');
  (g.strokeStyle = '#4b3527'), (g.lineWidth = 5), g.beginPath(), g.arc(w * 0.55, Y(2.95), m * 0.25, 0.2, 2.9), g.stroke(), g.beginPath(), g.moveTo(w * 0.5, Y(2.62)), g.lineTo(w * 0.6, Y(2.62)), g.stroke();
  (g.fillStyle = '#5a6063'), g.fillRect(0, Y(2), w, 2 * m); for (const a of [0.3, 3.3]) { (g.fillStyle = '#211e1c'), g.fillRect(a * m, Y(1.95), 2.65 * m, 1.95 * m), (g.strokeStyle = '#4a4540'), (g.lineWidth = 1.5), g.beginPath(); for (let y = 0; y < 1.9; y += 0.12) g.moveTo(a * m, Y(y)), g.lineTo((a + 2.65) * m, Y(y)); g.stroke(); }
};
const boarded = (g, w, h) => { ground(g, w, h, '#54606b'); for (const [x, a] of [[0.03, 0.45], [0.52, 0.45]]) (g.fillStyle = '#b3bab6'), g.fillRect(w * x, h * 0.03, w * a, h * 0.94), (g.fillStyle = '#4a4f52'), g.beginPath(), g.moveTo(w * (x + 0.05), h * 0.97), g.lineTo(w * (x + 0.12), h * 0.7), g.lineTo(w * (x + 0.2), h * 0.97), g.fill(); (g.fillStyle = '#d8d2c0'), g.fillRect(w * 0.6, h * 0.25, w * 0.2, h * 0.16); };
const POST = 0xdedcd4;
const hanbali = {
  name: 'kifisias-messinias patisserie', at: AT, seed: 4284, levels: 5, gf: 4.4, fh: 3.1, back: 0, first: 1, sun: true, paint: 0xcbc3b1, slab: [0.45, POST], flats: { rail: 'wall', iron: 0x68757f, cloth: 0xc9bfab, stripes: false },
  ring: [[18.1, 16.9, 1], [30.7, 25.4, 2], [25.1, 38, 0], [14, 30.4, 2], [15, 29, 2], [11.4, 26.5, 0]],
  frames: { M: { wall: 0 } }, storeys: { 0: [[3.8, 'flats'], [7.6, 'flats'], [11.4, 'flats'], [15.2, 'flats']] },
  plain: [['M', 0, null, -0.8, 4.4, 0, 0xa69d8a, 0.5]],
  panes: [['M', 0.2, 2.7, 2.6, 4, 0.05, SHOP], ['M', 3.1, 5.4, 2.6, 4, 0.05, SHOP], ['M', 5.9, 8.3, 0, 2.3, 0.05, DOOR]],
  boxes: [['M', 2.75, 3.05, -0.8, 4.4, 0, 0.12, 0xb5ab95], ['M', 5.5, 5.75, -0.8, 4.4, 0, 0.12, 0x5a6063], ['M', 5.75, 8.55, 2.35, 2.55, 0, 0.5, 0x5a6063], ...[0, 3.75, 7.55, 11.35, 15.05].map((u) => ['M', u, u + 0.1, 7.5, 17.1, 1.42, 1.52, POST]), ['M', 0, 15.2, 16.9, 17.15, 0, 1.5, POST]],
  cloths: [0.15, 3.95, 7.75, 11.55].map((u) => ['M', u, u + 3.5, 13.3, 1.6, 1, 0xcbc1ae]),
  boards: [['M', 8.75, 15.05, 0, 3.8, 0.06, 'sweets'], ['M', 0.2, 2.7, 0, 2.45, 0.06, 'boarded'], ['M', 3.1, 5.4, 0, 2.45, 0.06, 'boarded']],
  pictures: { sweets: [630, 380, sweets], boarded: [220, 215, boarded] },
  street: [['mulberry', 'M', 7.4, 2.3, 0.8], ['mulberry', 'M', 13.4, 2.3, 0.8], ['mulberry', 'M', -1.6, 2.3, 1.1]],
};

const crocos = (g, w, h) => { ground(g, w, h, '#262b6c'), says(g, 'CROCOS', w * 0.38, h * 0.54, w * 0.36, 'plain', h * 0.62, '#dfe3f0', 800), says(g, 'medical', w * 0.68, h * 0.54, w * 0.2, 'plain', h * 0.44, '#c3c9e2', 500), (g.fillStyle = '#dfe3f0'), g.beginPath(), g.arc(w * 0.375, h * 0.16, h * 0.07, 0, 7), g.fill(); };
const lattice = (g, w, h) => { ground(g, w, h, '#8f9296'), slats(g, 0, 0, w, h, '#a1a4a7', '#74777a'), (g.fillStyle = '#1d2230'), g.fillRect(6, h * 0.36, w - 12, h * 0.3), (g.fillStyle = '#28408c'), g.fillRect(w * 0.08, h * 0.42, w * 0.2, h * 0.2), (g.fillStyle = '#7c2a30'), g.fillRect(w * 0.45, h * 0.42, w * 0.24, h * 0.2), (g.strokeStyle = 'rgba(200,205,210,.6)'), (g.lineWidth = 1.5), g.save(), g.beginPath(), g.rect(6, h * 0.36, w - 12, h * 0.3), g.clip(), g.beginPath(); for (let x = -h; x < w + h; x += 11) g.moveTo(x, h * 0.36), g.lineTo(x + h * 0.3, h * 0.66), g.moveTo(x + h * 0.3, h * 0.36), g.lineTo(x, h * 0.66); g.stroke(), g.restore(); };
const white = (g, w, h) => { ground(g, w, h, '#23282c'), (g.fillStyle = '#dcdcd8'), g.fillRect(0, h * 0.12, w * 0.72, h * 0.88), (g.strokeStyle = '#b3b3af'), (g.lineWidth = 3), g.strokeRect(w * 0.12, h * 0.2, w * 0.48, h * 0.3), g.strokeRect(w * 0.12, h * 0.58, w * 0.48, h * 0.34), (g.fillStyle = '#dcdcd8'), g.fillRect(w * 0.95, 0, w * 0.05, h), g.fillRect(0, h * 0.1, w, 4); for (const y of [0.3, 0.5, 0.7]) g.fillRect(w * 0.72, h * y, w * 0.28, 4); };
const HALL = 0xd6d6d2;
const medical = {
  name: 'kifisias-messinias medical', at: AT, seed: 4271, levels: 6, gf: 5.2, fh: 3.1, back: 0, first: 9, paint: HALL, slab: [0.2, HALL],
  ring: [[3.6, 33, 2], [0, 38.2, 0], [-9.67, 31.55, 1], [-6.07, 26.35, 0]],
  frames: { K: { wall: 2 } }, storeys: { 2: [[6.32, 'blind']] },
  plain: [['K', 0, null, -0.8, 5.2, 0, 0xaeb2b0]],
  panes: [['K', 0.15, 6.15, 2.75, 4.35, 0.05, BIG, OFFICE, 3], ...[0, 1, 2, 3, 4].map((k) => ['K', 0.2, 6.1, 6 + 3.1 * k, 7.9 + 3.1 * k, 0.05, BIG, OFFICE, 4, k + 1])],
  boxes: [['K', 0, 0.12, -0.8, 20.7, 0, 0.2, 0xe2e2de], ['K', 6.2, 6.32, -0.8, 20.7, 0, 0.2, 0xe2e2de], ['K', 0.12, 6.2, 4.4, 5.15, 0, 0.14, 0x262b6c], ['K', 0.12, 6.2, 2.5, 2.72, 0, 0.14, 0xc6c9c7], ['K', 0, 6.32, 20.7, 21.6, -0.2, 0.2, HALL]],
  boards: [['K', 0.15, 6.17, 4.43, 5.12, 0.17, 'crocos', 0.4], ['K', 0.15, 1.5, 0, 2.45, 0.05, 'white'], ['K', 1.6, 6.1, 0, 2.45, 0.05, 'lattice']],
  pictures: { crocos: [600, 69, crocos], white: [120, 218, white], lattice: [340, 185, lattice] },
  street: [['mulberry', 'K', 5.6, 4.1, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '28_20': { 4283: piraeus, 32282: pharmacy, 32286: cafe, 4284: hanbali, 4271: medical } };
