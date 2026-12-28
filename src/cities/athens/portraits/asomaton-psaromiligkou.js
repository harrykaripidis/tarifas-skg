// Αγίων Ασωμάτων with Ψαρομηλίγκου. Mapillary 338983781631688, 723877082102193, 687833745816465, 593929875194959, 2035701169935321, 517783976553836, 3317765531828207 (April 2022), 895339991657995, 2371632869641436, 820785245620558 (August 2022).
// The camera of these photos hung lower than the straightened fronts assume: heights and widths read off them were taken at about 0.7.
// The map has a seven-storey block on two plots that in truth hold low old houses, and a school that reaches to the street where there is a walled yard.
import { BIG, OFFICE, ground, says } from './draw.js';

const AT = [-1312, -441];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** A painted name nobody can read: fat shapes that overlap, with an edge and a shine. */
const blobs = (g, x, y, w, h, fill, edge, seed, n = 4) => {
  const r = dice(seed), a = w / n; g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    const p = Array.from({ length: 9 }, (_, i) => { const t = (i / 9) * 6.283, m = i % 2 ? 0.62 + 0.3 * r() : 0.95; return [x + a * (k + 0.5) + Math.cos(t) * a * 0.62 * m, y + h / 2 + Math.sin(t) * h * 0.5 * m]; });
    g.beginPath(), p.forEach((q, i) => (i ? g.lineTo(...q) : g.moveTo(...q))), g.closePath();
    (g.fillStyle = fill), g.fill(), (g.strokeStyle = edge), (g.lineWidth = Math.max(1.6, h * 0.03)), g.stroke();
    g.beginPath(), g.moveTo(x + a * (k + 0.35), y + h * (0.35 + 0.2 * r())), g.lineTo(x + a * (k + 0.6), y + h * (0.45 + 0.25 * r())), g.stroke();
  }
  for (let k = 0; k < n * 2; k++) (g.fillStyle = 'rgba(245,245,250,.35)'), g.fillRect(x + w * r(), y + h * r(), a * 0.16, h * 0.04), (g.fillStyle = 'rgba(30,25,40,.3)'), g.fillRect(x + w * r(), y + h * r(), a * 0.2, h * 0.05);
};
/** A tall window with its shutters. */
const tall = (wall, leaf, dark) => (g, w, h) => {
  ground(g, w, h, wall), (g.fillStyle = dark), g.fillRect(w * 0.06, h * 0.03, w * 0.88, h * 0.94);
  for (const x of [0.09, 0.52]) slats(g, w * x, h * 0.05, w * 0.39, h * 0.9, leaf, dark, 6);
};
/** The same in glass. */
const glazed = (frame) => (g, w, h) => {
  ground(g, w, h, frame), (g.fillStyle = '#3c4a50');
  for (const x of [0.1, 0.54]) g.fillRect(w * x, h * 0.05, w * 0.36, h * 0.2), g.fillRect(w * x, h * 0.29, w * 0.36, h * 0.65);
  (g.fillStyle = 'rgba(215,220,215,.45)'), g.fillRect(w * 0.1, h * 0.3, w * 0.14, h * 0.63), g.fillRect(w * 0.76, h * 0.3, w * 0.14, h * 0.63);
};
const scrawl = (g, x, y, w, h, col, seed) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = Math.max(1.4, h * 0.07)), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 1; k < 12; k++) g.quadraticCurveTo(x + (w * (k - r())) / 12, y + h * r(), x + (w * k) / 12, y + h * r());
  g.stroke();
};
const slats = (g, x, y, w, h, col, dark, step = 5) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 2; k < y + h; k += step) g.fillRect(x, k, w, 1.6); };
const mesh = (g, x, y, w, h, col, step) => {
  g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1.1), g.beginPath();
  for (let k = x - h; k < x + w; k += step) g.moveTo(k, y), g.lineTo(k + h, y + h), g.moveTo(k + h, y), g.lineTo(k, y + h);
  g.stroke(), g.restore();
};

const PEACH = 0xf6e4c8, PINK = 0xd2a592, YELLOW = 0xdcc68c;
/** The old shops under the iron canopy: grey roller shutters with a box above, everything below the height of a hand painted over.
    doors: [metres from the left, metres wide, colour of what is sprayed on it] */
