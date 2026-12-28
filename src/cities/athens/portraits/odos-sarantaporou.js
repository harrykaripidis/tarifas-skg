// Οδός Σαρανταπόρου from the avenue down to its third crossing, measured on panoramas of September 2020, the newest there are (Mapillary 1456841164649287, 4179813735397970, 1191647754684310, 1918615068293008, 229224781964835,
// 481903776355893, 1085170631972451, 3850247425076530, 123808749757535, 269401598259604, 170742911654721, 140770051440249, 299190348553412).
// Their places are two to four metres off, so widths go by the outline of the map and heights by the storeys. Further down the street the game has no houses.
import { BIG, CAFE, CLOTHES, DOOR, MARKET, OFFICE, PHARMACY, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [4950, -2850], NAME = 'odos-sarantaporou';
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** The same thing on several storeys. */
const each = (ys, make) => ys.flatMap(make);

const wolfBand = (logos) => (g, w, h) => {
  ground(g, w, h, '#2b211e');
  (g.fillStyle = '#1d1614'); for (let y = 0; y < h; y += 9) g.fillRect(0, y, w, 3);
  (g.fillStyle = '#d2492b'), g.fillRect(0, h * 0.8, w, h * 0.1);
  for (const at of logos) {
    const x = w * at, k = h / 100;
    (g.fillStyle = '#2b211e'), g.fillRect(x - 46 * k, h * 0.76, 100 * k, h * 0.24);
    says(g, 'the', x - 26 * k, 9 * k, 40 * k, 'slab', 11 * k, '#e9e4da'), says(g, 'Big', x - 14 * k, 24 * k, 60 * k, 'slab', 27 * k, '#e9e4da'), says(g, 'Bad', x - 12 * k, 45 * k, 60 * k, 'slab', 27 * k, '#d2492b'), says(g, 'Wolf', x - 8 * k, 66 * k, 70 * k, 'slab', 27 * k, '#d2492b');
    says(g, 'SOUVLAKI & BURGER BAR', x + 4 * k, 86 * k, 96 * k, 'plain', 9 * k, '#e9e4da');
    // the wolf's head
    (g.fillStyle = '#d9d2c4'), g.beginPath(), g.moveTo(x + 26 * k, 34 * k), g.lineTo(x + 31 * k, 44 * k), g.lineTo(x + 41 * k, 44 * k), g.lineTo(x + 47 * k, 34 * k), g.lineTo(x + 49 * k, 56 * k), g.lineTo(x + 38 * k, 72 * k), g.lineTo(x + 26 * k, 56 * k), g.fill();
    (g.fillStyle = '#2b211e'); for (const d of [33, 42]) g.beginPath(), g.arc(x + d * k, 53 * k, 2.4 * k, 0, 7), g.fill();
  }
};
/** Pale sheets with grey waves, which hang over the corner. */
const waves = (g, w, h) => {
  ground(g, w, h, '#dedbd2'), (g.strokeStyle = '#77787a'), (g.lineCap = 'round');
  for (const [y, k] of [[0.3, 1], [0.62, -1], [0.82, 1]]) for (let j = 0; j < 3; j++) (g.lineWidth = 9 - j * 3), g.beginPath(), g.moveTo(w * 0.06, h * y + j * 11), g.bezierCurveTo(w * 0.3, h * (y - 0.16 * k) + j * 9, w * 0.55, h * (y + 0.18 * k) + j * 9, w * 0.95, h * (y - 0.06) + j * 7), g.stroke();
};
const WOOD = 0xe6dfcf, STONE = 0x9a836f, PINK = 0xd8b8a8, IRON = 0x4b4a48, HONEY = 0xcf9a55, UP3 = [5, 8, 11];
const wolf = {
  name: `${NAME} wolf`, at: AT, seed: 16702, levels: 4, gf: 5, fh: 3, back: 0, first: 1, paint: 0xe6d0b4, worn: 0.25,
  ring: [[-58.1, -75.98, 1], [-42.2, -82.9, 0], [-37.34, -71.96, 2], [-42.32, -69.28, 2], [-39.5, -63.06, 2], [-37.96, -63.78, 2], [-32.78, -51.34, 1], [-37.36, -48.52, 1], [-59.06, -71.86, 1]],
  frames: { M: { wall: 0 }, E: { wall: 6 }, S: { wall: 7 }, C: { wall: 8 }, near: { wall: 7, from: [10.4, 2.2], to: [10.4, 0] }, far: { wall: 0, from: [6, 0], to: [6, 2.2] } },
  storeys: { 0: [[17.34, 'flats', { deep: 1.5 }]], 6: [[5.38, 'blind', { tint: 0xe9e6de }]], 7: [[15.6, 'flats', { deep: 1.5 }], [31.2, 'flats', { deep: 1.5 }], [31.87, 'blind']], 8: [[4.23, 'flats', { deep: 1.5 }]] },
  flats: { rail: 'none' }, sun: true,
  plain: [['M', 0, null, -0.8, 5, 0, 0x5a4b42], ['E', 0, null, -0.8, 5, 0, 0xe9e6de], ['S', 0, 10.4, -0.8, 5, 0, 0x3a302b], ['S', 10.4, null, -0.8, 5, 0, STONE], ['C', 0, null, -0.8, 5, 0, 0x3a302b]],
  panes: [
    ['M', 0.4, 5.6, 0.1, 3, 0.04, BIG, SMALL, 2], ['M', 6, 18.4, 0.8, 2.75, 2.2, SHOP, CAFE, 5], ['C', -1.1, 5.4, 0.8, 2.75, 2.2, SHOP, CAFE, 3], ['S', -1.2, 3.1, 0.8, 2.75, 2.2, SHOP, CAFE, 2], ['S', 5.6, 10.4, 0.8, 2.75, 2.2, SHOP, CAFE, 2], ['near', 0.1, 2.1, 0.8, 2.75, 0, SHOP, CAFE], ['far', 0.1, 2.1, 0.8, 2.75, 0, SHOP, CAFE],
    ['S', 11.2, 14.6, 0.1, 3.1, 0.04, BIG, CAFE], ['S', 15.3, 18.6, 0.1, 3.1, 0.04, BIG, CAFE], ['S', 19.7, 22.3, 0, 2.6, 0.04, DOOR], ['S', 19.7, 22.3, 3.1, 4.4, 0.04, BIG, OFFICE, 2], ['S', 23.4, 31.2, 0.1, 3.1, 0.04, BIG, CAFE, 3],
  ],
  boxes: [
    ...[-1.15, 0.95, 3.1, 5.5, 7.9, 10.25].map((u) => ['S', u, u + 0.14, 0.7, 3, 2.12, 2.28, WOOD]), ...[0.9, 3.1].map((u) => ['C', u, u + 0.14, 0.7, 3, 2.12, 2.28, WOOD]), ...[6, 8.4, 10.9, 13.4, 15.9].map((u) => ['M', u, u + 0.14, 0.7, 3, 2.12, 2.28, WOOD]),
    ['S', 3.24, 5.5, 0.75, 2.8, 2.1, 2.24, 0xe9dcb8], ['S', 0, 0.9, 0.62, 0.86, 2.26, 2.5, 0x6d4a35], ['S', 6.2, 7.4, 0.62, 0.86, 2.26, 2.5, 0x6d4a35],
    ...[10.5, 14.7, 18.7, 22.5, 31.2].map((u) => ['S', u, u + 0.6, -0.8, 4.5, 0, 0.14, 0x85715f]), ['S', 23.1, 31.2, 3.12, 4.3, 0, 0.12, 0x2f2c2a],
    ...[8, 11].flatMap((y) => [['S', 15.5, 15.65, y, y + 2.6, 0, 1.45, 0xe6d0b4]]),
  ],
  sweeps: [
    { path: [['M', 6], ['M'], ['C'], ['S', 10.4]], col: WOOD, profile: [[2.2, -0.8], [2.2, 0.78], [0, 0.78]] },
    { path: [['M', 6], ['M'], ['C'], ['S', 10.4]], col: 0xb9ab95, profile: [[0, 2.78], [2.45, 2.72], [2.45, 2.92], [0, 3.3]] },
    ...UP3.map((y) => ({ path: [['M', 0], ['M'], ['C'], ['S', 31.3]], col: PINK, profile: [[0, y - 0.32], [1.56, y - 0.3], [1.56, y + 0.2], [1.4, y + 0.2]] })),
    { path: [['M', 0], ['M'], ['C'], ['S', 31.6]], col: PINK, profile: [[0, 13.75], [1.6, 13.8], [1.6, 14.3], [0, 14.3]] },
  ],
  rails: [...UP3.map((y) => y + 0.17), 14.3].flatMap((y) => { const c = y > 14 ? 0xbfc9cf : IRON; return [['M', 0, 18.08, y, 1.02, 1.5, 'bars', c], ['C', -0.74, 5.03, y, 1.02, 1.5, 'bars', c], ['S', -0.8, 31.3, y, 1.02, 1.5, 'bars', c]]; }),
  cloths: [['S', 16.4, 22.8, 7.75, 1.7, 0.7, HONEY], ['S', 23, 31, 7.75, 1.7, 0.7, HONEY], ['S', 11.8, 21.2, 10.75, 1.8, 0.8, HONEY], ['S', 21.4, 31, 10.75, 1.8, 0.8, HONEY], ['S', 15.8, 23, 13.7, 1.8, 0.8, HONEY], ['S', 23.2, 31, 13.7, 1.8, 0.8, HONEY]],
  boards: [['S', 0, 9.6, 3.45, 4.66, 0.06, 'long', 0.3], ['C', 0.02, 4.21, 3.45, 4.66, 0.06, 'corner', 0.3], ['M', 7.4, 17.3, 3.45, 4.66, 0.06, 'long', 0.3], ['C', -0.6, 4.83, 8.25, 10.65, 1.6, 'waves'], ['S', 1.2, 4.6, 8.3, 9.3, 1.62, 'spa', 0.2]],
  pictures: { long: [600, 76, wolfBand([0.12, 0.62])], corner: [330, 95, wolfBand([0.5])], waves: [300, 130, waves], spa: plate(240, 70, '#4fa3a5', [['CLUB DAILY SPA', 0.52, 'didot', 27, '#e8f1ee']]) },
  street: [['clear', 'S', 20, 3.8, 13, 'tree'], ['clear', 'S', 5, 2, 5], ['clear', 'C', 2, 2, 4], ['orange', 'S', 13, 3.8, 1.1], ['orange', 'S', 18, 3.8, 1], ['orange', 'S', 24.6, 3.8, 1.1], ['orange', 'S', 29.6, 3.8, 1]],
  glows: [['S', 4, 2.8, 4, 2.6, 1.9, 1.1], ['C', 2, 2.8, 3.4, 2.6, 1.9, 1.1], ['S', 27, 1.4, 3.6, 2.2, 1.6, 0.9]],
};

const happy = (g, w, h) => {
  ground(g, w, h, '#e6e4e1');
  const x = w * 0.2, y = h * 0.5, r = h * 0.15;
  for (let k = 0; k < 6; k++) { const a = (k * Math.PI) / 3, q = k === 5 ? 0 : 1, cx = x + Math.cos(a) * r * 1.9 * q, cy = y + Math.sin(a) * r * 1.9 * q; (g.fillStyle = k % 2 ? '#c4283c' : '#a51f34'), g.beginPath(), g.arc(cx, cy, r, 0, 7), g.fill(), (g.fillStyle = '#efe6df'), g.beginPath(), g.arc(cx, cy, r * 0.42, 0, 7), g.fill(); }
  says(g, 'happy', w * 0.44, h * 0.42, w * 0.16, 'round', h * 0.24, '#6e6c6c', 400), says(g, 'seasons', w * 0.71, h * 0.58, w * 0.46, 'round', h * 0.4, '#c4283c');
};
/** The great frame at its side, whose cloth changes with the months: kept bare. */
const hoarding = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#4a4746'), f.addColorStop(1, '#6d6865'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#7d2630'), g.fillRect(0, h * 0.86, w, h * 0.14), (g.strokeStyle = 'rgba(0,0,0,.3)'), (g.lineWidth = 2); for (let x = 40; x < w; x += 70) g.beginPath(), g.moveTo(x, 0), g.lineTo(x, h), g.stroke(); };
const SHEET = 0x7b8188, MESH = 0x39342f, BRICK = 0xc9c1b4;
const seasons = {
  name: `${NAME} seasons`, at: AT, seed: 16714, levels: 1, gf: 3.9, fh: 3, back: 0, first: 9, paint: SHEET,
  // the map has six storeys here, but what stands there is a hall of iron sheets
  ring: [[-74.83, -68.44, 1], [-66.61, -59.56, 1], [-75.35, -50.91, 2], [-83.79, -59.86, 1]],
  frames: { S: { wall: 0 }, E: { wall: 1 }, M: { wall: 3 } }, storeys: { 0: [[12.1, 'blind']], 1: [[12.3, 'blind']], 3: [[12.41, 'blind']] },
  plain: [['S', 0, 8.2, -0.8, 3.9, 0, MESH], ['S', 8.2, null, -0.8, 3.9, 0, SHEET], ['E', 0, null, -0.8, 3.9, 0, 0xb5ab9b], ['M', 0, null, -0.8, 3.9, 0, SHEET]],
  panes: [['M', 3.6, 8.8, 0.05, 2.3, 0.05, SHOP, SMALL, 3], ['M', 3.6, 8.8, 2.42, 3.6, 0.05, SHOP, SMALL, 3]],
  boxes: [
    ...[0, 1.92, 3.84, 5.76, 7.7].map((u) => ['S', u, u + 0.42, -0.8, 2.85, 0, 0.16, BRICK]), ...[0.9, 1.4, 2.8, 3.3, 4.7, 5.2, 6.6, 7.1].map((u) => ['S', u, u + 0.05, -0.4, 2.8, 0, 0.05, 0x5b554f]), ['S', -0.1, 8.2, 2.8, 3.05, 0, 0.2, 0x8a6a48],
    ['M', 3.45, 8.95, 2.3, 2.42, 0, 0.12, 0xe4e4e0], ['M', 3.45, 3.6, -0.4, 3.75, 0, 0.12, 0xe4e4e0], ['M', 8.8, 8.95, -0.4, 3.75, 0, 0.12, 0xe4e4e0], ['M', 3.45, 8.95, 3.6, 3.75, 0, 0.12, 0xe4e4e0], ['M', 3.62, 8.78, 3.76, 5.13, 0, 0.22, 0xcfcfca],
    ...[0.7, 1.6, 2.5, 9.9, 10.8, 11.7].map((u) => ['M', u, u + 0.04, -0.6, 3.9, 0, 0.03, 0x666c73]),
  ],
  sweeps: [{ path: [['S', 0], ['S']], col: 0x868c92, profile: [[0.06, 3.88], [-6.2, 5.5], [-12.45, 3.88]] }, { path: [['S', -0.15], ['S', 12.16]], col: 0x92979b, profile: [[0.3, 3.86], [0.3, 3.96], [-6.2, 5.66], [-12.7, 3.9]] }],
  cloths: [['S', -0.2, 4, 3.75, 2.2, 0.75, 0xc99b5c, 0.12], ['S', 4.1, 8.1, 3.75, 2.2, 0.75, 0xc4965a, 0.12]],
  boards: [['M', 3.7, 8.7, 3.82, 5.07, 0.24, 'happy', 0.35], ['S', 8.5, 11.9, 0.3, 3.7, 0.14, 'hoarding']],
  pictures: { happy: [500, 125, happy], hoarding: [240, 240, hoarding] },
  street: [['clear', 'S', 5, 2.5, 5], ['clear', 'S', 11, 2.5, 3], ['clear', 'M', 6, 2, 6]],
  glows: [['M', 6.2, 1.4, 3.6, 2.2, 2, 1.8]],
};

const cross = (g, w, h) => {
  ground(g, w, h, '#eef0ea'), (g.fillStyle = '#17604d');
  g.fillRect(w * 0.41, h * 0.08, w * 0.18, h * 0.52), g.fillRect(w * 0.26, h * 0.24, w * 0.48, h * 0.2), says(g, 'ΦΑΡΜΑΚΕΙΟ', w / 2, h * 0.8, w * 0.84, 'didot', h * 0.17, '#17604d');
};
const GATE = 0x26332e;
const pharmacy = {
  name: `${NAME} pharmacy`, at: AT, seed: 32079, levels: 4, gf: 4.2, fh: 3, back: 1, first: 1, paint: 0xeceadf, slab: [0.36, 0xe9e5da],
  ring: [[-46.03, -36.2, 1], [-37.59, -27.39, 2], [-49, -16.46, 2], [-57.44, -25.27, 1]],
  frames: { N: { wall: 0 }, W: { wall: 3 }, to: { wall: 0, from: [1.6, 5], to: [1.6, 3.2] }, fro: { wall: 0, from: [1.44, 3.2], to: [1.44, 5] } },
  storeys: { 0: [[11.7, 'flats', { deep: 1.35 }], [12.2, 'blind']], 3: [[2.6, 'blind'], [9.2, 'flats', { deep: 1.1 }], [15.2, 'flats', { deep: 1.1 }], [15.8, 'blind']] },
  flats: { rail: 'bars', iron: 0x4a3f39 }, sun: true,
  plain: [['N', 0, null, -0.8, 4.2, 0, 0xe2dfd3], ['W', 0, null, -0.8, 4.2, 0, 0xe8e4d8]],
  panes: [['N', 3.5, 5, 0, 2.5, 0.04, DOOR], ['N', 5.1, 6.9, 0.1, 3.1, 0.04, BIG, PHARMACY], ['N', 7.4, 11.5, 0.15, 3.15, 0.04, BIG, PHARMACY, 2]],
  boxes: [
    ['N', 6.95, 7.35, -0.8, 4, 0, 0.12, 0x77797a], ['N', 11.55, 12.2, -0.8, 4, 0, 0.16, 0x77797a],
    ['N', -2.7, 3.2, -0.8, 1.9, 0.1, 0.2, GATE], ['N', 0.2, 3.2, 2.35, 2.5, 0, 1.1, 0xa9563a], ['N', 0.2, 3.2, 2.5, 2.62, 0, 0.6, 0xb4633f],
    ...[3.4, 6.7].flatMap((u) => [['N', u, u + 0.08, -0.4, 2.55, 1.5, 1.58, 0xf0efea], ['N', u, u + 0.08, 2.47, 2.55, 0, 1.58, 0xf0efea]]), ['N', 3.4, 6.78, 2.5, 2.6, 0, 1.6, 0xf0efea],
    ['N', 1.44, 1.6, -0.6, 4.7, 3.05, 3.2, 0x5b5f60], ['N', 1.45, 1.59, 4.62, 4.72, 3.2, 5, 0x5b5f60], ['N', 1.46, 1.58, 3.3, 4.55, 3.25, 4.95, 0xe6e8e2],
    ['W', 8.4, 15.8, -0.8, 1.5, 2.4, 2.5, GATE],
  ],
  hedges: [['W', 0, 8.4, 2.6, 1.3]],
  cloths: [['N', 0.7, 6.3, 6.95, 1.45, 0.95, 0xe3ded0], ['N', 6.7, 11.4, 6.95, 1.45, 0.95, 0xe3ded0], ['W', 11, 15.4, 3.1, 1.8, 0.8, 0xcbbfa6]],
  sweeps: [{ path: [['N', -0.1], ['N', 12.3]], col: 0xb5a493, profile: [[0, 10.05], [1.5, 9.95], [1.5, 10.1], [0, 10.35]] }],
  boards: [['N', 7, 11.6, 3.28, 3.95, 0.2, 'name', 0.4], ['to', 0.06, 1.74, 3.3, 4.55, 0.02, 'cross', 0.7], ['fro', 0.06, 1.74, 3.3, 4.55, 0.02, 'cross', 0.7]],
  pictures: { name: plate(440, 64, '#eceee6', [['ΦΑΡΜΑΚΕΙΟ', 0.54, 'didot', 50, '#22594a']]), cross: [190, 140, cross] },
  street: [['clear', 'N', 7, 3, 5], ['clear', 'N', 1.5, 4, 2], ['clear', 'W', 13, 6, 3, 'tree'], ['pine', 'W', 13.5, 9, 1.2]],
  glows: [['N', 9.4, 1.3, 3.2, 2, 2.4, 2]],
};

/** Shelves of small packets behind a pane. */
const packets = (g, w, h) => { const r = dice(9); ground(g, w, h, '#e9e4d6'); for (let y = 0; y < 5; y++) { for (let x = 4; x < w - 8; x += 9) (g.fillStyle = ['#c9782f', '#e8e2d2', '#8a8f92', '#b8402f', '#6b4a34', '#d9b45a'][Math.floor(6 * r())]), g.fillRect(x, h * (0.05 + y * 0.19), 7, h * 0.12); (g.fillStyle = '#6d675d'), g.fillRect(0, h * (0.18 + y * 0.19), w, 3); } };
const daily = (g, w, h) => {
  ground(g, w, h, '#e5ae1d'), (g.fillStyle = '#3a3226'), g.fillRect(0, h * 0.62, w * 0.43, h * 0.13), g.fillRect(w * 0.93, h * 0.62, w * 0.07, h * 0.13);
  says(g, 'καθημερινά', w * 0.68, h * 0.66, w * 0.2, 'round', h * 0.3, '#3a3226'); for (let x = 0.8; x < 0.92; x += 0.02) g.fillStyle = '#3a3226', g.fillRect(w * x, h * 0.6, w * 0.012, h * 0.14);
  (g.fillStyle = '#6d5a35'), g.beginPath(), g.arc(w * 0.52, h * 0.5, h * 0.49, 0, 7), g.fill(), (g.fillStyle = '#efe6c9'), g.beginPath(), g.arc(w * 0.52, h * 0.5, h * 0.43, 0, 7), g.fill();
};
const CREAM = 0xe9dfca, TEAL = 0x143c3a, YELLOW = 0xe5ae1d;
const mini = {
  name: `${NAME} mini market`, at: AT, seed: 32093, levels: 3, gf: 3.9, fh: 3.1, back: 0, first: 1, paint: CREAM, worn: 0.12, sun: true,
  ring: [[-3.66, 9.34, 1], [4.7, 18.5, 1], [-3.88, 26.31, 2], [-12.25, 17.57, 1]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, W: { wall: 3 } }, flats: { rail: 'none' },
  storeys: { 0: [[12.4, 'flats', { deep: 1.35 }]], 1: [[11.6, 'flats', { deep: 1.35 }]], 3: [[7, 'flats', { deep: 1.35 }], [11.9, 'blind']] },
  plain: [['N', 0, 7.7, -0.8, 3.9, 0, 0xefdfa6], ['N', 7.7, null, -0.8, 3.9, 0, TEAL], ['E', 0, 8.6, -0.8, 3.9, 0, CREAM], ['E', 8.6, null, -0.8, 3.9, 0, 0xefdfa6], ['W', 0, null, -0.8, 3.9, 0, CREAM]],
  panes: [['N', 4.65, 5.65, 0, 2.5, 0.05, SHOP, MARKET], ['N', 5.75, 7.5, 0.95, 2.5, 0.05, SHOP, MARKET], ['N', 8.2, 9.5, 0.05, 2.7, 0.05, BIG, CLOTHES], ['N', 9.6, 11.7, 0.35, 2.7, 0.05, BIG, CLOTHES], ['E', 2.6, 4, 0.9, 2.3, 0.04, BIG, OFFICE], ['W', 1, 3.2, 0.1, 2.6, 0.04, BIG, SMALL]],
  boxes: [
    ['N', -0.12, 7.7, 2.75, 3.5, 0, 0.3, YELLOW], ['E', 8.6, 11.9, 2.75, 3.5, 0, 0.3, YELLOW], ['N', 7.7, 8.1, -0.8, 3.5, 0, 0.14, TEAL], ['N', 11.8, 12.4, -0.8, 3.5, 0, 0.14, TEAL], ['N', 7.7, 12.4, 2.75, 3.5, 0, 0.14, TEAL],
    ...[[0, 0x3a9fb0], [1.75, 0x5a4034], [3, 0x2f7fc0], [5.8, 0xb82f35]].flatMap(([u, col]) => [['N', u, u + (u === 1.75 ? 1.15 : 1.6), -0.4, 0.75, 1.3, 2, col], ['N', u, u + (u === 1.75 ? 1.15 : 1.6), 0.75, 0.88, 1.3, 2, 0xb9c4c6]]),
    ['E', 0, 8, -0.8, 0.7, 2.3, 2.5, 0xd8d2c4],
    ...[1, 4.2, 7.2].map((u) => ['N', u, u + 0.35, 3.52, 3.72, 0.1, 0.5, 0x26282a]),
  ],
  sweeps: [...[3.9, 7].map((y) => ({ path: [['E', 0], ['E'], ['N'], ['W', 7]], col: 0xddd3bf, profile: [[0, y - 0.2], [1.4, y - 0.18], [1.4, y + 0.2], [1.25, y + 0.2]] })), { path: [['E', 0], ['E'], ['N'], ['W', 7.2]], col: 0xd9ceb8, profile: [[0, 9.95], [1.6, 10.02], [1.6, 10.3], [0, 10.35]] }],
  rails: [...[4.07, 7.17].flatMap((y) => [['N', -1.35, 13.75, y, 1.02, 1.35, 'bars', 0xbdbbb4], ['W', -1.35, 7, y, 1.02, 1.35, 'bars', 0xbdbbb4], ['E', 0, 12.95, y, 1.02, 1.35, 'bars', 0xbdbbb4]]), ['N', 12.5, 14.7, -0.2, 1.6, 0, 'bars', 0xe2dfd6], ['E', 0, 8, 0.7, 1.1, 2.4, 'bars', 0xe2dfd6]],
  cloths: [['N', 4.2, 9.6, 9.6, 1.5, 0.8, 0xc9a36a]],
  boards: [['N', -0.1, 7.68, 2.77, 3.48, 0.32, 'daily', 0.25], ['N', 0.8, 4.1, 0.95, 2.45, 0.05, 'packets', 0.2]],
  pictures: { daily: [620, 58, daily], packets: [300, 136, packets] },
  street: [['clear', 'N', 5, 2.2, 5], ['clear', 'N', 10.5, 3.8, 4, 'tree'], ['thicket', 'N', 10.6, 3.6, 0.8]],
  glows: [['N', 5, 1.6, 3.4, 2.4, 2, 1.2], ['N', 10, 1.2, 2.4, 1.8, 1.8, 1.5]],
};

const BLUE = '#1f7fc4';
/** ΙΝΟΣ as its owner cuts it: four full shapes, h high, with a pale line through them. */
const inos = (g, x, y, h, col = BLUE, cut = '#c3c6c6') => {
  g.save(), g.translate(x, y), g.scale(h / 100, h / 100), (g.fillStyle = col);
  g.fillRect(0, 0, 78, 100);
  g.beginPath(), g.moveTo(92, 100), g.lineTo(92, 0), g.lineTo(120, 0), g.quadraticCurveTo(150, 10, 150, 60), g.lineTo(150, 0), g.lineTo(180, 0), g.lineTo(180, 100), g.lineTo(150, 100), g.quadraticCurveTo(122, 90, 122, 40), g.lineTo(122, 100), g.fill();
  g.beginPath(), g.ellipse(244, 50, 52, 50, 0, 0, 7), g.fill();
  g.beginPath(), g.moveTo(372, 0), g.quadraticCurveTo(306, 0, 306, 30), g.quadraticCurveTo(306, 50, 346, 50), g.lineTo(396, 50), g.quadraticCurveTo(396, 6, 372, 0), g.fill(), g.beginPath(), g.moveTo(306, 54), g.lineTo(366, 54), g.quadraticCurveTo(404, 60, 380, 100), g.lineTo(330, 100), g.quadraticCurveTo(306, 90, 306, 54), g.fill();
  (g.fillStyle = cut), g.fillRect(0, 46, 78, 8), g.fillRect(192, 47, 104, 6), g.restore();
};
const upright = (g, w, h) => { ground(g, w, h, '#c3c6c6'), g.translate(w * 0.12, h * 0.98), g.rotate(-Math.PI / 2), inos(g, 0, 0, w * 0.76); };
const level = (back) => (g, w, h) => { ground(g, w, h, back), inos(g, w * 0.04, h * 0.14, h * 0.72, BLUE, back); };
const labels = (g, w, h) => { ground(g, w, h, '#c3c6c6'), (g.fillStyle = '#dcdddb'), g.beginPath(), g.arc(w / 2, h / 2, h * 0.47, 0, 7), g.fill(), (g.fillStyle = '#a7abab'); for (const [y, l] of [[0.34, 0.5], [0.5, 0.36], [0.68, 0.3]]) g.fillRect(w * (0.5 - l / 2), h * y, w * l, h * 0.05); };
/** The travel agency: pictures pinned on a string behind the pane, and its name in gold. */
const postcards = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#8fa09a'), f.addColorStop(1, '#5d6a66'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const r = dice(4); for (let k = 0; k < 13; k++) { const x = w * (0.06 + (k % 7) * 0.13), y = h * (0.12 + Math.floor(k / 7) * 0.26 + 0.05 * r()); (g.fillStyle = '#f1efe8'), g.fillRect(x, y, w * 0.085, h * 0.19), (g.fillStyle = ['#4d7f9e', '#c48a5a', '#5f8a5c', '#8a6f8f'][k % 4]), g.fillRect(x + 3, y + 3, w * 0.085 - 6, h * 0.12); }
  says(g, 'ROYALTY', w * 0.45, h * 0.8, w * 0.4, 'didot', h * 0.11, '#b58a45');
};
const royalty = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#a4b5b0'), f.addColorStop(0.6, '#7f918d'), f.addColorStop(1, '#6e7f7b'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = 'rgba(222,230,226,.55)'), g.fillRect(0, h * 0.5, w, h * 0.5), says(g, 'ROYALTY', w * 0.4, h * 0.7, w * 0.4, 'didot', h * 0.17, '#8a6a34'), says(g, 'ESCAPES', w * 0.4, h * 0.87, w * 0.3, 'didot', h * 0.1, '#8a6a34'); (g.fillStyle = '#e4e6e3'), g.fillRect(w * 0.72, 0, 7, h); };
/** Panes with milky film on them, and what is dark behind their upper edge. */
const milky = (tone, parts) => (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, tone), f.addColorStop(0.55, '#c2ccc8'), f.addColorStop(1, tone), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = 'rgba(40,52,54,.55)'), g.fillRect(0, 0, w, h * 0.2), (g.fillStyle = 'rgba(255,255,255,.14)'); for (const x of [0.12, 0.55]) g.beginPath(), g.moveTo(w * x, h), g.lineTo(w * (x + 0.1), 0), g.lineTo(w * (x + 0.2), 0), g.lineTo(w * (x + 0.1), h), g.fill(); (g.fillStyle = '#4a5254'); for (let k = 0; k <= parts; k++) g.fillRect((w * k) / parts - 2, 0, 4, h); };
/** A row of windows with the sky in them, one of them open. */
const blue = (g, w, h) => { for (let k = 0; k < 7; k++) (g.fillStyle = ['#6d90b4', '#7f9fc0', '#5f83a8', '#3c4650', '#7698ba', '#6a8db2', '#86a5c4'][k]), g.fillRect((w * k) / 7, 0, w / 7 + 1, h), (g.fillStyle = '#d9dbd9'), g.fillRect((w * k) / 7 - 1.5, 0, 3, h); (g.fillStyle = '#d9dbd9'), g.fillRect(0, 0, w, 2), g.fillRect(0, h - 2, w, 2), g.fillRect(w - 2, 0, 2, h); };
const CLAD = 0xc3c6c6, SEAM = 0x989c9d, FRAME = 0x3b3f42, FLOORS = [5.6, 8.8, 12];
const offices = {
  name: `${NAME} offices`, at: AT, seed: 32078, levels: 4, gf: 5.6, fh: 3.2, back: 0, first: 9, paint: CLAD, worn: 0.15,
  ring: [[13.6, 29.98, 1], [21.96, 38.72, 2], [13.24, 46.98, 2], [4.88, 38.24, 1]],
  frames: { N: { wall: 0 }, W: { wall: 3 } }, storeys: { 0: [[12.09, 'blind']], 3: [[12.01, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.6, 0, 0xcfd1cf], ['W', 0, null, -0.8, 5.6, 0, 0xcfd1cf]],
  panes: [
    ...each(FLOORS, (y, k) => [['N', 0.9, 8.9, y + 0.95, y + 2.2, 0.05, BIG, OFFICE, 7, k + 1], ['W', 3.8, 10.9, y + 0.95, y + 2.2, 0.05, BIG, OFFICE, 7, k + 1]]),
    ['N', 4.2, 5.3, 0, 2.6, 0.05, DOOR], ['N', 6.4, 11.85, 0.05, 2.75, 0.05, BIG, OFFICE, 2], ['W', 0.25, 6.4, 0.05, 2.75, 0.05, BIG, OFFICE, 2], ['W', 6.5, 7.6, 0, 2.7, 0.05, DOOR], ['W', 7.7, 10.6, 0.05, 2.75, 0.05, BIG, OFFICE],
  ],
  boxes: [
    ...each(FLOORS, (y) => [0, 0.8, 2.35].flatMap((d) => [['N', 0, 9.3, y + d, y + d + 0.04, 0, 0.025, SEAM], ['W', 3.7, 12.01, y + d, y + d + 0.04, 0, 0.025, SEAM]])), ...[1.6, 4.4, 7.2].map((u) => ['N', u, u + 0.04, 5.6, 15.2, 0, 0.022, SEAM]), ...[5, 7.6, 10.2].map((u) => ['W', u, u + 0.04, 5.6, 15.2, 0, 0.022, SEAM]),
    ['N', 0, 6.25, 2.68, 2.95, 0, 0.3, 0xe7e8e5], ['N', 6.25, 12.2, 2.85, 3.15, 0, 0.16, FRAME], ['W', -0.12, 10.8, 2.85, 3.15, 0, 0.16, FRAME], ['N', 6.2, 6.38, -0.8, 5.5, 0, 0.12, FRAME], ['N', 11.88, 12.12, -0.8, 5.5, 0, 0.14, FRAME], ['W', -0.02, 0.22, -0.8, 5.5, 0, 0.14, FRAME], ['W', 10.62, 10.8, -0.8, 5.5, 0, 0.12, FRAME],
    ['N', 7.5, 7.6, 3.15, 5.5, 0, 0.06, FRAME], ['W', 3.7, 3.8, 3.15, 5.5, 0, 0.06, FRAME], ['W', 7.1, 7.2, 3.15, 5.5, 0, 0.06, FRAME], ['N', 0, 0.12, -0.8, 5.5, 0, 0.12, 0xe7e8e5], ['N', 5.35, 5.47, -0.4, 2.7, 0, 0.1, 0xe7e8e5], ['N', 4.1, 4.2, -0.4, 2.7, 0, 0.1, 0xe7e8e5],
    ['N', -1.25, -0.05, 3.9, 5.3, 0.9, 1, 0xe5ddd0],
  ],
  boards: [...each(FLOORS, (y) => [['N', 0.95, 8.85, y + 1, y + 2.15, 0.07, 'sky'], ['W', 3.85, 10.85, y + 1, y + 2.15, 0.07, 'sky']]), ['N', 9.75, 11.6, 6.3, 14.3, 0.05, 'upright', 0.15], ['W', 0.45, 3.45, 9.4, 10.3, 0.05, 'high', 0.15], ['W', 0.95, 2.95, 12.6, 14.6, 0.05, 'labels'], ['N', 8.6, 10.5, 3.35, 3.85, 0.05, 'low', 0.12], ['W', 8.1, 10, 3.35, 3.85, 0.05, 'low', 0.12],
    ['N', 6.42, 11.84, 0.08, 2.74, 0.07, 'frost', 0.12], ['W', 0.26, 6.38, 0.08, 2.74, 0.07, 'frost', 0.12], ['W', 7.72, 10.58, 0.08, 2.74, 0.07, 'frost', 0.12],
    ['N', 0.14, 4.1, 0.1, 2.66, 0.06, 'postcards', 0.25], ['N', 5.5, 6.18, 0.2, 2.6, 0.06, 'poster'], ['N', 0.14, 6.18, 3, 5.4, 0.06, 'royalty', 0.2], ['N', -1.23, -0.07, 3.92, 5.28, 1.02, 'agency', 0.2]],
  pictures: { upright: [116, 497, upright], high: [260, 78, level('#c3c6c6')], low: [190, 50, level('#cfd1cf')], labels: [120, 120, labels], sky: [260, 38, blue], frost: [240, 110, milky('#7d908c', 3)], postcards: [330, 214, postcards], poster: plate(60, 210, '#b98a63', []), royalty: [360, 144, royalty],
    agency: plate(120, 140, '#e5ddd0', [['ΤΟΥΡΙΣΤΙΚΟ', 0.16, 'plain', 16, '#5a4632'], ['ΓΡΑΦΕΙΟ', 0.29, 'plain', 16, '#5a4632'], ['ROYALTY', 0.62, 'didot', 21, '#8a6a34'], ['ESCAPES', 0.78, 'didot', 21, '#8a6a34']]) },
  street: [['clear', 'N', 6, 3, 6], ['clear', 'W', 1, 3, 3], ['cypress', 'N', 12.6, 4.2, 1.5], ['cypress', 'N', -3, 4.2, 1.3]],
  glows: [['N', 2.4, 1.3, 2.8, 2.2, 2.1, 1.7], ['N', 9, 1.3, 3, 1.8, 2, 2.1]],
};

const siamatras = (g, w, h) => {
  ground(g, w, h, '#dcdcd8'), (g.fillStyle = '#a56a45'), g.fillRect(w * 0.04, h * 0.42, w * 0.92, h * 0.2);
  (g.fillStyle = '#c12a38'), g.beginPath(), g.moveTo(w * 0.12, h * 0.25), g.lineTo(w / 2, h * 0.08), g.lineTo(w * 0.88, h * 0.25), g.fill(), g.beginPath(), g.moveTo(w * 0.12, h * 0.43), g.lineTo(w / 2, h * 0.56), g.lineTo(w * 0.88, h * 0.43), g.fill();
  (g.fillStyle = '#e8e8e4'), g.fillRect(w * 0.04, h * 0.25, w * 0.92, h * 0.18), says(g, 'SIAMATRAS', w / 2, h * 0.345, w * 0.88, 'plain', h * 0.17, '#26282c');
  (g.fillStyle = '#b3bcc2'), g.fillRect(w * 0.04, h * 0.62, w * 0.92, h * 0.34), says(g, 'new', w * 0.3, h * 0.73, w * 0.32, 'round', h * 0.17, '#4a6d86'), (g.fillStyle = '#d9b04a'), g.fillRect(w * 0.5, h * 0.76, w * 0.34, h * 0.04), says(g, 'ΕΛΑΣΤΙΚΕΣ ΟΡΟΦΕΣ', w / 2, h * 0.89, w * 0.8, 'plain', h * 0.07, '#33383c');
  (g.strokeStyle = '#4a4644'), (g.lineWidth = w * 0.035), g.strokeRect(0, 0, w, h);
};
/** The pane of the car park's office: a red P among many-coloured fields. */
const fields = (g, w, h) => {
  ground(g, w, h, '#e8e6de'); const P = (col, ...q) => { (g.fillStyle = col), g.beginPath(), q.forEach(([x, y], k) => g[k ? 'lineTo' : 'moveTo'](w * x, h * y)), g.fill(); };
  P('#36393b', [0, 0], [0.24, 0], [0.24, 1], [0, 1]), P('#e07a2c', [0, 0.02], [0.24, 0.02], [0.24, 0.1], [0, 0.1]);
  P('#b7c832', [0.27, 0.02], [0.5, 0.02], [0.44, 0.22], [0.27, 0.4]), P('#d9dad4', [0.53, 0.02], [0.78, 0.02], [0.72, 0.24], [0.5, 0.2]), P('#e07a2c', [0.81, 0.02], [1, 0.02], [1, 0.42], [0.75, 0.26]), P('#cf3f2c', [0.46, 0.25], [0.71, 0.28], [0.75, 0.6], [0.56, 0.72], [0.36, 0.56]), P('#d8dc36', [0.76, 0.32], [1, 0.48], [1, 0.8], [0.79, 0.62]), P('#e07a2c', [0.27, 0.46], [0.34, 0.6], [0.52, 0.74], [0.4, 0.98], [0.27, 0.98]), P('#6d7a78', [0.56, 0.77], [0.76, 0.66], [0.84, 0.98], [0.46, 0.98]);
  says(g, 'P', w * 0.56, h * 0.47, w * 0.2, 'plain', h * 0.3, '#f4f1ea');
};
const slats = (g, w, h) => { ground(g, w, h, '#b9bab6'); for (let y = 0; y < h; y += 8) (g.fillStyle = '#92938f'), g.fillRect(0, y, w, 2), (g.fillStyle = '#cbccc8'), g.fillRect(0, y + 2, w, 2); };
const blinds = (g, w, h) => { ground(g, w, h, '#5e6467'); for (let x = 3; x < w; x += 9) (g.fillStyle = x % 2 ? '#a9adac' : '#8d9293'), g.fillRect(x, h * 0.05, 5, h * 0.95); (g.fillStyle = '#d5d4ce'); for (const k of [0, 0.33, 0.66, 0.985]) g.fillRect(w * k, 0, 6, h); };
const GREY = 0xb7a794, TAN = 0xb69a7e, WHITE = 0xe6e5e0, STOREYS = [6, 9, 12, 15];
const siamatrasHouse = {
  name: `${NAME} siamatras`, at: AT, seed: 13190, levels: 5, gf: 6, fh: 3, back: 0, first: 1, paint: 0xc3b3a0, worn: 0.35, slab: [0.4, 0xc2b29e],
  ring: [[60.62, 54.94, 1], [40.22, 33.02, 0], [52.04, 22.1, 2], [56.26, 26.62, 2], [58, 25.04, 2], [62.14, 29.48, 2], [63.42, 28.3, 2], [68.78, 34.06, 2], [67.46, 35.28, 2], [69.3, 37.26, 2], [70.36, 36.26, 2], [75.2, 41.46, 0]],
  frames: { S: { wall: 0 } }, storeys: { 0: [[0.5, 'blind'], [10.3, 'flats', { deep: 1.7 }], [20.4, 'flats', { deep: 1.7 }], [29.6, 'flats', { deep: 1.7 }], [29.94, 'blind']] },
  flats: { rail: 'wall', iron: GREY }, sun: true,
  plain: [['S', 0, 14, -0.8, 6, 0, TAN], ['S', 14, 17.4, -0.8, 6, 0, 0xb9b6ae], ['S', 17.4, null, -0.8, 6, 0, WHITE]],
  panes: [['S', 0.9, 3.7, 0.7, 2.75, 0.05, SHOP, SMALL], ['S', 4.4, 5.9, 0, 2.7, 0.05, DOOR], ['S', 6.2, 10.7, 0.55, 2.75, 0.05, SHOP, SMALL, 2], ['S', 11.7, 13.6, 0, 2.7, 0.05, DOOR], ['S', 14.3, 17.1, 0.6, 2.85, 0.05, SHOP, SMALL, 2],
    ['S', 1, 4.2, 3.5, 5.3, 0.05, BIG, OFFICE, 2], ['S', 4.8, 10.7, 3.5, 5.3, 0.05, BIG, OFFICE, 3], ['S', 11.2, 13.9, 3.7, 5.2, 0.05, BIG, OFFICE, 2], ['S', 18.4, 19.4, 4.1, 5, 0.05, BIG, OFFICE], ['S', 27, 29, 4, 5.2, 0.05, BIG, OFFICE, 2]],
  boxes: [
    ['S', 0, 0.8, -0.8, 6, 0, 0.12, GREY], ['S', 0.8, 11, 2.8, 3, 0, 0.5, WHITE], ['S', 0.8, 0.9, -0.4, 2.8, 0, 0.12, WHITE], ['S', 3.75, 4.35, -0.8, 2.8, 0, 0.1, WHITE], ['S', 5.95, 6.15, -0.4, 2.8, 0, 0.1, WHITE], ['S', 10.75, 11.1, -0.8, 2.8, 0, 0.12, WHITE], ['S', 11.1, 11.6, -0.8, 3, 0, 0.12, 0x6d4f3c], ['S', 13.65, 14.1, -0.8, 3, 0, 0.12, 0x6d4f3c],
    ['S', 14.1, 17.3, 2.95, 5.75, 0, 0.55, 0x9a968e], ['S', 17.4, 20.7, 5.75, 5.95, 0, 0.12, 0x4a4442], ['S', 20.7, 29.94, 3, 3.6, 0, 0.7, 0xd3d3ce], ['S', 20.55, 20.72, -0.8, 3, 0, 0.14, 0xc9c9c4], ['S', 24.3, 24.6, -0.8, 3, 0, 0.12, WHITE], ['S', 26.85, 27.1, -0.8, 3, 0, 0.12, WHITE], ...[3.8, 4.7].map((y) => ['S', 17.4, 20.6, y, y + 0.03, 0, 0.02, 0xb5b5b0]),
    // troughs of concrete hang over the parapets, no two alike
    ...each(STOREYS, (y, k) => [[0.9, 1.6], [3.3, 1.3], [5.5, 1.5], [8, 2.2], [11.2, 3.4], [15.4, 1.2], [17.5, 2.8], [21.2, 1.5], [23.4, 1.4], [25.5, 1.3], [27.5, 1.7]].filter((_, j) => (j + k) % 5).map(([u, wide]) => ['S', u, u + wide, y + 0.5, y + 1.2, 1.55, 2, k % 2 ? 0xbfb09d : 0xc6b7a4])),
    ['S', 0.4, 20.4, 17.8, 18.05, 0, 1.7, 0xb3a28d],
  ],
  cloths: [['S', 0.9, 10, 8.55, 2.6, 0.95, 0xd9d6cc], ['S', 10.5, 20.3, 8.55, 2.8, 1.15, 0xdcd9cf], ['S', 20.6, 29.4, 8.55, 2.6, 1, 0xcf9d5c], ['S', 0.9, 10, 11.55, 2.6, 0.9, 0xdcd9cf], ['S', 10.5, 20.3, 11.55, 2.7, 1.05, 0xdedbd2], ['S', 0.9, 10, 14.55, 2.5, 0.85, 0xc8923f], ['S', 10.5, 20.3, 14.55, 2.6, 0.95, 0xcb9849], ['S', 20.8, 29.3, 14.55, 2.5, 0.85, 0xdcd9cf], ['S', 20.8, 29.3, 17.55, 2.4, 0.8, 0xdcd9cf], ['S', 27, 29.8, 4.1, 0.95, 0.35, 0xe0dcd0]],
  boards: [['S', 14.2, 17.2, 3, 5.7, 0.58, 'siamatras', 0.3], ['S', 17.8, 20.3, 0, 2.7, 0.06, 'slats'], ['S', 20.8, 24.2, 0.1, 2.9, 0.06, 'fields', 0.2], ['S', 24.65, 26.8, 0, 2.9, 0.06, 'slats'], ['S', 27.15, 29.8, 0, 2.9, 0.06, 'slats'], ['S', 21, 26.2, 3.9, 5.4, 0.06, 'blinds'], ['S', 1.05, 4.15, 3.55, 5.25, 0.07, 'milk'], ['S', 4.85, 10.65, 3.55, 5.25, 0.07, 'milk'], ['S', 11.25, 13.85, 3.75, 5.15, 0.07, 'milk'], ['S', 6.25, 10.65, 0.6, 2.72, 0.07, 'milk', 0.1], ['S', 14.35, 17.05, 0.65, 2.82, 0.07, 'milk', 0.1], ['S', 27.4, 29.9, 3.05, 3.5, 0.73, 'genco', 0.25]],
  pictures: { siamatras: [300, 270, siamatras], slats: [200, 216, slats], fields: [300, 245, fields], blinds: [360, 104, blinds], milk: [230, 90, milky('#8b9796', 3)], genco: plate(240, 44, '#1d4f96', [['GENCO', 0.56, 'fat', 34, '#e6ebf0']]) },
  street: [['clear', 'S', 5, 3, 6], ['clear', 'S', 15, 3, 6], ['clear', 'S', 25, 3, 6], ['bush', 'S', 21.2, 2.6, 0.6], ['bush', 'S', 24.6, 2.6, 0.6], ['lamp', 'S', 8.6, 4], ['planter', 'S', 1.4, 1.6]],
  glows: [['S', 8, 1.4, 3, 1.9, 1.7, 1.3], ['S', 22.6, 1.4, 2.8, 2, 1.9, 1.5]],
};

const prosimo = (g, w, h) => { ground(g, w, h, '#dfe4dc'), (g.fillStyle = '#2f62a8'), g.fillRect(0, h * 0.9, w, h * 0.1), says(g, 'ΦΡΟΝΤΙΣΤΗΡΙΟ', w * 0.5, h * 0.18, w * 0.5, 'plain', h * 0.26, '#4a6a9a'), says(g, 'πρόσημο', w * 0.45, h * 0.58, w * 0.66, 'round', h * 0.62, '#2f9a5f'), says(g, '4', w * 0.88, h * 0.55, w * 0.08, 'round', h * 0.45, '#c84b40'); };
const banner = (g, w, h) => { ground(g, w, h, '#e4e2de'), (g.fillStyle = '#c12f3f'), g.fillRect(0, 0, w * 0.55, h), (g.fillStyle = '#eceae6'); for (let y = 0.12; y < 0.9; y += 0.09) g.fillRect(w * 0.18, h * y, w * 0.2, h * 0.045); (g.fillStyle = '#9a9a98'); for (let y = 0.4; y < 0.94; y += 0.1) g.fillRect(w * 0.66, h * y, w * 0.2, h * 0.05); };
/** A dark figure painted through a stencil beside the air conditioners. */
const stencil = (g, w, h) => { ground(g, w, h, '#ddd6c6'); const r = dice(17); (g.fillStyle = '#34312f'); for (const [x, y, a, b, turn] of [[0.44, 0.24, 0.1, 0.05, 0.3], [0.4, 0.36, 0.05, 0.09, 0.2], [0.5, 0.52, 0.09, 0.13, -0.3], [0.64, 0.42, 0.03, 0.13, 0.6], [0.42, 0.74, 0.04, 0.12, 0.3], [0.58, 0.76, 0.035, 0.11, -0.3], [0.7, 0.2, 0.02, 0.09, -0.5], [0.76, 0.18, 0.02, 0.08, 0.4]]) g.beginPath(), g.ellipse(w * x, h * y, w * a, h * b, turn, 0, 7), g.fill(); for (let k = 0; k < 60; k++) (g.fillStyle = k % 2 ? '#ddd6c6' : '#34312f'), g.fillRect(w * (0.34 + 0.4 * r()), h * (0.2 + 0.62 * r()), 2 + 5 * r(), 2 + 6 * r()); };
const PALE = 0xe2dccf, LEAF = 0x9cc06f, BROWN = 0x4d4038;
const COOLERS = [['N', 0.3, 1.25, 4.35, 5.9], ['N', 4.1, 5, 4.2, 4.9], ['N', 0.3, 1.1, 6.35, 6.9], ['N', 8.1, 8.9, 6.35, 6.9], ['N', 1.6, 2.4, 9.45, 10], ['N', 5.2, 6, 9.45, 10], ['W', 4.6, 5.4, 9.45, 10], ['W', 7.4, 8.2, 6.35, 6.9], ['W', 10, 10.8, 6.35, 6.9], ['W', 13.2, 14, 6.35, 6.9]];
const school = {
  name: `${NAME} prosimo`, at: AT, seed: 27365, levels: 3, gf: 6.1, fh: 3.1, back: 0, first: 9, paint: PALE, worn: 0.35,
  ring: [[74.64, 92.82, 1], [82.84, 101.48, 0], [68.64, 114.8, 2], [60.44, 106.12, 1]],
  frames: { N: { wall: 0 }, W: { wall: 3 } }, storeys: { 0: [[11.93, 'blind']], 3: [[19.46, 'blind']] },
  plain: [['N', 0, null, -0.8, 6.1, 0, PALE], ['W', 0, null, -0.8, 6.1, 0, PALE]],
  panes: [
    ['N', 0.8, 2.6, 0.05, 3.4, 0.05, BIG, CAFE], ['N', 2.65, 3.8, 0, 2.6, 0.05, DOOR], ['N', 4.4, 6.3, 0.05, 3.4, 0.05, BIG, SMALL], ['N', 6.35, 7.4, 0, 2.6, 0.05, DOOR], ['N', 7.9, 11.4, 0.05, 3.4, 0.05, BIG, SMALL, 2], ['N', 4.1, 7.2, 4.3, 5.8, 0.05, BIG, OFFICE, 2], ['N', 7.9, 11.6, 4.2, 6, 0.05, BIG, OFFICE, 2],
    ['W', 0.5, 2.8, 0.05, 3.4, 0.05, BIG, SMALL], ['W', 3.3, 6, 0.05, 3.4, 0.05, BIG, SMALL, 2], ['W', 6.6, 8.9, 0.05, 3.4, 0.05, BIG, SMALL], ['W', 9.5, 12, 0.05, 3.4, 0.05, BIG, SMALL, 2], ['W', 12.6, 15.2, 0.05, 3.4, 0.05, BIG, SMALL], ['W', 0.3, 2.8, 4.2, 6, 0.05, BIG, OFFICE], ['W', 6.9, 11.4, 4.2, 5.9, 0.05, BIG, OFFICE, 3],
    ...each([6.1, 9.2], (y, k) => [['N', 0.35, 3.3, y + 0.95, y + 2.65, 0.05, BIG, OFFICE, 2, k + 1], ['N', 3.9, 7.1, y + 0.95, y + 2.65, 0.05, BIG, OFFICE, 2, k + 1], ['N', 7.7, 9.7, y + 0.95, y + 2.65, 0.05, BIG, OFFICE, 1, k + 1], ['W', 3.3, 6.1, y + 0.95, y + 2.65, 0.05, BIG, OFFICE, 2, k + 1], ['W', 6.7, 11.4, y + 0.95, y + 2.65, 0.05, BIG, OFFICE, 4, k + 1], ['W', 12, 14.6, y + 0.95, y + 2.65, 0.05, BIG, OFFICE, 2, k + 1], ['W', 15.1, 16.4, y + 0.95, y + 2.65, 0.05, BIG, OFFICE, 1, k + 1]]),
  ],
  boxes: [
    ...[[0.1, 0.75], [3.85, 4.35], [7.45, 7.85], [11.45, 11.93]].map(([a, z]) => ['N', a, z, -0.8, 6.1, 0, 0.14, 0xd3cbb9]), ...[[0, 0.45], [2.85, 3.25], [6.05, 6.55], [8.95, 9.45], [12.05, 12.55], [15.25, 15.8]].map(([a, z]) => ['W', a, z, -0.8, 6.1, 0, 0.14, 0xd3cbb9]),
    ...each([6.1, 9.2], (y) => [...[[0.2, 3.5], [3.8, 7.3], [7.6, 9.8]].map(([a, z]) => ['N', a, z, y - 0.05, y + 0.85, 0, 0.42, 0xd6cebc]), ...[[3.1, 6.3], [6.6, 11.6], [11.9, 14.8]].map(([a, z]) => ['W', a, z, y - 0.05, y + 0.85, 0, 0.42, 0xd6cebc]), ...[3.6, 7.4].map((u) => ['N', u, u + 0.16, y, y + 3, 0, 0.2, 0xd3cbb9]), ...[6.35, 11.65, 14.75].map((u) => ['W', u, u + 0.16, y, y + 3, 0, 0.2, 0xd3cbb9]), ['N', 0.3, 9.75, y + 2.65, y + 2.73, 0, 0.1, BROWN], ['W', 3.3, 16.4, y + 2.65, y + 2.73, 0, 0.1, BROWN]]),
    ...COOLERS.map(([f, a, z, y0, y1]) => [f, a, z, y0, y1, 0.45, 0.8, 0xdedcd5]),
  ],
  sweeps: [
    { path: [['N', 0.05], ['N'], ['W', 17]], col: LEAF, profile: [[0, 3.42], [0.5, 3.42], [0.72, 3.52], [0.8, 3.7], [0.72, 3.88], [0.5, 3.98], [0, 3.98]] },
    { path: [['N', 0], ['N'], ['W', null]], col: 0xcfc6b2, profile: [[0, 12.1], [0.7, 12.15], [0.75, 12.55], [0, 12.6]] },
  ],
  boards: [['N', 1.3, 6, 6.95, 7.75, 0.45, 'prosimo', 0.3], ['N', 1.5, 3.4, 4.15, 5.95, 0.04, 'stencil'], ['W', 0.7, 2.6, 6.4, 12, 0.06, 'banner', 0.12]],
  pictures: { prosimo: [470, 80, prosimo], stencil: [150, 142, stencil], banner: [130, 380, banner] },
  street: [['clear', 'N', 6, 3, 6.5], ['clear', 'W', 4, 3, 7, 'tree'], ['pine', 'N', 11.6, 4.3, 1.1], ['lamp', 'N', 2.6, 3.4], ['lamp', 'N', 8, 3.4]],
  glows: [['N', 3, 1.4, 3, 2.3, 1.9, 1.2], ['N', 9.6, 1.4, 3, 2, 2, 1.8], ['W', 5, 1.4, 3.2, 2, 2, 1.8]],
};

/** Letters that stand free on their rail before the pane above the door: the ground is as dark as that pane. */
const standing = (g, w, h) => { ground(g, w, h, '#9ea39b'), (g.fillStyle = '#d5d4cd'), g.fillRect(0, h * 0.78, w, h * 0.22), [...'ΦΑΡΜΑΚΕΙΟ'].forEach((c, k) => { for (const [d, col] of [[3, '#0f3329'], [0, '#1f6b51']]) says(g, c, w * (0.075 + k * 0.106) + d, h * 0.5 + d, w * 0.1, 'didot', h * 0.84, col); }); };
const chemist = (g, w, h) => { const r = dice(21), f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#6d6a62'), f.addColorStop(1, '#3a3834'), (g.fillStyle = f), g.fillRect(0, 0, w, h); for (let k = 0; k < 70; k++) (g.fillStyle = ['#e9e8e2', '#c9d6da', '#b7c9b8', '#d9b9a8', '#8fa9b8'][k % 5]), g.fillRect(w * r(), h * (0.42 + 0.14 * Math.floor(4 * r())), 9 + 9 * r(), h * 0.1); for (const [x, y, a, b, col] of [[0.02, 0.52, 0.11, 0.36, '#c9607a'], [0.32, 0.5, 0.07, 0.4, '#dddbd4'], [0.46, 0.64, 0.11, 0.28, '#8fa9bd'], [0.74, 0.55, 0.12, 0.33, '#b5404a']]) (g.fillStyle = col), g.fillRect(w * x, h * y, w * a, h * b); (g.fillStyle = 'rgba(255,255,255,.1)'), g.beginPath(), g.moveTo(w * 0.2, h), g.lineTo(w * 0.42, 0), g.lineTo(w * 0.56, 0), g.lineTo(w * 0.34, h), g.fill(); };
const lit = (g, w, h) => { ground(g, w, h, '#10201b'), (g.fillStyle = '#1d4a3c'), g.fillRect(w * 0.33, 0, w * 0.34, h), g.fillRect(0, h * 0.33, w, h * 0.34), (g.strokeStyle = '#3df08a'), (g.lineWidth = 6), g.beginPath(); [[0.37, 0.05], [0.63, 0.05], [0.63, 0.37], [0.95, 0.37], [0.95, 0.63], [0.63, 0.63], [0.63, 0.95], [0.37, 0.95], [0.37, 0.63], [0.05, 0.63], [0.05, 0.37], [0.37, 0.37]].forEach(([x, y], k) => g[k ? 'lineTo' : 'moveTo'](w * x, h * y)), g.closePath(), g.stroke(), (g.fillStyle = '#3df08a'), g.fillRect(w * 0.45, h * 0.24, w * 0.1, h * 0.52), g.fillRect(w * 0.24, h * 0.45, w * 0.52, h * 0.1); };
const ROSE = 0xdccac0;
const second = {
  name: `${NAME} second pharmacy`, at: AT, seed: 27366, levels: 4, gf: 5.2, fh: 3, back: 0, first: 1, paint: 0xe7dfd5, slab: [0.5, 0xeae6df],
  ring: [[83.88, 100.5, 1], [91.04, 108.08, 2], [78.16, 120.14, 2], [71, 112.58, 0]],
  frames: { N: { wall: 0 }, to: { wall: 0, from: [6.65, 5.1], to: [6.65, 3.9] }, fro: { wall: 0, from: [6.5, 3.9], to: [6.5, 5.1] } },
  storeys: { 0: [[9.4, 'flats', { deep: 1.7 }], [10.43, 'blind']] }, flats: { rail: 'bars', iron: 0x37332f }, sun: true,
  plain: [['N', 0, null, -0.8, 5.2, 0, ROSE]],
  panes: [['N', 5.75, 6.75, 0, 2.7, 0.05, DOOR], ['N', 0.4, 6.8, 3.75, 4.6, 0.05, BIG, OFFICE, 4], ['N', 7.5, 10, 0.1, 3.7, 0.05, SHOP, CLOTHES, 2]],
  boxes: [['N', 0.1, 0.38, -0.8, 4.7, 0, 0.14, 0xe4e3de], ['N', 5.5, 5.72, -0.4, 2.9, 0, 0.12, 0xe4e3de], ['N', 0.1, 6.9, 2.75, 2.95, 0, 0.22, 0xe4e3de], ['N', 6.9, 7.4, -0.8, 4.9, 0, 0.12, 0xd6b9b0], ['N', 10.05, 10.43, -0.8, 4.9, 0, 0.12, 0xd6b9b0],
    ...each([5.2, 8.2, 11.2], (y) => [[0.9, 2.7], [5.2, 7.6]].map(([a, z]) => ['N', a, z, y + 0.65, y + 1.15, 1.5, 1.95, 0xe9e5dd])), ['N', 0, 9.6, 13.95, 14.3, 0, 1.75, 0xe3ddd2],
    ['N', 6.5, 6.65, -0.6, 4.9, 3.7, 3.85, 0x8d9494], ['N', 6.51, 6.64, 4.8, 4.9, 3.85, 5.1, 0x8d9494], ['N', 6.52, 6.63, 3.55, 4.7, 3.93, 5.07, 0x16241f]],
  // a crown of three rings over the clothes shop
  rounds: [['N', 8.75, 0, 1.05, 4.35, 4.5, 0xeae7e0, -90, 90], ['N', 8.75, 0, 0.85, 4.1, 4.22, 0xeae7e0, -90, 90], ['N', 8.75, 0, 0.65, 3.85, 3.97, 0xeae7e0, -90, 90]],
  cloths: [['N', 0.3, 9.2, 7.75, 2.1, 1, 0xb9b5b0], ['N', 0.3, 9.2, 10.75, 1.85, 0.35, 0xc9c0b6], ['N', 0.3, 9.2, 13.75, 1.85, 0.35, 0xc9c0b6]],
  boards: [['N', 0, 6.1, 2.95, 3.72, 0.24, 'standing', 0.12], ['N', 0.42, 5.48, 0.1, 2.72, 0.06, 'chemist', 0.35], ['to', 0.03, 1.17, 3.55, 4.7, 0.02, 'lit', 1], ['fro', 0.03, 1.17, 3.55, 4.7, 0.02, 'lit', 1]],
  pictures: { standing: [560, 72, standing], chemist: [410, 212, chemist], lit: [130, 130, lit] },
  street: [['clear', 'N', 5, 3, 5.5], ['bush', 'N', 10.2, 2.2, 0.6]],
  glows: [['N', 3, 1.4, 3.2, 1.9, 2.5, 2.1], ['N', 8.8, 1.3, 2.6, 2.4, 2, 1.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '37_15': { 16702: wolf, 16714: seasons, 32079: pharmacy, 32093: mini, 32078: offices }, '38_15': { 13190: siamatrasHouse }, '38_16': { 27365: school, 27366: second } };
