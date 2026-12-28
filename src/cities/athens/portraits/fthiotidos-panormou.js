// Φθιώτιδος with Πανόρμου in Αμπελόκηποι. Measured on Mapillary 777126173722999, 448063527335149, 1100338754216058, 1117434835856132 and 293387733008217 (July 2022), 169333868940084, 632976404648018, 560115255842792,
// 580814097092259, 378069617854827, 586787863147187, 776989643489197, 3157793254442988 and 168132295752831 (July 2022), and on 1010010842935661 (January 2022), the only one that shows the side of the white house.
// The photographs lie up to three metres off along the street, so what is on a front is spread over the length that the map gives it.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [2148, -1707];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const scrawl = (g, x, y, w, h, col, seed, thick = 3) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * 0.6); for (let k = 1; k <= 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 9, y + h * r(), x + (w * k) / 9, y + h * r()); g.stroke(); };
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const tag = (back, col, seed) => (g, w, h) => { ground(g, w, h, back), scrawl(g, w * 0.06, h * 0.12, w * 0.88, h * 0.76, col, seed); };

const GREEN = 0x2b8a63, PALE = 0x69a98a;

/** A window of the clothes shop. things: [place 0..1, 'dress' | 'top' | 'rack', colour]; door: where the open door begins. */
const clothes = (things, door) => (g, w, h) => {
  shade(g, 0, 0, w, h, '#d9d8c8', '#a9a89c'), (g.fillStyle = '#6d6a63'), g.fillRect(0, h * 0.93, w, h * 0.07), (g.fillStyle = '#23252a');
  for (let x = w * 0.06; x < w; x += w * 0.13) g.fillRect(x, 4, 8, 13);
  for (const [at, kind, col] of things) {
    const x = w * at, y = h * 0.28;
    if (kind === 'rack') { (g.fillStyle = '#55555a'), g.fillRect(x - 38, h * 0.46, 76, 3); for (let k = 0; k < 8; k++) (g.fillStyle = [col, '#d9d4cc', '#2d2e35'][k % 3]), g.fillRect(x - 36 + k * 9, h * 0.47, 8, h * (0.26 + 0.03 * (k % 3))); continue; }
    (g.fillStyle = '#efe6d8'), g.beginPath(), g.arc(x, y - 13, 8, 0, 7), g.fill(), g.fillRect(x - 9, y + 60, 7, h * 0.4), g.fillRect(x + 3, y + 60, 7, h * 0.4);
    (g.fillStyle = col), g.beginPath(), g.moveTo(x - 21, y), g.lineTo(x + 21, y), g.lineTo(x + 25, y + 34), g.lineTo(x + 14, y + 36), g.lineTo(x + (kind === 'dress' ? 26 : 15), y + (kind === 'dress' ? 118 : 66)), g.lineTo(x - (kind === 'dress' ? 26 : 15), y + (kind === 'dress' ? 118 : 66)), g.lineTo(x - 14, y + 36), g.lineTo(x - 25, y + 34), g.fill();
  }
  if (door) shade(g, w * door, 0, w * (1 - door), h, '#2a2526', '#120f10'), (g.fillStyle = '#c3c5c6'), g.fillRect(w * door, 0, 5, h), g.fillRect(w * door + 12, h * 0.45, 4, h * 0.2);
  (g.strokeStyle = '#c9cbcc'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h);
};
const boutique = {
  name: 'fthiotidos-panormou boutique', at: AT, seed: 19651, levels: 6, gf: 3.8, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xe3bd82, slab: [0.36, 0xeadcb8],
  ring: [[-34.6, -30.2, 0], [-26.9, -42.7, 2], [-15.9, -36, 2], [-13.4, -40, 0], [-0.2, -32, 1], [-10.4, -15.4, 1]],
  frames: { F: { wall: 4 }, S: { wall: 5 } },
  flats: { rail: 'bars', iron: 0x34383a, cloth: GREEN, stripes: false },
  storeys: { 4: [[6, 'flats', { tint: 0xd9a873 }], [11.6, 'flats', { tint: 0xa8573f }], [18.2, 'flats', { tint: 0xd9a873 }], [19.47, 'blind']], 5: [[9.4, 'flats'], [18.8, 'flats', { tint: 0xa8573f }], [28.42, 'flats']] },
  plain: [['F', 0, null, -1.9, 3.8, 0, 0x9b9ea1], ['S', 0, 19.5, -0.8, 3.8, 0, 0xd9a868], ['S', 19.5, null, -1.9, 1.5, 0, 0x8f9194], ['S', 19.5, null, 1.5, 3.8, 0, 0xd9a868]],
  panes: [['S', 13.9, 16, 0, 2.6, 0.05, DOOR], ...[1.6, 4.4, 7.6, 10.6].map((u) => ['S', u, u + 1.3, 1.1, 2.5, 0.05, WINDOW, 0, 1, 1]), ['S', 17.2, 18.6, 1.5, 2.8, 0.05, WINDOW, 0, 1, 1], ['S', 22.4, 23.8, 1.7, 2.9, 0.05, WINDOW, 0, 1, 1], ['S', 25.2, 26.6, 1.7, 2.9, 0.05, WINDOW, 0, 1, 1]],
  boxes: [
    ['S', 0, 28.42, 3.15, 3.42, 0, 0.05, 0x93402f], ['S', 13.4, 16.5, 2.7, 2.9, 0, 0.9, 0xd9b27c], ['S', 19.9, 21.2, 1.5, 2.8, 0, 0.06, 0xcfcabb],
    ...[4, 9, 14, 17.6].map((u) => ['F', u, u + 0.34, 3.12, 3.3, 0, 0.35, 0xd5d5d0]), ['F', 0, 19.47, -1.9, 0.25, 0, 0.06, 0xc9c6be],
    ['F', 0, 18.3, 18.8, 19.1, 0, 1.3, 0xeadcb8], ['S', 0, 28.42, 18.81, 19.09, 0, 1.2, 0xeadcb8], ['F', 11.5, 18.4, 19.1, 21.5, -4, -1.2, 0xb98a63], ['F', 11, 18.8, 21.5, 21.62, -4, 1, 0x3f6b56],
  ],
  rails: [['F', 0, 18.3, 19.1, 0.95, 1.24, 'bars', 0x34383a], ['S', 0, 28.42, 19.1, 0.95, 1.14, 'bars', 0x34383a]],
  cloths: [
    ['F', 0.4, 5.8, 6.6, 1.3, 1, PALE], ['F', 6, 11.4, 6.6, 1.3, 1, PALE], ['F', 11.8, 18.1, 6.6, 2.1, 1.35, GREEN], ['F', 0.3, 11.4, 9.65, 1.9, 1.35, PALE], ['F', 11.8, 18, 9.65, 1.3, 1.1, GREEN], ['F', 11.8, 18, 12.7, 1.2, 1.3, PALE], ['F', 2, 5.6, 18.8, 1.3, 0.8, PALE], ['F', 7, 11.2, 18.8, 1.8, 0.8, GREEN], ['F', 11.8, 18, 18.8, 0.9, 1.3, GREEN],
    ['S', 19.2, 28, 6.6, 1.4, 1.1, GREEN], ['S', 9.8, 18.4, 6.6, 1.3, 1, PALE], ['S', 0.6, 9, 9.65, 1.3, 1, GREEN], ['S', 9.8, 18.4, 15.75, 1.3, 1, 0x35465c],
  ],
  boards: [['F', 1.9, 6.2, 0.3, 2.85, 0.07, 'fthpan w1', 0.35], ['F', 6.9, 11.4, 0.3, 2.85, 0.07, 'fthpan w2', 0.35], ['F', 12.1, 15, 0.3, 2.85, 0.07, 'fthpan w3', 0.35], ['F', 15.7, 18.6, 0.3, 2.85, 0.07, 'fthpan w4', 0.35], ['S', 21.3, 24.2, 0.4, 1.4, 0.05, 'fthpan tagS'], ['F', 0.15, 0.95, 2.6, 2.95, 0.05, 'fthpan plate']],
  pictures: {
    'fthpan w1': [420, 249, clothes([[0.12, 'top', '#d2495a'], [0.34, 'top', '#33363f'], [0.56, 'rack', '#8f3c4c'], [0.82, 'top', '#2d4a78']])],
    'fthpan w2': [430, 244, clothes([[0.1, 'dress', '#d8365f'], [0.28, 'rack', '#d6416c'], [0.5, 'dress', '#c92b52'], [0.64, 'dress', '#dd4a78']], 0.74)],
    'fthpan w3': [260, 229, clothes([[0.17, 'top', '#2f9a55'], [0.42, 'dress', '#37b061'], [0.72, 'dress', '#c3a06d']])],
    'fthpan w4': [260, 229, clothes([[0.2, 'dress', '#6d5a55'], [0.5, 'rack', '#b85a6e'], [0.8, 'top', '#24262c']])],
    'fthpan tagS': [220, 76, tag('#8f9194', '#c8c03c', 31)],
    'fthpan plate': [110, 48, (g, w, h) => { ground(g, w, h, '#2f5f9c'), says(g, 'ΦΘΙΩΤΙΔΟΣ', w / 2, h * 0.5, w * 0.9, 'plain', 18, '#f2f4f6'); }],
  },
  street: [['clear', 'F', 22.7, 8.6, 1.5, 'tree'], ['mulberry', 'F', 21.1, 4, 0.9]],
  glows: [['F', 4, 1.2, 3, 2.4, 1.8, 1], ['F', 9.2, 1.2, 3, 2.4, 1.8, 1], ['F', 15.4, 1.2, 3, 2.6, 1.8, 1]],
};

