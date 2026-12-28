// Πατησίων with Αβέρωφ, across from the Polytechnic, measured on panoramas of 2023 and 2022 (Mapillary 146807108429759, 635529894880722, 203939692598994, 1434989133622248, 532847221694800, 760714815752417, 295556766189121, 1444691599613346, 635845858494958, 833483705058138, 6439052612784559, 1715757955510849)
// that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are. The clinic's sign keeps only its trade, as the plates of doctors do.
import { DOOR, ground, says } from './draw.js';

const AT = [-375, -1456];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const each = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();

/* The yellow house with the round corner */
const YELLOW = 0xe3c78c, CREAM = 0xecd6a4, GREY = 0x9c9da2, MARBLE = 0xd3cdc1, STONE = 0xb7b0a4, IRON = 0x25272a, WOOD = '#5b3524';
/** Brown roller shutters or, with `open`, panes behind a sash. */
const shutters = (back, open) => (g, w, h) => {
  ground(g, w, h, back), (g.fillStyle = '#43291f'), g.fillRect(w * 0.06, h * 0.03, w * 0.88, h * 0.97), (g.fillStyle = open ? '#3f4c55' : '#6b4434'), g.fillRect(w * 0.13, h * 0.06, w * 0.74, h * 0.94);
  if (open) (g.fillStyle = '#7a5442'), g.fillRect(w * 0.13, h * 0.06, w * 0.74, h * 0.4), g.fillRect(w * 0.47, h * 0.4, w * 0.06, h * 0.6);
  (g.fillStyle = 'rgba(30,16,10,.4)'); for (let y = h * 0.06; y < h * (open ? 0.46 : 1); y += 4) g.fillRect(w * 0.13, y, w * 0.74, 1.4);
};
const arched = (g, w, h) => {
  ground(g, w, h, '#e3c78c');
  for (const [d, col] of [[0, '#f0dcb0'], [0.09, '#43291f'], [0.15, '#694536']]) (g.fillStyle = col), g.beginPath(), g.moveTo(w * d, h), g.lineTo(w * d, h * 0.42), g.bezierCurveTo(w * d, h * (d * 0.7 - 0.08), w * (1 - d), h * (d * 0.7 - 0.08), w * (1 - d), h * 0.42), g.lineTo(w * (1 - d), h), g.fill();
  (g.fillStyle = '#43291f'), g.fillRect(w * 0.47, h * 0.1, w * 0.06, h * 0.9);
};
/** What stands between the marble pillars of the piano nobile: three windows in brown wood. */
const pane = (g, x, y, w, h, bars) => {
  (g.fillStyle = WOOD), g.fillRect(x, y, w, h); const f = g.createLinearGradient(x, y, x + w, y + h); f.addColorStop(0, '#8fa3ae'), f.addColorStop(0.45, '#46535c'), f.addColorStop(1, '#6d7f88'), (g.fillStyle = f);
  for (let k = 0; k < bars * 2; k++) g.fillRect(x + 4 + (k * (w - 6)) / (bars * 2), y + 5, (w - 6) / (bars * 2) - 3, h * 0.22);
  for (let k = 0; k < bars; k++) g.fillRect(x + 4 + (k * (w - 6)) / bars, y + h * 0.29, (w - 6) / bars - 4, h * 0.71);
};
const noble = (g, w, h) => {
  ground(g, w, h, '#d3cdc1'), (g.fillStyle = '#a9a398'); for (let x = 6; x < w; x += 9) g.fillRect(x, 6, 4, 4); g.fillRect(0, 16, w, 2);
  pane(g, w * 0.09, h * 0.12, w * 0.15, h * 0.88, 1), pane(g, w * 0.32, h * 0.12, w * 0.36, h * 0.88, 3), pane(g, w * 0.76, h * 0.12, w * 0.15, h * 0.88, 1);
  (g.fillStyle = '#7a4a33'), g.fillRect(w * 0.31, h * 0.3, w * 0.38, h * 0.05);
};
const single = (g, w, h) => { ground(g, w, h, '#d3cdc1'), pane(g, w * 0.16, h * 0.08, w * 0.68, h * 0.92, 2); };
const balusters = (n) => (g, w, h) => {
  ground(g, w, h, '#77736b'); const d = w / n; (g.fillStyle = '#d6d0c4');
  for (let k = 0; k < n; k++) g.beginPath(), g.ellipse((k + 0.5) * d, h * 0.6, d * 0.33, h * 0.24, 0, 0, 7), g.fill(), g.fillRect((k + 0.36) * d, 0, d * 0.28, h);
  g.fillRect(0, 0, w, h * 0.18), g.fillRect(0, h * 0.86, w, h * 0.14); for (let k = 0; k <= n; k += 9) g.fillRect(k * d - d * 0.6, 0, d * 1.2, h);
};
/** Tags that say nothing. */
function scrawl(g, w, h, seed, inks, n = 4) {
  const r = dice(seed); (g.lineJoin = g.lineCap = 'round');
  for (let k = 0; k < n; k++) { let x = w * (0.08 + 0.75 * r()), y = h * (0.3 + 0.45 * r()); (g.strokeStyle = inks[k % inks.length]), (g.lineWidth = 2 + 2.5 * r()), g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 7; q++) g.quadraticCurveTo(x + 10 * r(), y + 34 * (r() - 0.5), (x += 4 + 10 * r()), h * (0.3 + 0.45 * r())); g.stroke(); }
}
/** The stone of the base. holes: windows of the cellar behind their grilles, [from, to] in parts of the width. */
const base = (seed, holes = []) => (g, w, h) => {
  ground(g, w, h, '#bdb6aa'); const r = dice(seed), row = h / 7;
  for (let k = 0; k < 7; k++) { (g.fillStyle = ['#c3bcb0', '#b5aea2', '#beb8ad'][k % 3]), g.fillRect(0, k * row, w, row - 2), (g.fillStyle = '#89837a'), g.fillRect(0, (k + 1) * row - 2, w, 2); }
  (g.fillStyle = 'rgba(70,64,56,.22)'); for (let k = 0; k < 12; k++) g.fillRect(w * r(), 0, 3 + 8 * r(), h * (0.2 + 0.7 * r()));
  scrawl(g, w, h, seed + 7, holes.length ? ['#3b3a3c', '#a34a45', '#55535a'] : ['#b8383a', '#c24a48', '#3b3a3c'], holes.length ? 5 : 7);
  for (const [a, z] of holes) {
    (g.fillStyle = '#cfc9bd'), g.fillRect(w * a - 7, h * 0.2, w * (z - a) + 14, h * 0.62), (g.fillStyle = '#ded8cc'), g.fillRect(w * ((a + z) / 2) - 9, h * 0.12, 18, h * 0.14), (g.fillStyle = '#2b2321'), g.fillRect(w * a, h * 0.28, w * (z - a), h * 0.52);
    (g.fillStyle = '#6a5a50'); for (let x = w * a; x < w * z; x += 7) g.fillRect(x, h * 0.28, 1.6, h * 0.52); for (let y = 0.28; y < 0.8; y += 0.09) g.fillRect(w * a, h * y, w * (z - a), 1.6);
  }
};
const portal = (g, w, h) => {
  ground(g, w, h, '#4a2a1c'), (g.fillStyle = '#6a3f2a'); for (const x of [0.06, 0.53]) g.fillRect(w * x, h * 0.3, w * 0.41, h * 0.68);
  (g.fillStyle = '#c9a56a'); for (const x of [0.13, 0.6]) g.fillRect(w * x, h * 0.36, w * 0.27, h * 0.36); (g.fillStyle = '#5a6a70'); for (const x of [0.06, 0.38, 0.7]) g.fillRect(w * x, h * 0.05, w * 0.25, h * 0.2);
  (g.strokeStyle = '#3a2016'), (g.lineWidth = 2); for (const x of [0.13, 0.6]) for (let k = 0; k < 5; k++) g.strokeRect(w * (x + 0.02 * k), h * (0.36 + 0.03 * k), w * (0.27 - 0.04 * k), h * (0.36 - 0.06 * k));
};
const B1 = 3.1, NOBLE = 4.25, TOP = 9.8, FH = 3.65, C1 = TOP + 3 * FH, C2 = C1 + FH, ROOF = C2 + FH;
const EAST = [2, 6, 9.5, 13.8, 17.1, 21.5, 24.5], SOUTH = [3.5, 7, 10.6], ROUND = { K1: 2.51, K2: 2.03, K3: 1.8, K4: 2 }, BAYS = [['E', 6], ['E', 13.8], ['E', 21.5], ['S', 7]];
const yellow = {
  name: 'patision-averof yellow', at: AT, seed: 18889, levels: 6, gf: TOP, fh: FH, back: 0, first: 9, paint: YELLOW, worn: 0.15,
  ring: [[-23.7, -41.7, 0], [-18.6, -41.7, 0], [-17.7, -44, 2], [-17.5, -50, 0], [-7.7, -47.6, 1], [-13.3, -19.9, 1], [-14.06, -17.51, 1], [-15.24, -15.86, 1], [-16.81, -14.96, 1], [-18.8, -14.8, 1], [-33.1, -16.2, 0], [-29.8, -34, 2], [-30.2, -35.9, 2], [-30.2, -38.2, 0], [-25.8, -40.9, 0]],
  frames: {
    E: { wall: 4 }, K1: { wall: 5 }, K2: { wall: 6 }, K3: { wall: 7 }, K4: { wall: 8 }, S: { wall: 9 },
    // the bays, each with its two slanting sides, and the two porches with theirs
    ...Object.fromEntries(BAYS.flatMap(([f, u], k) => { const wall = f === 'E' ? 4 : 9; return [[`l${k}`, { wall, from: [u - 1.65, 0], to: [u - 1, 0.85] }], [`m${k}`, { wall, from: [u - 1, 0.85], to: [u + 1, 0.85] }], [`r${k}`, { wall, from: [u + 1, 0.85], to: [u + 1.65, 0] }]]; })),
    ...Object.fromEntries([['p', 15.6, 18.6], ['q', 22.9, 26]].flatMap(([n, a, z]) => [[n, { wall: 4, from: [a, -1.4], to: [z, -1.4] }], [`${n}l`, { wall: 4, from: [a, 0], to: [a, -1.4] }], [`${n}r`, { wall: 4, from: [z, -1.4], to: [z, 0] }]])),
  },
  storeys: { 4: [[28.26, 'blind']], 9: [[14.37, 'blind']], 5: [[2.51, 'blind']], 6: [[2.03, 'blind']], 7: [[1.81, 'blind']], 8: [[2, 'blind']] },
  plain: [
    ...[[0, 15.6], [18.6, 22.9], [26, 28.26]].flatMap(([a, z]) => [['E', a, z, B1, TOP, 0, GREY, 0.2], ['E', a, z, -0.8, B1, 0, STONE, 0.4]]), ['E', 15.6, 18.6, 7, TOP, 0, GREY], ['E', 22.9, 26, 5.2, TOP, 0, GREY], ['E', 22.9, 26, -0.8, 0.62, -0.02, STONE], ['E', 15.6, 18.6, -0.8, 0.62, -0.02, STONE],
    ...['K1', 'K2', 'K3', 'K4', 'S'].flatMap((f) => [[f, 0, null, B1, TOP, 0, GREY, 0.2], [f, 0, null, -0.8, B1, 0, STONE, 0.4]]),
    ...['p', 'pl', 'pr'].map((f) => [f, 0, null, 0, 7, 0, MARBLE]), ...['q', 'ql', 'qr'].map((f) => [f, 0, null, 0, 5.2, 0, MARBLE]), ...BAYS.flatMap((_, k) => ['l', 'm', 'r'].map((s) => [s + k, 0, null, TOP, C1, 0, YELLOW])),
  ],
  panes: [['E', 13.2, 14.4, 0.2, 3, 0.05, DOOR], ['E', 20.9, 22.1, 0.2, 3, 0.05, DOOR], ['S', 0.3, 1.5, 0.1, 2.7, 0.05, DOOR]],
  boxes: [
    // the joints of the grey plaster
    ...each(11, (k) => { const y = 4.2 + k * 0.48; return [...[[0, 1.8], [10.2, 12.9], [14.7, 15.4], [18.9, 20.7], [22.3, 22.7], [26.3, 28.26]].map(([a, z]) => ['E', a, z, y, y + 0.045, 0, 0.025, 0x55565c]), ['S', 0, 2.4, y, y + 0.045, 0, 0.025, 0x55565c], ['S', 11.6, 14.37, y, y + 0.045, 0, 0.025, 0x55565c]]; }),
    // the frames of the porches, and the slits with their plaques between them
    ...[[15.2, 15.6], [18.6, 19]].map(([a, z]) => ['E', a, z, 0, 7.4, 0, 0.14, MARBLE]), ['E', 15.2, 19, 7, 7.45, 0, 0.16, MARBLE], ...[[22.55, 22.9], [26, 26.35]].map(([a, z]) => ['E', a, z, 0, 8.6, 0, 0.14, MARBLE]), ['E', 22.55, 26.35, 8.4, 8.8, 0, 0.16, MARBLE], ['E', 22.9, 26, 5.2, 5.5, 0, 0.12, MARBLE],
    ...[13.8, 21.5].flatMap((u) => [['E', u - 0.85, u - 0.6, 3.1, 9, 0, 0.12, MARBLE], ['E', u + 0.6, u + 0.85, 3.1, 9, 0, 0.12, MARBLE], ['E', u - 0.6, u + 0.6, 5.9, 7.1, 0, 0.08, MARBLE], ['E', u - 0.3, u + 0.3, 6.1, 6.9, 0.08, 0.14, 0xe0dacd]]),
    ...each(4, (k) => [['E', 15.6, 18.6, k ? 0.16 * k : -0.6, 0.16 * (k + 1), -1.4, 0.7 - 0.3 * k, 0xcac5ba], ['E', 22.9, 26, k ? 0.16 * k : -0.6, 0.16 * (k + 1), -1.4, 0.7 - 0.3 * k, 0xcac5ba]]),
    // pilasters and marble round the great windows
    ...[['E', 6], ['S', 7]].flatMap(([f, c]) => [...[-4.1, -1.62, 1.18, 3.66].map((d) => [f, c + d, c + d + 0.44, NOBLE, 8.4, 0, 0.3, MARBLE]), [f, c - 4.1, c + 4.1, 8.4, 8.85, 0, 0.32, MARBLE], ...[-4, -1.6, 1.15, 3.55].map((d) => [f, c + d, c + d + 0.45, -0.6, B1 - 0.05, 0, 0.45, 0xc4bdb1]), [f, c - 0.35, c + 0.35, 8.7, 9.5, 0.3, 0.6, MARBLE]]),
    ...Object.entries(ROUND).flatMap(([f, l]) => [[f, -0.1, 0.26, NOBLE, 8.5, 0, 0.24, MARBLE], [f, l - 0.26, l + 0.1, NOBLE, 8.5, 0, 0.24, MARBLE], [f, -0.2, 0.25, -0.6, B1, 0, 0.4, 0xc4bdb1]]),
    // the foot of each bay
    ...BAYS.flatMap(([f, u]) => [[f, u - 1.5, u + 1.5, 9.45, 9.85, 0, 0.8, YELLOW], [f, u - 1, u + 1, 9.05, 9.45, 0, 0.5, GREY]]),
    // the loggia under the roof
    ...[7.4, 11, 14.6, 18.2].map((u) => ['E', u, u + 0.55, C2 + 0.35, ROOF - 0.5, 0, 0.12, CREAM]),
    // the slabs of the french balconies
    ...each(3, (k) => { const y = TOP + 0.1 + k * FH; return [...EAST.filter((u) => ![6, 13.8, 21.5].includes(u)).map((u) => ['E', u - 0.8, u + 0.8, y - 0.1, y + 0.02, 0, 0.42, CREAM]), ...[3.5, 10.6].map((u) => ['S', u - 0.8, u + 0.8, y - 0.1, y + 0.02, 0, 0.42, CREAM])]; }),
    // the frame of beams on the roof
    ...each(12, (k) => [['E', 0.3 + k * 2.5, 0.52 + k * 2.5, ROOF, ROOF + 1.9, -0.6, -0.38, 0xe9e4d6]]), ...each(6, (k) => [['S', 0.4 + k * 2.6, 0.62 + k * 2.6, ROOF, ROOF + 1.9, -0.6, -0.38, 0xe9e4d6]]), ['E', -0.4, 28.1, ROOF + 1.9, ROOF + 2.08, -0.65, -0.33, 0xe9e4d6], ['S', 0.2, 14.8, ROOF + 1.9, ROOF + 2.08, -0.65, -0.33, 0xe9e4d6], ...Object.entries(ROUND).map(([f, l]) => [f, 0, l, ROOF + 1.9, ROOF + 2.08, -0.65, -0.33, 0xe9e4d6]),
  ],
  floors: [['E', [[15.6, 0], [18.6, 0], [18.6, -1.4], [15.6, -1.4]], 7, false, 0xb9b3a7], ['E', [[22.9, 0], [26, 0], [26, -1.4], [22.9, -1.4]], 5.2, false, 0xb9b3a7]],
  street: [['clear', 'E', 17.3, 3.4, 1.5, 'tree'], ['clear', 'E', 26.8, 3.3, 1.5, 'tree'], ['clear', 'S', 18, 3.2, 1.5, 'tree'], ['mulberry', 'E', 12, 2.9, 0.9], ['mulberry', 'E', 21, 2.9, 0.8], ['cabinet', 'S', 10.7, 1.1], ['cabinet', 'S', 12, 1.1]],
  rails: [
    ['E', 21.6, 28.2, 0, 1, 3.5, 'bars', 0x2c3a32],
    ...each(3, (k) => { const y = TOP + 0.12 + k * FH; return [...EAST.filter((u) => ![6, 13.8, 21.5].includes(u)).map((u) => ['E', u - 0.75, u + 0.75, y, 0.9, 0.4, 'ornate', IRON]), ...[3.5, 10.6].map((u) => ['S', u - 0.75, u + 0.75, y, 0.9, 0.4, 'ornate', IRON]), ...BAYS.map((_, b) => [`m${b}`, 0.25, 1.75, y, 0.9, 0.14, 'ornate', IRON]), ...Object.entries(ROUND).map(([f, l]) => [f, l / 2 - 0.7, l / 2 + 0.7, y, 0.9, 0.2, 'ornate', IRON])]; }),
  ],
  sweeps: [
    ...[[B1 - 0.12, 0.5, 0.28, MARBLE], [9.3, 0.4, 0.5, 0xaaaaae], [C1 - 0.3, 1.2, 0.5, CREAM], [C2 - 0.2, 0.6, 0.4, CREAM], [ROOF - 0.45, 0.8, 0.5, CREAM]].map(([y, out, h, col]) => ({ path: [['S', 0], ['S'], ['K4'], ['K3'], ['K2'], ['K1'], ['E']], col, profile: [[0, y - 0.25], [out * 0.55, y], [out, y + h * 0.4], [out, y + h], [0, y + h + 0.05]] })),
  ],
  boards: [
    ...[['E', 6], ['S', 7]].flatMap(([f, c]) => [[f, c - 4.1, c + 4.1, NOBLE, 8.45, 0.06, 'noble'], [f, c - 4.2, c + 4.2, B1 + 0.12, NOBLE + 0.05, 0.52, 'balusters'], [f, c - 4, c + 4, 0, B1 - 0.1, 0.05, 'cellar']]),
    ...Object.entries(ROUND).flatMap(([f, l]) => [[f, 0.2, l - 0.2, NOBLE, 8.4, 0.05, 'single'], [f, -0.2, l + 0.2, B1 + 0.12, NOBLE + 0.05, 0.5, 'few'], [f, 0.02, l - 0.02, 0, B1 - 0.1, 0.04, 'hatch']]),
    ['E', 10.2, 13, 0, B1 - 0.1, 0.04, 'stoneA'], ['E', 18.95, 20.8, 0, B1 - 0.1, 0.04, 'stoneB'], ['E', 26.35, 28.24, 0, B1 - 0.1, 0.04, 'stoneA'], ['S', 11.6, 14.35, 0, B1 - 0.1, 0.04, 'stoneB'], ['p', 0.6, 2.4, 0.64, 5.6, 0.05, 'portal', 0.06], ['q', 0.6, 2.5, 0.64, 4.4, 0.05, 'portal', 0.06],
    ...[13.8, 21.5].flatMap((u) => [['E', u - 0.42, u + 0.42, 3.4, 5.7, 0.05, 'slit'], ['E', u - 0.42, u + 0.42, 7.3, 8.9, 0.05, 'slit']]),
    ...each(3, (k) => { const y = TOP + 0.1 + k * FH, z = y + 2.7; return [...EAST.map((u, q) => { const b = [6, 13.8, 21.5].indexOf(u); return b < 0 ? ['E', u - 0.7, u + 0.7, y, z, 0.05, (q + k) % 3 ? 'shut' : 'ajar'] : [`m${b}`, 0.3, 1.7, y, z, 0.05, 'shut']; }), ['m3', 0.3, 1.7, y, z, 0.05, 'ajar'], ...[3.5, 10.6].map((u) => ['S', u - 0.7, u + 0.7, y, z, 0.05, 'shut']),
      ...BAYS.flatMap((_, b) => [[`l${b}`, 0.25, 0.82, y + 0.5, z, 0.04, 'slit2'], [`r${b}`, 0.25, 0.82, y + 0.5, z, 0.04, 'slit2']]), ...Object.entries(ROUND).map(([f, l], q) => [f, l / 2 - 0.65, l / 2 + 0.65, y, z, 0.05, (q + k) % 4 ? 'shut' : 'ajar'])]; }),
    ...[...EAST.map((u) => ['E', u]), ...SOUTH.map((u) => ['S', u]), ...Object.entries(ROUND).map(([f, l]) => [f, l / 2])].map(([f, u]) => [f, u - 0.65, u + 0.65, C1 + 0.75, C1 + 2.95, 0.05, 'shut']),
    ...[2.3, 24.2].map((u) => ['E', u - 0.65, u + 0.65, C2 + 0.7, C2 + 2.8, 0.05, 'shut']), ...[5.8, 20.6].map((u) => ['E', u - 0.95, u + 0.95, C2 + 0.35, C2 + 3, 0.05, 'arched']), ...[7.95, 11.55, 15.15].map((u) => ['E', u, u + 3.05, C2 + 0.35, C2 + 2.9, 0.04, 'loggia']),
    ...SOUTH.map((u) => ['S', u - 0.65, u + 0.65, C2 + 0.7, C2 + 2.8, 0.05, 'shut']), ...Object.entries(ROUND).map(([f, l]) => [f, l / 2 - 0.6, l / 2 + 0.6, C2 + 0.7, C2 + 2.8, 0.05, 'shut']), ['K1', 0.95, 1.55, 6.7, 7.1, 0.26, 'street'],
  ],
  pictures: {
    noble: [420, 214, noble], balusters: [470, 56, balusters(40)], few: [130, 60, balusters(10)], cellar: [480, 180, base(5, [[0.09, 0.2], [0.33, 0.66], [0.8, 0.91]])], hatch: [120, 180, base(11, [[0.24, 0.76]])], single: [100, 220, single], stoneA: [168, 180, base(23)], stoneB: [168, 180, base(41)], portal: [110, 260, portal],
    slit: [36, 96, (g, w, h) => (ground(g, w, h, '#4a2f22'), pane(g, 3, 3, w - 6, h - 6, 1))], shut: [64, 124, shutters('#edd9ad')], ajar: [64, 124, shutters('#edd9ad', true)], slit2: [28, 100, shutters('#edd9ad')], arched: [90, 124, arched],
    loggia: [130, 110, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#6b5a3c'), f.addColorStop(0.4, '#9a8356'), f.addColorStop(1, '#b89d6a'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#54371f'), g.fillRect(w * 0.36, h * 0.24, w * 0.28, h * 0.76), (g.fillStyle = '#e9d6a8'); for (let x = 0; x < w; x += 7) g.fillRect(x, h * 0.72, 3, h * 0.28); g.fillRect(0, h * 0.69, w, 4); }],
    street: [66, 44, (g, w, h) => { ground(g, w, h, '#22489c'), says(g, 'ΑΒΕΡΩΦ', w / 2, h * 0.36, w * 0.9, 'plain', 15, '#fff'), says(g, 'AVEROF', w / 2, h * 0.72, w * 0.8, 'plain', 10, '#dfe6f4'); }],
  },
};

/* The white house of the clinic */
const WHITE = 0xd9d5cd, TRIM = 0xe4e1da, BLACK = 0x1c1d20, AXES = [2.3, 6.15, 10.8, 15.8, 19.8], NORTH = [1.5, 4.7, 8.6, 11.9], GF = 5.5, UP = 4.15, FLAT = GF + 3 * UP;
const wall = (g, w, h) => { ground(g, w, h, '#d9d5cd'); };
/** An arch of a shop: the light above its sign, the panes below it. lower: how it is glazed there. */
const arch = (lower) => (g, w, h) => {
  wall(g, w, h); const r = w * 0.5 - 3, c = w / 2, spring = h * 0.375;
  (g.fillStyle = '#b3afa8'), g.beginPath(), g.arc(c, spring, r, Math.PI, 0), g.lineTo(c + r, h), g.lineTo(c - r, h), g.fill();
  const in_ = r - 13, f = g.createLinearGradient(0, spring - r, 0, spring); f.addColorStop(0, '#39597b'), f.addColorStop(1, '#7e96a8');
  (g.fillStyle = '#6e7174'), g.beginPath(), g.arc(c, spring, in_ + 5, Math.PI, 0), g.fill(), (g.fillStyle = f), g.beginPath(), g.arc(c, spring - 3, in_, Math.PI, 0), g.fill(), (g.fillStyle = '#fbf6df'); for (const [x, y] of [[-0.5, 0.3], [-0.15, 0.6], [0.3, 0.45], [0.55, 0.25], [0.05, 0.25]]) g.beginPath(), g.ellipse(c + x * in_, spring - y * in_, 6, 2.4, 0, 0, 7), g.fill();
  (g.fillStyle = '#6e7174'), g.fillRect(c - in_ * 0.4, spring - in_, 4, in_), g.fillRect(c + in_ * 0.4, spring - in_, 4, in_);
  const y = h * 0.55, a = c - r + 10, b = 2 * r - 20; (g.fillStyle = '#c9ced0'), g.fillRect(a, y, b, h - y); const p = g.createLinearGradient(0, y, w, h); p.addColorStop(0, '#53626a'), p.addColorStop(0.5, '#2f3b42'), p.addColorStop(1, '#71838b');
  for (let k = 0; k < lower; k++) { const x = a + (k * b) / lower; (g.fillStyle = p), g.fillRect(x + 3, y + 5, b / lower - 6, h - y - 10), (g.fillStyle = 'rgba(226,236,238,.45)'); for (let q = h * 0.8; q < h - 12; q += 6) g.fillRect(x + 4, q, b / lower - 8, 3); }
};
const cross = (g, x, y, r) => { (g.fillStyle = '#d5262c'), g.fillRect(x - r, y - r * 0.32, 2 * r, r * 0.64), g.fillRect(x - r * 0.32, y - r, r * 0.64, 2 * r), (g.strokeStyle = '#7f8388'), (g.lineWidth = r * 0.16), g.beginPath(), g.ellipse(x, y, r * 1.45, r * 0.75, -0.6, 0.2, 4.4), g.stroke(); };
const entrance = (g, w, h) => {
  wall(g, w, h); const c = w / 2;
  (g.fillStyle = '#c5c0b6'), g.beginPath(), g.moveTo(w * 0.02, h), g.lineTo(w * 0.02, h * 0.12), g.quadraticCurveTo(c, -h * 0.05, w * 0.98, h * 0.12), g.lineTo(w * 0.98, h), g.fill(), (g.fillStyle = '#d6d1c7'), g.beginPath(), g.moveTo(w * 0.06, h), g.lineTo(w * 0.06, h * 0.14), g.quadraticCurveTo(c, -h * 0.015, w * 0.94, h * 0.14), g.lineTo(w * 0.94, h), g.fill();
  (g.fillStyle = '#4a2b20'); g.fillRect(w * 0.3, h * 0.06, w * 0.4, h * 0.94), g.fillRect(w * 0.09, h * 0.1, w * 0.15, h * 0.4), g.fillRect(w * 0.76, h * 0.1, w * 0.15, h * 0.4);
  (g.fillStyle = '#30353a'); for (let x = 0; x < 4; x++) for (let y = 0; y < 3; y++) g.fillRect(w * (0.32 + 0.092 * x), h * (0.09 + 0.085 * y), w * 0.08, h * 0.073); (g.fillStyle = '#4d3d32'); for (const x of [0.115, 0.785]) for (let y = 0; y < 5; y++) g.fillRect(w * x, h * (0.115 + 0.075 * y), w * 0.1, h * 0.06);
  (g.fillStyle = '#50331f'); for (const x of [0.32, 0.51]) g.fillRect(w * x, h * 0.37, w * 0.17, h * 0.6); (g.fillStyle = '#20262a'); for (const x of [0.345, 0.535]) g.fillRect(w * x, h * 0.42, w * 0.12, h * 0.3); (g.fillStyle = '#eceae4'), g.fillRect(w * 0.355, h * 0.44, w * 0.08, h * 0.22);
  for (const x of [0.09, 0.76]) { (g.fillStyle = '#c9c4ba'), g.fillRect(w * x - 4, h * 0.52, w * 0.15 + 8, h * 0.03), (g.fillStyle = '#eceded'), g.fillRect(w * x, h * 0.57, w * 0.15, h * 0.27), (g.fillStyle = '#6f8fa6'), g.save(), g.translate(w * (x + 0.075), h * 0.65), g.rotate(0.78), g.fillRect(-13, -13, 26, 26), (g.fillStyle = '#d9b070'), g.fillRect(-13, -13, 13, 13), g.restore(); }
};
const louvres = (bow, thirds) => (g, w, h) => {
  wall(g, w, h);
  for (const [a, z] of thirds ? [[0.02, 0.2], [0.27, 0.73], [0.8, 0.98]] : [[0.1, 0.9]]) {
    const x = w * a, b = w * (z - a), top = (q) => (bow ? h * 0.13 * (2 * q - 1) ** 2 : 0);
    (g.fillStyle = '#8d8a84'), g.beginPath(), g.moveTo(x, h), g.lineTo(x, h * 0.03 + top(a)), g.quadraticCurveTo(x + b / 2, h * 0.03 + 2 * top((a + z) / 2) - (top(a) + top(z)) / 2, x + b, h * 0.03 + top(z)), g.lineTo(x + b, h), g.fill();
    const y = h * (bow ? 0.17 : 0.08), n = z - a > 0.4 && thirds ? 4 : 2; for (let k = 0; k < n; k++) { const X = x + 4 + (k * (b - 6)) / n; (g.fillStyle = '#e8e6e0'), g.fillRect(X, y, (b - 6) / n - 2, h - y), (g.fillStyle = '#5c6467'), g.fillRect(X + 3, y + 4, (b - 6) / n - 8, h * 0.45), (g.fillStyle = '#b9b6af'); for (let q = h * 0.62; q < h - 4; q += 5) g.fillRect(X + 3, q, (b - 6) / n - 8, 2); }
  }
};
const dark = (g, w, h) => { wall(g, w, h), (g.fillStyle = '#6d6a63'), g.fillRect(w * 0.12, h * 0.04, w * 0.76, h * 0.96); for (const x of [0.17, 0.52]) { (g.fillStyle = '#8b8678'), g.fillRect(w * x, h * 0.07, w * 0.31, h * 0.93), (g.fillStyle = '#5d594f'); for (let y = h * 0.1; y < h; y += 5) g.fillRect(w * (x + 0.04), y, w * 0.23, 2); } };
/** The ground floor towards Αβέρωφ, shut and painted over since the shops left. from: where this half begins, in metres. */
const side = (from) => (g, w, h) => {
  const m = w / 7.6, X = (u) => (u - from) * m, Y = (y) => h - y * m; wall(g, w, h);
  const box = (u, z, a, b, col) => ((g.fillStyle = col), g.fillRect(X(u), Y(b), (z - u) * m, (b - a) * m));
  const bow = (u, z, y, rim, col) => { for (const [d, c] of [[0, rim], [0.13, col]]) (g.fillStyle = c), g.beginPath(), g.arc(X((u + z) / 2), Y(y), ((z - u) / 2 - d) * m, Math.PI, 0), g.fill(); };
  for (const [u, z, y, col] of [[0.5, 3.8, 3.1, '#c3cbc4'], [4.3, 6.05, 3.5, '#bfc4a4'], [6.65, 7.75, 3.7, '#b3b78f'], [8.4, 10.05, 3.5, '#d0752a'], [10.4, 13.7, 3.1, '#a9aca6']]) bow(u, z, y, '#c4c0b8', col);
  box(0.6, 3.75, 0.35, 2.8, '#a9aaa7'), box(4.35, 6, 0.35, 2.8, '#9fa39c'), box(4.2, 6.15, 2.8, 3.4, '#77756f'), box(8.4, 10.1, 0.35, 2.8, '#b5b5ae'), box(8.3, 10.2, 2.8, 3.4, '#8f8c85');
  (g.fillStyle = 'rgba(60,62,60,.3)'); for (const [u, z] of [[0.6, 3.75], [4.35, 6], [8.4, 10.1]]) for (let y = 0.4; y < 2.8; y += 0.13) g.fillRect(X(u), Y(y), (z - u) * m, 1.5);
  box(6.5, 7.95, 0.2, 2.85, '#26282a'), box(6.62, 7.2, 0.25, 2.7, '#4c4f50'), box(7.28, 7.85, 0.25, 2.7, '#3a3d3e');
  box(10.5, 13.6, 1.45, 2.95, '#2f2a26'), box(11.7, 12.3, 1.5, 2.9, '#7b4826'), box(10.5, 13.6, 1.35, 1.5, '#a5a199'), box(10.6, 11.9, 0, 1.3, '#1d2b26'), box(12.3, 13.6, 0, 1.3, '#1d2b26'), box(11.22, 11.28, 0, 1.3, '#4a5a52'), box(12.92, 12.98, 0, 1.3, '#4a5a52');
  const r = dice(31), blobs = (u, z, y, tall, col, edge) => {
    const n = Math.round((z - u) / 0.45), step = (z - u) / n, t = tall / 2 - 0.12;
    for (let k = 0; k < n; k++) { const at = Array.from({ length: 5 }, (_, q) => [X(u + (k + 0.15 + 0.7 * r()) * step), Y(y + t * (1 - q / 2) + 0.1 * (r() - 0.5))]); for (const [wide, c] of [[0.27, edge], [0.18, col]]) (g.strokeStyle = c), (g.lineWidth = wide * m), g.beginPath(), at.forEach((v) => g.lineTo(...v)), g.stroke(); }
  };
  g.lineJoin = g.lineCap = 'round';
  blobs(0.7, 3.4, 2.05, 0.75, '#6d6f70', '#2b2c2e'), blobs(0.8, 3.3, 1.05, 1, '#c3cbe0', '#4a5fa0'), blobs(8.55, 9.95, 2.1, 0.7, '#a9d3c4', '#22302c'), blobs(8.55, 9.95, 1.25, 0.7, '#cfe3d8', '#22302c');
  (g.lineWidth = 2), (g.lineCap = 'round'); for (const [u, y, col] of [[4.5, 2.1, '#3d5148'], [4.6, 1.4, '#3d5148'], [4.5, 0.8, '#4a4d4c'], [3.9, 1.4, '#3a3a3c'], [8.5, 0.6, '#3f8a63'], [8.6, 0.2, '#222'], [6.2, 1.2, '#ddd'], [0.1, 1.3, '#b5533f']]) { (g.strokeStyle = col), g.beginPath(), g.moveTo(X(u), Y(y)); for (let k = 1; k < 9; k++) g.lineTo(X(u + (k * (u < 1 || u === 3.9 ? 0.35 : 1.3)) / 9), Y(y + 0.4 * (r() - 0.5))); g.stroke(); }
  (g.fillStyle = 'rgba(60,54,46,.16)'); for (let k = 0; k < 14; k++) g.fillRect(w * r(), 0, 3 + 7 * r(), h * (0.2 + 0.6 * r()));
};
const BALCONIES = [...AXES.map((u, k) => ['E', u, k === 2 ? 2.55 : 1.1]), ['N', 6.65, 3.4]];
const clinic = {
  name: 'patision-averof clinic', at: AT, seed: 18912, levels: 4, gf: GF, fh: UP, back: 0, first: 9, paint: WHITE, worn: 0.25,
  ring: [[-37.2, 20, 2], [-35.7, 13.8, 0], [-32.7, -2.4, 1], [-17.7, 0.4, 1], [-21.9, 22.6, 0]],
  frames: { E: { wall: 3 }, N: { wall: 2 }, ...Object.fromEntries(BALCONIES.flatMap(([f, u, half], k) => { const w = f === 'E' ? 3 : 2; return [[`a${k}`, { wall: w, from: [u - half, 0], to: [u - half, 0.88] }], [`z${k}`, { wall: w, from: [u + half, 0.88], to: [u + half, 0] }]]; })) },
  storeys: { 3: [[22.59, 'blind']], 2: [[15.26, 'blind']] },
  panes: [],
  plain: [['E', 0, null, -0.8, GF, 0, WHITE], ['N', 0, null, -0.8, GF, 0, WHITE]],
  boxes: [
    ['E', 0, 8.4, -0.6, 0.3, 0, 0.12, 0xbfbab0], ['E', 13.2, 22.7, -0.6, 0.3, 0, 0.12, TRIM], ['N', -0.1, 6.2, -0.6, 0.3, 0, 0.1, 0xb9b3a9], ['N', 0.35, 3.95, 2.75, 3.25, 0.04, 0.4, 0xd6d3cc], ['N', 0.35, 3.95, 2.9, 2.98, 0.4, 0.43, 0xc8502f], ['N', 10.3, 13.8, 2.95, 3.4, 0.04, 0.4, 0xd6d3cc], ['N', 10.3, 13.8, 3.08, 3.16, 0.4, 0.43, 0xc8502f], ['N', 6.2, 6.55, 0, 3.1, 0, 0.14, 0x45433f], ['N', 7.9, 8.25, 0, 3.1, 0, 0.14, 0x45433f], ['N', 6.2, 8.25, 2.8, 3.1, 0, 0.15, 0x45433f], ...each(3, (k) => [['N', 6.45, 8, -0.4 + 0.18 * k, -0.2 + 0.18 * k, 0, 0.75 - 0.22 * k, 0x8a867e]]), ['E', 0, 8.6, 4.75, 5.05, 0, 0.35, 0xc9c5bc],
    ...BALCONIES.flatMap(([f, u, half]) => each(3, (k) => { const y = GF + k * UP; return [[f, u - half - 0.05, u + half + 0.05, y - 0.2, y + 0.02, 0, 0.93, TRIM], [f, u - half + 0.1, u + half - 0.1, y - 0.38, y - 0.2, 0, 0.7, WHITE]]; })),
    ['E', 0, 22.59, FLAT + 0.1, FLAT + 0.85, -0.35, -0.02, WHITE], ['N', 0, 15.26, FLAT + 0.1, FLAT + 0.85, -0.35, -0.02, WHITE],
    // the shelter of the bus stop
    ['E', 3.5, 8.2, 2.5, 2.62, 1.9, 3.4, 0x5c6462], ...[3.7, 5.8, 7.9].map((u) => ['E', u, u + 0.1, -0.2, 2.5, 2.05, 2.15, 0x23302c]),
    // the gable over the middle, in steps
    ['E', 8, 13.6, FLAT + 0.1, FLAT + 1.15, -0.3, 0.1, WHITE], ['E', 8.6, 13, FLAT + 1.15, FLAT + 1.6, -0.3, 0.1, WHITE], ['E', 9.6, 12, FLAT + 1.6, FLAT + 1.85, -0.3, 0.1, WHITE],
    ['E', 13.35, 13.5, 0, FLAT - 0.7, 0, 0.12, 0xc4c1ba], ...[1, 2].map((k) => ['N', 12.6, 13.5, GF + k * UP + 0.4, GF + k * UP + 0.95, 0, 0.35, 0xe2e1dc]),
  ],
  street: [['clear', 'N', 0, 1.9, 1.5, 'tree'], ['clear', 'N', 7.5, 1.9, 1.5, 'tree'], ['clear', 'N', 15, 1.9, 1.5, 'tree'], ['clear', 'E', 8.7, 3.8, 1.5, 'tree'], ['clear', 'E', 24.5, 0, 1.5, 'tree'], ['clear', 'E', 30, 18.8, 2.5, 'tree'], ['mulberry', 'N', 7.5, 2.1, 0.95], ['mulberry', 'N', 13.9, 2.1, 0.9], ['bench', 'E', 5.8, 2.7]],
  rails: BALCONIES.flatMap(([f, u, half], b) => each(3, (k) => { const y = GF + 0.02 + k * UP; return [[f, u - half, u + half, y, 0.95, 0.88, 'ornate', BLACK], [`a${b}`, 0, 0.88, y, 0.95, 0, 'ornate', BLACK], [`z${b}`, 0, 0.88, y, 0.95, 0, 'ornate', BLACK]]; })),
  sweeps: [{ path: [['E', 0], ['E'], ['N', null]], col: TRIM, profile: [[0, FLAT - 0.75], [0.35, FLAT - 0.6], [0.95, FLAT - 0.2], [1, FLAT + 0.1], [0, FLAT + 0.14]] }],
  boards: [
    ...[2.3, 6.15].map((u) => ['E', u - 1.5, u + 1.5, 0.3, 4.6, 0.04, 'arch2']), ['E', 14.05, 17.05, 0.3, 4.75, 0.04, 'arch4', 0.05], ['E', 17.95, 20.95, 0.3, 4.75, 0.04, 'arch2', 0.05], ['N', 0, 7.6, 0, 5, 0.04, 'sideA'], ['N', 7.6, 15.2, 0, 5, 0.04, 'sideB'],
    ['E', 14, 17.1, 2.55, 3.18, 0.14, 'services', 0.25], ['E', 17.9, 21, 2.55, 3.18, 0.14, 'centre', 0.25], ['E', 0.75, 7.7, 2.55, 3.05, 0.14, 'grey'],
    ['E', 8.6, 13, 0, 4.85, 0.05, 'entrance'], ['E', 21.55, 22.3, 7.2, 14.4, 0.2, 'tall', 0.2],
    ...each(3, (k) => { const y = GF + 0.02 + k * UP, z = y + 2.8, top = k === 2 ? 'bow' : ''; return [...[2.3, 6.15, 15.8, 19.8].map((u, q) => ['E', u - 0.72, u + 0.72, y, z, 0.05, top || ((q + k) % 3 ? 'french' : 'dark')]), ['E', 8.9, 12.7, y, z + 0.1, 0.05, k === 1 ? 'triple' : 'triplebow'], ...NORTH.map((u, q) => ['N', u - 0.62, u + 0.62, q % 3 ? y : y + 0.7, z, 0.05, top || 'dark'])]; }),
  ],
  pictures: {
    arch4: [250, 370, arch(4)], arch2: [250, 370, arch(2)], entrance: [330, 364, entrance], french: [76, 146, louvres(false)], bow: [76, 146, louvres(true)], triple: [200, 150, louvres(false, true)], triplebow: [200, 150, louvres(true, true)], dark: [70, 140, dark],
    sideA: [456, 300, side(0)], sideB: [456, 300, side(7.6)], grey: [350, 26, (g, w, h) => { ground(g, w, h, '#a9adae'), (g.fillStyle = '#8d9192'), g.fillRect(0, h - 3, w, 3); }],
    services: [320, 66, (g, w, h) => { ground(g, w, h, '#e9e8e4'), cross(g, 34, h * 0.5, 17), says(g, 'ΙΑΤΡΙΚΕΣ ΥΠΗΡΕΣΙΕΣ', w * 0.58, h * 0.52, w * 0.74, 'plain', 27, '#2a2c30'); }], centre: [320, 66, (g, w, h) => { ground(g, w, h, '#e9e8e4'), says(g, 'ΔΙΑΓΝΩΣΤΙΚΟ ΚΕΝΤΡΟ', w / 2, h * 0.52, w * 0.92, 'plain', 28, '#1c7a4a'); }],
    // letters of metal on the wall itself, read from below
    tall: [52, 500, (g, w, h) => { wall(g, w, h), cross(g, w / 2, 26, 15), g.translate(w / 2, h * 0.54), g.rotate(-Math.PI / 2), says(g, 'ΙΑΤΡΙΚΕΣ ΥΠΗΡΕΣΙΕΣ', 0, 0, h * 0.84, 'plain', 36, '#2a2c30'); }],
  },
  glows: [['E', 15.5, 1.3, 3, 2, 2.1, 2.2], ['E', 19.4, 1.3, 3, 2, 2.1, 2.2], ['N', 1.6, 1.3, 3, 2, 2.1, 2.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_21': { 18889: yellow, 18912: clinic } };
