// Τσιμισκή from Παύλου Μελά to Νικηφόρου Φωκά, south side, measured on panoramas of 2026 (mapillary 1365110842492925, 2357277558136901, 1414341550560214, 891428944038614, 844929008586327 of a Sunday in August, 1703395727506425, 1194167446090401 of Saturday 23 May, 973899322157089, 3538726769637368 of Monday 4 May).
// On the map all six have eight storeys. The shutters of the bank are down on the Monday too.
import { BIG, CLOTHES, OFFICE, PHARMACY, SMALL, entrance, ground, plate, says } from './draw.js';

const AT = [678, 390], ring = (...l) => l.map(([x, z, s]) => [+(x - AT[0]).toFixed(2), +(z - AT[1]).toFixed(2), s]), up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
/** A shutter that is down; `more` is sprayed on it. */
const down = (w, h, col, line, more) => [w, h, (g) => { ground(g, w, h, col), (g.fillStyle = line); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); more?.(g, w, h); }];

// ---- the white flats with oriels, over the bank that has closed and the shop with the eye
const WHITE = 0xe9e7e1, RIM = 0xbdb8ad, GW = 5.6, FW = 3.25, NAVY = 0x23253f, SLATE = 0x8b8984;
const oriels = { levels: 4, gf: GW, fh: FW, back: 0, first: 1, paint: WHITE, slab: [0.35, 0xe2dfd6], flats: { rail: 'ornate', iron: 0x6b675e, cloth: false } };
const stairs = entrance('S', 5.5, 7.8, 3, { wood: 0x3c3e40, glass: 0.08, light: 0.7, jamb: SLATE });
const bank = {
  ...oriels, name: 'tsimiski-mela-foka-s bank', at: AT, seed: 22112,
  ring: ring([674.9, 381.2, 1], [675.6, 388.9, 2], [670.8, 393.9, 0], [661.3, 386.5, 0], [669.64, 377.2, 1]), frames: { C: { wall: 0 }, S: { wall: 4 } }, storeys: { 0: [[7.73, 'blind']], 4: [[6.1, 'flats'], [6.6, 'blind']] },
  plain: [['S', 0, null, -0.8, GW, 0, 0xcfcbc0], ['C', 0, null, -0.8, GW, 0, 0xcfcbc0]],
  panes: [...stairs.panes, ['S', 0.6, 2.3, 0.1, 2.9, 0.05, BIG, OFFICE, 2], ['S', 5.7, 7.6, 3.7, 5.1, 0.05, BIG, OFFICE, 2, 1], ['S', 0.6, 4.9, 4, 5.1, 0.05, BIG, OFFICE, 4, 1], ...up(3, (k) => [['C', 2.4, 3.8], ['C', 5.2, 6.4]].map(([f, a, z]) => [f, a, z, GW + FW * k + (k ? 0.9 : 1.2), GW + FW * k + 2.4, 0.05, BIG, OFFICE, 2, k + 1]))],
  boxes: [
    ...stairs.boxes, ['C', 0, 0.55, -0.8, GW, 0, 0.15, 0xb9b6ad], ['C', 7.25, 7.73, -0.8, GW, 0, 0.15, 0xb9b6ad], ['S', 0, 0.5, -0.8, GW, 0, 0.15, 0xb9b6ad], ['S', 2.4, 2.75, -0.8, GW, 0, 0.15, 0xb9b6ad], ['S', 5, 5.45, -0.8, GW, 0, 0.3, SLATE], ['S', 7.85, 8.2, -0.8, GW, 0, 0.3, SLATE],
    ['C', 0.3, 7.6, 3.2, 3.65, 0, 0.7, 0xd9d6cb], ['S', 0.1, 5, 3.2, 3.65, 0, 0.6, 0xd9d6cb], ['C', 0.6, 7.2, 4.55, 5.25, 0, 0.3, NAVY], ['C', 0, 7.73, 5.55, 6.55, 0, 0.7, 0xf0eee8],
    ['S', -0.6, 6.2, GW + 3 * FW - 0.2, GW + 3 * FW + 0.06, 0, 1.6, RIM], ...up(2, (k) => [['C', -0.2, 1.2, GW + FW * (k + 1) - 0.3, GW + FW * (k + 1) + 0.6, 0, 0.8, 0xe2dfd6]]),
  ],
  boards: [['C', 1.5, 6, -0.4, 3.2, 0.08, 'shut'], ['C', 0.65, 1.35, 0, 3, 0.1, 'cash', 0.5], ['C', 6.2, 7.15, 0, 3, 0.1, 'cash', 0.5], ['S', 2.8, 4.95, -0.4, 3.2, 0.08, 'plain'], ['C', 0.7, 7.1, 3.7, 4.5, 0.08, 'plain'], ['C', 2.4, 5, 4.6, 5.2, 0.32, 'euro', 0.4], ['C', 0.1, 7.6, 5.6, 6.5, 0.72, 'aspekt', 0.2], ['S', 0.3, 3.3, 5.72, 6.4, 1.32, 'wir', 0.2]],
  pictures: {
    shut: down(270, 220, '#c9c4b8', '#aba69a', (g) => { (g.strokeStyle = '#c2584a'), (g.lineWidth = 5), g.beginPath(), g.moveTo(24, 96); for (const [x, y] of [[34, 60], [50, 98], [62, 64], [84, 92], [96, 62], [112, 96], [130, 66], [140, 90]]) g.lineTo(x, y); g.stroke(); }),
    plain: down(130, 200, '#b9b5aa', '#9a968b'), euro: plate(260, 60, '#23253f', [['EUROBANK', 0.53, 'plain', 42, '#eceef2']]),
    cash: [70, 210, (g, w, h) => { ground(g, w, h, '#23253f'), says(g, 'EUROBANK', w / 2, 22, 60, 'plain', 14, '#ffffff'), (g.fillStyle = '#c7ccd0'), g.fillRect(12, 70, 46, 70), (g.fillStyle = '#3f86c0'), g.fillRect(18, 78, 34, 24), (g.fillStyle = '#c8a24a'), g.fillRect(12, 146, 46, 8); }],
    aspekt: [600, 72, (g, w, h) => { ground(g, w, h, '#f0eee8'), says(g, 'aspekt', w * 0.4, 30, 200, 'slab', 48, '#8b8f96'), (g.fillStyle = '#e0a83a'), g.fillRect(0, 56, w, 16), (g.fillStyle = '#a5a7a8'), g.fillRect(24, 20, 110, 5), g.fillRect(24, 34, 84, 5), g.fillRect(400, 24, 150, 5), g.fillRect(400, 38, 120, 5); }],
    wir: [270, 62, (g, w, h) => { ground(g, w, h, '#1c1b1b'), (g.fillStyle = '#c8362c'), g.beginPath(), g.moveTo(w, 0), g.lineTo(w, h), g.lineTo(w * 0.5, h), g.fill(), says(g, 'WIR', 34, 22, 54, 'plain', 24, '#f0c23a'), says(g, 'SPRACHEN', 158, 22, 150, 'plain', 24, '#f0c23a'), (g.fillStyle = '#d8332c'), g.beginPath(), g.arc(66, 17, 7, 0, 7), g.arc(78, 17, 7, 0, 7), g.fill(), g.beginPath(), g.moveTo(59, 20), g.lineTo(85, 20), g.lineTo(72, 36), g.fill(); }],
  },
};
const eye = {
  ...oriels, name: 'tsimiski-mela-foka-s eye', at: AT, seed: 27827,
  ring: ring([653.3, 380.9, 0], [661, 370.7, 1], [669.64, 377.2, 0], [661.3, 386.5, 0], [657.4, 383.5, 2]), frames: { S: { wall: 1 } }, storeys: { 1: [[3.6, 'flats'], [4.2, 'blind'], [10.4, 'flats'], [10.81, 'blind']] },
  plain: [['S', 0, null, -0.8, GW, 0, 0xdedbd2]],
  panes: [['S', 1.75, 3.5, 0.1, 2.8, 0.05, BIG, SMALL, 2], ['S', 3.9, 7.4, 0.8, 2.8, 0.05, BIG, OFFICE, 3], ['S', 8, 10.4, 0.1, 2.8, 0.05, BIG, OFFICE, 2], ['S', 4.2, 7.2, 4.1, 5.2, 0.05, BIG, OFFICE, 3, 1], ['S', 7.8, 10.4, 4.1, 5.2, 0.05, BIG, OFFICE, 2, 1]],
  boxes: [['S', 1.6, 10.8, 2.85, 3.85, 0, 0.3, 0xf3f3f1], ...[[3.55, 3.85], [7.5, 7.9], [10.45, 10.8]].map(([a, z]) => ['S', a, z, -0.8, 2.85, 0, 0.25, 0xe9e8e3]), ['S', -0.1, 3.7, GW + 3 * FW - 0.2, GW + 3 * FW + 0.06, 0, 1.6, RIM], ['S', 4.1, 10.5, GW + 3 * FW - 0.2, GW + 3 * FW + 0.06, 0, 1.6, RIM]],
  boards: [['S', 1.75, 3.6, 2.9, 3.8, 0.32, 'eye', 0.4], ['S', 1.8, 3.45, 0.1, 2.75, 0.09, 'happy', 0.15], ['S', 7.9, 9.9, 3.9, 4.35, 0.36, 'led', 0.7], ['S', 9.1, 9.9, 1.2, 2, 0.09, 'note']],
  pictures: {
    eye: [180, 88, (g, w, h) => { ground(g, w, h, '#f3f3f1'), (g.strokeStyle = '#2b2a3a'), (g.lineWidth = 5), (g.fillStyle = '#ffffff'), g.beginPath(), g.moveTo(44, 46), g.quadraticCurveTo(92, 2, 142, 46), g.quadraticCurveTo(92, 84, 44, 46), g.fill(), g.stroke(), (g.fillStyle = '#4a4f86'), g.beginPath(), g.arc(93, 43, 19, 0, 7), g.fill(), (g.fillStyle = '#15151d'), g.beginPath(), g.arc(93, 43, 9, 0, 7), g.fill(); }],
    happy: [160, 250, (g, w, h) => { ground(g, w, h, '#1e1f21'), (g.strokeStyle = '#4a4c4e'), (g.lineWidth = 2); for (let k = 0; k < 18; k++) g.beginPath(), g.moveTo(80, 130 + k * 12), g.lineTo(w, 90 + k * 12), g.moveTo(80, 90 + k * 12), g.lineTo(w, 130 + k * 12), g.stroke(); ground(g, 78, h, '#1e1f21'), says(g, 'Happy', 92, 48, 74, 'brush', 28, '#e9e8e4'), says(g, 'Place', 104, 78, 84, 'brush', 34, '#e9e8e4'), (g.fillStyle = '#8b9aa6'), g.fillRect(14, 104, 52, 14); }],
    led: plate(200, 46, '#101426', [['ΚΑΤΑΣΚΕΥΕΣ', 0.53, 'tech', 34, '#cfd6ff']]), note: [70, 70, (g, w, h) => { ground(g, w, h, '#e9e8e2'), (g.fillStyle = '#6b6e70'); for (let y = 12; y < 62; y += 11) g.fillRect(8, y, 54, 4); }],
  },
  glows: [['S', 2.6, 1.5, 2.6, 2.2, 1.9, 1.3]],
};

