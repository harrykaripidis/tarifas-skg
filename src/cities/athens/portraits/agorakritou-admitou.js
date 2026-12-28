// Αγορακρίτου with Αδμήτου in Άγιος Παντελεήμονας. Measured on Mapillary 118985314281583, 804625487346137, 8814664845226051, 2314496458706865 and 401561375309173 (August 2022), 360825849443574, 7526839284053898 and 2780419262253411 (April 2022),
// 155281706960550, 156517570148744, 404756554872755 and 642873297003769 (February 2022). The white works across the street belong to another corner.
import { BIG, CAFE, DOOR, OFFICE, SHOP, WINDOW, ground, says } from './draw.js';

const AT = [-1024, -2361];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawl = (g, r, x, y, w, h, col, thick = 3) => { (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round'), g.beginPath(), g.moveTo(x, y + h * r()); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - 0.5)) / 9, y + h * (r() * 1.6 - 0.3), x + (w * k) / 9, y + h * r()); g.stroke(); };

/** The foot of the old house: plaster worn down to the brown, iron doors, and writing over all of it. doors: [from, to, height, 'iron' | 'bars' | 'arch'] in metres */
const foot = (seed, wide, doors, more) => (g, w, h) => {
  const m = w / wide, Y = (y) => h - y * m, r = dice(seed); ground(g, w, h, '#93806b');
  for (let k = 0; k < 46; k++) (g.fillStyle = ['rgba(122,88,60,.35)', 'rgba(176,160,138,.35)', 'rgba(70,62,54,.25)'][k % 3]), g.beginPath(), g.ellipse(w * r(), h * r(), 14 + 46 * r(), 8 + 26 * r(), r() * 3, 0, 7), g.fill();
  (g.fillStyle = 'rgba(96,62,40,.55)'), g.fillRect(0, Y(0.55), w, h);
  if (more) more(g, m, Y, r);
  for (let k = 0; k < 9; k++) scrawl(g, r, w * (0.02 + 0.105 * k), Y(1.1 + 1.1 * r()), m * 0.8, m * 0.4, ['#4d5f73', '#48664e', '#3b3a3c', '#66727c'][k % 4], 2 + 2 * r());
  for (const [a, z, top, kind] of doors) {
    const x = a * m, b = (z - a) * m; (g.fillStyle = kind === 'bars' ? '#5d2f2a' : '#5b6062'), g.fillRect(x - 5, Y(top) - 5, b + 10, h), (g.fillStyle = kind === 'bars' ? '#24211f' : '#87908f'), g.fillRect(x, Y(top), b, h);
    if (kind === 'bars') { g.fillStyle = '#c9c7c0'; for (let k = 0; k < 9; k++) g.fillRect(x + (b * (k + 0.3)) / 9, Y(top), 4, h); for (const y of [0.5, 1.2, 1.9]) g.fillRect(x, Y(y), b, 4); continue; }
    if (kind === 'arch') (g.fillStyle = '#1f2223'), g.beginPath(), g.arc(x + b / 2, Y(top - 0.95), b * 0.34, Math.PI, 0), g.fill();
    else (g.fillStyle = '#2d3132'), g.fillRect(x + b * 0.35, Y(top - 0.35), b * 0.3, m * 0.22);
    (g.fillStyle = 'rgba(40,44,46,.6)'), g.fillRect(x + b / 2, Y(top - 0.6), 2, h), scrawl(g, r, x + b * 0.1, Y(1.2), b * 0.8, m * 0.35, '#26292b', 4);
  }
};
const mural = (g, m, Y, r) => { (g.fillStyle = '#3f7a55'), g.fillRect(3.35 * m, Y(2.45), 1.6 * m, 2 * m); scrawl(g, r, 3.5 * m, Y(1.9), 1.3 * m, 0.9 * m, '#d9dcd6', 15); };
function cows(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#4d6f9a'), f.addColorStop(0.3, '#8c9fae'), f.addColorStop(0.34, '#3c6238'), f.addColorStop(1, '#21401f'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (const [x, s, d] of [[0.3, 1, 1], [0.7, 0.9, -1]]) { const X = w * x, b = h * s; (g.fillStyle = '#6d3f24'), g.beginPath(), g.ellipse(X, h * 0.52, b * 0.42, b * 0.17, 0, 0, 7), g.fill(), g.beginPath(), g.ellipse(X + d * b * 0.48, h * 0.45, b * 0.13, b * 0.1, 0.5 * d, 0, 7), g.fill(), (g.fillStyle = '#e0d6c8'), g.fillRect(X + d * b * 0.52 - 4, h * 0.4, 9, b * 0.13); (g.fillStyle = '#5a321c'); for (const l of [-0.33, -0.22, 0.2, 0.31]) g.fillRect(X + l * b, h * 0.58, b * 0.07, b * 0.28); }
}
function tags(g, w, h) { ground(g, w, h, '#c4c4c1'); const r = dice(31); (g.fillStyle = 'rgba(90,88,82,.25)'), g.fillRect(0, h * 0.85, w, h); (g.strokeStyle = '#8e908e'), (g.lineWidth = 3), g.strokeRect(w * 0.24, h * 0.12, w * 0.31, h * 0.8); scrawl(g, r, w * 0.02, h * 0.15, w * 0.18, h * 0.2, '#2e8a52', 5), scrawl(g, r, w * 0.27, h * 0.25, w * 0.24, h * 0.16, '#3d7d58', 4), scrawl(g, r, w * 0.27, h * 0.5, w * 0.24, h * 0.12, '#3d7d58', 4), scrawl(g, r, w * 0.64, h * 0.2, w * 0.3, h * 0.5, '#2f9456', 7); }
function paints(g, w, h) { ground(g, w, h, '#d29a22'); const r = dice(9); (g.fillStyle = 'rgba(225,205,160,.6)'); for (let k = 0; k < 22; k++) g.fillRect(w * r(), h * r(), 2 + 3 * r(), h * 0.2 * r()); (g.fillStyle = 'rgba(120,70,30,.6)'); for (const y of [0.05, 0.42, 0.52]) for (let k = 0; k < 6; k++) g.fillRect(w * (0.12 + 0.13 * k), h * y, w * 0.08, h * 0.05); }

const sash = (g, w, h) => { ground(g, w, h, '#1d1f20'); (g.fillStyle = '#5c3b2e'), g.fillRect(0, 0, w, 7), g.fillRect(0, h * 0.27, w, 6); g.fillStyle = '#b9b6ac'; for (const x of [0, 0.44, 0.52, 0.93]) g.fillRect(w * x, h * 0.31, 6, h); for (const y of [0.31, 0.62, 0.95]) g.fillRect(0, h * y, w, 6); };
const louvre = (g, w, h) => { ground(g, w, h, '#54443a'); g.fillStyle = '#33291f'; for (let y = 8; y < h - 6; y += 7) g.fillRect(7, y, w / 2 - 11, 3), g.fillRect(w / 2 + 4, y, w / 2 - 11, 3); g.fillRect(w / 2 - 2, 0, 4, h), g.fillRect(0, h * 0.5, w, 5); };
const PLASTER = 0xb7a28c, TRIM = 0xa8947f, SLATE = 0x2f4a40;
const lower = [[2.2, 3.3], [5.35, 6.5], [7.9, 9], [10, 11.1], [13, 13.95]], north = [[1.95, 2.95], [4.55, 5.7], [7.35, 8.45]];
/** A tall old window: shutters of wood round a dark opening, and its sill. */
const old = (f, a, z, y0, y1) => [[f, a - 0.14, z + 0.14, y1, y1 + 0.18, 0, 0.12, TRIM], [f, a - 0.14, z + 0.14, y0 - 0.14, y0, 0, 0.16, TRIM], [f, a - 0.12, a, y0, y1, 0, 0.09, 0x6b4636], [f, z, z + 0.12, y0, y1, 0, 0.09, 0x6b4636]];
const canopy = (f, a, z, n) => [[f, a, z, 3, 3.08, 0, 1.45, SLATE], ...Array.from({ length: n }, (_, k) => a + 0.2 + ((z - a - 0.4) * k) / (n - 1)).map((u) => [f, u - 0.04, u + 0.04, 2.86, 3, 0, 1.4, 0x4e3a34])];
const ruin = {
  name: 'agorakritou-admitou ruin', at: AT, seed: 26814, levels: 3, gf: 3.5, fh: 4.25, back: 0, first: 9, sun: false, paint: PLASTER, slab: [0.2, TRIM], worn: 0.75,
  ring: [[14.1, 32.5, 0], [3.8, 31.4, 1], [5, 16.6, 1], [15.8, 17.6, 0]],
  frames: { W: { wall: 1 }, N: { wall: 2 } },
  storeys: { 1: [[14.85, 'blind', { worn: 0.75 }]], 2: [[10.85, 'blind', { worn: 0.75 }]] },
  plain: [['W', 0, null, -0.8, 3.5, 0, 0x93806b], ['N', 0, null, -0.8, 3.5, 0, 0xc4c4c1, 0.4]],
  panes: [['N', 4.45, 5.95, 0, 2.7, 0.04, DOOR]],
  boxes: [
    ...lower.flatMap(([a, z]) => [...old('W', a, z, 4, 5.95), ...old('W', a, z, 8.2, 10.6)]), ...north.flatMap(([a, z], k) => [...old('N', a, z, k === 1 ? 4.4 : 4, 5.95), ...old('N', a, z, 8.2, 10.6)]),
    ...canopy('W', 0, 14.4, 12), ...canopy('N', 0, 10.85, 9),
    ['W', 5.05, 7.45, 7.7, 7.88, 0, 0.95, TRIM], ['N', 3.75, 6.5, 7.7, 7.88, 0, 0.95, TRIM],
    ['W', 0, 14.8, 7.2, 7.4, 0, 0.14, TRIM], ['N', 0, 10.85, 7.21, 7.39, 0, 0.14, TRIM],
    ['W', -0.5, 14.8, 11.6, 11.95, 0, 0.55, TRIM], ['N', 0, 11.3, 11.61, 11.94, 0, 0.54, TRIM], ['W', -0.2, 14.8, 11.15, 11.6, 0, 0.18, TRIM], ['N', 0, 11, 11.16, 11.59, 0, 0.17, TRIM],
    ...[0.1, 4.05, 7.1, 9.3, 12, 14.2].map((u) => ['W', u, u + 0.45, 3.5, 11.15, 0, 0.08, 0xb09b85]), ...[0.1, 3.2, 6.6, 10.25].map((u) => ['N', u, u + 0.45, 3.5, 11.15, 0, 0.08, 0xb09b85]),
    ['W', 12.3, 13.9, 3.12, 3.5, 0, 0.35, 0x8e8984], ['N', 4.2, 6.1, 3.12, 3.8, 0, 0.35, 0x9d9890],
    ...[[0.1, 4.2], [6.3, 10.7]].flatMap(([a, z]) => [['N', a, z, 2.62, 2.74, 0, 0.16, 0xd0d0cc], ['N', a, z, 2.14, 2.24, 0, 0.16, 0xd0d0cc]]),
    ...Array.from({ length: 9 }, (_, k) => ['N', 4.5 + 0.17 * k, 4.54 + 0.17 * k, 0, 2.7, 0.06, 0.1, 0xdadad6]), ['N', 4.45, 5.95, 0.9, 0.95, 0.06, 0.11, 0xdadad6], ['N', 4.45, 5.95, 1.9, 1.95, 0.06, 0.11, 0xdadad6],
  ],
  rails: [['W', 5.1, 7.4, 7.88, 0.95, 0.9, 'ornate', 0x2e2b29], ['N', 3.8, 6.45, 7.88, 0.95, 0.9, 'ornate', 0x2e2b29]],
  boards: [...lower.map(([a, z]) => ['W', a, z, 4, 5.95, 0.05, 'agorakritou sash']), ...lower.map(([a, z]) => ['W', a, z, 8.2, 10.6, 0.05, 'agorakritou louvre']), ...north.map(([a, z], k) => ['N', a, z, k === 1 ? 4.4 : 4, 5.95, 0.05, 'agorakritou sash']), ...north.map(([a, z]) => ['N', a, z, 8.2, 10.6, 0.05, 'agorakritou louvre']),
    ['W', 0.02, 7.4, 0, 2.85, 0.05, 'agorakritou foot a'], ['W', 7.4, 14.75, 0, 2.85, 0.05, 'agorakritou foot b'], ['W', 4.52, 5.18, 3.75, 6, 0.12, 'agorakritou paints'],
    ['N', 0.15, 3.2, 0.7, 2.1, 0.06, 'agorakritou cows'], ['N', 6.3, 10.75, 0, 2.1, 0.05, 'agorakritou tags']],
  pictures: {
    'agorakritou sash': [90, 160, sash], 'agorakritou louvre': [90, 190, louvre],
    'agorakritou foot a': [700, 270, foot(5, 7.38, [[1.95, 3, 2.3, 'iron'], [5, 6, 2.15, 'iron']])],
    'agorakritou foot b': [700, 271, foot(23, 7.35, [[0.1, 1.1, 2.2, 'iron'], [2.25, 3.3, 2.3, 'bars'], [5.1, 6.2, 2.65, 'arch']], mural)],
    'agorakritou paints': [70, 230, paints], 'agorakritou cows': [320, 147, cows], 'agorakritou tags': [400, 189, tags],
  },
  street: (() => {
    // the garden between the two arms is no house: its trees are measured from the north front, whose line starts at the east end
    const from = (x, z) => [-0.9957 * (x - 15.8) - 0.0922 * (z - 17.6), 0.0922 * (x - 15.8) - 0.9957 * (z - 17.6)].map((v) => +v.toFixed(2)), put = (kind, x, z, size) => [kind, 'N', ...from(x, z), size];
    return [
      ['clear', 'N', ...from(12, -1.6), 2.5, 'tree'], ['clear', 'N', ...from(14.7, -3.6), 2, 'tree'],
      ['mulberry', 'N', 3.75, 2.85, 1], ['mulberry', 'N', 10, 2.85, 1.15],
      put('mulberry', 5, 3.5, 1), put('pine', 8.5, 0, 0.8), put('plane', 13, -2, 0.9), put('mulberry', 6, -3.5, 0.8),
      ...[[7, 3], [10, 3.5], [9, -3.5], [12, -5], [15.5, 2.5], [7, -0.5], [10.5, -1], [13, 1], [16, -4], [18, 0]].map(([x, z]) => put('bush', x, z, 1.3)), put('pine', 16.5, -1, 0.75),
    ];
  })(),
};

const meadow = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#1f7fae'), f.addColorStop(0.55, '#a9d3d8'), f.addColorStop(0.58, '#1f5a34'), f.addColorStop(0.66, '#3fa14c'), f.addColorStop(1, '#2b8a44'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#25323a'), g.fillRect(w * 0.315, 0, 3, h), g.fillRect(w * 0.68, 0, 3, h), g.fillRect(0, 0, w, 3), g.fillRect(0, h - 4, w, 4);
  says(g, 'Παραδοσιακά', w * 0.155, h * 0.3, w * 0.28, 'comic', h * 0.21, '#14202a'), says(g, 'Προϊόντα', w * 0.165, h * 0.56, w * 0.2, 'comic', h * 0.2, '#14202a');
  says(g, 'ΜΑΡΚΕΤ ΚΡΕΑΤΩΝ', w * 0.5, h * 0.17, w * 0.27, 'comic', h * 0.17, '#c0202c'), says(g, '"Ο Άρης"', w * 0.5, h * 0.43, w * 0.2, 'comic', h * 0.29, '#c0202c');
  says(g, 'Οπωροπωλείο', w * 0.84, h * 0.24, w * 0.27, 'comic', h * 0.19, '#14202a'), says(g, 'Λαχανικά', w * 0.85, h * 0.52, w * 0.18, 'comic', h * 0.19, '#14202a');
  (g.fillStyle = '#eceae4'), g.fillRect(w * 0.34, h * 0.68, w * 0.06, h * 0.14), (g.fillStyle = '#1b1b1b'), g.fillRect(w * 0.355, h * 0.68, w * 0.02, h * 0.1), g.fillRect(w * 0.33, h * 0.66, w * 0.015, h * 0.09), (g.fillStyle = '#dc9a97'), g.beginPath(), g.ellipse(w * 0.62, h * 0.76, w * 0.035, h * 0.09, 0, 0, 7), g.fill();
  const r = dice(12); for (let k = 0; k < 16; k++) (g.fillStyle = ['#b5352b', '#e4e0cf', '#5d9a3a', '#d58a2f'][k % 4]), g.beginPath(), g.arc(w * (0.75 + 0.08 * r()), h * (0.74 + 0.14 * r()), 6, 0, 7), g.fill(), k < 6 && ((g.fillStyle = '#8f7558'), g.fillRect(w * (0.2 + 0.05 * r()), h * (0.72 + 0.1 * r()), 12, 9));
};
function butcher(g, w, h) {
  const m = w / 4.45, r = dice(44), Y = (y) => h - y * m; ground(g, w, h, '#2a2c2d');
  (g.fillStyle = '#4f4a42'), g.fillRect(0, Y(2.2), w, m * 0.5); for (const y of [0.75, 1.1, 1.45, 1.8]) { (g.fillStyle = y < 1.2 ? '#b9652a' : '#8b8478'), g.fillRect(2.75 * m, Y(y), 1.45 * m, 6); for (let k = 0; k < 11; k++) (g.fillStyle = ['#a83a2c', '#6f9a45', '#d8b24a', '#e5e1d4', '#c96a2b'][Math.floor(r() * 5)]), g.fillRect((2.8 + 0.125 * k) * m, Y(y) - 13, 10, 13); }
  (g.fillStyle = '#a9b7ba'), g.fillRect(0.3 * m, Y(1.35), 1.5 * m, m * 0.8), (g.fillStyle = '#7a3a34'), g.fillRect(0.35 * m, Y(1.15), 1.4 * m, m * 0.22);
  (g.fillStyle = '#e9ebe6'), g.fillRect(0.75 * m, Y(1.55), 0.3 * m, 0.42 * m), g.fillRect(1.1 * m, Y(1.55), 0.3 * m, 0.42 * m), g.fillRect(0.6 * m, Y(0.95), 0.75 * m, 0.25 * m), (g.fillStyle = '#c93b8b'), g.fillRect(2.15 * m, Y(1.6), 0.32 * m, 0.2 * m), (g.fillStyle = '#5a8b4d'), g.fillRect(0.8 * m, Y(1.5), 0.2 * m, 0.2 * m);
  says(g, 'ΚΡΕΟΠΩΛΕΙΟ', 1.35 * m, Y(2.12), 1.9 * m, 'plain', m * 0.24, '#b3242e');
  (g.fillStyle = '#d5d7d5'), g.fillRect(0, Y(0.35), 2.65 * m, h); for (const u of [0, 1.25, 1.8, 2.6]) g.fillRect(u * m, 0, 6, h); g.fillRect(0, 0, w, 4); (g.fillStyle = '#b4252d'), g.fillRect(0, 0, 5, h), g.fillRect(4.17 * m, 0, 6, h);
  (g.fillStyle = '#e4e1da'), g.fillRect(4.22 * m, 0, w, h); for (let k = 0; k < 6; k++) (g.fillStyle = '#a5403a'), g.beginPath(), g.ellipse(4.33 * m, h * (0.1 + 0.16 * k), 9, 11, 0.4, 0, 7), g.fill();
}
const shutter = (g, w, h) => { ground(g, w, h, '#d9dbda'); (g.fillStyle = '#b4b7b7'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 2, h * 0.68); (g.fillStyle = '#33383a'); for (let x = 3; x < w; x += 12) g.fillRect(x, h * 0.68, 8, h * 0.2); };
const blade = (g, w, h) => { ground(g, w, h, '#e6e4df'); (g.fillStyle = '#a82630'), g.fillRect(0, 0, w, h * 0.2), g.fillRect(0, h * 0.9, w, h * 0.1), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h); says(g, 'ΝΤΟΠΙΑ', w / 2, h * 0.42, w * 0.84, 'plain', h * 0.17, '#22252b'), says(g, 'ΚΡΕΑΤΑ', w / 2, h * 0.68, w * 0.84, 'plain', h * 0.17, '#22252b'); };
const MARBLE = 0x5c6570;
const meat = {
  name: 'agorakritou-admitou meat', at: AT, seed: 26815, levels: 7, gf: 5.45, fh: 3.05, back: 1, first: 1, sun: false, paint: 0xa09b91, slab: [0.24, 0xb4b0a6],
  flats: { rail: 'wall', iron: 0x5b5e66, cloth: false },
  ring: [[22.7, 33.2, 2], [14.1, 32.5, 0], [15.8, 17.6, 1], [24.1, 18.4, 0]],
  frames: { N: { wall: 2 }, sign: { wall: 2, from: [3, 1.15], to: [3, 0.05] }, back: { wall: 2, from: [2.86, 0.05], to: [2.86, 1.15] } },
  storeys: { 2: [[8.34, 'flats']] },
  plain: [['N', 0, null, -0.8, 5.45, 0, MARBLE]],
  panes: [['N', 0.55, 2.4, 0, 2.75, 0.04, DOOR], ['N', 0.3, 2.35, 3.35, 5.05, 0.04, BIG, OFFICE, 2]],
  boxes: [['N', 0, 2.6, 3, 3.3, 0, 0.55, 0x4d5560], ...Array.from({ length: 12 }, (_, k) => ['N', 0.3 + 0.18 * k, 0.34 + 0.18 * k, 3.35, 5.1, 0.1, 0.14, 0xd8dad8]), ['N', 0.28, 2.36, 4.2, 4.25, 0.09, 0.15, 0xd8dad8],
    ['N', 3.4, 7.95, 4.5, 5.2, 0, 0.1, 0xd3d4d0], ['N', 3.25, 8, 3.2, 4.44, 0, 0.22, 0x2c3a40], ['N', 2.88, 2.98, 4.2, 5.3, 0.05, 1.15, 0xa82630]],
  boards: [['N', 3.27, 7.98, 3.22, 4.42, 0.25, 'agorakritou meadow', 0.25], ['N', 3.6, 7.85, 2.42, 3.18, 0.1, 'agorakritou shutter'], ['N', 3.6, 8.2, 0, 2.42, 0.06, 'agorakritou butcher', 0.3], ['sign', 0, 1.1, 4.22, 5.28, 0.03, 'agorakritou blade', 0.2], ['back', 0, 1.1, 4.22, 5.28, 0.03, 'agorakritou blade', 0.2]],
  pictures: { 'agorakritou meadow': [600, 153, meadow], 'agorakritou butcher': [490, 258, butcher], 'agorakritou shutter': [300, 54, shutter], 'agorakritou blade': [110, 106, blade] },
  street: [['clear', 'N', 1.2, 2.8, 1.2, 'tree'], ['mulberry', 'N', 0.3, 2.85, 1]],
  glows: [['N', 5.8, 1.3, 4, 2.6, 2.1, 1.6]],
};

