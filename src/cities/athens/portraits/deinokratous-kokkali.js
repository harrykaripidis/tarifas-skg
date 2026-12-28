// Δεινοκράτους with Πέτρου Κόκκαλη and Γέλωνος: the lamp shop under its flats, the pharmacy next to it, the villa behind its fence and the two blocks beyond. Measured on Mapillary 1105124050440063, 327567069411167, 582243470239501 (May 2022),
// 1429705514125968, 163475199449287, 394980719142460, 506065834491475 and 712809886563087, 1371839926622551, 3262381363992349, 5031285470270888, 311714091046486, 448080493753052 and 478180584053346 (April 2022). The houses of the map are up to a fifth wider here than on the photos: shops and piers are drawn out to fill them.
import { BIG, DOOR, OFFICE, PHARMACY, SHOP, ground, plate, says } from './draw.js';

const AT = [1601, -798];
const times = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
const REDWOOD = 0x5a3430;
/** A balcony with panels of milky glass between a slab and a dark rail; its two ends are closed as well. */
const glassy = (f, u0, u1, y, out, slab, glass = 0xaeb9be, rail = REDWOOD) => [
  [f, u0, u1, y - 0.22, y, 0, out, slab], [f, u0 + 0.03, u1 - 0.03, y + 0.14, y + 0.82, out - 0.08, out - 0.04, glass], [f, u0, u1, y + 0.9, y + 0.97, out - 0.1, out, rail],
  ...[u0, u1 - 0.05].flatMap((u) => [[f, u, u + 0.05, y + 0.14, y + 0.82, 0.03, out - 0.1, glass], [f, u, u + 0.05, y + 0.9, y + 0.97, 0.03, out - 0.12, rail]]),
  ...times(Math.max(1, Math.round((u1 - u0) / 1.7)) - 1, (k) => { const n = Math.round((u1 - u0) / 1.7), u = u0 + ((u1 - u0) * (k + 1)) / n; return [[f, u - 0.02, u + 0.02, y, y + 0.9, out - 0.1, out - 0.02, 0x8b8f90]]; }),
];
/** The wall behind a balcony, with its doors: [from, to, how far the shutter is down] of the width. */
const behind = (wall, doors, blind) => (g, w, h) => {
  ground(g, w, h, wall); const f = g.createLinearGradient(0, 0, 0, h * 0.55); f.addColorStop(0, 'rgba(30,24,24,.42)'), f.addColorStop(1, 'rgba(30,24,24,0)'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (const [a, z, shut] of doors) {
    const x = w * a, b = w * (z - a), t = h * 0.14; (g.fillStyle = '#ddd8cd'), g.fillRect(x - 4, t - 4, b + 8, h), (g.fillStyle = '#2d343a'), g.fillRect(x, t, b, h), (g.fillStyle = '#d3cec3'), g.fillRect(x + b / 2 - 2, t, 4, h);
    (g.fillStyle = blind), g.fillRect(x, t, b, (h - t) * shut), (g.fillStyle = 'rgba(20,12,12,.3)'); for (let y = t + 4; y < t + (h - t) * shut; y += 6) g.fillRect(x, y, b, 1.5);
  }
};
const sash = (shut, blind, frame = '#e4e0d6') => (g, w, h) => {
  ground(g, w, h, frame); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5d6a73'), f.addColorStop(1, '#262d33'), (g.fillStyle = f), g.fillRect(6, 6, w - 12, h - 12);
  (g.fillStyle = frame), g.fillRect(w / 2 - 3, 6, 6, h - 12), (g.fillStyle = blind), g.fillRect(6, 6, w - 12, (h - 12) * shut), (g.fillStyle = 'rgba(20,12,12,.3)'); for (let y = 10; y < 6 + (h - 12) * shut; y += 6) g.fillRect(6, y, w - 12, 1.5);
};
/** Slats laid crosswise, white, before a dark hole. */
const lattice = (step) => (g, w, h) => {
  ground(g, w, h, '#4d4a47'), (g.strokeStyle = '#f0eee8'), (g.lineWidth = step * 0.26), g.beginPath(); for (let x = -h; x < w + h; x += step) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x, 0), g.lineTo(x - h, h);
  g.stroke(), (g.lineWidth = 10), g.strokeRect(0, 0, w, h);
};
const pane = (back, draw) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, back[0]), f.addColorStop(1, back[1]), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(255,255,255,.09)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.35, 0), g.lineTo(w * 0.55, 0), g.lineTo(w * 0.3, h), g.fill(), draw && draw(g, w, h), (g.strokeStyle = '#6d7071'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h);
};
const lamps = (g, w, h) => {
  for (const [x, y, r] of [[0.24, 0.42, 20], [0.5, 0.34, 13], [0.72, 0.5, 24], [0.88, 0.3, 10]]) { (g.strokeStyle = '#8d8f8f'), (g.lineWidth = 1.5), g.beginPath(), g.moveTo(w * x, h * 0.2), g.lineTo(w * x, h * y), g.stroke(); const f = g.createRadialGradient(w * x, h * y, 2, w * x, h * y, r * 1.8); f.addColorStop(0, '#fff3d2'), f.addColorStop(0.45, '#e9cf95'), f.addColorStop(1, 'rgba(230,200,140,0)'), (g.fillStyle = f), g.fillRect(w * x - r * 2, h * y - r * 2, r * 4, r * 4); }
  (g.fillStyle = '#5c5f60'), g.fillRect(0, 0, w, h * 0.17), says(g, 'F93', w * 0.1, h * 0.09, w * 0.12, 'thin', h * 0.13, '#f2f3f2'), says(g, 'Architectural Lighting', w * 0.66, h * 0.09, w * 0.5, 'thin', h * 0.085, '#f2f3f2');
};

