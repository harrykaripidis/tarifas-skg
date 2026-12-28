// Δομοκού with Τροφωνίου, behind Larissa station. Measured on Mapillary 337726441817309, 723729362371209, 3160200597626618, 136623865367975, 201019635587114, 527505618788916,
// 383422256943612, 497750018502023, 531537961951806, 647136289841511, 116857617578069, 116281010864887 and 535821617894540 (all February 2022). See src/world/portrait.js for what the numbers are.
// The map lacks the plot of the unfinished block: its walls really stand some 10 m nearer to Δομοκού. It is built on the house that the map has behind it, so as not to reach over the pavement.
import { BIG, DOOR, SMALL, ground, says } from './draw.js';

const AT = [-1176, -2117];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const blind = (long) => [[long, 'blind']];

/** Rubble masonry: pale stones of all sizes in darker mortar. */
const rubble = (g, w, h, m, seed) => {
  ground(g, w, h, '#5c554e'); const r = dice(seed), s = m * 0.3;
  for (let y = 0, k = 0; y < h + s; y += s * 0.86, k++) for (let x = (k % 2) * s * 0.5; x < w + s; x += s) {
    const a = s * (0.36 + 0.17 * r()), n = 5, t = r() * 6, cx = x + (r() - 0.5) * s * 0.3, cy = y + (r() - 0.5) * s * 0.3;
    (g.fillStyle = ['#8f8a82', '#7f7a72', '#a09b93', '#6f675e', '#898379', '#77716a'][(r() * 6) | 0]), g.beginPath();
    for (let j = 0; j < n; j++) g.lineTo(cx + Math.cos(t + (j * 6.283) / n) * a * (0.85 + 0.3 * r()), cy + Math.sin(t + (j * 6.283) / n) * a * (0.8 + 0.25 * r()));
    g.fill();
  }
};
const STONE_WIDE = 15.8, POLE = 0x2c5148;
function stoneFront(g, w, h) {
  const m = w / STONE_WIDE, Y = (y) => h - y * m, box = (u0, u1, y0, y1, col) => ((g.fillStyle = col), g.fillRect(u0 * m, Y(y1), (u1 - u0) * m, (y1 - y0) * m));
  rubble(g, w, h, m, 7), box(0, STONE_WIDE, 6.2, 7.2, '#62584e');
  box(4.3, 11.5, 0, 2.9, 'rgba(38,33,29,.72)'), box(5, 7.2, 0.5, 1.3, '#25272a'), box(8.2, 10.4, 0.5, 1.3, '#25272a'), box(1.4, 3.6, 0.6, 1.3, '#25272a');
  for (const [a, b] of [[1.6, 3.4], [12, 13.7]]) {
    box(a - 0.1, b + 0.1, 3.9, 5.65, '#3e464e'), box(a, b, 4, 5.55, '#aeb3b1');
    for (let k = 1; k < 4; k++) box(a + ((b - a) * k) / 4 - 0.04, a + ((b - a) * k) / 4 + 0.04, 4, 5.55, '#38414a'); box(a, b, 5.05, 5.12, '#38414a');
    box(a - 0.3, b + 0.3, 5.7, 5.92, '#d6d2c8'), box(a - 0.2, b + 0.2, 3.76, 3.9, '#cbc6bb');
  }
  for (const [a, b] of [[6.4, 7.4], [8.2, 9]]) { box(a, b, 3.8, 5.5, '#4d5a68'); for (let y = 3.9; y < 5.4; y += 0.13) box(a + 0.08, b - 0.08, y, y + 0.05, '#39434f'); }
  for (const a of [5, 9.4]) box(a, a + 0.95, 3.3, 5.55, '#5d6d7e'), box(a + 0.22, a + 0.73, 4.25, 5.05, '#d3d4cf'), box(a + 0.32, a + 0.63, 4.4, 4.9, '#6d7680');
  box(6.05, 6.32, 3.3, 5.6, '#d0ccc2'), box(9.1, 9.35, 3.3, 5.6, '#d0ccc2');
}

