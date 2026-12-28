// 3ης Σεπτεμβρίου with Μαγνησίας, two houses only. Mapillary 586521003531273, 575815598058564, 486863956960769 and 252308817444461 (June 2023), 783436013070568 and 1234896237324686 (July 2022).
// The ruin stands behind the line that the map has for it, with a strip of fenced pavement before it: that is why its ring is smaller than the map's.
import { BIG, DOOR, OFFICE, ground } from './draw.js';

const AT = [-332, -2303];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Scrawls that spell nothing. */
const scrawl = (g, r, x, y, wide, high, col, line) => {
  (g.strokeStyle = col), (g.lineWidth = line), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y);
  for (let k = 1; k <= 9; k++) g.quadraticCurveTo(x + (wide * (k - 0.8 * r())) / 9, y - high * r(), x + (wide * k) / 9, y - high * (k % 2) * (0.5 + 0.5 * r()));
  g.stroke();
};
const fat = (g, r, x, y, wide, high, n, fill, edge) => {
  for (let k = 0; k < n; k++) {
    const a = x + (wide * k) / n, b = (wide / n) * 1.12, q = (i, j) => [a + b * (i + 0.25 * (r() - 0.5)), y - high * (j + 0.25 * (r() - 0.5))]; g.beginPath(), g.moveTo(...q(0.1, 0)); for (const [i, j, l, m] of [[0.6, 0.15, 0.95, 0], [0.7, 0.4, 1, 0.55], [1, 1, 0.55, 0.95], [0.3, 0.8, 0, 1], [0.25, 0.5, 0.1, 0]]) g.quadraticCurveTo(...q(i, j), ...q(l, m)); g.closePath();
    (g.fillStyle = fill), g.fill(), (g.strokeStyle = edge), (g.lineWidth = high * 0.07), g.stroke(), g.beginPath(), g.moveTo(a + b * 0.35, y - high * 0.3), g.lineTo(a + b * 0.65, y - high * (0.5 + 0.2 * r())), g.stroke();
  }
};
const stains = (g, r, w, h, n) => { for (let k = 0; k < n; k++) (g.fillStyle = ['rgba(50,42,34,.14)', 'rgba(225,212,188,.14)'][k % 2]), g.fillRect(w * r(), h * r() * 0.7, 6 + 40 * r(), 8 + h * 0.5 * r()); };

/** The foot of the ruin: courses of stone, painted over. */
const foot = (seed, tags) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, '#8b8171'), stains(g, r, w, h, 60);
  (g.fillStyle = '#5f574b'); for (let y = 1; y < 4; y++) g.fillRect(0, (h * y) / 4, w, 2); for (let y = 0; y < 4; y++) for (let x = (y % 2) * 22; x < w; x += 46) g.fillRect(x, (h * y) / 4, 2, h / 4);
  (g.fillStyle = '#a39883'), g.fillRect(0, 0, w, h * 0.09); tags(g, r, w, h);
};

