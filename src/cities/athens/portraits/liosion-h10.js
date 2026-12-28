// Λιοσίων 73, the old house beside the yard. Measured on Mapillary 600948897708786, 178443917867057, 654320055664407 and 933703987295840 (February 2022).
// On the straightened photographs it comes out 14 m long where the map has 11, and the air conditioners a third too big: so every measure here is the photograph's times 0.78, and the white bay on the left, which seems to lie on the neighbour, belongs to this house.
import { ground, says } from './draw.js';

const AT = [-1028, -1886];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const OCHRE = 0x8c7353, RED = 0x6f4742, ROSE = 0x87605a, BROWN = 0x6f5a4a, TRIM = 0x927a68, CREAM = 0xbbaf8c, WHITE = 0xd2cdc2, BLUE = 0x9fb2b4, STONE = 0xb3a898, TILE = 0x6a3a30;

function shutter(g, w, h) {
  ground(g, w, h, '#2c1214');
  for (const x of [0.03, 0.52]) {
    (g.fillStyle = '#53262a'), g.fillRect(w * x, h * 0.02, w * 0.45, h * 0.97);
    for (const [a, z] of [[0.07, 0.3], [0.35, 0.62], [0.67, 0.93]]) { (g.fillStyle = '#3a1a1d'), g.fillRect(w * (x + 0.07), h * a, w * 0.31, h * (z - a)); (g.fillStyle = '#653338'); for (let y = h * a + 3; y < h * z - 2; y += 6) g.fillRect(w * (x + 0.08), y, w * 0.29, 2.5); }
  }
}
function frieze(g, w, h) {
  ground(g, w, h, '#a3b3b2'), (g.fillStyle = '#cfc8b8'), g.fillRect(0, 0, w, h * 0.2), g.fillRect(0, h * 0.86, w, h * 0.14);
  (g.fillStyle = '#8b8678'); for (let x = 2; x < w; x += 7) g.fillRect(x, h * 0.1, 3, h * 0.1);
  (g.fillStyle = '#d6cfbd'); for (let x = 14; x < w; x += 28) g.beginPath(), g.arc(x, h * 0.53, h * 0.1, 0, 7), g.fill();
}
/** The hanging flowers in stucco on the pilasters. */
const garland = (back, light, dark) => (g, w, h) => {
  ground(g, w, h, light), (g.fillStyle = back), g.fillRect(w * 0.16, h * 0.02, w * 0.68, h * 0.96);
  for (let k = 0; k < 7; k++) { const r = w * (0.24 - 0.024 * k), y = h * (0.1 + 0.055 * k); (g.fillStyle = dark), g.beginPath(), g.arc(w / 2 + 2, y + 2, r, 0, 7), g.fill(), (g.fillStyle = light), g.beginPath(), g.arc(w / 2, y, r, 0, 7), g.fill(); }
};
function swag(g, w, h) {
  ground(g, w, h, '#8d7563'), (g.strokeStyle = '#6f5646'), (g.lineWidth = 3), g.strokeRect(4, 4, w - 8, h - 8);
  for (const [c, d] of [['#6f5646', 2], ['#b89a83', 0]]) { (g.strokeStyle = c), (g.lineWidth = 4), g.beginPath(); for (const s of [-1, 1]) g.moveTo(w / 2, h * 0.4 + d), g.quadraticCurveTo(w * (0.5 + s * 0.14), h * 0.95 + d, w * (0.5 + s * 0.3), h * 0.35 + d); g.stroke(); }
}
function studio(g, w, h) {
  ground(g, w, h, '#dcd8dc'), (g.strokeStyle = '#8d8a88'), (g.lineWidth = 3), g.strokeRect(1, 1, w - 2, h - 2);
  says(g, 'STUDIO', w * 0.5, h * 0.29, w * 0.88, 'plain', h * 0.36, '#c4528f', 800);
  says(g, 'ΛΙΟΣΙΩΝ', w * 0.29, h * 0.75, w * 0.48, 'plain', h * 0.2, '#33364f', 800), says(g, '73', w * 0.7, h * 0.7, w * 0.3, 'plain', h * 0.42, '#c4528f', 800), says(g, 'Α', w * 0.91, h * 0.77, w * 0.1, 'plain', h * 0.2, '#33364f', 800);
}
const led = (g, w, h) => { ground(g, w, h, '#1b0c0c'), says(g, 'STUDIO', w / 2, h * 0.54, w * 0.88, 'plain', h * 0.72, '#ff3a2c', 800); };
/** One leaf shut, the other open on a stair with a red light. */
function door(g, w, h) {
  ground(g, w, h, '#120d0d'), (g.fillStyle = '#43201f'), g.fillRect(0, 0, w * 0.52, h), (g.strokeStyle = '#2b1312'), (g.lineWidth = 3);
  for (const [a, z] of [[0.05, 0.3], [0.35, 0.62], [0.67, 0.95]]) g.strokeRect(w * 0.08, h * a, w * 0.36, h * (z - a));
  (g.fillStyle = '#7c1416'), g.fillRect(w * 0.54, h * 0.08, w * 0.17, h * 0.48);
  for (let k = 0; k < 5; k++) (g.fillStyle = k % 2 ? '#7d6045' : '#a07f5c'), g.fillRect(w * 0.54, h * (0.6 + 0.08 * k), w * 0.44, h * 0.08);
}
const dark = (g, w, h) => { ground(g, w, h, '#0f0e0f'), (g.fillStyle = '#2b2422'), g.fillRect(0, 0, w * 0.1, h), g.fillRect(0, 0, w, h * 0.03), (g.fillStyle = '#25201f'), g.fillRect(w * 0.1, h * 0.86, w * 0.9, h * 0.14); };
function fan(g, w, h) {
  ground(g, w, h, '#c5c3bc'), (g.fillStyle = '#2b2d2f'), g.beginPath(), g.arc(w * 0.36, h * 0.52, h * 0.38, 0, 7), g.fill(), (g.strokeStyle = '#8d8f8e'), (g.lineWidth = 1.5);
  for (const r of [0.1, 0.19, 0.28]) g.beginPath(), g.arc(w * 0.36, h * 0.52, h * r, 0, 7), g.stroke();
}
function scrawl(g, w, h) {
  ground(g, w, h, '#bbaf8c'); const r = dice(7); (g.strokeStyle = 'rgba(70,62,50,.6)'), (g.lineWidth = 1.5), g.beginPath();
  for (let k = 0; k < 9; k++) { const x = w * (0.32 + 0.06 * k), y = h * (k % 2 ? 0.86 : 0.83); g.moveTo(x, y), g.lineTo(x + 5 * r(), y + 9), g.lineTo(x + 8, y + 9 * r()); } g.stroke();
}
function tiles(g, w, h) { ground(g, w, h, '#4b2822'); const r = dice(5); for (let x = 0; x < w; x += 12) (g.fillStyle = ['#7c463a', '#6d3b31', '#88523f'][Math.floor(r() * 3)]), g.fillRect(x + 1, 0, 8, h); }
function rubble(g, w, h) {
  ground(g, w, h, '#48423b'); const r = dice(23);
  for (let y = 0; y < h; y += 6) for (let x = -8 * r(); x < w;) { const a = 5 + 9 * r(); (g.fillStyle = ['#5f574d', '#575047', '#665d51', '#524a41', '#5b5145'][Math.floor(r() * 5)]), g.beginPath(), g.ellipse(x + a / 2, y + 3 + 1.5 * r(), a / 2 - 0.4, 2 + r(), 0.3 * r() - 0.15, 0, 7), g.fill(), (x += a); }
}

