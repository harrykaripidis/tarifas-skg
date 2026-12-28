// Μισαραλιώτου with Ζήτρου and Καρυάτιδων. Measured on Mapillary 1264022048897006, 2134422780297163, 772789249150430, 4156886301190218, 1874099193191753, 1165679572333331, 25489361890688476, 1169976761188131 and 842714358266151
// (November 2025), and on 464477178788284, 2363112780496561 and 625198765576958 (2022) for what trees and cars hid later. See src/world/portrait.js for what the numbers are.
// Along the west side the photographs lie about 3 m further along the street than the map: the widths of the houses agree, so the map's rings stay and what was measured is moved back.
import { BIG, OFFICE, WINDOW, ground, plate, says } from './draw.js';

const AT = [-729, 856];
const N = 'misaraliotou-zitrou ';
const slats = (col, dark, step = 8) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += step) g.fillRect(0, y, w, 2); };
const leaf = (col, dark, glass) => (g, w, h) => { // two leaves of a door under a fanlight
  ground(g, w, h, col); (g.fillStyle = glass), g.fillRect(w * 0.1, h * 0.04, w * 0.8, h * 0.18);
  for (const x of [0.08, 0.54]) (g.fillStyle = dark), g.fillRect(w * x, h * 0.27, w * 0.38, h * 0.7), (g.fillStyle = col), g.fillRect(w * (x + 0.04), h * 0.29, w * 0.3, h * 0.66), (g.fillStyle = glass), g.fillRect(w * (x + 0.11), h * 0.33, w * 0.16, h * 0.33), (g.fillStyle = dark), g.fillRect(w * (x + 0.08), h * 0.73, w * 0.22, h * 0.17);
};

const ORANGE = '#d9622b', GREEN = '#12804a';
function band(g, w, h) { ground(g, w, h, ORANGE); for (const x of [0.2, 0.8]) says(g, 'any time...markets', w * x, h * 0.52, w * 0.36, 'plain', h * 0.44, '#f3e3cf', 600); }
function logo(g, w, h) { ground(g, w, h, ORANGE); says(g, 'OK!', w / 2 + 3, h * 0.43 + 3, w * 0.9, 'plain', h * 0.82, '#8a5a12', 900), says(g, 'OK!', w / 2, h * 0.43, w * 0.9, 'plain', h * 0.82, '#f6d21f', 900); (g.fillStyle = '#f4f1e6'), g.fillRect(w * 0.08, h * 0.78, w * 0.84, h * 0.2), says(g, 'any time...markets', w / 2, h * 0.88, w * 0.78, 'plain', h * 0.16, '#3b4a3c'); }
function squares(g, w, h) { ground(g, w, h, GREEN); (g.fillStyle = '#e4efe4'); for (let y = 12; y < h - 8; y += 27) g.fillRect(w * 0.36, y, w * 0.28, w * 0.28); }
function basket(g, w, h) {
  ground(g, w, h, '#c9cfc9'), (g.fillStyle = '#2f9a45'), g.fillRect(w * 0.05, h * 0.1, w * 0.9, h * 0.86);
  ['Κράτα', 'μικρό', 'καλάθι'].forEach((t, k) => says(g, t, w * 0.3, h * (0.24 + 0.09 * k), w * 0.42, 'plain', h * 0.085, '#f2f6ee'));
  (g.fillStyle = '#e8d53a'), g.fillRect(w * 0.12, h * 0.52, w * 0.34, 5), g.fillRect(w * 0.12, h * 0.56, w * 0.26, 5), g.beginPath(), g.arc(w * 0.68, h * 0.74, w * 0.13, 0, 7), g.fill();
}
function posters(g, w, h) {
  ground(g, w, h, '#dfe3d6'); [['#e6cf2f', 0.02], ['#eef0e6', 0.35], ['#2f9a45', 0.68]].forEach(([c, x]) => ((g.fillStyle = c), g.fillRect(w * x, h * 0.04, w * 0.3, h * 0.93)));
  (g.fillStyle = '#5d9a35'), g.beginPath(), g.ellipse(w * 0.17, h * 0.6, w * 0.09, h * 0.17, 0, 0, 7), g.fill(), (g.fillStyle = '#d8a02c'), g.fillRect(w * 0.41, h * 0.4, w * 0.18, h * 0.36);
  ['Κράτα', 'μικρό', 'καλάθι'].forEach((t, k) => says(g, t, w * 0.83, h * (0.2 + 0.08 * k), w * 0.25, 'plain', h * 0.07, '#f2f6ee'));
}
function pale(g, w, h) { ground(g, w, h, '#cfd6c0'); for (let k = 0; k < 7; k++) (g.fillStyle = ['#a9bf7c', '#d9b25c', '#b9785a'][k % 3]), g.beginPath(), g.arc(w * (0.2 + 0.1 * k), h * (0.66 + 0.05 * (k % 3)), w * 0.1, 0, 7), g.fill(); }
function glazing(g, w, h) { ground(g, w, h, '#16191b'); (g.fillStyle = 'rgba(190,205,205,.16)'), g.fillRect(w * 0.1, h * 0.08, w * 0.3, h * 0.55), (g.fillStyle = '#34383a'); for (let k = 0; k <= 5; k++) g.fillRect((w * k) / 5 - 2, 0, 4, h), g.fillRect(0, (h * k) / 5 - 2, w, 4); }
function stripes(g, w, h) { ground(g, w, h, '#e2d8cf'); (g.fillStyle = '#a8323a'); const n = 22; for (let k = 0; k < n; k++) g.fillRect((w * k) / n, 0, w / n / 2, h); }
function wood(g, w, h) { ground(g, w, h, '#20211f'); (g.fillStyle = '#4f3022'), g.fillRect(w * 0.18, h * 0.38, w * 0.48, h * 0.62), (g.fillStyle = '#35221a'); for (const x of [0, 0.16, 0.42, 0.66, 0.95]) g.fillRect(w * x, 0, w * 0.035, h); g.fillRect(0, h * 0.35, w, h * 0.03); }

