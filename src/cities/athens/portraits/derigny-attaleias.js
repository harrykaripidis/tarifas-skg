// Δεριγνύ with Αττάλειας. Measured on Mapillary 509563714139099, 406434491297801, 159741009839374, 5144782675590773, 670991107312470, 1499646093770378 and 128824989749733 (April 2022), 723966368777479 and 115887541087524 (April 2022).
// The photographs stand about 2 m further from the south side than the map has them, so widths there are stretched to the walls of the map.
import { BIG, CAFE, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-567, -2187];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const slats = (g, x, y, w, h, col, dark, step = 7) => { box(g, col, x, y, w, h); for (let k = y + 3; k < y + h; k += step) box(g, dark, x, k, w, 2); };
/** Sprayed letters that nobody can read. */
const tag = (g, x, y, w, h, col, wide, seed, n = 9) => {
  const r = dice(seed), k = Math.max(3, Math.round(n * 0.6)), b = w / k; (g.strokeStyle = col), (g.lineWidth = wide), (g.lineJoin = g.lineCap = 'round');
  for (let i = 0; i < k; i++) {
    const X = x + i * b, p = () => [X + b * (1.15 * r() - 0.05), y + h * r()];
    g.beginPath(), g.moveTo(X + b * 0.1, y + h * (0.8 + 0.2 * r())), g.bezierCurveTo(X, y - h * 0.1, ...p(), X + b * 0.9, y + h * 0.15 * r()), g.quadraticCurveTo(...p(), X + b * 0.3, y + h * 0.55), g.quadraticCurveTo(X + b * 1.1, y + h * 0.5, X + b * (0.8 + 0.2 * r()), y + h), g.stroke();
  }
};
const stickers = (g, x, y, w, h, seed, n) => { const r = dice(seed); for (let k = 0; k < n; k++) box(g, ['#e8e2d4', '#d8b93c', '#d9d9d6', '#3b3436', '#c98d86'][k % 5], x + w * 0.8 * r(), y + h * 0.9 * r(), 6 + w * 0.2 * r(), 6 + 9 * r()); };

