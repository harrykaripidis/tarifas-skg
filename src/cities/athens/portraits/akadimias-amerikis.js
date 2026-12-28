// Ακαδημίας with Αμερικής and Λυκαβηττού, measured on panoramas of August 2022 and photographs of October 2023 and November 2026 (Mapillary 493438672365002, 2096745773830914, 1702041583504663, 630911142023426,
// 503129971811897, 500322884909296, 173587102476016, 1102586400707220, 1363453264528895, 1138338255330711; trees, railings and the glass front of the offices on 1159437578311385, 516335317168582, 191649676585772, 1400119290410759). The awnings of the northern corner were green until 2022: the photograph of 2023 has them navy, with no name.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [148, -380], FRENCH = 3, SASH = 18, BAND = 6, IRON = 0x2b2a29;
const range = (n) => Array.from({ length: n }, (_, k) => k);
const long = (ring, i) => { const [a, b] = [ring[i], ring[(i + 1) % ring.length]]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
/** How much wall the pictures of the shader have round the glass, at the side, below and above: a pane has to be so much larger than its window. */
const ROUND = { [SASH]: [0.06, 0.075, 0.11], [FRENCH]: [0.1, 0, 0.12] };
/** A window in a frame of plaster or stone. */
const framed = (list, edge, col, layer = SASH, out = 0) => {
  const [side, low, high] = ROUND[layer] || [0, 0, 0], all = list.map(([f, c, w, y0, y1]) => { const W = w / (1 - 2 * side) / 2, H = (y1 - y0) / (1 - low - high); return [f, c - W, c + W, y0 - low * H, y1 + high * H]; });
  return { boxes: all.map(([f, a, z, y0, y1]) => [f, a - edge, z + edge, y0 - edge, y1 + edge, out, out + 0.07, col]), panes: all.map((w) => [...w, out + 0.1, layer]) };
};
const shutter = (tag, ink = '#26282a') => [200, 170, (g, w, h) => {
  ground(g, w, h, '#77756f'); for (let y = 0; y < h; y += 8) (g.fillStyle = '#54524e'), g.fillRect(0, y, w, 3);
  if (tag) (g.strokeStyle = ink), (g.lineWidth = 5), (g.lineCap = 'round'), g.beginPath(), tag.forEach(([x, y], k) => (k ? g.quadraticCurveTo((tag[k - 1][0] + 0.06) * w, (y - 0.14) * h, x * w, y * h) : g.moveTo(x * w, y * h))), g.stroke();
}];

// --- west: the flats with the round corner, over the clothes shop ---
const TAN = 0xc2ab8c, TRIM = 0xd5cbb9, CLAD = 0xb29070, MARBLE = 0xd9d5cb, R = 3.4, BEND = 4;
/** The house with its corner rounded: the walls of the bend follow the first front, from its left end on. */
const rounded = (ring, i, r, n) => {
  const [C, A, B] = [ring[i], ring[i - 1], ring[i + 1]], unit = (P) => { const l = Math.hypot(P[0] - C[0], P[1] - C[1]); return [(P[0] - C[0]) / l, (P[1] - C[1]) / l]; }, a = unit(A), b = unit(B);
  return [...ring.slice(0, i), ...range(n + 1).map((k) => { const t = (k * Math.PI) / 2 / n; return [0, 1].map((q) => C[q] + r * (a[q] + b[q] - b[q] * Math.cos(t) - a[q] * Math.sin(t))).concat(1); }), ...ring.slice(i + 1)];
};
const roundRing = rounded([[-21, -17.8, 1], [-9.3, -0.4, 1], [-25.9, 10.5, 0], [-37.5, -6.9, 0]], 1, R, BEND), PK = long(roundRing, 0), PM = long(roundRing, BEND + 1), PC = long(roundRing, 1);
const curve = range(BEND).map((k) => `c${BEND - k}`), T = Math.tan(Math.PI / 4 / BEND), GF = 5, FH = 3.4, up = (k) => GF + (k - 1) * FH;
const pWin = framed(range(4).flatMap((k) => [['K', 1.3], ['K', 10], ['M', 7.5]].map(([f, c]) => [f, c, 1.6, up(k + 1) + 0.95, up(k + 1) + 2.45])), 0.14, TRIM);
const pDoor = framed(range(4).flatMap((k) => [['K', 4.4], ['K', 6.6], ['K', 13.2], ['K', 15.2], ['M', 1.2], ['M', 3.2], ['M', 12.3]].map(([f, c]) => [f, c, 1.4, up(k + 1) + 0.1, up(k + 1) + 2.45])), 0.12, TRIM, FRENCH);
const LOGGIA = [['K', 2.8, 8.1], ['K', 11.9, 16.3], ['M', 0, 4.4]];
const playboy = {
  name: 'akadimias-amerikis playboy', at: AT, seed: 30385, levels: 5, gf: GF, fh: FH, back: 0, first: 99, style: 5, paint: TAN,
  ring: roundRing, frames: { K: { wall: 0 }, M: { wall: BEND + 1 }, ...Object.fromEntries(range(BEND).map((k) => [`c${k + 1}`, { wall: k + 1 }])) },
  storeys: { 0: [[2.8, 'blind'], [8.1, 'blind', { tint: 0x9c8c76 }], [11.9, 'blind'], [16.3, 'blind', { tint: 0x9c8c76 }], [PK, 'blind']], [BEND + 1]: [[4.4, 'blind', { tint: 0x9c8c76 }], [PM, 'blind']], ...Object.fromEntries(range(BEND).map((k) => [k + 1, [[PC, 'blind']]])) },
  plain: [['K', 0, null, -0.8, GF, 0, CLAD], ['M', 0, null, -0.8, GF, 0, CLAD], ...curve.map((f) => [f, 0, null, -0.8, GF, 0, CLAD])],
  panes: [
    ...pWin.panes, ...pDoor.panes, ...range(4).flatMap((k) => curve.map((f) => [f, 0.12, PC - 0.12, up(k + 1) + 0.35, up(k + 1) + 2.4, 0.04, SASH])),
    ...curve.map((f) => [f, 0, PC, 1.35, 3.55, 0.1, SHOP, CLOTHES]), ['M', PM - 1.6, PM, 1.35, 3.55, 0.1, BIG, CLOTHES], ['K', 2.2, 4.5, 1.25, 3.6, 0.1, BIG, CLOTHES], ['M', 7.3, 10.6, 1.9, 3.6, 0.1, BIG, CLOTHES],
    ['K', 5.9, 7.7, 0.15, 3.1, 0.04, DOOR], ['M', 0.3, 4.4, 0, 1, 0.09, BIG, CLOTHES], ['M', 8.6, 10.6, 0, 0.95, 0.09, SHOP, CLOTHES], ['M', 11.4, 13.9, 0, 0.95, 0.09, SHOP, CLOTHES],
  ],
  boxes: [
    ...pWin.boxes, ...pDoor.boxes, ['K', 2.06, 4.64, 1.1, 3.74, 0, 0.08, 0x3a332c], ['M', 7.16, 10.74, 1.76, 3.74, 0, 0.08, 0x3a332c], ['M', PM - 1.75, PM, 1.2, 3.7, 0, 0.08, 0x3a332c], ...curve.map((f) => [f, 0, PC, 1.2, 3.7, 0, 0.08, 0x3a332c]),
    ...[['K', PK], ['M', PM], ...curve.map((f) => [f, PC])].flatMap(([f, l]) => (f === 'K' ? [[0, 5.4], [8.4, l]] : [[0, l]]).map(([a, z]) => [f, a, z, -0.8, 1.08, 0, 0.06, MARBLE])),
    // the way in, between two pillars
    ['K', 5.4, 5.85, -0.5, 3.6, 0, 0.14, 0x8e775f], ['K', 7.9, 8.4, -0.5, 3.6, 0, 0.14, 0x8e775f], ['K', 5.4, 8.4, 3.4, 3.7, 0, 0.16, 0x8e775f],
    ...[['K', PK], ['M', PM], ...curve.map((f) => [f, PC])].flatMap(([f, l]) => [[f, 0, l, 4.75, 5, 0, 0.2, TRIM], [f, 0, l, 18.35, 18.65, 0, 0.55, TRIM]]), ...range(22).map((k) => ['K', 0.3 + k * 0.8, 0.5 + k * 0.8, 18.1, 18.35, 0, 0.35, TRIM]), ...range(20).map((k) => ['M', 0.3 + k * 0.8, 0.5 + k * 0.8, 18.1, 18.35, 0, 0.35, TRIM]),
    ...range(4).flatMap((k) => LOGGIA.flatMap(([f, a, z]) => [[f, a, z, up(k + 1) - 0.2, up(k + 1) + 0.1, 0, 0.95, 0xb5a48c], [f, a, z, up(k + 1) + 0.85, up(k + 1) + 1, 0.78, 0.98, TRIM], ...[a, (a + z) / 2 - 0.13, z - 0.26].map((u) => [f, u, u + 0.26, up(k + 1) + 0.1, up(k + 1) + 0.85, 0.8, 0.96, 0xb5a48c])])),
    ...range(4).flatMap((k) => [['M', 11], ['M', 14]].map(([f, u]) => [f, u, u + 0.26, up(k + 1) + 0.1, up(k + 1) + 0.85, 0.96, 1.1, 0xb5a48c])),
    ...[8.6, 12, 15.4].map((y) => ['M', 9.6, 10.3, y, y + 0.5, 0, 0.38, 0xe2e0da]), ['K', 8.35, 8.85, 12.3, 12.8, 0, 0.35, 0xe2e0da], ['K', 9.7, 11.7, 0.1, 0.85, 0.02, 0.08, 0x3b3d40], ['K', 13.9, 15.9, 0.1, 0.85, 0.02, 0.08, 0x3b3d40], ['K', 2.6, 4, 0.1, 0.8, 0.02, 0.08, 0x2a2b2d],
  ],
  rails: range(4).flatMap((k) => [...LOGGIA.map(([f, a, z]) => [f, a + 0.05, z - 0.05, up(k + 1) + 0.1, 0.78, 0.88, 'ornate', 0x4a443c]), ...curve.map((f) => [f, -T, PC + T, up(k + 1) + 0.1, 0.78, 1.02, 'ornate', 0x4a443c]), ['M', 10.8, PM + T, up(k + 1) + 0.1, 0.78, 1.02, 'ornate', 0x4a443c]]).concat([['K', 2.3, 6.4, -0.1, 0.95, 1.8, 'bars', IRON], ['K', 9.8, PK, -0.1, 0.95, 1.8, 'bars', IRON]]),
  street: [['mulberry', 'K', 9.2, 1.5, 1.15], ['mulberry', 'K', PK - 0.6, 1.5, 1.1], ['lamp', 'K', 6.9, 1.5], ['orange', 'M', 6.4, 1.5, 1]],
  sweeps: range(4).flatMap((k) => { const y = up(k + 1), path = [['M', 10.7], ['M'], ...curve.map((f) => [f])]; return [{ path, col: 0xbcab93, profile: [[0, y - 0.22], [1, y - 0.22], [1.12, y - 0.05], [1.12, y + 0.1], [0, y + 0.1]] }, { path, col: TRIM, profile: [[0.94, y + 0.85], [1.14, y + 0.85], [1.14, y + 1], [0.94, y + 1], [0.94, y + 0.85]] }]; }),
  boards: [
    ['K', 0.15, 1.9, 2.75, 3.15, 0.08, 'playboy', 0.35], ['M', 0.4, 3.9, 2.6, 3.55, 0.08, 'playboy', 0.35], ['M', 4.9, 5.7, 0.5, 1, 0.1, 'small'], ['K', 0.6, 1.9, 0.1, 0.8, 0.1, 'small'],
    ['K', 9.4, 12.2, 1.1, 3.55, 0.05, 'paper'], ['K', 13.7, 15.9, 1.1, 3.5, 0.05, 'paper'], ['K', 12.45, 13.45, 0.9, 3.7, 0.12, 'down'], ['K', -0.3, 1.25, 4.72, 5.62, 1.2, 'oval'], ['M', -0.1, 1.45, 5.05, 5.95, 1.04, 'oval'],
  ],
  pictures: {
    playboy: plate(400, 92, '#191512', [['PLAYBOY', 0.53, 'slab', 66, '#d19a5e']]), small: plate(110, 66, '#17181a', [['PLAYBOY', 0.5, 'slab', 18, '#d8d4cc']]),
    // the windows of a shop that has left: brown paper, and small bills along the sill
    paper: [260, 220, (g, w, h) => { ground(g, w, h, '#1f1b18'), (g.fillStyle = '#8a7350'), g.fillRect(8, 8, w - 16, h - 16), (g.fillStyle = 'rgba(255,230,180,.12)'), g.fillRect(8, 8, w * 0.4, h - 16); ['#d9d4c9', '#b5477c', '#3b5f9a', '#c9c3b6', '#d06f92', '#38362f', '#caa23a'].forEach((c, k) => ((g.fillStyle = c), g.fillRect(16 + k * 33, h * 0.74 + (k % 2) * 4, 28, 36))); }],
    down: [100, 280, (g, w, h) => { ground(g, w, h, '#1b1517'); (g.fillStyle = '#6e1f26'); for (let k = 0; k < 5; k++) g.fillRect(w * 0.36, h * (0.18 + k * 0.15), w * 0.3, 5), g.fillRect(w * 0.36, h * (0.18 + k * 0.15), 6, 26), k % 2 && g.fillRect(w * 0.6, h * (0.18 + k * 0.15), 6, 26); }],
    // an oval of a tailor or a hairdresser on the first floor, in letters that no photograph lets one read
    oval: [180, 104, (g, w, h) => { ground(g, w, h, '#b5a48c'), (g.fillStyle = '#e9e8e4'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.48, h * 0.45, 0, 0, 7), g.fill(), (g.strokeStyle = '#6d6f73'), (g.lineWidth = 5), g.stroke(), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.22, h * 0.36), g.lineTo(w * 0.42, h * 0.32), g.moveTo(w * 0.33, h * 0.33), g.quadraticCurveTo(w * 0.36, h * 0.7, w * 0.24, h * 0.64); for (let k = 0; k < 4; k++) g.moveTo(w * (0.42 + k * 0.1), h * 0.6), g.quadraticCurveTo(w * (0.46 + k * 0.1), h * 0.36, w * (0.5 + k * 0.1), h * 0.6); g.stroke(); }],
  },
  glows: [['M', 14, 1.4, 3, 2.3, 2, 1.6], ['K', 2, 1.4, 3, 2.2, 2, 1.7]],
};

