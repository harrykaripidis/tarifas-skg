// The low white corner house with the lattice mast on Αχαρνών. Measured on Mapillary 389309332821493 and 329202009304451 (February 2022).
// The two cameras disagree by some 1.5 m along the street: positions follow the first one, stretched to the ends of the house.
// Two storeys, though the map says four: the photographs show one floor above the restaurant and then the roof.
import { BIG, CAFE, DOOR, ground, says } from './draw.js';

const AT = [-500, -3865];
const WHITE = 0xf1efe9, EDGE = 0xdedbd4, BAND = 0x8d9ba6, GREEN = 0x3f9a4a, IRON = 0x3f3a38, STEEL = 0x9fb4c6;
const RED = '#a01c22', GOLD = '#e6b53a';

function sign(g, w, h) {
  ground(g, w, h, RED), says(g, 'ASIAN FOOD', w * 0.5, h * 0.3, w * 0.7, 'plain', h * 0.25, '#d9a53a');
  says(g, 'ΕΣΤΙΑΤΟΡΙΟ', w * 0.62, h * 0.62, w * 0.6, 'plain', h * 0.3, GOLD);
  // the word before it cannot be read under the awning
  (g.fillStyle = GOLD); for (let k = 0; k < 4; k++) g.fillRect(w * (0.06 + 0.055 * k), h * 0.52, w * 0.035, h * 0.2);
  (g.fillStyle = '#e0b02c'), g.fillRect(0, h * 0.84, w, h * 0.16), (g.fillStyle = '#7d2a1c'); for (let k = 0; k < 16; k++) g.fillRect(w * (0.04 + 0.058 * k), h * 0.9, w * 0.04, h * 0.05);
}
function dishes(g, w, h) {
  ground(g, w, h, RED);
  for (let k = 0; k < 5; k++) {
    const y = h * (0.1 + 0.19 * k); (g.fillStyle = '#e9e2d6'), g.fillRect(w * 0.12, y - h * 0.075, w * 0.76, h * 0.15);
    (g.fillStyle = '#5a2a1c'), g.beginPath(), g.ellipse(w / 2, y, w * 0.32, h * 0.055, 0, 0, 7), g.fill(), (g.fillStyle = ['#c9702c', '#b8452a', '#c99a3c', '#7d8a3c', '#b3562c'][k]), g.beginPath(), g.ellipse(w / 2, y, w * 0.22, h * 0.036, 0, 0, 7), g.fill();
  }
}
function brick(g, w, h) {
  ground(g, w, h, '#b98a80'); let s = 7;
  for (let y = 0, r = 0; y < h; y += 9, r++) for (let x = -(r % 2) * 10; x < w; x += 20) (s = (s * 16807) % 2147483647), (g.fillStyle = ['#9a4f48', '#a86058', '#8d4640', '#b4746a'][s % 4]), g.fillRect(x, y, 18, 7);
}
/** Whitewashed panes in a green frame, on the bend. */
function bend(g, w, h) {
  ground(g, w, h, '#3f9a4a'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#8c948c'), f.addColorStop(1, '#5d625e'), (g.fillStyle = f), g.fillRect(w * 0.14, h * 0.05, w * 0.72, h * 0.9);
  (g.fillStyle = 'rgba(225,228,220,.35)'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.18 + 0.13 * k), h * (0.12 + 0.05 * (k % 3)), w * 0.07, h * (0.4 + 0.1 * (k % 2)));
}
const roller = (g, w, h) => { ground(g, w, h, '#a5a5a0'); (g.fillStyle = '#7f807c'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
/** Two leaves with curtains. The WINDOW layer draws its window much smaller than the pane, so these are painted. */
function leaves(g, w, h) {
  ground(g, w, h, '#e9e7e1');
  for (const x of [0.07, 0.54]) { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#5d6b75'), f.addColorStop(1, '#343b40'), (g.fillStyle = f), g.fillRect(w * x, h * 0.04, w * 0.39, h * 0.92); (g.fillStyle = 'rgba(222,220,210,.45)'), g.fillRect(w * (x + 0.03), h * 0.05, w * 0.2, h * 0.9); }
}
/** A pair of open shutters is two of these, left and right of the window. */
const louvre = (g, w, h) => { ground(g, w, h, '#c6c6c1'); (g.fillStyle = '#96978f'); for (let y = 6; y < h - 5; y += 6) g.fillRect(4, y, w - 8, 2.5); };

// The tests let nothing stand more than 5 m above the roof, so the mast is cut off there. In the photographs the lattice goes up to about 20.6 and its pole to about 24.8: TIERS = 7 and POLE = 24.8 once the limit allows it.
// The mast stands behind the parapet. Boxes cannot lean, so it narrows in steps and its braces are short steps too.
const U = 4.9, O = -3.4, FOOT = 8.4, TOP = 20.6, STEP = 1.66, TIERS = 3, POLE = 13.4;
const half = (y) => 1.35 - 1.05 * ((y - FOOT) / (TOP - FOOT));
const mast = [];
for (let k = 0; k < TIERS; k++) {
  const a = FOOT + STEP * k, z = a + STEP, m = (a + z) / 2, p = 0.05;
  for (const [y0, y1] of [[a, m], [m, z]]) { const r = half((y0 + y1) / 2); for (const i of [-1, 1]) for (const j of [-1, 1]) mast.push(['E', U + i * r - p, U + i * r + p, y0, y1, O + j * r - p, O + j * r + p, IRON]); }
  const r = half(z);
  for (const j of [-1, 1]) mast.push(['E', U - r, U + r, z - 0.04, z + 0.04, O + j * r - 0.03, O + j * r + 0.03, IRON], ['E', U + j * r - 0.03, U + j * r + 0.03, z - 0.035, z + 0.035, O - r, O + r, IRON]);
  for (let q = 0; q < 5; q++) { const y0 = a + ((z - a) * q) / 5, y1 = a + ((z - a) * (q + 1)) / 5, w = half(m), x = w * (-1 + (2 * q) / 5), e = (2 * w) / 5, s = k % 2 ? -1 : 1, c = U + s * (x + e / 2); mast.push(['E', c - 0.1, c + 0.1, y0, y1, O + w - 0.02, O + w + 0.02, IRON]); }
}

const table = (u, o) => [['E', u, u + 0.7, 0.35, 0.72, o, o + 0.7, 0xa3182c], ['E', u + 0.1, u + 0.6, 0.72, 0.75, o + 0.1, o + 0.6, 0xe9e6e0], ['E', u + 0.3, u + 0.4, -0.05, 0.35, o + 0.3, o + 0.4, 0x3a2a26], ['E', u - 0.5, u - 0.1, -0.05, 0.9, o + 0.2, o + 0.6, 0x8f1428]];
// Radius of the bend, whose middle lies in the line of the end of front E.
const R = 1.78, bow = (out, y0, y1, col) => ['E', 10, -R, R + out, y0, y1, col, 0, 80.3];

const house = {
  name: 'acharnon-h12 mast', at: AT, seed: 9270, levels: 2, gf: 4.7, fh: 3.8, back: 0, first: 1, paint: WHITE, slab: [0.2, EDGE], worn: 0.15,
  ring: [[-1.9, -7.9, 1], [6.6, -8.55, 1], [7.42, -8.42, 1], [8.09, -7.94, 1], [8.47, -7.2, 1], [10.9, 2.5, 0], [1.7, 4.3, 2], [0.3, -0.4, 2], [-1.7, -0.2, 0]],
  frames: { S: { wall: 0 }, C: { wall: 1 }, B: { wall: 2 }, A: { wall: 3 }, E: { wall: 4 } },
  storeys: { 0: [[8.52, 'blind']], 1: [[0.83, 'blind']], 2: [[0.82, 'blind']], 3: [[0.83, 'blind']], 4: [[10, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.7, 0, 0x8f8a84], ['A', 0, null, -0.8, 4.7, 0, GREEN], ['B', 0, null, -0.8, 4.7, 0, 0xc4c5c0], ['C', 0, null, -0.8, 4.7, 0, 0xc4c5c0], ['S', 0, null, -0.8, 4.7, 0, 0xc4c5c0]],
  panes: [
    ['E', 0.75, 1.75, 0.6, 3.3, 0.05, BIG, CAFE], ['E', 1.85, 2.8, 0, 3.3, 0.05, DOOR], ['E', 3.75, 6.7, 0.1, 3.4, 0.05, BIG, CAFE, 3], ['E', 7.2, 9.45, 0.05, 2.85, 0.05, BIG, CAFE, 3],
  ],
  boxes: [
    ['E', 0.05, 0.65, -0.8, 4.4, 0, 0.12, GREEN],
    ['E', 0, 10, 4.48, 4.72, 0, 0.95, BAND], ['S', 0, 2.6, 4.48, 4.72, 0, 0.95, BAND],
    ['E', 0, 3.4, 4.72, 5, 0, 0.8, WHITE], ['E', 6.9, 10, 4.72, 5, 0, 0.8, WHITE], ['S', 0, 2.2, 4.72, 5, 0, 0.8, WHITE],
    ['E', 0, 3.5, 8.2, 8.45, 0, 0.8, WHITE], ['E', 6.5, 10, 8.2, 8.45, 0, 0.8, WHITE], ['S', 0, 2.6, 8.2, 8.45, 0, 0.8, WHITE],
    ['E', 0, 10, 8.45, 9.25, -0.2, 0.02, WHITE], ['S', 0, 8.52, 8.45, 9.25, -0.2, 0.02, WHITE],
    ['E', 4.35, 5.55, 5.63, 5.73, 0, 0.12, EDGE],
    ...[0.1, 2.9, 5.6, 8].map((u) => ['S', u, u + 0.4, -0.8, 4.45, 0, 0.12, 0xb4b5b0]),
    ...table(0.9, 1.5), ...table(2.9, 1.7), ...table(4.8, 1.5), ...table(6.4, 1.8), ...mast,
  ],
  rounds: [bow(0.95, 4.48, 4.72, BAND), bow(0.8, 4.72, 5, WHITE), bow(0.8, 8.2, 8.45, WHITE), bow(0.02, 8.45, 9.25, WHITE), ['E', U, O, 0.22, FOOT, POLE, STEEL]],
  rails: [
    ['E', 0.05, 3.35, 5, 0.85, 0.74, 'ornate', 0xe6e4de], ['E', 6.95, 10, 5, 0.85, 0.74, 'ornate', 0xe6e4de],
    ...['A', 'B', 'C'].map((f) => [f, -0.17, 1, 5, 0.85, 0.72, 'ornate', 0xe6e4de]), ['S', 0, 2.15, 5, 0.85, 0.74, 'ornate', 0xe6e4de],
    ['E', 0.1, 1.6, -0.1, 0.95, 3.1, 'bars', 0x3d3a36],
  ],
  cloths: [['E', 0.1, 5, 4.45, 1.4, 0.7, 0xaaa49b], ['E', 5.05, 9.95, 4.45, 1.4, 0.7, 0xaaa49b], ['E', 0.15, 6.7, 3.95, 2.5, 1.15, 0x59677c]],
  boards: [
    ['E', 2.85, 3.7, 0, 3.6, 0.1, 'brick'], ['E', 7.15, 9.5, 2.9, 4.3, 0.12, 'sign', 0.35], ['E', 6.75, 7.15, 0.3, 3.6, 0.1, 'dishes', 0.2], ['E', 9.5, 9.95, 0.3, 4.3, 0.1, 'dishes', 0.2],
    ['A', 0.06, 0.78, 0, 3.9, 0.05, 'bend'], ['B', 0.06, 0.76, 0, 3.9, 0.05, 'bend'], ['S', 0.6, 2.8, 0, 3.3, 0.06, 'roller'], ['S', 3.4, 5.5, 0, 3.3, 0.06, 'roller'],
    ['E', 1.4, 2.2, 5, 7.4, 0.05, 'leaves'], ['E', 4.5, 5.4, 5.75, 7.4, 0.05, 'leaves'], ['E', 7.7, 8.7, 5, 7.4, 0.05, 'leaves'], ['S', 4.6, 5.6, 5.75, 7.4, 0.05, 'leaves'],
    ['E', 0.8, 1.38, 5, 7.4, 0.07, 'louvre'], ['E', 2.22, 2.8, 5, 7.4, 0.07, 'louvre'], ['E', 4.15, 4.48, 5.75, 7.4, 0.07, 'louvre'], ['E', 5.42, 5.75, 5.75, 7.4, 0.07, 'louvre'], ['E', 7.38, 7.68, 5, 7.4, 0.07, 'louvre'], ['E', 8.72, 9.02, 5, 7.4, 0.07, 'louvre'],
  ],
  pictures: { sign: [290, 172, sign], dishes: [50, 400, dishes], brick: [100, 400, brick], bend: [80, 390, bend], roller: [160, 200, roller], louvre: [50, 200, louvre], leaves: [90, 210, leaves] },
  glows: [['E', 8.3, 1.2, 3, 2.6, 2, 1.2], ['E', 5.2, 1.2, 3, 2.8, 1.8, 1.2]],
  street: [['clear', 'E', 4.1, 2.9, 2, 'tree'], ['clear', 'E', 4.1, 12.3, 1.6, 'tree'], ['clear', 'E', 2.7, 11.9, 1.6, 'tree'], ['clear', 'E', -2.1, 12.3, 1.6, 'tree']],
};

export const PORTRAITS = { '16_11': { 9270: house } };