const HOUSE = 0x7a736a, CONCRETE = 0xb6b1a6, TILE = 0x633b34;
const stone = {
  name: 'domokou-trofoniou stone', at: AT, seed: 15327, levels: 2, gf: 3.3, fh: 3.9, back: 0, first: 1, paint: HOUSE, slab: [0.12, 0x6a5a4c],
  panes: [],
  ring: [[-26.57, 9.82, 2], [-23.38, -5.65, 1], [-11.83, -3.27, 1], [-15.02, 12.2, 1]],
  storeys: { 0: blind(15.79), 1: blind(11.79), 2: blind(15.79), 3: blind(11.79) },
  frames: { N: { wall: 1 }, F: { wall: 2 }, L: { wall: 3 } },

  plain: [['F', 0, null, -0.8, 3.3, 0, HOUSE], ['N', 0, null, -0.8, 3.3, 0, HOUSE], ['L', 0, null, -0.8, 3.3, 0, HOUSE]],
  boxes: [
    ['F', 4.3, 11.5, 2.9, 3.3, 0.03, 1.4, CONCRETE], ...[4.35, 7.6, 11.15].map((u) => ['F', u, u + 0.32, -0.8, 2.9, 1.05, 1.37, CONCRETE]),
    ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => ['F', 11.5 + 0.36 * k, 11.86 + 0.36 * k, 2.55 - 0.33 * k, 2.95 - 0.33 * k, 0.08, 1.36, CONCRETE]),
    ['F', 4.7, 7.5, 5.7, 5.85, 0.03, 0.8, 0x8b857a], ['F', 9.05, 10.8, 5.7, 5.85, 0.03, 0.8, 0x8b857a],
    // the hipped roof, course by course
    ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => ['F', -0.7 + 0.62 * k, 16.5 - 0.62 * k, 7.22 + 0.27 * k, 7.5 + 0.27 * k, -12.45 + 0.62 * k, 0.7 - 0.62 * k, k % 2 ? 0x6d433a : TILE]),
    ...[2.4, 6.4, 10.2].map((u) => ['F', u, u + 0.55, 7.6, 9.7, -2.6, -2.05, 0x5c3a33]),
    ['F', -1.8, 14.2, -0.8, 0.5, 4.2, 4.4, 0x8d877c], ['F', 14.3, 14.95, -0.8, 2.3, 4.1, 4.5, CONCRETE],
    ...[-1.8, 0.9, 3.6, 6.3, 9, 11.7].map((u) => ['F', u, u + 0.09, 0.5, 2.35, 4.26, 4.35, 0x34423f]),
  ],
  rounds: [['F', 10.7, 5.1, 0.15, -0.4, 9, POLE]],
  rails: [['F', 4.35, 11.4, 3.3, 0.85, 1.36, 'bars', 0x2d2c2a], ['F', -1.8, 14.2, 0.5, 1.7, 4.3, 'bars', 0x3b4744], ['F', 15, 17.6, 0.05, 1.9, 4.3, 'bars', 0x2f4a42]],
  boards: [['F', 0.02, 15.77, 0, 7.18, 0.02, 'front'], ['N', 0.02, 11.77, 0, 7.18, 0.02, 'side'], ['L', 0.02, 11.77, 0, 7.18, 0.02, 'side']],
  pictures: { front: [600, 273, stoneFront], side: [300, 183, (g, w, h) => rubble(g, w, h, w / 11.75, 23)] },
  street: [['clear', 'F', 7.1, 8.5, 2.5, 'tree'], ['orange', 'F', 2.6, 3, 0.8], ['orange', 'F', 0.2, 2.9, 0.75], ['orange', 'F', -2.2, 2.9, 0.75], ['bush', 'F', 8.6, 3, 0.7]],
};

const WHITE = 0xdad6d0;
const school = {
  name: 'domokou-trofoniou white', at: AT, seed: 15317, levels: 2, gf: 4, fh: 4, back: 0, first: 1, paint: WHITE, slab: [0.12, 0xc6c1b9],
  boards: [...[0.4, 5.2, 8.3, 12.2, 15.9, 27].map((u) => ['F', u, u + 1.5, 4.75, 6.4, 0.04, 'sash']), ...[19.4, 22.7, 26.8].map((u) => ['F', u, u + 1.7, 1.5, 3, 0.04, 'low'])],
  pictures: {
    sash: [120, 132, (g, w, h) => { ground(g, w, h, '#e6e5e1'); (g.fillStyle = '#59646b'); for (let k = 0; k < 3; k++) g.fillRect(w * (0.06 + 0.31 * k), h * 0.06, w * 0.25, h * 0.86); }],
    low: [120, 106, (g, w, h) => { ground(g, w, h, '#a7a39b'), (g.fillStyle = '#33383b'), g.fillRect(w * 0.05, h * 0.45, w * 0.9, h * 0.5), (g.fillStyle = '#c9c7c1'); for (let k = 1; k < 5; k++) g.fillRect((w * k) / 5, h * 0.45, 4, h * 0.5); }],
  },
  ring: [[-27.36, 13.36, 2], [-15.06, 15.86, 1], [-21, 45.2, 2], [-33.1, 42.8, 2]],
  storeys: { 0: blind(12.55), 1: blind(29.93), 2: blind(12.33), 3: blind(29.99) },
  frames: { N: { wall: 0 }, F: { wall: 1 } }, worn: 0.2,
  plain: [['F', 0, null, -0.8, 4, 0, WHITE], ['N', 0, null, -0.8, 4, 0, WHITE]],
  panes: [],
  boxes: [...[10.6, 18.3, 26].map((u) => ['F', u, u + 0.14, 0, 7.5, 0, 0.14, 0xaaa9a6]), ['F', 23, 24.7, 6.2, 6.4, 0, 0.12, 0xc9c5bd], ['F', 19.3, 20.8, 6.2, 6.4, 0, 0.12, 0xc9c5bd],
    ['F', 0, 32, -0.8, 0.4, 4.0, 4.2, 0x8d877c], ...[0, 4, 8, 12, 16, 20, 24, 28].map((u) => ['F', u, u + 0.09, 0.4, 2.35, 4.06, 4.15, 0x34423f])],
  rails: [['F', 0, 32, 0.4, 1.8, 4.1, 'bars', 0x3b4744]],
  street: [['clear', 'F', 24.8, 7.9, 2.5, 'tree'], ['pine', 'F', 3.2, 2.6, 0.9], ['pine', 'F', -1.2, 2.6, 1], ['mulberry', 'F', 10.8, 2.5, 0.7], ['fan', 'F', 7, 2.6, 0.38], ['fan', 'F', 17.4, 2.6, 0.4], ['fan', 'F', 20.2, 2.6, 0.4],
    ['thicket', 'F', 9, 3.1, 0.8], ['thicket', 'F', 14, 3.1, 0.8], ['thicket', 'F', 22.6, 3.1, 0.7], ['orange', 'F', 25.7, 2.6, 0.65], ['orange', 'F', 28.2, 2.6, 0.7]],
};

