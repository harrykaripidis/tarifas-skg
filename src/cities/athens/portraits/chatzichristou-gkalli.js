// Χατζηχρήστου with Ροβέρτου Γκάλλι, Μητσαίων and Καβαλλότι. Measured on Mapillary 1281466653996393, 754189317685879, 820964070685402, 1496131138099392, 1355959619646202, 25053416687649727, 808599722062394 (November 2025),
// and on 332946995392951, 6744658135628557, 1194700531358352 (February 2022), 3300287250253846, 631148344857868 (July 2022) for what trees and cars hid later.
// The positions of the cameras are some metres off along Μητσαίων, so there the map gives the walls and the photos only the spacing of the windows.
import { ground, says } from './draw.js';

const AT = [-641, 820];
const range = (n) => [...Array(n).keys()];

/** Two leaves of louvres in a plastered surround. */
const shutters = (edge, leaf, dark) => (g, w, h) => {
  ground(g, w, h, edge); const a = w * 0.17, t = h * 0.09, b = w - 2 * a, H = h - t - 6;
  (g.fillStyle = 'rgba(60,50,40,.35)'), g.fillRect(a - 3, t - 3, b + 6, H + 6), (g.fillStyle = leaf), g.fillRect(a, t, b, H);
  (g.fillStyle = dark); for (const x of [a + b * 0.08, a + b * 0.56]) for (const [y0, y1] of [[0.05, 0.47], [0.53, 0.95]]) for (let y = t + H * y0; y < t + H * y1; y += 6) g.fillRect(x, y, b * 0.36, 3);
  g.fillRect(w / 2 - 1, t, 3, H);
};
/** Shutters folded back, a casement with curtains behind it. */
const casement = (edge, leaf, sash) => (g, w, h) => {
  ground(g, w, h, edge); const a = w * 0.13, t = h * 0.08, b = w - 2 * a, H = h - t - 6, s = b * 0.17;
  (g.fillStyle = leaf), g.fillRect(a, t, b, H), (g.fillStyle = 'rgba(20,25,25,.35)'); for (let y = t + 4; y < t + H; y += 6) g.fillRect(a + 2, y, s - 4, 2), g.fillRect(a + b - s + 2, y, s - 4, 2);
  const x = a + s, c = b - 2 * s; (g.fillStyle = sash), g.fillRect(x, t, c, H);
  for (const k of [0, 1]) { const p = x + 5 + (k * c) / 2, q = c / 2 - 9; (g.fillStyle = '#3b4347'), g.fillRect(p, t + 6, q, H * 0.2), g.fillRect(p, t + H * 0.26, q, H * 0.7), (g.fillStyle = 'rgba(225,218,200,.55)'), g.fillRect(p + (k ? q * 0.45 : 0), t + H * 0.26, q * 0.55, H * 0.7); }
};
const door = (edge, leaf, dark) => (g, w, h) => {
  ground(g, w, h, edge); const a = w * 0.17, t = h * 0.06, b = w - 2 * a; (g.fillStyle = leaf), g.fillRect(a, t, b, h - t);
  (g.fillStyle = '#2c3335'), g.fillRect(a + 6, t + 6, b - 12, h * 0.2); (g.strokeStyle = leaf), (g.lineWidth = 1.5), g.beginPath(); for (let k = -4; k < 14; k++) g.moveTo(a + k * 9, t + 6), g.lineTo(a + k * 9 + 40, t + h * 0.2), g.moveTo(a + k * 9 + 40, t + 6), g.lineTo(a + k * 9, t + h * 0.2); g.save(), g.rect(a, t, b, h * 0.21), g.clip(), g.stroke(), g.restore();
  for (const x of [a + b * 0.09, a + b * 0.57]) (g.fillStyle = '#39434a'), g.fillRect(x, h * 0.34, b * 0.34, h * 0.27), (g.fillStyle = dark), g.fillRect(x, h * 0.65, b * 0.34, h * 0.12), g.fillRect(x, h * 0.81, b * 0.34, h * 0.13);
  (g.fillStyle = dark), g.fillRect(w / 2 - 1, h * 0.27, 3, h * 0.73);
};
const grille = (edge) => (g, w, h) => { ground(g, w, h, edge), (g.fillStyle = '#2f3636'), g.fillRect(w * 0.1, h * 0.1, w * 0.8, h * 0.8), (g.fillStyle = '#8b9190'); for (let k = 0; k <= 9; k++) g.fillRect(w * (0.08 + 0.092 * k), h * 0.03, 4, h * 0.94); g.fillRect(w * 0.05, h * 0.2, w * 0.9, 4), g.fillRect(w * 0.05, h * 0.78, w * 0.9, 4); };
/** An arched window of the white house: the corners above the arch are wall. */
const arch = (g, w, h) => {
  ground(g, w, h, '#e4e9ee'); const form = (a, col) => { g.beginPath(), g.moveTo(a, h), g.lineTo(a, w / 2 + 4), g.arc(w / 2, w / 2 + 4, w / 2 - a, Math.PI, 0), g.lineTo(w - a, h), (g.fillStyle = col), g.fill(); };
  form(4, '#a9b1ba'), form(10, '#eef1f4'), form(24, '#8f979d'), form(31, '#eceeee'), form(37, '#414a51');
  (g.fillStyle = '#eceeee'), g.fillRect(w / 2 - 4, 30, 8, h), g.fillRect(30, h * 0.36, w - 60, 7), (g.fillStyle = 'rgba(225,220,205,.45)'), g.fillRect(38, h * 0.4, 16, h * 0.6), g.fillRect(w - 54, h * 0.4, 16, h * 0.6);
};
const rubble = (g, w, h) => { ground(g, w, h, '#9b8878'); let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let y = 0; y < h; y += 17) for (let x = -20 * r(); x < w;) { const a = 16 + 26 * r(); (g.fillStyle = ['#a88f7c', '#8d7565', '#b7a08c', '#97806f', '#a5806c'][Math.floor(5 * r())]), g.fillRect(x + 1, y + 1 + 2 * r(), a - 2, 13 + 2 * r()), (x += a); } };
const gate = (g, w, h) => { ground(g, w, h, '#454a45'), (g.fillStyle = '#7f8789'), g.fillRect(4, h * 0.66, w - 8, h * 0.33), (g.strokeStyle = '#aeb4b2'), (g.lineWidth = 2), g.beginPath(); for (let x = -h; x < w; x += 15) g.moveTo(x, 0), g.lineTo(x + h * 0.66, h * 0.66), g.moveTo(x + h * 0.66, 0), g.lineTo(x, h * 0.66); g.stroke(), (g.fillStyle = '#6d7576'), g.fillRect(w / 2 - 3, 0, 6, h); };
const trellis = (g, w, h) => { ground(g, w, h, '#c49a48'), (g.strokeStyle = '#4b3526'), (g.lineWidth = 3), g.beginPath(); for (let x = -h; x < w; x += 24) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(), g.strokeRect(2, 2, w - 4, h - 4); };
const showcase = (g, w, h) => { ground(g, w, h, '#3b2a1f'); for (const k of [0, 1]) { const x = 7 + (k * w) / 2; (g.fillStyle = '#a7a9a0'), g.fillRect(x, 7, w / 2 - 13, h - 14); for (let i = 0; i < 24; i++) (g.fillStyle = ['#4a4d50', '#7c5a39', '#dcd8cb', '#6b7f86'][i % 4]), g.fillRect(x + 6 + (i % 6) * 13, 14 + Math.floor(i / 6) * 22, 7, 11); } };
const scrawl = (back, ink, n) => (g, w, h) => { ground(g, w, h, back), (g.fillStyle = ink); for (let k = 0; k < n; k++) for (let x = w * 0.1, i = 0; x < w * 0.82; x += 9 + ((i * 5) % 7), i++) g.fillRect(x, h * ((k + 0.32) / n), 6 + ((i * 3) % 5), (h / n) * 0.34); };
const kavalloti = (g, w, h) => { ground(g, w, h, '#24509c'), (g.strokeStyle = '#e8ecf2'), (g.lineWidth = 2), g.strokeRect(3, 3, w - 6, h - 6); says(g, 'ΟΔΟΣ', w / 2, h * 0.21, w, 'plain', h * 0.17, '#f2f4f7'), says(g, 'ΚΑΒΑΛΛΟΤΙ', w / 2, h * 0.5, w * 0.86, 'plain', h * 0.25, '#f2f4f7'), says(g, 'KAVALLOTI', w / 2, h * 0.79, w * 0.86, 'plain', h * 0.2, '#f2f4f7'); };

