// Κριεζή with Τομπάζη in Ψυρρή. Measured on Mapillary 1740787599873565, 169679468753978, 332735582293216, 703534054292142, 311071557767977, 719646515832070, 504354324690103, 155761756930192 and 4848301311959166 (April 2022).
// The map has the church as a plain square: its terrace, porch and two gates stand 2 m before that, in the line of the block next door.
// Gables, cones and hipped roofs are made of low steps, since boxes and rounds have no slopes; leaning boards lie on them as tiles.
import { ground, says } from './draw.js';

const AT = [-1139, -422];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const range = (n) => [...Array(n).keys()];

/** Tags as nobody can read them. */
const scrawl = (g, x, y, w, h, col, seed, thick = 3) => {
  const r = dice(seed * 7919), n = Math.max(3, Math.round(w / h * 1.3)), b = w / n; (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = g.lineJoin = 'round'); g.beginPath(); r();
  for (let k = 0; k < n; k++) {
    const a = x + b * k, P = () => [a + b * (r() * 1.1 - 0.05), y + h * r()]; g.moveTo(...P());
    if (r() < 0.4) g.ellipse(a + b * 0.45, y + h * (0.35 + 0.3 * r()), b * 0.36, h * (0.25 + 0.2 * r()), 0.4 * r(), 5 * r(), 6 + r()); else g.lineTo(a + b * r(), y + h), g.lineTo(...P()), g.lineTo(a + b * 0.9, y + h * r());
    if (r() < 0.6) g.moveTo(...P()), g.quadraticCurveTo(...P(), ...P());
  }
  g.stroke();
};
/** Fat letters with an outline, without a word in them. */
const FAT = [[[0.05, 0.1], [0.9, 0], [1, 0.4], [0.7, 0.5], [1.05, 0.9], [0.6, 1], [0.1, 0.85]], [[0.2, 0], [0.55, 0.1], [0.5, 0.6], [1, 0.65], [0.95, 1], [0, 0.95]], [[0, 0.15], [0.95, 0], [0.9, 0.3], [0.55, 0.65], [1.05, 0.7], [1, 1], [0, 0.95], [0.1, 0.65], [0.45, 0.35], [0.05, 0.4]], [[0.3, 0], [0.75, 0.05], [1.1, 1], [0.75, 0.95], [0.5, 0.7], [0.3, 1], [-0.05, 0.9]], [[0, 0], [0.35, 0.05], [0.65, 0.45], [0.7, 0], [1, 0.05], [1, 1], [0.7, 0.95], [0.35, 0.6], [0.3, 1], [0, 0.95]]];
const fat = (g, x, y, w, h, fill, line, seed) => {
  const n = Math.max(2, Math.round(w / h / 0.75)), b = w / n; g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    const at = ([u, v]) => [x + b * (k + u), y + h * (v * 0.9 + 0.1 * ((k + seed) % 2))]; g.beginPath(), FAT[(k * 2 + seed) % 5].forEach((q, i) => (i ? g.lineTo(...at(q)) : g.moveTo(...at(q)))), g.closePath();
    (g.fillStyle = fill), g.fill(), (g.strokeStyle = line), (g.lineWidth = h * 0.07), g.stroke();
  }
};
const dirt = (g, w, h, seed, n = 40) => { const r = dice(seed); for (let k = 0; k < n; k++) (g.fillStyle = `rgba(${r() > 0.5 ? '70,60,48' : '225,215,195'},${0.05 + 0.1 * r()})`), g.beginPath(), g.ellipse(w * r(), h * r(), w * 0.07 * r() + 4, h * 0.2 * r() + 3, 0, 0, 7), g.fill(); };
const round = (g, x, a, top, low) => { g.beginPath(), g.moveTo(x, low), g.lineTo(x, top + a / 2), g.arc(x + a / 2, top + a / 2, a / 2, Math.PI, 0), g.lineTo(x + a, low), g.closePath(); };

const CREAM = 0xf0e5c5, WHITE = 0xf0ece1, STONE = 0xddd0b8, SIDE = 0xd8ccb0, TILE = 0xb0583c;

