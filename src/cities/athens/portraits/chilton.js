// Βασιλίσσης Σοφίας across from the Hilton: the red block of flats between the wars and its two neighbours, the only houses at the crossing that the game has not modelled as sights.
// Measured on panoramas of 2021 and 2022 (Mapillary 153023684047972, 1399069933916900, 637716917493530, 1498764603915870, 477823087164762, 359607399716269, 1412657692532402)
// that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are.
import { ground } from './draw.js';

const AT = [1295, -190];

/* ---------- the red one with its round bays ---------- */
const BRICK = 0xb57c6d, CREAM = 0xe3d3bb, SAND = 0xe0bd86, OX = 0x94544c, LOW = 9.4, FH = 4.5, TOP = LOW + 3 * FH;
/** Courses of plaster, a window with grey shutters in each bay, and below them the small ones of the basement. As boxes, for a picture of this size would shine at night. */
const shutters = (f, a, z, lo, hi) => [[f, a - 0.12, z + 0.12, lo - 0.12, hi + 0.14, 0, 0.05, 0xcaa877], [f, a, (a + z) / 2 - 0.02, lo, hi, 0, 0.11, 0x7f8690], [f, (a + z) / 2 + 0.02, z, lo, hi, 0, 0.11, 0x7f8690]];
const rustic = (f, long, at) => [[f, 0, long, -0.8, 1.3, 0, 0.06, 0xb48373], ...Array.from({ length: 12 }, (_, k) => [f, 0, long, 1.95 + k * 0.62, 1.98 + k * 0.62, 0, 0.03, 0xa88a5a]), ...at.flatMap((u) => [...shutters(f, u - 1.1, u + 1.1, 5.9, 8.1), ...shutters(f, u - 0.5, u + 0.5, 2, 4)])];
/** Three narrow panes between thick jambs. */
function triple(g, w, h) {
  ground(g, w, h, '#e3d3bb');
  for (const [a, z] of [[0.05, 0.2], [0.32, 0.68], [0.8, 0.95]]) {
    (g.fillStyle = '#5b6673'), g.fillRect(w * a, h * 0.02, w * (z - a), h * 0.96), (g.fillStyle = '#cfd3d2'); const n = z - a > 0.3 ? 3 : 1;
    for (let k = 0; k <= n; k++) g.fillRect(w * (a + ((z - a) * k) / n) - 1, h * 0.02, 2, h * 0.96); for (const y of [0.3, 0.62]) g.fillRect(w * a, h * y, w * (z - a), 2);
  }
  (g.fillStyle = '#b9b7ab'), g.fillRect(w * 0.32, h * 0.02, w * 0.36, h * 0.3), (g.fillStyle = '#8f8d83'); for (let y = 0.05; y < 0.32; y += 0.05) g.fillRect(w * 0.32, h * y, w * 0.36, 1);
}
const panes = (n) => (g, w, h) => { ground(g, w, h, '#4e5a68'); (g.fillStyle = '#33403f'), g.fillRect(0, 0, w, h * 0.2), (g.fillStyle = '#c4c9c6'); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 1.5, 0, 3, h); for (const y of [0.2, 0.46, 0.72, 0.99]) g.fillRect(0, h * y, w, 2); };
/** The top floor stands back behind its pillars. */
function loggia(g, w, h) {
  ground(g, w, h, '#e3d3bb');
  for (const x of [0.01, 0.35, 0.69]) { (g.fillStyle = '#4c3a35'), g.beginPath(), g.moveTo(w * x, h), g.lineTo(w * x, h * 0.32), g.quadraticCurveTo(w * (x + 0.15), h * 0.06, w * (x + 0.3), h * 0.32), g.lineTo(w * (x + 0.3), h), g.fill(), (g.fillStyle = '#2f3034'), g.fillRect(w * (x + 0.1), h * 0.45, w * 0.1, h * 0.55), (g.fillStyle = '#8d9188'), g.fillRect(w * x, h * 0.3, w * 0.3, 3); }
}
const balcony = (f, a, z, y, out = 1.15) => [[f, a, z, y - 0.22, y, 0, out, CREAM], [f, a, z, y, y + 0.95, out - 0.14, out, CREAM], [f, a, a + 0.14, y, y + 0.95, 0, out - 0.14, CREAM], [f, z - 0.14, z, y, y + 0.95, 0, out - 0.14, CREAM], [f, a - 0.06, z + 0.06, y + 0.95, y + 1.05, out - 0.2, out + 0.05, CREAM], ...[a + 0.35, z - 0.6].flatMap((u) => [[f, u, u + 0.26, y - 0.6, y - 0.22, 0, out * 0.8, CREAM], [f, u, u + 0.26, y - 1, y - 0.6, 0, out * 0.4, CREAM]])];
/** A window of three with its lintel and sill. */
const three = (f, u, y) => [[f, u - 1.6, u + 1.6, y + 2.75, y + 3.3, 0, 0.1, CREAM], [f, u - 1.4, u + 1.4, y + 0.55, y + 0.72, 0, 0.16, CREAM]], glass = (f, u, y) => [f, u - 1.3, u + 1.3, y + 0.72, y + 2.75, 0.05, 'triple', 0.1];
const BAYS = [7.25, 15.5], S = [2.1, 11.4, 20.6], W = [2.2, 8.5, 15], up = [LOW + 0.55, LOW + 0.55 + FH, LOW + 0.4 + 2 * FH];
const bays = Object.fromEntries(BAYS.flatMap((u, k) => [[`b${k}l`, { wall: 2, from: [u - 1.7, 0], to: [u - 1.05, 1.05] }], [`b${k}c`, { wall: 2, from: [u - 1.05, 1.05], to: [u + 1.05, 1.05] }], [`b${k}r`, { wall: 2, from: [u + 1.05, 1.05], to: [u + 1.7, 0] }]]));
const wall = [['W', 0], ['W'], ['S']];
const polykatoikia = {
  name: 'chilton red', at: AT, seed: 26456, levels: 4, gf: LOW, fh: FH, back: 0, first: 9, style: 1, paint: BRICK, // an old house, since the shader faces some of the others with stone
  ring: [[-15.3, -0.3, 2], [8.4, -7.5, 0], [13.6, 9.4, 1], [-10.1, 16.6, 1]],
  frames: { S: { wall: 2 }, W: { wall: 3 }, ...bays },
  storeys: { 2: [[24.77, 'blind']], 3: [[17.68, 'blind']] },
  plain: [['S', 0, null, -0.8, LOW, 0, SAND], ['W', 0, null, -0.8, LOW, 0, SAND]], panes: [],
  boxes: [
    ...['S', 'W'].flatMap((f) => [[f, 0, f === 'S' ? 24.77 : 17.68, LOW - 0.12, LOW + 0.15, 0, 0.14, CREAM], [f, 0, f === 'S' ? 24.77 : 17.68, TOP - 1, TOP - 0.05, 0, 0.09, CREAM]]),
    ...[...S.map((u) => ['S', u]), ...W.map((u) => ['W', u])].flatMap(([f, u]) => [0, 1].flatMap((k) => three(f, u, up[k]))), ...[['S', S[0]], ['S', S[2]], ...W.map((u) => ['W', u])].flatMap(([f, u]) => three(f, u, up[2])),
    ...[0, 1].flatMap((k) => [...balcony('S', 0.1, 4.1, up[k] + 0.1), ...balcony('S', 18.6, 22.6, up[k] + 0.1), ...balcony('W', 0.3, 4.2, up[k] + 0.1), ...balcony('W', 13, 17, up[k] + 0.1)]), ...balcony('S', 18.6, 22.6, up[2] + 0.1), ...balcony('W', 0.3, 4.2, up[2] + 0.1), ...balcony('W', 6.5, 10.5, up[2] + 0.1), ...balcony('W', 6.5, 10.5, up[1] + 0.1),
    ...rustic('S', 24.77, [2.1, 7.25, 15.5, 20.6]), ...rustic('W', 17.68, [2.2, 8.5, 15]), ...shutters('S', 10.4, 12.4, 6.2, 7.9), ['S', 9.9, 12.9, -0.6, 5.2, 0, 0.08, 0xd8c6ae], ['S', 10.45, 12.35, -0.6, 4.5, 0.08, 0.12, 0x4b2f28],
    // dark red panels in the frieze
    ...[['S', 0.1, 0.45], ['S', 3.8, 5.4], ['S', 17.3, 18.9], ['S', 22.3, 24.6], ['W', 3.9, 6.8], ['W', 10.2, 13.3]].map(([f, a, z]) => [f, a, z, TOP - 2, TOP - 1.15, 0, 0.06, OX]),
    ['S', 5.6, 17.15, up[2] - 0.25, up[2] + 0.75, 0, 0.3, CREAM], ...[5.4, 17.4].map((u) => ['S', u, u + 0.12, 0, TOP - 0.2, 0, 0.12, 0xa56d60]),
    // the storey on the roof, behind its railing
    ['S', 2, 24, TOP, TOP + 3, -13, -2.6, 0xc08877], ['S', 3.4, 23, TOP + 0.4, TOP + 2.3, -2.6, -2.56, 0x56606c],
    // the wall of the garden
    ['S', 0, 24.7, -1.9, 0.75, 3.6, 3.85, 0xb48373], ...[0.3, 4.2, 8, 14, 17.8, 21.6].map((u) => ['S', u, u + 1.1, -1.9, 2, 3.5, 3.95, 0xdfc08e]),
  ],
  sweeps: [
    { path: wall, col: CREAM, profile: [[0, TOP - 0.1], [1.25, TOP + 0.15], [1.35, TOP + 0.5], [0, TOP + 0.55]] },
    { path: [['W', 12.9], ['W'], ['S', 4.1]], col: CREAM, profile: [[0, up[2] - 0.12], [1.2, up[2] - 0.12], [1.2, up[2] + 1.05], [1.05, up[2] + 1.05], [1.05, up[2] + 0.1], [0, up[2] + 0.1]] },
    ...[0, 1].map((k) => ({ path: [[`b${k}l`, 0], [`b${k}l`], [`b${k}c`], [`b${k}r`]], col: CREAM, profile: [[-0.85, LOW - 0.35], [-0.3, LOW - 0.1], [0, LOW + 0.45], [0, up[2] - 0.25], [0.1, up[2] - 0.15], [0.1, up[2] + 0.05], [0, up[2] + 0.1], [0, up[2] + 0.85], [-0.95, up[2] + 0.85]] })),
  ],
  hedges: [['S', 0.6, 8.6, 2.8, 1.7], ['S', 14.6, 24.2, 2.8, 1.7]],
  rails: [['S', 9.1, 14, 0.75, 1.3, 3.72, 'bars', 0x26282b], ['S', 0.4, 24.4, TOP + 0.55, 1, 0.7, 'ornate', 0x7a3a34], ['W', 0.4, 17.3, TOP + 0.55, 1, 0.7, 'ornate', 0x7a3a34]],
  boards: [
    ['S', 5.7, 17.05, up[2] + 0.76, TOP - 1.02, 0.04, 'loggia', 0.1],
    ...[0, 1].flatMap((k) => [...S.map((u) => glass('S', u, up[k])), ...W.map((u) => glass('W', u, up[k]))]), glass('S', S[0], up[2]), glass('S', S[2], up[2]), ...W.map((u) => glass('W', u, up[2])),
    ...[0, 1].flatMap((b) => [0, 1].flatMap((k) => [[`b${b}c`, 0.25, 1.85, up[k] + 0.75, up[k] + 2.9, 0.03, 'wide', 0.12], [`b${b}l`, 0.25, 1, up[k] + 0.75, up[k] + 2.9, 0.03, 'slim', 0.12], [`b${b}r`, 0.25, 1, up[k] + 0.75, up[k] + 2.9, 0.03, 'slim', 0.12]])),
  ],
  pictures: { loggia: [400, 72, loggia], triple: [140, 110, triple], wide: [90, 120, panes(3)], slim: [44, 120, panes(2)] },
};

