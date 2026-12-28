// Ηπείρου with Αριστοτέλους, measured on panoramas of June 2023 and April 2022 (Mapillary 1141303083928647, 270541125524497, 739636464629459, 918143546152289, 1014376262501708, 291325209708330, 482136080310264, 548907556658487,
// 994236854553940, 1431193661028107, 117819524213728, 716456322829865, 171056901961760, 399242608712374).
// Their places are metres off, so the fronts were scaled to the walls of the map, and the trunks with them. Phone numbers are left out of the signs.
import { BIG, DOOR, OFFICE, PHARMACY, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-570, -1648];
const range = (n) => Array.from({ length: n }, (_, k) => k);
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawls = (g, w, h, seed, inks, thick = 5) => { const r = dice(seed); g.lineCap = g.lineJoin = 'round'; for (let k = 0; k < 6; k++) { g.strokeStyle = inks[k % inks.length], g.lineWidth = 2 + thick * r(); let x = w * (0.06 + 0.14 * k), y = h * (0.45 + 0.3 * r()); g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 4; q++) { const X = x + w * (0.02 + 0.07 * r()), Y = h * (0.35 + 0.5 * r()); g.quadraticCurveTo(x + 10, Y, X, Y), (x = X); } g.stroke(); } };
const shutter = (back, dark, seed, inks, thick) => (g, w, h) => { ground(g, w, h, back), (g.fillStyle = dark); for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 2); if (seed) scrawls(g, w, h, seed, inks, thick); };
/** The lattice that is pulled down before a window here, with something dim behind it. */
const lattice = (back, things) => (g, w, h) => { ground(g, w, h, back); things.forEach(([x, y, a, b, c]) => ((g.fillStyle = c), g.fillRect(w * x, h * y, w * a, h * b))); (g.strokeStyle = 'rgba(214,214,208,.62)'), (g.lineWidth = 1.5); for (let k = -Math.ceil(h / 13); k < w / 13; k++) g.beginPath(), g.moveTo(k * 13, 0), g.lineTo(k * 13 + h, h), g.moveTo(k * 13 + h, 0), g.lineTo(k * 13, h), g.stroke(); };

