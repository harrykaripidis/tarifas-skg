// Ελευθερίου Βενιζέλου (Θησέως) at Δαβάκη and Σιβιτανίδου in Kallithea: measured on ordinary photos, there are no panoramas, of August 2026 (Mapillary 1778623223300709, 1020475954140519, 1860360538678800), July 2026 (1505683570737992),
// October 2023 (369951665374272, 176881675419245) and, for what the trees hide on those, October 2018 (1008024959729444, 461131578319890, 837727206832183, 3727563694038202, 473613320515725). See src/world/portrait.js for what the numbers are.
import { BAKERY, BIG, CAFE, CLOTHES, OFFICE, PHARMACY, SMALL, ground, plate, says } from './draw.js';

const AT = [-2879, 2169];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647, many = (n, f) => Array.from({ length: n }, (_, k) => f(k));
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const glass = (g, x, y, w, h, a = '#7d8c93', b = '#2f383c') => { const f = g.createLinearGradient(x, y, x + w * 0.6, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const slats = (g, x, y, w, h, a, b) => { box(g, a, x, y, w, h); for (let q = y; q < y + h; q += 4) box(g, b, x, q, w, 1.3); };
/** Doors on a balcony, or windows: of the leaves some have the shutter down. */
const leaves = (n, frame, shutter, down) => (g, w, h) => { ground(g, w, h, frame); const b = w / n; for (let k = 0; k < n; k++) k < down ? slats(g, k * b + 2, 2, b - 4, h - 3, ...shutter) : glass(g, k * b + 2.5, 2.5, b - 5, h - 4, '#8d9ba0', '#2b3134'); };
const WOOD = ['#7a5238', '#5d3c28'], PALE = ['#d9d3c4', '#bdb6a6'], OXIDE = ['#70402f', '#583124'];
const roller = (g, w, h) => slats(g, 0, 0, w, h, '#8a8d8d', '#6c6f70');
/** Letters that nobody can read: strokes, never the same twice. */
const tag = (seed, back, ink, edge) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, back); g.lineJoin = 'round';
  // each letter another shape: a hook, a ladder, a loop, a fork
  const shapes = [[[0.1, 0.9], [0.15, 0.1], [0.8, 0.15], [0.75, 0.5], [0.2, 0.5]], [[0.8, 0.12], [0.2, 0.2], [0.8, 0.55], [0.15, 0.88], [0.7, 0.9]], [[0.15, 0.1], [0.2, 0.9], [0.5, 0.45], [0.8, 0.9], [0.85, 0.1]], [[0.5, 0.1], [0.1, 0.5], [0.5, 0.9], [0.9, 0.5], [0.55, 0.12]], [[0.1, 0.15], [0.9, 0.12], [0.5, 0.15], [0.45, 0.9], [0.75, 0.75]], [[0.15, 0.1], [0.2, 0.88], [0.85, 0.85]]];
  for (let k = 0, x = w * 0.04, s = Math.floor(6 * r()); x < w * 0.84; k++, s = (s + 1 + Math.floor(4 * r())) % 6) { const b = w * (0.11 + 0.07 * r()); g.beginPath(), shapes[s].forEach(([u, y], q) => g[q ? 'lineTo' : 'moveTo'](x + u * b + 5 * (r() - 0.5), h * (0.06 + 0.88 * y) + 6 * (r() - 0.5))), (g.strokeStyle = edge), (g.lineWidth = h * 0.24), g.stroke(), (g.strokeStyle = ink), (g.lineWidth = h * 0.14), g.stroke(); x += b * 1.16; }
};
const cooler = (f, u, y, o = 0) => [f, u, u + 0.85, y, y + 0.6, o + 0.05, o + 0.4, 0xdedcd4], slab = (f, u0, u1, y, out, col) => [f, u0, u1, y - 0.06, y + 0.14, 0, out, col];

// --- south-west: the old corner house with the bank under it ---
const OLD = 0xbdb6a8, G1 = 5.1, F1 = 3.75, Y1 = [G1, G1 + F1];
const piraeus = (g, w, h) => { ground(g, w, h, '#f2c12e'); g.fillStyle = '#23211e'; for (const k of [0, 1, 2]) { const x = w * 0.1 + k * h * 0.17; g.beginPath(), g.moveTo(x, h * 0.75), g.lineTo(x + h * 0.14, h * 0.25), g.lineTo(x + h * 0.25, h * 0.25), g.lineTo(x + h * 0.11, h * 0.75), g.fill(); } says(g, 'Piraeus', w * 0.6, h * 0.53, w * 0.56, 'soft', h * 0.62, '#23211e', 700); };
const old = {
  name: 'kallithea-piraeus', at: AT, seed: 54, style: 2, levels: 3, gf: G1, fh: F1, back: 0, first: 99, paint: OLD,
  ring: [[-31.2, 51.5, 1], [-26.2, 47.1, 1], [-14, 46.3, 0], [-14.7, 58.6, 2], [-21.2, 57.8, 2], [-24.1, 59.7, 0]],
  frames: { A: { wall: 0 }, B: { wall: 1 } }, storeys: { 0: [[6.66, 'blind']], 1: [[12.23, 'blind']] },
  plain: [['A', 0, null, -0.8, G1, 0, 0x8d8f8e], ['B', 0, null, -0.8, G1, 0, 0x8d8f8e]],
  panes: [['B', 0.8, 4, 0, 3, 0.04, BIG, OFFICE, 1]],
  boxes: [
    ['B', 0, 13.1, 4.6, 5, 0, 1.1, 0xa49d90], ['A', -0.9, 6.6, 4.6, 5, 0, 1.1, 0xa49d90], ['B', 0, 12.25, 3.45, 4.35, 0, 0.18, 0xc4c6c5], ['A', 0, 6.6, 3.45, 4.35, 0, 0.18, 0xc4c6c5],
    // the pilasters, and the hoods over the bays with the balconies
    ...[0.1, 4.7, 8.5, 11.7].map((u) => ['B', u, u + 0.45, G1, 12.5, 0, 0.16, 0xc9c3b6]), ...[0.05, 0.75, 4.55, 6.2].map((u) => ['A', u, u + 0.35, G1, 12.5, 0, 0.16, 0xc9c3b6]),
    ['A', 0.6, 5, 12.15, 12.35, 0, 1, 0xb0a99b], ['B', 4.6, 9.1, 12.15, 12.35, 0, 0.8, 0xb0a99b], ['A', 0, 6.6, 12.5, 13.1, -0.2, 0.05, OLD], ['B', 0, 12.25, 12.5, 13.1, -0.2, 0.05, OLD],
    ...Y1.flatMap((y) => [slab('A', 0.7, 4.95, y, 1, 0xb5aea0), slab('B', 4.8, 8.6, y, 0.9, 0xb5aea0), ...[0.35, 0.8].flatMap((h) => [['A', 0.7, 4.95, y + h, y + h + 0.26, 0.92, 1, 0xd8d3c8], ['B', 4.8, 8.6, y + h, y + h + 0.26, 0.82, 0.9, 0xd8d3c8]]), ...[0.7, 2.8, 4.85].map((u) => ['A', u, u + 0.1, y, y + 1, 0.9, 0.99, 0xc4beb1]), ['B', 0.9, 4.3, y + 0.75, y + 0.88, 0, 0.12, 0xc9c3b6], ['B', 9.2, 11.6, y + 0.75, y + 0.88, 0, 0.12, 0xc9c3b6]]),
    ['A', 0.3, 5.9, 0, 0.12, 0, 0.1, 0x6d6f6f],
  ],
  boards: [
    ...Y1.flatMap((y, k) => [['A', 1.2, 2.55, y + 0.15, y + 2.85, 0.05, 'blinds'], ['A', 2.6, 2.95, y + 1.7, y + 2.5, 0.05, 'holes'], ['A', 3, 4.4, y + 0.15, y + 2.85, 0.05, 'blinds'], ['A', 5.05, 6.05, y + 0.9, y + 2.75, 0.05, k ? 'pane' : 'blinds'], ['B', 5.3, 8.1, y + 0.15, y + 2.85, 0.05, 'doors'], ['B', 1.1, 4.1, y + 0.9, y + 2.85, 0.05, 'blinds'], ['B', 9.3, 11.5, y + 0.9, y + 2.85, 0.05, k ? 'pane' : 'blinds']]),
    ['B', 8, 11, 3.48, 4.32, 0.2, 'piraeus', 0.6], ['A', 3.2, 5.6, 3.48, 4.32, 0.2, 'piraeus', 0.6], ['B', 4.6, 7.2, 0, 3.2, 0.05, 'roller'], ['B', 8.6, 11.7, 0, 3.2, 0.05, 'roller'], ['A', 3, 6, 0, 3.2, 0.05, 'roller'], ['A', 1.4, 2.5, 0.2, 2.8, 0.06, 'cash', 0.4],
  ],
  pictures: { blinds: [90, 100, leaves(2, '#a89f90', WOOD, 2)], doors: [130, 124, leaves(3, '#a89f90', WOOD, 2)], pane: [90, 80, leaves(2, '#b9b2a5', WOOD, 0)], holes: [20, 46, (g, w, h) => { ground(g, w, h, '#c6c0b3'); for (let k = 0; k < 6; k++) box(g, '#2e2b28', w * (k % 2 ? 0.58 : 0.16), h * (0.08 + 0.32 * (k >> 1)), w * 0.26, h * 0.2); }], piraeus: [250, 72, piraeus], roller: [80, 90, roller], cash: [70, 150, (g, w, h) => { ground(g, w, h, '#f2c12e'), box(g, '#2c2e31', w * 0.14, h * 0.2, w * 0.72, h * 0.5), glass(g, w * 0.24, h * 0.26, w * 0.52, h * 0.18, '#9fc4d8', '#41627a'); }] },
  glows: [['B', 9.5, 1.4, 3, 2.4, 2, 1], ['A', 4, 1.4, 2.6, 2.4, 2, 1]],
};

