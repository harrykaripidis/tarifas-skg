// Πειραιώς where Ηρακλειδών meets it, measured on panoramas of 2022 and 2023 (Mapillary 1578595445979238, 1091549425569024, 1940046769714899, 622962349729233, 1931278703895701, 631762188468649, 257658876645851, 1397446054114734, 541688387466701, 572704100872637, 690330932156741).
// Offices on the north side, a theatre and a builders' yard on the south. Telephone numbers on the signs are left out. See src/world/portrait.js for what the numbers are.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-2039, -61], WHITE = 0xf4f3ee;

/** Walls that nobody drives past: closed, in one colour. */
const closed = (walls, col, to) => ({ storeys: Object.fromEntries(walls.map(([i, long]) => [i, [[long, 'blind', { tint: col }]]])), frames: Object.fromEntries(walls.map(([i]) => [`w${i}`, { wall: i }])), plain: walls.map(([i]) => [`w${i}`, 0, null, -0.8, to, 0, col]) });
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Letters of spray, one leaning on the other. */
function scrawl(g, x, y, n, size, col, seed, wide = 4) {
  const r = dice(seed * 977 + 3), face = wide > 5 ? 'fat' : ['comic', 'brush', 'thin'][seed % 3]; g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    const c = 'RHDMBCXESKLYNTOAF'[Math.floor(17 * r())];
    g.save(), g.translate(x + (k + 0.5) * size * 0.86, y + size * 0.14 * (r() - 0.5)), g.rotate(0.35 * (r() - 0.5)), g.transform(1, 0, -0.18, 1, 0, 0), (g.strokeStyle = col), (g.lineWidth = Math.max(1, wide / 2));
    says(g, c, 0, 0, size * 1.3, face, size * 1.05, col), g.strokeText(c, 0, 0, size * 1.3), g.restore();
  }
}

// ---- the offices with the yellow and blue bands
const YELLOW = 0xe6b853, ORANGE = 0xd4913a, SKY = 0xa3bbc6, SEA = 0x7e9da0, FLOOR = (k) => 5.2 + 3 * k;
const band = (path, k, col) => { const y = FLOOR(k) - 0.4; return { path, col, profile: [[0, y], [0.8, y + 0.12], [1.05, y + 1.2], [0.9, y + 1.2], [0.85, y + 1.1], [0, y + 1.1]] }; };
const COLS = [[0.75, 6.75], [7.3, 13.4], [14, 19.65]], SIDE = [[-1.05, 6.6], [6.75, 13.4], [13.55, 20.2], [20.35, 27.05]];
const north = closed([[0, 1.49], [1, 5.13], [2, 3.91], [3, 7.72], [4, 20.81], [5, 9.06], [10, 15.06]], WHITE, 5.2);
const bands = {
  name: 'pireos-iraklidon bands', at: AT, seed: 25717, levels: 5, gf: 5.2, fh: 3, back: 0, first: 9, paint: WHITE,
  ring: [[-45.3, -21.7, 0], [-44.2, -22.7, 2], [-39.9, -25.5, 2], [-37.4, -22.5, 2], [-31.2, -27.1, 2], [-39.2, -46.3, 0], [-30.8, -49.7, 1], [-18, -25.9, 1], [-20.7, -24.3, 1], [-18.9, -21.6, 1], [-35.7, -10.1, 0]],
  frames: { S: { wall: 9 }, K: { wall: 8 }, J: { wall: 7 }, H: { wall: 6 }, I: { wall: 9, from: [0, -3.24], to: [20.36, -3.24] }, ...north.frames },
  storeys: { 6: [[27.02, 'blind']], 7: [[3.14, 'blind']], 8: [[3.24, 'blind']], 9: [[20.36, 'blind']], ...north.storeys },
  plain: [['I', 0, null, -0.8, 5.2, 0, WHITE], ['J', 0, null, -0.8, 5.2, 0, WHITE], ['H', 0, null, -0.8, 5.2, 0, 0xd6d6d3], ...north.plain],
  panes: [
    ...COLS.flatMap(([a, z]) => [0, 1, 2, 3].map((k) => ['S', a, z, FLOOR(k) + 0.6, FLOOR(k) + 2.6, 0.04, BIG, OFFICE, 3, k + 1])), ...[0, 1, 2, 3].map((k) => ['K', 0.6, 3.1, FLOOR(k) + 0.6, FLOOR(k) + 2.6, 0.04, BIG, OFFICE, 1, k + 1]),
    ...SIDE.flatMap(([a, z]) => [0, 1, 2, 3].map((k) => ['H', Math.max(0.5, a), z - 0.4, FLOOR(k) + 0.6, FLOOR(k) + 2.5, 0.04, BIG, OFFICE, 3, k + 1])),
    ['I', 1.2, 5.6, 0, 4.5, 0.04, BIG, OFFICE, 3, 1], ['I', 6.2, 7, 0.9, 2.4, 0.04, SHOP, OFFICE, 1, 1], ['I', 7.9, 9.9, 0.9, 2.4, 0.04, BIG, OFFICE, 2, 1], ['I', 10.6, 12.8, 0.9, 2.4, 0.04, BIG, OFFICE, 2, 1], ['I', 7.9, 9.9, 3.3, 4.2, 0.04, BIG, OFFICE, 2, 1], ['I', 10.6, 12.8, 3.3, 4.2, 0.04, BIG, OFFICE, 2, 1], ['I', 13.8, 15.8, 0.9, 2.4, 0.04, BIG, OFFICE, 2, 1], ['I', 13.8, 15.8, 3.3, 4.2, 0.04, BIG, OFFICE, 2, 1],
    ['H', 0.9, 2.9, 0.95, 2.6, 0.04, BIG, OFFICE, 1, 1], ['H', 3.6, 5.7, 0.95, 2.6, 0.04, BIG, OFFICE, 1, 1], ['H', 0.8, 2.6, 3.5, 4.5, 0.04, BIG, OFFICE, 1, 1], ['H', 3.4, 5.6, 3.5, 4.5, 0.04, BIG, OFFICE, 1, 1], ['H', 7.7, 8.7, 0.8, 1.9, 0.04, BIG, OFFICE, 1, 1], ['H', 12.8, 13.6, 0.8, 1.9, 0.04, BIG, OFFICE, 1, 1], ['H', 15, 16.4, 0, 2.5, 0.04, DOOR], ['H', 18, 20, 0.95, 2.6, 0.04, BIG, OFFICE, 1, 1], ['H', 22, 24.4, 0.95, 2.6, 0.04, BIG, OFFICE, 1, 1],
  ],
  boxes: [
    ...[[0.05, 0.75], [6.75, 7.3], [13.4, 14], [19.65, 20.36]].flatMap(([a, z]) => [['S', a, z, -0.8, 5.2, -0.65, 0.06, 0xdcdcd8], ['S', a + 0.12, z - 0.12, 5.2, 18.1, 0, 1.12, WHITE]]),
    ...[6.62, 13.42, 20.22].map((u) => ['H', u, u + 0.14, 4.8, 17.6, 0, 1.12, WHITE]), ['J', 2.98, 3.14, 0, 18.1, 0, 0.16, WHITE], ['S', 0, 20.36, 5.02, 5.2, -0.3, 0.05, WHITE],
    ...[[0.8, 3], [3.5, 5.8]].map(([a, z]) => ['H', a, z, 0.82, 0.92, 0, 0.12, 0xc8c8c4]), ['S', 0, 20.36, 17.9, 18.4, -0.4, 0.1, WHITE],
  ],
  floors: [['S', [[0, 0], [20.36, 0], [20.36, -3.24], [0, -3.24]], 5.18, false, 0x9db6cc]],
  sweeps: [
    ...[[SKY, YELLOW, YELLOW, SKY, SEA], [SKY, SKY, YELLOW, YELLOW, SEA]].flatMap((l, c) => l.map((col, k) => band([['S', COLS[c][0] - 0.1], ['S', COLS[c][1] + 0.1]], k, col))),
    ...[SKY, YELLOW, YELLOW, YELLOW, YELLOW].map((col, k) => band([['S', 13.9], ['S'], ['K'], ['J', 3]], k, col)),
    ...[[SKY, SKY, SEA, YELLOW, YELLOW], [SKY, SKY, ORANGE, ORANGE, SEA], [ORANGE, ORANGE, YELLOW, YELLOW, SEA], [ORANGE, YELLOW, SKY, YELLOW, ORANGE]].flatMap((l, c) => l.map((col, k) => band([['H', SIDE[c][0]], ['H', SIDE[c][1]]], k, col))),
  ],
  boards: [['J', 0.3, 2.7, 0.3, 2.1, 0.03, 'tag'], ['w10', 8.6, 14.4, 10.2, 13.4, 0.03, 'high']],
  pictures: {
    tag: [240, 180, (g, w, h) => { ground(g, w, h, '#dadad6'); (g.fillStyle = '#c9d23c'), g.fillRect(w * 0.08, h * 0.3, w * 0.8, h * 0.55); scrawl(g, w * 0.12, h * 0.58, 4, h * 0.34, '#1c1d20', 5, 9), scrawl(g, w * 0.12, h * 0.58, 4, h * 0.34, '#eceae2', 5, 4), scrawl(g, w * 0.5, h * 0.16, 3, h * 0.16, '#26272a', 12, 3); }],
    high: [230, 126, (g, w, h) => { ground(g, w, h, '#e4e4e0'); (g.fillStyle = '#1b1c1e'); for (const [x, y, a, b] of [[0.04, 0.2, 0.1, 0.7], [0.18, 0.2, 0.2, 0.18], [0.18, 0.46, 0.2, 0.18], [0.18, 0.72, 0.2, 0.18], [0.43, 0.2, 0.09, 0.7], [0.56, 0.2, 0.09, 0.7], [0.56, 0.72, 0.18, 0.18], [0.78, 0.2, 0.17, 0.7]]) g.fillRect(w * x, h * y, w * a, h * b); }],
  },
};

