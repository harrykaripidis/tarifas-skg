// Ευριπίδου with Σωκράτους. Measured on Mapillary 2099837524169207 and 739191275352497 (December 2025), 791866835963170 and 1969839830025996 (June 2023), 583360833892932 (February 2023), 155434290286211 and 664753887948910 (April 2022).
// The camera positions beside Σωκράτους are some metres off, so widths there are fitted to the length of the walls on the map.
// The map joins low neighbours to 28735 and 20177: their rings are cut, and the low parts stand beside them as boxes.
import { BIG, OFFICE, ground, plate, says } from './draw.js';

const AT = [-796, -510];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawl = (g, x, y, w, h, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = Math.max(1.5, h * 0.06)), g.beginPath(), g.moveTo(x, y + h / 2); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 8, y + h * r(), x + (w * k) / 8, y + h * r()); g.stroke(); };
const lines = (g, x, y, w, n, step, col, thick = 2) => { const r = dice(n + 5); g.fillStyle = col; for (let k = 0; k < n; k++) g.fillRect(x, y + k * step, w * (0.6 + 0.4 * r()), thick); };

const RED = '#40100d';
/** Rubble wall with arched doors. arches: middles in metres; closed: with their red shutters open against the wall instead of glass doors. */
const rubble = (wide, high, arches, shutters) => (g, w, h) => {
  const m = w / wide, r = dice(31); ground(g, w, h, '#665c4d');
  for (let y = 0; y < h; y += m * 0.15) for (let x = -r() * m * 0.4; x < w; ) { const a = m * (0.14 + 0.3 * r()); (g.fillStyle = ['#7c766a', '#666056', '#8b867b', '#5d5850', '#756a5a'][Math.floor(r() * 5)]), g.fillRect(x, y, a - 1.2, m * 0.15 - 1.2), (x += a); }
  (g.fillStyle = '#c9c4b8'), g.fillRect(0, h - 2.95 * m, w, m * 0.17), g.fillRect(0, h - m * 0.35, w, m * 0.35);
  for (const c of arches) {
    const x = c * m, a = 0.8 * m, top = h - 2.95 * m;
    (g.fillStyle = '#d6d2c8'), g.beginPath(), g.arc(x, top, a * 1.36, Math.PI, 0), g.fill();
    g.fillRect(x - a * 1.36, top, a * 2.72, 0.17 * m), g.fillRect(x - a * 1.25, top, a * 2.5, 2.95 * m);
    (g.fillStyle = '#39464a'), g.beginPath(), g.arc(x, top, a, Math.PI, 0), g.fill();
    (g.strokeStyle = '#d9d6cd'), (g.lineWidth = 2), g.beginPath(), g.moveTo(x, top - a), g.lineTo(x, top), g.stroke();
    (g.fillStyle = RED), g.fillRect(x - a, top, a * 2, 2.95 * m), (g.fillStyle = '#4a1410'), g.fillRect(x - a, top, a * 2, m * 0.42);
    (g.fillStyle = '#241816'); for (const s of [-0.86, 0.06]) for (const [y, b] of [[0.5, 0.4], [1, 0.95]]) g.fillRect(x + a * s, top + y * m, a * 0.8, b * m);
    if (shutters) (g.fillStyle = '#380d0a'), g.fillRect(x - a * 1.75, top + 0.2 * m, a * 0.72, 2.6 * m), g.fillRect(x + a * 1.03, top + 0.2 * m, a * 0.72, 2.6 * m);
  }
  if (!shutters) (g.fillStyle = '#a98d63'), g.fillRect(3.25 * m, h - 2 * m, 0.7 * m, 0.55 * m), (g.fillStyle = '#23519c'), g.fillRect(0.62 * m, h - 2.75 * m, 0.55 * m, 0.28 * m);
};
function nuts(g, w, h) {
  ground(g, w, h, '#2a2620'), (g.fillStyle = '#3b3020'), g.fillRect(0, h * 0.04, w * 0.72, h * 0.19); says(g, 'ΞΗΡΟΚΑΡΠΑΔΙΚΟ', w * 0.36, h * 0.13, w * 0.62, 'slab', h * 0.12, '#c79a45');
  const r = dice(8); (g.fillStyle = '#17150f'), g.fillRect(w * 0.03, h * 0.28, w * 0.66, h * 0.72); (g.fillStyle = '#7fd9a8'), g.fillRect(w * 0.05, h * 0.44, w * 0.2, 4), g.fillRect(w * 0.42, h * 0.4, w * 0.22, 4);
  for (let k = 0; k < 90; k++) (g.fillStyle = ['#a9793a', '#c9b27a', '#7c3f26', '#5d6e3a'][k % 4]), g.fillRect(w * (0.04 + 0.6 * r()), h * (0.5 + 0.09 * (k % 5)), 10, 7);
  (g.fillStyle = '#0d0c0a'), g.fillRect(w * 0.29, h * 0.34, w * 0.1, h * 0.66); (g.fillStyle = '#b9b5aa'), g.fillRect(w * 0.72, 0, w * 0.28, h), (g.fillStyle = '#dcdad3'), g.fillRect(w * 0.78, h * 0.28, w * 0.17, h * 0.72), (g.fillStyle = '#4b4f50'), g.fillRect(w * 0.8, h * 0.33, w * 0.055, h * 0.25), g.fillRect(w * 0.875, h * 0.33, w * 0.055, h * 0.25);
}
const louvres = (g, w, h) => { ground(g, w, h, '#ddd9d0'), (g.fillStyle = '#47110b'), g.fillRect(w * 0.1, h * 0.05, w * 0.8, h * 0.9), (g.fillStyle = '#5b1714'); for (let y = h * 0.08; y < h * 0.93; y += 5) g.fillRect(w * 0.14, y, w * 0.33, 2), g.fillRect(w * 0.53, y, w * 0.33, 2); };
function wallSign(g, w, h) {
  ground(g, w, h, '#dfdeda'); const c = '#cf8378'; says(g, 'ΤΑ ΚΑΡΑΜΑΝΛΙΔΙΚΑ', w / 2, h * 0.16, w * 0.96, 'slab', h * 0.17, c), says(g, 'ΤΟΥ ΦΑΝΗ', w / 2, h * 0.32, w * 0.4, 'slab', h * 0.1, c);
  says(g, 'Sary', w * 0.62, h * 0.7, w * 0.5, 'brush', h * 0.46, c), lines(g, w * 0.16, h * 0.55, w * 0.22, 2, h * 0.1, c);
}
const WHITE = 0xdfdeda, TRIM = 0xcfcbc1;
const kara = {
  name: 'eyripidou-sokratous karamanlidika', at: AT, seed: 30605, levels: 2, gf: 4.7, fh: 3.9, back: 0, first: 9, paint: WHITE, slab: [0.1, WHITE], worn: 0.15,
  ring: [[-13.5, -21, 0], [-0.7, -18.7, 1], [-2.9, -3, 1], [-16.2, -5.1, 0]],
  frames: { E: { wall: 1 }, S: { wall: 2 } },
  storeys: { 1: [[15.85, 'blind']], 2: [[13.46, 'blind']] },
  plain: [['E', 0, 9, -0.8, 4.7, 0, 0x6f6556], ['E', 9, null, -0.8, 4.7, 0, 0xbdb8ac], ['S', 0, null, -0.8, 4.7, 0, 0x6f6556]],
  boxes: [
    ['E', 0, 0.55, -0.8, 4.68, 0, 0.09, 0xbdb7a9], ['S', 12.92, 13.46, -0.8, 4.68, 0, 0.09, 0xbdb7a9],
    ['E', 0, 15.85, 8.3, 8.62, 0, 0.5, TRIM], ['S', 0, 13.46, 8.31, 8.61, 0, 0.5, TRIM], ['E', 8.92, 9.04, 0, 8.3, 0.06, 0.18, 0xd6d4ce], ['S', 13.2, 13.32, 0, 8.3, 0.1, 0.22, 0xd6d4ce],
    ['S', 5.5, 8.9, 4.74, 4.94, 0, 1.1, 0xb9b3a6], ['S', 5.9, 6.15, 4.2, 4.73, 0, 0.7, 0xa9a396], ['S', 8.25, 8.5, 4.2, 4.73, 0, 0.7, 0xa9a396], ['E', 15.4, 15.85, 0, 8.3, 0, 0.12, 0xd9d6cd],
    ['E', 0.2, 8.6, 4.62, 4.68, 2.5, 2.56, 0x2e2d2b], ['E', 9.2, 15.7, 4.32, 4.38, 2.5, 2.56, 0x2e2d2b],
  ],
  rails: [['S', 5.55, 8.85, 4.94, 0.95, 1.04, 'ornate', 0x35322f]],
  cloths: [['E', 0.2, 8.6, 5, 2.5, 0.3, 0xa9bcb3], ['E', 9.2, 15.7, 4.7, 2.5, 0.3, 0x8f9a90]],
  boards: [
    ['E', 0.56, 8.9, 0, 4.68, 0.05, 'esk stone e'], ['S', 0.02, 12.9, 0, 4.68, 0.05, 'esk stone s'], ['E', 9.3, 15.35, 0, 3.9, 0.06, 'esk nuts', 0.25], ['E', 3.1, 6.1, 5.55, 7.35, 0.05, 'esk sary'],
    ...[1.5, 6.6, 9.4].map((u) => ['E', u, u + 1.05, 5.65, 7.55, 0.06, 'esk louvres']), ...[1.4, 4.2, 10.9].map((u) => ['S', u, u + 1.05, 5.65, 7.55, 0.06, 'esk louvres']), ['S', 6.65, 7.75, 4.96, 7.55, 0.06, 'esk louvres'],
  ],
  pictures: { 'esk stone e': [500, 281, rubble(8.34, 4.68, [1.8, 4.4, 7])], 'esk stone s': [540, 196, rubble(12.88, 4.68, [1.9, 5, 8, 11.2], true)], 'esk nuts': [424, 273, nuts], 'esk louvres': [44, 80, louvres], 'esk sary': [330, 198, wallSign] },
  glows: [['E', 11.5, 1.2, 3, 2.6, 1.6, 1.2]],
};

