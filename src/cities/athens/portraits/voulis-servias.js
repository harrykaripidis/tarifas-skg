// Βουλής with Καραγιώργη Σερβίας, by Σύνταγμα. Measured on Mapillary 1221861650007743, 1397438335207276, 1988601278392544, 850323554072452, 1563568654682696, 1551693185954060, 897042976330694, 907550558267130 and 1517422869541088 (December 2025),
// and on 309789378037635 and 1435077330585158 (June 2023) for what trees and cars hid later. See src/world/portrait.js for what the numbers are.
// The two houses north of the crossing stand on pillars, and the shops lie behind them: that is why their ground floors stand on frames of their own.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, PHARMACY, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-186, -106];
const row = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
/** Lettering nobody can read on the photos. */
const strokes = (g, x, y, w, h, col) => { (g.strokeStyle = col), (g.lineWidth = Math.max(2, h * 0.16)), g.beginPath(), g.moveTo(x, y); for (let k = 1; k <= 9; k++) g.quadraticCurveTo(x + (w * (k - 0.5)) / 9, y + (k % 2 ? -h : h) * 0.8, x + (w * k) / 9, y + (k % 3 - 1) * h * 0.2); g.stroke(); };
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const ashlar = (col, dark, rows) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let k = 0; k <= rows; k++) g.fillRect(0, (h * k) / rows - 1.5, w, 3); };
/** Glass under a half-round light with spokes, in courses of stone. */
const arch = (col, dark, door) => (g, w, h) => {
  ashlar(col, dark, 9)(g, w, h); const r = w * 0.4, x = w / 2, y = h * 0.27;
  (g.fillStyle = col), g.beginPath(), g.arc(x, y, r * 1.2, Math.PI, 0), g.fill(), (g.strokeStyle = dark), (g.lineWidth = 2), g.stroke();
  (g.fillStyle = '#3c4a48'), g.beginPath(), g.arc(x, y, r, Math.PI, 0), g.fill();
  (g.strokeStyle = '#25282a'), (g.lineWidth = 4), g.stroke(), g.beginPath(), g.arc(x, y, r * 0.5, Math.PI, 0); for (let k = 1; k < 5; k++) { const a = Math.PI * (1 + k / 5); g.moveTo(x + Math.cos(a) * r * 0.5, y + Math.sin(a) * r * 0.5), g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.stroke();
  const f = g.createLinearGradient(0, y, w, h); f.addColorStop(0, '#8fa39c'), f.addColorStop(1, '#46534f'), (g.fillStyle = f), g.fillRect(x - r, y + 6, 2 * r, h * (door ? 0.71 : 0.6));
  (g.fillStyle = '#25282a'), g.fillRect(x - r, y, 2 * r, 6); if (door) g.fillRect(x - 3, y, 6, h), g.fillRect(x - r, h * 0.42, 2 * r, 5); else (g.fillStyle = 'rgba(235,240,232,.45)'), g.fillRect(x - r * 0.95, h * 0.31, r * 0.9, h * 0.13);
};
const cartouche = (back, edge, draw) => (g, w, h) => { (g.fillStyle = edge), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.49, h * 0.36, 0, 0, 7), g.ellipse(w / 2, h / 2, w * 0.3, h * 0.49, 0, 0, 7), g.fill(), (g.fillStyle = back), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.45, h * 0.31, 0, 0, 7), g.fill(), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.27, h * 0.44, 0, 0, 7), g.fill(), draw(g, w, h); };

