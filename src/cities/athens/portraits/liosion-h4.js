// Λιοσίων, the offices of the city and the empty hotel opposite. Measured on Mapillary 1465014930670621, 822481345870746, 1273492410148894 and 1266311150871208 (August 2022);
// the photographs of the side street (2517730688359404, 176060054847791, February 2022) are of the night, so that front repeats the bays of the others.
// The wall of the hotel stands 1.1 m behind the line of the map, because that line is the hoarding on the pavement.
import { BIG, OFFICE, ground, says } from './draw.js';

const AT = [-813, -1420];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const STONE = 0xa8a097, PALE = 0xb5aea3, BROWN = 0xa08a6c, SHEET = 0x8f8c84, NET = 0x1f8a5a, RUST = 0x5a4438, IRON = 0x4a4642;

/** An empty window: shutters hang open or are gone, and it is dark behind. */
const hole = (left, right) => (g, w, h) => {
  ground(g, w, h, '#8f8575'), (g.fillStyle = '#17161a'), g.fillRect(w * 0.1, h * 0.05, w * 0.8, h * 0.95);
  for (const [on, x] of [[left, 0.1], [right, 0.66]]) if (on) { (g.fillStyle = '#7f7a6c'), g.fillRect(w * x, h * 0.05, w * 0.24, h * 0.95), (g.fillStyle = '#4c483f'); for (let y = h * 0.09; y < h * 0.95; y += 6) g.fillRect(w * (x + 0.03), y, w * 0.18, 2); }
  (g.fillStyle = '#6d6455'), g.fillRect(w * 0.1, h * 0.27, w * 0.8, 3);
};
/** Corrugated sheet with scribbles that say nothing. tags: [x, width, colour, thick] as parts of the picture */
const sheet = (seed, tags) => (g, w, h) => {
  ground(g, w, h, '#96938b'); const r = dice(seed);
  for (let x = 0; x < w; x += 6) (g.fillStyle = x % 12 ? '#a5a299' : '#807d76'), g.fillRect(x, 0, 2, h);
  for (let k = 0; k < 9; k++) (g.fillStyle = 'rgba(70,55,40,.16)'), g.fillRect(w * r(), h * (0.4 + 0.4 * r()), 20 + 40 * r(), h * 0.6);
  g.lineJoin = g.lineCap = 'round';
  for (const [x, wide, col, thick] of tags) {
    const line = () => { g.beginPath(), g.moveTo(w * x, h * (0.3 + 0.4 * r())); for (let k = 1; k <= 9; k++) g.quadraticCurveTo(w * (x + wide * ((k - 0.8) / 9)), h * (k % 2 ? 0.12 : 0.9), w * (x + (wide * k) / 9), h * (0.25 + 0.5 * r())); };
    line(); if (thick > 5) (g.strokeStyle = '#1b1d1c'), (g.lineWidth = thick + 5), g.stroke(); (g.strokeStyle = col), (g.lineWidth = thick), g.stroke();
  }
};
const HOARD = sheet(7, [[0.05, 0.07, '#2f6f94', 4], [0.17, 0.16, '#33343a', 3], [0.38, 0.13, '#3a3b40', 3], [0.53, 0.1, '#4a7288', 3], [0.65, 0.16, '#2fb574', 13], [0.84, 0.14, '#17181a', 7]]);
const shutters = (g, w, h) => { ground(g, w, h, '#b9a998'); const r = dice(5); (g.fillStyle = '#8d8579'), g.fillRect(w * 0.06, h * 0.2, w * 0.4, h * 0.8), (g.fillStyle = '#c9c3ba'), g.fillRect(w * 0.53, h * 0.2, w * 0.4, h * 0.8); for (let k = 0; k < 16; k++) (g.strokeStyle = ['#a35a5e', '#54575c', '#b88a86'][k % 3]), (g.lineWidth = 3), g.beginPath(), g.arc(w * (0.08 + 0.84 * r()), h * (0.45 + 0.45 * r()), 6 + 12 * r(), 0, 2 + 3 * r()), g.stroke(); };
const blue = (g, w, h) => { ground(g, w, h, '#b9cbd6'); 'HOTEL'.split('').forEach((c, k) => says(g, c, w / 2, h * (0.13 + 0.185 * k), w * 0.8, 'plain', h * 0.17, '#2d4b68')); };