/** Two rows of old iron windows over a curtain of striped sheet: the bays of the empty ground floor. */
const bay = (g, w, h) => {
  ground(g, w, h, '#2f2a26'); const cut = h * 0.5, n = 4;
  for (let k = 0; k < n; k++) for (const [y, a] of [[0.02, 0.2], [0.24, 0.24]]) { const f = g.createLinearGradient(0, h * y, w / 3, h * (y + a)); f.addColorStop(0, '#5e5c52'), f.addColorStop(1, '#2b2b28'), (g.fillStyle = f), g.fillRect((w * k) / n + 4, h * y, w / n - 8, h * a); }
  box(g, '#8b8f86', 0, cut, w, h - cut); for (let x = 2; x < w; x += 9) box(g, '#5a5f59', x, cut + 4, 3, h - cut - 10);
  box(g, '#6d6257', 0, cut - 3, w, 6), box(g, '#3d3630', 0, h - 12, w, 12);
};
/** The same bay at the corner of Αττάλειας, where railings stand before bare glass. */
const barred = (g, w, h) => {
  ground(g, w, h, '#26231f'); const n = 3;
  for (let k = 0; k < n; k++) for (const [y, a] of [[0.02, 0.17], [0.21, 0.2], [0.43, 0.47]]) box(g, y > 0.4 ? '#30332f' : ['#484a44', '#35382f', '#504f46'][k], (w * k) / n + 5, h * y, w / n - 10, h * a);
  for (let x = 4; x < w; x += 11) box(g, '#6b6860', x, h * 0.5, 3, h * 0.46); box(g, '#7a766c', 0, h * 0.5, w, 4), box(g, '#7a766c', 0, h * 0.93, w, 4), box(g, '#4b443c', 0, h * 0.96, w, h * 0.04);
};
const goods = (g, w, h) => {
  ground(g, w, h, '#d9d6cb'); const r = dice(23); box(g, '#23282a', 8, h * 0.05, w - 16, h * 0.8);
  for (let y = 0; y < 5; y++) { box(g, '#c9c8c0', 8, h * (0.2 + 0.13 * y), w - 16, 3); for (let x = 12; x < w - 18; x += 9) box(g, ['#b3232b', '#c8463c', '#d8d3c4', '#2f7f6e', '#c79a38'][Math.floor(5 * r())], x, h * (0.12 + 0.13 * y), 7, h * 0.08); }
  for (const x of [0.33, 0.66]) box(g, '#d9d6cb', w * x - 3, 0, 6, h); box(g, '#1c9fb4', 0, h * 0.86, w, h * 0.09), box(g, '#e6f2f2', w * 0.7, h * 0.89, w * 0.2, h * 0.03);
};
const shutter = (kind) => (g, w, h) => {
  slats(g, 0, 0, w, h, '#a7a59c', '#7d7b74');
  if (kind === 'red') box(g, '#e9e4df', w * 0.08, h * 0.38, w * 0.84, h * 0.58), tag(g, w * 0.12, h * 0.42, w * 0.76, h * 0.5, '#a3202d', 11, 7, 6);
  if (kind === 'heart') { (g.fillStyle = '#eec32c'), (g.strokeStyle = '#c0342b'), (g.lineWidth = 7), g.beginPath(), g.moveTo(w * 0.5, h * 0.92), g.bezierCurveTo(-w * 0.2, h * 0.62, w * 0.2, h * 0.38, w * 0.5, h * 0.55), g.bezierCurveTo(w * 0.8, h * 0.38, w * 1.2, h * 0.62, w * 0.5, h * 0.92), g.fill(), g.stroke(), tag(g, w * 0.3, h * 0.6, w * 0.4, h * 0.16, '#c0342b', 5, 5, 5); }
  if (kind === 'mint') { (g.globalAlpha = 0.8), box(g, '#7fc3a5', 0, h * 0.6, w, h * 0.34), (g.globalAlpha = 1); tag(g, w * 0.1, h * 0.22, w * 0.8, h * 0.2, '#6a6a6a', 4, 11), tag(g, w * 0.08, h * 0.64, w * 0.84, h * 0.22, '#dcebe2', 5, 13); }
};
const golden = (g, w, h) => { // the letters in the arch belong to a firm that has left and cannot be read
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#a88f58'), f.addColorStop(0.6, '#b98f4e'), f.addColorStop(1, '#94602f'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.strokeStyle = '#d9cba0'), (g.lineWidth = 9), g.setLineDash([6, 5]), g.beginPath(), g.arc(w / 2, h * 0.5, w * 0.38, Math.PI * 1.08, Math.PI * 1.92), g.stroke(), g.setLineDash([]), box(g, '#d9cba0', w * 0.25, h * 0.4, w * 0.5, 7);
  (g.fillStyle = '#8f5a2d'), g.beginPath(), g.moveTo(0, h * 0.85), g.lineTo(w * 0.4, h * 0.62), g.lineTo(w, h * 0.82), g.lineTo(w, h), g.lineTo(0, h), g.fill(), (g.strokeStyle = '#4b4238'), (g.lineWidth = 8), g.strokeRect(0, 0, w, h);
};
const whitened = (g, w, h) => { ground(g, w, h, '#b9bcb4'); for (const [x, a] of [[0.02, 0.27], [0.31, 0.27], [0.62, 0.36]]) box(g, '#d5d8cf', w * x, h * 0.03, w * a, h * 0.4), box(g, '#c5cac1', w * x, h * 0.46, w * a, h * 0.5); (g.strokeStyle = '#8f948c'), (g.lineWidth = 3); for (let x = w * 0.65; x < w * 0.97; x += 13) g.strokeRect(x, h * 0.05, 13, h * 0.36); };

