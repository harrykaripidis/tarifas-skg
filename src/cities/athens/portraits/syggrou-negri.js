// Συγγρού with Θεόδωρου Νέγρη. Measured on Mapillary 1040618723311858, 1179271999519889, 182946304183590, 591486762640751, 5560319760691139, 729916398067261, 1162841487632471 and 838409533806439 (all July 2022).
// The map lets the orthopaedic house run 4.4 m too far north, over the low car-rental house, and the two office houses begin elsewhere too: the rings here follow the photographs.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-450, 972];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const long = (ring, i) => { const a = ring[i], b = ring[(i + 1) % ring.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
const times = (n, f) => Array.from({ length: n }, (_, k) => f(k));
/** Lettering that the photographs do not give for certain, or that is somebody's surname. */
const strokes = (g, x, y, w, h, col, seed) => { const r = dice(seed); (g.fillStyle = col); for (let u = x; u < x + w - h * 0.5; u += h * 0.85) { const a = h * (0.35 + 0.25 * r()); g.fillRect(u, y, h * 0.16, h), g.fillRect(u, y + h * [0, 0.42, 0.84][Math.floor(r() * 3)], a, h * 0.16); if (r() > 0.4) g.fillRect(u + a, y, h * 0.16, h); } };
const scrawl = (g, x, y, w, h, col, seed, thick) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * r()); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + w * (k - 0.5) / 8 + w * 0.1 * (r() - 0.5), y + h * (k % 2 ? -0.1 : 1.1), x + (w * k) / 8, y + h * r()); g.stroke(); };
const glass = (g, x, y, w, h) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, '#46525a'), f.addColorStop(1, '#171b1e'), (g.fillStyle = f), g.fillRect(x, y, w, h), (g.fillStyle = 'rgba(210,225,230,.1)'), g.fillRect(x + w * 0.55, y, w * 0.14, h); };

function green(g, w, h) {
  ground(g, w, h, '#1b1d1c'); const m = w / 3.1;
  glass(g, m * 0.2, h * 0.3, w - m * 0.4, h * 0.7);
  (g.fillStyle = '#62b33a'), g.fillRect(0, h * 0.27, m * 0.14, h), g.fillRect(w - m * 0.14, h * 0.27, m * 0.14, h);
  (g.fillStyle = '#d9dcd8'), g.fillRect(m * 0.3, h * 0.78, m * 1.3, h * 0.16), (g.fillStyle = '#62b33a'), g.fillRect(m * 0.3, h * 0.94, m * 1.3, h * 0.03);
  says(g, 'green', w * 0.26, h * 0.12, w * 0.4, 'plain', m * 0.44, '#7cc44a', 400), says(g, 'MOTION', w * 0.69, h * 0.12, w * 0.5, 'plain', m * 0.4, '#eef0ec', 800);
  says(g, 'car and van rental', w * 0.64, h * 0.2, w * 0.56, 'plain', m * 0.17, '#e4e7e2', 500), says(g, '29', w * 0.82, h * 0.38, w * 0.2, 'plain', m * 0.24, '#b9cf5a');
}
function ortho(g, w, h) {
  ground(g, w, h, '#1f2c4d'), (g.fillStyle = '#2b3f8f'), g.fillRect(0, 0, w * 0.2, h), (g.fillStyle = '#eef0f4');
  g.beginPath(), g.arc(w * 0.1, h * 0.2, h * 0.09, 0, 7), g.fill(), g.beginPath(), g.moveTo(w * 0.085, h * 0.3), g.lineTo(w * 0.115, h * 0.3), g.lineTo(w * 0.105, h * 0.62), g.lineTo(w * 0.09, h * 0.62), g.fill();
  says(g, 'ΟΡΘΟΠΕΔΙΚΟΣ', w * 0.1, h * 0.73, w * 0.18, 'plain', h * 0.14, '#eef0f4'), says(g, 'ΚΟΣΜΟΣ', w * 0.1, h * 0.88, w * 0.18, 'plain', h * 0.13, '#eef0f4');
  says(g, 'ΟΡΘΟΠΕΔΙΚΑ', w * 0.6, h * 0.53, w * 0.74, 'plain', h * 0.72, '#f4f5f7', 800);
}
const red = (g, w, h) => { ground(g, w, h, '#d9cfc7'), strokes(g, w * 0.03, h * 0.1, w * 0.95, h * 0.8, '#b3202c', 7); };
function info(g, w, h) {
  ground(g, w, h, '#8f8f90'); for (let k = 0; k < 6; k++) strokes(g, w * 0.1, h * (0.06 + 0.085 * k), w * (0.55 + 0.25 * (k % 2)), h * 0.035, '#eceded', 11 + k);
  (g.strokeStyle = '#e6e8e8'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.5, h * 0.8, w * 0.28, 0, 7), g.stroke();
}
function poster(g, w, h) {
  ground(g, w, h, '#24539b'), (g.fillStyle = '#e8eef4'), g.fillRect(w * 0.05, h * 0.3, w * 0.9, h * 0.13);
  g.beginPath(), g.arc(w * 0.5, h * 0.08, w * 0.12, 0, 7), g.fill(), g.fillRect(w * 0.36, h * 0.13, w * 0.3, h * 0.12);
  for (let k = 0; k < 6; k++) strokes(g, w * 0.12, h * (0.5 + 0.075 * k), w * 0.75, h * 0.03, '#dfe8f4', 21 + k);
}