function tiles(g, w, h) { ground(g, w, h, '#b0583c'); const r = dice(5); for (let x = 0; x < w; x += 8) for (let y = 0; y < h; y += 16) (g.fillStyle = ['#b9634a', '#a64f36', '#c27254', '#9c4a34'][Math.floor(r() * 4)]), g.fillRect(x, y, 6, 15), (g.fillStyle = 'rgba(50,20,12,.45)'), g.fillRect(x + 6, y, 2, 16); }
function porch(g, w, h) {
  ground(g, w, h, '#f0e5c5'); const m = w / 3; round(g, 0.12 * m, 2.76 * m, 0.1 * m, h), (g.fillStyle = '#efe5cb'), g.fill();
  round(g, 0.3 * m, 2.4 * m, 0.28 * m, h); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#b99a5a'), f.addColorStop(0.5, '#cdb67c'), f.addColorStop(1, '#a8946a'), (g.fillStyle = f), g.fill();
  round(g, 0.65 * m, 1.7 * m, 0.85 * m, h), (g.fillStyle = '#d9c794'), g.fill();
  (g.fillStyle = '#e8dfca'), g.fillRect(0.85 * m, 1.95 * m, 1.3 * m, h), (g.fillStyle = '#2b2422'), g.fillRect(1 * m, 2.1 * m, 1 * m, h);
  (g.strokeStyle = '#6c5a4c'), (g.lineWidth = 2), g.beginPath(); for (let k = 1; k < 5; k++) g.moveTo((1 + k / 5) * m, 2.1 * m), g.lineTo((1 + k / 5) * m, h), g.moveTo(m, (2.1 + k * 0.45) * m), g.lineTo(2 * m, (2.1 + k * 0.45) * m); g.stroke();
}
function gate(g, w, h) {
  ground(g, w, h, '#ece2c8'); round(g, w * 0.06, w * 0.88, h * 0.04, h), (g.fillStyle = '#d3c299'), g.fill(); round(g, w * 0.13, w * 0.74, h * 0.07, h), (g.fillStyle = '#57483a'), g.fill();
  (g.fillStyle = '#80694a'), g.fillRect(w * 0.13, h * 0.8, w * 0.74, h * 0.2);
  g.save(), round(g, w * 0.13, w * 0.74, h * 0.25, h), g.clip(), (g.strokeStyle = '#6d3329'), (g.lineWidth = 4), g.beginPath();
  for (let k = 0; k <= 6; k++) g.moveTo(w * (0.13 + 0.74 * k / 6), h * 0.2), g.lineTo(w * (0.13 + 0.74 * k / 6), h); for (const y of [0.5, 0.55, 0.78, 0.98]) g.moveTo(0, h * y), g.lineTo(w, h * y);
  g.moveTo(w * 0.13, h * 0.55), g.lineTo(w * 0.5, h * 0.78), g.lineTo(w * 0.87, h * 0.55), g.stroke(), g.restore(), round(g, w * 0.13, w * 0.74, h * 0.25, h), (g.strokeStyle = '#6d3329'), g.stroke();
}
function terrace(g, w, h) { // 9.4 m by 2.4 m
  ground(g, w, h, '#f0ece1'), dirt(g, w, h, 11, 14); const m = w / 9.4;
  for (const u of [2.9, 4.25, 5.6]) {
    const x = u * m, y = h - 1.75 * m; (g.fillStyle = '#d8cdb8'), g.fillRect(x - 0.14 * m, y - 0.12 * m, 1.18 * m, 1.5 * m), (g.fillStyle = '#2a2019'), g.fillRect(x, y, 0.9 * m, 1.25 * m);
    (g.strokeStyle = '#7b5a48'), (g.lineWidth = 2); for (let a = 0; a < 4; a++) for (let b = 0; b < 5; b++) g.beginPath(), g.arc(x + (a + 0.5) * 0.225 * m, y + (b + 0.5) * 0.25 * m, 0.11 * m, 0, 7), g.stroke();
  }
  scrawl(g, 0.6 * m, 0.5 * m, 2 * m, 0.3 * m, '#2b2b2c', 3), scrawl(g, 0.5 * m, 1 * m, 1.5 * m, 0.4 * m, '#d873ab', 8), scrawl(g, 0.6 * m, 1.45 * m, 1.3 * m, 0.4 * m, '#d873ab', 9);
  scrawl(g, 6.9 * m, 0.35 * m, 1.3 * m, 0.25 * m, '#2b2b2c', 21), scrawl(g, 7.2 * m, 0.9 * m, 1 * m, 0.4 * m, '#333', 33), scrawl(g, 8.4 * m, 0.8 * m, 0.8 * m, 0.45 * m, '#2b2b2c', 41), scrawl(g, 8 * m, 0.4 * m, 1.2 * m, 0.3 * m, '#7fd6cf', 52);
}
const slit = (back) => (g, w, h) => { ground(g, w, h, back); round(g, 2, w - 4, 2, h - 2), (g.fillStyle = '#efe6d0'), g.fill(); round(g, w * 0.24, w * 0.52, h * 0.13, h * 0.9), (g.fillStyle = '#4b2f28'), g.fill(); (g.fillStyle = '#86604f'), g.fillRect(w * 0.48, h * 0.16, 3, h * 0.74), g.fillRect(w * 0.24, h * 0.5, w * 0.52, 3); };
function yard(g, w, h) { // the wall behind the car park
  ground(g, w, h, '#b9a98a'), dirt(g, w, h, 23, 70); (g.fillStyle = '#8f8069'), g.fillRect(0, 0, w, 7);
  fat(g, w * 0.02, h * 0.3, w * 0.47, h * 0.55, '#c9c8c2', '#26272a', 7), fat(g, w * 0.5, h * 0.24, w * 0.48, h * 0.62, '#8d9296', '#1f2023', 19); (g.strokeStyle = '#b98a35'), (g.lineWidth = 7), g.beginPath(), g.moveTo(0, h * 0.35), g.bezierCurveTo(w * 0.2, h * 0.05, w * 0.6, h * 0.4, w, h * 0.12), g.stroke();
}
function booth(g, w, h) {
  ground(g, w, h, '#b7d6a6'); says(g, 'PARKING', w * 0.5, h * 0.17, w * 0.86, 'plain', h * 0.15, '#b3262b', 800);
  (g.fillStyle = '#4c5a50'), g.fillRect(w * 0.27, h * 0.33, w * 0.46, h * 0.34), (g.fillStyle = '#eef0ea'); for (let k = 0; k < 7; k++) g.fillRect(w * (0.27 + 0.066 * k), h * 0.31, w * 0.03, h * 0.38);
  scrawl(g, w * 0.12, h * 0.76, w * 0.7, h * 0.13, '#58b9a4', 14, 2);
}
function hatch(g, w, h) { ground(g, w, h, '#a5c795'); (g.fillStyle = '#8fb083'), g.fillRect(w * 0.08, h * 0.05, w * 0.84, h * 0.95), (g.fillStyle = '#d7dbd2'), g.fillRect(w * 0.14, h * 0.16, w * 0.2, h * 0.2), g.fillRect(w * 0.4, h * 0.14, w * 0.14, h * 0.24), (g.fillStyle = '#39413a'), g.fillRect(w * 0.18, h * 0.64, w * 0.44, 4), g.fillRect(w * 0.22, h * 0.64, 4, h * 0.3), g.fillRect(w * 0.55, h * 0.64, 4, h * 0.3); }
function plywood(g, w, h) { ground(g, w, h, '#c3ad84'), dirt(g, w, h, 31, 60); (g.fillStyle = '#d9c9a2'), g.fillRect(0, 0, w * 0.1, h); scrawl(g, w * 0.14, h * 0.2, w * 0.7, h * 0.12, '#3a3028', 5), scrawl(g, w * 0.18, h * 0.38, w * 0.5, h * 0.08, '#3a3028', 6), scrawl(g, w * 0.2, h * 0.6, w * 0.4, h * 0.16, '#d9825f', 7); (g.fillStyle = '#29507e'), g.fillRect(w * 0.86, h * 0.24, w * 0.11, h * 0.07), says(g, '8', w * 0.915, h * 0.277, w * 0.1, 'plain', h * 0.055, '#fff'); }
function general(g, w, h) { ground(g, w, h, '#e0a92c'); says(g, 'ΓΕΝΙΚΗ', w / 2, h * 0.18, w * 0.86, 'plain', h * 0.21, '#25324f', 800), says(g, 'ΕΙΣΟΔΟΣ', w / 2, h * 0.42, w * 0.9, 'plain', h * 0.21, '#25324f', 800), says(g, 'ΕΥΡΩ', w * 0.62, h * 0.66, w * 0.5, 'plain', h * 0.19, '#b3262b', 800), says(g, 'ΤΗΝ ΗΜΕΡΑ', w / 2, h * 0.88, w * 0.9, 'plain', h * 0.14, '#25324f'); }
function entry(g, w, h) { ground(g, w, h, '#d9674a'); (g.strokeStyle = '#eba088'), (g.lineWidth = 1), g.beginPath(); for (let k = 0; k < w; k += 6) g.moveTo(k, 0), g.lineTo(k, h), g.moveTo(0, k), g.lineTo(w, k); g.stroke(); (g.fillStyle = '#eee3d8'), g.fillRect(4, h * 0.1, w - 8, h * 0.62); says(g, 'ΕΙΣΟΔΟΣ', w / 2, h * 0.24, w * 0.84, 'plain', h * 0.17, '#b3262b', 800), says(g, 'PARKING', w / 2, h * 0.44, w * 0.84, 'plain', h * 0.17, '#b3262b', 800), (g.fillStyle = '#b3262b'), g.fillRect(w * 0.2, h * 0.58, w * 0.45, 4), g.beginPath(), g.moveTo(w * 0.62, h * 0.53), g.lineTo(w * 0.8, h * 0.595), g.lineTo(w * 0.62, h * 0.66), g.fill(); }

