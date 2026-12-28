// Συγγρού with Καλλιρρόης and Γεωργάκη Ολυμπίου. Measured on Mapillary 830514185004759, 114624991214977, 746471606348075, 1125445761627730, 3110730165877161, 498682651902424 (February 2022)
// and 273694874975753, 164198626003090, 402549401316893, 2239205506245068 (March 2022).
// The map gives the old block a step of four metres that no photo shows: two of them, crossed, put its whole front in one line, about two metres behind the map's.
import { BIG, DOOR, OFFICE, SHOP, WINDOW, ground, plate, says } from './draw.js';

const AT = [-1039, 1538];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawl = (g, x, y, w, h, col, seed, thick = 3) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 1; k <= 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 9, y + h * r(), x + (w * k) / 9, y + h * r());
  g.stroke();
};
const slats = (col, dark, step = 7) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = dark); for (let y = 3; y < h; y += step) g.fillRect(0, y, w, 2.5); };
const louvre = (g, w, h) => { slats('#6d5a50', '#33291f', 6)(g, w, h), (g.fillStyle = '#4a3c34'); for (let k = 0; k <= 5; k++) g.fillRect((w * k) / 5 - 2, 0, 4, h); };

function mural(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#a3b0ae'), f.addColorStop(1, '#b9bfba'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.strokeStyle = 'rgba(235,240,238,.6)'), (g.lineWidth = 2), g.beginPath(), g.moveTo(0, h * 0.45), g.lineTo(w * 0.4, h * 0.25), g.lineTo(w, h * 0.3), g.stroke();
  for (const [x, y] of [[0.1, 0.17], [0.4, 0.12], [0.7, 0.17], [0.24, 0.42], [0.13, 0.74]]) (g.fillStyle = 'rgba(240,244,242,.45)'), g.beginPath(), g.arc(w * x, h * y, h * 0.06, 0, 7), g.fill(), (g.fillStyle = '#7f908f'), g.fillRect(w * x - 6, h * y - 5, 12, 10);
  says(g, 'MEGA', w * 0.62, h * 0.55, w * 0.62, 'plain', h * 0.23, '#6d7f82', 500), says(g, 'BROKERS', w * 0.62, h * 0.75, w * 0.6, 'plain', h * 0.13, '#6d7f82', 500);
}
function dove(g, w, h) {
  ground(g, w, h, '#1f3f8f'); const x = h * 0.75, y = h * 0.5, a = h * 0.4;
  (g.fillStyle = '#d3203a'), g.beginPath(), g.moveTo(x, y + a), g.bezierCurveTo(x - a * 2, y - a * 0.3, x - a, y - a * 1.4, x, y - a * 0.5), g.bezierCurveTo(x + a, y - a * 1.4, x + a * 2, y - a * 0.3, x, y + a), g.fill();
  (g.fillStyle = '#fff'), g.beginPath(), g.ellipse(x, y, a * 0.7, a * 0.25, -0.5, 0, 7), g.fill();
  says(g, 'ΠΝΕΥΜΑΤΙΚΟ ΚΕΝΤΡΟ ΒΟΗΘΕΙΑΣ', w * 0.55, h * 0.45, w * 0.84, 'plain', h * 0.5, '#f1f3f7');
}
function epsilon(g, w, h) {
  ground(g, w, h, '#c9c7c3'); for (const [k, c] of [[0, '#c0696b'], [1, '#6fa3a8'], [2, '#c0696b']]) { const x = w * (0.33 + 0.034 * k), a = h * 0.32; (g.strokeStyle = c), (g.lineWidth = 2), g.beginPath(), g.moveTo(x - a, h / 2), g.lineTo(x, h / 2 - a), g.lineTo(x + a, h / 2), g.lineTo(x, h / 2 + a), g.closePath(), g.stroke(); }
  says(g, 'EPSILON', w * 0.58, h * 0.52, w * 0.27, 'plain', h * 0.66, '#3b3b3d', 800), says(g, 'NET', w * 0.78, h * 0.52, w * 0.12, 'plain', h * 0.66, '#55565a', 400);
}
const tags = (g, w, h) => { ground(g, w, h, '#cfccc6'), scrawl(g, w * 0.1, h * 0.3, w * 0.8, h * 0.14, '#2f3032', 5), scrawl(g, w * 0.15, h * 0.55, w * 0.6, h * 0.1, '#8d93b4', 9, 2); };
const greens = (g, w, h) => { ground(g, w, h, '#d3d0ca'), scrawl(g, w * 0.1, h * 0.12, w * 0.8, h * 0.13, '#3fae9d', 3, 4), scrawl(g, w * 0.15, h * 0.32, w * 0.7, h * 0.08, '#6b7fa8', 8, 2); for (let k = 0; k < 5; k++) scrawl(g, w * 0.15, h * (0.48 + 0.07 * k), w * 0.7, h * 0.05, '#55565a', 20 + k, 1.5); };