const BLUE = 0x2b6fb0, FADED = 0x4a7ea3, PINK = 0xd9c2b4, EDGE = 0xcfc4b2;
const orthoRing = [[21.2, 18.8, 1], [5, 2.1, 1], [16.2, -8.7, 0], [23.7, -0.5, 2], [26.4, 2.5, 2], [23.9, 4.9, 2], [29.6, 10.7, 0]];
const west = long(orthoRing, 1), side = long(orthoRing, 0);
const orthopaedic = {
  name: 'syggrou-negri orthopaedic', at: AT, seed: 20768, levels: 6, gf: 4.1, fh: 2.9, back: 0, first: 1, sun: true, paint: PINK, slab: [0.2, EDGE], worn: 0.25,
  flats: { rail: 'bars', iron: 0xb8b4aa, cloth: false },
  ring: orthoRing, frames: { W: { wall: 1 }, N: { wall: 0 } },
  storeys: { 1: [[0.4, 'blind'], [6, 'flats'], [west, 'flats']], 0: [[9.7, 'flats'], [12.8, 'blind'], [side, 'flats']] },
  plain: [['W', 0, null, -0.8, 4.1, 0, 0xcdc5bb, 0.2], ['N', 0, null, -0.8, 4.1, 0, 0xe2ddd4, 0.2]],
  panes: [['W', 3.5, 5.9, 0, 2.5, 0.05, DOOR], ['W', 6.8, 8.6, 0.25, 2.35, 0.05, SHOP, OFFICE], ['W', 8.75, 14.1, 0.25, 2.35, 0.05, SHOP, OFFICE, 3],
    ['N', 2.3, 5.1, 0.2, 2.4, 0.05, SHOP, OFFICE], ['N', 5.9, 8.9, 0.2, 2.4, 0.05, SHOP, OFFICE, 2], ['N', 10.6, 12, 0, 2.4, 0.05, DOOR], ['N', 12.7, 17.2, 0.2, 2.4, 0.05, SHOP, SMALL, 2], ['N', 18.2, 22.4, 0.2, 2.4, 0.05, SHOP, SMALL, 2],
    ...times(5, (k) => ['N', 10.3, 12, 4.9 + 2.9 * k, 6.5 + 2.9 * k, 0.04, WINDOW, 0, 1, k + 1])],
  boxes: [['W', 0, 0.35, -0.8, 18.6, 0, 0.25, 0xa9a49b], ['W', 3.45, 6, 2.6, 2.85, 0, 0.9, 0xb9b2a6], ['N', 3.3, 3.8, 18.6, 19.4, -1, -0.5, 0xb5aea2],
    ['W', 0.3, west, 18.6, 18.85, -0.2, 0.9, EDGE], ['N', 0, side, 18.61, 18.84, -0.2, 0.9, EDGE], ['N', 9.1, 9.9, 2.95, 3.75, 0, 0.35, 0xd6d6d0]],
  rails: [['W', 0.5, west, 18.85, 1, 0.8, 'bars', 0x5f8a6c], ['N', 0, 12, 18.85, 1, 0.8, 'bars', 0x5f8a6c], ['W', 7.2, 15, 0, 0.9, 3.7, 'bars', 0x3d3a36]],
  hedges: [['W', 1, 12, -0.2, 0.7, 18.85]],
  cloths: [
    ['W', 0.6, 5.8, 9.75, 1.5, 0.3, 0x5b7488], ['W', 6.2, 10.7, 9.75, 1.7, 1.6, BLUE], ['W', 10.8, 15.4, 9.75, 1.7, 1.6, BLUE],
    ['W', 0.6, 3.2, 12.65, 1.6, 1.5, FADED], ['W', 3.3, 5.8, 12.65, 1.6, 1.5, FADED], ['W', 6.2, 10.4, 12.65, 1.7, 1.5, FADED], ['W', 10.5, 15.4, 12.65, 1.7, 1.5, FADED],
    ['W', 0.6, 5.8, 15.55, 1.5, 0.5, BLUE], ['W', 0.6, 5.8, 18.45, 1.6, 0.7, 0x3d6f9b], ['W', 6.2, 15.4, 18.45, 1.6, 0.4, BLUE],
    ['N', 1.2, 5.2, 9.75, 1.7, 1.6, FADED], ['N', 5.3, 9.5, 9.75, 1.7, 1.6, BLUE], ['N', 1.2, 5.2, 12.65, 1.7, 1.5, FADED], ['N', 5.3, 9.5, 12.65, 1.7, 1.5, FADED], ['N', 1.6, 9.2, 18.45, 1.4, 0.5, BLUE],
    ['N', 13.4, 17, 15.55, 1.5, 0.6, BLUE], ['N', 13.4, 19.4, 18.45, 1.6, 1, 0xc3cfca], ['N', 10.3, 12, 9.3, 0.7, 0.7, 0x9b5140], ['N', 12.6, 17.4, 3.3, 1.2, 0.8, 0xe8e6df],
  ],
  boards: [['W', 0.38, 3.45, 0, 3.75, 0.06, 'syggrou-negri green', 0.12], ['W', 6.65, 14, 2.75, 3.6, 0.16, 'syggrou-negri ortho', 0.25], ['W', 10.2, 12.3, 2.4, 2.7, 0.08, 'syggrou-negri red'], ['W', 14.3, 15.3, 0.9, 2.9, 0.06, 'syggrou-negri info'], ['W', 12, 13, 0.2, 2.1, 0.09, 'syggrou-negri poster'],
    ['N', 2.4, 9, 2.85, 3.6, 0.16, 'syggrou-negri ortho', 0.25], ['N', 5, 7.4, 2.48, 2.78, 0.08, 'syggrou-negri red']],
  pictures: { 'syggrou-negri green': [338, 412, green], 'syggrou-negri ortho': [690, 80, ortho], 'syggrou-negri red': [210, 30, red], 'syggrou-negri info': [100, 200, info], 'syggrou-negri poster': [100, 190, poster] },
  street: [...[2.7, 4.2, 8.9, 13.5, 17.3].map((u) => ['clear', 'W', u, 11.9, 1.6, 'tree']), ['pine', 'W', 10.8, 3.1, 0.8]],
  glows: [['W', 10.5, 1.2, 3.4, 3, 1.9, 1.2], ['N', 5.5, 1.2, 3, 3, 1.9, 1.2]],
};