/** The letters on the roof stand free against the sky, so each stroke is a bar: [x0, x1, y0, y1] in parts of a letter. */
const T = 0.2, L = [0, T, 0, 1], R = [1 - T, 1, 0, 1], TOP = [0, 1, 0.86, 1], MID = [0, 1, 0.43, 0.57], LOW = [0, 1, 0, 0.14];
const STROKES = { H: [L, R, MID], O: [L, R, TOP, LOW], T: [[0.4, 0.6, 0, 1], TOP], E: [L, TOP, MID, LOW], L: [L, LOW], S: [TOP, MID, LOW, [0, T, 0.5, 1], [1 - T, 1, 0, 0.5]], A: [L, R, TOP, MID], N: [L, R, [0.2, 0.42, 0.62, 0.86], [0.38, 0.62, 0.38, 0.65], [0.58, 0.8, 0.14, 0.42]],
  R: [L, TOP, MID, [1 - T, 1, 0.5, 1], [0.55, 0.78, 0.2, 0.45], [0.76, 1, 0, 0.24]], I: [[0.4, 0.6, 0, 1]], V: [[0, T, 0.45, 1], [1 - T, 1, 0.45, 1], [0.16, 0.38, 0.16, 0.5], [0.62, 0.84, 0.16, 0.5], [0.34, 0.66, 0, 0.2]] };
const roofWord = (text, u0, y0, wide, high) => { const p = wide / text.length; return text.split('').flatMap((c, k) => (STROKES[c] || []).map(([a, b, d, e]) => ['C', u0 + p * (k + 0.76 * a), u0 + p * (k + 0.76 * b), y0 + high * d, y0 + high * e, -0.35, -0.27, 0x3f4a55])); };

const GF = 4.6, FH = 3.5, floor = (k) => GF + FH * k;
const BAYS = [1.7, 4.4, 6.6, 9.7, 12, 14.9], SIDE = [2, 5, 8, 11, 14, 16.8], OLD = 16.4;
const bay = (front, u, k, wide = 1.15) => [front, u - wide / 2, u + wide / 2, floor(k) + 0.12, floor(k) + 2.5, 0.05, ['both', 'one', 'bare'][(Math.round(u) + k) % 3]];
const perch = (front, u, k, half = 0.9) => [front, u - half, u + half, floor(k) - 0.16, floor(k), 0, 0.85, PALE];
const small = [[4.4, 0], [4.4, 1], [14.9, 1], [4.4, 2], [9.7, 2], [14.9, 2]];
/** A bowed balcony is railed along three chords. */
const bow = (wall, name, u) => ({ [name + 1]: { wall, from: [u - 1.85, 0.1], to: [u - 0.85, 1] }, [name + 2]: { wall, from: [u - 0.85, 1], to: [u + 0.85, 1] }, [name + 3]: { wall, from: [u + 0.85, 1], to: [u + 1.85, 0.1] } });
const bowed = (name, y) => [1, 2, 3].map((k) => [name + k, 0, k === 2 ? 1.7 : 1.34, y, 0.95, 0, 'ornate', IRON]);

