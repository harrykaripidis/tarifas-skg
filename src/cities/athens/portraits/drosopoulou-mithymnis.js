// Ιωάννου Δροσοπούλου with Μηθύμνης. Measured on Mapillary 375461938091851, 179404464585179, 336012205316882, 5161394900650394, 1094846344763388 (July 2022), 174331214926119, 506019401149398 (April 2022), 1116572509102410 and 1129121297871436 (February 2022).
// The two northern houses stand on pillars at the corner: their inner walls carry on the line of the recessed wall beside them, hence the frames A.
import { DOOR, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [24, -2918];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Sprayed letters nobody can read. */
const scrawl = (g, x, y, w, h, col, seed, thick = 3) => {
  const r = dice(seed), a = Math.max(8, Math.min(h * 0.8, 34)), n = Math.max(2, Math.round(w / a)), b = w / n; (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = g.lineJoin = 'round'), g.beginPath();
  for (let k = 0; k < n; k++) { const X = x + b * k, p = () => [X + b * 0.85 * r(), y + h * r()]; g.moveTo(X + b * 0.15, y + h * (0.05 + 0.1 * r())), g.lineTo(X + b * 0.1, y + h * (0.85 + 0.15 * r())); if (r() > 0.4) g.moveTo(X + b * 0.1, y + h * 0.1), g.bezierCurveTo(X + b * 1.2, y, X + b, y + h * 0.6, X + b * 0.2, y + h * 0.5); g.lineTo(...p()), g.lineTo(X + b * 0.85, y + h * (0.7 + 0.3 * r())); }
  g.stroke();
};
const slats = (g, x, y, w, h, col, dark, step = 7) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = 3; k < h; k += step) g.fillRect(x, y + k, w, 2); };
const papers = (g, x, y, w, h, n, seed) => { const r = dice(seed); for (let k = 0; k < n; k++) { const a = 16 + 18 * r(), X = x + (w - a) * r(), Y = y + (h - a * 1.3) * r(); (g.fillStyle = ['#ece9e2', '#d9d4ca', '#e4dfe0', '#c9503f', '#d8cfd4', '#3a3436', '#e06a9a'][Math.floor(7 * r())]), g.fillRect(X, Y, a, a * 1.3), (g.fillStyle = 'rgba(40,40,45,.55)'); for (let q = 1; q < 4; q++) g.fillRect(X + 3, Y + (a * 1.3 * q) / 4.5, a - 7, 2); } };