const ansa = (sub) => (g, w, h) => { ground(g, w, h, '#b3283a'), (g.fillStyle = '#2749a5'), g.fillRect(0, h * 0.68, w, h * 0.32), says(g, 'Ansa', w / 2, h * 0.37, w * 0.8, 'plain', h * 0.6, '#f3ecec', 500), says(g, sub, w / 2, h * 0.85, w * 0.9, 'plain', h * 0.2, '#f1f3f7'); };
const bigAnsa = (g, w, h) => { ground(g, w, h, '#eef0f2'), (g.fillStyle = '#bd2438'), g.fillRect(5, 5, w - 10, h * 0.64), (g.fillStyle = '#2350b4'), g.fillRect(5, h * 0.7, w - 10, h * 0.28), says(g, 'Ansa', w / 2, h * 0.37, w * 0.8, 'plain', h * 0.52, '#fbf5f5', 500), says(g, 'Car Rental', w / 2, h * 0.845, w * 0.8, 'plain', h * 0.2, '#f4f6fa'); };
const bazaar = (g, w, h) => { ground(g, w, h, '#e2962c'), (g.fillStyle = '#1d3a78'), g.fillRect(5, 5, w - 10, h * 0.7), says(g, 'Bazaar', w / 2, h * 0.4, w * 0.86, 'plain', h * 0.42, '#f3a63a'), says(g, 'Car Rental', w / 2, h * 0.87, w * 0.8, 'plain', h * 0.17, '#33302a'); };
const shutter = (g, w, h) => { ground(g, w, h, '#d8d6cf'); for (const x of [0, 0.74]) { (g.fillStyle = '#7fa6b0'), g.fillRect(w * x, 0, w * 0.26, h), (g.fillStyle = '#5c8590'); for (let y = 5; y < h; y += 8) g.fillRect(w * (x + 0.03), y, w * 0.2, 3); } glass(g, w * 0.31, h * 0.06, w * 0.17, h * 0.8), glass(g, w * 0.52, h * 0.06, w * 0.17, h * 0.8); };
const company = (g, w, h) => { ground(g, w, h, '#4c4c78'), (g.fillStyle = '#dcdce6'), g.beginPath(), g.moveTo(w * 0.04, h * 0.7), g.lineTo(w * 0.14, h * 0.2), g.lineTo(w * 0.24, h * 0.7), g.fill(), strokes(g, w * 0.3, h * 0.38, w * 0.64, h * 0.16, '#dcdce6', 31); };

const hire = (g, w, h) => { ground(g, w, h, '#2a5cc0'), says(g, 'Ενοικιάσεις Αυτοκινήτων', w * 0.74, h * 0.55, w * 0.3, 'plain', h * 0.6, '#f2f5fb'); };