const hotel = {
  name: 'liosion-h4 hotel', at: AT, seed: 18912, levels: 4, gf: GF, fh: FH, back: 0, first: 1, sun: false, paint: STONE, slab: [0.2, PALE], worn: 0.8,
  ring: [[-23.1, -0.1, 2], [-20.6, -1.4, 2], [-21.3, -3.1, 0], [-14.7, -6.2, 1], [-1.93, 11.48, 1], [-6.84, 16.38, 1], [-24.9, 13.4, 0]],
  frames: { N: { wall: 3 }, C: { wall: 4 }, S: { wall: 5 }, ...bow(3, 'n', 9.7), ...bow(4, 'c', 3.47), up: { wall: 3, from: [0.5, 0.15], to: [0.5, 0.85] }, down: { wall: 3, from: [0.66, 0.85], to: [0.66, 0.15] } },
  storeys: { 3: [[OLD, 'blind'], [21.81, 'blind', { tint: BROWN, worn: 0.7 }]], 4: [[6.94, 'blind']], 5: [[18.3, 'blind']] },
  plain: [['N', 0, OLD, -0.8, GF, 0, 0x6f675b, 0.9], ['N', OLD, null, -0.8, GF, 0, 0x94816a, 0.7], ['C', 0, null, -0.8, GF, 0, 0x8d8374, 0.9], ['S', 0, null, -0.8, GF, 0, 0x857b6c, 0.9]],
  panes: [0, 1, 2].map((k) => ['N', OLD + 0.35, 21.5, floor(k) + 1, floor(k) + 2.3, 0.04, BIG, OFFICE, 4, k + 1]),
  boxes: [
    ...[['N', -0.7, OLD], ['C', -0.4, 7.6], ['S', 0, 18.7]].flatMap(([f, a, z], i) => [[f, a, z, 14.95 + 0.01 * i, 15.3 + 0.01 * i, 0, 0.9, 0x9a8f7e], [f, a * 0.3, f === 'N' ? z : z - 0.3, 14.5 + 0.01 * i, 14.96, 0, 0.35, PALE], ...[1, 2].map((k) => [f, 0, Math.min(z, f === 'C' ? 6.94 : 18.3), floor(k) - 0.3, floor(k) - 0.17, 0, 0.14, PALE])]),
    ...[0.12, 3, 5.45, 7.95, 10.8, 13.3, 15.95].map((u) => ['N', u, u + 0.42, GF, 14.5, 0, 0.13, PALE]), ...[0.1, 6.4].map((u) => ['C', u, u + 0.42, GF, 14.5, 0, 0.13, PALE]), ...[0.2, 3.3, 6.3, 9.3, 12.3, 15.2, 17.8].map((u) => ['S', u, u + 0.42, GF, 14.5, 0, 0.13, PALE]),
    ...small.map(([u, k]) => perch('N', u, k)), ...[5, 11, 16.8].flatMap((u) => [1, 2].map((k) => perch('S', u, k))),
    ['N', 8.2, 15.4, 15.1, 17, -5, -1.4, 0x55534f], ['N', OLD, 21.8, 15.1, 15.5, -0.2, 0.12, 0x8d7a60],
    ['N', -0.85, 13.2, -0.8, 1.95, 0.95, 1.03, SHEET], ['N', 13.12, 13.2, -0.8, 1.94, 0, 0.95, SHEET], ['C', -0.5, 7.78, -0.8, 1.95, 0.95, 1.03, SHEET], ['S', 6, 18.8, -0.8, 1.95, 0.95, 1.03, SHEET], ['S', 6, 6.08, -0.8, 1.94, 0, 0.95, SHEET],
    ...[0.4, 3.6, 6.8, 10, 13].map((u) => ['N', u, u + 0.08, 1.9, 4.2, 0.95, 1.03, RUST]), ...[-0.4, 3.4, 7.6].map((u) => ['C', u, u + 0.08, 1.9, 4.5, 0.95, 1.03, RUST]), ['C', -0.5, 7.7, 3.1, 3.18, 0.96, 1.04, RUST], ['C', -0.5, 7.7, 4.4, 4.48, 0.96, 1.04, RUST],
    ['N', -0.6, 13.3, 4.16, 4.24, 2.3, 2.4, RUST], ['N', 0.52, 0.64, 6.2, 8.2, 0.1, 0.9, 0xb9cbd6], ['N', 0.52, 0.64, 10, 12, 0.1, 0.9, 0xb9cbd6],
    ...[0.8, 3.4, 6].map((u) => ['C', u, u + 0.08, 15.1, 18.4, -0.45, -0.37, RUST]), ['C', 0.6, 6.3, 15.95, 16.02, -0.36, -0.3, RUST], ['C', 0.6, 6.3, 17.25, 17.32, -0.36, -0.3, RUST],
    ...roofWord('HOTEL', 1.9, 17.32, 3.3, 1.05), ...roofWord('SANS RIVAL', 0.7, 16.02, 5.7, 1.05),
  ],
  rounds: [['N', 9.7, -0.95, 2.15, floor(1) - 0.2, floor(1), PALE, -65, 65], ...[0, 1, 2].map((k) => ['C', 3.47, -0.95, 2.15, floor(k) - 0.2, floor(k), PALE, -65, 65])],
  rails: [...small.map(([u, k]) => ['N', u - 0.88, u + 0.88, floor(k), 0.95, 0.82, 'ornate', IRON]), ...[5, 11, 16.8].flatMap((u) => [1, 2].map((k) => ['S', u - 0.88, u + 0.88, floor(k), 0.95, 0.82, 'ornate', IRON])), ...bowed('n', floor(1)), ...[0, 1, 2].flatMap((k) => bowed('c', floor(k))),
    ['N', -0.6, 13.3, 4.2, 0.65, 2.42, 'net', NET]],
  cloths: [['N', -0.6, 13.3, 3.65, 2.4, -0.5, 0x5b4836]],
  boards: [
    ...[0, 1, 2].flatMap((k) => [...BAYS.map((u) => bay('N', u, k)), ...SIDE.map((u) => bay('S', u, k)), ...[2.2, 3.47, 4.74].map((u) => bay('C', u, k, 1.1))]),
    ['N', -0.85, 13.12, 0, 1.93, 1.05, 'hoard'], ['C', -0.5, 7.76, 0, 1.93, 1.05, 'corner'], ['S', 6, 18.8, 0, 1.93, 1.05, 'hoard'],
    ['N', 0, 13, 1.95, 3.6, 0.9, 'green'], ['S', 6.1, 18.6, 1.95, 3.9, 0.9, 'green'], ['C', 4.6, 7.5, 1.95, 3.9, 0.9, 'green'], ['C', 0.7, 2.9, 0, 3.9, 0.06, 'bare'], ['C', 3.3, 4.5, 0, 3.9, 0.06, 'bare'],
    ['N', 16.8, 21.4, 0, 2.9, 0.06, 'shutters'], ...[6.25, 10.05].flatMap((y) => [['up', 0, 0.7, y, y + 1.9, 0.01, 'blue'], ['down', 0, 0.7, y, y + 1.9, 0.01, 'blue']]),
  ],
  pictures: { both: [76, 150, hole(true, true)], one: [76, 150, hole(true, false)], bare: [76, 150, hole(false, false)], hoard: [700, 98, HOARD], corner: [420, 98, sheet(11, [[0.06, 0.46, '#2fae7c', 15], [0.6, 0.12, '#55565a', 3], [0.78, 0.16, '#3d3f44', 3]])],
    green: [300, 60, (g, w, h) => { ground(g, w, h, '#17583c'); const r = dice(3); for (let k = 0; k < 40; k++) (g.fillStyle = k % 2 ? 'rgba(10,30,22,.3)' : 'rgba(50,150,100,.22)'), g.fillRect(w * r(), 0, 4 + 14 * r(), h); }], shutters: [300, 190, shutters], blue: [50, 134, blue] },
  street: [
    ['clear', 'N', 1.9, 2.3, 1.9, 'tree'], ['clear', 'N', 10.9, 2.7, 1.9, 'tree'],
    ['mulberry', 'N', 9.6, 2.8, 0.6], ['mulberry', 'N', 13.4, 2.7, 0.65], ['mulberry', 'N', 18.6, 2.8, 0.7], ['mulberry', 'C', 2.4, 4.2, 0.65], ['bush', 'N', 14.6, 0.8, 0.8], ['bush', 'N', 15.9, 0.8, 0.8],
    ...[1, 3, 5, 7, 11.4, 15.4, 17, 20.4].map((u) => ['bollard', 'N', u, 3.1]),
  ],
};

