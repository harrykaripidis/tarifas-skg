// The long banded block on Πατησίων, with its short side on the square. Measured on Mapillary 543246947025094, 540642550856584, 123414043501564, 492474849340560, 722709132380307 and 1421942711559579 (February 2022).
// The map draws the edge of the balconies: the walls stand 1 m behind it, so that the concrete bands have room to jut out.
import { BIG, OFFICE, WINDOW, ground, plate, says } from './draw.js';

const AT = [124, -5290];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };

const roller = (g, w, h) => { ground(g, w, h, '#96989a'); (g.fillStyle = '#75787a'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); g.fillRect(0, 0, 4, h), g.fillRect(w - 4, 0, 4, h); };
function travertine(g, w, h) {
  ground(g, w, h, '#ada08c'); const r = dice(23);
  for (let k = 0; k < 90; k++) (g.fillStyle = ['rgba(104,86,70,.2)', 'rgba(205,196,180,.22)', 'rgba(92,72,54,.16)'][k % 3]), g.fillRect(w * r(), h * r() * 0.6, 1 + 4 * r(), h * (0.2 + 0.6 * r()));
  (g.fillStyle = 'rgba(80,66,52,.4)'); for (const x of [0.33, 0.67]) g.fillRect(w * x, 0, 1.5, h); g.fillRect(0, h * 0.5, w, 1.5);
}
function alpha(g, w, h) {
  ground(g, w, h, '#c3c6c8'), (g.fillStyle = '#e4e6e7'), g.fillRect(0, 0, w, h * 0.12), (g.fillStyle = '#23406e'), g.fillRect(w * 0.1, 0, h * 1.05, h);
  const x = w * 0.1 + h * 0.52, y = h * 0.5; (g.strokeStyle = '#eef1f4'), (g.lineWidth = h * 0.06), g.beginPath(), g.arc(x, y, h * 0.34, 0, 7), g.stroke();
  g.beginPath(), g.moveTo(x, y + h * 0.26), g.lineTo(x, y - h * 0.12), g.moveTo(x - h * 0.2, y - h * 0.02), g.lineTo(x, y - h * 0.18), g.lineTo(x + h * 0.2, y - h * 0.02), g.stroke();
  says(g, 'ALPHA BANK', w * 0.58, h * 0.54, w * 0.6, 'plain', h * 0.62, '#23406e', 500);
}
const cash = (back, face, doors) => (g, w, h) => {
  ground(g, w, h, back);
  for (let k = 0; k < 2; k++) {
    const x = w * (0.05 + 0.48 * k), b = w * 0.42; if (doors) shade(g, x, h * 0.05, b, h * 0.93, '#1b8a80', '#0d5c57'), (g.fillStyle = '#e3c62f'), g.fillRect(x + b * 0.3, h * 0.13, b * 0.4, h * 0.05);
    (g.fillStyle = face), g.fillRect(x + b * 0.2, h * 0.3, b * 0.6, h * 0.34), (g.fillStyle = '#1c2a38'), g.fillRect(x + b * 0.28, h * 0.34, b * 0.32, h * 0.13), (g.fillStyle = '#55595c'), g.fillRect(x + b * 0.28, h * 0.52, b * 0.44, h * 0.05);
  }
};
function national(g, w, h) {
  ground(g, w, h, '#d3d6d5'), says(g, 'ΕΘΝΙΚΗ ΤΡΑΠΕΖΑ', w * 0.23, h * 0.54, w * 0.42, 'plain', h * 0.5, '#0c6b66'), says(g, 'NATIONAL BANK', w * 0.77, h * 0.54, w * 0.4, 'plain', h * 0.5, '#0c6b66');
  (g.fillStyle = '#0c7a72'), g.fillRect(w * 0.47, 0, w * 0.08, h), (g.strokeStyle = '#e8efed'), (g.lineWidth = 3), g.beginPath(), g.ellipse(w * 0.51, h * 0.5, w * 0.026, h * 0.28, 0, 0, 7), g.stroke(), (g.fillStyle = '#e8efed'), g.fillRect(w * 0.49, h * 0.44, w * 0.04, h * 0.12);
}
/** The telephone shop: a turquoise band, a dark shop, and a grey front that ends in an arc over it. */
function wind(g, w, h) {
  const m = w / 7.45; ground(g, w, h, '#a9acaf'), shade(g, m * 0.2, h * 0.24, m * 5.2, h * 0.76, '#3a4148', '#15181c');
  const r = dice(9); shade(g, m * 2.6, h * 0.34, m * 2.6, h * 0.56, '#8a6038', '#3b2a1e');
  for (let j = 0; j < 5; j++) { (g.fillStyle = '#2a211b'), g.fillRect(m * 2.6, h * (0.44 + 0.1 * j), m * 2.6, 3); for (let k = 0; k < 17; k++) (g.fillStyle = ['#a88c68', '#b9bcbe', '#4d7f98', '#6b4d38'][Math.floor(4 * r())]), g.fillRect(m * (2.65 + 0.15 * k), h * (0.44 + 0.1 * j) - 9 - 8 * r(), 9, 17); }
  (g.fillStyle = '#2a6fb0'), g.fillRect(m * 0.4, h * 0.8, m * 1.9, h * 0.08), (g.fillStyle = '#4fa6d8'), g.beginPath(), g.arc(m * 2, h * 0.5, m * 0.28, 0, 7), g.fill();
  (g.fillStyle = '#8d9499'); for (const x of [0.15, 2.5, 3.9, 4.5]) g.fillRect(m * x, h * 0.24, 5, h);
  (g.fillStyle = '#1a90b4'), g.fillRect(0, 0, m * 5.1, h * 0.24), (g.fillStyle = 'rgba(190,232,242,.6)'); for (let i = 0; i < 16; i++) for (let j = 0; j < 5; j++) if (i > j) g.fillRect(m * (3.1 + 0.12 * i), h * (0.03 + 0.04 * j), 4, 4);
  says(g, 'www.wind.gr', m * 0.75, h * 0.18, m * 1.1, 'plain', h * 0.05, '#e9f5f8');
  (g.fillStyle = '#a9acaf'), g.beginPath(), g.moveTo(m * 4.7, 0), g.quadraticCurveTo(m * 6.6, h * 0.35, m * 6.1, h), g.lineTo(w, h), g.lineTo(w, 0), g.fill();
  (g.strokeStyle = '#a3262b'), (g.lineWidth = 5), g.beginPath(), g.moveTo(m * 5.35, h * 0.24), g.quadraticCurveTo(m * 6.3, h * 0.5, m * 6.08, h), g.stroke();
  says(g, 'WIND', m * 6.45, h * 0.18, m * 1.5, 'plain', h * 0.13, '#1a7fae', 800), (g.strokeStyle = '#d0392f'), (g.lineWidth = 4), g.beginPath(), g.moveTo(m * 6, h * 0.05), g.quadraticCurveTo(m * 6.2, h * 0.12, m * 6.45, h * 0.06), g.quadraticCurveTo(m * 6.7, h * 0.12, m * 6.95, h * 0.03), g.stroke();
}
function diagnosis(g, w, h) {
  ground(g, w, h, '#cbbfa6'), (g.fillStyle = '#1f7a55'), g.fillRect(w * 0.02, h * 0.12, h * 0.76, h * 0.76), (g.strokeStyle = '#e9ece4'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.03, h * 0.7), g.lineTo(w * 0.05, h * 0.35), g.lineTo(w * 0.07, h * 0.6), g.stroke();
  says(g, 'ΔΙΑΓΝΩΣΗ', w * 0.52, h * 0.53, w * 0.58, 'plain', h * 1.2, '#b3202c', 900), says(g, 'ΥΓΕΙΑΣ', w * 0.91, h * 0.66, w * 0.14, 'plain', h * 0.42, '#1f7a55', 800);
}
/** Bills pasted over each other, none of them to be read. */
function bills(g, w, h) {
  ground(g, w, h, '#b3a084'); const r = dice(31);
  for (let k = 0; k < 10; k++) { const x = (k % 5) * w * 0.2 + 1, y = k < 5 ? 2 : h * 0.5; (g.fillStyle = ['#e2dfd6', '#2b2630', '#d9c64a', '#dcd8cf', '#b06a8c'][(k * 3) % 5]), g.fillRect(x, y, w * 0.18, h * 0.46), (g.fillStyle = 'rgba(120,60,60,.6)'); for (let j = 0; j < 5; j++) g.fillRect(x + 3, y + 5 + j * h * 0.08, w * (0.06 + 0.08 * r()), 3); }
}
const doctor = (line, back, col) => plate(260, 80, back, [[line[0], 0.28, 'plain', 25, col], [line[1], 0.64, 'plain', 25, col]]);

