// Πανόρμου with Λουΐζης Ριανκούρ in Αμπελόκηποι. Measured on Mapillary 1111218509517699, 5673875479309302, 322625616577133, 745293569838804, 1554107391658952, 1267832110657041, 621864169280547, 1183438195722041 and 1050641905818545 (June and July 2022),
// and on 505604534459758, 721672492548644, 148658590900928, 480465597142780, 127460419877450, 151240047380433 and 531528768515334 (January and April 2022) for what trees and cars hid later. See src/world/portrait.js for what the numbers are.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [2611, -1974];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const blob = (g, x, y, a, b, col, turn = 0) => { (g.fillStyle = col), g.beginPath(), g.ellipse(x, y, a, b, turn, 0, 7), g.fill(); };
const poly = (g, col, pts) => { (g.fillStyle = col), g.beginPath(), pts.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y))), g.closePath(), g.fill(); };

/** The bathing place on the blind wall, in metres of that wall. The bathers are left out: the game paints no people. */
const mural = (left, right, low, high) => (g, w, h) => {
  const r = dice(11), m = w / (right - left);
  g.save(), g.scale(m, m), g.translate(-left, high), g.scale(1, -1);
  const f = g.createLinearGradient(0, 21, 0, 8); f.addColorStop(0, '#13633c'), f.addColorStop(0.35, '#2f8259'), f.addColorStop(0.7, '#74935f'), f.addColorStop(1, '#8d9270'), (g.fillStyle = f), g.fillRect(0, 5, 14, 17);
  for (let k = 0; k < 150; k++) { const y = 10 + 10.5 * r(); blob(g, 14 * r(), y, 0.4 + 1.1 * r(), 0.05 + 0.07 * r(), ['rgba(190,225,190,.22)', 'rgba(20,95,65,.25)', 'rgba(210,205,130,.2)'][k % 3]); }
  for (let k = 0; k < 60; k++) blob(g, 0.4 + 5 * r(), 16.6 + 4.4 * r(), 0.3 + 0.5 * r(), 0.25 + 0.3 * r(), ['#2c7d3c', '#3f9a4c', '#1d6337'][k % 3]);
  poly(g, '#b3b0a4', [[0, 5], [0, 7.2], [3, 7.3], [6, 7.4], [8.5, 9.2], [11, 10.8], [14, 12.4], [14, 5]]);
  for (let k = 0; k < 150; k++) blob(g, 14 * r(), 5.8 + 3 * r(), 0.09, 0.05, 'rgba(75,72,64,.6)');
  poly(g, '#d5cbb0', [[0.9, 7.4], [1, 9.3], [1.8, 9.9], [3, 9.6], [4.2, 8.6], [4.9, 7.6], [3, 7.1]]), poly(g, 'rgba(110,98,76,.75)', [[1, 7.5], [2.4, 8.4], [4.9, 7.6], [3, 7.1]]);
  blob(g, 9.7, 12.7, 1.35, 1, '#83897c'), blob(g, 9.4, 13, 0.8, 0.5, '#a3a898');
  poly(g, '#9da09a', [[8, 9.9], [9.5, 10.6], [12, 11.2], [13.5, 11.8], [13.5, 10.5], [11, 9.6], [9, 9.3]]), poly(g, '#d2a85c', [[9, 10.9], [12, 11.5], [12.5, 11.1], [9.6, 10.5]]);
  poly(g, '#d8433c', [[7.2, 10.9], [9.5, 11.05], [9.2, 10.5], [7.9, 10.2]]), (g.strokeStyle = '#2f8d45'), (g.lineWidth = 0.18), g.beginPath(), g.moveTo(7.2, 10.8), g.lineTo(7.9, 10.1), g.lineTo(9.3, 10.4), g.stroke();
  (g.strokeStyle = '#e8bf27'), (g.lineWidth = 0.32), g.beginPath(), g.ellipse(1.45, 13, 0.5, 0.42, 0, 0, 7), g.stroke(), blob(g, 5.5, 10.1, 0.55, 0.22, '#ddb12f'), blob(g, 12.35, 10.6, 0.4, 0.5, '#3a9ec4');
  (g.strokeStyle = '#d6d9cc'), (g.lineWidth = 0.1), g.beginPath(), g.ellipse(8.1, 19.5, 1.1, 0.7, -0.3, 0, 7), g.stroke(), blob(g, 8.1, 19.6, 0.3, 0.28, '#d99a3a');
  (g.fillStyle = '#b9b79c'), g.fillRect(6.1, 7, 1.1, 14); for (let k = 0; k < 5; k++) (g.fillStyle = '#e2dfd2'), g.fillRect(6.3, 6.7 + 3.1 * k, 0.72, 1.4), (g.fillStyle = '#3f4a48'), g.fillRect(6.38, 6.8 + 3.1 * k, 0.56, 1.2);
  (g.strokeStyle = '#4f918c'), (g.lineWidth = 0.08), g.strokeRect(11.4, 6.9, 0.95, 0.65); for (let k = 0; k < 3; k++) g.beginPath(), g.moveTo(11.5, 7.05 + 0.17 * k), g.lineTo(12.2, 7.05 + 0.17 * k), g.stroke();
  (g.fillStyle = '#dedbd2'), g.fillRect(0, 5, 14, 0.7), g.fillRect(0, 5, 0.75, 17), g.fillRect(13.3, 5, 0.7, 17);
  g.restore();
};
function playroom(g, w, h) {
  ground(g, w, h, '#77801f'); (g.fillStyle = '#c9d430'); for (let y = 2; y < h; y += 9) g.fillRect(0, y, w, 6);
  blob(g, w * 0.54, h * 0.48, w * 0.36, h * 0.25, '#1f2a86');
  for (const [t, x, y, col] of [['παι', 0.5, 0.34, '#e8d84a'], ['χνι', 0.6, 0.43, '#8fd0c8'], ['δοχώ', 0.54, 0.53, '#e8d84a'], ['ρος', 0.55, 0.63, '#8fd0c8']]) says(g, t, w * x, h * y, w * 0.5, 'comic', h * 0.11, col);
}
const notice = (g, w, h) => { ground(g, w, h, '#d9dc3a'), blob(g, w * 0.18, h * 0.5, h * 0.3, h * 0.3, '#1f2a86'), (g.fillStyle = '#4b5a30'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.38, h * (0.2 + 0.17 * k), w * (0.5 - 0.07 * (k % 2)), 3); };
const portal = (g, w, h) => { ground(g, w, h, '#1c2023'), (g.fillStyle = '#7d3f20'), g.fillRect(w * 0.37, 0, w * 0.41, h), (g.fillStyle = '#5c2c15'), g.fillRect(w * 0.57, 0, 3, h), (g.fillStyle = '#c8c5bc'), g.fillRect(0, 0, w, 4), g.fillRect(0, h - 5, w, 5); };