/** The joints drawn in the plaster of all these fronts. */
const joints = (f, u0, u1, y0, y1, step, col) => range(Math.floor((y1 - y0) / step)).map((k) => [f, u0, u1, y0 + step * (k + 0.5), y0 + step * (k + 0.5) + 0.04, 0, 0.02, col]);
/** A balcony is a slab on consoles; the railing goes round, so its ends get a top bar and a post. */
const slab = (f, a, z, y, o, col, iron) => [[f, a, z, y - 0.2, y, 0, o, col], [f, a + 0.15, a + 0.4, y - 0.6, y - 0.2, 0, o * 0.7, col], [f, z - 0.4, z - 0.15, y - 0.6, y - 0.2, 0, o * 0.7, col],
  ...[a + 0.03, z - 0.07].flatMap((u) => [[f, u, u + 0.04, y + 0.9, y + 0.95, 0, o - 0.05, iron], [f, u, u + 0.04, y + 0.1, y + 0.14, 0, o - 0.05, iron], ...[0.3, 0.6].map((k) => [f, u, u + 0.03, y, y + 0.92, o * k, o * k + 0.03, iron])])];
const bars = (f, a, z, y, o, iron) => [f, a + 0.03, z - 0.03, y, 0.95, o - 0.05, 'bars', iron];
const windows = (f, us, half, y0, y1, name, o = 0.06) => us.map((u) => [f, u - half, u + half, y0, y1, o, name]);
const hoods = (f, us, half, y, col) => us.map((u) => [f, u - half, u + half, y, y + 0.16, 0, 0.22, col]);