const CREAM = 0xe9e2d4, SHELL = 0xf0ede6, FLOOR = 3.1, UP = 3;
const flats = {
  name: 'deinokratous-kokkali lamps', at: AT, seed: 831, levels: 6, gf: FLOOR, fh: UP, back: 0, first: 9, sun: true, paint: CREAM,
  ring: [[-10, -44.9, 2], [-5.6, -40.3, 2], [-7.6, -38.4, 2], [-5, -35.6, 2], [-2.9, -37.6, 2], [-0.4, -34.9, 2], [1.1, -36.3, 0], [12.6, -25.5, 1], [0.7, -13.6, 1], [-20.1, -35.4, 0]],
  frames: { D: { wall: 7 }, K: { wall: 8 } },
  storeys: { 7: [[16.83, 'blind']], 8: [[30.13, 'blind']] },
  plain: [['D', 0, null, -0.8, FLOOR, 0, SHELL], ['K', 0, null, -0.8, FLOOR, 0, 0xdcd5c8]],
  panes: [['D', 8.35, 11.3, 0.1, 2.5, 0.04, BIG, OFFICE, 1], ['K', 13.2, 15.6, 0.35, 2.75, 0.04, DOOR], ['K', 5.9, 7.7, 0.7, 2.6, 0.04, SHOP, OFFICE], ['K', 1.2, 4.2, 0.7, 2.6, 0.04, BIG, OFFICE]],
  boxes: [
    ...[[0, 0.3], [3.9, 4.35], [7.7, 8.3], [11.35, 11.85], [15.05, 16.83]].map(([a, z]) => ['D', a, z, -0.8, 2.7, 0, 0.12, 0xf5f3ee]), ['D', 0, 16.83, 2.5, 2.88, 0, 0.14, 0xf5f3ee], ['D', 0, 15.05, -0.8, 0.12, 0, 0.1, 0xc9c5bc],
    // the first balcony has a wall of plaster, those over it glass
    ['D', 0.05, 14.75, FLOOR - 0.2, FLOOR, 0, 1.2, SHELL], ['D', 0.05, 14.75, FLOOR, FLOOR + 0.75, 1.08, 1.2, 0xf5f3ee], ['D', 0.05, 0.17, FLOOR, FLOOR + 0.75, 0, 1.08, 0xf5f3ee], ['D', 14.63, 14.75, FLOOR, FLOOR + 0.75, 0, 1.08, 0xf5f3ee], ['D', 0.05, 14.75, FLOOR + 0.95, FLOOR + 1, 1.12, 1.17, 0x3b3634],
    ...times(4, (k) => { const y = FLOOR + UP * (k + 1); return [...glassy('D', 0.05, 15.4, y, 1.45, 0xe3dccd), ...glassy('K', 0.3, 11.4, y, 1.35, 0xe3dccd), ...glassy('K', 15.5, 24.5, y, 1.35, 0xe3dccd), ['D', 7.55, 7.65, y, y + 2.78, 0, 1.3, 0xd9d3c6], ['K', 27.35, 29.35, y - 0.05, y + 0.85, 0, 0.1, 0xf5f3ee], ['K', 12.55, 14.25, y - 0.05, y + 0.7, 0, 0.1, 0xf5f3ee]]; }),
    ...times(4, (k) => times(6, (j) => [['K', 27.55 + 0.29 * j, 27.68 + 0.29 * j, FLOOR + UP * (k + 1) + 0.12, FLOOR + UP * (k + 1) + 0.7, 0.1, 0.13, 0xa9a49a]])),
    ['D', 7.55, 7.65, FLOOR, FLOOR + 2.8, 0, 1.05, 0xd9d3c6], ['D', 15.7, 15.85, FLOOR, 18.1, 0, 0.12, 0xf7f5f0], ['D', 16.68, 16.83, FLOOR, 18.1, 0, 0.12, 0xf7f5f0], ['K', 0, 30.1, 5.85, 5.98, 0, 0.1, 0xf5f3ee], ['K', 12.1, 12.45, FLOOR, 18.1, 0, 0.14, 0xf5f3ee], ['K', 14.4, 14.75, FLOOR, 18.1, 0, 0.14, 0xf5f3ee],
    // the roof comes out over everything
    ['K', 12.9, 15.9, 2.85, 3.1, 0, 0.5, 0xdcd5c8], ['K', 12.7, 13.15, -0.8, 2.85, 0, 0.3, 0xdcd5c8], ['K', 15.65, 16.1, -0.8, 2.85, 0, 0.3, 0xdcd5c8], ['K', 13.15, 15.65, -0.8, 0.33, 0, 0.35, 0xb9b3a8],
    ...[[5.6, 1], [8, 2], [5.4, 3], [9, 4]].map(([u, k]) => ['K', u, u + 0.8, FLOOR + UP * k + 1.9, FLOOR + UP * k + 2.45, 0.05, 0.36, 0xdedcd4]), ['D', 8.1, 8.95, FLOOR + 2 * UP + 1.7, FLOOR + 2 * UP + 2.35, 0.05, 0.4, 0xdedcd4], ['D', 11.5, 12.3, FLOOR + 2 * UP + 1.75, FLOOR + 2 * UP + 2.35, 0.05, 0.4, 0xdedcd4], ['D', 6.7, 7.45, FLOOR + UP + 1.75, FLOOR + UP + 2.35, 0.05, 0.4, 0xdedcd4], ['D', 0.9, 1.7, FLOOR + UP + 1.75, FLOOR + UP + 2.35, 0.05, 0.4, 0xdedcd4],
    // carpets out to air, and pots on the first balcony
    ...[[0.4, 1.4, 0x6d5a5a], [1.55, 3.1, 0x8a4038], [3.9, 5.4, 0x7e2f38]].map(([a, z, c]) => ['D', a, z, FLOOR + UP + 0.02, FLOOR + UP + 0.99, 1.46, 1.5, c]), ...[8.4, 9, 9.7, 10.6, 11.2, 11.8, 12.6, 13.3, 14].map((u, k) => ['D', u, u + 0.26, FLOOR + 0.75, FLOOR + 0.98, 1.22, 1.42, [0xb5532f, 0xe6e2da, 0xa8452c][k % 3]]),
  ],
  hedges: [],
  rails: [['D', 0.2, 7.4, FLOOR + 2 * UP + 0.97, 0.5, 1.36, 'bars', 0xe9e8e4], ['K', 15.6, 24.4, FLOOR + 2 * UP + 0.97, 0.45, 1.26, 'bars', 0xe9e8e4]],
  cloths: [['D', 8, 15.2, 5.85, 1.7, 0.35, 0x7d7168], ['D', 0.3, 7.4, 8.9, 1.5, 0.25, 0x8c7466], ['D', 7.8, 15.3, 8.9, 1.4, 0.25, 0x8c7466], ['D', 0.2, 7.4, 11.9, 1.5, 0.4, 0xc98f42], ['D', 7.8, 15.3, 11.9, 1.6, 0.45, 0xcf9a4c], ['D', 0.2, 7.4, 14.9, 1.5, 0.45, 0xc58a45], ['D', 7.8, 15.3, 14.9, 1.5, 0.35, 0xa08274],
    ['K', 1, 6.5, 14.9, 2.3, 0.9, 0x7a4a34], ['K', 6.9, 11.2, 11.9, 1.9, 0.6, 0xb98249], ['K', 0.8, 6.6, 11.9, 1.9, 0.6, 0x8a5a3c], ['K', 15.7, 24.3, 14.9, 2.4, 0.9, 0xc08a4a], ['K', 15.7, 24.3, 11.9, 2.1, 0.7, 0x91572f], ['K', 27.2, 29.5, 15, 0.9, 0.5, 0x2c2f3a], ['K', 16.6, 18.4, 5.75, 0.6, 0.4, 0xb7a48c], ['K', 20.2, 22, 5.75, 0.6, 0.4, 0xb7a48c], ['K', 26.2, 28.1, 5.75, 0.6, 0.4, 0xb7a48c]],
  sweeps: [{ path: [['K', 0], ['K'], ['D', null]], col: 0xe6e4da, profile: [[0, 17.95], [1.55, 18.02], [1.6, 18.24], [0, 18.28]] }],
  boards: [
    ['D', 0.3, 3.9, 0.12, 2.5, 0.05, 'milky', 0.12], ['D', 4.35, 7.7, 0.12, 2.5, 0.05, 'name', 0.3], ['D', 11.85, 15.05, 0.12, 2.5, 0.05, 'lamps', 0.45], ['K', 23.4, 28.1, 0.1, 1.15, 0.04, 'milky'], ['K', 20, 21.4, 0.2, 1.4, 0.04, 'teal'], ['K', 9.2, 11.1, 0.7, 2.6, 0.04, 'teal'], ['K', 17.7, 19.2, 2.2, 3, 0.1, 'park'],
    ['D', 0.2, 7.5, FLOOR + 0.02, FLOOR + 2.6, 0.03, 'left'], ['D', 7.7, 15, FLOOR + 0.02, FLOOR + 2.6, 0.03, 'right'],
    ...times(4, (k) => { const y = FLOOR + UP * (k + 1); return [['D', 0.2, 7.5, y + 0.02, y + 2.6, 0.03, 'left'], ['D', 7.7, 15.2, y + 0.02, y + 2.6, 0.03, 'right'], ['K', 0.5, 11.3, y + 0.02, y + 2.6, 0.03, 'three'], ['K', 15.7, 24.3, y + 0.02, y + 2.6, 0.03, 'two'], ['K', 27.35, 29.35, y + 0.85, y + 2.45, 0.04, k % 2 ? 'half' : 'open'], ['K', 12.55, 14.25, y + 0.7, y + 2.35, 0.04, k % 3 ? 'half' : 'open']]; }),
    ...[16.8, 20.4, 26.4].map((u) => ['K', u, u + 1.4, 3.95, 5.35, 0.04, 'open']),
  ],
  pictures: {
    milky: [320, 210, pane(['#6f8a82', '#55706a'])], teal: [130, 130, pane(['#6fa9ab', '#3f7478'])], lamps: [330, 240, pane(['#33383a', '#17191a'], lamps)], name: [330, 236, pane(['#3a3f41', '#1b1d1e'], (g, w, h) => { says(g, 'F93', w / 2, h * 0.36, w * 0.5, 'thin', h * 0.27, '#eef0ef', 500), says(g, 'Architectural Lighting', w * 0.27, h * 0.92, w * 0.42, 'thin', 12, '#cfd2d1'); })],
    park: plate(150, 80, '#1f5fae', [['P', 0.4, 'plain', 56, '#fff'], ['PARKING', 0.84, 'plain', 14, '#fff']]),
    left: [420, 150, behind('#d5cbb8', [[0.28, 0.48, 0.5], [0.62, 0.82, 0.35]], '#5d2f2c')], right: [420, 150, behind('#d5cbb8', [[0.28, 0.5, 0.45], [0.64, 0.86, 0.8]], '#6b3530')], three: [480, 120, behind('#cfc6b6', [[0.06, 0.2, 0.7], [0.4, 0.54, 0.3], [0.74, 0.9, 0.5]], '#5d2f2c')], two: [420, 126, behind('#cfc6b6', [[0.1, 0.28, 0.4], [0.58, 0.78, 0.8]], '#6b3530')],
    half: [130, 108, sash(0.5, '#7b3a38')], open: [130, 108, sash(0.12, '#7b3a38')],
  },
  street: [['clear', 'D', 13.9, 2.4, 1.5, 'tree'], ['orange', 'K', 28.4, 1.6, 1.3], ['orange', 'K', 6.8, 1.6, 1]],
  glows: [['D', 6, 1.2, 3, 2.6, 2.2, 1.6], ['D', 13.5, 1.2, 3.2, 2.8, 2.3, 1.5], ['K', 14.4, 1.2, 2, 2, 1.8, 1.4]],
};

