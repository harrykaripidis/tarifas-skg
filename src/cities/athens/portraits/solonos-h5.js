// The publisher's house on Σόλωνος, on its corner. Measured on Mapillary 691668245184812, 629483401680045, 1574832236230109 and 2088774501304075 (November 2021), and on 1327590727649203 and 3162395597308286 for the colours.
// The photographs lie some 2 m beside the map, all of them the same way: the ring is the map's, and only the lengths along the fronts are theirs.
import { ground, says } from './draw.js';

const AT = [22, -794];
const PINK = 0xe9d0c1, CREAM = 0xe8e3d8, OCHRE = 0xd2bf92, STONE = 0xd8d0bd, IRON = 0x56615c, LEAF = 0x757c7a;
const F1 = 5.9, F2 = 11.5, TOP = 17.1;

/** Words where they hang, in metres from the left end, on the colour of the frieze. */
const letters = (wide, words) => (g, w, h) => {
  ground(g, w, h, '#c3b189'); const m = w / wide;
  for (const [text, a, z, size] of words) says(g, text, ((a + z) / 2) * m + 1.5, h * 0.54 + 2, (z - a) * m, 'slab', h * size, 'rgba(120,98,60,.45)'), says(g, text, ((a + z) / 2) * m, h * 0.54, (z - a) * m, 'slab', h * size, '#39322a');
};
/** Shop door behind its lattice shutter, with rows of books. */
const lattice = (books) => (g, w, h) => {
  ground(g, w, h, '#1b1614'); (g.fillStyle = '#4a2620'); for (const x of [0, 0.47, 0.94]) g.fillRect(w * x, 0, w * 0.06, h); g.fillRect(0, h * 0.24, w, h * 0.025);
  const cols = ['#85763a', '#7a3a2e', '#938d80', '#42545c', '#8a5d30', '#5f6848'];
  for (let r = 0; r < books; r++) for (let k = 0; k < 4; k++) (g.fillStyle = cols[(r * 5 + k * 3) % 6]), g.fillRect(w * (0.2 + 0.16 * k), h * (0.5 + 0.075 * r), w * 0.12, h * 0.055);
  (g.strokeStyle = 'rgba(150,120,105,.42)'), (g.lineWidth = 1), g.beginPath();
  for (let x = -h; x < w; x += 9) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h);
  g.stroke(), (g.fillStyle = '#6b5a4e'), g.fillRect(0, h - 7, w, 7);
};
const planks = (col, dark, n, flat) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); if (flat) for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 2); else for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 1, 0, 2, h); };

/** Two glazed leaves and a light over them: the windows of the flats are too low for these storeys. */
const french = (curtain) => (g, w, h) => {
  ground(g, w, h, '#d9d6cd');
  for (const [x, y, a, b] of [[0.08, 0.04, 0.84, 0.2], [0.08, 0.28, 0.37, 0.48], [0.55, 0.28, 0.37, 0.48]]) { const f = g.createLinearGradient(0, h * y, w, h * (y + b)); f.addColorStop(0, '#566068'), f.addColorStop(1, '#22282c'), (g.fillStyle = f), g.fillRect(w * x, h * y, w * a, h * b); if (curtain && b > 0.3) (g.fillStyle = 'rgba(225,222,212,.5)'), g.fillRect(w * x, h * y, w * a * 0.6, h * b); }
  (g.fillStyle = '#b5b1a7'), g.fillRect(w * 0.12, h * 0.81, w * 0.3, h * 0.13), g.fillRect(w * 0.58, h * 0.81, w * 0.3, h * 0.13), g.fillRect(w * 0.49, h * 0.26, 2, h * 0.74);
};