const PALE = 0xb3c3d1, LIGHT = 0xd9dad6;
const bathers = {
  name: 'panormou-riankour mural', at: AT, seed: 4293, levels: 6, gf: 4.6, fh: 3.1, back: 1, first: 1, paint: PALE, slab: [0.24, LIGHT],
  flats: { rail: 'bars', iron: 0xc9ccca, cloth: 0xa8553a },
  ring: [[-14.7, 24.7, 1], [-4.5, 15.1, 1], [8, 21.3, 2], [3.9, 25.8, 2], [1.9, 29.2, 2], [3.5, 30.9, 2], [-1.7, 36.7, 2], [-6.6, 32.7, 0]],
  frames: { D: { wall: 0 }, M: { wall: 1 } },
  storeys: { 0: [[1.4, 'blind'], [9.7, 'flats'], [13.98, 'blind']], 1: [[13.96, 'blind', { tint: 0xdedbd2 }]] },
  plain: [['D', 0, null, -0.8, 4.6, 0, 0x8fa6bb], ['M', 0, null, -0.8, 4.6, 0, 0xd8d5cc]],
  panes: [['D', 2.6, 3.7, 1.9, 3.9, 0.04, WINDOW, 0, 1, 1], ['D', 7.3, 9.6, 2.3, 3.95, 0.04, WINDOW, 0, 2, 1], ['D', 10.4, 11.4, 2.8, 4, 0.04, WINDOW, 0, 1, 1],
    ...[0, 1, 2, 3].map((k) => ['D', 10.3, 11.7, 5.1 + 3.1 * k, 7.3 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1])],
  boxes: [
    ['M', 0, 10.7, 17, 20.7, -0.6, 0, 0xdedbd2], ['M', 10.7, 13.96, 17, 18, -0.3, 0, 0xdedbd2], ['D', 0, 13.98, 17, 17.9, -0.25, 0, PALE],
    ...[0, 1, 2].map((k) => ['D', 4.3, 6.7, -0.8, 1.9 - 0.6 * k, 0.9 * k, 0.9 * (k + 1), 0x9a9b98]), ['D', 6.72, 6.95, 1.9, 4.6, 0, 1.1, 0xb9b6ac], ['D', 4.05, 4.28, 1.9, 4.6, 0, 1.1, 0xb9b6ac],
    ['D', 11.4, 13, -0.8, 1.5, 0, 0.03, 0x23272b], ['D', 3.4, 4.85, -0.8, 0.8, 3.62, 3.82, LIGHT], ['D', 6.75, 10.9, -0.8, 0.8, 3.62, 3.82, LIGHT],
    ...[0, 1, 2, 3].flatMap((k) => [['D', 10.2, 11.8, 5 + 3.1 * k, 5.9 + 3.1 * k, 0.05, 0.3, 0xc3ccd2]]),
  ],
  rails: [['D', 3.4, 4.85, 0.8, 0.75, 3.72, 'bars', 0xe8e8e4], ['D', 6.75, 10.9, 0.8, 0.75, 3.72, 'bars', 0xe8e8e4], ['D', 4.88, 6.72, 0, 1.75, 3.72, 'bars', 0xe8e8e4]],
  hedges: [['D', 7.2, 10.4, 2.3, 1.9], ['M', 0.6, 13.4, 2.4, 1.7]],
  boards: [['M', 0.05, 13.9, 5.2, 17.95, 0.04, 'low'], ['M', 0.05, 10.65, 17.95, 20.65, 0.04, 'high'], ['D', 11.85, 13.3, 2, 4.2, 0.12, 'play', 0.05], ['D', 10.3, 11.7, 2, 2.7, 0.09, 'notice'], ['D', 4.3, 6.68, 1.92, 4.1, 0.05, 'portal']],
  pictures: { low: [554, 510, mural(0.05, 13.9, 5.2, 17.95)], high: [424, 108, mural(0.05, 10.65, 17.95, 20.65)], play: [160, 243, playroom], notice: [140, 70, notice], portal: [190, 174, portal] },
  street: [
    ['clear', 'M', 8.7, 9, 1.5, 'tree'], ['clear', 'M', 17.2, 4.8, 1.5, 'tree'],
    ['plane', 'M', 3.9, 10.6, 1.5], ['plane', 'D', 2.84, 6.1, 1.7], ['plane', 'D', 21.4, 6.1, 1.6],
    ['orange', 'M', 1.2, 4, 1.4], ['orange', 'M', 8.8, 3.8, 1.4], ['orange', 'M', 14.6, 3.4, 1.4],
  ],
};