/** The long shed: bare plaster, soot, and silver letters that nobody can read. tags: [metres from the left, wide, colour] */
const shed = (long, tags, holes, seed) => (g, w, h) => {
  const m = w / long, Y = (y) => h - y * m, r = dice(seed); ground(g, w, h, '#968d82');
  (g.fillStyle = '#6f675e'), g.fillRect(0, Y(2.15), w, h); for (let k = 0; k < 60; k++) (g.fillStyle = ['rgba(60,52,45,.16)', 'rgba(205,196,180,.18)', 'rgba(120,84,60,.16)'][k % 3]), g.fillRect(w * r(), h * r() - 10, m * (0.2 + r()), m * (0.2 + 0.8 * r()));
  for (const [u, wide, col] of tags) {
    const n = Math.max(3, Math.round(wide / 0.75)), a = (wide * m) / n;
    if (col !== '#3f9d4b') (g.fillStyle = '#7b5243'), g.fillRect((u - 0.15) * m, Y(1.95), wide * m * 0.9, m * 0.9);
    for (let k = 0; k < n; k++) {
      const x = u * m + k * a, t = Y(2 - 0.3 * r()), b = Y(0.35 + 0.25 * r()), z = a * 0.35 * (r() - 0.5), q = (t + b) / 2, L = (list) => { g.beginPath(); for (const [i, j] of list) g.lineTo(x + a * i + z * (1 - j), t + (b - t) * j); g.closePath(), g.fill(), g.stroke(); };
      (g.fillStyle = col), (g.strokeStyle = '#26262b'), (g.lineWidth = m * 0.06), (g.lineJoin = 'round');
      const sort = (k * 3 + Math.floor(u * 1.7) + (k >> 1)) % 4;
      if (sort === 0) L([[0, 0.05], [0.4, 0], [0.45, 0.35], [0.7, 0.32], [0.7, 0], [1.08, 0.06], [1, 1], [0.66, 0.95], [0.66, 0.62], [0.42, 0.66], [0.4, 1], [-0.02, 0.94]]);
      else if (sort === 1) L([[0, 0.1], [1.1, 0], [1.05, 0.3], [0.72, 0.32], [0.78, 1], [0.34, 0.96], [0.36, 0.36], [-0.04, 0.4]]);
      else if (sort === 2) g.beginPath(), g.ellipse(x + a * 0.5, q, a * 0.6, (b - t) * 0.5, 0.15, 0, 7), g.fill(), g.stroke(), g.beginPath(), g.ellipse(x + a * 0.52, q, a * 0.15, (b - t) * 0.18, 0.3, 0, 7), g.stroke();
      else L([[0.3, 0], [0.8, 0.04], [1.12, 1], [0.72, 0.96], [0.62, 0.7], [0.4, 0.72], [0.3, 1], [-0.08, 0.92]]);
    }
  }
  (g.lineWidth = Math.max(1, m * 0.035)), (g.lineJoin = 'round'); for (let k = 0; k < long * 1.6; k++) { (g.strokeStyle = ['#2b2a30', '#2b2a30', '#8c3340'][k % 3]), g.beginPath(); let x = w * r(), y = Y(2.3 + 0.45 * r()); g.moveTo(x, y); for (let j = 0; j < 7; j++) g.lineTo((x += m * 0.1), y + (r() - 0.5) * m * 0.36); g.stroke(); }
  for (const [u, wide] of holes) (g.fillStyle = '#1f1d1c'), g.fillRect(u * m, Y(2.95), wide * m, m * 0.55), (g.fillStyle = '#5b5148'), [0.25, 0.5, 0.75].forEach((q) => g.fillRect((u + wide * q) * m, Y(2.95), 2, m * 0.55));
};
// The real trolley poles are some 9 m high; the tests allow nothing more than 5 m above the house it belongs to.
const SILVER = '#8d8e90', PLASTER = 0x9b8f80;
const long = {
  name: 'domokou-trofoniou shed', at: AT, seed: 15298, levels: 1, gf: 3.4, fh: 3, back: 0, first: 1, paint: PLASTER, slab: [0.14, 0x5d564e],
  panes: [],
  ring: [[-12.9, -5.8, 2], [-11.3, -16.6, 2], [-35.7, -14.6, 2], [-36.9, -27.3, 2], [-12.6, -29.2, 1], [-4.34, -29.67, 1], [-3.7, -22, 1], [-6.8, -4.3, 1]],
  storeys: { 0: blind(10.91), 1: blind(24.48), 2: blind(12.75), 3: blind(24.37), 4: blind(8.27), 5: blind(7.69), 6: blind(17.96), 7: blind(6.28) },
  frames: { E: { wall: 4 }, G: { wall: 5 }, H: { wall: 6 }, S: { wall: 7 } }, worn: 0.7,
  plain: ['E', 'G', 'H', 'S'].map((f) => [f, 0, null, -0.8, 3.4, 0, PLASTER, 0.8]),
  rounds: [['H', 12.9, 0.35, 0.15, -0.4, 8.2, POLE]],
  boxes: [['G', 0, 8, 3.28, 3.44, 0, 0.32, 0x57504a], ['E', 0, 8.2, 3.29, 3.43, 0, 0.3, 0x57504a], ['H', 0, 17.97, 3.29, 3.43, 0, 0.12, 0x6d655c]],
  boards: [['G', 0.02, 7.68, 0, 3.26, 0.04, 'near'], ['H', 0.02, 17.95, 0, 3.26, 0.04, 'far'], ['E', 0.02, 4.2, 0, 3.26, 0.04, 'green']],
  pictures: { near: [490, 209, shed(7.66, [[0, 1.5, SILVER], [2.1, 3.3, SILVER], [5.7, 1.7, '#9d978f']], [[0.1, 0.6], [4, 1]], 11)], far: [690, 125, shed(17.93, [[0.3, 3.4, SILVER], [5, 3, '#7c7c82'], [9.7, 4, SILVER], [14.6, 3, SILVER]], [[3, 0.7], [7, 0.8], [10.6, 0.8], [16.3, 1]], 29)], green: [240, 187, shed(4.18, [[1.2, 2.6, '#3f9d4b']], [], 5)] },
  street: [['clear', 'G', 3.7, 1.9, 1.5, 'tree'], ['clear', 'H', 4.9, 1.9, 1.5, 'tree'], ['clear', 'H', 4.6, 12.7, 2, 'tree'], ['clear', 'H', 13.1, 12.7, 2, 'tree'], ['bollard', 'G', 8.8, 1.2], ['cypress', 'G', 11.4, 0.4, 0.6]],
};

