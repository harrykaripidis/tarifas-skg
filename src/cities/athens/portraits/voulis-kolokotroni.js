// Βουλής with Κολοκοτρώνη, at the back of the Old Parliament. Measured on Mapillary 1179250534397971, 1383794799954778, 2340729239703428, 839463472202277, 847331501424457, 1157959326320167 and 1160322406269800
// (December 2025), 6448373855213543 (February 2023) and 797287944572000 (April 2022) for what trees and cars hid later. See src/world/portrait.js for what the numbers are.
import { BIG, CLOTHES, DOOR, OFFICE, WINDOW, ground, says } from './draw.js';

const AT = [-169, -206];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

// The Old Parliament is a landmark with a model of its own, which has no porch and yellow walls on this side. Its back is hung before that model from the two houses opposite, a little in front of its ledges (0.3 m) and cornice (0.5 m).
const MARBLE = 0xe2dccd, BROWN = 0x5c5044, GREY = 0x9c907c, IVORY = 0xe9e3d3;
/** The wings: rough brown courses over a plinth with two marble bands. at: middles of the windows, metres. */
const courses = (wide, at) => (g, w, h) => {
  const m = w / wide, Y = (y) => h - (y / 8.45) * h, r = dice(23); ground(g, w, h, '#42382d');
  for (let y = 3.15, k = 0; y < 8.4; y += 0.44, k++) for (let x = k % 2 ? -0.8 : 0; x < wide; x += 1.6) (g.fillStyle = `hsl(${30 + 5 * r()} ${13 + 5 * r()}% ${27 + 7 * r()}%)`), g.fillRect(x * m + 1, Y(y + 0.39), 1.6 * m - 2, 0.35 * m), (g.fillStyle = 'rgba(30,20,12,.35)'), g.fillRect(x * m, Y(y + 0.09), 1.6 * m, 0.08 * m);
  for (let x = 0; x < wide; x += 1.9) (g.fillStyle = `hsl(32 ${17 + 5 * r()}% ${25 + 4 * r()}%)`), g.fillRect(x * m + 1, Y(2.75), 1.9 * m - 2, 1.4 * m);
  (g.fillStyle = '#d2cbba'), g.fillRect(0, Y(3.1), w, 0.32 * m), g.fillRect(0, Y(1.3), w, 1.3 * m), (g.fillStyle = '#9d9483'), g.fillRect(0, Y(0.85), w, 0.07 * m), g.fillRect(0, Y(2.84), w, 0.06 * m);
  for (const u of at) {
    const x = u * m; (g.fillStyle = '#d2cbbb'), g.fillRect(x - 1.05 * m, Y(7.3), 2.1 * m, 3.8 * m), (g.fillStyle = '#ebe6d9'), g.fillRect(x - 1.2 * m, Y(7.5), 2.4 * m, 0.25 * m), (g.fillStyle = '#1d2425'), g.fillRect(x - 0.72 * m, Y(7), 1.44 * m, 3.3 * m);
    (g.strokeStyle = '#5b6662'), (g.lineWidth = 2), g.beginPath(); for (const a of [-0.36, 0, 0.36]) g.moveTo(x + a * m, Y(7)), g.lineTo(x + a * m, Y(3.7)); for (const y of [4.7, 5.8]) g.moveTo(x - 0.72 * m, Y(y)), g.lineTo(x + 0.72 * m, Y(y));
    g.moveTo(x - 0.72 * m, Y(4.7)), g.lineTo(x + 0.72 * m, Y(5.8)), g.moveTo(x + 0.72 * m, Y(4.7)), g.lineTo(x - 0.72 * m, Y(5.8)), g.stroke();
  }
};
/** Wall and parapet of a wing, for its picture to lie on. */
const wing = (n, l) => [[n, -0.4, l + 0.4, -0.8, 8.49, 0, 0.42, BROWN], [n, -0.55, l + 0.55, 9.05, 11.5, 0, 0.55, GREY], [n, -0.7, l + 0.7, 8.5, 9.05, 0, 0.72, 0xc9c0ad], [n, -0.42, l + 0.42, -1.9, 0, 0, 0.45, 0xc4bcab]];
function door(g, w, h) {
  ground(g, w, h, '#ddd6c6'), (g.fillStyle = '#153d33'), g.fillRect(w * 0.16, h * 0.14, w * 0.68, h * 0.86), (g.fillStyle = '#0d2a23'), g.fillRect(w * 0.49, h * 0.14, w * 0.02, h * 0.86);
  for (const x of [0.21, 0.54]) for (const y of [0.18, 0.4, 0.62, 0.82]) (g.strokeStyle = '#2f6354'), (g.lineWidth = 3), g.strokeRect(w * x, h * y, w * 0.25, h * 0.15);
}
const porch = [
  ['P', -0.36, 10.9, -0.8, 8.5, -2.9, 0.05, MARBLE], ['P', 1, 9.5, 2.45, 8.05, 0, 0.4, 0x96382a],
  ['P', 0, 10.55, -0.8, 2.45, 0, 1.6, 0xd9d2c2], ['P', -0.36, 10.9, 8.05, 9.15, -2.9, 1.65, MARBLE], ['P', -0.6, 11.15, 9.15, 9.5, -3, 2, 0xeee9dc], ['P', -0.55, 11.1, 9.5, 11.6, -3, 0.56, IVORY],
  ...[0, 1, 2, 3, 4, 5].map((k) => ['P', 0.95, 9.6, -0.8, 2.05 - 0.38 * k, 1.6 + 0.27 * k, 1.87 + 0.27 * k, k % 2 ? 0xd2cbbb : 0xdfd9ca]),
  ['P', 0, 0.95, -0.8, 1.7, 1.6, 3.2, 0xd6cfbf], ['P', 9.6, 10.55, -0.8, 1.7, 1.6, 3.2, 0xd6cfbf],
  ...Array.from({ length: 15 }, (_, k) => ['P', -0.55 + 0.38 * k, 11.1 - 0.38 * k, 9.5 + 0.16 * k, 9.66 + 0.16 * k, 0, 1.95, 0xeee9dc]),
  ...Array.from({ length: 11 }, (_, k) => ['P', 0.9 + 0.38 * k, 9.65 - 0.38 * k, 9.55 + 0.16 * k, 9.71 + 0.16 * k, 1.8, 1.98, 0xa9503c]),
  ...[0.6, 3.72, 6.83, 9.95].flatMap((u) => [['P', u - 0.5, u + 0.5, 7.7, 8.05, 0.65, 1.6, 0xeee9dc], ['P', u - 0.48, u + 0.48, 2.45, 2.65, 0.65, 1.58, MARBLE]]),
  // the hall that rises behind the porch, before the yellow steps of the model
  ['P', -3.9, 15.3, 9.6, 17.6, -4.4, -3.6, IVORY], ['P', -4.2, 15.6, 17.6, 18.1, -4.8, -3.2, MARBLE], ['P', -4, 15.4, 12.1, 12.35, -4.4, -3.45, MARBLE],
  ...wing('S', 6.3), ...wing('T', 6.28), ...wing('L', 10.36), ['G', 0, 8.3, 3.21, 8.49, 0, 0.42, 0xdccda6], ['H', 0, 8.5, 3.21, 8.49, 0, 0.42, 0xdccda6], ['G', 0, 8.3, 8.5, 11.5, 0, 0.56, 0xdfd5bd], ['H', 0, 8.5, 8.5, 11.5, 0, 0.56, 0xdfd5bd],
];

