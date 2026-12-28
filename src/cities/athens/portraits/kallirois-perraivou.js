// Καλλιρρόης with Περραιβού: the motorcycle shop, the offices of ΔΕΔΔΗΕ and the flats next to them. Measured on Mapillary 723407075505016, 1163223637799465, 730956651554292, 1099034347325301, 533180841488807
// 662462235056155 and 1175177989888729 (March 2022). See src/world/portrait.js for what the numbers are. The back of ΔΕΔΔΗΕ and the ground floor of the flats up Περραιβού were hidden, and are guessed from what shows above the cars.
import { BIG, DOOR, OFFICE, WINDOW, ground, plate, says } from './draw.js';

const AT = [-236, 968];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const fade = (g, x, y, w, h, ...cols) => { const f = g.createLinearGradient(x, y, x + w * 0.3, y + h); cols.forEach((c, k) => f.addColorStop(k / (cols.length - 1), c)), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const scrawl = (back, inks, seed, fat) => (g, w, h) => {
  ground(g, w, h, back); const r = dice(seed); g.lineJoin = g.lineCap = 'round';
  for (let k = 0; k < 40; k++) (g.fillStyle = `rgba(${60 + 60 * r()},${50 + 40 * r()},40,.16)`), g.beginPath(), g.ellipse(w * r(), h * r(), 8 + 26 * r(), 5 + 18 * r(), r() * 3, 0, 7), g.fill();
  for (let k = 0; k < 8; k++) for (const [ink, thick] of [['#17181a', fat + 7], [inks[k % inks.length], fat]]) {
    const q = dice(seed + k * 7 + 1); (g.strokeStyle = ink), (g.lineWidth = thick), g.beginPath(); let x = w * (0.04 + 0.12 * k), y = h * (0.35 + 0.4 * q()); g.moveTo(x, y);
    for (let i = 0; i < 4; i++) { const X = x + w * (0.08 * q() - 0.02), Y = h * (0.2 + 0.65 * q()); g.quadraticCurveTo(x + 10, Y, X, Y), (x = X), (y = Y); } g.stroke();
  }
};

/** The rooms behind are dark by day, and the glass shows the houses across: lit offices would be wrong here. */
const mirror = (n, seed) => (g, w, h) => {
  fade(g, 0, 0, w, h, '#59645f', '#39433f', '#2a3230'); const r = dice(seed);
  for (let k = 0; k < 9; k++) (g.fillStyle = `rgba(${r() < 0.6 ? '185,190,178' : '20,28,26'},${0.1 + 0.14 * r()})`), g.fillRect(w * r(), h * (0.08 + 0.5 * r()), w * (0.08 + 0.16 * r()), h * 0.09);
  (g.fillStyle = 'rgba(18,22,21,.45)'), g.fillRect(0, h * 0.78, w, h * 0.22), (g.fillStyle = '#262c2b'); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 1.5, 0, 3, h); g.fillRect(0, 0, w, 3), g.fillRect(0, h - 3, w, 3);
};