// --- south: the offices on pillars, with their ribbons of windows ---
const PANEL = 0xd8cdc3, CEMENT = 0xb5aa9a, officeRing = [[-2.9, 36.4, 2], [-6.2, 31.5, 2], [-8.2, 32.8, 0], [-18.2, 17.5, 1], [-5.05, 8.9, 1], [8.1, 29.3, 0]], OM = long(officeRing, 3), OK = long(officeRing, 4), lift = (k) => 5.1 + (k - 1) * 3.05;
const offices = {
  name: 'akadimias-amerikis offices', at: AT, seed: 28999, levels: 7, gf: 5.1, fh: 3.05, back: 0, first: 99, style: 5, paint: PANEL,
  ring: officeRing,
  frames: { M: { wall: 3 }, K: { wall: 4 }, k: { wall: 4, from: [0, -3.5], to: [OK - 3.4, -3.5] }, m: { wall: 3, from: [3.5, -3.4], to: [OM, -3.4] }, left: { wall: 4, from: [0.05, 0], to: [0.05, -3.5] }, right: { wall: 3, from: [OM - 0.05, -3.4], to: [OM - 0.05, 0] } },
  storeys: { 3: [[OM, 'blind', { tint: 0xd9d6cf }]], 4: [[OK, 'blind']] },
  plain: [['k', 0, null, -0.8, 5.05, 0, 0x4b4640], ['m', 0, null, -0.8, 5.05, 0, 0x6b6258], ['left', 0, null, -0.8, 5.05, 0, 0xb9b4a8], ['right', 0, null, -0.8, 5.05, 0, CEMENT]],
  panes: [
    ...range(6).map((k) => ['K', 0.35, OK - 0.35, lift(k + 1) + (k ? 1.25 : 0.35), lift(k + 1) + 2.95, 0.03, BAND, 0, 8, k + 1]), ...range(6).flatMap((k) => [['M', 4.7, 8.3, lift(k + 1) + 1.2, lift(k + 1) + 2.9, 0.05, BAND, 0, 3, k + 1], ['M', 8.6, 11.6, lift(k + 1) + 1.2, lift(k + 1) + 2.9, 0.05, BAND, 0, 2, k + 1], ['M', 11.9, 15.4, lift(k + 1) + 1.2, lift(k + 1) + 2.9, 0.05, BAND, 0, 3, k + 1]]),
    ['left', 0.2, 3.1, 0, 2.9, 0.04, BIG, CLOTHES], ['k', 0.2, 2, 0, 2.5, 0.04, SHOP, CLOTHES], ['k', 0.2, 2, 3, 4.7, 0.04, BIG, CLOTHES], ['k', 2.3, 4.6, 3, 4.7, 0.04, BIG, OFFICE], ['k', 11.2, 12.6, 0, 2.5, 0.04, DOOR], ['k', 17.2, 20.4, 0, 2.6, 0.04, BIG, SMALL],
    ['m', 0.4, 4.6, 0.8, 3, 0.04, BIG, SMALL], ['m', 5.2, 8.2, 0, 4.4, 0.04, BIG, CLOTHES],
  ],
  boxes: [
    ...range(9).map((k) => ['K', Math.max(0, (k * OK) / 8 - 0.12), Math.min(OK, (k * OK) / 8 + 0.12), 5.1, 23.4, 0, 0.12, 0xe4dcd3]), ...range(6).map((k) => ['K', 0, OK, lift(k + 1) + 2.98, lift(k + 1) + 3.1, 0, 0.16, 0xc7bcb0]), ['K', 0, OK, 4.95, 5.35, 0, 0.3, 0xb9b0a5], ['M', 0, OM, 4.95, 5.2, 0, 0.1, 0xb9b0a5], ...range(6).map((k) => ['M', 4.5, OM - 0.1, lift(k + 1) + 1.1, lift(k + 1) + 3, 0, 0.02, 0x83929c]), ...[[5.2, 3], [10.6, 2], [9, 4], [12.4, 4], [10.6, 5]].map(([u, k]) => ['M', u, u + 0.75, lift(k) + 0.6, lift(k) + 1.15, 0, 0.42, 0xdfdcd5]),
    ...[[0.05, 0.8], [6.3, 7.1], [13, 14], [19.4, 20.3], [OK - 1, OK - 0.04]].map(([a, z]) => ['K', a, z, -0.8, 5, -0.9, -0.04, CEMENT]), ...[[5.9, 6.7], [12.6, 13.4]].map(([a, z]) => ['M', a, z, -0.8, 5, -0.9, -0.04, CEMENT]),
    // the coolers that hang from every window
    ...[[3.4, 2], [5, 4], [8.2, 1], [9.1, 1], [11.6, 3], [14.8, 1], [15.8, 2], [17.4, 5], [18.4, 5], [19.4, 5], [20.6, 4], [21.4, 4], [16.8, 3], [20.8, 2], [22.6, 1]].map(([u, k]) => ['K', u, u + 0.75, lift(k) + 0.55, lift(k) + 1.1, 0.1, 0.48, 0xdfdcd5]),
    ['k', 0, 4.8, 2.55, 2.95, 0, 0.12, 0xd6d0c4], ['k', 2.05, 2.25, 0, 5, 0, 0.12, 0xd6d0c4], ['k', 4.65, 4.85, 0, 5, 0, 0.12, 0xd6d0c4], ['k', 7.4, 12.9, 2.7, 3, 0, 0.35, 0x2b2a29], ['k', 16.8, 20.8, 2.75, 3.85, 0, 0.14, 0xd4c9b2],
    ['m', 0.1, 5, 3.1, 4.1, 0, 0.14, 0xc3b79f], ['m', 0.1, 5, 3.55, 3.62, 0.14, 0.16, 0x27406e], ['m', 0.3, 4.7, 0, 0.75, 0, 0.12, 0x6f5b49], ['m', 5, 5.2, 0, 4.6, 0, 0.12, 0x2a2421], ['m', 8.2, 8.4, 0, 4.6, 0, 0.12, 0x2a2421], ['K', OK - 0.55, OK - 0.4, 2.8, 3.7, -0.04, 0.5, 0x1f8a52],
  ],
  floors: [['K', [[0, 0], [OK, 0], [OK, -3.5], [0, -3.5]], 5.02, false, 0x8b7f73], ['M', [[3.5, 0], [OM, 0], [OM, -3.4], [3.5, -3.4]], 5, false, 0x8b7f73]],
  street: [['mulberry', 'K', 1.4, 2.8, 1.2], ['mulberry', 'K', 17, 2.8, 1.25], ['cabinet', 'K', OK - 2.6, 2.6], ...range(9).map((k) => ['bollard', 'M', 4.6 + k * 1.3, 2])],
  boards: [
    ['left', 0.15, 3.3, 3.2, 4.6, 0.05, 'hats', 0.3], ['k', 0.3, 4.5, 2.58, 2.92, 0.14, 'grey'], ['k', 2.3, 4.6, 0, 2.5, 0.05, 'scrawled'], ['k', 4.95, 7.2, 0, 2.6, 0.05, 'mural'], ['k', 7.5, 11, 0, 2.65, 0.05, 'shutter'], ['k', 7.6, 12.6, 3.1, 4.1, 0.05, 'gold', 0.2], ['k', 13.4, 16.6, 0, 2.7, 0.05, 'shutter'],
    ['K', 13.2, 13.8, 1.7, 3.6, 0, 'agora', 0.3], ['k', 18.2, 19.4, 2.85, 3.75, 0.16, 'tile'], ['m', 1.8, 2.9, 3.15, 4.05, 0.18, 'tile'], ['m', 5.3, 8.1, 2.9, 3.7, 0.06, 'urban', 0.3], ['m', 8.6, 11.8, 0, 2.8, 0.05, 'scrawled'], ['M', 6, 6.65, 0.5, 2.1, 0, 'tag'], ['M', 4.5, 15.5, 5.25, 6.15, 0.14, 'insurers'],
  ],
  pictures: {
    shutter: shutter(), scrawled: shutter([[0.15, 0.6], [0.27, 0.72], [0.33, 0.5], [0.45, 0.7], [0.5, 0.52], [0.63, 0.7], [0.7, 0.5], [0.86, 0.66]]),
    hats: [350, 156, (g, w, h) => { ground(g, w, h, '#3fae8f'), (g.fillStyle = '#f0c21f'), g.beginPath(), g.ellipse(w / 2, h * 0.42, 92, 19, 0, 0, 7), g.fill(), g.beginPath(), g.ellipse(w / 2, h * 0.27, 50, 31, 0, Math.PI, 0), g.fill(), g.fillRect(w / 2 - 50, h * 0.26, 100, 20), (g.fillStyle = '#c0392b'), g.fillRect(w / 2 - 51, h * 0.34, 102, 8), says(g, 'HAT SHOP', w / 2, h * 0.7, 300, 'slab', 40, '#2a2320'), (g.fillStyle = '#2a2320'), g.fillRect(w * 0.1, h * 0.88, w * 0.8, 4); }],
    grey: [360, 30, (g, w, h) => { ground(g, w, h, '#d6d0c4'), (g.fillStyle = '#5b5750'); for (let k = 0; k < 11; k++) g.fillRect(14 + k * 24, 9, 16, 12); }],
    // two shapes of no animal, sprayed on blue slats
    mural: [220, 250, (g, w, h) => { ground(g, w, h, '#4f7371'); for (let y = 0; y < h; y += 8) (g.fillStyle = '#3d5a59'), g.fillRect(0, y, w, 3); for (const [x, y, a, c] of [[0.24, 0.4, 0.3, '#1b1a1f'], [0.74, 0.62, -0.4, '#7c2430']]) (g.fillStyle = c), g.beginPath(), g.ellipse(w * x, h * y, 42, 88, a, 0, 7), g.fill(), (g.fillStyle = '#cfc9bd'), g.beginPath(), g.arc(w * x, h * (y - 0.12), 9, 0, 7), g.fill(), g.beginPath(), g.arc(w * x + 14, h * (y + 0.1), 6, 0, 7), g.fill(); }],
    gold: [420, 84, (g, w, h) => { ground(g, w, h, '#2f2a24'), says(g, 'gold4more', w * 0.4, h * 0.5, 260, 'soft', 40, '#c99b3a'); }],
    agora: [64, 200, (g, w, h) => { ground(g, w, h, '#17181b'); [...'ΑΓΟΡΑ'].forEach((c, k) => says(g, c, w / 2, 26 + k * 37, 40, 'plain', 32, '#ecebe6')); }],
    tile: [110, 90, (g, w, h) => { ground(g, w, h, '#1d2024'), (g.strokeStyle = '#7fb0dc'), (g.lineWidth = 6), g.beginPath(), g.arc(w * 0.46, h * 0.46, 20, 0.6, 5), g.stroke(), g.beginPath(), g.arc(w * 0.58, h * 0.4, 13, 3.6, 7.6), g.stroke(); }],
    // the firm on this band is called after a person: only its trade is written
    insurers: plate(660, 54, '#4f8fa8', [['ΜΕΣΙΤΕΣ ΑΣΦΑΛΙΣΕΩΝ', 0.54, 'plain', 34, '#e6eef0']]),
    urban: plate(280, 80, '#1f2a24', [['URBAN', 0.52, 'plain', 56, '#a9d3bd']]),
    tag: [70, 170, (g, w, h) => { ground(g, w, h, '#a89d8e'), (g.strokeStyle = '#25262a'), (g.lineWidth = 6), (g.lineCap = 'round'), g.beginPath(), g.moveTo(14, 26), g.bezierCurveTo(70, 10, -6, 74, 44, 66), g.bezierCurveTo(8, 96, 74, 88, 30, 120), g.lineTo(56, 104), g.lineTo(40, 148), g.stroke(); }],
  },
  glows: [['K', 2, -1.6, 3, 2.5, 2.1, 1.4], ['M', 6, -1.4, 3.4, 2.2, 2.1, 1.9], ['K', 18.5, -1.6, 3, 2.1, 2, 1.9]],
};