const bigU = (g, x, y, a, col) => { (g.strokeStyle = col), (g.lineWidth = a * 0.42), g.beginPath(), g.moveTo(x - a * 0.55, y - a), g.lineTo(x - a * 0.55, y + a * 0.25), g.arc(x, y + a * 0.25, a * 0.55, Math.PI, 0, true), g.lineTo(x + a * 0.55, y - a), g.stroke(); };
const NAVY = '#29296f', AMBER = '#eda22b';
function union(g, w, h) { ground(g, w, h, NAVY), bigU(g, w * 0.13, h * 0.54, h * 0.27, AMBER), says(g, 'autoUnion', w * 0.6, h * 0.42, w * 0.7, 'plain', h * 0.34, '#f4f4f6'), says(g, 'car rental', w * 0.63, h * 0.74, w * 0.52, 'plain', h * 0.24, AMBER); }
function hire(g, w, h) {
  ground(g, w, h, '#e4e4e2'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#8d9896'), f.addColorStop(1, '#4b5556'), (g.fillStyle = f), g.fillRect(w * 0.05, h * 0.03, w * 0.8, h * 0.9);
  (g.fillStyle = '#e9e9e6'), g.fillRect(w * 0.27, 0, w * 0.02, h * 0.95), (g.fillStyle = '#f3f3ef'), g.fillRect(w * 0.33, h * 0.18, w * 0.07, h * 0.1), g.fillRect(w * 0.33, h * 0.32, w * 0.06, h * 0.12);
  (g.fillStyle = NAVY), g.fillRect(w * 0.58, h * 0.24, w * 0.17, h * 0.42), bigU(g, w * 0.665, h * 0.34, h * 0.05, AMBER), bigU(g, w * 0.665, h * 0.56, h * 0.24, AMBER), bigU(g, w * 0.93, h * 0.3, h * 0.05, AMBER);
}
function stripes(g, w, h) {
  ground(g, w, h, '#e4e4e2'); const bays = [[0.055, 0.4], [0.46, 0.66], [0.72, 0.95]];
  for (const [a, z] of bays) {
    g.save(), g.beginPath(), g.rect(w * a, h * 0.03, w * (z - a), h * 0.9), g.clip(), (g.fillStyle = '#6f7d7c'), g.fillRect(0, 0, w, h);
    for (const [y, t, c] of [[0.62, 0.16, '#e9cf3a'], [0.76, 0.12, NAVY], [0.88, 0.12, '#e9cf3a']]) (g.fillStyle = c), g.beginPath(), g.moveTo(0, h * y), g.lineTo(w, h * (y - 0.5)), g.lineTo(w, h * (y - 0.5 + t * 1.6)), g.lineTo(0, h * (y + t * 0.5)), g.fill();
    g.restore();
  }
  bigU(g, w * 0.028, h * 0.32, h * 0.05, AMBER), bigU(g, w * 0.43, h * 0.32, h * 0.05, AMBER);
}
function keyvart(g, w, h) { ground(g, w, h, '#3a3533'), says(g, 'keyVart', w * 0.5, h * 0.38, w * 0.8, 'plain', h * 0.44, '#b9b2ad', 500), says(g, 'engineering', w * 0.62, h * 0.67, w * 0.5, 'plain', h * 0.13, '#b9b2ad', 500), says(g, 'shop design + constructions', w * 0.5, h * 0.86, w * 0.92, 'plain', h * 0.13, '#b9b2ad', 500); }
function windscreens(g, w, h) {
  ground(g, w, h, '#1d1a1a'); const r = dice(12); (g.fillStyle = '#7b2a27'), g.fillRect(0, 0, w, h * 0.2); for (let k = 0; k < 5; k++) (g.fillStyle = '#c9b9ac'), g.fillRect(w * (0.04 + 0.19 * k), h * 0.06, w * 0.13, h * 0.05);
  for (let k = 0; k < 40; k++) (g.fillStyle = ['#8f2f2b', '#5b5d60', '#b9b2a4', '#3d4c55'][k % 4]), g.fillRect(w * r(), h * (0.3 + 0.55 * r()), 7 + 14 * r(), 6 + 12 * r());
  (g.fillStyle = '#0d0d0f'), g.fillRect(w * 0.42, h * 0.25, w * 0.2, h * 0.75), (g.fillStyle = '#a92e2b'), g.fillRect(w * 0.02, h * 0.55, w * 0.09, h * 0.45);
}
function cafe(g, w, h) { ground(g, w, h, '#28292a'), (g.fillStyle = '#3a3f40'), g.fillRect(w * 0.05, h * 0.1, w * 0.4, h * 0.82), (g.fillStyle = '#101113'), g.fillRect(w * 0.52, h * 0.08, w * 0.42, h * 0.92), (g.fillStyle = '#c8b48a'), g.fillRect(w * 0.56, h * 0.42, w * 0.2, h * 0.12); for (let k = 0; k < 6; k++) scrawl(g, w * 0.1, h * (0.3 + 0.07 * k), w * 0.3, h * 0.03, '#c9ccca', 30 + k, 1.5); }

function grid(g, w, h) { // it shows the sky: nothing behind the panes can be seen from the road
  const f = g.createLinearGradient(0, 0, w * 0.5, h); f.addColorStop(0, '#6f8fc4'), f.addColorStop(0.45, '#a9bcd6'), f.addColorStop(0.7, '#7d9ac4'), f.addColorStop(1, '#a5bccb'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const r = dice(7), a = w / 9, b = h / 10; for (let x = 0; x < 9; x++) for (let y = 0; y < 10; y++) (g.fillStyle = `rgba(${r() > 0.5 ? '255,255,255' : '30,50,95'},${0.16 * r()})`), g.fillRect(x * a, y * b, a, b);
  (g.fillStyle = '#1c2440'); for (let y = 1; y < 10; y += 2) for (const x of [1, 4, 7]) g.fillRect((x + 0.1) * a, y * b, a * 0.3, b), g.fillRect((x + 0.9) * a, y * b, a * 0.12, b);
  for (let x = 0; x <= 9; x++) g.fillRect(x * a - 2, 0, 4, h); for (let y = 0; y <= 10; y++) g.fillRect(0, y * b - 2, w, 4);
}
function porch(g, w, h) {
  ground(g, w, h, '#8f9190'), (g.fillStyle = '#7b7d7c'); for (let y = 0; y < h; y += h / 8) g.fillRect(0, y, w, 1.5);
  (g.fillStyle = '#c9cbc9'), g.fillRect(w * 0.06, h * 0.34, w * 0.36, h * 0.2); ['#d2562f', '#d99b2b', '#7d4a9c', '#c23a55'].forEach((c, k) => { (g.fillStyle = c), g.beginPath(), g.arc(w * (0.12 + 0.025 * k), h * (0.44 + 0.03 * (k % 2)), h * 0.03, 0, 7), g.fill(); });
  (g.fillStyle = '#4d504f'), g.fillRect(w * 0.55, 0, w * 0.42, h * 0.34), g.fillRect(w * 0.68, h * 0.5, w * 0.1, h * 0.5), (g.fillStyle = '#a9adab'); for (let k = 0; k < 6; k++) g.fillRect(w * 0.82, h * (0.05 + 0.045 * k), w * 0.14, h * 0.02);
  scrawl(g, w * 0.04, h * 0.66, w * 0.2, h * 0.1, '#3a5fa8', 6), scrawl(g, w * 0.1, h * 0.8, w * 0.24, h * 0.1, '#3b3d40', 11), scrawl(g, w * 0.54, h * 0.62, w * 0.13, h * 0.12, '#e4e4e4', 14), scrawl(g, w * 0.8, h * 0.62, w * 0.18, h * 0.12, '#3f62b0', 15);
}
const list = (g, w, h) => { ground(g, w, h, '#c3c8cc'); ['ΠΑΡΜΠΡΙΖ', 'ΚΡΥΣΤΑΛΛΑ', 'ΘΥΡΩΝ', 'ΚΑΘΡΕΠΤΕΣ', 'ΛΑΣΤΙΧΑ', 'ΠΡΟΦΙΛ'].forEach((t, k) => says(g, t, w / 2, h * (0.1 + 0.16 * k), w * 0.88, 'plain', h * 0.085, k % 2 ? '#33507f' : '#a8322f')); };

const WHITE = 0xcfccc6, BEIGE = 0xd3c5ab, up = (gf, fh, n) => Array.from({ length: n }, (_, k) => [gf + fh * k, k + 1]);
const mega = {
  name: 'syggrou-kallirois mega', at: AT, seed: 14852, levels: 7, gf: 4.4, fh: 3.1, back: 0, first: 9, sun: true, paint: BEIGE, slab: [0.2, 0xc4bfb4],
  ring: [[-7.3, -55.1, 2], [-6.2, -46.3, 2], [-11, -42, 0], [4.8, -26, 1], [-2.5, -17.5, 1], [-5.9, -21.2, 1], [-8.8, -17.5, 1], [-17.7, -26.3, 1], [-17.1, -57.5, 1], [-9.5, -57.5, 2]],
  frames: { M: { wall: 3 }, S: { wall: 4 }, J: { wall: 5 }, C: { wall: 6 }, B: { wall: 7 }, Q: { wall: 8 }, A: { wall: 3, from: [0, -3], to: [9.2, -3] }, end: { wall: 3, from: [9.2, -3], to: [9.2, 0] } },
  storeys: { 3: [[11.2, 'blind']], 4: [[5.02, 'blind']], 5: [[4.7, 'blind']], 6: [[12.52, 'blind']], 7: [[31.21, 'blind']], 8: [[7.6, 'blind']] },
  plain: [['M', 9.2, null, -0.8, 4.4, 0, WHITE], ['S', 0, 2, -0.8, 4.4, 0, 0x8f9290], ['J', 0, null, -0.8, 4.4, 0, 0x8f9290], ['C', 0, null, -0.8, 4.4, 0, 0x8f9290], ['B', 0, null, -0.8, 4.4, 0, 0xb9b0a0], ['Q', 0, null, -0.8, 4.4, 0, 0xb9b0a0], ['A', 0, null, -0.8, 4.4, 0, 0x8f9290], ['end', 0, null, -0.8, 4.4, 0, WHITE],
    ['M', 0, null, 4.4, 23, 0.01, WHITE], ['S', 0, null, 4.4, 23, 0.01, 0xd9d3c6]],
  panes: [
    ...up(4.4, 3.1, 6).flatMap(([y, k]) => [['M', 0.6, 9, y + 0.75, y + 2.65, 0.04, BIG, OFFICE, 7, k], ['S', 0.4, 1, y + 1, y + 2.1, 0.04, SHOP, OFFICE, 1, k], ['B', 0.5, 30.5, y + 0.8, y + 2.5, 0.04, BIG, OFFICE, 22, k]]),
    ...up(4.4, 3.1, 3).map(([y, k]) => ['C', 0.3, 12.2, y + 0.8, y + 2.6, 0.04, BIG, OFFICE, 10, k]),
    ['A', 0.1, 3.4, 0, 4.2, 0.05, BIG, OFFICE, 2], ['A', 3.4, 5, 0, 2.7, 0.05, DOOR], ['A', 5, 9, 0, 4.2, 0.05, BIG, OFFICE, 2], ['J', 0.15, 4.55, 0, 4.1, 0.05, BIG, OFFICE, 2], ['C', 0.3, 12.2, 0, 4.1, 0.05, BIG, OFFICE, 5], ['S', 0.1, 1.95, 0, 4.1, 0.05, BIG, OFFICE],
  ],
  boxes: [
    ['M', 0, 0.55, -0.8, 23.2, -0.5, 0.12, WHITE], ['M', 9.15, 9.45, 4.4, 23.2, 0, 0.3, WHITE], ['M', 9.2, 11.1, 23, 23.3, -0.3, 0.1, WHITE], ['M', 0.55, 9.15, 23, 23.4, -0.3, 0.3, WHITE], ['S', 0, 4.9, 23, 23.3, -0.3, 0.05, 0xd9d3c6], ['C', 0, 12.5, 23, 23.3, -0.3, 0.1, 0xc9c4b8],
    ...up(4.4, 3.1, 6).map(([y]) => ['M', 0.55, 9.15, y + 0.5, y + 0.72, 0, 0.28, 0xbab6ae]), ...up(4.4, 3.1, 3).map(([y]) => ['C', 0.1, 12.4, y + 2.75, y + 2.95, 0, 0.18, 0xc9c4b8]),
  ],
  floors: [['M', [[0, 0], [9.2, 0], [9.2, -3.05], [0, -3.05]], 4.38, false, 0xbfae94]],
  boards: [['M', 0.56, 9.14, 3.6, 4.4, 0.08, 'dove', 0.35], ['C', 0.15, 12.35, 13.8, 22.8, 0.08, 'mural'], ['S', 2.1, 4.7, 18, 19.1, 0.08, 'logo'], ['M', 9.5, 11.1, 0, 4, 0.05, 'greens']],
  pictures: { dove: [690, 64, dove], mural: [427, 315, mural], logo: plate(200, 85, '#d9d3c6', [['MEGA', 0.4, 'plain', 56, '#2f7f86'], ['BROKERS', 0.82, 'plain', 22, '#5d6f73']]), greens: [140, 350, greens] },
  glows: [['A', 4.5, 1.4, 3, 3, 2, 0.8]],
  street: [['mulberry', 'C', 10.5, 3.2, 1], ['mulberry', 'C', 4, 4.2, 1], ['mulberry', 'M', 2.6, 4.2, 0.7]],
};

const bays = [[0.4, 3.05], [3.65, 6.8], [7.45, 10.2]];
const net = {
  name: 'syggrou-kallirois epsilon', at: AT, seed: 14862, levels: 7, gf: 3.5, fh: 3.1, back: 0, first: 9, sun: true, paint: WHITE, slab: [0.2, WHITE],
  ring: [[-6.6, -37.6, 2], [-1.5, -41.9, 2], [-4.1, -44.9, 2], [-0.5, -47.9, 2], [12.8, -33.8, 1], [4.8, -26, 0]],
  frames: { E: { wall: 4 } },
  storeys: { 3: [[19.4, 'blind']], 4: [[11.17, 'blind']] },
  plain: [['E', 0, null, -0.8, 3.5, 0, WHITE]],
  panes: [
    ['E', 0.05, 9.7, 3.52, 5.5, 0.04, BIG, OFFICE, 11, 1], ['E', 0.1, 9.7, 6, 8.4, 0.04, BIG, OFFICE, 6, 2], ['E', 6.15, 7.7, 0, 2.6, 0.05, DOOR],
    ...up(10.2, 3.1, 4).flatMap(([y, k]) => bays.map(([a, z]) => ['E', a, z, y, y + 1.65, 0.04, BIG, OFFICE, 4, k + 2])),
  ],
  boxes: [
    ...[[0, 0.35], [3.1, 3.6], [6.85, 7.4], [10.25, 11.15]].map(([a, z]) => ['E', a, z, 9.2, 22.4, 0, 0.4, 0xd9d7d2]), ['E', 0, 11.15, 8.95, 9.2, 0, 0.45, 0xbdbab4], ['E', 9.75, 10.6, -0.8, 8.95, 0, 0.3, WHITE],
    ['E', 0.05, 9.7, 7.72, 7.82, 0.03, 0.1, 0xd9d7d2], ['E', 0, 9.75, 5.5, 5.95, 0, 0.12, WHITE], ['E', 0.35, 10.25, 21.7, 22.4, 0, 0.3, 0xd9d7d2],
    ...up(9.5, 3.1, 4).flatMap(([y]) => bays.map(([a, z]) => ['E', (a + z) / 2 - 0.4, (a + z) / 2 + 0.4, y, y + 0.45, 0, 0.03, 0xa3a19c])),
  ],
  boards: [['E', 0.02, 9.72, 2.65, 3.48, 0.16, 'epsilon', 0.25], ['E', 0.05, 4.4, 0, 2.64, 0.06, 'louvre'], ['E', 4.42, 6.1, 0, 2.64, 0.06, 'wood'], ['E', 7.75, 9.7, 0, 2.64, 0.06, 'passage'], ['E', 10.62, 11.15, 0, 3.4, 0.05, 'tags']],
  pictures: { epsilon: [690, 59, epsilon], louvre: [300, 180, louvre], wood: plate(100, 150, '#a99f93', []), passage: plate(100, 130, '#2b2828', []), tags: [60, 340, tags] },
  rails: [['E', 7.4, 11.1, -0.1, 0.95, 5, 'bars', 0x3d3a36], ['E', 0, 2.4, -0.1, 0.95, 5, 'bars', 0x3d3a36]],
  street: [['mulberry', 'E', 10.9, 4.2, 1]],
};

const SOOT = 0x6d645c, BAND = 0xa39d93, old = up(4.4, 3.05, 6);
const union14 = {
  name: 'syggrou-kallirois union', at: AT, seed: 14864, levels: 7, gf: 4.4, fh: 3.05, back: 1, first: 1, sun: true, paint: SOOT, slab: [0.38, BAND], worn: 0.6, flats: { rail: 'bars', iron: 0x4a4744, cloth: false },
  ring: [[44.2, 8.9, 1], [45.2, 12.2, 1], [21.2, 13.1, 1], [15.5, 6.3, 1], [29.6, -6.9, 0]],
  frames: { L: { wall: 0 }, B: { wall: 1 }, K: { wall: 2 }, F: { wall: 3 }, up: { wall: 3, from: [15.27, 0.1], to: [15.27, 1.1] }, down: { wall: 3, from: [15.31, 1.1], to: [15.31, 0.1] } },
  storeys: { 2: [[8.87, 'flats']], 3: [[15.4, 'blind'], [19.31, 'flats']] },
  plain: [['F', 0, null, -0.8, 4.4, 0, 0x5d5650], ['F', 0, 15.35, 13.55, 19.65, 0.02, 0xaaa49a, 0.4], ['K', 0, null, -0.8, 4.4, 0, 0xe0e0de], ['B', 0, null, -0.8, 4.4, 0, 0x8f897f], ['L', 0, null, -0.8, 4.4, 0, 0x8f897f]],
  panes: [
    ['F', 5.8, 7.8, 0, 2.7, 0.05, DOOR],
    ...old.flatMap(([y, k]) => (k < 4 ? [[0.9, 3.6], [5.9, 8], [8.9, 11.1], [12.3, 14.4]] : [[0.9, 3.6], [5, 7.6], [9, 11.6], [12.4, 14.9]]).map(([a, z]) => ['F', a, z, y, y + 3.03, 0.04, WINDOW, 0, 1, k])),
  ],
  boxes: [
    ['F', 0, 15.35, 4.1, 4.4, 0, 0.35, BAND], ['K', 3.95, 8.85, 3.1, 4.38, 0, 0.14, 0x29296f],
    ...old.slice(0, 3).map(([y]) => ['F', 0.2, 4.7, y - 0.08, y + 0.12, 0, 1, BAND]), ...old.slice(1, 3).map(([y]) => ['F', 5, 15.35, y - 0.35, y + 0.45, 0, 0.1, BAND]),
    ...old.slice(3).map(([y]) => ['F', 0.05, 15.3, y - 0.1, y + 0.14, 0, 1.3, BAND]),
  ],
  rails: [...old.slice(0, 3).map(([y]) => ['F', 0.22, 4.68, y + 0.12, 0.9, 0.96, 'bars', 0x4a4744]), ...old.slice(3).map(([y]) => ['F', 0.07, 15.28, y + 0.14, 0.9, 1.26, 'bars', 0x4a4744]), ['F', 0.2, 10.5, -0.1, 0.95, 5.2, 'bars', 0x3d3a36], ['F', 14.6, 15.8, -0.1, 0.95, 5.2, 'bars', 0x3d3a36]],
  cloths: [['F', 0.3, 5.3, 3.7, 1.9, 0.9, 0x6d6d6a], ['F', 8.2, 12.1, 3.9, 1.6, 0.9, 0x2c8568]],
  boards: [
    ['F', 15.4, 19.29, 3.1, 4.38, 0.15, 'union', 0.5], ['K', 0.02, 3.93, 3.1, 4.38, 0.15, 'union', 0.5], ['F', 15.4, 19.29, 0, 3.08, 0.06, 'hire', 0.2], ['K', 0.02, 8.85, 0, 3.08, 0.06, 'stripes', 0.2],
    ['F', 12.3, 15.2, 3.1, 4.05, 0.08, 'keyvart', 0.1], ['F', 12.3, 14.2, 0, 3.05, 0.06, 'shutter'], ['F', 14.25, 15.2, 0, 3.05, 0.06, 'dark'], ['F', 8.2, 12.1, 0, 3, 0.06, 'windscreens', 0.15], ['F', 0.4, 5.3, 0, 2.9, 0.06, 'cafe', 0.12],
    ['F', 9.2, 12.1, 2.55, 2.98, 1.64, 'valance'], ['up', 0.05, 0.95, 2.4, 4.05, 0.02, 'art', 0.15], ['down', 0.05, 0.95, 2.4, 4.05, 0.02, 'art', 0.15], ['F', 9.6, 10.7, 0, 2.3, 4.3, 'list'],
  ],
  pictures: {
    union: [468, 154, union], hire: [400, 316, hire], stripes: [560, 195, stripes], keyvart: [320, 105, keyvart], shutter: [120, 180, slats('#b3aea7', '#8b867f')], dark: plate(60, 180, '#24211f', []), windscreens: [312, 240, windscreens], cafe: [340, 200, cafe],
    valance: plate(330, 49, '#ddd8d0', [['ΠΑΡΜΠΡΙΖ & ΚΑΘΡΕΦΤΕΣ', 0.54, 'plain', 28, '#a8322f']]), art: plate(100, 183, '#c4482b', [['key', 0.18, 'plain', 38, '#eee4dc'], ['V', 0.43, 'plain', 38, '#eee4dc'], ['art', 0.66, 'plain', 38, '#eee4dc'], ['engineering', 0.9, 'plain', 15, '#eee4dc']]), list: [110, 230, list],
  },
  glows: [['F', 17.3, 1.3, 3, 2.4, 2, 1.2], ['K', 4.4, 1.3, 3, 3, 2, 1.1], ['F', 2.8, 1.2, 2.4, 1.8, 2, 0.8]],
  street: [['clear', 'F', 1, 15, 2.5, 'tree'], ['mulberry', 'F', 8.4, 4.4, 0.9]],
};

const TERRA = 0xb4553a, GREY = 0xb5b4b0;
const planning = {
  name: 'syggrou-kallirois glass', at: AT, seed: 14861, levels: 7, gf: 6.2, fh: 3.2, back: 0, first: 9, sun: true, paint: GREY, slab: [0.2, GREY],
  ring: [[38.2, -16.2, 2], [50.4, -3, 1], [45.3, 1.7, 1], [48.4, 5, 1], [44.2, 8.9, 0], [28.9, -7.7, 1]],
  frames: { G: { wall: 5 }, X: { wall: 1 }, Y: { wall: 2 }, Z: { wall: 3 }, A: { wall: 5, from: [0, -4], to: [12.6, -4] }, l: { wall: 5, from: [0, 0], to: [0, -4] }, r: { wall: 5, from: [12.6, -4], to: [12.6, 0] } },
  storeys: { 0: [[17.98, 'blind']], 5: [[12.61, 'blind']] },
  plain: [['A', 0, null, -0.8, 6.2, 0, 0x8f9190], ['l', 0, null, -0.8, 6.2, 0, 0x8f9190], ['r', 0, null, -0.8, 6.2, 0, 0x8f9190], ['X', 0, null, -0.8, 6.2, 0, GREY], ['Y', 0, null, -0.8, 6.2, 0, GREY], ['Z', 0, null, -0.8, 6.2, 0, GREY]],
  boxes: [
    ['G', 0, 0.85, -0.8, 23.4, -0.7, 0.3, TERRA], ['G', 11.75, 12.58, -0.8, 23.4, -0.7, 0.3, TERRA], ['G', 0.85, 11.75, 5.5, 6.4, -0.3, 0.15, 0x4a5068], ['G', 0.85, 11.75, 22.4, 23.4, 0, 0.1, 0x3a3f4c],
    ['G', 0, 12.58, 23.4, 25.6, 0, 0.7, 0xc3c2be],
  ],
  panes: [['A', 8.6, 9.8, 0, 2.6, 0.1, DOOR]],
  floors: [['G', [[0, 0], [12.6, 0], [12.6, -4.05], [0, -4.05]], 6.18, false, 0x8b8d8b]],
  boards: [['G', 0.87, 11.73, 6.42, 22.38, 0.12, 'grid'], ['G', 3.5, 9.1, 5.65, 6.25, 0.2, 'planning', 0.2], ['A', 0.05, 12.55, 0, 5.5, 0.06, 'porch', 0.05]],
  pictures: { grid: [330, 485, grid], planning: plate(480, 51, '#4a5068', [['Δ/ΝΣΗ ΠΟΛΕΟΔΟΜΙΑΣ', 0.54, 'plain', 38, '#e2e4e8']]), porch: [520, 229, porch] },
  glows: [['A', 7, 1.4, 3.4, 3, 2.4, 0.7]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_33': { 14852: mega, 14864: union14 }, '13_32': { 14862: net }, '14_33': { 14861: planning } };
