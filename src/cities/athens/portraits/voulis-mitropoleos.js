// Βουλής with Μητροπόλεως. Measured on Mapillary 2705709863108860, 1349555920302457, 742528338867922 and 834912499397076 (December 2025), 928679395093329, 802153971202561 and 832730548195729 (June 2023),
// and on 1039967546875456, 137329962206772, 545036776961710, 486096819864376 and 1190695908341002 (April 2022) for what cars and trees hide later. See src/world/portrait.js for what the numbers are.
// The hotel stands on pillars: its real ground floor is the inner wall, on frames of its own, and the brick chapel stands in the open between the pillars.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-210, 30];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const scribble = (g, x, y, w, h, col, thick, s) => { const r = dice(s); (g.strokeStyle = col), (g.lineWidth = thick), g.beginPath(), g.moveTo(x, y + h / 2); for (let k = 1; k <= 12; k++) g.quadraticCurveTo(x + (w * (k - 0.5)) / 12, y + h * r(), x + (w * k) / 12, y + h * (0.3 + 0.4 * r())); g.stroke(); };
const strokes = (g, x, y, w, h, col, n, s) => { const r = dice(s); for (let k = 0; k < n; k++) { const a = x + (w * k) / n, b = (w / n) * 0.62; box(g, col, a, y, b * 0.3, h); if (r() > 0.4) box(g, col, a, y, b, h * 0.2); if (r() > 0.4) box(g, col, a, y + h * 0.42, b, h * 0.18); if (r() > 0.5) box(g, col, a + b * 0.7, y, b * 0.3, h); } };

/** The jeweller's openings: black frame, amber shelves; the door has the name over it. */
const kori = (door) => (g, w, h) => {
  ground(g, w, h, '#17120f'), shade(g, w * 0.09, h * (door ? 0.2 : 0.05), w * 0.82, h * (door ? 0.77 : 0.9), '#5d3c1c', '#2a1a10'); const r = dice(door ? 5 : 9);
  if (door) {
    says(g, 'KORI', w / 2, h * 0.115, w * 0.7, 'slab', h * 0.085, '#e9e4d8'), box(g, '#17120f', w * 0.47, h * 0.2, w * 0.05, h * 0.8), box(g, '#17120f', 0, h * 0.18, w, h * 0.025);
    box(g, '#d79a45', w * 0.6, h * 0.42, w * 0.25, h * 0.2), box(g, '#a8702c', w * 0.14, h * 0.62, w * 0.28, h * 0.16), box(g, '#c9a572', w * 0.4, h * 0.55, 4, h * 0.16);
  } else {
    for (let k = 0; k < 6; k++) { const x = w * (0.15 + 0.36 * (k % 2)), y = h * (0.46 + 0.15 * Math.floor(k / 2)); box(g, '#8d8a80', x, y, w * 0.34, h * 0.14), box(g, '#d08a35', x + 4, y + 4, w * 0.34 - 8, h * 0.14 - 8), box(g, '#f0c878', x + w * 0.12, y + h * 0.06, w * 0.1, h * 0.05); }
    for (let k = 0; k < 13; k++) (g.fillStyle = ['#c8502f', '#e4d3b0', '#d9a03c'][k % 3]), g.beginPath(), g.arc(w * (0.18 + 0.64 * r()), h * (0.1 + 0.28 * r()), w * 0.028, 0, 7), g.fill();
  }
};
/** Tall window of the old house, with its grey shutters open or closed. */
const sash = (shut) => (g, w, h) => {
  ground(g, w, h, '#e9ddbd'); const x = w * 0.1, y = h * 0.06, a = w * 0.8, b = h * 0.9;
  if (shut) { box(g, '#c9c8bf', x, y, a, b); for (let k = y + 4; k < y + b; k += 6) box(g, '#8f9290', x + 3, k, a / 2 - 6, 2), box(g, '#8f9290', x + a / 2 + 3, k, a / 2 - 6, 2); return; }
  box(g, '#8d9599', x, y, a, b); for (let k = y + 4; k < y + b; k += 6) box(g, '#6f777b', x + 2, k, a * 0.2, 2), box(g, '#6f777b', x + a * 0.78, k, a * 0.2, 2);
  shade(g, x + a * 0.24, y, a * 0.52, b, '#55656f', '#22292e'), box(g, '#d9d8d0', x + a * 0.48, y, 4, b), box(g, '#d9d8d0', x + a * 0.24, y + b * 0.26, a * 0.52, 4);
};
function oldDoor(g, w, h) {
  ground(g, w, h, '#2b1b13'); box(g, '#1a1210', w * 0.06, h * 0.03, w * 0.88, h * 0.2);
  for (const x of [0.07, 0.53]) for (const [y, b] of [[0.27, 0.28], [0.58, 0.14], [0.75, 0.2]]) box(g, '#432a1c', w * x, h * y, w * 0.4, h * b), box(g, '#352015', w * x + 6, h * y + 6, w * 0.4 - 12, h * b - 12);
}
function closed(g, w, h) { ground(g, w, h, '#2e3231'); box(g, '#33545c', 0, 0, w, h * 0.15); for (let y = h * 0.17; y < h; y += 7) box(g, '#1f2221', 0, y, w, 2.5); }
const garland = (g, w, h) => { ground(g, w, h, '#e9d9ac'); (g.fillStyle = '#b08d5c'); for (let k = 0; k < 7; k++) g.beginPath(), g.arc(w / 2 + (k % 2 ? 3 : -3), h * (0.1 + 0.12 * k), w * (0.36 - 0.035 * k), 0, 7), g.fill(); };
const note = (g, w, h) => { ground(g, w, h, '#d8d2c2'); box(g, '#8d4a38', w * 0.25, h * 0.3, w * 0.5, h * 0.35); };