const STONE = 0xada08c, BAND = 0xc6c2b8, GREY = 0x9fa2a3, SLAT = 0x6b3a2e, RUST = 0xb07a34, BEIGE = 0xcbbfa6, L = 37.58, OUT = 1.4;
const floor = [0, 1, 2, 3, 4].map((k) => 5.5 + 3.2 * k);
// Where the band is high there is no railing, and the same rhythm goes through all the storeys.
const high = [[6.4, 8.2], [14, 25], [30.6, 32.5]], low = [[0.4, 6.4], [8.2, 14], [25, 30.6], [32.5, L]];
const bands = floor.slice(1).flatMap((y) => [
  ['W', 0.4, L, y, y + 0.75, 0, OUT, BAND], ...high.map(([a, z]) => ['W', a, z, y + 0.75, y + 1.15, OUT - 0.14, OUT + 0.06, BAND]),
  ...low.flatMap(([a, z]) => [0.84, 1.02].map((s) => ['W', a, z, y + s, y + s + 0.1, OUT - 0.1, OUT - 0.04, SLAT])),
  ['N', 0, 11.2, y, y + 1, 0, OUT, BAND],
]);
const flats = [2, 3, 4].flatMap((k) => { const y = floor[k - 1]; return [['W', 1, 13.6, y + 0.1, y + 2.55, 0.05, WINDOW, 0, 5, k], ['W', 14.6, 24.8, y + 0.1, y + 2.55, 0.05, WINDOW, 0, 4, k], ['W', 25.8, 36.8, y + 0.1, y + 2.55, 0.05, WINDOW, 0, 4, k], ['N', 0.8, 10.6, y + 0.1, y + 2.55, 0.05, WINDOW, 0, 4, k]]; });
const stone = [['W', 0, 1.1, 0, 5.5], ['W', 6.6, 8.5, 0, 5.5], ['W', 12.1, 13.4, 0, 5.5], ['W', 22.4, 26, 0, 2.85], ['W', 22.6, 25.9, 3.6, 5.5], ['W', 29.8, 31.6, 3.6, 5.5], ['W', 33.4, 36.4, 3.6, 5.5], ['W', 17, 20.3, 6.5, 8.7], ['W', 29.2, 31, 6.5, 8.7], ['C', 0, 2.27, 0, 5.5], ['N', 4.1, 5.7, 0, 5.5], ['N', 10.9, 11.95, 0, 5.5]];