const STONE = 0x383330, RENDER = 0xa29480, PEACH = 0xdda277;
const grey = {
  name: 'derigny grey', at: AT, seed: 14313, levels: 6, gf: 4.5, fh: 3, back: 0, first: 1, paint: RENDER, slab: [0.24, 0xb5aa9a],
  // The map draws the house and the walled yard behind it on Αττάλειας as one.
  ring: [[-0.1, 16.3, 1], [1.9, 5.5, 1], [28, 10.1, 1], [24.5, 29.9, 0], [16, 28.4, 2], [17.9, 17.5, 2], [7.7, 15.6, 0]],
  frames: { W: { wall: 0 }, N: { wall: 1 }, E: { wall: 2 } },
  flats: { rail: 'bars', iron: 0xa8a49a, cloth: false },
  storeys: { 0: [[8.6, 'flats'], [10.98, 'blind']], 1: [[26.5, 'flats']], 2: [[2.2, 'blind'], [20.1, 'flats']] },
  plain: [['W', 0, null, -0.8, 4.5, 0, STONE], ['N', 0, null, -0.8, 4.5, 0, STONE], ['E', 0, null, -0.8, 4.5, 0, STONE]],
  panes: [
    ['E', 11.9, 12.8, 0, 2.5, 0.05, DOOR], ['E', 13, 16, 0.5, 3, 0.05, SHOP, MARKET], ['E', 16.4, 19, 0, 3, 0.05, SHOP, MARKET],
    ...[1, 2, 3, 4, 5].map((k) => ['W', 9.1, 10.5, 1.5 + 3 * k, 4.48 + 3 * k, 0.04, WINDOW, 0, 1, k]),
  ],
  boxes: [
    ...[[0, 0.5], [3.55, 3.85], [7.35, 7.7], [10.9, 11.4], [16, 16.35], [18.05, 18.7], [21.75, 22.45], [25.4, 26.5]].map(([a, z]) => ['N', a, z, -0.8, 4.3, 0, 0.16, 0x423b36]),
    ...[[0, 0.6], [4.1, 4.75], [7.4, 7.9], [10.4, 10.98]].map(([a, z]) => ['W', a, z, -0.8, 4.3, 0, 0.16, 0x423b36]), ...[[4.4, 5.1], [8.5, 8.85], [19.3, 20.1]].map(([a, z]) => ['E', a, z, -0.8, 4.3, 0, 0.16, 0x423b36]),
    ['N', 11.4, 16.6, 3.2, 3.42, 0, 0.8, 0xb7a88b], ['N', 14.1, 15.9, -0.4, 3.1, 0, 0.06, 0x84796c], ['N', 0.5, 7.3, 3.55, 3.95, 0, 0.3, 0xc9c5b8], ['E', 8.9, 11.7, 3.4, 3.9, 0, 0.3, 0xc4bfb0],
    ['W', 4.75, 10.4, 2.55, 4.3, 0, 0.05, PEACH], ['W', 4.5, 5.5, 2.5, 3.2, 0.17, 0.55, 0xd9d8d0], ['E', 13.2, 14.4, 0, 0.8, 0.1, 0.5, 0xd2cfc5],
    ['W', 11, 15.9, -0.6, 2.4, -0.35, 0, 0x9a8a72], ['W', 0, 10.98, 19.5, 19.72, 0, 0.9, 0xb5aa9a], ['N', 0, 26.5, 19.5, 19.72, 0, 0.9, 0xb5aa9a], ['E', 0, 20.1, 19.51, 19.71, 0, 0.7, 0xb5aa9a],
    ['E', 6.2, 8.4, 0, 1.1, 0.9, 1.5, 0x9c2730], ['E', 6.3, 7.2, 1.1, 1.6, 0.9, 1.5, 0x2f7d47], ['E', 7.25, 8.4, 1.1, 1.7, 0.9, 1.5, 0x27408a],
  ],
  cloths: [['E', 11.7, 19.1, 4.1, 1.5, 1, 0xb09a78], ['N', 6, 10.5, 13.3, 1.4, 0.7, 0x4b7c66], ['N', 15, 19, 10.3, 1.4, 0.8, 0xb8ad97]],
  boards: [
    ['N', 0.6, 3.5, 0, 3.5, 0.06, 'goods', 0.25], ['N', 3.9, 5.4, 0, 3.5, 0.06, 'red'], ['N', 5.45, 7.3, 0, 3.5, 0.06, 'goods', 0.25], ['N', 7.75, 9.2, 0, 3.6, 0.06, 'heart'], ['N', 9.3, 10.85, 0, 4.2, 0.06, 'sheet'],
    ['N', 11.45, 14.05, 0, 3.15, 0.05, 'brass', 0.12], ['N', 16.4, 18, 0.1, 4.2, 0.06, 'half'], ['N', 18.75, 21.7, 0.1, 4.2, 0.06, 'bay'], ['N', 22.5, 25.35, 0.1, 4.2, 0.06, 'barred'],
    ['W', 0.65, 4.05, 0.1, 4.2, 0.06, 'barred'], ['W', 4.8, 7.35, 0, 2.5, 0.07, 'gate'], ['W', 7.95, 10.35, 0, 2.5, 0.07, 'gate2'],
    ['E', 0.4, 4.3, 0, 4, 0.06, 'whitened'], ['E', 5.2, 8.4, 0.2, 4.1, 0.06, 'golden'], ['E', 8.95, 11.65, 0, 3.4, 0.06, 'mint'], ['W', 11.1, 15.8, 0, 2.2, 0.03, 'yard'],
  ],
  pictures: {
    goods: [260, 300, goods], red: [130, 280, shutter('red')], heart: [130, 280, shutter('heart')], mint: [220, 260, shutter('mint')], bay: [260, 340, bay], half: [140, 340, bay], barred: [260, 340, barred],
    brass: [230, 280, (g, w, h) => { ground(g, w, h, '#1f1d1a'); for (let k = 0; k < 4; k++) for (const [y, a] of [[0.02, 0.2], [0.25, 0.7]]) { const f = g.createLinearGradient(0, h * y, w / 2, h * (y + a)); f.addColorStop(0, '#5f5a4c'), f.addColorStop(1, '#25241f'), (g.fillStyle = f), g.fillRect((w * k) / 4 + 4, h * y, w / 4 - 8, h * a), (g.strokeStyle = '#a98a4a'), (g.lineWidth = 3), g.strokeRect((w * k) / 4 + 4, h * y, w / 4 - 8, h * a); } for (const x of [0.46, 0.52]) box(g, '#c9a95c', w * x, h * 0.45, 5, h * 0.25); }],
    sheet: [70, 180, (g, w, h) => { ground(g, w, h, '#8a8880'), box(g, '#74726b', 0, h * 0.3, w, 2), box(g, '#74726b', w * 0.5, h * 0.3, 2, h); }], whitened: [280, 280, whitened], golden: [280, 330, golden],
    gate: [220, 210, (g, w, h) => { ground(g, w, h, '#4a4640'); for (let x = 4; x < w; x += 12) box(g, '#8f8d84', x, 4, 4, h * 0.2); for (const x of [0.04, 0.36, 0.7]) box(g, '#c9ccc3', w * x, h * 0.25, w * 0.27, h * 0.7); }],
    gate2: [220, 210, (g, w, h) => { ground(g, w, h, '#4a4640'), box(g, '#b9b7ad', 0, 0, w * 0.44, h * 0.16); for (let x = 6; x < w * 0.44; x += 12) box(g, '#a3a298', x, h * 0.2, 5, h * 0.76); box(g, '#cfd0c8', w * 0.5, h * 0.03, w * 0.48, h * 0.94), tag(g, w * 0.53, h * 0.35, w * 0.42, h * 0.16, '#1d1d1f', 5, 19), tag(g, w * 0.53, h * 0.55, w * 0.4, h * 0.16, '#1d1d1f', 5, 29); }],
    yard: [300, 140, (g, w, h) => { ground(g, w, h, '#a39a8b'), box(g, '#8f7c5f', 0, 0, w, h * 0.2), tag(g, w * 0.05, h * 0.35, w * 0.45, h * 0.4, '#4f4d4b', 5, 31), box(g, '#b8bbb8', w * 0.62, h * 0.22, w * 0.3, h * 0.78), tag(g, w * 0.65, h * 0.4, w * 0.24, h * 0.35, '#33363a', 5, 37); }],
  },
  street: [['clear', 'N', 13, 1.3, 14, 'tree'], ['mulberry', 'N', 0.9, 1.4, 0.7], ['mulberry', 'N', 6, 1.4, 0.75], ['mulberry', 'N', 24.2, 1.4, 0.8], ['cabinet', 'N', 15, 1.3]],
  glows: [['E', 16, 1.3, 3, 3, 2, 1.2], ['N', 2, 1.2, 2.6, 2, 1.8, 1]],
};