/** A tall window: moulded frame, and the leaves of its shutters folded out. */
const tall = (f, c, y, k) => ({
  board: [f, c - 0.62, c + 0.62, y, y + 3.02, 0.04, `solonos-h5 window ${(k + Math.round(c)) % 2}`],
  boxes: [[f, c - 0.85, c + 0.85, y + 3.02, y + 3.24, 0, 0.16, CREAM], [f, c - 0.82, c - 0.62, y, y + 3.02, 0, 0.08, CREAM], [f, c + 0.62, c + 0.82, y, y + 3.02, 0, 0.08, CREAM], [f, c - 0.62, c - 0.54, y + 0.05, y + 2.95, 0.05, 0.36, LEAF], [f, c + 0.54, c + 0.62, y + 0.05, y + 2.95, 0.05, 0.36, LEAF]],
});
const windows = [
  ...[2, 4.7, 7.25, 9.85, 12.6].flatMap((c) => [tall('N', c, 6.5, 1), tall('N', c, 12.1, 2)]), tall('N', 17.3, 12.1, 2),
  ...[2, 6.2, 9, 11.9].flatMap((c) => [tall('W', c, 6.5, 1), tall('W', c, 12.1, 2)]),
];
/** Balcony on consoles, with an iron railing round it. */
const balcony = (f, a, z, y, o, feet) => ({
  boxes: [[f, a, z, y - 0.2, y, 0, o, CREAM], ...feet.flatMap((u) => [[f, u - 0.13, u + 0.13, y - 0.55, y - 0.2, 0, o * 0.8, CREAM], [f, u - 0.12, u + 0.12, y - 0.95, y - 0.55, 0, o * 0.4, CREAM]])],
  rail: [f, a + 0.04, z - 0.04, y, 1.05, o - 0.05, 'ornate', IRON],
});
const balconies = [
  balcony('N', 3.2, 11.5, 6.4, 1, [3.5, 6, 8.5, 11.2]), balcony('N', 1, 3, 12, 0.75, [1.2, 2.8]), balcony('N', 5.6, 8.9, 12, 1.05, [5.9, 8.6]), balcony('N', 11.6, 13.6, 12, 0.75, [11.8, 13.4]),
  balcony('W', 4.9, 13.4, 6.4, 1, [5.2, 7.7, 10.4, 13.1]), balcony('W', 5.2, 7.2, 12, 0.75, [5.4, 7]), balcony('W', 10.9, 12.9, 12, 0.75, [11.1, 12.7]),
];
const long = { N: 19.88, W: 14.15 };
const band = (f, y0, y1, o, col) => [f, 0, long[f], y0, y1, 0, o, col];
const pillars = (f, us, y0, y1, o, col, w = 0.6) => us.map((u) => [f, u, u + w, y0, y1, 0, o, col]);
/** The clay leaves on the edge of the roof, that make its comb against the sky. */
const comb = (f) => Array.from({ length: Math.floor(long[f] / 0.46) }, (_, k) => [f, 0.12 + k * 0.46, 0.34 + k * 0.46, TOP + 0.45, TOP + 0.75, 0.68, 0.76, 0xa98f7e]);

