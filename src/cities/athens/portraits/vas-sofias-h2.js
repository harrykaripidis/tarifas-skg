// Forecourt of the Alexandra maternity hospital, off Βασιλίσσης Σοφίας. Measured on Mapillary 933261694053921, 701098364237442 and 465113908599590 (December 2021).
// The map gives four storeys; the photographs show six rows of windows on both wings, and about 22 m to the eaves.
import { BIG, OFFICE, WINDOW, ground, plate, says } from './draw.js';

const AT = [1808, -498];
const PEACH = 0xd8cab6, EDGE = 0xcdbfa9, SLAB = 0xb7afa2, IRON = 0x2f3a36, STEEL = 0xd6d0c4, GF = 3.7, FH = 3.65, TOP = 21.95;
const LONG = [12.99, 26.65, 12.19, 6.41, 2.76, 6.41, 3.26, 6.06, 2.38, 8.55, 17.73, 17.86, 7.45, 17.43, 13.38, 14.55, 8.23, 14.23, 12.99, 17.26, 7.96, 16.01, 13.06, 16.47, 2.5, 3.66, 4.86, 3.8, 3.98, 4.5, 3.59, 9.29, 18.1, 46.96, 14.61, 29.62, 27.6, 32.09, 13.06, 26.47, 17.81, 26.28];
const upper = [0, 1, 2, 3, 4].map((k) => GF + FH * k);

// Where a balcony is, its window is a door.
const COLS = { W0: [6.9, 9], W38: [7, 8.9], W39: [2.2, 5, 9.7, 12.4, 16.1, 18.7, 22.4], W40: [2, 4.8, 7.6, 10.4, 13.2], W41: [4.4, 7.2, 9.7, 12.4, 14.9, 17.3, 20.3, 23.1] };
const BALCONIES = [['W39', 8.5, 14, 1.4], ['W39', 21.1, 23.7, 1.2], ['W41', 3.2, 5.5, 1.2], ['W41', 8.4, 10.7, 1.2], ['W41', 16.1, 18.6, 1.2]];
const door = (f, u) => BALCONIES.some(([g, a, z]) => g === f && u > a && u < z);
// Pictures, since the window of the game sits small in a wide pane and these stand too close together for that.
const windows = Object.entries(COLS).flatMap(([f, cols], n) => cols.flatMap((u, c) => [-1, 0, 1, 2, 3, 4].map((k) => {
  const y = k < 0 ? 0 : upper[k], tall = k >= 0 && door(f, u), lit = (n * 5 + c * 3 + k * 7 + 7) % 6 === 0 ? 0.2 : 0;
  return [f, u - 0.75, u + 0.75, y + (tall ? 0.2 : k < 0 ? 1.5 : 1.2), y + (k < 0 ? 3.4 : 3.1), 0.05, tall ? 'vas-sofias-h2 door' : 'vas-sofias-h2 window', lit];
})));
const sills = Object.entries(COLS).flatMap(([f, cols]) => cols.flatMap((u) => [1.38, ...(door(f, u) ? [] : upper.map((y) => y + 1.08))].map((y) => [f, u - 0.85, u + 0.85, y, y + 0.12, 0, 0.16, EDGE])));

// Wings that no photograph shows keep the windows of the game, without the awnings of a block of flats.
const HAND = [0, 38, 39, 40, 41], REST = [1, 2, 3, 5, 7, 9, 33, 34];