/** Low steps up to a gable: half(y) is half its width at that height. */
const gable = (front, mid, y0, y1, half, o0, o1, col, step = 0.1) => range(Math.round((y1 - y0) / step)).map((k) => { const y = y0 + step * k, a = half(y + step / 2); return [front, mid - a, mid + a, y, y + step, o0, o1, col]; });
const nave = (y) => (y < 10.2 ? 3.4 + (10.2 - y) / 0.75 : Math.min(3.4, (13.5 - y) / 0.8));
const cone = (front, u, o, r, y0, y1, n, col) => range(n).map((k) => [front, u, o, r * (1 - k / n), y0 + ((y1 - y0) * k) / n, y0 + ((y1 - y0) * (k + 1)) / n, col]);
const turret = (u) => [['F', u, 1.4, 0.72, 5, 5.5, STONE], ['F', u, 1.4, 0.55, 5.5, 6.7, CREAM], ...range(6).map((k) => ['F', u, 1.4, 0.57, 5.65, 6.5, 0x4b3a2c, k * 60 - 17, k * 60 + 17]), ['F', u, 1.4, 0.8, 6.7, 6.85, STONE], ...cone('F', u, 1.4, 0.76, 6.85, 8.1, 7, 0xa5664c)];
const MID = 5.67;
const church = {
  name: 'kriezi-tompazi church', at: AT, seed: 2040, levels: 2, gf: 4.2, fh: 4.4, back: 0, first: 9, paint: CREAM, slab: [0.2, STONE],
  ring: [[-1.7, -11.3, 2], [7.4, -18.5, 2], [14.5, -9.7, 1], [5.3, -2.4, 1]],
  frames: { N: { wall: 0 }, B: { wall: 1 }, S: { wall: 2 }, F: { wall: 3 } },
  storeys: { 0: [[11.65, 'blind']], 1: [[11.34, 'blind']], 2: [[11.65, 'blind', { tint: SIDE }]], 3: [[11.34, 'blind']] },
  worn: { S: 0.4 },
  plain: [['F', 0, null, -0.8, 4.2, 0, CREAM], ['S', 0, null, -0.8, 4.2, 0, SIDE], ['N', 0, null, -0.8, 4.2, 0, CREAM], ['B', 0, null, -0.8, 4.2, 0, SIDE]],
  boxes: [
    ...gable('F', MID, 8.6, 13.4, nave, -0.4, 0, CREAM), ...gable('S', 5.83, 8.6, 13.4, nave, -0.4, 0, SIDE),
    ['F', 0.9, 10.3, -0.8, 2.4, 0, 2.2, WHITE], ['F', 2, 9.2, 2.4, 2.95, 0, 2.2, WHITE], ['F', 3.2, 8.1, 2.95, 3.5, 0, 2.2, WHITE],
    ['F', 0.9, 2, 2.4, 2.52, 0, 2.28, STONE], ['F', 9.2, 10.3, 2.4, 2.52, 0, 2.28, STONE], ['F', 1.9, 3.2, 2.95, 3.07, 0, 2.28, STONE], ['F', 8.1, 9.3, 2.95, 3.07, 0, 2.28, STONE], ['F', 3.1, 8.2, 3.5, 3.62, 0, 2.28, STONE],
    ['F', 3.4, 7.94, 3.62, 6.7, 0, 1.5, CREAM], ...gable('F', MID, 6.7, 9.1, (y) => (9.15 - y) * 1.0, 0, 1.5, CREAM), ['F', 3.3, 4.12, 5.85, 6.05, 1.5, 1.98, STONE], ['F', 7.22, 8.04, 5.85, 6.05, 1.5, 1.98, STONE],
    ...[[-2.3, 0.9, -0.4], [10.3, 13.1, 11.7]].flatMap(([a, z, m]) => [['F', a, z, -0.8, 4.2, 0.7, 2.2, CREAM], ['F', a - 0.06, z + 0.06, 4.1, 4.25, 0.64, 2.3, STONE], ...gable('F', m, 4.25, 5.25, (y) => (5.4 - y) * 1.2, 0.7, 2.2, CREAM)]),
    ['S', 1.1, 11.65, -0.8, 3.7, 0.1, 0.7, 0xb9a98a], ['S', 2.2, 3.1, 4.4, 5.1, 0.02, 0.4, 0xd9d9d4], ['S', 5.4, 6.3, 4.4, 5.1, 0.02, 0.4, 0xd9d9d4],
    ['S', -1.1, 0.6, -0.8, 4.75, 1.55, 1.87, 0xc9bb9b], ['S', -1.45, 1.1, -0.8, 3.5, 1.78, 1.95, 0xc3ad84], ['S', -1.5, 2.5, -0.3, 2.55, 1.97, 3.3, 0xb7d6a6],
  ],
  rounds: [
    ...[[0.45, 2.7, 2.9], [0.75, 2.9, 3.1], [1.05, 3.1, 3.3], [1.35, 3.3, 3.55]].map(([r, a, z]) => ['F', MID, 1.75, r, a, z, STONE, -90, 90]), ['F', MID, 1.75, 1.24, 3.55, 4, 0x5d5148, -90, 90], ['F', MID, 1.75, 1.38, 4, 4.18, STONE, -90, 90],
    ['F', 3.75, 1.75, 0.2, 3.62, 5.85, 0xe9e2d2], ['F', 7.6, 1.75, 0.2, 3.62, 5.85, 0xe9e2d2], ...turret(-0.4), ...turret(11.7),
    ['S', 2.95, 2.5, 0.2, -0.3, 4.9, 0x7d7264],
  ],
  boards: [
    ['S', -0.35, 11.65, 10.72, 13.55, -2.07, 'tiles', 0, 3.6], ['S', -0.35, 11.65, 8.35, 10.35, 0.28, 'tiles', 0, 2.65], ['N', 0, 12, 10.72, 13.55, -2.07, 'tiles', 0, 3.6], ['N', 0, 12, 8.35, 10.35, 0.28, 'tiles', 0, 2.65],
    ['F', 0, 11.69, 10.72, 13.55, -2.23, 'tiles', 0, 3.6], ['F', 0, 11.69, 8.35, 10.35, 0.12, 'tiles', 0, 2.65], ['B', -0.35, 11.34, 10.72, 13.55, -2.23, 'tiles', 0, 3.6], ['B', -0.35, 11.34, 8.35, 10.35, 0.12, 'tiles', 0, 2.65],
    ['S', -1.8, 0, 6.65, 9.25, -3.1, 'tiles', 0, 2.57], ['N', 11.65, 13.45, 6.65, 9.25, -3.1, 'tiles', 0, 2.57],
    ['F', 4.17, 7.17, 3.62, 7.6, 1.53, 'porch'], ['F', 0.9, 10.3, 0, 2.4, 2.23, 'terrace'], ['F', -1.15, 0.35, 0, 4, 2.23, 'gate'], ['F', 10.95, 12.45, 0, 4, 2.23, 'gate'],
    ...[[1.9, 5], [9.44, 5], [4.75, 9.3], [6.6, 9.3], [MID, 9.8]].map(([u, y]) => ['F', u - 0.42, u + 0.42, y, y + 1.7, 0.03, 'slit']), ['F', MID - 0.3, MID + 0.3, 11.7, 12.4, 0.03, 'dark'],
    ...[[4.3, 5.9], [5.83, 6.7], [7.36, 5.9]].map(([u, y]) => ['S', u - 0.66, u + 0.66, y, y + 2.5, 0.03, 'slitS']),
    ['S', 4.2, 11.6, 0.1, 3.6, 0.73, 'yard'], ['S', -1.45, 0.35, 0, 2.5, 3.33, 'booth'], ['S', 0.4, 2.45, 0, 2.5, 3.33, 'hatch'], ['S', -1.8, 2.8, 2.5, 3.15, 3.75, 'tin', 0, 1.75], ['S', -1.45, 1.05, 0, 3.5, 1.97, 'plywood'], ['S', -0.9, 0.4, 3.55, 4.65, 1.9, 'general'], ['S', -2.4, -1, 0.3, 1.7, 14.5, 'entry'],
  ],
  pictures: { tiles: [128, 128, tiles], porch: [270, 358, porch], terrace: [700, 179, terrace], gate: [150, 400, gate], slit: [50, 100, slit('#f0e5c5')], slitS: [50, 100, slit('#d8ccb0')], dark: [16, 16, (g, w, h) => ground(g, w, h, '#43332c')], yard: [560, 265, yard], booth: [170, 236, booth], hatch: [150, 183, hatch], tin: [128, 24, (g, w, h) => { ground(g, w, h, '#a9444a'); (g.fillStyle = '#873239'); for (let x = 0; x < w; x += 6) g.fillRect(x, 0, 2, h); }], plywood: [225, 315, plywood], general: [130, 110, general], entry: [110, 110, entry] },
  rails: [['F', 16.4, 26, 0, 0.95, 1.9, 'bars', 0x9b9b97]],
  street: [['clear', 'S', 0, 7, 9, 'tree'], ['bush', 'S', 3.9, 1.9, 1.1]],
};