const GREEN = 0x2fae35, PUTTY = 0xe4d9c6;
const cross = (g, w, h) => {
  ground(g, w, h, '#2c8f63'), (g.fillStyle = '#bfeed6'), g.fillRect(0, 0, w, 5), g.fillRect(0, h - 5, w, 5), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h), (g.fillStyle = '#4fd092'); for (let x = 12; x < w - 8; x += 9) for (let y = 12; y < h - 8; y += 9) g.fillRect(x, y, 4, 4);
};
const pharmacy = {
  name: 'deinokratous-kokkali pharmacy', at: AT, seed: 842, levels: 3, gf: 4.6, fh: 3, back: 0, first: 9, sun: true, paint: PUTTY,
  ring: [[-4.3, -41.5, 2], [0.3, -46.3, 0], [17.3, -30.3, 1], [12.6, -25.5, 0]],
  frames: { D: { wall: 2 }, edge: { wall: 2, from: [2.7, 1.3], to: [2.7, 0.02] }, back: { wall: 2, from: [2.7, 0.02], to: [2.7, 1.3] } },
  storeys: { 2: [[6.72, 'blind']] },
  plain: [['D', 0, null, -0.8, 4.6, 0, PUTTY]],
  panes: [['D', 0.3, 1.05, 0, 2.55, 0.06, DOOR], ['D', 1.15, 3.7, 0.75, 2.25, 0.06, BIG, PHARMACY, 1], ['D', 4.75, 5.95, 0, 2.4, 0.04, DOOR]],
  boxes: [
    ['D', 0, 0.3, -0.8, 4.5, 0, 0.16, GREEN], ['D', 3.7, 4.15, -0.8, 4.5, 0, 0.16, GREEN], ['D', 0.3, 3.7, 3.5, 4.5, 0, 0.16, GREEN], ['D', 1.05, 1.15, 0, 3.5, 0, 0.14, 0x9aa0a0], ['D', 1.15, 3.7, -0.8, 0.72, 0, 0.14, 0xe9e8e2], ['D', 1.15, 3.7, 2.25, 2.62, 0.02, 0.08, 0x3c4344],
    ['D', 4.1, 6.9, 2.78, 2.95, 0, 1.2, 0xe9e2d6], ['D', 6.35, 6.72, -0.8, 10.4, 0, 0.14, 0xefe6d6], ['D', 0, 0.55, 4.6, 10.4, 0, 0.14, 0xefe6d6],
    ...glassy('D', 0.25, 6.7, 4.75, 1.3, 0xe9e2d6), ...glassy('D', 0.25, 6.7, 7.75, 1.3, 0xe9e2d6), ['D', -0.1, 6.75, 10.45, 10.62, -0.3, 1.5, 0xe6dfd2],
  ],
  cloths: [['D', 1.3, 6.6, 7.4, 1.7, 0.35, 0x3f9a78]],
  boards: [['D', 1.15, 3.7, 2.62, 3.5, 0.06, 'sky', 0.15], ['D', 0.3, 1.05, 2.55, 3.5, 0.06, 'grille'], ['D', 1.1, 3.75, 2.22, 2.66, 0.12, 'word', 0.7], ['D', 4.25, 5.55, 3.05, 3.95, 0.04, 'blocks'], ['D', 4.25, 5.6, 2.42, 2.76, 0.3, 'dots', 0.8],
    ['edge', 0.13, 1.17, 4.16, 4.5, 0.03, 'cross', 0.9], ['back', 0.11, 1.15, 4.16, 4.5, 0.03, 'cross', 0.9], ['edge', 0.48, 0.82, 3.81, 4.85, 0.05, 'cross', 0.9], ['back', 0.46, 0.8, 3.81, 4.85, 0.05, 'cross', 0.9],
    ...[4.77, 7.77].map((y) => ['D', 0.56, 6.34, y, y + 2.6, 0.03, 'doors'])],
  pictures: { sky: [230, 80, pane(['#7f999b', '#48605f'])], grille: [70, 90, lattice(11)], word: plate(320, 54, '#4a5556', [['ΦΑΡΜΑΚΕΙΟ', 0.54, 'plain', 44, '#f6f7f5']]), dots: plate(160, 40, '#14201a', [['ΦΑΡΜΑΚΕΙΟ', 0.54, 'plain', 22, '#4be08c']]), cross: [104, 104, cross], doors: [420, 188, behind('#a99a8c', [[0.12, 0.34, 0.45], [0.55, 0.8, 0.85]], '#6b2a2c')],
    blocks: [130, 90, (g, w, h) => { ground(g, w, h, '#4b4844'), (g.strokeStyle = '#ece4d6'), (g.lineWidth = 5); for (let x = 0; x < 4; x++) for (let y = 0; y < 3; y++) { const a = (w / 4) * x, b = (h / 3) * y; g.strokeRect(a, b, w / 4, h / 3), g.beginPath(), g.moveTo(a, b), g.lineTo(a + w / 4, b + h / 3), g.moveTo(a + w / 4, b), g.lineTo(a, b + h / 3), g.stroke(); } }] },
  street: [['mulberry', 'D', 8.6, 1.7, 0.7]],
  glows: [['D', 2.4, 1.2, 3, 1.4, 2.8, 1.8]],
};

