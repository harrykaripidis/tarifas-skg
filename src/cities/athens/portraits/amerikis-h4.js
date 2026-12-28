// Αμερικής, the house of VARDAS. Measured on Mapillary 1036025447001115 and 507881457544054 (April 2022).
// The wall of the map is the line of the two stone piers. Shop and flats stand 0.7 m behind it, so the ring is drawn in by that much and piers and sign band are boxes before it.
import { BIG, OFFICE, ground, says } from './draw.js';

const AT = [77, -340];
const CREAM = 0xd0c5a8, STONE = 0xc4b79a, TAN = 0xa58760, SLAB = 0xc9bfa6, PALE = 0xcfc6b4, IRON = 0x2e2b2b;
const GF = 4.3, FH = 3.35, LEFT = 0.75, RIGHT = 8.4, TOP = GF + 4 * FH;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

function shop(g, w, h) {
  const m = w / 5.55, Y = (y) => h - y * m; ground(g, w, h, '#17171a');
  const pane = (u0, u1, y0, y1) => { const f = g.createLinearGradient(0, Y(y1), 0, Y(y0)); f.addColorStop(0, '#2b2622'), f.addColorStop(0.5, '#211f20'), f.addColorStop(1, '#262019'), (g.fillStyle = f), g.fillRect(u0 * m, Y(y1), (u1 - u0) * m, (y1 - y0) * m); };
  pane(0.1, 1.2, 0.1, 2.45), pane(1.3, 1.95, 0.1, 2.45), pane(2.2, 5.45, 0.62, 2.45);
  (g.fillStyle = '#66532f'), g.fillRect(0.1 * m, Y(2.45), 0.5 * m, 1.9 * m), (g.fillStyle = '#48572f'), g.fillRect(0.1 * m, Y(0.55), 1.85 * m, 0.4 * m);
  const suit = (u, foot, col, trousers) => {
    const x = u * m, y = Y(foot);
    (g.fillStyle = trousers), g.fillRect(x - 0.13 * m, y - 0.75 * m, 0.11 * m, 0.75 * m), g.fillRect(x + 0.02 * m, y - 0.75 * m, 0.11 * m, 0.75 * m);
    (g.fillStyle = col), g.beginPath(), g.moveTo(x - 0.24 * m, y - 1.32 * m), g.lineTo(x + 0.24 * m, y - 1.32 * m), g.lineTo(x + 0.19 * m, y - 0.68 * m), g.lineTo(x - 0.19 * m, y - 0.68 * m), g.fill();
    (g.fillStyle = '#d8d2c4'), g.beginPath(), g.moveTo(x - 0.06 * m, y - 1.32 * m), g.lineTo(x + 0.06 * m, y - 1.32 * m), g.lineTo(x, y - 1.02 * m), g.fill();
    (g.fillStyle = '#4a3729'), g.beginPath(), g.ellipse(x, y - 1.47 * m, 0.08 * m, 0.11 * m, 0, 0, 7), g.fill();
  };
  suit(0.65, 0.5, '#5f3a25', '#59402c'), suit(3.05, 0.7, '#65564a', '#3c3835'), suit(3.65, 0.7, '#4f3527', '#33302f'), suit(4.95, 0.7, '#4f3d30', '#54422f');
  (g.fillStyle = '#a87c32'), g.fillRect(4.12 * m, Y(1.62), 0.42 * m, 0.55 * m), g.fillRect(4.0 * m, Y(1.12), 0.52 * m, 0.15 * m), g.fillRect(4.0 * m, Y(1.12), 0.13 * m, 0.42 * m), g.fillRect(4.3 * m, Y(1.12), 0.13 * m, 0.42 * m);
  (g.fillStyle = '#4a3729'), g.beginPath(), g.ellipse(4.33 * m, Y(1.75), 0.08 * m, 0.11 * m, 0, 0, 7), g.fill();
  const r = dice(9); for (let k = 0; k < 7; k++) (g.fillStyle = '#d9cfb4'), g.fillRect((2.35 + 0.44 * k + 0.08 * r()) * m, Y(0.76), 0.1 * m, 0.11 * m);
  (g.fillStyle = '#ffd98a'); for (const u of [0.4, 1.6, 2.7, 3.5, 4.3, 5.1]) g.fillRect(u * m, Y(2.4), 0.13 * m, 0.05 * m);
  // the grille is down in the photograph, and the shop is known by it
  (g.strokeStyle = 'rgba(8,8,9,.75)'), (g.lineWidth = 1.5);
  for (const [a, b, lo] of [[0.1, 1.95, 0.1], [2.2, 5.45, 0.62]]) { g.save(), g.beginPath(), g.rect(a * m, Y(2.45), (b - a) * m, (2.45 - lo) * m), g.clip(), g.beginPath(); for (let x = a * m - h; x < b * m + h; x += 8) g.moveTo(x, 0), g.lineTo(x + h * 0.7, h), g.moveTo(x + h * 0.7, 0), g.lineTo(x, h); g.stroke(), g.restore(); }
  (g.fillStyle = '#0f0f11'), g.fillRect(0, 0, w, Y(2.5)), g.fillRect(1.2 * m, 0, 0.1 * m, h), g.fillRect(1.95 * m, 0, 0.22 * m, h), g.fillRect(5.45 * m, 0, 0.1 * m, h);
  (g.fillStyle = '#c9b993'), g.fillRect(2.17 * m, Y(0.55), w, h), (g.fillStyle = '#3a352c'), g.fillRect(4.85 * m, Y(0.35), 0.3 * m, 0.13 * m);
}
function sign(g, w, h) {
  ground(g, w, h, '#0d0e12'); const x = w * 0.5, y = h * 0.47;
  g.save(), g.translate(x, y), g.scale(1.6, 1), says(g, 'VARDAS', 0, 0, w * 0.37, 'slab', h * 0.6, '#e6e6e2', 400), g.restore();
  // the tail of the R, by which the name is known
  (g.strokeStyle = '#e6e6e2'), (g.lineWidth = h * 0.055), g.beginPath(), g.moveTo(w * 0.44, h * 0.56), g.quadraticCurveTo(w * 0.475, h * 0.86, w * 0.54, h * 0.88), g.stroke();
}
function entrance(g, w, h) {
  ground(g, w, h, '#5f4931'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, 'rgba(20,14,10,.55)'), f.addColorStop(1, 'rgba(20,14,10,.2)'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#141010'), g.fillRect(w * 0.06, h * 0.17, w * 0.48, h * 0.75), (g.strokeStyle = '#3d3029'), (g.lineWidth = 2), g.beginPath(); for (let k = 0; k < 11; k++) g.moveTo(w * (0.09 + 0.042 * k), h * 0.19), g.lineTo(w * (0.09 + 0.042 * k), h * 0.91); g.stroke();
  (g.fillStyle = '#2f2119'), g.fillRect(w * 0.7, h * 0.18, w * 0.2, h * 0.4), (g.fillStyle = 'rgba(20,14,10,.35)'), g.fillRect(w * 0.6, 0, 3, h), (g.fillStyle = '#b5b0a6'), g.fillRect(0, h * 0.92, w, h * 0.08);
}

const upper = [1, 2, 3, 4].map((n) => [n, GF + FH * (n - 1), n === 1 ? 1.8 : 2.2]);
const vardas = {
  name: 'amerikis-h4 vardas', at: AT, seed: 30373, levels: 5, gf: GF, fh: FH, back: 0, first: 1, paint: CREAM, slab: [0.2, SLAB],
  ring: [[-20.4, -22.1, 2], [-12.8, -27.1, 0], [3.52, -2.69, 1], [-4.08, 2.31, 0]],
  frames: {
    N: { wall: 2 },
    R1: { wall: 2, from: [RIGHT, 1.75], to: [RIGHT, 0.7] }, L1: { wall: 2, from: [LEFT, 0.7], to: [LEFT, 1.75] },
    R: { wall: 2, from: [RIGHT - 0.04, 2.14], to: [RIGHT - 0.04, 0.7] }, L: { wall: 2, from: [LEFT + 0.04, 0.7], to: [LEFT + 0.04, 2.14] },
  },
  storeys: { 2: [[9.1, 'blind']] },
  plain: [['N', 0, null, -0.8, GF, 0, STONE], ['N', LEFT, RIGHT, GF, TOP, 0.02, CREAM]],
  panes: upper.flatMap(([n, y]) => [[1.5, 3.3], [5.7, 7.6]].map(([a, z]) => ['N', a, z, y + 0.08, y + 2.35, 0.07, BIG, OFFICE, 2, n])),
  boxes: [
    ['N', 0, 0.55, -0.8, 3.05, 0, 0.7, STONE], ['N', 8.45, 9.1, -0.8, 3.05, 0, 0.7, STONE],
    ['N', 0, 9.1, 3.05, GF, 0, 0.7, TAN], ['N', 0.55, 8.45, 3, 3.05, 0, 0.68, 0xd8d5cc], ['N', 0.5, 8.5, 3.05, 3.12, 0.7, 0.74, 0x7d4f33],
    ...[6.8, 7.35, 7.9].map((u) => ['N', u, u + 0.025, 3.13, 3.95, 0.7, 0.712, 0x7a5c38]), ['N', 8.45, 9.1, 3.05, GF, 0.7, 0.72, STONE],
    ['N', 0, LEFT, GF, TOP, 0, 0.7, CREAM], ['N', RIGHT, 9.1, GF, TOP, 0, 0.7, CREAM], ['N', 0, 9.1, TOP - 0.02, TOP + 0.5, -0.2, 0.75, SLAB],
    ['N', 8.95, 9.07, 0.2, TOP, 0.72, 0.84, 0xb7a183], ['N', 8.0, 8.4, 0, 1.05, 0.1, 0.62, 0xbfa77c], ['N', 6.1, 8.45, -0.8, 0.1, 0, 0.95, 0xb9b5ab],
    ...upper.flatMap(([n, y, o]) => [['N', LEFT, RIGHT, y - (n === 1 ? 0.35 : 0.22), y + 0.04, 0, o, SLAB], ...[[1.5, 3.3], [5.7, 7.6]].map(([a, z]) => ['N', a - 0.08, z + 0.08, y + 0.04, y + 2.43, 0, 0.05, 0xe9e6dd])]),
    ['N', LEFT, RIGHT, GF + 0.04, GF + 0.14, 1.58, 1.8, PALE], ['N', LEFT - 0.04, RIGHT + 0.04, GF + 0.88, GF + 1, 1.56, 1.84, PALE],
    ...Array.from({ length: 28 }, (_, k) => ['N', LEFT + 0.12 + 0.27 * k, LEFT + 0.24 + 0.27 * k, GF + 0.14, GF + 0.88, 1.64, 1.75, PALE]),
    ...['R1', 'L1'].flatMap((s) => [[s, 0, 1.05, GF + 0.88, GF + 1, -0.2, 0.03, PALE], ...[0.15, 0.42, 0.69].map((u) => [s, u, u + 0.12, GF + 0.04, GF + 0.88, -0.14, -0.03, PALE])]),
  ],
  rails: upper.slice(1).flatMap(([, y]) => [['N', LEFT + 0.04, RIGHT - 0.04, y + 0.04, 0.95, 2.14, 'bars', IRON], ['R', 0, 1.44, y + 0.04, 0.95, 0, 'bars', IRON], ['L', 0, 1.44, y + 0.04, 0.95, 0, 'bars', IRON]]),
  boards: [['N', 0.55, 6.1, 0, 3, 0.05, 'shop', 0.1], ['N', 0.02, 6.3, 3.13, 4.0, 0.76, 'sign', 0.25], ['N', 6.1, 8.45, 0.1, 3, 0.05, 'entrance']],
  pictures: { shop: [600, 324, shop], sign: [700, 97, sign], entrance: [235, 290, entrance] },
  glows: [['N', 3.6, 1.6, 3, 2.2, 2, 1]],
  street: [...[1, 3, 5, 7, 9].map((u) => ['clear', 'N', u, 2.2, 1.3, 'stuff']), ['orange', 'N', -0.6, 2.7, 1], ...[1, 2.6, 4.2, 5.8, 7.4, 9].map((u) => ['bollard', 'N', u, 3])],
};

export const PORTRAITS = { '18_25': { 30373: vardas } };
