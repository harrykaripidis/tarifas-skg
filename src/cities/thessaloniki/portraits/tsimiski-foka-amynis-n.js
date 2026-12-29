// Τσιμισκή from Νικηφόρου Φωκά to Εθνικής Αμύνης, north side, measured on panoramas of 2026 (mapillary 1296576715253423, 1578684903225947, 981515834834687 of Tuesday 5 May, 2041776490549755 of Saturday 23 May, 1024238587031387, 1291613119565459 of a Sunday in August).
// The map gives the pink house two storeys; it has seven.
import { BIG, CAFE, CLOTHES, OFFICE, SMALL, entrance, ground, plate, says } from './draw.js';

const AT = [793, 448], ring = (...l) => l.map(([x, z, s]) => [+(x - AT[0]).toFixed(2), +(z - AT[1]).toFixed(2), s]), up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();

// ---- the concrete flats over Silenzio
const RAW = 0xb9ae9d, BONE = 0xe2dbca, G1 = 5.1, F1 = 3.1, glass = entrance('S', 0.7, 3, 2.9, { wood: 0x3b3d3e, glass: 0.05, light: 0, jamb: 0xcfc8b8 });
const silenzio = {
  name: 'tsimiski-foka-amynis-n silenzio', at: AT, seed: 29391, levels: 9, gf: G1, fh: F1, back: 1, first: 1, paint: RAW, slab: [0.5, 0xc9beab], flats: { rail: 'bars', iron: 0xdedfdb, cloth: 0xcfc6ae, stripes: false },
  ring: ring([792.7, 447.6, 1], [783.3, 440.1, 1], [787, 421.4, 0], [799.4, 424.2, 2], [798.7, 433.3, 2], [801.4, 435.5, 0]), frames: { S: { wall: 0 }, L: { wall: 1 } },
  storeys: { 0: [[10.6, 'flats', { tint: RAW }], [12.02, 'blind']], 1: [[2, 'blind'], [6, 'flats', { tint: RAW }], [8, 'blind'], [12, 'flats', { tint: RAW }], [14.6, 'blind'], [19.06, 'flats', { tint: RAW }]] },
  plain: [['S', 0, null, -0.8, G1, 0, 0xcfc8b8], ['L', 0, null, -0.8, G1, 0, 0xcfc8b8]],
  panes: [...glass.panes, ['S', 4, 6.9, 0.3, 3.3, 0.05, BIG, CLOTHES, 2], ['S', 7.7, 11.4, 0.3, 3.3, 0.05, BIG, CLOTHES, 2], ...[15.2, 11, 6.8].map((u) => ['L', u, u + 3.4, 0.3, 3.3, 0.05, BIG, CLOTHES, 2])],
  boxes: [...glass.boxes, ...[[0, 0.6], [3.2, 3.8], [7, 7.6], [11.5, 12]].map(([a, z]) => ['S', a, z, -0.8, 4.2, 0, 0.25, 0xdad3c3]), ['S', 0.7, 3.2, 3.15, 4.05, 0, 0.2, 0xa79f90], ...up(7, (k) => [['S', 10.6, 12, G1 + F1 * (k + 1) - 0.5, G1 + F1 * (k + 1) - 0.1, 0, 0.5, 0xc9beab]])],
  sweeps: [{ path: [['L', 6], ['L'], ['S', 12]], profile: [[0, 4.2], [1.7, 4.4], [1.7, 5.15], [0, 5.15]], col: BONE }],
  cloths: [['S', 4.6, 11.4, 6.5, 1.5, 1.1, 0xaeb7b6]],
  boards: [['S', 0.6, 4.3, 4.45, 5.1, 1.72, 'name', 0.5], ['S', 0.8, 3.1, 3.25, 3.95, 0.22, 'small', 0.4], ['S', 4.2, 6.3, 0.35, 0.75, 0.08, 'boss', 0.5], ['S', 8, 10.1, 0.35, 0.75, 0.08, 'boss', 0.5]],
  pictures: { name: plate(370, 65, '#e2dbca', [['SILENZIO', 0.53, 'round', 56, '#4c4a46']]), small: plate(200, 60, '#a79f90', [['SILENZIO', 0.53, 'round', 38, '#4c4a46']]), boss: plate(170, 32, '#2b2d2c', [['BOSS', 0.55, 'wide', 27, '#f0f0ec']]) },
  glows: [['S', 5.5, 1.6, 3, 2.3, 2, 1.8], ['S', 9.5, 1.6, 3.4, 2.3, 2, 1.8], ['L', 16.9, 1.6, 3, 2.3, 2, 1.6]],
};

