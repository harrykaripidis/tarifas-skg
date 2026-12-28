// The mirror-glass Soto Center on Πατησίων. Measured on Mapillary 3474158416246111, 239888388675391, 167398489482405 and 999228974589559 (June 2023).
// The photographs show the house 3 m further to the right than the map does, and as wide: it stands here where the map has it, so that it meets its neighbours.
import { BIG, CLOTHES, OFFICE, SHOP, SMALL, ground, says } from './draw.js';

const AT = [-149, -2535];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Mirror glass: painted, since what makes the house known is the sky in it, and a pane of the game shows a room instead. */
const mirror = (cols, rows, seed, dark = 0) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w * 0.3, h), r = dice(seed);
  for (const [at, col] of [[0, '#4a8ed8'], [0.35, '#74b0ea'], [0.62, '#a5cdf0'], [0.8, '#7795a8'], [1, '#3a4b52']]) f.addColorStop(at, col);
  (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let k = 0; k < 16; k++) (g.fillStyle = `rgba(235,242,248,${0.06 + 0.1 * r()})`), g.beginPath(), g.ellipse(w * r(), h * (0.1 + 0.6 * r()), w * (0.15 + 0.3 * r()), h * (0.02 + 0.04 * r()), -0.3, 0, 7), g.fill();
  for (let k = 0; k < cols * rows * 0.5; k++) (g.fillStyle = r() > 0.5 ? 'rgba(20,40,70,.13)' : 'rgba(225,238,248,.12)'), g.fillRect((w / cols) * Math.floor(r() * cols), (h / rows) * Math.floor(r() * rows), w / cols, h / rows);
  if (dark) (g.fillStyle = `rgba(12,20,24,${dark})`), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#1b2429'); for (let k = 0; k <= rows; k++) g.fillRect(0, (h * k) / rows - 1.5, w, 3); for (let k = 0; k <= cols; k++) g.fillRect((w * k) / cols - 1.5, 0, 3, h);
};
function center(g, w, h) {
  ground(g, w, h, '#5b7f9f'); (g.fillStyle = '#26323a'), g.fillRect(0, h * 0.2, w, 2), g.fillRect(0, h * 0.8, w, 2);
  for (const [t, x, wide, col] of [['SOTO', 0.23, 0.4, '#f1efec'], ['CENTER', 0.72, 0.5, '#f1efec']]) says(g, t, w * x + 6, h * 0.58, w * wide, 'plain', h * 0.86, '#6d1518', 800), says(g, t, w * x, h * 0.5, w * wide, 'plain', h * 0.86, col, 800);
}
const boutique = (g, w, h) => {
  ground(g, w, h, '#15181a'); (g.strokeStyle = '#e4e4df'), (g.lineWidth = 3), g.strokeRect(6, 6, w - 12, h - 12);
  says(g, 'Boutique', w / 2, h * 0.36, w * 0.8, 'slab', h * 0.4, '#f2f1ec'), says(g, 'de la Parfumerie', w / 2, h * 0.7, w * 0.8, 'brush', h * 0.34, '#f2f1ec');
};
const perfume = (g, w, h) => {
  ground(g, w, h, '#2a2b28'); (g.fillStyle = '#a58a68'), g.fillRect(0, 0, w, h * 0.26); const r = dice(9);
  for (let row = 0; row < 4; row++) { (g.fillStyle = '#5d5140'), g.fillRect(w * 0.3, h * (0.42 + 0.14 * row), w * 0.66, 3); for (let x = w * 0.32; x < w * 0.94; x += 8) (g.fillStyle = ['#c9b083', '#8fa1a0', '#b8786a', '#e0d8c6'][Math.floor(r() * 4)]), g.fillRect(x, h * (0.42 + 0.14 * row) - 11, 5, 11); }
  (g.strokeStyle = '#cfd4d0'), (g.lineWidth = 5), g.beginPath(), g.ellipse(w * 0.16, h * 0.45, h * 0.12, h * 0.14, 0, 0, 7), g.stroke(), (g.lineWidth = 1.5), g.beginPath(), g.ellipse(w * 0.16, h * 0.45, h * 0.09, h * 0.11, 0, 0, 7), g.stroke();
  (g.fillStyle = '#1d2321'); for (const x of [0, 0.5, 0.985]) g.fillRect(w * x, 0, 5, h); g.fillRect(0, h - 10, w, 10);
};
/** The firms in the house. Most of the plates cannot be read, and carry strokes. */
function firms(g, w, h) {
  ground(g, w, h, '#241a1a'); const r = dice(23), top = h * 0.12;
  (g.fillStyle = '#c3c1bb'), g.fillRect(0, 0, w, top), says(g, 'SOTO', w / 2, top * 0.3, w * 0.8, 'plain', top * 0.5, '#4b4b4d', 800), says(g, 'CENTER', w / 2, top * 0.74, w * 0.8, 'plain', top * 0.42, '#b1262b', 800);
  const rows = [['#4a4b4d', '#d8d8d4'], ['#2d7f98', '#d5e6ea'], ['#b4b3b0', '#45464a'], ['#d2d1cd', '#a34a4a'], ['#8d8d92', '#3c3c44'], ['#34302e', '#6b6660'], ['#c9c0b8', '#3d2a35'], ['#c9c3b2', '#6a6455'], ['#c6d3bd', '#66755f'], ['#15181c', 0], ['#1f7a48', '#2f8f58'], ['#3b3f6b', '#c9cbdc']], b = (h - top) / rows.length;
  rows.forEach(([back, ink], k) => {
    const y = top + b * k + 2; (g.fillStyle = back), g.fillRect(3, y, w - 6, b - 4);
    if (!ink) return says(g, 'DARK LINES', w / 2, y + b * 0.46, w * 0.84, 'plain', b * 0.6, '#eceae4', 800);
    (g.fillStyle = ink); for (let x = w * 0.12; x < w * 0.82; ) { const a = 5 + 12 * r(); g.fillRect(x, y + b * 0.24, a, b * 0.2), g.fillRect(x + 3, y + b * 0.58, a * 0.8, b * 0.1), (x += a + 4); }
  });
}
const arcade = (g, w, h) => {
  ground(g, w, h, '#1b1d1d'); (g.fillStyle = '#a9b98f'), g.fillRect(w * 0.3, h * 0.16, w * 0.55, h * 0.72); const r = dice(5);
  for (let k = 0; k < 170; k++) (g.fillStyle = ['#3f6d2c', '#5f8f3a', '#86ab52', '#2c5024'][k % 4]), g.beginPath(), g.arc(w * (0.32 + 0.51 * r()), h * (0.18 + 0.48 * r()), 6, 0, 7), g.fill();
  (g.fillStyle = '#8b8578'), g.fillRect(0, h * 0.88, w, h * 0.12), (g.fillStyle = '#262a2a'); for (const x of [0.28, 0.56, 0.84]) g.fillRect(w * x, 0, 5, h * 0.9); g.fillRect(0, h * 0.13, w, 6);
};
const soto = (g, w, h) => { ground(g, w, h, '#1a1514'); says(g, 'ΕΜΠΟΡΙΚΟ ΚΕΝΤΡΟ', w / 2, h * 0.22, w * 0.9, 'plain', h * 0.24, '#d2412c'), says(g, 'SOTO', w / 2, h * 0.54, w * 0.6, 'plain', h * 0.32, '#efece6', 800), says(g, 'PATISION', w / 2, h * 0.83, w * 0.6, 'plain', h * 0.18, '#d2412c'); };
const verona = (g, w, h) => { ground(g, w, h, '#ecebe7'); (g.fillStyle = '#8b9294'), g.fillRect(0, 0, w, h * 0.5), says(g, 'VERONA', w * 0.55, h * 0.27, w * 0.8, 'plain', h * 0.5, '#1c9dbb', 800), says(g, 'SHOES | SLIPPERS | ACCESSORIES', w / 2, h * 0.72, w * 0.92, 'plain', h * 0.17, '#55585a'); };
const inside = (g, w, h) => { ground(g, w, h, '#8f9190'); says(g, 'VERONA', w / 2, h * 0.52, w * 0.6, 'plain', h * 0.55, '#36545f', 800); };
const tattoo = (g, w, h) => { ground(g, w, h, '#14170f'); says(g, 'TATTOO', w * 0.62, h * 0.42, w * 0.6, 'plain', h * 0.6, '#a6d32c', 800), (g.fillStyle = '#d9dccf'); for (let x = w * 0.34; x < w * 0.9; x += 17) g.fillRect(x, h * 0.78, 12, 5); };

