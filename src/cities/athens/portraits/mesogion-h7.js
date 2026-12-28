// Office block of cosmetics brands on Μεσογείων with its side street. Measured on Mapillary 1173678929926703 and 856523669020097 (October 2022), and on 174814111134287, 500171887963996, 316848536774868 and 329549995219407 (January 2021) for what cars and light hid later.
// The straightened photos show the side front a third too large, since the cameras stand nearer than the map has them: its metres here come from two sight lines that agree on the corner.
import { BIG, OFFICE, ground, says } from './draw.js';

const AT = [5041, -3103];
const WALL = 0xcfc0b2, PIER = 0xd3c5b8, RED = 0x7a1a2c, CLAY = 0x9a5638, DARK = 0x2c2b2c, TOP = 0xb9aca0;

/** Mirror glass in dark red frames. sashes: [column, metres up, columns wide]; tower: the column where the block across the street is mirrored. */
const glass = (wide, high, cols, sashes, tower) => (g, w, h) => {
  const m = h / high, b = w / cols, Y = (y) => h - y * m;
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#4a7698'), f.addColorStop(0.45, '#2c4d68'), f.addColorStop(0.75, '#1c2e39'), f.addColorStop(1, '#171b1d'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  if (tower >= 0) {
    (g.fillStyle = '#39454b'), g.fillRect(b * tower, 0, b * 1.4, h * 0.62), (g.fillStyle = '#8d918d');
    for (let y = 0.02; y < 0.6; y += 0.045) g.fillRect(b * tower, h * y, b * 1.55, h * 0.017);
  }
  for (let k = 0; k < 90; k++) (g.fillStyle = ['#1d2b24', '#26372c', '#18231f'][k % 3]), g.beginPath(), g.arc(w * ((k * 0.618) % 1), Y(2.4 + ((k * 0.377) % 1) * (1.6 + 1.5 * Math.sin(((k * 0.618) % 1) * 5) ** 2)), w * (0.03 + 0.05 * ((k * 0.23) % 1)), 0, 7), g.fill();
  (g.fillStyle = 'rgba(130,130,120,.28)'), g.fillRect(0, Y(2.7), w, 1.3 * m), (g.fillStyle = '#1f2222'), g.fillRect(0, Y(1.2), w, 1.2 * m);
  (g.fillStyle = 'rgba(20,28,34,.6)'); for (let y = 1.75; y < high; y += 1.78) g.fillRect(0, Y(y), w, 1);
  (g.fillStyle = '#5e1a28'); for (let k = 0; k <= cols; k++) g.fillRect(k * b - 1.5, 0, 3, h);
  g.fillRect(0, 0, w, 4), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h);
  (g.strokeStyle = '#96182f'), (g.lineWidth = 4); for (const [c, y, n = 1] of sashes) for (let k = 0; k < n; k++) (g.fillStyle = k ? '#a9c6d8' : '#4a5f6c'), g.fillRect((c + k) * b, Y(y + 1.7), b, 1.7 * m), g.strokeRect((c + k) * b + 1, Y(y + 1.7), b - 2, 1.7 * m);
};
const sign = (text, back, face, size, col) => (g, w, h) => { ground(g, w, h, back), says(g, text, w / 2 + 3, h * 0.55 + 3, w * 0.9, face, size, 'rgba(30,30,30,.55)'), says(g, text, w / 2, h * 0.55, w * 0.9, face, size, col); };
function mac(g, w, h) {
  ground(g, w, h, '#2b2c2f'); (g.lineJoin = 'miter'), (g.lineCap = 'butt');
  for (const [d, col] of [[3, '#101113'], [0, '#d9d5cb']]) {
    const go = (...p) => { g.beginPath(); p.forEach(([x, y], k) => g[k ? 'lineTo' : 'moveTo'](x * w + d, y * h + d)), g.stroke(); };
    (g.strokeStyle = g.fillStyle = col), (g.lineWidth = h * 0.13);
    go([0.045, 0.86], [0.075, 0.24], [0.2, 0.7], [0.325, 0.24], [0.355, 0.86]), go([0.39, 0.86], [0.525, 0.24], [0.66, 0.86]), go([0.96, 0.24], [0.76, 0.24], [0.715, 0.4], [0.715, 0.7], [0.76, 0.86], [0.96, 0.86]);
    for (const x of [0.4, 0.655]) g.beginPath(), g.arc(x * w + d, h * 0.42 + d, h * 0.08, 0, 7), g.fill();
  }
}
/** The advertisement: too steep in the photo to be read, so strokes stand for its words. */
function advert(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5b8fc4'), f.addColorStop(0.5, '#2d6bab'), f.addColorStop(1, '#17437f'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.strokeStyle = 'rgba(205,230,250,.75)'), (g.lineWidth = 7), g.beginPath(), g.ellipse(w * 0.3, h * 0.55, w * 0.11, h * 0.38, 0.2, 0, 7), g.stroke();
  for (const [x, y, a, b] of [[0.245, 0.4, 0.045, 0.46], [0.305, 0.3, 0.055, 0.56]]) (g.fillStyle = '#7c3417'), g.fillRect(w * x, h * (y + 0.14), w * a, h * (b - 0.14)), (g.fillStyle = '#d0733a'), g.fillRect(w * (x + 0.006), h * (y + 0.2), w * a * 0.3, h * (b - 0.26)), (g.fillStyle = '#c9a864'), g.fillRect(w * (x + a * 0.25), h * y, w * a * 0.5, h * 0.14), (g.fillStyle = '#e9dcc6'), g.fillRect(w * (x + a * 0.2), h * (y + 0.3), w * a * 0.6, 4);
  (g.fillStyle = '#eef4fa'); for (const [x, y, a, b] of [[0.55, 0.16, 0.3, 0.1], [0.52, 0.36, 0.36, 0.06], [0.52, 0.47, 0.31, 0.06], [0.52, 0.6, 0.38, 0.025], [0.52, 0.66, 0.34, 0.025], [0.62, 0.82, 0.2, 0.07]]) for (let k = 0; k < 9; k++) g.fillRect(w * (x + (a * k) / 9), h * y, w * a * (0.06 + 0.04 * ((k * 5) % 2)), h * b);
}
function stone(g, w, h) { ground(g, w, h, '#77746f'); (g.fillStyle = '#33312f'); for (const [y, a] of [[0.2, 0.7], [0.45, 0.4], [0.7, 0.5]]) for (let k = 0; k < 10; k++) g.fillRect(w * (0.12 + (a * k) / 10), h * y, w * a * 0.06, h * 0.12); }
function entrance(g, w, h) {
  ground(g, w, h, '#1b1c1e'), (g.fillStyle = '#35424a'), g.fillRect(w * 0.42, h * 0.12, w * 0.5, h * 0.88), (g.fillStyle = '#7a1a2c'); for (const x of [0.42, 0.66, 0.9]) g.fillRect(w * x, h * 0.12, 4, h * 0.88);
  (g.strokeStyle = '#a39c92'), (g.lineWidth = 2); for (let r = 0; r < 9; r++) for (let c = 0; c < 4; c++) g.strokeRect(w * (0.03 + 0.085 * c), h * (0.04 + 0.1 * r), w * (0.05 + 0.035 * ((r + c) % 2)), h * (0.06 + 0.04 * ((r * c) % 2)));
}

