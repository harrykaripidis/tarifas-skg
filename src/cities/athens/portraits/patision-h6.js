// Two old houses among the slabs of Πατησίων. Measured on Mapillary 2259728814508267, 1424916532338537, 1371193994023079, 1774604423199968, 822080943993004, 1208970134496610, 1399187045049143 (December 2025) and 599306198669607, 1646831609131498 (June 2023).
// The map gives both seven storeys: the photographs show two and three.
import { BIG, MARKET, ground, says } from './draw.js';

const AT = [-494, -1016];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const CREAM = 0xe8daa8, TRIM = 0xeeeadd, STONE = 0xc9c6bd;

/** Two green leaves with panes, or closed when dark is not given. */
const leaves = (dark) => (g, w, h) => {
  ground(g, w, h, '#5f8a52');
  for (const x of [0.08, 0.54]) for (const [y, t] of dark ? [[0.04, 0.2], [0.27, 0.32], [0.62, 0.33]] : [[0.05, 0.22], [0.31, 0.3], [0.65, 0.3]]) {
    (g.fillStyle = dark ? '#262e2c' : '#4c7543'), g.fillRect(w * x, h * y, w * 0.38, h * t);
    (g.fillStyle = dark ? 'rgba(190,205,205,.22)' : '#66935a'), g.fillRect(w * (x + 0.05), h * (y + 0.02), w * 0.24, h * (t - 0.04));
  }
  (g.fillStyle = '#35552f'), g.fillRect(w * 0.49, 0, w * 0.02, h);
};
const market = (g, w, h) => { ground(g, w, h, '#e8daa8'); says(g, 'My', w * 0.17, h * 0.52, w * 0.32, 'plain', h * 0.88, '#d3271f', 800), says(g, 'market', w * 0.66, h * 0.52, w * 0.62, 'plain', h * 0.8, '#d3271f', 800); };
const awning = (g, w, h) => { ground(g, w, h, '#c4242b'); says(g, 'My market', w / 2, h * 0.5, w * 0.9, 'plain', h * 0.7, '#f4efe8', 800); };
const hq = (g, w, h) => { ground(g, w, h, '#1c67b1'); says(g, 'HQ', w / 2, h * 0.52, w * 0.8, 'plain', h * 0.5, '#f1f4f6', 800); };
const poster = (g, w, h) => {
  ground(g, w, h, '#5f8a52'), (g.fillStyle = '#a81f1c'), g.fillRect(w * 0.08, h * 0.12, w * 0.84, h * 0.85);
  for (const [x, y] of [[0.3, 0.25], [0.7, 0.22], [0.5, 0.36], [0.25, 0.86], [0.72, 0.88]]) (g.fillStyle = '#d2432c'), g.beginPath(), g.arc(w * x, h * y, w * 0.17, 0, 7), g.fill();
  (g.strokeStyle = '#f3efe9'), (g.lineWidth = 4), g.strokeRect(w * 0.27, h * 0.5, w * 0.46, h * 0.22); g.fillStyle = '#f3efe9'; for (let k = 0; k < 3; k++) g.fillRect(w * 0.36, h * (0.55 + 0.05 * k), w * 0.28, 3);
};
const banner = (g, w, h) => {
  ground(g, w, h, '#8f8f88'), (g.fillStyle = '#2b2c2a'), g.fillRect(w * 0.14, h * 0.08, w * 0.72, h * 0.92), (g.fillStyle = '#cf7a22'), g.fillRect(w * 0.42, h * 0.1, w * 0.42, h * 0.72);
  (g.strokeStyle = '#5b2f12'), (g.lineWidth = 3), g.beginPath(); for (let y = 0.16; y < 0.76; y += 0.05) g.moveTo(w * 0.55, h * y), g.lineTo(w * 0.7, h * (y + 0.025)); g.stroke();
};