// ---- the walls of an old house next to it, full of holes and spray
function plaster(g, w, h) {
  ground(g, w, h, '#dcd8d0'); const r = dice(31), y = (m) => h * (1 - m / 8.5);
  for (let k = 0; k < 130; k++) (g.fillStyle = ['rgba(120,112,100,.12)', 'rgba(255,255,255,.3)', 'rgba(150,110,80,.1)'][k % 3]), g.fillRect(w * r(), h * r(), 14 + 60 * r(), 6 + 26 * r());
  (g.fillStyle = '#c9a868'); g.beginPath(); for (let k = 0; k < 16; k++) g.lineTo(w * (0.13 + 0.012 * k), y(k % 2 ? 7.1 - 0.4 * r() : 6)); g.lineTo(w * 0.31, y(5.7)), g.lineTo(w * 0.13, y(5.7)), g.fill();
  for (let k = 0; k < 240; k++) (g.fillStyle = ['rgba(52,66,76,.3)', 'rgba(90,100,106,.3)', 'rgba(240,238,232,.35)'][k % 3]), g.fillRect(w * r(), y(4.6 - 1.7 * r()), 2 + 7 * r(), 8 + 44 * r());
  (g.fillStyle = '#8b7a68'), g.fillRect(0, y(8.1), w, 5), g.fillRect(0, y(7.6), w, 3);
  // where the windows were
  for (const [u, a, b, m] of [[0.17, 0.05, 0.8, 5], [0.38, 0.022, 0.55, 5.1], [0.6, 0.032, 1.2, 5], [0.84, 0.03, 1.3, 5.1]]) (g.fillStyle = '#9a8468'), g.beginPath(), g.ellipse(w * u, y(m), w * a * 1.35, (h * b) / 14, 0, 0, 7), g.fill(), (g.fillStyle = '#1d1a18'), g.beginPath(), g.ellipse(w * u, y(m), w * a, (h * b) / 17, 0, 0, 7), g.fill();
  scrawl(g, w * 0.58, y(6.5), 7, 22, '#4a3a4c', 3, 2), scrawl(g, w * 0.86, y(6.3), 3, 24, '#4a3a4c', 4, 3);
  scrawl(g, w * 0.05, y(3.6), 4, 34, '#2d3438', 9, 6), scrawl(g, w * 0.26, y(3.9), 8, 26, '#4a5a66', 15, 4), scrawl(g, w * 0.72, y(4.1), 4, 46, '#3c4f58', 22, 8);
  (g.fillStyle = '#9d9388'), g.fillRect(0, y(2.7), w * 0.74, h);
  (g.fillStyle = '#a83a3a'); for (const [a, z] of [[0, 0.2], [0.24, 0.31], [0.45, 0.52], [0.65, 0.71]]) g.fillRect(w * a, y(2.8), w * (z - a), h * 0.09);
  for (const [a, z, col] of [[0.09, 0.19, '#4c6058'], [0.32, 0.43, '#5d6e76'], [0.53, 0.64, '#3f5a50']]) { (g.fillStyle = col), g.fillRect(w * a, y(2.4), w * (z - a), h); (g.fillStyle = 'rgba(0,0,0,.35)'), g.fillRect(w * (a + z) * 0.5 - 1, y(2.4), 3, h); scrawl(g, w * a + 8, y(1.3), 2, 22, '#c9cfca', Math.round(a * 90), 2); }
  scrawl(g, w * 0.2, y(1.2), 3, 26, '#b03a44', 40, 4), scrawl(g, w * 0.02, y(1.9), 4, 20, '#b03a44', 44, 3);
  (g.fillStyle = '#d6cfb4'), g.beginPath(), g.moveTo(w * 0.745, y(2.75)), g.lineTo(w * 0.86, y(3.2)), g.lineTo(w * 0.975, y(2.75)), g.lineTo(w * 0.975, y(2.45)), g.lineTo(w * 0.745, y(2.45)), g.fill();
  (g.fillStyle = '#a9adae'), g.fillRect(w * 0.76, y(2.45), w * 0.2, h); (g.fillStyle = 'rgba(60,64,66,.5)'); for (let k = 0; k < 22; k++) g.fillRect(w * 0.76, y(2.45) + k * 6.5, w * 0.2, 1.5); scrawl(g, w * 0.78, y(1.2), 3, 30, '#3a3d42', 51, 4);
}
const flank = closed([[0, 19.31], [2, 19.17], [3, 11.16]], 0xc9b3a4, 3.6);
const shell = {
  name: 'pireos-iraklidon shell', at: AT, seed: 25718, levels: 2, gf: 3.6, fh: 4, back: 0, first: 9, paint: 0xdcd8d0,
  ring: [[-45.3, -21.7, 0], [-32.9, -6.9, 1], [-42.6, 0.9, 1], [-53.9, -14.6, 0]],
  frames: { S: { wall: 1 }, ...flank.frames }, storeys: { 1: [[12.45, 'blind']], ...flank.storeys },
  plain: [['S', 0, null, -0.8, 3.6, 0, 0xb9b0a6], ...flank.plain], panes: [],
  boxes: [['S', -0.1, 12.5, 8.4, 8.62, -0.3, 0.28, 0xa8937a], ['S', 0.3, 1.4, 0, 1.5, 0.05, 0.6, 0x3c4a42], ['w2', 0, 19.1, 8.4, 8.62, -0.3, 0.2, 0x9a7a66]],
  boards: [['S', 0.02, 12.43, 0, 8.4, 0.03, 'plaster'], ['w2', 0.2, 9.5, 0.3, 3.4, 0.03, 'spray'], ['w2', 9.6, 18.9, 0.3, 3.4, 0.03, 'spray']],
  pictures: { plaster: [540, 365, plaster], spray: [360, 120, (g, w, h) => { ground(g, w, h, '#a5584e'); scrawl(g, w * 0.05, h * 0.5, 5, h * 0.6, '#e4ded6', 8, 9), scrawl(g, w * 0.55, h * 0.55, 4, h * 0.6, '#2d3a44', 17, 8), scrawl(g, w * 0.55, h * 0.55, 4, h * 0.6, '#d9c9c0', 17, 3); }] },
};