const MARBLE = 0xf1efea, SHADE = 0xdfdcd5, LONG = 57.8, DEEP = -4.2, BASE = 3.9, UP = 3.1;
const POSTS = [...Array(9)].map((_, k) => 3.1 + 6.45 * k), GAPS = POSTS.slice(0, 8);
const brown = (g, w, h) => { ground(g, w, h, '#3d322b'); (g.fillStyle = '#2a221e'); for (let y = 3; y < h; y += 6) g.fillRect(0, y, w, 2); (g.fillStyle = '#6a5d50'); for (const x of [0, 0.33, 0.66, 0.985]) g.fillRect(w * x, 0, 4, h); };
/** The glass of the offices is almost black by day, which the panes of the game are not: hence a picture. */
const glass = (seed, drawn) => (g, w, h) => {
  ground(g, w, h, '#22262b'); const r = dice(seed), n = 6, b = w / n;
  for (let k = 0; k < n; k++) { const f = g.createLinearGradient(k * b, 0, k * b + b * 0.5, h); f.addColorStop(0, ['#56636f', '#46515c', '#3a434c'][Math.floor(3 * r())]), f.addColorStop(1, '#20252a'), (g.fillStyle = f), g.fillRect(k * b, 0, b, h); if (r() < drawn) (g.fillStyle = '#8d8c86'), g.fillRect(k * b, 0, b, h * (0.2 + 0.4 * r())); }
  (g.fillStyle = '#121315'); for (let k = 0; k <= n; k++) g.fillRect(k * b - 3, 0, 6, h); g.fillRect(0, h * 0.72, w, 4), g.fillRect(0, 0, w, 4), g.fillRect(0, h - 5, w, 5);
};
const city = (g, w, h) => { ground(g, w, h, '#d9d7d0'); says(g, 'ΓΕΝΙΚΗ ΓΡΑΜΜΑΤΕΙΑ', w / 2, h * 0.27, w * 0.72, 'plain', h * 0.32, '#77756f'), says(g, 'ΔΗΜΟΥ ΑΘΗΝΑΙΩΝ', w / 2, h * 0.7, w * 0.92, 'plain', h * 0.44, '#66645f'); };
const kerb = (u) => 7.9 - 0.035 * u;
const FLAGS = [[26.4, [0xb3262b, 0x2f3f8c]], [32.2, [0x2f62a8, 0xe4e6e8]], [38, [0x23407f, 0x2a4a90]]];