const APRICOT = 0xe3b983, BROWN = 0x5a4a44, ORANGE = 0xd9854c, FRAME = 0x3a3533;
const badge = (g, x, y, r) => { blob(g, x, y, r, r, '#8c1f2b'), blob(g, x, y, r * 0.72, r * 0.72, '#f1ece2'), blob(g, x, y + r * 0.12, r * 0.4, r * 0.46, '#4a403c'), blob(g, x, y + r * 0.02, r * 0.26, r * 0.26, '#f1ece2'), (g.strokeStyle = '#f1ece2'), (g.lineWidth = r * 0.07), g.setLineDash([r * 0.12, r * 0.1]), g.beginPath(), g.arc(x, y, r * 0.86, 0, 7), g.stroke(), g.setLineDash([]); };
const lettering = (g, text, x, y, wide, face, size, col) => { (g.shadowColor = '#3a2a22'), (g.shadowBlur = size * 0.14); for (let k = 0; k < 3; k++) says(g, text, x, y, wide, face, size, col); g.shadowBlur = 0; };
// A board has no holes, and white letters are lost on the pale slab: the whole ground is the awning in its own shade.
const behind = (g, w, h) => ground(g, w, h, '#a85c34');
const mikel = (g, w, h) => { behind(g, w, h), badge(g, h * 0.5, h * 0.5, h * 0.47), lettering(g, 'mikel', w * 0.42, h * 0.46, w * 0.3, 'brush', h * 0.5, '#f5b81c'), lettering(g, 'coffee', w * 0.77, h * 0.48, w * 0.4, 'plain', h * 0.42, '#ffffff'); };
const small = (g, w, h) => { behind(g, w, h), badge(g, w * 0.5, h * 0.44, h * 0.42), lettering(g, 'mikel', w * 0.5, h * 0.84, w * 0.8, 'brush', h * 0.26, '#f5b81c'); };
const cafe = {
  name: 'panormou-riankour coffee', at: AT, seed: 20106, levels: 6, gf: 4.2, fh: 2.85, back: 1, first: 1, sun: true, paint: APRICOT, slab: [0.28, 0xdcd8ce],
  flats: { rail: 'bars', iron: 0x8d8a84, cloth: 0xc9ae90 },
  ring: [[-2.4, -30.9, 0], [2.7, -26.7, 1], [-8.4, -14.6, 1], [-14.1, -14.6, 1], [-14.5, -30.6, 0]],
  frames: { R: { wall: 1 }, S: { wall: 2 }, P: { wall: 3 } },
  storeys: { 1: [[11.5, 'flats'], [16.39, 'blind', { tint: 0xf0cf83 }]], 2: [[5.66, 'flats']], 3: [[4.8, 'blind', { tint: 0xe4e2dc }], [15.97, 'flats']] },
  plain: [['R', 0, 11, -0.8, 4.2, 0, BROWN], ['R', 11, null, -0.8, 4.2, 0, 0xe6c680], ['S', 0, null, -0.8, 4.2, 0, BROWN], ['P', 0, 4.8, -0.8, 4.2, 0, 0xd9d7d0], ['P', 4.8, null, -0.8, 4.2, 0, BROWN]],
  panes: [
    ...[0.6, 3.7, 6.8].map((u) => ['R', u, u + 2.6, 0.05, 2.35, 0.05, SHOP, CAFE]), ['R', 0.6, 9.4, 2.68, 3.3, 0.05, BIG, CAFE, 5], ['S', 0.5, 2.5, 0.05, 2.35, 0.05, SHOP, CAFE], ['S', 3.1, 5.1, 0.05, 2.35, 0.05, SHOP, CAFE], ['S', 0.6, 5, 2.68, 3.3, 0.05, BIG, CAFE, 3],
    ['P', 5.4, 8.6, 0.05, 2.35, 0.05, SHOP, CAFE], ['P', 9, 12.2, 0.05, 2.35, 0.05, SHOP, CAFE], ['P', 12.6, 15.4, 0.05, 2.35, 0.05, SHOP, CAFE], ['P', 5.4, 15.4, 2.68, 3.3, 0.05, BIG, CAFE, 6],
    ...[0, 1, 2, 3].map((k) => ['R', 12.6, 13.5, 4.9 + 2.85 * k, 6.2 + 2.85 * k, 0.04, WINDOW, 0, 1, k + 1]),
  ],
  boxes: [
    ['R', -1.4, 10.8, 2.4, 2.62, 0, 3.2, 0x7a675f], ['S', -3, 7, 2.41, 2.61, 0, 3.18, 0x7a675f], ['P', 0.3, 16, 2.42, 2.6, 0, 3, 0x7a675f],
    ...[2.4, 6.5, 10.65].map((u) => ['R', u, u + 0.14, -0.2, 2.4, 3, 3.14, FRAME]), ...[-2.95, 1.9, 6.8].map((u) => ['S', u, u + 0.14, -0.2, 2.41, 2.98, 3.12, FRAME]), ...[0.4, 4.2, 8.2, 12.2].map((u) => ['P', u, u + 0.14, -0.2, 2.42, 2.8, 2.94, FRAME]),
    ['R', 0, 16.39, 15.6, 15.85, -0.1, 0.06, 0xdcd8ce],
  ],
  rails: [['R', 2.5, 10.7, 0, 0.8, 3.08, 'glass', 0x6e7672], ['P', 0.4, 12.3, 0, 0.95, 2.88, 'glass', 0x6e7672]],
  cloths: [['R', 0, 9.6, 3.9, 1.35, 0.55, ORANGE], ['S', 0.1, 5.5, 3.9, 1.35, 0.55, ORANGE], ['P', 5, 15.9, 3.9, 1.3, 0.5, ORANGE], ['R', 9.8, 13.6, 3.4, 2.6, 0.9, 0xc9b9a0]],
  hedges: [['R', 3, 6, 3.4, 0.8]],
  boards: [['R', 1.2, 4.7, 3.45, 4.35, 1.5, 'mikel', 0.5], ['P', 10.4, 13.9, 3.45, 4.35, 1.5, 'mikel', 0.5], ['S', 2.4, 3.6, 3.4, 4.45, 1.5, 'small', 0.5]],
  pictures: { mikel: [420, 108, mikel], small: [140, 122, small] },
  glows: [['R', 5, 1.6, 4, 3, 2, 1.2], ['S', 2.8, 1.6, 3, 3, 2, 1.2], ['P', 10, 1.5, 4, 3, 2, 1.2]],
  street: [['clear', 'P', -0.3, 4.3, 1.5, 'tree'], ['clear', 'P', 7.2, 4.5, 1.5, 'tree'], ['clear', 'P', 14.6, 4.6, 1.5, 'tree'], ['mulberry', 'P', 1.8, 4.4, 1.1]],
};