const AFRICA = [[0.1, 0.1], [0.55, 0.02], [0.8, 0.2], [0.95, 0.42], [0.75, 0.55], [0.6, 0.95], [0.45, 0.98], [0.4, 0.55], [0.08, 0.45], [0, 0.25]];
function africa(g, w, h) {
  ground(g, w, h, '#f1d51f'), (g.fillStyle = '#f7ec9a'), g.fillRect(0, h * 0.55, w * 0.72, h * 0.45);
  (g.fillStyle = '#d8481f'), g.beginPath(); for (const [x, y] of AFRICA) g.lineTo(w * 0.03 + x * h * 0.75, h * 0.1 + y * h * 0.78); g.fill();
  says(g, 'AFRICA', w * 0.37, h * 0.32, w * 0.36, 'slab', h * 0.48, '#23834a'), says(g, 'marKet', w * 0.47, h * 0.72, w * 0.4, 'plain', h * 0.5, '#d8481f');
  (g.fillStyle = '#7b6a1c'); for (let k = 0; k < 5; k++) g.fillRect(w * 0.77, h * (0.16 + 0.15 * k), w * (0.13 + 0.03 * (k % 3)), 4);
}
function goods(g, w, h) {
  ground(g, w, h, '#d9d8d2'); const r = dice(7);
  for (const [x, a] of [[0.03, 0.27], [0.36, 0.29], [0.67, 0.3]]) {
    (g.fillStyle = '#23292b'), g.fillRect(w * x, h * 0.06, w * a, h * 0.9);
    if (x > 0.1) for (let s = 0; s < 4; s++) { (g.fillStyle = '#b9b2a4'), g.fillRect(w * x, h * (0.3 + 0.19 * s), w * a, 4); for (let k = 0; k < 8; k++) (g.fillStyle = ['#a34a3b', '#d2c8b6', '#4a4348', '#87683f'][Math.floor(4 * r())]), g.fillRect(w * (x + (a * k) / 8), h * (0.22 + 0.19 * s), w * 0.028, h * 0.08); }
  }
  (g.fillStyle = '#c9733a'), g.fillRect(w * 0.5, h * 0.06, 7, h * 0.9);
}
function parking(g, w, h) {
  ground(g, w, h, '#cfc8bd'), says(g, 'PARKING', w * 0.5, h * 0.1, w * 0.85, 'plain', h * 0.17, '#c8402f', 400);
  slats(g, w * 0.05, h * 0.21, w * 0.9, h * 0.79, '#a5504f', '#6d3436'); (g.fillStyle = '#5d9a78'), g.fillRect(w * 0.25, h * 0.32, w * 0.42, h * 0.42);
  for (let k = 0; k < 5; k++) scrawl(g, w * (0.07 + 0.15 * k), h * (0.3 + 0.08 * (k % 3)), w * 0.24, h * 0.5, ['#d9b7ba', '#b5282d', '#26282a', '#e3dcd6', '#c23a3a'][k], 31 + k, 7);
  (g.fillStyle = '#c9ab2c'); for (let y = 0.22; y < 1; y += 0.09) g.fillRect(0, h * y, w * 0.04, h * 0.045), g.fillRect(w * 0.96, h * y, w * 0.04, h * 0.045);
}
function door26(g, w, h) {
  ground(g, w, h, '#3d3b39'), (g.fillStyle = '#149457'), g.fillRect(w * 0.1, h * 0.02, w * 0.75, h * 0.13), says(g, '26', w * 0.5, h * 0.09, w * 0.5, 'plain', h * 0.11, '#eef4ee');
  (g.fillStyle = '#e2e2dd'), g.fillRect(w * 0.2, h * 0.19, w * 0.78, h * 0.81), (g.fillStyle = '#7d8f87'), g.fillRect(w * 0.32, h * 0.24, w * 0.54, h * 0.36), g.fillRect(w * 0.32, h * 0.65, w * 0.54, h * 0.28), papers(g, 0, h * 0.2, w * 0.2, h * 0.7, 6, 5);
}
function coiffure(g, w, h) {
  ground(g, w, h, '#8f8b86'), (g.fillStyle = '#77736f'), g.fillRect(0, 0, w, h * 0.17), says(g, 'coiffure', w * 0.68, h * 0.09, w * 0.34, 'plain', h * 0.12, '#a52a35', 400);
  (g.fillStyle = '#1f2326'), g.fillRect(w * 0.11, h * 0.21, w * 0.76, h * 0.68); (g.fillStyle = '#e4e4e0'); for (const x of [0.11, 0.4, 0.865]) g.fillRect(w * x, h * 0.21, 4, h * 0.68); g.fillRect(w * 0.11, h * 0.2, w * 0.76, 4);
  (g.fillStyle = 'rgba(190,205,210,.2)'), g.fillRect(w * 0.45, h * 0.25, w * 0.13, h * 0.6), papers(g, 0, h * 0.22, w * 0.1, h * 0.7, 9, 11), papers(g, w * 0.89, h * 0.22, w * 0.1, h * 0.7, 9, 12);
}
/** The empty shop: pale film behind the panes, posters pasted on them and names sprayed over both. */
const vacant = (bars, seed) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#53554b'), f.addColorStop(0.6, '#6c7067'), f.addColorStop(1, '#8b9087'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(215,228,215,.13)'); for (let x = -h * 0.4; x < w; x += 170) g.beginPath(), g.moveTo(x, h), g.lineTo(x + h * 0.4, 0), g.lineTo(x + h * 0.4 + 60, 0), g.lineTo(x + 60, h), g.fill();
  const r = dice(seed), cols = ['#2b2d2c', '#e4e6e0', '#d9c81f', '#c33a34', '#49a08c', '#2b2d2c']; papers(g, 0, h * 0.42, w, h * 0.4, Math.round(w / 26), seed + 2);
  for (let k = 0; k < w / 55; k++) scrawl(g, w * 0.85 * r(), h * (0.28 + 0.3 * r()), 70 + 50 * r(), h * 0.16, cols[k % 6], seed + 5 + k, 4);
  (g.fillStyle = '#c5b795'); for (let k = 0; k <= bars; k++) g.fillRect((w * k) / bars - 4, 0, 8, h); g.fillRect(0, 0, w, 6), g.fillRect(0, h * 0.95, w, h * 0.05);
};
function stone(g, w, h) { ground(g, w, h, '#6d6c6c'), (g.fillStyle = 'rgba(200,200,200,.12)'), g.fillRect(0, h * 0.1, w * 0.4, h * 0.4), papers(g, 0, h * 0.42, w, h * 0.45, 13, 21), (g.fillStyle = '#e0b51f'), g.fillRect(4, h * 0.41, w * 0.6, 9); }
function plumber(g, w, h) {
  ground(g, w, h, '#ece9e0'); const lines = ['ΑΛΛΑΓΗ ΑΠΟΧΕΤΕΥΣΕΩΝ', 'ΑΠΟΦΡΑΞΕΙΣ ΦΡΕΑΤΙΩΝ', 'ΜΗΝΙΑΙΑ ΣΥΝΤΗΡΗΣΗ ΦΡΕΑΤΙΩΝ', 'ΥΔΡΑΥΛΙΚΑ ΔΙΚΤΥΑ ΥΔΡΕΥΣΗΣ', 'ΔΙΚΤΥΑ ΘΕΡΜΑΝΣΗΣ', 'ΔΙΚΤΥΑ ΦΥΣΙΚΟΥ ΑΕΡΙΟΥ'];
  lines.forEach((t, k) => { says(g, t, w * 0.5, h * (0.075 + 0.117 * k), w * 0.92, 'plain', h * 0.085, k % 2 ? '#3a4458' : '#b23a35'); });
  (g.fillStyle = '#efb91c'), g.fillRect(0, h * 0.73, w, h * 0.27), says(g, 'θερμοσίφωνες', w * 0.5, h * 0.86, w * 0.9, 'plain', h * 0.2, '#2b3252');
}
const YELLOW = 0xdcc08a, YELLOWS = '#bca06c';
function sprayed(g, w, h) { ground(g, w, h, YELLOWS); for (let k = 0; k < 4; k++) scrawl(g, w * (0.02 + 0.08 * k), h * (0.03 + 0.13 * k), w * 0.6, h * 0.14, '#b23232', 41 + k, 3); scrawl(g, w * 0.01, h * 0.55, w * 0.3, h * 0.4, '#2c2c2c', 51, 4), scrawl(g, w * 0.72, h * 0.1, w * 0.2, h * 0.3, '#3fa58c', 52, 5), scrawl(g, w * 0.72, h * 0.45, w * 0.25, h * 0.4, '#b23232', 53, 4); }
function entry(g, w, h) { ground(g, w, h, '#6f675b'), (g.fillStyle = '#5d564c'), g.fillRect(0, 0, w, h * 0.1), (g.fillStyle = '#1f1f1e'), g.fillRect(w * 0.24, h * 0.16, w * 0.64, h * 0.84), (g.fillStyle = '#6b665c'); for (const x of [0.24, 0.45, 0.67, 0.86]) g.fillRect(w * x, h * 0.16, 5, h * 0.84); g.fillRect(w * 0.24, h * 0.32, w * 0.64, 5), (g.fillStyle = 'rgba(170,120,80,.35)'), g.fillRect(w * 0.47, h * 0.4, w * 0.18, h * 0.35), scrawl(g, w * 0.02, h * 0.4, w * 0.2, h * 0.2, '#d8d4ca', 61); }
function board(g, w, h) { ground(g, w, h, '#d6d0c2'), (g.fillStyle = '#a5814e'), g.fillRect(w * 0.08, h * 0.1, w * 0.84, h * 0.82), scrawl(g, w * 0.12, h * 0.2, w * 0.7, h * 0.6, '#5b4a35', 71); }
const BROWN = 0x857468;
function tags(g, w, h) { ground(g, w, h, '#74645a'), slats(g, w * 0.17, h * 0.05, w * 0.52, h * 0.62, '#b3a693', '#85796a', 6); scrawl(g, w * 0.12, h * 0.1, w * 0.6, h * 0.35, '#d8c62c', 81, 5), scrawl(g, w * 0.15, h * 0.35, w * 0.5, h * 0.3, '#2a2a2a', 82, 4), scrawl(g, w * 0.55, h * 0.1, w * 0.44, h * 0.8, '#cfcac6', 83, 6), scrawl(g, w * 0.03, h * 0.7, w * 0.5, h * 0.25, '#2f2a2a', 84, 4); }
function barred(g, w, h) { ground(g, w, h, '#ddd6c9'), slats(g, w * 0.07, h * 0.08, w * 0.86, h * 0.84, '#a85a38', '#6e3522', 9), (g.fillStyle = '#e8dfd0'); for (let k = 1; k < 5; k++) g.fillRect(w * (0.07 + 0.172 * k), h * 0.08, 3, h * 0.84); for (let k = 1; k < 5; k++) g.fillRect(w * 0.07, h * (0.08 + 0.168 * k), w * 0.86, 3); }
const roll = (col, dark, edge) => (g, w, h) => { ground(g, w, h, edge), slats(g, w * 0.08, h * 0.07, w * 0.84, h * 0.86, col, dark, 6); };