// ---- the pink house with the blue shutters
const PINK = 0xd98f76, CREAM = 0xf0dfc4, MINT = 0x8fa596, SLATE = 0x2c2b2c, G2 = 5.4, F2 = 3.35, honey = entrance('S', 5, 7.1, 3.1, { wood: 0x9c6a36, glass: 0.1, light: 0.5, jamb: 0xe3ddcf });
const rosa = {
  name: 'tsimiski-foka-amynis-n rosa', at: AT, seed: 29390, levels: 7, gf: G2, fh: F2, back: 1, first: 1, paint: PINK, slab: [0.55, CREAM], flats: { rail: 'bars', iron: 0x5a6879, cloth: 0xe6dcc8, stripes: false },
  ring: ring([792.7, 447.6, 0], [801.4, 435.5, 0], [811.1, 443.5, 1], [802.4, 455.4, 1]), frames: { E: { wall: 2 }, S: { wall: 3 } },
  storeys: { 2: [[0.8, 'blind', { tint: PINK }], [6.4, 'flats', { tint: PINK }], [14.7, 'blind', { tint: CREAM }]], 3: [[0.3, 'blind', { tint: PINK }], [4.3, 'flats', { tint: PINK }], [8.1, 'blind', { tint: CREAM }], [12, 'flats', { tint: PINK }], [12.46, 'blind', { tint: PINK }]] },
  plain: [['S', 0, null, -0.8, G2, 0, PINK], ['E', 0, null, -0.8, G2, 0, PINK]],
  panes: [
    ...honey.panes, ['S', 0.6, 3.9, 0.1, 2.35, 0.1, BIG, SMALL, 3], ['S', 8.6, 11.8, 0.2, 2.45, 0.14, BIG, CAFE, 2], ['E', 0.9, 4.4, 0.8, 2.3, 0.14, BIG, CAFE, 2], ['E', 5.6, 8.6, 0.8, 2.3, 0.05, BIG, CAFE, 2], ['E', 5.6, 8.6, 3.2, 5, 0.05, BIG, OFFICE, 2, 1], ['E', 9.6, 13.6, 3.2, 5, 0.05, BIG, OFFICE, 3, 1],
    ...up(5, (k) => [['S', 5.35, 7.05, G2 + F2 * k + 0.9, G2 + F2 * k + 2.45, 0.76, BIG, OFFICE, 4, k + 1], ...[7.6, 11.2].map((u) => ['E', u, u + 1.5, G2 + F2 * k + 0.9, G2 + F2 * k + 2.45, 0.05, BIG, OFFICE, 2, k + 1])]),
  ],
  boxes: [
    ...honey.boxes, ['S', 0.2, 4.2, -0.8, 3.1, 0, 0.06, SLATE], ['S', 4.7, 7.4, 3.7, 4.5, 0, 0.9, 0x6d6a66], ['S', 4.7, 7.4, 3.5, 3.7, 0, 1, 0xe3ddcf], ['S', 4.4, 7.7, -0.8, -0.1, 0.3, 1.3, 0xd9d5ca], ['S', 4.4, 8.1, G2 - 0.1, G2 + 5 * F2, 0, 0.72, CREAM],
    ['S', 8, 12.4, -0.8, 2.85, 0, 0.12, MINT], ['E', 0, 5, -0.8, 2.85, 0, 0.12, MINT], ['E', 5, 14.7, 2.45, 2.85, 0, 0.12, MINT], ...up(5, (k) => [['S', 5.2, 7.2, G2 + F2 * k + 0.76, G2 + F2 * k + 0.88, 0.72, 0.85, 0xa8533f]]),
  ],
  sweeps: [{ path: [['S', 0], ['S'], ['E', 7]], profile: [[0, G2 + 5 * F2 - 0.4], [1.2, G2 + 5 * F2 - 0.4], [1.2, G2 + 5 * F2 + 0.3], [0, G2 + 5 * F2 + 0.3]], col: CREAM }, { path: [['S', 0], ['S'], ['E', 14.7]], profile: [[-2.4, G2 + 6 * F2], [0.9, G2 + 6 * F2], [0.9, G2 + 6 * F2 + 0.18], [-2.4, G2 + 6 * F2 + 0.18]], col: 0x8d6656 }],
  boards: [
    ['S', 1.3, 3.1, 2.42, 3.02, 0.1, 'bouquet', 0.5], ['S', 0.3, 4.2, 3.12, 5.1, 0.05, 'loft'], ['S', 8, 12.2, 2.95, 5.2, 0.05, 'brace'], ['E', 0.2, 4.9, 2.95, 5.2, 0.05, 'brace'], ['S', 9.4, 10.9, 2.42, 2.98, 0.2, 'neon', 0.35], ['E', 2, 3.5, 2.3, 2.8, 0.2, 'neon', 0.35],
    ...[1, 2, 3].map((k) => ['S', 5.3, 7.1, G2 + F2 * k + 0.88, G2 + F2 * k + 2.47, 0.8, 'blue']), ...up(5, (k) => [7.1, 9.12, 10.7, 12.72].map((u) => ['E', u, u + 0.46, G2 + F2 * k + 0.88, G2 + F2 * k + 2.47, 0.09, 'leaf'])),
  ],
  pictures: {
    bouquet: plate(190, 62, '#1f1e1f', [['Bouquet', 0.55, 'round', 42, '#d9c08c']]),
    loft: [220, 112, (g, w, h) => { ground(g, w, h, '#7d6250'); (g.fillStyle = '#5e493c'); for (let y = 0; y < h; y += 7) g.fillRect(0, y, w, 1.5); for (const x of [14, 90, 166]) (g.fillStyle = '#1e1f21'), g.fillRect(x, 0, 42, h), (g.fillStyle = '#b9bdbb'), g.fillRect(x + 5, 6, 32, h * 0.62); }],
    brace: [260, 138, (g, w, h) => { ground(g, w, h, '#7d6250'); (g.fillStyle = '#5e493c'); for (let y = 0; y < h; y += 7) g.fillRect(0, y, w, 1.5); for (const x of [30, 106, 184]) (g.fillStyle = '#23272b'), g.fillRect(x, 6, 46, h - 12); (g.fillStyle = '#b58f4c'), g.fillRect(104, 104, 50, 20), (g.strokeStyle = '#4f7194'), (g.lineWidth = 8), g.beginPath(), g.moveTo(4, 4), g.lineTo(w - 4, h - 4), g.moveTo(w - 4, 4), g.lineTo(4, h - 4), g.stroke(), (g.fillStyle = '#4f7194'), g.fillRect(w / 2 - 11, h / 2 - 11, 22, 22); }],
    neon: plate(150, 54, '#33453b', [['Γρηγόρης', 0.5, 'brush', 38, '#3fe070']]),
    blue: [130, 110, (g, w, h) => { ground(g, w, h, '#33507e'); for (let k = 0; k < 4; k++) { (g.fillStyle = '#26406a'), g.fillRect(k * 32.5, 0, 3, h), (g.fillStyle = '#41639a'); for (let y = 6; y < h; y += 7) g.fillRect(k * 32.5 + 7, y, 20, 3); } }], leaf: [20, 60, (g, w, h) => { ground(g, w, h, '#34587c'), (g.fillStyle = '#27456a'); for (let y = 5; y < h; y += 7) g.fillRect(3, y, 14, 3); }],
  },
  hedges: [['S', 0.5, 1.7, 0.7, 0.7], ['S', 3.5, 4.1, 0.7, 1]],
  glows: [['S', 2.2, 1.4, 2.8, 2.2, 1.9, 1.7], ['S', 10.2, 1.5, 3, 2.2, 1.9, 1.9], ['E', 2.7, 1.5, 3, 2.2, 1.9, 1.7]],
};
export const PORTRAITS = { '24_28': { 29391: silenzio, 29390: rosa } };