/* ---------- the pink one ---------- */
const PINK = 0xd3a591, IRON = 0x232527, P0 = 5.1, PF = 4.4, pinkU = [2.3, 6.7, 11.1];
const tall = (blind) => (g, w, h) => {
  ground(g, w, h, '#454f5c'), (g.fillStyle = '#dfe3e4'); for (const x of [0, 0.25, 0.5, 0.75, 1]) g.fillRect(w * x - 2, h * 0.36, 4, h * 0.64); for (const y of [0.36, 0.5]) g.fillRect(0, h * y, w, 4); g.fillRect(0, 0, 3, h), g.fillRect(w - 3, 0, 3, h), g.fillRect(w / 2 - 1, 0, 3, h);
  if (blind) { (g.fillStyle = '#6f7a70'), g.fillRect(0, 0, w, h * 0.55), (g.fillStyle = '#57615a'); for (let y = 0; y < h * 0.55; y += 6) g.fillRect(0, y, w, 1); }
};
const roz = {
  name: 'chilton pink', at: AT, seed: 26461, levels: 5, gf: P0, fh: PF, back: 0, first: 9, style: 1, paint: PINK,
  ring: [[8.4, -7.5, 2], [21.8, -9.9, 0], [26.5, 5.5, 1], [13.6, 9.4, 0]],
  frames: { S: { wall: 2 } },
  storeys: { 2: [[13.48, 'blind']] },
  plain: [['S', 0, null, -0.8, P0, 0, 0xc99b88]], panes: [],
  boxes: [
    ...[0, 1, 2, 3].flatMap((k) => pinkU.flatMap((u) => { const y = P0 + k * PF; return [['S', u - 1.4, u + 1.4, y - 0.2, y, 0, 1, 0xb98a78], ...[u - 1.2, u + 0.95].map((a) => ['S', a, a + 0.24, y - 0.75, y - 0.2, 0, 0.55, 0xb98a78]), ['S', u - 1.12, u - 0.95, y, y + 3.15, 0, 0.09, 0xdab3a1], ['S', u + 0.95, u + 1.12, y, y + 3.15, 0, 0.09, 0xdab3a1]]; })),
    ...[0, 4, 8.4, 12.7].map((u) => ['S', u, Math.min(u + 1, 13.48), 20.9, 22.1, 0, 0.07, 0x9f5f57]), ...pinkU.map((u) => ['S', u - 1, u + 1, 21.6, 22, 0, 0.07, 0x9f5f57]), ['S', 0, 13.48, 22.5, 23.1, 0, 0.75, 0xb9796a], ['S', 0, 13.48, 23.1, 23.3, 0, 0.9, 0xa56a5c],
    ['S', 0, 13.4, -1.9, 0.95, 3.6, 3.85, 0xc7a08f],
  ],
  rails: [0, 1, 2, 3].flatMap((k) => pinkU.map((u) => ['S', u - 1.4, u + 1.4, P0 + k * PF, 1, 0.97, 'ornate', IRON])),
  hedges: [['S', 0.4, 5.2, 2.8, 2], ['S', 8.2, 13, 2.8, 2.2]],
  boards: [...[0, 1, 2, 3].flatMap((k) => pinkU.map((u, i) => ['S', u - 0.95, u + 0.95, P0 + k * PF + 0.03, P0 + k * PF + 3.1, 0.04, (k + i) % 3 === 1 ? 'shut' : 'tall', 0.12])), ['S', 1.5, 3.1, 1, 3.2, 0.04, 'shut'], ['S', 10.3, 11.9, 1, 3.2, 0.04, 'shut'], ['S', 5.8, 7.6, 0, 3.2, 0.04, 'tall', 0.1]],
  pictures: { tall: [90, 145, tall(false)], shut: [90, 145, tall(true)] },
};