const block = {
  name: 'patision-h9 block', at: AT, seed: 30574, levels: 6, gf: 5.5, fh: 3.2, back: 1, first: 1, paint: 0xbfb5a2, slab: [0.2, BAND], worn: 0.4,
  ring: [[-0.8, 9.9, 1], [5.8, -27.1, 1], [7.5, -28.6, 1], [19.3, -26.6, 2], [20.8, -26.4, 2], [20.1, -14.4, 2], [17.2, -13.6, 2], [16.3, -7.9, 2], [19.8, -7.2, 2], [19.2, -2.8, 2], [16.6, -2.9, 2], [14, 11.7, 2], [11.8, 13.2, 0]],
  frames: { W: { wall: 0 }, C: { wall: 1 }, N: { wall: 2 } },
  storeys: { 0: [[L, 'blind']], 1: [[2.27, 'blind']], 2: [[11.97, 'blind']] },
  plain: [['W', 0, null, -0.8, 5.5, 0, GREY], ['C', 0, null, -0.8, 5.5, 0, STONE], ['N', 0, null, -0.8, 5.5, 0, GREY]],
  panes: [
    ...flats,
    ['W', 0.9, 16.9, 6.5, 7.75, 0.04, BIG, OFFICE, 9, 1], ['W', 20.4, 29.1, 6.5, 8.3, 0.04, BIG, OFFICE, 6, 1], ['W', 31.1, 36.9, 6.5, 7.9, 0.04, BIG, OFFICE, 4, 1], ['N', 0.6, 11.2, 6.5, 7.75, 0.04, BIG, OFFICE, 6, 1],
  ],
  boxes: [
    ['W', -0.49, L, 5.5, 6.5, 0, OUT, 0xd2cec3], ['C', -0.67, 2.76, 5.52, 6.48, 0, OUT, 0xd2cec3], ['N', 0, 12.64, 5.5, 6.5, 0, OUT, 0xd2cec3],
    ...bands,
    ['W', 0.4, L - 0.4, 9.2, 18.3, 0, 0.02, 0x857a6c], ['N', 0.2, 11.2, 9.2, 18.3, 0, 0.02, 0x857a6c],
    ['W', 0.4, 20.3, 7.76, 8.68, 0, 0.5, BEIGE], ['N', 0, 11.4, 7.76, 8.68, 0, 0.5, BEIGE],
    ['W', 1.1, 6.6, 2.85, 3.6, 0, 0.3, 0xc3c6c8], ['N', 0.5, 10.9, 2.85, 3.6, 0, 0.3, 0xb4b7b9], ['W', 20.85, 36.4, 2.85, 3.6, 0, 0.3, 0xd3d6d5], ['W', 21.4, 27.2, 3.18, 3.25, 0.3, 0.32, 0xd9b233],
    ['W', 3.5, 6.6, 0, 0.85, 0.05, 0.4, 0xcfd0ce], ['W', 1.5, 2.5, 3.65, 5.2, 0.05, 0.45, 0xd2d1ca], ['W', 4.6, 5.7, 3.65, 4.4, 0.05, 0.45, 0xd2d1ca],
    ['W', 32.6, 34, 6.5, 6.95, 0.5, 1, 0xd8d8d2], ['W', 23.2, 27, -0.1, 0.18, 1.8, 3.2, 0x8a7f72],
    ...[1.7, 2.9].map((u) => ['N', u, u + 0.05, 0, 5.4, 0, 0.06, 0x6f7375]),
  ],
  rails: [['W', 21.3, 22.3, 0, 0.8, 0.8, 'bars', 0xd8a820]],
  cloths: [['W', 28, 36.8, 11.85, 2, 1, RUST], ['W', 0.6, 6.3, 11.85, 2, 0.8, 0xa56a48], ['W', 8.4, 20, 11.85, 1.5, 0.3, 0x8a6a48], ['W', 6.5, 17, 18.25, 1.6, 0.4, RUST], ['W', 18, 29, 18.25, 1.5, 0.3, RUST], ['W', 30, 36.6, 15.05, 1.6, 0.4, 0x9c6b3e]],
  boards: [
    ...stone.map(([f, a, z, y0, y1]) => [f, a, z, y0, y1, 0.03, 'patision-h9 stone', 0]),
    ...[['W', 1.2, 6.55], ['W', 20.9, 22.4], ['W', 26.1, 29.6], ['W', 31.8, 33.2], ['N', 5.8, 10.8]].map(([f, a, z]) => [f, a, z, 3.7, 5.3, 0.04, 'patision-h9 glass', 0]),
    ['W', 1.2, 3.8, 0, 2.8, 0.05, 'patision-h9 roller'], ['W', 3.9, 6.5, 0, 2.8, 0.045, 'patision-h9 roller'], ['W', 20.9, 22.35, 0, 2.8, 0.05, 'patision-h9 roller'], ['W', 26.05, 28, 0, 2.8, 0.05, 'patision-h9 roller'], ['W', 28.1, 30.2, 0, 2.8, 0.05, 'patision-h9 roller'], ['W', 33.8, 36.4, 0, 2.8, 0.05, 'patision-h9 roller'],
    ...[5.8, 7.5, 9.2].map((u) => ['N', u, u + 1.6, 0, 2.8, 0.05, 'patision-h9 roller']),
    ['W', 1.1, 6.6, 2.86, 3.59, 0.33, 'patision-h9 alpha', 0.4], ['N', 5.7, 10.9, 2.86, 3.59, 0.33, 'patision-h9 alpha', 0.4], ['W', 27.4, 36.2, 2.86, 3.59, 0.33, 'patision-h9 national', 0.5],
    ['W', 8.6, 12, 0, 2.8, 0.05, 'patision-h9 cash', 0.15], ['W', 30.3, 32.9, 0, 2.8, 0.06, 'patision-h9 green', 0.3], ['W', 13.4, 20.85, 0, 3.75, 0.08, 'patision-h9 wind', 0.4],
    ['W', 13.5, 20.7, 3.85, 5.3, 0.05, 'patision-h9 vents', 0],
    ['W', 3.2, 13.6, 7.8, 8.64, 0.53, 'patision-h9 diagnosis', 0.4], ['N', 1.2, 9.6, 7.8, 8.64, 0.53, 'patision-h9 diagnosis', 0.4], ['W', 30.8, 36, 8.12, 8.6, 0.3, 'patision-h9 builders', 0],
    ['N', 4.2, 5.6, 0.7, 1.9, 0.06, 'patision-h9 bills', 0], ['C', 0.5, 1.8, 0.7, 1.8, 0.06, 'patision-h9 bills', 0],
    ['W', 9.6, 13, 12.2, 13.25, 1.5, 'patision-h9 bones', 0], ['W', 20.6, 24, 12.25, 13.2, 1.5, 'patision-h9 eyes', 0], ['W', 25.1, 28.4, 12.25, 13.2, 1.5, 'patision-h9 surgeon', 0], ['W', 24.3, 27.2, 15.6, 16.55, 1.5, 'patision-h9 inner', 0], ['W', 21.2, 24.5, 18.7, 19.75, 1.5, 'patision-h9 physio', 0],
  ],
  pictures: {
    'patision-h9 stone': [200, 260, travertine], 'patision-h9 roller': [160, 170, roller], 'patision-h9 alpha': [560, 76, alpha], 'patision-h9 national': [700, 60, national], 'patision-h9 wind': [700, 352, wind], 'patision-h9 cash': [272, 224, cash('#8f9496', '#c9ccce', false)], 'patision-h9 green': [260, 280, cash('#a5a8a9', '#cdd5d4', true)],
    'patision-h9 glass': [300, 120, (g, w, h) => { shade(g, 0, 0, w, h, '#4a5a57', '#222a2a'), (g.fillStyle = 'rgba(200,215,210,.12)'), g.fillRect(w * 0.1, 0, w * 0.18, h), (g.fillStyle = '#7d8283'); for (const x of [0, 0.33, 0.66, 0.985]) g.fillRect(w * x, 0, 5, h); g.fillRect(0, 0, w, 4), g.fillRect(0, h * 0.72, w, 3); }],
    'patision-h9 vents': [360, 74, (g, w, h) => { ground(g, w, h, '#8b8f92'); (g.fillStyle = '#4c5053'); for (const x of [0.01, 0.2, 0.39, 0.76]) for (let y = 5; y < h - 5; y += 6) g.fillRect(w * x, y, w * 0.17, 3.5); }],
    'patision-h9 diagnosis': [660, 54, diagnosis], 'patision-h9 builders': plate(460, 50, '#3a3a3a', [['ΟΙΚΟΔΟΜΙΚΕΣ ΕΠΙΧΕΙΡΗΣΕΙΣ', 0.54, 'plain', 30, '#c9c6be']]), 'patision-h9 bills': [150, 130, bills],
    'patision-h9 bones': doctor(['ΟΡΘΟΠΑΙΔΙΚΟ', 'ΙΑΤΡΕΙΟ'], '#2b2f6e', '#e8e8ee'), 'patision-h9 eyes': doctor(['ΟΦΘΑΛΜΟΛΟΓΙΚΟ', 'ΙΑΤΡΕΙΟ'], '#d5d6d0', '#4c5260'), 'patision-h9 surgeon': doctor(['ΧΕΙΡΟΥΡΓΙΚΟ', 'ΙΑΤΡΕΙΟ'], '#d5d6d0', '#4c5260'), 'patision-h9 inner': doctor(['ΠΑΘΟΛΟΓΙΚΟ', 'ΙΑΤΡΕΙΟ'], '#d9d9d3', '#5a5f68'), 'patision-h9 physio': doctor(['ΙΑΤΡΟΣ ΑΠΟΚΑΤΑΣΤΑΣΗΣ', 'ΦΥΣΙΑΤΡΟΣ'], '#c9ccd4', '#39406e'),
  },
  glows: [['W', 16, 1.4, 3.4, 2.8, 2, 1.2], ['W', 31.6, 1.2, 2.4, 1.6, 2.2, 1.6]],
  street: [
    ['clear', 'W', 27, 4, 3, 'stuff'], ['mulberry', 'W', 5, 6, 0.85], ['mulberry', 'W', 11, 6, 0.85], ['mulberry', 'W', 24.6, 6, 0.8], ['mulberry', 'W', 29.6, 6, 0.85],
    ['bush', 'W', 23.9, 2.5, 1], ['bush', 'W', 26.3, 2.5, 1], ['mulberry', 'N', 3.2, 3.5, 0.9], ['mulberry', 'N', 8.2, 3.5, 0.9],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_5': { 30574: block } };