const slats = (g, x, y, a, b) => { (g.fillStyle = '#8d8271'), g.fillRect(x, y, a, b), (g.fillStyle = '#4b4439'); for (let k = y + 5; k < y + b - 5; k += 6) g.fillRect(x + 4, k, a - 8, 3); (g.fillStyle = '#7a705f'), g.fillRect(x, y + b * 0.48, a, 6); };
/** Its windows: 'shut', 'ajar' with one leaf gone, or 'glass' of small broken panes. */
const hole = (kind) => (g, w, h) => {
  ground(g, w, h, '#a99c84'); const m = w * 0.1, a = w - 2 * m, b = h - m; (g.fillStyle = '#171411'), g.fillRect(m, m, a, b);
  if (kind === 'shut') slats(g, m + 2, m + 3, a / 2 - 3, b - 6), slats(g, m + a / 2 + 1, m + 3, a / 2 - 3, b - 6);
  if (kind === 'ajar') slats(g, m + 2, m + 3, a * 0.36, b - 6), slats(g, m + a * 0.84, m + 8, a * 0.15, b - 14);
  if (kind === 'glass') for (let y = 0; y < 5; y++) for (let x = 0; x < 3; x++) (g.fillStyle = (x + 2 * y) % 4 ? '#4c5350' : '#1b1a18'), g.fillRect(m + 4 + (x * a) / 3, m + 4 + (y * b) / 5, a / 3 - 6, b / 5 - 6);
};
/** The top storey has lost its roof: the sky is seen through some of its windows. */
const sky = (g, w, h) => { ground(g, w, h, '#a99c84'); const m = w * 0.1; (g.fillStyle = '#b4c6d6'), g.fillRect(m, m, w - 2 * m, h - m), (g.fillStyle = '#3b342b'), g.fillRect(m, m, w - 2 * m, 5), g.fillRect(w * 0.48, m, 5, h), g.fillRect(m, h * 0.42, w - 2 * m, 4), g.fillRect(m, m, 5, h); };
function gate(g, w, h) {
  ground(g, w, h, '#a0937c'), (g.fillStyle = '#6d665b'), g.fillRect(w * 0.12, h * 0.03, w * 0.76, h * 0.36), (g.fillStyle = '#4a443b'); for (let y = 0; y < 6; y++) g.fillRect(w * 0.12, h * (0.03 + 0.06 * y), w * 0.76, 2);
  (g.fillStyle = '#4a3323'), g.fillRect(w * 0.12, h * 0.36, w * 0.76, h * 0.64), (g.fillStyle = '#6f4a2c'); for (const x of [0.17, 0.53]) g.fillRect(w * x, h * 0.47, w * 0.3, h * 0.22), g.fillRect(w * x, h * 0.73, w * 0.3, h * 0.2);
  (g.fillStyle = '#5d412b'), g.fillRect(w * 0.08, h * 0.35, w * 0.84, h * 0.05);
}
/** Where the render has fallen off the corner. */
function rubble(g, w, h) { const r = dice(9); ground(g, w, h, '#8f7a62'); for (let k = 0; k < 420; k++) (g.fillStyle = ['#a58f74', '#77644f', '#b3a189', '#8c6a50'][k % 4]), g.fillRect(w * r() - 5, h * r(), 6 + 12 * r(), 4 + 6 * r()); }