/** A white window under its brown roller blind, which is down by this much. */
const sash = (down) => (g, w, h) => {
  ground(g, w, h, '#d9d6cc'); for (let k = 0; k < 3; k++) box(g, ['#23282b', '#3a4043', '#1f2326'][k], w * (0.05 + 0.31 * k), h * 0.05, w * 0.27, h * 0.89), box(g, 'rgba(205,200,188,.35)', w * (0.05 + 0.31 * k), h * 0.05, w * 0.09, h * 0.89);
  slats(g, w * 0.03, h * 0.02, w * 0.94, h * down, '#4a2a21', '#2f1a15', 6);
};

const WALL = 0xd9c9a4;
const cream = {
  name: 'derigny cream', at: AT, seed: 6227, levels: 6, gf: 4.5, fh: 3, back: 1, first: 1, paint: WALL, slab: [0.24, 0xe2dccd],
  ring: [[1.8, -5.6, 1], [-11.2, -7.9, 0], [-9.3, -25.5, 2], [3.7, -24.1, 0]],
  frames: { S: { wall: 0 } },
  flats: { rail: 'bars', iron: 0x8f8d86, cloth: 0x3f7d62 },
  // The first 3 m belong to the house with the taverna, which the map has too narrow.
  storeys: { 0: [[3.1, 'flats', { rail: 'wall', iron: 0x8c8a86, cloth: 0x27517f, tint: 0xb9b2a4 }], [3.5, 'blind'], [12.7, 'flats'], [13.2, 'blind']] },
  plain: [['S', 0, 3.1, -0.8, 4.5, 0, 0x4d4842], ['S', 3.1, null, -0.8, 1.35, 0, 0xc3c1ba], ['S', 3.1, null, 1.35, 4.5, 0, WALL]],
  panes: [['S', 0.2, 2.8, 0, 2.3, 0.05, SHOP, CAFE], ['S', 7.8, 9.1, 0, 3.4, 0.05, DOOR]],
  boxes: [
    ['S', 3, 3.16, -0.6, 18, 0, 0.12, 0xb7ab93], ['S', 7.05, 7.75, -0.6, 3.7, 0, 0.1, 0x776a5e], ['S', 9.12, 9.4, -0.6, 3.7, 0, 0.1, 0xd6cfc0], ['S', 7.05, 9.4, 3.42, 3.72, 0, 0.11, 0xcfc5b2],
    ['S', 3.9, 6.6, 1.36, 1.5, 0, 0.75, 0xd5cdbb], ['S', 10.3, 12.5, 1.36, 1.5, 0, 0.5, 0xd5cdbb], ['S', 5.6, 6.5, 2.9, 3.5, 0.02, 0.4, 0xdedcd4],
    ['S', 0, 3, 3.9, 4.2, 0, 0.9, 0x6b655d], ['S', 0.05, 0.25, -0.4, 2.4, 0, 0.1, 0x2f7d62], ['S', 2.75, 2.95, -0.4, 2.4, 0, 0.1, 0x2f7d62], ['S', 2, 2.8, 0, 0.85, 0.6, 0.85, 0x8a1c26],
  ],
  rails: [['S', 3.95, 6.55, 1.5, 0.85, 0.7, 'bars', 0x8f8d86], ['S', 10.35, 12.45, 1.5, 0.85, 0.45, 'bars', 0x8f8d86]],
  cloths: [['S', 5.5, 12.4, 7.3, 1.5, 1, 0x3f7d62], ['S', 3.6, 7, 10.3, 1.3, 0.6, 0x5a8d78]],
  boards: [['S', 0.1, 2.95, 2.5, 3, 0.14, 'pantelis', 0.4], ['S', 4.4, 6.2, 0, 1.25, 0.06, 'garage'], ['S', 10.7, 12, 1.5, 3.6, 0.05, 'blind'], ['S', 4.5, 5.6, 1.5, 3.7, 0.05, 'french'], ['S', 10.4, 12.6, 0.4, 1.2, 0.05, 'cellar'], ['S', 9.5, 10.6, 1.6, 2.4, 0.03, 'scrawl'], ['S', 12.65, 13.1, 0.4, 1.5, 0.04, 'pink']],
  pictures: {
    pantelis: [330, 58, (g, w, h) => { ground(g, w, h, '#efe6e4'), says(g, 'Ο ΠΑΝΤΕΛΗΣ', w / 2, h * 0.54, w * 0.86, 'slab', h * 0.62, '#b3202f'); }],
    french: [110, 210, sash(0.12)],
    garage: [160, 110, (g, w, h) => slats(g, 0, 0, w, h, '#35191a', '#200f0f')], blind: [110, 170, (g, w, h) => slats(g, 0, 0, w, h, '#33211c', '#1f1411', 6)],
    cellar: [220, 80, (g, w, h) => { ground(g, w, h, '#c3c1ba'); for (const [x, a] of [[0.03, 0.2], [0.3, 0.38], [0.75, 0.22]]) slats(g, w * x, h * 0.08, w * a, h * 0.84, '#d5dade', '#9fa8ae', 6); }],
    scrawl: [110, 80, (g, w, h) => { ground(g, w, h, '#d9c9a4'), tag(g, 6, 6, w - 12, h * 0.36, '#35332f', 3, 41), tag(g, 6, h * 0.5, w - 12, h * 0.36, '#5b8f98', 3, 43); }],
    pink: [45, 110, (g, w, h) => { ground(g, w, h, '#cfc6b0'), tag(g, 5, 8, w - 10, h - 16, '#b62867', 12, 3, 4); }],
  },
  street: [['clear', 'S', 6.5, 1.2, 7, 'tree'], ['mulberry', 'S', 0.3, 1.4, 0.75], ['mulberry', 'S', 6.5, 1.4, 0.75], ['bush', 'S', 12.1, 1.4, 0.8]],
  glows: [['S', 1.5, 1.3, 2.6, 2.4, 1.8, 1.1]],
};