const YELLOW = 0xe6d5a4, CREAM = 0xe4ddc6, BLACK = 0x1b1a1a, GOLD = 0xdcb965;
const openings = [1.9, 4.7, 7.4], doors = [1, 3.1, 5.2, 7.3];
const old = {
  name: 'voulis-mitropoleos kori', at: AT, seed: 4630, levels: 3, gf: 4.9, fh: 4.3, back: 0, first: 1, paint: YELLOW, slab: [0.2, CREAM],
  ring: [[13.3, 19.5, 2], [12.9, 21.2, 0], [0.3, 20.2, 1], [2.46, 3.59, 1], [3.68, 2.69, 1], [12.8, 4.3, 0]],
  frames: { V: { wall: 2 }, C: { wall: 3 }, M: { wall: 4 } },
  panes: [],
  storeys: { 2: [[16.75, 'blind']], 3: [[1.52, 'blind']], 4: [[9.26, 'blind']] },
  plain: [['V', 0, null, -0.8, 4.9, 0, CREAM], ['C', 0, null, -0.8, 4.9, 0, CREAM], ['M', 0, null, -0.8, 4.9, 0, CREAM]],
  boxes: [
    ...[['V', 16.75], ['C', 1.52], ['M', 9.26]].flatMap(([f, w]) => [[f, 0, w, 3.95, 4.15, 0, 0.12, CREAM], [f, 0, w, 4.3, 4.78, 0, 0.03, GOLD], [f, 0, w, 4.82, 5.02, 0, 0.22, CREAM], [f, 0, w, 8.75, 8.95, 0, 0.1, CREAM], [f, 0, w, 9.2, 9.4, 0, 0.18, CREAM], [f, 0, w, 12.75, 13.1, 0, 0.25, GOLD], [f, 0, w, 13.1, 13.5, 0, 0.6, CREAM], [f, 0, w, -0.8, 0.35, 0, 0.05, 0xb9b2a0],
      ...[0.95, 1.55, 2.15, 2.75, 3.35].map((y) => [f, 0, w, y, y + 0.025, 0, 0.012, 0xb7ae95])]),
    ...openings.map((u) => ['V', u - 0.1, u + 1.9, 2.95, 3.4, 0, 0.4, BLACK]), ...openings.slice(0, 2).map((u) => ['V', u - 0.2, u + 2, 2.86, 2.95, 0, 0.3, CREAM]),
    ...doors.map((u) => ['M', u - 0.08, u + 1.58, 2.95, 3.4, 0, 0.4, BLACK]),
    ...[2.8, 5.6, 8.3, 11.2, 14.7].map((u) => ['V', u - 1, u + 1, 8.3, 8.5, 0, 0.25, CREAM]), ...doors.map((u) => ['M', u - 0.2, u + 1.7, 8.3, 8.5, 0, 0.25, CREAM]),
    ['M', 2.5, 7.3, 4.95, 5.15, 0, 1.1, CREAM], ['M', 3, 3.3, 4.4, 4.95, 0, 0.8, CREAM], ['M', 6.5, 6.8, 4.4, 4.95, 0, 0.8, CREAM], ['M', 7, 9.1, 9.35, 9.52, 0, 0.8, CREAM],
    ['V', 5, 12.5, 13.5, 16.4, -7, -1.8, YELLOW], ['V', 4.8, 12.7, 16.4, 16.65, -7.2, -1.5, CREAM],
    ['V', 12.6, 16.7, 3.42, 3.52, 0, 1.5, 0x353b3b], ['V', 12.6, 16.7, 3.2, 3.42, 1.42, 1.5, 0x353b3b], ['V', 12.7, 12.8, 2.5, 3.42, 0, 0.9, 0x353b3b],
  ],
  rails: [['M', 2.55, 7.25, 5.15, 0.95, 1.05, 'ornate', 0x2b2c2b], ['M', 7.05, 9.05, 9.52, 0.95, 0.75, 'ornate', 0x2b2c2b]],
  boards: [
    ['V', 1.9, 3.7, 0.25, 2.86, 0.06, 'kwin', 0.45], ['V', 4.7, 6.5, 0.25, 2.86, 0.06, 'kwin', 0.45], ['V', 7.4, 9.2, 0, 2.95, 0.06, 'kdoor', 0.4], ['V', 10.4, 12, 0, 3.4, 0.06, 'oak'], ['V', 13.8, 15.7, 0, 3.15, 0.06, 'closed'],
    ...doors.map((u, k) => ['M', u, u + 1.5, k === 2 ? 0 : 0.25, 2.95, 0.06, k === 2 ? 'kdoor' : 'kwin', 0.45]), ['V', 12.8, 13.5, 1.6, 2.4, 0.05, 'note'], ['M', 2.62, 2.98, 1.4, 1.75, 0.05, 'note'],
    ...[2.8, 5.6, 8.3, 11.2, 14.7].flatMap((u, k) => [['V', u - 0.8, u + 0.8, 5.7, 8.2, 0.05, k === 1 ? 'shut' : 'sash'], ['V', u - 0.75, u + 0.75, 9.9, 12.2, 0.05, k === 1 ? 'shut' : 'sash'], ['V', u + 1.2, u + 1.55, 10.4, 12.3, 0.04, 'garland']]),
    ...doors.flatMap((u, k) => [['M', u, u + 1.5, 5.4, 8.2, 0.05, 'sash'], ['M', u, u + 1.5, 9.7, 12.2, 0.05, k === 2 ? 'shut' : 'sash']]), ...[2.63, 4.73, 6.83].map((u) => ['M', u, u + 0.34, 10.4, 12.3, 0.04, 'garland']),
    ...[6.2, 8.2, 10.2].map((u) => ['V', u, u + 1.1, 14, 15.9, -1.75, 'sash']),
  ],
  pictures: { kwin: [170, 262, kori(false)], kdoor: [170, 285, kori(true)], sash: [90, 150, sash(false)], shut: [90, 150, sash(true)], oak: [150, 300, oldDoor], closed: [170, 285, closed], garland: [24, 110, garland], note: [60, 66, note] },
  glows: [['V', 5.5, 1.2, 3, 2.8, 1.8, 1], ['M', 5, 1.2, 3, 2.8, 1.8, 1]],
  street: [...[3.4, 5.9, 8.4, 10.9, 13.4, 15.9].map((u) => ['bollard', 'V', u, 1.7])],
};