/** The same windows on every upper floor. */
const column = (front, u0, u1, gf, fh, n, from = 1) => Array.from({ length: n }, (_, k) => [front, u0, u1, gf + fh * k + 0.02, gf + fh * (k + 1) - 0.02, 0.04, WINDOW, 0, 1, k + from]);

const yellow = {
  name: 'drosopoulou-mithymnis yellow', at: AT, seed: 7092, levels: 5, gf: 3.9, fh: 3.05, back: 1, first: 1, sun: true, paint: 0xd2bda0, slab: [0.2, 0xc3b8a4],
  ring: [[-18.9, 15.7, 2], [-18.1, 11.2, 2], [-21.3, 10.6, 0], [-20.6, 7.9, 0], [-18.9, -0.9, 1], [-4.7, 1.5, 1], [-7.6, 17.7, 0]],
  frames: { N: { wall: 4 }, E: { wall: 5 } }, flats: { rail: 'bars', iron: 0x8b8a84, cloth: 0xd8d2c4, stripes: false },
  storeys: { 4: [[4.6, 'flats'], [7.6, 'blind'], [13.2, 'flats'], [14.41, 'blind']], 5: [[0.4, 'blind'], [8.2, 'flats'], [11, 'blind'], [16.41, 'flats']] },
  plain: [['N', 0, null, -0.8, 3.9, 0, YELLOW, 0.3], ['E', 0, null, -0.8, 3.9, 0, YELLOW, 0.3]],
  panes: [...column('N', 5.3, 6.9, 3.9, 3.05, 3), ...column('E', 8.8, 10.4, 3.9, 3.05, 3)],
  boxes: [['N', 0, 14.4, -0.8, 0.35, 0, 0.05, 0x8d8a80], ['E', 0, 7.85, -0.8, 0.35, 0, 0.05, 0x8d8a80], ['E', 11.15, 16.4, -0.8, 0.35, 0, 0.05, 0x8d8a80], ['N', 4.05, 4.15, 0.35, 3.9, 0, 0.1, 0xd9cdb0], ['E', 12.65, 12.75, 0.35, 3.9, 0, 0.1, 0xd9cdb0], ['E', 7.8, 11.2, 2.95, 3.1, 0, 0.35, 0x9a9184]],
  boards: [
    ...[[1.7, 2.8], [4.8, 5.9], [10, 11.1], [12.5, 13.6]].map(([a, z]) => ['N', a, z, 1.9, 3.15, 0.05, 'shutter']), ...[[2.4, 3.5], [5.7, 6.8], [14, 15.1]].map(([a, z]) => ['E', a, z, 1.9, 3.15, 0.05, 'shutter']), ['E', 11.7, 12.3, 1.75, 3.1, 0.05, 'shutter'],
    ['N', 1.8, 2.8, 0.1, 0.95, 0.08, 'board'], ['N', 4.8, 5.9, 0.1, 1.1, 0.08, 'board'], ['E', 14.1, 15.1, 0.1, 0.9, 0.08, 'board'], ['E', 11.55, 12.4, 0.1, 1.05, 0.08, 'board'],
    ['N', 6.1, 9.4, 1.95, 3.8, 0.07, 'plumber'], ['E', 12.85, 16.35, 0.92, 1.88, 0.04, 'sprayed'], ['N', 1.2, 4, 1, 1.85, 0.04, 'sprayed'], ['E', 7.9, 11.1, 0, 2.95, 0.06, 'entry'],
    ['N', 0.5, 1.15, 2.5, 2.8, 0.06, 'mithymnis'], ['E', 15.4, 16.2, 2.5, 2.8, 0.06, 'drosopoulou'],
  ],
  street: [['orange', 'E', 10.6, 1.9, 0.75], ['orange', 'E', 6.4, 1.9, 0.85], ['orange', 'E', 2.8, 1.9, 0.85]],
  pictures: { shutter: [90, 100, roll('#5c3a30', '#3a2520', '#c9bda4')], board: [90, 80, board], plumber: [420, 235, plumber], sprayed: [350, 96, sprayed], entry: [270, 250, entry], mithymnis: plate(110, 48, '#27477f', [['ΜΗΘΥΜΝΗΣ', 0.52, 'plain', 20, '#eef0f2']]), drosopoulou: plate(130, 48, '#27477f', [['ΙΩΑΝΝΟΥ', 0.3, 'plain', 15, '#eef0f2'], ['ΔΡΟΣΟΠΟΥΛΟΥ', 0.7, 'plain', 18, '#eef0f2']]) },
};