const offices = {
  name: 'liosion-h4 offices', at: AT, seed: 19236, levels: 6, gf: BASE, fh: UP, back: 0, first: 9, sun: false, paint: MARBLE, slab: [0.2, SHADE], worn: 0.15,
  // the map runs on for 4.6 m to the south-east, where the photographs show a flower bed; its small steps at the back are left out
  ring: [[23.2, 5.4, 1], [16.6, 9.5, 1], [-13.9, -39.6, 0], [-6.8, -44.2, 2], [9.4, -55.6, 2], [26.9, -32.5, 2], [22.9, -29.6, 2], [30.1, -18.1, 2], [37.6, -15.4, 2], [28.4, 3, 0]],
  frames: { X: { wall: 0 }, W: { wall: 1 }, A: { wall: 1, from: [0, DEEP], to: [LONG, DEEP] }, end: { wall: 1, from: [0, 0], to: [0, DEEP] } },
  storeys: { 0: [[7.77, 'blind']], 1: [[LONG, 'blind']] },
  plain: [['X', -DEEP, null, -0.8, BASE, 0, SHADE], ['A', 0, null, -0.8, BASE, 0, 0x3f362f], ['end', 0, null, -0.8, BASE, 0, 0x6b6056]],
  boxes: [
    ...POSTS.flatMap((u) => [['W', u - 0.42, u + 0.42, -0.8, 3.3, -0.95, 0, MARBLE], ['W', u - 0.42, u + 0.42, 3.3, 19.4, 0, 0.22, MARBLE]]),
    ['W', 0, LONG, 3.3, BASE, -0.3, 0, MARBLE], ['X', 0, -DEEP, 3.3, BASE, -0.3, 0, MARBLE], ...[0, 1, 2, 3, 4].map((k) => ['W', 0, LONG, BASE + UP * k + 0.72, BASE + UP * k + 0.82, 0, 0.12, SHADE]),
    ['W', 0, LONG, 19.4, 20.3, -0.25, 0.23, MARBLE], ['X', 0.25, 7.77, 19.4, 20.29, -0.25, 0.02, MARBLE],
    ['W', 26.5, 27.6, 0.1, 1.9, 3.7, 4.7, 0xc0262a], ['W', 26.7, 27.4, 0.8, 1.3, 4.7, 4.73, 0xe9e4de],
    ...FLAGS.flatMap(([u, [a, b]]) => [['W', u + 0.06, u + 0.34, 5, 7.8, 1.42, 1.56, a], ['W', u + 0.34, u + 0.62, 5.3, 7.7, 1.45, 1.6, b]]),
  ],
  floors: [['W', [[0, 0], [LONG, 0], [LONG, DEEP], [0, DEEP]], BASE - 0.02, false, 0xa9a59c]],
  rounds: [...FLAGS.map(([u]) => ['W', u, 1.5, 0.05, 0, 8.1, 0xd4d4d0]), ['W', 25.2, 2.5, 0.05, 0, 2.7, 0x6a6a64], ['W', 25.2, 2.5, 0.2, 2.7, 3.08, 0xd9b45a], ...[[9, 0.25], [14.6, 0.2], [41.2, -0.25]].map(([u, y]) => ['W', u, 3.6, 2.1, -1.2, y, 0xd8d4cb])],
  boards: [...GAPS.flatMap((u, i) => [0, 1, 2, 3, 4].map((k) => ['W', u + 0.44, u + 6.01, BASE + UP * k + 0.84, BASE + UP * k + 2.8, 0.05, (i * 2 + k) % 3 ? 'glass' : 'blinds'])), ...GAPS.map((u) => ['A', u + 0.6, u + 5.8, 0, 3.1, 0.06, 'brown']), ['W', 29.4, 34.9, 2.8, 3.8, 0.06, 'city']],
  pictures: { glass: [330, 116, glass(9, 0)], blinds: [330, 116, glass(23, 0.35)], brown: [300, 180, brown], city: [600, 110, city] },
  street: [
    ...[[4.6, 7.6], [5.1, 3.3], [13.1, 7.1], [21.6, 6.6], [30.2, 6.4], [38.7, 6.2], [40.7, 3.1], [47.2, 6], [55.7, 5.9]].map(([u, o]) => ['clear', 'W', u, o, 1.6, 'tree']),
    ['orange', 'W', 19.7, 2.4, 0.8], ['palm', 'W', 28.4, 2.6, 0.6],
    // figs clipped round, green all year: the orange tree would bear fruit and the mulberry be bare
    ...[9, 14.6, 41.2].map((u) => ['bush', 'W', u, 3.6, 3.2]), ['bush', 'W', 21.6, 2.5, 0.8], ['bush', 'W', 24, 2.5, 0.8], ['bush', 'W', 59.4, 0.4, 1.3],
    ...[17, 20, 23, 26, 29, 32, 35, 38, 41, 44, 47, 50, 53, 56].map((u) => ['bollard', 'W', u, kerb(u)]),
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_21': { 18912: hotel, 19236: offices } };
