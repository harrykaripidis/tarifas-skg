// Βασιλέως Κωνσταντίνου with Βασιλέως Γεωργίου Β΄ and Πτολεμαίων, measured on panoramas of 2022 (Mapillary 2154527568034637, 593771245813111, 137600982297755, 400962612160918, 459682499385776, 766553094502939,
// 5285777658195818, 1139207416666639, 772515464069936, 376219197724261). The place of the two on Γεωργίου is some 3 m off: the filling station was measured where their rays cross.
import { DOOR, OFFICE, SHOP, ground, says } from './draw.js';

const AT = [848, 301], FRENCH = 3, HALF = 4, BAND = 6;
const range = (n) => Array.from({ length: n }, (_, k) => k);

/* The flats on the corner: open floors between slabs of concrete, held by thin white tubes */
const CREAM = 0xd6ccb4, SLAB = 0xb9b09c, RED = 0x6a211c, BROWN = 0x40342e, TUBE = 0xe9e9e6, OUT = 1.75;
const deck = (k) => 3.75 + 2.95 * k;
const BAYS = { G: [0.9, 3, 6, 9, 11.74], K: [0, 2.7, 5.7, 8.7, 11.6, 14.6, 17.4, 20.2, 23.1] };
const each = (f) => Object.entries(BAYS).flatMap(([s, list]) => list.slice(1).map((z, k) => f(s, list[k], z, k)));
const band = (lo, hi, o, col) => ({ path: [['G', 0.9], ['G'], ['K', 23.1]], col, profile: [[0, lo], [o, lo], [o, hi], [0, hi]] });
const tubes = {
  name: 'konstantinou-georgiou tubes', at: AT, seed: 20223, levels: 7, gf: 3.75, fh: 2.95, back: 0, first: 9, paint: CREAM, worn: 0.35,
  ring: [[9.2, 19.1, 0], [11.6, 19.3, 2], [8.7, 23.6, 2], [2, 22.2, 2], [0.6, 23.4, 2], [3, 26.8, 2], [-5.1, 33.6, 0], [-18.9, 20, 1], [-1.2, 4.9, 1], [10.4, 6.7, 0]],
  frames: { K: { wall: 7 }, G: { wall: 8 } },
  storeys: { 7: [[23.26, 'blind']], 8: [[11.74, 'blind']] },
  plain: [['K', 0, null, -0.8, 3.75, 0, CREAM], ['G', 0, null, -0.8, 3.75, 0, CREAM]],
  panes: [
    ...range(6).flatMap((k) => [['G', 0.9, 9, deck(k), deck(k) + 2.7, 0.03, k % 3 === 1 ? HALF : FRENCH, 0, 3, k + 1], ['K', 2.6, 11.6, deck(k), deck(k) + 2.7, 0.03, k % 2 ? FRENCH : HALF, 0, 3, k + 1], ['K', 11.7, 23, deck(k), deck(k) + 2.7, 0.03, k % 3 ? HALF : FRENCH, 0, 4, k + 1]]),
    ['K', 10, 12.4, 0, 2.9, 0.06, DOOR],
  ],
  boxes: [
    // the walls between the doors, brown and red
    ...range(6).flatMap((k) => [['G', 9.15, 11.74, deck(k), deck(k) + 2.65, 0, 0.12, k ? RED : 0x9a4a27], ['K', 0.5, 2.3, deck(k), deck(k) + 2.4, 0, 0.08, BROWN], ['K', 11.5, 11.72, deck(k), deck(k) + 2.65, 0, 1.6, CREAM], ['G', 5.9, 6.1, deck(k), deck(k) + 2.65, 0, 1.6, CREAM]]),
    // the white boards of the railing hang now low, now high
    ...range(6).flatMap((k) => each((s, a, z, b) => { const lo = deck(k) + ((b + k) % 2 ? 0.62 : 0.22); return [s, a + 0.05, z - 0.05, lo, lo + 0.3, OUT - 0.06, OUT - 0.01, TUBE]; })),
    ...Object.entries(BAYS).flatMap(([s, list]) => list.filter((u) => u !== 11.74 && u).map((u) => [s, u - 0.02, u + 0.02, deck(0), 21.3, OUT - 0.14, OUT - 0.08, TUBE])),
    // what the terrace has for a roof: beams with the sky between them
    ...[3, 6, 9].map((u) => ['G', u - 0.12, u + 0.12, 21.15, 21.45, 0, OUT - 0.2, SLAB]), ...BAYS.K.slice(1).map((u) => ['K', u - 0.12, u + 0.12, 21.15, 21.45, 0, OUT - 0.2, SLAB]),
    ['G', 1.1, 5.9, deck(0) + 0.95, deck(0) + 2.62, OUT - 0.32, OUT - 0.2, 0x747b80],
    // the ground floor
    ...[['G', 0.9, 3.4], ['G', 5.1, 7.7], ['G', 9.2, 10.6], ['K', 0.7, 2], ['K', 2.6, 5.2], ['K', 5.9, 9], ['K', 13.6, 16.2], ['K', 17, 19.4], ['K', 20.1, 22.4]].map(([s, a, z]) => [s, a, z, 1.95, 3.35, 0, 0.06, BROWN]),
    ['G', 3.5, 11.74, 1.2, 1.95, 0, 0.42, RED], ['K', 0, 9.6, 1.2, 1.95, 0, 0.42, RED], ['K', 12.8, 22.6, 1.2, 1.95, 0, 0.42, RED],
    ...[['G', 4.6, 5.8], ['G', 8, 9.2], ['K', 1.8, 3.2], ['K', 5, 6.4], ['K', 14, 15.4], ['K', 18, 19.4]].map(([s, a, z]) => [s, a, z, 0.2, 0.75, 0, 0.05, 0x40302a]),
    ['K', 9.7, 10, -0.6, 3.4, 0, 0.4, 0xb9ac90], ['K', 12.4, 12.7, -0.6, 3.4, 0, 0.4, 0xb9ac90],
  ],
  sweeps: [...range(6).map((k) => band(deck(k) - 0.32, deck(k), OUT, SLAB)), { path: [['G', 0.9], ['G'], ['K', 23.1]], col: SLAB, profile: [[OUT - 0.4, 21.1], [OUT, 21.1], [OUT, 21.5], [OUT - 0.4, 21.5]] }],
  rails: [['K', 1, 22.3, -0.1, 0.95, 4, 'bars', 0x3d3a36], ...range(6).flatMap((k) => [['G', 0.9, null, deck(k), 1, OUT - 0.2, 'bars', 0x8a8a86], ['K', 0, 23.1, deck(k), 1, OUT - 0.2, 'bars', 0x8a8a86]])],
  cloths: [['K', 20.3, 23, deck(3) + 2.6, 0.12, 1.55, 0xd9812f, 1.45], ['K', 17.5, 23, deck(4) + 2.6, 0.12, 1.55, 0xd99a4c, 1.45], ['K', 5.8, 17.3, deck(0) + 2.6, 0.7, 0.55, 0xb98062, 0.9], ['G', 1, 5.9, deck(1) + 2.6, 0.9, 0.35, 0x9a6a4a, 0.5]], sun: true,
  // the bushes of the map stood where the photos show lanes and a strip of grass
  street: [['clear', 'K', 11, 9, 8, 'tree'], ['clear', 'K', 20, 10, 9, 'tree'], ['clear', 'K', -8, 10, 9, 'tree'], ['mulberry', 'K', 8.4, 3, 1.1], ['mulberry', 'K', 13.7, 3, 1], ['mulberry', 'K', 18.8, 3, 0.9], ['lamp', 'K', 1.4, 3], ['lamp', 'K', 20.9, 3],
    // the park across the avenue
    ['plane', 'K', 7, 29.5, 1.3], ['plane', 'K', -1.2, 29.5, 1], ['pine', 'K', -7, 29.5, 1], ['plane', 'K', -12, 29.5, 1], ['thicket', 'K', -10, 29.5, 1], ['cypress', 'K', 36, 29.5, 1.1], ['cypress', 'K', 38.5, 29.5, 1.2], ['cypress', 'K', 41, 29.5, 1.1]],
  boards: [['G', 3.75, 4.95, 1.98, 3.3, 0.08, 'leaf'], ['G', 7.75, 8.95, 1.98, 3.3, 0.08, 'leaf'], ['K', 16.25, 16.95, 1.98, 3.3, 0.08, 'leaf'], ['G', 4.7, 5.7, deck(0) + 1.3, deck(0) + 2.4, OUT - 0.17, 'notice'], ['K', 5.8, 8.4, deck(0) + 0.02, deck(0) + 1.3, OUT + 0.02, 'vines'], ['K', 8.4, 10.7, deck(0) - 0.15, deck(0) + 1.62, OUT + 0.05, 'vines'], ['K', 11.9, 14.3, deck(0) + 0.1, deck(0) + 1.15, OUT + 0.02, 'vines'], ['K', 15, 17.2, deck(0) - 0.05, deck(0) + 1.4, OUT + 0.04, 'vines']],
  pictures: {
    leaf: [120, 132, (g, w, h) => { ground(g, w, h, '#edece6'); for (const x of [0.07, 0.53]) (g.fillStyle = '#56666c'), g.fillRect(w * x, h * 0.06, w * 0.4, h * 0.88), (g.fillStyle = 'rgba(235,238,236,.45)'), g.fillRect(w * x, h * 0.06, w * 0.16, h * 0.88); }],
    // what grows along the first balcony
    vines: [330, 150, (g, w, h) => { let s = 31; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; ground(g, w, h, '#33472a'); for (let k = 0; k < 1500; k++) (g.fillStyle = ['#3f5a2f', '#587a3c', '#2c4026', '#73934c', '#4b6b38'][k % 5]), g.beginPath(), g.ellipse(w * r(), h * r(), 5 + 3 * r(), 2.5, 3 * r(), 0, 7), g.fill(); for (let k = 0; k < 26; k++) (g.fillStyle = '#c3b7a0'), g.beginPath(), g.ellipse(w * r(), h * (0.86 + 0.1 * r()), 6, 4, 0, 0, 7), g.fill(); }],
    notice: [60, 66, (g, w, h) => ground(g, w, h, '#4f8a64')],
  },
};