// --- east: the old house of Derma Pro, with its deep eaves ---
const CREAM = 0xcdc8b8, PALE = 0xe0dccf, EAVES = 0xd6cfbd, dermaRing = [[35.1, -18.7, 0], [44.6, -4.3, 0], [18.4, 12.8, 1], [8.9, -1.5, 1]], DK = long(dermaRing, 2), DL = long(dermaRing, 3), SIDE = 7, story = (k) => 3.9 + (k - 1) * 3.4;
const COLS = [['K', 3.1, 1.5], ['K', 6.9, 1.05], ['K', 8.6, 1.05], ['K', 10.3, 1.05], ['K', 14.1, 1.5], ['L', 28.9, 1.5], ['L', 24.3, 1.1], ['L', 22.6, 1.1], ['L', 20.9, 1.1], ['L', 16, 1.1], ['L', 14.3, 1.1], ['L', 12.6, 1.1], ['L', 9, 1.2]];
const dWin = framed(COLS.flatMap(([f, c, w]) => [[f, c, w, story(1) + 0.5, story(1) + 2.6], [f, c, w, story(2) + 0.5, story(2) + 2.7], [f, c, w, story(3) + 0.12, story(3) + 2.6], [f, c, w, story(4) + 0.12, story(4) + 2.2]]), 0.16, PALE);
const dDeck = [3, 4].flatMap((k) => [['K', 5.6, 11.6], ['L', 11.2, 17.4], ['L', 19.5, 25.7]].map(([f, a, z]) => [f, a, z, story(k)]));
const derma = {
  name: 'akadimias-amerikis derma', at: AT, seed: 32728, levels: 5, gf: 3.9, fh: 3.4, back: 0, first: 99, style: 5, paint: CREAM,
  ring: dermaRing, frames: { K: { wall: 2 }, L: { wall: 3 } },
  storeys: { 2: [[DK, 'blind']], 3: [[SIDE, 'blind', { tint: 0x8f867a }], [DL, 'blind']] },
  plain: [['K', 0, null, -0.8, 3.9, 0, 0xbdbbb0], ['L', SIDE, null, -0.8, 3.9, 0, 0xbdbbb0], ['L', 0, SIDE, -0.8, 3.9, 0, 0x8f867a]],
  panes: [
    ...dWin.panes, ...[[2, 4.1], [6.3, 7.5], [9.7, 10.9], [13.2, 15.4]].map(([a, z]) => ['K', a, z, 1.15, 2.6, 0.06, BIG, OFFICE]), ['K', 8.05, 9.15, 0, 2.7, 0.06, DOOR], ...[8.4, 12, 14.6, 20.4, 23, 28].map((u) => ['L', u, u + 1.5, 1.2, 2.5, 0.06, SASH]), ['L', 17.6, 19, 0, 2.8, 0.06, DOOR],
    ...range(4).flatMap((k) => [['L', 0.6, 2.2, story(k + 1) + 0.9, story(k + 1) + 2.4, 0.04, SASH], ['L', 3.4, 5, story(k + 1) + 0.1, story(k + 1) + 2.4, 0.04, FRENCH]]), ['L', 0.5, 3, 0.2, 2.8, 0.04, BIG, SMALL], ['L', 4, 5.2, 0, 2.7, 0.04, DOOR],
  ],
  boxes: [
    // the first floor is laid in courses, the ground floor painted over
    ...[['K', 0, DK], ['L', SIDE, DL]].flatMap(([f, a, z]) => [...range(8).map((k) => [f, a, z, 3.98 + k * 0.42, 4.34 + k * 0.42, 0, 0.045, 0xc6c1b1]), [f, a, z, 3.6, 3.92, 0, 0.18, PALE], [f, a, z, 7.25, 7.5, 0, 0.16, PALE], [f, a, z, 14, 14.12, 0, 0.12, PALE], [f, a, z, 16.9, 17.3, 0, 0.45, EAVES], [f, a, z, 17.3, 17.65, 0, 1.35, EAVES]]),
    ['K', DK, DK + 1.35, 17.3, 17.65, -0.5, 1.35, EAVES], ['K', -1.35, 0, 17.3, 17.65, -0.5, 1.35, EAVES], ...range(17).map((k) => ['K', 0.3 + k, 0.5 + k, 17.05, 17.3, 0.45, 1.25, PALE]), ...range(24).map((k) => ['L', SIDE + 0.3 + k, SIDE + 0.5 + k, 17.05, 17.3, 0.45, 1.25, PALE]),
    ...dWin.boxes, ...[['K', 0, 0.7], ['K', 5, 5.3], ['K', 11.9, 12.2], ['K', DK - 0.7, DK], ['L', 26.2, 26.7], ['L', DL - 0.7, DL], ['L', 18.2, 18.8], ['L', 10.4, 10.8], ['L', SIDE, SIDE + 0.5]].map(([f, a, z]) => [f, a, z, 7.5, 16.9, 0, 0.14, PALE]),
    ...dDeck.flatMap(([f, a, z, y]) => [[f, a, z, y - 0.22, y, 0, 1.25, PALE], ...range(4).map((k) => [f, a + 0.3 + (k * (z - a - 0.9)) / 3, a + 0.6 + (k * (z - a - 0.9)) / 3, y - 0.75, y - 0.22, 0, 0.95, 0xc9c3b2])]),
    ...[['K', 2.1, 4.1], ['K', 13.1, 15.1], ['L', 27.9, 29.9]].map(([f, a, z]) => [f, a, z, 13.3, 13.9, 0, 0.5, PALE]), ...range(4).map((k) => ['L', 3, 6.6, story(k + 1) - 0.15, story(k + 1) + 0.05, 0, 1.1, 0xa79d8f]), ['L', 0, SIDE, 17.2, 17.5, 0, 0.3, 0xa79d8f], ['K', 7.7, 7.85, 2.5, 2.8, 0, 0.16, 0x2a2b2d], ['K', 9.35, 9.5, 2.5, 2.8, 0, 0.16, 0x2a2b2d],
  ],
  rails: [...dDeck.map(([f, a, z, y]) => [f, a + 0.05, z - 0.05, y, 0.95, 1.18, 'ornate', 0xb9b6ac]), ...range(4).map((k) => ['L', 3.05, 6.55, story(k + 1) + 0.05, 0.95, 1.05, 'bars', 0x4a4743]), // the pavement falls towards Λυκαβηττού, a railing is level: so it goes down in steps
    ['K', 1, 6, -0.9, 0.95, 1.9, 'bars', IRON], ['K', 6, 11, -0.75, 0.95, 1.9, 'bars', IRON], ['K', 11, 16, -0.6, 0.95, 1.9, 'bars', IRON]],
  street: [['mulberry', 'K', 2.1, 1.6, 1.25], ['mulberry', 'K', 12.3, 1.6, 1.25], ['mulberry', 'L', 3.8, 1.5, 0.75], ['mulberry', 'L', 11.2, 1.5, 0.75], ['orange', 'L', 16.7, 1.5, 1]],
  boards: [['K', 4.5, 5.95, 1.5, 2.75, 0.07, 'derma', 0.25], ['K', 11.4, 12.85, 1.5, 2.75, 0.07, 'derma', 0.25]],
  pictures: { derma: [180, 150, (g, w, h) => { ground(g, w, h, '#1f2529'), (g.strokeStyle = '#8f9ba0'), g.strokeRect(4, 4, w - 8, h - 8), says(g, 'derma pro', w * 0.48, h * 0.58, 150, 'soft', 32, '#aebbc0'), (g.lineWidth = 5), g.beginPath(), g.arc(w * 0.76, h * 0.3, 15, -1.9, 1.5), g.stroke(); }] },
  glows: [['K', 5, 1.2, 3, 2, 2, 1.9], ['K', 12, 1.2, 3, 2, 2, 1.9]],
};

