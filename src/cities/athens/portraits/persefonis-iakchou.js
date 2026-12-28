// Περσεφόνης with Ιάκχου in Γκάζι. Measured on Mapillary 1202472113891102, 169380768853071, 3081749982140610, 727938711720133, 362430592595624, 1336802460146277, 2256515734500160, 532468994956881, 2002412223272191, 389882203021642 and 961353394493755 (April 2022).
// The map fills the yard of the tattoo shop and the walled garden with tall houses: the rings here are cut back to what stands there.
import { BIG, DOOR, OFFICE, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-1978, -265];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const stripes = (n) => (g, w, h) => { ground(g, w, h, '#26272b'); (g.fillStyle = '#e4e2dc'); for (let k = 0; k < n; k++) g.fillRect((w * k) / n, 0, w / n / 2, h); };
const slats = (g, w, h) => { ground(g, w, h, '#17181b'); (g.fillStyle = '#3b3c42'); for (let y = 2; y < h; y += 9) g.fillRect(0, y, w, 5); };
const panda = (g, x, y, r) => {
  const dot = (a, b, c, col) => { (g.fillStyle = col), g.beginPath(), g.arc(x + a * r, y + b * r, c * r, 0, 7), g.fill(); };
  dot(0, 0, 1, '#9fc3cc'), dot(-0.52, -0.5, 0.24, '#1b1c20'), dot(0.52, -0.5, 0.24, '#1b1c20'), dot(0, 0.62, 0.36, '#1b1c20'), dot(0, -0.08, 0.62, '#f1f0ec');
  dot(-0.25, -0.1, 0.17, '#1b1c20'), dot(0.25, -0.1, 0.17, '#1b1c20'), dot(-0.23, -0.12, 0.06, '#fff'), dot(0.23, -0.12, 0.06, '#fff'), dot(0, 0.14, 0.09, '#1b1c20');
};
const valance = (g, w, h) => {
  ground(g, w, h, '#1d1e22'); (g.fillStyle = '#eceae4'), g.beginPath(), g.arc(w * 0.03, h / 2, h * 0.36, 0, 7), g.fill(), says(g, 'A', w * 0.03, h * 0.54, h, 'plain', h * 0.5, '#c22a2a');
  for (const [t, x, a] of [['mini market', 0.21, 0.25], ['cigarettes', 0.47, 0.21], ['coffee', 0.69, 0.14], ['snacks', 0.88, 0.15]]) says(g, t, w * x, h * 0.52, w * a, 'plain', h * 0.66, '#eceae4');
};
const arches = (wide, list) => (g, w, h) => {
  const m = w / wide; ground(g, w, h, '#d9d7d2'), (g.fillStyle = '#5b5c62'), g.fillRect(0, h - 1.25 * m, w, 1.25 * m);
  for (const [u, a, door] of list) {
    const x = u * m, b = a * m, foot = door ? h : h - 0.55 * m, top = h - 3.05 * m;
    const arch = (i, col) => { (g.fillStyle = col), g.beginPath(), g.moveTo(x + i, foot), g.lineTo(x + i, top), g.quadraticCurveTo(x + b / 2, top - 0.6 * m + i, x + b - i, top), g.lineTo(x + b - i, foot), g.fill(); };
    arch(-0.1 * m, '#1c1b1c'), arch(0.1 * m, door ? '#77807d' : '#3a4346'), (g.fillStyle = 'rgba(220,230,232,.22)'), g.fillRect(x + b * 0.25, top + 0.4 * m, b * 0.25, 1.7 * m);
    (g.fillStyle = '#1c1b1c'), g.fillRect(x, top + 0.15 * m, b, 0.1 * m), g.fillRect(x + b * 0.47, top, b * 0.07, foot - top);
  }
  (g.fillStyle = '#8a5a3a'), g.fillRect(list[0][2] ? w * 0.38 : 0, h - 1.2 * m, w, 0.07 * m);
};
function market(g, w, h) {
  ground(g, w, h, '#1c1718'); const r = dice(9), goods = ['#b8382f', '#d8b23c', '#4a7fa8', '#d9d5ca', '#4e8a56'];
  const fridge = (x, a) => { (g.fillStyle = '#d6d9da'), g.fillRect(x, h * 0.2, a, h * 0.78), (g.fillStyle = '#4c5f68'), g.fillRect(x + 5, h * 0.29, a - 10, h * 0.6); for (let y = 0; y < 5; y++) for (let k = x + 8; k < x + a - 10; k += 8) (g.fillStyle = goods[(r() * 5) | 0]), g.fillRect(k, h * (0.33 + 0.11 * y), 5, h * 0.07); };
  for (let k = 0; k < 90; k++) (g.fillStyle = goods[k % 5]), g.fillRect(w * (0.02 + 0.13 * r()), h * (0.2 + 0.7 * r()), 9, 11);
  fridge(w * 0.18, w * 0.1), fridge(w * 0.57, w * 0.11), fridge(w * 0.88, w * 0.11);
  (g.fillStyle = '#4b2f22'), g.fillRect(w * 0.31, h * 0.2, w * 0.22, h * 0.8), (g.fillStyle = '#120f10'), g.fillRect(w * 0.35, h * 0.26, w * 0.14, h * 0.74);
  (g.fillStyle = '#b92a2a'), g.fillRect(w * 0.71, h * 0.55, w * 0.12, h * 0.42), (g.fillStyle = '#e9e4dc'), g.fillRect(w * 0.73, h * 0.68, w * 0.08, h * 0.08);
}
function spiral(g, w, h) {
  ground(g, w, h, '#17171b'); (g.lineWidth = 7); for (let k = 1; k < 8; k++) (g.strokeStyle = k % 2 ? '#25262d' : '#2c2329'), g.beginPath(), g.arc(w * 0.62, h * 0.66, k * w * 0.07, 0.4 * k, 0.4 * k + 5.4), g.stroke();
  (g.strokeStyle = '#262d27'), (g.lineWidth = 5); for (let k = 0; k < 9; k++) { const a = 3.3 + 0.36 * k; g.beginPath(), g.moveTo(w * 0.25, h * 0.2), g.quadraticCurveTo(w * (0.25 + 0.14 * Math.cos(a)), h * (0.13 + 0.08 * Math.sin(a)), w * (0.25 + 0.24 * Math.cos(a)), h * (0.21 + 0.08 * Math.sin(a))), g.stroke(); }
}