const PALE = 0xe6decb, floors5 = [0, 1, 2, 3];
const pale = {
  name: 'derigny pale', at: AT, seed: 6228, levels: 6, gf: 4.2, fh: 3, back: 1, first: 1, paint: PALE, slab: [0.24, 0xe9e2d2],
  ring: [[11.9, -3.4, 1], [1.8, -5.6, 0], [3.7, -24.1, 2], [12.5, -23.1, 0]],
  frames: { S: { wall: 0 } },
  flats: { rail: 'ornate', iron: 0x57524c, cloth: false },
  storeys: { 0: [[4, 'blind'], [9.6, 'flats'], [10.33, 'blind']] },
  plain: [['S', 0, null, -0.8, 1, 0, 0xd3cec2], ['S', 0, null, 1, 4.2, 0, PALE]],
  panes: [['S', 7.4, 8.6, 0.1, 2.5, 0.05, DOOR]],
  boxes: [
    ['S', 7.1, 7.4, -0.6, 2.75, 0, 0.12, 0xf0ebdf], ['S', 8.6, 8.95, -0.6, 2.75, 0, 0.12, 0xf0ebdf], ['S', 7.1, 8.95, 2.52, 2.8, 0, 0.13, 0xf0ebdf], ['S', 6.9, 9.1, -0.5, 0.1, 0, 0.45, 0xd8d4ca],
    ['S', 0.5, 0.66, -0.4, 18, 0, 0.12, 0xd2c9b4], ['S', 1, 1.14, -0.4, 18, 0, 0.12, 0xd2c9b4], ['S', 9.95, 10.1, -0.4, 16, 0, 0.12, 0xd2c9b4],
    ...[[2.4, 3.9], [4.85, 6.4]].map(([a, z]) => ['S', a, z, 1.28, 1.4, 0, 0.14, 0xefe9dc]),
  ],
  boards: [['S', 2.5, 3.8, 1.4, 2.75, 0.05, 'low'], ['S', 4.95, 6.3, 1.4, 2.75, 0.05, 'low'], ...floors5.map((k) => ['S', 2.1, 3.6, 5.2 + 3 * k, 6.6 + 3 * k, 0.05, k % 2 ? 'low' : 'shut'])],
  pictures: { low: [150, 156, sash(0.25)], shut: [150, 156, sash(0.72)] },
  street: [['clear', 'S', 6, 1.1, 5, 'tree'], ['mulberry', 'S', 3.9, 1.4, 0.55], ['mulberry', 'S', 9.3, 1.4, 0.75]],
};