// --- the low white bank ---
const alpha = {
  name: 'kallithea-alpha', at: AT, seed: 55, style: 2, levels: 3, gf: 3.9, fh: 3.4, back: 0, first: 99, paint: 0xe6e8ea,
  ring: [[-37.7, 57, 1], [-31.2, 51.5, 0], [-16.9, 68.2, 2], [-23.4, 73.7, 0]], frames: { A: { wall: 0 } }, storeys: { 0: [[8.51, 'blind']] },
  plain: [['A', 0, null, -0.8, 3.9, 0, 0xc9ccd0]], panes: [['A', 1, 4.8, 0, 2.7, 0.04, BIG, OFFICE, 2]],
  boxes: [
    ['A', 0, 5.9, 6.75, 7.75, 0, 0.35, 0xdfe2e6], ['A', 0, 0.45, 0, 10.7, 0, 0.3, 0xeceef0], ['A', 5.6, 6, 0, 10.7, 0, 0.3, 0xeceef0], ['A', 2.1, 2.5, 2.9, 6.75, 0, 0.25, 0xeceef0], ['A', 0, 8.5, 2.8, 3.1, 0, 0.15, 0xd6d9dc], ['A', 0, 8.5, 10.5, 10.75, -0.2, 0.32, 0xf2f3f4],
    ['A', 4.1, 4.16, 8, 11.4, 0.5, 0.56, 0x777a7d], ['A', 0.1, 8.4, 3.15, 3.2, 0, 0.2, 0x9aa1a8],
  ],
  boards: [['A', 0.15, 5.6, 6.8, 7.7, 0.38, 'name', 0.5], ['A', 0.5, 2.05, 3.25, 6.7, 0.05, 'grid'], ['A', 2.55, 5.5, 3.25, 6.7, 0.05, 'grid'], ...[0.8, 2.5, 4.2].map((u) => ['A', u, u + 1.1, 8.1, 9.9, 0.05, 'hole']), ['A', 6.5, 7.7, 8.1, 9.7, 0.05, 'hole'], ['A', 6.3, 8.3, 4, 6.2, 0.1, 'round', 0.5], ['A', 3.3, 4.1, 8.4, 10.8, 0.6, 'flag'], ['A', 6.3, 7.6, 0, 2.4, 0.05, 'grid']],
  pictures: {
    name: [440, 72, (g, w, h) => { ground(g, w, h, '#dfe3e8'), (g.fillStyle = '#1f3f7a'), g.beginPath(), g.arc(h * 0.62, h * 0.5, h * 0.36, 0, 7), g.fill(), says(g, 'α', h * 0.62, h * 0.47, h * 0.5, 'soft', h * 0.62, '#dfe3e8', 700), says(g, 'ALPHA BANK', w * 0.58, h * 0.53, w * 0.72, 'round', h * 0.66, '#1f3f7a', 600); }],
    grid: [120, 150, (g, w, h) => { ground(g, w, h, '#29508a'); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) glass(g, w * (0.03 + i * 0.325), h * (0.02 + j * 0.245), w * 0.29, h * 0.22, '#7f93a6', '#25313d'); }],
    hole: [50, 74, (g, w, h) => { ground(g, w, h, '#b9bdc2'), glass(g, 4, 4, w - 6, h - 6, '#7f8a92', '#3a4147'); }], round: [130, 143, (g, w, h) => { ground(g, w, h, '#24497f'), (g.fillStyle = '#eef1f5'), g.beginPath(), g.arc(w / 2, h * 0.45, w * 0.32, 0, 7), g.fill(), says(g, 'α', w / 2, h * 0.43, w * 0.5, 'soft', h * 0.5, '#24497f', 700); }],
    flag: [44, 130, (g, w, h) => { ground(g, w, h, '#22335c'), box(g, '#cfd6e2', w * 0.7, 0, w * 0.3, h), box(g, '#1b294b', w * 0.3, 0, w * 0.12, h); }],
  },
  glows: [['A', 3, 1.4, 2.8, 1.8, 2, 2.4]],
};