const ring = [[-4.9, -39.4, 2], [-8.4, -36.1, 2], [2.5, -23.2, 2], [13.1, -12.7, 2], [19.9, -18.6, 2], [30.3, -9.4, 1], [12.9, 8.73, 1], [12.14, 7.93, 1], [13.38, 6.77, 1], [11.39, 4.66, 1], [8.19, 7.68, 1], [5.31, 4.63, 1], [4.87, 5.04, 1], [-30.5, -32.4, 2], [-13.3, -48.3, 2]];
const long = ring.map(([x, z], k) => { const [a, b] = ring[(k + 1) % ring.length]; return Math.hypot(a - x, b - z); });
const names = ['r0', 'r1', 'r2', 'r3', 'r4', 'M', 'P', 'p', 'B', 'C', 'E', 'e', 'F', 'L', 'l'];

const tall = [[26.1, 29.8, 'g1'], [30.6, 34.2, 'g2'], [35, 38.5, 'g1'], [39.3, 42.8, 'g2'], [43.6, 47.1, 'g3']];
const wing = [[1.4, 5, 'g4'], [5.6, 9.1, 'g4'], [9.7, 13.3, 'g4'], [13.6, 16.9, 'g4']];
/** Piers stand before the glass, which is why they are boxes between the strips. */
const piers = (from, to, strips, top) => { const out = []; let u = from; for (const [a, z] of [...strips, [to, to]]) { if (a > u) out.push(['F', u, a, -0.8, top, 0, 0.25, PIER]); u = z; } return out; };