const RED = 0x9a4843, TRIM = 0xdcb987;
function shutters(g, w, h) { // window with its frame, the wooden shutters closed
  ground(g, w, h, '#dcb987'); (g.fillStyle = '#c39c69'), g.fillRect(w * 0.1, h * 0.09, w * 0.8, h * 0.91), (g.fillStyle = '#e8cb9d'), g.fillRect(0, 0, w, h * 0.05), (g.fillStyle = '#3b1d14'), g.fillRect(w * 0.17, h * 0.13, w * 0.66, h * 0.85);
  for (const a of [0.19, 0.51]) { (g.fillStyle = '#8a4a30'), g.fillRect(w * a, h * 0.14, w * 0.3, h * 0.83), (g.fillStyle = '#57291a'); for (let y = h * 0.18; y < h * 0.93; y += 6) g.fillRect(w * (a + 0.05), y, w * 0.2, 3); (g.fillStyle = '#8a4a30'), g.fillRect(w * a, h * 0.53, w * 0.3, h * 0.04); }
}
const foot = (seed, long) => (g, w, h) => {
  ground(g, w, h, '#a39a88'), dirt(g, w, h, seed, 60); const m = w / long; (g.fillStyle = '#5b564e'); for (const u of [0.42, 0.73]) { g.fillRect(w * u, h * 0.42, m * 1.3, h * 0.45); (g.fillStyle = '#8d877c'); for (let y = h * 0.44; y < h * 0.86; y += 6) g.fillRect(w * u, y, m * 1.3, 2); (g.fillStyle = '#5b564e'); }
  fat(g, w * 0.03, h * 0.2, w * 0.36, h * 0.62, '#b9c49a', '#25232a', seed), scrawl(g, w * 0.44, h * 0.08, w * 0.24, h * 0.26, '#26242a', seed + 1), scrawl(g, w * 0.7, h * 0.1, w * 0.2, h * 0.24, '#2c2a30', seed + 2), scrawl(g, w * 0.58, h * 0.55, w * 0.13, h * 0.3, '#3a3638', seed + 3), scrawl(g, w * 0.89, h * 0.36, w * 0.09, h * 0.4, '#a8446c', seed + 4);
};
/** Corrugated sheet round the empty plot. */
const sheet = (light, dark, inks, seed) => (g, w, h) => { const b = 11; for (let x = 0; x < w; x += b) (g.fillStyle = light), g.fillRect(x, 0, b, h), (g.fillStyle = dark), g.fillRect(x, 0, b * 0.36, h); dirt(g, w, h, seed, 14); inks.forEach((c, k) => scrawl(g, w * (0.05 + (0.92 * k) / inks.length), h * (0.22 + 0.1 * (k % 2)), (w * 0.8) / inks.length, h * 0.38, c, seed + k, 4)); };
function notices(g, w, h) { ground(g, w, h, '#77807c'); const r = dice(12); (g.fillStyle = '#a9b58c'), g.fillRect(6, 6, w - 12, h - 12); for (let k = 0; k < 16; k++) (g.fillStyle = ['#d9d6c4', '#c7cf6a', '#8fa9a4', '#e6e3da'][k % 4]), g.fillRect(8 + (w - 46) * r(), 8 + (h - 56) * r(), 30, 40); (g.fillStyle = '#5c6562'), g.fillRect(w / 2 - 3, 0, 6, h); }
function shed(g, w, h) { ground(g, w, h, '#978d7e'), dirt(g, w, h, 44, 40); (g.fillStyle = '#4d2a2a'), g.fillRect(w * 0.5, h * 0.18, w * 0.3, h * 0.82), fat(g, w * 0.52, h * 0.5, w * 0.26, h * 0.3, '#5f6fa0', '#e4e4ea', 4), (g.fillStyle = '#d6cdb6'), g.fillRect(0, 0, w * 0.4, h), (g.fillStyle = '#8b8579'), g.fillRect(w * 0.08, h * 0.25, w * 0.24, h * 0.75), scrawl(g, w * 0.83, h * 0.25, w * 0.15, h * 0.2, '#2a2628', 5); }