const CREAM = 0xecdcb9, JOINT = 0xcbb791, TRIM = 0xe9e6de, GREY = 0xb5b4af, TILE = 0xa9583a, IRON = 0x7d8482;
const M5 = [1.5, 5, 8.6], N4 = [1.85, 4.1, 6.35];
const tiled = {
  name: 'chatzichristou-gkalli tiled',  cloths: [], glows: [], at: AT, seed: 10282, levels: 2, gf: 5.6, fh: 3.9, back: 0, first: 9, paint: CREAM, slab: [0.2, TRIM],
  ring: [[6.7, -17, 2], [12.8, -15, 2], [12.4, -13.8, 2], [15.6, -12.6, 1], [12.27, -2.83, 1], [4.53, -5.54, 1]],
  frames: { E: { wall: 3 }, N: { wall: 4 }, M: { wall: 5 }, G: { wall: 4, from: [8.2, 0.02], to: [12, 0.02] }, H: { wall: 4, from: [12, 0.02], to: [12, -10.2] } },
  storeys: { 3: [[10.32, 'blind']], 4: [[8.2, 'blind']], 5: [[11.66, 'blind']] },
  panes: [],
  plain: [['E', 0, null, -0.8, 5.6, 0, CREAM], ['N', 0, null, -0.8, 5.6, 0, CREAM], ['M', 0, null, -0.8, 5.6, 0, CREAM]],
  boxes: [
    ...[['M', 11.66], ['N', 8.2], ['E', 10.32]].flatMap(([f, L]) => [
      [f, 0, L, -0.8, 0.55, 0, 0.1, 0xc9b48f], [f, 0, L, 0.55, 1.8, 0, 0.07, GREY], [f, 0, L, 1.8, 2, 0, 0.13, TRIM], [f, 0, L, 5.5, 5.8, 0, 0.14, TRIM], [f, 0, L, 8.85, 9.3, 0, 0.12, TRIM], [f, 0, L, 9.3, 9.5, 0, 0.35, TRIM],
      // the game raises a flat parapet here: courses of tiles, each a little farther back, hide it
      [f, -0.4, L + 0.4, 9.5, 9.68, -0.5, 0.5, TILE], [f, -0.28, L + 0.28, 9.68, 9.92, -0.5, 0.36, 0xa1533a], [f, -0.16, L + 0.16, 9.92, 10.2, -0.5, 0.22, 0xb0634a], [f, -0.05, L + 0.05, 10.2, 10.56, -0.5, 0.08, TILE],
      ...joints(f, 0.45, L - 0.45, 2, 5.5, 0.42, JOINT), ...joints(f, 0.45, L - 0.45, 5.8, 8.85, 0.42, JOINT), [f, 0, 0.45, 2, 8.85, 0, 0.05, TRIM], [f, L - 0.45, L, 2, 8.85, 0, 0.05, TRIM], [f, 0, L, 1.15, 1.19, 0, 0.09, 0x8f8e89]]),
    ...hoods('M', [1.5, 8.6], 0.85, 4.95, TRIM), ...hoods('M', [5], 1, 5.05, TRIM), ...hoods('M', M5, 0.8, 8.2, TRIM), ...hoods('N', N4, 0.72, 4.95, TRIM), ...hoods('N', N4, 0.72, 8.2, TRIM),
    ['M', 4.1, 5.9, -0.8, 0.3, 0, 0.7, 0xc4c0b6], ['M', 4.2, 5.8, 0.3, 0.6, 0, 0.4, 0xc4c0b6],
    ...slab('N', 0.95, 2.75, 5.8, 0.85, TRIM, IRON), ...slab('N', 5.45, 7.25, 5.8, 0.85, TRIM, IRON),
    // the garden beside the house: rubble wall with a gate, railing on top farther on
    ['G', 0, 0.5, -0.8, 2.7, -0.4, 0, 0x9b8878], ['G', 2, 3.8, -0.8, 2.7, -0.4, 0, 0x9b8878], ['G', 0.5, 2, 2.6, 2.75, -0.2, 0, 0x55595a], ['H', 0, 10.2, -0.8, 2.2, -0.4, 0, 0x9b8878], ['H', 0, 10.2, 2.2, 2.32, -0.45, 0.05, 0xb9b3a8],
    // the bus shelter
    ['N', 8.4, 11.4, 2.35, 2.5, 1.5, 3, 0x3a3d3f], ...[8.45, 11.27].flatMap((u) => [['N', u, u + 0.08, -0.1, 2.35, 1.55, 1.63, 0x2b2d2f], ['N', u, u + 0.08, -0.1, 2.35, 2.75, 2.83, 0x2b2d2f]]), ['N', 9.1, 10.9, 0.42, 0.5, 1.7, 2.05, 0x2b2d2f], ['N', 8.42, 8.56, 0.3, 2.2, 1.65, 2.75, 0x7d958b],
    // the brown signpost at the corner
    ['N', -0.6, 0.9, 2.2, 2.5, 3.96, 4, 0x5f3a22],
  ],
  rounds: [['N', 0.15, 3.9, 0.05, -0.2, 2.6, 0x8a8d8e]],
  rails: [bars('N', 0.95, 2.75, 5.8, 0.85, IRON), bars('N', 5.45, 7.25, 5.8, 0.85, IRON), ['N', 1.1, 2.6, 2.05, 0.9, 0.3, 'ornate', IRON], ['N', 5.6, 7.1, 2.05, 0.9, 0.3, 'ornate', IRON], ['N', 8.55, 11.25, 0.3, 1.9, 1.58, 'glass', 0x9fb0ac], ['H', 0.1, 10.1, 2.32, 1.3, -0.2, 'bars', 0x2c2e30]],
  boards: [...windows('M', [1.5, 8.6], 0.72, 2.6, 4.95, 'tiled shut'), ...windows('M', M5, 0.68, 6.05, 8.2, 'tiled shut'), ['M', 4.15, 5.85, 0.6, 5.05, 0.06, 'tiled door'],
    ...windows('N', [4.1], 0.62, 2.6, 4.95, 'tiled shut'), ...windows('N', [1.85, 6.35], 0.62, 2.05, 4.95, 'tiled shut'), ...windows('N', N4, 0.62, 5.85, 8.2, 'tiled shut'), ...windows('E', [2.5, 6.5], 0.65, 2.6, 4.95, 'tiled shut'), ...windows('E', [2.5, 6.5], 0.65, 6.05, 8.2, 'tiled shut'),
    ...windows('N', N4, 0.45, 0.75, 1.65, 'tiled cellar', 0.11), ...windows('M', [1.5, 8.6], 0.5, 0.75, 1.6, 'tiled cellar', 0.11), ['M', 9.7, 10.4, 0.6, 1.75, 0.12, 'poster'],
    ['G', 0.5, 2, 0, 2.6, -0.1, 'gate'], ['G', 2, 3.8, 0, 2.7, 0.03, 'rubble'], ['H', 0, 5.1, 0, 2.2, 0.03, 'rubble'], ['H', 5.1, 10.2, 0, 2.2, 0.03, 'rubble'], ['N', -0.55, 0.85, 2.23, 2.47, 4.03, 'brown']],
  pictures: { 'tiled shut': [140, 240, shutters('#e9e6de', '#8f9a9c', '#6a7578')], 'tiled door': [180, 440, door('#e9e6de', '#8d9797', '#667071')], 'tiled cellar': [100, 90, shutters('#d8d5cd', '#8f9a9c', '#6a7578')], poster: [70, 110, (g, w, h) => { ground(g, w, h, '#dcdad4'), (g.fillStyle = '#26262a'), g.beginPath(), g.ellipse(w / 2, h * 0.45, w * 0.32, h * 0.33, 0, 0, 7), g.fill(), (g.strokeStyle = '#dcdad4'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.4, h * 0.4, 9, 0, 5), g.arc(w * 0.6, h * 0.55, 8, 2, 7), g.stroke(); }], gate: [150, 260, gate], rubble: [420, 200, rubble], brown: [180, 32, scrawl('#5f3a22', '#e6dccb', 2)] },
  street: [['clear', 'M', 12.7, 10.7, 2, 'tree'], ['clear', 'N', 9, 8.2, 2, 'tree'], ['clear', 'N', 12.5, 3, 3, 'tree'], ['mulberry', 'N', 7.4, 3.5, 0.85], ['mulberry', 'E', 2.6, 1.9, 0.8], ['mulberry', 'E', 8, 1.9, 0.9], ['mulberry', 'M', 3, 1.9, 0.5], ['basket', 'N', 6.6, 3.4]],
};