function delicatessen(g, w, h) {
  const m = w / 8.2, r = dice(12); ground(g, w, h, '#5f5650'); const Y = (y) => h - y * m;
  for (const [a, z] of [[0.45, 2.95], [3.3, 7.75]]) {
    (g.fillStyle = '#1b1716'), g.fillRect(a * m, Y(4.35), (z - a) * m, 4.35 * m), (g.fillStyle = '#6d635b'), g.fillRect((a + 0.08) * m, Y(4.25), (z - a - 0.16) * m, 0.98 * m);
    (g.fillStyle = '#3a2219'), g.fillRect((a + 0.1) * m, Y(2.3), (z - a - 0.2) * m, 1.6 * m), (g.fillStyle = '#ff8a4a'), g.fillRect((a + 0.3) * m, Y(1.75), (z - a - 0.7) * m, 4);
    for (let u = a + 0.12; u < z - 0.25; u += 0.17) (g.fillStyle = ['#a02a20', '#7a1c18', '#c24a30', '#5a1a16', '#d8c9ae'][Math.floor(r() * 5)]), g.fillRect(u * m, Y(3.2), m * 0.13, m * (0.4 + 0.5 * r()));
  }
  const oval = (x, y, a) => { (g.fillStyle = '#f1ece6'), g.beginPath(), g.ellipse(x, y, a, a * 0.62, 0, 0, 7), g.fill(), (g.fillStyle = '#c2272d'), g.beginPath(), g.ellipse(x, y, a * 0.92, a * 0.5, 0, 0, 7), g.fill(), says(g, 'ΜΙΡΑΝ', x, y, a * 1.6, 'plain', a * 0.52, '#fff'); };
  says(g, 'MIRAN', 1.7 * m, Y(3.76), 2.2 * m, 'comic', 0.72 * m, '#ece7e0'), oval(4 * m, Y(3.78), 0.42 * m), says(g, '...από το 1922', 6 * m, Y(4), 2 * m, 'comic', 0.3 * m, '#ece7e0'), says(g, 'παστουρμάς σουτζούκι', 6.1 * m, Y(3.6), 3 * m, 'comic', 0.3 * m, '#ece7e0');
  (g.fillStyle = '#b9b3a8'), g.fillRect(3.6 * m, Y(1.35), 3.4 * m, 0.5 * m), (g.fillStyle = '#7e3227'), g.fillRect(3.7 * m, Y(1.25), 3.2 * m, 0.25 * m), (g.fillStyle = '#4b423c'), g.fillRect(3.5 * m, Y(0.85), 1 * m, 0.7 * m), oval(4 * m, Y(0.5), 0.36 * m), oval(1.3 * m, Y(0.75), 0.33 * m);
}
function garden(g, w, h) { ground(g, w, h, '#3c4a22'); const r = dice(77); for (let k = 0; k < 1500; k++) { (g.strokeStyle = ['#5c7430', '#2c3a1a', '#7d9142', '#455a27', '#8a7a45', '#9aa58a'][Math.floor(r() * 6)]), (g.lineWidth = 2); const x = w * r(), y = h * r(); g.beginPath(), g.moveTo(x, y), g.lineTo(x + 10 * (r() - 0.5), y + 5 + 12 * r()), g.stroke(); } }
function tarp(g, w, h) { ground(g, w, h, '#8f918f'), (g.fillStyle = '#75756f'), g.fillRect(0, h * 0.34, w, h * 0.66), (g.fillStyle = '#1f3d35'), g.beginPath(), g.moveTo(w * 0.05, h * 0.36), g.lineTo(w * 0.45, h * 0.27), g.lineTo(w * 0.95, h * 0.33), g.lineTo(w * 0.86, h * 0.92), g.lineTo(w * 0.14, h * 0.7), g.fill(), (g.fillStyle = '#28594c'), g.beginPath(), g.moveTo(w * 0.05, h * 0.36), g.lineTo(w * 0.45, h * 0.27), g.lineTo(w * 0.5, h * 0.4), g.fill(); scrawl(g, w * 0.12, h * 0.76, w * 0.3, h * 0.16, '#e4e4e0', 3); }
const tufts = dice(9);
const miran = {
  name: 'eyripidou-sokratous miran', at: AT, seed: 20177, levels: 2, gf: 5.1, fh: 4.4, back: 0, first: 9, paint: 0x5b5a4c, slab: [0.1, 0x4a4a40],
  ring: [[2.6, 6.4, 1], [10.77, 7.6, 2], [6.9, 20, 2], [3.5, 27.3, 2], [-4.1, 25, 0]],
  frames: { M: { wall: 0 } },
  storeys: { 0: [[8.25, 'blind']] },
  plain: [['M', 0, null, -0.8, 5.1, 0, 0x5f5650]],
  boxes: [
    ['M', -0.15, 8.2, 4.88, 5.14, 0, 1.9, 0x34353c], ['M', 0, 8.2, 5.3, 9.45, 0, 0.3, 0x35421f], ['M', -0.15, 0.02, 5.2, 9.5, 0, 0.45, 0x2b2c33],
    ...Array.from({ length: 15 }, (_, k) => ['M', 0.1 + k * 0.53, 0.5 + k * 0.53, 9.2, 9.55 + 0.6 * tufts(), -0.1, 0.42 + 0.02 * (k % 3), [0x56692f, 0x6b7d3a, 0x47592a][k % 3]]),
    ['M', -3.45, -0.17, -0.8, 5.6, -9, -0.05, 0x8b8c88], ['M', 0, 0.38, -0.8, 4.86, 0, 0.14, 0x4e4742], ['M', 7.85, 8.2, -0.8, 4.86, 0, 0.14, 0x4e4742],
    ['M', 8.02, 8.18, 5.4, 8, 0.45, 1.05, 0x77736c],
  ],
  boards: [['M', 0, 8.2, 0, 4.86, 0.06, 'esk miran', 0.4], ['M', 0, 8.18, 5.3, 9.44, 0.36, 'esk garden'], ['M', -3.44, -0.18, 0, 5.58, 0, 'esk tarp']],
  pictures: { 'esk miran': [574, 340, delicatessen], 'esk garden': [330, 166, garden], 'esk tarp': [180, 310, tarp] },
  street: [0.6, 2.6, 4.6, 6.6].map((u) => ['bollard', 'M', u, 2]),
  glows: [['M', 1.7, 1.2, 3, 2.4, 2, 1.2], ['M', 5.5, 1.2, 3, 3, 2, 1.2]],
};