const CREAM = 0xe9dcc0, TRIM = 0xf0e9da, PIER = 0xd3c5ae;
/** A bay of the chemist's shop: shelves, white jars on a table, the name on the beam. */
const jars = (named, open) => (g, w, h) => {
  ground(g, w, h, '#2b2422'); const r = dice(31), top = h * 0.33;
  const f = g.createLinearGradient(0, h * 0.03, 0, h * 0.2); f.addColorStop(0, '#9fc0cf'), f.addColorStop(1, '#5f7c86'), (g.fillStyle = f), g.fillRect(w * 0.05, h * 0.03, w * 0.9, h * 0.17);
  (g.strokeStyle = '#4a403c'), (g.lineWidth = 2), g.strokeRect(w * 0.05, h * 0.225, w * 0.9, h * 0.08); if (named) says(g, 'The Naxos Apothecary', w * 0.5, h * 0.265, w * 0.7, 'serif', h * 0.036, '#8d8078', 500);
  (g.fillStyle = open ? '#17120f' : '#241b15'), g.fillRect(w * 0.05, top, w * 0.9, h * 0.64);
  if (open) { (g.strokeStyle = '#70583c'), (g.lineWidth = 3); for (let x = 0.34; x < 0.95; x += 0.12) g.strokeRect(w * x, h * 0.42, w * 0.12, h * 0.5); (g.fillStyle = '#0e0c0b'), g.fillRect(w * 0.05, top, w * 0.2, h * 0.64), (g.fillStyle = '#ffd48a'); for (const x of [0.4, 0.6, 0.8]) g.fillRect(w * x, h * 0.38, 5, 5); return; }
  (g.fillStyle = '#b9cbbf'), g.fillRect(w * 0.05, top, w * 0.9, h * 0.07);
  for (let s = 0; s < 4; s++) { const y = h * (0.5 + 0.075 * s); (g.fillStyle = '#4d3826'), g.fillRect(w * 0.12, y, w * 0.76, 3); for (let x = 0.13; x < 0.86; x += 0.045) (g.fillStyle = ['#3f281b', '#a89f8b', '#5f422a', '#2a2520'][Math.floor(4 * r())]), g.fillRect(w * x, y - h * 0.03, w * 0.03, h * 0.03); }
  (g.fillStyle = '#22292b'), g.fillRect(w * 0.1, h * 0.83, w * 0.8, h * 0.03), g.fillRect(w * 0.13, h * 0.83, 6, h * 0.14), g.fillRect(w * 0.85, h * 0.83, 6, h * 0.14);
  for (const [x, b] of [[0.17, 0.1], [0.3, 0.09], [0.46, 0.14], [0.64, 0.09], [0.76, 0.1]]) (g.fillStyle = '#eef0ec'), g.fillRect(w * x, h * 0.83 - w * b * 1.4, w * b, w * b * 1.4), (g.fillStyle = '#3b4650'), g.fillRect(w * (x + b * 0.3), h * 0.83 - w * b * 0.8, w * b * 0.4, w * b * 0.35);
  (g.strokeStyle = '#c9a13f'), (g.lineWidth = 2), g.beginPath(), g.arc(w * 0.5, h * 0.47, w * 0.05, 0, 7), g.stroke();
};
function louvre(g, w, h) { ground(g, w, h, '#2a2220'), (g.fillStyle = '#433733'); for (let y = 4; y < h; y += 8) g.fillRect(6, y, w - 12, 3); }
/** Brackets under the eaves. */
const brackets = (n, long, y, top, col) => Array.from({ length: Math.floor(long) }, (_, k) => [n, k + 0.35, k + 0.65, y, top, 0, 0.7, col]);