// the railing of the avenue has so few and thin bars that the picture of one is lost at the distance of the road
const railing = (f, a, z) => [...[0.42, 0.86].map((y) => [f, a, z, y, y + 0.05, 4.43, 4.48, 0x2f302e]), ...Array.from({ length: Math.round((z - a) / 1.1) + 1 }, (_, k) => a + ((z - a) * k) / Math.round((z - a) / 1.1)).map((u) => [f, u - 0.025, u + 0.025, -0.2, 0.9, 4.43, 4.48, 0x2f302e])];

const E1 = [1.95, 4.4, 6.9, 9.4, 11.8], W1 = [1.7, 4.8, 6.9, 8.8, 12];
const window1 = (f, u, k, low) => [[f, u - 0.75, u + 0.75, low - 0.12, 7.6, 0, 0.07, TRIM], [f, u - 0.95, u + 0.95, 7.6, 7.78, 0, 0.24, TRIM], ...(f === 'W' ? [[f, u - 0.6, u + 0.6, 7.78, 7.98, 0, 0.18, TRIM], [f, u - 0.25, u + 0.25, 7.98, 8.14, 0, 0.16, TRIM]] : [])];
const balcony = (f, a, z) => [[f, a, z, 4.74, 4.92, 0, 1.05, TRIM], ...[0.06, 0.35, 0.65, 0.94].map((t) => a + (z - a) * t).map((u) => [f, u - 0.12, u + 0.12, 4.36, 4.74, 0, 0.7, TRIM])];
const low = {
  name: 'patision-h6 market', at: AT, seed: 8465, levels: 2, gf: 4.9, fh: 4.2, back: 0, first: 9, paint: CREAM, slab: [0.2, TRIM],
  ring: [[18.9, 10.1, 1], [16.5, 23.5, 0], [-24.8, 16.5, 2], [-22.3, 2.8, 0]],
  frames: { P: { wall: 0 }, W: { wall: 2 } },
  storeys: { 0: [[13.62, 'blind']], 2: [[13.93, 'blind']] },
  plain: [['P', 0, null, -0.8, 4.9, 0, CREAM, 0.25], ['W', 0, null, -0.8, 4.9, 0, CREAM, 0.15]],
  panes: [['P', 5.7, 7.6, 0.05, 3.2, 0.06, BIG, MARKET, 2], ['W', 5.3, 8.6, 0.05, 2.75, 0.08, BIG, MARKET, 3]],
  boxes: [
    ...E1.flatMap((u, k) => window1('P', u, k, k % 4 ? 4.95 : 5.6)), ...W1.flatMap((u, k) => window1('W', u, k, k % 4 ? 4.95 : 5.3)),
    ...balcony('P', 2.9, 10.4), ...balcony('W', 3.5, 10.3),
    ['P', 0, 0.42, -0.8, 4.7, 0, 0.12, STONE], ['P', 1.75, 2.1, -0.8, 4.7, 0, 0.12, STONE], ['P', 2.1, 13.6, -0.8, 0.75, 0, 0.05, 0xd8cda8],
    ['P', 2.95, 4.5, 0.95, 3.4, 0, 0.06, TRIM], ['P', 5.45, 7.85, -0.8, 3.45, 0, 0.055, TRIM], ['P', 8.1, 9.65, 0.95, 3.4, 0, 0.06, TRIM], ['P', 10.45, 12.95, -0.8, 3.6, 0, 0.06, TRIM],
    ['P', 2.2, 2.32, -0.6, 9, 0.02, 0.14, 0xd8d0b4], ['P', 10.2, 10.32, -0.6, 4.7, 0.02, 0.14, 0xd8d0b4],
    ['P', 0, 13.6, 8.75, 9.12, 0, 0.35, TRIM], ['P', 0, 13.6, 9.12, 10.25, -0.3, 0.03, 0xe6dfc6], ['P', 0, 13.6, 10.25, 10.42, -0.35, 0.14, TRIM], ...[0, 3.3, 6.65, 9.95, 13.1].map((u) => ['P', u, u + 0.5, 9.12, 10.25, 0, 0.1, TRIM]),
    ['W', 0.95, 2.35, -0.8, 2.75, 0, 0.06, TRIM], ['W', 4.9, 9, -0.8, 3, 0, 0.06, TRIM], ['W', 11.2, 13, -0.8, 2.85, 0, 0.06, TRIM], ['W', 11, 13.2, 2.85, 3.05, 0, 0.26, TRIM], ['W', 11.4, 12.8, 3.05, 3.25, 0, 0.2, TRIM], ['W', 11.8, 12.4, 3.25, 3.42, 0, 0.18, TRIM],
    ['W', 2.5, 4.6, 0.2, 1.3, 0, 0.05, TRIM], ['W', 2.7, 4.4, 0.4, 1.1, 0, 0.07, 0xd9d3c0], ['W', 3.15, 3.27, -0.6, 8.8, 0.08, 0.2, 0xe3dcc4], ['W', 10.45, 10.57, -0.6, 8.8, 0.02, 0.14, 0xe3dcc4],
    ['W', 0, 13.9, 4.7, 4.9, 0, 0.06, TRIM], ['W', 0, 13.9, 8.8, 9.1, 0, 0.3, TRIM], ['W', 0, 13.9, 9.1, 9.28, -0.4, 0.42, 0x8d4a35],
    ...railing('P', 0.2, 13.4), ['W', 10.4, 12.8, -0.2, 2.35, 3.7, 5.3, 0x1f2d28], ['W', 10.25, 12.95, 2.35, 2.5, 3.55, 5.45, 0x18231f],
  ],
  rounds: [0.25, 3.55, 6.9, 10.2, 13.35].flatMap((u) => [['P', u, -0.12, 0.1, 10.4, 10.6, 0x9a6a50], ['P', u, -0.12, 0.27, 10.6, 10.82, 0x9a6a50]]),
  rails: [['P', 2.95, 10.35, 4.92, 0.95, 1, 'ornate', 0x26282a], ['W', 3.55, 10.25, 4.92, 0.95, 1, 'ornate', 0x26282a]],
  boards: [
    ...E1.map((u, k) => ['P', u - 0.55, u + 0.55, k % 4 ? 4.95 : 5.6, 7.5, 0.09, 'patision-h6 glazed']), ...W1.map((u, k) => ['W', u - 0.55, u + 0.55, k % 4 ? 4.95 : 5.3, 7.5, 0.09, 'patision-h6 glazed']),
    ['P', 3.15, 4.3, 1.1, 3.25, 0.08, 'patision-h6 glazed'], ['P', 8.3, 9.45, 1.1, 3.25, 0.08, 'patision-h6 poster', 0.08], ['P', 10.7, 12.7, 0, 3.35, 0.08, 'patision-h6 shut'], ['P', 0.42, 1.75, 0, 3.5, 0.05, 'patision-h6 banner'],
    ['P', 4.7, 8.6, 3.62, 4.3, 0.04, 'patision-h6 market', 0.35], ['W', 1.25, 2.05, 0, 2.6, 0.08, 'patision-h6 shut'], ['W', 11.45, 12.75, 0, 2.7, 0.08, 'patision-h6 shut'],
    ['W', 1.2, 1.8, 3.1, 3.7, 0.1, 'patision-h6 hq', 0.2], ['W', 5, 7.4, 3.2, 3.7, 0.1, 'patision-h6 awning', 0.3],
  ],
  pictures: { 'patision-h6 glazed': [120, 230, leaves(true)], 'patision-h6 shut': [200, 330, leaves(false)], 'patision-h6 poster': [130, 240, poster], 'patision-h6 banner': [130, 340, banner], 'patision-h6 market': [430, 75, market], 'patision-h6 hq': [70, 70, hq], 'patision-h6 awning': [260, 54, awning] },
  street: [['clear', 'P', 4.4, 8.2, 2, 'tree'], ['clear', 'P', 14, 8.4, 2, 'tree'], ['mulberry', 'P', 6.4, 4, 1.25], ['mulberry', 'P', 13.1, 4, 1.25], ['orange', 'W', 7.2, 3.6, 1], ['fan', 'W', 4.6, 3.6, 0.6]],
  glows: [['W', 7, 1.2, 2.6, 2, 1.8, 1.2]],
};