// ---- the tower of blue glass, Πειραιώς 112
function curtain(g, w, h) {
  const f = g.createLinearGradient(0, 0, w * 0.4, h); f.addColorStop(0, '#5a9cc6'), f.addColorStop(0.4, '#3f7fb0'), f.addColorStop(0.62, '#79b2d2'), f.addColorStop(1, '#4889b6'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const r = dice(63), a = w / 12, b = h / 8;
  for (let i = 0; i < 12; i++) for (let j = 0; j < 8; j++) (g.fillStyle = r() < 0.5 ? `rgba(20,60,100,${0.13 * r()})` : `rgba(215,240,250,${0.14 * r()})`), g.fillRect(i * a, j * b, a, b);
  (g.fillStyle = '#5d7480'); for (let i = 0; i <= 12; i++) g.fillRect(i * a - 1.5, 0, 3, h); for (let j = 0; j <= 8; j++) g.fillRect(0, j * b - 1.5, w, 3);
}
const slats = (col, seed) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = 'rgba(0,0,0,.3)'); for (let y = 0; y < h; y += 7) g.fillRect(0, y, w, 2); (g.fillStyle = 'rgba(0,0,0,.45)'), g.fillRect(w / 2 - 3, 0, 6, h); if (seed) scrawl(g, w * 0.08, h * 0.74, 4, h * 0.3, '#5a5f9a', seed, 6), scrawl(g, w * 0.55, h * 0.74, 4, h * 0.32, '#9ca6a8', seed + 5, 6); };
function flame(g, x, y, r) { (g.fillStyle = '#4aa8c4'), g.beginPath(), g.moveTo(x, y - r), g.quadraticCurveTo(x + r, y, x + r * 0.55, y + r * 0.7), g.quadraticCurveTo(x, y + r * 1.15, x - r * 0.55, y + r * 0.7), g.quadraticCurveTo(x - r * 0.75, y + r * 0.1, x, y - r), g.fill(), (g.fillStyle = '#0f3c4c'), g.beginPath(), g.moveTo(x + r * 0.05, y - r * 0.2), g.quadraticCurveTo(x + r * 0.4, y + r * 0.45, x, y + r * 0.72), g.quadraticCurveTo(x - r * 0.35, y + r * 0.4, x + r * 0.05, y - r * 0.2), g.fill(); }
const CREAM = 0xddd6c8, DUSK = 0x3c3230;
const glass = {
  name: 'pireos-iraklidon glass', at: AT, seed: 25729, levels: 6, gf: 5.2, fh: 2.76, back: 0, first: 9, paint: 0xf2efe9,
  ring: [[5.2, -37.4, 1], [-11.4, -27.2, 1], [-21.9, -44.3, 2], [-13.3, -49.5, 1], [-15.7, -53.4, 0], [-13.3, -54.8, 0], [-11.4, -51.8, 0], [-9.7, -52.9, 2], [-7.9, -50, 2], [-4.1, -52.4, 0]],
  frames: { S: { wall: 0 }, W: { wall: 1 }, I: { wall: 0, from: [0, -2.6], to: [19.48, -2.6] }, end: { wall: 0, from: [19.4, -2.6], to: [19.4, 0] } },
  storeys: { 0: [[19.48, 'blind']], 1: [[20.07, 'blind']] },
  plain: [['I', 0, null, -0.8, 5.2, 0, DUSK], ['W', 0, 17.47, -0.8, 5.2, 0, 0x5a4a44], ['end', 0, null, -0.8, 5.2, 0, 0x8d8781]],
  panes: [['I', 0.5, 3.4, 0.2, 2.7, 0.05, BIG, SMALL, 1], ['I', 13.1, 15.6, 0.1, 2.5, 0.05, BIG, OFFICE, 1], ['W', 1, 15, 6.15, 7.9, 0.04, BIG, OFFICE, 4, 1]],
  boxes: [
    ['S', 0, 19.48, 5.05, 5.35, 0, 0.22, 0xeeece6], ['S', 0, 0.28, 5.2, 20.1, 0, 0.2, 0xeeece6], ['S', 19.2, 19.48, -0.8, 20.1, 0, 0.2, 0xeeece6], ['S', 0, 19.48, 19.9, 20.1, -0.3, 0.22, 0xeeece6],
    // the slab that floats over the roof, on its short pillars
    ['S', -0.3, 19.8, 21.6, 21.95, -2, 1.3, 0xece4cf], ...[0.5, 3.6, 6.7, 9.8, 12.9, 16, 19].map((u) => ['S', u - 0.18, u + 0.18, 20.1, 21.6, -0.5, -0.1, 0xece4cf]),
    ...[[1.3, 1.95], [9.4, 10.05], [18.2, 19.2]].map(([a, z]) => ['S', a, z, -0.8, 5.05, -0.7, -0.05, 0xc9c6c0]),
    ['I', 3.7, 12.9, 2.75, 3.7, 0, 0.45, 0x1f5f74], ['I', 12.7, 16.6, 2.6, 3.55, 0, 0.6, 0x2a7488], ['I', 0.3, 3.6, 2.75, 3.5, 0, 0.25, 0x7c2a30], ['I', 12.75, 13.1, 0, 2.6, 0, 0.2, 0x5a3f8c], ['I', 15.6, 16.6, 0, 2.6, 0, 0.2, 0x5a3f8c],
    // the low part towards Ηρακλειδών: shutters, and two rounded bands of concrete
    ['W', 0.2, 16, -0.6, 4.7, 0, 1.3, 0x4c403c], ['W', 16.5, 17.3, -0.6, 4.7, 0.15, 0.95, 0x6e252d], ['W', -0.1, 18.6, 4.65, 6.15, 0, 2.2, CREAM], ['W', -0.1, 16.4, 7.85, 9.15, 0, 2.4, CREAM], ['W', -0.1, 18.6, 5.35, 5.4, 2.2, 2.23, 0xa8a295], ['W', -0.1, 16.4, 8.5, 8.55, 2.4, 2.43, 0xa8a295],
  ],
  floors: [['S', [[0, 0], [19.48, 0], [19.48, -2.6], [0, -2.6]], 5.12, false, 0xb5aca4]],
  boards: [...[0, 1].flatMap((i) => [0, 1].map((j) => ['S', 0.28 + i * 9.46, 9.74 + i * 9.46, 5.35 + j * 7.28, 12.63 + j * 7.28, 0.06, 'curtain'])),
    ['I', 3.8, 8.2, 0.05, 2.75, 0.06, 'shutter'], ['I', 8.3, 12.7, 0.05, 2.75, 0.06, 'shutter'], ['I', 7.3, 9.1, 3.05, 4.9, 0.5, 'flame', 0.3], ['I', 12.72, 16.58, 2.62, 3.53, 0.63, 'number', 0.35], ['I', 0.32, 3.58, 2.77, 3.48, 0.28, 'moto', 0.25],
    ['W', 0.3, 8, 0, 4.6, 1.33, 'brown'], ['W', 8.1, 15.9, 0, 4.6, 1.33, 'brown'], ['W', 16.55, 17.25, 0.5, 4.3, 0.98, 'parts', 0.1]],
  pictures: {
    curtain: [400, 308, curtain], shutter: [220, 135, slats('#8d9092', 0)], brown: [380, 226, slats('#54443f', 33)], flame: [100, 102, (g, w, h) => (ground(g, w, h, '#3c3230'), flame(g, w / 2, h * 0.48, h * 0.42))],
    number: plate(330, 78, '#c9cfc9', [['ΚΤΙΡΙΟ', 0.29, 'plain', 32, '#23282a'], ['ΠΕΙΡΑΙΩΣ 112', 0.72, 'plain', 32, '#23282a']]), moto: plate(300, 66, '#7c2a30', [['MOTO RACING CENTER', 0.54, 'plain', 30, '#d9b9a8']]),
    parts: [70, 380, (g, w, h) => { ground(g, w, h, '#74262e'); [...'ΑΝΤΑΛΛΑΚΤΙΚΑ'].forEach((c, k) => says(g, c, w * 0.33, h * (0.05 + k * 0.056), w, 'plain', 17, '#ecdcd6')), [...'ΑΞΕΣΟΥΑΡ'].forEach((c, k) => says(g, c, w * 0.72, h * (0.05 + k * 0.08), w, 'plain', 17, '#ecdcd6')), [...'ΜΟΤΟ'].forEach((c, k) => says(g, c, w * 0.5, h * (0.77 + k * 0.066), w, 'plain', 24, '#fff')); }],
  },
  glows: [['I', 14.4, 1.4, 3, 1.6, 2, 2.1]],
};