const quoins = (front, a, b, left) => range(10).map((k) => { const l = k % 2 ? 0.5 : 0.8, y = 2.1 + 0.81 * k; return [front, left ? a : b - l, left ? a + l : b, y + 0.03, y + 0.78, 0, 0.09, TRIM]; });
const opening = (front, u) => [[front, u - 0.78, u + 0.78, 2.3, 4.75, 0.05, 'shutters'], [front, u - 0.78, u + 0.78, 6.25, 9.15, 0.05, 'shutters']];
const red = {
  name: 'kriezi-tompazi red', at: AT, seed: 5012, levels: 2, gf: 5.7, fh: 5, back: 0, first: 9, paint: RED, slab: [0.2, TRIM],
  // The map joins the house to the yard beside it; the yard has only a wall.
  ring: [[-12.8, 9.5, 2], [-19.1, 3.55, 2], [-11.7, -4.4, 1], [-5.3, 1.6, 1]],
  frames: { W: { wall: 0 }, N: { wall: 1 }, R: { wall: 2 }, E: { wall: 3 }, K: { wall: 2, from: [-19.2, -3.08], to: [-6.2, -1.06] }, T: { wall: 2, from: [-6.2, -1.06], to: [-4.76, -14.6] } },
  storeys: { 0: [[8.7, 'blind']], 1: [[10.86, 'blind']], 2: [[8.77, 'blind']], 3: [[10.89, 'blind']] },
  worn: { E: 0.3, R: 0.3, W: 0.5 },
  plain: [['R', 0, null, -0.8, 5.7, 0, RED], ['E', 0, null, -0.8, 5.7, 0, RED], ['W', 0, null, -0.8, 5.7, 0, RED], ['N', 0, null, -0.8, 5.7, 0, 0x9a5a50]],
  boxes: [
    ['R', -0.1, 8.77, -0.8, 1.95, 0, 0.1, 0xa39a88], ['E', 0, 10.99, -0.8, 1.95, 0, 0.1, 0xa39a88], ['R', -0.16, 8.77, 1.95, 2.1, 0, 0.16, 0xd9cdb8], ['E', 0, 11.05, 1.95, 2.1, 0, 0.16, 0xd9cdb8],
    ['R', -0.12, 8.77, 5.5, 5.7, 0, 0.12, TRIM], ['E', 0, 11.01, 5.5, 5.7, 0, 0.12, TRIM],
    ...quoins('R', 0, 8.77, true), ...quoins('R', 0, 8.77, false), ...quoins('E', 0, 10.89, true), ...quoins('E', 0, 10.89, false),
    ['R', -0.2, 8.97, 10.2, 10.45, -10.95, 0.2, TRIM], ['R', -0.4, 9.17, 10.45, 10.72, -11.2, 0.4, 0xe3c496],
    ...range(9).map((k) => ['R', -0.5 + 0.47 * k, 9.27 - 0.47 * k, 10.72 + 0.2 * k, 10.92 + 0.2 * k, -11.35 + 0.47 * k, 0.5 - 0.47 * k, k % 2 ? 0xa9533a : TILE]),
    ['R', 3.05, 5.65, 5.72, 5.9, 0, 0.95, STONE], ['R', 3.3, 3.55, 5.2, 5.72, 0, 0.7, STONE], ['R', 5.15, 5.4, 5.2, 5.72, 0, 0.7, STONE],
    ['E', -4.8, 0, -0.8, 3, -2.3, -2.05, 0x978d7e],
    ['K', 0, 13.15, -0.5, 2.3, -0.08, 0, 0xb39b72], ['T', 0, 13.6, -0.5, 2.5, -0.08, 0, 0x9fa3a3], ['T', 0.4, 2.6, 0.5, 2.6, 0.02, 0.16, 0x6a726f], ['K', 10.6, 12.8, 0.5, 2.6, 0.02, 0.16, 0x6a726f],
  ],
  rails: [['R', 3.08, 5.62, 5.9, 1, 0.9, 'ornate', 0x2c2927]],
  boards: [
    ...[1.9, 4.35, 6.8].flatMap((u) => opening('R', u)), ...[2.7, 8.2].flatMap((u) => opening('E', u)), ['E', 4.85, 6.05, 6.6, 8.9, 0.05, 'niche'], ['W', 3.6, 5.1, 6.25, 9.15, 0.05, 'shutters'],
    ['R', 0, 8.7, 0, 1.93, 0.13, 'footR'], ['E', 0.1, 10.89, 0, 1.93, 0.13, 'footE'], ['E', -4.75, -0.05, 0, 2.95, -2.02, 'shed'],
    ...range(3).map((k) => ['K', 4.38 * k, 4.38 * (k + 1), 0, 2.3, 0.02, 'tan']), ...range(3).map((k) => ['T', 4.53 * k, 4.53 * (k + 1), 0, 2.5, 0.02, 'zinc']), ['T', 0.42, 2.58, 0.55, 2.55, 0.19, 'notices'], ['K', 10.62, 12.78, 0.55, 2.55, 0.19, 'notices'],
  ],
  pictures: { shutters: [110, 180, shutters], niche: [90, 170, (g, w, h) => { ground(g, w, h, '#dcb987'); (g.fillStyle = '#b8605a'), g.fillRect(w * 0.12, h * 0.08, w * 0.76, h * 0.86); }], footR: [680, 151, foot(71, 8.7)], footE: [690, 123, foot(97, 10.8)], shed: [300, 188, shed], tan: [330, 153, sheet('#c0a77c', '#9b8460', ['#2d2a28', '#b8433c', '#2d2a28', '#b8433c'], 61)], zinc: [300, 165, sheet('#a9b3b5', '#737d80', ['#b03a34', '#b03a34'], 83)], notices: [150, 140, notices] },
  street: [['clear', 'E', 10.9, 11.1, 4, 'tree'], ['clear', 'K', 5, 1, 12, 'tree'], ['clear', 'T', 6, 2, 6, 'tree']],
};

