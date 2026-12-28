// The church on Κηφισίας at the corner of a side street. Mapillary 449965220565608 and 629318582150506 (August 2022), 525309915785957 (April 2022); also 1223971438150270, 2226749267511910, 852816279458864.
// The map leaves the middle 1.2 m behind the towers and has no porch: the photographs show the porch 1.5 m before them, so it stands on a frame of its own with the map's recess as its back wall.
import { ground } from './draw.js';

const AT = [2769, -1778];
const SALMON = 0xb99a82, SAND = 0xbfa88e, CREAM = 0xddd1b6, TRIM = 0xa27a62, TILE = 0x8f6049, MARBLE = 0xd9d6cd, BLUE = 0x9db1b6, IRON = 0x2c2b2a;
const WALL = '#b99a82', STUCCO = '#e2dccb', DARK = '#2c3238';

const arched = (g, x, y, w, h) => { g.beginPath(), g.moveTo(x, y + h), g.lineTo(x, y + w / 2), g.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0), g.lineTo(x + w, y + h), g.closePath(); };
/** Pierced stucco: four-leaved holes one above the other. */
function lattice(g, x, y, w, h) {
  arched(g, x, y, w, h), (g.fillStyle = STUCCO), g.fill(), (g.strokeStyle = '#a98a70'), (g.lineWidth = 2), g.stroke();
  const step = w * 0.86, r = w * 0.15;
  g.fillStyle = DARK;
  for (let c = y + h - step * 0.62; c > y + w * 0.4; c -= step) {
    for (const [a, b] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) g.beginPath(), g.arc(x + w / 2 + a * r, c + b * r, r * 1.02, 0, 7), g.fill();
    for (const s of [-1, 1]) g.beginPath(), g.moveTo(x + w / 2 + s * w * 0.4, c - step / 2 - r * 0.6), g.lineTo(x + w / 2 + s * w * 0.4, c - step / 2 + r * 0.6), g.lineTo(x + w / 2 + s * w * 0.18, c - step / 2), g.fill();
  }
}
const slit = (g, w, h) => { ground(g, w, h, WALL), lattice(g, 4, 4, w - 8, h - 6); };
function five(g, w, h) {
  ground(g, w, h, WALL); const m = w / 10, Y = (y) => h - (y - 7.9) * m, UP = 10.3;
  g.beginPath(), g.moveTo(w / 2 - 4.3 * m, h), g.lineTo(w / 2 - 4.3 * m, Y(UP)), g.arc(w / 2, Y(UP), 4.3 * m, Math.PI, 0), g.lineTo(w / 2 + 4.3 * m, h);
  (g.strokeStyle = '#a77d63'), (g.lineWidth = m * 0.16), g.stroke(), (g.strokeStyle = '#cdb097'), (g.lineWidth = m * 0.05), g.stroke();
  for (const [at, wide, top] of [[0, 1.25, 13.4], [-1.45, 1.05, 12.2], [1.45, 1.05, 12.2], [-2.65, 0.9, 11], [2.65, 0.9, 11]]) lattice(g, w / 2 + (at - wide / 2) * m, Y(top), wide * m, (top - 8.4) * m);
}
function grille(g, w, h) {
  ground(g, w, h, '#1d1c1b'); (g.strokeStyle = '#d8d6cf'), (g.lineWidth = 2.4); const n = 5, a = (w / 2 - 12) / n;
  for (const x0 of [6, w / 2 + 6]) { for (let i = 0; i < n; i++) for (let y = 8 + a / 2; y < h - 22; y += a) g.beginPath(), g.arc(x0 + a * (i + 0.5), y, a * 0.56, 0, 7), g.stroke(); g.strokeRect(x0, 7, w / 2 - 12, h - 26); }
}
function middle(g, w, h) {
  ground(g, w, h, '#15110f'); (g.fillStyle = '#4a2f20'), g.fillRect(0, 0, w * 0.27, h), g.fillRect(w * 0.76, 0, w * 0.24, h), g.fillRect(0, 0, w, 7);
  (g.fillStyle = '#6d7a7a'), g.fillRect(w * 0.79, h * 0.06, w * 0.18, h * 0.86), (g.fillStyle = '#241712');
  for (let y = 0.08; y < 0.9; y += 0.21) g.fillRect(w * 0.04, h * y, w * 0.19, h * 0.17);
  (g.fillStyle = '#e4dfcf'); for (const [x, y] of [[0.06, 0.36], [0.15, 0.4], [0.82, 0.34], [0.89, 0.5]]) g.fillRect(w * x, h * y, w * 0.07, h * 0.1);
}
function mosaic(g, w, h) {
  ground(g, w, h, '#b7b9b1'), arched(g, 3, 3, w - 6, h - 3), (g.fillStyle = '#3a3228'), g.fill(), (g.strokeStyle = '#8f7440'), (g.lineWidth = 5), g.stroke();
  g.save(), g.clip(); for (let k = 0; k < 150; k++) (g.fillStyle = ['#c59a3a', '#8b6a2a', '#5c6a5c', '#d8b65a'][k % 4]), g.fillRect(w * (0.2 + 0.6 * ((k * 0.618) % 1)), h * (0.34 + 0.34 * ((k * 0.377) % 1)), 9, 5); g.restore();
}
function tiles(g, w, h) { ground(g, w, h, '#9c5f45'); for (let x = 0; x < w; x += 10) (g.fillStyle = '#74432f'), g.fillRect(x, 0, 3, h), (g.fillStyle = '#b97a5c'), g.fillRect(x + 5, 0, 3, h); (g.fillStyle = 'rgba(60,30,20,.35)'); for (let y = 0; y < h; y += 14) g.fillRect(0, y, w, 2); }
const greek = (g, w, h) => { ground(g, w, h, '#2f5fa5'); (g.fillStyle = '#e9ecef'); for (let k = 1; k < 9; k += 2) g.fillRect((w * k) / 9, 0, w / 9, h); };
const eagle = (g, w, h) => { ground(g, w, h, '#d9ab2c'); (g.fillStyle = '#8f2430'), g.fillRect(0, 0, w * 0.3, h), g.fillRect(w * 0.45, h * 0.3, w * 0.35, h * 0.35); };

