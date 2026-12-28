// Πατησίων by the BP station, with the dance school next to it and the empty neoclassical house across the road. Measured on Mapillary 688105135708153, 812664406567518, 558523985880553, 3032278900418804, 771837420872299,
// 153273140560989, 1442949889553890 and 516855973470634 (February 2022). See src/world/portrait.js for what the numbers are.
// The map draws the station four metres too far north and the neoclassical house two: the rings follow the photographs.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [63, -4860];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const bands = (g, w, h) => { ground(g, w, h, '#eef0ec'); (g.fillStyle = '#0c9a48'), g.fillRect(0, h * 0.2, w, h * 0.56); (g.fillStyle = '#0a7a3a'), g.fillRect(0, h * 0.2, w, h * 0.14); (g.fillStyle = '#b4dc3c'), g.fillRect(0, h * 0.47, w, h * 0.08); };
function sun(g, x, y, r) {
  (g.fillStyle = '#f4f6f0'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill();
  for (const [a, col, n] of [[0.92, '#0c8a42', 18], [0.7, '#7cc142', 18], [0.5, '#f5e63a', 18], [0.26, '#fbfae6', 12]]) {
    (g.fillStyle = col), g.beginPath();
    for (let k = 0; k < n * 2; k++) { const t = (k * Math.PI) / n, q = r * a * (k % 2 ? 0.8 : 1); g.lineTo(x + q * Math.cos(t), y + q * Math.sin(t)); }
    g.fill();
  }
}
const emblem = (g, w, h) => { bands(g, w, h), sun(g, w / 2, h / 2, h * 0.5); };
function pylon(g, w, h) {
  ground(g, w, h, '#e9ebe8'), says(g, 'bp', w * 0.72, h * 0.06, w * 0.4, 'plain', h * 0.07, '#0c8a42'), sun(g, w * 0.5, h * 0.29, w * 0.4);
  (g.fillStyle = '#0a7f45'), g.fillRect(0, h * 0.5, w, h * 0.29), (g.fillStyle = '#e9ebe8'), g.fillRect(0, h * 0.635, w, h * 0.014);
  (g.fillStyle = '#d8d64a'), g.fillRect(w * 0.08, h * 0.55, w * 0.18, h * 0.03), g.fillRect(w * 0.08, h * 0.69, w * 0.18, h * 0.03);
  says(g, '1569', w * 0.62, h * 0.715, w * 0.6, 'plain', h * 0.075, '#f2f6f0'), says(g, 'Castrol', w * 0.52, h * 0.86, w * 0.84, 'plain', h * 0.085, '#c8202c');
  (g.fillStyle = '#0a7f45'), g.fillRect(0, h * 0.94, w, h * 0.06);
}
const scrawl = (g, x, y, wide, lines, gap, col, seed) => { const r = dice(seed); g.fillStyle = col; for (let k = 0; k < lines; k++) for (let a = x; a < x + wide * (0.75 + 0.25 * r()); a += 11) g.fillRect(a, y + k * gap, 5 + 4 * r(), 3); };
function clinic(g, w, h) { ground(g, w, h, '#e4e5e0'), (g.strokeStyle = '#8c8f8c'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.09, h * 0.5, h * 0.24, 0, 7), g.moveTo(w * 0.09, h * 0.14), g.lineTo(w * 0.09, h * 0.86), g.stroke(); scrawl(g, w * 0.18, h * 0.36, w * 0.2, 2, 15, '#8a9a96', 3), scrawl(g, w * 0.44, h * 0.18, w * 0.5, 4, 14, '#7d8a9c', 9); }
function surgery(g, w, h) { ground(g, w, h, '#6d1b2a'), (g.fillStyle = '#e8e4e0'), g.fillRect(0, h * 0.72, w, h * 0.28), g.fillRect(w * 0.02, h * 0.14, w * 0.08, h * 0.4); says(g, 'ΠΛΑΣΤΙΚΗ ΧΕΙΡΟΥΡΓΙΚΗ', w * 0.55, h * 0.3, w * 0.82, 'plain', h * 0.3, '#f3ecea'), scrawl(g, w * 0.14, h * 0.55, w * 0.8, 1, 9, '#d9a9ae', 5), scrawl(g, w * 0.3, h * 0.84, w * 0.5, 1, 9, '#8d8683', 6); }
function pump(g, w, h) { ground(g, w, h, '#1c1f20'), (g.fillStyle = '#0c9a48'), g.fillRect(w * 0.1, h * 0.62, w * 0.8, h * 0.36), g.fillRect(w * 0.28, h * 0.08, w * 0.44, h * 0.2); (g.fillStyle = '#b9c7b8'), g.fillRect(w * 0.34, h * 0.12, w * 0.32, h * 0.1); (g.fillStyle = '#d8dcd8'), g.fillRect(w * 0.1, h * 0.36, w * 0.8, h * 0.05); (g.strokeStyle = '#050606'), (g.lineWidth = 5); for (const x of [0.2, 0.36, 0.64, 0.8]) g.beginPath(), g.moveTo(w * x, h * 0.42), g.quadraticCurveTo(w * (x + 0.08), h * 0.95, w * (x - 0.05), h * 0.6), g.stroke(); }

const WHITE = 0xdcdbd5, LEAF = 0x0b7d40;
// u of the station is counted from the red house; its wall 1 begins 15.9 m further on
const e = (u) => u - 15.9;
const station = {
  name: 'patision-h1 station', at: AT, seed: 26442, levels: 6, gf: 5.2, fh: 2.7, back: 0, first: 1, sun: true, paint: WHITE, slab: [0.36, 0xe2e1dc],
  flats: { rail: 'wall', iron: 0x4b5162, cloth: 0xaaa196 },
  ring: [[-45.2, -26.6, 1], [-8, -21.8, 1], [-8.2, -14, 1], [-9.5, -14.03, 1], [-9.9, 1.9, 0], [-26.1, -0.6, 2], [-27.6, -1.9, 2], [-27.6, -10.8, 2], [-30.2, -9.3, 2], [-43.3, -9.8, 2], [-45.5, -10.6, 0]],
  frames: {
    N: { wall: 0 }, B: { wall: 3 }, E: { wall: 1, from: [e(0), 0], to: [7.8, 0] }, A: { wall: 1, from: [e(7.9), -3.4], to: [7.4, -3.4] },
    G: { wall: 1, from: [e(2), -11], to: [e(7.9), -11] }, L: { wall: 1, from: [e(0.2), 0], to: [e(2), -11] }, R: { wall: 1, from: [e(7.9), -11], to: [e(7.9), -3.4] },
    PS: { wall: 1, from: [e(16.78), 4.7], to: [e(16.78), 6.3] }, PN: { wall: 1, from: [e(17.12), 6.3], to: [e(17.12), 4.7] },
  },
  storeys: { 0: [[5.5, 'blind'], [13.5, 'flats', { cloth: 0x2f6b4a }], [21.5, 'flats', { cloth: 0x2f6b4a }], [29.5, 'flats', { cloth: 0x2f6b4a }], [37.51, 'flats']], 1: [[7.8, 'blind']], 2: [[1.3, 'blind']], 3: [[0.3, 'blind'], [7.8, 'flats'], [15.6, 'flats'], [15.93, 'blind']] },
  plain: [['N', 3.4, null, -0.8, 5.2, 0, 0xd6d5cf], ['A', 0, null, -0.8, 4.5, 0, 0xd2d1ca], ['G', 0, null, -0.8, 4.5, 0, 0x2f302f], ['L', 0, null, -0.8, 4.5, 0, 0xb4b3ac], ['R', 0, null, -0.8, 4.5, 0, 0x8b8a85], ['E', 16.1, 17.5, 5.26, 18.4, 0.02, 0xb4b6c4]],
  panes: [['A', 1.6, 3.6, 1.2, 3.2, 0.05, SHOP, SMALL], ['A', 3.9, 4.6, 0, 3.2, 0.05, DOOR], ['A', 5.3, 6.4, 0, 3.2, 0.05, DOOR], ['A', 6.9, 9.6, 0.8, 3.4, 0.05, BIG, OFFICE], ['A', 9.9, 13.3, 0.8, 3.4, 0.05, BIG, OFFICE, 2],
    ...[0, 1, 2, 3, 4].map((k) => ['E', 16.35, 17.25, 6.1 + 2.7 * k, 7.4 + 2.7 * k, 0.05, WINDOW, 0, 1, k + 1])],
  boxes: [
    ['E', 0, 24.6, 4.45, 5.25, 0, 0.3, 0xeef0ec], ['N', 0, 14, 4.45, 5.25, 0, 0.9, 0xeef0ec], ['E', 0, 15.9, 5, 5.22, -1.6, 0, 0xc9c8c2],
    ['A', 0, 15.3, 3.6, 4.25, 0, 0.12, LEAF], ['N', 3.4, 14, 3.6, 4.2, 0, 0.1, LEAF], ['N', 5.4, 8, 0.7, 3.3, 0, 0.05, 0x1a8a50],
    ...[3.2, 3.42, 3.64].map((u) => ['E', u, u + 0.12, 0, 4.45, 0.02, 0.14, 0xe6e6e2]),
    ['E', 3, 6.9, -0.1, 0.15, 0.4, 1.8, 0x77766f], ['E', 4.5, 6, 0.15, 2.2, 0.75, 1.45, 0x1c1f20], ['E', 4.35, 4.43, 0.15, 2.5, 1, 1.1, 0xdadad6], ['E', 6.07, 6.15, 0.15, 2.5, 1, 1.1, 0xdadad6], ['E', 4.35, 6.15, 2.5, 2.58, 1, 1.1, 0xdadad6],
    ['E', 16.8, 17.1, 4.2, 8.5, 4.7, 6.3, 0xe9ebe8], ['E', 16.8, 17.1, -0.2, 4.2, 4.8, 5.15, 0xdfe0dc],
    ['E', 15.6, 24.1, 18.7, 18.95, -0.3, 0.5, 0xcfcec8], ['B', 0, 15.7, 18.7, 18.98, 0, 1.4, 0xcfcec8],
  ],
  floors: [['E', [[0, 0], [23.7, 0], [23.7, -11.2], [0, -11.2]], 4.48, false, 0xaaa9a3]],
  cloths: [['B', 3.4, 7.6, 7.75, 1.5, 0.6, 0xa89f92], ['B', 0.5, 7.4, 13.1, 1.7, 0.9, 0xa29a90], ['B', 7.9, 15.3, 13.1, 1.7, 0.7, 0xb3a78f], ['B', 0.5, 4, 15.8, 1.7, 0.9, 0x9a948c], ['B', 4.2, 15.3, 15.8, 1.7, 0.7, 0xa59d92]],
  boards: [['E', 0, 24.6, 4.45, 5.25, 0.32, 'bands', 0.55], ['N', -0.3, 14, 4.45, 5.25, 0.92, 'bands', 0.55], ['E', 9.8, 10.8, 4.4, 5.3, 0.36, 'emblem', 0.7], ['A', 2.2, 5.2, 3.62, 4.23, 0.15, 'shop', 0.4],
    ['PS', 0, 1.6, 4.2, 8.5, 0.03, 'pylon', 0.6], ['PN', 0, 1.6, 4.2, 8.5, 0.03, 'pylon', 0.6], ['E', 4.52, 5.98, 0.17, 2.18, 1.48, 'pump', 0.1],
    ['B', 5, 9.2, 8.25, 9.2, 1.55, 'clinic'], ['B', 10.5, 14.8, 8.3, 9.25, 1.55, 'surgery']],
  pictures: { bands: [32, 80, bands], emblem: [110, 100, emblem], pylon: [190, 510, pylon], pump: [150, 206, pump], clinic: [400, 90, clinic], surgery: [420, 92, surgery], shop: plate(270, 56, '#0b7d40', [['shop', 0.5, 'plain', 42, '#b9d8c4']]) },
  glows: [['A', 8, 1.6, 3.2, 4, 2.4, 1.2], ['E', 5.2, -2, 4.2, 4, 2.6, 1]],
  street: [['clear', 'E', 4.2, 5, 1.6, 'tree'], ['clear', 'E', 13.7, 4.2, 1.6, 'tree'], ['clear', 'E', 24, 4.7, 2.2, 'tree']],
};

function dance(g, w, h) {
  ground(g, w, h, '#d9c6b4'), (g.fillStyle = '#b5604f'), g.fillRect(w * 0.83, h * 0.06, w * 0.16, h * 0.88), g.fillRect(0, h * 0.88, w * 0.3, h * 0.12);
  (g.fillStyle = '#a8432f'), g.beginPath(), g.ellipse(w * 0.13, h * 0.5, w * 0.11, h * 0.38, -0.1, 0, 7), g.fill(), says(g, 'Salsa', w * 0.13, h * 0.48, w * 0.18, 'brush', h * 0.42, '#f6e6d2');
  says(g, 'ΣΧΟΛΗ ΧΟΡΟΥ', w * 0.54, h * 0.32, w * 0.5, 'slab', h * 0.36, '#8c2f28'), scrawl(g, w * 0.36, h * 0.66, w * 0.4, 1, 10, '#4b6a8c', 8), scrawl(g, w * 0.3, h * 0.82, w * 0.5, 1, 10, '#8a5a4c', 11), scrawl(g, w * 0.85, h * 0.22, w * 0.11, 3, 24, '#f3e4da', 12);
}
const upright = (g, w, h) => { ground(g, w, h, '#a81f2c'); [...'ΣΧΟΛΗ ΧΟΡΟΥ'].forEach((c, k) => says(g, c, w / 2, h * (0.07 + 0.086 * k), w, 'plain', h * 0.075, '#f4ecea')); };
const kibo = (g, w, h) => { ground(g, w, h, '#1b1a1e'), says(g, 'Kibo', w * 0.45, h * 0.4, w * 0.8, 'slab', h * 0.62, '#f2f0ec'), says(g, 'cafe', w * 0.74, h * 0.83, w * 0.4, 'brush', h * 0.32, '#e9e6e0'); };
function menu(g, w, h) { ground(g, w, h, '#17181a'), says(g, 'Kibo', w / 2, h * 0.12, w * 0.7, 'slab', h * 0.14, '#efece6'), says(g, 'TAKE AWAY', w / 2, h * 0.25, w * 0.8, 'plain', h * 0.06, '#d9d6d0'); for (let k = 0; k < 8; k++) (g.fillStyle = '#c9c6bf'), g.fillRect(w * 0.1, h * (0.33 + 0.08 * k), w * (0.35 + 0.06 * (k % 3)), 4), g.fillRect(w * 0.78, h * (0.33 + 0.08 * k), w * 0.13, 4); }
function bricks(g, w, h) { ground(g, w, h, '#8d7f72'); const r = dice(23), c = ['#a1705a', '#b08a72', '#94604c', '#b59c86', '#86604f']; for (let y = 0, n = 0; y < h; y += 9, n++) for (let x = n % 2 ? -14 : 0; x < w; x += 28) (g.fillStyle = c[Math.floor(r() * 5)]), g.fillRect(x + 1, y + 1, 26, 7); }
function entrance(g, w, h) { ground(g, w, h, '#4fae2c'), (g.strokeStyle = '#e8f0dc'), (g.lineWidth = 5), g.strokeRect(2, 2, w - 4, h - 4), says(g, 'ΕΙΣΟΔΟΣ', w / 2, h * 0.2, w * 0.7, 'plain', h * 0.17, '#a82a22'), says(g, 'ΣΧΟΛΗ ΧΟΡΟΥ', w / 2, h * 0.42, w * 0.86, 'slab', h * 0.17, '#eef6e4'), says(g, 'Salsa', w / 2, h * 0.65, w * 0.6, 'brush', h * 0.24, '#eef6e4'); (g.fillStyle = '#b52a22'), g.beginPath(), g.moveTo(w * 0.5, h * 0.82), g.lineTo(w * 0.8, h * 0.82), g.lineTo(w * 0.8, h * 0.76), g.lineTo(w * 0.92, h * 0.86), g.lineTo(w * 0.8, h * 0.95), g.lineTo(w * 0.8, h * 0.9), g.lineTo(w * 0.5, h * 0.9), g.fill(); }
function inside(g, w, h) { ground(g, w, h, '#7d776c'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, 'rgba(20,18,16,.85)'), f.addColorStop(1, 'rgba(20,18,16,.6)'); for (const x of [0.04, 0.3, 0.72]) (g.fillStyle = '#1b1715'), g.fillRect(w * x, h * 0.2, w * 0.13, h * 0.8), (g.fillStyle = '#6e2f28'), g.fillRect(w * (x + 0.02), h * 0.42, w * 0.09, h * 0.08); (g.fillStyle = f), g.fillRect(0, 0, w, h); }
const sash = (g, w, h) => { ground(g, w, h, '#e6e2da'); for (const x of [0.12, 0.54]) for (const [y, b] of [[0.06, 0.24], [0.35, 0.26], [0.66, 0.28]]) (g.fillStyle = '#4a5358'), g.fillRect(w * x, h * y, w * 0.34, h * b), (g.fillStyle = 'rgba(205,215,215,.25)'), g.fillRect(w * x, h * y, w * 0.12, h * b); };

const BRICK = 0xa85c46, TRIM = 0xe2ded5;
const school = {
  name: 'patision-h1 school', at: AT, seed: 26435, levels: 2, gf: 5.1, fh: 4.2, back: 0, first: 9, sun: false, paint: BRICK, slab: [0.2, TRIM],
  ring: [[-9.3, 1.8, 1], [-11.2, 4.7, 1], [-11.3, 14.8, 0], [-19.7, 13.4, 2], [-19.4, 11.1, 2], [-21.5, 10.7, 2], [-21.7, 11.9, 2], [-30.5, 10.4, 0], [-29.9, 6, 2], [-27.7, 6, 2], [-24.7, -0.4, 0]],
  frames: {
    C: { wall: 0 }, M: { wall: 1 }, T: { wall: 1, from: [8.4, 5], to: [8.4, 0.05] }, V: { wall: 1, from: [0.25, 0.95], to: [0.25, 0.15] },
    KS: { wall: 1, from: [5.08, 5.3], to: [5.08, 7.7] }, KN: { wall: 1, from: [5.32, 7.7], to: [5.32, 5.3] }, Q: { wall: 1, from: [8.42, 5.6], to: [8.42, 5] },
  },
  storeys: { 0: [[3.47, 'blind']], 1: [[10.1, 'blind']] },
  plain: [['M', 0, null, -0.8, 5.1, 0, 0x68635b], ['C', 0, null, -0.8, 5.1, 0, 0xc9c6bf]],
  panes: [],
  boxes: [
    ...[0.1, 2.85, 5.95].flatMap((u) => [['M', u - 0.2, u + 1.5, 8.35, 8.6, 0, 0.18, TRIM], ['M', u - 0.12, u, 6, 8.35, 0, 0.1, TRIM], ['M', u + 1.3, u + 1.42, 6, 8.35, 0, 0.1, TRIM], ['M', Math.max(0, u - 0.7), u + 2, 5.5, 5.72, 0, 0.5, TRIM], ['M', Math.max(0, u - 0.6), u + 1.9, 5.15, 5.5, 0, 0.4, BRICK]]),
    ['M', 0, 10.1, 9.05, 9.2, 0, 0.15, TRIM], ['C', 0, 3.47, 9.05, 9.2, 0, 0.15, TRIM], ['M', 0, 10.1, 9.2, 9.65, -0.25, 0.02, BRICK],
    ...[0.6, 3.2, 5.9].map((u) => ['M', u, u + 0.06, 9.3, 11.4, -0.2, -0.14, 0x3b3a38]), ['M', 0, 6.9, 9.65, 10.95, -0.12, -0.02, 0x8a7a6c],
    ['M', 0, 4.4, -0.3, 0.95, 5, 5.25, 0xd3d1ca], ['M', 0, 0.6, -0.3, 1.5, 4.9, 5.35, 0xb9b8b4], ['M', 8.2, 8.4, -0.3, 1, 0.05, 5, 0xc6cbc6],
    ['M', 4.4, 5.5, -0.3, 2, 4.9, 5.4, 0x9a7a66], ['M', 6.95, 8.4, -0.3, 1.9, 4.9, 5.5, 0x9a7a66], ['M', 4.35, 5.55, 2, 2.07, 4.85, 5.45, 0xb9b5ac], ['M', 6.9, 8.45, 1.9, 1.97, 4.85, 5.55, 0xb9b5ac],
    ['M', 5.12, 5.28, 2.07, 6.3, 5.1, 5.26, 0x55585c], ['M', 5.1, 5.3, 4.4, 6.3, 5.3, 7.7, 0x1b1a1e],
    ['M', 0.1, 0.2, 0.9, 3.3, 5, 5.1, 0x5a5c5e], ['M', 8.25, 8.35, 1, 3.3, 4.8, 4.9, 0x5a5c5e], ['M', 0, 8.5, 3.22, 3.42, 5.1, 5.2, TRIM],
    ...[0.5, 1.4, 2.3, 3.2, 4.1].map((u) => ['T', u, u + 0.75, 1, 1.3, -0.2, 0.05, 0xc9c5bb]),
    ['V', 0, 0.8, 6, 9, -0.05, 0, 0xa81f2c],
  ],
  rails: [['T', 0.1, 4.9, 1.35, 1.95, -0.02, 'glass', 0x565d59], ...[0.1, 2.85, 5.95].map((u) => ['M', Math.max(0, u - 0.65), u + 1.95, 5.72, 0.45, 0.45, 'bars', TRIM])],
  cloths: [['M', 0, 8.5, 4.3, 5.2, 0.9, 0xd2d0c8]],
  hedges: [['M', 0.7, 4.3, 4.65, 1.4], ['T', 0.5, 4.8, 0.02, 1.8]],
  boards: [['M', 0, 6.9, 9.65, 10.95, 0.03, 'dance', 0.15], ['V', 0, 0.8, 6, 9, 0.03, 'upright', 0.2], ['KS', 0, 2.4, 4.4, 6.3, 0.03, 'kibo', 0.35], ['KN', 0, 2.4, 4.4, 6.3, 0.03, 'kibo', 0.35],
    ['M', 4.4, 5.5, 0, 2, 5.43, 'bricks'], ['M', 6.95, 8.4, 0, 1.9, 5.53, 'bricks'], ['Q', 0, 0.6, 0, 1.9, 0.02, 'bricks'], ['M', 4.55, 5.35, 0.1, 1.75, 5.47, 'menu', 0.1], ['M', 5.6, 6.8, 2.2, 3.1, 4.9, 'entrance', 0.35],
    ['M', 0.05, 8.3, 0, 4.1, 0.05, 'inside', 0.12], ...[0.1, 2.85, 5.95].map((u) => ['M', u, u + 1.3, 5.75, 8.35, 0.05, 'sash'])],
  pictures: { dance: [660, 124, dance], upright: [70, 262, upright], kibo: [260, 206, kibo], menu: [104, 214, menu], bricks: [140, 200, bricks], entrance: [150, 112, entrance], inside: [410, 204, inside], sash: [90, 180, sash] },
  glows: [['M', 3, 2.4, 3.6, 4, 2.2, 1.1]],
};

function shutters(g, w, h) {
  ground(g, w, h, '#5b4a3a'); for (const x of [0.07, 0.52]) { (g.fillStyle = '#a39c8e'), g.fillRect(w * x, h * 0.03, w * 0.41, h * 0.95); for (let k = 0; k < 2; k++) for (let y = 0.06; y < 0.93; y += 0.022) (g.fillStyle = '#6a6358'), g.fillRect(w * (x + 0.04 + 0.19 * k), h * y, w * 0.15, h * 0.011); (g.fillStyle = '#8b8477'), g.fillRect(w * x, h * 0.48, w * 0.41, h * 0.04); }
}
function doorway(g, w, h) { ground(g, w, h, '#1d1a18'); (g.fillStyle = '#4b3f34'); for (const x of [0.12, 0.52]) g.fillRect(w * x, h * 0.22, w * 0.35, h * 0.78); (g.fillStyle = '#262220'); for (const x of [0.18, 0.58]) g.fillRect(w * x, h * 0.28, w * 0.23, h * 0.36), g.fillRect(w * x, h * 0.7, w * 0.23, h * 0.22); }
function paint(g, w, h) {
  ground(g, w, h, '#8f8878'); const r = dice(31); (g.fillStyle = '#c3b23a'), g.fillRect(0, h * 0.12, w * 0.94, h * 0.72);
  g.lineCap = 'round'; for (let x = 12; x < w * 0.93; x += 34) { (g.strokeStyle = r() < 0.75 ? '#1d1d1f' : '#e4e0d2'), (g.lineWidth = 6), g.beginPath(), g.moveTo(x, h * (0.25 + 0.5 * r())); for (let k = 0; k < 3; k++) g.lineTo(x + 26 * r(), h * (0.22 + 0.52 * r())); g.stroke(); }
  (g.fillStyle = 'rgba(50,45,38,.35)'); for (let k = 0; k < 16; k++) g.fillRect(w * r(), h * 0.5 * r(), 5 + 9 * r(), h * 0.5);
}

const OCHRE = 0xb5904a, GREY = 0xa39a87, DARK = 0x7d7465, IRON = 0x2a2826, SOOT = 0x927a58;
// an iron balcony on two brackets: frame, from, to, height of its floor, depth
const balcony = (f, a, z, y, o) => [['' + f, a, z, y - 0.16, y, 0, o, DARK], ...[a + 0.25, z - 0.5].map((u) => [f, u, u + 0.25, y - 0.65, y - 0.16, 0, o * 0.65, DARK]), ...[a, z - 0.04].map((u) => [f, u, u + 0.04, y + 0.86, y + 0.9, 0, o, IRON])];
const ledges = [['W', 0.3, 4.9, 6.75, 0.85], ['W', 5.9, 9, 6.75, 0.75], ['W', 9.3, 12.2, 6.75, 0.75], ['W', 17.3, 19.7, 6.75, 0.75], ['W', 20.4, 22.8, 6.75, 0.75], ['W', 23.6, 26.1, 6.75, 0.75], ['W', 1.3, 4.8, 2.6, 0.75], ['N', 1.2, 4.6, 6.75, 0.85], ['N', 10.1, 13.8, 6.75, 0.85], ['N', 1.5, 4.4, 2.6, 0.75], ['N', 10.4, 13.4, 2.6, 0.75]];
const tops = { W: 26.6, N: 14.75, Z: 10.3 };
const old = {
  name: 'patision-h1 empty', at: AT, seed: 18790, levels: 3, gf: 3.1, fh: 4.1, back: 0, first: 9, sun: false, paint: GREY, slab: [0.2, DARK], worn: { W: 0.7, N: 0.9, Z: 0.7 },
  ring: [[34.3, -10.8, 2], [34.3, -5.5, 2], [29.3, -5.6, 2], [29.2, -2.5, 2], [36, -2.3, 2], [35.8, 5.6, 2], [30.8, 5.5, 2], [30.7, 9.2, 1], [20.35, 9.2, 1], [21.15, -17.4, 1], [35.9, -17, 0], [35.8, -10.8, 2]],
  frames: { Z: { wall: 7 }, W: { wall: 8 }, N: { wall: 9 } },
  storeys: { 7: [[10.35, 'blind']], 8: [[26.6, 'blind']], 9: [[14.75, 'blind']] },
  plain: [
    ['W', 0, null, -0.8, 3.1, 0, OCHRE, 0.75], ['N', 0, null, -0.8, 3.1, 0, SOOT, 0.9], ['Z', 0, null, -0.8, 3.1, 0, GREY, 0.7],
    ['W', 1.1, 12.4, 3.1, 6.1, 0.02, OCHRE, 0.7], ['W', 17.5, 25.6, 3.1, 6.1, 0.02, OCHRE, 0.7], ['N', 1.1, 13.6, 3.1, 6.1, 0.02, SOOT, 0.9],
  ],
  panes: [],
  boxes: [
    ...Object.entries(tops).flatMap(([f, l]) => [[f, 0, l, 10.95, 11.35, 0, 0.7, DARK], [f, 0, l, 10.3, 10.5, 0, 0.2, GREY], [f, 0, l, 6.15, 6.3, 0, 0.14, GREY], [f, 0, l, 11.35, 11.6, -0.25, 0.1, 0xc4b795], [f, 0, l, 12.3, 12.5, -0.25, 0.1, 0xc4b795]]),
    ...Array.from({ length: 24 }, (_, k) => ['W', 0.3 + 1.11 * k, 0.55 + 1.11 * k, 10.65, 10.95, 0, 0.5, DARK]), ...Array.from({ length: 13 }, (_, k) => ['N', 0.3 + 1.14 * k, 0.55 + 1.14 * k, 10.65, 10.95, 0, 0.5, DARK]),
    ...[0, 5.2, 12.3, 16.8, 21.5, 25.8].map((u) => ['W', u, u + 0.8, 11.6, 12.75, -0.3, 0.13, 0xc4b795]), ...[0, 4.6, 9.3, 13.95].map((u) => ['N', u, u + 0.8, 11.6, 12.75, -0.3, 0.13, 0xc4b795]),
    ...[[0, 1.1], [4.95, 5.85], [12.4, 13.2], [16.7, 17.5], [25.6, 26.6]].flatMap(([a, z]) => [['W', a, z, -0.8, 10.95, 0, 0.16, 0xb0a288], ['W', a - 0.05, z + 0.05, 9.95, 10.25, 0, 0.26, GREY]]),
    ...[[0, 1.1], [4.7, 5.5], [9.1, 9.9], [13.65, 14.75]].map(([a, z]) => ['N', a, z, -0.8, 10.95, 0, 0.16, 0x9b8a6d]),
    ['W', 0, 26.6, -0.8, 0.5, 0, 0.2, 0x9c9484], ['N', 0, 14.75, -0.8, 0.8, 0, 0.2, 0x857b6a],
    ['N', 4.9, 9.6, -0.8, 3.75, 0, 1.6, 0x8a4232], ['N', 7.9, 8.9, 0.5, 2.9, 1.6, 1.63, 0x2d2a27], ['N', 6.1, 6.5, 2, 2.8, 1.6, 1.63, 0x2d2a27],
    ['W', 13.4, 16.6, 0, 0.5, 0, 1.1, 0x8f8778],
    ['W', -7.6, 26.6, -0.3, 0.45, 7.4, 7.65, 0x8f8878], ['N', 0, 14.75, -0.3, 0.5, 3.2, 3.42, 0x7d7667],
    ...ledges.flatMap((b) => balcony(...b)),
  ],
  rounds: [['W', 15, 0, 1.6, 3.25, 3.42, 0x6b5f50, -90, 90]],
  rails: [
    ...ledges.map(([f, a, z, y, o]) => [f, a, z, y, 0.9, o, 'ornate', IRON]), ['W', 0.8, 25.8, 11.6, 0.7, -0.08, 'bars', 0xc4b795], ['N', 0.8, 13.95, 11.6, 0.7, -0.08, 'bars', 0xc4b795],
    ['W', 0, 26.6, 0.45, 1.05, 7.52, 'bars', 0x3d3a36], ['N', 0, 14.75, 0.5, 1.05, 3.3, 'bars', 0x3d3a36],
  ],
  cloths: [['N', 4.6, 9.9, 4.3, 2, 0.5, 0x96503a]],
  boards: [
    ...[2.35, 7, 10.15, 17.9, 21, 24.2].map((u) => ['W', u, u + 1.35, 6.8, 9.8, 0.05, 'shutters']), ['W', 14.35, 15.65, 7.3, 9.8, 0.05, 'shutters'],
    ['W', 2.6, 3.8, 2.65, 5.4, 0.06, 'shutters'], ...[7, 10.2].flatMap((u) => [['W', u, u + 1.4, 3.7, 5.45, 0.06, 'shutters'], ['W', u, u + 1.4, 0.75, 2.35, 0.05, 'shutters']]),
    ...[17.8, 21, 24.2].flatMap((u) => [['W', u, u + 1.2, 2.55, 4.95, 0.06, 'shutters'], ['W', u + 0.1, u + 1.1, 0.55, 1.25, 0.05, 'shutters']]),
    ['W', 13.9, 16.1, 0.5, 3.2, 0.05, 'doorway'], ['N', 2.3, 3.6, 6.8, 9.8, 0.05, 'shutters'], ['N', 11.1, 12.4, 6.8, 9.8, 0.05, 'shutters'], ['N', 6.9, 7.9, 7.4, 9.8, 0.05, 'shutters'],
    ...[2.1, 3.35].flatMap((u) => [['N', u, u + 0.9, 2.65, 5.1, 0.06, 'shutters'], ['N', u, u + 0.9, 0.95, 2.35, 0.05, 'shutters']]), ['N', 11.5, 12.6, 2.65, 5.1, 0.06, 'shutters'], ['N', 11.5, 12.6, 0.95, 2.35, 0.05, 'shutters'],
    ['W', 12.6, 26.6, -0.05, 0.95, 7.68, 'paint'],
  ],
  pictures: { shutters: [110, 230, shutters], doorway: [160, 196, doorway], paint: [700, 60, paint] },
  street: [
    ['clear', 'W', 15.9, 9.4, 1.6, 'tree'], ['clear', 'N', 1.4, 7.4, 1.6, 'tree'],
    ['mulberry', 'W', 14.1, 9.3, 0.7], ['mulberry', 'W', 19, 9.3, 1], ['bush', 'W', 3.6, 3.4, 1.3], ['bush', 'W', 12.2, 2.4, 1], ['bush', 'W', 21.6, 4.6, 1.7], ['bush', 'W', 24.4, 4.4, 1.8], ['bush', 'N', 6.2, 2.4, 0.8],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_7': { 26442: station, 26435: school, 18790: old } };