/* The pharmacy's house */
const ROSE = 0xdcc8b9, SLATE = 0x55585a;
const chemist = (more) => (g, w, h) => { ground(g, w, h, '#ddd8c6'), says(g, 'ΦΑΡΜΑΚΕΙΟ', w * (more ? 0.33 : 0.52), h * 0.53, w * (more ? 0.54 : 0.86), 'fat', h * 0.56, '#23694a'); if (more) says(g, 'ΚΑΛΛΥΝΤΙΚΑ', w * 0.8, h * 0.31, w * 0.32, 'plain', h * 0.3, '#23694a'), says(g, 'ΟΡΘΟΠΕΔΙΚΑ', w * 0.8, h * 0.7, w * 0.32, 'plain', h * 0.3, '#23694a'); };
const wares = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#5b625f'), f.addColorStop(1, '#2b302f'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(8); for (const y of [0.4, 0.62, 0.84]) { (g.fillStyle = '#aeb6b2'), g.fillRect(0, h * y, w, 3); for (let x = 8; x < w - 12; x += 13 + 9 * r()) (g.fillStyle = ['#e9ece9', '#9cc4b4', '#d5a9a0', '#7fa0bd'][Math.floor(4 * r())]), g.fillRect(x, h * y - 9 - 13 * r(), 8, 22); } for (const [x, c] of [[0.05, '#d9d3cb'], [0.72, '#e4e7e4']]) (g.fillStyle = c), g.fillRect(w * x, h * 0.18, w * 0.17, h * 0.74), (g.fillStyle = '#3b3a45'), g.fillRect(w * (x + 0.06), h * 0.35, w * 0.05, h * 0.4); (g.fillStyle = '#3b3f3d'); for (const x of [0, 0.5, 0.985]) g.fillRect(w * x, 0, 5, h); };
const sea = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#e0a24a'), f.addColorStop(0.35, '#6fa6c9'), f.addColorStop(1, '#214f86'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#e8eff2'), g.fillRect(w * 0.2, h * 0.7, w * 0.6, h * 0.1); };
const chem = {
  name: 'ipeirou-aristotelous pharmacy', at: AT, seed: 742, levels: 6, gf: 5.4, fh: 3, back: 0, first: 1, paint: ROSE, slab: [0.28, 0xd2c4b6], flats: { rail: 'glass', iron: 0x76848c, cloth: 0xb9b3a4 }, worn: 0.2,
  ring: [[-21.8, 16.9, 2], [-21, 13.6, 2], [-24.9, 12.1, 0], [-23, 0.6, 1], [-8.3, 3.3, 1], [-11.6, 18.9, 0]],
  frames: { N: { wall: 3 }, E: { wall: 4 } },
  storeys: { 3: [[3.9, 'blind'], [14.95, 'flats', { deep: 1.4, tint: 0xddc396 }]], 4: [[14, 'flats', { deep: 1.4, tint: 0xddc396 }], [15.95, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.4, 0, SLATE], ['E', 0, null, -0.8, 5.4, 0, 0x6b6a66]],
  panes: [...range(5).map((k) => ['N', 0.6, 3.6, 5.4 + 3 * k, 8.4 + 3 * k, 0.03, WINDOW, 0, 1, k + 1]), ['N', 8.6, 11.2, 0, 2.7, 0.04, DOOR], ['N', 11.8, 14.4, 0.2, 2.6, 0.04, BIG, OFFICE], ['E', 9.9, 12.4, 0.15, 3, 0.04, BIG, PHARMACY], ['E', 12.7, 15.1, 0.15, 3, 0.04, BIG, PHARMACY]],
  boxes: [
    ['N', 0, 7.85, 3.05, 4, 0, 0.35, 0xddd8c6], ['E', 9.6, 15.95, 3.05, 4, 0, 0.35, 0xddd8c6], ['E', 4.4, 9.4, 3.05, 4, 0, 0.3, 0xdad6cb], ['N', 11.7, 14.5, 2.75, 3.15, 0, 0.35, 0xdededa],
    ...[[4.35, 5], [7.85, 8.5], [11.25, 11.7], [14.5, 14.95]].map(([a, z]) => ['N', a, z, -0.6, 5.1, 0, 0.12, 0x4c5052]), ['E', 3.05, 4.35, -0.6, 5.1, 0, 0.12, 0x8d8a84], ['E', 9.35, 9.75, -0.6, 3.05, 0, 0.12, 0x4c5052],
    ['N', 7.95, 8.75, 4.2, 4.9, 0.1, 0.6, 0xc9c8c2],
    // the green cross at the corner
    ['E', 14.3, 15.5, 4.33, 4.63, 0.65, 0.85, 0x2fc46a], ['E', 14.75, 15.05, 4.02, 4.94, 0.66, 0.84, 0x2fc46a],
  ],
  sweeps: [{ path: [['E', 0], ['E'], ['N', null]], col: 0xb3a695, profile: [[0, 5.12], [1.95, 5.16], [1.95, 5.42], [0, 5.44]] }, { path: [['E', 0], ['E'], ['N', null]], col: ROSE, profile: [[0, 20.3], [0.95, 20.42], [0.95, 20.62], [0, 20.66]] }],
  cloths: [['N', 4.4, 14.3, 20.2, 1.5, 0.7, 0xa59f92], ['E', 0.6, 13, 20.2, 1.5, 0.6, 0x4d4f52], ['E', 0.4, 6, 11.2, 1.5, 1.2, 0xc7bfae]],
  boards: [
    ['N', 0, 7.85, 3.08, 3.97, 0.37, 'sign', 0.3], ['E', 9.65, 15.95, 3.08, 3.97, 0.37, 'side', 0.3], ['N', 0.65, 4.3, 0, 3.02, 0.05, 'wares', 0.35], ['N', 5.05, 7.8, 0, 3.02, 0.05, 'wares', 0.35], ['N', 0.65, 4.3, 4.05, 5, 0.05, 'brown'], ['N', 5.05, 7.8, 4.05, 5, 0.05, 'brown'],
    ['N', 0.02, 0.6, 0.2, 3, 0.1, 'sea', 0.1], ['E', 15.3, 15.93, 0.2, 3, 0.1, 'sea', 0.1], ['N', 11.8, 14.4, 3.3, 4.9, 0.05, 'grille'], ['N', 8.6, 11.2, 2.9, 4.9, 0.05, 'dull'],
    ['E', 4.4, 9.4, 3.08, 3.97, 0.32, 'alto', 0.15], ['E', 4.5, 9.3, 0, 3, 0.05, 'fence'], ['E', 0.1, 3, 0, 2.9, 0.05, 'purple'], ['E', 0.1, 3, 3.6, 4.9, 0.05, 'dull'], ['E', 4.5, 9.3, 4.05, 5, 0.05, 'dull'], ['E', 9.8, 15.9, 4.05, 5, 0.05, 'dull'],
  ],
  pictures: {
    sign: [690, 80, chemist(true)], side: [560, 80, chemist(false)], wares: [250, 208, wares], sea: [44, 190, sea], brown: [120, 32, shutter('#7a5a48', '#5b4133')], dull: [90, 60, (g, w, h) => { ground(g, w, h, '#34373a'), (g.fillStyle = '#4b4f52'), g.fillRect(4, 4, w * 0.46, h - 8), g.fillRect(w * 0.54, 4, w * 0.42, h - 8); }],
    grille: [180, 110, (g, w, h) => { ground(g, w, h, '#26282a'), (g.fillStyle = '#bdb8a8'); for (let x = 4; x < w; x += 10) g.fillRect(x, 0, 3, h); g.fillRect(0, 0, w, 4), g.fillRect(0, h - 4, w, 4); }],
    alto: [480, 86, (g, w, h) => { ground(g, w, h, '#dad6cb'), says(g, 'Cucine ALTO', w * 0.32, h * 0.33, w * 0.5, 'slab', 38, '#34578a'), says(g, 'η τελειότητα στη κουζίνα', w * 0.46, h * 0.76, w * 0.78, 'comic', 25, '#8a3436'); }],
    fence: [300, 188, (g, w, h) => { ground(g, w, h, '#1f2022'), (g.fillStyle = '#4b3f35'); for (let x = 2; x < w; x += 9) g.fillRect(x, h * 0.28, 4, h * 0.72); g.fillRect(0, h * 0.26, w, 6), scrawls(g, w, h * 0.3, 5, ['#c9c7c0'], 2); }],
    purple: [230, 230, shutter('#85837f', '#62605d', 11, ['#5b2744', '#5b2744', '#7a3a5c'], 12)],
  },
  street: [['clear', 'E', 11.4, 2.4, 2, 'tree'], ['mulberry', 'E', 0.8, 2.4, 1.1], ['mulberry', 'E', 7, 2.4, 1.1], ['mulberry', 'E', 12.4, 2.4, 1], ...[1, 3.1, 4.7, 6.8, 9.4, 11.6, 13.7].map((u) => ['bollard', 'N', u, 2.7])],
  glows: [['N', 3, 1.4, 3.4, 2, 2.4, 1.9], ['E', 12.5, 1.4, 3.4, 2, 2.4, 1.9]],
};

/* The old house of the kitchens */
const OCHRE = 0x9d8b60, PILASTER = 0xb39d66, BASE = 0x877b6b, LACE = 0xb3a98f, BROWN = 0x54443a;
const GF = 5.3, FH = 4.1, TOP = GF + 3 * FH;
const shutters = (n) => (g, w, h) => {
  ground(g, w, h, '#8f7d55'), (g.fillStyle = '#a99c80'), g.fillRect(0, 0, w, h * 0.09); const d = w / n;
  for (let k = 0; k < n; k++) for (const s of [0, 1]) { const x = k * d + d * 0.1 + s * d * 0.41; (g.fillStyle = '#3f3a33'), g.fillRect(x, h * 0.12, d * 0.39, h * 0.88), (g.fillStyle = '#b9b3a2'), g.fillRect(x + 2, h * 0.14, d * 0.39 - 4, h * 0.86), (g.fillStyle = '#6f695c'); for (let y = h * 0.17; y < h * 0.96; y += 6) g.fillRect(x + 6, y, d * 0.39 - 12, 3); }
};
const unico = (two) => (g, w, h) => {
  ground(g, w, h, '#d6d0b4'), (g.strokeStyle = '#6f6a55'), (g.lineWidth = 2.5); for (let x = -h; x < w; x += h * 0.55) g.beginPath(), g.moveTo(x, h), g.lineTo(x + h * 0.7, 0), g.stroke();
  const a = two ? 0.06 : 0.12, z = two ? 0.94 : 0.94; (g.fillStyle = '#ddd8bf'), g.fillRect(w * a, h * 0.38, w * (z - a), h * 0.52);
  const x = w * (two ? 0.28 : 0.27), wide = w * (two ? 0.42 : 0.25); (g.lineWidth = 5), (g.lineJoin = 'round'), (g.strokeStyle = '#5a2f26'), says(g, 'UNICO', x, h * 0.64, wide, 'fat', h * 0.42, '#5a2f26');
  if (two) says(g, 'το έπιπλο', w * 0.73, h * 0.52, w * 0.4, 'fat', h * 0.2, '#6b4a3c'), says(g, 'κουζίνας', w * 0.73, h * 0.76, w * 0.4, 'fat', h * 0.2, '#6b4a3c'); else says(g, 'το έπιπλο κουζίνας', w * 0.67, h * 0.65, w * 0.48, 'fat', h * 0.27, '#6b4a3c');
};
const AXES = { N: [[2.6, 3.7], [8.1, 3.4], [13.5, 3.7]], W: [[2.7, 3.2], [9.9, 3.3]] }, axes = (f) => Object.entries(AXES).flatMap(([s, l]) => l.flatMap(([u, d], k) => range(3).flatMap((q) => f(s, u, d / 2, GF + FH * q, k, q))));
const PIERS = [['N', 0], ['N', 4.95], ['N', 10.35], ['N', 15.9], ['W', 0], ['W', 4.5], ['W', 7.1], ['W', 11.45]];
const old = {
  name: 'ipeirou-aristotelous old', at: AT, seed: 3833, levels: 4, gf: GF, fh: FH, back: 0, first: 9, paint: OCHRE, worn: 0.6,
  ring: [[6.4, 5.9, 1], [23, 9.2, 0], [20.6, 21.4, 0], [4, 18.1, 1]],
  frames: { N: { wall: 0 }, W: { wall: 3 } },
  storeys: { 0: [[16.92, 'blind']], 3: [[12.43, 'blind']] },
  plain: [['N', 0, null, -0.8, GF, 0, BASE, 0.6], ['W', 0, null, -0.8, GF, 0, BASE, 0.6]],
  panes: [['N', 7.1, 9.7, 0, 2.75, 0.05, BIG, SMALL, 1], ['N', 12.2, 14.7, 0, 2.75, 0.05, BIG, SMALL, 1], ['W', 1.3, 3.7, 0.35, 2.75, 0.05, BIG, SMALL, 1]],
  boxes: [
    ...PIERS.flatMap(([f, u]) => { const w = f === 'W' && u > 4 && u < 11 ? 0.8 : 1; return [[f, u, u + w, GF + 0.1, TOP - 1.9, 0, 0.16, PILASTER], [f, u - 0.02, u + w + 0.02, TOP - 1.9, TOP - 1.1, 0, 0.26, LACE]]; }),
    // blocks of stone below
    ...[['N', 0, 1.1], ['N', 4.4, 6.9], ['N', 9.9, 12], ['N', 15, 16.92], ['W', 0, 1.1], ['W', 4, 5.3], ['W', 6.95, 8.2], ['W', 11, 12.43]].flatMap(([f, a, z]) => range(5).map((k) => [f, a, z, -0.1 + 0.62 * k, 0.44 + 0.62 * k, 0, 0.09, 0x94877a])),
    ...[['N', 16.92], ['W', 12.43]].flatMap(([f, l]) => [[f, 0, l, GF - 0.35, GF + 0.1, 0, 0.3, 0x8f836f], [f, 0, l, TOP - 0.95, TOP - 0.45, 0, 0.2, LACE], [f, 0, l, -0.8, 0.1, 0, 0.14, 0x7a7064]]),
    ...axes((s, u, d, y) => [[s, u - d - 0.1, u + d + 0.1, y + 0.02, y + 0.2, 0, 0.95, 0x857860], [s, u - d + 0.4, u - d + 0.75, y - 0.45, y + 0.02, 0, 0.65, 0x857860], [s, u + d - 0.75, u + d - 0.4, y - 0.45, y + 0.02, 0, 0.65, 0x857860]]),
    ['W', 8.25, 8.75, -0.6, 4.1, 0.09, 0.25, 0xc3baa4], ['W', 10.45, 10.95, -0.6, 4.1, 0.09, 0.25, 0xc3baa4], ['W', 8.25, 10.95, 4.1, 4.6, 0.05, 0.35, 0xc3baa4], ['N', 1.1, 1.25, 0, 4.4, 0, 0.1, 0x6f6455],
    ['W', 1.2, 3.9, -0.4, 0.17, 0, 1.1, 0xb5aea0], ['W', 1.2, 3.9, 0.17, 0.33, 0, 0.7, 0xb5aea0],
    // the yellow telephone at the kerb
    ['N', 13.1, 13.25, -0.2, 0.95, 1.9, 2.05, 0xb8961c], ['N', 12.93, 13.42, 0.95, 1.85, 1.8, 2.12, 0xd0ab20],
  ],
  // the eaves, deep and dark, with a bow over the middle of each front
  sweeps: [{ path: [['N', 0], ['N'], ['W', null]], col: BROWN, profile: [[0, TOP - 0.45], [1.45, TOP - 0.05], [1.5, TOP + 0.25], [0, TOP + 0.35]] }],
  rounds: [['N', 8.1, 0.2, 1.7, TOP + 0.2, TOP + 0.6, BROWN, -90, 90], ['W', 6, 0.2, 1.7, TOP + 0.2, TOP + 0.6, BROWN, -90, 90]],
  rails: [...axes((s, u, d, y) => [[s, u - d, u + d, y + 0.2, 0.95, 0.9, 'ornate', 0x3a342e]]), ['W', 0.9, 12.4, -0.1, 0.95, 3, 'bars', 0x2f2d2b]],
  street: [['clear', 'W', 4.8, 2.6, 2, 'tree'], ['mulberry', 'W', 9.4, 2.3, 0.7], ['mulberry', 'N', -0.6, 2.2, 1.1], ['mulberry', 'N', 5.4, 2.2, 1.1], ['mulberry', 'N', 11.3, 2.2, 1.2], ['mulberry', 'N', 17, 2.2, 1.2], ['bollard', 'N', 8.2, 2.6], ['bollard', 'N', 14.6, 2.6]],
  boards: [
    ...axes((s, u, d, y, k) => (s === 'N' && k !== 1 ? [[s, u - 1.45, u + 1.45, y + 0.22, y + 3.2, 0.05, 'two']] : [[s, u - (s === 'N' ? 1.1 : 0.75), u + (s === 'N' ? 1.1 : 0.75), y + 0.22, y + 3.2, 0.05, s === 'N' ? 'wide' : 'one']])),
    ...range(3).flatMap((q) => [['W', 5.5, 6.8, GF + FH * q + 0.75, GF + FH * q + 3.2, 0.05, 'one'], ['W', 5.45, 6.85, GF + FH * q + 0.2, GF + FH * q + 0.7, 0.06, 'lace']]),
    ['N', 6.35, 16.88, 2.85, 4.25, 0.75, 'unico', 0.2, 0.35], ['W', 0.04, 4.85, 2.85, 4.25, 0.75, 'unico2', 0.2, 0.35],
    ['N', 1.3, 4.3, 0, 2.9, 0.05, 'orange'], ['N', 1.3, 4.3, 2.95, 4.4, 0.05, 'dark'], ['N', 13, 13.35, 1.05, 1.75, 2.14, 'dark'], ['W', 5.35, 6.9, 2.9, 4, 0.12, 'psilika', 0.15], ['W', 5.5, 6.75, 0, 2.8, 0.05, 'shopdoor', 0.15], ['W', 4.15, 5.25, 0.1, 2, 0.35, 'papers', 0.1], ['W', 6.95, 8.15, 0.1, 2, 0.35, 'papers', 0.1], ['W', 8.75, 10.45, 0, 4.1, 0.05, 'gate'],
  ],
  pictures: {
    one: [84, 170, shutters(1)], two: [160, 170, shutters(2)], wide: [130, 170, shutters(2)], unico: [700, 93, unico(false)], unico2: [420, 122, unico(true)],
    lace: [100, 36, (g, w, h) => { ground(g, w, h, '#b3a98f'), (g.strokeStyle = '#75694f'), (g.lineWidth = 2.5); for (let k = 0; k < 4; k++) g.beginPath(), g.arc(w * (0.14 + 0.24 * k), h / 2, h * 0.3, 0, 7), g.stroke(); }],
    orange: [240, 230, shutter('#a9a29a', '#827b74', 37, ['#c4552f', '#c4552f', '#3a2a24'], 13)], dark: [60, 30, (g, w, h) => ground(g, w, h, '#1e1d1c')],
    psilika: [160, 113, (g, w, h) => { ground(g, w, h, '#6b6a7e'), says(g, 'ΨΙΛΙΚΑ', w / 2, h * 0.26, w * 0.86, 'comic', 40, '#dcd8cf'), (g.fillStyle = '#a9a7b0'); for (const y of [0.52, 0.66, 0.8]) g.fillRect(w * 0.14, h * y, w * 0.72, 4); }],
    shopdoor: [110, 240, (g, w, h) => { ground(g, w, h, '#a9aaa6'), (g.fillStyle = '#3b4247'), g.fillRect(12, 14, w - 24, h * 0.8), (g.fillStyle = '#8b9296'), g.fillRect(w * 0.48, 14, 5, h * 0.8), (g.fillStyle = '#c9b28a'), g.fillRect(20, h * 0.4, w * 0.24, h * 0.22); }],
    papers: [120, 200, (g, w, h) => { ground(g, w, h, '#4a4c4d'); const r = dice(15); for (let y = 0; y < 6; y++) for (let x = 0; x < 3; x++) (g.fillStyle = ['#e6e3da', '#d9c25a', '#c9574a', '#dfe4e8', '#7f9cb5', '#e9e6df'][Math.floor(6 * r())]), g.fillRect(4 + x * 39, 4 + y * 33, 34, 27), (g.fillStyle = 'rgba(40,40,46,.5)'), g.fillRect(8 + x * 39, 8 + y * 33, 26, 5), g.fillRect(8 + x * 39, 18 + y * 33, 16, 9); }],
    gate: [130, 310, (g, w, h) => { ground(g, w, h, '#3b2f2b'), (g.fillStyle = '#57443b'); for (const x of [0.08, 0.54]) for (const [y, t] of [[0.3, 0.28], [0.62, 0.32]]) g.fillRect(w * x, h * y, w * 0.38, h * t); (g.fillStyle = '#20242a'), g.fillRect(w * 0.08, h * 0.05, w * 0.84, h * 0.2), (g.fillStyle = '#6b5a4c'); for (let k = 1; k < 8; k++) g.fillRect(w * (0.08 + 0.105 * k), h * 0.05, 3, h * 0.2); }],
  },
  hedges: [['W', 6.8, 9, 2.6, 0.9], ['W', 10.9, 11.9, 2.6, 1.1]],
  glows: [['N', 8.4, 1.4, 2.8, 2.2, 1.9, 1.4], ['W', 2.5, 1.4, 2.8, 2.2, 1.9, 1.4]],
};

/* The brown flats with Real World on the corner */
const CEMENT = 0x857a6d, DUSK = 0x43474b, ASH = 0x8d9092;
const world = (g, x, y, r) => { (g.fillStyle = '#2b5f9e'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.fillStyle = '#e8eef2'), g.beginPath(), g.ellipse(x - r * 0.25, y - r * 0.2, r * 0.42, r * 0.28, 0.5, 0, 7), g.fill(), g.beginPath(), g.ellipse(x + r * 0.35, y + r * 0.3, r * 0.25, r * 0.35, 0, 0, 7), g.fill(), (g.strokeStyle = '#d8743a'), (g.lineWidth = r * 0.42), (g.lineCap = 'round'), g.beginPath(), g.arc(x, y + r * 0.1, r * 1.28, 0.12 * Math.PI, 0.88 * Math.PI), g.stroke(); };
const banner = (service) => (g, w, h) => {
  if (service) { ground(g, w, h, '#e6e9ea'), (g.fillStyle = '#2f569c'), g.beginPath(), g.moveTo(0, h * 0.4), g.lineTo(w, h * 0.1), g.lineTo(w, h * 0.42), g.lineTo(0, h * 0.46), g.fill(), (g.fillStyle = '#4fa3c9'), g.fillRect(0, h * 0.44, w, h * 0.12); world(g, w * 0.24, h * 0.09, h * 0.045), says(g, 'Real World', w * 0.24, h * 0.18, w * 0.42, 'slab', w * 0.075, '#23262b'); ['SERVICE', 'ΑΞΕΣΟΥΑΡ', 'ΗΛΕΚΤΡ/ΓΙΚΟ', 'ΥΛΙΚΟ'].forEach((t, k) => says(g, t, w * 0.68, h * (0.2 + 0.068 * k), w * 0.58, 'plain', w * 0.105, '#f1f4f6')); (g.fillStyle = '#2a2d31'); for (const [x, y, a] of [[0.25, 0.68, -0.3], [0.68, 0.72, 0.5], [0.34, 0.88, 0.4]]) g.save(), g.translate(w * x, h * y), g.rotate(a), g.fillRect(-w * 0.15, -h * 0.05, w * 0.3, h * 0.1), g.restore(); return; }
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#bfe0ea'), f.addColorStop(0.5, '#3f9cc0'), f.addColorStop(1, '#1f5f92'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#e4e8ea'); for (const [x, y] of [[0, 0], [w, 0], [0, h], [w, h]]) g.beginPath(), g.arc(x, y, w * 0.3, 0, 7), g.fill(); (g.fillStyle = '#2a2d31'); for (const [x, y] of [[0.05, 0.04], [0.85, 0.05], [0.05, 0.9], [0.85, 0.88]]) g.fillRect(w * x, h * y, w * 0.1, h * 0.06); world(g, w / 2, h * 0.3, h * 0.09), says(g, 'Real World', w / 2, h * 0.52, w * 0.6, 'slab', w * 0.1, '#f3f6f7');
};
const wide = (g, w, h) => { ground(g, w, h, '#a39a8c'); for (let k = 0; k < 3; k++) { (g.fillStyle = k === 1 ? '#5b656c' : '#7c6552'), g.fillRect(6 + (k * (w - 6)) / 3, 6, (w - 6) / 3 - 6, h - 12); if (k !== 1) (g.fillStyle = '#5f4c3d'), range(9).forEach((q) => g.fillRect(6 + (k * (w - 6)) / 3, 10 + (q * (h - 16)) / 9, (w - 6) / 3 - 6, 2)); } };
const BAYS = [['W', 2.6, 5.5], ['W', 10, 13.2], ['W', 17.8, 21.2], ['S', 4.4, 9], ['S', 18.2, 23.6]], G2 = 4.5, F2 = 3.2, ROOF = G2 + 4 * F2;
const real = {
  name: 'ipeirou-aristotelous real', at: AT, seed: 28223, levels: 5, gf: G2, fh: F2, back: 0, first: 1, paint: CEMENT, slab: [0.3, 0x786d61], flats: { rail: 'wall', iron: 0x84796c, cloth: false }, worn: 0.75,
  ring: [[41.2, -24.8, 0], [37.1, -0.4, 1], [9.4, -5.2, 1], [13.2, -29.7, 2]],
  frames: { S: { wall: 1 }, W: { wall: 2 }, P: { wall: 2, from: [9.4, 1.4], to: [9.4, 0.2] } },
  storeys: { 1: [[3.8, 'flats'], [10, 'blind'], [13.7, 'flats'], [17.9, 'flats'], [24, 'blind'], [28.11, 'flats']], 2: [[5.6, 'blind'], [9.6, 'flats'], [13.6, 'blind'], [17.2, 'flats'], [24.79, 'blind']] },
  plain: [['S', 0, 10.2, -0.8, G2, 0, DUSK], ['S', 10.2, 16.4, -0.8, G2, 0, 0xd9cfb4], ['S', 16.4, null, -0.8, G2, 0, 0xc9c2b2, 0.5], ['W', 0, 17.2, -0.8, G2, 0, ASH, 0.3], ['W', 17.2, null, -0.8, G2, 0, DUSK]],
  panes: [...range(4).flatMap((k) => { const y = G2 + F2 * k; return [['W', 0.05, 2.5, y, y + F2, 0.03, WINDOW, 0, 1, k + 1], ['W', 21.6, 24.5, y, y + F2, 0.03, WINDOW, 0, 1, k + 1]]; }), ['S', 11.4, 13.3, 0, 2.8, 0.04, DOOR], ['W', 2.4, 4, 0, 2.8, 0.04, DOOR]],
  boxes: [
    ...BAYS.flatMap(([f, a, z]) => [[f, a, z, G2 + 0.25, ROOF - F2 + 1, 0, 0.75, CEMENT], ...range(3).map((k) => [f, a - 0.04, z + 0.04, G2 + 0.95 + F2 * k, G2 + 1.05 + F2 * k, 0, 0.82, 0x9a9082])]),
    ...[['S', 28.11], ['W', 24.79]].flatMap(([f, l]) => [[f, 0, l, ROOF - 0.05, ROOF + 0.3, 0, 0.5, 0x8f8578], [f, 0, l, ROOF + 0.3, ROOF + 0.95, -0.2, 0.05, CEMENT], [f, 0, l, 3.75, 4.35, 0, 0.14, f === 'S' ? 0x7f7b73 : 0x84898c]]),
    ...[[4.6, 5.5], [8.3, 9.3], [12.4, 13.5], [16.7, 17.3]].map(([a, z]) => ['W', a, z, -0.6, 3.75, 0, 0.1, 0x7d8184]), ...[[3.9, 4.8], [8.9, 10.2]].map(([a, z]) => ['S', a, z, -0.6, 3.75, 0, 0.1, 0x5b6064]), ['S', 11, 13.7, 2.85, 3.05, 0, 0.5, 0xcfc4a6],
    ['W', 5.4, 8.4, 3.2, 4.3, 0.1, 0.3, 0xa3121f], ['W', 13.5, 16.7, 3.05, 4.35, 0.1, 0.3, 0x1a7f9c], ['W', 0.1, 4.6, 3.45, 3.95, 0.1, 0.22, 0xc9c4ba], ['W', 9.32, 9.4, 2.6, 3.8, 0.2, 1.4, 0xe4e2dc],
  ],
  boards: [
    ...BAYS.flatMap(([f, a, z]) => range(3).map((k) => [f, a + 0.2, z - 0.2, G2 + 1.08 + F2 * k, G2 + 2.55 + F2 * k, 0.78, 'wide'])),
    ['W', 22, 23.95, 0.15, 3.7, 0.05, 'service', 0.3], ['W', 18, 19, 1.9, 3.7, 0.06, 'black', 0.3], ['W', 18, 19, 0, 1.9, 0.05, 'mint', 0.15], ['W', 19.1, 21, 0.1, 2.3, 0.05, 'brands', 0.3], ['W', 19.1, 21, 2.7, 3.7, 0.05, 'top', 0.3],
    ['S', 0.9, 3.7, 0.15, 3.7, 0.05, 'panel', 0.3], ['S', 4.9, 6.7, 0, 3.7, 0.05, 'black2', 0.25], ['S', 6.8, 8.7, 0.1, 3.7, 0.05, 'phones', 0.35],
    ...[[5.6, 8.2], [9.4, 12.3], [13.6, 16.6]].map(([a, z]) => ['W', a, z, 0, 3.7, 0.05, a > 13 ? 'members' : 'net']), ['W', 0.7, 2.2, 0, 3.4, 0.05, 'net'], ['S', 16.6, 17.8, 0, 3.6, 0.05, 'net'], ['S', 18.2, 22.2, 0, 3.6, 0.05, 'net'], ['S', 24.1, 26.4, 0, 3.4, 0.05, 'yellow'], ['P', 0.02, 1.18, 2.64, 3.76, 0.03, 'parking', 0.15], ['W', 5.4, 8.4, 3.22, 4.28, 0.32, 'kteo', 0.2], ['W', 13.5, 16.7, 3.07, 4.33, 0.32, 'kem', 0.25], ['W', 0.1, 4.6, 3.47, 3.93, 0.24, 'cars', 0.1], ['W', 2.9, 4.5, 2.85, 3.3, 0.12, 'wash', 0.1], ['S', 22.5, 23.8, 0.2, 3, 0.05, 'tag'], ['S', 26.6, 28, 0.2, 3, 0.05, 'tag'],
  ],
  pictures: {
    wide: [180, 86, wide], service: [200, 360, banner(true)], panel: [230, 290, banner(false)], net: [230, 280, lattice('#4a4d4e', [[0.08, 0.5, 0.4, 0.4, '#37393a'], [0.55, 0.12, 0.35, 0.3, '#6b6e6d']])], yellow: [180, 260, shutter('#b9b03a', '#8d8628', 43, ['#5f6a2c', '#5f6a2c', '#8a8a34'], 9)],
    black: [100, 180, (g, w, h) => { ground(g, w, h, '#1b1c1f'), world(g, w / 2, h * 0.32, 24), says(g, 'Real World', w / 2, h * 0.68, w * 0.86, 'slab', 20, '#eceae4'), (g.fillStyle = '#8f9294'), g.fillRect(14, h * 0.8, w - 28, 3), g.fillRect(20, h * 0.87, w - 40, 3); }], mint: [80, 150, (g, w, h) => { ground(g, w, h, '#7fa79b'), (g.fillStyle = '#1f2527'), g.beginPath(), g.arc(w / 2, h * 0.22, 9, 0, 7), g.fill(), g.fillRect(w * 0.34, h * 0.28, w * 0.32, 12); }],
    brands: [190, 220, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#4fa3cf'), f.addColorStop(1, '#c9e2ec'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#eef2f3'), g.fillRect(8, h * 0.2, w - 16, h * 0.44), (g.fillStyle = '#25408c'), g.beginPath(), g.ellipse(w / 2, h * 0.32, 40, 13, -0.15, 0, 7), g.fill(), says(g, 'SAMSUNG', w / 2, h * 0.32, 60, 'plain', 13, '#fff'), says(g, 'LG', w * 0.5, h * 0.52, 40, 'plain', 24, '#a3283f'), says(g, 'HUAWEI', w * 0.2, h * 0.53, 50, 'plain', 13, '#2a2c30'), says(g, 'NOKIA', w * 0.82, h * 0.53, 50, 'plain', 14, '#25408c'); }],
    top: [190, 100, (g, w, h) => { ground(g, w, h, '#8fc6da'), world(g, w / 2, h * 0.36, 20), says(g, 'Real World', w / 2, h * 0.8, w * 0.6, 'slab', 20, '#2b3b55'); }],
    black2: [170, 350, (g, w, h) => { ground(g, w, h, '#17191b'), world(g, w / 2, h * 0.14, 26), says(g, 'Real World', w / 2, h * 0.27, w * 0.7, 'slab', 23, '#eceae4'); for (const [x, y, c] of [[0.2, 0.48, '#dfe2e2'], [0.7, 0.44, '#d9c45a'], [0.25, 0.62, '#7fae4c'], [0.55, 0.62, '#e2c23a'], [0.72, 0.62, '#dfe2e2']]) (g.fillStyle = c), g.fillRect(w * x, h * y, w * 0.14, h * 0.045); }],
    phones: [190, 350, (g, w, h) => { ground(g, w, h, '#e8eaea'); const r = dice(21); for (let y = 0; y < 6; y++) { for (let x = 0; x < 5; x++) (g.fillStyle = ['#2a2d33', '#a8343a', '#5f86ad', '#2a2d33'][Math.floor(4 * r())]), g.fillRect(10 + 36 * x, h * (0.03 + 0.165 * y), 20, 36); if (y % 2) (g.fillStyle = '#d8642f'), g.fillRect(0, h * (0.155 + 0.165 * y), w, 9); } }],
    parking: [230, 114, (g, w, h) => { ground(g, w, h, '#e4e2dc'), says(g, 'PARKING', w / 2, h * 0.2, w * 0.9, 'fat', 34, '#b3322e'), says(g, 'SERVICE ΑΥΤ/ΤΩΝ', w / 2, h * 0.5, w * 0.92, 'plain', 23, '#2f4f8d'), says(g, 'ΗΛΕΚΤΡΟΛ. - ΠΛΥΝΤΗΡΙΟ', w / 2, h * 0.78, w * 0.92, 'plain', 18, '#b3322e'); }], cars: [420, 43, (g, w, h) => { ground(g, w, h, '#c9c4ba'), (g.fillStyle = '#8f3a34'), g.fillRect(0, 0, w * 0.38, h), says(g, 'ΑΘΗΝΑ', w * 0.19, h * 0.54, w * 0.34, 'slab', 36, '#d8d0c4'), says(g, 'ΣΤΑΘΜΟΣ', w * 0.62, h * 0.28, w * 0.4, 'slab', 19, '#9a4a42'), says(g, 'ΑΥΤΟΚΙΝΗΤΩΝ', w * 0.69, h * 0.75, w * 0.58, 'slab', 19, '#9a4a42'); }],
    wash: plate(160, 45, '#d5d2cb', [['SERVICE ΑΥΤΟΚΙΝΗΤΩΝ', 0.3, 'plain', 15, '#55534f'], ['ΠΛΥΝΤΗΡΙΟ', 0.72, 'plain', 18, '#a5403a']]),
    kteo: [330, 117, (g, w, h) => { ground(g, w, h, '#b01626'), (g.strokeStyle = '#efe6e2'), (g.lineWidth = 3), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.2, h * 0.4, 0, 0, 7), g.stroke(), g.strokeRect(w * 0.13, h * 0.29, w * 0.74, h * 0.42), (g.fillStyle = '#b01626'), g.fillRect(w * 0.14, h * 0.32, w * 0.72, h * 0.36), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.19, h * 0.375, 0, 0, 7), g.fill(), says(g, 'Ι.ΚΤΕΟ', w / 2, h * 0.27, w * 0.3, 'plain', 21, '#f3ece8'), says(g, 'ΚΟΜΒΟΣ — ΜΑΡΟΥΣΙ', w / 2, h * 0.52, w * 0.7, 'plain', 25, '#f3ece8'); }],
    kem: [330, 130, (g, w, h) => { ground(g, w, h, '#1d8fb0'), (g.fillStyle = '#d9ecf2'), g.beginPath(), g.arc(w * 0.17, h * 0.3, 21, 0, 7), g.fill(), g.fillRect(w * 0.13, h * 0.44, w * 0.08, h * 0.26), says(g, 'ΚΕΜ', w * 0.62, h * 0.38, w * 0.6, 'fat', 70, '#152f5c'), says(g, 'ΚΕΝΤΡΟ ΕΞΥΠΗΡΕΤΗΣΗΣ ΜΕΛΩΝ', w / 2, h * 0.84, w * 0.92, 'plain', 19, '#e6f3f7'); }],
    members: [230, 280, lattice('#1c4f63', [[0.04, 0.5, 0.42, 0.46, '#2287a8'], [0.54, 0.5, 0.42, 0.46, '#2287a8'], [0.04, 0.12, 0.92, 0.3, '#23383f'], [0.12, 0.6, 0.26, 0.06, '#d3e6ec'], [0.62, 0.72, 0.26, 0.06, '#d3e6ec']])],
    tag: [90, 200, (g, w, h) => { ground(g, w, h, '#c9c2b2'), scrawls(g, w, h, 67, ['#7fa7a4', '#3d3f42', '#7fa7a4'], 3); }],
  },
  rails: [['W', 9.8, 13, -0.1, 0.95, 3, 'bars', 0x2f2d2b], ['W', 14.2, 20.6, -0.1, 0.95, 3, 'bars', 0x2f2d2b]],
  street: [['clear', 'W', 6.1, 2.7, 2, 'tree'], ['clear', 'W', 14.6, 3, 2, 'tree'], ...[5.5, 11.2, 18.5, 24.3].map((u) => ['mulberry', 'S', u, 2.3, 1.05]), ['bollard', 'S', 8.4, 2.6], ['bollard', 'S', 14.6, 2.6]],
  glows: [['W', 20.5, 1.4, 3, 2, 2.2, 2.4], ['S', 6.6, 1.4, 3, 2, 2.2, 2.4], ['S', 12.4, 1.3, 2.4, 2.2, 1.8, 1.2]],
};