const face = (g, x, y, a, tip) => {
  g.save(), g.translate(x, y), g.rotate(-0.2), (g.strokeStyle = '#fbf6f2'), (g.lineWidth = a * 0.09), g.strokeRect(-a * 0.6, -a * 0.36, a * 1.2, a * 0.72);
  if (tip) g.beginPath(), g.moveTo(-a * 0.6, -a * 0.36), g.lineTo(-a * 0.98, 0), g.lineTo(-a * 0.6, a * 0.36), g.stroke();
  blob(g, -a * 0.1, -a * 0.1, a * 0.05, a * 0.07, '#fbf6f2'), blob(g, a * 0.2, -a * 0.1, a * 0.05, a * 0.07, '#fbf6f2'), g.beginPath(), g.arc(a * 0.05, -a * 0.02, a * 0.24, 0.3, 2.7), g.stroke(), g.restore();
};
const edged = (g, w, h, col) => { ground(g, w, h, '#efe9e4'), (g.fillStyle = col), g.fillRect(3, 3, w - 6, h - 6); };
const smile = (col, tip) => (g, w, h) => { edged(g, w, h, col), face(g, w * 0.5, h * 0.5, h * 0.78, tip); };
const school = (col, tip) => (g, w, h) => { edged(g, w, h, col), face(g, w * 0.17, h * 0.55, h * 0.36, tip), says(g, 'φροντιστήρια', w * 0.55, h * 0.28, w * 0.46, 'plain', h * 0.15, '#fbf6f2', 500), says(g, 'πουκαμισάς', w * 0.63, h * 0.56, w * 0.66, 'plain', h * 0.36, '#fbf6f2'); };
const thirty = (g, w, h) => { ground(g, w, h, '#c9683f'), face(g, w * 0.5, h * 0.2, w * 0.6, false), says(g, '30', w / 2, h * 0.62, w * 0.9, 'plain', w * 0.62, '#f3d9c4'), says(g, 'ΧΡΟΝΙΑ', w / 2, h * 0.8, w * 0.84, 'plain', w * 0.22, '#f3d9c4'); };
const dance = (g, w, h) => { ground(g, w, h, '#3b3a3b'), (g.strokeStyle = '#d3b3ab'), (g.lineWidth = h * 0.07), g.beginPath(), g.arc(w * 0.22, h * 0.5, h * 0.38, 0, 7), g.stroke(), g.beginPath(), g.moveTo(w * 0.13, h * 0.55), g.lineTo(w * 0.2, h * 0.3), g.lineTo(w * 0.22, h * 0.7), g.lineTo(w * 0.31, h * 0.4), g.stroke(), says(g, 'ΣΧΟΛΗ', w * 0.7, h * 0.33, w * 0.48, 'plain', h * 0.33, '#f1efec'), says(g, 'ΧΟΡΟΥ', w * 0.7, h * 0.68, w * 0.48, 'plain', h * 0.33, '#f1efec'); };
const dancing = (g, w, h) => { ground(g, w, h, '#3b3a3b'), says(g, 'DANCE', w * 0.5, h * 0.5, w * 0.86, 'plain', h * 0.62, '#f1efec', 800); };
// Leaves hide all but the first word of this sign: the rest is strokes on purpose.
const centre = (g, w, h) => { ground(g, w, h, '#e4e6e1'), (g.strokeStyle = '#6fa83a'), (g.lineWidth = h * 0.14), g.beginPath(), g.arc(h * 0.6, h * 0.5, h * 0.28, 0.6, 5.2), g.stroke(), says(g, 'ΚΕΝΤΡΟ', w * 0.42, h * 0.5, w * 0.36, 'plain', h * 0.42, '#4f5a52'), (g.fillStyle = '#7d877f'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.64 + 0.05 * k), h * 0.36, w * 0.032, h * 0.3); };
const CONCRETE = 0x857d6d, rows = [0, 1, 2, 3], cols = [[1.3, 4], [4.55, 7.3], [8.5, 11.15]];
const lessons = {
  name: 'panormou-riankour school', at: AT, seed: 20114, levels: 5, gf: 6, fh: 2.88, back: 0, first: 9, paint: CONCRETE, slab: [0.2, CONCRETE],
  ring: [[-2.4, -30.9, 0], [-2.7, -42.6, 2], [2.1, -43, 2], [7.9, -46.4, 0], [11.3, -36, 1], [2.7, -26.7, 0]],
  frames: { L: { wall: 4 } },
  storeys: { 4: [[12.65, 'blind']] },
  plain: [['L', 0, null, -0.8, 6, 0, 0x7b7467]],
  panes: [...rows.flatMap((k) => cols.map(([a, z]) => ['L', a, z, 6.08 + 2.88 * k, 7.62 + 2.88 * k, 0.05, BIG, OFFICE, 2, k + 1])), ...cols.map(([a, z]) => ['L', a, z, 3.05, 4.9, 0.05, BIG, OFFICE, 2]), ['L', 1.3, 4, 0.05, 2.2, 0.05, SHOP, SMALL], ['L', 4.55, 7.3, 0.05, 2.7, 0.05, SHOP, SMALL], ['L', 8.5, 11.15, 0.05, 2.7, 0.05, SHOP, SMALL]],
  boxes: [...[[0, 1.2], [4.08, 4.48], [7.38, 8.42], [11.25, 12.65]].map(([a, z]) => ['L', a, z, -0.8, 17.6, 0, 0.14, CONCRETE]), ['L', 0.4, 8, 17.9, 18.5, -1.2, -0.2, 0x6d6a64]],
  boards: [
    ...rows.flatMap((k) => { const y = 7.7 + 2.88 * k, d = k === 2 ? 'dark' : 'red'; return [['L', 1.3, 4, y, y + 1.18, 0.12, `${d} face`, 0.25], ['L', 4.55, 7.3, y, y + 1.18, 0.12, `${d} name`, 0.25], ['L', 8.5, 11.15, y, y + 1.18, 0.12, `${d} face`, 0.25]]; }),
    ['L', 7.4, 8.4, 9, 11.8, 0.2, 'thirty', 0.1], ['L', 7.4, 8.4, 14.7, 17.5, 0.2, 'thirty', 0.1], ['L', 1.3, 4, 4.95, 6, 0.12, 'dance', 0.2], ['L', 4.55, 7.3, 4.95, 6, 0.12, 'dancing', 0.2], ['L', 0.9, 4.1, 2.25, 2.95, 0.2, 'centre', 0.2],
  ],
  pictures: { 'red face': [190, 83, smile('#c9303a', false)], 'dark face': [190, 83, smile('#5b2434', true)], 'red name': [240, 103, school('#c9303a', false)], 'dark name': [240, 103, school('#5b2434', true)], thirty: [80, 224, thirty], dance: [270, 105, dance], dancing: [270, 103, dancing], centre: [300, 66, centre] },
  street: [['clear', 'L', 4.9, 4.8, 1.5, 'tree']],
};