const PEACH = 0xf6e4cc, ICE = 0xb4bcc5, IRON = 0x70777c, STEEL = 0x9aa1a6, G1 = 3.4, H1 = 3.15, ENDS = [18.33, 2.92, 15.31];
/** What runs round the corner of the villa, o before its walls: from u of the long front to u of the front on Γέλωνος. */
const round = (from, to, o, y, high, layer, col) => { const e = o * 0.87; return [['W', from, ENDS[0] + e, y, high, o, layer, col], ['C', -e, ENDS[1] + e, y, high, o, layer, col], ['G', -e, to, y, high, o, layer, col]]; };
const ledge = (from, to, y, out) => ({ path: [['W', from], ['W'], ['C'], ['G', to]], col: ICE, profile: [[0, y - 0.3], [out, y - 0.3], [out, y], [0, y]] });
const villa = {
  name: 'deinokratous-kokkali villa', at: AT, seed: 4937, levels: 3, gf: G1, fh: H1, back: 0, first: 9, sun: true, paint: PEACH,
  // It stands back behind its fence, and is longer than the map has it: the block next to it gives four metres.
  ring: [[-23.4, -5.7, 1], [-10, -13.1, 1], [-8.26, -10.76, 1], [-21.3, 2.13, 0]],
  frames: { G: { wall: 0 }, C: { wall: 1 }, W: { wall: 2 }, w0: { wall: 2, from: [5.2, 0], to: [5.2, 1.1] }, w1: { wall: 2, from: [14.4, 1.1], to: [14.4, 0] }, w2: { wall: 2, from: [16.1, 0], to: [16.1, 1.1] }, g0: { wall: 0, from: [2.4, 1.1], to: [2.4, 0] }, g1: { wall: 0, from: [4.4, 0], to: [4.4, 1.1] }, g2: { wall: 0, from: [13, 1.1], to: [13, 0] } },
  storeys: { 0: [[15.31, 'blind']], 1: [[2.92, 'blind']], 2: [[18.33, 'blind']] },
  plain: ['W', 'C', 'G'].map((f) => [f, 0, null, -0.8, G1, 0, PEACH]),
  panes: [],
  boxes: [
    ...['W', 'C', 'G'].map((f, k) => [f, 0, ENDS[k], -0.8, 0.55, 0, 0.05, 0x9aa3ad]),
    ...[[6.3, 7.7], [9.4, 10.9]].flatMap(([a, z]) => [['W', a - 0.3, a, -0.5, 2.75, 0, 0.1, 0x8d99a6], ['W', z, z + 0.3, -0.5, 2.75, 0, 0.1, 0x8d99a6], ['W', a - 0.3, z + 0.3, 2.45, 2.8, 0, 0.12, 0x8d99a6]]), ['W', 9, 11.3, -0.8, 0.12, 0, 0.7, 0xe3dccf], ['W', 6, 8, -0.8, 0.05, 0, 0.7, 0xe3dccf],
    ...[0, 1].flatMap((k) => { const y = G1 + H1 * k; return [['W', 5.2, 14.4, y - 0.3, y, 0, 1.1, ICE], ['G', 4.4, 13, y - 0.3, y, 0, 1.1, ICE]]; }), ...[5.6, 9.2, 12.4].map((u) => ['W', u, u + 0.5, G1 + H1 + 0.02, G1 + H1 + 0.25, 0.75, 1, 0x4c4a45]), ['G', 6.3, 7.1, 1.6, 2.2, 0.02, 0.35, 0xdedcd4],
    // the wall of the garden, its fence on it, and the gate before the second door
    ['W', 0, 8.4, -0.8, 0.55, 1.8, 2, 0xdfcdb4], ['W', 10.4, 19.06, -0.8, 0.8, 1.8, 2, 0xdfcdb4], ['C', -1.88, 3.79, -0.8, 0.85, 0.8, 1, 0xdfcdb4], ['G', -0.87, 15.31, -0.8, 0.85, 0.8, 1, 0xdfcdb4], ...[8.3, 10.35].map((u) => ['W', u, u + 0.1, -0.4, 1.75, 1.85, 1.95, IRON]),
    ['W', 0, 8.4, 1.45, 1.5, 1.88, 1.93, IRON], ['W', 10.4, 19.06, 1.7, 1.75, 1.88, 1.93, IRON], ['C', -1.88, 3.79, 1.75, 1.8, 0.88, 0.93, IRON], ['G', -0.87, 15.31, 1.75, 1.8, 0.88, 0.93, IRON],
  ],
  sweeps: [ledge(16.1, 2.4, G1, 1.1), ledge(16.1, 2.4, G1 + H1, 1.1), { path: [['W', 4.6], ['W'], ['C'], ['G', null]], col: ICE, profile: [[0, 9.6], [1.15, 9.62], [1.15, 9.95], [0, 9.98]] }],
  rails: [
    ...[G1, G1 + H1].flatMap((y) => [['W', 5.2, 14.4, y, 0.98, 1.06, 'ornate', STEEL], ['G', 4.4, 13, y, 0.98, 1.06, 'ornate', STEEL], ...round(16.1, 2.4, 1.06, y, 0.98, 'ornate', STEEL), ...['w0', 'w1', 'w2', 'g0', 'g1', 'g2'].map((f) => [f, 0, null, y, 0.98, 0, 'ornate', STEEL])]), ...round(4.6, null, 1.05, 9.96, 0.95, 'bars', 0xc3c8cb),
    ['W', 0, 8.4, 0.55, 0.93, 1.9, 'bars', IRON], ['W', 8.4, 10.35, -0.05, 1.7, 1.9, 'bars', IRON], ['W', 10.4, 19.06, 0.8, 0.93, 1.9, 'bars', IRON], ['C', -1.88, 3.79, 0.85, 0.93, 0.9, 'bars', IRON], ['G', -0.87, 15.31, 0.85, 0.93, 0.9, 'bars', IRON],
  ],
  hedges: [['W', 0.4, 5, 1.15, 1.5], ['W', 13.8, 18.2, 1.1, 2.3], ['G', 9.3, 15, 0.45, 2.7], ['G', 4.6, 8, 0.45, 1.6]],
  // The olives of the pavement are drawn as large orange trees: a mulberry stands bare in winter, and an olive never does. What has an o above 19 stands across the street, before the church and in its yard.
  street: [['clear', 'W', 6.7, 7.3, 2, 'tree'], ['clear', 'W', -7.6, 19.6, 2, 'tree'],
    ['orange', 'W', 2, 5.4, 1.6], ['orange', 'W', 11, 5.4, 1.6], ['orange', 'W', 14.6, 5.4, 1.5],
    ['cypress', 'W', -13.5, 26.6, 1.2], ['cypress', 'W', -18.3, 26, 1.2], ['cypress', 'W', -3.4, 27, 1.2], ['mulberry', 'W', -14.6, 23.6, 0.7], ['mulberry', 'W', -6, 25.4, 1], ['mulberry', 'W', -0.6, 25.4, 1.05], ['bush', 'W', -8.4, 23.8, 1.3]],
  boards: [
    ['W', 1.9, 2.85, 2.7, 6.6, 0.04, 'slit'], ['W', 3.6, 4.6, 1.15, 2.4, 0.04, 'hatch'], ['W', 6.3, 7.7, 0.05, 2.45, 0.05, 'gate'], ['W', 9.4, 10.9, 0.12, 2.45, 0.05, 'gate'], ['W', 12.7, 14, 1, 2.45, 0.04, 'plain'],
    ...[0, 1].flatMap((k) => { const y = G1 + H1 * k; return [['W', 6.2, 7.6, y + 0.85, y + 2.35, 0.04, 'plain'], ['W', 9.6, 11, y + 0.02, y + 2.35, 0.04, 'doorway'], ['W', 12.7, 14, y + 0.85, y + 2.35, 0.04, 'plain'], ['C', 0.7, 2.1, y + 0.02, y + 2.35, 0.04, k ? 'closed' : 'doorway'], ['G', 0.5, 2, y + 0.02, y + 2.35, 0.04, 'closed'], ['G', 5.1, 6.3, y + 0.02, y + 2.35, 0.04, 'doorway'], ['G', 7.9, 8.6, y + 1.2, y + 2.3, 0.04, 'hatch'], ['G', 10, 11.1, y + 0.02, y + 2.35, 0.04, 'doorway'], ['G', 11.8, 12.7, y + 0.85, y + 2.35, 0.04, 'plain']]; }),
    ['C', 0.4, 2.5, 1.05, 2.3, 0.04, 'closed'], ['G', 0.25, 1.7, 0.6, 3, 0.05, 'trellis'], ['G', 5.1, 6.2, 1.1, 2.4, 0.04, 'plain'], ['G', 9.8, 11.2, 1.1, 2.4, 0.04, 'closed'],
  ],
  pictures: {
    slit: [90, 370, lattice(23)], hatch: [90, 112, lattice(19)], trellis: [130, 215, lattice(17)], plain: [130, 140, sash(0.3, '#57504a')], closed: [150, 190, sash(1, '#6a4e43')], doorway: [130, 216, sash(0.25, '#57504a')],
    gate: [140, 240, (g, w, h) => { ground(g, w, h, '#3a3f43'), (g.strokeStyle = '#a7adae'), (g.lineWidth = 3), g.beginPath(); for (let x = 8; x < w; x += 14) g.moveTo(x, 0), g.lineTo(x, h); for (const y of [0.04, 0.3, 0.6, 0.97]) g.moveTo(0, h * y), g.lineTo(w, h * y); for (let k = 0; k < 4; k++) for (const x of [0.28, 0.72]) g.moveTo(w * x + 15, h * (0.12 + 0.25 * k)), g.arc(w * x, h * (0.12 + 0.25 * k), 15, 0, 7); g.stroke(), (g.fillStyle = '#23272a'), g.fillRect(w / 2 - 3, 0, 6, h); }],
  },
};