const PLASTER = 0xb39e88, MARBLE = 0x8d9298;
function curtain(g, w, h) {
  ground(g, w, h, '#3b3a39'), (g.fillStyle = '#5b5a58'), g.fillRect(0, h * 0.26, w, h * 0.12), shade(g, 8, h * 0.4, w - 16, h * 0.58, '#6f7d80', '#39444a');
  (g.fillStyle = '#d9d6cd'), g.fillRect(w * 0.3, h * 0.55, w * 0.2, h * 0.43), g.fillRect(w * 0.56, h * 0.55, w * 0.2, h * 0.43), (g.strokeStyle = '#8f9493'), (g.lineWidth = 4), g.beginPath(); for (let k = 0; k < 6; k++) g.lineTo(w * (k % 2 ? 0.47 : 0.33), h * (0.58 + 0.07 * k)); g.stroke();
  (g.fillStyle = '#4a4b4c'); for (let k = 0; k < 6; k++) g.fillRect(w * 0.58, h * (0.6 + 0.06 * k), w * 0.16, 4);
  (g.strokeStyle = 'rgba(200,200,195,.4)'), (g.lineWidth = 1.5), g.beginPath(); for (let x = -90; x < w; x += 11) g.moveTo(x, h * 0.38), g.lineTo(x + 80, h * 0.56), g.moveTo(x + 80, h * 0.38), g.lineTo(x, h * 0.56); g.stroke();
}
function foods(g, w, h) { // only one word of the sign can be read on the photographs
  ground(g, w, h, '#1d3a72'), says(g, 'ΤΡΟΦΙΜΑ', w * 0.5, h * 0.52, w * 0.34, 'plain', h * 0.5, '#e6b52c'), (g.fillStyle = '#d9a92c');
  for (const x of [0.04, 0.72]) for (let k = 0; k < 7; k++) g.fillRect(w * (x + 0.033 * k), h * 0.3, w * 0.02, h * 0.13), g.fillRect(w * (x + 0.033 * k), h * 0.58, w * 0.018, h * 0.13);
}
const grated = (g, w, h) => { ground(g, w, h, '#2f3032'), (g.strokeStyle = '#a9a8a2'), (g.lineWidth = 2), g.beginPath(); for (let x = -h; x < w; x += 13) g.moveTo(x, 0), g.lineTo(x + h * 0.7, h), g.moveTo(x + h * 0.7, 0), g.lineTo(x, h); g.stroke(), (g.lineWidth = 7), g.strokeRect(0, 0, w, h); };
const garden = {
  name: 'fthiotidos-panormou garden', at: AT, seed: 20793, levels: 6, gf: 5, fh: 3.15, back: 1, first: 1, sun: true, paint: PLASTER, slab: [0.22, 0xbfb4a4], worn: 0.35,
  ring: [[-37.9, 16.5, 2], [-36.9, 15.1, 2], [-40.9, 13.6, 2], [-33.4, 2.4, 2], [-35.8, 0.9, 2], [-30.8, -7.1, 2], [-28.1, -5.7, 0], [-23.9, -12.2, 1], [-14, -6.1, 1], [-30.1, 22.3, 0]],
  frames: { S: { wall: 7 }, F: { wall: 8 }, R: { wall: 8, from: [32.6, 3.4], to: [32.6, 0] }, L: { wall: 8, from: [26.8, 0], to: [26.8, 3.4] } },
  flats: { rail: 'bars', iron: 0x8e8a82, cloth: GREEN, stripes: false },
  storeys: { 7: [[8, 'flats'], [11.62, 'blind']], 8: [[1.5, 'blind'], [6.8, 'flats'], [13, 'flats'], [17.5, 'blind'], [23.8, 'flats'], [27, 'blind'], [32.67, 'flats']] },
  plain: [['S', 0, null, -0.8, 5, 0, 0xc6b8a6], ['F', 0, null, -0.8, 5, 0, 0xa8927a]],
  panes: [
    ['F', 15.2, 17.2, 1.9, 4.4, 0.12, DOOR], ['F', 14.3, 14.9, 2, 4.4, 0.12, WINDOW, 0, 1, 1], ['F', 17.5, 18.1, 2, 4.4, 0.12, WINDOW, 0, 1, 1],
    ...[2.2, 6.2, 10.4, 20, 23.8].map((u) => ['F', u, u + 1.7, 2.65, 4.75, 0.04, WINDOW, 0, 1, 1]), ...[2.4, 6.4, 10.6, 20.2, 24].map((u) => ['F', u, u + 1.4, 0, 2.1, 0.04, WINDOW, 0, 1, 1]),
    ['F', 27.3, 32, 0.1, 3.2, 0.05, BIG, SMALL, 3],
    ...[0, 1, 2, 3].flatMap((k) => [['S', 9.2, 10.7, 6 + 3.15 * k, 7.5 + 3.15 * k, 0.04, WINDOW, 0, 1, k + 1], ['F', 24.7, 26.1, 6 + 3.15 * k, 7.5 + 3.15 * k, 0.04, WINDOW, 0, 1, k + 1]]), ['S', 8.7, 10.2, 2.2, 3.7, 0.04, WINDOW, 0, 1, 1],
  ],
  boxes: [
    ['F', 13.7, 14.3, -0.8, 5, 0, 0.12, MARBLE], ['F', 18.1, 18.7, -0.8, 5, 0, 0.12, MARBLE], ['F', 14.3, 18.1, 4.4, 5, 0, 0.12, MARBLE], ['F', 14.3, 18.1, -0.8, 1.9, 0, 1.1, 0xd4d5d3],
    ...[0, 1, 2, 3, 4, 5, 6].map((k) => ['F', 15.1, 17.3, -0.8, 1.64 - 0.25 * k, 1.1, 1.36 + 0.24 * k, 0xcfcec8]), ['F', 14.8, 15.1, -0.8, 1.2, 1.1, 2.85, 0xc9d0d6], ['F', 17.3, 17.6, -0.8, 1.2, 1.1, 2.85, 0xc9d0d6],
    ['F', 14.3, 15.1, 1.9, 2.8, 0.98, 1.1, 0xc9d0d6], ['F', 17.3, 18.1, 1.9, 2.8, 0.98, 1.1, 0xc9d0d6],
    ['F', 1.8, 12.8, 2.35, 2.57, 0, 1.05, 0xbfb4a4], ['F', 19.5, 26.3, 2.35, 2.57, 0, 1.05, 0xbfb4a4],
    ['F', 26.8, 32.6, -0.8, 0.95, 3.3, 3.42, 0xd6d2c8], ['F', 32.5, 32.62, -0.8, 0.95, 0, 3.3, 0xd6d2c8], ['F', 26.78, 26.9, -0.8, 0.95, 0, 3.3, 0xd6d2c8],
    ...[26.8, 29.7, 32.52].map((u) => ['F', u, u + 0.09, 0.95, 3.3, 3.32, 3.41, 0xe4e4e0]),
    ['S', 0, 11.62, -0.8, 0.6, 0, 0.06, 0xd6cdbf], ['S', 4.3, 5.4, 3, 3.75, 0, 0.42, 0xd9d8d2], ['S', 0.25, 0.55, 4.3, 4.6, 0, 0.2, 0xd9c98e],
  ],
  rails: [['F', 1.8, 12.8, 2.57, 0.95, 1, 'bars', 0x9a978f], ['F', 19.5, 26.3, 2.57, 0.95, 1, 'bars', 0x9a978f], ['F', 0.3, 14.4, 0, 1, 2.9, 'bars', 0xa9aaa6], ['F', 18, 26.6, 0, 1, 2.9, 'bars', 0xa9aaa6], ['F', 26.85, 32.5, 0.95, 1.3, 3.36, 'glass', 0xd3d5d1], ...['R', 'L'].flatMap((f) => [[f, 0, 3.4, 0.95, 2.25, 0.02, 'glass', 0xd3d5d1], ...[0.8, 1.7, 2.5].map((a, k) => (f === 'R' ? [f, a, 3.4, 3.2 + 0.24 * k, 0.24, 0.02, 'glass', 0xd3d5d1] : [f, 0, 3.4 - a, 3.2 + 0.24 * k, 0.24, 0.02, 'glass', 0xd3d5d1]))])],
  cloths: [
    ['F', 22.6, 26.4, 2.3, 1.1, 1.5, GREEN], ['F', 19.6, 22.2, 4.8, 0.7, 1, GREEN],
    ['F', 18, 23.5, 11.1, 0.9, 1.3, GREEN], ['F', 18, 23.5, 14.2, 0.9, 1.3, GREEN], ['F', 27.3, 32.4, 11.1, 1.6, 1.2, GREEN], ['F', 27.3, 32.4, 14.2, 1.3, 1.2, 0x3f7a68], ['F', 27.3, 32.4, 17.3, 1.3, 1.2, GREEN], ['F', 7.2, 12.6, 11.1, 1.2, 1.2, GREEN],
    ['S', 0.3, 3.6, 7.95, 2, 1.3, 0x5f9c7d], ['S', 0.3, 7.6, 11.1, 1.5, 1.3, 0x5b8f78],
  ],
  hedges: [['F', 1.5, 13.2, 1.9, 1], ['F', 19, 24, 1.9, 1.1]],
  boards: [['F', 26.7, 32.7, 3.2, 4.22, 3.5, 'fthpan tent', 0, 3.44], ['S', 0.7, 3.7, 0.9, 4.55, 0.06, 'fthpan curtain', 0.12], ['S', 5.6, 6.7, 1.6, 3.7, 0.06, 'fthpan grate'], ['S', 7, 8.2, 0.9, 3.9, 0.06, 'fthpan grate'], ['F', 27.2, 32.4, 4.3, 4.92, 0.1, 'fthpan foods', 0.25], ['S', 10.3, 11.4, 1.2, 1.8, 0.05, 'fthpan tagB'], ['R', 0.4, 2.6, 0.1, 0.85, 0.06, 'fthpan tagW']],
  pictures: { 'fthpan tent': [300, 60, (g, w, h) => { shade(g, 0, 0, w, h, '#c9cbc7', '#b1b4b1'), (g.fillStyle = '#8f9391'); for (let k = 0; k <= 4; k++) g.fillRect((w * k) / 4 - 1, 0, 2, h); g.fillRect(0, h - 4, w, 4); }], 'fthpan curtain': [240, 292, curtain], 'fthpan grate': [110, 210, grated], 'fthpan foods': [520, 62, foods], 'fthpan tagB': [110, 60, tag('#c6b8a6', '#6d6460', 12)], 'fthpan tagW': [200, 68, tag('#d6d2c8', '#77797a', 45)] },
  street: [['mulberry', 'F', 4.3, 4.2, 0.9], ['mulberry', 'F', 8.2, 4.2, 1], ['plane', 'F', 12.4, 4.3, 1.4], ['plane', 'F', 27.7, 4.4, 1.5], ['orange', 'S', 6.5, 1.4, 1], ['orange', 'S', 12, 1.4, 1.1]],
  glows: [['F', 29.6, 1.8, 2.6, 2.4, 1.8, 0.8]],
};

