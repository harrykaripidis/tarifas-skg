// Μακρυγιάννη: where Βεΐκου, Χατζηχρήστου and Μακρυγιάννη meet, by the Acropolis Museum. Measured on Mapillary 1601267831316700, 1188148546577201, 1924271728434922, 2098610107543160,
// 1362871228673347 and 1683535323055677 (November 2025), and on 5241891312527170 (2022) and 278396844434374 (2021). See src/world/portrait.js for what the numbers are.
import { BAKERY, BIG, CAFE, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-495, 871];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const scrawl = (back, seed, cols) => (g, w, h) => {
  ground(g, w, h, back), (g.fillStyle = 'rgba(0,0,0,.22)'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5);
  const r = dice(seed); g.lineCap = g.lineJoin = 'round';
  for (const [k, c] of cols.entries()) { (g.strokeStyle = c), (g.lineWidth = 7 - 2 * k), g.beginPath(), g.moveTo(w * 0.12, h * 0.7); for (let q = 0; q < 8; q++) g.quadraticCurveTo(w * (0.1 + 0.1 * q + 0.08 * r()), h * (0.42 + 0.45 * r()), w * (0.16 + 0.1 * q), h * (0.45 + 0.4 * r())); g.stroke(); }
};
/** A sheet as large as the front, with metres for its measure: m() gives the place on it, y counted up from the pavement. */
const sheet = (g, w, h, wide, high) => { const s = w / wide, t = h / high; return { s, t, box: (u0, u1, y0, y1, col) => ((g.fillStyle = col), g.fillRect(u0 * s, h - y1 * t, (u1 - u0) * s, (y1 - y0) * t)), x: (u) => u * s, y: (v) => h - v * t }; };