const casement = (foot) => (g, w, h) => {
  ground(g, w, h, '#ddd5c6'), (g.fillStyle = '#f1efe8'), g.fillRect(w * 0.08, w * 0.08, w * 0.84, h - w * 0.08);
  const top = h - foot, over = w * 0.4;
  for (const x of [0.14, 0.53]) for (const [y, z] of [[w * 0.14, over], [over + w * 0.06, top - w * 0.06]]) { const f = g.createLinearGradient(0, y, w * 0.3, z); f.addColorStop(0, '#6f8088'), f.addColorStop(1, '#2b343a'), (g.fillStyle = f), g.fillRect(w * x, y, w * 0.33, z - y); }
};
function flag(g, w, h) {
  for (let k = 0; k < 9; k++) (g.fillStyle = k % 2 ? '#e9edf2' : '#1f4fa8'), g.beginPath(), g.moveTo(0, (h * (k - 0.6)) / 8), g.lineTo(w, (h * (k + 0.4)) / 8), g.lineTo(w, (h * (k + 1.4)) / 8), g.lineTo(0, (h * (k + 0.4)) / 8), g.fill();
  (g.fillStyle = 'rgba(10,20,60,.28)'), g.fillRect(w * 0.55, 0, w * 0.2, h);
}
function blade(g, w, h) {
  ground(g, w, h, '#5d5f5c'), (g.fillStyle = '#eceae2'), g.fillRect(w * 0.05, h * 0.05, w * 0.9, h * 0.36), (g.fillStyle = '#26282a'), g.fillRect(w * 0.07, h * 0.47, w * 0.86, h * 0.45);
  says(g, 'ΝΟΣΟΚΟΜΕΙΟ', w * 0.42, h * 0.14, w * 0.68, 'plain', h * 0.14, '#24272b'), says(g, 'ΑΛΕΞΑΝΔΡΑ', w * 0.42, h * 0.31, w * 0.68, 'plain', h * 0.15, '#24272b');
}
function shutter(g, w, h) { ground(g, w, h, '#a39c8b'), (g.fillStyle = '#6f695c'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); }
function stairs(g, w, h) {
  ground(g, w, h, '#c9c3b6'); const n = 4, m = 22;
  for (let a = 0; a < n; a++) for (let b = 0; b < m; b++) (g.fillStyle = (a * 3 + b * 5) % 7 < 2 ? '#56646b' : '#343d43'), g.fillRect((w * a) / n + 2, (h * b) / m + 2, w / n - 4, h / m - 4);
}

