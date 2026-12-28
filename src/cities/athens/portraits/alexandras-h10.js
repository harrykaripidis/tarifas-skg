// Λεωφόρος Αλεξάνδρας, the corner with the pizza shop. Measured on Mapillary 193424556421761, 1494866430931017, 1092042478086574 and 129589759785440 (July 2022), the side street on 688971812404943 (May 2022).
// The map draws the house as far as its balconies and 2.7 m into the neighbour: the corner is drawn in by the balcony, and the last strip of the front wears the neighbour's cream.
import { BAKERY, SHOP, WINDOW, ground, says } from './draw.js';

const AT = [584, -1605], GF = 5.1, FH = 3.1;
const floors = [0, 1, 2, 3, 4].map((k) => GF + FH * k);
const scribble = (g, x, y, a, col) => { (g.strokeStyle = col), (g.lineWidth = a * 0.09), g.beginPath(), g.moveTo(x, y); for (let k = 1; k < 6; k++) g.quadraticCurveTo(x + a * (0.3 * k - 0.4), y + a * (k % 2 ? -0.7 : 0.5), x + a * 0.25 * k, y + a * (k % 3) * 0.15); g.stroke(); };

/** The shop's skin in metres from the corner, a piece of it from `from`. On the side street the same skin runs the other way round, without the poster. */
const skin = (from, wide, turned) => (g, w, h) => {
  const m = w / wide; g.save(); if (turned) g.translate(w, 0), g.scale(-1, 1);
  g.scale(m, m), g.translate(-from, GF), g.scale(1, -1);
  const box = (a, b, c, d, col) => ((g.fillStyle = col), g.fillRect(a, c, b - a, d - c));
  box(-1, 12, 0, 6, '#f0ae08'); (g.fillStyle = 'rgba(90,60,0,.45)');
  for (const x of [1.56, 3.12, 4.7, 5.5, 7.1, 8.66, 9.5]) g.fillRect(x, 2, 0.02, 4); g.fillRect(-1, 3.44, 13, 0.02);
  const green = () => { g.beginPath(), g.moveTo(-1, 6), g.lineTo(3.6, 6), g.lineTo(3.2, GF), g.bezierCurveTo(1.7, 4.6, 0.75, 3.7, 0.4, 2.2), g.lineTo(-1, 1.6), g.closePath(); };
  green(), (g.strokeStyle = '#c3c5c0'), (g.lineWidth = 0.18), g.stroke(), (g.fillStyle = '#12883f'), g.fill();
  g.beginPath(), g.moveTo(-1, 0), g.lineTo(-1, 1.4), g.lineTo(0, 1.95), g.bezierCurveTo(0.9, 2.75, 3, 2.72, 5.2, 2.76), g.bezierCurveTo(8, 2.85, 9.4, 2.72, 10.7, 2.45), g.lineTo(12, 2.4), g.lineTo(12, 0), g.closePath();
  (g.lineWidth = 0.13), g.stroke(), (g.fillStyle = '#c4121f'), g.fill();
  box(0.65, 3.55, 0, 2.25, '#8f9290'), box(0.7, 3.5, 0, 2.2, '#2a2326');
  if (!turned) {
    box(4.05, 7, 0.03, 2.32, '#a9b3ae'), box(4.12, 6.94, 0.1, 2.26, '#b9cfc8'), box(4.32, 6.72, 0.9, 2.26, '#ece9e4'), box(4.32, 6.72, 0.9, 1.78, '#2c2b33');
    box(7.5, 10.04, 0, 2.35, '#8d8f8e'), box(7.55, 9.99, 0, 1.72, '#dcdfe0'), box(7.55, 8.1, 1.76, 2.3, '#23272a'), box(8.13, 9.99, 1.76, 2.3, '#51575a');
    for (let x = 8.2; x < 9.95; x += 0.13) box(x, x + 0.05, 1.76, 2.3, '#dfe1df');
    box(7.2, 7.42, 1.05, 1.35, '#ecebe7');
    g.scale(1, -1); const t = (s, x, y, a, size, col, face = 'plain') => { g.save(), g.translate(x, -y), g.scale(0.01, 0.01), says(g, s, 0, 0, a * 100, face, size * 100, col, 800), g.restore(); };
    t('TAKE AWAY', 5.52, 2.03, 2.1, 0.32, '#c4121f');
    for (const [x, price, n] of [[4.95, '€4', '6'], [6.1, '€6,50', '8']]) (g.fillStyle = '#d51d2a'), g.beginPath(), g.arc(x, -1.53, 0.29, 0, 7), g.fill(), t(price, x, 1.53, 0.5, 0.27, '#fff'), t('ΠΙΤΣΑ ' + n, x, 1.13, 0.9, 0.14, '#f2efe8'), t('ΚΟΜΜΑΤΙΑ', x, 0.99, 0.9, 0.14, '#f0ae08');
  }
  g.restore();
};
function sign(g, w, h) {
  ground(g, w, h, '#b9bcb8'), (g.fillStyle = '#eeb01c'), g.fillRect(4, 4, w - 8, h * 0.8);
  (g.fillStyle = '#1d4a3c'), g.beginPath(), g.moveTo(w * 0.72, 4), g.lineTo(w - 4, 4), g.lineTo(w - 4, h * 0.36), g.quadraticCurveTo(w * 0.86, h * 0.1, w * 0.72, 4), g.fill();
  (g.fillStyle = '#cf1526'), g.beginPath(), g.moveTo(4, h * 0.3), g.quadraticCurveTo(w * 0.2, h * 0.14, w * 0.5, h * 0.15), g.quadraticCurveTo(w * 0.85, h * 0.17, w - 4, h * 0.42), g.lineTo(w - 4, h * 0.84), g.lineTo(4, h * 0.84), g.fill();
  g.save(), g.transform(1, 0, -0.16, 1, h * 0.09, 0); says(g, 'PIZZA', w * 0.4, h * 0.44, w * 0.62, 'plain', h * 0.2, '#fff', 800), says(g, 'E', w * 0.17, h * 0.65, w * 0.2, 'plain', h * 0.2, '#fff', 800), says(g, 'X', w * 0.3, h * 0.64, w * 0.2, 'plain', h * 0.25, '#f3c11d', 800), says(g, 'PRES', w * 0.61, h * 0.65, w * 0.46, 'plain', h * 0.2, '#fff', 800); g.restore();
  // the shop's telephone numbers stand here: strokes only
  (g.fillStyle = '#137a3e'), g.fillRect(0, h * 0.86, w, h * 0.14), (g.fillStyle = '#e9efe6'); for (const y of [0.89, 0.945]) for (let k = 0; k < 9; k++) g.fillRect(w * (0.12 + 0.09 * k), h * y, w * 0.05, h * 0.03);
}
/** Entrance of the flats and the driving school, 7.45 m by 5.1. */
function grey(g, w, h) {
  const m = w / 7.45, r = (a, b, c, d, col) => ((g.fillStyle = col), g.fillRect(a * m, h - d * m, (b - a) * m, (d - c) * m));
  ground(g, w, h, '#8f8d88');
  for (const a of [0.35, 3.9]) { r(a, a + 3.05, 3.2, 4.75, '#55534e'); for (let k = 0; k < 3; k++) r(a + 0.05 + k, a + 0.98 + k, 3.27, 4.68, ['#a09f98', '#8d8c85', '#3a3937'][a < 1 ? k : k % 2]); }
  r(0.35, 3.4, 0, 2.95, '#25221f'); for (let k = 0; k < 4; k++) r(0.45 + 0.75 * k, 1.1 + 0.75 * k, 0.15, 2.3, '#3b3a37'), r(0.45 + 0.75 * k, 1.1 + 0.75 * k, 2.4, 2.85, '#55544f');
  r(3.9, 6.95, 2.15, 3.15, '#ebeae4'); says(g, 'ΣΧΟΛΗ ΟΔΗΓΩΝ', 5.42 * m, h - 2.38 * m, 2.7 * m, 'plain', 0.36 * m, '#1f57a4', 800);
  const tri = (x) => { (g.fillStyle = '#f0c022'), (g.strokeStyle = '#cf2b22'), (g.lineWidth = 0.07 * m), g.beginPath(), g.moveTo(x * m, h - 3.07 * m), g.lineTo((x + 0.26) * m, h - 2.65 * m), g.lineTo((x - 0.26) * m, h - 2.65 * m), g.closePath(), g.fill(), g.stroke(); };
  tri(4.25), tri(6.6); for (const [x, col] of [[5, '#cf2b22'], [5.8, '#2563b0']]) (g.fillStyle = col), g.beginPath(), g.arc(x * m, h - 2.85 * m, 0.23 * m, 0, 7), g.fill(); r(4.84, 5.16, 2.81, 2.89, '#fff'), r(5.77, 5.83, 2.7, 3, '#fff');
  r(3.9, 6.95, 0, 2.1, '#4a4a47'); for (let k = 0; k < 3; k++) r(3.97 + k, 4.9 + k, 0.35, 2.03, '#6d6e69');
  r(6.98, 7.42, 0, 3.1, '#c9c6be'); for (const [x, y] of [[7, 1.9], [7.02, 1.3], [7, 0.8]]) scribble(g, x * m, h - y * m, 0.36 * m, '#26262a');
}
/** Side street: gate, and the shop's service door with a grating. */
function gate(g, w, h) {
  ground(g, w, h, '#8a1a18'); (g.fillStyle = '#2a1512'), g.fillRect(w * 0.03, h * 0.08, w * 0.36, h * 0.92); (g.fillStyle = '#54211b'); for (let k = 0; k < 12; k++) g.fillRect(w * (0.045 + 0.029 * k), h * 0.2, w * 0.013, h * 0.8); g.fillRect(w * 0.03, h * 0.18, w * 0.36, h * 0.03);
  (g.strokeStyle = '#5d100f'), (g.lineWidth = 3), g.strokeRect(w * 0.44, h * 0.07, w * 0.53, h * 0.92), g.strokeRect(w * 0.44, h * 0.07, w * 0.33, h * 0.92);
  (g.fillStyle = '#451412'); for (let k = 0; k < 7; k++) g.fillRect(w * 0.49, h * (0.23 + 0.03 * k), w * 0.23, h * 0.018);
  (g.fillStyle = '#e8e6e0'), g.fillRect(w * 0.83, h * 0.42, w * 0.06, h * 0.13), (g.strokeStyle = '#c22'), g.beginPath(), g.arc(w * 0.86, h * 0.47, w * 0.02, 0, 7), g.stroke();
  scribble(g, w * 0.46, h * 0.86, w * 0.13, '#1a1414'), scribble(g, w * 0.62, h * 0.82, w * 0.14, '#1a1414'), scribble(g, w * 0.55, h * 0.6, w * 0.08, '#a9615a');
}
function grille(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#6d6248'), f.addColorStop(0.3, '#35322d'), f.addColorStop(1, '#262625'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.strokeStyle = 'rgba(150,146,138,.5)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 9) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); (g.fillStyle = '#4b1614'), g.fillRect(w * 0.3, 0, 5, h);
}
const dim = (g, w, h) => { ground(g, w, h, '#43211d'); for (let k = 0; k < 3; k++) (g.fillStyle = ['#59605a', '#4d544f', '#666a63'][k]), g.fillRect(w * (0.015 + 0.33 * k), h * 0.04, w * 0.31, h * 0.92); };
const blind = (col, line) => (g, w, h) => { ground(g, w, h, '#d6d4ce'), (g.fillStyle = col), g.fillRect(5, 5, w - 10, h - 8), (g.fillStyle = line); for (let y = 9; y < h - 4; y += 6) g.fillRect(5, y, w - 10, 1.5); };
function tyres(g, w, h) { ground(g, w, h, '#d9d6cd'); const a = w / 9; for (let y = 0; y * a < h; y++) for (const x of [0, 1, 7, 8]) if ((x + y) % 2) (g.fillStyle = '#1c1c1e'), g.fillRect(x * a, y * a, a, a); scribble(g, w * 0.32, h * 0.4, w * 0.3, '#55575a'), scribble(g, w * 0.32, h * 0.65, w * 0.3, '#3a3b40'); }