// ---- the grey tower over the pharmacy and Lonsdale
const GREY = 0xd6d5d0, lobby = entrance('S', 4, 6.9, 2.8, { wood: 0x3a3c3e, glass: 0.06, light: 0, jamb: 0x85837e });
const lonsdale = {
  name: 'tsimiski-mela-foka-s lonsdale', at: AT, seed: 8224, levels: 8, gf: 4.7, fh: 3, back: 1, first: 1, paint: GREY, slab: [0.28, 0xe4e3de], flats: { rail: 'bars', iron: 0xe0e0dc, cloth: false },
  ring: ring([652, 363.9, 1], [661, 370.7, 0], [653.3, 380.9, 2], [646.6, 375.9, 2], [647.6, 374.6, 2], [644.4, 372.2, 0]), frames: { S: { wall: 0 } }, storeys: { 0: [[0.4, 'blind'], [10.9, 'flats'], [11.28, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.7, 0, 0x8d8b86]],
  panes: [...lobby.panes, ['S', 0.4, 3.4, 0.2, 2.8, 0.05, BIG, PHARMACY, 3], ['S', 7.8, 11, 0.1, 2.5, 0.05, BIG, CLOTHES, 3], ['S', 0.4, 3.4, 3.65, 4.5, 0.05, BIG, OFFICE, 3, 1]],
  boxes: [...lobby.boxes, ['S', 0.1, 3.7, 2.85, 3.55, 0, 0.3, 0xecece8], ['S', 3.45, 3.8, -0.8, 2.85, 0, 0.2, 0xb4b2ac], ['S', 7.5, 11.28, 2.5, 3.4, 0, 0.7, 0x1c1c1e], ['S', 7.5, 7.8, -0.8, 4.6, 0, 0.2, 0x1c1c1e], ['S', 11, 11.28, -0.8, 4.6, 0, 0.2, 0x1c1c1e], ['S', 0.4, 10.9, 28.4, 28.55, 1.1, 1.3, 0xe4e3de], ...[0.4, 10.75].map((u) => ['S', u, u + 0.15, 25.7, 28.4, 1.1, 1.25, 0xe4e3de])],
  boards: [['S', 0.7, 3.5, 2.92, 3.48, 0.32, 'farm', 0.5], ['S', 0.12, 0.68, 2.92, 3.48, 0.33, 'cross', 0.9], ['S', 8.2, 10.4, 2.55, 3.35, 0.72, 'lonsdale', 0.6], ['S', 7.8, 11, 3.45, 4.6, 0.08, 'boxer', 0.15]],
  pictures: {
    cross: [50, 50, (g, w, h) => { ground(g, w, h, '#ecece8'), (g.fillStyle = '#25b35c'), g.fillRect(18, 4, 14, 42), g.fillRect(4, 18, 42, 14); }], farm: plate(280, 56, '#ecece8', [['ΦΑΡΜΑΚΕΙΟ', 0.53, 'plain', 38, '#2f7d4c']]),
    lonsdale: [220, 80, (g, w, h) => { ground(g, w, h, '#1c1c1e'), says(g, 'LONSDALE', w / 2, 34, w * 0.92, 'fat', 48, '#f1f1ef'), says(g, 'LONDON', w / 2, 68, 70, 'plain', 14, '#f1f1ef'); }],
    boxer: [260, 94, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#242424'), f.addColorStop(1, '#3d3a36'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#8f7d64'), g.beginPath(), g.ellipse(120, 82, 54, 32, 0, 0, 7), g.ellipse(196, 80, 36, 26, -0.3, 0, 7), g.fill(), (g.fillStyle = '#6e5d4b'), g.beginPath(), g.arc(158, 40, 17, 0, 7), g.fill(); }],
  },
  glows: [['S', 1.9, 1.5, 3, 2.2, 1.9, 1.8], ['S', 9.4, 1.5, 3, 2.1, 1.9, 1.8]],
};

// ---- the yellow flats with red balconies
const RED = 0xb23a34, YOLK = 0xe6d3a0, CLARET = 0x81211f, oak = entrance('S', 7, 8.9, 2.8, { wood: 0x2f2b28, glass: 0.3, light: 0, jamb: 0xe9dcb8, bars: true });
const body = {
  name: 'tsimiski-mela-foka-s body', at: AT, seed: 8223, levels: 5, gf: 4.4, fh: 3.2, back: 0, first: 1, paint: YOLK, slab: [0.38, RED], flats: { rail: 'bars', iron: 0x33302f, cloth: false },
  ring: ring([639.3, 354.2, 1], [652, 363.9, 0], [644.4, 372.2, 2], [634, 360.4, 0]), frames: { S: { wall: 0 } }, storeys: { 0: [[0.3, 'blind'], [6.5, 'flats'], [9.5, 'blind'], [15.6, 'flats'], [15.98, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.4, 0, YOLK]],
  panes: [...oak.panes, ['S', 0.6, 5.1, 1, 3.1, 0.05, BIG, CLOTHES, 3], ['S', 5.2, 6.1, 0.1, 3.1, 0.05, BIG, CLOTHES, 1], ['S', 10.2, 12.2, 1.1, 3.2, 0.09, BIG, SMALL, 1], ['S', 13.2, 15.3, 1.1, 3.2, 0.09, BIG, SMALL, 1], ...up(4, (k) => [['S', 7.1, 8.9, 5.2 + 3.2 * k, 6.8 + 3.2 * k, 0.05, BIG, OFFICE, 2, k + 1]])],
  boxes: [
    ...oak.boxes, ['S', 0, 6.6, 3.15, 4.1, 0, 0.25, CLARET], ['S', 0, 0.55, -0.8, 3.15, 0, 0.2, CLARET], ['S', 6.1, 6.6, -0.8, 3.15, 0, 0.2, CLARET], ['S', 0.55, 5.15, -0.8, 0.95, 0, 0.16, CLARET], ['S', 9.5, 15.95, -0.8, 3.9, 0, 0.07, 0xe9e6dc], ['S', 9.5, 15.95, 3.75, 3.95, 0, 0.3, 0xb7b3a8],
    ['S', 0.2, 6.6, 17.05, 17.3, 0, 1.4, RED], ['S', 9.4, 15.7, 17.05, 17.3, 0, 1.4, RED],
  ],
  boards: [['S', 2.3, 6.4, 3.25, 4, 0.27, 'evo', 0.5], ['S', 0.15, 1.5, 3.25, 4, 0.27, 'wings', 0.5], ['S', 9.6, 15.9, -0.3, 0.95, 0.09, 'tag'], ['S', 7.45, 8.45, 3.15, 3.75, 0.05, 'leaf']],
  pictures: {
    evo: plate(430, 78, '#81211f', [['EVOLUTION BODY', 0.53, 'tight', 58, '#e6e4e2']]),
    wings: [140, 78, (g, w, h) => { ground(g, w, h, '#81211f'), (g.fillStyle = '#e6e4e2'); for (const s of [-1, 1]) for (let k = 0; k < 4; k++) g.beginPath(), g.moveTo(70 + s * 20, 24 + k * 11), g.lineTo(70 + s * (62 - k * 9), 14 + k * 11), g.lineTo(70 + s * 20, 32 + k * 11), g.fill(); says(g, 'EB', 70, 40, 36, 'fat', 30, '#e6e4e2'); }],
    tag: [420, 84, (g, w, h) => { ground(g, w, h, '#dcd8cd'), (g.strokeStyle = '#3c3b3d'), (g.lineWidth = 4); for (const [x, k] of [[20, 0], [150, 1], [290, 2]]) { g.beginPath(), g.moveTo(x, 60); for (let j = 1; j < 9; j++) g.quadraticCurveTo(x + j * 12 - 8, (j + k) % 2 ? 6 : 78, x + j * 12, 24 + ((j * 17 + k * 9) % 36)); g.stroke(); } }],
    leaf: [80, 48, (g, w, h) => { ground(g, w, h, '#e6d3a0'), (g.fillStyle = '#b0563e'); for (const a of [-1.1, -0.55, 0, 0.55, 1.1]) g.beginPath(), g.ellipse(40 + Math.sin(a) * 17, 40 - Math.cos(a) * 20, 5, 16, a, 0, 7), g.fill(); }],
  },
  glows: [['S', 3, 1.7, 3.6, 2.2, 1.9, 1.8], ['S', 11.2, 1.7, 2.4, 2.2, 1.9, 1.4], ['S', 14.2, 1.7, 2.4, 2.2, 1.9, 1.4]],
};

// ---- the flats with stone balusters, over Centercare and the pharmacy
const SAND = 0xd2c6ba, GB = 6.3, FB = 3.1;
const centercare = {
  name: 'tsimiski-mela-foka-s centercare', at: AT, seed: 29378, levels: 7, gf: GB, fh: FB, back: 1, first: 9, paint: SAND,
  ring: ring([707.3, 406.1, 1], [717.1, 413.7, 0], [708.6, 425.7, 2], [698.5, 418.4, 0]), frames: { S: { wall: 0 } }, storeys: { 0: [[12.4, 'blind']] },
  plain: [['S', 0, null, -0.8, GB, 0, SAND]],
  panes: [['S', 0.8, 3.5, 0.1, 2.7, 0.05, BIG, SMALL, 2], ['S', 0.8, 3.5, 4.4, 5.7, 0.05, BIG, OFFICE, 2, 1], ['S', 7.4, 11, 0.1, 2.2, 0.05, BIG, PHARMACY, 3], ['S', 6.8, 11.7, 4.3, 5.8, 0.05, BIG, OFFICE, 4, 1], ...up(5, (k) => [['S', 1, 5.2, GB + FB * k + 0.1, GB + FB * k + 2.4, 0.05, BIG, OFFICE, 3, k + 1], ['S', 7, 11.2, GB + FB * k + 0.1, GB + FB * k + 2.4, 0.05, BIG, OFFICE, 3, k + 1]])],
  boxes: [
    ['S', 0, 0.75, -0.8, 6, 0, 0.3, 0xf0f0ee], ['S', 3.55, 4.3, -0.8, 6, 0, 0.3, 0xf0f0ee], ['S', 0.75, 3.55, 5.7, 6, 0, 0.3, 0xf0f0ee], ['S', 0, 4.3, 2.75, 4.3, 0, 0.36, 0xf0f0ee], ['S', 6.4, 6.65, -0.8, 6, 0, 0.3, 0xe0d8c8], ['S', 11.75, 12.4, -0.8, 6, 0, 0.3, 0xe0d8c8], ['S', 6.65, 11.75, 2.2, 2.8, 0, 0.22, 0x6d7a6c],
    ...up(6, (k) => [['S', k ? 0.4 : 0, 12.1, GB + FB * k - 0.35, GB + FB * k + 0.15, 0, 1.3, 0xd9cdc0], ['S', k ? 0.4 : 0, 12.1, GB + FB * k + 0.15, GB + FB * k + 1.05, 1.12, 1.26, 0x8d8378]]),
  ],
  cloths: [['S', 0.6, 11.9, GB + 5 * FB - 0.4, 1.2, 0.35, 0xeceae4]],
  boards: [
    ...up(6, (k) => [['S', k ? 0.4 : 0, 12.1, GB + FB * k + 0.12, GB + FB * k + 1.08, 1.29, 'stone']]), ['S', 0.35, 3.95, 3.2, 4, 0.38, 'care', 0.5], ['S', 0.1, 0.65, 0.1, 2.7, 0.32, 'brands', 0.2], ['S', 3.65, 4.2, 0.1, 2.7, 0.32, 'brands', 0.2], ['S', 0.05, 0.75, 4.5, 5.9, 0.32, 'nail', 0.1],
    ['S', 4.3, 6.4, -0.3, 6, 0.04, 'ramp'], ['S', 7.4, 11, 2.25, 2.78, 0.24, 'zoi', 0.6], ['S', 6.7, 11.7, 2.85, 4.2, 0.08, 'clover', 0.35], ['S', 6.7, 7.35, -0.1, 2.2, 0.08, 'leaves', 0.3], ['S', 11.05, 11.7, -0.1, 2.2, 0.08, 'leaves', 0.3],
  ],
  pictures: {
    stone: [560, 46, (g, w, h) => { ground(g, w, h, '#5f574e'), (g.fillStyle = '#d9cdc0'), g.fillRect(0, 0, w, 9), g.fillRect(0, 40, w, 6); for (const x of [0, 184, 368, 548]) g.fillRect(x, 0, 12, h); for (let x = 20; x < 545; x += 13) g.fillRect(x + 1, 9, 5, 31), g.beginPath(), g.ellipse(x + 3.5, 28, 5, 8, 0, 0, 7), g.fill(); }],
    care: [360, 80, (g, w, h) => { ground(g, w, h, '#f0f0ee'), says(g, 'CENTERCARE', w / 2, 32, w * 0.94, 'thin', 52, '#2b2c2e'), says(g, 'ΕΙΔΗ ΚΟΜΜΩΤΗΡΙΟΥ & ΟΝΥΧΟΠΛΑΣΤΙΚΗΣ', w / 2, 67, w * 0.9, 'plain', 16, '#2b2c2e'); }],
    brands: [44, 200, (g, w, h) => { ground(g, w, h, '#f3f3f1'), (g.fillStyle = '#5a5c5e'); for (let y = 16; y < h; y += 26) g.fillRect(9, y, 26, 5 + (y % 3) * 2); }],
    nail: [56, 112, (g, w, h) => { ground(g, w, h, '#f0f0ee'), (g.fillStyle = '#c8372e'), g.beginPath(), g.moveTo(16, 104), g.lineTo(10, 62), g.lineTo(38, 48), g.lineTo(48, 92), g.fill(), g.fillRect(24, 24, 11, 26); }],
    ramp: [110, 320, (g, w, h) => { g.scale(w / 130, h / 380), (w = 130), (h = 380); ground(g, w, h, '#cdb795'), (g.fillStyle = '#b79f7c'); for (let k = 0; k < 6; k++) g.beginPath(), g.moveTo(0, 20 + k * 24), g.lineTo(w, 62 + k * 18), g.lineTo(w, 72 + k * 18), g.lineTo(0, 34 + k * 24), g.fill(); (g.fillStyle = '#d9c6a6'), g.fillRect(0, 200, 86, 180), (g.fillStyle = '#7a6a55'), g.beginPath(), g.moveTo(86, 200), g.lineTo(w, 210), g.lineTo(w, 350), g.lineTo(86, h), g.fill(), (g.fillStyle = '#b5ab9c'), g.beginPath(), g.moveTo(0, h), g.lineTo(86, 350), g.lineTo(w, 346), g.lineTo(w, h), g.fill(); }],
    zoi: plate(360, 53, '#27382a', [['ζωή και υγεία', 0.5, 'round', 48, '#7ccf4a']]),
    clover: [330, 90, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#b9c93a'), f.addColorStop(0.3, '#2f6b35'), f.addColorStop(1, '#23482b'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#4fc06a'); for (const [x, y, a] of [[-15, -13, 0.8], [15, -13, -0.8], [-12, 14, -0.8], [12, 14, 0.8]]) g.beginPath(), g.ellipse(w * 0.52 + x, 45 + y, 18, 12, a, 0, 7), g.fill(); (g.fillStyle = '#d8d6ca'); for (const x of [0, 108, 216, 325]) g.fillRect(x, 0, 5, h); }],
    leaves: [50, 180, (g, w, h) => { ground(g, w, h, '#2f5c33'), (g.fillStyle = '#9ad046'); for (const [x, y, a] of [[18, 40, 0.5], [34, 84, -0.5], [16, 130, 0.6]]) g.beginPath(), g.ellipse(x, y, 9, 28, a, 0, 7), g.fill(); }],
  },
  glows: [['S', 2.1, 1.5, 3, 2.2, 1.9, 1.8], ['S', 9.2, 1.5, 3.6, 2.2, 1.9, 1.9]],
};

// ---- the yellow corner over enerwave
const LEMON = 0xe4d389, G6 = 4.6, H6 = 3.35, timber = entrance('S', 9, 11.2, 2.8, { wood: 0x80482a, glass: 0.5, light: 0.4, jamb: 0xdcd3ae });
const enerwave = {
  name: 'tsimiski-mela-foka-s enerwave', at: AT, seed: 28508, levels: 6, gf: G6, fh: H6, back: 0, first: 1, paint: LEMON, slab: [0.42, 0xeadb98], flats: { rail: 'bars', iron: 0x3b3c3f, cloth: false },
  ring: ring([698.5, 418.4, 2], [682.6, 406.6, 2], [689.2, 397.1, 1], [694.8, 396.4, 1], [707.3, 406.1, 0]), frames: { C: { wall: 2 }, S: { wall: 3 } }, storeys: { 2: [[0.8, 'blind'], [5.64, 'flats', { tint: LEMON }]], 3: [[1, 'blind'], [7.4, 'flats', { tint: LEMON }], [8.7, 'blind'], [11.7, 'flats', { tint: LEMON }], [12.7, 'blind'], [15.82, 'flats', { tint: LEMON }]] },
  plain: [['S', 0, null, -0.8, G6, 0, 0xd9cf9f], ['C', 0, null, -0.8, G6, 0, 0xb9b9b4]],
  panes: [...timber.panes, ['S', 0.6, 4, 0.2, 3.2, 0.05, BIG, OFFICE, 2], ['S', 4.6, 7.8, 0.2, 3.2, 0.05, BIG, OFFICE, 3], ...[9, 9.85, 10.7].map((u) => ['S', u, u + 0.5, 3.45, 4.15, 0.05, BIG, OFFICE, 1, 1])],
  boxes: [
    ...timber.boxes, ['S', 8.7, 11.5, 3.05, 3.25, 0, 0.45, 0xe2dcc2], ['S', 0, 8.2, 3.25, 4.2, 0, 0.25, 0x575b5d], ...[[0, 0.55], [4.05, 4.55], [7.85, 8.3]].map(([a, z]) => ['S', a, z, -0.8, 3.25, 0, 0.25, 0xd3d3cc]), ['S', 11.9, 15.82, 3.1, 4.2, 0, 0.25, 0xa9aaa6], ['C', 0, 5.64, 3.1, 4.2, 0, 0.25, 0xa9aaa6],
    ['S', 0, 15.82, G6 + 5 * H6 - 0.15, G6 + 5 * H6 + 0.2, 0, 1.2, 0xe6d78f], ['C', 0, 5.64, G6 + 5 * H6 - 0.15, G6 + 5 * H6 + 0.2, 0, 1.2, 0xe6d78f],
  ],
  boards: [['S', 2.2, 5.6, 3.35, 4.1, 0.27, 'wave', 0.5], ['S', 12.2, 15.4, -0.1, 3, 0.08, 'bills'], ['C', 0.5, 5.2, -0.1, 3, 0.08, 'bills'], ['S', 13, 15.4, 3.25, 4.05, 0.27, 'let', 0.1]],
  pictures: {
    wave: [340, 75, (g, w, h) => { ground(g, w, h, '#575b5d'), (g.fillStyle = '#35b06a'), g.beginPath(), g.ellipse(34, 38, 22, 15, -0.5, 0, 7), g.fill(), says(g, 'enerwave', w * 0.58, 38, w * 0.66, 'round', 48, '#f2f4f2'); }],
    bills: [320, 250, (g, w, h) => { ground(g, w, h, '#34383a'); const r = (k) => Math.abs((Math.sin(k * 91.7) * 437.5) % 1); for (let k = 0; k < 34; k++) (g.fillStyle = ['#cfccc2', '#a7aaa9', '#7f8a8c', '#d8d5cb', '#5f6a76'][k % 5]), g.fillRect(r(k) * 285, 8 + r(k + 50) * 195, 22 + r(k + 90) * 20, 28 + r(k + 130) * 24); (g.strokeStyle = '#3f8f80'), (g.lineWidth = 5); for (const x of [16, 130, 226]) g.beginPath(), g.ellipse(x + 34, 150, 30, 38, 0.4, 0.8, 6.2), g.stroke(), g.beginPath(), g.moveTo(x + 14, 180), g.lineTo(x + 52, 104), g.stroke(); }],
    let: [120, 40, (g, w, h) => { ground(g, w, h, '#a93436'), (g.fillStyle = '#ecdcd8'), g.fillRect(16, 10, 88, 8), g.fillRect(24, 25, 72, 5); }],
  },
  glows: [['S', 2.3, 1.6, 3, 2.2, 1.9, 1.6], ['S', 6.2, 1.6, 3, 2.2, 1.9, 1.6]],
};
export const PORTRAITS = { '23_28': { 22112: bank, 27827: eye, 8224: lonsdale, 8223: body, 29378: centercare, 28508: enerwave } };