const CREAM = 0xd3c7a6, YELLOW = 0xd2b27a, WHITE = 0xd9d6cb, G = 0x12804a, IRON = 0xa9a9a2;

const market = {
  name: N + 'market', at: AT, seed: 10367, levels: 6, gf: 5.4, fh: 3, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.24, 0xd8d3c4], flats: { rail: 'bars', iron: IRON, cloth: 0xcfc3a6, stripes: false },
  ring: [[25.6, -15.1, 2], [24.9, -11.6, 2], [34.3, -9.8, 2], [31.7, 0.8, 1], [8.3, -3.3, 1], [5.4, -5.5, 1], [6.9, -15.5, 0]],
  frames: { Z: { wall: 3 }, C: { wall: 4 }, K: { wall: 5 } },
  storeys: { 3: [[9, 'flats'], [17.9, 'flats', { cloth: 0x9c5a4a }], [23.74, 'blind']], 4: [[3.66, 'flats']], 5: [[10.05, 'flats']] },
  plain: [['Z', 0, 17.9, -0.8, 5.4, 0, CREAM], ['Z', 17.9, null, -0.8, 5.4, 0, YELLOW], ['C', 0, null, -0.8, 5.4, 0, CREAM], ['K', 0, null, -0.8, 5.4, 0, 0xcbc6b6]],
  panes: [['Z', 1.6, 2.2, 4.15, 5, 0.04, WINDOW, 0, 1, 1], ['Z', 2.5, 3.1, 4.15, 5, 0.04, WINDOW, 0, 1, 1], ['Z', 13.9, 15.2, 3.75, 5.2, 0.04, WINDOW, 0, 1, 1], ['Z', 16, 17.3, 3.75, 5.2, 0.04, WINDOW, 0, 1, 1], ['K', 6.5, 8.2, 4.25, 5, 0.04, WINDOW, 0, 1, 1]],
  boxes: [
    ['Z', 0, 10.1, 3.2, 3.9, 0, 0.24, 0xd9622b], ['C', 0, 3.66, 3.21, 3.89, 0, 0.24, 0xd9622b], ['K', 5.4, 10.05, 3.2, 3.9, 0, 0.24, 0xd9622b],
    ...[['Z', 0], ['Z', 4.3], ['Z', 9.5], ['C', 0], ['C', 3.06], ['K', 5.4], ['K', 9.4]].map(([f, u]) => [f, u, u + 0.6, -0.8, 3.2, 0, 0.17, G]),
    ['Z', 0.3, 1.2, 4.1, 4.8, 0, 0.4, 0xdcdcd6], ['Z', 3.6, 4.4, 4.1, 4.7, 0, 0.35, 0xdcdcd6], ['Z', 8, 8.8, 4.2, 4.8, 0, 0.35, 0xdcdcd6],
    ['K', 1.2, 4, 4.3, 5.1, 0, 0.05, 0x54402f], ['Z', 13.4, 17.8, 3.5, 3.68, 0, 0.9, 0xd8d3c4],
    ['Z', 17.95, 23.7, 5.4, 9, 0, 0.1, YELLOW], ['Z', 17.95, 23.72, 9, 9.35, 0, 0.45, 0xded2b4], ['Z', 17.95, 23.7, 5, 5.25, 0, 0.18, 0xded2b4], ['Z', 18.9, 21, -0.4, 3.7, 0, 0.08, WHITE], ['Z', 21.6, 23.2, 1.1, 3.7, 0, 0.08, WHITE], ['Z', 18.9, 20.7, 5.5, 8.3, 0.1, 0.16, WHITE], ['Z', 21.6, 23.2, 5.5, 8.3, 0.1, 0.16, WHITE],
  ],
  rails: [['Z', 13.45, 17.75, 3.68, 0.9, 0.86, 'bars', IRON]],
  cloths: [['K', 0.1, 5.2, 3.85, 1.6, 0.8, 0xa8323a], ['Z', 13.4, 17.7, 3.4, 1.2, 0.4, 0x2b2a28]],
  boards: [
    ...['Z', 'Z', 'Z', 'C', 'C', 'K', 'K'].map((f, k) => [f, [0, 4.3, 9.5, 0, 3.06, 5.4, 9.4][k], [0, 4.3, 9.5, 0, 3.06, 5.4, 9.4][k] + 0.6, 0, 3.2, 0.2, 'squares', 0.05]),
    ['Z', 0, 3.72, 3.22, 3.88, 0.27, 'band', 0.35], ['Z', 5.28, 10.1, 3.22, 3.88, 0.27, 'band', 0.35], ['C', 0, 3.66, 3.23, 3.87, 0.27, 'band', 0.35], ['K', 5.4, 6.87, 3.22, 3.88, 0.27, 'single', 0.35], ['K', 8.53, 10.05, 3.22, 3.88, 0.27, 'single', 0.35],
    ['K', 6.9, 8.5, 3.12, 4.1, 0.34, 'logo', 0.6], ['Z', 3.75, 5.25, 3.12, 4.05, 0.34, 'logo', 0.6],
    ['K', 6.05, 9.35, 0, 3.18, 0.05, 'basket', 0.2], ['Z', 0.65, 4.25, 0, 3.18, 0.05, 'posters', 0.2], ['Z', 4.95, 7.8, 0, 3.18, 0.05, 'cream'], ['Z', 7.85, 9.45, 0.5, 3.18, 0.05, 'pale', 0.1], ['C', 0.65, 3.02, 0, 3.18, 0.05, 'green'],
    ['Z', 4.8, 7, 4.1, 5.1, 0.05, 'brown'], ['Z', 10.5, 12.7, 0, 3.3, 0.06, 'wood'], ['Z', 13.5, 17.5, 0, 3, 0.06, 'glazing', 0.12], ['K', 0.5, 3.3, 0, 3, 0.06, 'glazing', 0.15], ['K', 3.9, 5.2, 0, 3, 0.06, 'glazing', 0.15],
    ['K', 0.12, 5.18, 3.08, 3.82, 0, 'stripes', 0, 'cloth'], ['Z', 19.2, 20.7, 0, 3.5, 0.12, 'dark'], ['Z', 21.8, 23, 1.3, 3.5, 0.12, 'brown'], ['Z', 19.1, 20.5, 5.6, 8.1, 0.2, 'brown'], ['Z', 21.8, 23, 5.6, 8.1, 0.2, 'brown'],
  ],
  pictures: { band: [480, 66, band], single: plate(150, 66, ORANGE, [['any time...markets', 0.52, 'plain', 20, '#f3e3cf']]), logo: [176, 104, logo], squares: [60, 300, squares], basket: [330, 318, basket], posters: [350, 310, posters], cream: [160, 170, slats('#c8bf9f', '#aaa184')], pale: [120, 200, pale], green: [140, 180, slats('#1d4534', '#12302a')], brown: [110, 160, slats('#5b5249', '#3b352f', 6)], wood: [200, 300, wood], glazing: [250, 260, glazing], stripes: [500, 40, stripes], dark: [110, 260, leaf('#2b2723', '#171513', '#3a4246')] },
  glows: [['K', 7.7, 1.2, 3, 2, 1.8, 1], ['K', 2.4, 1.2, 2.6, 2, 1.8, 1], ['Z', 2.6, 1.2, 3, 2, 1.8, 1]],
  street: [['orange', 'C', 0.3, 2, 1.35], ['mulberry', 'K', -0.1, 2, 0.8], ['plane', 'Z', 9.9, 2.3, 0.9], ['plane', 'Z', 15.4, 2.3, 1]],
};