const steps = (a, z) => [['N', a, z, -0.8, 0.16, 0, 0.62, 0xaaa59b], ['N', a + 0.08, z - 0.08, -0.8, 0.32, 0, 0.32, 0xb3aea4]];
const balcony = (a, z, col) => [['N', a, z, 4.45, 4.62, 0, 0.92, col], ...[a + 0.12, z - 0.34].flatMap((u) => [['N', u, u + 0.22, 4.12, 4.45, 0, 0.6, col], ['N', u + 0.01, u + 0.21, 3.85, 4.12, 0, 0.3, col]])];
/** The frame round an opening of the upper floor: two posts and a cornice on them. */
const frame = (a, z, b, c, low, col, hood) => [['N', a, b, low, 7.8, 0, 0.09, col], ['N', c, z, low, 7.8, 0, 0.09, col], ['N', b, c, 7.3, 7.8, 0, 0.08, col], ['N', a - 0.14, z + 0.14, 7.8, 8, 0, 0.3, hood], ['N', a, a + 0.14, 7.45, 7.8, 0.09, 0.2, hood], ['N', z - 0.14, z, 7.45, 7.8, 0.09, 0.2, hood]];
const blind = (a, z) => [['N', a, a + 0.3, 1, 3.85, 0, 0.09, TRIM], ['N', z - 0.3, z, 1, 3.85, 0, 0.09, TRIM], ['N', a - 0.05, z + 0.05, 3.85, 4.5, 0, 0.11, TRIM], ['N', a - 0.15, z + 0.15, 4.5, 4.66, 0, 0.26, TRIM], ['N', a - 0.08, z + 0.08, 3.8, 3.9, 0, 0.17, TRIM]];
const cooler = (u, y, wide = 0.82) => ['N', u, u + wide, y, y + 0.58, 0.12, 0.42, 0xc5c3bc];