const brown = {
  name: 'drosopoulou-mithymnis brown', at: AT, seed: 7086, levels: 5, gf: 3.7, fh: 3.15, back: 1, first: 1, sun: true, paint: 0xb3a193, slab: [0.2, 0xb5a390],
  ring: [[17, 6.5, 2], [14.8, 18.7, 2], [13.3, 18.4, 2], [12.9, 20.5, 2], [14.1, 20.7, 2], [13.3, 24.6, 2], [12.6, 24.5, 2], [11.8, 28.9, 0], [-0.3, 26.7, 1], [3.8, 4.1, 1]],
  frames: { W: { wall: 8 }, N: { wall: 9 } }, flats: { rail: 'bars', iron: 0xb9ada0, cloth: false },
  storeys: { 8: [[5.4, 'blind'], [11.4, 'flats'], [14, 'blind'], [22.98, 'flats']], 9: [[6.7, 'flats'], [10, 'blind'], [13.41, 'flats']] },
  plain: [['W', 0, 5.4, -0.8, 3.7, 0, BROWN, 0.4], ['W', 5.4, null, -0.8, 3.7, 0, 0x7f6c60, 0.5], ['N', 0, null, -0.8, 3.7, 0, BROWN, 0.4]],
  panes: [...column('W', 0.9, 2.7, 3.7, 3.15, 3), ...column('N', 7.4, 9.2, 3.7, 3.15, 3), ['W', 13.7, 15.5, 0, 2.6, 0.05, DOOR]],
  boxes: [['N', 6.75, 6.87, 0, 13.1, 0, 0.12, 0xc2b2a2], ['N', 0, 13.4, -0.8, 0.5, 0, 0.05, 0x6f625a], ['W', 0, 13.6, -0.8, 0.5, 0, 0.05, 0x6f625a]],
  boards: [['N', 2.1, 3.9, 1.3, 2.7, 0.06, 'barred'], ['N', 4.6, 6.3, 1.3, 2.7, 0.06, 'barred'], ['N', 8.1, 9.7, 1.2, 2.7, 0.06, 'blind'], ['N', 11.5, 13, 1.2, 2.7, 0.06, 'blind'], ['W', 0.3, 4.3, 0.7, 2.8, 0.06, 'tags'], ['W', 6.5, 8.3, 1.2, 2.7, 0.06, 'blind'], ['W', 11, 12.7, 1.2, 2.7, 0.06, 'blind'], ['W', 17.5, 19.2, 1.2, 2.7, 0.06, 'blind']],
  pictures: { barred: [150, 120, barred], blind: [140, 126, roll('#c3b8a6', '#978c7c', '#ddd5c8')], tags: [360, 189, tags] },
};