const PLASTER = 0xd8d4c6, GREY = 0x858b83;
const axes = [1.15, 3.6, 5.9, 8.05];
const neo = {
  name: N + 'neoclassical', at: AT, seed: 7196, levels: 2, gf: 5, fh: 4.5, back: 0, first: 3, sun: false, paint: PLASTER, slab: [0.2, PLASTER],
  ring: [[-26.5, 8.2, 0], [-11.8, -0.8, 1], [-5.4, 5.7, 0], [-13.1, 12.7, 2], [-17.2, 9.6, 2], [-25, 13.5, 0]],
  frames: { N: { wall: 1 } }, storeys: { 1: [[9.12, 'blind']] },
  plain: [['N', 0, null, -0.8, 5, 0, PLASTER]],
  panes: axes.map((u) => ['N', u - 0.5, u + 0.5, 6, 8.3, 0.1, WINDOW, 0, 1, 1]),
  boxes: [
    ...[2.15, 2.6, 3.05, 3.5, 3.95, 4.4, 5.9, 6.4, 6.9, 7.4, 7.9, 8.4].map((y) => ['N', 0.02, 9.05, y, y + 0.035, 0, 0.025, 0xa9a598]),
    ['N', 0, 9.07, 1.5, 1.68, 0, 0.1, 0xe2dfd3], ['N', 0, 9.07, 4.9, 5.2, 0, 0.16, 0xe2dfd3], ['N', 0, 9.07, 8.95, 9.2, 0, 0.12, 0xe2dfd3], ['N', 0, 9.07, 9.2, 9.55, 0, 0.6, 0xe2dfd3],
    ...axes.flatMap((u, k) => [['N', u - 0.7, u + 0.7, k % 2 ? 1.7 : -0.4, 4.4, 0, 0.06, 0xe4e1d6], ['N', u - 0.7, u + 0.7, 5.75, 8.5, 0, 0.06, 0xe4e1d6], ['N', u - 0.4, u + 0.4, 8.62, 8.82, 0, 0.07, 0xbdb9aa]]),
    ['N', 2.8, 4.4, 5.55, 5.72, 0, 0.75, 0xe2dfd3], ['N', 0, 0.3, -0.8, 9.2, 0, 0.07, 0xe2dfd3], ['N', 8.77, 9.07, -0.8, 9.2, 0, 0.07, 0xe2dfd3],
    // the tiled roof shows from across the crossing, and a portrait has a flat one: three steps stand for its slope
    ['N', 0, 9.07, 9.55, 9.8, -1.2, 0.4, 0xa6553d], ['N', 0, 9.07, 9.75, 10.4, -2.4, -0.4, 0x9c4f39], ['N', 0, 9.07, 10.35, 11, -3.8, -1.3, 0xa6553d],
  ],
  rails: [['N', 2.82, 4.38, 5.72, 0.95, 0.7, 'ornate', 0x5b605b], ...[3.6, 8.05].map((u) => ['N', u - 0.65, u + 0.65, 1.7, 0.95, 0.25, 'bars', GREY])],
  boards: axes.flatMap((u, k) => k % 2 ? [['N', u - 0.55, u + 0.55, 1.75, 4.2, 0.1, 'shutter'], ['N', u - 0.55, u + 0.55, 0, 1.4, 0.05, 'shutter']] : [['N', u - 0.55, u + 0.55, 0, 4.2, 0.1, 'door']]),
  pictures: { door: [120, 420, leaf('#7d857d', '#5e665f', '#2a3032')], shutter: [100, 200, slats('#838a82', '#646b64', 6)] },
  street: [['orange', 'N', 2.3, 2, 1.55], ['orange', 'N', 7, 2, 1.28], ['orange', 'N', 10.9, 2, 1.69], ['orange', 'N', 14.4, 2, 1.55]],
};