const BLACK = 0x24231f, YELLOW = '#d9bf35';
const gyro = (g, x, y, r) => {
  blob(g, x, y, r, r, YELLOW), blob(g, x, y, r * 0.93, r * 0.93, '#24231f'), blob(g, x, y, r * 0.88, r * 0.88, YELLOW);
  (g.strokeStyle = '#24231f'), (g.lineWidth = r * 0.07), g.beginPath(); for (let a = 0; a < 13; a += 0.3) g.lineTo(x + Math.cos(a) * r * 0.021 * a, y + Math.sin(a) * r * 0.021 * a); g.stroke();
  const round = (word, from, step) => [...word].forEach((c, k) => { const a = from + step * k; g.save(), g.translate(x + Math.sin(a) * r * 0.58, y - Math.cos(a) * r * 0.58), g.rotate(step > 0 ? a : a + Math.PI), says(g, c, 0, 0, r, 'comic', r * 0.46, '#24231f', 800), g.restore(); });
  round('Γύρο', -0.85, 0.56), round('Γύρω', Math.PI + 0.85, -0.56);
};
const logo = (g, w, h) => { ground(g, w, h, '#24231f'), gyro(g, w / 2, h / 2, h * 0.49); };
const souvlaki = (g, w, h) => { ground(g, w, h, '#24231f'), gyro(g, w * 0.09, h * 0.5, h * 0.46), gyro(g, w * 0.91, h * 0.5, h * 0.46), says(g, 'Σουβλάκια + Μαγειρευτά', w * 0.5, h * 0.5, w * 0.62, 'comic', h * 0.46, YELLOW); };
const door = (g, w, h) => { ground(g, w, h, '#d9d7d1'), (g.strokeStyle = '#a5a39c'), (g.lineWidth = 3), g.strokeRect(5, 5, w - 10, h - 5), (g.fillStyle = '#39413f'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.34 + 0.17 * (k % 2)), h * (0.2 + 0.09 * (k >> 1)), w * 0.14, h * 0.07); (g.fillStyle = '#bdbab2'), g.fillRect(w * 0.24, h * 0.6, w * 0.52, h * 0.3); };
const grill = {
  name: 'panormou-riankour grill', at: AT, seed: 4288, levels: 7, gf: 6.3, fh: 3.05, back: 1, first: 1, sun: true, paint: 0xbfbab0, slab: [0.26, 0xc6c1b7],
  flats: { rail: 'wall', iron: 0x3d4a66, cloth: 0x1f7a5c, stripes: false },
  ring: [[20.1, 26, 0], [13.7, 22.8, 1], [13.2, 13.9, 1], [22.5, 13.5, 0]],
  frames: { W: { wall: 1 }, N: { wall: 2 }, F: { wall: 2, from: [6.9, 4.8], to: [6.9, 0] } },
  storeys: { 1: [[8.92, 'blind', { tint: 0xd8c6b0 }]], 2: [[0.5, 'blind'], [7.6, 'flats'], [9.32, 'blind']] },
  plain: [['W', 0, null, -0.8, 6.3, 0, 0xcbb9a4], ['N', 0, 6.9, -0.8, 6.3, 0, BLACK], ['N', 6.9, null, -0.8, 6.3, 0, 0xc9c5bd]],
  panes: [
    ['N', 0.25, 2.3, 0.1, 2.55, 4.84, SHOP, CAFE], ['N', 2.45, 4.3, 0.1, 2.55, 4.84, SHOP, CAFE], ['N', 4.5, 5.6, 0, 2.55, 4.84, DOOR], ['N', 5.75, 6.75, 0.6, 2.55, 4.84, SHOP, CAFE], ['F', 0.3, 4.4, 0.8, 2.5, 0.04, BIG, CAFE, 3],
    ['N', 7.6, 8.9, 3.9, 5.4, 0.04, WINDOW, 0, 1, 1], ...[0, 1, 2, 3, 4].map((k) => ['N', 8, 8.9, 7.2 + 3.05 * k, 8.5 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]),
  ],
  boxes: [['N', 0, 6.9, -0.8, 3.75, 0, 4.8, BLACK], ['N', 0, 6.9, 4.2, 6, 0, 0.9, BLACK], ['N', 0, 6.95, 4.75, 4.87, 0.9, 0.94, 0x8a2f2a], ['N', 0, 6.95, 4.98, 5.1, 0.9, 0.94, 0xcfc39a], ['N', 7.4, 9.1, 2.6, 2.8, 0, 0.5, 0x55514b],
    ...[0.9, 2.6, 4.3, 6].map((u) => ['N', u - 0.03, u + 0.03, 3.6, 4.1, 4.95, 5.01, 0xb39a3f])],
  rounds: [0.9, 2.6, 4.3, 6].map((u) => ['N', u, 5.12, 0.2, 3.46, 3.62, 0xdfe3e4]),
  boards: [['N', 0.02, 6.88, 2.66, 3.4, 4.86, 'souvlaki', 0.5], ['N', 2.67, 4.71, 4.18, 6.22, 1, 'logo', 0.4], ['N', 7.8, 8.8, 0, 2.3, 0.06, 'door']],
  pictures: { souvlaki: [690, 74, souvlaki], logo: [220, 220, logo], door: [100, 230, door] },
  glows: [['N', 3.4, 6, 4, 3, 2.2, 1.3]],
};