const GREY = 0xa9acac, PILLAR = 0x8f9598, SLAB = [0.22, 0xb6b5b0];
// the game would give this house walls for railings, where it has bars
const RAILED = [['C', 1.75, 7], ['V', 0.2, 5.55], ['V', 8.75, 14.55], ['H', 0.4, 6.4], ['H', 9, 18], ['H', 20.6, 32.4]].flatMap(([f, a, z]) => [4.4, 7.4, 10.4, 13.4].map((y) => [f, a, z, y]));
const grey = {
  name: 'makrygianni grey', at: AT, seed: 767, levels: 5, gf: 4.4, fh: 3, back: 0, first: 9, sun: true, paint: GREY, slab: SLAB,
  ring: [[-35.1, 3.2, 2], [-34, 4.4, 2], [-31, 2.6, 2], [-29.8, 1.4, 2], [-31.6, 0.6, 2], [-41.8, -2.4, 2], [-44.2, -0.1, 2], [-45.8, -1.1, 2], [-48.3, 1.1, 2], [-52.9, -0.8, 0], [-48.2, -11.8, 1], [-17.3, -1, 1], [-20.4, 5.3, 1], [-32.6, 13.9, 0], [-37.8, 4.7, 2]],
  frames: { H: { wall: 10 }, C: { wall: 11 }, V: { wall: 12 } },
  storeys: { 10: [[0.4, 'blind'], [6.4, 'flats'], [9, 'blind'], [18, 'flats'], [20.6, 'blind'], [32.4, 'flats'], [32.73, 'blind']], 11: [[1.7, 'blind'], [6.9, 'flats'], [7.02, 'blind']], 12: [[0.2, 'blind'], [5.6, 'flats'], [8.7, 'blind'], [14.6, 'flats'], [14.93, 'blind']] },
  plain: [['H', 0, null, -0.8, 4.4, 0, 0x8c8f8f], ['C', 0, null, -0.8, 4.4, 0, 0x55585a], ['V', 0, null, -0.8, 4.4, 0, 0x55585a]],
  panes: [['V', 0.9, 3.6, 0.1, 2.9, 0.05, BIG, CAFE], ['H', 6.8, 8.5, 0, 2.6, 0.05, DOOR], ['H', 1, 5.8, 0.1, 2.8, 0.05, BIG, OFFICE, 2], ['H', 21, 26, 0.1, 2.8, 0.05, BIG, OFFICE, 2],
    ...[0, 1, 2, 3].flatMap((k) => [['C', 0.05, 1.7, 4.4 + 3 * k, 7.38 + 3 * k, 0.04, WINDOW, 0, 1, k + 1], ['V', 5.9, 8.4, 4.4 + 3 * k, 7.38 + 3 * k, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [
    ...[0, 3.3, 6.5].map((u) => ['C', u, u + 0.5, -0.8, 4.2, 0, 0.45, PILLAR]), ...[0, 3.9, 7.4, 11, 14.4].map((u) => ['V', u, u + 0.5, -0.8, 4.2, 0, 0.45, PILLAR]), ...[0, 6.2, 9, 14, 20, 26.5, 32.2].map((u) => ['H', u, u + 0.45, -0.8, 4.3, 0, 0.12, PILLAR]),
    // the first balcony goes right round the corner
    ...RAILED.map(([f, a, z, y]) => [f, a, z, y - 0.22, y + 0.1, 0, 1.24, SLAB[1]]),
    ['C', -0.4, 1.75, 4.18, 4.55, 0, 1.25, SLAB[1]], ['V', 5.55, 8.75, 4.18, 4.55, 0, 1.25, SLAB[1]], ['V', 14.55, 15.2, 4.18, 4.55, 0, 1.25, SLAB[1]],
    ['C', -0.1, 7.1, 16.3, 16.6, 0, 1.1, 0xc4c2bb], ['V', 0, 15, 16.31, 16.59, 0, 1.1, 0xc4c2bb],
  ],
  rails: [...RAILED.map(([f, a, z, y]) => [f, a, z, y + 0.1, 1, 1.21, 'bars', 0x6d7276]), ['C', -0.4, 1.75, 4.55, 0.95, 1.22, 'bars', 0x5c6064], ['V', 5.55, 8.75, 4.55, 0.95, 1.22, 'bars', 0x5c6064], ['V', 14.55, 15.2, 4.55, 0.95, 1.22, 'bars', 0x5c6064]],
  cloths: [['C', 0.2, 3.35, 4.15, 1.7, 1.15, 0xcfc9ba], ['C', 3.45, 6.9, 4.15, 1.7, 1.15, 0xcfc9ba], ['C', 1.8, 6.8, 7.15, 1.5, 0.8, 0xcac5b8], ['V', 0.4, 5.4, 7.15, 1.5, 0.6, 0xc3beb1], ['V', 8.9, 14.4, 7.15, 1.5, 0.5, 0xc3beb1], ['V', 0.4, 5.4, 13.15, 1.4, 0.3, 0x8c8a84]],
  hedges: [['V', 4.6, 7.2, 1.3, 0.8]],
  boards: [['C', 0.55, 3.25, 0, 3.6, 0.06, 'tin', 0.02], ['C', 3.85, 6.45, 0, 3.6, 0.06, 'tag', 0.02], ['V', 4.45, 7.35, 0, 3.6, 0.06, 'tagged', 0.02], ['V', 7.95, 10.95, 0, 3.6, 0.06, 'tin', 0.02], ['V', 11.55, 14.35, 0, 3.6, 0.06, 'tag', 0.02]],
  pictures: { tin: [160, 210, scrawl('#5b5e60', 5, [])], tag: [200, 270, scrawl('#54575a', 41, ['#2f7f5a', '#a83a35', '#17191b'])], tagged: [200, 250, scrawl('#5a5d5f', 90, ['#1d1f21', '#8f9698'])] },
};

const YOLK = '#e2cb8f', YOLKS = 0xd9c287, SAND = '#e0d3ab', SANDS = 0xd8caa1, STONE = 0xc9c5bb;
/** A row of arches with doors of grey wood in them, all on one sheet. */
const arcade = (wide, arches) => (g, w, h) => {
  ground(g, w, h, SAND); const { s, t, box, x, y } = sheet(g, w, h, wide, 4.6);
  box(0, wide, 0, 0.35, '#b9b1a0'); (g.fillStyle = 'rgba(120,95,50,.28)'); for (const v of [0.9, 1.45, 2, 2.55]) g.fillRect(0, y(v), w, 1.6);
  for (const [a, z] of arches) {
    const r = (z - a) / 2, arch = (k, col, foot) => { (g.fillStyle = col), g.beginPath(), g.moveTo(x(a - k), y(foot)), g.lineTo(x(a - k), y(2.95)), g.ellipse(x(a + r), y(2.95), (r + k) * s, (r + k) * t, 0, Math.PI, 0), g.lineTo(x(z + k), y(foot)), g.fill(); };
    arch(0.16, '#efe6cc', 2.75), arch(0, '#6f7a7c', 0.12);
    for (const q of [0.06, 0.54]) box(a + (z - a) * q, a + (z - a) * (q + 0.4), 1.05, 2.75, '#23292c');
    (g.fillStyle = '#4c6a67'), g.beginPath(), g.ellipse(x(a + r), y(2.97), (r - 0.12) * s, (r - 0.12) * t, 0, Math.PI, 0), g.fill();
    box(a - 0.2, a, 2.72, 2.92, '#efe6cc'), box(z, z + 0.2, 2.72, 2.92, '#efe6cc');
  }
};
const tiles = (g, w, h) => { ground(g, w, h, '#8d4a35'); for (let x = 0; x < w; x += 9) (g.fillStyle = '#b36a4c'), g.fillRect(x, 0, 5, h), (g.fillStyle = '#5a2c20'), g.fillRect(x + 7, 0, 2, h); };
const annex = {
  name: 'makrygianni arches', at: AT, seed: 10279, levels: 1, gf: 5.5, fh: 3, back: 0, first: 9, paint: SANDS,
  ring: [[-10.5, -9.2, 1], [-19.9, -12.6, 2], [-16.1, -23.8, 2], [-17.7, -24.4, 2], [-16.2, -28.8, 2], [-5, -25.5, 1]],
  frames: { A: { wall: 0 }, M: { wall: 5 }, up: { wall: 5, from: [2.6, -2.8], to: [9.2, -2.8] }, face: { wall: 0, from: [0.5, -2.6], to: [7.2, -2.6] } },
  storeys: { 0: [[10, 'blind']], 5: [[17.2, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.5, 0, SANDS], ['M', 0, null, -0.8, 5.5, 0, SANDS]],
  panes: [['M', 10.1, 11.6, 0.1, 2.8, 0.05, DOOR], ['M', 13.2, 14.6, 0.6, 2.9, 0.05, SHOP, OFFICE]],
  boxes: [
    ['A', -0.12, 10.12, 4.6, 4.78, 0, 0.14, 0xefe6cc], ['M', -0.12, 9.2, 4.6, 4.78, 0, 0.14, 0xefe6cc], ['A', -0.3, 10.3, 5.35, 5.52, 0, 0.32, 0xefe6cc], ['M', -0.3, 9.2, 5.35, 5.52, 0, 0.32, 0xefe6cc],
    ['A', -0.4, 10.4, 5.53, 5.68, -0.1, 0.42, 0x9a5038], ['M', -0.4, 9.2, 5.53, 5.68, -0.1, 0.42, 0x9a5038],
    // the storey over it, which stands back behind the arches and comes forward further along
    ['M', 2.6, 9.2, 5.5, 8.9, -9.6, -2.8, SANDS], ['M', 9.2, 17.2, 5.5, 8.9, -9.6, 0.04, SANDS], ['M', 2.4, 9.2, 8.9, 9.1, -9.8, -2.55, 0xefe6cc], ['M', 9, 17.35, 8.9, 9.1, -9.8, 0.3, 0xefe6cc], ['M', 2.3, 9, 9.1, 9.35, -9.9, -2.4, 0x9a5038], ['M', 8.9, 17.45, 9.1, 9.35, -9.9, 0.45, 0x9a5038], ['M', 4.5, 11, 9.35, 10, -7.5, -3.6, 0x9a5038],
    ['M', 6, 6.6, 9.35, 10.9, -8.6, -8, 0xd9cfae], ['M', 13, 13.6, 9.35, 10.6, -5, -4.4, 0xd9cfae], ['M', 10, 16.4, 5.2, 5.4, 0, 0.9, STONE],
  ],
  rails: [['M', 10.05, 16.35, 5.4, 0.9, 0.86, 'ornate', 0x3a3a38]],
  boards: [['A', 0.02, 9.98, 0, 4.6, 0.04, 'arches', 0.03], ['M', 0.02, 9.2, 0, 4.6, 0.04, 'arcade', 0.03], ['up', 3.4, 4.7, 6, 8.2, 0.05, 'sash', 0.03], ...[10.6, 13, 15.4].map((u) => ['M', u, u + 1.1, 5.9, 8.2, 0.09, 'sash', 0.03]), ['A', 0, 10.1, 5.69, 5.96, 0.32, 'tiles'], ['M', 0, 9.1, 5.69, 5.96, 0.32, 'tiles'], ['M', 0.5, 1.5, 3.5, 3.95, 0.07, 'street', 0.1]],
  pictures: { arches: [460, 212, arcade(9.96, [[0.9, 2.5], [3.55, 5.25], [6.35, 8.05]])], arcade: [430, 215, arcade(9.18, [[1.75, 3.35], [4.05, 5.65], [6.35, 7.95]])], tiles: [500, 14, tiles], street: plate(120, 54, '#23458a', [['ΜΑΚΡΥΓΙΑΝΝΗ', 0.5, 'plain', 17, '#fff']]),
    sash: [70, 130, (g, w, h) => { ground(g, w, h, '#efe6cc'); for (const x of [0.12, 0.52]) (g.fillStyle = '#5c5a4e'), g.fillRect(w * x, h * 0.08, w * 0.36, h * 0.9), (g.fillStyle = 'rgba(0,0,0,.25)'), [...Array(14).keys()].forEach((k) => g.fillRect(w * x, h * (0.1 + 0.062 * k), w * 0.36, 2)); }] },
};

/** The yellow mansion: tall shutters in white frames over a base of grey stone. rows: [foot, top, places, with a gable] */
const mansion = (wide, high, bays, blank) => (g, w, h) => {
  ground(g, w, h, YOLK); const { box } = sheet(g, w, h, wide, high);
  box(0, wide, 0, 2.7, '#aeaca5'); (g.fillStyle = 'rgba(60,60,58,.35)'); for (const y of [0.55, 1.1, 1.65, 2.2]) box(0, wide, y, y + 0.04, 'rgba(60,60,58,.35)'); box(0, wide, 2.55, 2.75, '#d9d6cd');
  for (let y = 3.2; y < 6.4; y += 0.45) box(0, wide, y, y + 0.03, 'rgba(140,105,40,.25)');
  box(0, wide, 6.55, 6.8, '#efe9d9');
  for (const u of bays) {
    box(u - 0.5, u + 0.5, 0.5, 1.95, '#3c3f3e'), box(u - 0.5, u + 0.5, 1.2, 1.25, '#8a8c88');
    for (const [a, z] of [[2.95, 5.75], [7, 9.6]]) {
      box(u - 0.95, u + 0.95, a - 0.05, z + 0.32, '#f1ede1'), box(u - 1.05, u + 1.05, z + 0.32, z + 0.45, '#fbf8ee'), box(u - 0.55, u + 0.55, a, z, '#2c3130');
      for (let y = a + 0.1; y < z; y += 0.13) box(u - 0.5, u + 0.5, y, y + 0.045, '#454c4a'); box(u - 0.025, u + 0.025, a, z, '#171a19');
    }
  }
  if (blank) for (const y of [4.3, 8.4]) box(blank, blank + 0.05, y - 1.4, y + 1.4, 'rgba(120,90,40,.35)');
};
const MILK = 0xefe8d6, wrought = 0x2b2c2b;
const balcony = (f, u0, u1, y) => [[f, u0, u1, y - 0.2, y, 0, 0.85, MILK], [f, u0 + 0.25, u0 + 0.5, y - 0.75, y - 0.2, 0, 0.6, MILK], [f, u1 - 0.5, u1 - 0.25, y - 0.75, y - 0.2, 0, 0.6, MILK], [f, u0, u0 + 0.25, y, y + 0.98, 0.6, 0.85, MILK], [f, u1 - 0.25, u1, y, y + 0.98, 0.6, 0.85, MILK]];
const crown = (f, u0, u1) => [[f, u0, u1, 10.9, 11.15, 0, 0.3, MILK], [f, u0, u1, 11.35, 11.6, 0, 0.62, MILK], ...Array.from({ length: Math.floor((u1 - u0) / 1.15) }, (_, k) => [f, u0 + 0.4 + 1.15 * k, u0 + 0.62 + 1.15 * k, 11.05, 11.35, 0, 0.55, MILK]), [f, u0, u1, 11.6, 12.15, 0, 0.22, YOLKS], ...Array.from({ length: Math.floor((u1 - u0) / 1.9) }, (_, k) => [f, u0 + 0.3 + 1.9 * k, u0 + 1.1 + 1.9 * k, 12.15, 12.6, -0.02, 0.26, MILK])];
const yellow = {
  name: 'makrygianni mansion', at: AT, seed: 19260, levels: 3, gf: 2.7, fh: 4.1, back: 0, first: 9, paint: YOLKS,
  // its corner is round
  ring: [[36.9, -4.8, 0], [33.4, 6.2, 1], [13.6, -0.15, 1], [12.75, -0.9, 1], [12.65, -2.35, 1], [15.4, -11.7, 0]],
  frames: { H: { wall: 1 }, R: { wall: 2 }, Q: { wall: 3 }, W: { wall: 4 } },
  storeys: { 1: [[20.79, 'blind']], 2: [[1.13, 'blind']], 3: [[1.45, 'blind']], 4: [[9.75, 'blind']] },
  plain: ['H', 'R', 'Q', 'W'].map((f) => [f, 0, null, -0.8, 2.7, 0, 0xa8a69f]),
  panes: [],
  boxes: [
    ...crown('H', -0.1, 20.79), ...crown('W', 0, 9.8), ...['R', 'Q'].flatMap((f) => [[f, -0.15, 1.6, 10.9, 11.15, 0, 0.3, MILK], [f, -0.3, 1.75, 11.35, 11.6, 0, 0.6, MILK], [f, -0.05, 1.5, 11.6, 12.15, 0, 0.2, YOLKS], [f, -0.05, 1.5, 6.55, 6.8, 0, 0.08, MILK], [f, -0.05, 1.5, 2.55, 2.75, 0, 0.1, 0xc9c5bb]]),
    // the middle is a storey higher
    ['H', 4.6, 12.4, 11.6, 14.95, -7, 0.05, YOLKS], ['H', 4.4, 12.6, 14.95, 15.3, -7.2, 0.5, MILK], ['H', 4.6, 5.6, 15.3, 15.75, -0.6, 0.3, MILK], ['H', 11.4, 12.4, 15.3, 15.75, -0.6, 0.3, MILK], ['H', 4.62, 5.02, 2.75, 14.95, 0, 0.14, MILK], ['H', 11.98, 12.38, 2.75, 14.95, 0, 0.14, MILK],
    ...balcony('H', 0.1, 2.2, 6.8), ...balcony('H', 5.2, 11.8, 6.8), ...balcony('H', 15.8, 18.4, 6.8), ...balcony('W', 0.2, 6.4, 6.8),
  ],
  rails: [['H', 0.35, 1.95, 6.8, 0.92, 0.72, 'ornate', wrought], ['H', 5.45, 11.55, 6.8, 0.92, 0.72, 'ornate', wrought], ['H', 16.05, 18.15, 6.8, 0.92, 0.72, 'ornate', wrought], ['W', 0.45, 6.15, 6.8, 0.92, 0.72, 'ornate', wrought], ...[0.4, 2.9, 7.7].map((u) => ['H', u, u + 1.4, 2.8, 0.8, 0.16, 'ornate', wrought])],
  boards: [['H', 0.01, 20.78, 0, 10.88, 0.04, 'long', 0.03], ['W', 0.01, 9.74, 0, 10.88, 0.04, 'short', 0.03], ['R', 0, 1.13, 0, 10.88, 0.04, 'round', 0.03], ['Q', 0, 1.45, 0, 10.88, 0.04, 'round', 0.03], ...[6.2, 8.5, 10.8].map((u) => ['H', u - 0.8, u + 0.8, 12.25, 14.6, 0.09, 'attic', 0.03])],
  pictures: { long: [660, 340, mansion(20.77, 10.88, [1.1, 3.6, 6.2, 8.5, 10.8, 14.3, 17.1, 19.4])], short: [330, 340, mansion(9.73, 10.88, [1.1, 3.3, 5.5], 9)],
    round: [44, 340, mansion(1.4, 10.88, [])], attic: [70, 120, (g, w, h) => { ground(g, w, h, '#f1ede1'), (g.fillStyle = '#2c3130'), g.fillRect(w * 0.2, h * 0.1, w * 0.6, h * 0.86), (g.fillStyle = '#454c4a'); for (let y = h * 0.13; y < h * 0.95; y += 6) g.fillRect(w * 0.24, y, w * 0.52, 2); }] },
};

const eye = (g, x, y, r, col) => { (g.strokeStyle = col), (g.lineWidth = r * 0.16), g.beginPath(), g.moveTo(x - r * 1.7, y), g.quadraticCurveTo(x, y - r * 1.7, x + r * 1.7, y), g.quadraticCurveTo(x, y + r * 1.7, x - r * 1.7, y), g.stroke(), g.beginPath(), g.arc(x, y, r * 0.55, 0, 7), g.stroke(); };
const mesh = (g, w, h) => { shade(g, 0, 0, w, h, '#6a6f70', '#34383a'); (g.fillStyle = '#c9cbc8'); for (let k = 1; k < 5; k++) g.fillRect(0, h * 0.18 * k + 8, w, 3); (g.strokeStyle = 'rgba(205,208,208,.6)'), (g.lineWidth = 1.2), g.beginPath(); for (let x = -h; x < w; x += 9) g.moveTo(x, 0), g.lineTo(x + h * 0.6, h), g.moveTo(x + h * 0.6, 0), g.lineTo(x, h); g.stroke(); };
function deli(g, w, h) {
  ground(g, w, h, '#2a1d14'); shade(g, 0, 0, w, h * 0.3, '#c9893a', '#6d4420'); const r = dice(8);
  for (let q = 0; q < 6; q++) { (g.fillStyle = '#7a4f28'), g.fillRect(w * 0.04, h * (0.2 + 0.12 * q), w * 0.92, 4); for (let x = w * 0.05; x < w * 0.93; x += 9) (g.fillStyle = ['#c98a3c', '#7d3b22', '#d9c79a', '#5a6b39', '#a3552b'][Math.floor(5 * r())]), g.fillRect(x, h * (0.2 + 0.12 * q) - 13, 7, 12); }
  (g.fillStyle = '#cfc3ab'), g.fillRect(w * 0.42, h * 0.62, w * 0.24, h * 0.36), (g.fillStyle = '#20201f'), g.fillRect(w * 0.72, h * 0.5, w * 0.26, h * 0.12), (g.fillStyle = '#e3d8c2'), g.fillRect(w * 0.74, h * 0.66, w * 0.22, h * 0.28), (g.fillStyle = '#151412'), g.fillRect(w * 0.67, 0, w * 0.03, h);
}
const patches = (g, w, h) => { const r = dice(29); ground(g, w, h, '#8f7c70'); for (let y = 0; y < h; y += 19) for (let x = -12 * ((y / 19) % 2); x < w; x += 42) (g.fillStyle = ['#a18b7c', '#8b776b', '#ad998a', '#7f6d63'][Math.floor(4 * r())]), g.fillRect(x, y, 41, 18); };
const IVORY = 0xddd6c4, ASH = 0x55575a;
const optic = {
  name: 'makrygianni eyes', at: AT, seed: 20449, levels: 5, gf: 5.3, fh: 3.05, back: 0, first: 1, sun: true, paint: IVORY, slab: [0.2, 0xd0cdc5],
  ring: [[5.1, 7.9, 1], [17, 11.7, 0], [14, 21, 2], [12.6, 20.6, 2], [12.3, 21.9, 0], [1.7, 18.5, 1]],
  frames: { H: { wall: 0 }, V: { wall: 5 } },
  storeys: { 0: [[0.5, 'blind'], [9.6, 'flats'], [12.49, 'blind']], 5: [[2.7, 'blind'], [9.9, 'flats'], [11.13, 'blind']] },
  plain: [['V', 0, null, -0.8, 5.3, 0, 0xd2c9bb], ['H', 0, null, -0.8, 5.3, 0, 0x94816f]],
  panes: [['H', 9.6, 12, 0.1, 2.8, 0.05, SHOP, MARKET], ['H', 1.2, 3.2, 0, 2.6, 0.05, DOOR], ['H', 4.2, 8.6, 0.1, 2.8, 0.05, BIG, SMALL, 2], ...[0, 1, 2, 3].flatMap((k) => [['V', 0.2, 2.5, 5.3 + 3.05 * k, 8.33 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['H', 9.9, 12.2, 5.3 + 3.05 * k, 8.33 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [
    ['V', 0, 0.42, -0.8, 3.1, 0, 0.12, 0xd39b78], ['V', 2.95, 3.5, -0.8, 3.1, 0, 0.12, 0xd39b78], ['V', 6.75, 7.15, -0.8, 3.4, 0, 0.12, 0xdedcd6], ['V', 10.3, 11.13, -0.8, 5.3, 0, 0.1, 0xdedcd6], ['V', 0, 11.13, 5.1, 5.3, 0, 0.12, 0xcfc8b8], ['H', 0, 12.49, 5.1, 5.3, 0, 0.12, 0xcfc8b8],
    ...[2.62, 2.8, 2.98].map((u) => ['V', u, u + 0.1, 5.3, 17.4, 0, 0.16, 0xe6e1d4]), ...[10, 10.2].map((u) => ['V', u, u + 0.1, 5.3, 17.4, 0, 0.14, 0xe6e1d4]),
    ['V', -0.6, 11.13, 17.45, 17.65, 0, 0.7, 0xc9c4b8], ['H', 0, 12.5, 17.46, 17.64, 0, 0.7, 0xc9c4b8],
  ],
  cloths: [['V', 0.3, 3.1, 3.35, 0.9, 0.35, 0x4b372c], ['V', 3.3, 10.3, 5.05, 1.9, 1.25, ASH], ['V', 3.4, 9.7, 8.1, 1.7, 1.1, 0xbdb6a9], ['V', 3.4, 9.7, 14.25, 1.4, 0.3, 0x59665e]],
  boards: [['V', 0.42, 2.95, 0, 2.95, 0.06, 'deli', 0.6], ['V', 0.02, 3.25, 3.4, 5.1, 0.05, 'patches'], ['H', 9.4, 12.47, 3.4, 5.1, 0.05, 'patches'], ['V', 0.55, 2.85, 2.76, 3.0, 0.93, 'nuts', 0.3], ['V', 0.05, 0.38, 0.6, 2.7, 0.14, 'side', 0.2], ['V', 3.55, 6.7, 0, 2.85, 0.06, 'mesh', 0.15], ['V', 7.2, 10.25, 0, 2.85, 0.06, 'mesh', 0.15], ['V', 3.55, 10.25, 2.88, 3.45, 0.14, 'black', 0.2], ['V', 4.6, 9, 3.58, 3.8, 1.94, 'hem', 0.1], ['V', 3.4, 6.2, 5.75, 6.5, 1.42, 'banner']],
  pictures: { deli: [270, 300, deli], patches: [250, 130, patches], nuts: plate(230, 26, '#3a2a21', [['TERRAKARPO', 0.54, 'slab', 21, '#efe4cf']]), side: [34, 210, (g, w, h) => { ground(g, w, h, '#e8d9bd'); [...'TERRAKARPO'].forEach((c, k) => says(g, c, w / 2, h * (0.07 + 0.095 * k), w, 'slab', 19, '#4a2f20')); }], mesh: [230, 210, mesh],
    black: [640, 54, (g, w, h) => { ground(g, w, h, '#17181a'), says(g, 'EYES', w * 0.14, h * 0.45, 130, 'plain', 32, '#d9dad8', 500), says(g, 'OPTIC SHOP', w * 0.14, h * 0.86, 130, 'plain', 9, '#a9aaa8'), eye(g, w * 0.36, h * 0.5, 13, '#5fa8cf'), says(g, 'EYES', w * 0.68, h * 0.45, 130, 'plain', 32, '#d9dad8', 500), eye(g, w * 0.9, h * 0.5, 13, '#5fa8cf'); }],
    hem: [440, 22, (g, w, h) => { ground(g, w, h, '#4a4c4f'), says(g, 'EYES', w * 0.5, h * 0.55, 80, 'plain', 20, '#eceae6'), says(g, 'SUNGLASSES', w * 0.14, h * 0.55, 120, 'plain', 13, '#d3d2ce'), says(g, 'EARTHGLASSES', w * 0.86, h * 0.55, 120, 'plain', 13, '#d3d2ce'); }], banner: plate(240, 64, '#a9cbd9', [['ΟΔΟΝΤΙΑΤΡΕΙΟ', 0.5, 'plain', 25, '#2d5d7c']]) },
  glows: [['V', 1.7, 1.2, 3, 3, 2, 1.1], ['V', 6.8, 1.2, 3, 1.8, 1.9, 2]],
};

const posters = (g, w, h) => { shade(g, 0, 0, w, h, '#3a2a2a', '#1b1718'); (g.fillStyle = '#b3241d'), g.fillRect(0, h * 0.62, w, h * 0.32); for (const x of [0.4, 0.68]) (g.fillStyle = '#d6362c'), g.fillRect(w * x, h * 0.16, w * 0.2, h * 0.28), (g.fillStyle = '#f3e3d2'), g.beginPath(), g.arc(w * (x + 0.1), h * 0.3, w * 0.05, 0, 7), g.fill(), g.fillRect(w * (x + 0.04), h * 0.38, w * 0.12, 3); (g.fillStyle = '#111'), g.fillRect(w * 0.49, 0, 4, h); };
const wood = (g, w, h) => { ground(g, w, h, '#a8734a'); for (let y = 0; y < h; y += 10) (g.fillStyle = (y / 10) % 2 ? '#b5814f' : '#99653d'), g.fillRect(0, y, w, 9); (g.fillStyle = '#3b2a1e'), g.fillRect(w * 0.48, h * 0.42, w * 0.13, h * 0.3); };
const parasol = (u0, u1, o0, o1, y, col) => [['V', u0, u1, y, y + 0.16, o0, o1, col], ['V', u0 + 0.5, u1 - 0.5, y + 0.22, y + 0.4, o0 + 0.5, o1 - 0.5, col], ['V', (u0 + u1) / 2 - 0.05, (u0 + u1) / 2 + 0.05, -0.3, y, (o0 + o1) / 2 - 0.05, (o0 + o1) / 2 + 0.05, 0xd8d6d0]];
const mailos = {
  name: 'makrygianni mailos', at: AT, seed: 20448, levels: 5, gf: 5, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xd3d0c8, slab: [0.2, 0xdad8d2],
  ring: [[1.7, 18.5, 0], [20.9, 24.6, 2], [16.9, 37, 0], [-2.2, 31, 1]],
  frames: { V: { wall: 3 } },
  storeys: { 3: [[0.9, 'blind'], [6.7, 'flats'], [12.8, 'flats'], [13.1, 'blind']] },
  plain: [['V', 0, null, -0.8, 5, 0, 0xcfcac0]],
  panes: [['V', 0.8, 3.1, 0.95, 2.75, 0.05, BIG, CAFE], ['V', 7.1, 8.9, 0, 3, 0.05, DOOR], ['V', 9.4, 12.7, 0.05, 2.9, 0.05, BIG, CAFE, 2]],
  boxes: [['V', 0.1, 0.3, -0.5, 17.2, 0, 0.16, 0xe3e1da], ['V', 0.45, 0.65, 5, 17.2, 0, 0.16, 0xe3e1da], ['V', 3.15, 3.85, -0.6, 3, 0, 0.12, 0xe3e1da], ['V', 6.5, 7, -0.6, 3.4, 0, 0.12, 0xe3e1da], ['V', 0.7, 3.15, -0.6, 0.95, 0, 0.12, 0xd9d2c3], ['V', 1, 2.8, 0.35, 0.8, 0.12, 0.2, 0xb08a5c], ['V', 9.2, 12.75, 3.2, 4.65, 0, 0.55, 0xa8734a], ['V', 0, 13.1, 17.15, 17.35, 0, 0.9, 0xd0cec7],
    ...parasol(-1.4, 5.4, 2.6, 5.8, 2.85, 0x3f4144), ...parasol(6, 9.6, 2.8, 5.8, 2.75, 0xe2e0d8)],
  cloths: [['V', 9.2, 12.8, 3.15, 2, 0.5, 0x5b332c], ['V', 1.1, 6.5, 7.85, 1.6, 0.6, 0xcbbfab], ['V', 6.9, 12.7, 7.85, 1.6, 0.6, 0x239a8c], ['V', 6.9, 12.7, 14, 1.5, 0.4, 0xcfc8b8]],
  hedges: [['V', 9.6, 13, 3.4, 1.1]],
  boards: [['V', 3.9, 6.45, 0, 2.95, 0.06, 'posters', 0.35], ['V', 0.7, 7, 3.05, 4.75, 0.05, 'ribs'], ['V', 4.3, 5.4, 3.45, 4.55, 0.09, 'mailos', 0.4], ['V', 3.32, 3.68, 1.1, 2.6, 0.14, 'lamp', 1.4], ['V', 9.22, 12.73, 3.22, 4.63, 0.57, 'wood'], ['V', 6.2, 9.4, 2.76, 2.9, 5.83, 'beer']],
  pictures: { posters: [260, 300, posters], ribs: [300, 80, (g, w, h) => { ground(g, w, h, '#d6d3cb'); for (let x = 0; x < w; x += 6) (g.fillStyle = '#aeaba4'), g.fillRect(x, 0, 2, h); }], wood: [300, 120, wood], beer: plate(300, 18, '#e2e0d8', [['Mythos            Mythos', 0.52, 'slab', 15, '#2d4a3c']]),
    lamp: [40, 160, (g, w, h) => { ground(g, w, h, '#e3e1da'), (g.fillStyle = '#f2601d'), g.beginPath(), g.roundRect(3, 3, w - 6, h - 6, w / 2 - 3), g.fill(); }],
    mailos: [120, 120, (g, w, h) => { ground(g, w, h, '#c41f1c'), (g.fillStyle = '#f4efe8'), g.beginPath(), g.ellipse(w * 0.5, h * 0.44, w * 0.2, h * 0.15, 0, 0, 7), g.fill(), g.beginPath(), g.ellipse(w * 0.5, h * 0.26, w * 0.3, h * 0.07, 0, 0, 7), g.fill(), (g.fillStyle = '#c41f1c'), g.beginPath(), g.arc(w * 0.43, h * 0.42, 4, 0, 7), g.arc(w * 0.57, h * 0.42, 4, 0, 7), g.fill(), says(g, "MAILO'S", w / 2, h * 0.79, w * 0.8, 'plain', 25, '#f4efe8'); }] },
  glows: [['V', 5.2, 1.2, 3, 3, 1.8, 1.1], ['V', 11, 1.2, 3, 2.7, 1.9, 1.1]],
};

const AMBER = 0xc9843a, FLOORS = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => 4.7 + 2.95 * k), WALLS = [[1.3, 4, 7.2, 10.3, 13.2, 16.4], [1.3, 3.2, 6.4, 9.4, 12.4, 16.4], [1.3, 5, 8, 10.2, 13.6, 16.4]];
const loggia = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#4d2f18'), f.addColorStop(1, '#7c4f28'), (g.fillStyle = f), g.fillRect(0, 0, w, h); for (let k = 0; k < 7; k++) shade(g, w * (0.02 + 0.14 * k), h * 0.24, w * 0.085, h * 0.76, k % 3 ? '#6f7f82' : '#c4cbc6', '#39444a'), (g.fillStyle = '#d9d4c8'), g.fillRect(w * (0.06 + 0.14 * k), h * 0.24, 3, h * 0.76); };
const hotel = {
  name: 'makrygianni hotel', at: AT, seed: 1068, levels: 9, gf: 4.7, fh: 2.95, back: 0, first: 9, paint: 0xcfccc2,
  ring: [[-9.5, 47.3, 1], [-2.2, 31, 0], [20.2, 38.3, 2], [13.7, 54.5, 0]],
  frames: { V: { wall: 0 } },
  storeys: { 0: [[17.86, 'blind']] },
  plain: [['V', 0, null, -0.8, 4.7, 0, 0x8d918a]],
  panes: [['V', 1.5, 5.5, 0.4, 2.9, 0.05, BIG, OFFICE, 2], ['V', 7.2, 10.6, 0, 3, 0.05, BIG, OFFICE, 2], ['V', 12, 16, 0.4, 2.9, 0.05, BIG, BAKERY, 2]],
  boxes: [
    ['V', 0.7, 1.3, 4.3, 28.6, 0, 1.25, 0xe9e7e0], ['V', 16.4, 17, 4.3, 28.6, 0, 1.25, 0xe9e7e0], ['V', 1.3, 16.4, 4.3, 4.7, 0, 1.25, 0xe9e7e0], ['V', 1.3, 16.4, 28.3, 28.6, 0, 1.25, 0xe9e7e0], ['V', 6.6, 11.2, 3.2, 3.45, 0, 1.8, 0xe9e7e0],
    ...FLOORS.flatMap((y, k) => [['V', 1.3, 16.4, y, y + 0.55, 0.9, 1.05, AMBER], ['V', 1.3, 16.4, y + 1.02, y + 1.1, 0.92, 1.03, AMBER], ['V', 1.3, 16.4, y - 0.02, y + 0.12, 0, 0.9, 0xa4672c], ...WALLS[k % 3].slice(1, -1).map((u) => ['V', u - 0.06, u + 0.06, y + 0.12, y + 2.93, 0, 1, AMBER])]),
  ],
  boards: FLOORS.map((y) => ['V', 1.32, 16.38, y + 0.12, y + 2.93, 0.05, 'loggia', 0.04]),
  pictures: { loggia: [560, 100, loggia] },
  glows: [['V', 9, 1.6, 3.2, 2.8, 2, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_30': { 767: grey, 10279: annex }, '16_30': { 19260: yellow, 20449: optic, 20448: mailos, 1068: hotel } };