const lowRing = [[28.4, -20.5, 0], [33.6, -15.2, 2], [28.3, -10, 2], [30.9, -7.4, 2], [27.2, -3.8, 2], [23.7, -0.5, 0], [16.2, -8.7, 1]];
const low = long(lowRing, 6), CHARCOAL = 0x35383a, MARBLE = 0xc6c0b5;
const rental = {
  name: 'syggrou-negri rental', at: AT, seed: 20769, levels: 2, gf: 4.3, fh: 4, back: 0, first: 1, sun: true, paint: 0xa3a1a0, slab: [0.18, 0xb9b6ae], worn: 0.2,
  ring: lowRing, frames: { B: { wall: 6 } }, storeys: { 6: [[low, 'blind']] },
  plain: [['B', 0, 2.8, -0.8, 4.3, 0, 0x8f8c89], ['B', 2.8, 8.5, -0.8, 4.3, 0, CHARCOAL], ['B', 8.5, null, -0.8, 4.3, 0, MARBLE]],
  panes: [['B', 1.4, 2.5, 0, 2.2, 0.05, DOOR], ['B', 3.1, 4.7, 0.1, 2, 0.05, SHOP, OFFICE], ['B', 5, 6.5, 0.1, 2, 0.05, SHOP, OFFICE, 2], ['B', 6.85, 8.35, 0.1, 2, 0.05, SHOP, OFFICE], ['B', 8.8, 12.1, 0.1, 2.35, 0.05, SHOP, OFFICE, 3], ['B', 13.4, 15.6, 0.1, 2.35, 0.05, SHOP, OFFICE, 2],
    ['B', 13.2, 16.3, 5.4, 7, 0.04, BIG, OFFICE, 3, 1]],
  boxes: [['B', 0, low, 8.3, 8.75, -0.3, 0.12, 0xaaa8a6], ['B', 2.7, 12.5, 4.12, 4.3, 0, 1.1, 0xc6c1b7], ['B', 12.5, low, 4.12, 4.45, 0, 0.6, 0xc6c1b7], ['B', 12.25, 12.55, 4.3, 8.3, 0, 0.12, 0x979594], ['B', 12.4, 13.1, -0.8, 4.12, 0, 0.18, 0xd3cdc2], ['B', 16.2, 16.9, -0.8, 4.12, 0, 0.18, 0xd3cdc2],
    ['B', 1.2, 2.7, 2.35, 2.6, 0, 0.6, 0xb9b5ad], ['B', 1.6, 2.4, 2.65, 3.35, 0, 0.35, 0xd4d4ce], ['B', 5.7, 6.5, 4.32, 4.95, 0.1, 0.45, 0xd4d4ce]],
  rounds: [2.95, 4.85, 6.7, 8.45].map((u) => ['B', u, 0.12, 0.17, -0.4, 4.1, 0x5d6063]),
  rails: [['B', 2.75, 12.45, 4.3, 0.95, 1.04, 'bars', 0x9dbcc0], ['B', 9, 12.6, 0, 0.9, 3.7, 'bars', 0x3d3a36]],
  boards: [['B', 8.5, 16.9, 2.4, 2.85, 0.24, 'syggrou-negri blue', 0.3], ['B', 2.9, 4.95, 2.1, 2.7, 0.32, 'syggrou-negri hire', 0.12], ['B', 6.45, 8.4, 2.1, 2.7, 0.32, 'syggrou-negri hire', 0.12], ['B', 4.95, 6.45, 1.95, 3.05, 0.42, 'syggrou-negri bazaar', 0.3],
    ['B', 8.7, 10.2, 2.88, 3.65, 0.08, 'syggrou-negri car', 0.2], ['B', 10.6, 12.2, 2.88, 3.65, 0.08, 'syggrou-negri van', 0.2], ['B', 13.4, 15.6, 2.88, 3.65, 0.08, 'syggrou-negri lorry', 0.2], ['B', 9.7, 11.2, 2.05, 2.98, 0.6, 'syggrou-negri ansa', 0.4],
    ...[[2.9, 4], [6.8, 8.1], [10.5, 11.7]].map(([a, z]) => ['B', a, z, 4.32, 6.85, 0.05, 'syggrou-negri shutter']), ['B', 5, 8.5, 7.15, 8.25, 0.1, 'syggrou-negri company']],
  pictures: { 'syggrou-negri blue': [690, 38, hire], 'syggrou-negri hire': plate(210, 62, '#1f3f86', [['Ενοικιάσεις', 0.32, 'plain', 21, '#e0a04a'], ['Αυτοκινήτων', 0.7, 'plain', 21, '#e0a04a']]), 'syggrou-negri bazaar': [180, 132, bazaar], 'syggrou-negri ansa': [180, 112, bigAnsa],
    'syggrou-negri car': [170, 87, ansa('Car Rental')], 'syggrou-negri van': [170, 87, ansa('Van Rental')], 'syggrou-negri lorry': [230, 80, ansa('Ενοικιάσεις ΙΧ Φορτηγών')], 'syggrou-negri shutter': [90, 190, shutter], 'syggrou-negri company': [210, 66, company] },
  street: [...[-2.6, 6.9, 11.5].map((u) => ['clear', 'B', u, 12.4, 1.7, 'tree']), ['pine', 'B', 1.8, 2.7, 0.8]],
  glows: [['B', 10.5, 1.2, 3.2, 3, 1.9, 1.2], ['B', 5.7, 1.2, 3, 2.4, 1.8, 1]],
};