const TAN = 0xcdb394, SLATE = 0x7d8796, STEEL = 0x5d6266;
function omerta(g, w, h) {
  ground(g, w, h, '#4d565e'), (g.strokeStyle = '#d3202c'), (g.lineWidth = 6), g.beginPath(), g.moveTo(w * 0.5, h * 0.34), g.lineTo(w * 0.48, h * 0.86), g.stroke();
  (g.fillStyle = '#d3202c'), g.beginPath(), g.arc(w * 0.5, h * 0.27, h * 0.1, 0, 7), g.fill(), says(g, 'OMEЯTA', w * 0.5, h * 0.55, w * 0.84, 'slab', h * 0.24, '#f3f2ee'), (g.fillStyle = '#f3f2ee'), g.fillRect(w * 0.137, h * 0.4, 4, h * 0.3);
}
function filters(g, w, h) {
  ground(g, w, h, '#e3e4e2'), (g.fillStyle = '#b9bfbd'), g.beginPath(), g.ellipse(w / 2, h * 0.09, w * 0.1, h * 0.045, 0, 0, 7), g.fill(), (g.fillStyle = '#8d9494'), g.fillRect(w * 0.36, h * 0.18, w * 0.28, 5), (g.fillStyle = '#5a6264'), g.fillRect(w * 0.24, h * 0.27, w * 0.52, 6);
  for (let k = 0; k < 10; k++) { const x = w * (0.08 + 0.175 * (k % 5)), y = h * (k < 5 ? 0.42 : 0.68); (g.fillStyle = '#f7f7f5'), g.fillRect(x, y, w * 0.13, h * 0.16), (g.fillStyle = '#a3aaab'), g.fillRect(x + 5, y + 7, w * 0.05, h * 0.05), g.fillRect(x, y + h * 0.16, w * 0.13, 4), (g.fillStyle = '#c5cacb'), g.fillRect(x + w * 0.075, y + 8, w * 0.045, h * 0.11); }
  (g.strokeStyle = '#c4c6c6'), (g.lineWidth = 8), g.strokeRect(0, 0, w, h);
}
function advert(g, w, h) {
  shade(g, 0, 0, w, h, '#8fb9c4', '#5f8c98'), (g.fillStyle = '#1f73b8'), g.fillRect(w * 0.08, h * 0.12, w * 0.7, h * 0.84), (g.fillStyle = '#f0f4f6'), g.beginPath(), g.arc(w * 0.28, h * 0.24, 10, 0, 7), g.fill(), g.fillRect(w * 0.16, h * 0.35, w * 0.45, 6), g.fillRect(w * 0.16, h * 0.41, w * 0.36, 6);
  (g.fillStyle = '#d9574a'), g.fillRect(w * 0.18, h * 0.52, w * 0.22, h * 0.2), (g.fillStyle = '#e8d43a'), g.beginPath(), g.moveTo(w * 0.08, h * 0.96), g.lineTo(w * 0.42, h * 0.74), g.lineTo(w * 0.78, h * 0.96), g.fill();
}
function cross(g, w, h) { ground(g, w, h, '#16382a'), (g.fillStyle = '#27d06c'), g.fillRect(w * 0.34, h * 0.06, w * 0.32, h * 0.88), g.fillRect(w * 0.06, h * 0.34, w * 0.88, h * 0.32), (g.fillStyle = '#0f4a2a'), g.fillRect(w * 0.45, h * 0.2, w * 0.1, h * 0.6), g.fillRect(w * 0.2, h * 0.45, w * 0.6, h * 0.1); }
const pharmacy = {
  name: 'fthiotidos-panormou pharmacy', at: AT, seed: 27662, levels: 6, gf: 5.7, fh: 3.1, back: 1, first: 1, sun: true, paint: TAN, slab: [0.3, 0xcfcac0], worn: { S: 0.3 },
  ring: [[18.5, 35.4, 2], [14.5, 31.9, 2], [10.9, 35.2, 0], [2.1, 26.5, 1], [9.7, 14.4, 1], [25.5, 29.4, 0]],
  frames: { F: { wall: 3 }, S: { wall: 4 } },
  flats: { rail: 'bars', iron: STEEL, cloth: GREEN, stripes: false },
  storeys: { 3: [[7.2, 'flats'], [14.29, 'flats']], 4: [[8.2, 'flats'], [16.4, 'flats'], [21.79, 'blind']] },
  plain: [['F', 0, 6.8, -0.8, 5.7, 0, SLATE], ['F', 6.8, null, -0.8, 5.7, 0, 0x2c2d30], ['S', 0, 12, -0.8, 5.7, 0, 0xb5946f, 0.4], ['S', 12, null, -0.8, 5.7, 0, SLATE]],
  panes: [
    ['F', 0.5, 6.4, 4.35, 5.35, 0.05, BIG, OFFICE, 3], ['F', 2.7, 4.2, 0, 3.3, 0.05, DOOR], ['F', 7.4, 13.8, 0.1, 3.3, 0.05, BIG, CAFE, 3],
    ['S', 2.2, 5.2, 0.1, 3.3, 0.05, DOOR], ['S', 6.2, 7.9, 1.5, 3, 0.05, WINDOW, 0, 1, 1], ['S', 0.4, 1.7, 1.7, 3, 0.05, WINDOW, 0, 1, 1], ['S', 6.1, 8, 4, 5.65, 0.05, WINDOW, 0, 1, 2], ['S', 2.6, 4.4, 4.2, 5.4, 0.05, WINDOW, 0, 1, 2], ['S', 12.4, 14.9, 4.3, 5.4, 0.05, BIG, OFFICE], ['S', 15.7, 20.4, 4.2, 5.5, 0.05, BIG, OFFICE, 2],
    ...[0, 1, 2, 3].map((k) => ['S', 17.9, 19.9, 6.6 + 3.1 * k, 8.35 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1]),
  ],
  boxes: [
    ['F', 0, 0.4, -0.8, 5.7, 0, 0.15, SLATE], ['F', 2.3, 2.6, -0.8, 3.45, 0, 0.12, SLATE], ['F', 4.3, 4.6, -0.8, 3.3, 0, 0.12, SLATE], ['F', 6.5, 6.85, -0.8, 5.7, 0, 0.2, SLATE], ['F', 6.95, 14, 3.45, 4.35, 0, 0.12, 0xd9d9d5], ['F', 13.95, 14.29, -0.8, 5.7, 0, 0.2, 0x26272a],
    ['S', 0, 2, -0.8, 1.2, 0, 0.07, 0xb9a995], ['S', 5.4, 12, -0.8, 1.2, 0, 0.07, 0xb9a995], ['S', 1.9, 5.5, 3.4, 3.65, 0, 0.8, 0xa58a6b], ['S', 5.5, 8.7, 3.7, 3.92, 0, 0.9, 0xcfcac0], ['S', 12.9, 14.2, 4.1, 4.95, 0.06, 0.5, 0xdcdbd5], ['S', 11.95, 12.1, -0.8, 5.7, 0, 0.1, 0xb9a995],
    // The transformer on its two poles hides half the front and is what one sees first of it.
    ['F', 1.5, 5.4, 13.1, 13.3, 2.62, 2.8, 0x55534e], ['F', 1.5, 5.4, 11.9, 12.05, 2.62, 2.8, 0x55534e], ['F', 2, 4.9, 7.9, 8.1, 2.3, 3.1, 0x4c4d4b], ['F', 2.75, 4.15, 8.1, 9.7, 2.3, 3.1, 0x5f6562], ['F', 2.1, 4.8, 10.4, 10.55, 2.5, 2.9, 0x4c4d4b],
  ],
  rounds: [['F', 2.2, 2.7, 0.19, -0.4, 13.6, 0xa29b8f], ['F', 4.7, 2.7, 0.19, -0.4, 13.6, 0xa29b8f]],
  rails: [['S', 5.5, 8.7, 3.92, 0.95, 0.86, 'bars', STEEL], ['F', 0.8, 13.6, 0.45, 0.95, 4, 'bars', 0x3b4642]],
  cloths: [
    ['F', 0.4, 6.9, 8.5, 1.9, 1.3, GREEN], ['F', 7.5, 13.9, 8.5, 0.9, 1.3, GREEN], ['F', 7.5, 13.9, 11.6, 1.2, 1.3, GREEN], ['F', 0.4, 6.9, 14.7, 1.4, 1.3, PALE], ['F', 7.5, 13.9, 14.7, 1.6, 1.3, GREEN], ['F', 7.5, 13.9, 17.8, 0.9, 1.3, GREEN],
    ['S', 0.4, 7.9, 11.6, 1.3, 1.3, GREEN], ['S', 8.5, 16.1, 11.6, 1.2, 1.3, GREEN], ['S', 8.5, 16.1, 14.7, 1, 1.3, 0x3a7f66], ['S', 0.4, 16.1, 17.8, 0.9, 1.3, 0x3f6f63],
  ],
  boards: [
    ['F', 0.42, 4.6, 3.5, 4.2, 0.16, 'fthpan farm', 0.5], ['F', 4.62, 6.5, 3.3, 4, 0.16, 'fthpan farm2', 0.4], ['F', 0.5, 2.2, 0.4, 3.35, 0.06, 'fthpan advert', 0.2], ['F', 4.75, 6.4, 0, 3.2, 0.06, 'fthpan roll'], ['F', 8.6, 11.5, 3.2, 5.2, 0.17, 'fthpan omerta', 0.4],
    ['F', 0.05, 0.95, 4.5, 5.4, 0.4, 'fthpan cross', 0.9], ['S', 20.75, 21.65, 3.5, 4.4, 0.3, 'fthpan cross', 0.9], ['S', 15.6, 20.5, 1.3, 4.15, 0.07, 'fthpan filters'], ['S', 8.9, 11.6, 1.3, 2.6, 0.05, 'fthpan tagT'], ['S', 12.5, 15.2, 1.6, 2.7, 0.05, 'fthpan tagR'],
  ],
  pictures: {
    'fthpan farm': [480, 80, (g, w, h) => { ground(g, w, h, '#d5d6d3'), says(g, 'Φαρμακείο', w * 0.45, h * 0.5, w * 0.74, 'plain', h * 0.74, '#1f8f4e', 800); }],
    'fthpan farm2': [210, 78, (g, w, h) => { ground(g, w, h, '#d5d6d3'), scrawl(g, w * 0.2, h * 0.3, w * 0.6, h * 0.4, '#1f8f4e', 8, 9); }],
    'fthpan advert': [150, 260, advert], 'fthpan roll': [130, 252, roller('#a9adaf', '#8b8f92')], 'fthpan omerta': [290, 200, omerta], 'fthpan cross': [80, 80, cross], 'fthpan filters': [420, 244, filters],
    'fthpan tagT': [230, 110, tag('#b5946f', '#4b433d', 77)], 'fthpan tagR': [230, 94, tag('#7d8796', '#a8323e', 91)],
  },
  street: [['mulberry', 'F', 12, 3.3, 1.1], ['planter', 'F', 8.6, 3.1], ['planter', 'F', 10.8, 3.1]],
  glows: [['F', 10.5, 1.4, 3, 3, 2, 1.3], ['F', 2.4, 1.2, 2.6, 2, 1.8, 0.9]],
};