const block = {
  name: 'mesogion-h7 block', at: AT, seed: 23748, levels: 3, gf: 4.1, fh: 3.6, back: 0, first: 9, paint: WALL, slab: [0.2, TOP], ring,
  frames: Object.fromEntries(names.map((n, k) => [n, { wall: k }])),
  storeys: Object.fromEntries(long.map((l, k) => [k, [[l, 'blind']]])),
  plain: names.map((n) => [n, 0, null, -0.8, 4.1, 0, WALL]),
  panes: [0, 1, 2].flatMap((k) => [['L', 1, 22.4, 1 + 3.7 * k, 3 + 3.7 * k, 0.04, BIG, OFFICE, 8, k], ['r1', 1, 15.8, 1 + 3.7 * k, 3 + 3.7 * k, 0.04, BIG, OFFICE, 6, k], ['r2', 1, 13.9, 1 + 3.7 * k, 3 + 3.7 * k, 0.04, BIG, OFFICE, 5, k]]),
  boxes: [
    ...piers(0, 21.5, [...wing, [17.4, 20.6]], 9.8), ['F', 0, 21.5, 9.8, 11.45, -0.3, 0.25, PIER], ['F', 17.4, 20.6, 7.5, 9.8, 0, 0.25, PIER],
    ...piers(21.5, 51.5, [[22, 25.5], ...tall, [47.7, 51.3]], 10.85), ['F', 21.5, 51.5, 10.85, 12.75, -17.5, 0.25, PIER], ['F', 22, 25.5, 8.3, 10.85, 0, 0.25, PIER], ['F', 47.7, 51.3, 7.7, 10.85, 0, 0.25, PIER],
    ['F', 47.5, 51.45, 3.4, 5, 0, 0.4, CLAY], ['F', 47.2, 51.45, 3.2, 3.4, 0, 1.6, DARK],
    ['F', 22.8, 30.5, 11, 12.5, 0.25, 0.4, 0x4a4643], ['F', 32.2, 42.1, 11, 12.5, 0.25, 0.4, 0x2b2c2f], ['F', 43.7, 50.3, 11, 12.5, 0.25, 0.4, 0xb9c9d3],
    ...[[0, 0.35], [4.45, 5.45], [8.45, 9.25], [12.35, 13.15], [16.45, 17.35], [20.65, 21.45], [24.75, 25.05]].map(([a, z]) => ['M', a, z, -0.8, 3.3, 0, 0.2, PIER]), ['M', 0.05, 24.8, 3.25, 11.5, 0, 0.3, TOP], ['M', 10.95, 12.3, 2.1, 2.45, 0, 0.5, 0xa01c30],
    ['C', -0.08, 0.1, -0.8, 11.3, 0, 0.12, RED],
    ['E', 0.4, 8, -0.8, 0.7, 4.6, 4.85, 0xb7afa3], ['F', 48.9, 51.3, -0.8, 1.4, 4.5, 4.9, 0x77746f],
  ],
  rails: [['E', 0.4, 8, 0.7, 1.4, 4.72, 'bars', 0x222223], ['M', -1.5, 24.8, 0, 2.5, 2.2, 'bars', 0x5b5550]],
  hedges: [['E', 0.5, 5.6, 4, 2]],
  boards: [
    ...tall.map(([a, z, n]) => ['F', a, z, -0.1, 10.85, 0.05, n]), ...wing.map(([a, z, n]) => ['F', a, z, -0.1, 9.8, 0.05, n]), ['F', 17.4, 20.6, -0.1, 7.5, 0.05, 'g5'], ['F', 22, 25.5, -0.1, 8.3, 0.05, 'g5'],
    ['F', 47.7, 51.3, 5, 7.7, 0.05, 'low'], ['F', 47.7, 51.3, -0.1, 3.2, 0.05, 'entrance'], ['F', 18.6, 19.8, 8, 9.4, 0.28, 'small'], ['F', 23, 24.6, 9.1, 10.7, 0.28, 'small'], ['F', 48.6, 50.3, 8.7, 10.3, 0.28, 'small'],
    ['F', 22.8, 30.5, 11, 12.5, 0.43, 'ford', 0.15], ['F', 32.2, 42.1, 11, 12.5, 0.43, 'mac', 0.15], ['F', 43.7, 50.3, 11, 12.5, 0.43, 'clinique', 0.15],
    ['E', 0.05, 4.15, -0.1, 11.25, 0.05, 'g3'], ['C', 0.1, 4.35, -0.1, 11.25, 0.05, 'g2'], ['B', 0.05, 2.85, -0.1, 11.25, 0.05, 'g1'],
    ...[[0.35, 4.45], [5.45, 8.45], [9.25, 12.35], [13.15, 16.45], [17.35, 20.65], [21.45, 24.75]].map(([a, z]) => ['M', a, z, -0.1, 3.25, 0.05, 'low']),
    ['M', 0.2, 24.65, 3.35, 11.4, 0.33, 'advert', 0.2], ['F', 49, 51.2, 0.1, 1.35, 4.93, 'stone'],
  ],
  pictures: {
    g1: [150, 440, glass(3.6, 10.9, 4, [[1, 5.4]], 2)], g2: [150, 440, glass(3.6, 10.9, 4, [[1, 1.6], [1, 5.3]], 0)], g3: [150, 440, glass(3.6, 10.9, 4, [[1, 8.9], [0, 5.3, 2], [1, 1.6]], -1)],
    g4: [130, 360, glass(3.5, 9.9, 4, [[1, 5.4]], -1)], g5: [130, 300, glass(3.5, 8.4, 4, [[1, 5.2]], -1)], low: [150, 120, glass(3.6, 3, 4, [[2, 0.9]], -1)], small: [60, 60, (g, w, h) => { ground(g, w, h, '#5e1a28'), (g.fillStyle = '#5d8bab'), g.fillRect(4, 4, w - 8, h - 8); }],
    ford: [470, 92, sign('TOM FORD', '#4a4643', 'plain', 80, '#d9d5cb')], mac: [560, 85, mac], clinique: [410, 93, sign('CLINIQUE', '#b9c9d3', 'plain', 76, '#ece7da')],
    advert: [680, 224, advert], stone: [180, 100, stone], entrance: [180, 160, entrance],
  },
  street: [
    ...[[2.7, 5.8], [11.2, 7], [28.2, 7.3], [36.7, 7.4], [53.7, 7.7]].map(([u, o]) => ['clear', 'F', u, o, 1.5, 'tree']),
    ['cypress', 'F', 47.6, 3.2, 0.6], ['cypress', 'F', 48.3, 3.5, 0.5], ['cypress', 'F', 49.9, 3.1, 0.62], ['cypress', 'F', 50.6, 3.4, 0.5], ['pine', 'F', 4, 4.5, 0.6], ['pine', 'F', 9, 4.5, 0.5], ['bush', 'F', 12.5, 4], ['bush', 'F', 15, 4], ['bush', 'F', 17.5, 3.8], ['bush', 'F', 20, 3.6],
  ],
};

export const PORTRAITS = { '38_14': { 23748: block } };