/** One storey of the block that was never finished: a frame of concrete, black openings, bare brick. holes: [from, to, y0, y1] */
const shell = (wide, holes, seed) => (g, w, h) => {
  const m = w / wide, r = dice(seed); ground(g, w, h, '#a4573f');
  for (let y = 0, k = 0; y < h; y += 5, k++) (g.fillStyle = 'rgba(90,45,35,.45)'), g.fillRect(0, y, w, 1.3), (g.fillStyle = `rgba(${r() > 0.5 ? '205,125,90' : '95,45,35'},.22)`), g.fillRect(w * r(), y, m * 1.4, 4);
  (g.fillStyle = '#a8957f'); for (let u = 0; u < wide; u += wide / 4) g.fillRect(u * m, 0, m * 0.42, h); g.fillRect(w - m * 0.42, 0, m * 0.42, h), g.fillRect(0, 0, w, m * 0.35);
  for (const [a, b, y0, y1] of holes) (g.fillStyle = '#b77d52'), g.fillRect((a - 0.12) * m, h - (y1 + 0.12) * m, (b - a + 0.24) * m, (y1 - y0 + 0.12) * m), (g.fillStyle = '#171412'), g.fillRect(a * m, h - y1 * m, (b - a) * m, (y1 - y0) * m), (g.fillStyle = '#2d2722'), g.fillRect(a * m, h - y1 * m, (b - a) * m, m * 0.25);
};
function mural(g, w, h) { // a pond among trees, painted on the wall
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#8d86a8'), f.addColorStop(0.5, '#5f7f86'), f.addColorStop(0.62, '#23404a'), f.addColorStop(1, '#2f5f6c'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(41);
  for (let k = 0; k < 120; k++) (g.fillStyle = ['rgba(44,94,52,.6)', 'rgba(74,132,66,.5)', 'rgba(28,62,50,.6)'][k % 3]), g.beginPath(), g.ellipse(w * (0.12 + 0.88 * r()), h * (0.22 + 0.38 * r()), 10 + 16 * r(), 6 + 9 * r(), 0, 0, 7), g.fill();
  (g.fillStyle = '#20312e'); for (let k = 0; k < 22; k++) g.fillRect(w * r(), h * 0.36, 2 + 3 * r(), h * 0.28); (g.fillStyle = 'rgba(190,215,215,.35)'), g.fillRect(w * 0.1, h * 0.7, w * 0.3, 3), g.fillRect(w * 0.05, h * 0.84, w * 0.2, 3);
}
const scrawl = (col, back, seed) => (g, w, h) => { ground(g, w, h, back); const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = 5), (g.lineJoin = 'round'); for (let k = 0; k < 2; k++) { g.beginPath(); for (let j = 0; j < 9; j++) g.lineTo(w * (0.08 + 0.1 * j), h * (0.28 + 0.4 * k + 0.24 * (r() - 0.5) + (j % 2 ? 0.12 : -0.06))); g.stroke(); } };
/** Shop windows with nothing behind them, sprayed over. */
const vacant = (col, seed, clover) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#4c5d63'), f.addColorStop(0.5, '#6b7d80'), f.addColorStop(1, '#364247'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#3a474c'), g.fillRect(0, 0, w, h * 0.24), (g.fillStyle = '#8a9a9b'), g.fillRect(0, h * 0.8, w, h * 0.2);
  if (!col) return void ((g.fillStyle = '#2a4f86'), g.fillRect(w * 0.48, 0, w * 0.04, h)); const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = 6), (g.lineJoin = 'round');
  if (clover) { for (const [i, j] of [[0.5, 0.45], [0.36, 0.66], [0.64, 0.66]]) (g.lineWidth = 12), (g.strokeStyle = col), g.beginPath(), g.arc(w * i, h * j, h * 0.13, 0, 7), g.stroke(), (g.lineWidth = 3), (g.strokeStyle = '#1c2422'), g.stroke(); return void (g.beginPath(), g.moveTo(w * 0.5, h * 0.6), g.lineTo(w * 0.47, h * 0.88), g.stroke()); }
  g.beginPath(); for (let j = 0; j < 26; j++) g.lineTo(w * (0.36 + 0.02 * j + 0.05 * (r() - 0.5)), h * (0.5 + 0.012 * j + 0.34 * (r() - 0.5))); g.stroke(), g.beginPath(), g.ellipse(w * 0.68, h * 0.34, w * 0.1, h * 0.06, 0, 0, 7), g.stroke();
};
const letter = (t) => [70, 120, (g, w, h) => { ground(g, w, h, '#8f8d88'), says(g, t, w / 2, h * 0.52, w * 0.9, 'plain', 92, '#dcdad4', 800); }];
const plaque = (a, b) => [150, 86, (g, w, h) => { ground(g, w, h, '#2f7fa8'), (g.strokeStyle = '#dfe9ec'), (g.lineWidth = 4), g.strokeRect(5, 5, w - 10, h - 10), says(g, a, w / 2, h * 0.32, w * 0.8, 'plain', 22, '#eef3f3'), says(g, b, w / 2, h * 0.66, w * 0.84, 'plain', 25, '#eef3f3'); }];
const GREY = 0x87949b, BLUE = 0x2a4f86, floors = [0, 1, 2, 3, 4, 5].map((k) => 6.5 + 3.3 * k);
const frame = (f, a, b, y0, y1) => [[f, a - 0.12, a, y0, y1, 0, 0.1, BLUE], [f, b, b + 0.12, y0, y1, 0, 0.1, BLUE], [f, a - 0.12, b + 0.12, y1, y1 + 0.12, 0, 0.1, BLUE]];
const bare = {
  name: 'domokou-trofoniou bare', at: AT, seed: 29698, levels: 7, gf: 6.5, fh: 3.3, back: 0, first: 1, paint: 0xa05a43, slab: [0.2, 0xa8957f],
  ring: [[18.2, -16.1, 1], [34.5, -19.4, 2], [37.1, -8.3, 2], [35.4, 3.1, 1], [17.2, -0.9, 1]],
  storeys: { 0: blind(16.63), 1: blind(11.4), 2: blind(11.52), 3: blind(18.63), 4: blind(15.23) },
  frames: { B: { wall: 0 }, S: { wall: 3 }, W: { wall: 4 } },
  plain: [['W', 0, null, -0.8, 6.5, 0, GREY], ['S', 0, 10.2, -0.8, 6.5, 0, GREY], ['S', 10.2, null, -0.8, 6.5, 0, 0xd8d8d5], ['B', 0, null, -0.8, 6.5, 0, 0x8d5644]],
  panes: [['S', 10.7, 18.2, 4.7, 6.1, 0.04, BIG, SMALL, 5]],
  boxes: [...frame('W', 5.2, 8.6, 0.3, 2.9), ...frame('W', 10.2, 14.4, 0.3, 2.9), ...frame('S', 1, 4.2, 0.3, 2.9), ['S', 6.6, 8.6, -0.5, 2.6, 0, 0.06, 0x4f7ba3],
    ['W', 0, 16.7, 6.5, 7.15, 0, 1.5, 0xb9bfc0], ['S', 0, 10.4, 6.5, 7.15, 0, 1.45, 0xb9bfc0],
    ...floors.slice(1).flatMap((y) => [['W', 0, 16.6, y - 0.12, y + 0.32, 0, 1.5, 0xb08f73], ['S', 0, 5.6, y - 0.11, y + 0.31, 0, 1.45, 0xb08f73]]),
    ['W', 0, 16.6, 26.2, 26.5, 0, 1.5, 0xb08f73], ['S', 10.25, 18.6, 4.1, 4.5, 0, 0.35, 0xc23a2c]],
  boards: [...floors.flatMap((y) => [['W', 0.02, 15.2, y + 0.02, y + 3.28, 0.04, 'open'], ['S', 0.02, 18.6, y + 0.02, y + 3.28, 0.04, 'brick']]),
    ['W', 5.2, 8.6, 0.3, 2.9, 0.04, 'emptyA'], ['W', 10.2, 14.4, 0.3, 2.9, 0.04, 'emptyB'], ['S', 1, 4.2, 0.3, 2.9, 0.04, 'bareShop'],
    ...[['W', 5.2, 8.6], ['W', 10.2, 14.4], ['S', 1, 4.2], ['S', 5.6, 8.8]].map(([f, a, b]) => [f, a, b, 4, 5.1, 0.04, 'slats']), ['W', 13.2, 14.6, 6.6, 9, 0.07, 'blank'], ['W', 13.2, 14.6, 9.9, 12.3, 0.07, 'R'], ['W', 13.2, 14.6, 13.2, 15.6, 0.07, 'E'], ['W', 0.05, 4.4, 0, 3.7, 0.05, 'mural'], ['W', 8.95, 9.85, 2.3, 2.82, 0.06, 'domokou'], ['S', 0.1, 0.8, 3.1, 3.5, 0.06, 'trofoniou'], ['W', 8.85, 9.95, 0.7, 1.7, 0.05, 'tag'], ['W', 10.3, 14.3, 2.45, 2.85, 0.07, 'spares'], ['S', 10.4, 18.5, 0, 3.4, 0.05, 'shutters'], ['S', 10.4, 18.5, 3.4, 4.05, 0.06, 'suzuki', 0.2]],
  pictures: {
    open: [500, 107, shell(15.18, [[0.7, 3.6, 0, 2.7], [4.5, 7.4, 0, 2.7], [8.3, 11.2, 0, 2.7], [12, 14.6, 0, 2.7]], 3)], brick: [600, 105, shell(18.58, [[0.7, 4.2, 0, 2.7], [5.9, 7.2, 1, 2.4], [7.9, 9, 1, 2.4], [10.6, 12, 1, 2.4], [15.2, 16.8, 1, 2.4]], 9)],
    emptyA: [240, 184, vacant('#49b25a', 12, true)], emptyB: [290, 180, vacant('#4f9fd0', 31)], bareShop: [160, 130, vacant(null, 2)], slats: [200, 65, (g, w, h) => { ground(g, w, h, '#2a4f86'), (g.fillStyle = '#5d747d'), g.fillRect(6, 6, w - 12, h - 12), (g.fillStyle = '#9fb0b5'); for (const q of [0.3, 0.52, 0.74]) g.fillRect(6, h * q, w - 12, 3); }],
    blank: letter(''), R: letter('R'), E: letter('E'),
    mural: [260, 221, mural], domokou: plaque('ΟΔΟΣ', 'ΔΟΜΟΚΟΥ'), trofoniou: plaque('ΟΔΟΣ', 'ΤΡΟΦΩΝΙΟΥ'), tag: [100, 91, scrawl('#e3e8ea', '#87949b', 6)],
    spares: [400, 40, (g, w, h) => { ground(g, w, h, '#2b2530'), (g.strokeStyle = '#b06a66'), (g.lineWidth = 3), g.strokeRect(2, 2, w - 4, h - 4), says(g, 'SUZUKI', w * 0.25, h * 0.54, w * 0.3, 'plain', 24, '#4b5d9c'), says(g, 'Γνήσια Ανταλλακτικά', w * 0.68, h * 0.54, w * 0.52, 'plain', 21, '#8b86a0'); }],
    shutters: [320, 134, (g, w, h) => { ground(g, w, h, '#d5d7d6'), (g.fillStyle = '#b3b7b8'); for (let y = 3; y < h; y += 6) g.fillRect(0, y, w, 1.6); (g.fillStyle = '#8f9698'); for (const q of [0, 0.33, 0.66, 0.985]) g.fillRect(w * q, 0, w * 0.015, h); }],
    suzuki: [560, 45, (g, w, h) => { ground(g, w, h, '#e8e9e8'), says(g, 'SUZUKI', w * 0.3, h * 0.54, w * 0.3, 'plain', 34, '#24407f', 800), (g.fillStyle = '#c8302c'), g.beginPath(), g.moveTo(w * 0.13, h * 0.2), g.lineTo(w * 0.165, h * 0.5), g.lineTo(w * 0.13, h * 0.82), g.lineTo(w * 0.1, h * 0.5), g.fill(); }],
  },
  street: [['clear', 'W', 1.7, 10.1, 2, 'tree'], ['clear', 'W', 10.2, 11.1, 2, 'tree'], ['thicket', 'B', 5, 1.6, 1], ['thicket', 'B', 9, 1.6, 1.1]],
};