const shutters = (wide, doors, seed, foot = '#9a8784') => (g, w, h) => {
  const m = w / wide, Y = (y) => h - y * m, r = dice(seed); ground(g, w, h, '#ecd5b4');
  (g.fillStyle = foot), g.fillRect(0, Y(1.75), w, h), (g.fillStyle = 'rgba(90,70,95,.25)');
  for (let k = 0; k < 18; k++) g.fillRect(w * r(), Y(2 * r()), m * 0.8 * r(), m * 0.4);
  let left = 0;
  for (const [u, a, col] of [...doors, [wide, 0]]) {
    const gap = u - left;
    if (gap > 0.5) blobs(g, (left + 0.06) * m, Y(1.95), (gap - 0.12) * m, 1.7 * m, ['#a7a5a6', '#b3aeb0', '#9f8f95'][Math.floor(3 * r())], ['#8e2b3b', '#2d5f94', '#5b2440'][Math.floor(3 * r())], Math.floor(1 + 9e5 * r()), gap > 1.6 ? 3 : 2), scrawl(g, (left + 0.12) * m, Y(2.7), (gap - 0.25) * m, 0.5 * m, '#2f2a30', Math.floor(1 + 9e5 * r()));
    if (a) {
      (g.fillStyle = '#77757a'), g.fillRect((u - 0.12) * m, Y(3.62), (a + 0.24) * m, 3.7 * m), slats(g, u * m, Y(3.4), a * m, 3.4 * m, '#8d8a8c', '#686569', 4);
      (g.fillStyle = '#86848a'), g.fillRect((u - 0.18) * m, Y(3.95), (a + 0.36) * m, 0.5 * m), (g.fillStyle = '#5a585d'), g.fillRect((u - 0.18) * m, Y(3.47), (a + 0.36) * m, 2);
      if (col) blobs(g, (u + 0.05) * m, Y(2.05), (a - 0.1) * m, 1.85 * m, col, '#26222b', Math.floor(1 + 9e5 * r()), 2);
    }
    left = u + a;
  }
};
/** The low wing beside it. */
function wing(g, w, h) {
  ground(g, w, h, '#cf9f8d'), (g.fillStyle = '#a58688'), g.fillRect(0, h * 0.52, w, h);
  (g.fillStyle = '#8fc3d8'); for (const [x, y, r] of [[0.2, 0.3, 14], [0.82, 0.22, 17], [0.86, 0.42, 12], [0.3, 0.2, 10]]) g.beginPath(), g.arc(w * x, h * y, r, 0, 7), g.fill();
  blobs(g, w * 0.2, h * 0.2, w * 0.6, h * 0.32, '#b58ec4', '#2b6fa8', 77, 3);
  (g.fillStyle = '#8a2c62'), g.fillRect(0, h * 0.58, w, h * 0.42), blobs(g, w * 0.03, h * 0.6, w * 0.94, h * 0.38, '#a7a0ad', '#2a2430', 41, 4);
}
/** Two storeys below the yellow neighbour's door: the barred windows, one above the other, and the small door. */
function barred(g, w, h) {
  const m = w / 5.3, Y = (y) => h - y * m; ground(g, w, h, '#ecd5b4'), (g.fillStyle = '#9b8683'), g.fillRect(0, Y(1.8), w, h);
  blobs(g, 0.15 * m, Y(1.7), 1.3 * m, 1.3 * m, '#bdb9ba', '#2c2930', 91, 2), scrawl(g, 0.2 * m, Y(2.5), 1.4 * m, 0.6 * m, '#3d5a4c', 23), scrawl(g, 1.7 * m, Y(2.45), 1.5 * m, 0.4 * m, '#7a4b34', 63);
  for (const y of [0.8, 2.75]) { (g.fillStyle = '#3a3a3f'), g.fillRect(1.9 * m, Y(y + 1.35), 1.05 * m, 1.35 * m), (g.fillStyle = '#77747a'); for (let k = 0; k < 7; k++) g.fillRect((1.93 + 0.16 * k) * m, Y(y + 1.35), 2, 1.35 * m); }
  blobs(g, 3.05 * m, Y(1.95), 0.85 * m, 1.7 * m, '#9d9a9c', '#8e2b3b', 15, 1);
  (g.fillStyle = '#6d696c'), g.fillRect(4 * m, Y(2.9), 1.05 * m, 2.9 * m), slats(g, 4.08 * m, Y(2.15), 0.9 * m, 2.1 * m, '#7d797b', '#5c585a'), (g.fillStyle = '#4a2320'), g.fillRect(4.08 * m, Y(2.85), 0.9 * m, 0.55 * m);
}
function greenDoor(g, w, h) {
  ground(g, w, h, '#2f4a35'), (g.fillStyle = '#d7c795'), g.fillRect(w * 0.12, h * 0.03, w * 0.76, h * 0.17);
  (g.strokeStyle = '#22301f'), (g.lineWidth = 2); for (let k = 0; k < 6; k++) g.beginPath(), g.arc(w * (0.2 + 0.12 * k), h * 0.115, w * 0.06, 0, 7), g.stroke();
  for (const x of [0.12, 0.54]) (g.fillStyle = '#b9b489'), g.fillRect(w * x, h * 0.27, w * 0.34, h * 0.32), (g.strokeStyle = '#1e2c20'), g.strokeRect(w * (x + 0.09), h * 0.29, w * 0.16, h * 0.28), (g.fillStyle = '#3f6147'), g.fillRect(w * x, h * 0.66, w * 0.34, h * 0.26);
  (g.fillStyle = '#1b2a1e'), g.fillRect(w * 0.49, h * 0.23, 2, h);
}