/** Paint sprayed over paint: strokes that say nothing. */
const scrawl = (g, r, n, x0, x1, y0, y1, size, cols) => {
  for (let k = 0; k < n; k++) {
    let x = x0 + (x1 - x0) * r(), y = y0 + (y1 - y0) * r(); (g.strokeStyle = cols[Math.floor(r() * cols.length)]), (g.lineWidth = size * (0.05 + 0.13 * r())), g.beginPath(), g.moveTo(x, y);
    for (let i = 0; i < 4; i++) { const a = x + size * (r() - 0.25), b = y + size * (r() - 0.5) * 1.6; g.quadraticCurveTo(x + size * (r() - 0.5), y + size * (r() - 0.5), a, b), (x = a), (y = b); } g.stroke();
  }
};
const upper = (hole) => (g, w, h) => {
  const r = dice(hole ? 31 : 77); ground(g, w, h, hole ? '#6d6886' : '#8b86a6');
  for (let k = 0; k < 26; k++) (g.fillStyle = ['rgba(150,125,140,.4)', 'rgba(60,75,125,.35)', 'rgba(175,170,185,.25)'][k % 3]), g.fillRect(w * r(), h * r(), w * 0.14 * r() + 12, h * 0.2 * r() + 10);
  for (let f = 0; f < 2; f++) for (let k = 0; k < 5; k++) (g.fillStyle = hole && !f && k === 3 ? '#b9d6ee' : '#252d49'), g.fillRect(w * (0.08 + 0.19 * k), h * (0.14 + 0.5 * f), w * 0.075, h * 0.25);
  if (hole) scrawl(g, r, 46, 0, w, h * 0.36, h * 0.98, h * 0.17, ['#a9b4c6', '#3d7c86', '#2b3156', '#8d5f7c', '#c0c3cc']);
};
const ground0 = (west) => (g, w, h) => {
  const r = dice(west ? 5 : 9), top = h * 0.42; ground(g, w, h, west ? '#77756f' : '#5c5d62'); (g.fillStyle = west ? '#6d727f' : '#3e4353'), g.fillRect(0, 0, w, top);
  g.fillStyle = 'rgba(30,32,38,.35)'; for (let y = top; y < h; y += 5) g.fillRect(0, y, w, 1.5);
  scrawl(g, r, 60, 0, w, h * 0.52, h * 0.95, h * 0.2, west ? ['#b3b0a5', '#22242a', '#8f8d84', '#8a5a40', '#a5a39a'] : ['#7f8386', '#2b2e35', '#45606a', '#6c6d74']);
  scrawl(g, r, 8, w * 0.1, w * 0.9, h * 0.33, h * 0.4, h * 0.07, ['#3b5fa0', '#26345f']);
  g.fillStyle = '#2a2b2e'; for (let k = 0; k <= 5; k++) g.fillRect((w * k) / 5 - 4, top, 8, h);
  // a tree hides the end of this name in every photograph, so the wall is torn there
  if (west) { [...'OUZOUN'].forEach((c, k) => says(g, c, w * (0.09 + 0.105 * k), h * 0.2, w * 0.1, 'plain', h * 0.2, '#23262f', 800)); (g.fillStyle = '#8b8b8c'), g.fillRect(w * 0.7, h * 0.06, w * 0.24, h * 0.27), scrawl(g, r, 5, w * 0.72, w * 0.9, h * 0.12, h * 0.28, h * 0.1, ['#5d6068']); }
  else says(g, 'THE', w * 0.62, h * 0.17, w * 0.09, 'plain', h * 0.12, '#7c7d7c', 800), (g.fillStyle = '#6e2f35'), g.fillRect(w * 0.74, h * 0.13, w * 0.24, h * 0.18), says(g, 'ΕΝΟΙΚΙΑΖΕΤΑΙ', w * 0.86, h * 0.22, w * 0.22, 'plain', h * 0.11, '#d8d3cc', 800);
};