// ---- between the two, white with bands
const HIGH = (k) => 4.9 + 2.52 * k;
const white = {
  name: 'pireos-iraklidon white', at: AT, seed: 25730, levels: 5, gf: 4.9, fh: 2.28, back: 0, first: 9, paint: 0xe9e9ea,
  ring: [[13.7, -42.6, 1], [5.2, -37.4, 0], [-5.9, -55.2, 2], [-11.4, -51.8, 0], [-16.3, -59.6, 2], [-2.2, -68.3, 0]],
  frames: { S: { wall: 0 }, I: { wall: 0, from: [0, -2.2], to: [9.96, -2.2] }, a: { wall: 0, from: [0.05, 0], to: [0.05, -2.2] }, z: { wall: 0, from: [9.9, -2.2], to: [9.9, 0] } },
  storeys: { 0: [[9.96, 'blind']] },
  plain: [['I', 0, null, -0.8, 4.9, 0, 0x37302c], ['a', 0, null, -0.8, 4.9, 0, 0xd2d2d2], ['z', 0, null, -0.8, 4.9, 0, 0xd2d2d2]],
  panes: [...[0, 1, 2, 3].map((k) => ['S', 0.5, 9.45, HIGH(k) + 0.7, HIGH(k) + 2.45, 0.04, BIG, OFFICE, 7, k + 1]), ['I', 3.6, 6, 0.1, 3, 0.04, BIG, OFFICE, 1, 1]],
  boxes: [...[0, 1, 2, 3, 4].map((k) => ['S', 0, 9.96, HIGH(k) - 0.1, HIGH(k) + (k > 3 ? 0.35 : 0.7), 0, 0.75, 0xeeeeef]), ...[[0, 0.45], [9.5, 9.96]].map(([a, z]) => ['S', a, z, -0.8, 15, -0.5, 0.6, 0xeeeeef]), ...[0, 1, 2, 3].map((k) => ['S', 0.45, 9.5, HIGH(k) + 1.35, HIGH(k) + 1.41, 0.55, 0.6, 0x5a7aa4])],
  floors: [['S', [[0, 0], [9.96, 0], [9.96, -2.2], [0, -2.2]], 4.82, false, 0xa9a5a0]],
  rails: [['S', 0, 9.96, 15.3, 0.9, 0.1, 'bars', 0xb8bcc0]], hedges: [['S', 2, 2.9, -0.6, 0.9], ['S', 6.6, 8, -0.6, 0.8]],
  boards: [['I', 6.3, 7.9, 2.5, 3.5, 0.05, 'small']], pictures: { small: [130, 82, (g, w, h) => { ground(g, w, h, '#d9d6cf'); (g.fillStyle = '#4a4b50'); for (const y of [0.12, 0.3, 0.62, 0.8]) g.fillRect(w * 0.08, h * y, w * 0.84, h * 0.07); (g.fillStyle = '#2f3f78'), g.fillRect(w * 0.08, h * 0.42, w * 0.84, h * 0.14); }] },
};