const INK = 0x33343a, OUT = 1;
const mister = {
  name: 'persefonis-iakchou panda', at: AT, seed: 25912, levels: 2, gf: 4.35, fh: 3.25, back: 0, first: 3, paint: INK, slab: [0.2, 0x2a2b30],
  ring: [[-10.9, -2.2, 1], [-4.1, 3.1, 1], [-5.4, 8.6, 2], [-14.3, 4.2, 0]],
  frames: { A: { wall: 0 }, I: { wall: 1 }, M: { wall: 2 } },
  storeys: { 0: [[8.63, 'blind']], 1: [[5.65, 'blind']], 2: [[9.93, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.35, 0, 0x2a282a], ['I', 0, null, -0.8, 4.35, 0, 0xd9d7d2], ['M', 0, null, -0.8, 4.35, 0, 0x1a1a1e]],
  panes: [['A', 0.3, 8.4, 5.6, 7.3, 0.04, BIG, SMALL, 6], ['I', 0.3, 5.4, 5.6, 7.3, 0.04, BIG, SMALL, 4]],
  boxes: [
    ['A', -0.75, 8.63, 4.3, 6.1, 0, OUT, 0x26272b], ['I', 0, 6.4, 4.31, 6.09, 0, OUT, 0x26272b],
    ['A', -0.6, 8.63, 7.4, 7.65, 0, 1.2, 0x2a2b30], ['I', 0, 6.4, 7.41, 7.64, 0, 0.8, 0x2a2b30], ['A', 2.2, 2.45, -0.4, 4.3, 0, 0.15, 0x1d1e22],
  ],
  cloths: [['A', 2.4, 8.6, 4.4, 1.9, 1.15, 0x26272b], ['I', 0, 5.65, 4.36, 1.5, 0.6, 0x26272b], ['I', 0, 5.65, 7.4, 1.5, 0.8, 0x26272b]],
  boards: [
    ['A', 0.02, 2.2, 0, 3.7, 0.05, 'arch'], ['A', 2.45, 8.6, 0, 3, 0.05, 'market', 0.3], ['I', 0.02, 5.63, 0, 3.7, 0.05, 'arches'],
    ['A', 2.4, 8.6, 3.3, 4.35, 0, 'wide', 0, 'cloth'], ['I', 0, 5.65, 3.8, 4.32, 0, 'long', 0, 'cloth'], ['I', 0, 5.65, 6.65, 7.35, 0, 'long', 0, 'cloth'],
    ['A', 2.4, 8.6, 2.9, 3.25, 1.92, 'valance', 0.2], ['I', 0, 5.65, 3.45, 3.76, 1.52, 'valance', 0.2],
    ['A', -0.7, 8.6, 4.35, 6.05, OUT + 0.03, 'slats'], ['I', 0, 6.35, 4.35, 6.05, OUT + 0.03, 'slats'],
    ['A', 5, 6.5, 4.4, 6.25, OUT + 0.08, 'logo', 0.35], ['I', 2.9, 6.2, 4.5, 6, OUT + 0.08, 'mister', 0.35], ['M', 5.3, 9.9, 0, 7.4, 0.05, 'spiral'],
  ],
  pictures: {
    arch: [218, 370, arches(2.18, [[0.55, 1.1, false]])], arches: [505, 333, arches(5.61, [[0.55, 1.15, true], [2.35, 1.1, false], [4.05, 1.1, false]])], market: [554, 270, market],
    wide: [248, 40, stripes(20)], long: [226, 24, stripes(19)], valance: [620, 35, valance], slats: [64, 110, slats], spiral: [207, 333, spiral],
    logo: [165, 204, (g, w, h) => { ground(g, w, h, '#26272b'), panda(g, w / 2, h * 0.4, w * 0.42), says(g, 'Panda', w / 2, h * 0.88, w * 0.8, 'comic', h * 0.19, '#e8e6e0'); }],
    mister: [330, 150, (g, w, h) => { ground(g, w, h, '#26272b'), panda(g, w * 0.82, h * 0.48, h * 0.4), says(g, 'MISTER', w * 0.36, h * 0.24, w * 0.3, 'plain', h * 0.15, '#cfd3d4'), says(g, 'Panda', w * 0.32, h * 0.6, w * 0.58, 'comic', h * 0.48, '#e8e6e0'); }],
  },
  glows: [['A', 5.5, 1.4, 3.4, 3, 2.2, 1.6]],
  street: [['clear', 'A', 7.5, 9.9, 1.5, 'tree'], ['bollard', 'I', 0.8, 1.9], ['bollard', 'I', 3.4, 1.9]],
};

const grille = (g, w, h) => { ground(g, w, h, '#a3a4a8'); (g.fillStyle = '#5a5c62'); for (let y = 0; y < 5; y++) for (let x = 0; x < 8; x++) g.fillRect((w * (x + 0.15)) / 8, (h * (y + 0.15)) / 5, (w / 8) * 0.7, (h / 5) * 0.7); };
const GREY = 0xa3a4a8, floors5 = [0, 1, 2, 3, 4].map((k) => 4 + 3.1 * k);
const gazo = {
  name: 'persefonis-iakchou yard', at: AT, seed: 25911, levels: 6, gf: 4, fh: 3.1, back: 0, first: 7, paint: GREY, slab: [0.2, 0x77787d],
  ring: [[-10.56, 12.3, 2], [-27.2, 8.5, 2], [-24.9, 0.3, 2], [-14.3, 4.2, 2], [-9.6, 6.5, 1]],
  frames: { S: { wall: 0 }, B: { wall: 2 }, F: { wall: 4 }, T: { wall: 4, from: [-2.5, 4.4], to: [-0.6, 1.5] }, R: { wall: 4, from: [4.3, 4.2], to: [4.3, 0.6] } },
  storeys: { 0: [[17.07, 'blind']], 2: [[11.3, 'blind']], 3: [[5.23, 'blind']], 4: [[5.88, 'blind']] },
  plain: [['F', 0, null, -0.8, 4, 0, 0x55494a], ['S', 0, null, -0.8, 4, 0, 0x8f9094]],
  panes: [...floors5.map((y, k) => ['F', 2, 5.6, y + 1, y + 2.3, 0.04, BIG, OFFICE, 3, k + 1]), ['F', 3.2, 5, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ...floors5.map((y) => ['F', 1.7, 5.85, y - 0.1, y + 0.75, 0, 0.12, 0x85868b]), ['F', 1.7, 5.8, 3, 3.2, 0, 1.3, 0x232327],
    ['F', -2.4, 1.9, -0.3, 0.45, 1.4, 4.3, 0x77777a], ['F', -2.3, 1.8, 0.45, 0.5, 1.5, 4.2, 0x47602f],
    ['T', 0, 3.4, 0.5, 2.2, -0.1, 0, 0x2c1d1f], ['T', 0, 0.14, 0.4, 3.4, -0.12, 0.04, 0x37302e], ['T', 2, 2.14, 0.4, 3.1, -0.12, 0.01, 0x37302e],
    ['B', 0, 11.3, 18.6, 19.1, 0, 0.12, 0x5f6066],
  ],
  rounds: [['F', 0.6, 0.4, 1.15, 0, 3.3, 0x6d7076, -180, 180], ['F', 0.6, 0.4, 1.15, 3.3, 19.6, 0, -180, 180, BIG, 10, OFFICE, 1]],
  floors: [['F', [[-3, 0], [6, 0], [6, 4.5], [-3, 4.5]], 0.04, false, 0x7d7c78]],
  rails: [['R', 0, 3.6, 0, 0.1, 1, 'bars', 0xb59a3a]],
  boards: [
    ['T', 0.2, 3.3, 0.7, 2.1, 0.03, 'tattoo', 0.2], ['T', 1.9, 3.5, 2.25, 3.4, 0.06, 'pepper', 0.2], ['F', -0.1, 1.3, 3.05, 3.35, 1.6, 'name', 0.15],
    ['B', 1, 8, 17.2, 18.3, 0.05, 'letters'], ...[8.6, 11.7, 14.8].flatMap((y) => [['B', 2.2, 4.4, y, y + 1.3, 0.05, 'grille'], ['B', 6.6, 8.8, y, y + 1.3, 0.05, 'grille']]),
  ],
  pictures: {
    tattoo: [310, 140, (g, w, h) => { ground(g, w, h, '#2c1d1f'), says(g, 'TATTOO', w * 0.42, h * 0.32, w * 0.7, 'slab', h * 0.36, '#b8323a'), says(g, '& Barber', w * 0.42, h * 0.7, w * 0.6, 'brush', h * 0.32, '#7fb5a8'); }],
    pepper: plate(208, 150, '#2b2326', [['DOCTOR', 0.2, 'slab', 28, '#c9c2bb'], ['PEPPER', 0.5, 'slab', 46, '#d8d1c8'], ['TATTOO', 0.82, 'slab', 24, '#c9c2bb']]),
    name: plate(154, 33, '#6d7076', [['GAZOVIEW', 0.54, 'plain', 24, '#e4e6e8']]), letters: plate(350, 55, '#a3a4a8', [['GAZOVIEW', 0.54, 'plain', 46, '#c9cacd']]), grille: [96, 57, grille],
  },
};

function still(g, w, h) {
  ground(g, w, h, '#c6c4ca'); (g.strokeStyle = '#4b474e'), (g.lineWidth = 5), (g.lineJoin = 'round');
  for (const p of [[[0.16, 0.42], [0.16, 0.25], [0.3, 0.22], [0.33, 0.36], [0.56, 0.37]], [[0.38, 0.22], [0.38, 0.98]], [[0.02, 0.8], [0.36, 0.93]], [[0.55, 0.95], [0.55, 0.62], [0.6, 0.62]]]) g.beginPath(), p.forEach(([x, y], k) => (k ? g.lineTo(x * w, y * h) : g.moveTo(x * w, y * h))), g.stroke();
  (g.fillStyle = '#2f2420'), g.fillRect(0.01 * w, h * 0.5, w * 0.1, h * 0.5), (g.fillStyle = '#4a3529'), g.fillRect(0.025 * w, h * 0.54, w * 0.07, h * 0.42);
  (g.fillStyle = '#55505a'), g.fillRect(w * 0.05, h * 0.12, w * 0.02, h * 0.36), g.beginPath(), g.ellipse(w * 0.16, h * 0.2, w * 0.045, h * 0.05, -0.2, 0, 7), g.fill();
  const f = g.createLinearGradient(w * 0.6, 0, w, 0); f.addColorStop(0, '#77727c'), f.addColorStop(0.4, '#bdbac3'), f.addColorStop(1, '#7d7884'), (g.fillStyle = f), g.fillRect(w * 0.61, h * 0.2, w * 0.37, h * 0.74);
  (g.fillStyle = '#7b5237'), g.beginPath(), g.ellipse(w * 0.795, h * 0.2, w * 0.2, h * 0.09, 0, 0, 7), g.fill(), (g.fillStyle = '#a5754e'), g.beginPath(), g.ellipse(w * 0.795, h * 0.16, w * 0.19, h * 0.075, 0, 0, 7), g.fill(), (g.fillStyle = '#6a4630'), g.fillRect(w * 0.75, h * 0.02, w * 0.09, h * 0.14);
  (g.strokeStyle = '#4b474e'), g.beginPath(), g.moveTo(w * 0.61, h * 0.5), g.quadraticCurveTo(w * 0.8, h * 0.38, w * 0.98, h * 0.5), g.stroke();
}
function garden(g, w, h) {
  ground(g, w, h, '#1f1a1a'); const r = dice(23), m = w / 10.5;
  for (const [u, a] of [[0, 1.9], [4.4, 1.7], [9.0, 1.5]]) for (let k = 0; k < 190; k++) (g.fillStyle = ['#2f4a2c', '#3d5a35', '#263d26', '#6f525c', '#5a4a66'][k % 9 > 4 ? k % 3 : k % 5]), g.fillRect((u + a * r()) * m, h * (0.12 + 0.7 * r()), 5, 4);
  (g.fillStyle = '#3a3130'), g.fillRect(2.7 * m, h * 0.22, 1.5 * m, h * 0.78), (g.fillStyle = '#0f0d0e'), g.fillRect(2.9 * m, h * 0.26, 1.1 * m, h * 0.6), (g.fillStyle = '#6b6664'); for (let k = 0; k < 3; k++) g.fillRect(2.8 * m, h * (0.84 + 0.055 * k), 1.3 * m, 4);
  (g.fillStyle = '#39473e'), g.fillRect(6.2 * m, h * 0.2, 2.7 * m, h * 0.6), (g.fillStyle = '#120f10'), g.fillRect(6.7 * m, h * 0.24, 2.1 * m, h * 0.54);
  for (const u of [4.6, 6.3, 8, 9.4]) (g.fillStyle = u % 2 > 1 ? '#33506e' : '#6d2c34'), g.fillRect(u * m, h * 0.8, 1.1 * m, h * 0.17);
}
const WHITE = 0xdad8d3, posts = [0.1, 2.7, 5.3, 7.9, 10.4];
const cafe = {
  name: 'persefonis-iakchou cafe', at: AT, seed: 25913, levels: 1, gf: 4.5, fh: 3, back: 0, first: 3, paint: 0xc6c4ca, slab: [0.2, WHITE],
  ring: [[-24.9, 0.3, 1], [-19.4, -8.5, 1], [-10.9, -2.2, 0], [-14.3, 4.2, 0]],
  frames: { K: { wall: 0 }, C: { wall: 1 }, E: { wall: 1, from: [10.5, 1.4], to: [10.5, 0] } },
  storeys: { 0: [[10.4, 'blind']], 1: [[10.58, 'blind']] },
  plain: [['K', 0, null, -0.8, 4.5, 0, 0xc6c4ca], ['C', 0, null, -0.8, 4.5, 0, 0x2a2524]],
  boxes: [
    ['C', 0, 10.58, 4.1, 4.5, 0, 0.3, WHITE], ['C', 0, 10.58, 3.1, 3.4, 1.42, 1.5, WHITE],
    ...posts.map((u) => ['C', u - 0.05, u + 0.07, -0.3, 3.3, 1.3, 1.42, WHITE]),
    ...posts.map((u) => ['C', u - 0.05, u + 0.07, 4.5, 7.1, 0, 0.12, WHITE]), ['C', 0, 10.58, 7, 7.2, -0.05, 0.17, WHITE], ['K', 0, 6, 7.01, 7.19, -0.1, 0.05, WHITE], ['K', 5.9, 6.02, 4.5, 7.05, -0.1, 0.02, WHITE],
    ...[6.2, 8.8].map((u) => ['C', u - 0.7, u + 0.7, 2.75, 2.83, 0.7, 0.9, 0x8a8a8a]),
  ],
  rounds: [['C', 5.2, 0.9, 0.16, -0.3, 1.5, 0xe2e0da], ['C', 5.25, 0.9, 0.14, 1.5, 3.5, 0x6d5544]],
  cloths: [['C', 0, 10.58, 4, 1.45, 0.6, 0xdedbd3]],
  rails: [['C', 0, 10.58, 4.5, 0.05, 1.1, 'bars', 0xe6e4df], ['K', 0, 6, 4.5, 0.03, 1.1, 'bars', 0xe6e4df], ['E', 0, 1.35, 0, 0, 3.1, 'glass', 0xb9c2c0]],
  boards: [['K', 0.02, 10.3, 0, 4.4, 0.05, 'still'], ['C', 0.02, 10.56, 0, 3.4, 0.05, 'garden', 0.12], ['C', 2.6, 5, 2.7, 3.2, 0.95, 'led', 0.9], ['C', -0.4, 3, 5.7, 6.8, 0.25, 'lolli', 0.2]],
  pictures: { still: [700, 300, still], garden: [630, 204, garden], led: [240, 60, (g, w, h) => { ground(g, w, h, '#121014'); for (const [t, x, c] of [['Perse', 0.24, '#3fe06a'], ['foni', 0.53, '#4a62ff'], ['33', 0.75, '#f2f2f2'], ['G', 0.92, '#ff3b3b']]) says(g, t, w * x, h * 0.54, w * 0.3, 'plain', h * 0.52, c); }], lolli: plate(272, 88, '#2b2330', [['Lollipop', 0.52, 'brush', 52, '#7c4f86']]) },
  glows: [['C', 5, 1.4, 3.4, 4, 2.6, 1.2]],
  street: [['clear', 'K', -0.8, 3, 1.5, 'tree'], ['clear', 'C', 13.6, 0.5, 1.5, 'tree'], ['mulberry', 'K', 1.4, 1.5, 0.7]],
};

function mosaic(g, w, h) {
  ground(g, w, h, '#191a1e'); const r = dice(31), n = 9, b = w / n;
  for (let k = 0; k < n; k++) {
    for (let y = 0; y < 7; y++) (g.fillStyle = ['#2b2d38', '#343444', '#23262c', '#565d74', '#4a4152', '#2d333c'][(r() * 6) | 0]), g.fillRect(k * b + 5, h * 0.065 * y, b - 8, h * 0.06);
    const f = g.createLinearGradient(0, h * 0.46, 0, h); f.addColorStop(0, '#14181a'), f.addColorStop(1, '#30383a'), (g.fillStyle = f), g.fillRect(k * b + 5, h * 0.46, b - 8, h * 0.52);
    (g.fillStyle = '#0f1012'), g.fillRect(k * b - 3, 0, 7, h);
  }
  (g.fillStyle = '#0f1012'), g.fillRect(0, h - 6, w, 6);
}
const brick = (g, w, h) => { ground(g, w, h, '#77726c'); for (let y = 0, k = 0; y < h; y += 8, k++) for (let x = k % 2 ? -13 : 0; x < w; x += 26) (g.fillStyle = k % 3 ? '#d9d5cd' : '#cbc6bd'), g.fillRect(x, y, 24, 6); };
const TAUPE = 0x9a8f83, BAND = 0xa79d94, PIER = 0xcfcac1, TOP = 5.3;
const bays = [['L', 0.6, 5.5, 0, 6.2], ['N', 0.7, 5.7, 0, 6.38], ['P', 7, 12.3, 6.3, 13], ['P', 0.7, 6.3, 0, 7]];
const piers = [['L', 0, 0.6], ['L', 5.5, 6.2], ['N', 0, 0.65], ['N', 5.75, 6.38], ['P', 0, 0.7], ['P', 6.3, 7], ['P', 12.35, 13]];
const blonde = {
  name: 'persefonis-iakchou blonde', at: AT, seed: 25933, levels: 2, gf: TOP, fh: 3.4, back: 0, first: 3, paint: TAUPE, slab: [0.2, BAND], worn: { L: 0.3 },
  ring: [[16.7, 28.1, 2], [16.9, 36.1, 0], [7.3, 34.3, 0], [7.6, 31.6, 0], [1.3, 30.75, 1], [2.6, 13.9, 1], [8.9, 12.9, 1], [19.3, 20.7, 0]],
  frames: { L: { wall: 4 }, N: { wall: 5 }, P: { wall: 6 } },
  storeys: { 4: [[16.89, 'blind']], 5: [[6.37, 'blind']], 6: [[13, 'blind']] },
  plain: [['L', 0, null, -0.8, TOP, 0, TAUPE], ['N', 0, null, -0.8, TOP, 0, 0xcfc9c0], ['P', 0, null, -0.8, TOP, 0, 0xcfc9c0]],
  panes: [['L', -1, 14, 6.75, 8.4, 1.42, BIG, SMALL, 6], ['N', -0.5, 7.4, 6.75, 8.4, 1.42, BIG, SMALL, 6], ['P', 0, 13.5, 6.75, 8.4, 1.42, BIG, SMALL, 7], ['L', 15, 16.4, 6.4, 8.2, 0.04, WINDOW, 0, 1, 1]],
  boxes: [
    ['L', -1.19, 14.2, TOP, 6.7, 0, 1.5, BAND], ['N', -0.64, 7.56, TOP + 0.01, 6.69, 0, 1.5, BAND], ['P', 0, 13.63, TOP + 0.02, 6.68, 0, 1.5, BAND],
    ['L', -1.19, 14.2, 8.4, 8.7, 0, 1.55, WHITE], ['N', -0.64, 7.56, 8.41, 8.69, 0, 1.55, WHITE], ['P', 0, 13.63, 8.42, 8.68, 0, 1.55, WHITE], ['L', 14.05, 14.2, 6.7, 8.4, 0, 1.5, WHITE],
    ...bays.map(([f, a, z]) => [f, a, z, 4.9, TOP, 0, 0.25, 0x232226]), ...bays.map(([f, a, z]) => [f, a, z, 1.1, 1.28, 0, 0.35, 0x34302f]), ...piers.map(([f, a, z]) => [f, a, z, -0.8, TOP, 0, 0.22, PIER]),
    ['L', 14.8, 16.2, -0.2, 3.3, 0, 0.05, 0x3b302e], ['L', 10.8, 12.1, 4.5, 5.1, 0, 1, 0x8d8279], ['L', 16.5, 16.65, -0.3, TOP, 0, 0.14, 0x6e4f49],
    ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => ['L', 16.95, 19.5, 0.1 + 0.27 * k, 0.33 + 0.27 * k, -0.15, -0.08, 0x9b8b80]),
  ],
  hedges: [['L', 17, 19.4, -0.9, 2.7]],
  boards: [...bays.map(([f, a, z]) => [f, a, z, 1.28, 4.9, 0.06, 'mosaic', 0.12]), ...piers.map(([f, a, z]) => [f, a, z, 0, TOP, 0.25, 'brick']), ['N', 1.7, 4.9, 5.4, 6.65, 1.54, 'dirty', 0.3], ['N', 0.08, 0.58, 2.2, 3, 0.29, 'small']],
  pictures: {
    mosaic: [500, 362, mosaic], brick: [65, 530, brick], small: plate(55, 88, '#2f6f80', [['DIRTY', 0.4, 'slab', 14, '#d8cfae'], ['BLONDE', 0.6, 'slab', 14, '#d8cfae']]),
    dirty: [352, 138, (g, w, h) => { ground(g, w, h, '#2c6c7e'); (g.strokeStyle = '#d8cfae'), (g.lineWidth = 3); for (const s of [-1, 1]) for (const r of [10, 17]) g.beginPath(), g.arc(w / 2 + s * 30, h * 0.36, r, 0, 7), g.stroke(); g.strokeRect(w / 2 - 14, h * 0.18, 28, 40), says(g, 'D', w / 2, h * 0.34, 24, 'slab', 26, '#d8cfae'), says(g, 'DIRTY BLONDE', w / 2, h * 0.78, w * 0.9, 'slab', h * 0.26, '#efe7cc'); }],
  },
  glows: [['N', 3.2, 1.3, 3.4, 3, 2.4, 1.3]],
  street: [['bollard', 'N', 0.6, 2.3], ['bollard', 'N', 5.8, 2.3], ['scooter', 'L', 2.6, 0.9]],
};

function posters(g, w, h) {
  ground(g, w, h, '#a7a5a6'); const r = dice(77);
  for (let k = 0; k < 170; k++) (g.fillStyle = ['#dedcd8', '#c9c6c2', '#8d8b8e', '#eceae6', '#b5b2b4'][k % 5]), g.fillRect(w * r() * 0.7, h * (0.12 + 0.8 * r()), 8 + 26 * r(), 6 + 20 * r());
  (g.strokeStyle = '#3c9a8c'), (g.lineWidth = 3), g.beginPath(); for (let k = 0; k < 16; k++) g.lineTo(w * (0.72 + 0.014 * k), h * (0.45 + 0.2 * Math.sin(k * 2.1))); g.stroke();
}
const garden2 = {
  name: 'persefonis-iakchou garden wall', at: AT, seed: 25709, levels: 1, gf: 2.4, fh: 3, back: 0, first: 3, paint: 0xa7a5a6, slab: [0.12, 0x8c857c],
  ring: [[24.8, -7.5, 0], [25.1, -7.2, 2], [20.1, -1.3, 2], [31.8, 8.9, 0], [31.5, 9.2, 1], [19.5, -1.3, 1]],
  frames: { G: { wall: 4 }, H: { wall: 5 } },
  storeys: { 4: [[15.95, 'blind']], 5: [[8.16, 'blind']] },
  plain: [['G', 0, null, -0.8, 2.4, 0, 0xa7a5a6, 0.6], ['H', 0, null, -0.8, 2.4, 0, 0xa7a5a6, 0.6]],
  rails: [['G', 0, 15.9, 2.4, -0.15, 1.5, 'bars', 0x5a4a40], ['H', 0, 8.1, 2.4, -0.15, 1.5, 'bars', 0x5a4a40]],
  boards: [['H', 0.1, 8, 0, 2.3, 0.03, 'posters'], ['G', 0.1, 8, 0, 2.3, 0.03, 'posters'], ['G', 8, 15.8, 0, 2.3, 0.03, 'posters']],
  pictures: { posters: [400, 115, posters] },
  hedges: [['H', 0.2, 7.9, -1.2, 4.4], ['G', 1, 15.6, -1.2, 4.2]],
  street: [['kiosk', 'H', 7.4, 12.5, 3.2]],
};

const flat = {
  name: 'persefonis-iakchou red', at: AT, seed: 25910, levels: 7, gf: 3.4, fh: 3.2, back: 0, first: 1, paint: 0x55565c, slab: [0.24, 0x5f6066],
  ring: [[-26.6, 32.6, 2], [-25.6, 23.4, 2], [-13.8, 24.6, 1], [-14.8, 33.9, 2]],
  frames: { W: { wall: 1 }, Y: { wall: 2 } },
  flats: { rail: 'bars', iron: 0xb5b7ba, cloth: false },
  storeys: { 1: [[11.86, 'blind', { tint: 0xd3d3ce }]], 2: [[6.4, 'flats'], [9.35, 'blind', { tint: 0x5a2a2e }]] },
  plain: [['Y', 0, 6.4, -0.8, 3.4, 0, 0x4a4b50], ['Y', 6.4, null, -0.8, 3.4, 0, 0x5a2a2e], ['W', 0, null, -0.8, 3.4, 0, 0xd3d3ce]],
  panes: [['Y', 1.2, 5.4, 0, 2.7, 0.05, BIG, OFFICE, 3]],
  boxes: [], boards: [], pictures: {},
};

export const PORTRAITS = { '10_25': { 25912: mister, 25911: gazo, 25913: cafe, 25709: garden2 }, '10_26': { 25933: blonde, 25910: flat } };