const CONCRETE = 0xa7a8a1;
const pilotis = {
  name: N + 'garage', at: AT, seed: 7199, levels: 6, gf: 4.1, fh: 3.1, back: 0, first: 1, sun: true, paint: CONCRETE, slab: [0.35, 0xb8b9b3], flats: { rail: 'glass', iron: 0x9fb6b9, cloth: 0xcdc6b4, stripes: false },
  ring: [[-5.4, 5.7, 1], [2.5, 13.7, 0], [-6, 22.6, 2], [-14.4, 13.8, 0]],
  frames: { N: { wall: 0 }, A: { wall: 0, from: [0, -4.5], to: [11.24, -4.5] }, L: { wall: 0, from: [0, 0], to: [0, -4.5] }, R: { wall: 0, from: [11.24, -4.5], to: [11.24, 0] } },
  storeys: { 0: [[0.7, 'blind'], [11.24, 'flats']] },
  plain: [['A', 0, null, -0.8, 4.1, 0, 0x55554f], ['L', 0, null, -0.8, 4.1, 0, 0x8d8c84], ['R', 0, null, -0.8, 4.1, 0, 0x8d8c84]],
  panes: [['A', 6, 7.5, 0, 2.6, 0.05, BIG, OFFICE], ['A', 7.8, 10.8, 0.1, 2.8, 0.05, BIG, OFFICE, 2]],
  boxes: [['N', 0, 11.24, 3.5, 4.1, -0.5, 0, 0xa0a19a], ['N', 5.3, 5.85, -0.8, 3.5, -0.6, 0, 0x8f8f88], ['N', 10.7, 11.2, -0.8, 3.5, -0.6, 0, 0xb9b8ae], ['N', 2.6, 2.85, -0.8, 1.1, -4.4, 0, 0xa5a49a], ['N', 0, 0.3, -0.8, 3.5, -0.6, 0, 0xb5b0a2]],
  floors: [['N', [[0, 0], [11.24, 0], [11.24, -4.55], [0, -4.55]], 4.08, false, 0x8b8b84]],
  boards: [['A', 0.4, 5.1, 0, 2.6, 0.06, 'ramp'], ['N', 2.53, 2.92, 0.65, 1.1, 0.04, 'nopark']],
  pictures: {
    ramp: [240, 130, (g, w, h) => { ground(g, w, h, '#191a1a'); (g.fillStyle = '#4a4f50'); for (let y = 8; y < h * 0.4; y += 11) g.fillRect(w * 0.1, y, w * 0.8, 3); }],
    nopark: [44, 50, (g, w, h) => { ground(g, w, h, '#e6e4de'); (g.fillStyle = '#28508c'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.36, 0, 7), g.fill(), (g.strokeStyle = '#bf2f2c'), (g.lineWidth = 5), g.stroke(), g.beginPath(), g.moveTo(w * 0.27, h * 0.3), g.lineTo(w * 0.73, h * 0.7), g.stroke(); }],
  },
  street: [['clear', 'N', 2.8, 2.5, 1.5, 'tree'], ['orange', 'N', -0.8, 2.1, 1.76], ['orange', 'N', 9.3, 2.1, 1.55], ['scooter', 'N', 8, 1.2, 90]],
};