const SAND = 0xecd8b4, SEAM = 0xc9b08a, PALE = 0xe3ddd0, GREENISH = 0x6f7f79;
const K4 = [1.8, 4.6, 7.5, 10.3], R3 = [2.1, 5.8, 9.6];
const crown = (f, L) => [[f, 0, L, 9.05, 9.4, 0, 0.12, 0xc3c6cc], [f, 0, L, 9.4, 9.72, 0, 0.45, PALE], [f, 0, L, 9.72, 9.92, -0.25, 0.22, PALE], [f, 0, L, 9.92, 10.5, -0.22, 0.03, 0x9a5f4a], [f, 0, L, 10.5, 10.68, -0.27, 0.22, PALE],
  ...range(5).map((k) => [f, ((L - 0.9) * k) / 4, ((L - 0.9) * k) / 4 + 0.9, 9.9, 10.85, -0.3, 0.28, SAND]), ...range(4).flatMap((k) => range(8).map((i) => [f, ((L - 0.9) * k) / 4 + 1 + i * (((L - 0.9) / 4 - 0.9) / 8), ((L - 0.9) * k) / 4 + 1.12 + i * (((L - 0.9) / 4 - 0.9) / 8), 9.92, 10.5, 0.03, 0.17, 0xe0a88e]))];