/** Tall windows as pictures: the ones of the wall shader keep a margin of wall inside their pane, and these stand in frames of their own. */
const sash = (frame) => (g, w, h) => {
  ground(g, w, h, frame); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#8fa5b3'), f.addColorStop(0.5, '#46535d'), f.addColorStop(1, '#2a3036'), (g.fillStyle = f);
  for (const x of [0.08, 0.54]) g.fillRect(w * x, h * 0.27, w * 0.38, h * 0.69); g.fillRect(w * 0.08, h * 0.04, w * 0.84, h * 0.19);
};

const bays = [21.65, 25.1, 28.55, 32, 35.45], east = [1.2, 4.6, 8, 11.4, 14.8], turn = [0.55, 3.05, 5.55, 8.05, 10.45];
const F1 = 6.8, F2 = 11.3;
const window = (n, a, b, y, top, s) => [[n, a - 0.25, b + 0.25, y, top + 0.2, 0, 0.06, TRIM], [n, a - 0.4, b + 0.4, top + 0.2, top + 0.45, 0, 0.3, TRIM]];
const upstairs = [...[...east, ...bays].map((u) => ['K', u + 0.85, u + 2.15]), ...turn.map((u) => ['V', u + 0.55, u + 1.7])];
/** Balcony on brackets. */
const balcony = (n, a, b, y, col = TRIM) => [[n, a, b, y - 0.08, y + 0.17, 0, 1.15, col], ...(b - a > 5 ? [a + 0.3, (a + b) / 2 - 0.13, b - 0.56] : [a + 0.25, b - 0.51]).map((u) => [n, u, u + 0.26, y - 0.75, y - 0.08, 0, 0.8, col])];
const high = [['K', 24.9, 35.2, F1 + 0.35], ['K', 25.1, 28.1, F2 + 0.35], ['K', 32, 35, F2 + 0.35], ['K', 4.4, 14.6, F1 + 0.35], ['K', 4.6, 7.6, F2 + 0.35], ['K', 11.4, 14.4, F2 + 0.35], ['V', 2.7, 10.5, F1 + 0.35], ['V', 2.9, 5.5, F2 + 0.35], ['V', 7.9, 10.5, F2 + 0.35]];
const naxos = {
  name: 'voulis-kolokotroni naxos', at: AT, seed: 9702, levels: 3, gf: 6.8, fh: 4.5, back: 0, first: 9, paint: CREAM, slab: [0.2, TRIM],
  ring: [[0.9, 21.4, 1], [2.7, 8.4, 1], [41.4, 14.1, 2], [40.8, 16.4, 2], [43.6, 17.1, 2], [42, 27.1, 2], [44.7, 27.8, 2], [44, 34.2, 0], [32, 32.2, 0], [30.2, 43, 0], [18.8, 41.1, 0], [21.5, 24.9, 0]],
  frames: { V: { wall: 0 }, K: { wall: 1 }, R: { wall: 1, from: [38.43, 11.83], to: [27.98, 11.55] } },
  storeys: { 0: [[13.12, 'blind']], 1: [[39.12, 'blind']] },
  plain: [['V', 0, null, -0.8, 6.8, 0, CREAM], ['K', 0, null, -0.8, 6.8, 0, CREAM]],
  panes: [['K', 15, 17.6, 0.2, 5.6, 0.05, BIG, OFFICE], ['K', 8.2, 10.8, 0.2, 5.6, 0.05, BIG, CLOTHES], ['K', 1.4, 4, 0.2, 5.6, 0.05, BIG, OFFICE]],
  boxes: [
    ...upstairs.flatMap(([n, a, b]) => [...window(n, a, b, F1 + 0.2, F1 + 3.2), ...window(n, a, b, F2 + 0.2, F2 + 3)]),
    ...high.flatMap(([n, a, b, y]) => balcony(n, a, b, y)),
    ...[21.1, 24.6, 28.05, 31.5, 34.95, 38.4].flatMap((u) => [['K', u, u + 0.6, -0.8, 5.75, 0, 0.3, PIER], ['K', u - 0.08, u + 0.68, 5.55, 5.8, 0, 0.4, TRIM], ['K', u - 0.06, u + 0.66, -0.8, 0.9, 0, 0.36, PIER]]),
    ...[0, 2.5, 5, 7.5, 9.95, 12.35].flatMap((u) => [['V', u, u + 0.55, -0.8, 5.75, 0, 0.3, PIER], ['V', u, u + 0.6, 5.55, 5.8, 0, 0.4, TRIM]]),
    ['K', 0, 39.1, 5.8, 6.1, 0, 0.35, TRIM], ['V', 0, 13.12, 5.8, 6.1, 0, 0.35, TRIM], ['K', 0, 39.1, 6.5, 6.75, 0, 0.3, TRIM], ['V', 0, 13.12, 6.5, 6.75, 0, 0.3, TRIM], ['K', 0, 39.1, 11, 11.25, 0, 0.22, TRIM], ['V', 0, 13.12, 11, 11.25, 0, 0.22, TRIM],
    ['K', -0.1, 39.9, 15.8, 16.15, -0.4, 0.95, TRIM], ['V', -0.9, 13.12, 15.82, 16.13, -0.4, 0.93, TRIM],
    ...wing('R', 10.46),
    ...brackets('K', 39.1, 15.4, 15.79, 0xa89c88), ...brackets('V', 13.1, 15.4, 15.79, 0xa89c88),
    ['K', 19.4, 20.9, -0.8, 5, 0, 0.05, 0x1f1c1b],
    ...[0.6, 1.2, 1.8, 2.4, 3, 3.6, 4.2, 4.8, 5.4].flatMap((y) => [['K', 0, 1.2, y, y + 0.05, 0, 0.03, 0xbfb196], ['K', 4.2, 8, y, y + 0.05, 0, 0.03, 0xbfb196], ['K', 11, 14.8, y, y + 0.05, 0, 0.03, 0xbfb196], ['K', 17.8, 19.4, y, y + 0.05, 0, 0.03, 0xbfb196]]),
  ],
  rails: high.map(([n, a, b, y]) => [n, a + 0.03, b - 0.03, y + 0.17, 0.95, 1.1, 'ornate', 0x1d1e20]),
  boards: [['K', 21.7, 24.6, 0.15, 5.6, 0.06, 'jars', 0.25], ['K', 25.2, 28.05, 0.15, 5.6, 0.06, 'named', 0.25], ['K', 28.65, 31.5, 0.15, 5.6, 0.06, 'jars', 0.25], ['K', 32.1, 34.95, 0.05, 5.6, 0.06, 'open', 0.3], ['K', 35.55, 38.4, 0.15, 5.6, 0.06, 'jars', 0.25],
    ['V', 0.55, 2.5, 0.15, 5.6, 0.06, 'jars', 0.25], ...[3.05, 5.55, 8.05].flatMap((u) => [['V', u, u + 1.95, 0.15, 4.3, 0.06, 'jars', 0.25], ['V', u, u + 1.95, 4.3, 5.6, 0.07, 'louvre']]), ['V', 10.5, 12.35, 0, 5.6, 0.06, 'louvre'],
    ['R', -0.4, 10.86, 0, 8.45, 0.45, 'wing'], ...upstairs.flatMap(([n, a, b]) => [[n, a, b, F1 + 0.4, F1 + 3.2, 0.09, 'sash'], [n, a, b, F2 + 0.4, F2 + 3, 0.09, 'sash']])],
  pictures: { wing: [460, 345, courses(11.26, [2.3, 5.6, 8.9])], sash: [90, 200, sash('#2a2627')], jars: [225, 420, jars(false, false)], named: [225, 420, jars(true, false)], open: [225, 420, jars(true, true)], louvre: [120, 160, louvre] },
  glows: [['K', 33.5, 1.2, 3, 2.6, 2, 1.2], ['K', 26.6, 1.2, 3, 2.4, 2, 1], ['V', 5.5, 1.2, 3, 2.4, 2, 0.9]],
  street: [['mulberry', 'K', 21.9, 1.8, 1], ['mulberry', 'K', 37.2, 1.8, 1]],
};