// The game's typefaces have no Chinese letters, and the system's are missing on some machines: so the name is drawn in strokes on a grid of 8.
const HANZI = ['1131 3113 1335 5317 1777 4171 4666 4474', '1117 1131 3133 3414 4171 5117 4377 7347', '2161 2125 2565 6165 4247 2517 5577 1277', '2262 2264 2464 6264 2343 3526 3575 7567 5537', '3115 5177 4426 2666 5567', '3115 5177 1373 4417 1767 5677'];
const hanzi = (g, x, y, size, step) => { (g.strokeStyle = '#d9d3b4'), (g.lineWidth = Math.max(2, size * 0.09)), g.beginPath(); HANZI.forEach((s, k) => s.split(' ').forEach(([a, b, c, d]) => (g.moveTo(x + k * step + (a * size) / 8, y + (b * size) / 8), g.lineTo(x + k * step + (c * size) / 8, y + (d * size) / 8)))); g.stroke(); };
function trading(g, w, h) { ground(g, w, h, '#1f6a9c'), hanzi(g, w * 0.1, h * 0.1, h * 0.48, w * 0.092), says(g, 'YAN LIN TRADING COMPANY', w * 0.36, h * 0.76, w * 0.62, 'plain', h * 0.24, '#dfe6ea'); for (const [t, y] of [['ΧΟΝΔΡΙΚΗ', 0.22], ['ΛΙΑΝΙΚΗ', 0.5], ['ΕΥΡΙΠΙΔΟΥ', 0.78]]) says(g, t, w * 0.86, h * y, w * 0.22, 'plain', h * 0.2, '#dfe6ea'); }
function bazaar(g, w, h) {
  ground(g, w, h, '#3b3e40'); const r = dice(21); (g.fillStyle = '#24282a'), g.fillRect(0, 0, w, h * 0.13), (g.fillStyle = '#565b5d'), g.fillRect(0, h * 0.2, w, h * 0.06); for (let x = 0; x < w; x += w / 7) g.fillRect(x, h * 0.26, 4, h);
  (g.fillStyle = '#14171a'), g.fillRect(w * 0.36, h * 0.3, w * 0.2, h * 0.7), (g.fillStyle = '#4c86ae'), g.fillRect(w * 0.73, h * 0.28, w * 0.1, h * 0.72);
  for (let k = 0; k < 120; k++) { const x = r() < 0.5 ? r() * 0.33 : 0.58 + r() * 0.4; (g.fillStyle = ['#c9b9a4', '#b2503f', '#d6d3cc', '#c98fa0', '#6d8c58', '#8f7550'][k % 6]), g.fillRect(w * x, h * (0.48 + 0.4 * r()), 13, 8); }
  (g.fillStyle = '#d3a02c'), g.fillRect(w * 0.27, h * 0.76, w * 0.07, h * 0.24), g.fillRect(w * 0.7, h * 0.8, w * 0.08, h * 0.2);
}
function painted(g, w, h) { ground(g, w, h, '#cfd3d4'), (g.fillStyle = '#6f4a78'), g.fillRect(0, h * 0.52, w, h * 0.48); for (let k = 0; k < 6; k++) scrawl(g, w * 0.05, h * (0.42 + 0.08 * k), w * 0.9, h * 0.15, ['#2b2b33', '#4fb0b4', '#e0dfe4'][k % 3], 11 + k); (g.fillStyle = '#2f7fc0'), g.fillRect(w * 0.1, h * 0.12, w * 0.7, h * 0.24), (g.fillStyle = '#eef2f5'), g.fillRect(w * 0.45, h * 0.15, w * 0.28, h * 0.17), (g.fillStyle = '#d8363a'), g.beginPath(), g.arc(w * 0.26, h * 0.22, w * 0.09, 0, 7), g.fill(); }
const PALE = 0xd3d9dd;
const yanlin = {
  name: 'eyripidou-sokratous yanlin', at: AT, seed: 20178, levels: 2, gf: 4.5, fh: 5, back: 0, first: 9, paint: PALE, slab: [0.1, PALE], worn: 0.2,
  ring: [[-4.1, 25, 2], [-4.6, 27.4, 2], [-11.6, 26.5, 0], [-6.5, 3.8, 1], [2.6, 6.4, 0]],
  frames: { F: { wall: 3 }, A: { wall: 3, from: [0.5, -2.4], to: [8.85, -2.4] }, L: { wall: 3, from: [0.5, 0], to: [0.5, -2.4] } },
  storeys: { 3: [[9.46, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.5, 0, 0x4a4e50]],
  panes: [['F', 0.75, 8.6, 5.75, 7.75, 0.04, BIG, OFFICE, 11, 1]],
  boxes: [['F', 0, 0.5, -0.8, 4.49, -2.6, 0, PALE], ['F', 8.85, 9.45, -0.8, 4.49, -2.6, 0, 0xd8d5cc], ['F', 0, 9.46, 4.5, 4.62, 0, 0.05, 0xb9c3ca], ['F', 0, 9.46, 9.35, 9.52, 0, 0.12, 0xc3c6c6], ['F', 0.65, 8.7, 5.6, 5.74, 0, 0.1, 0xb4bcc2], ['A', 0, 8.35, 2.85, 3.05, 0, 0.45, 0x6b7071]],
  floors: [['F', [[0.5, 0], [8.85, 0], [8.85, -2.4], [0.5, -2.4]], 4.48, false, 0xb5b7b5]],
  boards: [['A', 2.9, 8.3, 3.2, 4.15, 0.08, 'esk yanlin', 0.15], ['A', 1.8, 2.9, 3.1, 4.3, 0.14, 'esk euro', 0.15], ['A', 0, 8.35, 0, 2.84, 0.05, 'esk bazaar', 0.2], ['L', 0.05, 2.35, 0, 4.3, 0.04, 'esk painted']],
  rails: [['F', 2.9, 5, -0.1, 1, 1.7, 'bars', 0x2f4a3c], ['F', 6.3, 7.4, -0.1, 1, 1.7, 'bars', 0x2f4a3c]],
  street: [['planter', 'F', 8.1, 0.5]],
  pictures: { 'esk yanlin': [540, 95, trading], 'esk euro': plate(110, 120, '#a3211f', [['ΑΠΟ', 0.2, 'plain', 22, '#f2e9dc'], ['1€', 0.6, 'plain', 72, '#e9c75a']]), 'esk bazaar': [418, 142, bazaar], 'esk painted': [140, 262, painted] },
  glows: [['A', 4.2, 1.2, 3, 3, 2.4, 1]],
};

const YELLOW = '#d9a92c', FADED = '#a7a7a3';
function shoes(g, w, h) {
  ground(g, w, h, '#d9d5c8'); const m = w / 3.55, Y = (y) => h - y * m;
  (g.fillStyle = '#e0dfda'), g.fillRect(0, Y(4.55), w, 0.85 * m), (g.fillStyle = '#b5482f'), g.fillRect(1.2 * m, Y(4.5), w - 1.2 * m, 0.78 * m); for (const [k, t] of ['ΑΝΔΡΙΚΑ ΓΥΝΑΙΚΕΙΑ ΠΑΙΔΙΚΑ', 'ΧΟΝΔΡΙΚΗ ΛΙΑΝΙΚΗ'].entries()) says(g, t, 2.35 * m, Y(4.3 - 0.36 * k), 2.1 * m, 'slab', 0.24 * m, '#e2c9a8');
  lines(g, 0.1 * m, Y(4.4), m, 4, 0.17 * m, FADED, 3);
  (g.fillStyle = '#dcdbd6'), g.fillRect(0, Y(3.6), 1.05 * m, 1.05 * m), (g.fillStyle = YELLOW), g.fillRect(1.05 * m, Y(3.6), 2.2 * m, 1.05 * m); says(g, 'ΥΠΟΔΗΜΑΤΑ', 1.75 * m, Y(3.33), 2.8 * m, 'slab', 0.38 * m, '#8e2a20'), says(g, 'ΧΟΝΔΡΙΚΗ - ΛΙΑΝΙΚΗ', 1.75 * m, Y(2.95), 2.8 * m, 'slab', 0.27 * m, '#8e2a20'), lines(g, 1.3 * m, Y(2.7), 1.2 * m, 1, 5, '#8e2a20', 3);
  (g.fillStyle = '#15161a'), g.fillRect(1.05 * m, Y(2.4), 1.85 * m, 2.4 * m); const r = dice(5); for (let k = 0; k < 16; k++) (g.fillStyle = ['#d8d5cd', '#8fa5b5', '#b0726a', '#33527a', '#46484a'][k % 5]), g.fillRect((1.15 + 1.6 * r()) * m, Y(1.95 - 0.7 * r()), 0.16 * m, 0.42 * m);
  scrawl(g, 0.08 * m, Y(2), 0.9 * m, 0.9 * m, '#26262a', 41), scrawl(g, 0.1 * m, Y(2.35), 0.8 * m, 0.25 * m, '#4fae8c', 6), scrawl(g, 2.95 * m, Y(2.1), 0.55 * m, 1 * m, '#26262a', 9);
  for (let k = 0; k < 34; k++) (g.fillStyle = ['#b8352c', '#2d2f36', '#e0ddd6', '#3b6a9c', '#c77f3a'][Math.floor(r() * 5)]), g.fillRect((k % 2 ? 2.92 : 0.05) * m + r() * (k % 2 ? 0.4 : 0.75) * m, Y(0.85 - 0.2 * (k % 4)), 0.2 * m, 0.08 * m);
}
function hoarding(g, w, h) { ground(g, w, h, '#dcdcd8'), (g.fillStyle = '#d6b04a'), g.fillRect(0, h * 0.2, w, h * 0.09), says(g, 'ΧΟΝΔΡΙΚΗ - ΛΙΑΝΙΚΗ', w / 2, h * 0.245, w * 0.94, 'slab', h * 0.075, '#8e3a28'), lines(g, w * 0.08, h * 0.06, w * 0.8, 2, h * 0.06, '#bdbdb8', 7); for (const [k, t] of ['ΑΝΔΡΙΚΑ', 'ΓΥΝΑΙΚΕΙΑ', 'ΠΑΙΔΙΚΑ'].entries()) says(g, t, w * 0.3, h * (0.35 + 0.075 * k), w * 0.5, 'slab', h * 0.065, '#8f8f8b'); }
const shoeShop = {
  name: 'eyripidou-sokratous shoes', at: AT, seed: 20179, levels: 2, gf: 4.6, fh: 4.6, back: 0, first: 9, paint: 0xd9d6cc, slab: [0.1, 0xd0cdc3], worn: 0.3,
  ring: [[-11.6, 26.5, 2], [-12.7, 30.4, 2], [-16.8, 29.1, 0], [-10, 3, 1], [-6.5, 3.8, 0]],
  frames: { G: { wall: 3 } },
  storeys: { 3: [[3.59, 'blind']] },
  plain: [['G', 0, null, -0.8, 4.6, 0, 0xd0cbbd]],
  boxes: [['G', 1.5, 3.58, 4.62, 4.8, 0, 1, 0xbdb9b0], ['G', 0, 3.59, 9.05, 9.22, 0, 0.15, 0xc7c4ba], ['G', 0.95, 3.4, 2.42, 2.5, 0.08, 0.9, 0x77756f]],
  rails: [['G', 1.52, 3.56, 4.8, 0.95, 0.95, 'bars', 0x9b9c9a]],
  boards: [['G', 0.02, 3.57, 0, 4.58, 0.05, 'esk shoes', 0.12], ['G', 0.02, 3.57, 4.82, 9.03, 0.04, 'esk hoarding'], ['G', 2, 2.95, 4.82, 7.2, 0.07, 'esk door']],
  pictures: { 'esk shoes': [320, 413, shoes], 'esk hoarding': [213, 253, hoarding], 'esk door': [50, 125, (g, w, h) => { ground(g, w, h, '#8b8a84'); (g.fillStyle = '#55564f'); for (const x of [0.1, 0.55]) for (const y of [0.05, 0.38, 0.7]) g.fillRect(w * x, h * y, w * 0.35, h * 0.26); }] },
  glows: [['G', 1.9, 1, 2.6, 1.4, 2, 1]],
};

const CONCRETE = 0xcbc6be, MINT = 0xa6cfc0;
function mint(g, w, h) { ground(g, w, h, '#a6cfc0'); for (const [y, a] of [[0.1, 0.23], [0.46, 0.18]]) for (const x of [0.16, 0.6]) (g.fillStyle = '#c3ddd2'), g.fillRect(w * x - 4, h * y - 4, w * 0.2 + 8, h * a + 6), (g.fillStyle = '#4c5a58'), g.fillRect(w * x, h * y, w * 0.2, h * a), (g.fillStyle = '#c3ddd2'), g.fillRect(w * (x + 0.095), h * y, 3, h * a); (g.fillStyle = '#262523'), g.fillRect(0, h * 0.74, w, h * 0.26); const r = dice(14); for (let k = 0; k < 40; k++) (g.fillStyle = ['#b9b3a4', '#8c5a3a', '#5f7d86', '#c9a24a'][k % 4]), g.fillRect(w * r(), h * (0.82 + 0.13 * r()), 9, 6); scrawl(g, w * 0.36, h * 0.6, w * 0.24, h * 0.09, '#2a2c2c', 19); }
const poster = (back, bar) => (g, w, h) => { ground(g, w, h, back), (g.fillStyle = bar), g.fillRect(w * 0.05, h * 0.06, w * 0.9, h * 0.3), lines(g, w * 0.12, h * 0.46, w * 0.76, 4, h * 0.13, bar, 5); };
const shutter = (g, w, h) => { ground(g, w, h, '#5d5b57'); (g.fillStyle = '#413f3c'); for (let y = 2; y < h; y += 6) g.fillRect(0, y, w, 2); scrawl(g, w * 0.08, h * 0.35, w * 0.8, h * 0.35, '#1f1f22', 23); };
const up = [0, 1, 2, 3, 4, 5].map((k) => 4.5 + 3.05 * k);
const office = {
  name: 'eyripidou-sokratous office', at: AT, seed: 28735, levels: 7, gf: 4.5, fh: 3.05, back: 0, first: 9, paint: CONCRETE, slab: [0.1, CONCRETE], worn: 0.3,
  ring: [[5.16, -20.37, 0], [15.86, -18.07, 0], [10.9, -0.2, 1], [1.4, -2.5, 1]],
  frames: { S: { wall: 2 }, W: { wall: 3 }, A: { wall: 3, from: [0, -3], to: [18.26, -3] } },
  storeys: { 2: [[9.77, 'blind']], 3: [[18.26, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.5, 0, 0x6d6961], ['S', 3, null, -0.8, 4.5, 0, 0x9b958b]],
  panes: [...up.map((y, k) => ['W', 0.4, 17.85, y + 1.1, y + 2.55, 0.04, BIG, OFFICE, 15, k + 1]), ...up.map((y, k) => ['S', 3.6, 4.3, y + 0.9, y + 2.6, 0.04, BIG, OFFICE, 1, k + 1]), ...up.map((y, k) => ['S', 5.8, 9.5, y + 1.1, y + 2.55, 0.04, BIG, OFFICE, 4, k + 1])],
  boxes: [
    ...up.slice(1).map((y) => ['W', 0, 18.26, y + 0.1, y + 0.95, 0, 0.12, 0xd6d1c9]), ['W', -0.02, 18.26, 19.75, 20.75, 0.12, 0.6, 0xd6d1c9], ['W', 0, 18.26, 22.5, 22.85, 0, 0.6, 0xd6d1c9],
    ['W', 0, 18.26, 4.05, 4.75, 0, 0.7, 0xb8b2aa], ...[[0, 0.4], [5.6, 6.2], [12.1, 12.7], [17.65, 18.24]].map(([a, z]) => ['W', a, z, -0.8, 4.49, -0.6, -0.02, 0xa8a29a]), ['S', 2.98, 3.5, -0.8, 4.49, 0, 0.12, 0xa8a29a], ['S', 9.2, 9.76, -0.8, 4.49, 0, 0.12, 0xa8a29a],
    ['W', 0.42, 5.58, 2.5, 4.03, -0.25, -0.1, 0xbab7b0], ['W', 12.72, 13.3, 1.1, 2.3, -0.5, -0.05, 0xe0b21f],
    ['W', -7.4, -0.03, -0.8, 9, -11, -0.05, MINT], ['W', -7.4, -0.03, 8.8, 9.05, -0.04, 0.2, 0x95bfb0],
  ],
  floors: [['W', [[0, 0], [18.26, 0], [18.26, -3], [0, -3]], 4.48, false, 0x8f8b84]],
  cloths: [['W', -7.2, -0.3, 2.9, 2.1, 0.5, 0xb98a3c]],
  boards: [
    ['A', 0.5, 5.6, 0, 3, 0.05, 'esk shutter'], ['A', 6.3, 12, 2.9, 3.9, 0.08, 'esk olive'], ['A', 6.3, 9, 0, 2.8, 0.05, 'esk shutter'], ['A', 9.3, 12, 0, 2.8, 0.05, 'esk shutter'], ['A', 12.9, 16.6, 2.3, 4.1, 0.08, 'esk red'],
    ['S', 3.6, 5.9, 2.5, 3.9, 0.05, 'esk green'], ['S', 6.4, 9.1, 0, 3, 0.05, 'esk shutter'], ['W', -7.38, -0.05, 0, 8.78, 0, 'esk mint'],
  ],
  pictures: { 'esk mint': [210, 252, mint], 'esk shutter': [120, 120, shutter], 'esk olive': [200, 36, poster('#4b4a40', '#8b8776')], 'esk red': [200, 98, poster('#d9d4d2', '#b03a3a')], 'esk green': [150, 98, poster('#23463c', '#8fa096')] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_24': { 28735: office, 30605: kara }, '14_25': { 20177: miran, 20178: yanlin, 20179: shoeShop } };