const parapet = {
  name: 'chatzichristou-gkalli parapet',  cloths: [], glows: [], at: AT, seed: 13718, levels: 2, gf: 5.3, fh: 4.4, back: 0, first: 9, paint: SAND, slab: [0.2, PALE],
  ring: [[15, 23.7, 2], [2.8, 21.4, 1], [5.3, 9.8, 1], [16.4, 13.3, 1]],
  frames: { K: { wall: 1 }, R: { wall: 2 }, S: { wall: 3 } },
  storeys: { 1: [[11.87, 'blind']], 2: [[11.64, 'blind']], 3: [[10.49, 'blind']] },
  panes: [],
  plain: [['K', 0, null, -0.8, 5.3, 0, SAND], ['R', 0, null, -0.8, 5.3, 0, SAND], ['S', 0, null, -0.8, 5.3, 0, SAND]],
  boxes: [
    ...[['K', 11.87], ['R', 11.64], ['S', 10.49]].flatMap(([f, L]) => [[f, 0, L, -0.8, 1.2, 0, 0.08, 0x9a8871], [f, 0, L, 1.2, 1.36, 0, 0.2, PALE], [f, 0, L, 5.25, 5.55, 0, 0.16, PALE], ...joints(f, 0, L, 1.4, 5.2, 0.48, SEAM), ...joints(f, 0, L, 5.55, 9, 0.48, SEAM), ...crown(f, L)]),
    ...hoods('K', K4, 0.9, 4.75, PALE), ...hoods('K', K4, 0.9, 8.4, PALE), ...hoods('R', [2.1, 9.6], 0.9, 4.75, PALE), ...hoods('R', [5.8], 1, 4.95, PALE), ...hoods('R', R3, 0.9, 8.4, PALE),
    ...slab('K', 3.3, 8.8, 5.75, 1, PALE, GREENISH), ...slab('R', 4.2, 7.4, 5.75, 1, PALE, GREENISH), ['R', 4.9, 6.7, -0.8, 0.2, 0, 0.6, 0xc4beb0],
  ],
  rails: [bars('K', 3.3, 8.8, 5.75, 1, GREENISH), bars('R', 4.2, 7.4, 5.75, 1, GREENISH), ['S', 2, 6.4, 1.2, 2.6, 0.35, 'bars', 0x5d6a70]],
  boards: [...windows('K', K4.slice(0, 3), 0.72, 1.95, 4.75, 'sand open'), ...windows('K', K4.slice(3), 0.72, 1.95, 4.75, 'sand shut'), ...windows('K', [1.8, 10.3], 0.7, 6.1, 8.4, 'sand open'), ...windows('K', [4.6, 7.5], 0.7, 5.78, 8.4, 'sand open'),
    ...windows('R', [2.1, 9.6], 0.72, 1.95, 4.75, 'sand open'), ...windows('R', [2.1, 9.6], 0.7, 6.1, 8.4, 'sand shut'), ...windows('R', [5.8], 0.7, 5.78, 8.4, 'sand open'), ['R', 4.95, 6.65, 0.2, 4.95, 0.09, 'sand door'],
    ...windows('K', [1.8, 4.6, 7.5], 0.5, 0.3, 1.05, 'sand cellar', 0.12), ['S', 2.3, 6.1, 1.4, 3.7, 0.06, 'sand grille'], ...windows('S', [2.5, 7.5], 0.7, 6.1, 8.4, 'sand shut'), ['K', 0.2, 0.85, 3.3, 3.7, 0.06, 'plate'], ['R', 10.75, 11.4, 3.3, 3.7, 0.06, 'plate']],
  pictures: { 'sand open': [150, 280, casement('#ddd6c9', '#4c6360', '#c9c2b2')], 'sand shut': [150, 280, shutters('#ddd6c9', '#5d7873', '#40544f')], 'sand door': [170, 470, door('#ddd6c9', '#4d6a58', '#324a3c')], 'sand cellar': [100, 75, grille('#8d7c67')], 'sand grille': [300, 180, grille('#c9b28c')], plate: [70, 44, scrawl('#2b62ab', '#dfe7f2', 2)] },
  street: [['clear', 'R', 0.7, 3.2, 2, 'tree'], ['clear', 'R', 8.2, 3.4, 2, 'tree'], ['clear', 'K', 4.8, 10.2, 2, 'tree'], ['mulberry', 'K', 4.4, 1.6, 0.45], ['mulberry', 'K', 14, 1.9, 0.9], ['mulberry', 'K', 20, 1.9, 1], ['mulberry', 'R', 0.6, 2.7, 0.9], ['mulberry', 'R', 8.4, 2.7, 0.55]],
};