const CREAM = 0xd9cfba;
const lozenge = (g, x, y, a, word = true) => { poly(g, '#e3a92c', [[x - a, y], [x, y - a * 0.6], [x + a, y], [x, y + a * 0.6]]); if (word) says(g, 'ZIMARI', x, y + a * 0.04, a * 1.1, 'plain', a * 0.27, '#2a2a28'); };
const zimari = (g, w, h) => { ground(g, w, h, '#ddd7ca'), (g.fillStyle = '#55534e'); for (const y of [0.3, 0.7]) g.fillRect(0, h * y, w, 3); lozenge(g, w / 2, h / 2, w * 0.49); };
const valance = (g, w, h) => { ground(g, w, h, '#1f2321'); for (let k = 0; k < 6; k++) says(g, 'ZIMARI', w * (0.09 + 0.165 * k), h * 0.55, w * 0.1, 'plain', h * 0.34, '#dfe3df'); };
const guard = (g, w, h) => {
  ground(g, w, h, '#2f3a34'); const r = dice(5); for (let k = 0; k < 160; k++) blob(g, w * r(), h * (0.4 + 0.45 * r()), 7, 5, ['rgba(95,140,60,.5)', 'rgba(60,95,45,.55)'][k % 2]);
  for (let k = 0; k < 4; k++) { const x = w * (k + 0.5) / 4; if (k % 2) lozenge(g, x, h * 0.36, w * 0.075); else for (let l = 0; l < 5; l++) (g.fillStyle = 'rgba(225,230,222,.8)'), g.fillRect(x - w * (0.04 + 0.012 * (l % 3)), h * (0.2 + 0.1 * l), w * (0.08 + 0.024 * (l % 3)), 3.5); }
  (g.fillStyle = '#171a18'); for (let k = 0; k <= 4; k++) g.fillRect((w * k) / 4 - 3, 0, 6, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h - 8, w, 8);
};
function crepes(g, w, h) {
  ground(g, w, h, '#201c1c'); (g.fillStyle = '#39403f'), g.fillRect(w * 0.06, h * 0.32, w * 0.88, h * 0.62);
  says(g, 'ΚΡΕΠΕΣ', w * 0.36, h * 0.16, w * 0.5, 'comic', h * 0.17, '#e9e7e2'), blob(g, w * 0.86, h * 0.16, h * 0.1, h * 0.1, '#c8842c'), blob(g, w * 0.86, h * 0.17, h * 0.06, h * 0.05, '#7c2320');
  for (const [x, y, a, b] of [[0.1, 0.55, 0.16, 0.42], [0.42, 0.55, 0.16, 0.42]]) { (g.fillStyle = '#e6e2d8'), g.fillRect(w * x, h * y, w * a, h * b), blob(g, w * (x + a / 2), h * (y + 0.05), 6, 6, '#c2452c'), (g.fillStyle = '#8b867c'); for (let k = 0; k < 9; k++) g.fillRect(w * (x + 0.015), h * (y + 0.1 + 0.033 * k), w * (a - 0.03 - 0.02 * (k % 3)), 2); }
  (g.fillStyle = '#8e1f26'), g.fillRect(w * 0.72, h * 0.62, w * 0.14, h * 0.26), says(g, 'Moto Crepes', w * 0.79, h * 0.7, w * 0.12, 'comic', h * 0.05, '#f0dccb'), (g.fillStyle = '#e9e7e2'), g.fillRect(w * 0.76, h * 0.38, w * 0.15, h * 0.12), says(g, 'DELIVERY', w * 0.835, h * 0.44, w * 0.14, 'plain', h * 0.05, '#2a2a28');
  (g.fillStyle = '#7c1a22'), g.fillRect(0, 0, w * 0.05, h), g.fillRect(w * 0.64, 0, w * 0.045, h), g.fillRect(0, h * 0.97, w, h * 0.03);
}
const creperie = {
  name: 'panormou-riankour zimari', at: AT, seed: 4290, levels: 6, gf: 4, fh: 3.08, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.3, 0xd8d1c1],
  flats: { rail: 'wall', iron: 0xd3ccbc, cloth: 0xd5d2c8, stripes: false },
  // The map draws one house of three storeys here. The photographs show a tall one, and beside it a low shop that is only boxes below.
  ring: [[20.1, 26, 0], [22.5, 13.5, 1], [28.1, 13.7, 1], [32.15, 15, 2], [25.3, 28.7, 0]],
  frames: { Z: { wall: 1 }, X: { wall: 2 }, C: { wall: 2, from: [-5.2, 0], to: [0, 0] } },
  storeys: { 1: [[5.6, 'flats']], 2: [[0.6, 'blind'], [4.25, 'flats']], 3: [[15.32, 'blind', { tint: 0xd9c9aa, worn: 0.4 }]] },
  plain: [['Z', 0, null, -0.8, 4, 0, 0x2b2826], ['X', 0, null, -0.8, 4, 0, 0x2b2826]],
  panes: [['Z', 0.4, 2.7, 0.05, 2.9, 0.05, SHOP, CAFE], ['Z', 3, 5.2, 0.05, 2.9, 0.05, SHOP, CAFE], ['X', 0.6, 3.8, 0.05, 2.9, 0.05, SHOP, CAFE]],
  boxes: [
    ['C', 0, 3.9, -0.8, 3.25, -8, 3.7, 0x2a2323], ['C', -0.06, 3.96, 3.25, 3.4, -8, 3.85, 0x7c1a22], ['C', 3.9, 5.18, -0.8, 3, -8, 0, 0xd6c3a0],
    ['Z', 0, 5.6, 19.4, 20.3, -0.2, 0, CREAM], ['X', 0, 4.25, 19.4, 20.3, -0.2, 0, CREAM],
    ['Z', 0, 5.3, -0.3, 1.65, 4.2, 4.26, 0x171a18], ['X', 0.3, 3.4, -0.3, 1.65, 4.2, 4.26, 0x171a18],
  ],
  rails: [['C', 0, 3.6, 0, 1, 4.7, 'bars', 0x8e1f26], ['Z', 0, 5.6, 20.3, 0.6, -0.1, 'bars', 0x6d3a52], ['X', 0, 4.25, 20.3, 0.6, -0.1, 'bars', 0x6d3a52]],
  cloths: [['Z', -0.3, 5.5, 3.65, 3.2, 0.55, 0x1f2321], ['X', 0.3, 4.5, 3.66, 3.2, 0.55, 0x1f2321], ['X', -0.6, 0.6, 3.4, 1.4, 0.9, 0x9a958c]],
  hedges: [['Z', 0.2, 5.1, 3.8, 1.8], ['C', 4, 5.1, 0.7, 2.6]],
  boards: [['Z', 0, 5.3, 0.02, 1.62, 4.3, 'guard', 0.06], ['X', 0.3, 3.4, 0.02, 1.62, 4.3, 'guard', 0.06], ['Z', -0.3, 5.5, 2.85, 3.13, 3.25, 'valance', 0.15], ['X', 0.3, 4.4, 2.85, 3.13, 3.25, 'valance', 0.15], ['Z', 0.1, 1.5, 3.95, 4.8, 1.5, 'zimari', 0.4], ['C', 0.02, 3.88, 0, 3.22, 3.76, 'crepes', 0.25]],
  pictures: { guard: [560, 170, guard], valance: [560, 28, valance], zimari: [170, 104, zimari], crepes: [420, 350, crepes] },
  glows: [['Z', 2.8, 1.8, 3.4, 3, 2.2, 1.2], ['C', 2, 4.6, 3, 2, 2, 1]],
  street: [['orange', 'Z', 2.05, 6.1, 1.3], ['mulberry', 'X', -0.1, 6.3, 1], ['cabinet', 'Z', 5.4, 5.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '28_19': { 4293: bathers, 20106: cafe, 4288: grill, 4290: creperie }, '28_18': { 20114: lessons } };