const WHITE = 0xe2ddd2, METAL = 0xa7adb5;
function kiosk(g, w, h) {
  ground(g, w, h, '#1b1a1b'); const r = dice(23), c = ['#c23b2e', '#e0b13a', '#3f7fb0', '#d9d4c8', '#4f8f58', '#7d3f7a'];
  for (const [x, a] of [[0.02, 0.13], [0.2, 0.2], [0.66, 0.14], [0.84, 0.14]]) { (g.fillStyle = '#38383a'), g.fillRect(w * x, h * 0.2, w * a, h * 0.76); for (let y = 0.23; y < 0.9; y += 0.095) for (let k = 0; k * 13 < w * a - 12; k++) (g.fillStyle = c[Math.floor(r() * 6)]), g.fillRect(w * x + 4 + k * 13, h * y, 10, h * 0.07); }
  (g.fillStyle = '#6d3a20'), g.fillRect(w * 0.19, h * 0.62, w * 0.22, h * 0.34), (g.fillStyle = '#e4d9c4'), g.fillRect(w * 0.22, h * 0.67, w * 0.16, h * 0.08), shade(g, w * 0.44, h * 0.14, w * 0.2, h * 0.84, '#57504a', '#22201f'), (g.fillStyle = '#c9c6bf'), g.fillRect(w * 0.43, h * 0.1, 5, h * 0.9), g.fillRect(w * 0.645, h * 0.1, 5, h * 0.9), g.fillRect(0, 0, w, h * 0.06);
}
const poster = (g, w, h) => { ground(g, w, h, '#23365e'), shade(g, w * 0.06, h * 0.05, w * 0.88, h * 0.9, '#3a5fa4', '#1d2a4e'), (g.fillStyle = '#e4e8ee'), g.fillRect(w * 0.2, h * 0.2, w * 0.6, 8), g.fillRect(w * 0.2, h * 0.32, w * 0.4, 6), (g.fillStyle = '#c0405a'), g.beginPath(), g.arc(w * 0.5, h * 0.65, w * 0.2, 0, 7), g.fill(); };
const fan = (g, w, h) => { ground(g, w, h, '#d5d6d2'), (g.fillStyle = '#33363a'), g.beginPath(), g.arc(w * 0.42, h * 0.5, h * 0.38, 0, 7), g.fill(), (g.strokeStyle = '#8a8d8f'), (g.lineWidth = 2); for (const a of [0.14, 0.24, 0.34]) g.beginPath(), g.arc(w * 0.42, h * 0.5, h * a, 0, 7), g.stroke(); };
const white = {
  name: 'fthiotidos-panormou white', at: AT, seed: 23242, levels: 6, gf: 4.4, fh: 3.05, back: 1, first: 1, sun: true, paint: WHITE, slab: [0.28, 0xd9d5cb],
  ring: [[24.2, 16.6, 1], [13.8, 6.4, 1], [21.8, -4.3, 0], [30.8, 1.8, 2], [29.8, 3.2, 2], [31.4, 4.8, 0], [30.1, 6.1, 0], [32.4, 8.3, 0]],
  frames: { S: { wall: 0 }, F: { wall: 1 } },
  flats: { rail: 'bars', iron: 0xd3cfc4, cloth: 0xd8d5cb, stripes: false },
  storeys: { 0: [[4.9, 'flats'], [9.7, 'blind'], [14.57, 'flats']], 1: [[6.6, 'flats'], [13.36, 'flats']] },
  plain: [['S', 0, 4.9, -0.8, 4.4, 0, METAL], ['S', 4.9, null, -0.8, 4.4, 0, 0xd9d3c7], ['F', 0, 5.6, -0.8, 4.4, 0, 0xc9c5bb], ['F', 5.6, null, -0.8, 4.4, 0, METAL]],
  panes: [
    ['S', 1.2, 4.3, 1.5, 2.9, 0.05, BIG, SMALL, 4], ['S', 5.8, 7.4, 0, 2.6, 0.05, DOOR], ['S', 10.3, 12, 1.2, 2.6, 0.05, WINDOW, 0, 1, 1], ['S', 12.5, 14.1, 1.2, 2.6, 0.05, WINDOW, 0, 1, 1],
    ...[0, 1, 2, 3].flatMap((k) => [['S', 5.4, 6.3, 5.1 + 3.05 * k, 6.5 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['S', 7.9, 9.1, 5.1 + 3.05 * k, 6.4 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]]),
    ['F', 6.1, 8, 0.7, 2.9, 0.05, SHOP, CAFE], ['F', 8.2, 9.4, 0, 2.9, 0.05, DOOR], ['F', 9.6, 12.7, 0.7, 2.9, 0.05, BIG, CAFE, 2],
  ],
  boxes: [
    ['F', 12.85, 13.43, -0.8, 4.4, 0, 0.12, METAL], ['F', 5.5, 5.95, -0.8, 4.4, 0, 0.12, METAL], ['S', 0, 0.45, -0.8, 4.4, 0, 0.08, METAL], ['S', 0, 4.9, 3.72, 3.76, 0, 0.03, 0x6c7178], ['S', 0, 4.9, 1.3, 1.34, 0, 0.03, 0x6c7178], ['S', 5.5, 7.8, 2.6, 2.8, 0, 0.35, 0xcfc8ba],
    ['S', 3.2, 4.5, 0.2, 1.15, 0.05, 0.5, 0xd5d6d2],
  ],
  rails: [['F', 9.6, 12.8, 0.3, 0.95, 1.7, 'bars', 0xc4c6c4], ['F', 0.5, 9.4, 0.8, 0.95, 4.2, 'bars', 0x3b4642]],
  cloths: [['F', 0.1, 5.3, 4.1, 1, 1.7, 0xc8c6bf, 0.15], ['F', 5.6, 12.9, 4.25, 1.1, 1.7, 0xc4c3bd, 0.15], ['S', 0.5, 4.7, 3.7, 1.3, 1.2, 0x2f8fc4], ['F', 0.3, 6.3, 13.4, 1.3, 1.2, 0xd8d5cb], ['F', 7, 13.1, 10.3, 1, 1.2, 0xd8d5cb]],
  boards: [['F', 0.15, 5.4, 0, 2.95, 0.06, 'fthpan kiosk', 0.3], ['F', 10, 10.9, 1.2, 2.6, 0.09, 'fthpan poster', 0.1], ['F', 11.5, 12.4, 1.2, 2.6, 0.09, 'fthpan poster', 0.1], ['S', 3.22, 4.48, 0.22, 1.13, 0.53, 'fthpan fan'], ['S', 1.1, 3, 0.2, 1.2, 0.05, 'fthpan tagP']],
  pictures: { 'fthpan kiosk': [500, 281, kiosk], 'fthpan poster': [90, 140, poster], 'fthpan fan': [120, 87, fan], 'fthpan tagP': [190, 100, tag('#a7adb5', '#2f6f9e', 64)] },
  street: [['clear', 'F', 7.5, 4.2, 1.5, 'tree'], ['mulberry', 'F', 3.5, 3.1, 1]],
  glows: [['F', 2.7, 1.2, 3, 2.6, 1.9, 1.2], ['F', 9.5, 1.2, 3, 3, 1.9, 1]],
};

const YELLOW = 0xe3c22f;
function tools(g, w, h) {
  ground(g, w, h, '#20262e'); const r = dice(9), c = ['#c9c5bb', '#b8463a', '#d9a63c', '#4c7fae', '#7b8085'];
  for (let y = 0.12; y < 0.6; y += 0.12) for (let x = 0.03; x < 0.6; x += 0.05) (g.fillStyle = c[Math.floor(r() * 5)]), g.fillRect(w * x, h * y, w * 0.04, h * (0.05 + 0.05 * r()));
  for (let k = 0; k < 8; k++) (g.fillStyle = ['#bdb8ab', '#8f8a80', '#c8473c', '#d8d5cc'][k % 4]), g.fillRect(w * (0.03 + 0.07 * k), h * (0.6 + 0.08 * r()), w * 0.055, h * 0.4);
  (g.fillStyle = '#2c62a8'), g.fillRect(w * 0.62, 0, w * 0.36, h), shade(g, w * 0.67, h * 0.06, w * 0.26, h * 0.94, '#3a3d42', '#15171a'), (g.fillStyle = '#2c62a8'), g.fillRect(0, 0, w, h * 0.05), g.fillRect(0, 0, 7, h);
}
const yellow = {
  name: 'fthiotidos-panormou yellow', at: AT, seed: 23234, levels: 6, gf: 4.7, fh: 3.05, back: 1, first: 1, sun: true, paint: 0xe0dacd, slab: [0.26, 0xdedad0],
  ring: [[21.8, -4.3, 1], [28.4, -12.8, 0], [38.4, -4.1, 2], [30.8, 1.8, 0]],
  frames: { F: { wall: 0 }, L: { wall: 0, from: [3.7, 0], to: [3.7, 2.6] }, R: { wall: 0, from: [7.3, 2.6], to: [7.3, 0] } },
  flats: { rail: 'wall', iron: 0xaaa9a4, cloth: YELLOW, stripes: false },
  storeys: { 0: [[5.2, 'flats'], [9.6, 'flats'], [10.76, 'blind']] },
  plain: [['F', 0, null, -0.8, 4.7, 0, 0xbdb8ad]],
  panes: [['F', 7.8, 9.6, 0, 2.9, 0.05, DOOR], ['F', 7.8, 9.6, 3.3, 4.1, 0.05, BIG, SMALL], ['F', 3.9, 7.1, 0.1, 2.8, 0.05, BIG, CAFE, 2]],
  boxes: [['F', 3.65, 7.35, 2.75, 3.1, 2.5, 2.66, 0xb9a678], ['F', 3.65, 7.35, -0.8, 0.12, 0, 2.6, 0x8d8a83], ...[3.65, 5.4, 7.25].map((u) => ['F', u, u + 0.1, 0, 2.8, 2.52, 2.62, 0x9b9d9c]), ['F', 7.4, 7.75, -0.8, 4.7, 0, 0.12, 0x6d6c6a], ['F', 9.65, 10, -0.8, 4.7, 0, 0.12, 0x6d6c6a]],
  rails: [['F', 3.7, 7.3, 0.1, 0.8, 2.57, 'glass', 0x9fa7a4], ['L', 0, 2.6, 0.1, 2.6, 0.02, 'glass', 0x7d8790], ['R', 0, 2.6, 0.1, 0.9, 0.02, 'glass', 0x9fa7a4], ['F', 0.2, 3.2, 0.8, 0.95, 4.2, 'bars', 0x3b4642]],
  cloths: [['F', 0, 3.4, 3.95, 0.6, 1.2, 0xc4745a], ['F', 3.6, 7.4, 4, 0.95, 2.7, 0x5c6470], ['F', 0.3, 5, 7.45, 1.5, 1.2, 0x8d8a86], ['F', 5.4, 9.4, 7.45, 1.5, 1.2, 0x8d8a86], ['F', 0.3, 5, 10.5, 1.8, 1.2, YELLOW], ['F', 5.4, 9.4, 10.5, 1.8, 1.2, YELLOW], ['F', 0.3, 5, 13.55, 1.3, 1.2, YELLOW], ['F', 5.4, 9.4, 13.55, 1.3, 1.2, YELLOW]],
  boards: [['F', 0.1, 3.5, 0, 3.2, 0.06, 'fthpan tools', 0.25], ['F', 0.7, 3.4, 3.98, 4.65, 0.3, 'fthpan iron', 0.25]],
  pictures: { 'fthpan tools': [330, 311, tools], 'fthpan iron': [280, 70, (g, w, h) => { ground(g, w, h, '#e6e7e6'), says(g, 'Σιδηρικά', w / 2, h * 0.32, w * 0.9, 'plain', 27, '#27406e'), says(g, 'Βίδες · Κλειδιά', w / 2, h * 0.73, w * 0.9, 'plain', 20, '#27406e'); }] },
  street: [['mulberry', 'F', 0.7, 4.2, 0.9], ['mulberry', 'F', 6.1, 4.1, 1.05]],
  glows: [['F', 5.5, 1.6, 2.8, 2.6, 1.9, 1.1], ['F', 1.8, 1.2, 2.8, 2, 1.8, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '26_20': { 19651: boutique, 20793: garden, 27662: pharmacy, 23242: white, 23234: yellow } };