const LILAC = 0xcbbdbd, WHITE = 0xece7df, CLAY = 0xb0523a, HOARD = 0x121111;
function arches(g, w, h) {
  const m = w / 10.6, Y = (y) => h - (y / 5.6) * h; ground(g, w, h, '#e3dcd4');
  for (const u of [1.55, 4, 6.5, 8.95]) {
    const x = u * m; for (const [r, col] of [[1.2, '#cbb9b4'], [1.1, '#efeae2'], [1.02, '#c5b1ac'], [0.92, '#191a1b']]) (g.fillStyle = col), g.beginPath(), g.arc(x, Y(3.9), r * m, Math.PI, 0), g.lineTo(x + r * m, h), g.lineTo(x - r * m, h), g.fill();
    (g.fillStyle = '#b0523a'), g.fillRect(x - 0.11 * m, Y(5.15), 0.22 * m, 0.3 * m);
  }
}
function scrawl(g, w, h) {
  ground(g, w, h, '#131212'); const r = dice(77);
  for (let k = 0; k < 12; k++) { (g.strokeStyle = ['#c9c9c4', '#8d8d88', '#5f625f', '#4f9a55'][k % 4]), (g.lineWidth = 1 + 2 * r()); let x = w * (0.03 + 0.85 * r()), y = h * (0.2 + 0.55 * r()); g.beginPath(), g.moveTo(x, y); for (let i = 0; i < 9; i++) g.quadraticCurveTo(x + 16 * r() - 4, y - 24 * r() + 10, (x += 7 * r()), y + 22 * r() - 11); g.stroke(); }
  for (let k = 0; k < 14; k++) (g.fillStyle = '#9b9a94'), g.fillRect(w * r(), h * r(), 2 + 5 * r(), 2 + 4 * r());
}
// cloth and not the game's scaffold net, which looks like a wire fence from so near
function net(g, w, h) {
  ground(g, w, h, '#1fa873'); const r = dice(9);
  for (let x = 0; x < w; x += 9 + 16 * r()) (g.fillStyle = r() > 0.5 ? 'rgba(120,240,185,.22)' : 'rgba(0,60,40,.25)'), g.beginPath(), g.moveTo(x, 0), g.lineTo(x + 8, 0), g.lineTo(x + 14 * r(), h), g.lineTo(x - 5, h), g.fill();
  (g.fillStyle = 'rgba(225,235,230,.55)'); for (let x = 60; x < w; x += 140) g.fillRect(x, 0, 2, h); g.fillRect(0, h * 0.45, w, 1.5);
}
function room(g, w, h) { ground(g, w, h, '#77787a'), (g.fillStyle = '#4b4c50'), g.fillRect(w * 0.06, h * 0.05, w * 0.88, h * 0.5), (g.fillStyle = '#d9d6d0'), g.fillRect(w * 0.18, h * 0.58, w * 0.64, h * 0.2), (g.fillStyle = '#f1efe9'), g.fillRect(w * 0.24, h * 0.52, w * 0.22, h * 0.1), g.fillRect(w * 0.54, h * 0.52, w * 0.22, h * 0.1), (g.fillStyle = '#2f3033'), g.fillRect(w * 0.18, h * 0.78, w * 0.64, h * 0.06); }