/* The white flats over the plumbers' shop */
const WHITE = 0xcdd0d5, SNOW = 0xe9e9e8, STONE = 0xd9d0bf;
const boiler = (g, w, h) => {
  ground(g, w, h, '#e4e2da'), (g.strokeStyle = '#4a4f63'), (g.lineWidth = 2.5), g.beginPath(), g.moveTo(h * 0.2, h * 0.82), g.lineTo(h * 0.95, h * 0.1), g.lineTo(h * 0.95, h * 0.82), g.closePath(), g.stroke();
  (g.lineWidth = 6), g.beginPath(), g.arc(h * 0.7, h * 0.58, h * 0.15, 0.3, 5.6), g.stroke(), (g.fillStyle = '#c23a34'), g.beginPath(), g.arc(h * 1.25, h * 0.55, h * 0.1, 0, 7), g.fill();
  says(g, 'ΘΕΡΜΕΚΑ - ΨΑΡΡΟΣ', w * 0.45, h * 0.52, w * 0.52, 'plain', h * 0.52, '#3b4469', 500), says(g, 'Ε.Π.Ε.', w * 0.76, h * 0.6, w * 0.09, 'plain', h * 0.24, '#3b4469', 500), says(g, 'ΘΕΡΜΑΝΣΗ', w * 0.89, h * 0.3, w * 0.16, 'plain', h * 0.22, '#b5564a');
};
const stock = [[0.06, 0.08, 0.34, 0.09, '#c9563a'], [0.08, 0.24, 0.2, 0.2, '#7fb58c'], [0.05, 0.56, 0.26, 0.36, '#e2e2dc'], [0.36, 0.52, 0.16, 0.4, '#b78a5c'], [0.6, 0.3, 0.12, 0.62, '#dfe2e2'], [0.76, 0.6, 0.2, 0.32, '#c29766']];
const white = {
  name: 'ipeirou-aristotelous white', at: AT, seed: 17676, levels: 6, gf: 5.4, fh: 3.05, back: 0, first: 1, paint: WHITE, slab: [0.3, SNOW], flats: { rail: 'bars', iron: 0xa3a8ad, cloth: false }, worn: 0.12,
  ring: [[-23.5, -25, 2], [-15.8, -23.6, 2], [-15.5, -25.1, 2], [-12.4, -24.5, 2], [-12, -26.2, 0], [-2.5, -24.5, 1], [-5.6, -7.3, 1], [-26.1, -11.1, 0]],
  frames: { E: { wall: 5 }, S: { wall: 6 } },
  storeys: { 5: [[4.6, 'flats', { deep: 1.2 }], [9, 'blind'], [17.48, 'flats', { deep: 1.5 }]], 6: [[11.3, 'flats', { deep: 1.7 }], [15, 'blind', { tint: 0xc4b3a8 }], [18.2, 'flats', { deep: 1.4 }], [20.85, 'blind', { tint: 0xcdbab0 }]] },
  plain: [['E', 0, null, -0.8, 5.4, 0, STONE], ['S', 0, null, -0.8, 5.4, 0, STONE]],
  panes: [...range(5).flatMap((k) => { const y = 5.4 + 3.05 * k; return [['E', 6.3, 9, y, y + 3.05, 0.03, WINDOW, 0, 1, k + 1], ['S', 11.4, 13.6, y, y + 3.05, 0.03, WINDOW, 0, 1, k + 1]]; }), ['S', 9.2, 11.2, 0, 2.7, 0.05, DOOR], ['S', 1, 4.3, 0.1, 2.9, 0.05, BIG, SMALL]],
  boxes: [
    ...range(5).flatMap((k) => [['E', 4.6, 9, 5.35 + 3.05 * k, 5.65 + 3.05 * k, 0, 0.1, SNOW], ['S', 11.3, 15, 5.35 + 3.05 * k, 5.65 + 3.05 * k, 0, 0.1, SNOW]]),
    ['E', 0, 8.95, 2.95, 3.95, 0, 0.22, 0xe4e2da], ['S', 11.5, 20.85, 2.95, 3.95, 0, 0.22, 0xe4e2da], ...[[0, 0.3], [4.45, 4.98], [8.95, 9.2]].map(([a, z]) => ['E', a, z, -0.6, 5.3, 0, 0.13, 0xe2ddd0]), ...[[4.45, 4.75], [8.05, 8.35], [11.45, 12], [15.35, 15.85], [20.2, 20.85]].map(([a, z]) => ['S', a, z, -0.6, 5.3, 0, 0.13, 0xe2ddd0]), ['E', 16.85, 17.48, -0.6, 5.3, 0, 0.13, 0xe2ddd0], ['E', 12.6, 13.5, -0.6, 5.3, 0, 0.1, 0x59626e],
    ['S', 0.3, 4.45, 3, 5.35, 0, 0.18, 0x2c2e31], ['S', 0.3, 0.95, -0.6, 3, 0, 0.18, 0x47494c], ['S', 8.35, 11.45, 3.1, 3.6, 0, 1, 0xdcd6c8], ['S', 15.2, 16, 3.98, 4.6, 0.1, 0.55, 0xdcdcd6], ['E', 0.3, 4.45, -0.5, 0.2, 0, 0.12, 0x8a93a3], ['E', 5, 8.95, -0.5, 0.2, 0, 0.12, 0x8a93a3],
  ],
  sweeps: [{ path: [['S', 0], ['S'], ['E', null]], col: SNOW, profile: [[0, 20.55], [1.5, 20.75], [1.5, 20.98], [0, 21.05]] }],
  boards: [
    ['E', 0, 8.95, 2.98, 3.92, 0.24, 'boiler', 0.2], ['S', 11.5, 20.85, 2.98, 3.92, 0.24, 'boiler', 0.2], ['E', 0.35, 4.4, 0.2, 2.9, 0.05, 'stock', 0.2], ['E', 5.05, 8.9, 0.2, 2.9, 0.05, 'stock', 0.2], ['S', 12.05, 15.3, 0.2, 2.9, 0.05, 'stock', 0.2], ['S', 15.9, 20.15, 0.2, 2.9, 0.05, 'stock', 0.2],
    ...[['E', 0.35, 4.4], ['E', 5.05, 8.9], ['S', 12.05, 15.15], ['S', 16.05, 20.15], ['E', 9.3, 12.5], ['E', 13.6, 16.8], ['S', 4.8, 8]].map(([f, a, z]) => [f, a, z, 4.05, 5.2, 0.05, 'glass']),
    ['S', 0.35, 4.4, 3.05, 5.3, 0.2, 'beauty', 0.35], ['S', 4.8, 8, 3, 3.85, 0.1, 'shop', 0.2], ['S', 4.8, 8, 0.1, 2.95, 0.05, 'net'], ['E', 9.25, 12.55, 2.98, 3.9, 0.12, 'uniform', 0.2], ['E', 9.3, 12.5, 0.1, 2.9, 0.05, 'notes', 0.2], ['E', 13.6, 16.8, 2.98, 3.9, 0.12, 'kafe', 0.15], ['E', 0.5, 3.6, 5.72, 6.55, 1.3, 'rent'], ['E', 13.6, 16.8, 0.1, 2.9, 0.05, 'net'], ['S', 20.25, 20.8, 0.2, 2.7, 0.15, 'tag'],
  ],
  pictures: {
    boiler: [700, 73, boiler], stock: [260, 178, lattice('#474c4c', stock)], net: [240, 210, lattice('#57564f', [[0.1, 0.5, 0.35, 0.4, '#7fa3b5'], [0.55, 0.62, 0.3, 0.3, '#3d3f40']])], glass: [120, 42, (g, w, h) => { ground(g, w, h, '#3b4146'), (g.fillStyle = '#69737a'); for (let k = 0; k < 3; k++) g.fillRect(3 + (k * w) / 3, 4, w / 3 - 7, h - 8); }],
    beauty: [400, 222, (g, w, h) => { ground(g, w, h, '#222427'), says(g, 'A.M beauty', w / 2 + 2, h * 0.6 + 2, w * 0.88, 'round', 62, '#8a1f4c'), says(g, 'A.M beauty', w / 2, h * 0.6, w * 0.88, 'round', 62, '#e0458a'), says(g, 'ΚΑΛΛΥΝΤΙΚΑ - ΑΡΩΜΑΤΑ - ΑΞΕΣΟΥΑΡ', w / 2, h * 0.86, w * 0.9, 'plain', 19, '#efeeea'); }],
    shop: [320, 85, (g, w, h) => { ground(g, w, h, '#dfe9ec'), (g.fillStyle = '#6fa9cf'), g.fillRect(0, h * 0.5, w, h * 0.5); for (let k = 0; k < 11; k++) (g.fillStyle = ['#eef1f0', '#dbc56a', '#3f6fa0'][k % 3]), g.fillRect(8 + k * 28, h * 0.62 + (k % 2) * 7, 20, h * 0.3); says(g, 'SHOP', w * 0.58, h * 0.3, w * 0.34, 'plain', 34, '#4c6f86'); }],
    // it hangs on the corner balcony; what it says is a telephone number and small print
    rent: [250, 67, (g, w, h) => { ground(g, w, h, '#ddd9d8'), (g.fillStyle = '#b8434f'); const r = dice(29); for (const [y, t] of [[0.1, 0.12], [0.32, 0.07], [0.47, 0.07], [0.62, 0.07], [0.78, 0.12]]) for (let x = 10 + 20 * r(); x < w - 24; x += 7) if (r() > 0.18) g.fillRect(x, h * y, 5, h * t); }],
    // what the blue one says is hidden behind the tree
    uniform: [330, 92, (g, w, h) => { ground(g, w, h, '#2c5a9c'), (g.fillStyle = '#d9e2ec'); for (const [x, y, a] of [[0.14, 0.2, 0.5], [0.08, 0.45, 0.8], [0.12, 0.7, 0.66]]) g.fillRect(w * x, h * y, w * a, 9); }], kafe: [320, 92, (g, w, h) => { ground(g, w, h, '#c9c7c2'), (g.fillStyle = '#7d2f3c'), g.fillRect(0, 0, w * 0.17, h), says(g, 'ΚΑΦΕΝΕΙΟ', w * 0.58, h * 0.52, w * 0.74, 'fat', 48, '#1d1c1f'); }],
    notes: [240, 200, (g, w, h) => { ground(g, w, h, '#33383b'), (g.fillStyle = '#dcbc3c'), g.fillRect(w * 0.06, h * 0.1, w * 0.36, h * 0.1), g.fillRect(w * 0.12, h * 0.26, w * 0.26, h * 0.08), g.fillRect(w * 0.06, h * 0.4, w * 0.36, h * 0.1), (g.fillStyle = '#d6dadb'), g.beginPath(), g.arc(w * 0.24, h * 0.76, 26, 0, 7), g.fill(), (g.fillStyle = '#16181a'), g.fillRect(w * 0.55, 0, w * 0.4, h); }],
    tag: [60, 230, (g, w, h) => { ground(g, w, h, '#d6cfc0'), scrawls(g, w, h, 91, ['#b34a44', '#2f3136', '#4f9aa0'], 3); }],
  },
  rails: [['E', 6.2, 17.2, -0.1, 0.95, 3, 'bars', 0x2f2d2b]],
  street: [['mulberry', 'E', 5.8, 2.3, 1], ['mulberry', 'E', 10.4, 2.3, 1.05], ['mulberry', 'E', 15.4, 2.3, 1.1], ['mulberry', 'S', -1.4, 2.3, 1.1], ['mulberry', 'S', 4.2, 2.3, 1.2], ['mulberry', 'S', 8.7, 2.3, 0.8], ['mulberry', 'S', 17.8, 2.3, 1], ['bollard', 'S', 14, 2.7], ['bollard', 'S', 19.8, 2.7]],
  glows: [['E', 2.4, 1.4, 3, 2.2, 2.1, 1.7], ['S', 14, 1.4, 3, 2.2, 2.1, 1.7], ['S', 2.6, 1.4, 2.8, 2.2, 2, 2]],
};