/** Three arches as slices of wall, narrower towards the springing so that no steps are seen, with the blue of their inner side under them. */
const R = 1.45, SPRING = 4.1, EAVE = 7.1;
const vaults = [2.8, 6.4, 10].flatMap((mid) => Array.from({ length: 22 }, (_, k) => {
  const [p, q] = [k, k + 1].map((i) => (Math.PI * i) / 22), a = -R * Math.cos(p), z = -R * Math.cos(q), y = SPRING + (R * (Math.sin(p) + Math.sin(q))) / 2;
  return [['P', mid + a, mid + z, y + 0.05, EAVE, -0.6, 0, CREAM], ['P', mid + a, mid + z, y, y + 0.05, -0.6, -0.01, BLUE]];
}).flat());

/** A gable towards the avenue in low steps, which the tiled slopes cover. */
const gable = (f, mid, half, y0, y1, o0, o1, n, edge) => Array.from({ length: n }, (_, k) => {
  const h = (y1 - y0) / n, w = half * (1 - (k + 0.5) / n), y = y0 + k * h, b = Math.min(edge, w);
  return [[f, mid - w, mid + w, y, y + h, o0, o1, SALMON], [f, mid - w - 0.1, mid - w + b, y, y + h, o1 - 0.2, o1 + 0.28, TRIM], [f, mid + w - b, mid + w + 0.1, y, y + h, o1 - 0.2, o1 + 0.28, TRIM]];
}).flat();

/** The open top of a tower: two arches with a column between them. */
const belfry = (a) => {
  const z = a + 4, mid = a + 2, B = -4.35, T = -0.35;
  return [
    ['F', a - 0.45, z + 0.45, 14.8, 15.12, B - 0.3, 0.4, TILE], ['F', a, z, 15.12, 15.4, B, T, SALMON],
    ...[[a, a + 0.7], [z - 0.7, z]].flatMap(([p, q]) => [['F', p, q, 15.4, 17.1, T - 0.7, T, SALMON], ['F', p, q, 15.4, 17.1, B, B + 0.7, SALMON]]),
    ['F', a, z, 17.75, 18.95, B, T, SALMON],
    ...[mid - 0.65, mid + 0.65].flatMap((c) => [-0.52, -0.31, -0.1, 0.1, 0.31, 0.52].map((d) => ['F', c + d - 0.11, c + d + 0.11, 17.1 + Math.sqrt(0.4225 - d * d) * 0.95, 17.75, B, T, SALMON])),
    ['F', a - 0.25, z + 0.25, 18.8, 18.97, B - 0.25, T + 0.3, TRIM],
    ...gable('F', mid, 2.15, 18.97, 19.7, B, T, 6, 0.6),
  ];
};
const handrail = (u) => [['P', u, u + 0.05, 1.2, 2.1, 0, 0.05, 0xe6e6e2], ['P', u, u + 0.05, 0, 1, 2.2, 2.25, 0xe6e6e2], ...Array.from({ length: 11 }, (_, k) => ['P', u, u + 0.05, 2.02 - k * 0.1, 2.12 - k * 0.1, 0.05 + k * 0.2, 0.25 + k * 0.2, 0xe6e6e2])];
const slope = (u, left, o0, o1) => ({ wall: 7, from: left ? [u, o0] : [u, o1], to: left ? [u, o1] : [u, o0] });