const G1 = 6.1, G2 = 11;
const holes = [...[3, 5.4, 7.9, 10.3, 14.2].map((u) => ['N', u]), ...[2.2, 5.2, 8, 10.6, 13, 15.6, 18.2].map((u) => ['E', u])];
const iron = [['N', 1.2, 12.1, G1], ['N', 1.4, 12.1, G2], ...[G1, G2].flatMap((y) => [['E', 14.2, 19.5, y], ['E', 6.6, 12, y]])];
const lilac = {
  name: 'voulis-kolokotroni lilac', at: AT, seed: 23034, levels: 3, gf: 6.1, fh: 4.9, back: 0, first: 9, paint: LILAC, slab: [0.2, WHITE],
  ring: [[-21.5, 2.2, 1], [-5.6, 5, 1], [-8.9, 24.9, 0], [-20.1, 23.1, 2], [-18.8, 15.4, 2], [-23.5, 14.7, 0]],
  frames: {
    N: { wall: 0 }, E: { wall: 1 },
    // fronts of the Old Parliament across the street
    P: { wall: 0, from: [9.8, 13.0], to: [-0.75, 13.03] }, S: { wall: 0, from: [-9.12, 16.23], to: [-9.12, 9.93] }, T: { wall: 0, from: [18.27, 9.78], to: [18.36, 16.06] }, L: { wall: 0, from: [28.63, 9.78], to: [18.27, 9.78] },
    G: { wall: 0, from: [-0.81, 16.18], to: [-9.12, 16.23] }, H: { wall: 0, from: [18.36, 16.06], to: [9.85, 16.14] },
  },
  storeys: { 0: [[16.14, 'blind']], 1: [[20.17, 'blind']] },
  plain: [['N', 0, null, -0.8, 6.1, 0, LILAC], ['E', 0, null, -0.8, 6.1, 0, LILAC]],
  panes: [['N', 13.5, 14.9, 1, 4.6, 0.05, WINDOW, 0, 1, 0], ['E', 1, 19, 1.2, 4.7, 0.05, WINDOW, 0, 7, 0], ['N', 15.2, 16, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ...holes.flatMap(([n, u]) => [G1, G2].flatMap((y) => [[n, u - 0.9, u + 0.9, y + 0.1, y + 3.4, 0, 0.06, WHITE], [n, u - 1.05, u + 1.05, y + 3.4, y + 3.65, 0, 0.3, WHITE]])),
    ...holes.flatMap(([n, u]) => [[n, u - 0.7, u + 0.7, G2 + 3.65, G2 + 3.85, 0, 0.26, WHITE], [n, u - 0.95, u - 0.7, G2 + 2.85, G2 + 3.1, 0.06, 0.12, CLAY], [n, u + 0.7, u + 0.95, G2 + 2.85, G2 + 3.1, 0.06, 0.12, CLAY]]),
    ...iron.flatMap(([n, a, b, y]) => balcony(n, a, b, y, 0xd9d3cb)),
    ...[['N', 0], ['N', 0.85], ['N', 11.75], ['N', 12.6], ['E', 19.55], ['E', 0.05]].flatMap(([n, u]) => [[n, u, u + 0.6, G2 - 0.1, G2 + 3.4, 0, 0.14, WHITE], [n, u, u + 0.6, G2 + 3.4, G2 + 3.9, 0, 0.2, CLAY]]),
    ...['N', 'E'].flatMap((n) => { const l = n === 'N' ? 16.14 : 20.17; return [[n, 0, l, 5.6, 5.85, 0, 0.25, WHITE], [n, 0, l, 10.6, 10.85, 0, 0.2, WHITE], [n, 0, l, 14.95, 15.25, 0, 0.25, WHITE]]; }),
    ['N', -0.95, 16.14, 15.9, 16.1, -0.3, 0.95, WHITE], ['E', 0, 21.1, 15.91, 16.09, -0.3, 0.93, WHITE], ['N', -1, 16.14, 16.1, 16.4, -0.5, 1, 0xa9452f], ['E', 0, 21.17, 16.11, 16.39, -0.5, 0.98, 0xa9452f],
    ['N', -9.1, -0.9, -0.6, 0.6, 11.75, 12.05, 0xd6cfbf], ['N', 9.9, 18.2, -0.6, 0.6, 11.65, 11.95, 0xd6cfbf],
    ...porch,
    ...brackets('N', 16.1, 15.5, 15.88, CLAY), ...brackets('E', 20.1, 15.5, 15.88, CLAY),
    // the hoarding goes round the corner on the pavement
    ['N', -0.75, 16.1, -0.4, 2.35, 2.1, 2.18, HOARD], ['E', 1.5, 22.3, -0.4, 2.3, 0.65, 0.73, 0x121111],
    ...[-0.55, 2.9, 6.9, 10.9, 14.9].map((u) => ['N', u, u + 0.06, 0, 4.7, 1.1, 1.16, 0xaeb1b0]),
  ],
  rails: [...iron.map(([n, a, b, y]) => [n, a + 0.03, b - 0.03, y + 0.17, 0.95, 1.1, 'ornate', 0x26272a]), ['N', -9.1, -0.9, 0.6, 0.85, 11.9, 'bars', 0x24282a], ['N', 9.9, 18.2, 0.6, 0.85, 11.8, 'bars', 0x24282a]],
  rounds: [0.6, 3.72, 6.83, 9.95].map((u) => ['P', u, 1.12, 0.38, 2.6, 7.75, 0xe6e0d2]),
  boards: [['L', -0.4, 10.76, 0, 8.45, 0.45, 'wing'], ['S', -0.4, 6.7, 0, 8.45, 0.45, 'side'], ['T', -0.4, 6.68, 0, 8.45, 0.45, 'side'], ['P', 4.05, 6.5, 2.45, 6, 0.43, 'door'],
    ...['G', 'H'].flatMap((n) => [1.6, 4.2, 6.8].map((u) => [n, u - 0.7, u + 0.7, 3.8, 7.2, 0.45, 'pale'])), ...[-2.4, 0, 2.6, 5.7, 8.8, 11.4, 13.8].map((u) => ['P', u - 0.55, u + 0.55, 12.9, 15.1, -3.57, 'pale']),
    ['N', 1.4, 12, 0, 5.6, 0.06, 'arches'], ['N', -0.6, 16.1, 2.35, 4.35, 1.2, 'net'], ['E', 1.5, 21.35, 2.3, 4.2, 0.6, 'net'], ...[-0.7, 4.9, 10.5].map((u) => ['N', u, u + 5.6, 0, 2.3, 2.21, 'scrawl']), ['N', 3.4, 4.35, 0.6, 2.05, 2.24, 'room'], ['N', 12.6, 13.55, 0.6, 2.05, 2.24, 'room'], ...[4.6, 10.4, 16.2].map((u) => ['E', u, u + 5.8, 0, 2.25, 0.76, 'scrawl']),
    ...holes.flatMap(([n, u]) => [G1, G2].map((y) => [n, u - 0.6, u + 0.6, y + 0.3, y + 3.1, 0.09, 'pale']))],
  pictures: { wing: [460, 345, courses(11.26, [2.3, 5.6, 8.9])], side: [280, 333, courses(7.1, [])], door: [110, 160, door], pale: [90, 200, sash('#d9d4cf')], net: [700, 80, net], arches: [530, 280, arches], scrawl: [464, 184, scrawl], room: [95, 145, room] },
  street: [['orange', 'N', 4.9, 1.65, 1], ['orange', 'N', 8.3, 1.65, 0.8], ['orange', 'N', 11.9, 1.65, 1.05],
    // across the street, before the Old Parliament, which has no portrait to hang them on
    ['orange', 'N', -2.2, 13.8, 1.25], ['orange', 'N', -5.0, 13.6, 1.25], ['orange', 'N', -7.4, 13.9, 1.15], ['orange', 'N', 16.7, 13.7, 1.1], ['orange', 'N', 12.9, 13.7, 1.1], ['orange', 'N', -12.2, 7.7, 0.85], ['orange', 'N', -8.2, 7.7, 0.9], ['lamp', 'N', -1.6, 10.6], ...[-2.6, -4.6, -6.6].map((u) => ['bollard', 'N', u, 7.8])],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_26': { 9702: naxos, 23034: lilac } };