// --- the flats with the bare brown side and the green glass on top ---
const G3 = 4.4, F3 = 3.05, Y3 = many(4, (k) => G3 + k * F3);
const flats = {
  name: 'kallithea-flats', at: AT, seed: 56, style: 2, levels: 5, gf: G3, fh: F3, back: 0, first: 99, paint: 0xd6d0c5,
  ring: [[-45.1, 63.3, 1], [-37.7, 57, 0], [-23.4, 73.7, 2], [-30.9, 80, 0]], frames: { A: { wall: 0 }, S: { wall: 1 } }, storeys: { 0: [[9.72, 'blind']] },
  plain: [['A', 0, null, -0.8, G3, 0, 0x9d9a94]], panes: [['A', 4, 8.8, 0, 3, 0.04, BIG, OFFICE, 2], ['A', 0.6, 2.4, 0, 2.9, 0.04, BIG, SMALL, 1]],
  boxes: [
    // the bare side wall, higher than the front, which stands back from the fifth storey on
    ['S', 0, 21.9, 10.6, 16.7, 0.02, 0.08, 0x8a7460], ['S', 0, 18.6, 16.6, 21.4, -0.15, 0.08, 0x8a7460], ['A', 0.1, 9.7, 16.6, 19.5, -13, -3.2, 0xcfc8bb], ['A', 0, 9.7, 19.5, 19.7, -13.5, -1.9, 0xd8d2c6], ['A', 0, 9.7, 21.2, 21.45, -13.5, -1.6, 0xc9ccc9], ['A', 0.12, 9.6, 19.6, 21.25, -13, -2.25, 0x8fb3a6],
    ...Y3.map((y) => slab('A', 0.1, 9.65, y, 1.25, 0xdad5ca)), slab('A', 0, 9.7, 16.6, 1.3, 0xdad5ca), ['A', 0, 9.7, 3.4, 4.2, 0, 0.3, 0x35406b], ['A', 2.7, 3.6, -0.8, 3.4, 0, 0.12, 0xc3beb4],
    ...[[0.4, 1], [6.8, 1], [7.7, 1], [3, 2]].map(([u, k]) => cooler('A', u, Y3[k] + 2, 0)),
  ],
  rails: [...Y3.map((y, k) => ['A', 0.1, 9.65, y + 0.14, 0.95, 1.2, 'bars', k ? 0x4c4a47 : 0xe8e4da]), ['A', 0, 9.7, 16.74, 0.95, 1.25, 'bars', 0xd9a48c]],
  cloths: [...[2, 3].flatMap((k) => [['A', 1.4, 5.3, Y3[k] + 2.85, 1.7, 1.75, 0xdccfb8], ['A', 5.5, 9.5, Y3[k] + 2.85, 1.6, 1.5, 0xdccfb8]])],
  hedges: [],
  boards: [...Y3.flatMap((y, k) => [['A', 1.2, 3.2, y + 0.15, y + 2.55, 0.05, k % 2 ? 'half' : 'open'], ['A', 5.9, 8.4, y + 0.15, y + 2.55, 0.05, k % 2 ? 'open' : 'half']]), ['A', 0.2, 9.5, 19.75, 21.15, -2.2, 'green', 0.1], ['A', 1, 8.8, 16.8, 19.2, -3.15, 'open'], ['S', 1.2, 9, 19.5, 21.2, 0.12, 'letters'], ['A', 5.2, 6.9, 3.5, 4.1, 0.33, 'bank', 0.5]],
  pictures: {
    open: [100, 90, leaves(3, '#dcd7cb', PALE, 1)], half: [100, 90, leaves(3, '#dcd7cb', PALE, 2)], bank: plate(120, 42, '#c23a34', [['Eurobank', 0.52, 'soft', 24, '#fff']]),
    green: [380, 80, (g, w, h) => { ground(g, w, h, '#5a7a70'); const r = dice(5); for (let k = 0; k < 10; k++) glass(g, (k * w) / 10 + 2, 3, w / 10 - 4, h - 6, r() < 0.3 ? '#9cd0bb' : '#74b49c', '#3d7565'); }], letters: [330, 72, tag(71, '#8a7460', '#d8d2c6', '#4f453d')],
  },
  glows: [['A', 6, 1.4, 3, 2, 1.8, 1.4]],
};

