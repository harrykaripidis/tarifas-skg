// Βασιλέως Γεωργίου Β΄ with Ρηγίλλης, measured on panoramas of 2022 (Mapillary 5267679903301206, 616073240037873, 177628281306203, 159602773242801, 596410818700104, 597153865115418, 3326094290969322,
// 1760035617675045, 617866716366170, 1148211019070404, 534691708437702, 181242944361271, 1041403896569047). The map has a low old house on the south-east corner, but six storeys of the fifties stand there.
// Two photographs from different places put most fronts one to two metres behind the line of the map: the rings follow the photographs.
import { BIG, DOOR, OFFICE, WINDOW, ground, plate } from './draw.js';

const AT = [687, 278], range = (n) => Array.from({ length: n }, (_, k) => k);
const long = (ring, i) => { const a = ring[i], b = ring[(i + 1) % ring.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
/** One column of windows, storey over storey. The picture of a window brings the wall round it along, in the colour of the house. */
const column = (gf, fh, n, wide = 2.7) => (f, u) => range(n).map((k) => [f, u - wide / 2, u + wide / 2, gf + k * fh + 0.05, gf + (k + 1) * fh - 0.1, 0.03, WINDOW, 0, 1, k + 1]);
const roller = (frame, slats, dark) => (g, w, h) => { ground(g, w, h, frame); (g.fillStyle = slats), g.fillRect(8, 8, w - 16, h - 16); (g.fillStyle = dark); for (let y = 12; y < h - 10; y += 6) g.fillRect(8, y, w - 16, 1.6); };
/** Two leaves in a broad white frame, half drawn curtains behind them. */
const sash = (g, w, h) => {
  ground(g, w, h, '#eeebe3'); (g.fillStyle = '#c9c4b8'), g.fillRect(9, 9, w - 18, 3); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5a666e'), f.addColorStop(1, '#2c3338');
  for (const a of [14, w / 2 + 4]) (g.fillStyle = f), g.fillRect(a, 14, w / 2 - 18, h - 28), (g.fillStyle = 'rgba(226,218,200,.55)'), g.fillRect(a, 14, w * 0.13, h - 28);
};

const WHITE = 0xefece6, GROOVE = 0x9c9890, TRAVERTINE = 0xddd4c4, G = 3.9, F = 3.05, W = [[25.8, 24.2, 2], [22.5, 24, 2], [21.5, 32.1, 2], [18.3, 31.5, 2], [18.1, 33.3, 0], [5, 31.8, 1], [7.95, 10.83, 1], [27.05, 13.2, 0]];
const HALL = [5.5, 13.8], DEEP = -2.4, floor = [[HALL[0], 0], [HALL[1], 0], [HALL[1], DEEP], [HALL[0], DEEP]];
const white = {
  name: 'georgiou-rigillis white', at: AT, seed: 9994, levels: 6, gf: G, fh: F, back: 0, first: 1, paint: WHITE, slab: [0.45, WHITE], flats: { rail: 'bars', iron: 0xe4e1da, cloth: false },
  ring: W, frames: { W: { wall: 5 }, N: { wall: 6 }, hall: { wall: 6, from: [HALL[0], DEEP], to: [HALL[1], DEEP] }, left: { wall: 6, from: [HALL[0], 0], to: [HALL[0], DEEP] }, right: { wall: 6, from: [HALL[1], DEEP], to: [HALL[1], 0] } },
  storeys: { 6: [[4.9, 'blind'], [14.2, 'flats', { deep: 1.5 }], [long(W, 6), 'blind']], 5: [[12, 'blind'], [20.9, 'flats', { deep: 1.2 }], [long(W, 5), 'blind']] },
  plain: [['N', 0, HALL[0], -0.8, G, 0, TRAVERTINE], ['N', HALL[1], null, -0.8, G, 0, TRAVERTINE], ['N', ...HALL, 3.35, G, 0, WHITE], ['W', 0, 6.8, -0.8, G, 0, WHITE], ['W', 6.8, null, -0.8, G, 0, TRAVERTINE], ...['hall', 'left', 'right'].map((f) => [f, 0, null, -0.4, 3.4, 0, 0xe2ddd3])],
  panes: [['N', 15.2, 17.2, 1, 2.9, 0.12, BIG, OFFICE], ['hall', 3.05, 5.25, 0.3, 2.95, 0.06, DOOR]],
  boxes: [
    ...range(5).flatMap((k) => [['W', 0, 12, G + k * F - 0.03, G + k * F + 0.02, 0, 0.025, GROOVE], ['N', 0, 4.9, G + k * F - 0.03, G + k * F + 0.02, 0, 0.025, GROOVE], ['N', 14.2, 19.2, G + k * F - 0.03, G + k * F + 0.02, 0, 0.025, GROOVE]]),
    // from here on the front stands a hand further out
    ['W', 6.75, 7, G, 19.9, 0, 0.2, WHITE], ['W', 6.75, 21.1, 3.4, G, 0, 0.3, WHITE],
    ['N', ...HALL, -0.7, 0.28, DEEP, -0.4, 0xd9d6cf], ['N', ...HALL, -0.7, 0.12, -0.4, 0.1, 0xcfccc4], ['N', 14.9, 17.5, 0.8, 3.1, 0, 0.09, 0x5a2320], ['N', 14.3, 18.6, -0.7, 0.45, 0, 0.5, 0xe2ddd3], ['N', 0.8, 5.1, -0.7, 0.45, 0, 0.5, 0xe2ddd3],
    ['W', 0.75, 1.5, -0.5, 1.45, 0, 0.35, 0xd2cec2], ['W', 2.35, 4, -0.5, 1.6, 0, 0.4, 0xc9c6b9],
  ],
  floors: [['N', floor, 3.36, false, 0xd6d1c6]],
  cloths: [4, 5].map((k) => ['W', 12.3, 20.7, G + k * F - 0.3, 1.35, 0.75, 0xe9b93c]), sun: true,
  rails: [['N', 14.3, 18.6, 0.45, 0.6, 0.45, 'bars', 0x55231f], ['N', 0.8, 5.1, 0.45, 0.6, 0.45, 'bars', 0x55231f], ['W', 15.5, 20.5, G + 2 * F + 0.2, 1.3, 1.32, 'plant', 0x5f7a4a], ['N', 5.4, 8.4, G + 3 * F + 0.2, 1.1, 1.62, 'plant', 0x5f7a4a]],
  sweeps: [{ path: [['N', 0], ['N'], ['W']], col: WHITE, profile: [[0, 19], [0.12, 19], [0.12, 19.95], [-0.2, 19.95]] }],
  boards: [
    ...range(5).flatMap((k) => [['W', 0.75, 2.05], ['W', 7.9, 9.7], ['N', 1.8, 3.6], ['N', 15.6, 17.4]].map(([f, a, z], c) => [f, a, z, G + k * F + 0.95, G + k * F + 2.4, 0.05, (k + c) % 4 === 1 ? 'open' : 'roll', (k + c) % 4 === 1 ? 0.04 : 0])),
    ...range(5).map((k) => ['W', 5.2, 6.05, G + k * F + 1.2, G + k * F + 2.2, 0.05, 'pierced']), ...[8.1, 12.6, 18.7].map((u) => ['W', u, u + 1.7, 1.35, 2.9, 0.05, 'roll']),
    ['hall', 0.05, 3.05, 0.3, 3.3, 0.05, 'brass', 0.3], ['hall', 5.25, 8.25, 0.3, 3.3, 0.05, 'brass', 0.3], ['N', 1.4, 4.6, 0.5, 3.2, 0.05, 'climber'], ['left', 0.9, 1.3, 1.9, 2.4, 0.08, 'lamp', 0.8],
  ],
  pictures: {
    roll: [130, 120, roller('#d9d3c8', '#8d6650', '#70503f')], open: [130, 120, sash],
    pierced: [90, 105, (g, w, h) => { ground(g, w, h, '#efece6'); (g.fillStyle = '#3a3836'); for (const [x, y, a, b] of [[8, 8, 30, 14], [46, 8, 14, 34], [68, 8, 14, 20], [8, 30, 14, 34], [30, 30, 10, 20], [30, 58, 34, 12], [68, 36, 14, 36], [8, 72, 34, 10], [50, 78, 32, 14], [8, 88, 34, 9]]) g.fillRect(x, y, a, b); }],
    // dark glass in bars of brass
    brass: [300, 300, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#3b3029'), f.addColorStop(1, '#1b1715'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = 'rgba(200,205,205,.14)'), g.fillRect(w * 0.45, h * 0.42, w * 0.4, h * 0.2), (g.fillStyle = '#b08a4a'), g.fillRect(0, h * 0.17, w, 7), g.fillRect(0, h * 0.68, w, 7); for (const x of [0, w - 7]) g.fillRect(x, 0, 7, h); }],
    climber: [240, 220, (g, w, h) => { ground(g, w, h, '#8f8a80'); (g.fillStyle = '#4c5a3d'); for (let k = 0; k < 150; k++) g.beginPath(), g.arc(w * (0.5 + 0.42 * Math.sin(k * 5.1) * Math.sin(k * 0.37)), h * (0.12 + 0.88 * ((k * 0.618) % 1)), 7 + (k % 5) * 1.6, 0, 7), g.fill(); }],
    lamp: [40, 50, (g, w, h) => { ground(g, w, h, '#2a2826'), (g.fillStyle = '#ffe3b0'), g.fillRect(9, 8, 22, 34); }],
  },
  street: [['clear', 'W', -2.8, 0.7, 2.5, 'tree'], ...[0.9, 10.4, 19.9].map((u) => ['clear', 'N', u, 4.5, 2, 'tree']),
    ['mulberry', 'W', 8.7, 3, 1.5], ['mulberry', 'W', 11.9, 3, 1.4], ['mulberry', 'W', 15.6, 3, 1.35], ['mulberry', 'N', 3.1, 3, 1.05], ['mulberry', 'N', 7.9, 3, 0.5], ['mulberry', 'N', 13.6, 3, 1.05], ['mulberry', 'N', 19.2, 3.1, 1.2]],
  glows: [['N', 9.6, -0.6, 3.4, 2.4, 1.9, 1.2]],
};

const PALE = 0xcfcdc8, BLUISH = 0xb7bfc8, NG = 3.7, NF = 2.95, N = [[-12, 8.1, 1], [-14.3, 24.6, 0], [-32.4, 22, 0], [-30, 5.6, 1]], ncol = column(NG, NF, 5);
const grey = {
  name: 'georgiou-rigillis grey', at: AT, seed: 496, levels: 6, gf: NG, fh: NF, back: 0, first: 1, paint: BLUISH, slab: [0.28, 0xdad8d3], flats: { rail: 'ornate', iron: 0xd2d0cb, cloth: false },
  ring: N, frames: { E: { wall: 0 }, N: { wall: 3 } },
  storeys: { 0: [[14.6, 'flats', { deep: 1.4, tint: PALE }], [long(N, 0), 'blind', { tint: PALE }]], 3: [[12, 'blind'], [17.7, 'flats', { deep: 1 }], [long(N, 3), 'blind']] },
  plain: [['E', 0, null, -0.8, NG, 0, PALE], ['N', 0, null, -0.8, NG, 0, BLUISH]],
  panes: [...[2.4, 7, 9.9].flatMap((u) => ncol('N', u)), ['N', 12.3, 13.6, 0, 2.35, 0.04, DOOR]],
  boxes: [
    ['E', 4.9, 14.7, 1.42, 1.62, 0, 0.45, 0xdedcd6], ...[0.2, 1.4, 4.3, 7.9, 14.3].map((u) => ['E', u, u + 0.4, -0.7, 1.45, 0, 0.12, 0xdedcd6]), ['E', 7.9, 8.7, 2.75, 3.3, 0, 0.4, 0xe4e3df],
    ['N', 4.6, 4.8, NG, 15.4, 0, 0.18, BLUISH], ['N', 12, 13.9, 2.4, 2.6, 0, 0.6, 0xdedcd6], ['N', 2, 3.6, -0.6, 1.5, 2.3, 2.9, 0xc4b7a0], ['E', 15.2, 16.1, -0.6, 1.6, 0, 0.35, 0xc3c4c2], ['N', 5, 11.8, -0.7, 0.4, 0, 0.9, 0xc4c6c8], ['N', 14.1, 18, -0.7, 0.4, 0, 0.9, 0xc4c6c8],
  ],
  cloths: [['E', 0.3, 5, 9.3, 1.45, 0.5, 0xd9b8a4], ['E', 5.1, 14.3, 9.3, 1.45, 0.5, 0xd9b8a4], ['E', 0.3, 14.3, 6.4, 1.3, 0.25, 0x6d747c]], sun: true,
  rails: [['E', 0.2, 16.5, 18.5, 0.85, -0.2, 'bars', 0x7a4350], ['N', 0.2, 18, 18.5, 0.85, -0.2, 'bars', 0x7a4350], ['E', 4.9, 14.7, 1.62, 0.85, 0.42, 'bars', 0xe8e6e0], ['E', 4.6, 10.4, NG + 0.15, 1.35, 1.52, 'plant', 0x64804c], ['E', 0.4, 3, NG + 2 * NF + 0.15, 1.5, 1.52, 'plant', 0x64804c], ['E', 11, 13.6, NG + 2 * NF + 0.15, 1.5, 1.52, 'plant', 0x64804c]],
  sweeps: [{ path: [['E', 0], ['E'], ['N']], col: 0xd6d4cf, profile: [[0, 18.2], [0.3, 18.25], [0.3, 18.5], [0, 18.55]] }],
  street: [['clear', 'E', 8.6, 6.3, 2.5, 'tree'], ['bush', 'E', 7.7, 4, 1.4], ['bush', 'E', 12.2, 3.2, 1.7],
    ...[[1.3, 0.8], [4, 1.35], [7.1, 1.4], [10.4, 1.5], [15.4, 1.1]].map(([u, big]) => ['mulberry', 'N', u, 4.6, big])],
  hedges: [['N', 5.2, 11.6, 0.6, 0.85], ['N', 14.3, 17.8, 0.6, 0.85]],
  boards: [['E', 1.85, 4.25, 0, 1.4, 0.05, 'garage'], ['E', 0.65, 1.35, 0, 1.4, 0.05, 'narrow'], ['E', 4.75, 7.85, 0, 1.4, 0.05, 'ramp'], ['E', 8.35, 11.25, 0, 1.4, 0.05, 'garage'], ['E', 11.35, 14.25, 0, 1.4, 0.05, 'garage'], ['E', 1.9, 3.9, 2, 3.45, 0.05, 'drawn'], ['E', 6.1, 7.7, 2, 3.45, 0.05, 'drawn'], ...[8.9, 11.6].map((u) => ['E', u, u + 1.4, 2, 3.45, 0.05, 'open', 0.04]), ...[[1.6, 3.2], [6.1, 7.8], [9, 10.8], [15.4, 17]].map(([a, z]) => ['N', a, z, 1.45, 2.95, 0.05, 'open', 0.04]), ['E', 15.4, 16.2, 2.8, 3.25, 0.05, 'street']],
  pictures: {
    garage: [300, 110, (g, w, h) => { ground(g, w, h, '#8b8e90'); (g.fillStyle = '#6d7072'); for (let k = 0; k < 3; k++) { const x = w * (0.06 + k * 0.32); g.fillRect(x + w * 0.29, 0, 2, h); for (let y = 16; y < 44; y += 5) g.fillRect(x, y, w * 0.24, 2.4); } }],
    narrow: plate(50, 110, '#85888a', []),
    ramp: [200, 100, (g, w, h) => { ground(g, w, h, '#2b2a29'); (g.fillStyle = '#c9c2a8'), g.beginPath(), g.moveTo(w * 0.62, h * 0.1), g.lineTo(w, 0), g.lineTo(w, h), g.lineTo(w * 0.62, h * 0.8), g.fill(), (g.fillStyle = '#55524d'), g.beginPath(), g.moveTo(0, h), g.lineTo(w * 0.3, h * 0.7), g.lineTo(w * 0.62, h * 0.7), g.lineTo(w * 0.9, h), g.fill(); }],
    open: [130, 125, sash], drawn: [150, 125, roller('#eeebe3', '#b9b8b4', '#9d9c98')], street: plate(150, 84, '#20479a', [['ΟΔΟΣ', 0.28, 'plain', 20, '#ffffff'], ['ΡΗΓΙΛΛΗΣ', 0.64, 'plain', 23, '#ffffff']]),
  },
};

const BLUSH = 0xe6d5c5, PINK = 0xe6c7b5, BEIGE = 0xe4d8c6, KG = 3.9, KF = 3.05, K = [[-27.1, -40.4, 2], [-5.2, -37.7, 1], [-8.7, -8.9, 1], [-30.6, -11.6, 2]], kcol = column(KG, KF, 4);
const pink = {
  name: 'georgiou-rigillis pink', at: AT, seed: 9067, levels: 6, gf: KG, fh: KF, back: 1, first: 1, paint: BLUSH, slab: [0.3, BEIGE], flats: { rail: 'bars', iron: 0xeae2d3, cloth: false },
  ring: K, frames: { E: { wall: 1 }, S: { wall: 2 } },
  storeys: { 1: [[8, 'blind'], [13, 'flats', { deep: 0.9 }], [20, 'blind'], [25, 'flats', { deep: 0.9 }], [long(K, 1), 'blind']], 2: [[12.4, 'flats', { deep: 1.6, tint: BEIGE }], [long(K, 2), 'blind', { tint: PINK }]] },
  plain: [['E', 0, null, -0.8, KG, 0, BLUSH], ['S', 0, 17.4, -0.8, KG, 0, BEIGE], ['S', 17.4, null, -0.8, KG, 0, PINK]],
  panes: [...[2.4, 6.4, 14.6, 18.4, 27].flatMap((u) => kcol('E', u)), ['S', 10.4, 12.1, 0.1, 2.85, 0.04, DOOR]],
  boxes: [
    ...[0.05, 4.6, 8.9, 13.1, 17].map((u) => ['S', u, u + 0.4, -0.7, 3.5, 0, 0.7, BEIGE]), ['S', 0, 17.6, 3.5, KG, 0, 0.95, BEIGE], ['S', 17.4, 17.55, KG, 16, 0, 0.12, PINK], ...range(4).flatMap((k) => [14.9, 19.8].map((u) => ['S', u - 1.15, u + 1.15, KG + k * KF + 0.72, KG + k * KF + 0.86, 0, 0.18, BEIGE])),
    ...range(4).map((k) => ['S', 12.4, 21.9, KG + k * KF - 0.03, KG + k * KF + 0.02, 0, 0.025, 0xb58f7b]), ['E', 0, 28.9, -0.8, 0.45, 0, 0.1, 0xc9bcab], ['E', 3.4, 28.9, 3.5, KG, 0, 0.3, BEIGE], ...range(4).map((k) => ['E', 1.4, 3.4, KG + k * KF + 0.05, KG + k * KF + 0.7, 0.05, 0.16, 0xeae2d3]),
  ],
  rails: [['S', 0.5, 4.6, 0.35, 0.8, 0.5, 'bars', 0xeae2d3], ['S', 5, 8.9, 0.35, 0.8, 0.5, 'bars', 0xeae2d3], ['S', 13.5, 17, 0.35, 0.8, 0.5, 'bars', 0xeae2d3], ['E', 8.4, 10.6, KG + 0.15, 1.2, 1.02, 'plant', 0x5f7a4a], ['S', 6, 9, KG + 2 * KF + 0.1, 0.95, 1.72, 'plant', 0x64804c]],
  sweeps: [{ path: [['S', 0], ['S'], ['E']], col: BEIGE, profile: [[0, 15.85], [1.2, 15.98], [1.25, 16.25], [0, 16.3]] }],
  hedges: [['E', 4, 28.5, 0.5, 0.35]],
  street: [['clear', 'S', 7.5, 2.8, 2, 'tree'], ['clear', 'S', 17, 2.9, 2, 'tree'], ['clear', 'E', 16.2, 6.2, 2.5, 'tree'], ['clear', 'E', 1.1, 13.4, 2.5, 'tree'], ['clear', 'E', 8.7, 13.4, 2.5, 'tree'],
    ['mulberry', 'S', 12.6, 3.5, 0.75], ['bush', 'S', 13.8, 3.4, 0.7], ['mulberry', 'S', 6.4, 3.5, 0.5], ...[2, 7, 11, 14.6, 24.7, 28].map((u, k) => ['mulberry', 'E', u, 2.7, 1.25 + 0.12 * (k % 3)]),
    // the thick row before the garden across the street
    ...[2.5, 9, 19].map((u) => ['mulberry', 'E', u, 13.6, 1.35])],
  boards: [...range(4).flatMap((k) => [14.9, 19.8].map((u, c) => ['S', u - 0.95, u + 0.95, KG + k * KF + 0.88, KG + k * KF + 2.4, 0.05, (k + c) % 3 === 2 ? 'drawn' : 'open', (k + c) % 3 === 2 ? 0 : 0.04])), ['S', 14, 15.9, 1.15, 2.85, 0.05, 'drawn'], ['S', 18.8, 20.8, 1.15, 2.85, 0.05, 'drawn'], ['S', 1.7, 2.9, 1.2, 2.7, 0.05, 'open', 0.04], ['S', 5.9, 7.2, 1.2, 2.7, 0.05, 'open', 0.04], ...[[1.1, 1.7], [5.3, 2.6], [10, 1.6], [14, 1.6], [17.6, 1.6], [21.4, 2], [25.5, 1.7]].map(([u, w]) => ['E', u, u + w, 1.1, 2.8, 0.05, 'drawn']), ['S', 18.9, 20.9, 0, 0.6, 0.05, 'open'], ['S', 21.15, 21.8, 3, 3.5, 0.05, 'avenue']],
  pictures: { drawn: [150, 130, roller('#f0e9db', '#dcd1bd', '#c2b7a3')], open: [150, 125, sash], avenue: plate(150, 110, '#27306f', [['ΛΕΩΦΟΡΟΣ', 0.26, 'plain', 22, '#ffffff'], ['ΒΑΣΙΛΕΩΣ ΓΕΩΡΓΙΟΥ Β΄', 0.6, 'plain', 18, '#ffffff']]) },
};

const BUTTER = 0xe2d8c0, BL = [[-14.3, 24.6, 1], [-16, 36.7, 0], [-31, 34.5, 2], [-30, 27.2, 2], [-33.1, 26.8, 0], [-32.4, 22, 0]];
const butter = {
  name: 'georgiou-rigillis butter', at: AT, seed: 500, levels: 6, gf: NG, fh: NF, back: 0, first: 1, paint: BUTTER, slab: [0.26, 0xe8e2d2], flats: { rail: 'bars', iron: 0xd6d1c4, cloth: false }, sun: true,
  ring: BL, frames: { E: { wall: 0 } },
  storeys: { 0: [[0.7, 'blind', { tint: 0xd3d0c8 }], [9, 'flats', { deep: 1.4 }], [long(BL, 0), 'blind']] },
  plain: [['E', 0, null, -0.8, NG, 0, BUTTER]],
  panes: [['E', 9.6, 11.5, 0, 2.5, 0.04, DOOR]],
  boxes: [['E', 0.7, 9, 1.75, 1.92, 0, 0.4, 0xe8e2d2], ...[3.3, 5.5, 7.8].map((u) => ['E', u, u + 0.35, -0.7, 1.8, 0, 0.12, 0xdedbd2]), ['E', 9.3, 11.8, 2.55, 2.75, 0, 0.5, 0xe8e2d2]],
  rails: [['E', 3.4, 9, 1.92, 0.75, 0.37, 'bars', 0xe8e2d2], ['E', 0.2, 12, 18.5, 0.85, -0.2, 'bars', 0xc9c4b8], ...[[3, 7.5, 0], [1.2, 7, 1], [5, 8.6, 3]].map(([a, z, k]) => ['E', a, z, NG + k * NF + 0.15, 1.35, 1.52, 'plant', 0x55733f])],
  cloths: [['E', 0.8, 3.9, NG + 2 * NF - 0.35, 1.5, 1.1, 0x24406f]],
  boards: [...range(5).map((k) => ['E', 9.8, 11.5, NG + k * NF + 0.95, NG + k * NF + 2.3, 0.05, k === 1 ? 'open' : 'drawn', k === 1 ? 0.04 : 0]), ['E', 3.7, 5.45, 0, 1.72, 0.05, 'dark'], ['E', 5.9, 7.75, 0, 1.72, 0.05, 'gate'], ['E', 1.3, 2, 0, 1.5, 0.05, 'gate'], ['E', 4.2, 5.6, 2.1, 3.4, 0.05, 'drawn'], ['E', 6.4, 7.8, 2.1, 3.4, 0.05, 'drawn']],
  pictures: { open: [130, 125, sash], drawn: [150, 125, roller('#eeebe3', '#c4c3be', '#a5a49f')], dark: plate(60, 60, '#24221f', []), gate: [130, 120, roller('#c9c8c2', '#b7b8b6', '#8f9190')] },
  street: [[5.4, 0.7], [8.5, 0.8], [11.8, 0.75]].map(([u, big]) => ['mulberry', 'E', u, 4.6, big]),
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '20_28': { 9994: white, 496: grey, 9067: pink, 500: butter } };