const gamma = (g, w, h) => { ground(g, w, h, '#77746c'), (g.fillStyle = '#5b5852'), g.fillRect(w * 0.56, 0, w * 0.44, h), says(g, 'γ', w * 0.05, h * 0.42, w * 0.08, 'slab', h * 0.95, '#b0a578'), strokes(g, w * 0.1, h * 0.24, w * 0.24, h * 0.36, '#3f3d3a', 41), strokes(g, w * 0.1, h * 0.76, w * 0.1, h * 0.12, '#45433f', 42), strokes(g, w * 0.76, h * 0.35, w * 0.2, h * 0.26, '#d8d6d0', 43); };
/** The warehouse bay: carpets in rolls behind a netting. */
const bay = (g, w, h) => { ground(g, w, h, '#1c1a19'), (g.fillStyle = '#6d4b3d'), g.fillRect(0, h * 0.38, w * 0.82, h * 0.62), (g.strokeStyle = '#8d6d5b'), (g.lineWidth = 2), g.beginPath(); for (let y = h * 0.42; y < h * 1.1; y += 13) for (let x = 0; x < w * 0.8; x += 20) g.moveTo(x, y), g.lineTo(x + 10, y - 7), g.lineTo(x + 20, y); g.stroke(), (g.fillStyle = '#2b2624'), g.fillRect(0, h * 0.62, w * 0.82, 4); };
const tag = (g, w, h) => { ground(g, w, h, '#dddad2'); for (let k = 0; k < 5; k++) scrawl(g, w * 0.3, h * (0.1 + 0.17 * k), w * 0.4, h * 0.1, '#33312f', 51 + k, 5); };
/** Corrugated iron before the empty plot, sprayed from end to end. */
const iron = (from, many) => (g, w, h) => {
  ground(g, w, h, '#a5a7a4'); const r = dice(13 + from), b = w / many;
  const cols = [['#a9c77a', '#e9efda'], ['#c9ccca', '#4b4e53'], ['#8fa7c4', '#2f3440'], ['#7fae9a', '#b84a56'], ['#e0c62b', '#26231f'], ['#c3c4c2', '#5e6066'], ['#8d7fb8', '#b4452f']];
  for (let k = 0; k < many; k++) {
    const [fill, line] = cols[(k + from) % cols.length]; (g.lineJoin = 'round');
    for (let n = 0; n < 5; n++) {
      const x = b * (k + 0.04 + 0.18 * n), a = b * 0.21, top = h * (0.1 + 0.2 * r()), low = h * (0.8 + 0.15 * r()), lean = b * 0.1 * (r() - 0.5);
      g.beginPath(), g.moveTo(x + lean, top), g.quadraticCurveTo(x + a * 0.6, top - h * 0.12, x + a + lean, top + h * 0.1), g.lineTo(x + a * (0.6 + 0.3 * r()), h * 0.45), g.lineTo(x + a, low), g.quadraticCurveTo(x + a * 0.5, low + h * 0.08, x, low - h * 0.05), g.lineTo(x + a * 0.25, h * 0.5), g.closePath();
      (g.fillStyle = fill), g.fill(), (g.strokeStyle = line), (g.lineWidth = 4), g.stroke(), g.beginPath(), g.moveTo(x + a * 0.4, h * (0.3 + 0.1 * r())), g.lineTo(x + a * 0.55, h * (0.55 + 0.15 * r())), g.stroke();
    }
  }
  (g.fillStyle = 'rgba(40,42,45,.22)'); for (let y = 2; y < h; y += 5) g.fillRect(0, y, w, 2);
};