const PINK = 0xc4aa9c, SLATE = 0x6d6c6c;
const glass = {
  name: 'drosopoulou-mithymnis glass', at: AT, seed: 26036, levels: 6, gf: 4.3, fh: 3.07, back: 1, first: 1, sun: true, paint: PINK, slab: [0.24, 0xd3c8b8],
  ring: [[16.7, -18.8, 2], [15, -9.6, 2], [16.5, -9.3, 0], [15.2, -2.5, 1], [7.1, -4, 1], [7.7, -7.6, 1], [5.9, -7.9, 1], [8.2, -20.3, 0]],
  frames: { S: { wall: 3 }, C: { wall: 4 }, K: { wall: 5 }, W: { wall: 6 }, A: { wall: 6, from: [4.2, -1.82], to: [12.61, -1.82] }, end: { wall: 6, from: [4.2, 0], to: [4.2, -1.82] } },
  flats: { rail: 'bars', iron: 0xd9d1c2, cloth: 0x4c8a6c, stripes: false },
  storeys: { 3: [[0.9, 'blind', { tint: 0xa08a78 }], [8.32, 'flats']], 4: [[2.9, 'flats'], [3.64, 'blind', { tint: 0xa08a78 }]], 5: [[1.81, 'blind']], 6: [[10.4, 'blind'], [12.61, 'flats']] },
  plain: [['S', 0, null, -0.8, 4.3, 0, SLATE], ['C', 0, null, -0.8, 4.3, 0, SLATE], ['W', 0, 4.2, -0.8, 4.3, 0, 0xa08a7c, 0.5], ['A', 0, null, -0.8, 4.3, 0, 0x5f5854], ['end', 0, null, -0.8, 4.3, 0, 0x8b7a70]],
  panes: [...column('W', 1, 2.7, 4.3, 3.07, 4), ...column('W', 7.8, 9.6, 4.3, 3.07, 4), ['A', 0.4, 2, 0, 2.9, 0.05, DOOR], ['A', 5, 7.9, 0.2, 3.1, 0.05, SHOP, SMALL]],
  boxes: [
    ['S', 1.1, 8.3, 3.55, 4.3, 0, 0.12, 0x5b4a40], ['C', 0, 2.6, 3.55, 4.3, 0, 0.12, 0x5b4a40], ['W', 6.9, 8.1, -0.8, 4.3, -0.6, 0, 0x5d5c5e], ['W', 12, 12.6, -0.8, 4.3, -0.6, 0, 0x5d5c5e], ['W', 4.2, 12.61, 4.02, 4.28, -0.25, -0.01, PINK],
    ['W', 0.2, 4.1, 2.05, 2.2, 0, 0.8, 0xa99a8c], ['W', 0.5, 1.7, 0.2, 1.7, 0, 0.04, 0x5a2d28], ['W', 2.2, 3.8, 0.2, 1.7, 0, 0.04, 0x5a2d28], ['W', 5, 5.14, 4.3, 16.5, 0, 0.12, 0xcdbcae],
  ],
  floors: [['W', [[4.2, 0], [12.61, 0], [12.61, -1.82], [4.2, -1.82]], 4.27, false, 0x9a8b80]],
  rails: [['W', 0.2, 4.1, 0.78, 2.2, 0.9, 'bars', 0x8a7f78]],
  cloths: [['S', 1.2, 8.2, 4.25, 0.9, 0.7, 0x6b5346], ['S', 1.2, 8, 10.3, 1.8, 1.3, 0x4c8a6c], ['S', 1.2, 8, 13.35, 1.5, 0.9, 0x5a9478], ['C', 0.1, 2.7, 10.3, 1.8, 1.2, 0x3f7f62], ['C', 0.1, 2.7, 13.35, 1.7, 1.2, 0x4c8a6c]],
  hedges: [['S', 1.4, 7.8, 10.45, 0.5]],
  boards: [['S', 1.15, 8.25, 0.1, 3.5, 0.06, 'long'], ['C', 0.05, 2.5, 0.1, 3.5, 0.06, 'short'], ['S', 0.03, 1.1, 0, 3.6, 0.05, 'stone'], ['C', 2.55, 3.61, 0, 3.6, 0.05, 'stone'], ['W', 0.5, 1.6, 2.25, 3.85, 0.05, 'shutter26'], ['W', 2.3, 3.5, 2.25, 3.85, 0.05, 'shutter26'], ['C', 2.7, 3.45, 3.7, 4, 0.08, 'drosopoulou']],
  pictures: { long: [690, 330, vacant(3, 101)], short: [240, 333, vacant(1, 202)], stone: [100, 336, stone], shutter26: [90, 120, roll('#5f352d', '#3c211c', '#8f7b6e')], drosopoulou: plate(130, 48, '#27477f', [['ΙΩΑΝΝΟΥ', 0.3, 'plain', 15, '#eef0f2'], ['ΔΡΟΣΟΠΟΥΛΟΥ', 0.7, 'plain', 18, '#eef0f2']]) },
};

