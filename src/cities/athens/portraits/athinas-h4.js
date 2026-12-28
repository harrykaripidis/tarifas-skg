// Αθηνάς with Βαρβάκειος square: the pink neoclassical house of the taverna. Mapillary 640704002464117, 1172058835087400, 1583463922675217 and 25866956849555217 (December 2025), and 1786515441764396 and 587928646743066 (June 2023) for the front on Αθηνάς.
// The map gives the house seven storeys; the photos show two and a small attic, so the heights come from them. The ring also takes in the end of the grey house next door on Αθηνάς, which is painted here as its own part.
import { BIG, CAFE, DOOR, SMALL, ground, plate, says } from './draw.js';

const AT = [-691, -526];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const PINK = 0xd99a80, WHITE = 0xd6d1c8, TILE = 0x8e4a38, IRON = 0x272523, RUST = 0x3f2623, WOOD = 0x8a5a34;

/** A tall window with closed shutters under a pediment; foot: with a balustrade before it. */
const window = (foot) => (g, w, h) => {
  ground(g, w, h, '#d99a80'); const m = w / 2.1;
  (g.fillStyle = '#e2ded6'), g.fillRect(w * 0.1, m * 0.62, w * 0.8, h), g.fillRect(0, m * 0.6, w, m * 0.16);
  g.beginPath(), g.moveTo(0, m * 0.6), g.lineTo(w / 2, m * 0.06), g.lineTo(w, m * 0.6), g.fill();
  (g.fillStyle = '#b5a89c'), g.beginPath(), g.moveTo(w * 0.2, m * 0.53), g.lineTo(w / 2, m * 0.21), g.lineTo(w * 0.8, m * 0.53), g.fill();
  const x = w * 0.2, b = w * 0.6, y = m * 0.98; (g.fillStyle = '#2c211c'), g.fillRect(x, y, b, h - y);
  for (const s of [0.03, 0.52]) { (g.fillStyle = '#4b352b'), g.fillRect(x + b * s, y + 4, b * 0.45, h - y); (g.fillStyle = '#35261f'); for (let k = y + 10; k < h; k += 6) g.fillRect(x + b * (s + 0.06), k, b * 0.33, 2.5); }
  if (foot) { const t = h - m * 0.85; (g.fillStyle = '#e8e4dc'), g.fillRect(x, t, b, m * 0.12), g.fillRect(x, h - m * 0.12, b, m * 0.12); for (let k = 0; k < 6; k++) g.beginPath(), g.ellipse(x + b * (0.09 + 0.164 * k), h - m * 0.42, m * 0.065, m * 0.34, 0, 0, 7), g.fill(); }
};
const plainWindow = (g, w, h) => { ground(g, w, h, '#8d8a82'); (g.fillStyle = '#26221f'), g.fillRect(w * 0.1, h * 0.04, w * 0.8, h * 0.96), (g.fillStyle = '#4a3f37'), g.fillRect(w * 0.47, h * 0.04, w * 0.06, h); };
const stripes = (g, w, h) => { ground(g, w, h, '#ddd3c6'); (g.fillStyle = '#a32c36'); const n = 19; for (let k = 0; k < n; k++) g.fillRect((w * k) / n, 0, (w / n) * 0.54, h); };
/** What is seen through the glass of the terrace: dark, with small warm lamps and tables. */
function inside(g, w, h) {
  ground(g, w, h, '#0d0a09'); const r = dice(11);
  for (let k = 0; k < 7; k++) (g.fillStyle = k % 2 ? '#1d140e' : '#151110'), g.fillRect((w * k) / 7 + 4, h * 0.12, w / 7 - 8, h * 0.6);
  for (let k = 0; k < 16; k++) (g.fillStyle = ['#6d4528', '#54351f', '#7d5a38'][k % 3]), g.fillRect(w * r(), h * (0.7 + 0.1 * r()), 34, 6);
  for (let k = 0; k < 70; k++) (g.fillStyle = '#e9a54e'), g.fillRect(w * r(), h * (0.1 + 0.5 * r()), 2, 2);
}
function kebab(g, w, h) {
  ground(g, w, h, '#1d1c1d'); (g.fillStyle = '#2d2c2d'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.02 + 0.245 * k), h * 0.05, w * 0.225, h * 0.3);
  says(g, 'BOULOUKOS', w / 2, h * 0.52, w * 0.9, 'slab', h * 0.36, '#cf4a2a'), says(g, 'K E B A B', w / 2, h * 0.84, w * 0.5, 'slab', h * 0.2, '#cf4a2a');
}
function grocer(g, w, h) {
  ground(g, w, h, '#3a3329'); const r = dice(5); (g.fillStyle = '#14110f'), g.fillRect(w * 0.05, h * 0.32, w * 0.9, h * 0.68);
  for (let k = 0; k < 60; k++) (g.fillStyle = ['#a8713a', '#c4b48e', '#6c7a4a', '#8a3b2a'][k % 4]), g.fillRect(w * (0.07 + 0.8 * r()), h * (0.42 + 0.12 * (k % 5)), 11, 10);
  (g.fillStyle = '#b3a98c'), g.fillRect(w * 0.05, h * 0.06, w * 0.9, h * 0.2);
}
function sign(g, w, h) {
  ground(g, w, h, '#e4dfd2'); (g.strokeStyle = '#6a6250'), (g.lineWidth = 3), g.strokeRect(2, 2, w - 4, h - 4);
  says(g, 'ΑΛΕΞΑΝΔΡΙΝΟ', w / 2, h * 0.36, w * 0.62, 'plain', h * 0.34, '#a08a52'), says(g, 'ΣΟΥΒΛΑΚΙ - ΚΕΜΠΑΠ', w / 2, h * 0.75, w * 0.6, 'plain', h * 0.2, '#2b2f3c');
  for (const x of [0.09, 0.91]) says(g, 'Α', w * x, h * 0.42, w * 0.1, 'slab', h * 0.34, '#26335c'), (g.fillStyle = '#26335c'), g.fillRect(w * (x - 0.03), h * 0.68, w * 0.06, 3);
}