const WHITEWASH = 0xe6e8e9, SAND = 0xeadfc6;
/** Floors of the plain back on Γέλωνος: the street climbs, so it has five rows where the other front has six. */
const rear = (k) => 0.95 + 3.35 * k;
const block = {
  name: 'deinokratous-kokkali block', at: AT, seed: 4948, levels: 6, gf: 3.6, fh: 3.05, back: 0, first: 1, sun: true, paint: WHITEWASH, slab: [0.22, 0xd9dcdc],
  ring: [[-23.4, -5.7, 0], [-20.3, 3.2, 1], [-30.7, 13.5, 0], [-36.8, 9.2, 0], [-40.4, 4.1, 1]],
  frames: { W: { wall: 1 }, G: { wall: 4 } },
  storeys: { 1: [[14.64, 'blind']], 4: [[19.64, 'blind']] },
  plain: [['W', 0, null, -0.8, 3.6, 0, 0xdedcd4], ['G', 0, null, -0.8, 3.6, 0, SAND]],
  panes: [['W', 5.9, 8.7, 0.3, 2.9, 0.05, BIG, OFFICE, 2], ['W', 1, 4.6, 1, 2.7, 0.04, BIG, OFFICE, 2]],
  boxes: [
    ...[5.75, 7.25, 8.65].map((u) => ['W', u, u + 0.14, 0.2, 3, 0, 0.12, 0xf3f2ee]), ['W', 5.4, 9.1, -0.8, 0.28, 0, 1, 0xd9d3c8], ['W', 5.2, 9.3, 3, 3.2, 0, 1.1, 0xeeece6], ['W', 9.75, 9.95, 3.6, 18.8, 0, 0.12, 0xb98a7d], ['W', 13.6, 14.6, -0.8, 18.8, 0, 0.35, 0xf0f1f0],
    ...times(5, (k) => { const y = 3.6 + 3.05 * k; return [...glassy('W', 0.1, 9.75, y, 1.5, 0xdfe1e0, 0xb7c2c4, 0x8f9698), ['W', 1.3 + (k % 2) * 4, 2.1 + (k % 2) * 4, y + 1.85, y + 2.4, 0.05, 0.38, 0xdedcd4]]; }), ['W', 11.9, 12.7, 9.75, 10.3, 0, 0.35, 0xdedcd4],
    ['G', 0, 2.1, -0.8, 11, 0, 0.05, 0xf0dcc0], ['G', 2.1, 19.6, -0.8, 18.8, 0, 0.07, SAND], ['G', 2.1, 5.9, -0.8, 18.8, 0.07, 0.2, SAND], ['G', 16.6, 19.6, -0.8, 18.8, 0.07, 0.2, SAND],
    ...times(5, (k) => { const y = rear(k); return [['G', 2.3, 4.4, y - 0.14, y, 0.2, 0.95, 0xe4dac4], ['G', 17.1, 19.5, y - 0.14, y, 0.2, 0.95, 0xe4dac4], ['G', 6.2, 7.9, y + 2.3, y + 2.38, 0.07, 0.45, 0x8d8272]]; }),
    ['G', 0, 19.6, -0.8, 0.35, 1.5, 1.65, 0xd9ccb2], ['W', 0, 5.2, -0.8, 0.6, 1.6, 1.8, 0xdfd6c6], ['W', 9.4, 14.6, -0.8, 0.6, 1.6, 1.8, 0xdfd6c6],
  ],
  sweeps: [{ path: [['W', 0], ['W', null]], col: 0xe6e6e2, profile: [[0, 18.65], [1.6, 18.72], [1.65, 18.95], [0, 19]] }],
  rails: [['G', 0, 19.6, 0.35, 0.95, 1.57, 'bars', IRON], ...times(5, (k) => [['G', 2.3, 4.4, rear(k), 0.9, 0.9, 'bars', 0x6d7072], ['G', 17.1, 19.5, rear(k), 0.9, 0.9, 'bars', 0x6d7072]]),
    ['W', 0, 5.2, 0.6, 0.8, 1.7, 'bars', IRON], ['W', 9.4, 14.6, 0.6, 0.8, 1.7, 'bars', IRON]],
  hedges: [['W', 0.3, 5, 0.95, 1.7], ['W', 9.6, 14.2, 0.95, 1.9], ['G', 5, 10, 0.95, 2]],
  street: [['clear', 'W', -1.1, 8.1, 2, 'tree'], ['clear', 'W', 13.9, 7.6, 2, 'tree'], ['clear', 'W', 21.3, 7.3, 2, 'tree'],
    ['orange', 'W', 1.9, 5.3, 1.3], ['orange', 'W', 7.1, 5.3, 1.6], ['orange', 'W', 12.5, 5.3, 1.6], ['orange', 'W', 3.6, 1.1, 1]],
  cloths: [['W', 0.3, 4.7, 9.5, 1.7, 0.5, 0xcfc9bb], ['W', 0.3, 9.6, 15.6, 1.7, 0.5, 0xd2cbbb], ['W', 5, 9.6, 12.5, 1.5, 0.4, 0xb9b4aa]],
  boards: times(5, (k) => { const y = 3.6 + 3.05 * k, z = rear(k); return [['G', 2.75, 3.95, z, z + 2.2, 0.22, 'louvre'], ['G', 17.6, 19, z, z + 2.2, 0.22, 'louvre'], ['G', 4.75, 5.35, z + 1, z + 2.1, 0.22, 'light'], ['G', 6.4, 7.6, z + 1.05, z + 2.1, 0.09, 'light'], ['G', 10.6, 11.2, z + 0.4, z + 3, 0.09, 'stairs'], ['G', 14.4, 15.7, z + 0.85, z + 2.15, 0.09, 'louvre'], ['W', 0.25, 9.6, y + 0.02, y + 2.65, 0.03, 'doors'], ['W', 10.7, 12.7, y + 0.9, y + 2.4, 0.04, k % 2 ? 'grey' : 'light']]; }),
  pictures: { doors: [480, 135, behind('#ccd0d2', [[0.06, 0.22, 0.5], [0.32, 0.48, 0.2], [0.58, 0.72, 0.9], [0.8, 0.95, 0.4]], '#b9bec0')], grey: [130, 98, sash(0.6, '#aeb9c2')], light: [130, 98, sash(0.15, '#aeb9c2')], louvre: [130, 190, sash(1, '#8b8478')], stairs: [50, 200, (g, w, h) => { ground(g, w, h, '#4c555c'), (g.fillStyle = '#8b8f8e'); for (let k = 0; k <= 5; k++) g.fillRect(0, (h * k) / 5 - 2, w, 4); }] },
  glows: [['W', 7.3, 1.5, 2.2, 2, 1.8, 1.4]],
};

