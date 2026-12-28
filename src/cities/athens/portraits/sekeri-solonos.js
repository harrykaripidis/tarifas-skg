// Σέκερη, Σόλωνος and Κανάρη in Κολωνάκι. Measured on Mapillary 1355423891545346, 544148776691542, 1385163175336018 and 273174711473691 (November 2021), and on 836616940627526, 170383358669654, 1322196778293932,
// 1070668500184310, 264266712495900 and 139958605236928 (April 2022). See src/world/portrait.js for what the numbers are.
// The panoramas stand up to some metres off their true places, so widths along a wall are shared out by the order and proportion of the bays, not read off the straightened pictures.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [401, -176];
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const seams = (front, long, step, top, col) => Array.from({ length: Math.floor(top / step) }, (_, k) => [front, 0.02, long - 0.02, step * (k + 1) - 0.02, step * (k + 1) + 0.02, 0, 0.02, col]);

/** A bay of cut stone with a round arch in it; its seams fall on those of `seams`. */
const arch = (wide, open, top, step, stone, seam, wedge, inside) => (g, w, h) => {
  const m = w / wide, Y = (y) => h - (y / 4.9) * h, r = (open / 2) * m, x = w / 2, spring = Y(top) + r;
  ground(g, w, h, stone), (g.fillStyle = seam);
  for (let y = step; y < 4.9; y += step) g.fillRect(0, Y(y) - 2, w, 4);
  if (wedge) {
    (g.fillStyle = wedge), g.beginPath(), g.arc(x, spring, r + 0.42 * m, Math.PI, 0), g.lineTo(x + r, spring), g.lineTo(x - r, spring), g.fill(), (g.strokeStyle = seam), (g.lineWidth = 3);
    for (let k = 0; k <= 10; k++) { const a = Math.PI * (1 + k / 10); g.beginPath(), g.moveTo(x + r * Math.cos(a), spring + r * Math.sin(a)), g.lineTo(x + (r + 0.42 * m) * Math.cos(a), spring + (r + 0.42 * m) * Math.sin(a)), g.stroke(); }
  }
  g.save(), g.beginPath(), g.moveTo(x - r, Y(0.15)), g.lineTo(x - r, spring), g.arc(x, spring, r, Math.PI, 0), g.lineTo(x + r, Y(0.15)), g.closePath(), g.clip();
  shade(g, x - r, 0, 2 * r, h, '#3d4446', '#15171a'), inside(g, x - r, 2 * r, Y, m), g.restore();
  (g.strokeStyle = '#1a1a1b'), (g.lineWidth = 6), g.beginPath(), g.moveTo(x - r, Y(0.15)), g.lineTo(x - r, spring), g.arc(x, spring, r, Math.PI, 0), g.lineTo(x + r, Y(0.15)), g.stroke();
};
const figure = (g, x, foot, tall, top, low) => {
  const t = tall; (g.fillStyle = '#8d857b'), g.fillRect(x - t * 0.02, foot - t * 0.89, t * 0.04, t * 0.05);
  (g.fillStyle = low), g.fillRect(x - t * 0.08, foot - t * 0.48, t * 0.07, t * 0.48), g.fillRect(x + t * 0.01, foot - t * 0.48, t * 0.07, t * 0.48);
  (g.fillStyle = top), g.beginPath(), g.moveTo(x - t * 0.05, foot - t * 0.85), g.lineTo(x + t * 0.05, foot - t * 0.85), g.lineTo(x + t * 0.15, foot - t * 0.76), g.lineTo(x + t * 0.15, foot - t * 0.45), g.lineTo(x - t * 0.15, foot - t * 0.45), g.lineTo(x - t * 0.15, foot - t * 0.76), g.fill();
};
const shopGlass = (g, x, a, Y, m) => {
  (g.fillStyle = '#121315'), g.fillRect(x, Y(2.95), a, 0.12 * m), shade(g, x + a * 0.6, Y(2.5), a * 0.32, 2 * m, '#6b5535', '#2c2216');
  figure(g, x + a * 0.24, Y(0.45), 1.7 * m, '#4a4d55', '#22242a'), figure(g, x + a * 0.5, Y(0.45), 1.7 * m, '#5e3a30', '#1f2126');
  (g.fillStyle = 'rgba(200,212,215,.12)'), g.beginPath(), g.moveTo(x, Y(3.6)), g.lineTo(x + a * 0.5, Y(4.4)), g.lineTo(x + a * 0.8, Y(4.4)), g.lineTo(x, Y(2.6)), g.fill();
};
const shutter = (g, x, a, Y, m) => { (g.fillStyle = '#23262a'), g.fillRect(x, 0, a, Y(0)); (g.fillStyle = '#34383c'); for (let y = 0.2; y < 4.4; y += 0.11) g.fillRect(x, Y(y), a, 0.04 * m); (g.fillStyle = '#17181a'), g.fillRect(x + a * 0.48, 0, a * 0.04, Y(0)); };
const grid = (g, x, a, Y, m) => {
  shade(g, x, Y(3), a, 2.9 * m, '#6b5d38', '#262117'), (g.strokeStyle = '#7c6d48'), (g.lineWidth = 1.5), g.beginPath();
  for (let k = 0; k <= 12; k++) g.moveTo(x + (a * k) / 12, Y(2.4)), g.lineTo(x + (a * k) / 12, Y(0.7)), g.moveTo(x, Y(0.7 + 0.14 * k)), g.lineTo(x + a, Y(0.7 + 0.14 * k));
  g.stroke(), (g.fillStyle = '#19191a'), g.fillRect(x, Y(3.1), a, 0.12 * m), g.fillRect(x + a * 0.5 - 3, Y(3), 6, 3 * m);
};
const louvres = (g, w, h) => { ground(g, w, h, '#8b8b8f'); for (const x of [0.06, 0.53]) { (g.fillStyle = '#c9c8cb'), g.fillRect(w * x, h * 0.03, w * 0.41, h * 0.94), (g.fillStyle = '#8f8f95'); for (let y = 0.08; y < 0.92; y += 0.035) if (Math.abs(y - 0.5) > 0.03) g.fillRect(w * (x + 0.05), h * y, w * 0.31, h * 0.014); } };