// --- the school of languages behind glass ---
const school = (g, w, h) => {
  const r = dice(31), n = 13, m = 9; ground(g, w, h, '#3d6f7d');
  for (let j = 0; j < m; j++) for (let k = 0; k < n; k++) { const film = k > 0 && k < 10, t = r(); glass(g, (k * w) / n + 1.5, (j * h) / m + 1.5, w / n - 3, h / m - 3, film ? (t < 0.25 ? '#c9dfe4' : '#dfe9eb') : t < 0.4 ? '#8ccbd6' : '#6fb0bf', film ? '#b6ced5' : '#2f6573'); }
  says(g, 'ΦΡΟΝΤΙΣΤΗΡΙΑ', w * 0.42, h * 0.06, w * 0.46, 'soft', h * 0.045, '#4a7486'); g.lineWidth = h * 0.02;
  g.strokeStyle = '#c4433e', g.beginPath(), g.ellipse(w * 0.36, h * 0.53, w * 0.17, h * 0.13, -0.25, 0.5, 4.4), g.stroke(), (g.strokeStyle = '#2f5a94'), g.beginPath(), g.ellipse(w * 0.36, h * 0.53, w * 0.19, h * 0.155, -0.25, 3.4, 5.6), g.stroke();
  says(g, 'ΓΡΑΨΑ', w * 0.385, h * 0.54, w * 0.25, 'plain', h * 0.13, '#2f5a94', 800);
  // the flags of the languages that are taught
  [['#2b3f86', '#f0f0f0', '#c23a34'], ['#2b3f86', '#f0f0f0', '#c23a34'], ['#262626', '#c23a34', '#e6b93a'], ['#3a8a52', '#f0f0f0', '#c23a34'], ['#c23a34', '#e6b93a', '#c23a34']].forEach((c, k) => c.forEach((col, q) => { const x = w * (0.13 + k * 0.105), y = h * 0.75; if (k === 2 || k === 4) box(g, col, x, y + q * h * 0.022, w * 0.055, h * 0.022); else box(g, col, x + q * w * 0.0183, y, w * 0.0183, h * 0.066); }));
  for (const u of [0.79, 0.9]) box(g, '#1d3150', w * u, h * 0.72, w * 0.075, h * 0.14), says(g, 'Α', w * (u + 0.037), h * 0.79, w * 0.05, 'plain', h * 0.09, '#dfe9eb', 800);
};
const glassy = {
  name: 'kallithea-school', at: AT, seed: 64, style: 2, levels: 5, gf: 4.6, fh: 3.1, back: 0, first: 99, paint: 0xc9cdcc,
  ring: [[-60.2, 76.1, 1], [-45.1, 63.3, 0], [-30.9, 80, 2], [-36.6, 84.9, 2], [-34.8, 86.9, 2], [-38.2, 89.8, 2], [-39.6, 88.2, 2], [-45.6, 93.3, 0]], frames: { A: { wall: 0 } }, storeys: { 0: [[19.8, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.6, 0, 0x6f7a7d]], panes: [['A', 0.8, 9, 0, 3.4, 0.04, BIG, OFFICE, 3], ['A', 10.4, 19, 0, 3.4, 0.04, BIG, CLOTHES, 3]],
  boxes: [['A', 0, 19.7, 4.2, 4.6, 0, 0.5, 0xaeb6b8], ['A', 0, 19.7, 17.6, 17.75, 0.2, 0.32, 0x9fb9bf], ...[0, 9.4, 19.2].map((u) => ['A', u, u + 0.5, -0.8, 4.2, 0, 0.2, 0xd6d8d6]), ['A', 9.9, 10.4, 4.6, 17.6, 0.32, 0.36, 0x7fa3ab]],
  boards: [['A', 0.05, 19.7, 4.65, 17.6, 0.3, 'school', 0.12], ['A', 1, 18.8, 3.5, 4.15, 0.06, 'band', 0.3]], pictures: { school: [560, 370, school], band: plate(200, 10, '#27435f', []) },
  glows: [['A', 5, 1.5, 3.4, 1.7, 2, 2.2], ['A', 15, 1.5, 3.4, 2, 2, 1.8]],
};

// --- south: glass under a cream band, a rust-red shed over the roof ---
const G5 = 4.8, F5 = 3.3;
const shed = {
  name: 'kallithea-shed', at: AT, seed: 53, style: 2, levels: 5, gf: G5, fh: F5, back: 0, first: 99, paint: 0xddd5c3,
  ring: [[-14, 46.3, 1], [5.1, 46.2, 0], [3.1, 61, 0], [6.3, 64.3, 2], [-7.5, 76.5, 2], [-15.4, 68.6, 0]], frames: { A: { wall: 0 } }, storeys: { 0: [[19.1, 'blind']] },
  plain: [['A', 0, null, -0.8, G5, 0, 0x4d4b49]], panes: [['A', 0.8, 6, 0, 3.2, 0.04, BIG, PHARMACY, 2], ['A', 7, 12, 0, 3.2, 0.04, BIG, CLOTHES, 2], ['A', 13, 18.4, 0, 3.2, 0.04, BIG, SMALL, 2]],
  boxes: [
    ['A', 0, 19.05, 15.6, 18, 0, 0.35, 0xddd5c3], ['A', 0, 1.1, G5, 15.6, 0, 0.35, 0xddd5c3], ['A', 18, 19.05, G5, 15.6, 0, 0.35, 0xddd5c3], ['A', 0, 19.05, 4.3, 4.8, 0, 0.9, 0xcfc7b6], ...[0, 6.2, 12.2, 18.5].map((u) => ['A', u, u + 0.55, -0.8, 4.3, 0, 0.2, 0xcfc7b6]),
    ['A', 0.6, 17.6, 20.75, 21.1, -6, 0.6, 0x6b3631], ...[1, 5, 9, 13, 17].map((u) => ['A', u, u + 0.14, 18, 20.75, -0.4, -0.26, 0x5c302b]),
  ],
  rails: [['A', 0, 19, 18, 0.95, 0.1, 'bars', 0x9fb3b8]],
  boards: [['A', 1.15, 9.5, 8.3, 15.55, 0.05, 'blue', 0.05], ['A', 9.55, 17.95, 8.3, 15.55, 0.05, 'blue', 0.05], ['A', 1.15, 17.95, G5 + 0.05, 8.25, 0.05, 'low', 0.05], ['A', 5.2, 11, 6.2, 8, 0.12, 'school', 0.5], ['A', 9.5, 17.5, 16.3, 17.5, 0.38, 'plateA'], ['A', 1.8, 5.8, 16.3, 17.6, 0.38, 'plateB'], ['A', 0.8, 18.3, 3.3, 4.25, 0.06, 'signs', 0.3]],
  pictures: {
    blue: [230, 200, (g, w, h) => { ground(g, w, h, '#3c5661'); const r = dice(17); for (let j = 0; j < 5; j++) for (let k = 0; k < 6; k++) glass(g, (k * w) / 6 + 1.5, (j * h) / 5 + 1.5, w / 6 - 3, h / 5 - 3, r() < 0.3 ? '#8fadb6' : '#5c7f8c', '#2a424b'); }],
    low: [260, 50, (g, w, h) => { ground(g, w, h, '#3c4a50'); for (let k = 0; k < 12; k++) glass(g, (k * w) / 12 + 1.5, 2, w / 12 - 3, h - 4, '#6d8f9c', '#25353c'); }], school: plate(420, 130, '#4d9b57', [['ΓΝΩΣΗ', 0.5, 'plain', 92, '#1e3a64']]),
    // too small and too far to be read on any photo
    plateA: [260, 40, (g, w, h) => { ground(g, w, h, '#cfd2cf'); const r = dice(9); for (let x = 8; x < w - 14; x += 9) if (r() > 0.2) box(g, '#8b9497', x, h * 0.38, 6, h * 0.24); }], plateB: [130, 42, (g, w, h) => { ground(g, w, h, '#6b7f86'); const r = dice(3); for (const y of [0.2, 0.55]) for (let x = 8; x < w - 12; x += 9) if (r() > 0.15) box(g, '#a9b8bc', x, h * y, 6, h * 0.24); }],
    signs: [360, 20, (g, w, h) => { ground(g, w, h, '#23211f'), box(g, '#3c6e4a', w * 0.03, 0, w * 0.28, h), box(g, '#a8323a', w * 0.68, 0, w * 0.29, h); }],
  },
  glows: [['A', 3.4, 1.5, 3, 1.4, 2.2, 1.6], ['A', 9.5, 1.5, 3, 2.1, 1.9, 1.5], ['A', 16, 1.5, 3, 2.2, 1.8, 1.4]],
};

// --- the white one beside it, and the cream one with the round corner ---
const G6 = 4.6, F6 = 3.05, Y6 = many(5, (k) => G6 + k * F6);
const narrow = {
  name: 'kallithea-narrow', at: AT, seed: 52, style: 2, levels: 6, gf: G6, fh: F6, back: 0, first: 99, paint: 0xe4dccb,
  ring: [[5.1, 46.2, 1], [13.6, 46.5, 0], [13.2, 67.1, 2], [8.1, 67, 2], [8.6, 64.8, 2], [6.3, 64.3, 0], [3.1, 61, 0]], frames: { A: { wall: 0 } }, storeys: { 0: [[8.5, 'blind']] },
  plain: [['A', 0, null, -0.8, G6, 0, 0x3a3634]], panes: [['A', 0.5, 4, 0, 3, 0.04, BIG, CLOTHES, 2], ['A', 4.6, 8, 0, 3, 0.04, BIG, CAFE, 2]],
  boxes: [...Y6.map((y) => slab('A', 0.2, 8.3, y, 1.1, 0xe4dccb)), slab('A', 0, 8.4, G6 + 5 * F6, 1.2, 0xe4dccb), ['A', 0.6, 5.4, 19.85, 22, -8, -2, 0xece6d9], cooler('A', 3.8, Y6[2] + 1.9), cooler('A', 3.8, Y6[4] + 1.9)],
  rails: [...Y6.map((y) => ['A', 0.2, 8.3, y + 0.14, 0.95, 1.05, 'bars', 0xe9e5dc]), ['A', 0, 8.4, 19.99, 0.95, 1.1, 'bars', 0xf0eee8]],
  boards: [...Y6.flatMap((y, k) => [['A', 1, 3.4, y + 0.15, y + 2.5, 0.05, k % 2 ? 'shut' : 'open'], ['A', 5, 7.4, y + 0.15, y + 2.5, 0.05, k % 3 ? 'open' : 'shut']]), ['A', 0.4, 4.2, 3.1, 4.5, 0.12, 'script', 0.4], ['A', 4.5, 8.1, 3.1, 4.5, 0.12, 'crimson', 0.4]],
  pictures: {
    shut: [90, 90, leaves(3, '#e6e0d2', OXIDE, 3)], open: [90, 90, leaves(3, '#e6e0d2', OXIDE, 1)],
    // a name in thin script, of which only the first letters can be made out
    script: [250, 92, (g, w, h) => { ground(g, w, h, '#1f1d24'), box(g, '#b52a4a', 0, h * 0.8, w, h * 0.2), (g.strokeStyle = '#f0ecea'), (g.lineWidth = 2.6), g.beginPath(), g.moveTo(w * 0.16, h * 0.62), g.bezierCurveTo(w * 0.3, h * 0.1, w * 0.24, h * 0.02, w * 0.2, h * 0.55); for (let k = 0; k < 6; k++) { const x = w * (0.24 + k * 0.09); g.bezierCurveTo(x + w * 0.03, h * 0.25, x + w * 0.05, h * 0.3, x + w * 0.09, h * 0.58); } g.stroke(); }],
    crimson: [120, 46, (g, w, h) => { ground(g, w, h, '#b5274a'), (g.strokeStyle = '#f0e4e6'), (g.lineWidth = 3), g.beginPath(), g.arc(w / 2, h / 2, h * 0.3, 0, 7), g.stroke(); }],
  },
  glows: [['A', 2.3, 1.4, 2.8, 2.1, 1.9, 1.7], ['A', 6.3, 1.4, 2.8, 2.4, 1.9, 1.3]],
};
const CREAM = 0xe5dabd, CURVE = [['b', 3.32], ['c', 2.92]];
const rounded = {
  name: 'kallithea-round', at: AT, seed: 51, style: 2, levels: 6, gf: G6, fh: F6, back: 0, first: 99, paint: CREAM,
  ring: [[13.6, 46.5, 1], [24.5, 47.1, 1], [27.7, 47.8, 1], [30, 49.6, 1], [37.2, 57.9, 0], [27.6, 66.1, 0], [24.3, 62.3, 2], [20.5, 59.2, 2], [19, 61.7, 2], [13.3, 61.7, 0]],
  frames: { a: { wall: 0 }, b: { wall: 1 }, c: { wall: 2 }, d: { wall: 3 } }, storeys: { 0: [[10.92, 'blind']], 1: [[3.28, 'blind']], 2: [[2.92, 'blind']], 3: [[10.99, 'blind']] },
  plain: [['a', 0, null, -0.8, G6, 0, 0x6e675c], ['b', 0, null, -0.8, G6, 0, 0x6e675c], ['c', 0, null, -0.8, G6, 0, 0x6e675c], ['d', 0, null, -0.8, G6, 0, 0x6e675c]],
  panes: [['d', 0.4, 3.3, 0, 3, 0.04, BIG, CLOTHES, 2], ['d', 3.8, 7, 0, 3, 0.04, BIG, SMALL, 2], ['d', 8.6, 10.8, 0, 3, 0.04, BIG, OFFICE, 1], ['c', 0.2, 2.7, 0, 3, 0.04, BIG, OFFICE, 1], ['a', 0.6, 5, 0, 3, 0.04, BIG, CAFE, 2], ['a', 5.8, 10.4, 0, 3, 0.04, BIG, CLOTHES, 2]],
  boxes: [
    ['a', 0, 10.9, 4.35, 4.7, 0, 1.3, 0xd6ccb4], ['d', 0, 11, 4.35, 4.7, 0, 1.3, 0xd6ccb4], ...CURVE.map(([f, w]) => [f, -0.35, w + 0.35, 4.35, 4.7, 0, 1.3, 0xd6ccb4]),
    ...Y6.slice(1).flatMap((y) => [...CURVE.map(([f, w]) => [f, -0.24, w + 0.24, y - 0.06, y + 0.14, 0, 0.95, 0xd9cfb7]), slab('a', 1, 4.6, y, 0.9, 0xd9cfb7), slab('d', 1.2, 4.8, y, 0.9, 0xd9cfb7)]),
    ['a', 0, 10.9, 19.85, 20.1, 0, 0.3, 0x6e6253], ['d', 0, 11, 19.85, 20.1, 0, 0.3, 0x6e6253], ...CURVE.map(([f, w]) => [f, -0.08, w + 0.08, 19.85, 20.1, 0, 0.3, 0x6e6253]), cooler('a', 5.4, Y6[4] + 1.7), cooler('c', 1.9, Y6[2] + 2, 0), cooler('d', 9.6, Y6[3] + 1.7),
  ],
  rails: [...Y6.slice(1).flatMap((y) => [...CURVE.map(([f, w]) => [f, -0.24, w + 0.24, y + 0.14, 0.9, 0.92, 'bars', 0x8d897f]), ['a', 1, 4.6, y + 0.14, 0.9, 0.86, 'bars', 0x8d897f], ['d', 1.2, 4.8, y + 0.14, 0.9, 0.86, 'bars', 0x8d897f]]), ['a', 0, 10.9, 4.7, 0.9, 1.25, 'bars', 0x8d897f], ['d', 0, 11, 4.7, 0.9, 1.25, 'bars', 0x8d897f], ...CURVE.map(([f, w]) => [f, -0.33, w + 0.33, 4.7, 0.9, 1.25, 'bars', 0x8d897f]), ['a', 0, 10.9, 20.1, 0.8, 0.2, 'bars', 0xc9d6da], ['d', 0, 11, 20.1, 0.8, 0.2, 'bars', 0xc9d6da]],
  boards: [
    ...Y6.flatMap((y, k) => [['a', 1.6, 4, y + 0.15, y + 2.5, 0.05, k % 2 ? 'shut' : 'open'], ['a', 6.6, 7.9, y + 1, y + 2.4, 0.05, k % 2 ? 'small' : 'smallShut'], ['a', 9, 10.3, y + 1, y + 2.4, 0.05, 'smallShut'], ['b', 0.9, 2.4, y + 0.15, y + 2.5, 0.05, k % 2 ? 'shut' : 'open'], ['c', 0.7, 2.2, y + 0.15, y + 2.5, 0.05, k % 2 ? 'open' : 'shut'], ['d', 1.8, 4.2, y + 0.15, y + 2.5, 0.05, k % 2 ? 'open' : 'shut'], ['d', 6.2, 7.5, y + 1, y + 2.4, 0.05, 'smallShut'], ['d', 8.6, 9.9, y + 1, y + 2.4, 0.05, k % 2 ? 'small' : 'smallShut']]),
    ['d', 0.3, 3.4, 3.1, 4.3, 0.06, 'red', 0.4], ['d', 3.7, 7.1, 3.1, 4.3, 0.06, 'optics', 0.4], ['d', 7.3, 8.4, 0, 3, 0.05, 'entrance'], ['d', 8.6, 10.9, 3.1, 4.3, 0.06, 'dark', 0.3], ['b', 0.4, 2.9, 0, 3, 0.05, 'roller'], ['b', 0.2, 3.1, 3.1, 4.3, 0.06, 'dark', 0.3], ['c', 0.1, 2.8, 3.1, 4.3, 0.06, 'dark', 0.3], ['a', 0.5, 10.5, 3.1, 4.3, 0.06, 'dark', 0.3],
  ],
  pictures: {
    shut: [90, 88, leaves(2, '#e3d9c3', OXIDE, 2)], open: [90, 88, leaves(2, '#e3d9c3', OXIDE, 1)], small: [54, 58, leaves(2, '#e3d9c3', OXIDE, 0)], smallShut: [54, 58, leaves(1, '#e3d9c3', OXIDE, 1)], roller: [80, 80, roller], dark: plate(60, 24, '#24221f', []), red: plate(60, 24, '#a82b2f', []),
    optics: plate(330, 116, '#2f2b28', [['ΟΠΤΙΚΑ  PARIS', 0.34, 'plain', 38, '#ece6da'], ['ΦΑΚΟΙ ΕΠΑΦΗΣ', 0.72, 'thin', 28, '#cfc6b6']]), entrance: [60, 160, (g, w, h) => { ground(g, w, h, '#2c2521'), glass(g, w * 0.08, h * 0.08, w * 0.4, h * 0.9, '#6e6257', '#1b1815'), glass(g, w * 0.54, h * 0.08, w * 0.4, h * 0.9, '#6e6257', '#1b1815'); }],
  },
  glows: [['d', 2, 1.4, 2.8, 2.3, 1.7, 1.3], ['d', 5.4, 1.4, 2.8, 2, 2, 1.8], ['a', 3, 1.4, 3, 2.3, 1.9, 1.3], ['a', 8, 1.4, 3, 2, 1.9, 1.6]],
};

// --- north-east: the big block with the green awnings ---
const SAND = 0xdccfa6, WALLS = 0xcfc8b4, G8 = 5.9, F8 = 3.05, Y8 = many(5, (k) => G8 + k * F8), GREEN = 0x2f7a5c, TAN = 0xb89468;
const block = {
  name: 'kallithea-block', at: AT, seed: 23652, style: 2, levels: 6, gf: G8, fh: F8, back: 0, first: 99, paint: WALLS,
  ring: [[-6.4, -63.9, 2], [-2.7, -63.8, 2], [-2.3, -69.9, 2], [15.3, -68.9, 2], [15.5, -63.7, 2], [19.6, -67.8, 0], [33.2, -52.3, 1], [21.2, -42.2, 1], [-7.5, -43, 0]],
  frames: { E: { wall: 6 }, S: { wall: 7 } }, storeys: { 6: [[15.69, 'blind']], 7: [[28.71, 'blind']] },
  plain: [['S', 0, null, -0.8, G8, 0, 0x8d8371], ['E', 0, null, -0.8, G8, 0, 0x8d8371]],
  panes: [['S', 0.8, 8, 0, 3.1, 0.04, BIG, CAFE, 3], ['S', 9, 16, 0, 3.1, 0.04, BIG, CAFE, 3], ['S', 17, 23, 0, 3.1, 0.04, BIG, SMALL, 2], ['S', 24, 28.2, 0, 3.1, 0.04, BIG, BAKERY, 2], ['E', 0.6, 5, 0, 3.1, 0.04, BIG, BAKERY, 2], ['E', 6, 15, 0, 3.1, 0.04, BIG, CLOTHES, 4]],
  boxes: [
    // up to the fourth storey the ends come out as far as the balconies do
    ['S', 24.1, 28.65, G8 - 0.3, Y8[3], 0, 1.3, SAND], ['S', 0, 1, G8 - 0.3, Y8[3], 0, 1.3, SAND], ['S', 0, 28.65, 4.9, 5.6, 0, 0.9, 0xc9bf9d], ['E', 0, 15.6, 4.9, 5.6, 0, 0.9, 0xc9bf9d],
    ...Y8.map((y, k) => slab('S', k < 3 ? 1 : 0, k < 3 ? 24.1 : 29.9, y, 1.35, 0xdedacd)), ...Y8.map((y, k) => slab('E', k < 3 ? 1.6 : -1.3, 15.6, y, 1.3, 0xdedacd)), ['S', -0.2, 29.6, 21.1, 21.35, 0, 1, 0xe6e2d6], ['E', -0.9, 15.7, 21.1, 21.35, 0, 1, 0xe6e2d6],
    // what parts one flat from the next on the top storeys, and the posts of their awnings
    ...[3, 4].flatMap((k) => [9.4, 14.2, 19].map((u) => ['S', u, u + 0.08, Y8[k], Y8[k] + 2.4, 0.1, 1.2, 0xa9bdb2])), ...[3, 4].flatMap((k) => many(9, (q) => ['S', 1.4 + q * 3.2, 1.46 + q * 3.2, Y8[k], Y8[k] + 2.3, 1.2, 1.26, 0xe4e2da])),
    ...[[6.4, 1], [7.4, 1], [12, 4], [21, 3], [5, 0]].map(([u, k]) => cooler('S', u, Y8[k] + 1.9)),
  ],
  rails: [...Y8.map((y, k) => ['S', k < 3 ? 1 : 0, k < 3 ? 24.1 : 29.9, y + 0.14, 0.95, 1.3, 'bars', 0xe9e7df]), ...Y8.map((y, k) => ['E', k < 3 ? 1.6 : -1.3, 15.6, y + 0.14, 0.95, 1.25, 'bars', 0xe9e7df]), ['S', 0, 28.6, 21.35, 0.9, 0.3, 'bars', 0xb9bdba], ['E', 0, 15.6, 21.35, 0.9, 0.3, 'bars', 0xb9bdba]],
  cloths: [
    ['S', 0.4, 9.3, Y8[4] + 2.85, 1.7, 0.7, GREEN], ['S', 14.4, 18.9, Y8[4] + 2.85, 1.6, 0.7, TAN], ['S', 19.2, 28.2, Y8[4] + 2.85, 1.6, 0.7, 0x3c6f66],
    ['S', 0.4, 9.3, Y8[3] + 2.85, 1.7, 0.75, GREEN], ['S', 9.6, 14, Y8[3] + 2.85, 1.7, 0.75, GREEN], ['S', 14.4, 18.9, Y8[3] + 2.85, 1.7, 0.8, TAN], ['S', 19.2, 28.2, Y8[3] + 2.85, 1.7, 0.8, 0x4c9468],
    ['S', 15, 24, Y8[2] + 2.8, 0.25, 1.9, GREEN, 1.36], ['S', 15, 24, Y8[1] + 2.8, 0.25, 1.9, GREEN, 1.36], ...[1, 2, 3, 4].flatMap((k) => [['E', 2 + (k % 2), 8, Y8[k] + 2.8, 1.8, 1.1, GREEN], ['E', 9, 14 + (k % 2), Y8[k] + 2.8, 1.8, 1.1, k === 2 ? TAN : GREEN]]),
    ...many(6, (k) => ['S', 0.8 + k * 3.8, 4.3 + k * 3.8, 4.3, 2.6, 1.2, k % 2 ? 0x7a5a44 : 0xd8cfbf, 0.3]), ['S', 23.8, 29.6, 4.6, 1.8, 0.6, 0xb3262b, 0.95], ['E', -1, 5.4, 4.6, 1.8, 0.6, 0xb3262b, 0.95],
  ],
  boards: [
    ...Y8.flatMap((y, k) => many(6, (q) => ['S', 2 + q * 3.7, 3.9 + q * 3.7, y + 0.15, y + 2.45, 0.05, (q + k) % 3 ? 'dark' : 'shut'])), ...[3, 4].map((k) => ['S', 25, 27, Y8[k] + 0.15, Y8[k] + 2.45, 0.05, 'shut']), ...Y8.flatMap((y, k) => many(4, (q) => ['E', 2.4 + q * 3.4, 4.3 + q * 3.4, y + 0.15, y + 2.45, 0.05, (q + k) % 3 ? 'dark' : 'shut'])),
    ['S', 25, 27.1, Y8[2] + 0.9, Y8[2] + 2.3, 1.35, 'wood'], ['S', 25, 27.1, Y8[1] + 0.9, Y8[1] + 2.3, 1.35, 'pane'], ['S', 25, 27.1, Y8[0] + 0.9, Y8[0] + 2.3, 1.35, 'pane'],
    ['S', 11, 13.6, Y8[3] + 0.2, Y8[3] + 1.05, 1.36, 'psychologist'], ['S', 3.4, 6.8, Y8[2] + 0.2, Y8[2] + 1.05, 1.36, 'dentist'], ['S', 10, 12.6, Y8[1] + 0.2, Y8[1] + 1.05, 1.36, 'orange'],
  ],
  pictures: { dark: [84, 100, leaves(2, '#d6d0bf', WOOD, 0)], shut: [84, 100, leaves(2, '#d6d0bf', PALE, 1)], wood: [100, 66, leaves(1, '#d9cda8', ['#a8623c', '#8a4d2e'], 1)], pane: [100, 66, leaves(3, '#d9cda8', PALE, 1)], psychologist: plate(250, 82, '#e6ecee', [['ΨΥΧΟΛΟΓΟΣ', 0.5, 'plain', 40, '#2c6474']]), dentist: plate(300, 75, '#b9bcb8', [['ΟΔΟΝΤΙΑΤΡΕΙΟ', 0.52, 'plain', 36, '#5b6164']]), orange: [140, 46, (g, w, h) => { ground(g, w, h, '#d3912c'); const r = dice(6); for (const y of [0.2, 0.45, 0.7]) for (let x = 8; x < w - 10; x += 8) if (r() > 0.2) box(g, '#9c5f1c', x, h * y, 5, h * 0.12); }] },
  glows: [['S', 5, 1.5, 4, 2.6, 2, 1.2], ['S', 13, 1.5, 4, 2.6, 2, 1.2], ['S', 26, 1.5, 4, 2.7, 1.9, 1.1], ['E', 10, 1.5, 4, 2.1, 1.9, 1.5]],
};
const G9 = 5, F9 = 3.15, Y9 = many(3, (k) => G9 + k * F9);
const ribbons = {
  name: 'kallithea-ribbons', at: AT, seed: 23653, style: 2, levels: 4, gf: G9, fh: F9, back: 0, first: 99, paint: SAND,
  ring: [[-20.2, -57.4, 2], [-15.5, -56.6, 2], [-15.2, -58.1, 2], [-11.8, -57.9, 2], [-10.9, -61.3, 2], [-6.5, -61.1, 0], [-7.5, -43, 1], [-30.7, -43.5, 1], [-33.3, -46.1, 0]],
  frames: { S: { wall: 6 }, W: { wall: 7 } }, storeys: { 6: [[23.21, 'blind']], 7: [[3.68, 'blind']] },
  plain: [['S', 0, null, -0.8, G9, 0, 0x857b69], ['W', 0, null, -0.8, G9, 0, 0x857b69]], panes: [['S', 0.8, 7.4, 0, 3.1, 0.04, BIG, SMALL, 3], ['S', 8.4, 15, 0, 3.1, 0.04, BIG, CAFE, 3], ['S', 16, 22.4, 0, 3.1, 0.04, BIG, CAFE, 3]],
  boxes: [['S', 0, 23.2, 4.3, 4.6, 0, 1.2, 0xcfc4a4], ['W', 0, 3.6, 4.3, 4.6, 0, 1.2, 0xcfc4a4], ...Y9.map((y) => ['S', 0.6, 14.8, y + 0.82, y + 0.95, 0, 0.12, 0xeae2ca]), ...Y9.map((y) => slab('S', 16, 22.6, y, 1.1, 0xddd3b8)), ['S', 0, 23.2, 14.4, 14.65, 0, 0.25, 0xe6dcc0], cooler('S', 15, Y9[1] + 0.3), cooler('S', 7.4, Y9[2] + 0.2)],
  rails: Y9.map((y) => ['S', 16, 22.6, y + 0.14, 0.95, 1.05, 'bars', 0xdedace]), cloths: [...Y9.slice(1).flatMap((y) => [['S', 16.2, 19.2, y + 2.8, 1.4, 1.3, 0xcfc7b4], ['S', 19.4, 22.4, y + 2.8, 1.4, 1.3, 0xcfc7b4]]), ['S', 8.4, 22.4, 4.2, 2.4, 1, 0xd8cfbf, 0.3]],
  boards: [...Y9.flatMap((y, k) => [['S', 0.8, 4.8, y + 0.95, y + 2.5, 0.05, k % 2 ? 'stripA' : 'stripB'], ['S', 5.6, 9.6, y + 0.95, y + 2.5, 0.05, k % 2 ? 'stripB' : 'stripA'], ['S', 10.4, 14.4, y + 0.95, y + 2.5, 0.05, 'stripA'], ['S', 17, 21.6, y + 0.15, y + 2.45, 0.05, 'stripB'], ['W', 0.8, 2.8, y + 0.95, y + 2.5, 0.05, 'stripA']]), ['S', 0.8, 7.4, 3.2, 4.2, 0.06, 'sign', 0.3]],
  pictures: { stripA: [130, 56, leaves(4, '#ded4b8', PALE, 1)], stripB: [130, 56, leaves(4, '#ded4b8', PALE, 2)], sign: plate(60, 10, '#a13a32', []) }, glows: [['S', 11, 1.5, 4, 2.5, 2, 1.2], ['S', 19, 1.5, 4, 2.5, 2, 1.2]],
};

// --- west: the cream corner house, the grey box of the sports shop, and the flats after it ---
const YEL = 0xe6dbbd, G10 = 4, F10 = 3.15, Y10 = many(4, (k) => G10 + k * F10);
const chamfer = {
  name: 'kallithea-chamfer', at: AT, seed: 19888, style: 2, levels: 5, gf: G10, fh: F10, back: 0, first: 99, paint: YEL,
  // the corner between the two fronts is cut off, a window in the cut as well
  ring: [[-65.4, 12.4, 2], [-63.6, 4.5, 0], [-48.4, 5.2, 1], [-49.13, 18.4, 1], [-50.1, 20.42, 1], [-54.9, 24.8, 0]], frames: { E: { wall: 2 }, C: { wall: 3 }, S: { wall: 4 }, N: { wall: 1 } }, storeys: { 2: [[13.22, 'blind']], 3: [[2.24, 'blind']], 4: [[6.5, 'blind']] },
  plain: [['E', 0, null, -0.8, G10, 0, 0x2e2b29], ['C', 0, null, -0.8, G10, 0, 0xbdb39a], ['S', 0, null, -0.8, G10, 0, 0xbdb39a]], panes: [['E', 0.5, 6.4, 0, 3, 0.04, BIG, CAFE, 3], ['E', 7.2, 12.8, 0, 3, 0.04, BIG, CLOTHES, 2]],
  boxes: [
    ['S', 0, 6.5, 3.7, 4, 0, 0.7, 0xb9ae92], ['C', -0.2, 2.4, 3.7, 4, 0, 0.7, 0xb9ae92], ['E', -0.2, 13.2, 3.7, 4, 0, 0.7, 0xb9ae92], ['E', 0, 13.2, 16.55, 17.5, -0.2, 0.05, YEL], ['C', 0, 2.24, 16.55, 17.5, -0.2, 0.05, YEL], ['S', 0, 6.5, 16.55, 17.5, -0.2, 0.05, YEL],
    ...Y10.map((y) => slab('E', 1.6, 8.4, y, 1.1, 0xd9cfb2)), ['E', 1.6, 8.4, 16.4, 16.6, 0, 1, 0xd9cfb2], ['E', 5.2, 13, 16.6, 20.9, -9, -0.3, 0xcbb99c], ['E', 1.6, 5.2, 16.6, 19.4, -9, -1.2, 0x9aa7aa], ['E', 1.2, 5.3, 19.4, 19.6, -9, -0.9, 0xd8d2c4],
    ...Y10.flatMap((y) => [['S', 3.4, 5.3, y + 0.85, y + 0.97, 0, 0.12, 0xf0e8d0], ['C', 0.4, 1.8, y + 0.85, y + 0.97, 0, 0.12, 0xf0e8d0]]), cooler('S', 5.5, Y10[1] + 1), cooler('E', 1.8, Y10[2] + 2), cooler('E', 1.8, Y10[3] + 2),
  ],
  rails: Y10.map((y) => ['E', 1.6, 8.4, y + 0.14, 0.95, 1.05, 'bars', 0x9fb1b6]), cloths: [['E', 0.4, 6.4, 3.65, 2.6, 1.5, 0xe2d9c6, 0.3], ['E', 6.8, 12.8, 3.65, 2.6, 1.5, 0xe2d9c6, 0.3], ['E', 2, 8, Y10[1] + 2.8, 1.1, 0.6, 0xc9623a]],
  boards: [...Y10.flatMap((y, k) => [['S', 3.5, 5.2, y + 0.97, y + 2.4, 0.05, k % 2 ? 'pane' : 'shut'], ['C', 0.5, 1.7, y + 0.97, y + 2.4, 0.05, k % 2 ? 'pane' : 'shut'], ['E', 2.4, 4.6, y + 0.15, y + 2.45, 0.05, 'door'], ['E', 5.6, 7.6, y + 0.15, y + 2.45, 0.05, 'door']]), ['S', 2.6, 4.8, 0, 2.7, 0.05, 'entrance', 0.1], ['S', 4, 6.4, Y10[0] - 0.02, Y10[0] + 0.8, 0.14, 'plates'], ['E', 5.4, 12.8, 18.7, 20.7, -0.25, 'letters']],
  pictures: {
    pane: [70, 60, leaves(2, '#ece4cc', WOOD, 0)], shut: [70, 60, leaves(2, '#ece4cc', WOOD, 1)], door: [80, 90, leaves(2, '#ded4ba', PALE, 0)], entrance: [130, 150, (g, w, h) => { ground(g, w, h, '#d8cfb4'); for (const x of [0.05, 0.37, 0.69]) glass(g, w * x, h * 0.2, w * 0.27, h * 0.78, '#8f9a97', '#2c302e'), glass(g, w * x, h * 0.03, w * 0.27, h * 0.14, '#9fa9a6', '#4a504d'); }],
    // the plates of the offices upstairs: that they are there, not whose they are
    plates: [150, 52, (g, w, h) => { ground(g, w, h, '#e8ecef'); const r = dice(23); for (const y of [0.1, 0.4, 0.7]) { box(g, '#3f689a', w * 0.03, h * y, w * 0.94, h * 0.2); for (let x = 10; x < w - 14; x += 9) if (r() > 0.2) box(g, '#dfe7ef', x, h * (y + 0.05), 6, h * 0.1); } }], letters: [330, 90, tag(1213, '#cbb99c', '#e2ded6', '#3d3a38')],
  },
  glows: [['E', 3.4, 1.4, 3.4, 2.5, 2, 1.2], ['E', 10, 1.4, 3.4, 2, 1.9, 1.6]],
};
const STEEL = 0x85888b;
const sport = {
  name: 'kallithea-zakcret', at: AT, seed: 19887, style: 2, levels: 4, gf: 4.7, fh: 3, back: 0, first: 99, paint: STEEL,
  ring: [[-63.6, 4.5, 2], [-69.2, 3.9, 2], [-70.3, 14.6, 2], [-73.1, 14.9, 2], [-73.1, 9.6, 2], [-78.8, 9.5, 2], [-78.5, -5.9, 2], [-72.5, -5.9, 2], [-68.1, -8.2, 0], [-47.6, -7.9, 1], [-48.4, 5.2, 0]], frames: { E: { wall: 9 } }, storeys: { 9: [[13.12, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.7, 0, 0x1f2022]], panes: [['E', 0.8, 6, 0, 3, 0.04, BIG, CLOTHES, 2], ['E', 7, 12.4, 0, 3, 0.04, BIG, CLOTHES, 2]],
  boxes: [['E', 0, 13.1, 4.7, 13.7, 0, 0.3, STEEL], ['E', 0, 13.1, 3.4, 4.7, 0, 0.6, 0x1b1c1e], ['E', 6.2, 6.8, -0.8, 3.4, 0, 0.2, 0x3c3e41]],
  boards: [['E', 0.9, 11.8, 10.7, 12.4, 0.33, 'name', 0.7], ['E', 4.2, 6.2, 7.2, 9.2, 0.33, 'mark', 0.4], ['E', 4.6, 8.4, 3.7, 4.4, 0.63, 'small', 0.7]],
  pictures: {
    name: [640, 100, (g, w, h) => { ground(g, w, h, '#232527'), (g.strokeStyle = '#f2f2f0'), (g.lineWidth = h * 0.12), g.beginPath(), g.arc(w * 0.16, h * 0.52, h * 0.25, 0.4, 5.6), g.stroke(), says(g, 'ZAKCRET', w * 0.56, h * 0.54, w * 0.64, 'fat', h * 0.72, '#f2f2f0'); }],
    mark: [120, 120, (g, w, h) => { ground(g, w, h, '#85888b'), (g.strokeStyle = '#eeeeec'), (g.lineWidth = w * 0.1), g.beginPath(), g.arc(w / 2, h / 2, w * 0.36, 0.5, 5.7), g.stroke(), (g.lineWidth = w * 0.08), g.beginPath(), g.arc(w * 0.52, h / 2, w * 0.16, 3.4, 8.6), g.stroke(); }], small: plate(280, 52, '#1b1c1e', [['ZAKCRET', 0.53, 'fat', 38, '#f2f2f0']]),
  },
  glows: [['E', 3.4, 1.5, 3.6, 2, 2, 2], ['E', 9.8, 1.5, 3.6, 2, 2, 2], ['E', 6, 11.4, 2, 1.4, 1.4, 1.4]],
};
const G12 = 4.6, F12 = 3.5, Y12 = many(3, (k) => G12 + k * F12);
const terrace = {
  name: 'kallithea-terrace', at: AT, seed: 19883, style: 2, levels: 4, gf: G12, fh: F12, back: 0, first: 99, paint: 0xddd3bf,
  ring: [[-68.1, -8.2, 2], [-67.9, -25.2, 0], [-47.4, -24.9, 1], [-47.6, -7.9, 0]], frames: { E: { wall: 2 } }, storeys: { 2: [[17, 'blind']] },
  plain: [['E', 0, null, -0.8, G12, 0, 0x2c2a29]], panes: [['E', 0.8, 5.4, 0, 3, 0.04, BIG, CAFE, 2], ['E', 6.4, 11, 0, 3, 0.04, BIG, BAKERY, 2], ['E', 12, 16.4, 0, 3, 0.04, BIG, SMALL, 2]],
  boxes: [...Y12.map((y) => slab('E', 0.4, 16.6, y, 1.3, 0xe2d9c6)), ['E', -0.1, 17.1, 15.1, 15.55, -0.2, 1.5, 0xe4dbc8], ['E', 0.4, 16.6, 15.5, 18.4, -12, -2.6, 0xe6dfd0], ['E', 0, 17, 18.4, 18.65, -12.4, -1.9, 0xe4dbc8], ['E', 0.3, 5.2, 3.3, 3.45, 0, 1.4, 0xe9e7e2], cooler('E', 8, Y12[1] + 2), cooler('E', 14, Y12[2] + 2)],
  rails: [...Y12.map((y) => ['E', 0.4, 16.6, y + 0.14, 0.95, 1.25, 'bars', 0xe4dfd2]), ['E', 0, 17, 15.55, 0.95, 1.4, 'bars', 0xe4dfd2]], cloths: [['E', 1, 8, 18.3, 2.6, 1.3, 0xc3cdb4, -1.9], ['E', 9.4, 16, 18.3, 2.6, 1.3, 0xc3cdb4, -1.9], ['E', 1.4, 7, Y12[1] + 3.2, 1.6, 1.2, 0xcfc4ab]],
  boards: [...Y12.flatMap((y, k) => many(4, (q) => ['E', 1.4 + q * 4, 3.6 + q * 4, y + 0.15, y + 2.6, 0.05, (q + k) % 3 ? 'open' : 'shut'])), ['E', 0.6, 5.6, 3.5, 4.4, 0.06, 'dark', 0.4], ['E', 6.2, 11.2, 3.2, 4.4, 0.06, 'dark', 0.4], ['E', 11.8, 16.6, 3.2, 4.4, 0.06, 'red', 0.4]],
  pictures: { open: [84, 96, leaves(3, '#dcd2bd', PALE, 1)], shut: [84, 96, leaves(3, '#dcd2bd', PALE, 3)], dark: plate(60, 14, '#242321', []), red: plate(60, 14, '#8f2f2b', []) }, glows: [['E', 3, 1.5, 3.4, 2.5, 2, 1.2], ['E', 8.7, 1.5, 3.4, 2.7, 2.1, 1.2], ['E', 14, 1.5, 3.4, 2, 1.8, 1.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '6_35': { 54: old, 55: alpha, 56: flats, 53: shed, 52: narrow, 51: rounded, 23652: block, 23653: ribbons, 19888: chamfer, 19887: sport, 19883: terrace }, '6_36': { 64: glassy } };
