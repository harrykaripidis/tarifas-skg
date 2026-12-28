// Μάγερ with Πλατεία Μαυροκορδάτου and Αχαρνών, measured on panoramas of August 2022 and one of April (Mapillary 2952690045028938, 5541740685905964, 165667632718346, 836807824117346, 696886578132259, 563762975548922, 128834746580078).
// Their places are metres off, so the fronts were scaled to the walls of the map.
import { BIG, DOOR, OFFICE, WINDOW, ground, plate, says } from './draw.js';

const AT = [-738, -1457];
const range = (n) => Array.from({ length: n }, (_, k) => k);
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawls = (g, w, h, seed, inks) => { const r = dice(seed); g.lineCap = g.lineJoin = 'round'; for (let k = 0; k < 6; k++) { g.strokeStyle = inks[k % inks.length], g.lineWidth = 2 + 5 * r(); let x = w * (0.04 + 0.15 * k), y = h * (0.45 + 0.3 * r()); g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 4; q++) { const X = x + w * (0.02 + 0.07 * r()), Y = h * (0.35 + 0.5 * r()); g.quadraticCurveTo(x + 10, Y, X, Y), (x = X); } g.stroke(); } };
const shutter = (back, dark, seed, inks) => (g, w, h) => { ground(g, w, h, back), (g.fillStyle = dark); for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 2); if (seed) scrawls(g, w, h, seed, inks); };