// --- north: the brown flats, with navy awnings on a white corner ---
const SOOT = 0x8f8477, DEEP = 0x776c60, HONEY = 0xbfa36f, NAVY = 0x1d2c58, navyRing = [[10.2, -40.7, 2], [22.6, -21.8, 1], [4.9, -10.2, 1], [-7.5, -29.1, 2]], NL = long(navyRing, 1), NK = long(navyRing, 2), rise = (k) => 4 + (k - 1) * 3.1;
const nWin = framed([...range(5).flatMap((k) => [['K', 2.9], ['K', 18.5], ['L', 3.5], ['L', 13.8]].map(([f, c]) => [f, c, 1.7, rise(k + 1) + 0.9, rise(k + 1) + 2.35])), ...[['K', 6.6], ['K', 9.4], ['K', 13.6], ['L', 8], ['L', 17.8]].map(([f, c]) => [f, c, 1.5, rise(1) + 0.9, rise(1) + 2.35])], 0.1, 0xb3a898);
const NLOG = [['K', 4.8, 10], ['K', 10.4, 15.6], ['L', 6.2, 12], ['L', 15.6, 20.4]], navy = {
  name: 'akadimias-amerikis navy', at: AT, seed: 1507, levels: 6, gf: 4, fh: 3.1, back: 0, first: 99, style: 5, paint: SOOT,
  ring: navyRing, frames: { L: { wall: 1 }, K: { wall: 2 } },
  storeys: { 1: [[6.2, 'blind'], [12, 'blind', { tint: DEEP }], [15.6, 'blind'], [20.4, 'blind', { tint: DEEP }], [NL, 'blind']], 2: [[4.8, 'blind'], [10, 'blind', { tint: DEEP }], [10.4, 'blind'], [15.6, 'blind', { tint: DEEP }], [NK, 'blind']] },
  plain: [['K', 0, 10.9, -0.8, 4, 0, DEEP], ['K', 10.9, null, -0.8, 4, 0, 0xe6e4de], ['L', 0, 6.2, -0.8, 4, 0, 0xe6e4de], ['L', 6.2, null, -0.8, 4, 0, HONEY]],
  panes: [
    ...nWin.panes, ...range(4).flatMap((k) => NLOG.flatMap(([f, a, z]) => [[f, a + 0.6, a + 2, rise(k + 2) + 0.05, rise(k + 2) + 2.35, 0.04, FRENCH], [f, z - 2.1, z - 0.7, rise(k + 2) + 0.05, rise(k + 2) + 2.35, 0.04, FRENCH]])),
    ['K', 11.8, 16.3, 0.55, 2.75, 0.06, BIG, SMALL], ['K', 17.7, 21.2, 0.35, 2.7, 0.06, BIG, CLOTHES], ['L', 1.1, 5.5, 0.35, 2.7, 0.06, BIG, CLOTHES], ['L', 6.8, 9.4, 0.4, 2.7, 0.06, BIG, CLOTHES], ['L', 10.2, 12.9, 0.5, 2.3, 0.06, BIG, OFFICE], ['L', 13.8, 15.2, 0, 2.6, 0.06, DOOR], ['L', 16.2, 20.1, 0.4, 2.8, 0.06, BIG, OFFICE], ['K', 7.2, 9.3, 0, 2.7, 0.03, DOOR],
  ],
  boxes: [
    ...nWin.boxes, ...range(4).flatMap((k) => NLOG.flatMap(([f, a, z]) => [[f, a, z, rise(k + 2) - 0.17, rise(k + 2) + 0.03, 0, 1.05, 0x9c9184], [f, a - 0.18, a, rise(k + 2) - 0.17, rise(k + 2) + 2.9, 0, 0.5, SOOT], [f, z, z + 0.18, rise(k + 2) - 0.17, rise(k + 2) + 2.9, 0, 0.5, SOOT]])), ['K', 0, NK, 19.3, 19.65, 0, 0.4, 0xa3988b], ['L', 0, NL, 19.3, 19.65, 0, 0.4, 0xa3988b], ['K', 1, NK - 1, 19.65, 20.6, -1.6, -1.5, 0xe0dcd3],
    // pillars in black and white on both sides of a shutter, then the way in and the white shop
    ...[[0.05, 0.75], [5, 5.85]].flatMap(([a, z]) => [['K', a, z, -0.7, 3.5, 0, 0.14, 0xe3e0d8], ...range(5).map((k) => ['K', a - 0.01, z + 0.01, 0.45 + k * 0.6, 0.55 + k * 0.6, 0, 0.16, 0x1d1c1d])]), ['K', 0.75, 5, 2.9, 3.5, 0, 0.12, 0x1d1b1b],
    ...[[6, 6.25], [10.35, 10.6]].map(([a, z]) => ['K', a, z, -0.3, 3.3, 0, 0.2, 0xbdb1a0]), ['K', 6, 10.6, 3.05, 3.3, 0, 0.22, 0xbdb1a0], ['K', 16.95, 17.05, -0.6, 4, 0, 0.12, 0xd2cfc6], ['K', 11.7, 16.4, 0.42, 0.55, 0, 0.16, 0x2b2c2e], ['L', 6.1, 6.2, -0.5, 4, 0, 0.1, 0xa08a62], ['L', 6.2, NL, 3.55, 3.64, 0.5, 0.58, 0x3a3630], ['L', 6.2, NL, 3.3, 3.38, 0.5, 0.58, 0x3a3630], ...range(9).map((k) => ['L', 6.4 + k * 1.8, 6.5 + k * 1.8, 3.3, 3.64, 0, 0.58, 0x3a3630]),
    ...[16.2, 17.1, 18].map((u) => ['K', u, u + 0.78, 4.1, 4.65, 0, 0.4, 0xdedbd4]), ['K', 13, 13.75, 4.15, 4.7, 0, 0.4, 0xdedbd4], ['L', 6.8, 7.6, 4.2, 4.75, 0, 0.4, 0xdedbd4], ...[10, 13.1, 16.2].flatMap((y, k) => [['K', 5 + k * 0.4, 5.7 + k * 0.4, y, y + 0.5, 0.1, 0.45, 0xdedbd4], ['K', 12.6, 13.3, y + 0.4, y + 0.9, 0.05, 0.4, 0xdedbd4]]), ['L', 0.15, 0.75, 1.2, 1.95, 0, 0.05, 0x8a5a3a],
  ],
  cloths: [['K', 17.5, 21.6, 3.55, 1.05, 0.65, NAVY], ['L', 0.9, 5.8, 3.55, 1.05, 0.65, NAVY], ['K', 5, 9.8, 16.1, 0.95, 0.35, 0x3f5f50]],
  rails: range(4).flatMap((k) => NLOG.map(([f, a, z]) => [f, a + 0.02, z - 0.02, rise(k + 2) + 0.03, 0.95, 1, 'bars', 0xc6bfb3])).concat([['K', 3.9, 9.5, -0.65, 0.95, 2.1, 'bars', IRON], ['K', 9.5, 15.8, -0.5, 0.95, 2.1, 'bars', IRON]]),
  street: [['clear', 'K', 6.2, 1.8, 1.5, 'tree'], ['mulberry', 'K', 3.3, 1.7, 1.1], ['mulberry', 'K', 9.8, 1.7, 1.2], ['lamp', 'K', 11.6, 1.7], ['mulberry', 'L', 5.6, 1.8, 0.9], ['mulberry', 'L', 12.6, 1.8, 1]],
  boards: [['K', 0.85, 4.9, 0, 2.88, 0.05, 'mural'], ['K', 13.2, 15.1, 2.85, 3.85, 0.05, 'michalelis', 0.3], ['K', 10.9, 11.7, 4.1, 4.8, 0.6, 'fitness', 0.2], ['L', 10.2, 12.9, 2.32, 2.85, 0.07, 'dim']],
  pictures: {
    // fat letters of no alphabet, grey on red
    mural: [340, 240, (g, w, h) => { ground(g, w, h, '#2b2626'); (g.fillStyle = '#a8392b'), g.fillRect(8, h * 0.4, w - 16, h * 0.58), (g.fillStyle = '#d8832e'), g.fillRect(20, h * 0.45, w - 40, h * 0.48), (g.fillStyle = '#8b8a86'); for (const [x, y, a, b] of [[0.08, 0.5, 0.17, 0.12], [0.08, 0.5, 0.06, 0.4], [0.08, 0.78, 0.2, 0.12], [0.33, 0.5, 0.06, 0.4], [0.33, 0.62, 0.22, 0.1], [0.5, 0.5, 0.06, 0.4], [0.64, 0.5, 0.26, 0.12], [0.74, 0.5, 0.07, 0.4], [0.64, 0.8, 0.28, 0.1]]) g.fillRect(w * x, h * y, w * a, h * b); for (let y = 0; y < h; y += 8) (g.fillStyle = 'rgba(0,0,0,.28)'), g.fillRect(0, y, w, 3); }],
    michalelis: [210, 110, (g, w, h) => { ground(g, w, h, '#17171a'), (g.strokeStyle = '#d9d7d0'), (g.lineWidth = 3); for (const a of [-0.9, -0.45, 0, 0.45, 0.9]) g.save(), g.translate(w / 2, h * 0.5), g.rotate(a), g.beginPath(), g.ellipse(0, -20, 6, 17, 0, 0, 7), g.stroke(), g.restore(); says(g, 'MICHALELIS', w / 2, h * 0.74, 190, 'didot', 28, '#e7e5de'); }],
    fitness: [90, 78, (g, w, h) => { ground(g, w, h, '#e9e7e2'), (g.fillStyle = '#d8502c'), g.fillRect(0, h * 0.62, w, h * 0.24), (g.fillStyle = '#4a4a4c'); for (let k = 0; k < 4; k++) g.beginPath(), g.arc(20 + k * 17, 16, 5, 0, 7), g.fill(), g.fillRect(16 + k * 17, 23, 8, 20); }],
    dim: [270, 52, (g, w, h) => { ground(g, w, h, '#4a3a30'), (g.fillStyle = '#8f8172'); for (let k = 0; k < 13; k++) g.fillRect(16 + k * 18, 20, 12, 13); }],
  },
  glows: [['K', 14, 1.4, 3.2, 2.3, 2.1, 1.7], ['K', 19.5, 1.5, 3, 2.2, 2, 1.7], ['L', 3.3, 1.5, 3, 2.2, 2, 1.7]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_25': { 30385: playboy, 28999: offices, 32728: derma, 1507: navy } };