const TILE = 0xe0caa4, LIGHT = 0xdedbd4, GRASS = '#14a04a';
const pharmacy = (word, small) => (g, w, h) => { ground(g, w, h, '#e0caa4'), says(g, word, w * 0.5, h * 0.36, w * 0.94, 'plain', h * 0.66, '#118a45', 800), strokes(g, w * 0.08, h * 0.76, w * 0.84, h * 0.17, '#2aa35c', small, 3); };
const poster = (col, frame) => (g, w, h) => {
  ground(g, w, h, frame), shade(g, 7, h * 0.12, w - 14, h * 0.85, col, '#e8eeec'); for (let k = 0; k < 6; k++) box(g, ['#2c4c9c', '#f0f0f0', '#c23a34', '#2f8a4c'][k % 4], w * (0.06 + 0.15 * k), 4, w * 0.12, h * 0.07);
  (g.fillStyle = 'rgba(255,255,255,.75)'), g.beginPath(), g.arc(w * 0.5, h * 0.42, w * 0.22, 0, 7), g.fill(), box(g, 'rgba(255,255,255,.8)', w * 0.2, h * 0.7, w * 0.6, h * 0.03), box(g, 'rgba(255,255,255,.8)', w * 0.28, h * 0.77, w * 0.44, h * 0.03);
};
function one(g, w, h) {
  ground(g, w, h, '#0e94a4'); (g.fillStyle = '#17306b'), g.beginPath(), g.arc(w * 0.33, h * 0.45, h * 0.27, 0, 7), g.fill(), says(g, '1', w * 0.33, h * 0.47, w * 0.1, 'plain', h * 0.42, '#ffffff', 800), says(g, 'NE', w * 0.5, h * 0.47, w * 0.22, 'plain', h * 0.56, '#17306b', 800);
  ['BUREAU', 'DE', 'CHANGE'].forEach((t, k) => says(g, t, w * 0.68, h * (0.29 + 0.17 * k), w * 0.12, 'plain', h * 0.13, '#ffffff')), says(g, 'EXCHANGE | ΣΥΝΑΛΛΑΓΜΑ | CAMBIO', w * 0.5, h * 0.88, w * 0.5, 'plain', h * 0.12, '#ffffff');
}
function change(g, w, h) {
  ground(g, w, h, '#e9e6de'); const m = w / 4.95;
  for (const [x, a] of [[0.25, 1.25], [2.3, 1.25]]) shade(g, x * m, 0, a * m, h * 0.96, '#27727f', '#1c3a44'), box(g, '#0e94a4', x * m, 0, a * m, h * 0.13), box(g, '#cfd6d4', (x + a / 2) * m - 2, h * 0.13, 4, h * 0.83), box(g, '#17306b', (x + 0.1) * m, h * 0.5, 0.45 * m, h * 0.28);
  box(g, '#ffffff', 1.6 * m, h * 0.3, 0.6 * m, h * 0.4), says(g, '0%', 1.9 * m, h * 0.4, 0.55 * m, 'plain', h * 0.11, '#17306b', 800), says(g, 'Commission', 1.9 * m, h * 0.5, 0.5 * m, 'plain', h * 0.04, '#17306b');
  box(g, '#0e94a4', 1.6 * m, h * 0.6, 0.6 * m, h * 0.1), box(g, '#17306b', 4.15 * m, h * 0.08, 0.4 * m, h * 0.14), says(g, 'ATM', 4.35 * m, h * 0.15, 0.36 * m, 'plain', h * 0.07, '#f3c927', 800), box(g, '#f0dc2a', 4.25 * m, h * 0.38, 0.45 * m, h * 0.4), says(g, 'HERE', 4.47 * m, h * 0.56, 0.42 * m, 'plain', h * 0.08, '#1a1a1a', 800), box(g, '#cfe6e6', 3.7 * m, h * 0.38, 0.42 * m, h * 0.36);
}
// The first word of this sign cannot be read in any photo
function gelato(g, w, h) { ground(g, w, h, '#c89a55'), strokes(g, w * 0.16, h * 0.22, w * 0.42, h * 0.42, '#4a3018', 8, 11), says(g, 'GELATO ALTA QUALITÀ', w * 0.52, h * 0.8, w * 0.4, 'plain', h * 0.17, '#4a3018'); }
function parlour(g, w, h) {
  ground(g, w, h, '#c39a5a'); const m = w / 5.55; shade(g, 0.25 * m, h * 0.04, 1.55 * m, h * 0.72, '#6b5738', '#2c2318'); for (let k = 0; k < 3; k++) box(g, '#d9b779', 0.3 * m, h * (0.26 + 0.17 * k), 1.45 * m, 4), box(g, ['#e8d9c0', '#b5563c', '#8fae6a'][k], 0.5 * m, h * (0.2 + 0.17 * k), 0.9 * m, h * 0.05);
  shade(g, 1.95 * m, 0, 1.6 * m, h, '#5c4527', '#241a10'), box(g, '#a87a3e', 2.6 * m, h * 0.1, 0.08 * m, h * 0.9);
  box(g, '#1d1b1a', 3.75 * m, h * 0.06, 1.1 * m, h * 0.82), says(g, 'GELATO', 4.3 * m, h * 0.13, 0.9 * m, 'plain', h * 0.055, '#efe9dc'), says(g, 'ALTA QUALITÀ', 4.3 * m, h * 0.19, 0.9 * m, 'plain', h * 0.045, '#efe9dc');
  for (let k = 0; k < 7; k++) (g.fillStyle = ['#d8b24a', '#b5483a', '#7fa65a'][k % 3]), g.beginPath(), g.arc(3.95 * m, h * (0.28 + 0.082 * k), 4, 0, 7), g.fill(), box(g, '#cfc8b8', 4.1 * m, h * (0.27 + 0.082 * k), 0.55 * m, 3);
  box(g, '#efece4', 4.95 * m, h * 0.18, 0.5 * m, h * 0.3), box(g, '#a33a2c', 5 * m, h * 0.3, 0.4 * m, h * 0.07);
}
function snack(g, w, h) { ground(g, w, h, '#c98f8c'), strokes(g, w * 0.14, h * 0.3, w * 0.7, h * 0.4, '#3a2426', 10, 23); }
function grey(g, w, h) { ground(g, w, h, '#4d504f'), (g.fillStyle = '#cfd4d0'), g.beginPath(), g.arc(w * 0.35, h * 0.5, h * 0.3, 0, 7), g.fill(), strokes(g, w * 0.48, h * 0.35, w * 0.36, h * 0.3, '#cfd4d0', 6, 31); }
const dim = (g, w, h) => { shade(g, 0, 0, w, h, '#3c3834', '#191716'); const r = dice(41); for (let k = 0; k < 12; k++) box(g, ['#7d5a3a', '#94897a', '#5a6a5e'][k % 3], w * r(), h * (0.35 + 0.45 * r()), w * 0.09, h * 0.07); for (const x of [0, 0.33, 0.66, 0.985]) box(g, '#6d6a66', w * x, 0, w * 0.018, h); };
const french = (g, w, h) => { ground(g, w, h, '#c9c6bf'), shade(g, w * 0.08, h * 0.04, w * 0.84, h * 0.96, '#5d6769', '#2a3032'), box(g, '#d6d3cb', w * 0.47, 0, w * 0.06, h), box(g, '#d6d3cb', 0, h * 0.24, w, h * 0.025); };
const green = (g, w, h) => ground(g, w, h, GRASS);
const cross = (f, u, y) => [[f, u - 0.55, u + 0.55, y - 0.18, y + 0.18, 0.43, 'green', 0.9], [f, u - 0.18, u + 0.18, y - 0.55, y + 0.55, 0.45, 'green', 0.9]];
const crossBody = (f, u, y) => [[f, u - 0.58, u + 0.58, y - 0.21, y + 0.21, 0.22, 0.4, 0x0c5a2b], [f, u - 0.21, u + 0.21, y - 0.58, y + 0.58, 0.21, 0.41, 0x0c5a2b], [f, u - 0.05, u + 0.05, y - 0.05, y + 0.05, 0, 0.22, 0x555555]];