const carpetRing = [[-15, 23.2, 1], [-5.5, 32.9, 2], [-8, 34.9, 1], [0.7, 41.9, 2], [-1.2, 44.3, 0], [-7.9, 51.3, 1], [-25.3, 33.8, 1]];
const front = long(carpetRing, 6), south = long(carpetRing, 5), blank = long(carpetRing, 0), CREAMY = 0xe2d8bd, TEAL = 0x2f86b3, GREY = 0x6f8583;
const carpets = {
  name: 'syggrou-negri carpets', at: AT, seed: 20765, levels: 7, gf: 4.2, fh: 3.1, back: 1, first: 1, sun: true, paint: 0xcbb5a2, slab: [0.28, 0xe6e0d2],
  flats: { rail: 'bars', iron: 0x54504c, cloth: false },
  ring: carpetRing, frames: { S: { wall: 6 }, K: { wall: 0 }, R: { wall: 5 }, L: { wall: 6, from: [-18.5, -14], to: [-18.5, 0] } },
  storeys: { 6: [[0.5, 'blind'], [7, 'flats'], [front, 'flats']], 0: [[blank, 'blind']], 5: [[south / 2, 'flats'], [south, 'flats']] },
  plain: [['S', 0, null, -0.8, 4.2, 0, 0xa59c8f], ['R', 0, null, -0.8, 4.2, 0, 0xb9ae9f]],
  panes: [['S', 4.4, 6.5, 0.1, 2, 0.05, SHOP, SMALL], ['S', 7.1, 13.3, 0.1, 2, 0.05, SHOP, SMALL, 4], ['R', 1.2, 8.6, 0.1, 2.6, 0.05, SHOP, SMALL, 4], ['R', 10, 11.5, 0, 2.4, 0.05, DOOR], ...times(5, (k) => ['K', 6, 7.2, 5.1 + 3.1 * k, 6.5 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1]), ...times(5, (k) => ['K', 8.8, 9.6, 5.1 + 3.1 * k, 6.5 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1])],
  boxes: [['S', 0, 14.1, 2.85, 3.55, 0, 0.9, CREAMY], ['S', 0, 0.42, -0.8, 2.85, 0, 0.25, 0x8f887d], ['S', 6.55, 7.05, -0.8, 2, 0, 0.15, 0xbdb5a6], ['S', 13.7, 14.3, -0.8, 2.85, 0, 0.25, 0xdddad2],
    ['S', -18.5, 0, -0.8, 2.2, -0.12, 0, 0x8f918e], ['L', 0, 7, -0.8, 2.2, -0.12, 0, 0x8f918e], ['L', 7, 13.95, -0.8, 2.2, -0.12, 0, 0x8f918e]],
  rails: [['S', 0.5, 9, 0, 0.9, 3.7, 'bars', 0x3d3a36], ['S', 11.3, 14, 0, 0.9, 3.7, 'bars', 0x3d3a36], ['S', -17.5, -2, 0, 0.9, 3.7, 'bars', 0x3d3a36]],
  cloths: [['S', 0.7, 6.8, 7.1, 1.6, 1.1, GREY], ['S', 7.2, 14.4, 7.1, 1.6, 0.9, 0xb79f93], ['S', 0.7, 6.8, 10.2, 1.4, 0.3, 0x4c4a48], ['S', 7.2, 14.4, 10.2, 1.4, 0.4, 0x4a5a68], ['S', 7.2, 14.4, 13.3, 1.6, 1.1, 0x8d8a92],
    ['S', 0.7, 6.8, 16.4, 1.6, 1.4, GREY], ['S', 7.2, 14.4, 16.4, 1.6, 1.3, TEAL], ['S', 0.7, 6.8, 19.5, 1.4, 0.3, 0x4c5a5e], ['S', 7.2, 14.4, 19.5, 1.5, 0.8, 0x2f8fa8]],
  boards: [['S', 0.48, 4.25, 0, 2.8, 0.06, 'syggrou-negri bay'], ['S', 4.3, 13.65, 2.05, 2.82, 0.12, 'syggrou-negri gamma', 0.06], ['S', 13.75, 14.25, 0, 2.4, 0.27, 'syggrou-negri tag'],
    ['S', -18.5, 0, 0, 2.2, 0.03, 'syggrou-negri iron'], ['L', 0, 6.95, 0, 2.2, 0.03, 'syggrou-negri sheet'], ['L', 7, 13.9, 0, 2.2, 0.03, 'syggrou-negri sheet']],
  pictures: { 'syggrou-negri bay': [300, 223, bay], 'syggrou-negri gamma': [700, 58, gamma], 'syggrou-negri tag': [60, 288, tag], 'syggrou-negri iron': [700, 84, iron(0, 7)], 'syggrou-negri sheet': [270, 84, iron(3, 3)] },
  street: [...[-4.4, 2.1, 3.5, 8.5].map((u) => ['clear', 'S', u, 12.6, 1.7, 'tree']), ['pine', 'S', 10.4, 3, 0.85], ['clear', 'S', -15.6, 12.5, 3.5, 'tree'], ['clear', 'S', -11.5, 12.5, 3, 'tree'],
    // koelreuterias in truth: the plane is the kind whose crown is as wide and as yellow
    ...[-12.7, -9, -4.2, -0.6].map((u, k) => ['plane', 'S', u, 2.8, 0.62 + 0.06 * (k % 2)])],
  glows: [['S', 9, 1.2, 3.4, 3, 1.8, 0.8]],
};

const moodi = (g, w, h) => { ground(g, w, h, '#d9d9da'), (g.fillStyle = '#2b4a97'), g.fillRect(0, h * 0.76, w, h * 0.24), says(g, 'we rent luxury cars & vans', w * 0.5, h * 0.89, w * 0.8, 'plain', h * 0.15, '#eef1f7'), says(g, 'm', w * 0.25, h * 0.42, w * 0.2, 'plain', h * 0.62, '#2b3a6c'), says(g, 'di', w * 0.47, h * 0.38, w * 0.2, 'plain', h * 0.66, '#dfa021'), (g.strokeStyle = '#dfa021'), (g.lineWidth = h * 0.09), g.beginPath(), g.arc(w * 0.365, h * 0.43, h * 0.2, 0, 7), g.stroke(), says(g, 'rent a car', w * 0.76, h * 0.3, w * 0.36, 'plain', h * 0.22, '#2b3a6c', 800), strokes(g, w * 0.6, h * 0.54, w * 0.32, h * 0.08, '#55585e', 81); };
const column = (g, w, h) => { ground(g, w, h, '#33468f'), says(g, '36', w / 2, h * 0.07, w * 0.8, 'plain', w * 0.42, '#eef0f6'), (g.fillStyle = '#d9dade'), g.fillRect(0, h * 0.16, w, h * 0.04), g.fillRect(0, h * 0.78, w, h * 0.22); ['we', 'rent', 'luxury', 'cars &', 'vans'].forEach((t, k) => says(g, t, w / 2, h * (0.28 + 0.1 * k), w * 0.86, 'plain', w * 0.27, '#eef0f6')); (g.strokeStyle = '#dfa021'), (g.lineWidth = 5), g.beginPath(), g.arc(w / 2, h * 0.88, w * 0.16, 0, 7), g.stroke(); };
const closed = (g, w, h) => { ground(g, w, h, '#3c3d40'), (g.fillStyle = '#2c2d30'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); scrawl(g, w * 0.1, h * 0.4, w * 0.6, h * 0.35, '#54779a', 91, 5); };