const CREAM = 0xdcc797, SEAM = 0xa8936a, BUTTER = 0xe6dbb4, TRIM = 0xece8df;
/** A window of the upper floor in its white frame, on a balcony of wrought iron or on a sill. */
const noble = (front, u, balcony) => ({
  pane: [front, u - 0.6, u + 0.6, balcony ? 5.75 : 6.3, 8.6, 0.05, BIG, OFFICE, 1, 1],
  box: [[front, u - 0.85, u - 0.6, balcony ? 5.7 : 6.2, 8.6, 0, 0.1, TRIM], [front, u + 0.6, u + 0.85, balcony ? 5.7 : 6.2, 8.6, 0, 0.1, TRIM], [front, u - 1, u + 1, 8.6, 8.95, 0, 0.24, TRIM],
    ...(balcony ? [[front, u - 1.1, u + 1.1, 5.44, 5.64, 0, 0.85, TRIM], [front, u - 0.8, u - 0.6, 5.05, 5.44, 0, 0.45, TRIM], [front, u + 0.6, u + 0.8, 5.05, 5.44, 0, 0.45, TRIM]] : [[front, u - 0.95, u + 0.95, 6.05, 6.2, 0, 0.16, TRIM]])],
  rail: balcony ? [[front, u - 1.06, u + 1.06, 5.64, 0.95, 0.8, 'ornate', 0x1f1f20]] : [],
});
const upper = [noble('S', 2.9, false), noble('S', 7, true), noble('S', 11.2, true), noble('S', 15.1, false), noble('S', 19.2, true), noble('C', 2.1, true), noble('K', 5.3, true), noble('K', 10.2, true)];
const lantern = (front, u) => [[front, u - 0.04, u + 0.04, 3.2, 3.26, 0, 0.42, 0x1d1d1e], [front, u - 0.13, u + 0.13, 2.65, 3.15, 0.22, 0.48, 0x4d4a42], [front, u - 0.17, u + 0.17, 3.15, 3.2, 0.18, 0.52, 0x1d1d1e]];
const brioni = {
  name: 'sekeri-solonos arches', at: AT, seed: 21906, levels: 2, gf: 5.4, fh: 4.6, back: 0, first: 9, paint: BUTTER, slab: [0.2, 0xece8df],
  ring: [[-24.9, -25.1, 0], [-11.8, -23.7, 1], [-4.8, -12.7, 1], [-5.2, -8.5, 1], [-26.7, -12.1, 0]],
  frames: { K: { wall: 1 }, C: { wall: 2 }, S: { wall: 3 } },
  storeys: { 1: [[13.05, 'blind']], 2: [[4.22, 'blind']], 3: [[21.83, 'blind']] },
  plain: [['K', 0, null, -0.8, 5.4, 0, CREAM], ['C', 0, null, -0.8, 5.4, 0, CREAM], ['S', 0, null, -0.8, 5.4, 0, CREAM]],
  panes: [...upper.map((n) => n.pane), ['K', 8.1, 12.3, 0.4, 2.5, 0.05, BIG, CLOTHES, 2], ['K', 8.1, 12.3, 2.85, 4.3, 0.05, BIG, CLOTHES, 2]],
  boxes: [
    ...seams('K', 13.05, 0.49, 4.9, SEAM), ...seams('C', 4.2, 0.49, 4.9, SEAM), ...seams('S', 21.8, 0.49, 4.9, SEAM), ...upper.flatMap((n) => n.box),
    ...[['K', 13.05], ['C', 4.2], ['S', 21.8]].flatMap(([f, l]) => [[f, 0, l, 5.02, 5.2, 0, 0.16, CREAM], [f, 0, l, 9.35, 9.6, 0, 0.18, TRIM], [f, 0, l, 9.7, 9.95, 0, 0.55, TRIM], [f, 0, l, -0.8, 0.1, 0, 0.09, 0xcfc8b8]]),
    ...[['K', 0, 0.55], ['C', 0, 0.5], ['C', 3.7, 4.2], ['S', 21.25, 21.8], ['S', 12.95, 13.35]].map(([f, a, z]) => [f, a, z, 5.4, 9.35, 0, 0.1, TRIM]),
    ['K', 8, 12.4, 2.5, 2.85, 0, 0.14, CREAM],
    ...lantern('K', 0.35), ...lantern('K', 7.5), ...lantern('C', 0.3), ...lantern('C', 3.9), ...lantern('S', 21.45), ...lantern('S', 17.2), ...lantern('S', 13.2),
    ['S', 10, 12.6, -0.8, 0.12, 0, 0.9, 0xd9d6cf], ['S', 13.5, 16.8, -0.8, 0.12, 0, 0.9, 0xd9d6cf],
  ],
  rails: upper.flatMap((n) => n.rail),
  boards: [
    ['K', 0.75, 2.95, 0, 4.9, 0.06, 'sekeri-solonos slim'], ['K', 3.4, 6.7, 0, 4.9, 0.06, 'sekeri-solonos shop arch'], ['C', 0.5, 3.7, 0, 4.9, 0.06, 'sekeri-solonos shut arch'],
    ['S', 17.7, 21, 0, 4.9, 0.06, 'sekeri-solonos shut arch'], ['S', 13.5, 16.8, 0, 4.9, 0.06, 'sekeri-solonos shop arch'], ['S', 10.2, 12.4, 0, 4.9, 0.06, 'sekeri-solonos slim'], ['S', 5.4, 8.7, 0, 4.9, 0.06, 'sekeri-solonos shop arch'], ['S', 1.2, 4.5, 0, 4.9, 0.06, 'sekeri-solonos shut arch'],
    ['K', 7.95, 12.45, 3.75, 4.75, 0.95, 'sekeri-solonos brioni', 0, 0.85], ['K', 7.95, 12.45, 3.5, 3.75, 0.95, 'sekeri-solonos black'],
    ['K', 1.2, 2.5, 6.2, 8.6, 0.06, 'sekeri-solonos rook'], ['S', 15.9, 18.4, 4.95, 5.5, 0.2, 'sekeri-solonos navy'], ['C', 3.72, 4.1, 1.2, 2.3, 0.1, 'sekeri-solonos menu', 0.5],
  ],
  pictures: {
    'sekeri-solonos slim': [200, 445, arch(2.2, 1.4, 4, 0.49, '#dcc797', '#a8936a', '#e0cd9f', shopGlass)], 'sekeri-solonos shop arch': [300, 445, arch(3.3, 2.4, 4.3, 0.49, '#dcc797', '#a8936a', '#e0cd9f', shopGlass)],
    'sekeri-solonos shut arch': [300, 445, arch(3.3, 2.4, 4.3, 0.49, '#dcc797', '#a8936a', '#e0cd9f', shutter)],
    'sekeri-solonos brioni': [400, 116, (g, w, h) => { ground(g, w, h, '#17181a'), g.transform(1, -0.06, -0.3, 1, h * 0.17, w * 0.03), says(g, 'Brioni', w / 2, h * 0.55, w * 0.6, 'brush', 72, '#f1f0ec'); }], 'sekeri-solonos black': [16, 8, (g, w, h) => ground(g, w, h, '#131416')],
    'sekeri-solonos rook': [104, 192, (g, w, h) => { ground(g, w, h, '#ece8df'), (g.fillStyle = '#d9d2bf'), g.fillRect(w * 0.1, h * 0.06, w * 0.8, h * 0.88), (g.fillStyle = '#5b5c60'); for (const [x, y, a, b] of [[0.3, 0.3, 0.1, 0.06], [0.45, 0.3, 0.1, 0.06], [0.6, 0.3, 0.1, 0.06], [0.3, 0.35, 0.4, 0.05], [0.37, 0.41, 0.26, 0.2], [0.3, 0.62, 0.4, 0.04], [0.25, 0.67, 0.5, 0.05]]) g.fillRect(w * x, h * y, w * a, h * b); }],
    // the letters on it are too far off in every photo to be read
    'sekeri-solonos navy': [200, 44, (g, w, h) => { ground(g, w, h, '#1f2836'), (g.fillStyle = '#4d5a70'); for (let k = 0; k < 9; k++) g.fillRect(24 + 17 * k, h * 0.35, 11, h * 0.3); }],
    'sekeri-solonos menu': [44, 126, (g, w, h) => { ground(g, w, h, '#15130f'), (g.fillStyle = '#e9b04a'); for (let k = 0; k < 7; k++) g.fillRect(6, 12 + 16 * k, 20 + ((k * 7) % 13), k % 3 ? 4 : 8); }],
  },
  street: [['clear', 'K', 6, 2, 7], ['clear', 'C', 2, 2, 3.5], ['clear', 'S', 5, 2, 5.5], ['clear', 'S', 15, 2, 5.5], ['orange', 'S', 3, 3, 1.6], ['orange', 'S', 7.6, 3, 1.76], ['orange', 'S', 12, 3, 1.6], ['bush', 'S', 17.2, 0.8, 0.45], ['planter', 'C', 0.4, 0.6], ['planter', 'K', 0.3, 0.6],
    ...[1.5, 3.5, 5.5, 7.5, 9.5, 11.5].map((u) => ['bollard', 'K', u, 1.7])],
  hedges: [['S', 3.8, 6.8, 3, 0.7], ['S', 8.4, 11.2, 3, 0.7]],
  glows: [['K', 5, 1.2, 2.6, 2.4, 1.9, 1.2], ['K', 10.2, 1.2, 2.4, 3, 2, 1.2]],
};