// boards in the narrow street take no shade from the houses across: theirs is painted in
const shaded = (draw) => (g, w, h) => { draw(g, w, h), (g.fillStyle = 'rgba(12,10,12,.5)'), g.fillRect(0, 0, w, h); };

const RED = 0x9a1a1b, BROWN = 0x8b857c, BLUE = 0x858994, CREAM = 0xcdc3ae, BAND = 0xa3a09a;
const shut = { 1: 'brown', 2: 'taupe', 3: 'white' };
const pizza = {
  name: 'alexandras-h10 pizza', at: AT, seed: 7169, levels: 6, gf: GF, fh: FH, back: 0, first: 1, paint: 0x96938e, slab: [0.24, 0xaaa8a3],
  ring: [[7.8, 1, 1], [8.4, 6.4, 1], [-4.2, 14.3, 0], [-13.3, 1.6, 0], [-12.6, -2.7, 1]],
  frames: { E: { wall: 0 }, S: { wall: 1 }, N: { wall: 4 } },
  flats: { rail: 'bars', iron: 0xb9bab8, cloth: false }, worn: { N: 0.35, S: 0.5, E: 0.35 },
  storeys: {
    0: [[5.43, 'flats', { tint: 0x96938e }]], 1: [[5.7, 'blind', { tint: BROWN }], [14.87, 'flats', { tint: 0x8f8f92 }]],
    4: [[3.9, 'blind', { tint: BROWN }], [15.2, 'flats', { tint: 0x96938e }], [18, 'blind', { tint: BLUE }], [20.73, 'blind', { tint: CREAM }]],
  },
  plain: [['E', 0, null, -0.8, GF, 0, RED], ['S', 0, null, -0.8, GF, 0, RED], ['N', 0, 10.55, -0.8, GF, 0, RED], ['N', 10.55, 18, -0.8, GF, 0, 0x8f8d88], ['N', 18, null, -0.8, GF, 0, CREAM]],
  panes: [
    ['N', 0.75, 3.45, 0.02, 2.15, 0.1, SHOP, BAKERY, 2], ['E', 1.96, 4.66, 0.02, 2.15, 0.1, SHOP, BAKERY, 2],
    ...floors.flatMap((y, k) => [...(shut[k] ? [] : [['N', 0.36, 3.54, y + 0.14, y + 2.97, 0.04, WINDOW, 0, 1, k + 2]]), ['N', 15.22, 17.68, y + 0.14, y + 2.97, 0.04, WINDOW, 0, 1, k + 2], ['S', 1.3, 4.4, y + 0.14, y + 2.97, 0.04, WINDOW, 0, 1, k + 2]]),
    ...[8, 11.1, 14.2, 17.3].map((y, k) => ['N', 18.7, 20.6, y - 0.5, y + 1.6, 0.04, WINDOW, 0, 1, k + 2]),
  ],
  boxes: [
    ...floors.slice(1).flatMap((y) => [['N', 0, 3.9, y - 0.12, y + 0.14, 0, 0.05, BAND], ['N', 15.2, 18, y - 0.12, y + 0.14, 0, 0.05, 0x9a9da6], ['S', 0, 5.7, y - 0.12, y + 0.14, 0, 0.05, BAND]]),
    ['N', 0, 0.35, GF, 20.6, 0, 0.06, BAND], ['N', 3.55, 3.9, GF, 20.6, 0, 0.06, BAND], ['N', 17.7, 18, GF, 20.6, 0, 0.06, 0x9a9da6],
    ['N', -0.6, 18, 20.55, 20.8, 0, 1.1, 0xb4b2ad], ['E', 0, 5.43, 20.56, 20.79, 0, 1.1, 0xb4b2ad], ['S', 0, 14.87, 20.55, 20.8, 0, 0.8, 0xb4b2ad],
    ['N', 1.2, 2.9, 2.1, 4.06, 0, 0.18, 0x9b9e9a], ['E', 2.51, 4.21, 2.1, 4.06, 0, 0.18, 0x9b9e9a],
    ...[[0, 0.25], [5.7, 6.3], [10.4, 10.95], [14.4, 14.87]].map(([a, z]) => ['S', a, z, -0.8, GF, 0, 0.16, RED]), ['S', 0.25, 14.4, 2.95, 3.35, 0, 0.1, RED],
    ['S', 6.4, 7.4, 0.05, 0.85, 0, 0.4, 0xd4d3cd], ['S', 9.6, 10.35, 3.7, 4.4, 0, 0.45, 0xc9c8c2],
    ['N', 18.05, 20.73, 3.15, 3.35, 0, 1.3, 0xd8d6cf],
  ],
  boards: [
    ['N', 0, 5.28, 0, GF, 0.05, 'skin1', 0.06], ['N', 5.28, 10.55, 0, GF, 0.05, 'skin2', 0.06], ['E', 0, 5.43, 0, GF, 0.05, 'skin3', 0.06],
    ['N', 1.2, 2.9, 2.1, 4.06, 0.2, 'sign', 0.5], ['E', 2.51, 4.21, 2.1, 4.06, 0.2, 'sign', 0.5],
    ['N', 10.55, 18, 0, GF, 0.05, 'grey'], ['N', 18.3, 20.6, 0, 3.1, 0.05, 'tyres'],
    ['S', 0.28, 5.68, 0, 2.93, 0.05, 'gate'], ['S', 6.33, 10.38, 0.1, 2.93, 0.05, 'grille'], ['S', 10.98, 14.38, 0.1, 2.93, 0.05, 'grille'],
    ['S', 0.4, 5.6, 3.38, 4.95, 0.05, 'dim'], ['S', 6.4, 9.5, 3.38, 4.95, 0.05, 'dim'], ['S', 11.05, 14.3, 3.38, 4.95, 0.05, 'pale'],
    ...Object.entries(shut).map(([k, name]) => ['N', 1.4, 3.2, floors[k] + 1, floors[k] + 2.4, 0.05, name]),
    ['N', 11.6, 14.2, floors[0] + 0.25, floors[0] + 0.95, 1.36, 'banner'],
  ],
  pictures: {
    skin1: [475, 459, skin(0, 5.28)], skin2: [475, 459, skin(5.28, 5.27)], skin3: [450, 423, skin(0, 5.43, true)], sign: [204, 235, sign], grey: [560, 383, grey], gate: [410, 222, shaded(gate)], grille: [240, 170, shaded(grille)], dim: [240, 72, shaded(dim)],
    pale: [32, 16, shaded((g, w, h) => ground(g, w, h, '#a39c94'))], tyres: [170, 229, tyres],
    white: [90, 70, blind('#c9cac8', '#aeb0ae')], taupe: [90, 70, blind('#8d8280', '#756b69')], brown: [90, 70, blind('#6e4038', '#573029')],
    banner: [182, 49, (g, w, h) => { ground(g, w, h, '#e4e3dd'), (g.fillStyle = '#3b3b40'); for (const [y, a] of [[0.2, 0.7], [0.5, 0.8], [0.74, 0.6]]) for (let k = 0; k < 11; k++) g.fillRect(w * (0.5 - a / 2 + (a * k) / 11), h * y, (w * a) / 15, h * 0.13); }],
  },
  rails: [['N', -8, -3.7, 0, 0.95, 5.9, 'bars', 0x2c3030]],
  glows: [['N', 2.1, 1.3, 3.2, 3, 2.2, 1.2], ['E', 3.3, 1.3, 3, 2.8, 2.2, 1.2]],
  street: [
    ['clear', 'N', 2.3, 6.5, 2, 'tree'], ['mulberry', 'N', -9.1, 4.7, 0.8],
    ...[[0.5, 5.3], [5.4, 5.3], [10, 5.3], [12, 4.2], [14.8, 5.3]].map(([u, o]) => ['orange', 'N', u, o, 0.65]),
    ['planter', 'N', 3.9, 4.6], ['planter', 'N', 6.7, 4.4], ['planter', 'N', 14, 2.2], ['planter', 'N', 15.6, 2.2], ...[-5.3, -6.5, -7.7].map((u) => ['planter', 'N', u, 2]),
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '20_20': { 7169: pizza } };