const BLUE = 0x2458b8, PIPE = 0x2b4a86;
const scaffold = (f, long) => [
  ...Array.from({ length: 7 }, (_, k) => (long * k) / 6).map((u) => [f, u - 0.04, u + 0.04, -0.4, 13, 1.26, 1.34, PIPE]),
  ...[6.1, 8.1, 10.1, 12.1].map((y) => [f, 0, long, y, y + 0.1, 0.3, 1.3, 0x33507f]), [f, 0, long, 2.6, 2.67, 1.27, 1.33, PIPE],
];
const netted = {
  name: 'patision-h6 scaffold', at: AT, seed: 8469, levels: 3, gf: 5.6, fh: 3.2, back: 0, first: 9, paint: 0x8d8796, slab: [0.2, 0x8d8796], worn: 0.6,
  ring: [[-17.4, -24.7, 2], [23.7, -17.5, 1], [21.3, -3.5, 0], [-19.9, -10.7, 2]],
  frames: { S: { wall: 0 }, E: { wall: 1 }, B: { wall: 3 } },
  storeys: { 0: [[41.73, 'blind']], 1: [[14.2, 'blind']], 3: [[14.22, 'blind']] },
  plain: [['S', 0, null, -0.8, 5.6, 0, 0x85827c, 0.7], ['E', 0, null, -0.8, 5.6, 0, 0x5c5d62, 0.6], ['B', 0, null, -0.8, 5.6, 0, 0x77756f, 0.6]],
  boxes: [...railing('E', 2.8, 12.8), ...scaffold('E', 14.1), ...scaffold('B', 14.1), ['E', 0, 14.15, 11.8, 12.1, 0, 0.25, 0x8a6a62], ['B', 0, 14.15, 11.8, 12.1, 0, 0.25, 0x8a6a62]],
  rails: [['E', -0.2, 14.4, 6.2, 6.9, 1.38, 'net', BLUE], ['B', -0.2, 14.4, 6.2, 6.9, 1.38, 'net', 0x3a78d8], ['S', 0, 4, 6.2, 6.9, 0.5, 'net', BLUE], ['S', 37.7, 41.7, 6.2, 6.9, 0.5, 'net', 0x3a78d8]],
  cloths: [['E', -0.2, 14.4, 6.25, 2.3, 0.7, BLUE], ['B', -0.2, 14.4, 6.25, 2.3, 0.7, 0x2f66c4]],
  boards: [['E', 0.02, 14.1, 5.62, 11.8, 0.05, 'patision-h6 upper'], ['B', 0.02, 14.1, 5.62, 11.8, 0.05, 'patision-h6 back'], ['E', 0.02, 14.1, 0, 5.4, 0.05, 'patision-h6 closed'], ['B', 0.02, 14.1, 0, 5.4, 0.05, 'patision-h6 old name']],
  pictures: { 'patision-h6 upper': [600, 264, upper(true)], 'patision-h6 back': [420, 184, upper(false)], 'patision-h6 closed': [700, 268, ground0(false)], 'patision-h6 old name': [700, 268, ground0(true)] },
  street: [['clear', 'E', 5.5, 8.6, 2, 'tree'], ['clear', 'E', 14.9, 8.8, 2, 'tree'], ['mulberry', 'E', 1.3, 4, 1.5], ['mulberry', 'E', 5.8, 4, 1.45], ['mulberry', 'B', 8.3, 6, 1.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_22': { 8465: low, 8469: netted }, '15_22': {}, '16_23': {} };
