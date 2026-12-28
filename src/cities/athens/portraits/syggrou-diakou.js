// Ανδρέα Συγγρού with Αθανασίου Διάκου, measured on panoramas of April and July 2022 (Mapillary 184539417273365, 539335254608815, 624263619125610, 472121234764217, 683979829503618)
// and on ordinary photographs of 2018 to 2026 (366871079331958, 837996154788321, 1306721553320117, 1714902662310154, 472188820552371, 935997450570480, 2071637733567994). The signs are the newest that can be read.
import { BAKERY, BIG, CAFE, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-284, 794], range = (n) => Array.from({ length: n }, (_, k) => k), FRENCH = 3;
const long = (ring, i) => { const a = ring[i], b = ring[(i + 1) % ring.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
const frames = (names) => Object.fromEntries(Object.entries(names).map(([f, wall]) => [f, { wall }]));
const blind = (ring, walls) => Object.fromEntries(walls.map((i) => [i, [[long(ring, i), 'blind']]]));
const stripes = (g, w, h, col) => { ground(g, w, h, '#f3efe8'); (g.fillStyle = col); for (let x = 0; x < w; x += 26) g.fillRect(x, 0, 13, h); };

// ---- Συγγρού and Διάκου: pale flats that turn the corner in three steps, Piano Nobile under them
const PALE = 0xe4ddcf, TRIM = 0xf1ece1, IRON = 0x4a4744, PG = 4.5, PF = 2.9;
const pRing = [[-24.2, -17.4, 0], [-10.5, -13.6, 1], [-13, -7.6, 1], [-17.2, -1.6, 1], [-27.9, 10.2, 1], [-34, 7.2, 0]], PS = long(pRing, 3), PE = long(pRing, 4), PM = long(pRing, 2), PN = long(pRing, 1);
// [front, middle, half its width, how far the balcony reaches to either side or 0 for a window]
const HOLES = [['S', 2.3, 0.75, 0], ['S', 6.7, 0.7, 1.75], ['S', 11.2, 0.75, 0], ['S', 14.6, 0.6, 1.2], ['M', 1.5, 0.6, 1.3], ['M', 5.4, 0.6, 1.4], ['N', 1.5, 0.6, 1.3], ['N', 4.6, 0.6, 1.3], ['E', 1.25, 0.75, 1.2], ['E', 3.75, 0.7, 0], ['E', 5.75, 0.7, 1]];
const piano = {
  name: 'syggrou-diakou piano', at: AT, seed: 7287, levels: 7, gf: PG, fh: PF, back: 1, first: 9, paint: PALE, slab: [0.18, TRIM], worn: 0.25,
  ring: pRing, frames: frames({ N: 1, M: 2, S: 3, E: 4 }), storeys: blind(pRing, [1, 2, 3, 4]),
  plain: [['S', 0, null, -0.8, PG, 0, 0xb6aea1], ['E', 0, null, -0.8, PG, 0, 0x9a9389], ['M', 0, null, -0.8, PG, 0, 0xc3beb4], ['N', 0, null, -0.8, PG, 0, 0xa7a198]],
  panes: [
    ...HOLES.flatMap(([f, u, h, b]) => range(5).map((k) => (b ? [f, u - h, u + h, PG + 0.12 + PF * k, PG + 2.25 + PF * k, 0.04, FRENCH, 0, 1, k + 1] : [f, u - h, u + h, PG + 0.85 + PF * k, PG + 2.2 + PF * k, 0.04, WINDOW, 0, 1, k + 1]))),
    ['E', 0.6, 6.3, 0, 2.6, 0.04, BIG, CAFE, 2], ['S', 0.5, 7.7, 0, 2.6, 0.04, BIG, CAFE, 3], ['S', 8.5, 13.2, 0, 2.6, 0.04, BIG, SMALL, 2], ['S', 14, 15.6, 0, 2.7, 0.04, DOOR], ['M', 0.4, 3.4, 0.2, 3, 0.04, BIG, SMALL, 1], ['M', 3.9, 7, 0.2, 3, 0.04, BIG, SMALL, 1], ['N', 0.5, 3, 0.2, 3, 0.04, BIG, SMALL, 1], ['N', 3.6, 6.1, 0.2, 3, 0.04, BIG, SMALL, 1],
  ],
  boxes: [
    ...HOLES.flatMap(([f, u, h, b]) => range(5).flatMap((k) => (b ? [[f, u - b, u + b, PG - 0.08 + PF * k, PG + 0.1 + PF * k, 0, 1.1, TRIM]] : [[f, u - h - 0.12, u + h + 0.12, PG + 0.7 + PF * k, PG + 0.84 + PF * k, 0, 0.12, TRIM]]))),
    // the first balconies have a parapet of small stone pillars
    ...HOLES.filter(([, , , b]) => b).flatMap(([f, u, , b]) => [[f, u - b, u + b, PG + 0.94, PG + 1.05, 1, 1.13, TRIM], ...range(Math.round(b * 4.4)).map((k) => [f, u - b + 0.06 + k * 0.45, u - b + 0.24 + k * 0.45, PG + 0.1, PG + 0.94, 1, 1.1, TRIM])]),
    ...[['S', PS], ['E', PE], ['M', PM], ['N', PN]].map(([f, l]) => [f, 0, l, PG + PF * 5 - 0.12, PG + PF * 5 + 0.12, 0, 0.45, TRIM]),
    ['S', 7.85, 8.3, -0.8, PG - 0.2, 0, 0.12, 0x8b837a], ['S', 8.4, 13.4, 3.25, 4.25, 0, 0.14, 0xc7322d], ['S', 13.45, 13.9, -0.8, PG - 0.2, 0, 0.12, 0xb0a99d], ['M', 3.45, 3.85, -0.8, PG - 0.2, 0, 0.12, 0xd6d2c9],
  ],
  rails: HOLES.filter(([, , , b]) => b).flatMap(([f, u, , b]) => range(4).map((k) => [f, u - b, u + b, PG + 0.1 + PF * (k + 1), 0.95, 1.08, 'bars', IRON])),
  cloths: [['E', 0.2, PE - 0.05, 3.95, 1.9, 1.35, 0xb5a78f], ['S', 0.05, 7.8, 3.95, 1.9, 1.35, 0xb0a48f], ['S', 8.4, 13.4, 3.2, 1.6, 0.7, 0xdad7cf], ['S', 4.9, 8.5, PG + PF * 2 - 0.15, 1.1, 1.1, 0xc58a52], ['S', 4.9, 8.5, PG + PF * 3 - 0.15, 1.1, 0.9, 0x9a8f7f]], sun: true,
  boards: [['E', 0.9, 6.1, 2.75, 3.7, 0, 'nobile', 0, 'cloth'], ['S', 1.2, 6.8, 2.75, 3.7, 0, 'nobile', 0, 'cloth'], ['S', 8.5, 13.3, 3.4, 4.2, 0.16, 'red', 0.4], ['M', 3.9, 6, 3.2, 3.95, 0.1, 'oval', 0.4]],
  pictures: {
    nobile: [500, 100, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#b5a78f'), f.addColorStop(1, '#b0a48f'), (g.fillStyle = f), g.fillRect(0, 0, w, h); says(g, 'Piano Nobile', w / 2, h * 0.52, w * 0.94, 'didot', 78, '#5f5a54'); }],
    // red letters in the shape of roofs, too far away in every photograph to be read
    red: [440, 74, (g, w, h) => { ground(g, w, h, '#f4f1ec'); (g.fillStyle = '#c62f2a'); for (let k = 0; k < 9; k++) { const x = w * (0.26 + k * 0.054); g.beginPath(), g.moveTo(x, h * 0.78), g.lineTo(x, h * 0.38), g.lineTo(x + 9, h * (0.18 + 0.07 * (k % 3))), g.lineTo(x + 18, h * 0.38), g.lineTo(x + 18, h * 0.78), g.fill(), (g.fillStyle = '#f4f1ec'), g.fillRect(x + 7, h * (0.46 + 0.1 * (k % 2)), 4, h * 0.2), (g.fillStyle = '#c62f2a'); } g.fillRect(0, h - 5, w, 5); }],
    oval: [210, 75, (g, w, h) => { ground(g, w, h, '#c3beb4'); (g.fillStyle = '#7a8c1f'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.46, h * 0.44, 0, 0, 7), g.fill(), (g.fillStyle = '#e8d33c'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.41, h * 0.34, 0, 0, 7), g.fill(); g.strokeStyle = '#4c5a16', g.lineWidth = 5, g.lineCap = 'round', g.beginPath(); for (let x = w * 0.22; x < w * 0.76; x += 18) g.moveTo(x, h * 0.36), g.quadraticCurveTo(x + 2, h * 0.78, x + 11, h * 0.44); g.stroke(); }],
  },
  glows: [['E', 3.4, 1.5, 3, 2.6, 2, 1.3], ['S', 4, 1.5, 3.4, 2.6, 2, 1.3], ['S', 11, 1.4, 3, 2.4, 2, 1.7]],
};

// ---- next to it on Διάκου: cream flats with small rounded balconies, Indian Haveli
const BUTTER = 0xe9dcb8, CG = 4.9, CF = 2.85, cRing = [[-24.2, -17.4, 2], [-18.5, -33.9, 2], [-14.9, -33.4, 2], [-13.6, -40.8, 0], [-7.1, -38.3, 1], [-10.5, -13.6, 0]], CL = long(cRing, 4);
const CUPS = [1.9, 8.6, 11.6, 20.9], EYES = [5.2, 14.9, 18, 23.4];
const cream = {
  name: 'syggrou-diakou cream', at: AT, seed: 7288, levels: 7, gf: CG, fh: CF, back: 1, first: 9, paint: BUTTER, slab: [0.18, TRIM], worn: 0.15,
  ring: cRing, frames: frames({ E: 4 }), storeys: blind(cRing, [4]),
  plain: [['E', 0, null, -0.8, CG, 0, 0xd9ccab], ['E', 0.3, 11, -0.8, CG - 0.2, 0.03, 0x35281f]],
  panes: [
    ...range(5).flatMap((k) => [...CUPS.map((u) => ['E', u - 0.6, u + 0.6, CG + 0.12 + CF * k, CG + 2.25 + CF * k, 0.04, FRENCH, 0, 1, k + 1]), ...EYES.map((u) => ['E', u - 0.65, u + 0.65, CG + 0.85 + CF * k, CG + 2.25 + CF * k, 0.04, WINDOW, 0, 1, k + 1])]),
    ['E', 0.8, 5.2, 0.1, 2.7, 0.06, BIG, CAFE, 2], ['E', 6, 10.6, 0.1, 2.7, 0.06, BIG, CAFE, 2], ['E', 11.9, 13.3, 0, 3.2, 0.04, DOOR], ['E', 14, 17.8, 0.3, 3.2, 0.04, BIG, OFFICE, 1], ['E', 18.6, 24, 0.3, 3.2, 0.04, BIG, SMALL, 2],
  ],
  boxes: [...range(5).flatMap((k) => EYES.map((u) => ['E', u - 0.75, u + 0.75, CG + 0.72 + CF * k, CG + 0.84 + CF * k, 0, 0.1, TRIM])), ['E', 0, CL, CG - 0.2, CG + 0.05, 0, 0.3, 0xd0c39f], ['E', 0, CL, CG + CF * 5 - 0.1, CG + CF * 5 + 0.15, 0, 0.45, TRIM], ['E', 13.9, 24.2, 3.25, 4.2, 0, 0.12, 0x2b2c30], ['E', 0.4, 10.9, 2.72, 2.85, 0, 0.3, 0xa9782c]],
  rounds: CUPS.flatMap((u) => range(5).map((k) => ['E', u, 0, 1.05, CG - 0.1 + CF * k, CG + 0.75 + CF * k, 0xe2d4ae, -90, 90])),
  boards: [['E', 0.5, 5.5, 2.95, 4.55, 0.08, 'haveli', 0.35], ['E', 5.8, 10.8, 2.95, 4.55, 0.08, 'haveli', 0.35]],
  pictures: { haveli: [460, 148, (g, w, h) => {
    ground(g, w, h, '#33251c'); g.lineWidth = 5; for (const k of [0, 1, 2]) { const x = w * (0.18 + k * 0.32); g.strokeStyle = '#6b4a30', g.beginPath(), g.moveTo(x - 60, h * 0.6), g.quadraticCurveTo(x - 56, h * 0.16, x, h * 0.08), g.quadraticCurveTo(x + 56, h * 0.16, x + 60, h * 0.6), g.stroke(); (g.fillStyle = '#ffd98a'), g.beginPath(), g.arc(x, h * 0.32, 9, 0, 7), g.fill(); }
    says(g, 'INDIAN HAVELI', w / 2, h * 0.74, w * 0.84, 'didot', 46, '#e0a92c');
  }] },
  glows: [['E', 3, 1.3, 3, 2.6, 2, 1.1], ['E', 8.4, 1.3, 3, 2.6, 2, 1.1]],
};

// ---- south-west: L'artigiano in green, with red and white awnings, under ochre flats; Michael Stamou in grey beside it
const SAND = 0xcdb896, LEAF = 0x0e7a50, LAG = 5.05, LF = 2.95;
const lRing = [[-16.7, 37.9, 1], [-3.9, 25.8, 1], [12.1, 31.9, 1], [5.6, 48.9, 0], [-13, 42.4, 0]], LN = long(lRing, 1), LE = long(lRing, 2), LS = long(lRing, 0);
const grapes = (g, x, y, r) => { for (const [a, b, c] of [[-1, -0.6, 0], [0, -0.9, 1], [1, -0.6, 0], [-0.5, 0.2, 1], [0.5, 0.2, 0], [0, 1, 1]]) (g.fillStyle = c ? '#8c6f9b' : '#6f4f80'), g.beginPath(), g.arc(x + a * r, y + b * r, r * 0.6, 0, 7), g.fill(); (g.fillStyle = '#c9c23a'), g.beginPath(), g.ellipse(x + r * 1.7, y + r * 0.4, r * 0.8, r * 0.45, -0.6, 0, 7), g.fill(); };
const artisan = (seal) => (g, w, h) => {
  ground(g, w, h, '#0e7a50'); const x = w * 0.5, s = h * 0.62;
  says(g, "l'artigiano:", x + 2, h * 0.54, w * 0.44, 'slab', s, '#0a4f36'), says(g, "l'artigiano:", x, h * 0.52, w * 0.44, 'slab', s, '#dfe6e0'), grapes(g, seal ? w * 0.8 : w * 0.2, h * 0.5, h * 0.15);
  if (seal) (g.fillStyle = '#c43a30'), g.beginPath(), g.arc(w * 0.17, h * 0.5, h * 0.33, 0, 7), g.fill(), g.strokeStyle = '#f0ddc4', g.lineWidth = 3, g.beginPath(), g.arc(w * 0.17, h * 0.5, h * 0.27, 0, 7), g.stroke(), (g.fillStyle = '#f0ddc4'), g.fillRect(w * 0.17 - h * 0.17, h * 0.42, h * 0.34, 3), g.fillRect(w * 0.17 - h * 0.13, h * 0.55, h * 0.26, 3);
};
/** The bar behind the windows: bottles on lit shelves, and the oven. */
function inside(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2b1914'), f.addColorStop(0.55, '#4a2a1d'), f.addColorStop(1, '#1d1412'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  let s = 3; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (const y of [0.34, 0.5]) { (g.fillStyle = '#c98a4a'), g.fillRect(w * 0.05, h * y, w * 0.9, 3); for (let x = w * 0.07; x < w * 0.92; x += 12) (g.fillStyle = ['#3f5f3a', '#7a2d25', '#b9a24a', '#2f3b34'][Math.floor(4 * r())]), g.fillRect(x, h * (y - 0.1), 6, h * 0.1), g.fillRect(x + 2, h * (y - 0.13), 2, h * 0.04); }
  for (let k = 0; k < 6; k++) (g.fillStyle = '#ffe0a0'), g.beginPath(), g.arc(w * (0.1 + 0.16 * k), h * 0.12, 5, 0, 7), g.fill();
  (g.fillStyle = '#d8cfc0'), g.fillRect(0, h * 0.72, w, h * 0.05), (g.fillStyle = '#17100e'); for (const x of [0, 0.33, 0.66, 0.985]) g.fillRect(w * x, 0, 5, h); g.fillRect(0, h * 0.24, w, 4), g.fillRect(0, 0, w, 5), g.fillRect(0, h - 5, w, 5);
}
const flat = [['N', LN, [[1, 'blind'], [6.3, 'flats'], [11.6, 'flats'], [LN - 0.9, 'flats'], [LN, 'blind']]], ['E', LE, [[4.6, 'blind', { tint: 0xc6ab90 }], [10.9, 'flats'], [17.2, 'flats'], [LE, 'blind']]], ['S', LS, [[2, 'blind'], [9, 'flats'], [15.8, 'flats'], [LS, 'blind']]]];
const pizza = {
  name: 'syggrou-diakou artigiano', at: AT, seed: 8553, levels: 7, gf: LAG, fh: LF, back: 1, first: 1, paint: SAND, slab: [0.2, 0xb9aa92], worn: 0.2, flats: { rail: 'bars', iron: 0xb7b2a6, cloth: false },
  ring: lRing, frames: frames({ S: 0, N: 1, E: 2 }), storeys: { 0: flat[2][2], 1: flat[0][2], 2: flat[1][2] },
  plain: [['N', 0, 8.6, -0.8, LAG, 0, LEAF], ['N', 8.6, null, -0.8, LAG, 0, 0xdcd9d1], ['E', 8.3, null, -0.8, LAG, 0, LEAF], ['E', 0, 8.3, -0.8, LAG, 0, 0xa7a3ab], ['S', 0, null, -0.8, LAG, 0, 0xdcd9d1]],
  panes: [
    ['N', 0.9, 4.1, 0.7, 3.1, 0.04, BIG, BAKERY, 1], ['N', 4.8, 7.8, 0.05, 3.1, 0.04, BIG, BAKERY, 1], ['E', 9.3, 11.3, 1.1, 3.1, 0.04, SHOP, BAKERY], ['E', 12.4, 16.6, 1.1, 3.1, 0.04, BIG, BAKERY, 1],
    ['N', 9.2, 11.4, 0, 3.4, 0.04, DOOR], ['N', 12.1, 16.6, 0.1, 3.5, 0.04, BIG, OFFICE, 2], ['S', 0.8, 5.4, 0.1, 3.5, 0.04, BIG, OFFICE, 2], ['S', 6.2, 11, 0.1, 3.5, 0.04, BIG, OFFICE, 2], ['S', 11.8, 16.6, 0.1, 3.5, 0.04, BIG, SMALL, 2],
  ],
  boxes: [
    // the green box that runs round the corner above the awnings, its wooden belly, and the grey one that goes on
    ['N', -1.45, 8.7, 3.75, LAG - 0.05, 0, 1.45, LEAF], ['E', 8.2, LE, 3.75, LAG - 0.05, 0, 1.45, LEAF], ['N', -1.4, 8.6, 3.7, 3.74, 0, 1.4, 0x9a6642], ['E', 8.3, LE, 3.7, 3.74, 0, 1.4, 0x9a6642],
    ['N', 8.7, LN + 1.4, 3.75, LAG - 0.05, 0, 1.4, 0x6e6f70], ['S', 0, LS, 3.75, LAG - 0.05, 0, 1.4, 0x6e6f70], ['E', 0, 8.2, 4.75, LAG, 0, 0.9, 0xa8a094],
    ['N', 0, 0.75, -0.8, 3.7, 0, 0.16, LEAF], ['N', 4.2, 4.7, -0.8, 3.7, 0, 0.16, LEAF], ['N', 7.9, 8.6, -0.8, 3.7, 0, 0.16, LEAF], ['E', 8.3, 9.1, -0.8, 3.7, 0, 0.16, LEAF], ['E', 11.5, 12.2, -0.8, 3.7, 0, 0.16, LEAF], ['E', 16.9, LE, -0.8, 3.7, 0, 0.16, LEAF],
    ['N', 0, 4.4, -0.8, 0.6, 0, 0.1, 0x0b6a45], ['E', 8.4, LE, -0.8, 1, 0, 0.1, 0x0b6a45], ['E', 8.3, LE, -0.8, 0, 0, 0.2, 0xd9d6cd],
    ...[8.7, 11.5, 16.7].map((u) => ['N', u, u + 0.45, -0.8, 3.7, 0, 0.18, 0xebe9e3]), ...[0, 5.5, 11.1, 17].map((u) => ['S', u, u + 0.5, -0.8, 3.7, 0, 0.18, 0xebe9e3]),
    ...[1.3, 2.9].flatMap((u) => range(5).map((k) => ['E', u, u + 0.05, LAG + 0.3 + LF * k, LAG + 2.8 + LF * k, 0, 0.03, 0xab9279])), ...range(5).map((k) => ['E', 0, 4.5, LAG + 1.5 + LF * k, LAG + 1.55 + LF * k, 0, 0.03, 0xab9279]),
    ['E', 0.8, 1.7, 1, 3.6, 0.02, 0.5, 0xc9c8c4], ['E', 17.2, 17.9, 0, 1.3, 0.16, 0.42, 0x0c6b46],
  ],
  cloths: [['N', 0.8, 4.2, 3.6, 1.15, 0.75, 0xffffff], ['N', 4.7, 7.95, 3.6, 1.15, 0.75, 0xffffff], ['E', 9.1, 11.5, 3.6, 0.95, 0.6, 0xffffff], ['E', 12.2, 16.9, 3.6, 0.95, 0.6, 0xffffff]],
  boards: [
    ...[['N', 0.8, 4.2, 2.86], ['N', 4.7, 7.95, 2.86], ['E', 9.1, 11.5, 3.01], ['E', 12.2, 16.9, 3.01]].flatMap(([f, a, z, y]) => [[f, a, z, y, 3.59, 0, 'stripes', 0, 'cloth'], [f, a, z, y - 0.23, y - 0.01, f === 'N' ? 1.19 : 0.99, 'stripes', 0]]),
    ['N', 0.4, 8.2, 3.85, 4.9, 1.48, 'seal', 0.4], ['E', 9.4, 17.4, 3.85, 4.9, 1.48, 'artigiano', 0.4], ['N', 0.9, 4.1, 0.72, 3.1, 0.06, 'inside', 0.45], ['E', 12.4, 16.6, 1.12, 3.1, 0.06, 'inside', 0.45], ['E', 9.3, 11.3, 1.12, 3.1, 0.06, 'inside', 0.45],
    ['N', 11.2, 16.8, 3.85, 4.9, 1.43, 'stamou', 0.25], ['S', 4, 9.6, 3.85, 4.9, 1.43, 'stamou', 0.25], ['N', 9.7, 10.9, 2.7, 3.3, 0.06, 'number'],
  ],
  pictures: {
    stripes: [390, 84, (g, w, h) => stripes(g, w, h, '#c12a2d')], seal: [640, 86, artisan(true)], artigiano: [640, 84, artisan(false)], inside: [380, 220, inside],
    stamou: [460, 86, (g, w, h) => { ground(g, w, h, '#6e6f70'); says(g, 'MICHAEL', w / 2, h * 0.26, w * 0.5, 'didot', 27, '#e4e4e0'), says(g, 'STAMOU', w / 2, h * 0.66, w * 0.6, 'didot', 48, '#eeeeea'); }],
    number: plate(80, 40, '#3a3c3d', [['20', 0.52, 'didot', 32, '#dcdcd6']]),
  },
  glows: [['N', 2.5, 1.6, 3.2, 2.4, 2, 1.3], ['N', 6.3, 1.6, 3.2, 2.4, 2, 1.3], ['E', 14.5, 1.5, 3.2, 2.4, 2, 1.3], ['N', 14.3, 1.6, 3, 1.9, 2, 2]],
};

// ---- south-east: three storeys of worn grey plaster with deep balconies, Elite Market
const ASH = 0xc9c2b6, EG = 3.45, EF = 2.95, eRing = [[18, 36, 1], [28.1, 39.5, 2], [23.3, 53, 0], [13.2, 49.4, 1]], EN = long(eRing, 0), EW = long(eRing, 3), BLACK = 0x3c3d42;
/** Dark plates across the lower half of the panes: what is sold there, yellow and white in turn. */
function wares(g, w, h) {
  ground(g, w, h, '#1f2022'); const f = g.createLinearGradient(0, 0, 0, h * 0.4); f.addColorStop(0, '#6d5a3c'), f.addColorStop(1, '#8a7a5a'), (g.fillStyle = f), g.fillRect(0, 0, w, h * 0.38);
  let s = 13; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (const y of [0.2, 0.36]) for (let x = 2; x < w; x += 9) (g.fillStyle = ['#c8452e', '#e3c34a', '#4d7a4a', '#d8d2c2', '#3f5f8c'][Math.floor(5 * r())]), g.fillRect(x, h * (y - 0.1), 7, h * 0.1);
  const names = ['ΝΕΡΟ', 'ΑΝΑΨΥΚΤΙΚΑ', 'ΜΠΥΡΕΣ', 'ΚΡΑΣΙ', 'ΣΝΑΚ', 'ΣΟΚΟΛΑΤΕΣ', 'ΓΑΛΑ', 'ΨΩΜΙ'];
  for (let j = 0; j < 2; j++) for (let k = 0; k < 4; k++) {
    const x = (k * w) / 4 + 2, y = h * (0.4 + 0.31 * j), W = w / 4 - 4, H = h * 0.28, col = (k + j) % 2 ? '#e9e9e4' : '#e6cf2a';
    (g.fillStyle = '#3a3c42'), g.fillRect(x, y, W, H), says(g, names[k + 4 * j], x + W / 2, y + H * 0.17, W * 0.9, 'plain', 10, col), (g.fillStyle = col), g.beginPath(), g.arc(x + W / 2, y + H * 0.62, H * 0.3, 0, 7), g.fill(), (g.fillStyle = '#3a3c42'), g.fillRect(x + W / 2 - 4, y + H * 0.46, 8, H * 0.32), g.fillRect(x + W / 2 - 2, y + H * 0.4, 4, 8);
  }
}
const elite = (g, w, h) => { ground(g, w, h, '#3c3d42'); (g.fillStyle = '#d9cf3a'), g.beginPath(), g.moveTo(h * 0.2, h * 0.2), g.lineTo(h * 0.95, h * 0.2), g.lineTo(h * 0.7, h * 0.5), g.lineTo(h * 0.95, h * 0.82), g.lineTo(h * 0.2, h * 0.82), g.lineTo(h * 0.45, h * 0.5), g.fill(); says(g, 'ELITE', w * 0.4, h * 0.53, w * 0.3, 'plain', h * 0.62, '#e8e8e4'), says(g, 'MARKET', w * 0.75, h * 0.53, w * 0.37, 'plain', h * 0.62, '#d9cf3a', 400); };
const DEEPS = [['N', 3.9, EN], ['W', 0, 5.4], ['W', 11, EW]];
const market = {
  name: 'syggrou-diakou market', at: AT, seed: 9143, levels: 3, gf: EG, fh: EF, back: 0, first: 9, paint: ASH, slab: [0.2, 0xbab2a5], worn: 0.5,
  ring: eRing, frames: frames({ N: 0, W: 3 }), storeys: blind(eRing, [0, 3]),
  plain: [['N', 0, 3.8, -0.8, EG, 0, 0x8a5f3f], ['N', 3.8, null, -0.8, EG, 0, BLACK], ['W', 0, 8.6, -0.8, EG, 0, BLACK], ['W', 8.6, null, -0.8, EG, 0, 0xa8a196], ...DEEPS.flatMap(([f, a, z]) => [0, 1].map((k) => [f, a, z, EG + 0.12 + EF * k, EG + EF * (k + 1) - 0.2, 0.03, 0xa9a195]))],
  panes: [
    ...[0, 1].flatMap((k) => [['N', 1.1, 2.75, EG + 0.95 + EF * k, EG + 2.3 + EF * k, 0.05, WINDOW, 0, 1, k + 1], ['N', 5.6, 6.8, EG + 0.12 + EF * k, EG + 2.3 + EF * k, 0.05, FRENCH, 0, 1, k + 1], ['W', 2, 3.2, EG + 0.12 + EF * k, EG + 2.3 + EF * k, 0.05, FRENCH, 0, 1, k + 1], ['W', 7.4, 9.2, EG + 0.95 + EF * k, EG + 2.3 + EF * k, 0.05, WINDOW, 0, 1, k + 1], ['W', 12.2, 13.4, EG + 0.12 + EF * k, EG + 2.3 + EF * k, 0.05, FRENCH, 0, 1, k + 1]]),
    ['N', 4.2, 9.9, 0.15, 2.5, 0.04, BIG, MARKET, 2], ['W', 1.3, 4.5, 0.15, 2.5, 0.04, BIG, MARKET, 1], ['W', 5, 8.1, 0.15, 2.5, 0.04, BIG, MARKET, 1], ['W', 12, 13.1, 0.55, 2.8, 0.04, DOOR],
  ],
  boxes: [
    ['N', -1, EN + 1.2, EG - 0.25, EG + 0.12, 0, 1.3, 0xc2bbae], ['W', -1.2, EW, EG - 0.25, EG + 0.12, 0, 1.2, 0xc2bbae],
    ...DEEPS.flatMap(([f, a, z]) => [[f, f === 'W' && a === 0 ? -1.2 : a, f === 'N' ? z + 1.2 : z, EG + EF - 0.55, EG + EF + 0.12, 0, 1.2, 0xc6bfb2], [f, f === 'W' && a === 0 ? -1.2 : a, f === 'N' ? z + 1.2 : z, EG + 2 * EF - 0.12, EG + 2 * EF + 0.16, 0, 1.3, 0xc2bbae]]),
    ['N', 0, 0.35, -0.6, EG - 0.25, 0, 0.14, 0x9a6a45], ['N', 3.45, 3.9, -0.6, EG - 0.25, 0, 0.14, 0x9a6a45], ['N', 10, EN, -0.6, EG - 0.25, 0, 0.14, 0x55565b], ['W', 0, 1, -0.6, EG - 0.25, 0, 0.14, 0x55565b], ['W', 4.55, 4.95, -0.6, EG - 0.25, 0, 0.1, 0x55565b],
    ['W', 8.4, 9.5, 2.3, 3.1, 0, 0.5, 0xd2cfc7], ['W', 9.7, 10.4, 2.2, 2.8, 0, 0.35, 0xdcdad3], ['W', 11, 14.1, -0.8, 0.18, 0, 1.2, 0xd8d2c5], ['W', 11.4, 13.7, 0.18, 0.5, 0, 0.75, 0xd8d2c5], ['W', 4, 5, EG + 1.7, EG + 2.3, 0.05, 0.4, 0xdcdad3],
  ],
  rails: DEEPS.flatMap(([f, a, z]) => [0, 1].map((k) => [f, f === 'W' && a === 0 ? -1.15 : a, f === 'N' ? z + 1.15 : z, EG + 0.12 + EF * k, 0.8, 1.15, 'ornate', 0x26272c])),
  boards: [
    ['N', 4.2, 9.9, 2.55, 3.18, 0.08, 'elite', 0.4], ['W', 1.2, 4.6, 2.55, 3.18, 0.08, 'elite', 0.4], ['N', 4.2, 7, 0.15, 2.5, 0.06, 'wares', 0.35], ['W', 1.3, 4.5, 0.15, 2.5, 0.06, 'wares', 0.35], ['W', 5, 8.1, 0.15, 2.5, 0.06, 'wares', 0.35],
    ['N', 0.4, 3.4, 0.9, 2.8, 0.05, 'lines', 0.4], ['N', 0.4, 3.4, -0.3, 0.9, 0.05, 'low'], ['N', 0.8, 3, EG + 0.2, EG + 0.9, 0.08, 'doctor'], ['W', 9.2, 10.8, 0.7, 1.7, 0.03, 'scribble'],
  ],
  pictures: {
    elite: [420, 66, elite], wares: [330, 240, wares], doctor: plate(230, 74, '#23366f', [['ΨΥΧΙΑΤΡΟΣ', 0.34, 'plain', 25, '#f0f1f4'], ['ΨΥΧΟΘΕΡΑΠΕΥΤΗΣ', 0.7, 'plain', 20, '#d8dce8']]),
    lines: [300, 190, (g, w, h) => { ground(g, w, h, '#4a2e22'); g.strokeStyle = '#2f9b74', g.lineWidth = 5; for (const x of [0.12, 0.36, 0.58, 0.8]) for (const q of [0, 9, 18]) g.strokeRect(w * x + q, h * 0.2 + q, w * 0.17 - 2 * q, h * 0.58 - 2 * q); }],
    low: [64, 32, (g, w, h) => ground(g, w, h, '#1d1c1e')], scribble: [160, 100, (g, w, h) => { ground(g, w, h, '#a8a196'); g.strokeStyle = '#55524d', g.lineWidth = 3, g.beginPath(); for (let k = 0; k < 6; k++) g.moveTo(16 + k * 21, 34 + 9 * (k % 2)), g.lineTo(24 + k * 21, 66), g.lineTo(34 + k * 21, 40 - 6 * (k % 3)); g.stroke(); }],
  },
  glows: [['N', 7, 1.6, 3.4, 2.5, 2.2, 1.6], ['W', 4.8, 1.5, 3.4, 2.5, 2.2, 1.6]],
};

// ---- west, across the end of Συγγρού's side street: a low grey house, SurPrice
const RG = 4.2, RF = 2.95, rRing = [[-39.4, 17, 1], [-38.2, 23.8, 1], [-48.9, 34.3, 0], [-54.8, 26.9, 2], [-53.5, 25.9, 0]], RE = long(rRing, 0), RS = long(rRing, 1);
const rent = {
  name: 'syggrou-diakou rent', at: AT, seed: 13255, levels: 3, gf: RG, fh: RF, back: 0, first: 9, paint: 0xcfc8bb, slab: [0.2, 0xbdb5a7], worn: 0.35,
  ring: rRing, frames: frames({ E: 0, S: 1 }), storeys: blind(rRing, [0, 1]),
  plain: [['E', 0, null, -0.8, RG, 0, 0xb9b3a8], ['S', 0, null, -0.8, RG, 0, 0xb9b3a8]],
  panes: [...[0, 1].flatMap((k) => [['E', 1.2, 5.2, RG + 0.12 + RF * k, RG + 2.3 + RF * k, 0.04, FRENCH, 0, 2, k + 1], ['S', 1.2, 6.8, RG + 0.12 + RF * k, RG + 2.3 + RF * k, 0.04, FRENCH, 0, 2, k + 1], ['S', 8.2, 13.8, RG + 0.12 + RF * k, RG + 2.3 + RF * k, 0.04, FRENCH, 0, 2, k + 1]]), ['E', 1.3, 5.9, 0.1, 2.5, 0.04, BIG, OFFICE, 2], ['S', 1, 7, 0.1, 2.5, 0.04, BIG, OFFICE, 2], ['S', 8, 14, 0.1, 2.5, 0.04, BIG, SMALL, 2]],
  boxes: [...[0, 1].flatMap((k) => [['E', -1.2, RE, RG - 0.25 + RF * k, RG + 0.12 + RF * k, 0, 1.2, 0xc3bcae], ['S', 0, RS + 1.2, RG - 0.25 + RF * k, RG + 0.12 + RF * k, 0, 1.2, 0xc3bcae]]), ['E', -0.6, RE, RG + 2 * RF - 0.15, RG + 2 * RF + 0.1, 0, 0.7, 0xc3bcae], ['S', 0, RS + 0.6, RG + 2 * RF - 0.15, RG + 2 * RF + 0.1, 0, 0.7, 0xc3bcae]],
  rails: [0, 1].flatMap((k) => [['E', -1.15, RE, RG + 0.12 + RF * k, 0.85, 1.15, 'bars', 0x5a5650], ['S', 0, RS + 1.15, RG + 0.12 + RF * k, 0.85, 1.15, 'bars', 0x5a5650]]),
  boards: [['E', 1.1, 6.1, 2.6, 3.7, 0.12, 'surprice', 0.4], ['S', 1.2, 6.2, 2.6, 3.7, 0.12, 'surprice', 0.4]],
  pictures: { surprice: [480, 106, (g, w, h) => { ground(g, w, h, '#f2f3f5'); g.strokeStyle = '#d2262c', g.lineCap = 'round'; for (const k of [0, 1, 2]) (g.lineWidth = 13 - k * 3), g.beginPath(), g.moveTo(34 + k * 12, h * (0.24 + 0.22 * k)), g.quadraticCurveTo(80, h * (0.14 + 0.24 * k), 112, h * (0.4 + 0.2 * k)), g.stroke(); says(g, 'SurPrice', w * 0.62, h * 0.42, w * 0.66, 'plain', 66, '#27418f'), says(g, 'car rental', w * 0.76, h * 0.84, w * 0.36, 'plain', 25, '#d2262c'); }] },
  glows: [['E', 3.6, 1.3, 3, 1.9, 2, 2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_30': { 7287: piano, 7288: cream, 8553: pizza, 9143: market, 13255: rent } };