const STONE = 0xeadcbc, STONES = '#d6c49f', SEAM = '#a8966f', BAND = 0xe2d5b8;
const bays = (n, from, step) => row(n, (k) => [[from + step * k, from + step * k + 2.15]]);
const lit = (f, B) => row(6, (s) => B.map(([a, z]) => [f, a, z, 5.3 + 2.98 * s + 0.75, 5.3 + 2.98 * s + 2.6, 0.04, BIG, OFFICE, 2, s + 1]));
const NB = bays(6, 0.9, 2.95), EB = bays(6, 0.6, 2.75);
const arches = {
  name: 'voulis-servias arches', at: AT, seed: 23136, levels: 7, gf: 5.3, fh: 2.98, back: 0, first: 1, sun: true, paint: STONE, slab: [0.2, BAND],
  ring: [[-24, 6.5, 0], [-23, -1.8, 1], [-4.8, 0.4, 1], [-7.3, 17.3, 0], [-18.2, 15.1, 0]],
  frames: { N: { wall: 1 }, E: { wall: 2 } },
  storeys: { 1: [[18.31, 'blind']], 2: [[17.04, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.3, 0, 0xd6c49f], ['E', 0, null, -0.8, 5.3, 0, 0xd6c49f]],
  panes: [...lit('N', NB), ...lit('E', EB), ['N', 12.1, 14.5, 0.35, 2.45, 0.05, BIG, SMALL], ['N', 14.7, 17.3, 0, 2.45, 0.05, SHOP, SMALL], ['N', 8.8, 11, 0.1, 2.9, 0.05, SHOP, SMALL], ['E', 0.8, 4.8, 0.2, 3, 0.05, BIG, SMALL, 2], ['E', 10.4, 12.2, 0, 2.8, 0.05, SHOP, SMALL]],
  boxes: [
    ['N', 0, 18.31, 5.12, 5.4, 0, 0.3, BAND], ['E', 0, 17.04, 5.12, 5.4, 0, 0.3, BAND], ['N', -0.9, 18.31, 23.1, 23.4, 0, 0.9, BAND], ['E', 0, 17.9, 23.11, 23.39, 0, 0.9, BAND],
    ...row(6, (s) => [['N', 0.7, 18.1, 5.3 + 2.98 * s + 0.6, 5.3 + 2.98 * s + 0.73, 0, 0.12, BAND], ['E', 0.4, 16.7, 5.3 + 2.98 * s + 0.6, 5.3 + 2.98 * s + 0.73, 0, 0.12, BAND]]),
    ['N', 8, 8.35, -0.8, 5.1, 0, 0.14, 0xcbb890], ['N', 11.3, 11.65, -0.8, 5.1, 0, 0.14, 0xcbb890], ['N', 17.6, 18.2, -0.8, 5.1, 0, 0.14, 0xcbb890],
    ['N', 11.7, 12.6, 4, 4.7, 0, 0.4, 0xd2d1ca], ['N', 14.7, 15.5, 3.75, 4.3, 0.06, 0.4, 0xd2d1ca], ['N', 16.7, 17.5, 3.75, 4.3, 0.06, 0.4, 0xd2d1ca],
  ],
  cloths: [['N', 0.2, 8, 5.05, 1.1, 0.35, 0xd8c9a4], ['N', 8.5, 11.2, 4.75, 0.7, 0.5, 0xe4ded0], ['E', 12.9, 16.9, 5.05, 1, 0.35, 0xd8cdb4]],
  boards: [
    ['N', 2.3, 4.8, 0, 4.6, 0.05, 'window', 0.04], ['N', 5.1, 7.6, 0, 4.6, 0.05, 'window', 0.04], ['E', 14.3, 16.8, 0, 4.6, 0.05, 'door', 0.04], ['N', 0.1, 2.3, 0, 4.6, 0.04, 'stone'], ['E', 12.4, 14.3, 0, 4.6, 0.04, 'stone'],
    ['N', 11.7, 17.5, 2.5, 3.55, 0.14, 'kinitro', 0.35], ['N', 14.9, 17.3, 3.65, 4.8, 0.05, 'louvre'], ['N', 8.6, 11.1, 3, 4.1, 0.06, 'cream', 0.12], ['E', 5.4, 9.9, 0, 4.1, 0.06, 'red', 0.05],
  ],
  pictures: {
    window: [230, 423, arch(STONES, SEAM, false)], door: [230, 423, arch(STONES, SEAM, true)], stone: [40, 230, ashlar(STONES, SEAM, 9)], louvre: [150, 72, (g, w, h) => { ground(g, w, h, '#8d8778'); (g.fillStyle = '#5a564c'); for (let y = 4; y < h; y += 8) g.fillRect(4, y, w * 0.38, 4), g.fillRect(w * 0.6, y, w * 0.38, 4); (g.fillStyle = '#c9ccc6'), g.fillRect(w * 0.42, 3, w * 0.15, h - 6); }],
    kinitro: [580, 105, (g, w, h) => { ground(g, w, h, '#1f3f97'); (g.fillStyle = '#f1f0ea'), g.fillRect(w * 0.035, h * 0.2, h * 0.5, h * 0.56); says(g, 'k', w * 0.075, h * 0.5, 40, 'plain', h * 0.5, '#1f3f97'), says(g, 'initro', w * 0.17, h * 0.5, w * 0.15, 'plain', h * 0.42, '#f1f0ea'), says(g, 'ιδέες και υλικά για κοσμήματα', w * 0.74, h * 0.62, w * 0.46, 'slab', h * 0.2, '#e4e6ee'); }],
    cream: [250, 110, (g, w, h) => { ground(g, w, h, '#e6dcc4'); (g.fillStyle = '#e3bd7c'), (g.strokeStyle = '#c9995a'), (g.lineWidth = 4), g.beginPath(), g.roundRect(w * 0.14, h * 0.26, w * 0.72, h * 0.48, h * 0.2), g.fill(), g.stroke(), strokes(g, w * 0.24, h * 0.5, w * 0.52, h * 0.08, '#b98a4c'); }],
    red: [360, 328, (g, w, h) => { ground(g, w, h, '#74120f'); (g.fillStyle = '#e9ddd0'), g.fillRect(w * 0.08, h * 0.08, w * 0.84, h * 0.1), (g.fillStyle = '#3a1917'), g.fillRect(w * 0.06, h * 0.3, w * 0.5, h * 0.62), (g.fillStyle = '#5b2a22'), g.fillRect(w * 0.64, h * 0.3, w * 0.28, h * 0.7); (g.fillStyle = '#d8cdbd'); for (let k = 0; k < 12; k++) g.fillRect(w * (0.1 + 0.11 * (k % 4)), h * (0.42 + 0.15 * Math.floor(k / 4)), w * 0.07, h * 0.05); strokes(g, w * 0.3, h * 0.13, w * 0.4, h * 0.03, '#8d2a22'); }],
  },
  glows: [['N', 14.6, 1.2, 2.8, 2.8, 1.8, 1.2]],
  street: [['bollard', 'N', 8.4, 1.5], ['bollard', 'N', 11.6, 1.5], ['bollard', 'N', 14.4, 1.5], ['bush', 'E', 12.6, 1.3, 1]],
};

const LIME = 0xe9e4d6, YELLOW = 0xcfa850, IRON = 0x24252a, LIMES = '#d3cdbd';
const hood = (f, u, y) => [[f, u - 0.75, u + 0.75, y + 2.75, y + 2.9, 0, 0.3, LIME], [f, u - 0.68, u - 0.55, y + 0.4, y + 2.75, 0, 0.1, LIME], [f, u + 0.55, u + 0.68, y + 0.4, y + 2.75, 0, 0.1, LIME], [f, u - 0.75, u + 0.75, y + 0.3, y + 0.42, 0, 0.22, LIME]];
const NW = [1.6, 6.6, 9.1, 14], NDOOR = [4.1, 11.5], WW = [1.6, 4.5, 7.4, 10.2], floors = [4.7, 8.45];
const old = {
  name: 'voulis-servias old', at: AT, seed: 31810, levels: 4, gf: 4.7, fh: 3.75, back: 1, first: 4, sun: true, paint: LIME, slab: [0.2, YELLOW],
  ring: [[17.4, 7.5, 0], [15.7, 19.1, 0], [0.4, 16.7, 1], [2.2, 5.2, 1]],
  frames: { W: { wall: 2 }, N: { wall: 3 } },
  storeys: { 2: [[11.66, 'blind']], 3: [[15.38, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.7, 0, 0xd3cdbd], ['N', 0, null, -0.8, 4.7, 0, 0xd3cdbd]],
  panes: [
    ['N', 0.8, 3.4, 0.2, 3.2, 0.06, BIG, SMALL], ['N', 5.7, 8.8, 0.1, 3.05, 0.06, BIG, SMALL], ['N', 10.2, 12, 0.05, 3.05, 0.06, SHOP, SMALL], ['N', 13.3, 15, 0.1, 3.1, 0.06, BIG, 2], ['W', 2.4, 4.4, 0.1, 3.4, 0.06, DOOR], ['W', 8, 10.9, 0.1, 2.9, 0.06, SHOP, SMALL],
  ],
  boxes: [
    ...floors.flatMap((y) => [...NW.flatMap((u) => hood('N', u, y)), ...WW.flatMap((u) => hood('W', u, y)), ...NDOOR.flatMap((u) => [['N', u - 1.35, u + 1.35, y - 0.12, y + 0.08, 0, 0.95, LIME], ['N', u - 0.75, u + 0.75, y + 2.75, y + 2.9, 0, 0.3, LIME], ['N', u - 1.1, u - 0.85, y - 0.6, y - 0.12, 0, 0.6, LIME], ['N', u + 0.85, u + 1.1, y - 0.6, y - 0.12, 0, 0.6, LIME]])]),
    ['N', 0, 15.38, 4.5, 4.72, 0, 0.16, LIME], ['W', 0, 11.66, 4.5, 4.72, 0, 0.16, LIME], ['N', 0, 15.9, 11.8, 12.1, 0, 0.35, LIME], ['W', -0.3, 11.66, 11.81, 12.09, 0, 0.35, LIME], ['N', 0, 16, 12.1, 12.35, 0, 0.6, YELLOW], ['W', -0.5, 11.66, 12.11, 12.34, 0, 0.6, YELLOW],
    ...[0.1, 12.85, 14.75].map((u) => ['N', u, u + 0.5, 4.75, 11.8, 0, 0.12, 0xe6e1d4]), ['W', 0.1, 0.6, 4.75, 11.8, 0, 0.12, 0xe6e1d4], ['W', 11, 11.5, 4.75, 11.8, 0, 0.12, 0xe6e1d4], ['N', 9.6, 10.6, 4, 4.45, 0.05, 0.45, 0xd2d1ca],
  ],
  rails: floors.flatMap((y) => NDOOR.map((u) => ['N', u - 1.3, u + 1.3, y + 0.08, 0.95, 0.9, 'ornate', IRON])),
  cloths: [['N', 4.9, 9.3, 4.35, 1.2, 0.5, 0xcbbd9f], ['N', 13.1, 15.2, 4.4, 0.9, 0.5, 0x25231f], ['W', 7.8, 11.1, 4.2, 1.1, 0.9, 0x1f49a0], ['W', 2.2, 4.6, 4.1, 0.7, 0.4, 0x4b3a33]],
  boards: [
    ...[[0, 0.8], [3.4, 5.7], [8.8, 10.2], [12, 13.3], [15, 15.38]].map(([a, z]) => ['N', a, z, 0, 4.48, 0.04, 'courses']), ...[[0, 2.4], [4.4, 8], [10.9, 11.66]].map(([a, z]) => ['W', a, z, 0, 4.48, 0.04, 'courses']),
    ...floors.flatMap((y) => [...NW.map((u) => ['N', u - 0.55, u + 0.55, y + 0.42, y + 2.75, 0.04, 'sash']), ...NDOOR.map((u) => ['N', u - 0.55, u + 0.55, y + 0.1, y + 2.75, 0.04, 'sash']), ...WW.map((u) => ['W', u - 0.55, u + 0.55, y + 0.42, y + 2.75, 0.04, 'sash'])]),
    ['N', 10.05, 12.15, 3.1, 4.35, 0.3, 'averinos', 0.35], ['N', 13.35, 15, 3.05, 4.3, 0.98, 'koulouri', 0.5], ['N', 5.8, 8.7, 3.1, 3.8, 0.08, 'script', 0.1], ['N', 12.4, 12.85, 1.4, 1.85, 0.07, 'k'], ['W', 8.6, 10.2, 3.42, 4.05, 0, 'pro', 0, 'cloth'],
  ],
  pictures: {
    sash: [90, 190, (g, w, h) => { ground(g, w, h, '#cfc8b8'); (g.fillStyle = '#2f3738'); for (const x of [0.09, 0.54]) for (const [y, b] of [[0.04, 0.2], [0.28, 0.32], [0.63, 0.33]]) g.fillRect(w * x, h * y, w * 0.37, h * b); (g.fillStyle = 'rgba(190,205,210,.2)'), g.fillRect(w * 0.12, h * 0.28, w * 0.12, h * 0.32); }],
    courses: [40, 224, ashlar(LIMES, '#6e685b', 11)],
    averinos: [230, 137, (g, w, h) => { ground(g, w, h, '#f0efea'); (g.strokeStyle = '#a08a4f'), (g.lineWidth = 6); for (const s of [-1, 1]) g.beginPath(), g.arc(w / 2 + s * h * 0.13, h * 0.27, h * 0.13, 0, 7), g.stroke(), g.beginPath(), g.moveTo(w / 2 + s * h * 0.25, h * 0.32), g.lineTo(w / 2, h * 0.56), g.stroke(); says(g, 'AVERINOS', w / 2, h * 0.75, w * 0.86, 'plain', h * 0.2, '#6f6244'); }],
    koulouri: [190, 144, cartouche('#e8b83e', '#6d4a17', (g, w, h) => { says(g, 'ΚΟΥΛΟΥΡΑΔΕΣ', w / 2, h * 0.52, w * 0.82, 'slab', h * 0.17, '#43290d'); strokes(g, w * 0.32, h * 0.7, w * 0.36, h * 0.025, '#6d4a17'); (g.strokeStyle = '#6d4a17'), (g.lineWidth = 5), g.beginPath(), g.arc(w / 2, h * 0.27, h * 0.09, 0, 7), g.stroke(); })],
    script: [290, 70, (g, w, h) => { ground(g, w, h, '#6d6b66'); strokes(g, w * 0.2, h * 0.5, w * 0.6, h * 0.22, '#dad7cf'); }],
    k: [50, 50, (g, w, h) => { ground(g, w, h, '#3a2410'); (g.strokeStyle = '#d9b36a'), (g.lineWidth = 3), g.beginPath(), g.arc(w / 2, h / 2, w * 0.36, 0, 7), g.stroke(), says(g, 'K', w / 2, h * 0.53, w * 0.5, 'slab', h * 0.5, '#d9b36a'); }],
    pro: [150, 60, (g, w, h) => { ground(g, w, h, '#1f49a0'); (g.fillStyle = '#e9ecf2'), g.fillRect(w * 0.1, h * 0.2, w * 0.8, h * 0.5), strokes(g, w * 0.2, h * 0.45, w * 0.6, h * 0.12, '#1f49a0'); }],
  },
  glows: [['N', 7.2, 1.2, 3, 2.6, 1.9, 1.2], ['N', 14.1, 1.2, 2.6, 2, 1.9, 1.2]],
  // The street trees are in leaf in the photos of December; the mulberry of the game would stand bare, so the orange tree stands in for them.
  street: [['orange', 'N', 8.9, 2, 1.2], ['orange', 'N', 15.3, 2, 1.1]],
};

const CHALK = 0xf8f7f2, PILLAR = 0xe6e5de, DIM = 0xb9b5aa;
const SB = [0, 3.65, 7.3, 10.95, 14.58], WB = [0, 3.9, 7.8, 11.7, 15.6, 19.51], flats = (B) => B.slice(1).map((u) => [u, 'flats']);
const fillo = {
  name: 'voulis-servias fillo', at: AT, seed: 27077, levels: 7, gf: 4.9, fh: 3.1, back: 0, first: 1, sun: true, paint: CHALK, slab: [0.24, 0xe3e2dc], flats: { rail: 'bars', iron: 0xc9ccc9, cloth: false },
  ring: [[9.9, -31.9, 0], [27, -29, 2], [22.9, -5.1, 1], [8.5, -7.5, 1], [9.3, -12.2, 2], [6.6, -12.7, 1]],
  frames: { S: { wall: 2 }, R: { wall: 3 }, C: { wall: 4 }, W: { wall: 5 }, I: { wall: 5, from: [0, -3], to: [19.51, -3] }, north: { wall: 5, from: [0, 0], to: [0, -3] }, P: { wall: 2, from: [0, -3.6], to: [11.2, -3.6] }, side: { wall: 2, from: [11.2, -3.6], to: [11.2, 0] } },
  storeys: { 2: flats(SB), 3: [[4.73, 'flats']], 4: [[2.72, 'blind']], 5: flats(WB) },
  plain: [['I', 0, null, -0.8, 4.9, 0, DIM], ['north', 0, null, -0.8, 4.9, 0, DIM], ['P', 0, null, -0.8, 4.9, 0, 0xa9a79f], ['side', 0, null, -0.8, 4.9, 0, PILLAR], ['R', 0, 1.15, -0.8, 4.9, 0, PILLAR], ['S', 11.2, null, -0.8, 4.9, 0, PILLAR]],
  panes: [
    ['I', 1.5, 4.6, 0.1, 2.75, 0.05, BIG, CAFE], ['I', 4.9, 8, 0.05, 3, 0.05, BIG, CLOTHES], ['I', 8.6, 10.9, 0.05, 3.7, 0.05, BIG, 2], ['I', 14.3, 17.1, 0.1, 2.9, 0.05, BIG, CAFE], ['I', 17.4, 19.3, 0.1, 3, 0.05, BIG, CAFE],
    ['P', 0.6, 4.2, 0.2, 3, 0.05, BIG, SMALL, 2], ['P', 7.2, 9.6, 0, 3.6, 0.05, DOOR], ['S', 13.75, 14.45, 0, 2.7, 0.05, DOOR], ...row(6, (s) => [['C', 0.3, 2.4, 4.95 + 3.1 * s, 7.95 + 3.1 * s, 0.04, WINDOW, 0, 1, s + 1]]),
  ],
  boxes: [
    ...[0.4, 7.6, 18.3].map((u) => ['W', u, u + 0.85, -0.8, 4.9, -0.8, 0, PILLAR]), ['W', 0, 19.51, 4.45, 4.9, -0.3, 0, PILLAR], ['S', 0, 0.6, -0.8, 4.9, -0.6, 0, PILLAR], ['S', 4.3, 5, -0.8, 4.9, -0.8, 0, PILLAR], ['S', 11.2, 11.75, -0.8, 4.9, 0, 0.08, PILLAR], ['S', 0.6, 11.2, 4.5, 4.9, -0.3, 0, PILLAR], ['R', 1.15, 4.1, 4.5, 4.9, -0.3, 0, PILLAR],
    ...SB.slice(1, -1).map((u) => ['S', u - 0.1, u + 0.1, 4.9, 23.5, 0, 1.3, CHALK]), ...WB.slice(1, -1).map((u) => ['W', u - 0.1, u + 0.1, 4.9, 23.5, 0, 1.3, CHALK]),
  ],
  floors: [['W', [[0, 0], [19.51, 0], [19.51, -3.05], [0, -3.05]], 4.88, false, 0xc9c6bc], ['S', [[0, 0], [11.25, 0], [11.25, -3.65], [0, -3.65]], 4.86, false, 0xd2d0c8]],
  cloths: [['W', 8.6, 12.6, 4.75, 1.5, 1.35, 0x9fb0a6], ['W', 13.6, 17.9, 4.75, 1.4, 1, 0x23272b], ['W', 0, 2.1, 4.6, 1.5, 1, 0xe6e4dc], ['R', 1.3, 4.6, 4.7, 1.3, 1, 0x2c3336]],
  boards: [
    ['W', 8.65, 12.55, 3.42, 4.73, 0, 'awning', 0, 'cloth'], ['W', 14.7, 16.8, 3.85, 4.65, 0, 'berry', 0, 'cloth'], ['I', 1.4, 4.7, 2.8, 3.8, 0.12, 'cupaki', 0.4], ['I', 5.2, 7.7, 3.05, 3.5, 0.1, 'dress', 0.4], ['I', 8.9, 10.2, 2.7, 3.6, 0.12, 'round', 0.7], ['I', 11, 14.1, 0, 3.8, 0.08, 'mam', 0.3], ['I', 14.4, 17, 2.95, 3.8, 0.1, 'coffee', 0.7],
    ['W', 7.72, 8.35, 1.7, 3.1, 0.03, 'poster', 0.05], ['W', 18.38, 19.07, 1.8, 3.6, 0.03, 'blue'], ['P', 4.7, 7, 2.75, 3.3, 0.1, 'edazz', 0.2], ['P', 4.7, 7, 0, 2.7, 0.05, 'shut'], ['P', 9.8, 11.1, 0, 3.3, 0.05, 'shut'], ['S', 11.8, 13.6, 0, 4.7, 0.05, 'marble'],
  ],
  pictures: {
    awning: [390, 185, (g, w, h) => { ground(g, w, h, '#9fb0a6'); (g.fillStyle = '#c3cdc4'); for (let x = 0; x < w; x += 26) g.fillRect(x, 0, 13, h); says(g, 'Fillo', w / 2, h * 0.27, w * 0.6, 'brush', h * 0.42, '#f7f7f1'); for (let k = 0; k < 4; k++) strokes(g, w * 0.16, h * (0.56 + 0.11 * k), w * 0.68, h * 0.03, '#eef0e8'); }],
    berry: [210, 80, (g, w, h) => { ground(g, w, h, '#23272b'); says(g, 'coffee berry', w / 2, h * 0.66, w * 0.9, 'plain', h * 0.32, '#dcdcd6'); (g.fillStyle = '#dcdcd6'); for (const [x, y] of [[-9, 14], [0, 9], [9, 14], [-5, 22], [5, 22]]) g.beginPath(), g.arc(w / 2 + x, y, 5, 0, 7), g.fill(); }],
    cupaki: plate(330, 100, '#15161a', [['CUPAKI', 0.42, 'plain', 50, '#f2f2ee'], ['street espresso', 0.78, 'plain', 21, '#d8d8d2']]), dress: [250, 45, (g, w, h) => { ground(g, w, h, '#e7ddcc'); strokes(g, w * 0.25, h * 0.5, w * 0.5, h * 0.3, '#a8322c'); }],
    round: [130, 90, (g, w, h) => { ground(g, w, h, '#e6dfc9'); (g.fillStyle = '#8fb878'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.48, h * 0.46, 0, 0, 7), g.fill(), says(g, 'Fillo', w / 2, h * 0.52, w * 0.8, 'brush', h * 0.5, '#fbfbf4'); }],
    mam: [310, 380, (g, w, h) => { ground(g, w, h, '#1f3b45'); says(g, 'MAM TO MAM', w / 2, h * 0.13, w * 0.8, 'slab', h * 0.075, '#d9d3bd'); const f = g.createLinearGradient(0, h * 0.25, 0, h); f.addColorStop(0, '#d9a45c'), f.addColorStop(1, '#6b4526'), (g.fillStyle = f), g.fillRect(w * 0.08, h * 0.27, w * 0.48, h * 0.52); g.beginPath(), g.arc(w * 0.78, h * 0.35, w * 0.14, Math.PI, 0), g.lineTo(w * 0.92, h * 0.97), g.lineTo(w * 0.64, h * 0.97), g.fill(); (g.fillStyle = '#b5423a'); for (const x of [0.2, 0.42]) g.beginPath(), g.ellipse(w * x, h * 0.42, w * 0.05, h * 0.09, 0.4, 0, 7), g.fill(); (g.fillStyle = '#1f3b45'), g.fillRect(w * 0.31, h * 0.27, 7, h * 0.52); }],
    coffee: [260, 85, (g, w, h) => { ground(g, w, h, '#1c1512'); says(g, 'coffee berry', w / 2, h * 0.6, w * 0.88, 'plain', h * 0.38, '#ff9a4a'); }],
    poster: [80, 178, (g, w, h) => { ground(g, w, h, '#4a4038'); says(g, 'Fillo', w / 2, h * 0.13, w * 0.8, 'brush', 28, '#f2eee2'); (g.fillStyle = '#e8e2d2'), g.fillRect(8, h * 0.28, w - 16, h * 0.18), (g.fillStyle = '#c98d45'), g.beginPath(), g.ellipse(w / 2, h * 0.7, w * 0.4, h * 0.14, 0, 0, 7), g.fill(); }],
    blue: [70, 182, (g, w, h) => { ground(g, w, h, '#2f7fc4'); (g.fillStyle = 'rgba(225,238,248,.55)'); for (let k = 0; k < 11; k++) g.fillRect(8, 14 + k * 15, w - 16 - (k % 3) * 12, 4); }],
    edazz: plate(230, 55, '#e6e4dd', [['e-dazz.gr', 0.54, 'plain', 34, '#3c3b3a']]), shut: [150, 170, roller('#6c6d6c', '#4a4b4b')],
    marble: [180, 470, (g, w, h) => { ground(g, w, h, '#8b8d89'); (g.lineWidth = 7); for (let k = 0; k < 16; k++) (g.strokeStyle = k % 2 ? 'rgba(190,192,186,.45)' : 'rgba(75,78,76,.4)'), g.beginPath(), g.moveTo((k * 53) % w, (k * 31) % h), g.bezierCurveTo((k * 97) % w, (k * 71) % h, (k * 29) % w, (k * 113) % h, (k * 67) % w, (k * 149) % h), g.stroke(); (g.fillStyle = '#5f615f'); for (const y of [0.25, 0.5, 0.75]) g.fillRect(0, h * y, w, 3); g.fillRect(0, h * 0.93, w, h * 0.07); }],
  },
  glows: [['I', 3, 1.4, 3, 2.6, 2, 1.2], ['I', 9.8, 1.4, 3.2, 2.6, 2.1, 1.3], ['I', 15.7, 1.4, 3, 2.6, 2, 1.2]],
  street: [['orange', 'S', 6, 3, 1.8], ['orange', 'S', 12.2, 3, 1.8], ['orange', 'W', 13.3, 1.8, 1.1], ['orange', 'W', 17.2, 1.8, 1.1], ['orange', 'W', 0.6, 1.8, 1.4], ['planter', 'W', 7.2, 0.7]],
};

const SAND = 0xd9d2c2, PLINTH = 0xc6bba4;
const astor = {
  name: 'voulis-servias astor', at: AT, seed: 23043, levels: 8, gf: 5.2, fh: 2.95, back: 0, first: 1, sun: true, paint: 0xf6f2e8, slab: [0.24, 0xe6e2d8], flats: { rail: 'bars', iron: 0xe4e4e0, cloth: false },
  ring: [[-34.7, -24.1, 2], [-34, -24, 2], [-32.6, -32.1, 0], [-0.4, -26.7, 1], [-2.4, -14.8, 1], [-6.1, -15.4, 1], [-6.9, -10.9, 1], [-36.1, -15.9, 0]],
  frames: { E: { wall: 3 }, M: { wall: 4 }, F: { wall: 5 }, S: { wall: 6 }, H: { wall: 6, from: [0, -4.5], to: [27.25, -4.5] }, west: { wall: 6, from: [0, 0], to: [0, -4.5] }, J: { wall: 3, from: [0, -6.2], to: [12.05, -6.2] }, north: { wall: 3, from: [12.05, -6.2], to: [12.05, 0] } },
  storeys: { 3: [[6, 'flats'], [12.05, 'flats']], 4: [[3.73, 'blind']], 5: [[4.59, 'blind']], 6: [[7.4, 'flats'], [14.8, 'flats'], [22.2, 'flats'], [29.65, 'flats']] },
  plain: [['H', 0, null, -0.8, 5.2, 0, PLINTH], ['west', 0, null, -0.8, 5.2, 0, PLINTH], ['J', 0, null, -0.8, 5.2, 0, PLINTH], ['north', 0, null, -0.8, 5.2, 0, PLINTH]],
  panes: [
    ...row(7, (s) => [['F', 0.5, 2.5, 5.25 + 2.95 * s, 8.1 + 2.95 * s, 0.04, WINDOW, 0, 1, s + 1]]),
    ['H', 5.4, 8.4, 0, 2.7, 0.05, DOOR], ['H', 8.8, 14.4, 0.05, 3, 0.05, BIG, OFFICE, 3], ['H', 14.8, 21.8, 0.3, 3, 0.05, BIG, OFFICE, 4], ['H', 5.4, 21.8, 3.95, 5, 0.05, BIG, 0, 9], ['H', 25.2, 27.1, 0.1, 3, 0.05, SHOP, PHARMACY], ['J', 0.3, 5.6, 0.1, 3, 0.05, BIG, PHARMACY, 2], ['J', 6, 10.8, 0.1, 3, 0.05, BIG, PHARMACY, 2],
  ],
  boxes: [
    ...[[0, 1], [7.3, 8.5], [14.8, 15.9], [22, 23], [28.6, 29.65]].map(([a, z]) => ['S', a, z, -0.8, 5.2, -0.9, 0, SAND]), ...[[0, 0.9], [4.6, 5.6], [11.1, 12.05]].map(([a, z]) => ['E', a, z, -0.8, 5.2, -0.9, 0, SAND]), ['S', 0, 29.65, 4.95, 5.2, -0.3, 0, SAND], ['E', 0, 12.05, 4.95, 5.2, -0.3, 0, SAND],
  ],
  floors: [['S', [[0, 0], [29.65, 0], [29.65, -4.55], [0, -4.55]], 5.18, false, 0xd8d3c6], ['E', [[0, 0], [12.05, 0], [12.05, -6.25], [0, -6.25]], 5.15, false, 0xd8d3c6]],
  boards: [
    ['F', 3.2, 4.5, 8, 20.5, 0.12, 'sign', 0.5], ['H', 8.8, 14.4, 3.05, 3.85, 0.1, 'hotel', 0.4], ['H', 22.2, 24.8, 0, 5, 0.06, 'valera', 0.3], ['H', 25.1, 27.2, 3.05, 3.8, 0.1, 'chemist', 0.6], ['J', 0.4, 3.4, 3.05, 3.8, 0.1, 'chemist', 0.6], ['J', 6.6, 9.6, 3.05, 3.8, 0.1, 'chemist', 0.6], ['E', 0.05, 0.85, 3.4, 4.2, 0.06, 'cross', 0.9], ['S', 28.7, 29.5, 3.4, 4.2, 0.06, 'cross', 0.9],
  ],
  pictures: {
    sign: [80, 770, (g, w, h) => { ground(g, w, h, '#e4e2d9'); [...'ASTOR'].forEach((c, k) => says(g, c, w / 2, h * (0.1 + 0.2 * k), w * 0.9, 'plain', w * 1.15, '#4f94c4', 800)); }],
    hotel: [560, 80, (g, w, h) => { ground(g, w, h, '#b9ab8e'); says(g, 'ASTOR HOTEL', w / 2, h * 0.55, w * 0.8, 'slab', h * 0.68, '#e9a03a'); }],
    valera: [260, 500, (g, w, h) => { ground(g, w, h, '#17181a'); (g.strokeStyle = '#eceae4'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.4, h * 0.2), g.lineTo(w * 0.6, h * 0.2), g.lineTo(w * 0.68, h * 0.235), g.lineTo(w * 0.5, h * 0.3), g.lineTo(w * 0.32, h * 0.235), g.closePath(), g.stroke(), says(g, 'VALERA', w / 2, h * 0.35, w * 0.8, 'slab', h * 0.07, '#eceae4'); (g.fillStyle = '#9fb3a9'), g.fillRect(w * 0.42, h * 0.43, w * 0.5, h * 0.53), (g.fillStyle = '#dfe6df'); for (let y = 0.5; y < 0.9; y += 0.1) g.fillRect(w * 0.46, h * y, w * 0.42, 5); }],
    chemist: plate(250, 70, '#e9efe4', [['φαρμακείο', 0.52, 'plain', 42, '#23914a']]), cross: [80, 80, (g, w, h) => { ground(g, w, h, '#0f2a1a'); (g.fillStyle = '#35d873'), g.fillRect(w * 0.36, 6, w * 0.28, h - 12), g.fillRect(6, h * 0.36, w - 12, h * 0.28); }],
  },
  rounds: [[20, 1.9], [28.2, 2.2], [11.2, 2.2]].flatMap(([u, o]) => [['S', u, o, 0.05, -0.2, 0.9, 0x8f8b82], ['S', u, o, 0.27, 0.9, 1.5, 0xc9c1b2], ['S', u, o, 0.18, 1.5, 3, 0xcfc8ba]]),
  glows: [['H', 11.6, 1.5, 3.4, 4, 2.3, 1.2], ['J', 3, 1.4, 3, 3, 2, 1.2]],
  street: [['orange', 'S', 21.7, 1.4, 0.9], ['planter', 'S', 18.8, 0.9], ['planter', 'S', 26.4, 0.7], ['orange', 'E', 8, 1.7, 1.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_26': { 23136: arches, 31810: old, 27077: fillo, 23043: astor } };