/** The workshop's blind of piano keys; the red name on it is hidden by trees in every photograph. */
const keys = (g, w, h) => { ground(g, w, h, '#ddd3bd'); for (let k = 0; k < 24; k++) box(g, '#8f8672', (w * k) / 24, 0, 1.5, h), k % 7 !== 2 && k % 7 !== 6 && box(g, '#1d1a18', (w * (k + 0.68)) / 24, 0, w / 42, h * 0.55); tag(g, w * 0.3, h * 0.62, w * 0.42, h * 0.3, '#b3262b', 5, 47, 7); };
const music = (g, w, h) => {
  ground(g, w, h, '#ebe6da'), (g.strokeStyle = '#8b2f2c'), (g.lineWidth = 3), g.strokeRect(2, 2, w - 4, h - 4);
  says(g, 'ΜΟΥΣΙΚΟ ΕΡΓΑΣΤΗΡΙ', w / 2, h * 0.27, w * 0.92, 'plain', h * 0.32, '#b3262b', 800), says(g, 'ΚΑΤΑΣΚΕΥΕΣ ΕΠΙΣΚΕΥΕΣ', w / 2, h * 0.57, w * 0.92, 'plain', h * 0.24, '#2b4f8f'), says(g, 'ΠΩΛΗΣΕΙΣ', w / 2, h * 0.82, w * 0.6, 'plain', h * 0.19, '#b3262b');
};
const grille = (g, w, h) => {
  ground(g, w, h, '#8b8d88'); for (const x of [0.02, 0.35, 0.68]) box(g, '#b4b7b1', w * x, h * 0.14, w * 0.3, h * 0.74); box(g, '#3a3835', 0, 0, w, h * 0.12);
  says(g, 'ΜΟΥΣΙΚΑ ΟΡΓΑΝΑ', w * 0.45, h * 0.17, w * 0.75, 'plain', h * 0.085, '#23211f', 800);
  (g.strokeStyle = 'rgba(45,45,45,.75)'), (g.lineWidth = 1.5), g.beginPath(); for (let x = -h; x < w; x += 13) g.moveTo(x, h * 0.05), g.lineTo(x + h * 0.95, h), g.moveTo(x + h * 0.95, h * 0.05), g.lineTo(x, h); g.stroke();
};
const DARK = 0x4a4744;
const piano = {
  name: 'derigny piano', at: AT, seed: 6229, levels: 6, gf: 4.3, fh: 3, back: 1, first: 1, paint: 0xd6cdbb, slab: [0.7, DARK],
  ring: [[18.5, -2.2, 1], [11.9, -3.4, 0], [12.5, -24.8, 2], [20.2, -24.6, 0], [19.7, -18.5, 2], [17.4, -17.2, 2], [17.2, -14.5, 2], [19.4, -13.7, 0]],
  frames: { S: { wall: 0 } },
  flats: { rail: 'wall', iron: 0xdedbd2, cloth: false },
  storeys: { 0: [[0.35, 'blind'], [6.4, 'flats'], [6.7, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.3, 0, DARK]],
  panes: [['S', 0.75, 1.75, 0, 2.05, 0.05, DOOR], ['S', 0.3, 2.3, 2.75, 3.7, 0.05, BIG, OFFICE, 2]],
  boxes: [['S', 0.1, 2.3, 2.1, 2.65, 0, 0.2, 0x8a8071], ['S', 0.1, 0.65, -0.6, 2.1, 0, 0.1, 0x6c6a68], ['S', 1.85, 2.25, -0.6, 2.1, 0, 0.1, 0xc9c9c6], ['S', 6.35, 6.7, -0.6, 4.2, 0, 0.12, 0x3b3937]],
  cloths: [['S', 2.3, 6.3, 2.95, 0.5, 0.2, 0x8a7a70]],
  boards: [['S', 2.4, 6.3, 0, 2.15, 0.06, 'grille'], ['S', 2.5, 6.1, 2.12, 2.72, 0.56, 'music', 0.2], ['S', 3.1, 6.3, 3, 3.65, 0.08, 'keys']],
  pictures: { grille: [350, 195, grille], music: [420, 72, music], keys: [320, 66, keys] },
  street: [['clear', 'S', 3.4, 1.2, 3.6, 'tree'], ['mulberry', 'S', 4.6, 1.4, 0.8], ['scooter', 'S', 5.7, 0.9]],
};

const ORANGE = 0xe0a06c, YELLOW = 0xe3cd98, WHITE = 0xe8e4da;
const RED = '#9c2230';
/** The shut shop on Αττάλειας: a sprayed name in grey green, an open doorway, a blue face, and red posts full of stickers. */
const sprayed = (g, w, h) => {
  const m = w / 15.7; ground(g, w, h, '#8f8a80');
  box(g, '#5b5751', 0, 0, 2 * m, h); for (let x = 3; x < 2 * m; x += 8) box(g, '#c2beb2', x, 5, 4, h - 14); slats(g, 2 * m, h * 0.08, 3.6 * m, h * 0.92, '#aaa69a', '#89857b', 6);
  box(g, RED, 5.7 * m, 0, 0.7 * m, h), box(g, '#c9c0a4', 6.5 * m, h * 0.05, 1.7 * m, h * 0.4), tag(g, 6.6 * m, h * 0.35, 4.6 * m, h * 0.5, '#2f3a36', 21, 53, 6), tag(g, 6.6 * m, h * 0.35, 4.6 * m, h * 0.5, '#83a292', 14, 53, 6);
  box(g, RED, 11.1 * m, 0, 0.3 * m, h), box(g, '#17161a', 11.4 * m, h * 0.04, 1.9 * m, h * 0.96), box(g, '#d8d5cc', 13.2 * m, 0, 0.14 * m, h), box(g, '#4b4e50', 13.4 * m, 0, 1.7 * m, h);
  (g.fillStyle = '#7f9fc4'), g.beginPath(), g.ellipse(14.2 * m, h * 0.5, 0.42 * m, h * 0.24, 0, 0, 7), g.fill(), g.beginPath(), g.ellipse(14.6 * m, h * 0.58, 0.3 * m, h * 0.09, 0.2, 0, 7), g.fill();
  for (const x of [14.05, 14.4]) (g.fillStyle = '#f2f0ea'), g.beginPath(), g.arc(x * m, h * 0.38, 0.16 * m, 0, 7), g.fill(), box(g, '#16161a', x * m, h * 0.37, 3, 4);
  box(g, RED, 15.1 * m, 0, 0.6 * m, h), stickers(g, 15.1 * m, 0, 0.6 * m, h, 59, 12);
};
const posters = (g, w, h) => {
  const m = w / 6.4; ground(g, w, h, '#77756f'), box(g, RED, 0, 0, 0.5 * m, h), stickers(g, 0, 0, 0.5 * m, h, 61, 14);
  box(g, '#ddd8cd', 0.6 * m, h * 0.03, m, h * 0.94), box(g, '#5d5650', 0.75 * m, h * 0.1, 0.7 * m, h * 0.8); for (let x = 0.8; x < 1.45; x += 0.13) box(g, '#ddd8cd', x * m, h * 0.1, 3, h * 0.8); tag(g, 0.7 * m, h * 0.4, 0.8 * m, h * 0.2, '#b43a42', 4, 67);
  for (let k = 0; k < 4; k++) { const x = (1.75 + 1.17 * k) * m; box(g, '#a8a69e', x, h * 0.05, 1.08 * m, h * 0.88), tag(g, x + 8, h * 0.14, m * 0.85, h * 0.3, '#eeece4', 10, 71 + k, 5), tag(g, x + 8, h * 0.52, m * 0.85, h * 0.3, '#eeece4', 10, 81 + k, 5), tag(g, x + 8, h * 0.3, m * 0.85, h * 0.34, '#3b3a38', 3, 91 + k, 6), box(g, '#a8323a', x + m * 0.5, h * 0.46, 9, 7); }
};
const teal = (g, w, h) => {
  ground(g, w, h, '#2b2f31'), box(g, '#5d6a6c', w * 0.03, h * 0.03, w * 0.15, h * 0.42), box(g, '#4b585c', w * 0.21, h * 0.03, w * 0.15, h * 0.42), box(g, '#c2b48d', w * 0.4, h * 0.03, w * 0.58, h * 0.42);
  for (let x = w * 0.03; x < w * 0.37; x += 11) box(g, '#4a6079', x, h * 0.5, 5, h * 0.47); slats(g, w * 0.4, h * 0.5, w * 0.58, h * 0.47, '#4c7d78', '#34595a', 7);
  tag(g, w * 0.05, h * 0.55, w * 0.32, h * 0.3, '#c5d3dc', 4, 97), tag(g, w * 0.43, h * 0.6, w * 0.5, h * 0.28, '#27406b', 7, 101, 7), tag(g, w * 0.43, h * 0.62, w * 0.5, h * 0.24, '#9ad0c4', 3, 103);
};
const orange = {
  name: 'derigny orange', at: AT, seed: 14810, levels: 6, gf: 4.6, fh: 3.1, back: 0, first: 1, paint: YELLOW, slab: [0.55, WHITE],
  ring: [[-23.9, 0.3, 1], [-5, 3.1, 1], [-7.9, 18.5, 0], [-20.1, 16.8, 2], [-19.3, 9.8, 2], [-25.2, 9.1, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  flats: { rail: 'wall', iron: 0x75615f, cloth: 0x3c7f6c },
  storeys: { 0: [[17.7, 'flats'], [19.1, 'blind']], 1: [[15.65, 'flats']] },
  plain: [['N', 0, 6.4, -0.8, 4.6, 0, ORANGE], ['N', 6.4, null, -0.8, 4.6, 0, 0xcdb988], ['E', 0, 4.6, -0.8, 4.6, 0, 0x8d8474], ['E', 4.6, null, -0.8, 4.6, 0, 0xecbb9e]],
  panes: [['N', 10.8, 13.6, 0.4, 2.6, 0.05, SHOP, SMALL], ['N', 15.2, 16.7, 0, 2.6, 0.05, DOOR], ['E', 0.2, 2, 2.6, 4.4, 0.05, BIG, OFFICE, 2], ['E', 2.4, 4.3, 2.6, 4.4, 0.05, BIG, OFFICE, 2]],
  boxes: [
    ['N', 10.5, 13.9, 2.7, 2.95, 0, 0.7, 0xd9d2c2], ['N', 14.1, 17.8, 2.95, 3.25, 0, 0.9, 0xd9d2c2], ['N', 14.2, 15.15, -0.6, 2.95, 0, 0.08, 0x2f2d2d], ['N', 16.75, 17.7, -0.6, 2.95, 0, 0.08, 0x2f2d2d],
    ['E', 10.25, 10.55, 2.4, 4.5, 0, 0.12, 0xe8cbb0], ['N', 9.5, 10.25, 3.25, 3.75, 0.08, 0.34, 0xbdbab0],
    ['N', 0, 19.1, 20.1, 20.4, 0, 1, WHITE], ['E', 0, 15.65, 20.11, 20.39, 0, 1, WHITE],
  ],
  cloths: [['N', 9.5, 14, 7.4, 1.5, 1, 0x3c7f6c], ['N', 3, 9.8, 13.6, 1.5, 0.6, 0x2f6656], ['N', 2, 8.6, 19.8, 1.5, 0.5, 0x57917c]],
  boards: [['E', 0.02, 15.6, 0, 2.4, 0.06, 'sprayed'], ['N', 0.05, 6.4, 0, 2.4, 0.06, 'posters'], ['N', 6.5, 10.4, 0, 4.4, 0.06, 'teal'], ['N', 14.6, 17.2, 3.4, 4.2, 0.05, 'slots']],
  pictures: { sprayed: [700, 107, sprayed], posters: [520, 197, posters], teal: [270, 305, teal], slots: [150, 46, (g, w, h) => { ground(g, w, h, '#33312e'); for (let x = 5; x < w; x += 10) box(g, '#a49a83', x, 0, 3, h); }] },
  street: [['clear', 'N', 9, 1.2, 10, 'tree'], ['mulberry', 'N', 14.3, 1.4, 0.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_18': { 14313: grey, 6227: cream, 6228: pale, 6229: piano, 14810: orange } };