const long = [8, 10.2, 12.4, 14.6, 16.8], short = [2.4, 5.4, 8.4], IRON = 0x2d2b2d;
const canopy = (f, a, z, at) => [[f, a, z, 4.78, 4.84, 0, 1.3, 0xa9b3ae], [f, a, z, 4.72, 4.78, 1.26, 1.31, IRON], ...at.flatMap((u) => [[f, u, u + 0.06, 3.75, 4.78, 0, 0.08, IRON], [f, u, u + 0.05, 4.4, 4.78, 0.08, 0.7, IRON]])];
const old = {
  name: 'asomaton-psaromiligkou canopy', at: AT, seed: 16072, levels: 2, gf: 5.3, fh: 4.3, back: 0, first: 1, sun: false, paint: PEACH, slab: [0.12, 0xd8cbb4], worn: 0.05,
  ring: [[-2.2, 27.9, 2], [-6.8, 19.6, 2], [-8.7, 20.6, 2], [-9.8, 18.7, 2], [-12.4, 20.1, 2], [-15.9, 13.7, 1], [-2.1, 6.2, 1], [7.1, 22.9, 0]],
  frames: { P: { wall: 5 }, A: { wall: 6 } },
  storeys: { 0: [[9.49, 'blind']], 1: [[2.15, 'blind']], 2: [[2.2, 'blind']], 3: [[2.95, 'blind']], 4: [[7.29, 'blind']], 5: [[15.71, 'blind']], 6: [[19.07, 'blind']] },
  plain: [['P', 0, 10.7, -0.8, 5.3, 0, PEACH], ['P', 10.7, null, -0.8, 5.3, 0, PINK], ['A', 0, 3.6, -0.8, 5.3, 0, YELLOW], ['A', 3.6, null, -0.8, 5.3, 0, PEACH]],
  boxes: [
    ...canopy('A', 7.3, 19.07, [9, 11.3, 13.5, 15.7, 18.2]), ...canopy('P', 0, 10.6, [0.8, 4, 7, 10]), ['P', -1.3, 0, 4.78, 4.84, 0, 1.3, 0xa9b3ae],
    ['A', 0, 19.07, 9.3, 9.6, 0, 0.35, 0xfaf5ea], ['P', -0.35, 10.75, 9.3, 9.6, 0, 0.35, 0xfaf5ea],
    ...[0.2, 3.4, 6.6, 9.8, 13, 16, 18.4].map((u) => ['A', u, u + 0.65, 9.6, 10.15, -0.35, 0.1, 0xfaf5ea]), ...[2.8, 5.9, 9.9].map((u) => ['P', u, u + 0.65, 9.6, 10.15, -0.35, 0.1, 0xfaf5ea]),
    ['A', 9.3, 15.5, 5.75, 5.95, 0, 1, 0xd9ccb8], ['P', 4, 7.8, 5.75, 5.95, 0, 1, 0xd9ccb8], ...[9.7, 12.3, 14.9].map((u) => ['A', u, u + 0.2, 5.3, 5.75, 0, 0.7, 0xd9ccb8]), ...[4.3, 7.3].map((u) => ['P', u, u + 0.2, 5.3, 5.75, 0, 0.7, 0xd9ccb8]),
    ['A', 3.55, 3.67, 0, 9.3, 0, 0.12, 0xcdb9a0], ['P', 10.62, 10.74, 0, 9.3, 0, 0.12, 0xd9cfc4],
  ],
  rails: [['A', 7.3, 19.07, 4.44, 0.3, 1.28, 'ornate', IRON], ['P', 0, 10.6, 4.44, 0.3, 1.28, 'ornate', IRON], ['A', 9.32, 15.48, 5.95, 0.95, 0.96, 'ornate', 0x4c4a4a], ['P', 4.02, 7.78, 5.95, 0.95, 0.96, 'ornate', 0x4c4a4a]],
  boards: [...[1.7, 5.4, ...long].map((u) => ['A', u - 0.5, u + 0.5, u > 9 && u < 15.5 ? 5.95 : 6.3, 8.4, 0.05, 'old window']), ...short.map((u) => ['P', u - 0.5, u + 0.5, u === 5.4 ? 5.95 : 6.3, 8.4, 0.05, 'old window']), ['A', 3.7, 9, 0, 4.3, 0.05, 'barred'], ['A', 9, 14, 0, 4.3, 0.05, 'east'], ['A', 14, 19.05, 0, 4.3, 0.05, 'corner'], ['P', 0.02, 10.6, 0, 4.3, 0.05, 'side'], ['P', 10.78, 15.7, 0, 4.3, 0.05, 'wing'], ['A', 2, 3.2, 0, 3.2, 0.05, 'green'], ['A', 0.1, 1.8, 0, 1.7, 0.05, 'silver']],
  pictures: {
    'old window': [70, 150, tall('#cfc0a8', '#8d98a0', '#525a62')], barred: [340, 276, barred], east: [325, 280, shutters(5, [[0.6, 1.2, '#3f9f78'], [2.8, 1.2, '#b9b5a8']], 5)], corner: [328, 279, shutters(5.05, [[0, 1.2, '#7c9a86'], [2.2, 1.2, '#c9a83e']], 12, '#94788f')],
    side: [640, 260, shutters(10.58, [[1.75, 1.3, '#c08a93'], [4.75, 1.3, '#a9a5c4'], [7.75, 1.3, '']], 31)], wing: [300, 262, wing], green: [96, 250, greenDoor],
    silver: [150, 150, (g, w, h) => { ground(g, w, h, '#d2bd86'), blobs(g, 6, 14, w - 12, h - 22, '#c3c2bf', '#29262b', 9, 2); }],
  },
  street: [
    ['clear', 'P', 3.7, 8.7, 2, 'tree'], ['clear', 'A', 0.8, 1.9, 1.5, 'tree'], ['clear', 'A', 15.8, 1.5, 1.5, 'tree'],
    ['mulberry', 'A', 0.6, 1.7, 0.8], ['mulberry', 'A', 5, 1.7, 0.8], ['mulberry', 'A', 15.8, 1.7, 0.85],
  ],
};