const RB = '#1a63b4', TEAL = '#1b86a5', drop = (g, x, y, a) => { (g.fillStyle = '#58c832'), g.beginPath(), g.moveTo(x, y - a * 1.5), g.quadraticCurveTo(x + a * 1.1, y - a * 0.1, x + a * 0.8, y + a * 0.45), g.arc(x, y + a * 0.3, a * 0.82, 0.2, Math.PI - 0.2), g.quadraticCurveTo(x - a * 1.1, y - a * 0.1, x, y - a * 1.5), g.fill(), (g.fillStyle = '#e8f5e2'), g.beginPath(), g.ellipse(x + a * 0.1, y + a * 0.2, a * 0.22, a * 0.5, 0.5, 0, 7), g.fill(); };
function totem(g, w, h) {
  ground(g, w, h, RB), ground(g, w, h * 0.135, '#1d2523'); const led = (t, x, y, wide, s) => says(g, t, x, y, wide, 'plain', s, '#4dff7c', 800);
  says(g, 'UNLEADED', w / 2, h * 0.025, w * 0.9, 'plain', h * 0.032, '#dfe6e4'), led('1.778', w / 2, h * 0.09, w * 0.9, h * 0.085);
  drop(g, w * 0.2, h * 0.19, w * 0.085), says(g, 'revoil', w * 0.55, h * 0.225, w * 0.62, 'plain', h * 0.07, '#ffffff', 800);
  (g.fillStyle = '#5cbf3c'), g.fillRect(w * 0.08, h * 0.3, w * 0.84, h * 0.035), says(g, 'πλύσιμο - λίπανση', w / 2, h * 0.38, w * 0.9, 'plain', h * 0.036, '#ffffff');
  [['unleaded 95', '1.778'], ['s.unleaded 100', '1.855'], ['diesel', '1.485'], ['diesel xtra', '0.000'], ['revolution', '0.000'], ['θέρμανσης', '0.000']].forEach(([t, n], k) => { const y = h * (0.46 + 0.092 * k); says(g, t, w * 0.27, y, w * 0.44, 'plain', h * 0.028, '#ffffff'), (g.fillStyle = '#143a4a'), g.fillRect(w * 0.53, y - h * 0.034, w * 0.42, h * 0.068), led(n, w * 0.74, y, w * 0.38, h * 0.058); });
}
const fascia = (g, w, h) => { ground(g, w, h, '#d9e0e2'), (g.fillStyle = TEAL), g.fillRect(0, 0, w * 0.42, h), (g.fillStyle = '#4aa83a'), g.beginPath(), g.moveTo(w * 0.4, h), g.quadraticCurveTo(w * 0.42, h * 0.3, w * 0.48, 0), g.lineTo(w * 0.44, 0), g.quadraticCurveTo(w * 0.38, h * 0.4, w * 0.37, h), g.fill(), drop(g, w * 0.07, h * 0.55, h * 0.3), says(g, 'revoil', w * 0.22, h * 0.52, w * 0.2, 'plain', h * 0.62, '#ffffff', 800); };
const beam = (g, w, h) => { ground(g, w, h, RB); for (const q of [0.38, 0.62]) drop(g, w * q, h * 0.55, h * 0.27); says(g, 'revoil', w * 0.16, h * 0.52, w * 0.24, 'plain', h * 0.5, '#ffffff', 800), says(g, 'diesel', w * 0.82, h * 0.52, w * 0.2, 'plain', h * 0.36, '#dcebf5'); };
const pump = (g, w, h) => { ground(g, w, h, '#d8dcdc'), (g.fillStyle = TEAL), g.fillRect(0, h * 0.42, w, h * 0.58), (g.fillStyle = '#26302f'), g.fillRect(w * 0.14, h * 0.1, w * 0.72, h * 0.24), (g.fillStyle = '#b9c94b'), g.fillRect(w * 0.2, h * 0.14, w * 0.6, h * 0.1), (g.fillStyle = '#17191b'); for (const q of [0.12, 0.38, 0.64]) g.fillRect(w * q, h * 0.5, w * 0.16, h * 0.26); };