const finRing = [[-22.9, -16.9, 0], [-27.4, -19.2, 2], [-20.8, -36.8, 2], [-8.8, -34.7, 1], [-3.7, -29, 1], [-18.8, -14.2, 0]];
const wide = long(finRing, 4), flank = long(finRing, 3), PALE = 0xaeabaf, PILLAR = 0xd4d3d2;
const fins = {
  name: 'syggrou-negri fins', at: AT, seed: 20442, levels: 7, gf: 6, fh: 3.2, back: 0, first: 9, sun: false, paint: 0x5c5757, slab: [0.2, 0x57504e],
  ring: finRing, frames: { F: { wall: 4 }, G: { wall: 3 }, A: { wall: 4, from: [0, -3], to: [wide, -3] }, e1: { wall: 4, from: [0, 0], to: [0, -3] }, e2: { wall: 4, from: [wide, -3], to: [wide, 0] } },
  storeys: { 4: [[wide, 'blind']], 3: [[flank, 'blind', { tint: 0xc4c2c0 }]] },
  plain: [['G', 0, null, -0.8, 6, 0, 0xc2bfba], ['A', 0, null, -0.8, 6, 0, 0x77746f], ['e1', 0, null, -0.8, 6, 0, 0x8a8781], ['e2', 0, null, -0.8, 6, 0, 0xc2bfba]],
  panes: [...times(6, (k) => ['F', 0.1, wide - 0.1, 8 + 3.2 * k, 9.1 + 3.2 * k, 0.04, BIG, OFFICE, 14, k + 1]), ...times(6, (k) => ['G', 1.4, 2.5, 7.7 + 3.2 * k, 9 + 3.2 * k, 0.04, WINDOW, 0, 1, k + 1]),
    ['A', 5.9, 7.1, 0, 2.7, 0.05, SHOP, OFFICE], ['A', 7.3, 10, 0.1, 2.7, 0.05, SHOP, OFFICE, 2], ['A', 10.4, 11.7, 0, 2.5, 0.05, DOOR], ['A', 13, 17.4, 0.1, 2.8, 0.05, SHOP, OFFICE, 3]],
  boxes: [...times(6, (k) => ['F', 0, wide, 6.35 + 3.2 * k, 7.85 + 3.2 * k, 0, 0.4, PALE]), ['F', 0, wide, 25.2, 26.4, -0.2, 0.4, PALE], ...times(15, (k) => ['F', Math.min(1.5 * k, wide - 0.12), Math.min(1.5 * k, wide - 0.12) + 0.12, 6.1, 26.3, 0, 0.52, 0x3b3435]),
    ['F', 4.6, 5.7, -0.8, 6, -0.9, 0, PILLAR], ['F', 11.9, 12.8, -0.8, 6, -0.9, 0, PILLAR], ['F', 18.7, 19.5, -0.8, 6, -0.9, 0, PILLAR], ['A', 5.8, 11.8, 2.8, 3.1, 0, 0.7, 0x8f8b85]],
  floors: [['F', [[0, 0], [wide, 0], [wide, -3.05], [0, -3.05]], 5.98, false, 0x8a8781]],
  boards: [['F', 12.8, 18.7, 3.1, 5.1, -0.1, 'syggrou-negri moodi', 0.2], ['F', 18.73, 19.47, 0.1, 3.2, 0.04, 'syggrou-negri column', 0.05], ['A', 7.2, 10.1, 3.15, 4.2, 0.1, 'syggrou-negri viden', 0.1], ['A', 1, 3.8, 0, 3.3, 0.06, 'syggrou-negri closed']],
  pictures: { 'syggrou-negri moodi': [590, 200, moodi], 'syggrou-negri column': [80, 335, column], 'syggrou-negri viden': plate(260, 94, '#3b3c3f', [['VIDEN', 0.5, 'plain', 50, '#d5d6d6']]), 'syggrou-negri closed': [180, 212, closed] },
  street: [['clear', 'G', -2.8, 8.5, 1.6, 'tree'], ['pine', 'F', 7.1, 2.8, 1.25], ['pine', 'F', 15.3, 2.8, 1.35]],
  glows: [['A', 9, 1.2, 2.6, 3, 2, 1], ['A', 15, 1.2, 2.6, 3, 2, 1]],
};

const avance = (g, w, h) => { ground(g, w, h, '#152a78'); const r = dice(5); for (let k = 0; k < 60; k++) (g.fillStyle = ['#1f55c0', '#123a94', '#2fa0a8'][k % 3]), g.globalAlpha = 0.5, g.fillRect(w * r(), h * r(), 26, 7); (g.globalAlpha = 1), says(g, 'avance', w / 2, h * 0.5, w * 0.4, 'plain', h * 0.72, '#f2f5fa', 800); };
const adult = (g, w, h) => { ground(g, w, h, '#8f1620'), says(g, 'SEX SHOP', w / 2, h * 0.18, w * 0.92, 'plain', h * 0.17, '#ff5a3a', 800), glass(g, w * 0.08, h * 0.34, w * 0.38, h * 0.62), glass(g, w * 0.54, h * 0.34, w * 0.38, h * 0.62); };
const dots = (g, w, h) => { ground(g, w, h, '#6f6a66'), (g.fillStyle = '#2b2928'); for (let k = 0; k < 3; k++) g.beginPath(), g.arc(w * (0.3 + 0.2 * k), h / 2, h * 0.3, 0, 7), g.fill(); };
const garage = (g, w, h) => { ground(g, w, h, '#201f20'), glass(g, w * 0.55, h * 0.45, w * 0.35, h * 0.3), scrawl(g, w * 0.05, h * 0.55, w * 0.35, h * 0.2, '#6b7d8c', 95, 4); };

