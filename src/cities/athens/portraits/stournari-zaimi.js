// Στουρνάρη with Ζαΐμη and Σουλτάνη in Εξάρχεια. Measured on Mapillary 1009759409889114, 7492328814142834, 1049565652261271, 1422341198209590, 166949375673399, 622110395524048, 2363888733769352, 239277238417823, 324132443004030, 162113439484603 and 738164430498281 (all November 2021).
// Nearly every shutter here is painted over: the graffiti are kept as shapes and colours, never as words. Two houses stand on arcades, so their ground floors have frames of their own behind the pillars.
import { DOOR, WINDOW, ground, says } from './draw.js';

const AT = [-99, -1280];
const long = (ring, k) => { const [a, b] = [ring[k], ring[(k + 1) % ring.length]]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** A picture painted in metres, y up from the pavement. */
const wall = (wide, high, ppm, back, paint) => {
  const w = Math.round(wide * ppm), h = Math.round(high * ppm);
  return [w, h, (g) => {
    ground(g, w, h, back);
    const box = (a, b, y0, y1, col) => ((g.fillStyle = col), g.fillRect(a * ppm, h - y1 * ppm, (b - a) * ppm, (y1 - y0) * ppm));
    const lines = (a, b, y0, y1, col, step = 0.11) => { for (let y = y0; y < y1; y += step) box(a, b, y, y + 0.03, col); };
    const shutter = (a, b, y0, y1, col = '#8b8a86', dark = '#64635f') => { box(a, b, y0, y1, col), lines(a, b, y0, y1, dark); };
    // Fat letters that say nothing: loops with a dark edge.
    const fat = (a, b, y0, y1, col, edge, seed) => {
      const r = dice(seed), n = Math.max(2, Math.round((b - a) / 0.6)), d = (b - a) / n, X = (x) => x * ppm, Y = (y) => h - y * ppm;
      (g.lineCap = 'round'), (g.lineJoin = 'round');
      const paths = Array.from({ length: n }, (_, k) => Array.from({ length: 5 }, (_, i) => [a + d * (k + 0.15 + 0.7 * (i % 2 ? r() : 1 - r() * 0.9)), y0 + (y1 - y0) * (0.1 + 0.2 * i + 0.06 * r())]));
      for (const [thick, c] of [[d * 0.62, edge], [d * 0.4, col]]) for (const p of paths) (g.strokeStyle = c), (g.lineWidth = X(thick)), g.beginPath(), p.forEach(([x, y], i) => (i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y)))), g.stroke();
    };
    const scrawl = (a, b, y0, y1, col, seed, thick = 0.045) => {
      const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = Math.max(1, thick * ppm)), (g.lineJoin = 'round'), g.beginPath();
      for (let x = a, k = 0; x < b; x += 0.09 + 0.08 * r(), k++) g[k % 6 ? 'lineTo' : 'moveTo'](x * ppm, h - (k % 2 ? y0 + (y1 - y0) * 0.4 * r() : y1 - (y1 - y0) * 0.4 * r()) * ppm);
      g.stroke();
    };
    const posters = (a, b, y0, y1, seed) => { const r = dice(seed); for (let y = y0; y < y1 - 0.2; y += 0.42) for (let x = a; x < b - 0.15; x += 0.33) if (r() > 0.2) box(x, Math.min(b, x + 0.29), y, y + 0.38, ['#c9c4bd', '#b9aeb0', '#a9b0b4', '#b5473f', '#d2cdc2'][Math.floor(r() * 5)]), box(x + 0.04, Math.min(b, x + 0.24), y + 0.2, y + 0.24, '#5a5556'); };
    const text = (t, x, y, wid, face, size, col, weight) => says(g, t, x * ppm, h - y * ppm, wid * ppm, face, size * ppm, col, weight);
    const disc = (x, y, r, col, ry = r) => { (g.fillStyle = col), g.beginPath(), g.ellipse(x * ppm, h - y * ppm, r * ppm, ry * ppm, 0, 0, 7), g.fill(); };
    paint({ box, shutter, fat, scrawl, posters, text, disc });
  }];
};
const cooler = (f, u, y) => [f, u, u + 0.85, y, y + 0.62, 0, 0.36, 0xcfcdc6];
const windows = (f, u0, u1, n, gf, fh, from = 1) => Array.from({ length: n + 1 - from }, (_, i) => i + from).map((k) => [f, u0, u1, gf + fh * (k - 1), gf + fh * k - 0.02, 0.04, WINDOW, 0, 1, k]);

// Shared by three houses, and the builder looks for a picture only in the house that hangs it.
const TURN = wall(3.8, 2.7, 27, '#a4492c', ({ shutter, fat, scrawl }) => { shutter(0.5, 3.1, 0, 2.4, '#8e8b85', '#66645f'), fat(0.6, 3, 0.3, 1.9, '#d8b23a', '#4b1f1c', 41), scrawl(0.1, 3.7, 2.4, 2.65, '#e0d7cc', 42); });