const TAUPE = 0xa3907c, BAND = 0xd8cdbb;
const octagon = {
  name: 'deinokratous-kokkali octagon', at: AT, seed: 4962, levels: 6, gf: 3.6, fh: 3, back: 0, first: 9, sun: true, paint: TAUPE,
  ring: [[-38.8, -23.3, 0], [-25.8, -31.9, 1], [-18.9, -24.2, 1], [-19, -22.1, 1], [-33, -14.1, 0]],
  frames: { K: { wall: 1 }, C: { wall: 2 }, G: { wall: 3 } },
  storeys: { 1: [[10.34, 'blind']], 2: [[2.1, 'blind']], 3: [[16.12, 'blind']] },
  plain: ['K', 'C', 'G'].map((f) => [f, 0, null, -0.8, 3.6, 0, 0x9a8874]),
  panes: [['K', 0.8, 3.6, 0.1, 2.7, 0.04, BIG, OFFICE], ['K', 4.6, 5.9, 0, 2.6, 0.04, DOOR], ['K', 7, 9.6, 0.1, 2.7, 0.04, BIG, OFFICE], ['G', 7.4, 9.4, 0, 2.7, 0.04, DOOR, 0, 1]],
  boxes: [['G', 7.1, 7.4, -0.8, 2.95, 0, 0.1, 0x6a5d52], ['G', 9.4, 9.7, -0.8, 2.95, 0, 0.1, 0x6a5d52], ['G', 7.1, 9.7, 2.7, 3.05, 0, 0.12, 0x6a5d52], ['G', 14.2, 16.1, -0.8, 3.3, 0, 0.06, 0x5f5148],
    ...times(5, (k) => { const y = 3.62 + 3 * k; return [['G', 5.6, 10.2, y - 0.27, y + 0.22, 0, 1.1, BAND], ...(k < 2 ? [['G', 5.9, 7.2, y + 0.26, y + 0.48, 1.12, 1.32, 0xa4452f], ['G', 8.2, 9.6, y + 0.26, y + 0.48, 1.12, 1.32, 0xa4452f]] : [])]; }),
    ['K', 4.5, 10, 2.95, 3.1, 0, 0.9, 0xd9d0c0], ...times(5, (k) => { const y = 3.6 + 3 * k; return [['K', 6.95, 7.05, y, y + 2.8, 0, 1, TAUPE]]; })],
  // the slabs run round the blunt corner
  sweeps: [...times(5, (k) => [{ path: [['G', 14.2], ['G'], ['C'], ['K', 7]], col: BAND, profile: [[0, 3.35 + 3 * k], [1.05, 3.35 + 3 * k], [1.05, 3.62 + 3 * k], [0, 3.62 + 3 * k]] }]), { path: [['G', 0], ['G'], ['C'], ['K', null]], col: BAND, profile: [[0, 18.35], [1.1, 18.4], [1.1, 18.7], [0, 18.72]] }],
  rails: [...times(5, (k) => { const y = 3.62 + 3 * k; return [['G', 5.65, 10.15, y + 0.22, 0.75, 1.05, 'bars', 0xb9bcba], ['G', 14.2, 16.45, y, 0.95, 1, 'ornate', STEEL], ['C', -0.3, 2.45, y, 0.95, 1, 'ornate', STEEL], ['K', -0.35, 7, y, 0.95, 1, 'ornate', STEEL]]; }), ['G', 0, 16.45, 18.7, 0.9, 1, 'bars', 0x9c7f78], ['C', -0.3, 2.45, 18.7, 0.9, 1, 'bars', 0x9c7f78], ['K', -0.35, 10.3, 18.7, 0.9, 1, 'bars', 0x9c7f78], ['G', 0.2, 7.4, -0.05, 0.95, 4.5, 'bars', 0x5d6163], ['G', 9.4, 16, -0.05, 0.95, 4.5, 'bars', 0x5d6163]],
  cloths: [['K', 0.5, 4.2, 3.3, 1.5, 0.7, 0xe3ae35]],
  hedges: [['G', 0.5, 6.6, 1.2, 1.5], ['G', 10.2, 13, 1.2, 1.8]],
  street: [['orange', 'G', -0.6, 3.6, 1.6], ['orange', 'G', 5.4, 3.6, 1.6], ['orange', 'G', 10.2, 3.6, 1.5], ['orange', 'G', 1.6, 1.8, 1.1]],
  boards: [['K', 0.5, 4.2, 2.65, 3.25, 0, 'stripes', 0, 'cloth'], ['G', 3.6, 5.2, 0.7, 2.3, 0.04, 'barred'], ...times(5, (k) => { const y = 3.62 + 3 * k; return [['G', 7, 9.5, y + 0.24, y + 2.45, 0.03, 'white'], ['G', 11.2, 12.8, y + 0.9, y + 2.4, 0.03, 'sash'], ['C', 0.4, 1.7, y, y + 2.4, 0.03, 'red'], ['K', 0.4, 6.8, y, y + 2.5, 0.03, 'pair'], ['G', 3.1, 4.7, y + 0.9, y + 2.4, 0.03, 'sash'], ['K', 8, 9.5, y + 0.9, y + 2.4, 0.03, 'sash']]; })],
  pictures: { white: [250, 220, sash(0.2, '#c9c3b6', '#f1efe9')], stripes: [260, 60, (g, w, h) => { ground(g, w, h, '#efe6cf'), (g.fillStyle = '#e0a42c'); for (let x = 0; x < w; x += 26) g.fillRect(x, 0, 13, h); }],
    barred: [140, 140, (g, w, h) => { sash(0, '#fff', '#eeeae0')(g, w, h), (g.fillStyle = '#e9e7e0'); for (let x = 6; x < w; x += 14) g.fillRect(x, 0, 4, h); g.fillRect(0, h * 0.3, w, 4), g.fillRect(0, h * 0.75, w, 4); }], pair: [320, 125, behind('#99876f', [[0.1, 0.34, 0.5], [0.6, 0.86, 0.9]], '#8a4a40')], red: [100, 184, sash(0.6, '#93453a')], sash: [120, 112, sash(0.75, '#b98a66', '#efece4')] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '24_23': { 831: flats, 842: pharmacy, 4937: villa, 4948: block, 4962: octagon } };