/* The flats beside the old house, over the call shop */
const call = {
  name: 'ipeirou-aristotelous call', at: AT, seed: 3830, levels: 6, gf: 4.2, fh: 3.05, back: 1, first: 1, paint: 0xc3bfb6, slab: [0.25, 0xdedbd3], flats: { rail: 'bars', iron: 0xb9b7b0, cloth: false }, worn: 0.25,
  ring: [[18, 20.9, 2], [16.1, 30.3, 0], [2.2, 27.6, 1], [4, 18.1, 0]],
  frames: { W: { wall: 2 } },
  storeys: { 2: [[0.8, 'blind'], [9.68, 'flats', { deep: 1.4 }]] },
  plain: [['W', 0, null, -0.8, 4.2, 0, 0xb5b0a6]],
  panes: [['W', 3.4, 5.2, 0, 2.6, 0.05, DOOR], ['W', 3.4, 5.2, 2.7, 3.7, 0.05, WINDOW], ['W', 0.5, 2.8, 2.65, 3.7, 0.05, WINDOW]],
  boxes: [['W', 0.3, 3, 2, 2.6, 0, 0.12, 0xd9d6cc], ['W', 2.95, 3.3, -0.6, 4.15, 0, 0.1, 0xd0ccc2], ['W', 5.3, 5.9, -0.6, 4.15, 0, 0.1, 0xa8a49b], ['W', 6, 9.5, 1.95, 2.65, 0, 0.3, 0xdfe3df], ['W', 6.1, 9.4, 2.7, 3, 0, 0.2, 0x1f8a55]],
  cloths: [['W', 1.4, 7.4, 10.1, 1.5, 0.8, 0x4f7078], ['W', 1.2, 8.4, 19.2, 1.5, 0.4, 0xb09468]],
  rails: [['W', 0.4, 4, -0.1, 0.95, 3, 'bars', 0x2f2d2b], ['W', 6, 9.4, -0.1, 0.95, 3, 'bars', 0x2f2d2b]],
  boards: [['W', 0.4, 2.85, 0, 1.97, 0.05, 'gate2'], ['W', 6, 9.5, 1.97, 2.63, 0.32, 'call', 0.3], ['W', 6.1, 9.4, 2.71, 2.99, 0.22, 'centre', 0.3], ['W', 6.1, 9.4, 0, 1.93, 0.05, 'booths', 0.25], ['W', 6.1, 9.2, 3.05, 3.75, 0.05, 'slats'], ['W', 2, 5.4, 4.6, 5.4, 1.5, 'abakion']],
  pictures: {
    gate2: [170, 136, (g, w, h) => { ground(g, w, h, '#2b6f97'), (g.fillStyle = '#9db4bd'); for (let x = 10; x < w - 6; x += 9) g.fillRect(x, 10, 5, h - 34); (g.fillStyle = '#1f587b'), g.fillRect(w / 2 - 3, 0, 6, h); }],
    call: [350, 66, (g, w, h) => { ground(g, w, h, '#dfe3df'), (g.fillStyle = '#1f9a5a'), g.fillRect(0, 0, w * 0.36, h), (g.fillStyle = '#d9efe2'), g.beginPath(), g.arc(w * 0.18, h * 0.38, 15, 0, 7), g.fill(), says(g, 'Family Talk', w * 0.18, h * 0.82, w * 0.3, 'plain', 14, '#e4f3ea'), says(g, 'N & A', w * 0.68, h * 0.3, w * 0.4, 'slab', 30, '#1f8a55'), says(g, 'Internet & Call Shop', w * 0.68, h * 0.72, w * 0.58, 'slab', 19, '#1f8a55'); }],
    centre: plate(330, 28, '#1f8a55', [['N & A Internet & Telephone center', 0.54, 'plain', 18, '#e4f3ea']]),
    booths: [240, 140, (g, w, h) => { ground(g, w, h, '#2b3032'), (g.fillStyle = '#7a2a78'), g.fillRect(8, h * 0.08, w * 0.3, h * 0.36), (g.fillStyle = '#d9d6d2'), g.fillRect(8, h * 0.47, w * 0.3, h * 0.42), (g.fillStyle = '#c0504a'); for (const [x, y] of [[0.08, 0.56], [0.2, 0.56], [0.08, 0.74], [0.2, 0.74]]) g.fillRect(w * x, h * y, 16, 13); (g.fillStyle = '#1f8a55'), g.fillRect(w * 0.74, 0, w * 0.2, h), (g.fillStyle = '#a9adab'); for (const x of [0, 0.38, 0.7, 0.98]) g.fillRect(w * x, 0, 5, h); }],
    slats: [180, 42, (g, w, h) => { ground(g, w, h, '#55534d'), (g.fillStyle = '#c9c4b4'); for (let x = 3; x < w; x += 8) g.fillRect(x, 0, 4, h); }],
    abakion: [300, 71, (g, w, h) => { ground(g, w, h, '#e2e0dc'), (g.fillStyle = '#b3323a'), g.fillRect(0, h * 0.76, w * 0.56, h * 0.24), says(g, 'ΑΒΑΚΙΟΝ', w * 0.3, h * 0.28, w * 0.5, 'slab', 34, '#a83238'), says(g, 'ΛΟΓΙΣΤΙΚΟΙ ΣΥΜΒΟΥΛΟΙ', w * 0.3, h * 0.62, w * 0.5, 'plain', 14, '#55555a'), (g.fillStyle = '#9a9a9c'); for (const y of [0.16, 0.34, 0.52, 0.7]) g.fillRect(w * 0.62, h * y, w * 0.32, 4); }],
  },
  street: [['clear', 'W', 9.4, 2.6, 2, 'tree'], ['mulberry', 'W', 1, 2.2, 0.75]],
  glows: [['W', 7.8, 1.3, 2.8, 2, 1.8, 1.5]],
};

// All pictures of a corner share one canvas: what is not read may be coarser than the signs
const SIGNS = new Set('sign side alto unico unico2 psilika service panel black black2 brands top parking cars boiler beauty kteo kem kafe call centre abakion'.split(' '));
const less = (pictures) => Object.fromEntries(Object.entries(pictures).map(([n, [w, h, draw]]) => { const k = SIGNS.has(n) ? 0.95 : 0.6; return [n, [Math.round(w * k), Math.round(h * k), (g) => (g.scale(k, k), draw(g, w, h))]]; }));
for (const house of [chem, old, real, white, call]) house.pictures = less(house.pictures);

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_20': { 742: chem, 3833: old, 28223: real, 17676: white, 3830: call } };