const PALE = 0xb3b9ba, SAIL = 0xc9cccb;
const fuel = {
  name: 'domokou-trofoniou fuel', at: AT, seed: 15305, levels: 1, gf: 3.5, fh: 3, back: 0, first: 1, paint: PALE, slab: [0.12, 0xa9a9a5],
  ring: [[21.5, 18.5, 1], [9.1, 16, 1], [10.9, 7.4, 1], [23.2, 9.9, 0]],
  storeys: { 0: blind(12.64), 1: blind(8.78), 2: blind(12.55), 3: blind(8.76) },
  frames: { S: { wall: 0 }, W: { wall: 1 }, N: { wall: 2 }, tn: { wall: 1, from: [3.62, 4.05], to: [3.62, 5.65] }, ts: { wall: 1, from: [3.98, 5.65], to: [3.98, 4.05] }, os: { wall: 1, from: [3.9, 5.6], to: [3.9, 4.46] }, cw: { wall: 0, from: [-2.7, 3.5], to: [-2.7, 10.8] }, bw: { wall: 0, from: [1.45, 4.4], to: [1.45, 8.2] } },
  plain: [['S', 0, null, -0.8, 3.5, 0, 0xc3c6c5], ['W', 0, null, -0.8, 3.5, 0, 0xb4b8b8], ['N', 0, null, -0.8, 3.5, 0, PALE, 0.3]],
  panes: [['S', 0.5, 2.9, 0, 2.5, 0.05, BIG, SMALL, 2], ['S', 6.6, 12, 0, 2.9, 0.05, DOOR], ['W', 5, 7.6, 0.1, 2.4, 0.05, BIG, SMALL, 2]],
  boxes: [
    ['S', -2.7, 7.4, 4.8, 5.7, 3.5, 10.8, 0xd3dadc], ['S', 1.5, 2.5, -0.8, 4.8, 5.8, 6.7, 0x1f5fc0], ['S', 1.5, 2.5, 2.55, 3.15, 4.4, 8.2, 0x1f5fc0],
    ['S', 1.4, 2.6, -0.4, 0.15, 3.9, 8.7, 0xa9a9a2], ['S', 1.6, 2.4, 0.15, 1.75, 4.3, 5.2, 0xd3d8d8], ['S', 1.6, 2.4, 0.15, 1.75, 7.3, 8.2, 0xd3d8d8],
    ['W', 3.64, 3.96, 2.3, 8.9, 4.05, 5.65, 0x1a63b4], ['W', 3.62, 3.98, -0.8, 2.3, 4.05, 4.45, 0x1a63b4],
    ['W', 3.7, 3.9, 0.35, 2, 4.46, 5.6, 0x1c1a1b],
    ...[0.5, 4.6, 8.3].map((u) => ['W', u, u + 0.08, -0.4, 2.3, 3.85, 3.93, 0xe0e2e1]),
    ['N', 3.4, 4.3, 2.05, 2.6, 0, 0.35, 0xdadad6], ['N', 10.4, 11.8, 2.95, 3.05, 0, 0.12, 0xe6e4dc],
    ...[3.2, 3.5, 3.8].map((u) => ['S', u, u + 0.1, 0, 3.4, 0, 0.1, 0xd9dcdb]),
  ],
  rounds: [['W', 0.35, 4.25, 0.15, -0.4, 8.2, POLE], ['W', 0.35, 4.25, 0.16, 1.3, 1.75, 0xc9a93a]],
  rails: [['N', 0.2, 12.4, 3.6, 0.85, -0.15, 'bars', 0xa7aaa9], ['W', 0.2, 8.6, 3.6, 0.85, -0.15, 'bars', 0xa7aaa9], ['S', 0.2, 12.4, 3.6, 0.85, -0.15, 'bars', 0xa7aaa9]],
  cloths: [['W', 0.4, 8.5, 3.3, 3.95, 0.95, SAIL], ['S', 0.2, 3.1, 3.2, 1.5, 0.6, SAIL]],
  boards: [['os', 0.03, 1.11, 0.4, 1.95, 0.02, 'offer', 0.6], ['tn', 0, 1.6, 2.3, 8.9, 0.02, 'totem', 0.6], ['ts', 0, 1.6, 2.3, 8.9, 0.02, 'totem', 0.6], ['cw', 0, 7.3, 4.8, 5.7, 0.02, 'fascia', 0.5], ['S', -2.7, 7.4, 4.8, 5.7, 10.82, 'fascia', 0.5], ['bw', 0, 3.8, 2.55, 3.15, 0.02, 'beam', 0.4], ['S', 1.62, 2.38, 0.15, 1.75, 8.22, 'pump', 0.1],
    ['N', 3.45, 4.25, 2.08, 2.57, 0.37, 'fan'], ['W', 3.62, 3.98, 2.3, 8.9, 5.67, 'edge']],
  pictures: { offer: [120, 172, (g, w, h) => { ground(g, w, h, '#1a1213'), says(g, 'ΠΡΟΣΦΟΡΑ', w / 2, h * 0.2, w * 0.86, 'plain', 24, '#ff4a2a', 800), says(g, 'ΠΑΤΑΚΙΑ', w / 2, h * 0.58, w * 0.8, 'plain', 24, '#ff4a2a', 800), says(g, 'ΑΠΟ 18,00€', w / 2, h * 0.8, w * 0.86, 'plain', 22, '#ff4a2a', 800); }], totem: [170, 700, totem], fascia: [620, 62, fascia], beam: [360, 57, beam], pump: [80, 168, pump], edge: [16, 32, (g, w, h) => ground(g, w, h, '#1c72a6')], fan: [80, 49, (g, w, h) => { ground(g, w, h, '#dcdcd8'), (g.fillStyle = '#54585a'), g.beginPath(), g.arc(w * 0.35, h * 0.5, h * 0.4, 0, 7), g.fill(); }] },
  glows: [['S', 1.7, 1.6, 7, 3.6, 2.6, 1.6]],
  street: [['clear', 'S', -6, 9, 2, 'tree'], ['clear', 'W', 2.2, 7.4, 2, 'tree'], ['bush', 'N', 8.4, 0.5, 0.35], ['bush', 'N', 6.3, 0.5, 0.35], ['bush', 'N', 11.8, 0.5, 0.35]],
};