const V7 = [2.8, 5.3, 7.9, 10.4, 12.9, 15.35, 18.65], A6 = [5.2, 8.35, 10.3, 12.25, 14.15, 16.2];
const taverna = {
  name: 'athinas-h4 taverna', at: AT, seed: 28745, levels: 2, gf: 6.4, fh: 5.9, back: 0, first: 9, paint: PINK, slab: [0.2, WHITE], worn: 0.25,
  ring: [[-16.1, 16.4, 0], [-15, 11.7, 0], [-22.7, 10.6, 0], [-17.8, -4.1, 1], [1.7, 0.5, 1], [-2, 18.3, 0]],
  frames: { V: { wall: 3 }, A: { wall: 4 } },
  storeys: { 3: [[20.07, 'blind']], 4: [[18.16, 'blind']] },
  plain: [['V', 0, null, -0.8, 6.4, 0, 0x4a3a34], ['A', 0, 4.2, -0.8, 6.4, 0, 0x6b665d], ['A', 4.2, null, -0.8, 6.4, 0, 0x4a3a34]],
  panes: [['V', 0.9, 3.9, 0, 3.4, 0.05, BIG, CAFE], ['V', 18.2, 19.8, 0, 2.8, 0.05, BIG, SMALL], ['A', 4.7, 8.7, 0, 3.4, 0.05, BIG, SMALL, 2], ['A', 9.7, 11.6, 0, 3.2, 0.05, BIG, CAFE], ['A', 12.1, 14.1, 0, 3.2, 0.05, BIG, CAFE], ['A', 15, 17.4, 0, 3.2, 0.05, DOOR]],
  boxes: [
    ...[[0, 1.15], [16.55, 17.45], [19.6, 20.07]].flatMap(([a, z]) => [['V', a, z, 6.5, 10.9, 0, 0.14, WHITE], ['V', a, z + 0.02, 10.35, 10.88, 0, 0.24, 0xe2ded6]]),
    ...[[4.2, 4.5], [6.25, 7.15], [17.2, 18.16]].flatMap(([a, z]) => [['A', a, z, 6.5, 10.9, 0, 0.14, WHITE], ['A', a, z, 10.35, 10.88, 0, 0.24, 0xe2ded6]]),
    ['V', 0, 20.07, 10.9, 11.8, 0, 0.18, 0xc9c5bb], ['A', 4.2, 18.16, 10.9, 11.8, 0, 0.18, 0xc0bdb3], ['V', -0.5, 20.07, 11.8, 12.2, 0, 0.55, WHITE], ['A', 4.2, 18.16, 11.8, 12.2, 0, 0.55, WHITE],
    ['V', -0.7, 20.07, 12.2, 12.42, -0.6, 0.72, TILE], ['A', 4.1, 18.16, 12.2, 12.41, -0.6, 0.72, TILE],
    ['A', 0, 4.18, 6.4, 11.7, 0, 0.05, 0x8d8a82], ['A', 0, 4.18, 11.7, 11.95, 0, 0.5, TILE], ['A', 0, 4.18, 11.95, 12.42, 0, 0.05, 0x7d7a72],
    ['V', 12.2, 18.8, 12.3, 15.2, -6.5, -1.4, PINK], ['V', 11.9, 19.1, 15.2, 15.45, -6.8, -1.1, TILE], ['V', 13, 18, 15.45, 15.9, -5.7, -2.4, TILE],
    ['A', 4.4, 8.6, 12.3, 15.2, -6.5, -1.4, PINK], ['A', 4.1, 8.9, 15.2, 15.45, -6.8, -1.1, TILE], ['A', 5, 8, 15.45, 15.9, -5.7, -2.4, TILE],
    ['V', 14, 14.7, 13.7, 14.6, -1.4, -1.36, 0x3a2b25], ['V', 16.3, 17, 13.7, 14.6, -1.4, -1.36, 0x3a2b25],
    ['V', 2.2, 3, 12.4, 13.5, -2.6, -1.9, 0xb9b3a8], ['V', 9, 9.8, 12.4, 13.4, -2.6, -1.9, 0xb9b3a8], ['A', 11.5, 12.2, 12.4, 13.4, -2.6, -1.9, 0xb9b3a8],
    ['V', 4, 16.3, 6.62, 6.82, 0, 0.95, WHITE], ['A', 7.7, 15.1, 6.62, 6.82, 0, 0.95, WHITE], ...[5, 8.3, 11.6, 14.9].map((u) => ['V', u, u + 0.25, 6.3, 6.62, 0, 0.7, WHITE]),
    ['V', -0.6, 20.07, 6.05, 6.28, 0, 1.3, 0x4f302b], ['V', -0.6, 5.4, 6.04, 6.3, 1.3, 1.4, 0xd9d9d5], ['A', 0, 18.16, 6, 6.2, 0, 2, RUST], ['A', 0, 18.16, 5.86, 6.24, 2, 2.05, 0x4d302c],
    ['V', 0, 0.75, -0.8, 6.05, 0, 0.12, 0x9c9486], ['A', 17.5, 18.16, -0.8, 6, 0, 0.12, 0x9c9486], ['A', 9.05, 9.5, -0.8, 6, 0, 0.12, 0xc9c5bd], ['A', 11.68, 12.02, -0.8, 3.4, 0, 0.12, 0xc9c5bd], ['A', 14.3, 14.7, -0.8, 6, 0, 0.12, 0xc9c5bd],
    ...[4.6, 6.8, 9, 11.2, 13.4, 15.6, 17.8].map((u) => ['V', u, u + 0.13, -0.3, 2.75, 2.7, 2.83, WOOD]), ['V', 4.6, 17.93, 0.85, 0.95, 2.7, 2.83, WOOD], ['V', 4.6, 17.93, -0.3, 0.6, 2.73, 2.8, 0x3b2a20],
    ...[7.2, 10.8, 14.2].map((u) => ['V', u, u + 1.3, 0.7, 0.78, 3.2, 3.95, WOOD]), ...[7.75, 11.35, 14.75].map((u) => ['V', u, u + 0.2, -0.3, 0.7, 3.48, 3.68, 0x3b2a20]),
  ],
  rounds: [...[6, 9.9, 13.3, 17].map((u) => ['V', u, 3.4, 0.3, -0.3, 0.9, 0xb81a22]), ['A', 11.2, 2.7, 0.24, 0.9, 1.7, 0xb81a22], ['A', 11.2, 2.7, 0.17, 1.7, 2.3, 0xb81a22], ['A', 11.2, 2.7, 0.09, 2.3, 2.8, 0xb81a22], ['A', 11.2, 2.7, 0.04, -0.3, 0.9, 0xc9c9c5]],
  rails: [['V', 4.05, 16.25, 6.82, 0.95, 0.9, 'ornate', IRON], ['A', 7.75, 15.05, 6.82, 0.95, 0.9, 'ornate', IRON]],
  cloths: [...[0.3, 6.2, 12.1].map((u) => ['V', u, u + 5.8, 5.95, 3, 2.9, 0xc58f8c, 0.02]), ['V', 18.1, 20, 5.95, 2.4, 1.7, 0x9c1e2a, 0.35], ['A', 14.8, 18, 5.9, 2.2, 1.7, 0xc58f8c, 0.02], ['A', 4.4, 8.9, 5.9, 1.2, 2.1, 0x5c2028]],
  boards: [
    ...V7.map((u, k) => ['V', u - 0.95, u + 0.95, 6.84, 10.7, 0.04, k === 0 || k === 6 ? 'athinas-h4 foot' : 'athinas-h4 window']), ...A6.map((u, k) => ['A', u - 0.87, u + 0.87, 6.84, 10.7, 0.04, k === 0 || k === 5 ? 'athinas-h4 foot' : 'athinas-h4 window']),
    ...[1.1, 3].map((u) => ['A', u - 0.55, u + 0.55, 7, 9.6, 0.09, 'athinas-h4 grey']),
    ...[0.3, 6.2, 12.1].flatMap((u) => [['V', u, u + 5.8, 3.07, 5.93, 0, 'athinas-h4 stripes', 0, 'cloth'], ['V', u, u + 5.8, 2.7, 3.05, 3.04, 'athinas-h4 stripes']]),
    ['A', 14.8, 18, 4.22, 5.88, 0, 'athinas-h4 stripes', 0, 'cloth'], ['A', 14.8, 18, 3.85, 4.2, 2.24, 'athinas-h4 stripes'],
    ['V', 0, 5.3, 6.32, 7.5, 1.42, 'athinas-h4 sign', 0.3], ['V', 4.3, 17.9, 0, 3.6, 0.06, 'athinas-h4 inside', 0.3], ['A', 9.55, 14.25, 3.45, 5.2, 0.16, 'athinas-h4 kebab', 0.4], ['A', 0.1, 4, 0, 4.6, 0.06, 'athinas-h4 grocer', 0.25],
    ['V', 18.3, 19.8, 3.9, 4.3, 2.44, 'athinas-h4 big', 0.2],
  ],
  pictures: {
    'athinas-h4 window': [150, 276, window(false)], 'athinas-h4 foot': [150, 276, window(true)], 'athinas-h4 grey': [66, 150, plainWindow], 'athinas-h4 stripes': [456, 16, stripes], 'athinas-h4 sign': [560, 125, sign],
    'athinas-h4 inside': [680, 180, inside], 'athinas-h4 kebab': [470, 175, kebab], 'athinas-h4 grocer': [312, 368, grocer], 'athinas-h4 big': plate(150, 40, '#9c1e2a', [['BIG', 0.54, 'plain', 32, '#efe6e0']]),
  },
  glows: [['V', 2.4, 1.6, 3, 2.8, 2.2, 1.4], ['V', 11, 1.8, 6, 2.6, 2.2, 1.4], ['A', 12, 1.4, 3.4, 2.8, 2.2, 1.2]],
  street: [['clear', 'V', -3.4, 10.2, 1.5, 'tree'], ['clear', 'A', 9.2, 4, 1.5, 'tree'], ['clear', 'V', 6, 2.5, 3.5, 'stuff'], ['clear', 'V', 14, 2.5, 3.5, 'stuff'],
    ['plane', 'A', 8.1, 2.9, 0.8], ['plane', 'A', 4.4, 2.8, 0.8], ['planter', 'V', 5, 3.5], ['planter', 'V', 12.4, 3.4], ['bush', 'A', 12.8, 2.8, 0.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_24': { 28745: taverna } };