const PINK = 0xdcc8cb, APRICOT = 0xd9a468, SILL = 0xd6cccb;
/** A shop window: pale room, bright upright frames, clothes on stands. */
const display = (g, w, h) => {
  shade(g, 0, 0, w, h, '#4c4a45', '#25231f'), (g.fillStyle = '#a9ab9b'), g.fillRect(w * 0.87, 0, w * 0.13, h), (g.fillStyle = '#8f8d80'), g.fillRect(0, h * 0.9, w, h * 0.1);
  (g.strokeStyle = '#fbf8ee'), (g.lineWidth = w * 0.02), g.strokeRect(w * 0.08, h * 0.22, w * 0.18, h * 0.7), g.strokeRect(w * 0.62, h * 0.22, w * 0.18, h * 0.7);
  for (const [x, top, low] of [[0.17, '#7d3338', '#3a3d45'], [0.38, '#4d8385', '#4d8385'], [0.52, '#b9ab8e', '#4b5666'], [0.71, '#48634f', '#2f3238']]) figure(g, w * x, h * 0.9, h * 0.6, top, low);
  (g.fillStyle = '#24262a'), g.fillRect(0, 0, w, 6), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h), g.fillRect(0, h - 6, w, 6);
};
const oldDoor = (g, w, h) => { ground(g, w, h, '#77787a'); for (const x of [0.06, 0.52]) (g.fillStyle = '#9a9b9c'), g.fillRect(w * x, h * 0.03, w * 0.42, h * 0.95), (g.fillStyle = '#26282b'), g.fillRect(w * (x + 0.09), h * 0.1, w * 0.24, h * 0.5), (g.fillStyle = '#85868a'), g.fillRect(w * (x + 0.07), h * 0.68, w * 0.28, h * 0.24); };
const shutters = [['E', 0.4, 1.5, 5.2, 6.9], ['E', 0.4, 1.5, 8.9, 10.3], ['E', 2.8, 3.8, 4.45, 6.9], ['E', 4.7, 5.7, 4.45, 6.9], ['E', 3.7, 4.7, 7.95, 10.3], ['E', 5.4, 5.9, 8.9, 10.3],
  ['F', 1.1, 2.1, 4.45, 6.9], ['F', 2.7, 3.7, 4.45, 6.9], ['F', 1.9, 2.9, 7.95, 10.3], ['F', 0.9, 1.35, 8.7, 10.3], ['F', 3.45, 3.9, 8.7, 10.3], ['F', 6.3, 7.4, 5.2, 6.9], ['G', 1.4, 2.6, 5.2, 6.9]];