const DARK = 0x2a3337, FRAME = 0x1f2629, RED = 0x6e2222, WHITE = 0xe6e5e0, TOP = 24.4;
/** Metres along the whole front, from its left end, to metres along the front of the right tower. */
const on = (u) => u - 13.85;
const glass = {
  name: 'patision-h13 soto', at: AT, seed: 21240, levels: 7, gf: 6.1, fh: 3.05, back: 0, first: 9, sun: false, paint: DARK, slab: [0.12, FRAME],
  ring: [[21.3, -1.7, 2], [22.4, 0.2, 2], [21.9, 3.1, 2], [20.9, 2.9, 2], [19.9, 7.6, 2], [22.3, 8.1, 2], [21.5, 11.9, 2], [19.3, 11.4, 2], [18.7, 14.9, 2], [8.5, 12.8, 0],
    [-2.6, 10.8, 1], [-2, 7.8, 1], [-0.854, 6.65, 1], [4.78, 7.06, 1], [5.64, 2.73, 1], [1.89, 1.58, 1], [0.21, -3.35, 1], [0.7, -5.8, 2]],
  frames: { R: { wall: 10 }, C: { wall: 11 }, Q: { wall: 12 }, B: { wall: 13 }, P: { wall: 14 }, G: { wall: 15 }, L: { wall: 16 },
    S: { wall: 10, from: [on(0), 0], to: [on(16.9), 0] }, F: { wall: 10, from: [on(8.3), -3.7], to: [on(10.9), -3.7] },
    X: { wall: 10, from: [on(12.5), 0], to: [on(12.5), -5] }, V: { wall: 10, from: [on(4.2), -5], to: [on(4.2), 0] }, W: { wall: 10, from: [on(10.55), -1], to: [on(10.55), 0.35] } },
  storeys: Object.fromEntries([10, 11, 12, 13, 14, 15, 16].map((k) => [k, [[[3.06, 1.62, 5.65, 4.41, 3.92, 5.21, 2.5][k - 10], 'blind']]])),
  plain: ['R', 'C', 'Q', 'B', 'P', 'G', 'L'].map((f) => [f, 0, null, -0.8, 6.1, 0, f === 'G' || f === 'L' ? 0x2c3834 : 0x35393a]),
  panes: [
    ...[1, 2, 3].flatMap((k) => [['B', 2.6, 4.3, 3.05 * k + 4.3, 3.05 * k + 5.9, 0.04, BIG, OFFICE, 2, k], ['Q', 0.5, 5.2, 3.05 * k + 4.3, 3.05 * k + 5.9, 0.04, BIG, OFFICE, 3, k]]),
    ['S', 13.4, 16.7, 0.35, 3.6, 0.05, SHOP, SMALL, 2], ['S', 10.75, 13, 0.1, 3.75, 0.39, SHOP, CLOTHES], ['W', 0.15, 1.2, 0.1, 3.75, 0.04, SHOP, CLOTHES],
  ],
  boxes: [
    ['S', 4.2, 12.5, 16.5, 24.1, -5, 0, FRAME],
    ...[4.4, 6, 7.6, 9.2, 10.8, 12.2].map((u) => ['S', u, u + 0.1, 16.3, 16.5, -4.9, -0.05, 0x4d5355]), ...[-0.3, -1.8, -3.3, -4.8].map((o) => ['S', 4.25, 12.45, 16.2, 16.31, o, o + 0.1, 0x4d5355]),
    ['F', -0.15, 0.3, -0.8, 16.5, -0.8, 0, RED], ['F', 2.3, 2.85, -0.8, 16.5, -0.8, 0, RED],
    ...[1, 2, 3].flatMap((k) => [['B', 2.3, 4.4, 3.05 * k + 3.05, 3.05 * k + 4.15, 0, 1.3, 0x3c4649]]),
    ['L', 0, 2.5, 5.75, 6.4, 0, 0.12, FRAME], ['G', 0, 5.2, 5.75, 6.4, 0, 0.12, FRAME],
    ['S', 10.55, 13.2, -0.8, 4.7, -1, 0.35, WHITE], ['S', 13.2, 16.9, 5.9, 6.4, 0, 0.15, FRAME],
  ],
  cloths: [['S', 10.5, 16.9, 5.95, 1.4, 1, 0xb9b8b4]],
  boards: [
    ['L', 0.02, 2.48, 6.4, TOP, 0.05, 'left'], ['R', 0.02, 3.03, 6.4, TOP, 0.05, 'right'], ['C', 0.02, 1.58, 6.4, TOP, 0.05, 'left'], ['G', 0.02, 5.15, 6.4, TOP, 0.05, 'slant'],
    ['S', 4.22, 12.48, 16.55, 24.08, 0.05, 'box'], ['X', 0.02, 4.98, 16.55, 24.08, 0.05, 'box'], ['V', 0.02, 4.98, 16.55, 24.08, 0.05, 'box'], ['S', 7.9, 12.4, 16.7, 17.65, 0.1, 'center', 0.15],
    ['L', 0.05, 2.45, 0, 4.2, 0.06, 'perfume', 0.35], ['G', 0.05, 5.1, 0, 4.2, 0.06, 'perfume', 0.35], ['L', 0.1, 2.3, 4.65, 5.5, 0.18, 'boutique', 0.2], ['G', 1.5, 4.7, 4.55, 5.5, 0.18, 'boutique', 0.2],
    ['F', 0.3, 2.3, 1.7, 8.9, -0.1, 'firms', 0.12], ['B', 2.2, 4.38, 0, 3.6, 0.06, 'arcade'], ['B', 2.3, 4.3, 3.8, 4.9, 0.1, 'soto', 0.4],
    ['S', 10.57, 13.18, 3.8, 4.95, 0.41, 'verona', 0.35], ['S', 13.4, 16.7, 3.7, 4.7, 0.06, 'inside', 0.1], ['F', 0.05, 2.55, 0.3, 1.5, 0.06, 'tattoo', 0.1],
  ],
  pictures: { left: [90, 640, mirror(1, 16, 3)], right: [110, 640, mirror(2, 16, 8)], slant: [190, 640, mirror(2, 16, 5, 0.35)], box: [480, 440, mirror(4, 7, 11)], center: [450, 85, center],
    perfume: [380, 316, perfume], boutique: [340, 102, boutique], firms: [220, 792, firms], arcade: [200, 330, arcade], soto: [230, 126, soto], verona: [300, 132, verona], inside: [260, 80, inside], tattoo: [260, 125, tattoo] },
  glows: [['G', 2.6, 1.2, 3, 2.6, 2, 1.2], ['S', 14.6, 1.4, 3.2, 2.8, 2, 1.2]],
  // The trees of the map stand before the left neighbour and the glass, where the photographs have none; the only one is at the right end.
  street: [['clear', 'S', -1.8, 3.7, 1.5, 'tree'], ['clear', 'S', 7.7, 3.7, 1.5, 'tree'], ['clear', 'S', 17.2, 3.6, 1.5, 'tree'], ['mulberry', 'S', 18, 3.4, 1], ['scooter', 'S', 6.2, 2.7, 0], ['scooter', 'S', 9.6, 2.6, 0], ['bollard', 'S', 5, 3.5], ['bollard', 'S', 7.4, 3.5]],
  rails: [['S', 8.6, 14, -0.1, 0.95, 3.5, 'bars', 0x2b2b2a]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_16': { 21240: glass } };