/* The cream hotel on its pillars */
const CREAM = 0xe3d3b0, STONE = 0xeadcb8, SAND = 0xcdb684, IRON = 0x59636b;
/** A window deep in its wall: with crossed bars before it on the first floor, over a panel with a ring on the others. */
const window = (kind) => (g, w, h) => {
  ground(g, w, h, '#e3d3b0'); const t = h * 0.06, b = h * (kind === 'ring' ? 0.7 : 0.94), a = w * 0.14, d = w * 0.72;
  (g.fillStyle = '#cfb988'), g.fillRect(w * 0.08, 0, w * 0.84, b + h * 0.03), (g.fillStyle = '#a58f66'), g.fillRect(a, t, d, b - t), (g.fillStyle = '#8d7852'), g.fillRect(a, t, d, h * 0.05);
  const f = g.createLinearGradient(0, t, w, b); f.addColorStop(0, '#5d7183'), f.addColorStop(1, '#2d3a45'), (g.fillStyle = '#4c5961'), g.fillRect(a + d * 0.2, t + h * 0.05, d * 0.8, b - t - h * 0.05), (g.fillStyle = f); for (const k of [0, 1]) g.fillRect(a + d * (0.25 + 0.38 * k), t + h * 0.08, d * 0.31, b - t - h * 0.1);
  g.strokeStyle = '#59636b', g.lineWidth = 3;
  if (kind === 'ring') (g.fillStyle = '#d8c390'), g.fillRect(w * 0.1, h * 0.77, w * 0.8, h * 0.17), (g.strokeStyle = '#8f7b50'), (g.lineWidth = 2.5), g.strokeRect(w * 0.13, h * 0.79, w * 0.74, h * 0.13), g.beginPath(), g.arc(w / 2, h * 0.855, h * 0.055, 0, 7), g.stroke();
  else { const y = h * 0.64; g.strokeRect(a - 4, y, d + 8, h * 0.29), g.beginPath(); for (const k of [0, 1, 2]) { const x = a + (d * k) / 3, z = a + (d * (k + 1)) / 3; g.moveTo(x, y), g.lineTo(z, h * 0.93), g.moveTo(z, y), g.lineTo(x, h * 0.93), g.moveTo(x, y), g.lineTo(x, h * 0.93); } g.stroke(); }
};
const LONG = { N: 18.93, E: 15.37 }, GF = 5.2, FH = 3.1, TOP = GF + 6 * FH;
const PILLARS = [...range(7).map((k) => ['N', 0.02 + k * 3.0]), ...range(5).map((k) => ['E', 0.05 + k * 2.92]), ['L', 4.2], ['L', 8.1]];
const COLS = { N: range(6).map((k) => 1.95 + 3 * k), E: range(5).map((k) => 1.8 + 2.95 * k) }, SPAN = { N: [6.3, 12.6], E: [6.1, 9.3] };
const cream = {
  name: 'mager-mayrokordatou cream', at: AT, seed: 15679, levels: 7, gf: GF, fh: FH, back: 0, first: 9, paint: CREAM,
  ring: [[10.8, 23.4, 2], [11.1, 18.2, 2], [6.6, 17.7, 2], [5.4, 23.3, 2], [2.2, 22.3, 2], [-1.9, 33.8, 0], [-11.2, 29.6, 1], [2.5, 5.5, 1], [21.2, 8.4, 1], [19.7, 23.7, 0]],
  frames: {
    N: { wall: 7 }, E: { wall: 8 }, L: { wall: 6 }, shops: { wall: 7, from: [3.05, -3.2], to: [16.72, -3.2] }, east: { wall: 8, from: [0, -3.2], to: [12.35, -3.2] }, lane: { wall: 6, from: [2.2, -3.2], to: [9, -3.2] },
    end: { wall: 6, from: [9, -3.2], to: [9, 0] }, south: { wall: 8, from: [0.04, 0], to: [0.04, -3.2] },
  },
  storeys: { 7: [[18.92, 'blind']], 8: [[15.37, 'blind']], 6: [[27.72, 'blind']] },
  plain: [['shops', 0, null, -0.6, GF, 0, 0xdac79c], ['east', 0, null, -0.6, GF, 0, 0xdac79c], ['lane', 0, null, -0.6, GF, 0, 0xdac79c], ['end', 0, null, -0.6, GF, 0, 0xdac79c], ['south', 0, null, -0.6, GF, 0, 0xcfbd94], ['L', 9, null, -0.8, GF, 0, CREAM]],
  panes: [...range(6).map((k) => ['L', 9.5, 27, GF + FH * k, GF + FH * (k + 1), 0.03, WINDOW, 0, 5, k + 1])],
  boxes: [
    ...PILLARS.flatMap(([f, u]) => [[f, u + 0.12, u + 0.88, 0, 4.3, -0.88, -0.1, STONE], [f, u, u + 1, -0.7, 0.3, -1, 0.02, STONE], [f, u + 0.02, u + 0.98, 4.3, 4.62, -0.98, 0, STONE]]),
    ...[['N', 0, LONG.N], ['E', 0, LONG.E], ['L', 0, 9]].flatMap(([f, a, z]) => [[f, a, z, 4.62, 4.72, -1, 0.05, 0x5a3a2c], [f, a, z, 4.72, GF + 0.05, -1, 0.08, CREAM]]),
    ...['N', 'E'].flatMap((f) => [[f, 0, LONG[f], TOP - FH - 0.12, TOP - FH + 0.16, 0, 0.22, SAND], [f, 0, LONG[f], TOP - 0.1, TOP + 0.75, -0.4, 0.2, STONE], [f, -0.2, LONG[f] + 0.2, TOP + 2.55, TOP + 2.95, -2.6, 0.35, STONE], ...range(f === 'N' ? 7 : 6).map((k) => { const u = 0.05 + (k * (LONG[f] - 0.6)) / (f === 'N' ? 6 : 5); return [f, u, u + 0.5, TOP + 0.75, TOP + 2.55, -0.5, 0, STONE]; })]),
    ...[8.1, 9.9].flatMap((u) => [['E', u, u + 1.6, 0.15, 1.15, 0.9, 1.9, 0x1f478a], ['E', u - 0.04, u + 1.64, 1.15, 1.3, 0.86, 1.94, 0x28589c]]),
    // the wide balconies in the middle, from the second to the fifth floor
    ...['N', 'E'].flatMap((f) => range(4).flatMap((k) => { const y = GF + FH * (k + 1), [a, z] = SPAN[f]; return [[f, a, z, y - 0.05, y + 0.3, 0, 1.35, SAND], [f, a + 0.2, z - 0.2, y - 0.3, y - 0.05, 0, 1.1, STONE], ...[a, z - 0.5].map((u) => [f, u, u + 0.5, y + 0.3, y + 1.2, 1, 1.32, STONE])]; })),
  ],
  rails: ['N', 'E'].flatMap((f) => range(4).map((k) => [f, SPAN[f][0] + 0.5, SPAN[f][1] - 0.5, GF + FH * (k + 1) + 0.3, 0.85, 1.2, 'ornate', IRON])).concat([['N', 5.5, 10.5, 0.5, 0.5, 9.75, 'bars', 0x2f3230], ['N', 5.9, 10.1, 0.5, 0.5, 14.9, 'bars', 0x2f3230]]),
  floors: [['N', [[0, 0], [18.93, 0], [16.72, -3.2], [3.05, -3.2]], GF - 0.02, false, 0xe0cda2], ['E', [[0, 0], [15.37, 0], [12.35, -3.2], [0, -3.2]], GF - 0.02, false, 0xe0cda2], ['L', [[0, 0], [9, 0], [9, -3.2], [2.2, -3.2]], GF - 0.02, false, 0xe0cda2]],
  boards: [
    ...['N', 'E'].flatMap((f) => COLS[f].flatMap((u) => range(6).map((k) => [f, u - 0.75, u + 0.75, GF + FH * k + (k && k < 5 ? 0.12 : 0.25), GF + FH * k + (k && k < 5 ? 2.72 : 2.6), 0.03, k === 0 || k === 5 ? 'cross' : 'ring']))),
    ...[[0.4, 2.5], [4.6, 6.7], [8.2, 9.2], [10.6, 12.7]].map(([a, z]) => ['shops', a, z, 0, 3.4, 0.05, 'dark']), ...[[0.9, 3], [5.4, 7.2], [7.7, 9.5]].map(([a, z]) => ['east', a, z, 0, 3.4, 0.05, 'dark']), ['lane', 1.5, 3.6, 0, 3.4, 0.05, 'dark'],
    ['N', 0.22, 0.78, 3.05, 3.4, -0.07, 'street'],
  ],
  pictures: { cross: [96, 150, window('cross')], ring: [96, 166, window('ring')], dark: [120, 200, shutter('#3f4142', '#2b2d2e')], street: [70, 44, (g, w, h) => { ground(g, w, h, '#27488c'), (g.fillStyle = '#e9ecef'); for (const y of [0.22, 0.48, 0.74]) g.fillRect(w * 0.14, h * y, w * 0.72, 4); }] },
  // the round bed of the square: its red kerb and what grows in it stand nearer to each other than in the photo, since the square of the map is smaller
  rounds: [['N', 8, 12.3, 3.6, -0.3, 0.45, 0x9c4a3c], ['N', 8, 12.3, 3.35, 0.4, 0.5, 0x8a6242],
    // sleeves round the poles, since the lamp of the game is black and these are green
    ...[[2.8, 1.4], [3.4, 13.6]].map(([u, o]) => ['N', u, o, 0.1, -0.3, 2.65, 0x1f5a3e])],
  street: [
    ['clear', 'N', 0.6, 12, 1.5, 'tree'], ['clear', 'E', 2, 1.4, 2.2, 'stuff'], ['clear', 'E', 6, 1.4, 2.2, 'stuff'], ['clear', 'E', 10, 1.4, 2.2, 'stuff'],
    ['clear', 'N', 3.5, 8.3, 1.5, 'tree'], ['clear', 'N', 12.2, 1.1, 1.5, 'tree'], ['clear', 'E', 0.4, 1.6, 1.2, 'tree'], ['clear', 'E', 9.9, 1.1, 1.5, 'tree'],
    ['bush', 'N', -0.2, 10.2, 1.3], ...[[4.9, 11.4], [5.6, 10.5], [6.5, 9.9], [7.5, 9.5], [8.6, 9.4], [9.7, 9.7], [10.6, 10.5], [5.6, 13.6], [8.6, 13.3]].map(([u, o]) => ['bush', 'N', u, o, 0.65]),
    // small palms for the yuccas: a fan palm of the game is a bare stem as high as a house
    ['palm', 'N', 9.4, 11, 0.2], ['palm', 'N', 7.6, 11.6, 0.17], ['palm', 'N', 7.2, 14.9, 0.3], ['pine', 'N', 10, 14.2, 1.7],
    // the ivy that hides the trunk of the pine
    ['cypress', 'N', 10, 14.2, 0.6], ...[[10.9, 12], [9.9, 12.4], [6.6, 14.4], [6.3, 12.4], [10.8, 13.6]].map(([u, o]) => ['bush', 'N', u, o, 0.5]),
    ['mulberry', 'N', 14, 1.4, 0.55], ['mulberry', 'N', 15.8, 1.4, 0.55], ['mulberry', 'E', 7.4, 1.5, 0.9],
    ['lamp', 'N', 2.8, 1.4], ['lamp', 'N', 3.4, 13.6],
    ...[0.5, 1.9, 3.4, 4.8, 6, 12.3, 13.6, 14.9].map((u) => ['bollard', 'E', u, 1.4]),
  ],
};

