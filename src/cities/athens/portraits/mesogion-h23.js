// Μεσογείων with Μιχαλακοπούλου, the long block with the arcade. Measured on Mapillary 615777619492094, 535706234315206, 1134960440378680, 985585722373796 and 1155190238624493 (December 2021),
// and on 246173971050007, 542561280219675, 1315769222265805, 372779198021007 and 507313787412499 (November 2021).
// The photographs place the house up to 3 m off the map along Μεσογείων: the shops are counted from the ends of the house, not from those of the map's wall.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, ground, says } from './draw.js';

const AT = [2777, -1324];
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const strokes = (g, x, y, wide, n, h, col) => { g.fillStyle = col; for (let k = 0; k < n; k++) g.fillRect(x + (wide * k) / n, y, (wide / n) * (0.5 + 0.35 * ((k * 7) % 3) / 2), h); };

function candles(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#2a3192'), f.addColorStop(0.5, '#4a2f8e'), f.addColorStop(1, '#5a2c86'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#1f2f96'), g.fillRect(0, 0, w * 0.14, h * 0.62); (g.fillStyle = '#f0cf3a');
  for (let k = 0; k < 12; k++) g.beginPath(), g.arc(w * 0.07 + Math.cos(k * 0.5236) * h * 0.25, h * 0.31 + Math.sin(k * 0.5236) * h * 0.25, 3, 0, 7), g.fill();
  says(g, '1', w * 0.07, h * 0.32, w * 0.05, 'slab', h * 0.36, '#f4f2ee');
  says(g, 'ΚΕΡΙΑ - ΛΑΜΠΕΣ', w * 0.56, h * 0.25, w * 0.6, 'slab', h * 0.34, '#f0cf3a');
  says(g, 'ΠΩΛΗΣΗ ΛΙΑΝΙΚΗΣ ΣΕ ΤΙΜΕΣ ΧΟΝΔΡΙΚΗΣ', w * 0.57, h * 0.54, w * 0.78, 'plain', h * 0.14, '#f1eef4');
  (g.fillStyle = '#6d2a88'), g.fillRect(0, h * 0.68, w, h * 0.32), says(g, 'ΠΑΡΑΦΙΝΕΛΑΙΑ - ΚΕΡΙΑ - ΛΑΜΠΕΣ - ΜΟΣΧΟΛΙΒΑΝΑ', w * 0.5, h * 0.84, w * 0.94, 'plain', h * 0.22, '#f4f0f6');
}
function goods(g, w, h) {
  ground(g, w, h, '#2b62a8'); for (let k = 0; k < 14; k++) (g.fillStyle = ['#c8433c', '#d9dde0', '#5fa3cf', '#e2b63d'][k % 4]), g.fillRect(w * (0.02 + 0.07 * k), h * (0.2 + 0.12 * (k % 3)), w * 0.045, h * 0.5);
}
function bikes(g, w, h) {
  ground(g, w, h, '#25262a'); const c = w / 2; g.lineWidth = 3;
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) (g.strokeStyle = k < 2 ? '#b3323a' : '#70747c'), g.beginPath(), g.moveTo(c + s * 34, h * (0.36 + 0.1 * k)), g.bezierCurveTo(c + s * 80, h * (0.1 + 0.12 * k), c + s * 110, h * (0.7 + 0.04 * k), c + s * (170 - 14 * k), h * (0.3 + 0.1 * k)), g.stroke();
  (g.fillStyle = '#b3323a'), g.beginPath(), g.arc(c, h * 0.46, h * 0.33, 0, 7), g.fill(), (g.fillStyle = '#e3dfda'), g.beginPath(), g.arc(c, h * 0.46, h * 0.16, 0, 7), g.fill();
  says(g, 'PARTS', w * 0.2, h * 0.38, w * 0.16, 'plain', h * 0.14, '#d9d9d9'), says(g, 'ACCESSORIES', w * 0.2, h * 0.56, w * 0.16, 'plain', h * 0.14, '#d9d9d9'), says(g, 'SERVICE', w * 0.8, h * 0.38, w * 0.16, 'plain', h * 0.14, '#d9d9d9'), says(g, '& REPAIR', w * 0.8, h * 0.56, w * 0.16, 'plain', h * 0.14, '#d9d9d9');
}
const plateOf = (g, x, y, a, b, k) => { (g.fillStyle = '#f2efe8'), g.beginPath(), g.ellipse(x, y, a, b, 0, 0, 7), g.fill(), (g.fillStyle = ['#b8442a', '#c9812f', '#a83a2c', '#b99a4a'][k % 4]), g.beginPath(), g.ellipse(x, y, a * 0.78, b * 0.74, 0, 0, 7), g.fill(), (g.fillStyle = '#5f7d3a'); for (let i = 0; i < 4; i++) g.fillRect(x + a * (0.3 * i - 0.5), y + b * (0.3 * (i % 2) - 0.2), a * 0.14, b * 0.2); };
function dishes(g, w, h) {
  ground(g, w, h, '#ece8e1'), (g.fillStyle = '#d99a86'), g.fillRect(w * 0.04, h * 0.26, w * 0.1, h * 0.46);
  for (let k = 0; k < 3; k++) (g.fillStyle = '#2c2523'), g.beginPath(), g.ellipse(w * (0.34 + 0.19 * k), h * 0.62, w * 0.1, h * 0.25, 0, 0, 7), g.fill(), plateOf(g, w * (0.34 + 0.19 * k), h * 0.6, w * 0.088, h * 0.21, k);
  strokes(g, w * 0.28, h * 0.14, w * 0.42, 9, h * 0.1, '#a8342c'), strokes(g, w * 0.25, h * 0.9, w * 0.5, 12, h * 0.05, '#a8342c');
  (g.fillStyle = '#c8302c'), g.beginPath(), g.ellipse(w * 0.92, h * 0.5, w * 0.035, h * 0.4, 0.2, 0, 7), g.fill();
}
function menu(g, w, h) {
  ground(g, w, h, '#e9e6e0');
  for (let r = 0; r < 5; r++) for (let c = 0; c < 2; c++) { const y = h * [0.1, 0.27, 0.5, 0.69, 0.88][r]; (g.fillStyle = r < 2 ? '#a32c28' : '#4a2a24'), g.fillRect(w * (0.05 + 0.47 * c), y - h * 0.075, w * 0.43, h * 0.15), plateOf(g, w * (0.265 + 0.47 * c), y, w * 0.17, h * 0.055, r + c); }
  strokes(g, w * 0.08, h * 0.37, w * 0.84, 9, h * 0.025, '#a32c28');
}
function garage(g, w, h) {
  ground(g, w, h, '#a9aeb2'); const Y = h / 4.1;
  (g.fillStyle = '#34383b'), g.fillRect(0, 0, w, Y * 0.95), says(g, 'ΜΙΧΑΛΑΚΟΠΟΥΛΟΥ', w * 0.4, Y * 0.48, w * 0.5, 'plain', Y * 0.36, '#dfe2e2');
  (g.fillStyle = '#eceded'), g.fillRect(0, Y * 0.98, w * 0.56, Y * 0.72), (g.fillStyle = '#c3272d'), g.fillRect(w * 0.56, Y * 0.98, w * 0.27, Y * 0.72), (g.fillStyle = '#eceded'), g.fillRect(w * 0.83, Y * 0.98, w * 0.17, Y * 0.72);
  for (const x of [0.06, 0.92]) (g.strokeStyle = '#2f5f9e'), (g.lineWidth = 4), g.beginPath(), g.arc(w * x, Y * 1.34, Y * 0.24, 0, 7), g.stroke();
  (g.strokeStyle = '#55595c'), (g.lineWidth = 3); for (let k = 0; k < 4; k++) g.beginPath(), g.arc(w * (0.14 + 0.026 * k), Y * 1.3, Y * 0.15, 0, 7), g.stroke();
  says(g, 'SERVICE', w * 0.42, Y * 1.34, w * 0.2, 'plain', Y * 0.34, '#c3272d'), strokes(g, w * 0.59, Y * 1.2, w * 0.2, 7, Y * 0.1, '#f3e9e6'), strokes(g, w * 0.61, Y * 1.44, w * 0.16, 5, Y * 0.1, '#f3e9e6');
  (g.fillStyle = '#f0efec'), g.fillRect(w * 0.02, Y * 1.85, w * 0.15, Y * 1.75), says(g, 'NO PARKING', w * 0.095, Y * 2, w * 0.13, 'plain', Y * 0.18, '#b3282c'), says(g, 'P', w * 0.095, Y * 2.55, w * 0.1, 'plain', Y * 0.56, '#1f2224');
  (g.strokeStyle = '#b3282c'), (g.lineWidth = 6), g.beginPath(), g.arc(w * 0.095, Y * 2.53, Y * 0.36, 0, 7), g.stroke(), strokes(g, w * 0.035, Y * 3.1, w * 0.12, 4, Y * 0.12, '#b3282c'), strokes(g, w * 0.035, Y * 3.33, w * 0.12, 5, Y * 0.12, '#b3282c');
  (g.fillStyle = '#3c4246'), g.fillRect(w * 0.31, Y * 1.85, w * 0.15, Y * 1.4), says(g, 'ΕΛΕΓΧΟΣ', w * 0.385, Y * 2.08, w * 0.14, 'plain', Y * 0.24, '#eef0f0'), says(g, 'A/C', w * 0.385, Y * 2.46, w * 0.14, 'plain', Y * 0.38, '#eef0f0'), says(g, 'FREON', w * 0.385, Y * 2.9, w * 0.14, 'plain', Y * 0.34, '#eef0f0');
  (g.fillStyle = '#191b1d'), g.fillRect(w * 0.5, Y * 1.95, w * 0.47, Y * 2.15), (g.fillStyle = '#b9bdbf'), g.fillRect(w * 0.5, Y * 1.75, w * 0.47, Y * 0.2), (g.fillStyle = '#8d2a28'), g.fillRect(w * 0.5, Y * 2.7, w * 0.2, 5);
}
function parking(g, w, h) {
  ground(g, w, h, '#c9b8a6'); says(g, 'ΣΤΑΘΜΟΣ ΑΥΤΟΚΙΝΗΤΩΝ', w * 0.5, h * 0.38, w * 0.95, 'plain', h * 0.42, '#8e2a30'), strokes(g, w * 0.06, h * 0.72, w * 0.5, 9, h * 0.14, '#7a5a54');
}
function ramp(g, w, h) {
  ground(g, w, h, '#17150f'); (g.fillStyle = '#a5792a'), g.fillRect(w * 0.36, 0, w * 0.64, h); (g.fillStyle = '#c9c0ac'), g.fillRect(w * 0.44, h * 0.08, w * 0.5, h * 0.92);
  (g.strokeStyle = '#4b4438'), (g.lineWidth = 3), g.beginPath(), g.ellipse(w * 0.69, h * 0.36, w * 0.15, h * 0.13, 0, 0, 7), g.stroke(), says(g, '12', w * 0.69, h * 0.37, w * 0.2, 'plain', h * 0.13, '#4b4438');
  (g.fillStyle = '#8d8779'), g.fillRect(w * 0.02, h * 0.02, w * 0.32, h * 0.3), (g.fillStyle = '#d29a2c'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.02 + 0.038 * k), h * 0.42, 5, h * 0.58); g.fillRect(w * 0.02, h * 0.42, w * 0.33, 6), g.fillRect(w * 0.02, h * 0.7, w * 0.33, 5);
}
function posters(g, w, h) {
  ground(g, w, h, '#1c3178'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#8fa5b4'), f.addColorStop(1, '#c4d0d6'), (g.fillStyle = f), g.fillRect(w * 0.02, h * 0.2, w * 0.96, h * 0.72);
  (g.strokeStyle = '#6f93ac'), (g.lineWidth = 6); for (let k = 0; k < 3; k++) g.beginPath(), g.moveTo(w * (0.1 + 0.1 * k), h * 0.85), g.lineTo(w * (0.18 + 0.1 * k), h * 0.4), g.stroke();
  (g.fillStyle = '#8a6a4c'), g.fillRect(w * 0.55, h * 0.5, w * 0.38, h * 0.4), strokes(g, w * 0.3, h * 0.72, w * 0.2, 5, h * 0.05, '#2f5f9e'), (g.fillStyle = '#1c3178'); for (const x of [0.25, 0.52, 0.76]) g.fillRect(w * x, h * 0.2, 6, h * 0.72);
  says(g, 'ELECTRONICS', w * 0.55, h * 0.1, w * 0.6, 'plain', h * 0.13, '#d6dbe6');
}
function appliances(g, w, h) {
  ground(g, w, h, '#1b2740'); (g.fillStyle = '#1c3178'), g.fillRect(0, 0, w, h * 0.2), says(g, 'ELECTRONICS', w * 0.5, h * 0.1, w * 0.5, 'plain', h * 0.13, '#dfe4ee');
  for (let k = 0; k < 15; k++) { const x = w * (0.012 + 0.066 * k), y = h * (k % 4 === 1 ? 0.45 : 0.68); (g.fillStyle = k % 3 ? '#d9dbdb' : '#b98b5c'), g.fillRect(x, y, w * 0.056, h * 0.97 - y); if (k % 3) (g.fillStyle = '#3a4048'), g.beginPath(), g.arc(x + w * 0.028, h * 0.84, h * 0.07, 0, 7), g.fill(); }
  (g.fillStyle = '#8b93a0'); for (let k = 0; k <= 5; k++) g.fillRect((w * k) / 5 - 2, h * 0.2, 4, h * 0.8);
}
function wing(g, w, h) {
  ground(g, w, h, '#cfc9bf'); const c = w / 2; g.fillStyle = '#ad2230'; for (const s of [-1, 1]) for (const y of [0.52, 0.72]) g.fillRect(s < 0 ? 0 : c + 74, h * y, c - 74, h * 0.1);
  g.beginPath(), g.moveTo(c - 90, h * 0.08), g.quadraticCurveTo(c - 20, h * 0.2, c - 14, h * 0.6), g.lineTo(c + 62, h * 0.82), g.lineTo(c - 34, h * 0.82), g.quadraticCurveTo(c - 30, h * 0.4, c - 90, h * 0.08), g.fill();
  says(g, 'S', c + 22, h * 0.4, 60, 'slab', h * 0.62, '#8f949a');
}
function moto(g, w, h) {
  ground(g, w, h, '#23262e'); (g.strokeStyle = '#b9bdc4'), (g.lineWidth = 4); for (const x of [0.38, 0.62]) g.beginPath(), g.arc(w * x, h * 0.42, h * 0.15, 0, 7), g.stroke();
  g.beginPath(), g.moveTo(w * 0.38, h * 0.42), g.lineTo(w * 0.47, h * 0.22), g.lineTo(w * 0.56, h * 0.22), g.lineTo(w * 0.62, h * 0.42), g.stroke(), strokes(g, w * 0.14, h * 0.72, w * 0.72, 10, h * 0.12, '#b8433c');
}

const WHITE = 0xd9d6cd, DARK = 0x4a4d50, STONE = 0x6f675d, GREEN = 0x2b6b50, GREY = 0x85817a, NAVY = 0x1c3178, WINE = 0x552729;
const floor = [0, 1, 2, 3, 4].map((k) => 4.3 + 3.05 * k);
/** One balcony all along a front: white concrete below, a dark strip on it. The lift keeps neighbours from flickering where they meet at the corners. */
const band = (f, a, z, deep, lift) => floor.flatMap((y) => [[f, a, z, y - 0.24 - lift, y + 0.05 + lift, 0, deep - 0.1, WHITE], [f, a, z, y - 0.3 - lift, y + 0.58 + lift, deep - 0.12, deep, WHITE], [f, a, z, y + 0.58 + lift, y + 1 + lift, deep - 0.09, deep - 0.03, DARK]]);
const D = 39.12, IN = -4.24;
const tint = { tint: 0x8b867d };
const block = {
  name: 'mesogion-h23 block', at: AT, seed: 8239, levels: 6, gf: 4.3, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xb7a67c, slab: [0.2, WHITE], flats: { rail: 'none', cloth: false },
  ring: [[14.1, -15.9, 2], [-2.7, 3.4, 2], [2.8, 8.3, 2], [19.7, -11.2, 0], [31.1, -1.8, 1], [1.6, 31.4, 1], [-20, 10.3, 1], [-18, 7.4, 1], [-21.1, 4.5, 1], [3.9, -25.6, 0]],
  frames: { F: { wall: 4 }, E: { wall: 5 }, B: { wall: 6 }, C: { wall: 7 }, D: { wall: 8 }, A: { wall: 8, from: [0, IN], to: [D, IN] }, end: { wall: 8, from: [0, 0], to: [0, IN] } },
  storeys: {
    4: [[2.2, 'blind', { tint: 0xb9b7a8 }], [10.2, 'flats', tint], [18.4, 'flats', tint], [26.6, 'flats', tint], [34.8, 'flats', tint], [42.4, 'flats', tint], [44.39, 'blind', tint]],
    5: [[0.8, 'blind', tint], [10.4, 'flats', tint], [20, 'flats', tint], [29.4, 'flats', tint], [30.25, 'blind', tint]],
    6: [[3.46, 'blind', tint]], 7: [[4.26, 'blind', tint]],
    8: [[0.6, 'blind'], [10.2, 'flats'], [19.8, 'flats'], [29.4, 'flats'], [38.5, 'flats'], [39.12, 'blind']],
  },
  plain: [
    ['F', 0, 11, -0.8, 4.3, 0, 0x2a4a92], ['F', 11, 27.2, -0.8, 4.3, 0, 0x59564f], ['F', 27.2, 37.4, -0.8, 4.3, 0, 0xdedbd4], ['F', 37.4, null, -0.8, 4.3, 0, 0xa9aeb2],
    ['E', 0, 11, -0.8, 4.3, 0, NAVY], ['E', 11, 18, -0.8, 4.3, 0, 0x8c8172], ['E', 18, null, -0.8, 4.3, 0, 0x4d4c50], ['B', 0, null, -0.8, 4.3, 0, NAVY],
    ['A', 0, 11.4, -0.8, 4.3, 0, 0x80705c], ['A', 11.4, 26, -0.8, 4.3, 0, 0x6b6258], ['A', 26, null, -0.8, 4.3, 0, NAVY], ['end', 0, null, -0.8, 4.3, 0, 0x8d8779],
  ],
  panes: [
    ['F', 0.4, 6.8, 0.9, 2.5, 0.05, SHOP, SMALL, 3], ['F', 7.3, 8.6, 0, 2.5, 0.05, DOOR], ['F', 9, 10.7, 0.3, 2.5, 0.05, BIG, SMALL],
    ['F', 15.4, 16.7, 0, 2.7, 0.05, DOOR], ['F', 16.9, 21.8, 0.2, 2.8, 0.05, BIG, SMALL, 2], ['F', 22.8, 26.8, 0, 2.5, -0.02 + 0.07, BIG, OFFICE, 3], ['F', 22.8, 26.8, 2.65, 3.7, 0.05, BIG, OFFICE, 3], ['F', 27.8, 33.8, 0.5, 2.6, 0.05, BIG, SMALL, 3],
    ['E', 18.6, 24.2, 0.2, 2.9, 0.05, BIG, CLOTHES, 3], ['B', 0.4, 2.7, 0.3, 3.1, 0.05, BIG, SMALL, 2],
    ['A', 3.6, 6.4, 0.3, 3.1, 0.05, SHOP, SMALL, 2], ['A', 6.8, 8.5, 0, 3.1, 0.05, BIG, SMALL], ['A', 11.9, 14.6, 0, 2.5, 0.05, BIG, OFFICE, 3], ['A', 11.9, 14.6, 2.7, 3.7, 0.05, BIG, OFFICE, 3],
    ['A', 15.2, 16.9, 0.2, 2.7, 0.05, BIG, OFFICE], ['A', 17.3, 19.2, 0.2, 2.7, 0.05, BIG, OFFICE], ['A', 20.3, 25.2, 0.2, 2.7, 0.05, BIG, SMALL, 3],
  ],
  boxes: [
    ...band('D', 0, D + 1.4, 1.5, 0), ...band('C', -1.4, 4.26, 1.5, 0.012), ...band('B', 1.3, 3.46, 1.5, 0.024), ...band('E', -1.4, 30.25, 1.5, 0.036), ...band('F', 2.2, 42.4, 1.5, 0), ...band('F', 42.4, 44.39, 0.9, 0.012),
    ['D', 0, D + 1.4, 19.25, 19.62, 0, 1.5, WHITE], ['C', -1.4, 4.26, 19.26, 19.63, 0, 1.5, WHITE], ['B', 1.3, 3.46, 19.27, 19.64, 0, 1.5, WHITE], ['E', -1.4, 30.25, 19.28, 19.65, 0, 1.5, WHITE], ['F', 2.2, 44.39, 19.25, 19.62, 0, 1.5, WHITE],
    ...Array.from({ length: 13 }, (_, k) => ['D', 0.05 + 3.2 * k, 0.65 + 3.2 * k, -0.8, 4.3, -0.62, 0, STONE]),
    ...floor.flatMap((y) => [0.05, 4.9, 9.7, 14.5, 19.3, 24.1, 29, 33.8].map((u) => ['D', u, u + 0.9, y + 0.06, y + 2.7, 0, 0.03, WINE])),
    ['A', 25.4, 26, -0.8, 4.2, 0, 0.12, 0xd39a22], ['E', 0, 1.1, -0.8, 4.29, 0, 0.14, NAVY], ['E', 10.6, 11.1, -0.8, 4.28, 0, 0.14, NAVY],
    ['F', 14.2, 14.5, -0.8, 4.2, 0, 0.1, 0x3b3a39], ['F', 22.2, 22.6, -0.8, 4.2, 0, 0.2, STONE], ['F', 26.95, 27.3, -0.8, 4.2, 0, 0.2, STONE], ['F', 14.6, 15.5, 2.75, 3.1, 0.13, 0.5, 0xd2d2cc], ['E', 11.2, 12.1, 2.55, 3.05, 0, 0.35, 0xd2d2cc], ['F', 34.6, 35.5, 3.75, 4.15, 0, 0.4, 0xd2d2cc],
    ...Array.from({ length: 22 }, (_, k) => ['F', 7 + 0.68 * k, 7.35 + 0.68 * k + 0.09 * (k % 4), 5.25 - 0.13 * (k % 3), 5.45 + 0.11 * ((k * 5) % 4), 1.38 + 0.03 * (k % 3), 1.62 + 0.05 * (k % 3), [0x4a5f38, 0x3f5531, 0x586b41, 0x6a4152][k % 7 === 5 ? 3 : k % 3]]),
  ],
  floors: [['D', [[0, 0], [D, 0], [D, IN], [0, IN]], 4.28, false, 0xa7a196]],
  cloths: [
    ...[[0, 22, 28], [0, 28.6, 34.4], [0, 35, 41.6], [1, 5, 13], [1, 24, 32.6], [1, 33.4, 41.8], [2, 19, 26], [2, 27, 34.4], [2, 35, 42], [3, 13, 20], [3, 25.4, 33.4], [3, 34, 42], [4, 24, 32], [4, 33, 42]].map(([k, a, z], i) => ['F', a, z, floor[k] + 2.85, 1.9, 1.35 + 0.15 * (i % 3), [GREEN, 0x33755a, 0x2a5f4a][i % 3]]),
    ['D', 14.8, 22, floor[0] + 2.85, 1.8, 1, 0x3f7a6c], ['D', 9.8, 14.6, floor[3] + 2.85, 1.6, 0.7, 0x55736a], ['D', 1, 6, floor[4] + 2.85, 1.6, 0.4, 0x4d6b5e], ['E', 12, 19.6, floor[1] + 2.85, 1.8, 0.8, GREEN],
  ],
  boards: [
    ['F', 0.05, 11, 2.6, 4.2, 0.16, 'candles', 0.35], ['F', 0.4, 6.8, 0, 0.88, 0.06, 'goods'], ['F', 11.2, 14.1, 0, 3.1, 0.06, 'shut'], ['F', 14.3, 22.1, 2.85, 4.2, 0.18, 'bikes', 0.15],
    ['F', 27.5, 34.1, 2.75, 4.2, 0.14, 'dishes', 0.35], ['F', 34.6, 37.2, 0.1, 3.7, 0.08, 'menu', 0.2], ['F', 37.6, 44.3, 0, 4.1, 0.07, 'garage', 0.08],
    ['E', 1.3, 10.5, 0, 4.1, 0.07, 'posters', 0.08], ['E', 11.4, 17.8, 3.1, 4.2, 0.1, 'parking', 0.1], ['E', 11.4, 17.8, 0, 3.05, 0.06, 'ramp', 0.1], ['E', 18.2, 20.8, 3.05, 3.85, 0.2, 'neon', 0.5], ['E', 24.8, 30.1, 0, 3, 0.06, 'blue'],
    ['A', 0.7, 3.2, 0, 3.1, 0.06, 'wine'], ['A', 8.8, 11.2, 0, 3.6, 0.06, 'beige'], ['A', 15, 19.5, 2.8, 4.2, 0.08, 'wing', 0.15], ['A', 20.2, 25.3, 2.85, 4.2, 0.08, 'moto', 0.1], ['A', 26.2, 39, 0, 4.1, 0.07, 'appliances', 0.2],
  ],
  pictures: {
    candles: [700, 102, candles], goods: [320, 44, goods], shut: [150, 160, roller('#6e6860', '#4d4943')], bikes: [560, 97, bikes], dishes: [520, 114, dishes], menu: [230, 318, menu], garage: [660, 404, garage],
    posters: [560, 250, posters], parking: [500, 86, parking], ramp: [400, 190, ramp], blue: [200, 114, roller('#3f8fb0', '#2c6d8a')], wine: [120, 148, roller('#5e2b2a', '#421c1c')], beige: [120, 180, roller('#a99d86', '#958a75')],
    neon: [230, 70, (g, w, h) => { ground(g, w, h, '#17402c'), says(g, 'PARKING', w / 2, h / 2, w * 0.88, 'plain', h * 0.6, '#59d08a'); }],
    wing: [450, 140, wing], moto: [400, 106, moto], appliances: [700, 224, appliances],
  },
  street: [
    ['clear', 'F', 6.1, 2.6, 1.5, 'tree'], ['clear', 'F', 14.8, 2.6, 1.5, 'tree'], ['clear', 'E', -0.3, 1.2, 1.5, 'tree'], ['clear', 'C', 4.4, 4.7, 1.5, 'tree'],
    ['mulberry', 'F', 8.4, 2.6, 0.9], ['mulberry', 'F', 43.3, 2.6, 0.9], ['bush', 'E', 3.4, 1.7, 2.2], ['bush', 'E', 7.2, 1.7, 2.4],
    ...[24, 26.5, 29, 31.5, 34, 36.5].map((u) => ['bollard', 'D', u, 2]),
  ],
  glows: [['F', 5, 1.2, 3.4, 3, 2.3, 1.2], ['F', 19, 1.2, 3, 2.8, 2, 1.2], ['F', 30.8, 1.2, 3.4, 3, 2.1, 1.3], ['A', 5.5, 1.4, 3, 2.8, 2, 1.2], ['A', 17.2, 1.4, 3, 2.8, 2, 1.2], ['A', 32, 1.4, 3.4, 3, 2.1, 1.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '29_21': { 8239: block } };