// 3156: Tonerworld, Πλαίσιο, the arcade of Σουλτάνη
const TR = [[-24.8, 3.9, 1], [-10, 6.9, 1], [-10.8, 10.7, 1], [-7.1, 11.5, 1], [-11, 30.7, 0], [-18.2, 29.3, 0], [-17.5, 25.6, 0], [-20, 25.1, 0], [-19.5, 22.8, 0], [-21.9, 22.4, 0], [-21.3, 19.1, 0], [-27.6, 17.8, 0]];
const [tS, tC, tD] = [long(TR, 0), long(TR, 2), long(TR, 3)], SHELL = 0xd8cbb8, SLAB = 0xd9d2c6, POST = 0xbdb2a2;
const toner = {
  name: 'stournari-zaimi toner', at: AT, seed: 3156, levels: 7, gf: 4.8, fh: 3.05, back: 1, first: 1, paint: SHELL, slab: [0.24, SLAB], worn: 0.3,
  flats: { rail: 'ornate', iron: 0x37322f, cloth: false }, ring: TR,
  frames: { S: { wall: 0 }, C: { wall: 1 }, B: { wall: 2 }, D: { wall: 3 }, A: { wall: 3, from: [0, -tC], to: [tD, -tC] }, end: { wall: 3, from: [0, 0], to: [0, -tC] } },
  storeys: { 0: [[11.9, 'flats'], [tS, 'blind']], 1: [[long(TR, 1), 'blind']], 2: [[tC, 'blind']], 3: [[2.4, 'blind'], [9.4, 'flats'], [16, 'blind'], [tD, 'flats']] },
  plain: [['S', 0, null, -0.8, 4.8, 0, 0x8d857b], ['C', 0, null, -0.8, 4.8, 0, 0xa59a8c], ['A', 0, null, -0.8, 4.8, 0, 0x6f675d], ['end', 0, null, -0.8, 4.8, 0, 0x968b7d]],
  panes: [...windows('S', 12.4, 14.6, 6, 4.8, 3.05), ...windows('C', 0.8, 3, 6, 4.8, 3.05), ...windows('B', 0.8, 3, 6, 4.8, 3.05), ...windows('D', 11.3, 13.8, 6, 4.8, 3.05), ['A', 11, 12.8, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ['S', 0, 3.1, 3.02, 4.3, 0, 0.26, 0xdfe2e2], ['S', 3.5, 6.8, 3.25, 3.65, 0, 0.45, 0x9a9b98], ['S', 7.1, 13.9, 2.92, 4.08, 0, 0.3, 0xd9d9d6], ['S', 7.1, 13.9, 4.12, 4.72, 0, 0.06, 0x5d534b],
    ...[4.2, 4.35, 4.5, 4.65].map((y) => ['S', 7.1, 13.9, y, y + 0.05, 0.06, 0.12, 0x8b7f73]), cooler('S', 3.6, 3.9), cooler('S', 14.05, 3.55), cooler('S', 14.05, 2.88),
    ...[[0, 0.4], [5.3, 5.85], [8.9, 9.4], [13.7, 14.3], [16.4, 17.2], [tD - 0.55, tD]].map(([a, z]) => ['D', a, z, -0.8, 4.8, -0.55, 0, POST]), ['D', 0, tD, 4.35, 4.8, -0.3, 0, SHELL], ['B', 0, tC, 4.36, 4.8, -0.3, 0, SHELL],
    ...[2, 3, 4, 5, 6].map((k) => ['D', 9.45, 15.95, 1.67 + 3.05 * k, 1.8 + 3.05 * k, 0, 0.07, SLAB]),
  ],
  floors: [['D', [[0, 0], [tD, 0], [tD, -tC], [0, -tC]], 4.78, false, 0x8f867a]],
  boards: [['S', 0.02, 7, 0, 3, 0.06, 'stournari-zaimi west'], ['S', 7.02, tS - 0.05, 0, 2.88, 0.06, 'stournari-zaimi east'], ['S', 0, 3.1, 3.02, 4.3, 0.29, 'stournari-zaimi tonerworld', 0.12], ['S', 7.1, 13.9, 2.92, 4.08, 0.33, 'stournari-zaimi plaisio', 0.25],
    ['A', 0.3, tD - 0.1, 0, 3.7, 0.06, 'stournari-zaimi arcade'], ['C', 0.05, 3.85, 0, 2.7, 0.06, 'stournari-zaimi turn']],
  pictures: {
    'stournari-zaimi west': wall(6.98, 3, 37, '#5d4a40', ({ box, shutter, fat, scrawl }) => {
      box(0, 3.4, 0, 3, '#b5552f'), shutter(0.3, 3, 0.05, 2.55, '#9b9a96', '#6f6e6a'), fat(0.35, 3.1, 0.3, 2.3, '#b9b9b6', '#17161a', 5), scrawl(0, 0.3, 0.6, 2, '#5e2c20', 9), scrawl(3.05, 3.5, 0.5, 2.6, '#d9d2c8', 6);
      box(3.55, 6.75, 0, 3, '#c04a26'), shutter(3.7, 5, 0.1, 2.9, '#9d9893', '#77726d'), shutter(5.12, 6.6, 0.1, 2.9, '#9d9893', '#77726d'), fat(3.7, 6.6, 0.3, 1.9, '#e3dedb', '#b3202c', 11), scrawl(3.8, 6.5, 2.1, 2.7, '#4d5964', 8);
      box(6.78, 7, 0, 3, '#3a8f92');
    }),
    'stournari-zaimi east': wall(tS - 7.07, 2.88, 37, '#77787a', ({ box, shutter, fat, scrawl, posters }) => {
      box(0, 0.35, 0, 2.88, '#3f9294'), shutter(0.5, 3.2, 0.05, 2.75, '#2f8f78', '#1f6555'), box(0.5, 3.2, 0.05, 0.9, '#4b5148'), fat(0.6, 3.1, 0.3, 2.1, '#77756f', '#17171a', 21), fat(1.7, 2.3, 0.3, 2.2, '#8b2f86', '#e8e4e4', 22);
      shutter(3.85, 6.5, 0.05, 2.75, '#a19f99', '#76746f'), fat(3.9, 6.4, 1.3, 2.2, '#a9a7a1', '#2b2a2b', 23), fat(3.9, 6.4, 0.15, 1.15, '#a9a7a1', '#2b2a2b', 24), scrawl(4, 6.3, 2.35, 2.6, '#dedbd3', 25);
      box(6.9, 8.1, 0, 2.88, '#5f5a56'), scrawl(6.95, 7.5, 0.3, 2.5, '#b5404a', 26), posters(7.5, 8, 0.4, 2.2, 27);
    }),
    'stournari-zaimi tonerworld': wall(3.1, 1.28, 85, '#e4e7e7', ({ box, text, disc }) => { box(0, 3.1, 0, 0.3, '#1f6f95'), disc(0.42, 0.88, 0.14, '#2d87ab', 0.09), text('Tonerworld', 1.75, 0.87, 2.3, 'plain', 0.4, '#2d87ab'), text('ΑΝΑΛΩΣΙΜΑ ΕΚΤΥΠΩΤΩΝ', 1.6, 0.5, 2.5, 'plain', 0.17, '#5d6c73', 400), text('www.tonerworld.gr', 1.6, 0.15, 2.4, 'plain', 0.22, '#eef3f4'); }),
    'stournari-zaimi plaisio': wall(6.8, 1.16, 68, '#e8e8e5', ({ text, disc }) => { text('πλαισιο', 2.55, 0.62, 4.1, 'plain', 1.02, '#17171a', 900), disc(5.7, 0.58, 0.5, '#d3202c'); }),
    'stournari-zaimi arcade': wall(tD - 0.4, 3.7, 24, '#4a443e', ({ box, shutter, fat, scrawl }) => {
      shutter(0.5, 3.2, 0, 2.8, '#6d6559', '#4a443c'), fat(0.6, 3.1, 0.4, 2, '#a83b2b', '#c7a23a', 31); box(3.5, 8.5, 2.75, 3.4, '#b9b7a9'), scrawl(4.3, 7.3, 2.85, 3.3, '#6c7a3a', 32, 0.09);
      shutter(3.6, 8.4, 0, 2.7, '#5c5852', '#403d39'), fat(3.8, 8.2, 0.3, 1.9, '#4a2226', '#1c1a1c', 33); box(8.9, 10.4, 0, 2.8, '#26282a');
      shutter(13, 16, 0, 2.8, '#8a877f', '#65625c'), fat(13.1, 15.9, 0.4, 2.2, '#9a978f', '#2d2c2d', 34); box(16.4, 19, 0, 2.8, '#1f2f33'), fat(16.6, 18.9, 0.2, 1.4, '#c0552c', '#24201f', 35);
    }),
    'stournari-zaimi turn': TURN,
  },
  street: [['clear', 'S', 0.1, 3.4, 1.5, 'tree'], ['clear', 'S', 7.6, 3.3, 1.5, 'tree'], ['clear', 'S', 15.1, 3.2, 1.5, 'tree'], ['mulberry', 'S', 0.7, 2.4, 0.9], ['mulberry', 'S', 6.6, 2.3, 1.25], ['mulberry', 'S', 11.6, 2.5, 1.3], ['mulberry', 'D', 6.3, 1.2, 1.1], ['mulberry', 'D', 10.8, 1.2, 0.65]],
};

// 3163: the café with the oval sign, the copy shop Spot on the corner, the electrician
const SR = [[0.6, 8.9, 1], [16.9, 12.1, 0], [14.9, 23.3, 0], [-1.5, 20.4, 1]];
const [sS, sD] = [long(SR, 0), long(SR, 3)], FLESH = 0xcdb9a3, RIM = 0xd3c3b0, sf = [0, 1, 2, 3].map((k) => 3.5 + 3 * k);
const spot = {
  name: 'stournari-zaimi spot', at: AT, seed: 3163, levels: 6, gf: 3.5, fh: 3, back: 1, first: 1, paint: FLESH, slab: [0.24, RIM], worn: 0.35, flats: { rail: 'wall', iron: RIM, cloth: false },
  ring: SR, frames: { S: { wall: 0 }, D: { wall: 3 } },
  storeys: { 0: [[3.3, 'blind'], [10, 'flats'], [sS, 'flats']], 3: [[2.5, 'flats'], [5.6, 'blind'], [9.8, 'flats'], [sD, 'blind']] },
  plain: [['S', 0, null, -0.8, 3.5, 0, 0xc4b19c], ['D', 0, null, -0.8, 3.5, 0, 0xab9c8a]],
  panes: [...windows('S', 0.4, 2.8, 4, 3.5, 3), ...sf.map((y, k) => ['D', 2.75, 5.35, y + 0.95, y + 2.6, 1.09, WINDOW, 0, 1, k + 1])],
  // The bay of every storey stands out as far as the balconies on both sides of it.
  boxes: [...sf.map((y) => ['D', 2.5, 5.6, y - 0.22, y + 2.78, 0, 1.05, FLESH]), cooler('S', -0.1, 2.85), ['D', 0.1, 1.7, 2.6, 3.2, 0, 0.14, 0x2b2a2b], ['D', 7.9, 10.2, 2.5, 3, 0, 0.16, 0xc7662c]],
  boards: [['S', 0.02, 5.6, 0, 3.4, 0.06, 'stournari-zaimi cafe'], ['S', 5.6, sS - 0.02, 0, 3.2, 0.06, 'stournari-zaimi shutters'], ['D', 0.02, 5.8, 0, 3.25, 0.06, 'stournari-zaimi copies'], ['D', 5.8, sD - 0.02, 0, 3.25, 0.06, 'stournari-zaimi electric'],
    ['D', 0.1, 1.7, 2.6, 3.2, 0.17, 'stournari-zaimi spot'], ['D', 7.9, 10.2, 2.5, 3, 0.19, 'stournari-zaimi volt']],
  pictures: {
    'stournari-zaimi cafe': wall(5.58, 3.4, 48, '#c9b8a4', ({ box, scrawl, text, disc }) => {
      box(0.1, 0.65, 0.05, 1.7, '#1d1c1e'), scrawl(0.15, 0.6, 0.3, 1.5, '#a9a03c', 51), scrawl(0, 0.7, 1.8, 2, '#a3254c', 52); box(1, 1.85, 0.02, 2.45, '#4d2420'), box(1.1, 1.75, 1.2, 2.3, '#2c1b1a'), box(1.32, 1.58, 0.5, 0.95, '#c9c4bb');
      for (const [a, b] of [[2.1, 3.55], [4.1, 5.2]]) box(a, b, 0.78, 2.5, '#6a3323'), box(a + 0.09, b - 0.09, 0.87, 2.41, '#1b1f22'), box(a + 0.3, b - 0.5, 1.4, 1.75, '#39434a');
      box(2.2, 2.37, 1.2, 1.45, '#c57a2c'), box(4.6, 4.8, 0.9, 1.1, '#cfcac0'), scrawl(2.1, 3.3, 0.15, 0.7, '#232224', 53, 0.07);
      disc(2.95, 2.93, 1.25, '#26272a', 0.36), text('Γευστικόν', 2.95, 2.93, 2, 'comic', 0.42, '#cfd0cc'), scrawl(2.5, 3.3, 3.14, 3.2, '#a8aaa8', 54, 0.02), scrawl(2.5, 3.4, 2.64, 2.7, '#a8aaa8', 55, 0.02);
    }),
    'stournari-zaimi shutters': wall(sS - 5.62, 3.2, 30, '#8f8577', ({ box, shutter, fat, scrawl, posters }) => {
      box(0.2, 2.6, 0, 2.6, '#25262a'), scrawl(0.4, 2.4, 1.3, 2.1, '#c7a834', 61, 0.08), scrawl(0.3, 2.5, 0.7, 1, '#a93135', 62, 0.08), scrawl(0.4, 2.4, 0.15, 0.5, '#d1cdc4', 63);
      shutter(3.6, 6.4, 0, 2.7), fat(3.6, 6.5, 0.6, 2, '#dcdad6', '#1b1a1c', 64), shutter(6.8, 9.9, 0, 2.9), fat(6.7, 10, 1.4, 2.9, '#d6d4d0', '#1d1c1e', 65), fat(6.8, 9.8, 0.1, 1.2, '#c9c7c3', '#26252a', 66), posters(10.2, 10.9, 0.5, 2.4, 67);
    }),
    'stournari-zaimi copies': wall(5.78, 3.25, 37, '#8f867a', ({ box, shutter, fat, scrawl }) => {
      box(1.7, 5.8, 2.55, 3.2, '#c6c4bb'); for (const [x, y] of [[2, 3], [2, 2.86], [2, 2.72], [3.9, 3.02], [3.9, 2.88], [3.9, 2.74], [4.2, 2.62]]) scrawl(x, x + 1.4, y - 0.03, y + 0.03, '#77766f', 71 + Math.round(y * 9), 0.03);
      box(0.1, 0.9, 0, 2.5, '#6b655d'), shutter(1, 2.55, 0.9, 2.45, '#9a978f', '#74716a'), scrawl(1.1, 2.4, 1.2, 2.3, '#4b4a4c', 72); box(2.6, 3.7, 0.9, 2.5, '#3a3a3c'), fat(2.8, 3.5, 1, 2, '#cfcfcb', '#19191b', 73);
      box(3.9, 4.7, 0, 2.45, '#3c2a22'), box(4.05, 4.55, 1.1, 2.3, '#23201f'), scrawl(3.95, 4.65, 0.3, 1.1, '#c9c4bb', 74); fat(0.3, 3.7, 0.1, 0.8, '#bfc6cf', '#273e7d', 75), fat(0.8, 2.5, 0.8, 1.3, '#d3d3d0', '#3c4143', 76), fat(4.8, 5.8, 0.1, 0.6, '#d8c734', '#2a2a24', 77), scrawl(4.8, 5.7, 1.3, 2.4, '#262527', 78, 0.07);
    }),
    'stournari-zaimi electric': wall(sD - 5.82, 3.25, 37, '#a69785', ({ box, shutter, fat, scrawl }) => {
      box(0, 0.9, 1, 2.3, '#77736c'), scrawl(0.1, 0.8, 1.3, 2.1, '#d3d0c9', 81), fat(0.7, 2, 0.8, 1.9, '#c9c9c6', '#232326', 82), fat(0, 1.7, 0.1, 0.9, '#d7c231', '#1f6b86', 83), scrawl(0.2, 2, 2.4, 3, '#262426', 84, 0.06), scrawl(0.4, 1.8, 2.05, 2.25, '#a62c35', 85, 0.06);
      box(2.05, 4.35, 0, 2.5, '#6b655e'), shutter(2.15, 4.25, 0.05, 2.45, '#7b7974', '#4a4845'); for (let y = 0.15; y < 2.4; y += 0.16) for (let x = 2.25; x < 4.2; x += 0.16) box(x, x + 0.06, y, y + 0.06, '#b1aea7');
      fat(4.7, 5.4, 0.3, 2.2, '#2a2829', '#b9ab98', 86), scrawl(5.45, 5.8, 0.5, 2, '#a3404c', 87);
    }),
    'stournari-zaimi spot': wall(1.6, 0.6, 120, '#2b2a2b', ({ text }) => text('Spot', 0.8, 0.3, 1.2, 'plain', 0.42, '#c9c9c6')),
    'stournari-zaimi volt': wall(2.3, 0.5, 135, '#c7662c', ({ box, disc, text, scrawl }) => { box(0, 2.3, 0, 0.16, '#d3a83c'), disc(0.24, 0.3, 0.14, '#e8dfd0'), text('ΗΛΕΚΤΡΟΛΟΓΙΚΕΣ', 1.35, 0.35, 1.7, 'plain', 0.16, '#5c1f17'), text('ΕΓΚΑΤΑΣΤΑΣΕΙΣ', 1.35, 0.2, 1.7, 'plain', 0.12, '#5c1f17'), scrawl(0.5, 2.1, 0.05, 0.1, '#6b4a1f', 88, 0.02); }),
  },
  street: [['clear', 'S', 0.6, 3.5, 1.5, 'tree'], ['clear', 'S', 8.1, 3.4, 1.5, 'tree'], ['mulberry', 'S', 2.6, 2.6, 0.6], ['mulberry', 'S', 5.8, 2.7, 1.3]],
};

// 16996: Copy Cat
const CR = [[-16.8, -23, 0], [-10.9, -21.9, 0], [-11.3, -19.9, 0], [-1.3, -18, 1], [-3.2, -8.4, 1], [-19.1, -11.5, 0]], [cN, cZ] = [long(CR, 4), long(CR, 3)], ASH = 0xc0b8aa;
const copycat = {
  name: 'stournari-zaimi copycat', at: AT, seed: 16996, levels: 6, gf: 3.9, fh: 3.1, back: 1, first: 1, paint: ASH, slab: [0.24, 0xcfc8bb], worn: 0.4, flats: { rail: 'bars', iron: 0x9b968d, cloth: false },
  ring: CR, frames: { N: { wall: 4 }, Z: { wall: 3 } }, storeys: { 4: [[1.6, 'blind'], [10.4, 'flats'], [cN, 'blind']], 3: [[2.6, 'blind'], [cZ, 'flats']] },
  plain: [['N', 0, null, -0.8, 3.9, 0, 0x8d857a], ['Z', 0, null, -0.8, 3.9, 0, 0x978f83]],
  panes: [...windows('N', 13, 15, 4, 3.9, 3.1), ['N', 4.8, 6.6, 0, 2.7, 0.05, DOOR]], boxes: [['N', 7.4, 10.9, 2.62, 3.25, 0, 0.2, 0xb8372a], ['N', 11.5, 15.3, 2.62, 3.25, 0, 0.2, 0xb8372a]],
  boards: [['N', 7.3, 15.4, 0, 2.6, 0.06, 'stournari-zaimi cats'], ['N', 7.4, 10.9, 2.62, 3.25, 0.23, 'stournari-zaimi copycat', 0.1], ['N', 11.5, 15.3, 2.62, 3.25, 0.23, 'stournari-zaimi copycat', 0.1], ['N', 0.6, 4.4, 0, 2.6, 0.06, 'stournari-zaimi turn'], ['Z', 1, 4.8, 0, 2.6, 0.06, 'stournari-zaimi turn']],
  pictures: {
    'stournari-zaimi turn': TURN,
    'stournari-zaimi cats': wall(8.1, 2.6, 37, '#8b8378', ({ shutter, fat, scrawl, box }) => {
      shutter(0.25, 3.5, 0, 2.55, '#96948f', '#6d6b67'), fat(0.4, 3.4, 0.4, 2.2, '#8f8d96', '#1e1d22', 91), box(3.65, 4.15, 0.2, 2.5, '#9b8f82'), scrawl(3.65, 4.1, 0.3, 2.3, '#a7343b', 92);
      shutter(4.35, 7.9, 0, 2.55, '#2f8ea0', '#226d7c'), fat(4.6, 7.7, 0.5, 2.2, '#c9cdb4', '#16171a', 93);
    }),
    'stournari-zaimi copycat': wall(3.5, 0.63, 110, '#c23a2b', ({ text, disc }) => { text('COPY', 0.95, 0.32, 1.35, 'plain', 0.44, '#e6d8d0'), text('CAT', 2.65, 0.32, 1.1, 'plain', 0.44, '#e6d8d0'), disc(1.87, 0.3, 0.17, '#2b3a78', 0.13); }),
  },
  street: [['clear', 'N', -2.7, 3, 1.5, 'tree'], ['clear', 'N', 4.8, 3, 1.5, 'tree'], ['clear', 'N', 12.3, 2.9, 1.5, 'tree'], ['mulberry', 'N', -2.7, 3, 1.1], ['mulberry', 'N', 3.1, 3, 1.3], ['mulberry', 'N', 13.3, 3, 0.85], ...[9.5, 11.6, 14.9, 16].map((u) => ['bollard', 'N', u, 3.4])],
};

// 16995: round balconies over the shut computer shop, and the painted head round the corner
const OR = [[20.2, -19.1, 2], [19.2, -13.9, 2], [20.7, -13.6, 0], [19.1, -5.2, 1], [4.7, -7.9, 1], [7.2, -21.4, 0]], [oN, oW] = [long(OR, 3), long(OR, 4)], BUTTER = 0xdfceb2, LIP = 0xdccdb6, of = [0, 1, 2, 3].map((k) => 4 + 3.05 * k);
const oust = {
  name: 'stournari-zaimi round', at: AT, seed: 16995, levels: 6, gf: 4, fh: 3.05, back: 1, first: 1, paint: BUTTER, slab: [0.24, LIP], worn: 0.3, flats: { rail: 'bars', iron: 0xa8978a, cloth: false },
  ring: OR, frames: { N: { wall: 3 }, W: { wall: 4 }, r1: { wall: 4, from: [oW, 1.1], to: [oW + 0.78, 0.78] }, r2: { wall: 4, from: [oW + 0.78, 0.78], to: [oW + 1.1, 0] } },
  storeys: { 3: [[6.4, 'flats', { deep: 1.1 }], [oN, 'blind']], 4: [[5.7, 'flats', { deep: 1.1 }], [7.6, 'blind'], [oW, 'flats', { deep: 1.1 }]] },
  plain: [['N', 0, null, -0.8, 4, 0, 0x9a9085], ['W', 0, null, -0.8, 4, 0, 0xd6c3a5]],
  panes: [...windows('N', 7.2, 9.4, 4, 4, 3.05), ...windows('N', 11.2, 13.6, 4, 4, 3.05)],
  boxes: [['W', 6.7, oW, 3.2, 3.75, 0, 0.14, 0xaaa294], ['N', 0, 5.6, 3.2, 3.75, 0, 0.14, 0x8f877c], ['W', 1.6, 2.5, 2.7, 3.85, 0, 0.42, 0xcfcbc1], ['W', 0.35, 0.47, 0.3, 4, 0, 0.12, 0xd9d3c6], ['N', 5.7, 6.55, 3.05, 3.67, 0, 0.36, 0xcfcbc1]],
  rounds: of.map((y) => ['W', oW, 0, 1.1, y - 0.24, y, LIP, 0, 90]), rails: of.flatMap((y) => ['r1', 'r2'].map((f) => [f, 0, 0.84, y, 0.95, 0, 'bars', 0xa8978a])).concat([['W', -0.9, 0.5, -0.1, 0.95, 1.75, 'bars', 0x6f7371], ['W', 1.1, 2.8, -0.1, 0.95, 1.75, 'bars', 0x6f7371]]),
  boards: [['N', 0.02, oN - 0.02, 0, 3.18, 0.06, 'stournari-zaimi long'], ['W', 0.5, 6.7, 0, 3.4, 0.06, 'stournari-zaimi head'], ['W', 6.7, oW - 0.02, 0, 3.18, 0.06, 'stournari-zaimi maze']],
  pictures: {
    'stournari-zaimi long': wall(oN - 0.04, 3.18, 30, '#79726b', ({ box, shutter, fat, scrawl, posters }) => {
      posters(0, 0.6, 0.3, 2.6, 101), shutter(0.7, 2.6, 0, 3, '#34302f', '#1f1d1d'), fat(0.8, 2.4, 1.5, 2.6, '#d9d3cf', '#1b1719', 102), fat(0.8, 2.4, 0.2, 1.35, '#d9d3cf', '#a82436', 103);
      shutter(3, 5.6, 0, 3, '#85807b', '#5f5b57'), fat(3.1, 5.5, 0.4, 2.5, '#8d8580', '#b32239', 104), posters(5.7, 6.7, 0.5, 2.4, 105);
      box(6.8, 7.9, 0, 2.6, '#38332f'), posters(6.85, 7.85, 1, 2.1, 106), posters(8, 9, 0.6, 1.6, 107), box(9.1, 10.4, 1.3, 2.9, '#574f4a'), scrawl(9.1, 10.4, 1.6, 2.6, '#b06a78', 108, 0.07), posters(9.1, 10.5, 0.4, 1.25, 109);
      box(10.7, 12.1, 0, 2.6, '#8a8f8d'), posters(10.8, 12, 0.8, 1.9, 110), scrawl(10.7, 12.2, 2.65, 3, '#1d1b1c', 111, 0.09), box(12.4, 13.5, 1.2, 2.8, '#4d4743'), posters(12.3, 14.5, 0.4, 1.7, 112), scrawl(8, 10.4, 2.9, 3.1, '#29272a', 113, 0.07);
    }),
    'stournari-zaimi head': wall(6.2, 3.4, 43, '#cdb999', ({ box, shutter, fat, scrawl, disc }) => {
      shutter(0, 0.9, 1.6, 2.9, '#a59a88', '#7d7465'), scrawl(0.05, 0.85, 1.8, 2.6, '#8f2f33', 121, 0.06), fat(0, 0.9, 0.3, 1.3, '#4b3a78', '#d8d2de', 122);
      box(0.9, 2.95, 0.5, 2.45, '#1b1a1c'), disc(1.8, 1.6, 0.68, '#77777a', 1), disc(1.8, 1.72, 0.55, '#929295', 0.8); for (const x of [1.55, 2.05]) disc(x, 1.75, 0.16, '#d9d9d8', 0.12), disc(x, 1.74, 0.06, '#1a1a1c'), box(x - 0.2, x + 0.2, 1.93, 1.99, '#3a3a3d');
      disc(1.8, 1.45, 0.14, '#5b5b5e', 0.18), disc(1.8, 1.02, 0.3, '#1a1719', 0.22), box(1.62, 1.98, 1.13, 1.19, '#d5d3cf'), scrawl(2.5, 2.9, 1.5, 2.3, '#cfcdc8', 123, 0.03), disc(3, 0.95, 0.2, '#6a3f86', 0.45);
      shutter(3.1, 4.2, 1.6, 2.9, '#a59a88', '#7d7465'), scrawl(3.15, 4.15, 1.8, 2.5, '#2e2c2e', 124, 0.06); box(3.2, 4.2, 0.5, 1.2, '#1a191b'), disc(4.3, 1.1, 0.75, '#1a191b', 0.75), fat(3.6, 4.8, 0.6, 1.6, '#d3d1cd', '#1a191b', 125);
      fat(5, 6.1, 0.3, 2.6, '#c08b88', '#8b2a35', 126), scrawl(4.7, 6.1, 2.6, 3.2, '#232123', 127, 0.08), box(1, 2.6, 0.05, 0.42, '#3b3835'), box(3.2, 4.7, 0.05, 0.42, '#3b3835');
    }),
    'stournari-zaimi maze': wall(oW - 6.72, 3.18, 37, '#b9ab96', ({ box, shutter, fat, scrawl, posters }) => {
      const maze = (a, b) => { shutter(a, b, 0, 3.1, '#8d8c8a', '#5d5c5b'); for (let k = 0; k < 4; k++) box(a + 0.12 * (k + 1), b - 0.12 * (k + 1), 0.5 + 0.12 * k, 1.75 - 0.12 * k, k % 2 ? '#b9b8b5' : '#1b1b1d'); for (let x = a + 0.7; x < b - 0.6; x += 0.3) box(x, x + 0.13, 0.75, 1.55, '#b9b8b5'); };
      box(0.05, 3.3, 0, 3.15, '#8d4a35'), maze(0.18, 3.15), fat(0.4, 3, 1.95, 2.95, '#dedcd8', '#1c1c1e', 131), scrawl(1.4, 3, 1.75, 1.95, '#b0263a', 132, 0.07), scrawl(3.35, 3.65, 0.3, 2.7, '#7a3a78', 133, 0.06);
      box(3.7, 5.9, 0, 3.15, '#8d4a35'), maze(3.82, 5.78), fat(3.9, 5.7, 2.1, 2.9, '#8f9da4', '#1c1c1e', 134), posters(6.1, 6.95, 0.4, 2.9, 135);
    }),
  },
  street: [['clear', 'N', 7.7, 3.9, 1.5, 'tree'], ['clear', 'N', 15.2, 3.9, 1.5, 'tree'], ['clear', 'N', 22.7, 4, 1.5, 'tree'], ['mulberry', 'N', 2.8, 2.9, 1.4], ['mulberry', 'N', 11.1, 2.8, 1.3], ['mulberry', 'N', 20.2, 3.2, 1], ['mulberry', 'N', 24, 3.2, 1.2]],
};

// 3155: the arcade with the painted pillars and the old supermarket
const MR = [[14.9, 23.3, 0], [14.2, 27.6, 2], [12.1, 27.2, 2], [10.6, 36, 2], [12.9, 36.4, 2], [11.4, 44.4, 2], [5.8, 43.4, 2], [5.5, 45.4, 0], [0.6, 44.5, 0], [1, 42.5, 0], [-5.3, 41.4, 1], [-1.5, 20.4, 0]], mD = long(MR, 10), DEEP = 4.2, YELLOW = 0xd6caa8;
const market = {
  name: 'stournari-zaimi market', at: AT, seed: 3155, levels: 5, gf: 4.1, fh: 3, back: 1, first: 1, paint: YELLOW, slab: [0.24, 0xa59d90], worn: 0.35, flats: { rail: 'bars', iron: 0xb9b6ac, cloth: false }, ring: MR,
  frames: { D: { wall: 10 }, A: { wall: 10, from: [0, -DEEP], to: [15.7, -DEEP] }, end: { wall: 10, from: [0, 0], to: [0, -DEEP] }, far: { wall: 10, from: [15.7, -DEEP], to: [15.7, 0] } },
  storeys: { 10: [[8.4, 'flats'], [13.4, 'blind'], [15.7, 'flats'], [mD, 'blind']] },
  plain: [['D', 15.7, null, -0.8, 4.1, 0, 0xa9905a], ['A', 0, null, -0.8, 4.1, 0, 0x5a534b], ['end', 0, null, -0.8, 4.1, 0, 0x857a6c], ['far', 0, null, -0.8, 4.1, 0, 0x857a6c]],
  panes: [...[1, 2, 3].flatMap((k) => [8.7, 11.05].map((u) => ['D', u, u + 2.1, 1.95 + 3 * k, 3.6 + 3 * k, 0.94, WINDOW, 0, 1, 2])), ...[1, 2, 3].flatMap((k) => [16.1, 18.6].map((u) => ['D', u, u + 2.2, 2.2 + 3 * k, 3.7 + 3 * k, 0.04, WINDOW, 0, 1, 2]))],
  // The bay is a box because the game rolls an orange floor and bare brick for this house number, and only the wall itself takes them on.
  boxes: [['D', 8.4, 13.4, 4.1, 13.1, 0, 0.9, YELLOW], ...[[0, 0.6], [5.1, 5.65], [10.1, 10.65], [15.1, 15.7]].map(([a, z]) => ['D', a, z, -0.8, 4.1, -0.55, 0, 0xa89c89]), ['D', 0, 15.7, 3.4, 4.1, -0.3, 0, 0xb3a68f], ...[1, 2, 3].map((k) => ['D', 15.75, mD, 1.1 + 3 * k, 2.1 + 3 * k, 0, 0.35, 0xc98a5c])],
  floors: [['D', [[0, 0], [15.7, 0], [15.7, -DEEP], [0, -DEEP]], 4.08, false, 0x6f675c]],
  boards: [['A', 0.1, 15.6, 0, 3.3, 0.06, 'stournari-zaimi super'], ...[0.03, 5.12, 10.12, 15.15].map((u) => ['D', u, u + 0.5, 0, 2.3, 0.03, 'stournari-zaimi pillar']), ['D', 16, 19.8, 0, 2.7, 0.06, 'stournari-zaimi turn']],
  pictures: {
    'stournari-zaimi turn': TURN,
    'stournari-zaimi super': wall(15.5, 3.3, 27, '#4d4740', ({ box, shutter, fat, text }) => {
      shutter(0.4, 3.4, 0, 2.8, '#6b655e', '#47433e'), fat(0.5, 3.3, 0.3, 1.8, '#8d4038', '#241f20', 151), shutter(3.7, 6.6, 0, 2.8, '#6b6863', '#494643'), fat(3.8, 6.5, 0.3, 2.2, '#8b8984', '#242325', 152);
      shutter(6.9, 9.6, 0, 2.6, '#5d5953', '#3d3a37'), fat(7, 9.5, 0.3, 2, '#77736d', '#1f1e20', 153), box(8.4, 10.8, 2.65, 3.15, '#b4301f'), text('SUPER MARKET', 9.6, 2.9, 2.2, 'plain', 0.36, '#e2b83d');
      shutter(9.9, 12, 0, 2.6, '#b8a05a', '#8d7a42'), fat(10, 11.9, 0.2, 2.4, '#d6b84c', '#3a1d1c', 154), box(12.2, 13.2, 0, 2.7, '#1d1f21'), box(13.4, 15.2, 0, 2.7, '#b5522b'), fat(13.5, 15.1, 0.2, 2.5, '#d9b65a', '#5b2420', 155);
    }),
    'stournari-zaimi pillar': wall(0.5, 2.3, 60, '#a89c89', ({ box, scrawl }) => { box(0, 0.5, 0, 0.9, '#a02c2e'), box(0, 0.5, 0.9, 1.3, '#c6a043'), box(0, 0.5, 1.3, 1.65, '#4c9490'), scrawl(0, 0.5, 0.2, 0.75, '#d8cfc6', 161, 0.05), scrawl(0, 0.5, 1.7, 2.2, '#37424f', 162, 0.05); }),
  },
  street: [['mulberry', 'D', 20, 1.1, 0.7]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_21': { 3156: toner, 3163: spot, 16996: copycat, 16995: oust }, '17_22': { 3155: market } };