const PINK = 0xb9a797;
const beige = {
  name: N + 'beige', at: AT, seed: 7200, levels: 6, gf: 4.3, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xc9bba9, slab: [0.24, 0xd9d4c8], flats: { rail: 'bars', iron: 0xd9d8d2, cloth: 0x2f8f78, stripes: false },
  ring: [[2.5, 13.7, 1], [9.8, 21.2, 0], [-0.8, 31.3, 2], [-7.1, 23.5, 0]],
  frames: { N: { wall: 0 } }, storeys: { 0: [[0.8, 'blind'], [10.47, 'flats']] },
  plain: [['N', 0, null, -0.8, 4.3, 0, PINK]],
  boxes: [['N', 0, 4.3, 1.7, 1.86, 0, 0.12, 0xb4b1aa], ['N', 0, 4.3, -0.8, 1.7, 0, 0.05, 0xa5a29b], ['N', 7, 10.45, -0.8, 1.5, 0, 0.05, 0xa5a29b], ['N', 7, 10.45, 1.5, 1.66, 0, 0.12, 0xb4b1aa], ['N', 4.15, 4.4, -0.8, 4.2, 0, 0.12, 0xa09c94], ['N', 6.9, 7.15, -0.8, 4.2, 0, 0.12, 0xa09c94], ['N', 7.2, 8, 3, 3.6, 0, 0.35, 0xdcdcd6]],
  panes: [['N', 8.35, 9.65, 1.7, 3.8, 0.05, WINDOW, 0, 1, 1]],
  rails: [['N', 1, 3.2, 1.9, 0.9, 0.35, 'bars', 0xd6d4cc], ['N', 7.9, 10.1, 1.7, 0.9, 0.35, 'bars', 0xd6d4cc]],
  boards: [['N', 1.4, 2.8, 1.87, 4.05, 0.05, 'blind'], ['N', 0.3, 3.9, 0, 1.55, 0.08, 'lattice'], ['N', 4.4, 6.9, 0, 3.8, 0.06, 'wood'], ['N', 7.6, 10, 0.1, 1.35, 0.08, 'bars']],
  pictures: {
    blind: [120, 190, slats('#74452c', '#543020', 6)], wood: [220, 330, wood],
    lattice: [320, 138, (g, w, h) => { ground(g, w, h, '#8f8e88'); (g.strokeStyle = '#d3d1c9'), (g.lineWidth = 3), g.beginPath(); for (let x = -h; x < w + h; x += 15) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x, 0), g.lineTo(x - h, h); g.stroke(), g.strokeRect(2, 2, w - 4, h - 4), g.strokeRect(w / 2, 0, 1, h); }],
    bars: [200, 105, (g, w, h) => { ground(g, w, h, '#33332f'); (g.fillStyle = '#cfcdc4'); for (let x = 2; x < w; x += 13) g.fillRect(x, 0, 5, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h - 5, w, 5); }],
  },
  street: [['clear', 'N', 3.7, 2.5, 1.5, 'tree'], ['clear', 'N', 13.2, 2.5, 1.5, 'tree'], ['orange', 'N', -0.5, 2.1, 1.49], ['orange', 'N', 3.9, 2.1, 1.69]],
};