const hospital = {
  name: 'vas-sofias-h2 alexandra', at: AT, seed: 16604, levels: 6, gf: GF, fh: FH, back: 0, first: 1, paint: PEACH, slab: [0.18, SLAB],
  flats: { rail: 'bars', iron: 0xb9b3a6, cloth: false },
  ring: [[33.9, -24.5, 1], [44.5, -17, 1], [28.9, 4.6, 1], [38.8, 11.7, 1], [35.1, 16.9, 2], [37.3, 18.5, 1], [33.6, 23.7, 2], [36.3, 25.6, 1], [32.7, 30.5, 2], [34.7, 31.9, 1], [29.7, 38.8, 2], [15.2, 28.5, 2], [25.6, 14, 2], [19.6, 9.7, 2],
    [9.4, 23.9, 2], [-1.5, 16.1, 2], [7, 4.3, 2], [0.3, -0.5, 2], [-8, 11.1, 2], [-18.6, 3.5, 2], [-8.5, -10.5, 2], [-15, -15.1, 2], [-24.3, -2.1, 2], [-35, -9.7, 2], [-25.4, -23.1, 2], [-27.4, -24.5, 2], [-29.5, -21.5, 2], [-33.5, -24.4, 2],
    [-31.3, -27.4, 2], [-34.5, -29.8, 2], [-37.1, -26.1, 2], [-34.2, -24, 2], [-39.6, -16.5, 2], [-54.4, -27, 1], [-27, -65.1, 1], [-15.1, -56.6, 2], [-32.4, -32.6, 0], [-9.9, -16.6, 2], [8.8, -42.6, 1], [19.5, -35, 2], [4, -13.5, 1], [18.5, -3.2, 2]],
  // G is the line of the fence between the two wings, K the glazed side of the gatehouse, B the two faces of the sign that hangs across the pavement.
  frames: { ...Object.fromEntries(LONG.map((_, k) => [`W${k}`, { wall: k }])), G: { wall: 0, from: [13, -1], to: [30.8, -1] }, K: { wall: 0, from: [21.4, -1], to: [21.4, -4] }, B: { wall: 38, from: [0.15, 0.15], to: [0.15, 1.5] }, C: { wall: 38, from: [0.33, 1.5], to: [0.33, 0.15] } },
  storeys: Object.fromEntries([...HAND.map((k) => [k, [[LONG[k], 'blind']]]), ...REST.map((k) => [k, [[LONG[k], 'flats']]])]),
  plain: LONG.map((_, k) => [`W${k}`, 0, null, -0.8, GF, 0, PEACH]),
  panes: [...REST.map((k) => { const n = Math.max(1, Math.round(LONG[k] / 3.2)); return [`W${k}`, 0.8, LONG[k] - 0.8, 1.3, 3.1, 0.04, WINDOW, 0, n, 0]; }),
    ['G', 6.9, 8.3, 0.9, 2.5, 0.04, BIG, OFFICE], ['K', 0.15, 2.7, 0.9, 2.5, 0.04, BIG, OFFICE]],
  boxes: [
    ...sills,
    ...BALCONIES.flatMap(([f, a, z, o]) => [...upper.map((y) => [f, a, z, y, y + 0.18, 0, o, SLAB]), [f, z - 0.12, z, -0.5, TOP - 0.8, o - 0.12, o, STEEL], [f, a, a + 0.12, -0.5, TOP - 0.8, o - 0.12, o, STEEL]]),
    ...HAND.map((k) => [`W${k}`, 0, LONG[k], TOP, TOP + 0.22, -0.2, 0.22, 0x8d7c6a]),
    ['W39', 17.35, 17.55, -0.5, TOP, 0, 0.18, 0xd6c7ae], ['W41', 13.55, 13.75, -0.5, TOP, 0, 0.18, 0xd6c7ae],
    ['G', 0, 4.5, -0.8, 0.5, -0.18, 0.18, 0xa59d8f], ['G', 12.6, 17.8, -0.8, 0.5, -0.18, 0.18, 0xa59d8f],
    ['G', 0.1, 0.45, -0.8, 2.6, -0.17, 0.2, IRON], ['G', 8.95, 9.3, -0.8, 2.6, -0.17, 0.2, IRON], ['G', 12.25, 12.6, -0.8, 2.6, -0.17, 0.2, IRON],
    ['G', 4.6, 8.4, -0.8, 2.65, -3, 0, 0xcfc0a6], ['G', 4.1, 8.85, 2.65, 3.05, -7, 0.5, 0xc9b79c],
    ['G', 12, 12.13, 0.6, 5.8, 0.25, 0.38, 0xe4e0d6], ['G', 11.9, 12.22, -0.5, 0.9, 0.2, 0.5, 0x8b8d8a],
    ['B', 0, 1.35, 3.2, 4.5, -0.16, -0.02, 0x5d5f5c], ['W38', 0.2, 0.28, 4.55, 4.63, 0, 1.6, 0x4b4d4b],
    ['W38', 1.7, 2.3, 0.1, 1.35, 0.08, 0.5, 0xd99a1c], ['W39', 24.95, 25, 2.7, 5.5, 0.25, 0.3, 0x3f4144],
  ],
  rounds: [...[0.28, 9.12, 12.42].map((u) => ['G', u, 0, 0.2, 2.63, 2.98, 0xeeece4]), ['W38', 0.7, 0.4, 0.22, -0.3, 1, 0x26282a], ['W38', 1.25, 0.4, 0.22, -0.3, 1, 0x26282a]],
  rails: [...BALCONIES.flatMap(([f, a, z, o]) => upper.map((y) => [f, a, z, y + 0.18, 0.95, o - 0.05, 'bars', 0xb9b3a6])), ['G', 0.45, 4.5, 0.5, 2.05, 0, 'bars', IRON], ['G', 12.6, 17.75, 0.5, 2.05, 0, 'bars', IRON]],
  street: [['clear', 'W39', 25.7, 10.9, 2, 'tree'], ['clear', 'W41', 0.7, 6.9, 2, 'tree'], ['orange', 'W40', 8, 13, 2.2]],
  boards: [...windows, ['B', 0, 1.35, 3.2, 4.5, 0.02, 'vas-sofias-h2 blade'], ['C', 0, 1.35, 3.2, 4.5, 0.02, 'vas-sofias-h2 blade'], ['G', 13, 14.5, 1.1, 2.1, 0.08, 'vas-sofias-h2 plaque'], ['W39', 25, 25.45, 3, 5.4, 0.28, 'vas-sofias-h2 flag'],
    ['G', 4.75, 6.75, 0, 2.5, 0.04, 'vas-sofias-h2 shutter'], ['W40', 14.9, 17.2, 6, 21, 0.05, 'vas-sofias-h2 stairs']],
  pictures: {
    'vas-sofias-h2 window': [150, 190, casement(0)], 'vas-sofias-h2 door': [150, 290, casement(60)],
    'vas-sofias-h2 blade': [176, 170, blade], 'vas-sofias-h2 flag': [54, 260, flag], 'vas-sofias-h2 shutter': [200, 250, shutter], 'vas-sofias-h2 stairs': [100, 640, stairs],
    'vas-sofias-h2 plaque': plate(210, 140, '#e9e7dd', [['Γ.Ν.Α. ΑΛΕΞΑΝΔΡΑ', 0.2, 'plain', 21, '#2b3238'], ['ΕΠΙΣΚΕΠΤΗΡΙΟ', 0.38, 'plain', 19, '#2b3238'], ['ΚΑΘΗΜΕΡΙΝΑ', 0.55, 'plain', 13, '#2b3238'], ['ΑΠΑΓΟΡΕΥΟΝΤΑΙ', 0.76, 'plain', 14, '#b0382f']]),
  },
};

export const PORTRAITS = { '25_24': { 16604: hospital } };
