// Πειραιώς with Αλκυονέως, the BOX club and the car park beside it. Mapillary 211225355030263 and 9314372048635166 (January 2023), 765119974558372 and 479688787382845 (August 2022), 1111039472797564 and 129818856361424 (February 2022).
// The map gives it six storeys, the photos a blank wall of 7 to 9 m with a wavy top. All the photos lie about 3.5 m along and 3 to 4 m across from the map: the measures here are put right by that.
// The two long walls are cut in the middle, since nothing may lie more than 20 m from a point of the ring. The body is only as high as the low wall and the car park; what is higher stands on it as a screen, since one house has one height.
import { ground, says } from './draw.js';

const AT = [-2220, 59];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const GREY = 0x494a4b, DARK = 0x232324, SHED = 0x3f3f40, BLUE = 0x46515c;

const TOP = [[0, 7.5], [2.5, 8.2], [5, 8.6], [7.5, 8.5], [10, 8], [12.5, 7.3], [15, 6.8], [17.5, 6.6], [20, 6.8], [22, 7.2], [23.6, 7.6]];
const top = (u) => { const k = Math.max(1, TOP.findIndex((p) => p[0] >= u)), [a, b] = TOP[k - 1], [c, d] = TOP[k]; return b + ((d - b) * (u - a)) / (c - a); };
const N = 48, STEP = 23.6 / N;
const wave = Array.from({ length: N }, (_, k) => ['P', k * STEP, (k + 1) * STEP, -0.8, top((k + 0.5) * STEP), -0.35, 0.04, GREY]);
const lamp = (u, y) => [['P', u - 0.28, u + 0.28, y, y + 0.4, 0.75, 1, 0x1c1c1d], ['P', u - 0.03, u + 0.03, y + 0.4, y + 0.46, 0.04, 0.9, 0x1c1c1d]];

// The real poster shows two singers and their names: here only its colours are left.
function poster(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#152528'), f.addColorStop(0.5, '#3f6467'), f.addColorStop(1, '#0f1b1e'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const r = dice(7);
  for (let k = 0; k < 26; k++) { const x = w * r(), y = h * r(), a = h * (0.12 + 0.25 * r()), c = g.createRadialGradient(x, y, 0, x, y, a); c.addColorStop(0, k % 3 ? 'rgba(6,12,14,.7)' : 'rgba(190,222,220,.5)'), c.addColorStop(1, 'rgba(60,90,92,0)'), (g.fillStyle = c), g.fillRect(x - a, y - a, 2 * a, 2 * a); }
  for (const [x, y, a] of [[0.04, 0.06, 0.2], [0.04, 0.15, 0.27], [0.8, 0.16, 0.13], [0.77, 0.25, 0.18]]) { (g.fillStyle = '#0c1113'), g.fillRect(w * x, h * y, w * a, h * 0.075), (g.fillStyle = '#dfe9e8'); for (let q = x + 0.01; q < x + a - 0.015; q += 0.022) g.fillRect(w * q, h * (y + 0.018), w * 0.013, h * 0.04); }
}
function butterfly(g, w, h) {
  const f = g.createLinearGradient(w * 0.2, 0, w * 0.75, h); f.addColorStop(0, '#17131f'), f.addColorStop(0.55, '#2c1830'), f.addColorStop(1, '#96284f'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.strokeStyle = 'rgba(240,90,120,.4)'), (g.lineWidth = 2); for (let k = 0; k < 9; k++) g.beginPath(), g.moveTo(w * 0.1 * k, h), g.quadraticCurveTo(w * (0.4 + 0.07 * k), h * 0.75, w, h * (0.45 + 0.06 * k)), g.stroke();
  g.fillStyle = '#f4f1f2'; for (const s of [-1, 1]) { const X = (d) => w * (0.5 + s * d); g.beginPath(), g.moveTo(X(0), h * 0.5), g.quadraticCurveTo(X(0.06), h * 0.42, X(0.13), h * 0.43), g.quadraticCurveTo(X(0.11), h * 0.51, X(0.06), h * 0.52), g.quadraticCurveTo(X(0.07), h * 0.58, X(0.03), h * 0.58), g.lineTo(X(0), h * 0.53), g.fill(); }
}
const glow = (cols, seed) => (g, w, h) => {
  ground(g, w, h, '#0e0d10'); const r = dice(seed);
  for (let k = 0; k < 16; k++) { const x = w * (0.08 + 0.84 * r()), y = h * (0.25 + 0.75 * r()), a = h * (0.15 + 0.3 * r()), c = g.createRadialGradient(x, y, 0, x, y, a); c.addColorStop(0, cols[k % cols.length]), c.addColorStop(1, 'rgba(0,0,0,0)'), (g.fillStyle = c), g.fillRect(x - a, y - a, 2 * a, 2 * a); }
};
const patch = (g, w, h) => { ground(g, w, h, '#535353'); const r = dice(5); for (let k = 0; k < 40; k++) (g.fillStyle = k % 2 ? 'rgba(128,120,110,.12)' : 'rgba(52,47,43,.12)'), g.fillRect(w * r() - 12, h * r() - 20, 12 + 34 * r(), 20 + 60 * r()); };
const doors = (g, w, h) => { ground(g, w, h, '#d5d4cf'), (g.fillStyle = '#8b8984'), g.fillRect(w / 2 - 1, 0, 3, h), g.fillRect(w * 0.53, h * 0.5, 5, 12), g.fillRect(0, h - 5, w, 5); };
function parking(g, w, h) {
  const m = w / 13.2, Y = (y) => h - y * m; ground(g, w, h, '#4d5863');
  for (let x = 0; x < w; x += 7) (g.fillStyle = 'rgba(25,30,36,.25)'), g.fillRect(x, 0, 2, h);
  (g.fillStyle = '#3b434c'), g.fillRect(m * 0.8, Y(3.05), m * 5.1, m * 3.05), (g.fillStyle = '#343a42'), g.fillRect(m * 6, Y(3.05), m * 5.9, m * 3.05);
  (g.fillStyle = '#22272d'); for (const x of [0.8, 5.9, 8.9, 11.9]) g.fillRect(m * x, Y(3.05), 3, m * 3.05);
  (g.fillStyle = '#c9ccca'), g.fillRect(m * 2.4, Y(2.75), m * 2.2, m * 0.78), says(g, 'PARKING', m * 3.5, Y(2.45), m * 2.05, 'plain', m * 0.46, '#39424b', 800), (g.fillStyle = '#7d858a'), g.fillRect(m * 2.6, Y(2.12), m * 1.8, 3);
  (g.strokeStyle = '#6b4a86'), (g.lineWidth = 2); for (const [x, y] of [[3.1, 0.85], [5.1, 1.8]]) { g.beginPath(), g.moveTo(m * x, Y(y)); for (let k = 1; k < 9; k++) g.quadraticCurveTo(m * (x + 0.15 * k), Y(y + (k % 2 ? 0.5 : -0.25)), m * (x + 0.15 * k + 0.05), Y(y + 0.1 * (k % 3))); g.stroke(); }
}
const pSign = (g, w, h) => { ground(g, w, h, '#e9eaea'), (g.fillStyle = '#1f3f8f'), g.fillRect(w * 0.1, h * 0.08, w * 0.8, h * 0.84), says(g, 'P', w / 2, h * 0.53, w * 0.7, 'plain', h * 0.76, '#f4f5f5', 800); };