const livani = {
  name: 'solonos-h5 publisher', at: AT, seed: 23682, levels: 3, gf: F1, fh: 5.6, back: 0, first: 1, paint: PINK, slab: [0.2, CREAM], worn: { N: 0.25, W: 0.3 },
  ring: [[9.1, -14.7, 0], [8.2, -16.1, 0], [11.8, -18.4, 0], [20.4, -5.1, 1], [3.7, 5.6, 1], [-4, -6.3, 0]],
  frames: { N: { wall: 3 }, W: { wall: 4 }, L: { wall: 3, from: [15.3, 0], to: [16.3, 1] }, M: { wall: 3, from: [16.3, 1], to: [18.4, 1] }, R: { wall: 3, from: [18.4, 1], to: [19.4, 0] } },
  storeys: { 3: [[19.88, 'blind']], 4: [[14.15, 'blind']] },
  plain: [['N', 0, null, -0.8, F1, 0, OCHRE, 0.25], ['W', 0, null, -0.8, F1, 0, OCHRE, 0.25], ...['L', 'M', 'R'].map((f) => [f, 0, null, 5.8, 11.3, 0, CREAM])],
  boxes: [
    ...windows.flatMap((w) => w.boxes), ...balconies.flatMap((b) => b.boxes),
    ...['N', 'W'].flatMap((f) => [band(f, 4.25, 4.45, 0.2, STONE), band(f, 5.65, 5.95, 0.24, STONE), band(f, 10.35, 10.5, 0.13, CREAM), band(f, 11.3, 11.6, 0.26, CREAM), band(f, 16.1, 16.3, 0.14, CREAM), band(f, 16.75, TOP, 0.45, CREAM), band(f, TOP, TOP + 0.45, 0.8, 0xc9c3b8), ...comb(f)]),
    ...pillars('N', [0, 3.05, 5.7, 8.25, 10.9, 14.2], 5.95, 16.1, 0.09, CREAM), ...pillars('W', [4.3, 7.3, 10.1, 13.5], 5.95, 16.1, 0.09, CREAM),
    ...pillars('N', [0, 2.8, 13.75], -0.8, 4.25, 0.12, STONE), ...pillars('N', [5.55, 8.15, 10.85], -0.8, 3.85, 0.16, STONE, 0.72), ['N', 3.4, 13.75, 3.85, 4.25, 0, 0.18, STONE],
    ...pillars('W', [7.5, 10, 13.5], -0.8, 4.25, 0.14, STONE), ['W', 8.1, 13.5, 3.9, 4.25, 0, 0.12, STONE],
    ['W', 0.3, 1.25, -0.8, 3.45, 0, 0.18, STONE], ['W', 2.75, 3.6, -0.8, 3.45, 0, 0.18, STONE], ['W', 0.15, 3.75, 3.45, 4.1, 0, 0.3, STONE], ['W', 1.25, 2.75, -0.8, 0.2, 0, 0.3, 0xbdb6a6],
    ['W', 4.9, 5.1, 0.85, 4.1, 0, 0.1, STONE], ['W', 6.75, 6.95, 0.85, 4.1, 0, 0.1, STONE], ['W', 4.9, 6.95, 4.1, 4.24, 0, 0.12, STONE], ['W', 4.85, 7, 0.7, 0.85, 0, 0.16, STONE],
    ['W', 1.3, 1.75, 4.85, 5.3, 0, 0.03, 0x3a342e], ['W', 2.15, 2.6, 4.85, 5.3, 0, 0.03, 0x3a342e],
    ['N', 16.2, 16.4, -0.8, 2.75, 0, 0.12, STONE], ['N', 18.2, 18.4, -0.8, 2.75, 0, 0.12, STONE], ['N', 16.1, 18.5, 2.75, 2.95, 0, 0.2, STONE],
    ...['L', 'M', 'R'].flatMap((f) => { const e = f === 'M' ? 2.1 : 1.41; return [[f, 0, e, 5.8, 6.1, 0, 0.14, STONE], [f, 0, e, 11.05, 11.4, 0, 0.18, STONE]]; }),
    ['N', 15.9, 18.8, 5.45, 5.8, 0, 0.65, STONE], ['N', 16.4, 18.3, 5.1, 5.45, 0, 0.35, STONE],
    ['W', 0.1, 4.4, TOP, 20.2, -4.6, -0.04, PINK], ['W', 0, 4.5, 20.2, 20.5, -4.7, 0.15, CREAM],
  ],
  floors: [['N', [[15.3, 0], [16.3, 1], [18.4, 1], [19.4, 0]], 5.8, false, STONE], ['N', [[15.3, 0], [16.3, 1], [18.4, 1], [19.4, 0]], 11.38, true, STONE]],
  rails: balconies.map((b) => b.rail),
  boards: [
    ...windows.map((w) => w.board), ['L', 0.3, 1.1, 6.9, 10.3, 0.04, 'solonos-h5 window 0'], ['M', 0.45, 1.65, 6.9, 10.3, 0.04, 'solonos-h5 window 1'], ['R', 0.3, 1.1, 6.9, 10.3, 0.04, 'solonos-h5 window 0'], ['W', 1.6, 2.7, 17.9, 19.6, 0, 'solonos-h5 window 1'],
    ['N', 0.1, 11.6, 4.5, 5.6, 0.04, 'solonos-h5 long'], ['W', 2.75, 13.4, 4.5, 5.6, 0.04, 'solonos-h5 side'],
    ['N', 3.95, 5.5, 0.1, 3.84, 0.05, 'solonos-h5 bare'], ['N', 6.35, 8.1, 0.1, 3.84, 0.05, 'solonos-h5 books'], ['N', 8.95, 10.8, 0.1, 3.84, 0.05, 'solonos-h5 books'], ['N', 11.65, 13.5, 0.1, 3.84, 0.05, 'solonos-h5 books'],
    ['W', 5.1, 6.75, 0.85, 4.1, 0.05, 'solonos-h5 bare'], ['W', 8.65, 9.85, 0.1, 3.88, 0.05, 'solonos-h5 bare'], ['W', 10.75, 13.1, 0.1, 3.88, 0.05, 'solonos-h5 books'],
    ['W', 1.27, 2.73, 0.2, 3.44, 0.05, 'solonos-h5 red'], ['N', 16.4, 18.2, 0, 2.74, 0.05, 'solonos-h5 white'],
  ],
  pictures: {
    'solonos-h5 window 0': [100, 242, french(false)], 'solonos-h5 window 1': [100, 242, french(true)],
    'solonos-h5 long': [690, 66, letters(11.5, [['ΕΚΔΟΤΙΚΟΣ', 0.1, 3.05, 0.5], ['ΟΙΚΟΣ', 3.5, 5.05, 0.5], ['Α.Α.', 6.4, 7.75, 0.72], ['ΛΙΒΑΝΗ', 8.35, 11.1, 0.72]])],
    'solonos-h5 side': [640, 66, letters(10.65, [['ΕΚΔΟΤΙΚΟΣ', 0.1, 3, 0.5], ['ΟΙΚΟΣ', 3.5, 5.05, 0.5], ['Α.Α.', 5.8, 7.1, 0.72], ['ΛΙΒΑΝΗ', 7.75, 10.4, 0.72]])],
    'solonos-h5 bare': [170, 380, lattice(0)], 'solonos-h5 books': [180, 380, lattice(5)], 'solonos-h5 red': [146, 320, planks('#54281e', '#3a1812', 0, true)], 'solonos-h5 white': [180, 270, planks('#d3d0c8', '#a19d94', 7, false)],
  },
  street: [4.9, 6.7, 8.5, 10.2, 12.1].map((u) => ['bollard', 'W', u, 1.9]),
};

export const PORTRAITS = { '18_23': { 23682: livani } };