const ICE = 0xe4e9ee, SHADE = 0xbcc4cc, SNOW = 0xf1f3f5, ZINC = 0x8a939b;
const W5 = [2.85, 6.15, 8.18, 10.2, 13.5], SIDE = [2, 5.1, 8.2];
const white = {
  name: 'chatzichristou-gkalli white',  cloths: [], glows: [], at: AT, seed: 10372, levels: 2, gf: 6.5, fh: 5.2, back: 0, first: 9, paint: ICE, slab: [0.2, SNOW],
  ring: [[-22.9, 11.5, 1], [-6.6, 11.2, 1], [-8.3, 21.3, 0], [-22.9, 19.5, 2]],
  frames: { W: { wall: 0 }, Q: { wall: 1 } },
  storeys: { 0: [[16.3, 'blind']], 1: [[10.24, 'blind']] },
  panes: [],
  plain: [['W', 0, null, -0.8, 6.5, 0, ICE], ['Q', 0, null, -0.8, 6.5, 0, ICE]],
  boxes: [
    ...[['W', 16.3], ['Q', 10.24]].flatMap(([f, L]) => [[f, 0, L, -0.8, 0.5, 0, 0.16, ICE], [f, 0, L, 2, 2.2, 0, 0.2, SNOW], [f, 0, L, 6.3, 6.6, 0, 0.18, SNOW], [f, 0, L, 6.95, 7.05, 0, 0.1, SNOW], [f, 0, L, 10.75, 10.9, 0, 0.12, SNOW], [f, 0, L, 11.4, 11.75, 0, 0.7, SNOW], [f, 0, L, 11.75, 12.1, -0.3, 0.3, ICE],
      ...range(Math.floor(L / 0.8)).map((k) => [f, 0.3 + k * 0.8, 0.52 + k * 0.8, 11.05, 11.4, 0, 0.55, SNOW]), ...joints(f, 0, 1.7, 2.2, 6.2, 0.5, SHADE), ...joints(f, L - 1.7, L, 2.2, 6.2, 0.5, SHADE), ...joints(f, 0, 1.7, 7.05, 10.7, 0.5, SHADE), ...joints(f, L - 1.7, L, 7.05, 10.7, 0.5, SHADE), ...joints(f, 0, L, 0.5, 2, 0.5, SHADE)]),
    ...[4.7, 7.16, 9.19, 11.7].map((u) => ['W', u - 0.16, u + 0.16, 2.2, 6.3, 0, 0.1, SNOW]), ...[4.7, 11.7].map((u) => ['W', u - 0.2, u + 0.2, 7.05, 10.75, 0, 0.1, SNOW]),
    ...hoods('W', [2.85, 13.5], 0.95, 5.65, SNOW), ...hoods('Q', SIDE, 0.9, 5.65, SNOW), ...[2.85, 13.5].flatMap((u) => [1, 0.65, 0.3].map((a, k) => ['W', u - a, u + a, 10.1 + 0.16 * k, 10.26 + 0.16 * k, 0, 0.26, SNOW])), ...hoods('Q', SIDE, 0.9, 10.1, SNOW),
    ...slab('W', 5, 11.4, 7.05, 1.25, SNOW, ZINC), ...slab('Q', 4, 6.2, 7.05, 0.9, SNOW, ZINC), ...[5, 7.1, 9.1, 11.2].map((u) => ['W', u, u + 0.2, 7.05, 8.05, 1.08, 1.27, SNOW]),
    ...[2.85, 13.5].map((u) => ['W', u - 1, u + 1, 2.2, 2.32, 0, 0.45, SNOW]), ['W', 15.95, 16.07, 0.2, 11.4, 0, 0.12, SNOW],
  ],
  rails: [bars('W', 5, 11.4, 7.05, 1.25, ZINC), bars('Q', 4, 6.2, 7.05, 0.9, ZINC), ['W', 1.9, 3.8, 2.32, 0.95, 0.42, 'ornate', ZINC], ['W', 12.55, 14.45, 2.32, 0.95, 0.42, 'ornate', ZINC], ...[2.85, 13.5].map((u) => ['W', u - 0.7, u + 0.7, 7.1, 0.6, 0.2, 'ornate', ZINC])],
  boards: [...windows('W', [2.85, 13.5], 0.78, 2.35, 5.65, 'ice open'), ...windows('W', W5.slice(1, 4), 0.72, 2.75, 5.75, 'ice open'), ...windows('W', [2.85, 13.5], 0.75, 7.1, 10.1, 'ice open'), ...windows('W', W5.slice(1, 4), 0.85, 7.08, 10.5, 'ice arch'), ...windows('W', W5, 0.65, 0.6, 1.75, 'ice cellar', 0.07),
    ...windows('Q', SIDE, 0.72, 2.75, 5.65, 'ice open'), ...windows('Q', SIDE, 0.72, 7.1, 10.1, 'ice open'), ...windows('Q', SIDE, 0.65, 0.6, 1.75, 'ice cellar', 0.07), ['W', 0.75, 1.5, 3.45, 3.95, 0.07, 'kavalloti']],
  pictures: { 'ice open': [160, 310, casement('#eef1f4', '#a49d92', '#f1f2f0')], 'ice arch': [150, 300, arch], 'ice cellar': [120, 105, grille('#e4e9ee')], kavalloti: [120, 80, kavalloti] },
  street: [['clear', 'W', 15.8, 2.6, 2, 'tree'], ['clear', 'W', 16.2, 10.8, 2, 'tree'], ['mulberry', 'W', 7.4, 1.6, 0.4], ['mulberry', 'W', 14.6, 1.6, 0.4], ['mulberry', 'Q', -3, 1.9, 0.95], ['mulberry', 'Q', -9, 1.9, 1]],
};

