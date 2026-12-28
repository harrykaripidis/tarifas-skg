// Ακαδημίας with Σίνα, measured on panoramas of August 2022 and photographs of November 2026 (Mapillary 2028319534021925, 177347048198669, 118089571040479, 657748599198039, 428469059409444, 489335186149443,
// 1424903167999954, 1149270314711187, 2407865639750893, 1251519869016507, 502678461748102, 453790506559412, 194386642947063, 107554995381116).
import { BIG, CLOTHES, DOOR, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [52, -527], FRENCH = 3, SASH = 18, BAND = 6;
const range = (n) => Array.from({ length: n }, (_, k) => k);
const long = (ring, i) => { const [a, b] = [ring[i], ring[(i + 1) % ring.length]]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
/** How much wall the pictures of the shader have round the glass, at the side, below and above: a pane has to be so much larger than its window. */
const ROUND = { [SASH]: [0.06, 0.075, 0.11], [FRENCH]: [0.1, 0, 0.12] };
/** A window in a frame of plaster or stone. */
const framed = (list, edge, col, layer = SASH, out = 0) => {
  const [side, low, high] = ROUND[layer] || [0, 0, 0], all = list.map(([f, c, w, y0, y1]) => { const W = w / (1 - 2 * side) / 2, H = (y1 - y0) / (1 - low - high); return [f, c - W, c + W, y0 - low * H, y1 + high * H]; });
  return { boxes: all.map(([f, a, z, y0, y1]) => [f, a - edge, z + edge, y0 - edge, y1 + edge, out, out + 0.07, col]), panes: all.map((w) => [...w, out + 0.1, layer]) };
};

// --- south: the old house with the red ground floor and the round corner ---
const RED = 0x8d4a3a, CREAM = 0xdccab0, STUCCO = 0xeae4d7, IRON = 0x2f2e2d, R = 3.6, BEND = 3;
/** The house with its corner rounded: the walls of the bend follow the first front, from its left end on. */
const rounded = (ring, i, r, n) => {
  const [C, A, B] = [ring[i], ring[i - 1], ring[i + 1]], unit = (P) => { const l = Math.hypot(P[0] - C[0], P[1] - C[1]); return [(P[0] - C[0]) / l, (P[1] - C[1]) / l]; }, a = unit(A), b = unit(B);
  return [...ring.slice(0, i), ...range(n + 1).map((k) => { const t = (k * Math.PI) / 2 / n; return [0, 1].map((q) => C[q] + r * (a[q] + b[q] - b[q] * Math.cos(t) - a[q] * Math.sin(t))).concat(1); }), ...ring.slice(i + 1)];
};
const ring = rounded([[-18.1, 20.7, 1], [-4.5, 11.5, 1], [5.2, 26.1, 0], [-8.6, 35.1, 0]], 1, R, BEND), PS = long(ring, 0), PC = long(ring, 1), PK = long(ring, BEND + 1), curve = range(BEND).map((k) => `c${BEND - k}`), T = Math.tan(Math.PI / 4 / BEND);
const GF = 5.4, FH = 3.8, up = (k) => GF + (k - 1) * FH, all = [['K', PK], ...curve.map((f) => [f, PC]), ['S', PS]], round = [['K', 0], ['K'], ...curve.map((f) => [f]), ['S']];
const COLS = [['K', 1.3], ['K', 3.9], ['K', 6.5], ['K', 9.1], ...curve.map((f) => [f, PC / 2]), ['S', 3.4], ['S', 6.5], ['S', 9.6]], GAPS = [['K', 0.15], ['K', 2.6], ['K', 5.2], ['K', 7.8], ['K', 10.5], ['K', PK - 0.45], ['S', 0.45], ['S', 1.8], ['S', 4.95], ['S', 8.05], ['S', 11.2], ['S', PS - 0.15]];
const red = framed([...[3.6, 6, 8.7].map((c) => ['K', c]), ...curve.map((f) => [f, PC / 2]), ['S', 3.4], ['S', 6.5], ['S', 9.6]].map(([f, c]) => [f, c, 0.95, 2.2, 4.4]), 0.2, STUCCO);
const cellar = framed([...[6, 8.7].map((c) => ['K', c]), ...curve.map((f) => [f, PC / 2]), ['S', 3.4], ['S', 6.5], ['S', 9.6]].map(([f, c]) => [f, c, 0.9, 0.55, 1.15]), 0.18, STUCCO, BIG);
const tall = framed(COLS.flatMap(([f, c]) => [1, 2, 3].map((k) => [f, c, 1.05, up(k) + 0.12, up(k) + 2.65])), 0.16, STUCCO);
const small = COLS.flatMap(([f, c]) => [2, 3].map((k) => [f, c, up(k), k])).filter(([f, , , k]) => !(k === 3 && f[0] === 'c'));
const pink = {
  name: 'akadimias-sina pink', at: AT, seed: 13794, levels: 4, gf: GF, fh: FH, back: 0, first: 99, style: 5, paint: CREAM,
  ring, frames: { S: { wall: 0 }, K: { wall: BEND + 1 }, ...Object.fromEntries(range(BEND).map((k) => [`c${k + 1}`, { wall: k + 1 }])) },
  storeys: { 0: [[PS, 'blind']], [BEND + 1]: [[PK, 'blind']], ...Object.fromEntries(range(BEND).map((k) => [k + 1, [[PC, 'blind']]])) },
  plain: all.map(([f]) => [f, 0, null, -0.8, GF, 0, RED]),
  panes: [...red.panes, ...cellar.panes, ...tall.panes, ['K', 0.75, 1.75, 0.2, 3.9, 0.12, DOOR]],
  boxes: [
    ...red.boxes, ...cellar.boxes, ...tall.boxes, ...[...[3.6, 6, 8.7].map((c) => ['K', c]), ...curve.map((f) => [f, PC / 2]), ['S', 3.4], ['S', 6.5], ['S', 9.6]].flatMap(([f, c]) => [[f, c - 0.13, c + 0.13, 4.5, 4.78, 0, 0.13, STUCCO], [f, c - 0.75, c + 0.75, 1.9, 2.02, 0, 0.18, STUCCO]]),
    // the door in its broad frame
    ['K', 0.15, 0.75, -0.2, 4.3, 0, 0.12, STUCCO], ['K', 1.75, 2.35, -0.2, 4.3, 0, 0.12, STUCCO], ['K', 0.15, 2.35, 3.9, 4.55, 0, 0.12, STUCCO], ['K', 1.05, 1.45, 4.3, 4.8, 0, 0.17, STUCCO],
    ...all.flatMap(([f, l]) => [[f, 0, l, -0.8, 0.35, 0, 0.06, 0x84402f], ...range(9).map((k) => [f, 0, l, 0.8 + k * 0.5, 0.825 + k * 0.5, 0, 0.012, 0x74372a])]),
    // pilasters over two floors with their capitals, and lintels
    ...GAPS.flatMap(([f, c]) => [[f, c - 0.22, c + 0.22, up(1), up(3) - 0.5, 0, 0.12, STUCCO], [f, c - 0.3, c + 0.3, up(3) - 1.05, up(3) - 0.5, 0, 0.2, STUCCO], [f, c - 0.18, c + 0.18, up(3), up(4) - 0.35, 0, 0.1, STUCCO], [f, c - 0.24, c + 0.24, up(4) - 0.8, up(4) - 0.35, 0, 0.26, STUCCO]]),
    ...COLS.flatMap(([f, c]) => [[f, c - 0.8, c + 0.8, up(1) + 2.8, up(1) + 2.98, 0, 0.24, STUCCO], [f, c - 0.8, c + 0.8, up(2) + 2.8, up(2) + 2.98, 0, 0.24, STUCCO], [f, c - 0.18, c + 0.18, up(3) + 2.6, up(3) + 3.05, 0, 0.2, STUCCO]]),
    ...all.flatMap(([f, l]) => range(Math.round(l / 0.36)).map((k) => { const u = 0.1 + (k * (l - 0.2)) / Math.round(l / 0.36); return k % 7 === 0 && f.length === 1 ? [f, u - 0.1, u + 0.24, 5.62, 6.4, 0.72, 1.02, STUCCO] : [f, u, u + 0.15, 5.62, 6.4, 0.8, 0.93, 0xe4ddcf]; })),
    ...small.flatMap(([f, c, y]) => [[f, c - 0.95, c + 0.95, y - 0.16, y + 0.02, 0, 0.75, STUCCO], ...[-0.75, 0.55].map((d) => [f, c + d, c + d + 0.2, y - 0.6, y - 0.16, 0, 0.55, STUCCO])]),
    ...range(26).map((k) => ['K', 0.15 + k * 0.52, 0.35 + k * 0.52, up(4) - 0.22, up(4) + 0.02, 0.1, 0.5, STUCCO]), ...range(24).map((k) => ['S', 0.15 + k * 0.52, 0.35 + k * 0.52, up(4) - 0.22, up(4) + 0.02, 0.1, 0.5, STUCCO]),
  ],
  rails: [...small.map(([f, c, y]) => [f, c - 0.93, c + 0.93, y + 0.02, 0.92, 0.72, 'ornate', IRON]), ...curve.map((f) => [f, -T * 0.92, PC + T * 0.92, up(3) + 0.04, 0.95, 0.92, 'ornate', IRON])],
  sweeps: [
    { path: round, col: STUCCO, profile: [[0, 5.3], [0.85, 5.3], [1.05, 5.45], [1.05, 5.62], [0, 5.62]] }, { path: round, col: STUCCO, profile: [[0.7, 6.4], [1.08, 6.4], [1.08, 6.56], [0.7, 6.56], [0.7, 6.4]] },
    { path: round, col: STUCCO, profile: [[0, up(2) - 0.3], [0.2, up(2) - 0.2], [0.2, up(2) - 0.08], [0, up(2)]] }, { path: round, col: STUCCO, profile: [[0, up(4) - 0.35], [0.1, up(4) - 0.35], [0.1, up(4)], [0.6, up(4) + 0.05], [0.8, up(4) + 0.3], [0, up(4) + 0.34]] }, { path: round, col: STUCCO, profile: [[0, up(4) + 0.3], [0.08, up(4) + 0.3], [0.08, up(4) + 1.15], [-0.25, up(4) + 1.15], [-0.25, up(4)]] },
    { path: [[curve[0], 0], ...curve.map((f) => [f])], col: STUCCO, profile: [[0, up(3) - 0.16], [1, up(3) - 0.16], [1, up(3) + 0.04], [0, up(3) + 0.04]] }, { path: [[curve[0], 0], ...curve.map((f) => [f])], col: STUCCO, profile: [[0, up(4) + 1.1], [0.16, up(4) + 1.1], [0.16, up(4) + 2], [-0.3, up(4) + 2], [-0.3, up(4) + 1.1]] },
  ],
  // planes, though they are mulberries or the like: the game makes orange trees of two mulberries in three. The first stands before the neighbour, and its crown hides the left end of this house from the crossing; the next one, 7.5 m on, is on a piece of the map where the corner has no house, and cannot be asked for from here
  street: [['plane', 'K', -2.1, 1.6, 1.4], ['plane', 'K', 4.8, 2.7, 1.1]],
  boards: [['K', 2.5, 3.0, 2.3, 2.9, 0.03, 'plate']], pictures: { plate: [50, 60, (g, w, h) => { ground(g, w, h, '#b48a63'); (g.fillStyle = '#6d5238'); for (let y = 12; y < 50; y += 9) g.fillRect(9, y, 32, 3); }] },
};

// --- east: the flats over Media Strom, with the great letters of the furriers on the balconies ---
const DUST = 0xb8ab9a, EDGE = 0xcfc5b6, flatRing = [[36.2, -6, 2], [40, -0.2, 2], [37.2, 0.6, 0], [18.1, 12.9, 1], [11.2, 3.1, 1], [21.7, -3.7, 1], [20.3, -6.2, 1], [31.1, -13.5, 0]], FK = long(flatRing, 3), FS = long(flatRing, 4), FJ = long(flatRing, 5), FP = long(flatRing, 6), lift = (k) => 3.75 + (k - 1) * 2.95;
const wide = (k) => (k === 1 ? FK : k < 5 ? 5.4 : 9.9);
const fWin = framed([...range(4).flatMap((k) => [['K', 7], ['K', 9.8]].map(([f, c]) => [f, c, 1.6, lift(k + 1) + 0.8, lift(k + 1) + 2.35])), ...range(6).flatMap((k) => [['P', 8.6], ['P', 11.4]].map(([f, c]) => [f, c, 1.6, lift(k + 1) + 0.8, lift(k + 1) + 2.3]))], 0.12, EDGE);
const fDoor = framed(range(6).flatMap((k) => [['S', 5.8], ['P', 2], ['P', 5], ['K', 1.5], ['K', 3.9], ...(k > 3 ? [['K', 7]] : [])].map(([f, c]) => [f, c, 1.5, lift(k + 1) + 0.08, lift(k + 1) + 2.3])), 0.1, EDGE, FRENCH);
const decks = range(6).flatMap((k) => [['K', 0, wide(k + 1), 1.25], ['S', 3.6, 8, 0.95], ['P', 0, 6.9, 1.2]].map(([f, a, z, o]) => [f, a, z, o, lift(k + 1)]));
const letters = (wide) => [640, 88, (g, w, h) => { ground(g, w, h, '#2b2422'), (g.strokeStyle = '#8f8a84'), (g.lineWidth = 3), g.strokeRect(2, 2, w - 4, h - 4), (g.strokeStyle = '#eceae4'), (g.lineWidth = 6), g.beginPath(), g.arc(52, h / 2, 26, 0, 7), g.stroke(), says(g, 'S', 52, h * 0.53, 40, 'didot', 44, '#eceae4'), says(g, 'ΓΟΥΝΕΜΠΟΡΙΚΗ', w * 0.56, h * 0.54, wide, 'plain', 62, '#eceae4', 800); }];
const strom = (g, w, h) => {
  ground(g, w, h, '#1d1b1b'); const f = g.createLinearGradient(0, h * 0.3, 0, h); f.addColorStop(0, '#2b2320'), f.addColorStop(1, '#6b5442'), (g.fillStyle = f), g.fillRect(6, h * 0.3, w - 12, h * 0.68);
  (g.fillStyle = '#efeeea'), g.fillRect(6, 6, w - 12, h * 0.25), says(g, 'MEDIA', w * 0.44, h * 0.105, w * 0.6, 'fat', 34, '#a51e36'), says(g, 'STROM', w * 0.6, h * 0.205, w * 0.45, 'fat', 24, '#a51e36');
  (g.fillStyle = '#c4694f'), g.fillRect(w * 0.1, h * 0.66, w * 0.62, h * 0.12), g.fillRect(w * 0.08, h * 0.77, w * 0.7, h * 0.09), (g.fillStyle = '#d8d2c4'), g.fillRect(w * 0.14, h * 0.64, w * 0.12, h * 0.12), (g.fillStyle = '#2a211c'), g.fillRect(w * 0.12, h * 0.86, 5, h * 0.09), g.fillRect(w * 0.72, h * 0.86, 5, h * 0.09), (g.fillStyle = '#ffdf9c'), g.beginPath(), g.arc(w * 0.84, h * 0.45, 9, 0, 7), g.fill();
};
const furs = {
  name: 'akadimias-sina furs', at: AT, seed: 12465, levels: 7, gf: 3.75, fh: 2.95, back: 0, first: 99, style: 5, paint: DUST,
  ring: flatRing, frames: { K: { wall: 3 }, S: { wall: 4 }, J: { wall: 5 }, P: { wall: 6 } },
  storeys: { 3: [[FK, 'blind']], 4: [[FS, 'blind']], 5: [[FJ, 'blind']], 6: [[FP, 'blind']] },
  plain: [['K', 0, 6.5, -0.8, 3.75, 0, 0xcbc7bd], ['K', 6.5, null, -0.8, 3.75, 0, 0x2a292b], ['S', 0, null, -0.8, 3.75, 0, 0xc2c1ba], ['J', 0, null, -0.8, 3.75, 0, 0x5c5b5a], ['P', 0, null, -0.8, 3.75, 0, 0x5c5b5a]],
  panes: [
    ...fWin.panes, ...fDoor.panes, ['S', 2.9, 9.4, 0.5, 3.2, 0.05, BIG, SMALL], ['K', 7, 8.1, 0, 2.7, 0.05, DOOR], ['K', 8.3, 10, 0.25, 2.7, 0.05, BIG, CLOTHES], ['K', 10.2, 11.7, 0.25, 2.7, 0.05, BIG, CLOTHES],
    ['P', 2.5, 5, 0, 2.7, 0.05, DOOR], ['P', 6, 8, 1.2, 2.6, 0.05, BIG, OFFICE], ['P', 9.4, 11.6, 1.1, 2.7, 0.05, BIG, OFFICE], ['P', 0.4, 2, 1.2, 2.6, 0.05, BIG, OFFICE],
  ],
  boxes: [
    ...fWin.boxes, ...fDoor.boxes, ...decks.map(([f, a, z, o, y]) => [f, f === 'K' ? -0.02 : a, z, y - 0.2, y + 0.03, 0, o, 0xc3b8a8]), ...[['K', FK], ['S', FS], ['P', FP]].map(([f, l]) => [f, 0, l, 21.2, 21.6, 0, f === 'K' ? 1.25 : 0.5, 0xc3b8a8]),
    ...range(4).map((k) => ['K', 5.42, 5.75, lift(k + 1) + 0.05, lift(k + 1) + 2.8, 0, 0.5, DUST]),
    // marble in courses round the shop of the corner
    ...[['K', 0, 0.55], ['K', 6, 6.5], ['S', 1.3, 2.7], ['S', 9.6, FS]].flatMap(([f, a, z]) => range(6).map((k) => [f, a, z, -0.1 + k * 0.62, 0.48 + k * 0.62, 0, 0.13, 0xd6d4cc])), ['K', 0.55, 6, 2.95, 3.55, 0, 0.1, 0xbdb7aa], ['K', 0.55, 6, -0.6, 0.28, 0, 0.12, 0xd6d4cc], ['S', 2.7, 9.6, -0.6, 0.45, 0, 0.12, 0xd6d4cc], ['S', 2.7, 9.6, 3.2, 3.6, 0, 0.12, 0xd6d4cc], ['K', 3.55, 4.3, 0, 2.95, 0, 0.08, 0xa98767], ['K', 3.68, 4.18, 0.9, 1.9, 0.08, 0.1, 0x2e2622],
    ['K', 6.6, 8.2, 2.75, 3.3, 0, 0.22, 0x1c1b1d], ...[8.15, 10.05, 11.75].map((u) => ['K', u, u + 0.12, 0, 2.75, 0, 0.1, 0x1c1b1d]), ['P', 0, FP, 0.85, 1.02, 0, 0.12, 0x8d877e],
    ...[[1, 9.6], [2, 12.2], [3, 12.2], [4, 9.6], [5, 12.2], [6, 9.6]].map(([k, u]) => ['P', u - 0.35, u + 0.4, lift(k) + 0.2, lift(k) + 0.72, 0, 0.42, 0xdedbd4]), ['K', 8.2, 8.9, lift(3) + 0.9, lift(3) + 1.4, 0, 0.4, 0xdedbd4], ['K', 5.8, 6.4, 3.85, 4.4, 0.2, 0.6, 0xdedbd4], ...[0.9, 3, 5].map((u) => ['K', u, u + 0.7, 3.8, 4.05, 0.7, 1, 0x1f6a4a]),
  ],
  cloths: [['K', 6.9, 9.35, 3.5, 1.55, 0.95, 0x6b655f], ['K', 9.45, FK, 3.5, 1.55, 0.95, 0x6b655f], ['P', 10.4, 12.3, lift(1) + 2.45, 0.8, 0.6, 0xd3bcae]],
  rails: [...decks.map(([f, a, z, o, y]) => [f, a + 0.02, z - 0.02, y + 0.03, 0.95, o - 0.04, f === 'P' ? 'ornate' : 'bars', IRON]), ['K', 0, 9.9, 21.6, 0.9, 1.1, 'bars', IRON], ['P', 0, 6.9, 21.6, 0.9, 0.4, 'bars', IRON]],
  boards: [['K', 0.1, 5.35, lift(2) - 0.15, lift(2) + 0.75, 1.3, 'furs', 0.15], ['S', 1.2, 12.4, lift(2) + 0.05, lift(2) + 1.2, 1.05, 'furriers', 0.15], ['K', 0.6, 3.5, 0.3, 2.95, 0.06, 'strom', 0.45], ['K', 4.35, 5.95, 0.3, 2.95, 0.06, 'door', 0.45], ['K', 10.1, 11.4, 2.34, 2.54, 1.6, 'beseen', 0.2], ['K', 6.7, 8.1, 2.82, 3.24, 0.24, 'sign', 0.35], ['P', 10, 11, 1.7, 2.2, 0.17, 'mark', 0.2]],
  pictures: { furs: letters(470), furriers: letters(490), strom: [340, 300, strom], door: [200, 300, strom], beseen: plate(130, 20, '#6b655f', [['Beseen', 0.5, 'soft', 17, '#efece6']]), sign: plate(140, 42, '#1c1b1d', [['Beseen', 0.5, 'soft', 26, '#efece6']]), mark: [100, 50, (g, w, h) => { ground(g, w, h, '#c9cdca'), says(g, 'MEDIA', w * 0.44, h * 0.32, 80, 'fat', 20, '#a51e36'), says(g, 'STROM', w * 0.6, h * 0.7, 66, 'fat', 16, '#a51e36'); }] },
  street: [['plane', 'P', 2.8, 3.6, 0.5], ['plane', 'P', 8, 3.6, 0.5], ['plane', 'P', 14.3, 3.6, 0.5], ['plane', 'P', 20.3, 3.6, 0.45]],
  glows: [['K', 2.5, 1.4, 3.2, 2.4, 2, 1.5], ['S', 6, 1.4, 3.2, 2.3, 2, 1.6], ['K', 9.8, 1.4, 3, 2.2, 2, 1.7]],
};

// --- further east: the college over its deep passage ---
const BLOCK = 0xdcd8cf, collegeRing = [[37.2, 0.6, 2], [46.9, 14.9, 2], [37.5, 21, 0], [27.6, 27.9, 1], [18.1, 12.9, 0]], CK = long(collegeRing, 3), rise = (k) => 5.3 + (k - 1) * 2.65;
const film = (back, ink) => [150, 90, (g, w, h) => { ground(g, w, h, back), (g.fillStyle = ink), g.fillRect(12, 22, w - 30, 14), g.fillRect(12, 48, w - 60, 7), g.fillRect(12, 62, w - 44, 7); }];
const college = {
  name: 'akadimias-sina college', at: AT, seed: 12459, levels: 7, gf: 5.3, fh: 2.65, back: 0, first: 99, style: 5, paint: BLOCK,
  ring: collegeRing, frames: { K: { wall: 3 }, k: { wall: 3, from: [0, -4], to: [CK, -4] }, left: { wall: 3, from: [0.35, 0], to: [0.35, -4] }, right: { wall: 3, from: [CK - 0.35, -4], to: [CK - 0.35, 0] } },
  storeys: { 3: [[CK, 'blind']] }, plain: [['k', 0, 9.4, -0.8, 3.75, 0, 0x2b2a2c], ['k', 9.4, null, -0.8, 3.75, 0, 0x37302e], ['left', 0, null, -0.8, 3.75, 0, 0x5a5856], ['right', 0, null, -0.8, 3.75, 0, 0x5a5856], ['K', 0, null, 3.7, 5.3, 0, 0xefece4]],
  panes: [...range(6).map((k) => ['K', 0.55, CK - 0.55, rise(k + 1) + 0.75, rise(k + 1) + 2.35, 0.03, BAND, 0, 6, k + 1]), ['k', 6.6, 8.6, 0, 2.4, 0.04, BIG, OFFICE], ['k', 10, 11.6, 0, 2.6, 0.04, DOOR]],
  boxes: [
    ...range(7).map((k) => ['K', 0, CK, rise(k + 1) - (k ? 0.22 : 0.02), rise(k + 1) + 0.62, 0, 0.3, k ? 0xe4e0d7 : 0xefece4]), ['K', 0, 0.5, 3.7, 21.8, 0, 0.34, 0xc9c5bb], ['K', CK - 0.5, CK, 3.7, 21.8, 0, 0.34, 0xc9c5bb], ...range(5).map((k) => ['K', ((k + 1) * CK) / 6 - 0.09, ((k + 1) * CK) / 6 + 0.09, rise(1), 21.2, 0, 0.12, 0xb9b7b1]),
    ['K', 0, 0.8, -0.8, 3.7, -0.9, -0.02, 0x77736f], ['K', 8.8, 9.35, -0.8, 3.7, -0.9, -0.02, 0x8d8983], ['K', 9.35, 9.45, -0.8, 3.7, -0.7, -0.1, 0x1f1f21], ['K', 9.45, 10, -0.8, 3.7, -0.9, -0.02, 0x8d8983], ['K', CK - 0.6, CK - 0.02, -0.8, 3.7, -0.9, -0.02, 0x77736f],
    // the open frame of the roof, and the coolers of the third floor
    ...range(6).map((k) => ['K', 0.2 + (k * (CK - 0.7)) / 5, 0.45 + (k * (CK - 0.7)) / 5, 21.2, 23.3, 0, 0.25, 0xa9a7a1]), ['K', 0.2, CK - 0.2, 23.3, 23.5, -0.2, 0.3, 0xa9a7a1], ...range(6).map((k) => ['K', 0.6 + k * 2.9, 1.4 + k * 2.9, rise(3) + 0.05, rise(3) + 0.55, 0.3, 0.7, 0xe2e0da]),
    ...[10.4, 11.2, 12, 14.2, 15, 15.8, 16.6].map((u) => ['K', u, u + 0.6, -0.4, 0.45, -0.75, -0.2, 0x48484a]), ['k', 11.9, 12.1, 0, 3.7, 0, 0.1, 0x6a5c52],
  ],
  floors: [['K', [[0, 0], [CK, 0], [CK, -4], [0, -4]], 3.72, false, 0x77706a]],
  hedges: [['K', 10.5, 12.5, -0.48, 1], ['K', 14.3, 17.1, -0.48, 1]],
  street: [['plane', 'K', 2.5, 2.8, 1], ['plane', 'K', 10.5, 2.8, 1]],
  boards: [['K', 4.6, 14.9, 3.82, 5.2, 0.04, 'college', 0.35], ['k', 12.3, 17.2, 2.6, 3.55, 0.05, 'hub', 0.35], ['k', 12.3, 17.2, 0, 2.55, 0.05, 'shutter'], ['k', 1.4, 4.2, 0.6, 2.3, 0.05, 'dim'], ['K', 7.4, 10.6, rise(5) - 0.15, rise(5) + 0.5, 0.32, 'little', 0.1], ...[0.7, 3.7, 6.6, 9.6, 12.5].map((u, k) => ['K', u, u + 2.3, rise(3) + 0.95, rise(3) + 2.25, 0.06, ['teal', 'white', 'pink', 'white', 'teal'][k]])],
  pictures: {
    college: [700, 96, (g, w, h) => { ground(g, w, h, '#efece4'), (g.fillStyle = '#d0202a'); for (const [x, r] of [[24, 14], [54, 0], [84, 14]]) g.beginPath(), g.roundRect(x, 9, 27, 78, x === 24 ? [r, 0, 0, 0] : x === 84 ? [0, r, 0, 0] : 0), g.fill(); (g.textAlign = 'left'), says(g, 'ΜΗΤΡΟΠΟΛΙΤΙΚΟ', 405, h * 0.3, 540, 'plain', 47, '#2a2a2e', 500), says(g, 'ΚΟΛΛΕΓΙΟ', 292, h * 0.76, 320, 'plain', 47, '#2a2a2e', 500); }],
    little: [220, 46, (g, w, h) => { ground(g, w, h, '#efece4'), (g.fillStyle = '#d0202a'); for (const x of [10, 24, 38]) g.fillRect(x, 7, 11, 32); says(g, 'ΜΗΤΡΟΠΟΛΙΤΙΚΟ', w * 0.62, h * 0.32, 140, 'plain', 15, '#2a2a2e'), says(g, 'ΚΟΛΛΕΓΙΟ', w * 0.5, h * 0.7, 90, 'plain', 15, '#2a2a2e'); }],
    hub: [500, 96, (g, w, h) => { ground(g, w, h, '#37302e'), says(g, 'GLOBAL UNIVERSITY HUB', w / 2, h * 0.33, 460, 'plain', 34, '#e8e4dc', 500), (g.fillStyle = '#a8232b'), g.fillRect(20, h * 0.54, w - 40, 3), says(g, 'ΔΙΕΘΝΕΣ ΠΑΝΕΠΙΣΤΗΜΙΑΚΟ ΚΕΝΤΡΟ', w / 2, h * 0.76, 460, 'plain', 23, '#e8e4dc', 500); }],
    shutter: [260, 140, (g, w, h) => { ground(g, w, h, '#8a6243'); for (let y = 0; y < h; y += 7) (g.fillStyle = '#5b3f2c'), g.fillRect(0, y, w, 3); (g.fillStyle = 'rgba(20,15,12,.45)'), g.fillRect(0, 0, w, h * 0.5); }],
    dim: [150, 90, (g, w, h) => { ground(g, w, h, '#3a3331'), (g.fillStyle = '#7a4a35'), g.fillRect(0, h * 0.6, w, h * 0.4), (g.fillStyle = '#8f8a82'), g.fillRect(18, 16, 48, 28); }],
    teal: film('#2e8f9c', '#e6f0f0'), pink: film('#b83a5e', '#f3dfe4'), white: film('#e6e6e6', '#8f9298'),
  },
  glows: [['K', 14, -1.5, 3.2, 1.7, 1.6, 1.4], ['K', 5, -1.5, 3.2, 1.6, 1.6, 1.5]],
};

// --- north: the city's cultural centre, an ochre hospital of the last century but one, behind the hedge of its garden ---
const OCHRE = 0xcf9a64, WHITE = 0xe9e4d8, TILES = 0xa65a3c, EAVE = 11.3, oldRing = [[-16.9, -58.6, 2], [-18.1, -60.5, 1], [-12.7, -64, 2], [-11.5, -62.1, 2], [-5.5, -65.8, 2], [-1.3, -59.2, 2], [-2.2, -58.6, 2], [9.2, -40.7, 2], [9.9, -41.1, 2], [14.8, -34.4, 1], [9.1, -30.8, 2], [9.9, -29.6, 1], [4.2, -25.9, 2], [3.3, -27.2, 1], [-2.8, -23.3, 1], [-7.1, -30, 2], [-6, -30.7, 1], [-17.5, -48.8, 2], [-18.7, -48, 1], [-23, -54.8, 1]];
const FRONTS = { E: 14, M: 16, W: 18, w: 19, s: 13, d: 11, n: 9 }, L = Object.fromEntries(Object.entries(FRONTS).map(([f, i]) => [f, long(oldRing, i)]));
const HOLES = [['E', L.E / 2], ['W', L.W / 2], ['w', L.w / 2], ['s', 1.9], ['s', 5.2], ['d', 0.95], ['d', L.d - 0.95], ['n', 2], ['n', 4.8], ...range(7).filter((k) => k !== 3).map((k) => ['M', 1.7 + k * 3])];
const oldWin = framed([...HOLES.map(([f, c]) => [f, c, 1.15, 2.6, 4.7]), ...[...HOLES, ['M', 10.7], ['d', L.d / 2]].map(([f, c]) => [f, c, 1.15, 7.4, 9.5])], 0.12, WHITE);
const gable = (f, a, z, y, high, col, more = 0) => ({ path: [[f, 0], [f]], col, profile: [[a - more, y], [z + more, y], [(a + z) / 2, y + high], [a - more, y]] });
const slope = (f) => ({ path: [[f, 0], [f]], col: TILES, profile: [[0.55, EAVE], [-5, EAVE + 1.7], [-5, EAVE], [0.55, EAVE]] });
const GATES = [10, 12.8, 30.5, 33.2], FENCE = [['g', 0, GATES[0]], ['g', GATES[1], GATES[2]], ['g', GATES[3], 46.6], ['h', 0, 11.4]];
/** The house has one height for its whole ground, but the pavement climbs three metres and more along the garden: how high it is there above the house's own. */
const climb = (f, u) => (f === 'g' ? 0.0665 * u - 1.65 : 1.42 + 0.07 * u);
/** The wall in steps, or it would sink into the slope at one end and hang in the air at the other. */
const STEPS = FENCE.flatMap(([f, a, z]) => { const n = Math.round((z - a) / 2.4); return range(n).map((k) => [f, a + (k * (z - a)) / n, a + ((k + 1) * (z - a)) / n]).map(([, u, w]) => [f, u, w, climb(f, (u + w) / 2)]); });
const culture = {
  name: 'akadimias-sina culture', at: AT, seed: 9033, levels: 2, gf: 5.9, fh: 5.4, back: 0, first: 99, style: 5, paint: OCHRE,
  ring: oldRing,
  frames: {
    ...Object.fromEntries(Object.entries(FRONTS).map(([f, wall]) => [f, { wall }])),
    // g and h run along the two pavements, where the garden ends; the others go from the street into the house, for what has its gable to the street
    g: { wall: 14, from: [-21.4, 1.5], to: [25.2, 1.8] }, h: { wall: 14, from: [25.2, 1.8], to: [25.1, -18.4] }, e: { wall: 14, from: [0, 0.5], to: [0, -7] }, e2: { wall: 14, from: [0, 0.54], to: [0, 0.3] }, o: { wall: 18, from: [0, 0.5], to: [0, -7] }, o2: { wall: 18, from: [0, 0.54], to: [0, 0.3] }, p: { wall: 16, from: [9.3, 0.75], to: [9.3, 0.02] },
    // the two lines of the fence once more, 11 and 8 m further in: a tree may only stand before its front
    y: { wall: 14, from: [-21.4, -9.5], to: [25.2, -9.2] }, z: { wall: 14, from: [17.2, 1.8], to: [17.1, -18.4] },
  },
  storeys: Object.fromEntries(Object.entries(FRONTS).map(([f, i]) => [i, [[L[f], 'blind']]])),
  plain: Object.keys(FRONTS).map((f) => [f, 0, null, -0.8, 5.9, 0, OCHRE]),
  panes: [...oldWin.panes, ['M', 10.05, 11.35, 0.9, 3.9, 0.05, DOOR], ['d', L.d / 2 - 0.7, L.d / 2 + 0.7, 0.3, 3.6, 0.05, DOOR]],
  boxes: [
    ...oldWin.boxes, ...Object.keys(FRONTS).flatMap((f) => [[f, 0, L[f], -0.8, 1.7, 0, 0.07, 0xcfa94c], [f, 0, L[f], 1.7, 1.86, 0, 0.11, WHITE], [f, 0, L[f], 5.8, 6.2, 0, 0.16, WHITE], [f, 0, L[f], 6.95, 7.1, 0, 0.09, WHITE], [f, 0, L[f], 10.15, 10.75, 0, 0.13, WHITE], [f, 0, L[f], 10.95, EAVE, 0, 0.5, WHITE], [f, 0, 0.5, 6.2, 10.15, 0, 0.12, WHITE], [f, L[f] - 0.5, L[f], 6.2, 10.15, 0, 0.12, WHITE]]),
    // the two ways in: a porch with a gable of its own, and a door in a broad frame
    ['M', 9.6, 10.05, -0.8, 4.2, 0, 0.5, WHITE], ['M', 11.35, 11.8, -0.8, 4.2, 0, 0.5, WHITE], ['M', 9.4, 12, 4.2, 4.6, 0, 0.62, WHITE], ...range(3).map((k) => ['M', 9.4, 12, -0.8, 0.85 - k * 0.3, 0.02, 0.9 + k * 0.35, 0xd8d3c7]),
    ['d', L.d / 2 - 1.05, L.d / 2 - 0.7, -0.4, 3.95, 0, 0.15, WHITE], ['d', L.d / 2 + 0.7, L.d / 2 + 1.05, -0.4, 3.95, 0, 0.15, WHITE], ['d', L.d / 2 - 1.2, L.d / 2 + 1.2, 3.6, 4.05, 0, 0.22, WHITE],
    // the low white wall of the garden, and the posts of its gates
    ...STEPS.flatMap(([f, a, z, y]) => [[f, a, z, Math.max(y - 0.8, -1.9), y + 0.7, -0.3, 0, 0xdedad0], [f, a, z, y + 0.7, y + 0.82, -0.36, 0.06, 0xe9e5db]]), ...[...GATES.map((u) => ['g', u]), ['h', 11.4], ['h', 13.8]].map(([f, u]) => [f, u - 0.35, u + 0.35, Math.max(climb(f, u) - 0.8, -1.9), climb(f, u) + 2.1, -0.55, 0.12, 0xdcd6ca]),
  ],
  sweeps: [gable('e', 0, L.E, EAVE, 1.75, WHITE, 0.5), gable('e2', 0.5, L.E - 0.5, EAVE + 0.2, 1.25, OCHRE), gable('o', 0, L.W, EAVE, 1.75, WHITE, 0.5), gable('o2', 0.5, L.W - 0.5, EAVE + 0.2, 1.25, OCHRE), gable('p', 0, 2.8, 4.6, 0.75, WHITE), ...['M', 's', 'd', 'n'].map(slope)],
  hedges: STEPS.map(([f, a, z, y]) => [f, a + 0.3, z - 0.3, -0.85, y + (f === 'h' ? 2.7 : 2.3)]),
  rails: [['g', GATES[0] + 0.35, GATES[1] - 0.35, climb('g', 11.4) + 0.05, 1.9, -0.2, 'bars', 0x4a4c4e], ['g', GATES[2] + 0.35, GATES[3] - 0.35, climb('g', 31.8) + 0.05, 1.9, -0.2, 'bars', 0x4a4c4e], ['h', 11.75, 13.45, climb('h', 12.6) + 0.05, 1.9, -0.2, 'bars', 0x4a4c4e],
    // past the gate there is no hedge, only a railing up to the neighbour's wall
    ...range(3).map((k) => ['h', 14.15 + k * 1.95, 16.1 + k * 1.95, climb('h', 15.1 + k * 1.95), 2, -0.2, 'bars', 0x2c2d2f])],
  street: [
    // two fan palms by the gate, planes along the avenue, and dark evergreens that hide the house from the crossing
    ['fan', 'y', 4.5, 9.3, 1.1], ['fan', 'y', 8, 9.4, 0.9], ['plane', 'y', 15, 9.4, 0.8], ['plane', 'y', 29, 6, 0.8], ['thicket', 'y', 18.5, 8.4, 0.6], ['thicket', 'y', 26, 8.2, 0.6], ['thicket', 'y', 36, 5, 0.9], ['plane', 'y', 38.5, 6.4, 0.9], ['thicket', 'y', 41.5, 5.6, 0.95],
    ['thicket', 'z', 7, 2.8, 0.9], ['plane', 'z', 10.5, 4, 0.8], ['thicket', 'z', 16.6, 5.8, 0.55], ['plane', 'h', 4.5, 0.8, 0.45], ['plane', 'h', 9, 0.8, 0.45],
  ],
  boards: [], pictures: {},
};

// --- up Σίνα: the long low house with a gable, blind towards the garden ---
const LIME = 0xcbbda6, GREY = 0xc6c2ba, BLUSH = 0xe8cfba, TOP = 7.9, hallRing = [[33.4, -44.9, 0], [41.9, -31.9, 1], [21.9, -18.8, 1], [13.3, -31.7, 2]], HS = long(hallRing, 1), HG = long(hallRing, 2);
const BAYS = [2.4, 4.7, ...range(7).map((k) => 8.7 + k * 2.25)];
const hallLow = framed(BAYS.filter((u) => u !== 15.45).map((u) => ['S', u, 1.1, 1.9, 3.5]), 0.14, GREY), hallHigh = framed(BAYS.map((u) => ['S', u, 1.15, 5, 6.8]), 0.12, GREY);
const scrawl = (posters) => (g, w, h) => {
  ground(g, w, h, '#b3aa9b'); const m = w / 4.6; if (posters) for (const [x, y, a, b] of [[0.2, 0.7, 0.55, 0.75], [0.8, 0.5, 0.85, 0.95], [1.7, 0.5, 0.85, 0.95], [3.4, 0.7, 0.9, 0.7]]) { (g.fillStyle = '#7c2328'), g.fillRect(x * m, y * m, a * m, b * m), (g.fillStyle = '#c9b9ac'); for (let k = 0; k < 4; k++) g.fillRect((x + 0.08) * m, (y + 0.12 + k * 0.16) * m, a * m * (k % 2 ? 0.5 : 0.75), 3); }
  for (const [x, y, s, col] of [[0.5, 0.25, 0.5, '#a5475a'], [2.8, 0.5, 0.42, '#2c2c30'], [1.2, 1.55, 0.4, '#2c2c30'], [3.9, 0.3, 0.35, '#3d3b46']]) { (g.strokeStyle = col), (g.lineWidth = 3), g.beginPath(), g.moveTo(x * m, y * m); for (let k = 1; k < 9; k++) g.lineTo((x + k * s * 0.16) * m, (y + (k % 2 ? s * 0.6 : 0) + (k % 3) * 0.05) * m); g.stroke(); }
};
const hall = {
  name: 'akadimias-sina hall', at: AT, seed: 9025, levels: 2, gf: 4.1, fh: 3.8, back: 0, first: 99, style: 5, paint: LIME, worn: 0.25,
  ring: hallRing, frames: { S: { wall: 1 }, G: { wall: 2 }, B: { wall: 0 }, t: { wall: 1, from: [0, 0.5], to: [0, -0.4] }, t2: { wall: 1, from: [0, 0.54], to: [0, 0.3] } },
  storeys: { 1: [[HS, 'blind']], 2: [[HG, 'blind', { tint: BLUSH }]] },
  plain: [['S', 0, null, -0.8, 4.1, 0, LIME, 0.35], ['G', 0, null, -0.8, 4.1, 0, BLUSH, 0.25]],
  panes: [...hallLow.panes, ...hallHigh.panes, ['S', 14.8, 16.1, 0.6, 3.5, 0.05, DOOR]],
  boxes: [
    ...hallLow.boxes, ...hallHigh.boxes, ['S', 0, HS, -0.8, 1.5, 0, 0.12, 0xb9b2a5], ['S', 0, HS, 1.5, 1.66, 0, 0.2, GREY], ['S', 0, HS, 4, 4.2, 0, 0.16, GREY], ['S', 0, HS, 4.6, 4.75, 0, 0.1, GREY],
    // grilles before the low windows
    ...BAYS.filter((u) => u !== 15.45).flatMap((u) => range(5).map((k) => ['S', u - 0.5 + k * 0.24, u - 0.46 + k * 0.24, 1.85, 3.55, 0.12, 0.16, 0x1e1f21])),
    ...[0.45, 6.6, ...range(8).map((k) => 7.57 + k * 2.25)].map((u) => ['S', u - 0.32, u + 0.32, 4.75, 7.1, 0, 0.18, GREY]), ['S', 0, HS, 7.1, 7.6, 0, 0.2, GREY], ['G', 0, HG, 7.1, 7.6, 0, 0.12, GREY],
    ['S', -0.4, HS, 7.6, TOP + 0.02, 0, 0.5, GREY], ['G', 0, HG, 7.6, TOP, 0, 0.45, GREY], ['G', HG - 1, HG, -0.8, 7.1, 0, 0.1, GREY], ['G', 0, HG, -0.8, 2, 0, 0.06, 0xaaa69d], ['S', -0.4, 0.1, TOP, TOP + 0.75, -0.1, 0.45, GREY],
  ],
  sweeps: [gable('t', 0, HS, TOP, 2.3, GREY, 0.4), gable('t2', 1.4, HS - 1.4, TOP + 0.2, 1.8, LIME), ...['G', 'B'].map((f) => ({ path: [[f, 0], [f]], col: TILES, profile: [[0.5, TOP], [-HS / 2, TOP + 2.2], [-HS / 2, TOP], [0.5, TOP]] }))],
  street: [['plane', 'S', 7.5, 1.5, 0.35], ['plane', 'S', 12.5, 1.5, 0.4], ['plane', 'S', 17.5, 1.5, 0.4]],
  boards: [['S', 0.1, 1.75, 1.68, 3.1, 0.03, 'scrawl'], ['S', 5.5, 8, 1.68, 3.2, 0.03, 'posters'], ['G', 11.4, 14.4, 0.6, 1.95, 0.08, 'scrawl']],
  pictures: { scrawl: [230, 150, scrawl(false)], posters: [300, 180, scrawl(true)] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_24': { 13794: pink, 12465: furs, 12459: college, 9033: culture, 9025: hall } };