const MARBLE = 0x927f6c, STUCCO = 0xd9c79f;
const chemist = {
  name: N + 'pharmacy', at: AT, seed: 10366, levels: 6, gf: 5.4, fh: 3.05, back: 0, first: 1, sun: true, paint: STUCCO, slab: [0.26, 0xdccfb0], flats: { rail: 'bars', iron: 0x8d9092, cloth: 0xc98a35, stripes: false },
  ring: [[7.6, -21.5, 1], [24.9, -22.3, 0], [25.6, -15.1, 0], [6.9, -15.5, 1]],
  frames: { M: { wall: 0 }, K: { wall: 3 } },
  storeys: { 0: [[0.8, 'blind'], [9, 'flats'], [17.32, 'flats']], 3: [[6.04, 'flats']] },
  plain: [['M', 0, 0.9, -0.8, 5.4, 0, 0xc4b89c], ['M', 0.9, null, -0.8, 5.4, 0, MARBLE], ['K', 0, 3.2, -0.8, 5.4, 0, 0xd5d3cc], ['K', 3.2, null, -0.8, 5.4, 0, 0x9b9a96]],
  panes: [['M', 2.9, 6, 3.45, 5.1, 0.05, BIG, OFFICE], ['M', 7.7, 10.7, 3.3, 5.1, 0.05, BIG, OFFICE], ['M', 11.5, 17.2, 3.75, 5.1, 0.05, BIG, OFFICE, 2]],
  boxes: [['M', 2.8, 6.1, 2.75, 3.35, 0, 0.3, 0x85868a], ['M', 7.6, 10.8, 2.95, 3.2, 0, 0.35, 0x7a6857], ['M', 11.4, 17.3, 3, 3.6, 0, 0.18, 0xd6d6cf], ['K', 0, 2.4, 3.01, 3.59, 0, 0.18, 0xd6d6cf], ['K', 5, 5.8, 3.3, 3.9, 0, 0.35, 0xdcdcd6]],
  cloths: [['K', 0.1, 4.6, 4.6, 1.6, 0.8, 0xd8d3c4]],
  boards: [
    ['M', 2.85, 6.05, 2.78, 3.32, 0.33, 'jeweller', 0.1], ['M', 2.9, 6, 0, 2.75, 0.05, 'grey'], ['M', 7.8, 10.6, 0, 2.93, 0.05, 'entrance', 0.05],
    ['M', 12.1, 16.6, 3.02, 3.58, 0.21, 'chemist', 0.15], ['M', 11.5, 17.2, 0, 3, 0.05, 'white'], ['K', 0.03, 2.35, 3.03, 3.57, 0.21, 'chemistK', 0.15], ['K', 0.1, 2.3, 0, 3, 0.05, 'white'],
    ['K', 2.55, 3.1, 2.7, 3.05, 0.04, 'odos'], ['K', 3.25, 4.75, 0, 3.6, 0.05, 'gate'],
  ],
  pictures: {
    jeweller: plate(350, 58, '#85868a', [['LAZARE', 0.36, 'slab', 32, '#eceae4'], ['JEWELLERY WORKSHOP', 0.8, 'slab', 14, '#eceae4']]), grey: [170, 150, slats('#6d6c69', '#4e4d4b')], white: [240, 170, slats('#c9c8c2', '#a3a29d')],
    entrance: [280, 290, (g, w, h) => { ground(g, w, h, '#15181d'); (g.fillStyle = '#5c5145'), g.fillRect(w * 0.06, h * 0.2, w * 0.14, h * 0.72), (g.fillStyle = 'rgba(180,195,205,.14)'), g.fillRect(w * 0.3, h * 0.1, w * 0.25, h * 0.8), (g.fillStyle = '#1f2f52'); for (const x of [0, 0.23, 0.6, 0.97]) g.fillRect(w * x, 0, w * 0.03, h); g.fillRect(0, h * 0.94, w, h * 0.06), g.fillRect(0, 0, w, h * 0.03); }],
    chemist: plate(450, 56, '#d6d6cf', [['ΦΑΡΜΑΚΕΙΟ', 0.55, 'slab', 48, '#1f4a38']]), chemistK: plate(250, 56, '#d6d6cf', [['ΦΑΡΜΑΚΕΙΟ', 0.55, 'slab', 38, '#1f4a38']]),
    odos: plate(100, 62, '#22489a', [['ΟΔΟΣ', 0.2, 'plain', 13, '#f0f2f4'], ['ΚΑΡΥΑΤΙΔΩΝ', 0.5, 'plain', 17, '#f0f2f4'], ['KARYATIDON', 0.8, 'plain', 12, '#f0f2f4']]),
    gate: [140, 300, (g, w, h) => { ground(g, w, h, '#17191a'); (g.fillStyle = '#3d4142'); for (let x = 4; x < w; x += 14) g.fillRect(x, 0, 4, h); g.fillRect(0, h * 0.4, w, 6); }],
  },
  street: [['clear', 'M', 11.7, 1.7, 1.5, 'tree'], ['mulberry', 'M', 15.4, 2, 0.65], ['bush', 'K', -1, 2, 1.2], ['bush', 'K', 0.3, 2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_30': { 10367: market, 7196: neo, 7199: pilotis, 7200: beige, 10366: chemist } };