// ---- the cream one with dark glass and the oven on the ground floor
function navy(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#56718c'), f.addColorStop(0.5, '#3b5370'), f.addColorStop(1, '#2b3f58'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const r = dice(17), a = w / 6, b = h / 8; for (let i = 0; i < 6; i++) for (let j = 0; j < 8; j++) (g.fillStyle = `rgba(${r() < 0.4 ? '150,180,205' : '16,26,40'},${0.35 * r()})`), g.fillRect(i * a, j * b, a, b);
  (g.fillStyle = '#4c6a58'); for (let i = 0; i <= 6; i++) g.fillRect(i * a - 2, 0, 4, h); for (let j = 0; j <= 8; j++) g.fillRect(0, j * b - (j % 2 ? 1 : 3), w, j % 2 ? 2 : 6);
}
const arch = (text) => (g, w, h) => {
  ground(g, w, h, '#d9bd78'), (g.fillStyle = '#33302a'), g.beginPath(), g.moveTo(0, h), g.quadraticCurveTo(w * 0.08, h * 0.02, w / 2, h * 0.02), g.quadraticCurveTo(w * 0.92, h * 0.02, w, h), g.fill();
  [...text].forEach((c, k) => { const t = (k + 0.5) / text.length - 0.5; g.save(), g.translate(w * (0.5 + t * 0.72), h * (0.52 + t * t * 0.9)), g.rotate(t * 0.55), says(g, c, 0, 0, 60, 'slab', h * 0.4, '#d8c48a'), g.restore(); });
};
const IVORY = 0xe6d9ae, lane = closed([[5, 42.79]], 0xddd3b4, 4.6);
const oven = {
  name: 'pireos-iraklidon oven', at: AT, seed: 25731, levels: 5, gf: 4.6, fh: 2.45, back: 0, first: 9, paint: IVORY,
  ring: [[-2.2, -68.3, 0], [-6.1, -65.9, 2], [-9.5, -71.3, 2], [-5.1, -74.1, 2], [-8.4, -79.4, 2], [2.6, -86, 1], [26.2, -50.3, 1], [13.7, -42.6, 0]],
  frames: { S: { wall: 6 }, I: { wall: 6, from: [0, -2], to: [14.68, -2] }, a: { wall: 6, from: [0.05, 0], to: [0.05, -2] }, z: { wall: 6, from: [14.6, -2], to: [14.6, 0] }, ...lane.frames },
  storeys: { 6: [[14.68, 'blind']], ...lane.storeys },
  plain: [['I', 0, null, -0.8, 4.6, 0, 0xd9bd78], ['a', 0, null, -0.8, 4.6, 0, IVORY], ['z', 0, null, -0.8, 4.6, 0, IVORY], ...lane.plain],
  panes: [['I', 1.2, 3.5, 0, 3.2, 0.05, DOOR], ['I', 5.2, 9.4, 0.7, 2.6, 0.05, BIG, CAFE, 2], ['I', 10.3, 13.7, 0.1, 2.6, 0.05, BIG, CAFE, 2], ['S', 0.9, 3.5, 16.1, 17.3, 0.34, BIG, OFFICE, 2, 5], ...[5.4, 7.9, 10.3, 12.8].map((y, k) => ['w5', 6, 20, y, y + 1.4, 0.04, WINDOW, 0, 4, k + 1])],
  boxes: [
    ['S', 0, 14.68, 3.9, 5.35, 0, 0.75, IVORY], ['S', 2.6, 4.4, 3.8, 5.8, 0.75, 1, IVORY], ['S', 0, 14.68, 14.3, 15.4, 0, 0.6, IVORY], ...[[0, 0.42], [4, 4.5], [12.4, 12.9], [14.26, 14.68]].map(([a, z]) => ['S', a, z, -0.8, 15.4, -0.5, 0.7, IVORY]),
    ['S', 0, 4.4, 15.4, 18.1, -5, 0.3, IVORY], ['S', 0.8, 3.6, 15.95, 16.08, 0.3, 0.45, 0xcdbf93],
    ['S', 4.6, 9.8, 17, 17.14, -4, -0.4, 0x3d3a38], ...[4.8, 7.2, 9.6].map((u) => ['S', u - 0.05, u + 0.05, 15.4, 17, -0.6, -0.5, 0x3d3a38]),
    ['I', 9.5, 10.2, -0.6, 2.7, 0, 0.18, 0x9c5a40], ['I', 4.4, 5.1, -0.6, 2.7, 0, 0.18, 0x9c5a40], ['I', 0.9, 3.8, 3.2, 3.45, 0, 0.2, 0xeeeade],
  ],
  floors: [['S', [[0, 0], [14.68, 0], [14.68, -2], [0, -2]], 4.5, false, 0xd8cda8]], hedges: [['I', 5.4, 6.6, 1.2, 0.6], ['I', 10.6, 13.4, 1.2, 0.7]],
  boards: [['S', 0.45, 3.98, 5.4, 14.28, 0.06, 'navy'], ['S', 4.52, 8.44, 5.4, 14.28, 0.06, 'navy'], ['S', 8.46, 12.38, 5.4, 14.28, 0.06, 'navy'], ['S', 12.92, 14.24, 5.4, 14.28, 0.06, 'slim'], ['I', 5.3, 9.3, 2.75, 3.75, 0.06, 'baker', 0.25], ['I', 10.4, 13.6, 2.75, 3.75, 0.06, 'bread', 0.25]],
  pictures: { navy: [160, 362, navy], slim: [54, 362, navy], baker: [330, 83, arch('ΓΟΛΙΚΙΔΗΣ')], bread: [264, 83, arch('ΦΟΥΡΝΟΣ')] },
  glows: [['I', 7.3, 1.5, 3, 2.4, 1.9, 1.2], ['I', 12, 1.5, 3, 2.4, 1.9, 1.2]],
};