const SAND = 0xb7a58c, BUFF = 0xcdb48a;
const africaHouse = {
  name: 'drosopoulou-mithymnis africa', at: AT, seed: 28080, levels: 6, gf: 5.3, fh: 3.1, back: 0, first: 1, sun: true, paint: 0xc4b196, slab: [0.24, 0xd2c9b8],
  ring: [[-20, -21.7, 2], [-17.8, -21.4, 0], [-16.2, -20.8, 0], [-1.1, -17.8, 1], [-2.6, -9.4, 1], [-6.4, -10, 1], [-6.8, -7.5, 1], [-22.3, -10.8, 0]],
  frames: { E: { wall: 3 }, K: { wall: 4 }, J: { wall: 5 }, S: { wall: 6 }, A: { wall: 3, from: [0, -3.85], to: [8.53, -3.85] }, end: { wall: 3, from: [8.53, -3.85], to: [8.53, 0] } },
  flats: { rail: 'bars', iron: 0x75706a, cloth: 0xcfc8b8, stripes: false },
  storeys: { 3: [[3.6, 'flats'], [5.6, 'blind'], [8.53, 'flats']], 4: [[3.85, 'flats']], 5: [[2.53, 'blind']], 6: [[0.3, 'blind'], [8, 'flats'], [15.87, 'flats']] },
  plain: [['S', 0, null, -0.8, 5.3, 0, SAND, 0.3], ['J', 0, null, -0.8, 5.3, 0, BUFF], ['A', 0, null, -0.8, 5.3, 0, BUFF, 0.3], ['end', 0, null, -0.8, 5.3, 0, BUFF]],
  panes: [...column('E', 3.9, 5.3, 5.3, 3.1, 5), ['A', 4.6, 6.6, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ...[0, 2.6, 5.2, 8].map((u) => ['E', u, u + 0.5, -0.8, 5.3, -0.55, 0, 0xc9b590]), ['E', 0, 8.53, 4.9, 5.28, -0.3, -0.01, 0xc4b196], ['K', 0, 3.85, 4.9, 5.28, -0.3, -0.01, 0xc4b196],
    ['S', 2.4, 3.2, 3.9, 4.5, 0, 0.35, 0xd6d6d0], ['S', 8.1, 8.5, 4.3, 4.65, 0, 0.05, 0x4a453f], ['A', 3.4, 4.2, 2.6, 3.2, 0, 0.35, 0xb9b6ac], ['S', 4, 9, 3.32, 3.4, 0, 0.45, 0x6d655c],
  ],
  floors: [['E', [[0, 0], [8.53, 0], [8.53, -3.85], [0, -3.85]], 5.27, false, 0xd0c5b0]],
  cloths: [['S', 9.1, 15.6, 3.5, 0.38, 1, 0x66756c]],
  boards: [
    ['S', 0.1, 3.75, 0, 3.05, 0.06, 'parking'], ['S', 4.05, 8.95, 2.35, 3.3, 0.12, 'africa', 0.25], ['S', 4.05, 8.95, 0, 2.33, 0.06, 'goods', 0.12], ['S', 9.45, 10.8, 0, 2.95, 0.06, 'door26', 0.05], ['S', 11.1, 15.7, 0, 2.95, 0.06, 'coiffure', 0.12],
    ['S', 0.6, 2, 3.5, 5, 0.05, 'pale'], ...[[4.4, 6], [8.7, 10.3], [12.9, 14.5]].map(([a, z]) => ['S', a, z, 3.5, 5, 0.05, 'pale']), ['A', 0.8, 2, 1.9, 3.2, 0.05, 'pale'], ['A', 7.1, 8.1, 1.9, 3.2, 0.05, 'pale'],
  ],
  pictures: { parking: [365, 305, parking], africa: [588, 114, africa], goods: [441, 210, goods], door26: [122, 266, door26], coiffure: [414, 266, coiffure], pale: [130, 122, roll('#8a7b6a', '#64574a', '#ddd8cb')] },
  glows: [['S', 6.5, 1.2, 3, 2.4, 1.7, 1], ['S', 13.4, 1.2, 3, 2.4, 1.7, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_15': { 7092: yellow, 7086: brown, 26036: glass, 28080: africaHouse } };