/* The car park */
const CONCRETE = 0xd6d3cb, SLOT = 0x262829;
const BANDS = range(5).map((k) => 3.75 + 2.9 * k);
// Each picture is as large as the whole band between two pillars: the letters are fixed to the concrete, and the edge of a smaller picture showed as a plate.
const letters = (text, middle, wide) => (g, w, h) => { ground(g, w, h, '#b4b1a8'), says(g, text, w * middle, h * 0.5, w * wide, 'slab', h * 0.44, '#2b3a68'); };
const park = {
  name: 'mager-mayrokordatou parking', at: AT, seed: 19237, levels: 5, gf: 3.75, fh: 2.9, back: 0, first: 9, paint: CONCRETE, worn: 0.2,
  ring: [[-29.3, 0.7, 2], [-43.4, -6.4, 2], [-32.3, -26.8, 2], [-27.7, -27.2, 2], [4.5, -19.9, 1], [-11.4, 11.6, 0]],
  frames: { E: { wall: 4 } },
  storeys: { 4: [[35.28, 'blind', { tint: SLOT, worn: 0 }]] },
  plain: [['E', 0, null, -0.8, 3.75, 0, 0x2b2c2c]],
  panes: [],
  boxes: [
    ...BANDS.map((y) => ['E', 0, 35.28, y, y + 1.55, 0, 0.55, CONCRETE]), ...[[0, 1.7], [24.2, 25.6], [34.4, 35.28]].map(([a, z]) => ['E', a, z, -0.8, 16.9, 0, 0.6, 0xdedbd3]),
    // tin along the edge of each deck
    ...BANDS.map((y) => ['E', 1.7, 34.4, y + 1.55, y + 1.65, 0.3, 0.6, 0x8b8d8c]), ['E', 13.1, 13.5, -0.7, 3.75, 0, 0.3, 0x6b6c6b], ['E', 25.6, 34.4, -0.7, 3.2, 0, 0.2, 0x9a9b98], ['E', 22, 24.2, -0.7, 3.75, 0, 0.15, 0x7b7c7a],
    ['E', 2.65, 4.05, 5.4, 15.9, 0.6, 1, 0x33342f],
  ],
  rails: [['E', 0, 35.28, 17, 0.9, 0.2, 'bars', 0x9fa3a3]],
  boards: [
    ...[...'PARKING'].map((c, k) => ['E', 2.72, 3.98, 14.35 - 1.46 * k, 15.75 - 1.46 * k, 1.03, `p${c}`, 0.7]), ['E', 1.7, 24.2, 6.65, 8.2, 0.58, 'station', 0], ['E', 1.7, 24.2, 3.75, 5.3, 0.58, 'wash', 0], ['E', 25.6, 34.4, 6.65, 8.2, 0.58, 'hours', 0], ['E', 28, 31.6, 4.2, 5, 0.6, 'led', 0.2],
    ['E', 0.2, 1.5, 0.9, 2.3, 0.63, 'price', 0.1], ['E', 9.9, 11.6, 0.4, 2.2, 0.35, 'plysimo', 0.1], ['E', 2, 13, 0, 3.7, 0.04, 'inside', 0.06], ['E', 13.6, 21.9, 0, 3.7, 0.04, 'inside', 0.06],
  ],
  pictures: {
    ...Object.fromEntries([...new Set('PARKING')].map((c) => [`p${c}`, [76, 84, (g, w, h) => { ground(g, w, h, '#33342f'), (g.fillStyle = '#e0992f'), g.fillRect(4, 4, w - 8, h - 8), says(g, c, w / 2, h * 0.53, w * 0.8, 'fat', 58, '#1f1a14'); }]])),
    station: [1100, 76, letters('ΣΤΑΘΜΟΣ ΑΥΤΟΚΙΝΗΤΩΝ', 0.48, 0.58)], wash: [1100, 76, letters('ΣΤΑΘΜΕΥΣΗ - ΠΛΥΝΤΗΡΙΑ - ΛΙΠΑΝΤΗΡΙΑ', 0.52, 0.78)], hours: [430, 76, letters('24 ΩΡΕΣ', 0.5, 0.57)], led: [360, 80, (g, w, h) => { ground(g, w, h, '#2fae6b'), says(g, 'LED', w * 0.27, h * 0.54, w * 0.4, 'fat', 56, '#f2f7f2'), (g.fillStyle = '#d9efe0'); for (const y of [0.24, 0.46, 0.68]) g.fillRect(w * 0.52, h * y, w * 0.4, 7); }],
    price: [100, 108, (g, w, h) => { ground(g, w, h, '#e9e7e0'), says(g, '5€', w / 2, h * 0.45, w * 0.8, 'fat', 60, '#5a2f4c'), says(g, 'PARKING', w / 2, h * 0.86, w * 0.8, 'plain', 16, '#5a2f4c'); }], plysimo: plate(160, 170, '#ddd3c4', [['ΠΛΥΣΙΜΟ', 0.72, 'plain', 32, '#b03a30'], ['€', 0.3, 'plain', 40, '#7b3a34']]),
    inside: [360, 120, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#141515'), f.addColorStop(1, '#3b3c3b'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#d9dcd2'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.08 + 0.2 * k), h * 0.22, 26, 2); for (const [x, c] of [[0.14, '#6b7078'], [0.42, '#8d3430'], [0.68, '#a5a8aa']]) (g.fillStyle = c), g.beginPath(), g.ellipse(w * (x + 0.09), h * 0.76, w * 0.09, h * 0.16, 0, Math.PI, 0), g.fill(), g.fillRect(w * x, h * 0.76, w * 0.18, h * 0.12); }],
  },
  glows: [['E', 7, 1.5, 3.6, 1.3, 1.4, 1.5], ['E', 18, 1.5, 3.6, 1.3, 1.4, 1.5]],
};

/* Hotel Pergamos */
const RED = 0x97283a, OCHRE = 0xd3b56a, GREY = 0xa09c94;
const flag = (...c) => (g, w, h) => c.forEach((col, k) => ((g.fillStyle = col), g.fillRect((w * k) / c.length, 0, w / c.length + 1, h)));
const NAME = [...'HOTEL', ' ', ...'PERGAMOS'];
const tiles = (name, back, ink) => (g, w, h) => { ground(g, w, h, '#e9ebee'); const d = h / name.length; name.forEach((c, k) => { if (c === ' ') return; (g.fillStyle = back), g.fillRect(3, k * d + 2, w - 6, d - 4), says(g, c, w / 2, (k + 0.54) * d, w * 0.8, 'fat', d * 0.72, ink); }); };
const pergamos = {
  name: 'mager-mayrokordatou pergamos', at: AT, seed: 13139, levels: 7, gf: 5.7, fh: 2.95, back: 0, first: 1, paint: OCHRE, slab: [0.45, RED], flats: { rail: 'bars', iron: 0x4f5a70, cloth: false },
  ring: [[34.3, 1.1, 0], [49.7, 1.9, 2], [49, 15.4, 2], [33.9, 14, 1]],
  frames: { W: { wall: 3 }, hall: { wall: 3, from: [1.2, -5], to: [11.4, -5] }, left: { wall: 3, from: [1.2, 0], to: [1.2, -5] }, right: { wall: 3, from: [11.4, -5], to: [11.4, 0] }, down: { wall: 3, from: [12, 0.3], to: [12, 1.6] }, up: { wall: 3, from: [12.05, 1.6], to: [12.05, 0.3] } },
  storeys: { 3: [[0.9, 'blind'], [11.6, 'flats', { deep: 1.6, tint: 0x8f3b3c }], [12.91, 'blind']], 2: [[15.17, 'blind', { tint: 0xd9c48c }]] },
  plain: [['hall', 0, null, -0.6, 5.7, 0, 0x5e5a55], ['left', 0, null, -0.6, 5.7, 0, 0x85817a], ['right', 0, null, -0.6, 5.7, 0, 0x85817a], ['W', 0, 1.2, -0.8, 5.7, 0, GREY], ['W', 11.4, null, -0.8, 5.7, 0, GREY]],
  panes: [['hall', 5.2, 7.2, 0, 2.7, 0.06, DOOR], ['hall', 0.3, 2.1, 0.2, 2.8, 0.05, BIG, OFFICE]],
  boxes: [['W', 1.2, 11.4, 4.95, 5.7, -0.4, 0.1, RED], ['hall', 2.6, 10, 2.85, 4.45, 0, 0.25, 0xe0c99a], ...[3.7, 6.3, 9].flatMap((u) => [['hall', u - 0.02, u + 0.02, 4.9, 5.66, 1.4, 1.44, 0x1f1d1b], ['hall', u - 0.12, u + 0.12, 4.5, 4.9, 1.3, 1.54, 0x2b2723]]), ['W', 0, 12.91, 23.35, 23.7, -0.3, 1.7, RED], ['W', 0, 12.91, 23.7, 24.1, 1.4, 1.65, 0xc9ccd0], ...range(6).map((k) => ['W', 0.9, 11.6, 5.32 + 2.95 * k, 5.5 + 2.95 * k, 1.52, 1.68, 0xd9d6cc]), ...range(6).flatMap((k) => [4.4, 8.1].map((u) => ['W', u, u + 0.12, 5.75 + 2.95 * k, 7.5 + 2.95 * k, 0, 1.45, 0xcfcabb]))],
  floors: [['W', [[1.2, 0], [11.4, 0], [11.4, -5], [1.2, -5]], 5.68, false, 0x8b877f]],
  rails: [],
  boards: [
    ['hall', 2.6, 10, 2.88, 4.42, 0.28, 'hotel', 0.4], ['hall', 2.7, 5, 0.1, 2.75, 0.05, 'blue', 0.2], ['hall', 7.4, 9.9, 0.1, 2.75, 0.05, 'blue', 0.2], ['down', 0.1, 1.2, 6.3, 22.6, 0, 'name', 0.6], ['up', 0.1, 1.2, 6.3, 22.6, 0, 'name', 0.6],
    ['W', 0.15, 1.1, 0.4, 2.6, 0.03, 'tag'], ...['greek', 'french', 'spanish', 'italian'].map((n, k) => ['W', 1.8 + 2.6 * k, 2.5 + 2.6 * k, 6.5, 7.9, 1.85, n, 0, 0.25]),
  ],
  pictures: {
    hotel: [560, 116, (g, w, h) => { ground(g, w, h, '#e0c99a'), says(g, 'HOTEL', w * 0.21, h * 0.27, w * 0.32, 'lady', 50, '#273474'), says(g, 'PERGAMOS', w * 0.68, h * 0.76, w * 0.56, 'lady', 50, '#273474'), (g.fillStyle = '#273474'), g.fillRect(w * 0.05, h * 0.74, w * 0.28, 5), g.fillRect(w * 0.64, h * 0.25, w * 0.3, 5); const x = w * 0.48, y = h * 0.34; g.strokeStyle = '#273474', g.lineWidth = 7, g.beginPath(), g.arc(x, y, 26, 0.1, Math.PI - 0.1), g.stroke(), (g.fillStyle = '#3f72b0'), g.fillRect(x - 14, y - 24, 12, 38), g.fillRect(x + 2, y - 34, 12, 48); }],
    blue: [160, 180, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#8fc2da'), f.addColorStop(0.5, '#3f8fb8'), f.addColorStop(1, '#a9d2e0'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.strokeStyle = 'rgba(235,245,250,.5)'), (g.lineWidth = 5); for (let k = 0; k < 4; k++) g.beginPath(), g.moveTo(0, h * (0.2 + 0.25 * k)), g.quadraticCurveTo(w * 0.5, h * (0.05 + 0.25 * k), w, h * (0.35 + 0.2 * k)), g.stroke(); (g.fillStyle = '#d9d9d3'), g.fillRect(w * 0.49, 0, 5, h), g.fillRect(0, 0, w, 5); }],
    name: [62, 924, tiles(NAME, '#22357c', '#f2f4f7')], tag: [90, 210, (g, w, h) => { ground(g, w, h, '#a7a39b'), scrawls(g, w, h, 41, ['#26262a', '#b0383a', '#b0383a']); }],
    greek: [50, 100, (g, w, h) => { ground(g, w, h, '#2f63ab'), (g.fillStyle = '#eef1f4'); for (let k = 1; k < 9; k += 2) g.fillRect((w * k) / 9, 0, w / 9, h); }], french: [50, 100, flag('#2b4a94', '#eceef0', '#c23a3f')], spanish: [50, 100, flag('#c02c34', '#e3b43a', '#c02c34')], italian: [50, 100, flag('#2f8a55', '#eceef0', '#c23a3f')],
  },
  glows: [['W', 6.3, -2.5, 4.2, 2.6, 2.1, 1.3]],
};

/* The worn flats next to it, over their own arcade */
const DIRT = 0xa89d90;
const worn = {
  name: 'mager-mayrokordatou worn', at: AT, seed: 13138, levels: 7, gf: 4.7, fh: 2.95, back: 1, first: 1, paint: DIRT, slab: [0.35, 0xa3978a], flats: { rail: 'bars', iron: 0x6d6864, cloth: 0xc4b49c }, worn: 0.8,
  ring: [[34.3, 1.1, 1], [34.9, -10.4, 0], [47.7, -9.5, 2], [46.7, 1.8, 0]],
  frames: { W: { wall: 0 }, back: { wall: 0, from: [0.9, -3.4], to: [11.5, -3.4] }, left: { wall: 0, from: [0.9, 0], to: [0.9, -3.4] }, right: { wall: 0, from: [11.48, -3.4], to: [11.48, 0] } },
  storeys: { 0: [[4.2, 'blind'], [11.52, 'flats', { deep: 1.5 }]] },
  plain: [['back', 0, null, -0.6, 4.7, 0, 0x55514c], ['left', 0, null, -0.6, 4.7, 0, 0x7d766d], ['right', 0, null, -0.6, 4.7, 0, 0x7d766d], ['W', 0, 0.9, -0.8, 4.7, 0, GREY]],
  panes: [...range(5).map((k) => ['W', 1, 3.8, 4.7 + 2.95 * k, 7.65 + 2.95 * k, 0.03, WINDOW, 0, 1, k + 1]), ['back', 8.7, 10.3, 0, 2.6, 0.05, DOOR]],
  boxes: [['W', 0.9, 11.52, 4.1, 4.7, -0.4, 0.02, DIRT], ...[3.6, 7.4, 10.7].map((u) => ['W', u, u + 0.8, -0.7, 4.1, -0.85, -0.02, GREY])],
  floors: [['W', [[0.9, 0], [11.5, 0], [11.5, -3.4], [0.9, -3.4]], 4.68, false, 0x7a746b]],
  cloths: [['W', 5, 11, 10.3, 1.7, 0.9, 0xc9b594], ['W', 4.6, 11.3, 16.2, 1.7, 0.7, 0xb7a68f], ['W', 1.4, 3.4, 10, 0.8, 0.3, 0xb3a58f]],
  street: [['clear', 'W', 3.5, 2.5, 1.3, 'tree'], ['clear', 'W', 10.1, 2.5, 1.3, 'tree'], ['mulberry', 'W', 3.5, 2.5, 0.9], ['mulberry', 'W', 10.1, 2.5, 0.9]],
  boards: [['back', 0.3, 3.2, 0, 3, 0.05, 'one'], ['back', 3.9, 6.9, 0, 3, 0.05, 'two'], ['back', 0.3, 3.2, 3.1, 3.8, 0.08, 'yellow', 0.1], ['W', 3.62, 4.38, 0.3, 2.6, 0, 'post'], ['W', 7.42, 8.18, 0.3, 2.6, 0, 'post']],
  pictures: { one: [230, 220, shutter('#4d5250', '#383c3b', 17, ['#86a89a', '#c9cfc8', '#86a89a'])], two: [230, 220, shutter('#5a5b58', '#424341', 29, ['#c9c6bb', '#8f8c84', '#26262a'])], yellow: [230, 56, (g, w, h) => { ground(g, w, h, '#d9b23a'), (g.fillStyle = '#4b3a1c'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.12 + 0.16 * k), h * 0.3, w * 0.11, h * 0.4); }], post: [70, 200, (g, w, h) => { ground(g, w, h, '#a39f97'), scrawls(g, w, h, 53, ['#3b3b40', '#a9443f', '#6d8a96']); }] },
};

/* Hotel Aristoteles, all balcony */
const NAME2 = [...'HOTEL', ' ', ...'ARISTOTELES'];
const aristoteles = {
  name: 'mager-mayrokordatou aristoteles', at: AT, seed: 15680, levels: 7, gf: 4.7, fh: 3, back: 0, first: 1, paint: 0xcbc6bb, slab: [0.5, 0xcdbfb2], flats: { rail: 'glass', iron: 0xb9c6c0, cloth: false }, worn: 0.3,
  ring: [[2.6, 37.3, 2], [2.9, 28.1, 2], [5.3, 28.2, 2], [5.4, 23.3, 0], [19.7, 23.7, 1], [19.2, 37.9, 0]],
  frames: { E: { wall: 4 }, down: { wall: 4, from: [11.7, 1.2], to: [11.7, 2.4] }, up: { wall: 4, from: [11.75, 2.4], to: [11.75, 1.2] } },
  storeys: { 4: [[11.6, 'flats', { deep: 1.9 }], [14.21, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.7, 0, 0x6f6963], ['E', 13.2, null, -0.8, 4.7, 0.02, 0xa8a29a]],
  panes: range(6).map((k) => ['E', 11.9, 14, 4.7 + 3 * k, 7.7 + 3 * k, 0.03, WINDOW, 0, 1, k + 1]),
  boxes: [['E', 0.2, 13, 3.3, 4.2, 0, 0.12, 0xa08c78], ...[0, 5.6, 12.6].map((u) => ['E', u, u + 0.6, -0.7, 3.3, 0, 0.2, 0x8a847c]), ...range(6).flatMap((k) => [3.7, 7.6].map((u) => ['E', u, u + 0.1, 4.75 + 3 * k, 6.7 + 3 * k, 0, 1.7, 0x5f6a68]))],
  street: [['clear', 'E', 3, 1.4, 2.5, 'tree'], ['clear', 'E', 8, 1.4, 2.6, 'tree'], ['clear', 'E', 12.5, 1.4, 2, 'tree'], ['clear', 'E', 3.5, 1.3, 2.4, 'stuff'], ['clear', 'E', 7.5, 1.3, 2, 'stuff'], ['mulberry', 'E', 7.2, 1.8, 0.5], ['cabinet', 'E', 5.9, 0.6]],
  boards: [['E', 0.25, 12.95, 3.32, 4.18, 0.14, 'front', 0], ['E', 0.7, 3.7, 0, 3.2, 0.05, 'grey'], ['E', 3.95, 5, 0, 3.2, 0.05, 'brass', 0.1], ['E', 6.4, 9.7, 0, 3.2, 0.05, 'grey'], ['E', 9.9, 12.5, 0, 3.2, 0.05, 'pale'], ['down', 0.05, 1.15, 5.7, 22.4, 0, 'name', 0.6], ['up', 0.05, 1.15, 5.7, 22.4, 0, 'name', 0.6]],
  pictures: { front: [700, 47, (g, w, h) => { ground(g, w, h, '#8f7a66'), [...'HOTEL  ARISTOTELES'].forEach((c, k) => says(g, c, w * (0.035 + 0.0547 * k), h * 0.54, 34, 'plain', 36, '#2b2f3a')); }], grey: [220, 210, shutter('#4a4a4d', '#36373a')], pale: [130, 160, (g, w, h) => { ground(g, w, h, '#c9b48c'), (g.fillStyle = '#a8946e'); for (let k = 1; k < 7; k++) g.fillRect(0, (h * k) / 7, w, 2); }],
    brass: [110, 330, (g, w, h) => { ground(g, w, h, '#a57a2c'); for (const [x, y, a, b] of [[0.1, 0.03, 0.8, 0.15], [0.1, 0.21, 0.8, 0.13], [0.1, 0.4, 0.37, 0.55], [0.53, 0.4, 0.37, 0.55]]) (g.fillStyle = '#4d4026'), g.fillRect(w * x, h * y, w * a, h * b); (g.fillStyle = '#d8d3c2'), g.fillRect(w * 0.18, h * 0.5, w * 0.2, h * 0.06), g.fillRect(w * 0.62, h * 0.5, w * 0.2, h * 0.06); }], name: [62, 952, tiles(NAME2, '#22358c', '#f2f4f7')] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_21': { 15679: cream, 15680: aristoteles, 13138: worn, 13139: pergamos }, '14_21': { 19237: park } };