const LIME = 0xa1967f, EDGE = 0x8a7f6b, IRON = 0x3a322b;
const EAST = [1.9, 4.35, 6.8, 9.25, 11.7], SOUTH = [2.2, 5.2, 7, 8.8, 11.8];
const LONG = { E: 13.58, S: 13.99 };
const both = (f) => ['E', 'S'].flatMap((q) => f(q, LONG[q], q === 'E' ? EAST : SOUTH));
const balcony = (q, a, z, y) => [[q, a, z, y - 0.12, y + 0.08, 0, 0.95, EDGE], ...[a + 0.35, z - 0.6].map((u) => [q, u, u + 0.25, y - 0.65, y - 0.12, 0, 0.6, EDGE])];
const BALCONIES = [['E', 0.6, 5.5, 6.05], ['E', 8.1, 13, 6.05], ['E', 5.7, 7.9, 10.35], ['S', 0.7, 3.7, 6.05], ['S', 10.3, 13.3, 6.05], ['S', 5.4, 8.6, 10.35]];
const opens = (q, u, y) => BALCONIES.some(([p, a, z, b]) => p === q && u > a && u < z && Math.abs(b - y) < 0.2);
const ruin = {
  name: 'septemvriou-h1 ruin', at: AT, seed: 12804, levels: 4, gf: 6, fh: 4.3, back: 0, first: 9, sun: false, paint: LIME, slab: [0.2, EDGE], worn: 0.9,
  ring: [[-21.6, -19.3, 0], [-6.3, -16.1, 1], [-8.84, -2.76, 1], [-22.58, -5.41, 2]],
  frames: { E: { wall: 1 }, S: { wall: 2 } },
  storeys: { 1: [[13.58, 'blind']], 2: [[13.99, 'blind']] },
  plain: both((q) => [[q, 0, null, -0.8, 6, 0, 0x958a75, 0.9]]),
  boxes: [
    ...both((q, w) => [
      [q, 0, w, 2.15, 2.4, 0, 0.14, EDGE], [q, 0, w, 5.72, 6, 0, 0.3, EDGE], [q, -0.6, w + 0.6, 14.3, 14.5, 0, 0.45, EDGE], [q, -0.6, w + 0.6, 14.5, 14.75, 0, 0.75, 0x7d705d], [q, -0.7, w + 0.7, 18.75, 18.98, 0, 0.8, 0x5e4a3a],
      ...[3, 3.6, 4.2, 4.8, 5.35].map((y) => [q, 0, w, y, y + 0.05, 0, 0.02, 0x6b604f]),
    ]),
    ...[0.75, 3.12, 5.57, 8.02, 10.47, 12.5].map((u) => ['E', u - 0.2, u + 0.2, 6, 14.3, 0, 0.09, 0xaea28b]), ...[0.8, 3.8, 10.2, 13].map((u) => ['S', u - 0.25, u + 0.25, 6, 14.3, 0, 0.09, 0xaea28b]),
    ...BALCONIES.flatMap((b) => balcony(...b)),
    ['S', -1.9, 0, -0.8, 2.7, -0.4, -0.05, 0x9c907c],
  ],
  rails: [...BALCONIES.map(([q, a, z, y]) => [q, a, z, y + 0.08, 0.95, 0.9, 'ornate', IRON]), ['E', 0.2, 13.4, 0, 1.8, 1.5, 'bars', 0x85847e], ['S', 0.2, 13.8, 0, 1.8, 1.3, 'bars', 0x85847e]],
  boards: [
    ['E', 0.02, 13.56, 0, 2.15, 0.05, 'footE'], ['S', 0.02, 8, 0, 2.15, 0.05, 'footS'], ['S', 9.6, 13.97, 0, 2.15, 0.05, 'footT'], ['S', 8.05, 9.55, 0.1, 5.3, 0.16, 'gate'],
    ...EAST.map((u, k) => ['E', u - 0.65, u + 0.65, 2.5, 5.2, 0.06, k === 1 ? 'ajar' : 'shut']), ...[2.2, 5.3, 11.8].map((u, k) => ['S', u - 0.65, u + 0.65, 2.5, 5.2, 0.06, k ? 'shut' : 'ajar']),
    ...both((q, w, at) => at.flatMap((u, k) => [6.05, 10.35].map((y, n) => [q, u - 0.62, u + 0.62, y + (opens(q, u, y) ? 0.1 : 0.9), y + 3.1, 0.06, q === 'S' && k === 3 && !n ? 'glass' : (k + n) % 3 ? 'shut' : 'ajar']))),
    ...both((q, w, at) => at.map((u, k) => [q, u - 0.55, u + 0.55, 15.7, 17.7, 0.06, q === 'E' && k % 2 === 0 ? 'sky' : k === 3 ? 'shut' : 'void'])),
    ['E', 0.01, 0.52, 6, 14.28, 0.05, 'rubble'], ['S', 13.28, 13.98, 6, 14.28, 0.05, 'rubble'],
    ['E', 0.35, 0.95, 4.2, 4.6, 0.07, 'plate'], ['S', 13.15, 13.75, 4.2, 4.6, 0.07, 'plate'],
    ['E', 0.3, 1.2, 2.7, 4, 0.05, 'tag'], ['E', 5.05, 6.1, 2.7, 4.2, 0.05, 'tag'], ['S', 6.4, 7.9, 2.6, 3.4, 0.05, 'tag'],
  ],
  pictures: {
    footE: [680, 108, foot(5, (g, r, w, h) => { fat(g, r, w * 0.03, h * 0.72, w * 0.24, h * 0.42, 6, 'rgba(120,130,110,.4)', '#3f8a5a'); for (const x of [0.35, 0.5, 0.66, 0.82]) scrawl(g, r, w * x, h * 0.7, w * 0.1, h * 0.4, '#2a2826', 3); })],
    footS: [400, 108, foot(7, (g, r, w, h) => { fat(g, r, w * 0.12, h * 0.8, w * 0.3, h * 0.55, 4, '#4a2526', '#201a1a'), fat(g, r, w * 0.46, h * 0.82, w * 0.48, h * 0.62, 5, '#27353a', '#5d9a9a'); })],
    footT: [220, 108, foot(11, (g, r, w, h) => fat(g, r, w * 0.06, h * 0.86, w * 0.84, h * 0.7, 6, '#b9bab6', '#35373a'))],
    gate: [120, 400, gate], shut: [120, 250, hole('shut')], ajar: [120, 250, hole('ajar')], glass: [120, 210, hole('glass')], void: [100, 180, hole('void')], sky: [100, 180, sky], rubble: [50, 600, rubble],
    plate: [70, 46, (g, w, h) => { ground(g, w, h, '#2456a0'), (g.fillStyle = '#e8edf2'), g.fillRect(w * 0.12, h * 0.28, w * 0.76, 6), g.fillRect(w * 0.25, h * 0.6, w * 0.5, 4); }],
    tag: [120, 110, (g, w, h) => { const r = dice(21); ground(g, w, h, '#a09279'), stains(g, r, w, h, 8); for (const y of [0.4, 0.68, 0.95]) scrawl(g, r, w * 0.08, h * y, w * 0.8, h * 0.24, '#26221f', 4); }],
  },
  street: [['clear', 'E', 3.6, 5.2, 2, 'tree'], ['mulberry', 'E', 5.6, 4.8], ['mulberry', 'E', 11.6, 4.8]],
};