/* Stone and blue glass next to it, with the shop of silk */
const STONE = 0xcdc7ba, JOINT = 0x9d978a;
/** Panes of mirror glass: sky and clouds above, the trees of the park below. */
const mirror = (cols, rows, seed, trees) => (g, w, h) => {
  let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#22375a'), f.addColorStop(0.45, '#3f5f86'), f.addColorStop(0.8, '#7891a6'), f.addColorStop(1, '#4f6474'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let k = 0; k < 70; k++) (g.fillStyle = `rgba(226,232,236,${0.05 + 0.12 * r()})`), g.beginPath(), g.ellipse(w * (0.1 + 0.8 * r()), h * (0.42 + 0.34 * r()), w * (0.06 + 0.2 * r()), h * (0.01 + 0.025 * r()), -0.3, 0, 7), g.fill();
  for (let k = 0; k < 900 * trees * 5; k++) { const x = r(), top = trees * (0.55 + 0.3 * Math.sin(x * 9 + seed) + 0.15 * Math.sin(x * 23)); (g.fillStyle = ['#26352a', '#33462f', '#1e2b22', '#435639'][k % 4]), g.beginPath(), g.ellipse(w * x, h * (1 - top * r()), 5, 3.5, 0, 0, 7), g.fill(); }
  (g.fillStyle = '#1b2733'); for (let k = 0; k <= cols; k++) g.fillRect((w * k) / cols - 1.5, 0, 3, h); for (let k = 0; k <= rows; k++) g.fillRect(0, (h * k) / rows - 1.5, w, 3);
};
const dark = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5b6c74'), f.addColorStop(0.5, '#27323a'), f.addColorStop(1, '#3e4e58'), (g.fillStyle = f), g.fillRect(0, 0, w, h); };
const ROWS = [5.7, 9.25, 12.8, 16.4], TOP = 16.8;
const silk = {
  name: 'konstantinou-georgiou silk', at: AT, seed: 20225, levels: 5, gf: 6.2, fh: 3.5, back: 1, first: 9, paint: STONE,
  ring: [[9.2, 19.1, 0], [10.4, 6.7, 1], [23.4, 8, 1], [22.2, 20.4, 0]],
  frames: { G: { wall: 1 }, P: { wall: 2 }, edge: { wall: 1, from: [9.4, 0.95], to: [9.4, 0] }, flank: { wall: 1, from: [3.9, 0], to: [3.9, 0.95] } },
  storeys: { 1: [[13.06, 'blind']], 2: [[12.46, 'blind']] },
  plain: [['G', 0, null, -0.8, 6.2, 0, STONE], ['P', 0, null, -0.8, 6.2, 0, STONE]],
  panes: [],
  boxes: [
    // the house climbs from Πτολεμαίων in a slope and a step; a storey that stands back is inside them, for nothing may rise far above the height of the house
    ['G', 2.1, 13.06, TOP - 0.2, 20.3, -11.5, 0, STONE], ['G', 4.3, 13.06, 20.3, 22.9, -11.5, 0, STONE],
    ['G', 3.9, 9.4, 5, 17.6, 0, 0.93, 0x2a3642], ['G', 3.82, 9.48, 4.82, 5, 0, 1.05, 0x3a4048], ['G', 3.82, 9.48, 17.6, 17.75, 0, 1.05, 0x3a4048], ['G', 9.52, 10.25, 4.7, 15.1, 0, 0.7, STONE], ['G', 9.52, 10.25, -0.6, 4.7, 0, 0.12, STONE],
    ['G', 12.2, 13.06, -0.8, 22.9, 0, 0.25, STONE], ['G', 4.3, 12.2, 21.9, 22.9, 0, 0.25, STONE],
    ...range(11).flatMap((k) => [['G', 0, 3.85, 1.55 * k + 0.6, 1.55 * k + 0.64, 0, 0.02, JOINT], ['P', 0, 12.46, 1.55 * k + 0.6, 1.55 * k + 0.64, 0, 0.02, JOINT], ['G', 12.2, 13.06, 1.55 * k + 0.6, 1.55 * k + 0.64, 0.25, 0.27, JOINT]]), ['G', 3.85, 9.5, 2.15, 2.19, 0, 0.02, JOINT], ['G', 3.85, 9.5, 3.7, 3.74, 0, 0.02, JOINT],
    // the balconies of stone over the door in Πτολεμαίων
    ...[4.5, 8.1, 11.7].map((y) => ['P', 0, 7.1, y, y + 1.35, 0, 1.05, 0xd3cab6]),
    ['P', 1.6, 2.3, 3.7, 4.1, 0, 0.04, 0x55544f], ['P', 2.9, 3.6, 3.7, 4.1, 0, 0.04, 0x55544f],
  ],
  sweeps: [{ path: [['P', 0.02], ['P', 12.44]], col: STONE, profile: [[-2.12, TOP - 0.2], [0, TOP - 0.2], [-2.12, 20.3]] }],
  rails: [['G', 4.4, 13, 22.9, 0.7, 0.05, 'bars', 0xd7dad9]],
  boards: [['G', 3.92, 9.38, 5.02, 17.58, 0.96, 'box'], ['edge', 0.02, 0.93, 5.02, 17.58, 0.02, 'side'], ['flank', 0.02, 0.93, 5.02, 17.58, 0.02, 'side'], ['G', 10.5, 12.15, 0.35, 21.9, 0.05, 'tall'], ['G', 5.4, 10.45, 17.78, 21.9, 0.05, 'attic'], ['G', 8.55, 9.4, 2.45, 3.4, 0.06, 'silk', 0.25], ['G', 0.95, 3.65, 0.4, 3.6, 0.05, 'low', 0.12], ['G', 6.3, 7.95, 0, 3.6, 0.05, 'dark', 0.08], ['P', 7.35, 11.75, 0.4, 3.5, 0.05, 'low', 0.1], ['P', 1.95, 3.8, 0, 3.55, 0.05, 'dark'],
    ...ROWS.slice(0, 3).flatMap((y) => [0.7, 2.45].map((u) => ['G', u, u + 1.05, y, y + 1.75, 0.05, 'dark'])), ['G', 2.45, 3.5, 16.4, 18.15, 0.05, 'dark'], ...ROWS.slice(0, 3).flatMap((y) => [7.35, 9.15, 11].map((u) => ['P', u, u + 1, y, y + 1.75, 0.05, 'dark']))],
  street: [['bollard', 'P', 9.2, 2.8], ['bollard', 'P', 10.85, 2.8], ['bollard', 'P', 12.5, 2.8], ['bollard', 'G', 4, 2.6], ['bollard', 'G', 12, 2.6],
    // the green point between the two avenues
    ['plane', 'G', -5, 23, 1.2], ['mulberry', 'G', -1, 20, 0.9], ['mulberry', 'G', -9, 19, 1], ['mulberry', 'G', -16, 19, 1], ['mulberry', 'G', -23, 19, 1], ['thicket', 'G', -1, 18.4, 1], ['thicket', 'G', -5, 18.4, 1]],
  pictures: { box: [290, 628, mirror(4, 8, 5, 0.2)], side: [46, 314, mirror(1, 8, 9, 0.1)], tall: [104, 700, mirror(2, 14, 17, 0.32)], attic: [230, 200, mirror(4, 3, 3, 0)], dark: [48, 60, dark],
    low: [150, 220, (g, w, h) => { dark(g, w, h), (g.fillStyle = 'rgba(14,18,21,.6)'), g.fillRect(0, 0, w, h), (g.fillStyle = 'rgba(190,205,212,.1)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.4, 0), g.lineTo(w * 0.62, 0), g.lineTo(w * 0.32, h), g.fill(); for (let k = 0; k < 4; k++) (g.fillStyle = ['#4a3036', '#5a4c34', '#2f4448', '#4b4f50'][k]), g.fillRect(w * (0.14 + 0.2 * k), h * (0.74 + 0.03 * (k % 2)), w * 0.1, h * 0.2); (g.strokeStyle = '#14181a'), (g.lineWidth = 5), g.strokeRect(2, 2, w - 4, h - 4); }],
    silk: [140, 156, (g, w, h) => { ground(g, w, h, '#15171a'), says(g, 'SILK', w / 2, h * 0.4, w * 0.76, 'didot', 46, '#e9e7e0'), says(g, 'Gallery', w / 2, h * 0.65, w * 0.7, 'didot', 26, '#e9e7e0', 400); }] },
};

/* The filling station under the white offices */
const WHITE = 0xe9e8e2, GREEN = 0x0f8a43, LIME = '#b7d433', FLOOR = (k) => 5.8 + 3.65 * k;
/** Its flower of green and yellow leaves. */
const flower = (g, x, y, r) => { [[1, '#0f8a43', 18], [0.78, '#8cc63f', 18], [0.58, '#ffe600', 18], [0.34, '#ffffff', 18]].forEach(([q, col, n]) => { (g.fillStyle = col), g.beginPath(); for (let k = 0; k < n * 2; k++) { const a = (k * Math.PI) / n, R = r * q * (k % 2 ? 0.78 : 1); g[k ? 'lineTo' : 'moveTo'](x + R * Math.cos(a), y + R * Math.sin(a)); } g.closePath(), g.fill(); }); };
const FINS = [...range(20).map((k) => 8.9 + k * 1.01)], SMALL = range(7).map((k) => 0.5 + k * 0.72), SIDE = [...range(7).map((k) => 0.7 + k * 1.1), ...range(14).map((k) => 9 + k * 1.1)];
const station = {
  name: 'konstantinou-georgiou station', at: AT, seed: 2025, levels: 5, gf: 5.8, fh: 3.65, back: 0, first: 9, style: 5, paint: WHITE,
  ring: [[28.5, 34.4, 1], [31.8, 9.6, 1], [60, 14.3, 1], [75.6, 37.8, 0], [50.5, 54.3, 2], [40.4, 40.4, 0], [36.7, 35.5, 0]],
  frames: { P: { wall: 0 }, G: { wall: 1 }, back: { wall: 1, from: [6.5, -6.2], to: [27.7, -6.2] }, left: { wall: 1, from: [6.5, 0], to: [6.5, -6.2] }, right: { wall: 0, from: [6.2, -1], to: [6.2, 0] },
    toward: { wall: 1, from: [4.4, 3.4], to: [4.4, 0.4] }, away: { wall: 1, from: [4.1, 0.4], to: [4.1, 3.4] }, cube: { wall: 1, from: [8.3, 1.5], to: [8.3, 0] } },
  storeys: { 0: [[25.02, 'blind']], 1: [[28.59, 'blind']] },
  plain: [['G', 0, 6.5, -0.8, 5.8, 0, WHITE], ['G', 6.5, null, 4.7, 5.8, 0, WHITE], ['P', 6.2, null, -0.8, 5.8, 0, WHITE], ['P', 0, 6.2, 4.7, 5.8, 0, WHITE], ['back', 0, null, -0.4, 4.75, 0, 0x4d5452], ['left', 0, null, -0.4, 4.75, 0, 0xc9ccc8], ['right', 0, null, -0.4, 4.75, 0, 0xc9ccc8]],
  panes: [
    ...range(4).flatMap((k) => [['G', 8.9, 28.1, FLOOR(k) + 0.5, FLOOR(k) + 2.75, 0.04, BAND, 0, 10, k + 1], ['P', 0.7, 7.3, FLOOR(k) + 0.5, FLOOR(k) + 2.75, 0.04, BAND, 0, 3, k + 1], ['P', 9, 23.3, FLOOR(k) + 0.5, FLOOR(k) + 2.75, 0.04, BAND, 0, 7, k + 1]]),
    ...[1, 2].map((k) => ['G', 0.5, 4.8, FLOOR(k) + 0.5, FLOOR(k) + 2.75, 0.04, BAND, 0, 3, k + 1]), 
  ],
  boxes: [
    ...FINS.map((u) => ['G', u - 0.1, u + 0.1, FLOOR(0) + 0.4, FLOOR(3) + 2.85, 0, 0.36, WHITE]), ...SMALL.map((u) => ['G', u - 0.08, u + 0.08, FLOOR(1) + 0.4, FLOOR(2) + 2.85, 0, 0.36, WHITE]), ...SIDE.map((u) => ['P', u - 0.1, u + 0.1, FLOOR(0) + 0.4, FLOOR(3) + 2.85, 0, 0.36, WHITE]),
    // the bands between the floors hide where the fins go on
    ...range(5).flatMap((k) => { const a = k ? FLOOR(k - 1) + 2.75 : 5.8, z = k < 4 ? FLOOR(k) + 0.5 : 21.4; return [['G', 8.6, 28.59, a, z, 0, 0.4, WHITE], ['P', 0, 25.02, a, z, 0, 0.4, WHITE]]; }), ...range(3).map((k) => { const a = k ? FLOOR(k) + 2.75 : 5.8, z = k < 2 ? FLOOR(k + 1) + 0.5 : 18.4; return ['G', 0, 5, a, z, 0, 0.4, WHITE]; }),
    ['G', 28.2, 28.59, 5.8, 21.4, 0, 0.4, WHITE], ['P', 0, 0.45, 5.8, 21.4, 0, 0.4, WHITE], ['G', 0, 8.3, 18.4, 19.9, 0, 0.7, 0x34343c],
    ['G', 5, 8.3, 11.6, 18.3, 0, 1.5, WHITE],
    // pillars, pumps and the green valance over the way in
    ...[7, 14, 21, 27.6].map((u) => ['G', u, u + 0.6, -0.7, 4.75, -1, -0.4, 0xdad9d2]), ['P', 5.6, 6.2, -0.7, 4.75, -1, -0.02, 0xdad9d2], ['back', 0, 21.2, 3.2, 3.9, 0, 0.3, GREEN],
    ...[10.5, 17.5, 23.6].flatMap((u) => [['G', u, u + 1.1, 0, 1.75, -2.9, -2.3, 0xeceeea], ['G', u, u + 1.1, 1.3, 1.75, -2.95, -2.25, GREEN], ['G', u - 0.4, u + 1.5, -0.3, 0.14, -3.2, -2, 0xb8b6ae]]),
    // the sign that stands out over the pavement
    ['G', 4.12, 4.38, 5, 9.6, 0.4, 3.4, WHITE], ['G', 4.15, 4.35, -0.5, 5, 0.5, 0.75, 0xd9d9d4],
  ],
  floors: [['G', [[6.5, 0], [28.59, 0], [27.7, -6.2], [6.5, -6.2]], 4.72, false, 0xc4c4bd]],
  sweeps: [{ path: [['G', 6.5], ['G'], ['P', 6.4]], col: 0xeeeee9, profile: [[0, 4.72], [2, 4.85], [2, 5.62], [0, 5.72]] }, { path: [['G', 6.5], ['G'], ['P', 6.4]], col: GREEN, profile: [[2, 4.98], [2.05, 4.98], [2.05, 5.2], [2, 5.2]] }, { path: [['G', 6.5], ['G'], ['P', 6.4]], col: GREEN, profile: [[2, 5.26], [2.05, 5.26], [2.05, 5.46], [2, 5.46]] }],
  cloths: [['G', 0.9, 4, 3.6, 1.3, 0.7, 0x12694a]],
  boards: [['G', 17.2, 18.4, 4.65, 5.85, 2.09, 'disc', 0.7], ['P', 2.6, 3.8, 4.65, 5.85, 2.09, 'disc', 0.7], ['G', 12.6, 25.4, FLOOR(0) + 2.85, FLOOR(0) + 3.6, 0.43, 'cars'], ['toward', 0.02, 2.98, 5.05, 9.55, 0.03, 'totem', 0.6], ['away', 0.02, 2.98, 5.05, 9.55, 0.03, 'totem', 0.6], ['G', 5.1, 8.2, 11.7, 18.2, 1.53, 'tower', 0.5], ['G', 25.6, 28.2, 6.05, 6.7, 0.75, 'parking', 0.6], ['G', 1.2, 4, 0, 2.9, 0.05, 'show', 0.15], ['left', 0.4, 5.8, 0.4, 3, 0.05, 'show', 0.15], ['back', 13.5, 18.5, 0.1, 3, 0.05, 'show', 0.35]],
  pictures: {
    show: [300, 150, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#7f97a8'), f.addColorStop(1, '#4b6072'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = 'rgba(230,236,240,.35)'), g.fillRect(w * 0.08, h * 0.3, w * 0.5, h * 0.3), (g.fillStyle = '#e4e6e3'); for (let k = 0; k <= 4; k++) g.fillRect((w * k) / 4 - 2, 0, 4, h); }],
    disc: [120, 120, (g, w, h) => { ground(g, w, h, '#eeeee9'), flower(g, w / 2, h / 2, w * 0.47); }],
    cars: [660, 40, (g, w, h) => { ground(g, w, h, '#e9e8e2'), says(g, 'ΑΥΤΟΚΙΝΗΤΑ', w * 0.25, h * 0.54, w * 0.42, 'slab', 33, '#5f2029'); }],
    totem: [270, 405, (g, w, h) => { ground(g, w, h, '#eef0ec'), says(g, 'bp', w * 0.84, h * 0.09, 60, 'plain', 34, '#0f8a43'), flower(g, w * 0.45, h * 0.3, w * 0.3), (g.fillStyle = '#0f8a43'), g.fillRect(0, h * 0.58, w, h * 0.42), (g.fillStyle = LIME), g.fillRect(w * 0.08, h * 0.63, w * 0.84, h * 0.18), says(g, 'ultimate', w / 2, h * 0.72, w * 0.7, 'plain', 46, '#0c6b36'), says(g, 'parking', w / 2, h * 0.9, w * 0.7, 'plain', 38, '#f2f5ef'); }],
    tower: [200, 420, (g, w, h) => { ground(g, w, h, '#efefea'), flower(g, w / 2, h * 0.24, w * 0.36); const f = g.createLinearGradient(0, h * 0.5, 0, h); f.addColorStop(0, '#d5dcdf'), f.addColorStop(1, '#8fa5b2'), (g.fillStyle = f), g.fillRect(w * 0.05, h * 0.5, w * 0.9, h * 0.46), says(g, 'ultimate', w / 2, h * 0.6, w * 0.76, 'plain', 34, '#f6f8f8'); }],
    parking: [200, 50, (g, w, h) => { ground(g, w, h, '#0f8a43'), says(g, 'Parking', w / 2, h * 0.52, w * 0.8, 'plain', 34, LIME); }],
  },
  glows: [['G', 12, 0.5, 5, 1.6, 2.1, 1.8], ['G', 23, 0.5, 5, 1.6, 2.1, 1.8]],
};

/* Offices with balconies of milky glass, an estate agent below */
const GREY = 0xa19b90, tier = (k) => 4.6 + 3 * k;
const offices = {
  name: 'konstantinou-georgiou offices', at: AT, seed: 20229, levels: 7, gf: 4.6, fh: 3, back: 0, first: 9, style: 5, paint: GREY, worn: 0.3,
  ring: [[-12, 26.8, 2], [-17.6, 31.9, 2], [-18.2, 34.9, 0], [-26.4, 34, 0], [-30.8, 30.1, 1], [-18.9, 20, 0]],
  frames: { D: { wall: 4 } },
  storeys: { 4: [[15.61, 'blind']] },
  plain: [['D', 0, null, -0.8, 4.6, 0, GREY]],
  panes: [...range(6).map((k) => ['D', 0.35, 14.8, tier(k), tier(k) + 2.7, 0.03, FRENCH, 0, 7, k + 1]), ['D', 9.9, 13.9, 1.1, 4.1, 0.05, SHOP, OFFICE, 2], ['D', 0.6, 4.4, 1, 4.1, 0.05, SHOP, OFFICE, 1]],
  boxes: [
    ...range(6).flatMap((k) => [['D', 1.7, 14.4, tier(k) - 0.3, tier(k) - 0.02, 0, 1.85, 0x857d73], ['D', 1.7, 1.86, tier(k) - 0.02, tier(k) + 0.95, 0, 1.85, 0x968f85], ['D', 14.24, 14.4, tier(k) - 0.02, tier(k) + 0.95, 0, 1.85, 0x968f85], ['D', 1.7, 14.4, tier(k) + 0.95, tier(k) + 1.02, 1.78, 1.85, 0x6a4a3a]]),
    ['D', 1.7, 14.4, 22.2, 22.75, 0, 1.85, 0x857d73], ['D', 0, 0.35, -0.8, 22.6, 0, 0.35, GREY], ['D', 14.9, 15.61, -0.8, 22.6, 0, 0.35, 0xb4afa5],
    ...[4.5, 9.3].map((u) => ['D', u, u + 0.45, -0.7, 4.3, 0, 0.25, 0x8a847a]), ['D', 14, 14.5, -0.7, 4.3, 0, 0.25, 0x8a847a],
    ['D', 0.5, 4.45, -0.6, 1, 0, 0.1, 0xd9d7d0], ['D', 9.8, 13.95, -0.6, 1.1, 0, 0.1, 0xd9d7d0], ['D', 4.95, 9.3, 2.35, 2.95, 0, 0.12, 0xa8a297],
  ],
  rails: [['D', 5.2, 15.6, -0.1, 0.95, 4, 'bars', 0x3d3a36], ...range(6).map((k) => ['D', 1.86, 14.24, tier(k) - 0.02, 0.97, 1.82, 'glass', k < 1 ? 0x8f7f73 : 0x8e8a8c])],
  street: [['clear', 'D', 10, 10, 9, 'tree'], ['mulberry', 'D', 10.9, 2.9, 0.95]],
  boards: [['D', 5, 9.25, 2.97, 4.25, 0.14, 'golden', 0.3], ['D', 5, 9.25, 0, 2.33, 0.05, 'way', 0.12], ['D', 0.7, 4.3, 1.1, 2.75, 0.08, 'screen'], ['D', 2.2, 7.6, tier(3) + 0.12, tier(3) + 0.88, 1.87, 'firm']],
  pictures: {
    golden: [430, 130, (g, w, h) => { ground(g, w, h, '#8d8a72'), (g.strokeStyle = '#e8b32c'), (g.lineWidth = 9), g.beginPath(), g.arc(w * 0.17, h * 0.45, 30, 0, 7), g.stroke(), (g.fillStyle = '#e8b32c'), g.beginPath(), g.moveTo(w * 0.17 - 19, h * 0.47), g.lineTo(w * 0.17, h * 0.27), g.lineTo(w * 0.17 + 19, h * 0.47), g.lineTo(w * 0.17 + 12, h * 0.62), g.lineTo(w * 0.17 - 12, h * 0.62), g.fill();
      says(g, 'Golden', w * 0.6, h * 0.27, 230, 'plain', 46, '#e8c83c', 500), says(g, 'Home', w * 0.6, h * 0.62, 200, 'plain', 46, '#e8c83c', 500), says(g, 'REAL ESTATE', w * 0.6, h * 0.89, 210, 'plain', 17, '#f0ecdc'); }],
    way: [300, 164, (g, w, h) => { ground(g, w, h, '#1f211f'); (g.fillStyle = '#6f6f68'), g.beginPath(), g.moveTo(0, h), g.lineTo(w * 0.3, h * 0.62), g.lineTo(w * 0.62, h * 0.62), g.lineTo(w * 0.8, h), g.fill(), (g.fillStyle = '#c9c8c0'), g.beginPath(), g.moveTo(w, 0.1 * h), g.lineTo(w * 0.62, h * 0.28), g.lineTo(w * 0.62, h * 0.62), g.lineTo(w, h), g.fill(), (g.fillStyle = '#e9ecea'), g.fillRect(w * 0.34, h * 0.3, w * 0.22, h * 0.3); for (let k = 0; k < 4; k++) (g.fillStyle = '#fff3d2'), g.fillRect(w * (0.42 - 0.03 * k), h * (0.24 - 0.06 * k), w * (0.06 + 0.05 * k), 3); }],
    screen: [240, 110, (g, w, h) => { ground(g, w, h, '#dfe3e4'), (g.strokeStyle = '#fafafa'), (g.lineWidth = 9), g.strokeRect(5, 5, w - 10, h - 10), g.beginPath(), g.moveTo(0, h * 0.52), g.lineTo(w, h * 0.52), g.stroke(); }],
    firm: [430, 60, (g, w, h) => { ground(g, w, h, '#8d8d96'), (g.strokeStyle = '#f4f4f4'), (g.lineWidth = 12), g.beginPath(), g.arc(h * 0.6, h * 0.36, 19, 0.1, Math.PI - 0.2), g.stroke(), says(g, 'Grant Thornton', w * 0.56, h * 0.52, w * 0.7, 'plain', 38, '#f4f4f4', 500); }],
  },
  glows: [['D', 7.1, 1, 3, 2, 1.9, 1.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '21_28': { 20223: tubes, 20225: silk, 2025: station, 20229: offices } };
