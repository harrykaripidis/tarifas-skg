// The domed church on Καλλιρρόης at Πετμεζά. Measured on Mapillary 383919843857259, 518869096664509, 3278823472445808, 1695362670836613 and 1439600463204878 (July 2022).
// The map flattens the three apses into the walls and gives all of it one height: here the ring is only the high cross with its two towers, and the low corner blocks, apses, gables and domes are set against it.
const AT = [-435, 1159];
const PINK = 0xe6d0aa, PALE = '#e6d0aa', TRIM = 0xf0e6d2, TILE = 0xb0503a, TILE2 = 0x9c4230, JOINT = 0xcdb691, RED = '#8a1a2c';

// a runs across the nave from its south wall to the north, b from the west front to the east: the church stands askew to the map, and is symmetrical only in these.
const at = ([a, b, sort = 1]) => [+(0.4 - 0.311 * a + 0.953 * b).toFixed(2), +(0.3 - 0.953 * a - 0.311 * b).toFixed(2), sort];
const plan = [[-4.04, 17.55], [-4.04, 7.54], [0, 7.54], [0, 3.92], [-2.54, 3.92], [-2.54, 1.28], [0, 1.28], [0, 0], [9.97, 0], [9.97, 1.28], [12.5, 1.28], [12.5, 3.92], [9.97, 3.92], [9.97, 7.54], [14, 7.54], [14, 17.55], [9.97, 17.55], [9.97, 21.6], [0, 21.6], [0, 17.55]];
const long = plan.map(([a, b], k) => { const [c, d] = plan[(k + 1) % plan.length]; return Math.hypot(c - a, d - b); });
const walls = plan.map((_, k) => 'w' + k);

const EAVE = 12.5, RISE = 0.28, RUN = 0.49;
/** Steps under the slope of the tiles, for nothing here makes a triangle; the red pieces on the edge hide them. */
const gable = (f, wide, edge) => Array.from({ length: 10 }, (_, k) => {
  const y = EAVE + RISE * k, u = RUN * k, red = k % 2 ? TILE : TILE2;
  return [[f, u + RUN, wide - u - RUN, y - 0.01, y + RISE, -4, 0, PINK], ...(edge ? [[f, u - 0.1, u + RUN + 0.04, y - 0.06, y + RISE + 0.06, -0.2, 0.3, red], [f, wide - u - RUN - 0.04, wide - u + 0.1, y - 0.06, y + RISE + 0.06, -0.2, 0.3, red]] : [])];
}).flat();

// The real drum ends near 17.5 and its dome near 21: nothing of a portrait may stand more than 5 m above its walls, so both are pressed down here.
const DRUM = 15.55;
const dome = (f, u, o, r, y, high, a0, a1, steps, n) => Array.from({ length: steps }, (_, k) => [f, u, o, r * Math.cos((k / steps) * 1.45), y + high * Math.sin((k / steps) * 1.571), y + high * Math.sin(((k + 1) / steps) * 1.571), k % 2 ? TILE : TILE2, a0, a1, null, n]);
const R = 3.45;
const apse = (f, u) => [[f, u, 0, R, -0.8, 8.8, PINK, -90, 90, null, 20], [f, u, 0, R + 0.18, 8.7, 8.95, TRIM, -90, 90, null, 20], ...[0.9, 1.8, 2.7, 3.6, 4.5].map((y) => [f, u, 0, R + 0.015, y, y + 0.04, JOINT, -90, 90, null, 20]), ...dome(f, u, 0, R + 0.35, 8.95, 2.3, -90, 90, 8, 20)];
/** A flat place that touches the round wall of an apse, looking out at the given angle. */
const touch = (wall, u, deg, wide) => { const t = (deg * Math.PI) / 180, s = Math.sin(t), c = Math.cos(t), h = wide / 2; return { wall, from: [u + R * s - h * c, R * c + h * s], to: [u + R * s + h * c, R * c - h * s] }; };
const turret = (f, u) => [
  [f, u, -1.32, 1.25, 12.4, 13.2, PINK, 0, 360, null, 8], [f, u, -1.32, 1.36, 13.2, 13.35, TRIM, 0, 360, null, 8],
  ...Array.from({ length: 8 }, (_, k) => [f, u + 1.05 * Math.sin((k * Math.PI) / 4), -1.32 + 1.05 * Math.cos((k * Math.PI) / 4), 0.17, 13.35, 15, PINK, 0, 360, null, 6]),
  [f, u, -1.32, 0.38, 13.9, 14.6, 0x6b5a35, 0, 360, null, 8], [f, u, -1.32, 1.25, 14.9, 15.45, PINK, 0, 360, null, 8],
  ...[1.62, 1.25, 0.85, 0.45].map((r, k) => [f, u, -1.32, r, 15.45 + 0.33 * k, 15.78 + 0.33 * k, k % 2 ? TILE : TILE2, 0, 360, null, 8]),
];