const CREAM = 0xcdbd9c, TRIM = 0xe2dac6, R = 2.6;
const FLOORS = [0, 1, 2, 3].map((k) => 3.6 + 3.1 * k);
/** The foot of the round house, up to the sills. */
function wild(g, w, h) {
  const r = dice(3); ground(g, w, h, '#a3967d'), stains(g, r, w, h, 24), (g.fillStyle = '#25231f'), g.fillRect(w * 0.06, h * 0.74, w * 0.2, h * 0.16), g.fillRect(w * 0.6, h * 0.74, w * 0.22, h * 0.16);
  fat(g, r, w * 0.03, h * 0.72, w * 0.5, h * 0.6, 6, '#93a86a', '#23301f'), (g.fillStyle = '#4a3a34'), g.fillRect(w * 0.55, h * 0.14, w * 0.2, h * 0.5), (g.fillStyle = '#b7553c'), g.fillRect(w * 0.58, h * 0.2, w * 0.05, h * 0.3), (g.fillStyle = '#c9c2b2'), g.fillRect(w * 0.66, h * 0.24, w * 0.06, h * 0.26);
  fat(g, r, w * 0.77, h * 0.8, w * 0.21, h * 0.68, 2, '#c98a97', '#2a2226');
}
const blind = (g, w, h) => { ground(g, w, h, '#d5ccb4'), (g.fillStyle = '#a69d87'); for (let y = 5; y < h; y += 6) g.fillRect(5, y, w - 10, 2); (g.fillStyle = '#e4dcc8'), g.fillRect(w / 2 - 3, 0, 6, h); };
/** A wide window of the flats, its roller blind let down as far as `low`. */
const wide = (low) => (g, w, h) => {
  ground(g, w, h, '#e4dcc8'), (g.fillStyle = '#2b3133'), g.fillRect(8, 8, w - 16, h - 16), (g.fillStyle = '#c4bba4'), g.fillRect(8, 8, w - 16, (h - 16) * low), (g.fillStyle = '#9d947e');
  for (let y = 13; y < 8 + (h - 16) * low; y += 7) g.fillRect(8, y, w - 16, 2); (g.fillStyle = '#e4dcc8'); for (let k = 1; k < 4; k++) g.fillRect((w * k) / 4 - 3, 8, 6, h - 16);
};
const round = {
  name: 'septemvriou-h1 round', at: AT, seed: 29222, levels: 6, gf: 3.6, fh: 3.1, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.2, TRIM], worn: 0.2,
  // The corner is cut off inside the round wall, which stands before the cut.
  ring: [[18.7, 15, 1], [9.56, 13.36, 1], [7.47, 10.34, 1], [11.2, -9.9, 0], [27.7, -6.9, 2], [26.6, -0.7, 2], [21.7, -1.5, 0]],
  frames: { S: { wall: 0 }, C: { wall: 1 }, W: { wall: 2 } },
  flats: { rail: 'ornate', iron: 0xe4e0d4, cloth: 0xd9d2c0 },
  storeys: { 0: [[9.29, 'blind']], 1: [[3.67, 'blind']], 2: [[6.4, 'blind'], [15.3, 'flats'], [20.58, 'blind']] },
  plain: [['S', 0, null, -0.8, 3.6, 0, CREAM, 0.3], ['C', 0, null, -0.8, 3.6, 0, CREAM], ['W', 0, null, -0.8, 3.6, 0, CREAM, 0.3]],
  rounds: [
    ['W', 20.56, -R, R, -0.8, 16.05, CREAM, 0, 90, null], ['W', 20.56, -R, R + 0.12, 15.85, 16.1, TRIM, 0, 90, null], ['W', 20.56, -R, R + 0.03, 2.1, 3.4, 0xd5ccb4, 6, 38, null],
    ...FLOORS.flatMap((y, k) => [['W', 20.56, -R, R + 0.05, y + 0.9, y + 2.4, 0, 2, 70, BIG, 3, OFFICE, k + 1], ['W', 20.56, -R, R + 0.12, y + 0.8, y + 0.9, TRIM, 0, 72, null], ['W', 20.56, -R, R + 0.09, y + 2.4, y + 2.5, TRIM, 0, 72, null]]),
  ],
  panes: [
    ['W', 9.8, 11.8, 0, 2.7, 0.05, DOOR], ['W', 4.2, 5.4, 1.9, 3.2, 0.05, BIG, OFFICE],
  ],
  boxes: [
    ['W', 18.3, 18.42, 3.6, 16, 0, 0.1, 0xb3a487], ['W', 0, 20.56, 15.85, 16.1, 0, 0.12, TRIM], ['S', 0, 9.29, 15.85, 16.1, 0, 0.12, TRIM],
    ['W', 2, 19.4, 18.45, 18.6, -3.2, -0.5, 0x7a5638], ...[2.1, 6.4, 10.7, 15, 19.2].map((u) => ['W', u, u + 0.1, 16, 18.45, -0.7, -0.6, 0x6a4b32]),
    ['W', 17.2, 18, 3.45, 4, 0, 0.35, 0xdad8d0],
  ],
  rails: [['W', 0.1, 20.5, 16.1, 0.8, -0.05, 'bars', 0x9a9a94], ['S', 0, 9.2, 16.1, 0.8, -0.05, 'bars', 0x9a9a94]],
  boards: [...FLOORS.flatMap((y, k) => [['W', 15.8, 17.9], ['W', 3.2, 5.4], ['S', 1.6, 3.6], ['S', 5.8, 7.8]].map(([q, a, z], n) => [q, a, z, y + 0.85, y + 2.45, 0.05, (k + n) % 3 ? 'half' : 'down'])),
    ['W', 14.9, 20.5, 0, 2.05, 0.05, 'wild'], ['W', 15.9, 17.1, 2.15, 3.4, 0.05, 'blind'], ['W', 7, 8.2, 2.05, 3.3, 0.05, 'blind'], ['W', 12.9, 14.1, 2.05, 3.3, 0.05, 'blind'], ['S', 1.6, 2.9, 2.1, 3.4, 0.05, 'blind'], ['S', 5.8, 7.1, 2.1, 3.4, 0.05, 'blind'], ['W', 18.7, 20.3, 2.15, 3, 0.05, 'words']],
  pictures: {
    wild: [560, 205, wild], blind: [120, 125, blind], half: [210, 160, wide(0.4)], down: [210, 160, wide(1)],
    words: [180, 95, (g, w, h) => { const r = dice(31); ground(g, w, h, '#c8b897'), scrawl(g, r, 60, 34, 100, 24, '#2c2b33', 4), scrawl(g, r, 6, 84, 60, 26, '#2f7fa0', 5), scrawl(g, r, 76, 84, 96, 28, '#c5583a', 5); }],
  },
  street: [['clear', 'W', 7.2, 4.6, 2, 'tree'], ['mulberry', 'W', 3, 4.2], ['mulberry', 'W', 8.6, 4.2], ['mulberry', 'W', 14, 4.2], ['orange', 'W', 21, 3.2, 1.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_17': { 12804: ruin, 29222: round } };