function train(g, w, h) {
  ground(g, w, h, '#4a5158'); (g.fillStyle = '#6f675b'), g.beginPath(), g.moveTo(0, h * 0.62), g.lineTo(w * 0.2, h * 0.42), g.lineTo(w * 0.72, h), g.lineTo(0, h), g.fill();
  (g.strokeStyle = '#a7a59d'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.42, h * 0.55), g.lineTo(w * 0.86, h), g.moveTo(w * 0.6, h * 0.55), g.lineTo(w * 1.05, h * 0.95), g.stroke();
  const side = (a, b, col) => { (g.fillStyle = col), g.beginPath(), g.moveTo(w * 0.15, h * (0.3 + 0.12 * a)), g.lineTo(w * 0.53, h * (0.08 + 0.55 * a)), g.lineTo(w * 0.53, h * (0.08 + 0.55 * b)), g.lineTo(w * 0.15, h * (0.3 + 0.12 * b)), g.fill(); };
  side(0, 0.62, '#d9b52c'), side(0.62, 1, '#23508a'), side(0.2, 0.48, '#28343c'); (g.fillStyle = '#e3c033'), g.fillRect(w * 0.53, h * 0.07, w * 0.27, h * 0.38), (g.fillStyle = '#23508a'), g.fillRect(w * 0.53, h * 0.45, w * 0.27, h * 0.18), (g.fillStyle = '#222b31'), g.fillRect(w * 0.555, h * 0.12, w * 0.1, h * 0.19), g.fillRect(w * 0.675, h * 0.12, w * 0.1, h * 0.19);
  (g.fillStyle = '#f3ecc8'), g.beginPath(), g.arc(w * 0.575, h * 0.46, 7, 0, 7), g.arc(w * 0.755, h * 0.46, 7, 0, 7), g.fill();
}
function grill(g, w, h) {
  ground(g, w, h, '#c9c8ae'); (g.strokeStyle = '#6d6a55'), (g.lineWidth = 3), g.strokeRect(6, 6, w - 12, h - 12); says(g, 'ΜΑΓΕΙΡΕΙΟ - ΨΗΤΟΠΩΛΕΙΟ', w * 0.48, h * 0.38, w * 0.66, 'slab', h * 0.25, '#4b4a3d'), scrawl(g, dice(8), w * 0.32, h * 0.62, w * 0.3, h * 0.12, '#4b4a3d', 3);
  for (const x of [0.08, 0.91]) (g.fillStyle = '#8b8668'), g.beginPath(), g.arc(w * x, h * 0.4, h * 0.11, 0, 7), g.fill(), g.fillRect(w * x - h * 0.13, h * 0.5, h * 0.26, h * 0.26);
}
function lattice(g, w, h) {
  const m = w / 5.65, Y = (y) => h - y * m; ground(g, w, h, '#c6bfb0');
  const grid = (a, z, lo, hi, n, k) => { const b = ((z - a) * m) / n, c = ((hi - lo) * m) / k; for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) (g.fillStyle = (i + j) % 3 ? '#2b2422' : '#6a2224'), g.fillRect(a * m + i * b + 3, Y(hi) + j * c + 3, b - 6, c - 6); };
  grid(0.1, 1.05, 2, 2.5, 3, 1), grid(1.15, 2, 2.1, 2.5, 2, 1), grid(0.1, 1.05, 0.95, 1.95, 1, 1), (g.fillStyle = '#1c1a19'), g.fillRect(1.15 * m, Y(2.05), 0.8 * m, h), (g.fillStyle = '#7e2c27'), g.fillRect(1.2 * m, Y(0.95), 0.4 * m, 0.7 * m);
  grid(2.45, 3.45, 0.65, 2.5, 4, 5), grid(3.55, 4.45, 0.65, 2.5, 4, 5), grid(4.55, 5.55, 0.65, 2.5, 4, 5); (g.fillStyle = '#a59f91'), g.fillRect(2.15 * m, 0, 4, h), g.fillRect(3.48 * m, 0, 2, h), g.fillRect(4.49 * m, 0, 2, h);
}
const cafe = (g, w, h) => { g.clearRect(0, 0, w, h), ground(g, w, h, '#8a2425'), says(g, 'tetris-cafe', w / 2, h * 0.5, w * 0.9, 'slab', h * 0.7, '#efe6d8'); };
const slats = (g, w, h) => { ground(g, w, h, '#7d6f55'); g.fillStyle = '#5c513e'; for (let y = 2; y < h; y += 7) g.fillRect(0, y, w, 2); };