const CREAM = 0xcdb98e, SNOW = 0xeceae4, RED = 0xb5504f;
/** Empty shops behind a lattice. bays: [from, to, foot of the glass, green panel below or not]; last a door */
const lattice = (wide, bays, seed) => (g, w, h) => {
  const m = w / wide, Y = (y) => h - y * m, r = dice(seed); ground(g, w, h, '#cdb98e');
  (g.fillStyle = 'rgba(95,75,50,.16)'); for (let k = 0; k < 14; k++) g.fillRect(w * r(), Y(1.4 * r()), m * 0.7 * r(), m);
  for (const [a, z, low, green] of bays) {
    const x = a * m, b = (z - a) * m; (g.fillStyle = '#4b463c'), g.fillRect(x, Y(3.75), b, 0.62 * m), (g.fillStyle = '#25241f'), g.fillRect(x + 3, Y(3.7), b - 6, 0.52 * m);
    (g.fillStyle = '#6e6a5e'); for (let k = x + 8; k < x + b - 4; k += 9) g.fillRect(k, Y(3.7), 1.5, 0.52 * m);
    const f = g.createLinearGradient(x, 0, x + b, 0); f.addColorStop(0, '#39403a'), f.addColorStop(0.55, '#1f2422'), f.addColorStop(1, '#4a5248'), (g.fillStyle = f), g.fillRect(x, Y(2.85), b, (2.85 - low) * m);
    if (green) (g.fillStyle = '#23684a'), g.fillRect(x, Y(0.95), b, 0.95 * m), scrawl(g, x + b * 0.2, Y(0.8), b * 0.6, 0.45 * m, '#c9d3c4', seed + 3), (g.fillStyle = '#2c5a44'), g.fillRect(x + b * 0.47, Y(2.85), 5, 2.85 * m);
    else (g.fillStyle = '#17150f'), g.fillRect(x + b * 0.5, Y(2.85), 4, (2.85 - low) * m);
    if (low) blobs(g, x - 4, Y(low - 0.02), b + 6, low * m, '#b9a7a4', '#8f3344', seed + 9, 4);
    mesh(g, x, Y(2.85), b, (2.85 - low) * m, green ? 'rgba(205,205,190,.6)' : 'rgba(140,125,105,.6)', 9), (g.strokeStyle = '#575044'), (g.lineWidth = 3), g.strokeRect(x, Y(2.85), b, (2.85 - low) * m);
    scrawl(g, x + b + 4, Y(2.3), 0.35 * m, 0.7 * m, '#3a2f35', seed + 21), scrawl(g, x + b + 4, Y(1.4), 0.35 * m, 0.6 * m, '#8b3f42', seed + 33);
  }
};
const lodge = (g, w, h) => { ground(g, w, h, '#33574a'), (g.fillStyle = '#22332d'), g.fillRect(w * 0.1, h * 0.05, w * 0.8, h * 0.42), (g.fillStyle = '#4d8a72'), g.fillRect(w * 0.06, h * 0.5, w * 0.88, h * 0.44), scrawl(g, w * 0.15, h * 0.55, w * 0.7, h * 0.3, '#cfd8cf', 8); };
const rooms = (f, at) => at.flatMap(([a, z]) => [[f, a - 0.14, z + 0.14, 4.3, 6.95, 0, 0.05, RED], [f, a - 0.45, z + 0.45, 7.12, 7.24, 0, 0.6, SNOW]]);
const deco = {
  name: 'asomaton-psaromiligkou white', at: AT, seed: 3523, levels: 2, gf: 4.2, fh: 3.5, back: 0, first: 1, sun: false, paint: SNOW, slab: [0.15, SNOW],
  ring: [[14, 8.5, 1], [9.2, -0.5, 1], [16.6, -4.5, 2], [21.5, 4.6, 0]],
  frames: { A: { wall: 0 }, P: { wall: 1 } },
  storeys: { 0: [[10.2, 'blind']], 1: [[8.41, 'blind']], 2: [[10.34, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.2, 0, CREAM], ['P', 0, null, -0.8, 4.2, 0, CREAM]],
  boxes: [
    ...rooms('A', [[1.6, 2.8], [5, 6.2], [8.5, 9.6]]), ...rooms('P', [[1.4, 2.6], [5.6, 6.8]]),
    ['A', -1.25, 10.2, 3.98, 4.24, 0, 1.25, 0xe2dccd], ['P', 0, 8.4, 3.98, 4.24, 0, 1.25, 0xe2dccd],
    ['A', -1.25, 0.6, 4.24, 4.75, 1.13, 1.25, SNOW], ['A', 3.4, 4.4, 4.24, 4.75, 1.13, 1.25, SNOW], ['A', 9.2, 10.2, 4.24, 4.75, 1.13, 1.25, SNOW], ['P', 7.6, 9.6, 4.24, 4.75, 1.13, 1.24, SNOW], ['P', 3.6, 4.6, 4.24, 4.75, 1.13, 1.25, SNOW],
    // the parapet goes up and down over the windows: the shape one knows the house by
    ...[[0, 1.1, 8.75], [1.1, 3.4, 8.25], [3.4, 4.5, 8.75], [4.5, 6.7, 8.25], [6.7, 7.9, 8.75], [7.9, 10.2, 8.2]].map(([a, z, y]) => ['A', a, z, 7.6, y, -0.25, 0.08, SNOW]),
    ...[[0, 0.9, 8.75], [0.9, 3.1, 8.25], [3.1, 5.1, 8.75], [5.1, 7.3, 8.25], [7.3, 8.33, 8.74]].map(([a, z, y]) => ['P', a, z, 7.6, y, -0.25, 0.08, SNOW]),
    ['P', 4.3, 8.3, 2.86, 3.08, 0.05, 0.35, 0x8d8573],
  ],
  rails: [['A', 0.6, 3.4, 4.24, 0.85, 1.2, 'bars', 0x55524e], ['A', 4.4, 9.2, 4.24, 0.85, 1.2, 'bars', 0x55524e], ['P', 0.05, 3.6, 4.24, 0.85, 1.2, 'bars', 0x55524e], ['P', 4.6, 7.6, 4.24, 0.85, 1.2, 'bars', 0x55524e], ['A', 1.1, 3.4, 8.25, 0.4, 0, 'bars', 0x55524e], ['A', 4.5, 6.7, 8.25, 0.4, 0, 'bars', 0x55524e], ['P', 0.9, 3.1, 8.25, 0.4, 0, 'bars', 0x55524e], ['P', 5.1, 7.3, 8.25, 0.4, 0, 'bars', 0x55524e]],
  boards: [...[[1.6, 2.8], [5, 6.2], [8.5, 9.6]].map(([a, z]) => ['A', a, z, 4.3, 6.8, 0.08, 'white window']), ...[[1.4, 2.6], [5.6, 6.8]].map(([a, z]) => ['P', a, z, 4.3, 6.8, 0.08, 'white window']), ['A', 0.02, 7.2, 0, 3.95, 0.05, 'shops'], ['P', 0.02, 8.38, 0, 3.95, 0.05, 'long'], ['A', 7.9, 8.95, 0, 2.6, 0.05, 'lodge'], ['A', 7.9, 8.95, 2.95, 3.6, 0.05, 'dark']],
  pictures: { 'white window': [80, 160, glazed('#dcdad4')], shops: [460, 252, lattice(7.18, [[0.5, 3.2, 0, true], [3.7, 6.6, 0, true]], 14)], long: [540, 255, lattice(8.36, [[0.4, 3.9, 0.95, false], [4.4, 7.85, 0, false]], 52)], lodge: [80, 198, lodge], dark: [40, 26, (g, w, h) => ground(g, w, h, '#2b2a26')] },
  street: [
    ['clear', 'A', 3.5, 4.4, 1.5, 'tree'], ['clear', 'A', 11, 4.1, 1.5, 'tree'], ['mulberry', 'A', 2.6, 3.7, 0.8], ['mulberry', 'A', 7.4, 3.7, 0.85],
    // the empty plot over the way, with weeds and tall planes behind its kerb
    ['plane', 'P', 4, 16.5, 1], ['plane', 'P', -2.5, 17, 1.1], ['plane', 'P', 1, 21, 1], ['thicket', 'P', 3, 15, 0.4], ['thicket', 'P', 0, 15, 0.4], ['thicket', 'P', -3, 15, 0.4],
  ],
};

const WALL = 0xe9e5dc, GREY = 0xc9c0b6, BRICK = '#a2512f';
const sprayed = (g, w, h) => { slats(g, 0, 0, w, h, '#8b8d8a', '#6c6e6b', 6), (g.fillStyle = '#234b3b'), g.fillRect(0, 0, w, h * 0.1), blobs(g, w * 0.05, h * 0.18, w * 0.9, h * 0.62, '#b7bab6', '#26302c', 60, 3), scrawl(g, w * 0.1, h * 0.82, w * 0.8, h * 0.12, '#6fb58b', 3), (g.strokeStyle = '#2d6b52'), (g.lineWidth = 8), g.strokeRect(0, 0, w, h); };
const grated = (g, w, h) => { ground(g, w, h, BRICK), (g.fillStyle = '#5e2f1f'), g.fillRect(w * 0.08, h * 0.17, w * 0.84, h * 0.5), (g.fillStyle = '#7c4028'), g.fillRect(w * 0.08, h * 0.7, w * 0.84, h * 0.27), (g.fillStyle = '#8b4428'), g.fillRect(w * 0.47, h * 0.15, w * 0.06, h), mesh(g, 0, h * 0.15, w, h * 0.85, '#c98662', 10); };
const ornate = (g, w, h) => { ground(g, w, h, '#6d8067'), (g.fillStyle = '#4c5d4a'), g.fillRect(w * 0.08, h * 0.03, w * 0.84, h * 0.17); for (const x of [0.12, 0.54]) (g.fillStyle = '#39453a'), g.fillRect(w * x, h * 0.27, w * 0.33, h * 0.33), scrawl(g, w * x, h * 0.28, w * 0.33, h * 0.3, '#a9b5a0', 7), (g.fillStyle = '#7f927a'), g.fillRect(w * x, h * 0.67, w * 0.33, h * 0.26); (g.fillStyle = '#46553f'), g.fillRect(w * 0.49, h * 0.24, 2, h); };
const pair = {
  name: 'asomaton-psaromiligkou yellow', at: AT, seed: 3522, levels: 2, gf: 4.5, fh: 3.5, back: 0, first: 1, sun: false, paint: YELLOW, slab: [0.18, 0xe6dfcd],
  ring: [[28.7, 0.7, 2], [31.1, 5.1, 2], [16.4, 12.9, 1], [14, 8.5, 0]],
  frames: { A: { wall: 2 }, B: { wall: 2, from: [5.01, 0], to: [14.88, 0] } },
  storeys: { 0: [[5.01, 'blind']], 1: [[16.64, 'blind']], 2: [[5.01, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.5, 0, YELLOW]],
  boxes: [
    ['B', 0, 6.5, -0.8, 6.5, -14, 0, WALL], ['B', 6.5, 9.86, -0.8, 7, -14, -0.02, GREY], ['B', -0.02, 6.55, 6.5, 6.72, -0.4, 0.14, 0xdad3c5], ['B', 0, 0.35, 6.72, 7, -0.3, 0.05, WALL], ['B', 6.1, 6.5, 6.72, 7, -0.3, 0.05, WALL],
    ...[[1, 1.85, 4.1], [2.95, 3.85, 3.45], [5, 5.85, 4.1]].flatMap(([a, z, y]) => [['B', a - 0.13, z + 0.13, y - 0.1, 5.75, 0, 0.06, 0xdcc9b4], ['B', a - 0.2, z + 0.2, 5.75, 5.87, 0, 0.16, 0xdcc9b4]]),
    ['B', 2, 4.8, 3.2, 3.42, 0, 0.9, 0xded6c8], ['B', 2.3, 2.5, 2.9, 3.2, 0, 0.6, 0xded6c8], ['B', 4.3, 4.5, 2.9, 3.2, 0, 0.6, 0xded6c8],
    ['A', 0.1, 3.5, 4.4, 4.62, 0, 1.2, 0xe6dfcd], ['A', 3.7, 4.95, 2.95, 3.03, 0, 0.7, 0xb9b3a4], ['A', 0, 5, 7.75, 8, 0, 0.2, 0xe6dfcd],
    ['B', 7.5, 8.6, -0.1, 2.75, -0.02, 0.05, 0xd9c5b2],
  ],
  rails: [['A', 0.12, 3.48, 4.62, 0.9, 1.15, 'ornate', 0x3c3a38], ['A', 0.7, 1.7, 2.8, 0.75, 0.25, 'bars', 0x2f3a33], ['A', 2.1, 3.1, 2.8, 0.75, 0.25, 'bars', 0x2f3a33], ['B', 2.02, 4.78, 3.42, 0.9, 0.86, 'ornate', 0x2f2d2d]],
  boards: [
    ...[[0.8, 1.6, 2.85, 4.1], [2.2, 3, 2.85, 4.1], [0.6, 1.6, 4.65, 7], [2.1, 3.1, 4.65, 7], [3.9, 4.7, 5.2, 7]].map(([a, z, y, t]) => ['A', a, z, y, t, 0.05, 'dark window']), ...[[1, 1.85, 4.1], [2.95, 3.85, 3.45], [5, 5.85, 4.1]].map(([a, z, y]) => ['B', a, z, y, 5.7, 0.08, 'brown window']),
    ['A', 0.6, 3.25, 0, 2.65, 0.05, 'sprayed'], ['A', 3.9, 4.75, 0, 2.7, 0.05, 'ornate'], ...[0.9, 2.95, 5].map((u) => ['B', u, u + 0.95, 0, 2.75, 0.05, 'grated']), ['B', 7.65, 8.45, 0, 2.6, 0.08, 'grated']],
  pictures: { 'dark window': [60, 130, tall('#d9c791', '#46574c', '#28332d')], 'brown window': [60, 130, glazed('#8b4a2c')], sprayed: [220, 220, sprayed], grated: [92, 250, grated], ornate: [80, 254, ornate] },
  street: [
    ['clear', 'A', 0.8, 4.1, 1.5, 'tree'], ['clear', 'A', 8.3, 3.9, 1.5, 'tree'], ['clear', 'A', 15.8, 3.6, 1.5, 'tree'],
    ['mulberry', 'A', 2.1, 3.7, 0.8], ['mulberry', 'A', 5.6, 3.7, 0.85], ['mulberry', 'A', 11.4, 3.7, 0.8], ['bollard', 'A', 8.6, 3.9], ['bollard', 'A', 10, 3.9],
  ],
};

const FENCE = 0x5e8794, SOOT = 0xa09588;
/** The end wall that looks into the school yard, painted by the school. */
function mural(g, w, h) {
  ground(g, w, h, '#d9cd8e'), (g.fillStyle = '#c23a3c'), g.fillRect(w * 0.72, 0, w * 0.28, h);
  for (const [x, y, s, c] of [[0.1, 0.2, 11, '#c23a3c'], [0.3, 0.35, 13, '#c23a3c'], [0.62, 0.2, 14, '#c23a3c'], [0.22, 0.7, 10, '#c23a3c'], [0.85, 0.3, 24, '#8e8794'], [0.8, 0.75, 20, '#8e8794']]) (g.fillStyle = c), g.beginPath(), g.moveTo(w * x, h * y - s), g.lineTo(w * x + s, h * y + s), g.lineTo(w * x - s, h * y + s * 0.6), g.fill();
  (g.strokeStyle = '#7fae7d'), (g.lineWidth = 5); for (const r of [6, 15, 24]) g.beginPath(), g.arc(w * 0.5, h * 0.55, r, 0, 7), g.stroke();
  (g.fillStyle = '#34478c'), g.beginPath(), g.arc(w * 0.14, h * 0.6, 8, 0, 7), g.fill(), g.beginPath(), g.arc(w * 0.68, h * 0.14, 7, 0, 7), g.fill();
}
const garage = (g, w, h) => { ground(g, w, h, '#4b4039'), (g.fillStyle = '#2f2a28'), g.fillRect(w * 0.05, h * 0.04, w * 0.9, h * 0.34), (g.fillStyle = '#6b6260'), g.fillRect(w * 0.05, h * 0.42, w * 0.9, h * 0.55), mesh(g, 0, 0, w, h, 'rgba(120,85,65,.7)', 11), (g.fillStyle = '#5c4a3f'), g.fillRect(w * 0.48, 0, 6, h), scrawl(g, w * 0.1, h * 0.55, w * 0.75, h * 0.3, '#a9a19e', 19); };
const pinkTag = (g, w, h) => { ground(g, w, h, '#8d7264'), blobs(g, 2, h * 0.08, w - 4, h * 0.4, '#c74b8d', '#5f1f45', 71, 1), blobs(g, 2, h * 0.5, w - 4, h * 0.42, '#c74b8d', '#5f1f45', 72, 1); };
function grin(g, w, h) { // a painted grotesque, not a likeness
  ground(g, w, h, '#8f7d70'), (g.fillStyle = '#c9bfb0'), g.beginPath(), g.ellipse(w * 0.5, h * 0.5, w * 0.44, h * 0.42, 0.12, 0, 7), g.fill(), (g.strokeStyle = '#2b2624'), (g.lineWidth = 3), g.stroke();
  for (const y of [0.17, 0.23, 0.29]) g.beginPath(), g.arc(w * 0.5, h * (y + 0.2), w * 0.36, 3.8, 5.6), g.stroke();
  for (const x of [0.33, 0.66]) (g.fillStyle = '#f0ebe0'), g.beginPath(), g.arc(w * x, h * 0.42, w * 0.11, 0, 7), g.fill(), g.stroke(), (g.fillStyle = '#1d1a19'), g.beginPath(), g.arc(w * x, h * 0.43, 4, 0, 7), g.fill();
  (g.fillStyle = '#2a1c1b'), g.beginPath(), g.arc(w * 0.5, h * 0.62, w * 0.3, 0, 3.14), g.fill(), (g.fillStyle = '#e8e0cc'), g.fillRect(w * 0.24, h * 0.62, w * 0.52, h * 0.045);
}
const purple = (g, w, h) => { ground(g, w, h, '#4d4a78'), (g.fillStyle = '#3b3960'); for (let x = 0; x < w; x += w / 6) g.fillRect(x, 0, 4, h); (g.fillStyle = '#4f9a6b'), g.fillRect(0, h * 0.3, w * 0.12, h); scrawl(g, w * 0.02, h * 0.1, w * 0.2, h * 0.25, '#d8c24a', 5), scrawl(g, w * 0.3, h * 0.25, w * 0.25, h * 0.5, '#b8343f', 6), scrawl(g, w * 0.66, h * 0.2, w * 0.25, h * 0.55, '#b8343f', 16), scrawl(g, w * 0.4, h * 0.7, w * 0.3, h * 0.25, '#d9d6dc', 26); };
const low = {
  name: 'asomaton-psaromiligkou garage', at: AT, seed: 3527, levels: 2, gf: 4, fh: 3.3, back: 0, first: 1, sun: false, paint: SOOT, slab: [0.18, 0x8f8478], worn: 0.8,
  ring: [[-23.9, -5.5, 2], [-17.6, 4.9, 1], [-23.9, 8.6, 2], [-30.2, -1.8, 2]],
  frames: { G: { wall: 0 }, P: { wall: 1 }, R: { wall: 0, from: [0, 0.05], to: [0, 2.4] }, Q: { wall: 0, from: [0, 2.4], to: [6.5, 5.33] } },
  storeys: { 0: [[12.16, 'blind']], 1: [[7.31, 'blind']], 2: [[12.16, 'blind']], 3: [[7.31, 'blind']] },
  plain: [['P', 0, null, -0.8, 4, 0, 0x97806f, 0.6]],
  boxes: [
    ['P', 0, 7.3, 3.85, 4.05, 0, 1.1, 0x857a70], ['P', -0.1, 7.4, 7.2, 7.4, 0, 0.5, 0x8a5a44],
    ['Q', 0, 7.12, -0.8, 2.4, -0.2, 0, 0x4d4a78], ['R', 0, 2.35, -0.8, 2.4, -0.2, 0, 0x4d4a78],
  ],
  rails: [['P', 0.05, 7.25, 4.05, 0.95, 1.05, 'bars', 0x5a4a42], ['Q', 0, 7.12, 2.4, 2.1, -0.1, 'bars', FENCE], ['R', 0, 2.35, 2.4, 2.1, -0.1, 'bars', FENCE], ['P', 3.6, 7.2, -0.1, 0.95, 1.6, 'bars', 0xa39b92]],
  boards: [...[0.8, 3.1, 5.2].map((u) => ['P', u, u + 1, 4.15, 6.3, 0.05, 'shut']), ['G', 0.05, 12.1, 0, 5, 0.05, 'mural'], ['P', 0.3, 2.6, 0, 3, 0.05, 'garage'], ['P', 2.7, 3.45, 0.2, 2.4, 0.05, 'pink'], ['P', 3.55, 5.85, 0, 3, 0.05, 'garage'], ['P', 6.05, 7.25, 0.1, 2.5, 0.05, 'grin'], ['Q', 0.02, 7.1, 0, 2.38, 0.03, 'purple']],
  pictures: { shut: [60, 130, tall('#7e7066', '#6a5a50', '#3b322d')], mural: [270, 112, mural], garage: [140, 180, garage], pink: [50, 146, pinkTag], grin: [88, 176, grin], purple: [330, 110, purple] },
  street: [['clear', 'G', 0, 9, 2, 'tree'], ['mulberry', 'P', 0.6, 1.2, 0.6]],
};

const CHALK = 0xe4e2de, ROSE = 0xb0556a;
const jade = (g, w, h) => { ground(g, w, h, '#b9a796'), (g.fillStyle = '#c4646c'), g.fillRect(w * 0.86, 0, w * 0.14, h * 0.12), blobs(g, w * 0.01, h * 0.06, w * 0.98, h * 0.92, '#2fa57e', '#2a4f8d', 44, 6); };
const greenAndWhite = (g, w, h) => { ground(g, w, h, '#7f9a74'), (g.fillStyle = '#b5b3ae'), g.fillRect(0, 0, w * 0.24, h), blobs(g, w * 0.02, h * 0.1, w * 0.2, h * 0.86, '#c9c8c4', '#4a4a4e', 81, 2), blobs(g, w * 0.25, h * 0.08, w * 0.36, h * 0.88, '#4c9474', '#e2e0da', 82, 3), blobs(g, w * 0.62, h * 0.1, w * 0.36, h * 0.86, '#3a4a42', '#d5d3cc', 83, 3); };
const number = (g, w, h) => (ground(g, w, h, '#e4e2de'), says(g, '49', w / 2, h * 0.52, w * 0.9, 'plain', h * 0.8, '#b83a46', 800));
const school = {
  name: 'asomaton-psaromiligkou school', at: AT, seed: 3551, levels: 4, gf: 3.6, fh: 3.2, back: 0, first: 1, sun: false, paint: CHALK, slab: [0.15, 0xd2d0cb],
  ring: [[-18.2, -11.1, 1], [-27.1, -6.2, 2], [-31.9, -14.8, 0], [-22.7, -19.9, 1]],
  frames: { S: { wall: 0 }, E: { wall: 3 }, T: { wall: 0, from: [8, 7.7], to: [15.5, 7.7] }, K: { wall: 3, from: [-7.58, 5.57], to: [10, 5] } },
  storeys: { 0: [[10.16, 'blind']], 1: [[9.85, 'blind']], 3: [[9.88, 'blind']] },
  plain: [['S', 0, null, -0.8, 3.6, 0, 0xd0cfcc], ['E', 0, null, -0.8, 3.6, 0, 0xd0cfcc]],
  panes: [...[0, 1, 2, 3].map((k) => ['E', 0.8, 9, 1.2 + (k ? 0.4 : 0) + 3.2 * k, 2.9 + (k ? 0.4 : 0) + 3.2 * k, 0.04, BIG, OFFICE, 5, k])],
  boxes: [
    ...[1, 2, 3].map((k) => ['S', 1.2, 4.6, 0.25 + 3.2 * k, 0.4 + 3.2 * k, 0, 1.6, 0xc4c2bd]), ['S', 4.5, 4.75, -0.8, 12.6, 1.4, 1.6, CHALK],
    ...Array.from({ length: 9 }, (_, k) => ['S', 4.75 + 0.3 * k, 5.05 + 0.3 * k, 3.1 - 0.36 * k, 3.45 - 0.36 * k, 0.1, 1.5, 0x55555a]),
    ['T', 0, 7.5, -0.8, 2.4, -0.25, 0, 0xb9a796], ['K', 0, 17.58, -0.8, 2.1, -0.25, 0, 0x9d9f96],
  ],
  rails: [...[1, 2, 3].map((k) => ['S', 1.2, 4.6, 0.4 + 3.2 * k, 1, 1.55, 'bars', ROSE]), ['T', 0, 7.5, 2.4, 2.1, -0.12, 'bars', FENCE], ['K', 0, 17.58, 2.1, 1.8, -0.12, 'bars', 0x3a3d42]],
  boards: [['T', 0.02, 7.48, 0, 2.38, 0.03, 'jade'], ['K', 0.02, 17.56, 0, 2.08, 0.03, 'green'], ['S', 6.6, 9.2, 4.2, 5.8, 0.05, 'number']],
  pictures: { jade: [400, 128, jade], green: [560, 68, greenAndWhite], number: [160, 98, number] },
  street: [
    ['clear', 'T', 4, 3, 5, 'tree'], ['clear', 'K', 8, 2, 8, 'tree'],
    ['cypress', 'S', 13.6, 5.1, 0.8], ['cypress', 'S', 12.2, 4.7, 0.8], ['thicket', 'S', 14, 6.4, 0.6],
    ['bush', 'T', 6.8, 1.3, 0.9], ['bush', 'K', 1, 1.2, 0.95], ['bollard', 'T', 2.5, 2], ['bollard', 'T', 4.2, 2],
    ['mulberry', 'K', 5.5, 1.8, 0.9], ['mulberry', 'K', 11, 1.8, 0.95], ['mulberry', 'K', 16, 1.8, 0.9], ['bollard', 'K', 4, 2.3], ['bollard', 'K', 7.5, 2.3], ['bollard', 'K', 9.2, 2.3],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '12_25': { 16072: old, 3523: deco, 3522: pair, 3527: low, 3551: school } };