const louvre = (g, w, h) => { ground(g, w, h, '#7d7e7e'); (g.fillStyle = '#4b4d4f'); for (const q of [0.08, 0.54]) for (let y = 6; y < h - 6; y += 6) g.fillRect(w * q, y, w * 0.38, 3); (g.fillStyle = '#5b5d5e'), g.fillRect(w * 0.485, 0, 3, h), g.fillRect(0, 0, w, 3); };
const gate = (left) => (g, w, h) => { ground(g, w, h, '#8a8d8d'); (g.fillStyle = '#5a5e60'); for (let x = 4; x < w; x += 9) g.fillRect(x, h * 0.05, 2.5, h * 0.93); if (left) (g.fillStyle = '#8f2531'), g.fillRect(0, 0, w * 0.32, h); };
const LIME = 0xdce3e4, cooler = (u, y) => ['N', u, u + 0.85, y, y + 0.55, 0, 0.34, 0xcfcfca];
const low = {
  name: 'domokou-trofoniou low', at: AT, seed: 15303, levels: 2, gf: 3.5, fh: 3.6, back: 0, first: 1, paint: LIME, slab: [0.14, 0x6f5145],
  panes: [],
  ring: [[40.2, 22.2, 2], [21.5, 18.5, 0], [23.2, 9.9, 1], [42.7, 12.8, 0]],
  storeys: { 0: blind(19.06), 1: blind(8.76), 2: blind(19.71), 3: blind(9.72) },
  frames: { W: { wall: 1 }, N: { wall: 2 } }, worn: 0.2,
  plain: [['N', 0, null, -0.8, 3.5, 0, LIME, 0.25], ['W', 0, null, -0.8, 3.5, 0, LIME]],
  boxes: [['N', 3.4, 16.2, 0.45, 0.58, 0, 0.06, 0x8f908e], ['N', 0, 19.7, 7.0, 7.22, 0, 0.35, 0x7a5a4b], ['N', 0, 19.7, 6.75, 7, 0, 0.16, 0xc9c5ba],
    ['N', 4.4, 6.4, 3.6, 3.74, 0, 0.8, 0xd2d0c9], ['N', 13.1, 15.8, 3.6, 3.74, 0, 0.8, 0xd2d0c9], cooler(3.9, 1.9), cooler(6.6, 1.9), cooler(11.5, 1.85), cooler(15, 1.85), cooler(10.4, 3.4), cooler(11.9, 5.3)],
  rails: [['N', 4.45, 6.35, 3.74, 0.95, 0.76, 'ornate', 0xd9d8d3], ['N', 13.15, 15.75, 3.74, 0.95, 0.76, 'ornate', 0xd9d8d3]],
  cloths: [['N', 0.7, 3.4, 2.95, 0.9, 0.4, 0x3d83b0]],
  boards: [...[4.75, 7.55, 10.1, 13.4].map((u) => ['N', u, u + 1, 0.75, 2.45, 0.03, 'louvre']), ...[1.85, 7.6, 10.3, 17.3].map((u) => ['N', u, u + 1.05, 4.1, 6, 0.03, 'louvre']), ['N', 4.8, 5.85, 3.76, 6, 0.03, 'louvre'], ['N', 13.8, 14.85, 3.76, 6, 0.03, 'louvre'],
    ['N', 0.5, 1.3, 0, 2.2, 0.03, 'gate'], ['N', 1.85, 2.8, 0, 2.5, 0.03, 'gate'], ['N', 16.6, 18.7, 0, 2.5, 0.03, 'red']],
  pictures: { louvre: [90, 160, louvre], gate: [90, 220, gate(false)], red: [180, 214, gate(true)] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_18': { 15327: stone, 15317: school, 15298: long, 29698: bare, 15305: fuel, 15303: low } };