const arch = (g, x, w, top, foot) => { g.beginPath(), g.moveTo(x, foot), g.lineTo(x, top + w / 2), g.arc(x + w / 2, top + w / 2, w / 2, Math.PI, 0), g.lineTo(x + w, foot), g.closePath(); };
const discs = (g, x, w, y0, y1, m) => { g.strokeStyle = '#c39b52', g.lineWidth = Math.max(1.5, m * 0.035); const r = w * 0.32, n = Math.max(1, Math.floor((y1 - y0) / (r * 2.4))); for (let k = 0; k < n; k++) { const y = y0 + ((k + 0.5) * (y1 - y0)) / n; g.beginPath(), g.arc(x + w / 2, y, r, 0, 7), g.moveTo(x + w / 2 - r, y), g.lineTo(x + w / 2 + r, y), g.moveTo(x + w / 2, y - r), g.lineTo(x + w / 2, y + r), g.stroke(); } };
/** The west front, or the piece of it that begins at u0, y0: its great arch goes up into the gable, so it takes two boards. */
const front = (u0, y0, high) => (g, w, h) => {
  const m = h / high, X = (u) => (u - u0) * m, Y = (y) => h - (y - y0) * m, A = (u, wide, foot, top, col) => { arch(g, X(u), wide * m, Y(top), Y(foot)), (g.fillStyle = col), g.fill(); };
  g.fillStyle = PALE, g.fillRect(0, 0, w, h);
  A(1.68, 6.6, 0, 13.2, '#bfa67e'), A(2, 6.28, 0, 12.95, '#ecd9b6');
  for (const [u, wide, top] of [[3.2, 0.95, 9.4], [4.46, 1.05, 11], [5.82, 0.95, 9.4]]) A(u - 0.1, wide + 0.2, 6.4, top + 0.12, '#cdb48c'), A(u, wide, 6.4, top, RED), A(u + 0.13, wide - 0.26, 6.55, top - 0.15, '#3a1c22'), discs(g, X(u), wide * m, Y(top - 0.3), Y(6.6), m);
  g.fillStyle = '#f3ead9'; for (const u of [4.2, 5.56]) g.fillRect(X(u), Y(9), 0.2 * m, 2.6 * m), g.fillRect(X(u - 0.07), Y(9.1), 0.34 * m, 0.2 * m); g.fillRect(X(2.9), Y(6.4), 4.17 * m, 0.2 * m);
  g.fillStyle = '#e9d6b3', g.fillRect(X(1.2), Y(5.3), 7.57 * m, 5.3 * m), (g.fillStyle = '#f0e6d2'), g.fillRect(X(1.1), Y(5.4), 7.77 * m, 0.22 * m);
  for (const u of [1.55, 4.0, 6.45]) A(u - 0.1, 2.17, 0, 4.75, '#f3ead9'), A(u, 1.97, 0, 4.65, '#8f7a62'), A(u + 0.3, 1.37, 0, 3.9, RED), (g.fillStyle = '#4e0f1b'), g.fillRect(X(u + 0.97), Y(3.8), 0.04 * m, 3.8 * m), discs(g, X(u + 0.32), 0.62 * m, Y(3.1), Y(0.3), m), discs(g, X(u + 1.03), 0.62 * m, Y(3.1), Y(0.3), m);
};
const grille = (g, w, h) => {
  g.fillStyle = PALE, g.fillRect(0, 0, w, h), arch(g, 0, w, 0, h), (g.fillStyle = '#bfa67e'), g.fill(), arch(g, w * 0.16, w * 0.76, w * 0.14, h - 6), (g.fillStyle = '#ebe7de'), g.fill();
  g.fillStyle = '#25282c'; for (let y = w * 0.6; y < h - w * 0.3; y += w * 0.55) g.beginPath(), g.arc(w * 0.54, y, w * 0.2, 0, 7), g.fill(); g.fillStyle = '#f0e6d2', g.fillRect(0, h - 6, w, 6);
};
const portal = (g, w, h) => { const m = w / 1.7; g.fillStyle = PALE, g.fillRect(0, 0, w, h), arch(g, 0, w, 0, h), (g.fillStyle = '#6d1322'), g.fill(), arch(g, w * 0.07, w * 0.86, w * 0.07, h), (g.fillStyle = RED), g.fill(); for (const x of [0.12, 0.52]) (g.fillStyle = '#35161c'), g.fillRect(w * x, h * 0.24, w * 0.36, h * 0.71), discs(g, w * x, w * 0.36, h * 0.25, h * 0.94, m); };
const lattice = (g, w, h) => { g.fillStyle = PALE, g.fillRect(0, 0, w, h), arch(g, 0, w, 0, h), (g.fillStyle = RED), g.fill(), arch(g, w * 0.13, w * 0.74, w * 0.13, h - w * 0.13), (g.fillStyle = '#4a4238'), g.fill(), discs(g, w * 0.1, w * 0.8, w * 0.4, h - w * 0.2, w); };
const tiles = (g, w, h) => { g.fillStyle = '#b0503a', g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 7) (g.fillStyle = '#83351f'), g.fillRect(x, 0, 2, h), (g.fillStyle = '#c9694d'), g.fillRect(x + 4, 0, 2, h); g.fillStyle = 'rgba(70,25,15,.35)'; for (let y = 9; y < h; y += 12) g.fillRect(0, y, w, 2); };