const church = {
  name: 'kifisias-h7 church', at: AT, seed: 25125, levels: 3, gf: EAVE, fh: 3.9, back: 0, first: 9, paint: SALMON, slab: [0.2, TRIM], worn: 0.2,
  ring: [[15.9, 20.6, 1], [-1.5, 12.9, 2], [-1.7, 13.5, 1], [-6.3, 11.5, 1], [-4.4, 7.2, 2], [-3.3, 7.7, 1], [0.8, -1.5, 2], [-0.4, -2, 1], [1.5, -6.2, 2], [6.1, -4.2, 2], [5.8, -3.5, 2], [23.3, 4.2, 2], [23.3, 13.2, 2], [20.5, 15.8, 2], [17.7, 16.7, 2], [18.4, 19.1, 2]],
  frames: {
    S: { wall: 0 }, C: { wall: 2 }, E: { wall: 3 }, M: { wall: 5 }, L: { wall: 7 }, G: { wall: 8 }, F: { wall: 7, from: [0, 0], to: [19.38, 0] }, P: { wall: 7, from: [3.3, 1.5], to: [16.1, 1.5] },
    J: { wall: 4 }, K: { wall: 6 }, sl: { wall: 0, from: [6.75, -5], to: [6.75, 0.3] }, sr: { wall: 0, from: [15.25, 0.3], to: [15.25, -5] },
    nl: slope(4.4, true, -18, -0.8), nr: slope(14.98, false, -18, -0.8), al: slope(-0.05, true, -4.6, 0), ar: slope(4.65, false, -4.6, 0), bl: slope(14.75, true, -4.6, 0), br: slope(19.45, false, -4.6, 0),
  },
  storeys: { 0: [[19.04, 'blind']], 2: [[4.94, 'blind']], 3: [[4.7, 'blind']], 5: [[9.98, 'blind']], 7: [[4.66, 'blind']], 8: [[5.03, 'blind']] },
  plain: [
    ...['S', 'C', 'E', 'L', 'G'].flatMap((f) => [[f, 0, null, -0.8, 1, 0, MARBLE], [f, 0, null, 1, 3.7, 0, SAND], [f, 0, null, 3.7, EAVE, 0, SALMON]]),
    ...['M', 'J', 'K'].map((f) => [f, 0, null, -0.8, EAVE, 0, 0xb7b9b1]),
  ],
  boxes: [
    ...Array.from({ length: 8 }, (_, k) => ['P', -0.05 - 0.2 * k, 12.85 + 0.2 * k, -0.8, 1.2 - 0.15 * k, -2.68, 0.1 + 0.3 * k, k % 2 ? 0xcfccc3 : MARBLE]),
    ['P', 0, 1.35, 1.2, EAVE, -1.6, 0, CREAM], ['P', 11.45, 12.8, 1.2, EAVE, -1.6, 0, CREAM], ['P', 1.35, 1.38, 1.2, SPRING, -1.5, -0.01, BLUE], ['P', 11.42, 11.45, 1.2, SPRING, -1.5, -0.01, BLUE],
    ...[4.6, 8.2].flatMap((u) => [['P', u - 0.35, u + 0.35, SPRING, EAVE, -0.6, 0, CREAM], ['P', u - 0.48, u + 0.48, 3.8, SPRING, -0.7, 0.08, MARBLE], ['P', u - 0.38, u + 0.38, 3.55, 3.8, -0.62, 0.02, MARBLE]]),
    ...vaults,
    ['P', 0, 12.8, EAVE, 7.2, -2.68, 0, CREAM], ['P', -0.25, 13.05, 6.95, 7.12, -1.4, 0.35, TRIM], ...[0, 1, 2].map((k) => ['P', 0, 12.8, 7.2 + 0.2 * k, 7.4 + 0.2 * k, -2.66, -0.95 - 0.75 * k, CREAM]),
    ...gable('F', 9.69, 5, 14.9, 17.7, -17.8, -1.22, 20, 0.8), ...gable('S', 11, 4, 14.9, 17.2, -5, 0.01, 14, 0.7), ...belfry(0.3), ...belfry(15.1), ...handrail(4.6), ...handrail(8.2),
    ['S', 0, 19.04, 14.6, 14.95, 0, 0.35, TILE], ['L', 1, 1.05, 0, 3.2, 0.3, 0.35, 0xdedede], ['E', 3.2, 3.25, 0, 3.2, 0.3, 0.35, 0xdedede],
  ],
  rounds: [['P', 4.6, -0.3, 0.32, 1.2, 3.56, MARBLE], ['P', 8.2, -0.3, 0.32, 1.2, 3.56, MARBLE], ...[2.3, 17.1].map((u) => ['F', u, -0.55, 0.12, 15.4, 17.15, MARBLE]),
    ['F', 9.69, -11, 3.5, 14.9, 18.3, SALMON], ['F', 9.69, -11, 3.85, 18.3, 18.5, TILE], ...[[3.4, 18.5], [2.9, 18.85], [2.1, 19.2], [1.1, 19.5]].map(([q, y]) => ['F', 9.69, -11, q, y, y + 0.35, TILE])],
  rails: [['L', 0, 2.6, 0.3, 1, 1.3, 'bars', IRON], ['C', 0.6, 4.9, 0, 0.95, 1.7, 'bars', IRON], ['F', 16.4, 19.6, 0, 0.95, 4.3, 'bars', IRON], ['F', 0.7, 3.9, 15.4, 0.8, -0.6, 'bars', IRON], ['F', 15.5, 18.7, 15.4, 0.8, -0.6, 'bars', IRON]],
  boards: [
    ['M', 0.02, 9.96, 7.9, 14.9, 0.04, 'five'], ['L', 1.2, 2.2, 4, 11.9, 0.05, 'slit'], ['E', 2.5, 3.5, 4, 11.9, 0.05, 'slit'], ['C', 2, 3, 4, 11.9, 0.05, 'slit'],
    ...[4, 9, 14].map((u) => ['S', u, u + 1, 4, 11.9, 0.05, 'slit']),
    ['M', 1.05, 2.65, 1.2, 3.75, 0.05, 'grille'], ['M', 7.35, 8.95, 1.2, 3.75, 0.05, 'grille'], ['M', 3.7, 6.3, 1.2, 4.05, 0.05, 'middle'], ['M', 3.6, 6.4, 4.05, 5.6, 0.05, 'mosaic'],
    ['P', -0.25, 13.05, 7.12, 7.95, 0.38, 'tiles', 0, 3],
    ['nl', 0, 17.2, 14.92, 17.9, 0, 'tiles', 0, 5.29], ['nr', 0, 17.2, 14.92, 17.9, 0, 'tiles', 0, 5.29],
    ...['al', 'ar', 'bl', 'br'].map((f) => [f, 0, 4.6, 18.97, 19.84, 0, 'tiles', 0, 2.35]),
    ['sl', 0, 5.3, 14.92, 17.38, 0, 'tiles', 0, 4.25], ['sr', 0, 5.3, 14.92, 17.38, 0, 'tiles', 0, 4.25], ['E', 3.75, 4.05, 2.8, 3.1, 0.04, 'plate'], ['E', 4.2, 4.5, 2.8, 3.1, 0.04, 'plate'],
    ['L', 1.05, 1.4, 1.9, 3.1, 0.33, 'greek'], ['E', 3.25, 3.6, 1.9, 3.1, 0.33, 'eagle'],
  ],
  pictures: { five: [640, 448, five], slit: [80, 632, slit], grille: [165, 275, grille], middle: [286, 313, middle], mosaic: [286, 158, mosaic], tiles: [400, 100, tiles], greek: [36, 120, greek], eagle: [36, 120, eagle], plate: [40, 40, (g, w, h) => { ground(g, w, h, '#1f5fae'); (g.fillStyle = '#dfe7ef'); for (const y of [0.25, 0.5, 0.72]) g.fillRect(w * 0.15, h * y, w * 0.7, 3); }] },
  glows: [['P', 6.4, -1.4, 3, 3, 3, 1.2]],
  street: [['clear', 'F', 7, 6, 6, 'stuff'], ['clear', 'F', 13, 6, 5, 'stuff'], ['mulberry', 'F', 2.4, 8.1, 1], ['bollard', 'F', 15.2, 6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '29_19': { 25125: church } };