const ROSE = 0xb99c89, CONCRETE = 0x8b8378;
const roll = (inks, seed) => (g, w, h) => { ground(g, w, h, '#74726e'); fat(g, w * 0.04, h * 0.25, w * 0.55, h * 0.6, inks[0], '#222226', seed), fat(g, w * 0.56, h * 0.18, w * 0.4, h * 0.66, inks[1], inks[2], seed + 5); (g.fillStyle = 'rgba(25,25,28,.4)'); for (let y = 2; y < h; y += 8) g.fillRect(0, y, w, 2.5); };
function lattice(g, w, h) { ground(g, w, h, '#23221f'); (g.fillStyle = '#8d877b'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 2, h); for (let y = 0; y < h; y += 12) g.fillRect(0, y, w, 2); }
const bays = range(5).map((k) => 0.6 + 4.95 * k);
// The dome stands on the church but is listed with this block: a portrait may rise only 5 m above its own house, and the church has low walls.
const G0 = [5.67, -5.83];
const dome = [
  ['D', ...G0, 2.9, 11, 18.2, 0xe4d7b4], ...range(12).flatMap((k) => [['D', ...G0, 2.93, 15.3, 17.7, 0xf3ead4, k * 30 - 12, k * 30 + 12], ['D', ...G0, 2.96, 15.5, 17.5, 0x4a382f, k * 30 - 8, k * 30 + 8]]),
  ['D', ...G0, 3.2, 18.2, 18.5, 0xe2d6bb], ...cone('D', ...G0, 3.1, 18.5, 23.1, 14, 0x98928a),
];
const block = {
  name: 'kriezi-tompazi block', at: AT, seed: 2039, levels: 7, gf: 4.6, fh: 3.1, back: 0, first: 1, paint: ROSE, slab: [0.2, 0xa79a8b], flats: { rail: 'bars', iron: 0x8d8a83, cloth: false },
  ring: [[-14.7, -35.1, 1], [-17.2, -39, 2], [-0.5, -47.4, 2], [2.1, -43.5, 2], [7.1, -39.3, 2], [13.3, -35.8, 0], [9.7, -26.4, 2], [0.1, -30.8, 2], [-1.2, -29.1, 2], [4.6, -21, 2], [-4.6, -12.1, 1], [-18.2, -33.3, 1]],
  frames: { C: { wall: 0 }, G: { wall: 9 }, H: { wall: 10 }, D: { wall: 10, from: [27.427, -2.009], to: [38.697, -3.095] }, J: { wall: 11 } },
  storeys: { 9: [[12.8, 'blind']] },
  worn: { G: 0.35, H: 0.3 }, rounds: dome,
  plain: [['H', 0, null, -0.8, 4.6, 0, CONCRETE], ['J', 0, null, -0.8, 4.6, 0, CONCRETE], ['C', 0, null, -0.8, 4.6, 0, CONCRETE], ['G', 0, null, -0.8, 4.6, 0, ROSE]],
  boxes: [['D', 5.62, 5.72, 23, 24.4, -5.88, -5.78, 0x6d6a64], ['D', 5.32, 6.02, 23.8, 23.9, -5.87, -5.79, 0x6d6a64], ...bays.map((u) => ['H', u, u + 4.2, 2.95, 3.35, 0, 0.35, 0x9b9a96]), ['J', 0.3, 3.6, 2.95, 3.35, 0, 0.3, 0x9b9a96], ['C', 0.4, 4.2, 2.95, 3.35, 0, 0.3, 0x9b9a96]],
  boards: [...bays.flatMap((u, k) => [['H', u, u + 4.2, 0, 2.95, 0.05, k % 2 ? 'rollB' : 'rollA'], ['H', u, u + 4.2, 3.4, 4.35, 0.05, 'lattice']]), ['J', 0.3, 3.6, 0, 2.95, 0.05, 'rollB'], ['C', 0.4, 4.2, 0, 2.95, 0.05, 'rollA'], ...range(5).map((k) => ['G', 7.4, 8.3, 8.8 + 3.1 * k, 9.9 + 3.1 * k, 0.05, 'hole'])],
  pictures: { rollA: [340, 239, roll(['#c9c6c0', '#4f9a62', '#d98a4a'], 13)], rollB: [340, 239, roll(['#7a6aa0', '#8fb84a', '#a8326a'], 29)], lattice: [200, 46, lattice], hole: [16, 20, (g, w, h) => { ground(g, w, h, '#cdbfae'); (g.fillStyle = '#2f2d2b'), g.fillRect(2, 2, w - 4, h - 4); }] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_25': { 2040: church, 5012: red, 2039: block } };