/* ---------- the white one ---------- */
const WHITE = 0xf4f2ec, SNOW = 0xf6f5f1, H0 = 5.3, floors = [0, 1, 2, 3].map((k) => H0 + 4.35 * k), mid = [8.4, 12.5, 16.6];
/** A recess with a window in it, and white balusters before it. */
function recess(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#9b9890'), f.addColorStop(1, '#c0bdb5'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#e6e4de'), g.fillRect(w * 0.26, h * 0.24, w * 0.5, h * 0.7), (g.fillStyle = '#8b8a86'), g.fillRect(w * 0.3, h * 0.28, w * 0.42, h * 0.3), (g.fillStyle = '#67738a'), g.fillRect(w * 0.3, h * 0.58, w * 0.42, h * 0.4), (g.fillStyle = '#eeece7'), g.fillRect(w * 0.5, h * 0.58, 3, h * 0.4);
  (g.fillStyle = '#f6f5f1'), g.fillRect(0, h * 0.72, w, h * 0.05), g.fillRect(0, h * 0.95, w, h * 0.05); for (let x = 3; x < w; x += 12) g.fillRect(x, h * 0.75, 6, h * 0.22);
}
function french(g, w, h) { ground(g, w, h, '#f4f3ef'), (g.fillStyle = '#a3a19c'), g.fillRect(w * 0.08, h * 0.05, w * 0.84, h * 0.4), (g.fillStyle = '#8b8984'); for (let y = 0.05; y < 0.45; y += 0.035) g.fillRect(w * 0.08, h * y, w * 0.84, 1); (g.fillStyle = '#68728c'); for (const x of [0.12, 0.54]) g.fillRect(w * x, h * 0.48, w * 0.34, h * 0.5); (g.fillStyle = '#f4f3ef'); for (const y of [0.62, 0.78]) g.fillRect(0, h * y, w, 3); }
function balusters(g, w, h) { ground(g, w, h, '#9f9c94'), (g.fillStyle = '#f6f5f1'), g.fillRect(0, 0, w, h * 0.2), g.fillRect(0, h * 0.86, w, h * 0.14); for (let x = 2; x < w; x += 13) g.fillRect(x, 0, 7, h); }
const lefko = {
  name: 'chilton white', at: AT, seed: 26470, levels: 5, gf: H0, fh: 4.35, back: 0, first: 9, style: 1, paint: WHITE,
  ring: [[21.8, -9.9, 2], [45.8, -16.9, 0], [50.4, -1.8, 1], [26.5, 5.5, 0]],
  frames: { S: { wall: 2 } },
  storeys: { 2: [[24.99, 'blind']] },
  plain: [['S', 0, null, -0.8, H0, 0, WHITE]], panes: [],
  boxes: [
    ['S', 5.7, 20.5, H0 - 0.35, H0, 0, 2.3, SNOW], ...[6, 10.6, 15.2, 19.8].map((u) => ['S', u, u + 0.5, -0.5, H0 - 0.35, 1.7, 2.2, SNOW]), ['S', 5.7, 5.85, H0, H0 + 0.95, 0, 2.2, SNOW], ['S', 20.35, 20.5, H0, H0 + 0.95, 0, 2.2, SNOW], ['S', 5.7, 20.5, H0, H0 + 0.95, 2.1, 2.24, SNOW],
    ...[1, 2].flatMap((k) => mid.map((u) => ['S', u - 1.5, u + 1.5, floors[k] - 0.2, floors[k], 0, 1, SNOW])), ['S', 5.9, 20.2, floors[3] - 0.25, floors[3], 0, 1.25, SNOW],
    // the middle comes a little forward, under a cornice of its own
    ['S', 5.5, 5.62, 0, 22.4, 0, 0.12, 0xc9c6bf], ['S', 20.6, 20.72, 0, 22.4, 0, 0.12, 0xc9c6bf], ['S', 5, 21.2, 22, 22.35, 0, 1.3, SNOW], ['S', 0, 24.99, 22.5, 22.9, 0, 0.18, SNOW],
    ['S', 0, 24.9, -1.9, 0.7, 3.6, 3.85, 0xe4e1da],
  ],
  rails: [...[1, 2].flatMap((k) => mid.map((u) => ['S', u - 1.5, u + 1.5, floors[k], 1, 0.97, 'ornate', IRON])), ['S', 5.9, 20.2, floors[3], 1, 1.2, 'ornate', IRON], ['S', 0.2, 24.8, 22.9, 0.9, 0.1, 'ornate', IRON], ['S', 0, 24.9, 0.7, 1.2, 3.72, 'bars', IRON]],
  hedges: [['S', 0.6, 9.8, 2.8, 1.8], ['S', 15.6, 24.4, 2.8, 1.8]],
  boards: [
    ...[0, 1, 2].flatMap((k) => [2.7, 22.4].map((u) => ['S', u - 1.65, u + 1.65, floors[k] - 0.05, floors[k] + 3.2, 0.03, 'recess', 0.08])), ...[2.7, 22.4].map((u) => ['S', u - 0.95, u + 0.95, floors[3] + 0.7, floors[3] + 3, 0.03, 'french', 0.1]),
    ...floors.flatMap((y) => mid.map((u) => ['S', u - 0.95, u + 0.95, y + 0.02, y + 2.9, 0.04, 'french', 0.12])), ['S', 5.72, 20.48, H0 + 0.02, H0 + 0.93, 2.26, 'balusters'], ['S', 1.3, 4.1, 0.6, 3.6, 0.03, 'french'], ['S', 11.4, 13.6, 0, 3.4, 0.03, 'french', 0.3], ['S', 21, 23.8, 0.6, 3.6, 0.03, 'french'],
  ],
  pictures: { recess: [130, 128, recess], french: [90, 137, french], balusters: [590, 36, balusters] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '23_26': { 26456: polykatoikia, 26461: roz, 26470: lefko } };