/* The motorcycle shop */
const PANEL = 0xdadbd9, RED = 0xb71a28, P0 = 5.95;
const brand = (under) => (g, w, h) => { ground(g, w, h, '#b71a28'), g.save(), g.transform(1, 0, -0.2, 1, h * 0.12, 0), says(g, 'DUCATI', w / 2, h * (under ? 0.33 : 0.54), w * 0.86, 'plain', h * (under ? 0.6 : 0.95), '#f4f3f1', 900); if (under) says(g, 'SERVICE', w / 2, h * 0.8, w * 0.8, 'plain', h * 0.34, '#f4f3f1', 500); g.restore(); };
function shield(g, w, h) {
  ground(g, w, h, '#b71a28'); const s = (k) => { g.beginPath(), g.moveTo(w * (0.5 - 0.42 * k), h * (0.5 - 0.42 * k)), g.quadraticCurveTo(w * 0.5, h * (0.5 - 0.52 * k), w * (0.5 + 0.42 * k), h * (0.5 - 0.42 * k)), g.quadraticCurveTo(w * (0.5 + 0.42 * k), h * (0.5 + 0.25 * k), w * 0.5, h * (0.5 + 0.46 * k)), g.quadraticCurveTo(w * (0.5 - 0.42 * k), h * (0.5 + 0.25 * k), w * (0.5 - 0.42 * k), h * (0.5 - 0.42 * k)), g.fill(); };
  (g.fillStyle = '#f1f0ee'), s(1), (g.fillStyle = '#b71a28'), s(0.86), (g.strokeStyle = '#f1f0ee'), (g.lineWidth = h * 0.09), g.beginPath(), g.moveTo(w * 0.16, h * 0.42), g.quadraticCurveTo(w * 0.6, h * 0.34, w * 0.54, h * 0.88), g.stroke(), says(g, 'DUCATI', w * 0.5, h * 0.22, w * 0.6, 'plain', h * 0.17, '#f1f0ee', 900);
}
/** Glass from the pavement to the roof, with the motorcycles behind it. */
const showroom = (seed) => (g, w, h) => {
  fade(g, 0, 0, w, h, '#4b5254', '#343a3c', '#22272a'); const r = dice(seed);
  (g.fillStyle = 'rgba(170,185,185,.13)'); for (let k = 0; k < 9; k++) g.fillRect(w * r(), h * (0.16 + 0.3 * r()), w * 0.16, h * 0.05);
  (g.fillStyle = '#5b5f5e'), g.fillRect(0, h * 0.9, w, h * 0.1);
  for (const x of [0.25, 0.68]) { const X = w * x, y = h * 0.87, q = h * 0.045; (g.fillStyle = '#0f1011'); for (const d of [-1.5, 1.5]) g.beginPath(), g.arc(X + d * q, y, q, 0, 7), g.fill(); (g.fillStyle = '#c0222b'), g.beginPath(), g.moveTo(X - 2.1 * q, y - 1.9 * q), g.lineTo(X + 1.2 * q, y - 2.2 * q), g.lineTo(X + 1.7 * q, y - 0.8 * q), g.lineTo(X - 0.8 * q, y - 0.3 * q), g.fill(), (g.fillStyle = '#202224'), g.fillRect(X - 0.4 * q, y - 0.9 * q, q * 1.3, q * 0.8); }
  (g.fillStyle = '#1c1f21'); for (const x of [0, 0.5, 1]) g.fillRect(w * x - 2, 0, 4, h); for (const y of [0, 0.21, 0.37, 0.54]) g.fillRect(0, h * y, w, 4);
};
/** The letters on the roof stand free: rows of strokes, leaning like the real ones. */
const LETTERS = ['###. #..# #..# #..# ###.', '#..# #..# #..# #..# .##.', '.### #... #... #... .###', '.##. #..# #..# #### #..#', '#### .##. .##. .##. .##.', '.##. .##. .##. .##. .##.'];
const roof = LETTERS.flatMap((l, k) => l.split(' ').flatMap((row, j) => [...row.matchAll(/#+/g)].map((m) => { const u = k * 1.1 + (4 - j) * 0.09 - (k === 5 ? 0.25 : 0), y = 9.35 - j * 0.34; return ['R', u + m.index * 0.235, u + (m.index + m[0].length) * 0.235, y, y + 0.341, -0.12, 0.12, 0xe4e5e4]; })));
const pillar = (f, a, z, top = P0) => [f, a, z, -0.8, top, 0, 0.14, PANEL];
const ducati = {
  name: 'kallirois-perraivou ducati', at: AT, seed: 21561, levels: 2, gf: P0, fh: 1.35, back: 0, first: 9, paint: PANEL,
  ring: [[17.1, 21.7, 1], [7.8, 37.7, 2], [-0.9, 33.2, 2], [-10.1, 25.4, 1], [3.2, 15.3, 1]],
  frames: { K: { wall: 3 }, P: { wall: 4 }, B: { wall: 0 }, R: { wall: 4, from: [9.6, -0.9], to: [15.9, -3.5] } },
  storeys: { 0: [[18.48, 'blind']], 3: [[16.7, 'blind']], 4: [[15.33, 'blind']] },
  plain: [['K', 0, null, -0.8, P0, 0, PANEL], ['P', 0, null, -0.8, P0, 0, PANEL], ['B', 0, null, -0.8, P0, 0, 0xc9c8c3]],
  panes: [['K', 12, 15.85, 3.9, 5.65, 0.04, BIG, OFFICE, 1], ['K', 12.1, 15.8, 0, 2.8, 0.04, BIG, OFFICE, 2]],
  boxes: [
    ...[[0, 0.55], [3.85, 4.4], [7.6, 8.15], [11.45, 12], [15.95, 16.7]].map(([a, z]) => pillar('K', a, z)), ...[[4.35, 5.05], [7.95, 8.7], [14.35, 15.33]].map(([a, z]) => pillar('P', a, z)),
    ['K', 12, 15.95, 2.85, 3.85, 0, 0.1, PANEL], ['P', 5.05, 14.35, 3.1, 3.75, 0, 0.1, PANEL], ['K', 12, 12.1, 0, 2.85, 0, 0.17, RED], ['K', 15.83, 15.95, 0, 2.85, 0, 0.17, RED], ['P', 8.2, 8.34, -0.4, P0, 0.14, 0.26, 0x6d7274], ['P', 0, 15.33, 0, 0.55, 0, 0.05, 0xb9b2a4],
    // the joints between the panels
    ...[1.95, 3.9].flatMap((y) => [['P', 0.02, 5, y, y + 0.03, 0, 0.012, 0xa5a7a6], ...[0, 3.85, 7.6, 11.45, 15.95].map((u) => ['K', u + 0.01, u + (u > 15 ? 0.74 : 0.54), y, y + 0.03, 0.13, 0.152, 0xa5a7a6])]),
    ['K', 16.2, 16.3, 3.9, 4.8, 0.1, 1.35, RED], ...roof, ['R', 0, 6.4, 7.75, 7.86, -0.5, 0.2, 0xb9bab8], ...[0.4, 2.2, 4, 5.8].map((u) => ['R', u, u + 0.08, 7.3, 7.8, -0.1, 0, 0x8d8f8e]),
    // the wall of the empty plot next to it
    ['K', 16.75, 21.4, -0.6, 2.15, -0.35, -0.1, 0x9c7f6a],
  ],
  sweeps: [{ path: [['P', -0.9], ['P'], ['K', 17.2]], col: 0xe6e7e6, profile: [[0, 5.9], [1, 6.02], [1.02, 7.5], [0.7, 7.62], [0, 7.62]] }, { path: [['P', -0.7], ['P'], ['K', 16.75]], col: RED, profile: [[0.98, 6.2], [1.06, 6.2], [1.06, 7.08], [0.98, 7.08]] }],
  boards: [
    ...[[0.57, 3.83], [4.42, 7.58], [8.17, 11.43]].map(([a, z], k) => ['K', a, z, 0.12, 5.7, 0.06, k === 1 ? 'show2' : 'show1', 0.3]),
    ['P', 1.25, 4.25, 4.75, 5.65, 0.06, 'side2', 0.1], ['P', 5.1, 7.9, 3.8, 5.65, 0.06, 'side2', 0.1], ['P', 5.1, 7.9, 1.3, 3.05, 0.06, 'side2', 0.1], ['P', 8.75, 14.2, 3.8, 5.65, 0.06, 'side4', 0.1], ['P', 8.75, 14.2, 1.3, 3.05, 0.06, 'side4', 0.1],
    ['K', 0.2, 3.1, 6.26, 7.02, 1.09, 'name', 0.5], ['K', 6, 6.95, 6.22, 7.06, 1.09, 'shield', 0.5], ['K', 10.4, 12.2, 6.3, 6.95, 1.09, 'athens', 0.5], ['K', 14.5, 16.6, 6.22, 7.06, 1.09, 'service', 0.5],
    ['P', -0.4, 2.5, 6.26, 7.02, 1.09, 'name', 0.5], ['P', 7.6, 8.55, 6.22, 7.06, 1.09, 'shield', 0.5], ['P', 13, 14.8, 6.3, 6.95, 1.09, 'athens', 0.5], ['K', 16.77, 21.38, -0.1, 2.13, -0.07, 'graffiti'],
  ],
  pictures: { side2: [150, 95, mirror(2, 7)], side4: [280, 95, mirror(4, 13)], show1: [240, 400, showroom(5)], show2: [240, 400, showroom(31)], name: [320, 84, brand(false)], service: [210, 84, brand(true)], shield: [110, 97, shield], athens: plate(190, 68, '#b71a28', [['ATHENS', 0.55, 'thin', 46, '#f0dfdf']]), graffiti: [420, 204, scrawl('#8e6f5c', ['#d2502f', '#3f8f96', '#d2502f', '#b9cf2c', '#c7dc33'], 41, 13)] },
  street: [
    ['clear', 'K', 7.2, 8, 2.5, 'tree'], ['clear', 'P', 5, 1.8, 2, 'tree'], ['mulberry', 'K', 20.5, 4.3, 0.9],
    // the lawn of the tram is open here: the hedge of the game would hide the corner from the other carriageway
    ...[-15, -9, -3, 3, 9, 15, 21].map((u) => ['clear', 'K', u, 23.5, 3.8, 'tree']),
    ...[[2.8, 2.4], [4.5, 2.7], [6, 2.4], [7.6, 2.6], [10.6, 2.5], [14.6, 2.8], [17.6, 1.6], [19, 1.6]].map(([u, o]) => ['scooter', 'K', u, o]),
  ],
  glows: [['K', 2.2, 1.4, 3, 1.8, 1.9, 2], ['K', 6, 1.4, 3, 1.8, 1.9, 2], ['K', 10, 1.4, 3, 1.8, 1.9, 2], ['K', 14, 1.4, 2.6, 1.8, 1.9, 2]],
};

/* The offices of ΔΕΔΔΗΕ: every storey comes out further than the one below */
const BONE = 0xc9c7bd, NAVY = 0x1d2547, G0 = 6.4, F0 = 3.2, OUT = [0.02, 0.35, 0.7, 1.1];
const glass = (n) => (g, w, h) => {
  fade(g, 0, 0, w, h, '#4b6187', '#5f7697', '#3a4a6c'); const r = dice(n + 3);
  for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) (g.fillStyle = `rgba(${r() < 0.5 ? '150,175,200' : '15,25,60'},${0.22 * r()})`), g.fillRect((w * i) / n, (h * j) / 3, w / n, h / 3);
  (g.fillStyle = '#171c3a'); for (let i = 0; i <= n; i++) g.fillRect((w * i) / n - 2.5, 0, 5, h); for (let j = 0; j <= 3; j++) g.fillRect(0, (h * j) / 3 - 2.5, w, 5);
};
const stripes = (seed) => (g, w, h) => {
  fade(g, 0, 0, w, h, '#64706a', '#47534e', '#2f3936'); const r = dice(seed); (g.fillStyle = 'rgba(190,200,190,.16)'); for (let k = 0; k < 8; k++) g.fillRect(w * r(), h * (0.3 + 0.4 * r()), w * 0.13, h * 0.12);
  (g.fillStyle = '#aeb3b0'); for (let k = 0; k < 7; k++) { const x = w * (0.02 + 0.13 * k), a = w * 0.055; g.beginPath(), g.moveTo(x, h), g.quadraticCurveTo(x + w * 0.05, h * 0.5, x + w * 0.24, 0), g.lineTo(x + w * 0.24 + a, 0), g.quadraticCurveTo(x + w * 0.1 + a, h * 0.45, x + a * 0.6, h), g.fill(); }
  (g.fillStyle = '#23292a'); for (const x of [0.33, 0.67]) g.fillRect(w * x, 0, 2, h);
};
const deddie = (g, w, h) => { ground(g, w, h, '#1d2547'), says(g, 'ΔΕΔΔΗΕ', w / 2, h * 0.54, w * 0.82, 'soft', h * 0.62, '#e8e9ee', 700); };
/** A block of the sign: a bar with a piece shifted over it and one under it, like a spark. */
const spark = (f, u, y, w, h, o) => [[f, u, u + w, y, y + h, o, o + 0.5, NAVY], [f, u + w * 0.12, u + w * 0.42, y + h, y + h * 1.12, o, o + 0.45, NAVY], [f, u + w * 0.42, u + w * 0.74, y + h, y + h * 1.28, o, o + 0.45, NAVY], [f, u + w * 0.28, u + w * 0.6, y - h * 0.28, y, o, o + 0.45, NAVY], [f, u + w * 0.6, u + w * 0.9, y - h * 0.12, y, o, o + 0.45, NAVY]];
const BAYS = { N: [20.44, [[0.15, 2, 2], [2.45, 6.4, 4], [7, 13.95, 7], [14.5, 18.5, 4], [19.1, 20.35, 2]]], W: [13.33, [[0.15, 0.85, 1], [1.3, 5.95, 5], [6.55, 11.7, 5]]], S: [33.64, [[1.8, 8.4, 7], [9.2, 15.8, 7], [16.6, 23.2, 7], [24, 30.6, 7]]] };
const offices = {
  name: 'kallirois-perraivou deddie', at: AT, seed: 9786, levels: 5, gf: G0, fh: F0, back: 0, first: 9, paint: BONE,
  ring: [[28.2, -3.7, 1], [47.5, -10.3, 0], [64.4, -3.5, 1], [54.4, 21.2, 1], [23.2, 8.7, 1]],
  frames: { N: { wall: 0 }, S: { wall: 3 }, W: { wall: 4 }, E: { wall: 2 } },
  storeys: { 0: [[20.44, 'blind']], 2: [[26.66, 'blind']], 3: [[33.64, 'blind']], 4: [[13.33, 'blind']] },
  plain: ['N', 'S', 'W', 'E'].map((f) => [f, 0, null, -0.8, G0, 0, f === 'E' ? BONE : 0x5d6663]),
  panes: [],
  boxes: [
    ...Object.entries(BAYS).flatMap(([f, [len, bays]]) => [
      ...[1, 2, 3].map((k) => [f, 0, len, G0 + k * F0 - 0.25, G0 + (k + 1) * F0 - (k === 3 ? 0 : 0.26), 0, OUT[k], BONE]),
      // the pillars run up in front of the glass as far as the top storey
      ...bays.slice(1).map(([a], k) => [f, bays[k][1], a, G0, G0 + 3 * F0 - 0.2, 0, 0.92, BONE]), ...(f === 'W' ? [['W', 11.75, 13.3, G0, G0 + 3 * F0 - 0.2, 0, 0.92, BONE]] : []),
    ]),
    ...spark('N', 7.6, 18.5, 4.2, 1.25, 1.25), ...spark('W', 4.6, 18.5, 4.2, 1.25, 1.25), ...spark('N', 12.4, 5.45, 2.3, 0.66, 0.62), ...spark('W', 7.2, 5.45, 2.3, 0.66, 0.62), ...spark('N', -0.4, 5.45, 2.3, 0.66, 0.62),
    ['W', 0, 13.3, -0.8, 0.45, 0, 0.15, BONE], ['N', 0, 20.4, -0.8, 0.45, 0, 0.15, BONE],
    ['W', 5.8, 9, -0.4, 0.75, 2.2, 4, 0xbdb9ae], ['W', 5.95, 8.85, 0.75, 0.8, 2.35, 3.85, 0x6b4a38], ...[0, 1, 2].map((k) => ['W', 9.02, 13.2, -0.4, 0.17 * (k + 1), 2.2, 3.9 - 0.35 * k, 0xc4c1b7]),
    ...[[7.4, 'N'], [8.4, 'N'], [14.7, 'N']].map(([u, f]) => [f, u, u + 0.8, G0 + 0.02, G0 + 0.65, 0.1, 0.5, 0xc4c4bd]),
  ],
  sweeps: [[2.95, 3.9, 0.25, BONE], [5.3, 6.4, 0.6, BONE], [18.95, 19.75, 1.24, BONE]].map(([a, z, o, col]) => ({ path: [['N', 0], ['N'], ['W'], ['S', null]], col, profile: [[0, a], [o, a + 0.02], [o, z], [0, z + 0.03]] })),
  rails: ['N', 'W', 'S'].map((f) => [f, 0, null, 19.75, 0.55, 0.95, 'bars', 0x9b9d9c]).concat([['W', 5.8, 9, 0.75, 0.75, 2.25, 'bars', 0xd8d8d4]]),
  street: [['clear', 'W', 2.1, 9.5, 2.5, 'tree'], ['mulberry', 'W', 3.9, 7.4, 1.1], ['mulberry', 'W', 10, 7.4, 1.25]],
  boards: [
    ...Object.entries(BAYS).flatMap(([f, [len, bays]]) => [0, 1, 2].flatMap((k) => bays.map(([a, z, n]) => [f, a, z, G0 + k * F0 + 0.1, G0 + (k + 1) * F0 - 0.3, OUT[k] + 0.03, `g${n > 3 ? n : 2}`, 0.12]))),
    ...[[0.1, 6.8], [6.9, 13.6], [13.7, 20.4]].map(([a, z]) => ['N', a, z, 15.95, 18.9, 1.14, 'g7', 0.12]), ...[[0.05, 6.6], [6.7, 13.28]].map(([a, z]) => ['W', a, z, 15.95, 18.9, 1.14, 'g7', 0.12]), ...[0, 1, 2, 3, 4].map((k) => ['S', 0.1 + k * 6.7, 6.7 + k * 6.7, 15.95, 18.9, 1.14, 'g7', 0.12]),
    ['N', 0.2, 6.65, 0.1, 2.95, 0.06, 'mirror', 0.12], ['N', 12.45, 20.2, 0.1, 2.95, 0.06, 'mirror', 0.12], ['W', 0.2, 3.25, 0.1, 2.95, 0.06, 'mirror', 0.12], ['W', 7.15, 10.65, 0.1, 2.95, 0.06, 'mirror', 0.12], ['S', 0.3, 6.9, 0.1, 2.95, 0.06, 'mirror', 0.12], ['S', 6.9, 13.5, 0.1, 2.95, 0.06, 'mirror', 0.12], ['S', 13.5, 20.1, 0.1, 2.95, 0.06, 'mirror', 0.12], ['S', 20.1, 26.7, 0.1, 2.95, 0.06, 'mirror', 0.12], ['S', 26.7, 33.3, 0.1, 2.95, 0.06, 'mirror', 0.12], ['N', 0.2, 6.65, 3.95, 5.25, 0.06, 'mirror', 0.12], ['N', 12.45, 20.2, 3.95, 5.25, 0.06, 'mirror', 0.12], ['W', 0.2, 3.0, 3.95, 5.25, 0.06, 'mirror', 0.12], ['W', 7.15, 10.65, 3.95, 5.25, 0.06, 'mirror', 0.12], ['S', 0.3, 6.9, 3.95, 5.25, 0.06, 'mirror', 0.12], ['S', 6.9, 13.5, 3.95, 5.25, 0.06, 'mirror', 0.12], ['S', 13.5, 20.1, 3.95, 5.25, 0.06, 'mirror', 0.12], ['S', 20.1, 26.7, 3.95, 5.25, 0.06, 'mirror', 0.12], ['S', 26.7, 33.3, 3.95, 5.25, 0.06, 'mirror', 0.12],
    ['N', 6.7, 12.4, 0.1, 2.94, 0.07, 'stripes', 0.12], ['N', 6.7, 12.4, 3.95, 5.27, 0.07, 'stripes', 0.12], ['W', 3.3, 7.1, 0.1, 2.94, 0.07, 'stripes', 0.12], ['W', 10.7, 13.2, 0.1, 2.94, 0.07, 'stripes', 0.12], ['W', 3, 7.1, 3.95, 5.27, 0.07, 'stripes', 0.12], ['W', 10.7, 13.2, 3.95, 5.27, 0.07, 'stripes', 0.12],
    ['N', 7.62, 11.78, 18.53, 19.72, 1.78, 'deddie', 0.7], ['W', 4.62, 8.78, 18.53, 19.72, 1.78, 'deddie', 0.7], ['N', 12.42, 14.68, 5.47, 6.09, 1.15, 'deddie', 0.4], ['W', 7.22, 9.48, 5.47, 6.09, 1.15, 'deddie', 0.4], ['N', -0.38, 1.88, 5.47, 6.09, 1.15, 'deddie', 0.4],
  ],
  pictures: { mirror: [360, 160, mirror(3, 23)], g2: [70, 110, glass(2)], g4: [150, 110, glass(4)], g5: [180, 110, glass(5)], g7: [260, 110, glass(7)], stripes: [320, 160, stripes(9)], deddie: [360, 103, deddie] },
  glows: [['N', 16, 1.5, 4, 1.5, 1.7, 1.8], ['W', 9, 1.5, 4, 1.5, 1.7, 1.8]],
};

/* The flats at Καλλιρρόης: a café and a workshop for motorcycles */
const WHITE = 0xcbc9c2, IRON = 0x1d1e20;
const cafe = (g, w, h) => {
  ground(g, w, h, '#d2d1cb'); fade(g, w * 0.03, h * 0.12, w * 0.62, h * 0.72, '#33383a', '#1d2022'), fade(g, w * 0.7, h * 0.12, w * 0.27, h * 0.86, '#3a3f40', '#171a1b');
  (g.fillStyle = '#d2d1cb'), g.fillRect(w * 0.68, h * 0.3, w * 0.3, 5); (g.fillStyle = '#8f6a3b'), g.fillRect(w * 0.05, h * 0.75, w * 0.58, h * 0.08); (g.fillStyle = '#b9bcb8'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.08 + 0.08 * k), h * 0.66, w * 0.05, h * 0.08);
  says(g, 'FLAT', w * 0.34, h * 0.36, w * 0.4, 'didot', h * 0.1, '#e9e8e4'), says(g, 'WHITE', w * 0.34, h * 0.46, w * 0.4, 'didot', h * 0.1, '#e9e8e4'), says(g, 'artisan café', w * 0.34, h * 0.55, w * 0.4, 'soft', h * 0.05, '#e9e8e4');
};
const workshop = (g, w, h) => {
  ground(g, w, h, '#b3202c'), (g.fillStyle = '#d9782a'), g.fillRect(0, h * 0.49, w, h * 0.51), (g.fillStyle = '#b7b3a8'), g.fillRect(w * 0.1, h * 0.55, w * 0.21, h * 0.42);
  g.save(), g.transform(1, 0, -0.2, 1, h * 0.05, 0), says(g, 'DUCATI', w * 0.17, h * 0.2, w * 0.19, 'plain', h * 0.26, '#f0ecea', 900), says(g, 'SERVICE', w * 0.17, h * 0.39, w * 0.19, 'plain', h * 0.15, '#f0ecea', 500), says(g, 'KTM', w * 0.83, h * 0.74, w * 0.13, 'plain', h * 0.32, '#22201f', 900), g.restore();
  says(g, 'ORANGE SERVICE POINT', w * 0.205, h * 0.76, w * 0.19, 'plain', h * 0.12, '#3b3a38');
};
const motorcycles = (g, w, h) => {
  fade(g, 0, 0, w, h, '#2d3032', '#1b1d1f', '#111213'); const r = dice(17); for (let k = 0; k < 26; k++) (g.fillStyle = ['#8c1f25', '#3a3d40', '#54585a', '#a04a1c'][k % 4]), g.beginPath(), g.ellipse(w * r(), h * (0.68 + 0.26 * r()), 9 + 12 * r(), 6 + 8 * r(), 0, 0, 7), g.fill();
  says(g, 'ΑΝΤΑΛΛΑΚΤΙΚΑ', w * 0.52, h * 0.09, w * 0.2, 'plain', h * 0.07, '#dedbd6'), says(g, 'ΑΞΕΣΟΥΑΡ', w * 0.52, h * 0.17, w * 0.17, 'plain', h * 0.07, '#dedbd6'), says(g, 'DUCATI', w * 0.52, h * 0.27, w * 0.18, 'plain', h * 0.09, '#c4283a', 900), says(g, 'KTM', w * 0.52, h * 0.37, w * 0.15, 'plain', h * 0.09, '#dd7a26', 900);
  (g.fillStyle = '#4c5051'); for (const x of [0, 0.24, 0.41, 0.645, 0.82, 0.995]) g.fillRect(w * x, 0, 5, h); g.fillRect(0, h * 0.2, w * 0.4, 4), g.fillRect(w * 0.65, h * 0.2, w * 0.35, 4);
};
/** The bare side over the empty plot: concrete, and below it what the house that stood there has left. */
function scar(g, w, h) {
  ground(g, w, h, '#a18b76'); const r = dice(77);
  for (let k = 0; k < 60; k++) (g.fillStyle = [`rgba(142,96,66,.5)`, 'rgba(196,190,178,.55)', 'rgba(110,88,70,.4)'][k % 3]), g.beginPath(), g.ellipse(w * r(), h * r(), 8 + 34 * r(), 8 + 26 * r(), r(), 0, 7), g.fill();
  (g.fillStyle = '#7d563f'); for (const y of [0.05, 0.42, 0.74]) g.fillRect(0, h * y, w, h * 0.035); for (const x of [0.12, 0.4, 0.68, 0.93]) g.fillRect(w * x, 0, w * 0.03, h);
  (g.fillStyle = '#c9c5ba'), g.beginPath(), g.moveTo(w * 0.72, h * 0.5), g.lineTo(w * 0.86, h * 0.46), g.lineTo(w * 0.9, h * 0.7), g.lineTo(w * 0.78, h * 0.72), g.fill();
}
const flats = {
  name: 'kallirois-perraivou flats', at: AT, seed: 21565, levels: 5, gf: 4.75, fh: 3.15, back: 0, first: 1, sun: true, paint: 0xb9b5ab, slab: [0.36, 0xb1aea6],
  ring: [[-23.4, 37.5, 1], [-14.5, 28.2, 2], [-5.6, 34.9, 2], [-1.9, 37.6, 2], [3.9, 44.7, 1], [-3, 56.7, 0], [-11.2, 48, 2], [-14.3, 44.4, 0]],
  frames: { K: { wall: 0 }, L: { wall: 1 } },
  storeys: { 0: [[0.35, 'blind'], [6.4, 'flats'], [12.55, 'flats'], [12.9, 'blind']], 1: [[11.14, 'blind', { tint: 0xaa9f91 }]] },
  plain: [['K', 0, null, -0.8, 4.75, 0, WHITE], ['L', 0, null, -0.8, 4.75, 0, 0x9c8875]],
  panes: [['K', 4.35, 6.35, 0.1, 4.1, 0.04, DOOR]],
  boxes: [
    ['K', 0, 0.55, -0.8, 4.4, 0, 0.1, WHITE], ['K', 4, 4.28, -0.8, 4.4, 0, 0.14, WHITE], ['K', 6.4, 6.9, -0.8, 4.4, 0, 0.14, 0xd3d2cc], ['K', 12.6, 12.9, -0.8, 4.4, 0, 0.14, 0xd3d2cc], ['K', 6.9, 12.6, 3.15, 4.3, 0, 0.3, 0x8f2730],
    ...[0.6, 5.2, 7, 11.4].map((u) => ['K', u, u + 0.85, 6.65, 7.2, 0.02, 0.32, 0xc5c4bd]), ['L', 5, 5.7, 7.9, 17, 0, 0.05, 0x5c5148],
  ],
  cloths: [['K', -0.2, 4.1, 4.6, 1.25, 0.85, 0xc6c4bc], ['K', 0.4, 6.2, 10.7, 1.5, 1.1, 0x7e5c47], ['K', 6.5, 12.4, 17.1, 1.5, 0.8, 0x6b665d]],
  rails: [['K', 0.2, 12.7, 17.4, 0.95, 0.9, 'bars', IRON]],
  boards: [['K', 0.6, 3.95, 0, 3.4, 0.05, 'cafe', 0.2], ['K', 6.92, 12.58, 3.17, 4.28, 0.33, 'workshop', 0.4], ['K', 6.95, 12.55, 0, 3.1, 0.05, 'motorcycles', 0.25], ['L', 0.05, 11.1, 0, 7.8, 0.04, 'scar']],
  pictures: { cafe: [300, 304, cafe], workshop: [560, 110, workshop], motorcycles: [450, 250, motorcycles], scar: [330, 234, scar] },
  glows: [['K', 2.2, 1.4, 2.6, 2.4, 1.9, 1.3], ['K', 9.7, 1.4, 3, 1.9, 1.8, 1.7]],
};

/* The beige flats up Περραιβού */
const SAND = 0xc9b48f;
const garage = (g, w, h) => { ground(g, w, h, '#4b4845'), (g.fillStyle = '#373431'); for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 3); };
const beige = {
  name: 'kallirois-perraivou beige', at: AT, seed: 21554, levels: 6, gf: 4.6, fh: 3.1, back: 1, first: 1, sun: true, paint: SAND, slab: [0.24, 0xc4baa4],
  ring: [[32, 32.3, 0], [19.6, 27.1, 1], [23.1, 21, 1], [50.7, 33.9, 1], [37.9, 45.3, 2], [28.7, 40.2, 0]],
  frames: { W: { wall: 1 }, P: { wall: 2 } },
  storeys: { 1: [[7.03, 'blind']], 2: [[0.6, 'blind'], [10, 'flats'], [12.6, 'blind'], [19.8, 'flats'], [23.8, 'blind'], [30.1, 'flats'], [30.46, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.6, 0, 0xb39f7e], ['P', 0, null, -0.8, 4.6, 0, 0xb7a383]],
  panes: [...[0, 1, 2, 3].flatMap((k) => [['W', 0.9, 2.9, 4.6 + 3.1 * k, 7.65 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1], ['W', 4, 6, 4.6 + 3.1 * k, 7.65 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1], ['P', 20.8, 22.8, 4.6 + 3.1 * k, 7.65 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1]]), ['P', 28, 29.6, 0, 2.7, 0.04, DOOR], ['P', 24, 27, 0.5, 2.8, 0.04, BIG, OFFICE], ['P', 2, 8, 0.4, 2.8, 0.04, BIG, OFFICE, 2], ['W', 1.2, 5.8, 0.4, 2.8, 0.04, BIG, OFFICE, 2]],
  boxes: [['P', 0, 30.46, 3.1, 3.3, 0, 0.12, 0xa8977a], ['W', 0, 7.03, 3.1, 3.3, 0, 0.12, 0xa8977a], ['P', 0, 30.46, -0.8, 0.45, 0, 0.06, 0x8d8069]],
  boards: [['P', 17.2, 20.6, 0, 2.9, 0.05, 'garage'], ['P', 11, 14, 0, 2.9, 0.05, 'garage']],
  pictures: { garage: [120, 110, garage] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_30': { 21561: ducati, 9786: offices }, '17_31': { 21565: flats, 21554: beige } };