const balcony = (f, a, b, y, deep) => ({ box: [f, a, b, y - 0.05, y + 0.22, 0, deep, 0xe8e5de], rail: [f, a + 0.05, b - 0.05, y + 0.22, 0.95, deep - 0.06, 'bars', 0xe6e4de] });
const wide = [4.65, 8.75].flatMap((y) => [balcony('S', 2.2, 7.6, y, 1.2), balcony('S', 10.4, 15.6, y, 1.2), balcony('W', 1.5, 7, y, 1.2), balcony('W', 10.2, 15.6, y, 1.2)]);
const chemist = {
  name: 'voulis-mitropoleos chemist', at: AT, seed: 4675, levels: 3, gf: 4.65, fh: 4.1, back: 0, first: 1, paint: LIGHT, slab: [0.2, 0xe8e5de],
  ring: [[7.9, -25.5, 0], [17.8, -24.7, 0], [17.4, -15.1, 0], [21.3, -14.9, 0], [20.7, -5.7, 1], [4.8, -7.1, 1]],
  frames: { S: { wall: 4 }, W: { wall: 5 } },
  storeys: { 4: [[15.96, 'blind']], 5: [[18.66, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.65, 0, TILE], ['W', 0, 6.4, -0.8, 4.65, 0, 0x8d8a85], ['W', 6.4, 11, -0.8, 4.65, 0, 0xc4a19c], ['W', 11, null, -0.8, 4.65, 0, TILE]],
  panes: [['S', 3.7, 4.95, 0, 2.6, 0.05, SHOP, SMALL], ['W', 14.4, 15.7, 0, 2.6, 0.05, SHOP, SMALL]],
  boxes: [
    ['S', 0, 15.96, 4.4, 4.62, 0, 0.3, LIGHT], ['W', 0, 18.66, 4.41, 4.61, 0, 0.3, LIGHT], ['S', -0.8, 15.96, 12.85, 13.1, 0, 0.9, LIGHT], ['W', 0, 18.7, 12.86, 13.09, 0, 0.9, LIGHT],
    ['S', 0.02, 0.55, -0.8, 4.4, 0, 0.05, 0x5e5a55], ['W', 18.1, 18.64, -0.8, 4.4, 0, 0.05, 0x5e5a55],
    ['S', 0.6, 1.5, 3.3, 4.1, 0, 0.22, 0x2fae62], ['S', 5, 5.4, 3.3, 3.85, 0, 0.2, 0x7cc53c], ['W', 11.1, 12, 3.5, 4, 0, 0.22, 0x7cc53c],
    ...crossBody('S', 0.75, 3.6), ...crossBody('W', 17.9, 3.75), ['S', 10.45, 15.9, 2.85, 3.2, 0, 0.45, 0x1d1b1b], ...wide.map((b) => b.box),
  ],
  rails: wide.map((b) => b.rail),
  cloths: [['W', 6.6, 10.9, 3.25, 1.4, 0.6, 0x2b2a2a], ['W', 2.4, 6.2, 3.25, 1.2, 0.5, 0x2f5a44]],
  boards: [
    ['S', 1.55, 4.95, 3.2, 4.1, 0.06, 'latin', 0.6], ['S', 1.6, 2.85, 0.6, 2.6, 0.06, 'pink', 0.3], ['S', 5.42, 10.35, 3.15, 4.38, 0.14, 'one', 0.6], ['S', 5.42, 10.35, 0, 3.12, 0.06, 'change', 0.35], ['S', 10.42, 15.94, 3.22, 4.38, 0.1, 'gelato', 0.3], ['S', 10.42, 15.94, 0, 2.85, 0.06, 'parlour', 0.3],
    ['W', 12.05, 16.4, 3.1, 4.15, 0.06, 'greek', 0.6], ['W', 12.2, 13.6, 0.6, 2.7, 0.06, 'teal', 0.3], ['W', 16.4, 17.8, 0.5, 2.7, 0.06, 'white', 0.3],
    ['W', 6.5, 10.9, 3.35, 4.3, 0.12, 'snack', 0.3], ['W', 6.6, 10.8, 0, 3.2, 0.06, 'dim', 0.15], ['W', 2.4, 6.3, 3.35, 4.3, 0.12, 'grey', 0.2], ['W', 0.3, 6.2, 0, 3.2, 0.06, 'dim', 0.12],
    ...cross('S', 0.75, 3.6), ...cross('W', 17.9, 3.75),
    ...[4.87, 8.97].flatMap((y) => [...[3, 5.6, 11.2, 13.7].map((u) => ['S', u, u + 1.4, y, y + 2.5, 0.05, 'french']), ...[2.2, 4.8, 10.9, 13.4].map((u) => ['W', u, u + 1.4, y, y + 2.5, 0.05, 'french']), ['W', 8.1, 9.1, y + 1, y + 2.4, 0.05, 'french']]),
  ],
  pictures: {
    latin: [340, 90, pharmacy('PHARMACY', 18)], greek: [430, 104, pharmacy('ΦΑΡΜΑΚΕΙΟ', 22)], pink: [110, 176, poster('#d2506a', '#b8344c')], teal: [110, 165, poster('#1f9a94', '#187a78')], white: [110, 173, poster('#7fa3c4', '#d8dcdc')],
    one: [480, 120, one], change: [480, 302, change], gelato: [480, 101, gelato], parlour: [520, 267, parlour], snack: [330, 71, snack], grey: [290, 71, grey], dim: [260, 190, dim], french: [70, 125, french], green: [16, 16, green],
  },
  glows: [['S', 4.3, 1.2, 3, 2.4, 1.8, 1], ['S', 8, 1.2, 3, 2.8, 1.8, 1], ['W', 15, 1.2, 3, 2.8, 1.8, 1]],
  street: [['mulberry', 'S', 4.4, 2.6, 1], ['mulberry', 'S', 12.4, 2.6, 1], ['bollard', 'W', 17.2, 1.9], ['bollard', 'W', 15.4, 1.9]],
};

const GRANITE = 0x2a2b2d, WHITE = 0xe9e6df;
const granite = (g, w, h) => { ground(g, w, h, '#55575a'); const r = dice(77); for (let k = 0; k < 900; k++) box(g, ['#2f3134', '#8b8d90', '#424548', '#a9abad'][k % 4], w * r(), h * r(), 2 + 2 * r(), 2); };
const scriptSign = (g, w, h) => { granite(g, w, h), scribble(g, w * 0.15, h * 0.2, w * 0.7, h * 0.6, '#e9e9e6', 3, 19); };
const oozoo = (g, w, h) => { ground(g, w, h, '#141414'); g.save(), g.translate(w / 2, h / 2), g.rotate(-Math.PI / 2), says(g, 'OOZOO', 0, 2, h * 0.86, 'plain', w * 0.62, '#f2f2f0', 600), g.restore(); };
const floors = [0, 1, 2, 3, 4, 5].map((k) => 5.2 + 3.2 * k);
const jeweller = {
  name: 'voulis-mitropoleos granite', at: AT, seed: 31857, levels: 7, gf: 5.2, fh: 3.2, back: 0, first: 1, paint: WHITE, slab: [0.2, WHITE],
  ring: [[-0.3, -24.9, 1], [-3.4, -8.6, 1], [-12.1, -9.8, 0], [-12.9, -16.9, 2], [-10.9, -17.2, 2], [-9.8, -24.2, 0]],
  frames: { E: { wall: 0 }, J: { wall: 1 } },
  storeys: { 0: [[16.59, 'blind']], 1: [[8.78, 'blind']] },
  plain: [['E', 0, 12.6, -0.8, 5.2, 0, GRANITE], ['E', 12.6, null, -0.8, 5.2, 0, 0xb9b7b2], ['J', 0, null, -0.8, 5.2, 0, GRANITE]],
  panes: [
    ['J', 4, 8.4, 0.35, 2.7, 0.05, BIG, CLOTHES, 2], ['J', 4, 8.4, 3.65, 4.75, 0.05, BIG, SMALL, 2], ['J', 1.7, 3.2, 0, 2.7, 0.05, DOOR], ['J', 1.7, 3.5, 3.65, 4.75, 0.05, BIG, SMALL],
    ['E', 0.35, 2.9, 0.35, 2.7, 0.05, BIG, CLOTHES], ['E', 0.35, 2.9, 3.65, 4.75, 0.05, BIG, SMALL], ['E', 3.4, 8.4, 0.35, 2.7, 0.05, BIG, CLOTHES, 2], ['E', 3.4, 8.4, 3.65, 4.75, 0.05, BIG, SMALL, 3], ['E', 9.8, 12.2, 0, 2.7, 0.05, SHOP, SMALL],
  ],
  boxes: [
    ['J', 8.42, 8.78, -0.8, 5, 0, 0.12, GRANITE], ['E', 0, 0.3, -0.8, 5, 0, 0.12, GRANITE], ['E', 2.95, 3.35, -0.8, 5, 0, 0.12, GRANITE], ['J', 3.55, 3.95, -0.8, 5, 0, 0.12, GRANITE], ['J', 0.05, 1.4, -0.8, 5, 0, 0.1, 0xa9a49a], ['E', 8.5, 9.5, -0.8, 5, 0, 0.12, 0xd9d7d1],
    ['J', 0, 8.78, 4.85, 5.05, 0, 1.3, 0x232323], ['E', -1.3, 12.6, 4.86, 5.04, 0, 1.3, 0x232323],
    ...floors.flatMap((y) => [['J', 3.2, 8.78, y - 0.02, y + 0.42, 0, 1.25, WHITE], ['E', -1.25, 7, y - 0.01, y + 0.41, 0, 1.25, WHITE], ['E', 8.8, 16.4, y - 0.01, y + 0.41, 0, 1, WHITE]]), ['J', 0, 8.78, 24.1, 24.4, 0, 0.9, WHITE], ['E', -0.9, 16.59, 24.11, 24.39, 0, 0.9, WHITE],
  ],
  rails: floors.flatMap((y) => [['J', 3.25, 8.78, y + 0.42, 0.55, 1.19, 'bars', 0x3a3a3a], ['E', -1.2, 6.95, y + 0.41, 0.55, 1.19, 'bars', 0x3a3a3a], ['E', 8.85, 16.35, y + 0.41, 0.55, 0.94, 'bars', 0x3a3a3a]]),
  cloths: [['J', 3.2, 8.7, 6.1, 1.6, 0.9, 0xddd8ca], ['E', 0, 7, 6.1, 1.6, 0.9, 0xddd8ca]],
  boards: [
    ['J', 4, 8.4, 2.72, 3.62, 0.07, 'script', 0.12], ['E', 0.35, 2.9, 2.72, 3.62, 0.07, 'speckle'], ['E', 3.4, 8.4, 2.72, 3.62, 0.07, 'speckle'], ['E', 13.8, 15.1, 1.9, 4.7, 0.12, 'oozoo', 0.3],
    ...floors.flatMap((y) => [['J', 1, 2, y + 0.95, y + 2.6, 0.05, 'wing'], ['J', 4.6, 6, y + 0.1, y + 2.6, 0.05, 'wing'], ['E', 1.2, 2.6, y + 0.1, y + 2.6, 0.05, 'wing'], ['E', 4.6, 6, y + 0.1, y + 2.6, 0.05, 'wing'], ['E', 9.8, 11.2, y + 0.1, y + 2.6, 0.05, 'wing'], ['E', 13.6, 15, y + 0.1, y + 2.6, 0.05, 'wing']]),
  ],
  pictures: { script: [420, 86, scriptSign], speckle: [300, 80, granite], oozoo: [130, 280, oozoo], wing: [70, 125, french] },
  glows: [['J', 6.2, 1.2, 3, 2.8, 1.8, 1], ['E', 4, 1.2, 3, 2.8, 1.8, 1]],
  street: [['mulberry', 'J', 2.9, 2, 1.1], ['mulberry', 'J', -4, 2, 1], ['mulberry', 'J', -10.5, 2, 1], ...[1.5, 3.6, 5.7, 7.8, 9.9, 12, 14.1].map((u) => ['bollard', 'E', u, 1.6])],
};

const SAND = 0xd5cab6, MARBLE = 0xc9c9c5, SLATE = 0x474d54, FASCIA = 0xe4e1d9;
function relief(g, w, h) { // only the shadows are painted, for the wall is one colour
  ground(g, w, h, '#d5cab6'); const bar = (x, y, a, b) => { box(g, '#9c917e', w * x, h * y + 4, w * a, h * b), box(g, '#e4dac7', w * x, h * y, w * a, h * b - 1); };
  for (const [x, y, a] of [[0.02, 0.1, 0.7], [0.02, 0.27, 0.55], [0.6, 0.27, 0.2], [0.02, 0.44, 0.3], [0.36, 0.44, 0.42], [0.02, 0.61, 0.62], [0.02, 0.78, 0.44], [0.5, 0.78, 0.28]]) bar(x, y, a, 0.085);
  (g.strokeStyle = '#9c917e'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.89, h * 0.66, h * 0.14, 0, 7), g.stroke(), box(g, '#a89d89', 0, h - 4, w, 4);
}
function lobby(g, w, h) {
  ground(g, w, h, '#2b2724'); (g.strokeStyle = '#56493a'), (g.lineWidth = 2); for (let x = 0; x < w; x += 26) for (let y = 4; y < h * 0.2; y += 18) g.strokeRect(x + (y % 4) * 3, y, 18, 11);
  box(g, '#d9cdb4', 0, h * 0.24, w, h * 0.12), shade(g, w * 0.04, h * 0.38, w * 0.92, h * 0.62, '#7a5326', '#2a1a0e'), box(g, '#ffd48a', w * 0.1, h * 0.41, w * 0.8, h * 0.025);
  for (let k = 0; k <= 7; k++) box(g, '#1d1815', w * (0.04 + (0.92 * k) / 7) - 3, h * 0.37, 6, h * 0.63); for (const x of [0.12, 0.4, 0.66, 0.84]) box(g, '#c98a3e', w * x, h * 0.56, w * 0.05, h * 0.16);
}
const warm = (g, w, h) => { ground(g, w, h, '#1e1916'), shade(g, w * 0.05, h * 0.05, w * 0.9, h * 0.88, '#c88a2e', '#5d3513'); for (let k = 0; k < 3; k++) box(g, '#e9c680', w * 0.12, h * (0.32 + 0.2 * k), w * 0.76, 3), box(g, '#8f3522', w * (0.2 + 0.18 * k), h * (0.24 + 0.2 * k), w * 0.16, h * 0.07); };
// Bare letters stand on the edge of the canopy: the ground of the picture is the colour of the canopy
const electra = (g, w, h) => { ground(g, w, h, '#e4e1d9'), says(g, 'ELECTRA', w / 2 + 2, h * 0.56, w * 0.94, 'slab', h * 0.86, '#6d5426', 700), says(g, 'ELECTRA', w / 2, h * 0.52, w * 0.94, 'slab', h * 0.86, '#b08a45', 700); };
function masonry(g, w, h) { ground(g, w, h, '#8b7a65'); const r = dice(91); for (let y = 0, k = 0; y < h; y += 13, k++) for (let x = -(k % 2) * 12; x < w; ) { const a = 16 + 20 * r(); box(g, ['#a8927a', '#95806a', '#b7a58c', '#9a6a50', '#7f7263'][Math.floor(r() * 5)], x, y, a - 2, k % 3 === 2 ? 4 : 11), (x += a); } box(g, '#5a4c40', w * 0.42, h * 0.3, w * 0.13, h * 0.28), box(g, '#201c19', w * 0.44, h * 0.33, w * 0.09, h * 0.22); }
const rows = [0, 1, 2, 3, 4, 5, 6].map((k) => 6.1 + 3.05 * k);
const pillar = (f, u, w = 1.3) => [[f, u, u + w, 1.4, 5.1, -1.15, 0, MARBLE], [f, u - 0.03, u + w + 0.03, -0.8, 1.4, -1.18, 0.03, SLATE]];
const hotel = {
  name: 'voulis-mitropoleos hotel', at: AT, seed: 17021, levels: 8, gf: 6.1, fh: 3.05, back: 0, first: 1, paint: SAND, slab: [0.2, FASCIA],
  ring: [[-9.1, 1.8, 1], [-10, 11.4, 2], [-7.4, 11.7, 1], [-13.2, 44.2, 1], [-15.8, 43.8, 1], [-17.3, 49.9, 1], [-38, 51.2, 1], [-38.6, 44.2, 2], [-41.5, 43.5, 1], [-40.5, 7.3, 2], [-37.9, 7.6, 0], [-37, -1.6, 1]],
  frames: {
    H: { wall: 0 }, T: { wall: 1 }, G: { wall: 2 }, P: { wall: 3 }, Q: { wall: 4 }, R: { wall: 5 }, U: { wall: 6 }, L: { wall: 8 }, M: { wall: 11 },
    HI: { wall: 0, from: [0, -4.14], to: [4.75, -4.14] }, MI: { wall: 11, from: [4, -5], to: [28.1, -5] }, ME: { wall: 11, from: [28.1, -5], to: [28.1, 0] },
    GI: { wall: 2, from: [0, -4.5], to: [32.96, -4.5] }, GE: { wall: 2, from: [0, 0], to: [0, -4.5] }, TI: { wall: 1, from: [4.49, 0.28], to: [6.76, -0.07] },
    CE: { wall: 11, from: [18, -1.7], to: [18, -4.9] },
  },
  storeys: { 0: [[9.64, 'blind']], 1: [[2.62, 'blind']], 2: [[33.01, 'blind']], 3: [[2.63, 'blind']], 4: [[6.28, 'blind']], 5: [[20.74, 'blind']], 6: [[7.03, 'blind']], 8: [[36.21, 'blind']], 11: [[28.11, 'blind']] },
  plain: [...['HI', 'MI', 'GI', 'TI'].map((f) => [f, 0, null, -0.8, 6.1, 0, 0x4b4a49]), ...['ME', 'GE'].map((f) => [f, 0, null, -0.8, 6.1, 0, MARBLE]), ...['P', 'Q', 'R', 'U', 'L'].map((f) => [f, 0, null, -0.8, 6.1, 0, MARBLE]), ['CE', 0, null, -0.8, 3.1, 0, 0x8b7a65]],
  panes: [
    ...rows.flatMap((y, k) => [['M', 1.4, 27.9, y + 0.2, y + 2.75, 0.04, BIG, OFFICE, 8, k + 1], ['G', 0.3, 32.7, y + 0.2, y + 2.75, 0.04, BIG, OFFICE, 9, k + 1], ['R', 1, 19.8, y + 0.8, y + 2.5, 0.04, WINDOW, 0, 6, k + 1], ['L', 1, 35, y + 0.8, y + 2.5, 0.04, WINDOW, 0, 10, k + 1]]),
    ['GI', 12, 14.2, 0, 3.2, 0.05, DOOR],
  ],
  boxes: [
    ['M', -0.35, 28.1, 5.1, 6.1, -0.4, 0.45, FASCIA], ['H', 0, 9.64, 5.11, 6.09, -0.4, 0.35, FASCIA], ['G', 0, 33.01, 5.1, 6.1, -0.4, 0.35, FASCIA],
    ...rows.map((y) => ['M', 1.2, 28.05, y + 2.72, y + 3.05, 0, 0.55, SAND]), ...[0.9, 4.25, 7.6, 10.95, 14.3, 17.65, 21, 24.35, 27.7].map((u) => ['M', u, u + 0.4, 6.1, 27.45, 0, 0.5, SAND]),
    // The strips of glass brick beside each window
    ...[1.3, 4.65, 8, 11.35, 14.7, 18.05, 21.4, 24.75].map((u) => ['M', u, u + 0.6, 6.1, 27.4, 0, 0.12, 0xb9cac6]),
    ...rows.map((y) => ['G', 0, 32.95, y + 2.6, y + 3.05, 0, 0.75, 0xcbc5ba]), ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => ['G', 3.62 * k, 3.62 * k + 0.42, 6.1, 27.45, 0, 0.8, 0xcbc5ba]),
    ...[0.05, 4.1, 8.2, 12.3, 16.4, 20.5, 24.4].flatMap((u) => pillar('M', u)), ...[0.3, 4.3].flatMap((u) => pillar('H', u)), ...[0.4, 4, 7.6, 11.2, 14.8, 18.4, 22, 25.6, 29.2].flatMap((u) => pillar('G', u, 1.2)),
    ['M', 5.6, 16.2, -0.3, 0.14, -4.95, -1.25, 0xd8d6cf], ['M', 5.6, 16.2, -0.3, 0.28, -4.95, -1.6, 0xd8d6cf],
    ['M', 18.02, 23, -0.8, 3.1, -4.9, -1.72, 0x8b7a65], ['M', 17.8, 23.2, 3.1, 3.3, -4.95, -1.45, 0x9a5b3f], ['M', 18.1, 22.9, 3.3, 3.6, -4.9, -2.1, 0xa3654a], ['M', 18.6, 22.4, 3.6, 3.9, -4.9, -2.8, 0x9a5b3f],
  ],
  floors: [
    ['M', [[0, 0], [28.1, 0], [28.1, -5.05], [0, -5.05]], 5.09, false, 0xd9d6ce], ['H', [[0, 0], [4.8, 0], [4.8, -4.2], [0, -4.2]], 5.08, false, 0xd9d6ce], ['G', [[0, 0], [33, 0], [33, -4.55], [0, -4.55]], 5.09, false, 0xd9d6ce],
  ],
  rails: [...rows.flatMap((y) => [['M', 1.3, 27.7, y, 0.95, 0.47, 'bars', 0xeeeae0], ['G', 0.4, 32.6, y, 0.95, 0.7, 'glass', 0xc4d3d2]])],
  boards: [
    ...rows.map((y) => ['H', 0.05, 9.6, y, y + 3.04, 0.04, 'relief']), ['M', 3.9, 10.1, 5.18, 6.02, 0.48, 'electra', 0.45], ['MI', 1.6, 12.2, 0.28, 5.05, 0.06, 'lobby', 0.4], ['HI', 0.8, 3.6, 0.3, 3.2, 0.06, 'warm', 0.45],
    ['GI', 8.6, 11.2, 0.3, 3.2, 0.06, 'warm', 0.45], ['GI', 15, 17.6, 0.3, 3.2, 0.06, 'warm', 0.45], ['M', 18.05, 22.98, 0, 3.1, -1.69, 'masonry'], ['CE', 0.02, 3.18, 0, 3.1, 0.03, 'masonry'],
  ],
  pictures: { relief: [382, 122, relief], electra: [560, 76, electra], lobby: [600, 270, lobby], warm: [200, 207, warm], masonry: [340, 214, masonry] },
  glows: [['MI', 6.5, 1.5, 3.4, 4, 2.2, 1.2], ['GI', 13, 1.4, 3, 3, 2, 1]],
  street: [['mulberry', 'M', 24.8, 2, 1.1], ['orange', 'G', 14, 1.5, 1.5], ['orange', 'G', 21.2, 1.5, 0.9], ['orange', 'G', 28.6, 1.5, 1.2], ['planter', 'M', 5.9, 0.3], ['planter', 'M', 10, 0.3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_27': { 4630: old, 4675: chemist, 31857: jeweller, 17021: hotel } };