const benetton = {
  name: 'sekeri-solonos pink', at: AT, seed: 16518, levels: 3, gf: 4.2, fh: 3.5, back: 0, first: 9, paint: PINK, slab: [0.2, SILL],
  ring: [[9.5, -4.5, 1], [3.6, -5.6, 1], [5.8, -14.5, 1], [2.2, -19.9, 0], [22.4, -28.2, 2], [26.5, -21.7, 0], [21.1, -20.8, 0], [13.5, -18.9, 0], [13.2, -15.5, 0], [11.2, -15.6, 0]],
  frames: { G: { wall: 0 }, F: { wall: 1 }, E: { wall: 2 } },
  storeys: { 0: [[6, 'blind']], 1: [[9.17, 'blind']], 2: [[6.49, 'blind']] },
  plain: [['G', 0, null, -0.8, 4.2, 0, APRICOT], ['F', 0, null, -0.8, 4.2, 0, APRICOT], ['E', 0, null, -0.8, 4.2, 0, APRICOT]],
  panes: [['G', 2.6, 4.4, 0.05, 2.9, 0.05, SHOP, CLOTHES]],
  boxes: [
    ['E', 2.4, 6.3, 4.2, 4.4, 0, 0.95, SILL], ['F', 0.5, 4.4, 4.2, 4.4, 0, 0.95, SILL], ['E', 3.3, 5.1, 7.7, 7.9, 0, 0.8, SILL], ['F', 1.5, 3.3, 7.7, 7.9, 0, 0.8, SILL],
    ...[['E', 2.8], ['E', 5.7], ['F', 0.9], ['F', 3.9]].map(([f, u]) => [f, u, u + 0.2, 3.85, 4.2, 0, 0.6, SILL]),
    ['F', 5, 9.1, 4.15, 4.3, 0, 0.12, SILL], ['G', 0, 5.95, 3.75, 3.95, 0, 0.45, 0xe0aa6a],
    // the loggias of the top floor: a dark opening with balusters before it
    ...[['F', 6], ['G', 1.1]].flatMap(([f, u]) => [[f, u, u + 1.8, 8.8, 10.5, 0, 0.03, 0x8d7f84], ...[0, 1, 2, 3, 4, 5, 6].map((k) => [f, u + 0.08 + 0.25 * k, u + 0.2 + 0.25 * k, 8, 8.7, 0.02, 0.14, TRIM]), [f, u - 0.05, u + 1.85, 8.7, 8.82, 0, 0.2, TRIM], [f, u - 0.05, u + 1.85, 7.88, 8, 0, 0.2, TRIM]]),
    ['G', 0, 6, 10.95, 11.2, 0, 0.75, 0xd9b5a6], ['F', 0, 9.15, 10.95, 11.19, 0, 0.45, 0xd9b5a6], ['E', 0, 6.48, 10.95, 11.2, 0, 0.3, 0xd9b5a6],
    ...[['E', 2.25], ['F', 0.45], ['F', 4.7], ['G', 5]].map(([f, u]) => [f, u, u + 0.25, 2, 2.35, 0, 0.16, 0x6f6a64]),
  ],
  rails: [['E', 2.44, 6.26, 4.4, 0.95, 0.9, 'ornate', 0x2a2a2c], ['F', 0.54, 4.36, 4.4, 0.95, 0.9, 'ornate', 0x2a2a2c], ['E', 3.34, 5.06, 7.9, 0.95, 0.75, 'ornate', 0x2a2a2c], ['F', 1.54, 3.26, 7.9, 0.95, 0.75, 'ornate', 0x2a2a2c]],
  boards: [
    ['E', 0.4, 1.8, 0, 2.95, 0.06, 'sekeri-solonos old door'], ['E', 2.95, 5.75, 0.25, 3.15, 0.06, 'sekeri-solonos display', 0.35], ['F', 1, 3.8, 0.25, 3.15, 0.06, 'sekeri-solonos display', 0.35], ['F', 5.4, 8, 0.25, 3.15, 0.06, 'sekeri-solonos display', 0.35], ['G', 0.25, 2.5, 0.2, 2.95, 0.06, 'sekeri-solonos display', 0.35],
    ['G', 0.2, 4.7, 3.08, 3.62, 0.08, 'sekeri-solonos benetton', 0.1], ...shutters.map((s) => [...s, 0.06, 'sekeri-solonos louvres']),
  ],
  pictures: { 'sekeri-solonos old door': [130, 274, oldDoor], 'sekeri-solonos display': [290, 300, display], 'sekeri-solonos louvres': [90, 190, louvres], 'sekeri-solonos benetton': plate(495, 60, '#d9a468', [['UNITED COLORS OF BENETTON', 0.54, 'plain', 34, '#4a433c']]) },
  street: [['clear', 'G', 3, 2, 4], ['clear', 'F', 4.5, 2, 5], ['clear', 'E', 3, 2, 4], ['orange', 'G', 4.8, 3, 1.76], ...[1, 3, 5, 7].map((u) => ['bollard', 'F', u, 2]), ...[1.5, 3.5, 5.5].map((u) => ['bollard', 'E', u, 2])],
  glows: [['G', 2.4, 1.2, 3, 2.4, 1.9, 1.2], ['F', 2.4, 1.2, 2.6, 2.4, 1.9, 1.2], ['E', 4.3, 1.2, 2.6, 2.4, 1.9, 1.2]],
};