const CREAM = 0xc9c1b0, RED = 0x6b1c20, CLOTH = 0x8a2425, GREEN = 0x2c7a58, WOOD = 0x9c4a24, GREY = 0x6d747a;
const NEXT = { rail: 'wall', iron: 0x4d4a47, cloth: 0x3c7a5c, stripes: false };
// the game would face this house in brick by its number; the photographs show cream plaster, so its balconies are built here on plain wall
const FLOORS = [0, 1, 2, 3].map((k) => 4.5 + 3.05 * k), BALCONIES = [['S', -0.45, 6.7, 0.1, 6.6, 2, 0.02], ['W', 0, 11.9, 0.1, 11.9, 4, 0], ['W', 14.9, 19.85, 14.95, 19.3, 2, 0]];
const tetris = {
  name: 'agorakritou-admitou tetris', at: AT, seed: 8590, levels: 5, gf: 4.5, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xd6ccb6, slab: [0.24, 0xcfc6b4],
  ring: [[7, -31.2, 2], [23.9, -30.4, 2], [23.9, -35.1, 2], [30.7, -34.7, 2], [30.2, -30, 2], [35.2, -29.8, 0], [34.4, -13.3, 1], [21.1, -14.8, 1], [6.8, -27.9, 1]],
  frames: { S: { wall: 6 }, W: { wall: 7 }, end: { wall: 8 } },
  storeys: { 6: [[7.3, 'blind'], [13.38, 'flats', NEXT]], 7: [[19.4, 'blind']], 8: [[3.3, 'blind']] },
  plain: [['S', 0, 6, -0.8, 4.5, 0, RED], ['S', 6, 7.3, -0.8, 4.5, 0, 0xd2c8b2], ['S', 7.3, null, -0.8, 4.5, 0, 0xc4ad90], ['W', 0, 11.6, -0.8, 4.5, 0, CREAM], ['W', 11.6, 15, -0.8, 4.5, 0, GREY], ['W', 15, null, -0.8, 4.5, 0, RED], ['end', 0, null, -0.8, 4.5, 0, CREAM]],
  panes: [['W', 12, 14.4, 0.1, 2.5, 0.04, DOOR], ['W', 12, 14.4, 2.75, 3.9, 0.04, BIG, OFFICE, 2], ['W', 15.2, 17.4, 0.1, 2.55, 0.04, SHOP, CAFE], ['W', 17.9, 19, 0.3, 2.9, 0.04, SHOP, CAFE], ['S', 0.5, 2.7, 0.1, 2.9, 0.04, SHOP, CAFE], ['S', 3.2, 5.4, 0.1, 2.9, 0.04, SHOP, CAFE], ['S', 6.1, 6.75, 0, 2.4, 0.04, DOOR],
    ...FLOORS.flatMap((y, k) => [['W', 12.1, 14.7, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ...BALCONIES.map(([f, , , a, z, n]) => [f, a, z, y, y + 3.03, 0.04, WINDOW, 0, n, k + 1])])],
  boxes: [...FLOORS.flatMap((y) => BALCONIES.map(([f, a, z, , , , d]) => [f, a, z, y - 0.12 - d, y + 0.1 - d, 0, 1.4, 0xcfc6b4])), ...BALCONIES.map(([f, a, z, , , , d]) => [f, a, z, 16.5 - d, 16.72 - d, 0, 1.1, 0xcfc6b4]),
    ['S', 2.75, 3.15, 0, 3, 0, 0.12, WOOD], ['S', 1.55, 1.63, 0, 2.9, 0.02, 0.1, RED], ['S', 4.25, 4.33, 0, 2.9, 0.02, 0.1, RED], ['W', 17.45, 17.85, 0, 3, 0, 0.12, WOOD], ['W', 16.25, 16.35, 0, 2.55, 0.02, 0.1, RED],
    ['W', 15.1, 17.7, 2.6, 3.6, 0, 0.1, 0xcfc7ba], ['W', 11.55, 11.95, -0.8, 4.5, 0, 0.1, 0x7e868c], ['W', 14.45, 15, -0.8, 4.5, 0, 0.1, 0x7e868c], ['W', 0.1, 0.5, 0, 4, 0, 0.1, 0xb9b1a1], ['W', 3.55, 5.2, 0, 2.6, 0, 0.05, 0xbdb6a6],
    ['S', 7.35, 13.3, 3.45, 3.62, 0, 0.35, 0xa98a70], ['S', 7.35, 7.6, 0, 3.45, 0, 0.12, 0xcdb99c], ['S', 9.55, 9.8, 0, 3.45, 0, 0.12, 0xcdb99c], ['S', 13, 13.3, 0, 3.45, 0, 0.12, 0xcdb99c]],
  rails: FLOORS.flatMap((y) => BALCONIES.map(([f, a, z, , , , d]) => [f, a, z, y + 0.1 - d, 0.92, 1.36, 'ornate', 0xd3cbbb])),
  cloths: [...[[1, 'S', 0.2, 6.5, 1], [2, 'S', 0.2, 3.3, 0.5], [3, 'S', 0.2, 6.5, 0.9], [2, 'W', 15, 19.2, 1], [3, 'W', 15, 19.2, 0.5], [1, 'W', 6, 11.7, 0.4], [2, 'W', 0.3, 5.8, 0.5]].map(([k, f, a, z, drop]) => [f, a, z, 7.35 + 3.05 * k, 1.6, drop, GREEN]),
    ['S', 0.3, 3.5, 4.05, 2.5, 1.15, CLOTH], ['S', 3.55, 6.7, 4.05, 2.5, 1.15, CLOTH], ['W', 15, 17.8, 4.2, 0.9, 0.55, 0x75202a], ['W', 3.5, 11.4, 4.4, 1.3, 0.45, 0xd5d6cd], ['W', 0.5, 3.5, 4.2, 0.6, 0.35, 0x4d6468],
    ['S', 0.4, 6.4, 7.35, 1.9, 1.2, GREEN], ['W', 15.1, 19, 7.35, 1.7, 1.1, GREEN], ['W', 0.4, 11.5, 16.6, 1.8, 0.6, 0x2f7f5e]],
  boards: [['W', 0.55, 3.5, 1.9, 3.75, 0.06, 'agorakritou train'], ['W', 6.4, 9.8, 2.8, 3.78, 0.08, 'agorakritou grill'], ['W', 5.75, 11.4, 0, 2.65, 0.06, 'agorakritou lattice', 0.12],
    ['S', 0.8, 3, 2.94, 3.27, 0, 'agorakritou cafe', 0, 'cloth'], ['S', 4, 6.2, 2.94, 3.27, 0, 'agorakritou cafe', 0, 'cloth'], ['W', 15.8, 17, 3.68, 3.9, 0, 'agorakritou cafe', 0, 'cloth'],
    ['S', 7.65, 9.5, 0.8, 3.35, 0.05, 'agorakritou slats'], ['S', 9.85, 12.95, 0.8, 3.35, 0.05, 'agorakritou slats']],
  pictures: { 'agorakritou train': [330, 207, train], 'agorakritou grill': [400, 115, grill], 'agorakritou lattice': [620, 291, lattice], 'agorakritou cafe': [220, 36, cafe], 'agorakritou slats': [120, 140, slats] },
  glows: [['S', 3, 1.4, 4, 2.8, 2.2, 1.4], ['W', 8, 1.3, 4, 2.6, 2, 1]],
  street: [['clear', 'S', 9.9, 11.7, 1.5, 'tree'], ['clear', 'W', 22.2, 12.6, 1.5, 'tree'], ['mulberry', 'W', 7.5, 3, 1.1], ['mulberry', 'W', 14.8, 3, 0.85], ['mulberry', 'W', 18, 3, 0.9], ['planter', 'W', 3.6, 0.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_17': { 26814: ruin, 26815: meat, 8590: tetris } };