const glassRing = [[-18.8, -14.2, 1], [-43, 9, 1], [-50.8, -0.4, 0], [-35.1, -16.4, 2], [-32.8, -22, 0]];
const bands = long(glassRing, 0), end = long(glassRing, 1);
const offices = {
  name: 'syggrou-negri glass', at: AT, seed: 20443, levels: 7, gf: 6, fh: 3.3, back: 0, first: 9, sun: false, paint: 0x9a989c, slab: [0.2, 0x8f8c8c],
  ring: glassRing, frames: { O: { wall: 0 }, Q: { wall: 1 } }, storeys: { 0: [[bands, 'blind']], 1: [[end, 'blind']] },
  plain: [['O', 0, null, -0.8, 6, 0, 0x8b8680], ['Q', 0, null, -0.8, 6, 0, 0xaaa59d]],
  panes: [...times(5, (k) => ['O', 0.1, bands - 0.1, 7.1 + 3.3 * k, 9 + 3.3 * k, 0.04, BIG, OFFICE, 20, k + 1]),
    ['O', 0.6, 5.2, 0.1, 2.9, 0.05, SHOP, SMALL, 3], ['O', 5.5, 8.2, 0.1, 2.9, 0.05, SHOP, SMALL, 2], ['O', 8.6, 13.7, 0.1, 3.4, 0.05, SHOP, OFFICE, 3], ['O', 16.2, 18.8, 0.1, 2.7, 0.05, SHOP, OFFICE, 2], ['O', 19.3, 20.8, 0, 2.5, 0.05, DOOR], ['O', 21, 23.2, 0.1, 2.5, 0.05, SHOP, SMALL]],
  boxes: [...times(5, (k) => ['O', 0, bands, 5.95 + 3.3 * k, 7 + 3.3 * k, 0, 0.22, 0xb5b2b3]), ...times(5, (k) => ['O', 0, bands, 5.6 + 3.3 * (k + 1), 5.95 + 3.3 * (k + 1), 0, 0.14, 0x4c4442]), ['O', 0, bands, 22.45, 25.9, 0, 0.22, 0xb9b8ba], ['O', 0, bands, 4.7, 5.6, 0, 1.4, 0x9b968f],
    ['O', 31.6, 33, -0.8, 4.7, 0, 1.3, PILLAR]],
  rails: [['O', 0.2, bands - 0.2, 25.9, 0.9, 0.05, 'bars', 0x8e9698]],
  cloths: [['O', 0.6, 5, 4.6, 1.5, 0.9, 0xc9c5bb]],
  boards: [['O', 0.3, 5.4, 3, 3.6, 0.1, 'syggrou-negri concord', 0.12], ['O', 5.5, 8.2, 3, 3.6, 0.1, 'syggrou-negri ares', 0.12], ['O', 8.5, 13.9, 3.5, 4.2, 0.14, 'syggrou-negri avance', 0.5], ['O', 14, 16, 0, 3.4, 0.08, 'syggrou-negri adult', 0.5], ['O', 19.2, 23.4, 2.8, 3.6, 0.08, 'syggrou-negri dots'], ['O', 24, 31.4, 0, 4, 0.06, 'syggrou-negri garage']],
  pictures: { 'syggrou-negri concord': plate(460, 54, '#aeb4ba', [['Concord', 0.52, 'plain', 40, '#4a5d86']]), 'syggrou-negri ares': plate(250, 56, '#c6c6c4', [['ARES', 0.52, 'plain', 42, '#2b2b2d']]), 'syggrou-negri avance': [520, 68, avance], 'syggrou-negri adult': [200, 340, adult], 'syggrou-negri dots': [250, 48, dots], 'syggrou-negri garage': [370, 200, garage] },
  street: [...[4.6, 14.1, 23.6].map((u) => ['clear', 'O', u, 5, 1.6, 'tree']), ['pine', 'O', -0.9, 2.9, 1.25], ['pine', 'O', 8.6, 2.9, 1.2], ['pine', 'O', 19.3, 2.9, 1.35], ['pine', 'O', 29.4, 2.9, 1.25], ['bush', 'O', 18.6, 1.3, 0.6], ['bush', 'O', 23.6, 1.3, 0.6], ['bench', 'O', 21.8, 1.4]],
  glows: [['O', 11, 1.2, 3.4, 3, 2, 1], ['O', 3, 1.2, 3, 3, 2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_30': { 20768: orthopaedic, 20769: rental, 20442: fins, 20443: offices }, '16_31': { 20765: carpets } };