const CHALK = 0xe2ddd3, JOINT = 0x9d978d, UP = [0, 1, 2, 3].map((k) => 5.2 + 3.1 * k);
const concept = {
  name: 'sekeri-solonos white', at: AT, seed: 22288, levels: 6, gf: 5.2, fh: 3.1, back: 1, first: 1, paint: 0xe3dfd6, slab: [0.22, 0xd8d3c8], flats: { rail: 'bars', iron: 0x8f918f, cloth: false },
  ring: [[2.4, 6.3, 1], [17.8, 8.7, 0], [16.5, 17.4, 2], [14.2, 17.1, 2], [12.8, 26.5, 0], [-0.4, 24.5, 1]],
  frames: { N: { wall: 0 }, W: { wall: 5 } },
  storeys: { 0: [[15.59, 'blind']], 5: [[2.2, 'blind'], [10, 'flats', { tint: 0xe3dfd6 }], [17.8, 'flats', { tint: 0xe3dfd6 }], [18.41, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.2, 0, CHALK], ['W', 0, null, -0.8, 5.2, 0, CHALK]],
  panes: UP.flatMap((y, k) => [['N', 0.9, 2.9, y + 0.9, y + 2.5, 0.05, BIG, OFFICE, 1, k + 1], ['N', 4, 6.4, y + 0.9, y + 2.5, 0.05, BIG, OFFICE, 2, k + 1], ['N', 7, 9.2, y + 0.9, y + 2.5, 0.05, BIG, OFFICE, 1, k + 1], ['N', 10.9, 12.3, y + 0.1, y + 2.5, 0.05, BIG, OFFICE, 1, k + 1]]),
  boxes: [
    ...seams('N', 15.59, 0.6, 5, JOINT), ...seams('W', 18.41, 0.6, 5, JOINT), ['N', 0, 15.59, 4.95, 5.2, 0, 0.6, 0xd8d3c8], ['W', 0, 12.3, 4.95, 5.2, 0, 0.6, 0xd8d3c8],
    ...UP.map((y) => ['N', 10.2, 13.1, y - 0.1, y + 0.08, 0, 0.95, 0xd8d3c8]), ['W', 12.6, 13.2, -0.8, 3.6, 0, 0.12, 0x7f7b76], ['W', 15.6, 16.2, -0.8, 3.6, 0, 0.12, 0x7f7b76], ['W', 12.6, 16.2, 3.4, 3.7, 0, 0.13, 0x7f7b76],
    ['W', 4.9, 4.96, 3.95, 4.02, 0, 0.95, 0x222222],
  ],
  rounds: [['W', 14.4, 0, 1.9, 3.75, 3.95, 0xcfc9bd, -90, 90]],
  rails: UP.map((y) => ['N', 10.24, 13.06, y + 0.08, 0.95, 0.9, 'bars', 0x8f918f]),
  boards: [
    ['N', 0.7, 3.9, 0, 4.9, 0.06, 'sekeri-solonos white arch'], ['N', 5.3, 8.5, 0, 4.9, 0.06, 'sekeri-solonos white arch'], ['N', 9.9, 13.1, 0, 4.9, 0.06, 'sekeri-solonos white arch'],
    ['W', 1.4, 4.6, 0, 4.9, 0.06, 'sekeri-solonos white arch'], ['W', 5.8, 9, 0, 4.9, 0.06, 'sekeri-solonos white arch'],
    ...[['N', 4.2], ['N', 8.8], ['W', 10]].map(([f, u]) => [f, u, u + 0.9, 2.2, 3.1, 0.1, 'sekeri-solonos i-D', 0.25]), ['W', 13.2, 15.6, 0, 3.4, 0.06, 'sekeri-solonos iron'], ['W', 5, 5.65, 2.9, 3.9, 0.3, 'sekeri-solonos red', 0.1],
    ['W', 0.25, 1.15, 3.5, 3.9, 0.06, 'sekeri-solonos plate W'], ['N', 14.4, 15.3, 3.5, 3.9, 0.06, 'sekeri-solonos plate N'],
  ],
  pictures: {
    'sekeri-solonos white arch': [290, 444, arch(3.2, 2.4, 4.1, 0.6, '#e2ddd3', '#9d978d', null, grid)],
    'sekeri-solonos i-D': plate(110, 110, '#1b1b1c', [['i-D', 0.45, 'plain', 52, '#f0efec'], ['CONCEPTSTORES', 0.82, 'plain', 11, '#cfcdc8']]), 'sekeri-solonos red': plate(72, 110, '#a81f35', [['i-D', 0.4, 'plain', 32, '#f4e9ea'], ['PROJECTS', 0.68, 'plain', 11, '#e9c9cd']]),
    'sekeri-solonos plate W': plate(108, 48, '#24407c', [['ΟΔΟΣ ΚΑΝΑΡΗ', 0.35, 'plain', 14, '#eef0f4'], ['KANARI', 0.72, 'plain', 12, '#eef0f4']]), 'sekeri-solonos plate N': plate(108, 48, '#24407c', [['ΟΔΟΣ ΣΟΛΩΝΟΣ', 0.35, 'plain', 14, '#eef0f4'], ['SOLONOS', 0.72, 'plain', 12, '#eef0f4']]),
    'sekeri-solonos iron': [190, 270, (g, w, h) => { ground(g, w, h, '#191817'), (g.fillStyle = '#33302d'), g.fillRect(8, 8, w - 16, h * 0.16); for (const x of [0.05, 0.52]) for (let k = 0; k < 4; k++) (g.strokeStyle = '#4b4742'), (g.lineWidth = 5), g.strokeRect(w * x + 6, h * (0.23 + 0.19 * k), w * 0.4, h * 0.15), g.strokeRect(w * x + 24, h * (0.27 + 0.19 * k), w * 0.2, h * 0.07); }],
  },
  // evergreens, since the mulberries of the game stand bare in winter and these have their leaves in November as in April
  street: [['clear', 'N', 3.5, 2, 4.5], ['clear', 'N', 11.5, 2, 4.5], ['clear', 'W', 5, 2, 5], ['clear', 'W', 14, 2, 5], ['orange', 'N', 14, 2.4, 2.08], ['orange', 'N', 9.7, 2.4, 1.6], ['orange', 'N', 5, 2.4, 1.76], ['orange', 'N', 1, 2.4, 1.6], ['orange', 'W', 11.4, 2.2, 1], ['orange', 'W', 17.4, 2.2, 1], ['cabinet', 'W', 9.6, 0.6], ['bollard', 'N', 15, 2.6], ['bollard', 'N', 12.4, 2.6], ['bollard', 'N', 11, 2.6], ['bollard', 'N', 8, 2.6], ['bollard', 'N', 6.6, 2.6]],
  glows: [['N', 7, 1.2, 2.8, 3, 1.7, 1], ['N', 11.5, 1.2, 2.8, 3, 1.7, 1]],
};

const PALE = 0xd9d6ce, DEEP = -3;
// balconies of its own, since those of the game bring a brick wall behind them to this house
const LOGS = [['S', 16.49, [[1, 3.4, 2], [5, 7.4, 2], [9.2, 11.6, 2], [13, 15.4, 2]]], ['K', 21.65, [[1, 3.4, 2], [5, 8.6, 3], [10.4, 12.8, 2], [14, 17.6, 3], [18.8, 20.8, 2]]]];
const store = (g, w, h) => { ground(g, w, h, '#8f9593'); says(g, 'elpe', w * 0.25, h * 0.36, w * 0.4, 'plain', h * 0.52, '#161f78', 800), says(g, 'dison', w * 0.67, h * 0.36, w * 0.46, 'plain', h * 0.52, '#2f9a18', 800), says(g, 'Store', w * 0.76, h * 0.8, w * 0.3, 'plain', h * 0.28, '#ffffff'); };
const elpedison = {
  name: 'sekeri-solonos arcade', at: AT, seed: 27740, levels: 6, gf: 4.4, fh: 3.1, back: 0, first: 1, paint: PALE, slab: [0.24, 0xd2cec4], flats: { rail: 'bars', iron: 0xd6d2c8, cloth: false },
  ring: [[-25.8, 0, 1], [-9.5, 2.5, 1], [-10.4, 8, 1], [-6.6, 8.6, 1], [-9.9, 30, 0], [-27.3, 27.3, 2], [-26.2, 20.2, 2], [-24.5, 20.4, 2], [-23.9, 16.7, 2], [-28.3, 16.1, 0]],
  frames: {
    S: { wall: 0 }, P: { wall: 1 }, Q: { wall: 2 }, K: { wall: 3 },
    SA: { wall: 0, from: [0, DEEP], to: [16.49, DEEP] }, SL: { wall: 0, from: [0, 0], to: [0, DEEP] }, SR: { wall: 0, from: [16.49, DEEP], to: [16.49, 0] },
    KA: { wall: 3, from: [0, DEEP], to: [21.65, DEEP] }, KL: { wall: 3, from: [0, 0], to: [0, DEEP] }, KR: { wall: 3, from: [21.65, DEEP], to: [21.65, 0] },
  },
  storeys: { 0: [[16.49, 'blind']], 1: [[5.57, 'blind']], 2: [[3.85, 'blind']], 3: [[21.65, 'blind']] },
  plain: [['P', 0, null, -0.8, 4.4, 0, 0xb9bbb6], ['Q', 0, null, -0.8, 4.4, 0, 0xb9bbb6], ['SA', 0, null, -0.8, 4.4, 0, 0x6e6a63], ['KA', 0, null, -0.8, 4.4, 0, 0x6e6a63], ...['SL', 'SR', 'KL', 'KR'].map((f) => [f, 0, null, -0.8, 4.4, 0, 0xbab6ac])],
  panes: [
    ['P', 0.5, 5, 0.1, 2.95, 0.05, BIG, OFFICE, 3], ['Q', 0.5, 3.4, 0.1, 2.95, 0.05, BIG, OFFICE, 2],
    ['SA', 0.6, 5.2, 0.1, 3.2, 0.05, BIG, CAFE, 3], ['SA', 5.7, 10.2, 0.1, 3.2, 0.05, BIG, CAFE, 3], ['SA', 10.8, 12.4, 0, 2.7, 0.05, DOOR], ['SA', 13, 16, 0.1, 3.2, 0.05, BIG, SMALL, 2],
    ['KA', 0.7, 5.4, 0.1, 3.2, 0.05, BIG, SMALL, 3], ['KA', 6, 7.7, 0, 2.7, 0.05, DOOR], ['KA', 8.4, 14.2, 0.1, 3.2, 0.05, BIG, OFFICE, 4], ['KA', 14.8, 21, 0.1, 3.2, 0.05, BIG, OFFICE, 4],
    ...LOGS.flatMap(([f, , bays]) => [0, 1, 2, 3, 4].flatMap((k) => bays.map(([a, z, n]) => [f, a, z, 4.5 + 3.1 * k, 6.9 + 3.1 * k, 0.05, BIG, OFFICE, n, k + 1]))),
    ...[0, 1, 2, 3, 4].map((k) => ['P', 0.7, 2, 4.5 + 3.1 * k, 7 + 3.1 * k, 0.05, BIG, OFFICE, 1, k + 1]),
  ],
  boxes: [
    ...LOGS.flatMap(([f, l]) => [0, 1, 2, 3, 4].map((k) => [f, 0, l, 4.21 + 3.1 * k, 4.45 + 3.1 * k, 0.03, 1.3, 0xd2cec4])),
    ...[0, 5.2, 10.4, 15.75].map((u) => ['S', u, u + 0.7, -0.8, 4.4, -0.7, 0.02, PALE]), ...[0, 5.2, 10.4, 15.6, 20.95].map((u) => ['K', u, u + 0.7, -0.8, 4.4, -0.7, 0.02, PALE]), ['P', 0, 0.42, -0.8, 4.4, 0, 0.45, PALE],
    ['S', 0, 16.49, 4.05, 4.4, -0.3, 0, PALE], ['K', 0, 21.65, 4.05, 4.4, -0.3, 0, PALE], ['S', 0, 16.49, 19.75, 20, 0, 1, PALE], ['K', 0, 21.65, 19.75, 20, 0, 1, PALE],
  ],
  floors: [['S', [[0, 0], [16.49, 0], [16.49, DEEP], [0, DEEP]], 4.38, false, 0xc2beb4], ['K', [[0, 0], [21.65, 0], [21.65, DEEP], [0, DEEP]], 4.38, false, 0xc2beb4]],
  rails: [...LOGS.flatMap(([f, l]) => [0, 1, 2, 3, 4].map((k) => [f, 0.05, l - 0.05, 4.45 + 3.1 * k, 0.98, 1.25, 'bars', 0xe2dfd6])), ...[0, 1, 2, 3, 4].map((k) => ['P', 0.6, 2.1, 4.45 + 3.1 * k, 0.95, 0.12, 'bars', 0xd6d2c8])],
  boards: [['P', 0.6, 4.6, 3.05, 4.25, 0.1, 'sekeri-solonos elpedison', 0.3], ['Q', 0.1, 3.7, 3.08, 4.22, 0.1, 'sekeri-solonos elpedison', 0.3], ['P', 1, 1.8, 1.1, 2.3, 0.1, 'sekeri-solonos green', 0.5], ['Q', 1.2, 2, 1.1, 2.3, 0.1, 'sekeri-solonos green', 0.5]],
  pictures: { 'sekeri-solonos elpedison': [400, 120, store], 'sekeri-solonos green': [72, 108, (g, w, h) => { ground(g, w, h, '#58b52f'), (g.fillStyle = '#e8efd6'), g.fillRect(8, 10, w - 16, h * 0.45), (g.fillStyle = '#8a9a5c'), g.fillRect(18, 24, w - 36, h * 0.3), (g.fillStyle = '#e4f3da'); for (let k = 0; k < 3; k++) g.fillRect(12, h * (0.65 + 0.09 * k), w - 24 - 9 * k, 4); }] },
  street: [['clear', 'S', 4, 2, 5], ['clear', 'S', 12.5, 2, 5], ['clear', 'K', 5, 2, 5.5], ['clear', 'K', 16, 2, 5.5], ['orange', 'S', 4.6, 2.4, 1.6], ['orange', 'S', 9.2, 2.4, 1.6], ['orange', 'S', 13.8, 2.4, 1.6], ['orange', 'K', 2.5, 2.2, 1.1], ['orange', 'K', 6.8, 2.2, 1.1], ['orange', 'K', 11.2, 2.2, 1.1], ['cabinet', 'P', 5.1, 0.9], ['basket', 'P', 4, 2.4]],
  glows: [['P', 2.8, 1.2, 3, 3, 1.9, 1.3], ['Q', 1.9, 1.2, 3, 2.4, 1.9, 1.3]],
};

const SNOW = 0xe4e5ea, FLOORS = [0, 1, 2, 3].map((k) => 4 + 3.1 * k), BAYS = [[0.55, 3.85], [4.4, 7.65], [8.2, 11.45]];
const office = {
  name: 'sekeri-solonos office', at: AT, seed: 16533, levels: 5, gf: 4, fh: 3.1, back: 0, first: 9, paint: SNOW, slab: [0.2, SNOW],
  ring: [[6.9, -37.1, 0], [14.6, -25, 0], [2.2, -19.9, 1], [-4.4, -29.9, 0]],
  frames: { F: { wall: 2 }, A: { wall: 2, from: [0, DEEP], to: [11.98, DEEP] }, L: { wall: 2, from: [0, 0], to: [0, DEEP] }, R: { wall: 2, from: [11.98, DEEP], to: [11.98, 0] } },
  storeys: { 2: [[11.98, 'blind']] },
  plain: [['A', 0, null, -0.8, 4, 0, 0x8b8a86], ['L', 0, null, -0.8, 4, 0, SNOW], ['R', 0, null, -0.8, 4, 0, SNOW]],
  panes: [...BAYS.flatMap(([a, z]) => FLOORS.map((y, k) => ['F', a, z, y + (k < 2 ? 1 : 0.5), y + 2.6, 0.04, BIG, OFFICE, k < 2 ? 1 : 3, k + 1])), ['A', 0.7, 3.7, 0.1, 3, 0.05, BIG, SMALL, 2], ['A', 4.5, 7.5, 0, 2.9, 0.05, DOOR]],
  boxes: [...[0, 3.85, 7.65, 11.45].map((u) => ['F', u, u + 0.53, -0.8, 16.4, -0.3, 0.32, SNOW]), ['F', 0, 11.98, 3.75, 4, -0.3, 0, SNOW], ['F', 4, 8, 10, 10.25, 0, 1.3, SNOW], ['F', 0, 11.98, 16.2, 16.45, 0, 0.5, 0x5a5d66]],
  floors: [['F', [[0, 0], [11.98, 0], [11.98, DEEP], [0, DEEP]], 3.98, false, 0xcfd0d4]],
  rails: [['F', 4.05, 7.95, 10.25, 0.95, 1.25, 'bars', 0x5c6a80]],
  boards: [['A', 8.3, 11.4, 0, 3.1, 0.06, 'sekeri-solonos roller']],
  pictures: { 'sekeri-solonos roller': [150, 150, (g, w, h) => { ground(g, w, h, '#a3a19b'), (g.fillStyle = '#7d7b76'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); }] },
  street: [['clear', 'F', 6, 2, 6], ...[1, 3, 5, 7, 9, 11].map((u) => ['bollard', 'F', u, 2])],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '19_26': { 16518: benetton, 22288: concept, 27740: elpedison, 21906: brioni, 16533: office } };