// ---- the theatre under the flats, and the yard at its side
const OLIVE = '#5f6a45', CREAMY = '#d6d3a2';
function players(g, w, h) {
  ground(g, w, h, OLIVE), says(g, 'ΟΙ ΠΑΙΧΤΕΣ', w * 0.52, h * 0.45, w * 0.42, 'tight', h * 0.4, CREAMY), says(g, 'του ΝΙΚΟΛΑΪ ΓΚΟΓΚΟΛ', w * 0.52, h * 0.16, w * 0.3, 'plain', h * 0.1, CREAMY), (g.fillStyle = CREAMY), g.fillRect(w * 0.34, h * 0.68, w * 0.36, 2);
  // the company, as a stencil without features
  for (const x of [0.13, 0.86]) [[-0.09, 0.62, 0], [0.09, 0.6, 0], [-0.045, 0.42, 1], [0.05, 0.4, 1], [0, 0.66, 2]].forEach(([d, y, k]) => {
    const a = w * (x + d), b = h * y, q = h * 0.115, [coat, face] = k % 2 ? ['#3a4030', '#c9c696'] : ['#2b3024', CREAMY];
    (g.fillStyle = coat), g.beginPath(), g.moveTo(a - q * 3, h), g.quadraticCurveTo(a - q * 2.4, b + q, a, b + q * 0.9), g.quadraticCurveTo(a + q * 2.4, b + q, a + q * 3, h), g.fill(), g.beginPath(), g.arc(a, b - q * 0.25, q * 1.12, 0, 7), g.fill();
    (g.fillStyle = face), g.beginPath(), g.ellipse(a, b, q * 0.72, q * 0.92, 0, 0, 7), g.fill(), (g.fillStyle = coat), g.fillRect(a - q * 0.75, b - q * 0.35, q * 1.5, q * 0.22), g.fillRect(a - q * 0.4, b + q * 0.32, q * 0.8, q * 0.2);
    if (k !== 1) g.fillRect(a - q * 1.5, b - q * 0.95, q * 3, q * 0.3), g.fillRect(a - q * 0.8, b - q * 1.7, q * 1.6, q * 0.9);
  });
}
function longer(g, w, h) {
  ground(g, w, h, OLIVE), says(g, 'ΟΙ ΠΑΙΧΤΕΣ', w * 0.24, h * 0.56, w * 0.38, 'tight', h * 0.46, CREAMY), says(g, 'του ΝΙΚΟΛΑΪ ΓΚΟΓΚΟΛ', w * 0.3, h * 0.2, w * 0.24, 'plain', h * 0.1, CREAMY), (g.fillStyle = 'rgba(214,211,162,.75)');
  for (let k = 0; k < 7; k++) g.fillRect(w * (0.52 + (k % 2) * 0.02), h * (0.14 + 0.11 * k), w * (0.42 - (k % 3) * 0.04), 2.5);
}
function tale(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#c86f3a'), f.addColorStop(1, '#d8854a'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#7f97a8'), g.beginPath(), g.ellipse(w * 0.08, h * 0.5, w * 0.035, h * 0.34, 0.5, 0, 7), g.fill(), (g.fillStyle = '#e8c2a4'), g.beginPath(), g.arc(w * 0.085, h * 0.3, h * 0.13, 0, 7), g.fill();
  says(g, 'Παραμύθι χωρίς όνομα', w * 0.56 + 2, h * 0.52 + 2, w * 0.76, 'comic', h * 0.5, '#7a3f22'), says(g, 'Παραμύθι χωρίς όνομα', w * 0.56, h * 0.52, w * 0.76, 'comic', h * 0.5, '#e9dfd2');
}
const dream = (g, w, h) => { ground(g, w, h, '#4c3134'), says(g, 'ΤΟ ΟΝΕΙΡΟ', w * 0.42, h * 0.33, w * 0.42, 'didot', h * 0.36, '#ece4dc'), says(g, 'ΕΝΟΣ ΓΕΛΟΙΟΥ', w * 0.42, h * 0.7, w * 0.46, 'didot', h * 0.36, '#ece4dc'); (g.fillStyle = '#b98a8a'), g.beginPath(), g.ellipse(w * 0.1, h * 0.55, w * 0.06, h * 0.36, -0.5, 0, 7), g.ellipse(w * 0.84, h * 0.5, w * 0.06, h * 0.32, 0.5, 0, 7), g.fill(); };
function neon(g, w, h) { ground(g, w, h, '#2a1716'); g.strokeStyle = '#8a2f2a', g.lineWidth = 3, g.strokeRect(4, 4, w - 8, h - 8), says(g, 'ΚΙΒΩΤΟΣ', w / 2, h * 0.54, w * 0.8, 'thin', h * 0.6, '#f0a07a'); }
function showcase(g, w, h) {
  ground(g, w, h, '#33261c'), (g.fillStyle = '#6e5a34'), g.fillRect(6, 6, w - 12, h - 12), says(g, 'ΟΙ ΠΑΙΧΤΕΣ', w / 2, h * 0.17, w * 0.8, 'tight', h * 0.2, CREAMY);
  for (let k = 0; k < 6; k++) (g.fillStyle = k % 2 ? '#b98a4a' : '#d6b36a'), g.fillRect(w * (0.08 + 0.29 * (k % 3)), h * (0.34 + 0.31 * Math.floor(k / 3)), w * 0.25, h * 0.26);
}
const VIOLET = '#3a2f7c';
function roofOf(g, x, y, r) { (g.fillStyle = '#c23b46'), g.beginPath(), g.moveTo(x - r, y), g.lineTo(x, y - r * 0.62), g.lineTo(x + r, y), g.lineTo(x + r * 0.8, y), g.lineTo(x + r * 0.8, y + r * 0.62), g.lineTo(x + r * 0.55, y + r * 0.62), g.lineTo(x + r * 0.55, y - r * 0.02), g.lineTo(x, y - r * 0.34), g.lineTo(x - r * 0.55, y - r * 0.02), g.lineTo(x - r * 0.55, y + r * 0.62), g.lineTo(x - r * 0.8, y + r * 0.62), g.lineTo(x - r * 0.8, y), g.fill(); }
function yardSign(g, w, h) {
  ground(g, w, h, '#54418f'), (g.fillStyle = '#e8e2ea'), g.fillRect(0, h * 0.08, w * 0.29, h * 0.84), roofOf(g, w * 0.145, h * 0.52, w * 0.12), says(g, 'ΛΙΟΛΗΣ', w * 0.145, h * 0.62, w * 0.14, 'slab', h * 0.17, '#8a2f58');
  says(g, 'ΟΙΚΟΔΟΜΙΚΑ - ΜΟΝΩΤΙΚΑ ΥΛΙΚΑ', w * 0.64, h * 0.3, w * 0.66, 'plain', h * 0.21, '#fff'), says(g, 'ΞΗΡΑ ΔΟΜΗΣΗ - ΚΑΥΣΟΞΥΛΑ', w * 0.64, h * 0.64, w * 0.6, 'plain', h * 0.21, '#fff');
}
function products(g, w, h) {
  ground(g, w, h, '#eceae6'); ['ΠΑΤΗΤΗ ΤΣΙΜΕΝΤΟΚΟΝΙΑ', 'ΧΑΛΑΖΙΑΚΟ ΨΗΦΙΔΩΤΟ', 'ΦΥΣΙΚΗ ΒΑΦΗ ΚΟΥΡΑΣΑΝΙ', 'ΒΟΤΣΑΛΩΤΟ ΔΑΠΕΔΟ', 'ΚΟΛΛΕΣ ΠΛΑΚΙΔΙΩΝ', 'ΜΟΝΩΤΙΚΑ - ΣΟΒΑΔΕΣ'].forEach((t, k) => says(g, t, w * 0.36, h * (0.12 + 0.125 * k), w * 0.56, 'plain', h * 0.085, '#3a3c42'));
  (g.fillStyle = '#6a3d8c'), g.fillRect(w * 0.76, h * 0.14, w * 0.15, h * 0.42), (g.fillStyle = '#c03a46'), g.fillRect(0, h * 0.88, w, h * 0.12), says(g, 'liolis-oikodomika.gr', w * 0.4, h * 0.945, w * 0.6, 'plain', h * 0.08, '#fff');
}
function wares(g, w, h) { ground(g, w, h, VIOLET); const r = dice(3); for (let k = 0; k < 8; k++) { const x = w * (0.05 + 0.122 * k); (g.fillStyle = ['#d9d4c8', '#c4553c', '#b9bcc0', '#d0a060'][k % 4]), g.fillRect(x, h * (0.3 - 0.1 * r()), w * 0.07, h * 0.55), (g.fillStyle = 'rgba(0,0,0,.25)'), g.fillRect(x, h * 0.55, w * 0.07, 3); } }
const prolat = (g, w, h) => { ground(g, w, h, '#eceae6'); (g.fillStyle = VIOLET), g.fillRect(0, 0, w, h * 0.24), says(g, 'ΜΟΝΩΤΙΚΑ', w / 2, h * 0.13, w * 0.8, 'plain', h * 0.17, '#fff'), says(g, 'ΠΡΟΛΑΤ', w / 2, h * 0.52, w * 0.8, 'plain', h * 0.24, '#33353c'), (g.fillStyle = '#c03a46'), g.fillRect(0, h * 0.86, w, h * 0.14); };