const box = {
  name: 'pireos-h27 box', at: AT, seed: 22130, levels: 1, gf: 5.5, fh: 3, back: 0, first: 9, paint: GREY, slab: [0.2, SHED],
  ring: [[9.2, -46.7, 2], [21.2, -29.6, 2], [29.6, -36.5, 0], [36.4, -29.9, 1], [18.72, -14.75, 1], [0.8, 0.6, 1], [-13.75, -14.9, 1], [-28.3, -30.4, 2]],
  frames: { B: { wall: 0 }, C: { wall: 1 }, P: { wall: 4, from: [0, 0], to: [46.88, 0] }, S: { wall: 5, from: [-21.26, 0], to: [21.26, 0] }, R: { wall: 7 } },
  storeys: {},
  plain: [['P', 0, 23.6, -0.8, 5.5, 0, GREY], ['P', 23.6, 33.3, -0.8, 5.5, 0, SHED, 0.6], ['P', 33.3, 46.88, -0.8, 5.5, 0, BLUE, 0.3], ['S', 0, 42.52, -0.8, 5.5, 0, GREY], ['R', 0, null, -0.8, 5.5, 0, GREY], ['B', 0, null, -0.8, 5.5, 0, GREY], ['C', 0, null, -0.8, 5.5, 0, GREY]],
  panes: [],
  boxes: [
    ...wave, ['S', 0, 42.5, -0.8, 7.48, -0.35, 0.04, GREY],
    ['P', 28.7, 29.5, -0.8, 2.6, 0, 0.14, SHED],
    ['P', 10.25, 10.6, 0, 6, 0.04, 0.1, 0x1d1b1a], ['P', 17.5, 18, -0.8, 6.55, 0.04, 0.35, DARK], ['P', 23.15, 23.6, -0.8, 7.7, 0.04, 0.3, DARK], ['P', 18.5, 19.2, -0.8, 1.3, 0.04, 0.4, 0x4d4843],
    ['P', 19.2, 22.8, 2.85, 3, 0.04, 0.16, 0x45403b], ['P', 19.2, 19.35, -0.8, 2.85, 0.04, 0.16, 0x45403b], ['P', 22.65, 22.8, -0.8, 2.85, 0.04, 0.16, 0x45403b], ['P', 19.8, 21.8, 4, 4.5, 0.04, 0.07, 0x1f1d1c],
    ['P', 0.85, 0.93, -0.3, 2.1, 0.04, 0.08, 0x3f3a36], ['P', 2.1, 2.18, -0.3, 2.1, 0.04, 0.08, 0x3f3a36], ['P', 0.85, 2.18, 2.1, 2.18, 0.04, 0.08, 0x3f3a36], ['P', 0.4, 0.65, 0.5, 0.85, 0.04, 0.12, 0x7a3327],
    ...[3.2, 4.8, 6.5, 8.1].flatMap((u) => lamp(u, 7.25)), ...[13.6, 15.2].flatMap((u) => lamp(u, 6.05)),
    ['P', 3.35, 3.45, 5.4, 9.1, -1.25, -1.15, 0x1c1c1d],
    ['P', 33.8, 45.6, 3.08, 3.2, 0.03, 0.55, 0x6d4a38], ['P', 33.3, 46.8, 5.4, 5.55, -0.3, 0.2, 0x66717b],
    ...Array.from({ length: 10 }, (_, k) => ['P', 40.8 + 0.58 * k, 41.38 + 0.58 * k, 5.3, 5.8 + 0.24 * k, -6, -1.2, 0x5d5853]),
    ['S', 11.5, 25.5, 4.1, 4.35, 0.04, 1.6, 0xa9a7a2], ['S', 12.2, 25, -0.8, 4.1, 0.04, 0.07, 0x141313], ['S', 4.2, 4.75, 5.2, 6.5, 0.04, 0.07, 0x1f1d1c], ['S', 5.2, 5.75, 5.2, 6.5, 0.04, 0.07, 0x1f1d1c],
  ],
  // The black cube on its mast stands on edge towards the avenue.
  rounds: [['P', 3.4, -1.2, 1.1, 8.95, 10.4, 0x19191b, 0, 360, null, 4]],
  boards: [
    ['P', 2.3, 9.25, 2.35, 7.05, 0.12, 'poster', 0.25], ['P', 12.7, 15.6, 2.7, 5.8, 0.12, 'butterfly', 0.25], ['P', 20, 22, 0, 2.35, 0.08, 'doors'], ['P', 0.95, 2.08, 2.3, 5.6, 0.06, 'patch'],
    ['P', 33.4, 46.6, 0, 5.4, 0.04, 'parking'], ['P', 45.7, 46.8, 3.8, 5.1, 0.45, 'pSign', 0.2],
    ['S', 36.6, 42.3, 5.4, 7.3, 0.12, 'red', 0.15], ['S', 32.4, 36.1, 3.4, 5.1, 0.12, 'teal', 0.15], ['S', 37.9, 41.2, 3.4, 5.1, 0.12, 'violet', 0.15],
  ],
  pictures: { poster: [560, 380, poster], butterfly: [270, 288, butterfly], doors: [120, 140, doors], patch: [80, 230, patch], parking: [594, 243, parking], pSign: [100, 118, pSign], red: [340, 114, glow(['#c22a1e', '#e2472a', '#7c1414'], 3)], teal: [240, 110, glow(['#1fa39a', '#136e6c', '#37c9ba'], 9)], violet: [240, 110, glow(['#6a2fae', '#46208a', '#a04fc4'], 21)] },
  // The central reserve is bare here in the photos, and no tree stands on the pavement of the avenue.
  street: [
    ...[10.2, 27.2, 35.7].map((u) => ['clear', 'P', u, 2.4, 1.5, 'tree']), ...Array.from({ length: 13 }, (_, k) => ['clear', 'P', 0.5 + 3.8 * k, 12.4, 2.3, 'tree']),
    ...Array.from({ length: 13 }, (_, k) => ['clear', 'P', 0.5 + 3.8 * k, 12.4, 2.3, 'fence']), ['clear', 'P', 36, 3, 2.5, 'stuff'], ['clear', 'P', 36, 3, 2.5, 'tree'], ['clear', 'S', 44.7, 11.8, 1.5, 'tree'],
    ['bollard', 'P', 5.7, 1.6], ['mulberry', 'S', 40, 11.8], ['mulberry', 'S', 43.6, 11.8],
  ],
};

export const PORTRAITS = { '9_27': { 22130: box } };