const old = {
  name: 'liosion-h10 studio', at: AT, seed: 32392, levels: 2, gf: 4.6, fh: 4.05, back: 0, first: 9, paint: OCHRE, slab: [0.2, STONE], worn: 0.45,
  ring: [[-7.5, 9.7, 2], [-7.4, 6.7, 2], [-13.9, 6.4, 0], [-13.4, -1.8, 0], [0.1, -1.5, 1], [2.4, 9.3, 0]],
  frames: { N: { wall: 4 }, Y: { wall: 3 }, a: { wall: 4, from: [0.14, 0], to: [0.14, 0.88] }, b: { wall: 4, from: [2.06, 0], to: [2.06, 0.88] }, c: { wall: 4, from: [5.59, 0], to: [5.59, 0.88] }, d: { wall: 4, from: [7.46, 0], to: [7.46, 0.88] } },
  storeys: { 4: [[11.04, 'blind']] },
  plain: [['N', 0, 2.1, -0.8, 4.6, 0, WHITE], ['N', 2.1, 3.05, -0.8, 4.6, 0, BROWN], ['N', 3.05, null, -0.8, 4.6, 0, BROWN]],
  boxes: [
    ['N', 0.02, 0.45, -0.8, 4.1, 0, 0.1, WHITE], ['N', 1.75, 2.08, -0.8, 4.1, 0, 0.1, WHITE], ['N', 0.02, 2.08, 3.9, 4.1, 0.1, 0.18, WHITE],
    ['N', 2.95, 5.5, 0.82, 1, 0, 0.14, TRIM], ['N', 7.5, 11.02, 0.82, 1, 0, 0.14, TRIM], ['N', 2.95, 5.5, -0.8, 0.82, 0, 0.05, CREAM], ['N', 7.5, 11.02, -0.8, 0.82, 0, 0.05, CREAM], ['N', 8.5, 9.6, 0.2, 0.72, 0.05, 0.07, BROWN],
    ['N', 5.55, 5.9, -0.8, 3.95, 0, 0.12, TRIM], ['N', 7.15, 7.5, -0.8, 3.95, 0, 0.12, TRIM], ['N', 5.9, 7.15, 2.52, 3.9, 0, 0.04, CREAM], ['N', 5.55, 7.5, 3.95, 4.44, 0, 0.1, TRIM],
    ...blind(3.05, 4.8), ...blind(8.2, 10), ...steps(0.45, 1.95), ...steps(5.6, 7.45),
    ['N', 4.8, 5.62, 4.6, 7.72, 0, 0.02, RED], ['N', 7.45, 8.3, 4.6, 7.72, 0, 0.02, RED],
    ...frame(0.12, 2.06, 0.62, 1.8, 4.62, WHITE, 0xc5bfb2), ...frame(3.3, 4.8, 3.56, 4.58, 4.66, ROSE, 0xc5bfb2), ['N', 3.56, 4.58, 4.66, 5.35, 0, 0.05, ROSE], ['N', 3.5, 4.64, 5.32, 5.42, 0, 0.16, 0xc5bfb2],
    ...frame(5.75, 7.4, 6.1, 7.18, 4.62, ROSE, 0xc5bfb2), ...frame(8.36, 10.02, 8.64, 9.7, 4.66, WHITE, 0xc5bfb2), ['N', 8.64, 9.7, 4.66, 5.25, 0, 0.05, BLUE], ['N', 8.6, 9.74, 5.2, 5.3, 0, 0.16, WHITE],
    ...balcony(0.08, 2.1, 0xaaa499), ...balcony(5.54, 7.5, 0x8d7a6b),
    ...[[2.22, 2.86], [10.3, 10.92]].flatMap(([a, z]) => [['N', a, z, 7.6, 7.86, 0, 0.2, WHITE], ['N', a, z, 4.5, 4.64, 0, 0.14, WHITE]]),
    ...[0.16, 1.8, 2.3, 2.66, 3.15, 4.7, 5.85, 7.35, 8.42, 9.98, 10.45, 10.78].map((u) => ['N', u, u + 0.14, 8.12, 8.5, 0.03, 0.42, 0xc5bfb2]),
    ['N', -0.02, 11.3, 8.5, 8.66, -0.3, 0.52, 0x8fa0a2], ['N', -0.04, 11.36, 8.66, 8.86, -0.3, 0.64, WHITE], ['Y', -0.3, 0.3, 8.67, 8.85, 0, 0.3, WHITE],
    ...Array.from({ length: 36 }, (_, k) => ['N', 0.03 + 0.313 * k, 0.17 + 0.313 * k, 8.86, 9.08, 0.58, 0.66, TILE]),
    cooler(4.7, 2.55), cooler(7.6, 2.7, 0.7), cooler(7.55, 5.7, 0.62), ['N', 1.2, 1.85, 2.78, 3.02, 0.3, 0.38, 0x1b1414], ['N', 7.52, 7.6, 2.35, 2.95, 0.12, 0.6, 0x1b1414],
  ],
  rounds: [2.7, 5.3, 7.9, 10.55].flatMap((u) => [['N', u, -0.35, 0.24, 8.6, 10, 0xb9b3a4], ['N', u, -0.35, 0.16, 10, 10.14, 0xb9b3a4]]),
  rails: [['N', 0.14, 2.06, 4.62, 1, 0.88, 'ornate', 0x8f8c86], ['N', 5.59, 7.46, 4.62, 1, 0.88, 'ornate', 0x8f8c86], ...['a', 'b', 'c', 'd'].map((f) => [f, 0, 0.88, 4.62, 1, 0, 'ornate', 0x8f8c86])],
  boards: [
    ['N', 0.82, 1.65, 0.32, 2.46, 0.04, 'dark'], ['N', 5.9, 7.15, 0.32, 2.52, 0.04, 'door'], ['N', 6.04, 7.02, 3, 3.64, 0.1, 'studio', 0.1], ['N', 1.22, 1.83, 2.8, 3, 0.4, 'led', 0.9],
    ['N', 0.62, 1.8, 4.62, 7.3, 0.04, 'shutter'], ['N', 3.56, 4.58, 5.42, 7.3, 0.06, 'shutter'], ['N', 6.1, 7.18, 4.62, 7.3, 0.04, 'shutter'], ['N', 8.64, 9.7, 5.3, 7.3, 0.06, 'shutter'],
    ['N', 3.35, 4.5, 1, 3.8, 0.04, 'scrawl'], ['N', 8.5, 9.7, 1, 3.8, 0.04, 'scrawl'], ['N', 3.25, 4.6, 4, 4.42, 0.13, 'swag'], ['N', 8.4, 9.8, 4, 4.42, 0.13, 'swag'],
    ['N', 0, 11.04, 7.98, 8.5, 0.025, 'frieze'], ['N', 2.28, 2.8, 4.64, 7.6, 0.08, 'garland'], ['N', 2.28, 2.8, 0.9, 4.5, 0.08, 'garland'], ['N', 10.36, 10.86, 4.64, 7.6, 0.08, 'garland'], ['N', 10.36, 10.86, 1, 4.5, 0.08, 'plaster'],
    ['N', 4.72, 5.5, 2.57, 3.11, 0.44, 'fan'], ['N', 7.62, 8.28, 2.72, 3.26, 0.44, 'fan'], ['N', 7.57, 8.15, 5.72, 6.26, 0.44, 'fan'],
    ['N', -0.02, 11.3, 8.87, 9.2, 0.56, 'tiles', 0, 0.9], ['Y', 0, 13.45, -0.6, 9.55, 0.03, 'rubble'],
  ],
  pictures: { shutter: [110, 250, shutter], frieze: [700, 40, frieze], garland: [50, 280, garland('#9fb2b4', '#cfcabd', '#75878a')], plaster: [50, 280, garland('#897161', '#99806e', '#6c5344')], swag: [140, 44, swag], studio: [128, 84, studio], led: [90, 30, led], door: [130, 230, door], dark: [70, 180, dark], fan: [80, 56, fan], scrawl: [120, 280, scrawl], tiles: [680, 24, tiles], rubble: [560, 380, rubble] },
  street: [['clear', 'N', 4.5, 3.9, 1.5, 'tree'], ['cabinet', 'N', 3.3, 1.7]],
  glows: [['N', 6.7, 0.8, 1.2, 1, 1.6, 0.4]],
};

export const PORTRAITS = { '13_19': { 32392: old } };