const RED = 0x722622, FLAT = (k) => 5.8 + 2.95 * k, RENDER = 0xb8aa98;
const rear = closed([[0, 7.99], [8, 7.8]], 0xb5a792, 5.8);
const theatre = {
  name: 'pireos-iraklidon theatre', at: AT, seed: 6329, levels: 7, gf: 5.8, fh: 2.95, back: 1, first: 1, paint: RENDER, slab: [0.3, 0xb5a996], sun: true,
  ring: [[-15.5, 28.9, 2], [-22.1, 33.4, 2], [-20.5, 35.8, 0], [-29.8, 42.2, 2], [-31.7, 39.4, 2], [-34, 40.7, 0], [-40.2, 31.9, 1], [-27.7, 22.2, 1], [-18.5, 21.7, 1]],
  frames: { N: { wall: 7 }, W: { wall: 6 }, n: { wall: 7, from: [1, -2.6], to: [8.39, -2.6] }, w: { wall: 6, from: [0.82, -2.6], to: [12, -2.6] }, a: { wall: 7, from: [1, 0], to: [1, -2.6] }, z: { wall: 6, from: [12, -2.6], to: [12, 0] }, yard: { wall: 7, from: [-13.6, -0.6], to: [-0.1, -0.5] }, ...rear.frames },
  storeys: { 7: [[9.21, 'flats', { deep: 1.4 }]], 6: [[12, 'flats', { deep: 1.4 }], [15.82, 'blind']], ...rear.storeys },
  plain: [['N', 0, 1, -0.8, 5.8, 0, 0x8b8a86], ['N', 1, null, 4.2, 5.8, 0, 0x6b6a5c], ['W', 0, 12, 4.2, 5.8, 0, 0x6b6a5c], ['W', 12, null, -0.8, 5.8, 0, RENDER], ['n', 0, null, -0.4, 4.3, 0, 0x4a3a34], ['w', 0, null, -0.4, 4.3, 0, 0x4a3a34], ['a', 0, null, -0.4, 4.3, 0, 0x8b8a86], ['z', 0, null, -0.4, 4.3, 0, RENDER], ...rear.plain],
  panes: [['n', 1.2, 3.6, 0.2, 2.6, 0.05, BIG, OFFICE, 1], ['w', 0.2, 1.7, 0, 2.6, 0.05, DOOR], ['w', 2.1, 4.8, 1.1, 2.6, 0.05, BIG, CAFE, 2], ['w', 6.2, 8.8, 0, 2.6, 0.05, BIG, CAFE, 2], ...[0, 1, 2, 3, 4].map((k) => ['W', 12.7, 15.7, FLAT(k), FLAT(k + 1), 0.03, WINDOW, 0, 1, k + 1])],
  boxes: [
    ...[['N', 1, 1.6], ['W', -0.3, 0.45], ['W', 5.4, 6.1], ['W', 11.3, 12]].flatMap(([f, a, z]) => [[f, a, z, -0.6, 4.2, -0.8, -0.1, RED], [f, a + 0.03, z - 0.03, 1.5, 3.1, -0.82, -0.07, 0x8f9290]]),
    ['w', 2, 4.9, 0, 1.1, 0, 0.08, RED], ['w', 9.2, 11, 0, 2.6, 0, 0.06, RED], ['N', 0.9, 9.3, 4.15, 4.28, 0, 0.2, 0x55564c], ['W', -0.1, 12.1, 4.15, 4.28, 0, 0.2, 0x55564c],
    ...[1, 2, 3, 4].map((k) => ['W', 12.05, 15.82, FLAT(k) - 0.1, FLAT(k), 0, 0.05, 0xc9bfae]),
    // the gates of the yard, and the frame that carries its sign
    ...[0, 3.5, 3.75, 7.2, 7.4, 10.6, 10.8, 13.4].map((u) => ['yard', u, u + 0.12, -0.6, 3.1, -0.06, 0.06, 0x9fa3a8]), ['yard', 0, 13.5, 3.02, 3.1, -0.06, 0.06, 0x9fa3a8], ...[2.9, 6.4, 9.9].map((u) => ['yard', u, u + 0.1, 3.1, 5.9, -0.5, -0.4, 0x8f9398]),
    // pallets
    ...[[3.8, 5.3, 6], [5.6, 7.1, 9], [8, 10.4, 8]].flatMap(([a, z, n], k) => [['yard', a + 0.06, z - 0.06, 0, n * 0.22, -4.2, -2.4, 0x4a3022], ...Array.from({ length: n }, (_, i) => ['yard', a, z, i * 0.22 + 0.1, i * 0.22 + 0.2, -4.3, -2.3, [0xa8714a, 0x8a5a3c, 0x9a6242][(i + k) % 3]])]), ['yard', 0.4, 3.2, 0, 1.9, -4, -2, 0xc2bdb4],
  ],
  floors: [['N', [[1, 0], [9.21, 0], [8.39, -2.6], [1, -2.6]], 4.22, false, 0x77736a], ['W', [[0, 0], [12, 0], [12, -2.6], [0.82, -2.6]], 4.22, false, 0x77736a]],
  // blue sheets on the railings, all along
  sweeps: [0, 1, 2, 3, 4].map((k) => ({ path: [['N', 0.1], ['N'], ['W', 11.9]], profile: [[1.47, FLAT(k) + 0.32], [1.47, FLAT(k) + 0.8]], col: k ? 0x47617a : 0x5c7a76 })),
  cloths: [['W', 0.2, 6.2, 11.4, 1.5, 0.9, 0x2f6b58], ['N', 0.4, 5.4, 17.3, 1.5, 0.8, 0x2f6b58], ['W', 3, 11.6, 17.3, 1.5, 0.7, 0x2f6b58]],
  rails: [['yard', 3.85, 7.2, 0.8, 1.45, 0, 'bars', 0xb4b8bc], ['yard', 7.5, 10.6, 0.8, 1.45, 0, 'bars', 0xb4b8bc]],
  boards: [['N', 0.05, 9.18, 4.3, 5.7, 0.14, 'players', 0.3], ['W', 0.05, 5.7, 4.3, 5.7, 0.14, 'players', 0.3], ['W', 5.75, 12.6, 4.3, 5.7, 0.14, 'longer', 0.3], ['N', 1.7, 8.7, 3.3, 4.13, 0.1, 'tale', 0.2], ['W', 0.5, 5.35, 3.3, 4.13, 0.1, 'dream', 0.2], ['W', 6.15, 11.2, 3.3, 4.13, 0.1, 'tale', 0.2], ['w', 6.3, 8.4, 2.7, 3.25, 0.1, 'neon', 0.9], ['n', 4.5, 7, 0.4, 2.6, 0.05, 'case', 0.15],
    ['yard', 0.15, 3.5, 0.75, 2.4, 0.08, 'products'], ['yard', 0.15, 3.5, 2.42, 3, 0.08, 'phone'], ['yard', 3.87, 7.18, 2.32, 3, 0.08, 'liolis'], ['yard', 7.52, 10.58, 2.32, 3, 0.08, 'wood'], ['yard', 10.92, 13.38, 0.75, 3, 0.08, 'prolat'], ['yard', 0.12, 6.7, 0.08, 0.72, 0.08, 'wares'], ['yard', 6.75, 13.4, 0.08, 0.72, 0.08, 'wares'], ['yard', 2.6, 10.4, 4.2, 5.93, -0.36, 'above']],
  pictures: { players: [470, 104, players], longer: [500, 102, longer], tale: [440, 62, tale], dream: [400, 68, dream], neon: [170, 44, neon], case: [200, 176, showcase], products: [300, 148, products], phone: plate(300, 52, VIOLET, [['liolis-oikodomika.gr', 0.54, 'plain', 30, '#fff']]), liolis: plate(300, 62, VIOLET, [['ΛΙΟΛΗΣ', 0.54, 'slab', 58, '#fff']]), wood: plate(300, 66, VIOLET, [['ΟΙΚΟΔΟΜΙΚΑ ΥΛΙΚΑ', 0.54, 'plain', 34, '#fff']]), prolat: [220, 200, prolat], wares: [400, 38, wares], above: [540, 120, yardSign] },
  glows: [['w', 7.5, 1.4, 3.4, 3, 1.6, 1], ['w', 3, 1.4, 3, 2.6, 1.6, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '9_26': { 25717: bands, 25718: shell, 25729: glass, 25730: white, 25731: oven, 6329: theatre } };