/** The low blocks in the corners of the cross: wall they lean on, and from where to where on it. */
const LOW = [['w2', 0, 3.62], ['w12', 0, 3.62], ['w16', 0.4, 4.05], ['w18', 0, 3.65]];
const church = {
  name: 'kallirois-h1 church', at: AT, seed: 5281, levels: 3, gf: 4.5, fh: 4, back: 0, first: 9, paint: PINK, slab: [0.2, TRIM],
  ring: plan.map(at),
  frames: {
    ...Object.fromEntries(walls.map((n, k) => [n, { wall: k }])),
    ...Object.fromEntries(LOW.map(([n, a, z]) => ['low' + n, { wall: +n.slice(1), from: [a, 3.63], to: [z, 3.63] }])),
    south: { wall: 2, from: [-4.3, 0], to: [18, 0] }, north: { wall: 12, from: [-14.4, 0], to: [7.9, 0] }, west: { wall: 1, from: [-14.4, 0], to: [4.4, 0] }, east: { wall: 19, from: [-0.4, 0], to: [18.4, 0] },
    fence: { wall: 2, from: [-16, 7.7], to: [8, 7.7] }, back: { wall: 14, from: [0, 5.5], to: [24, 5.5] },
    ...Object.fromEntries([['S', 0], ['N', 14], ['E', 17]].flatMap(([n, w]) => [-50, 0, 50].map((d) => [n + d, touch(w, 5, d, d ? 0.9 : 1.7)]))),
  },
  storeys: Object.fromEntries(long.map((l, k) => [k, [[+l.toFixed(2), 'blind']]])),
  plain: walls.map((n) => [n, 0, null, -0.8, 4.5, 0, PINK]),
  boxes: [
    ...gable('w7', 9.97, true), ...gable('w0', 10.01, true), ...gable('w14', 10.01, true), ...gable('w17', 9.97, false),
    ...LOW.flatMap(([n, a, z]) => [[n, a, z, -0.8, 9.8, 0, 3.63, PINK], [n, a - 0.02, z + 0.02, 9.7, 9.95, 0, 3.85, TRIM]]),
    ['w5', -0.1, 2.7, 12.35, 12.6, -2.7, 0.2, TILE], ['w9', -0.15, 2.65, 12.35, 12.6, -2.7, 0.2, TILE],
    ['w7', 0.8, 9.2, -0.8, 0.15, 0, 1.6, 0xd9d3c6], ['w7', 1.1, 8.9, 0.15, 0.3, 0, 0.9, 0xd9d3c6],
    ['w0', 3.9, 6.1, -0.8, 0.35, 3, 4.3, 0xd3ccbe], ['w14', 3.9, 6.1, -0.8, 0.35, 3, 4.5, 0xd3ccbe],
    ['fence', 0, 4.6, -0.8, 0.55, -0.12, 0.12, 0xcdbfae], ['fence', 7.3, 20.8, -0.8, 0.55, -0.12, 0.12, 0xcdbfae], ...[4.6, 7.0].map((u) => ['fence', u, u + 0.3, -0.8, 1.7, -0.17, 0.17, 0xddd2c2]),
  ],
  rounds: [
    ...apse('w0', 5), ...apse('w14', 5), ...apse('w17', 4.98), ...turret('w5', 1.27), ...turret('w9', 1.26),
    ['w0', 5, -9, 3.3, 12.5, DRUM, PINK, 0, 360, null, 24], ['w0', 5, -9, 3.5, DRUM - 0.1, DRUM + 0.15, TRIM, 0, 360, null, 24], ...dome('w0', 5, -9, 3.75, DRUM + 0.15, 1.75, 0, 360, 10, 24),
    ...[1.42, 3.87, 6.32, 8.6].map((u) => ['w7', u, 0.2, 0.14, 0.3, 3.4, 0xf3ead9, 0, 360, null, 10]),
  ],
  rails: [['fence', 0, 4.6, 0.55, 1.05, 0, 'bars', 0xe4e0d8], ['fence', 4.9, 7, 0.1, 1.5, 0, 'bars', 0xe4e0d8], ['fence', 7.3, 20.8, 0.55, 1.05, 0, 'bars', 0xe4e0d8], ['back', 0, 24, 0, 1.5, 0, 'bars', 0xe4e0d8], ['fence', 8, 20, 0, 0.95, 2.2, 'bars', 0x24402f]],
  boards: [
    ['w7', 0, 9.97, 0, 12.5, 0.03, 'front'], ['w7', 2.6, 7.4, 12.5, 13.3, 0.03, 'crown'],
    ['w5', 0.8, 1.75, 5, 10.3, 0.03, 'grille'], ['w9', 0.8, 1.75, 5, 10.3, 0.03, 'grille'],
    ...['S', 'N', 'E'].flatMap((n) => [[n + '-50', 0, 0.9, 4.9, 8.2, 0.04, 'grille'], [n + '50', 0, 0.9, 4.9, 8.2, 0.04, 'grille'], [n + '0', 0.4, 1.3, 4.9, 8.2, 0.04, 'grille']]),
    ['S0', 0, 1.7, 0.35, 4.3, 0.04, 'portal'], ['N0', 0, 1.7, 0.35, 4.3, 0.04, 'portal'],
    ...LOW.flatMap(([n]) => [['low' + n, 1.35, 2.25, 5.2, 8.6, 0.03, 'grille'], ['low' + n, 1.35, 2.25, 1.2, 3.6, 0.03, 'lattice']]),
    ['south', 0, 22.3, 12.3, 15.35, 0.35, 'tiles', 0, 5.34], ['north', 0, 22.3, 12.3, 15.35, 0.35, 'tiles', 0, 5.34], ['west', 0, 18.8, 12.3, 15.35, 0.35, 'tiles', 0, 5.34], ['east', 0, 18.8, 12.3, 15.35, 0.35, 'tiles', 0, 5.34],
    ...LOW.map(([n]) => ['low' + n, -0.1, 3.75, 9.95, 11.4, 0.3, 'tiles', 0, 3.9]),
  ],
  pictures: { front: [598, 750, front(0, 0, 12.5)], crown: [288, 48, front(2.6, 12.5, 0.8)], grille: [80, 340, grille], portal: [170, 395, portal], lattice: [90, 240, lattice], tiles: [616, 144, tiles] },
  street: [
    ['clear', 'w14', 6.4, 9.1, 2.5, 'tree'],
    ['mulberry', 'fence', 5.2, 1.5, 0.7], ['mulberry', 'fence', 8.4, 1.6, 0.7], ['mulberry', 'fence', 20.5, 1.4, 0.75], ['mulberry', 'w18', 1.2, 7.6, 1], ['mulberry', 'w18', 3.6, 5.6, 1],
    ['mulberry', 'back', 3.8, 0.8, 1], ['mulberry', 'back', 9.4, 0.8, 1.05], ['mulberry', 'back', -2, 1, 1], ['mulberry', 'back', 14.2, 0.9, 1],
    ['bush', 'w2', -13.4, 6.7, 0.5], ['bush', 'w2', -11.8, 6.7, 0.5],
  ],
};

export const PORTRAITS = { '16_31': { 5281: church } };