const OCHRE = 0xcda44e, BROWN = 0x7d5c3a;
const ochre = {
  name: 'chatzichristou-gkalli ochre', at: AT, seed: 29455, levels: 2, gf: 3.8, fh: 3.7, back: 0, first: 9, paint: OCHRE, slab: [0.2, 0xb98f42],
  ring: [[-11.4, -15, 0], [-7.4, -25.3, 0], [0.6, -22.6, 1], [-1.3, -13, 1], [-1.7, -12.3, 1], [-3.1, -11.3, 1]],
  frames: { B: { wall: 2 }, b: { wall: 3 }, C: { wall: 4 }, A: { wall: 5 } },
  storeys: { 2: [[9.79, 'blind']], 3: [[0.81, 'blind']], 4: [[1.72, 'blind']], 5: [[9.09, 'blind']] },
  panes: [],
  plain: [['A', 0, null, -0.8, 3.8, 0, 0xc49a48], ['B', 0, null, -0.8, 3.8, 0, OCHRE], ['b', 0, null, -0.8, 3.8, 0, OCHRE], ['C', 0, null, -0.8, 3.8, 0, OCHRE]],
  boxes: [...[['A', 9.09], ['B', 9.79], ['b', 0.81], ['C', 1.72]].flatMap(([f, L]) => [[f, 0, L, 3.75, 3.95, 0, 0.12, 0xb98f42], [f, 0, L, 7.05, 7.25, 0, 0.15, 0xb98f42], [f, 0, L, 7.25, 7.5, 0, 0.35, BROWN], [f, 0, L, 7.5, 7.75, -0.3, 0.1, OCHRE], [f, 0, L, -0.8, 0.5, 0, 0.05, 0x9c7a49]]), ['B', 9.45, 9.57, 0, 7.2, 0, 0.1, BROWN]],
  cloths: [['A', 0.1, 8.8, 3.65, 1.5, 0.9, 0xcfc3a8]],
  boards: [...windows('A', [1.6, 4.5, 7.4], 0.55, 4.5, 6.6, 'ochre win'), ...windows('B', [2, 4.9, 7.8], 0.55, 4.5, 6.6, 'ochre win'), ...windows('C', [0.86], 0.52, 4.5, 6.6, 'ochre win'), ...windows('B', [2, 4.9, 7.8], 0.6, 1, 2.9, 'ochre win'),
    ['A', 0.3, 2.2, 1.2, 2.5, 0.07, 'showcase', 0.25], ['A', 2.7, 6.2, 0.7, 2.6, 0.05, 'trellis'], ['A', 7, 8.3, 0, 2.6, 0.06, 'ochre door', 0.12], ['C', 0.3, 1.42, 0, 2.7, 0.06, 'ochre door', 0.12], ['C', 1.9, 2.5, 0.1, 1.2, 1.3, 'menu']],
  pictures: { 'ochre win': [110, 200, casement('#d8c9a0', '#5b4230', '#6d5139')], showcase: [190, 120, showcase], trellis: [330, 180, trellis], 'ochre door': [120, 260, door('#8a6233', '#5b4230', '#3a2a1e')], menu: [60, 110, scrawl('#efece6', '#b2483c', 7)] },
  glows: [['A', 7.6, 1.2, 2.4, 1.8, 1.8, 0.8]],
  street: [['clear', 'A', 8.2, 5.7, 2, 'tree'], ['mulberry', 'A', 3.4, 3, 1.1], ['mulberry', 'A', 7.6, 3, 0.7], ['mulberry', 'A', -3, 3, 1], ['mulberry', 'A', -8, 3, 1], ['planter', 'C', 0, 1.1]],
};

export const PORTRAITS = { '15_30': { 10282: tiled, 13718: parapet, 10372: white, 29455: ochre } };
