// Πανόρμου, the grill house by the church square. Measured on Mapillary 1309051469582187, 720630852425667 (April 2022), 640495483789726, 1492748561179709 (July 2022) and 255663730088032 (January 2022).
// The photographs of the side street put the corner 3.4 m short of the map's: the map's corner is kept, since the neighbour stands on it, and everything on that front is counted from there.
import { BIG, CAFE, ground, says } from './draw.js';

const RED = 0x5c2416, WOOD = 0x753a1f, DARK = 0x3c3b3a, FRAME = 0x3a1c19, CONCRETE = 0x9a9186;

function sign(g, w, h) {
  ground(g, w, h, '#271d18');
  // the last letters run in under the edge of the roof, as on the cloth itself
  const word = [['Π', 0.19, 0.38], ['Α', 0.285, 0.37], ['Ν', 0.37, 0.32], ['Ο', 0.455, 0.26], ['Ρ', 0.54, 0.19], ['Μ', 0.63, 0.12], ['Ο', 0.725, 0.08], ['Υ', 0.815, 0.09]];
  word.forEach(([c, x, y], k) => { g.save(), g.translate(w * x, h * y), g.rotate(-0.1), says(g, c, 0, 0, w * 0.088, 'plain', h * (k ? 0.38 : 0.6), '#86d3a2', 800), g.restore(); });
  g.save(), g.translate(w * 0.68, h * 0.48), g.rotate(-0.06), says(g, 'γεύσεις', 0, 0, w * 0.36, 'brush', h * 0.32, '#e2c3b4'), g.restore();
  (g.strokeStyle = '#e2c3b4'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.33, h * 0.655), g.lineTo(w * 0.82, h * 0.62), g.stroke();
  (g.fillStyle = '#e2c3b4'); for (const x of [0.265, 0.285, 0.305]) g.fillRect(w * x, h * 0.65, 5, 5);
  says(g, 'εστιατοριο-ψητομεζεδοπωλειο', w * 0.555, h * 0.79, w * 0.54, 'plain', h * 0.1, '#ece6df');
}
const glass = (n) => (g, w, h) => {
  ground(g, w, h, '#2a120f'); const b = w / n;
  for (let k = 0; k < n; k++) {
    const f = g.createLinearGradient(k * b, 0, (k + 1) * b, h); f.addColorStop(0, '#202322'), f.addColorStop(0.45, '#0e0f0f'), f.addColorStop(1, '#171614');
    (g.fillStyle = f), g.fillRect(k * b + 6, 8, b - 12, h - 14), (g.fillStyle = 'rgba(200,212,214,.05)'), g.fillRect(k * b + b * 0.2, 8, b * 0.22, h - 14);
    (g.fillStyle = 'rgba(214,160,96,.5)'), g.fillRect(k * b + b * 0.62, h * 0.24, 7, 7);
  }
};
const door = (g, w, h) => { ground(g, w, h, '#2a1613'), (g.fillStyle = '#121010'), g.fillRect(6, h * 0.2, w - 12, h * 0.8), (g.fillStyle = '#2b2f30'), g.fillRect(6, 8, w - 12, h * 0.17), (g.fillStyle = '#5b2a22'), g.fillRect(w * 0.72, h * 0.2, 5, h * 0.8); };
const stripes = (g, w, h) => { ground(g, w, h, '#5c2416'); (g.fillStyle = '#b8a48e'); for (let y = 6; y < h; y += 26) g.fillRect(0, y, w, 12); };
const vent = (g, w, h) => { ground(g, w, h, '#17110f'); (g.strokeStyle = '#4a2a22'), (g.lineWidth = 4), g.strokeRect(2, 2, w - 4, h - 4), g.beginPath(), g.moveTo(0, 0), g.lineTo(w, h), g.moveTo(w, 0), g.lineTo(0, h), g.stroke(); };
const cross = (g, w, h) => { ground(g, w, h, '#1b1716'); (g.strokeStyle = '#5b2a22'), (g.lineWidth = 6), g.strokeRect(3, 3, w - 6, h - 6), g.beginPath(); for (let k = 0; k < 2; k++) g.moveTo((w * k) / 2, 0), g.lineTo((w * (k + 1)) / 2, h), g.moveTo((w * (k + 1)) / 2, 0), g.lineTo((w * k) / 2, h); g.stroke(); };
function bar(g, w, h) {
  ground(g, w, h, '#1d1b1a'), (g.fillStyle = '#c9c4ba'), g.fillRect(0, h * 0.62, w, h * 0.38), (g.fillStyle = '#4a3a30'), g.fillRect(0, h * 0.58, w, h * 0.05);
  (g.strokeStyle = '#2c1d1a'), (g.lineWidth = 4); for (let k = 0; k < 4; k++) { const x = w * (0.14 + 0.24 * k); g.strokeRect(x - 11, h * 0.72, 22, h * 0.28); }
}

const pillars = [['N', 26.4, 26.85], ['N', 29.6, 30.3], ['N', 35.75, 36.55], ['N', 39.4, 40.02], ['P', 0, 0.5], ['P', 4.05, 4.5]];
const slats = [0, 1, 2, 3, 4].map((k) => 5.95 + 0.18 * k);
const grill = {
  name: 'panormou-h4 grill', at: [2066, -1447], seed: 12448, levels: 1, gf: 5.6, fh: 3, back: 0, first: 1, paint: CONCRETE, slab: [0.2, DARK],
  ring: [[38.8, -0.8, 2], [12, 8.5, 0], [-4.5, 5.9, 1], [-3.7, 1.4, 1], [33.9, -12.4, 0]],
  frames: { P: { wall: 2 }, N: { wall: 3 }, A: { wall: 3, from: [0, -3], to: [26.4, -3] }, left: { wall: 3, from: [0, 0], to: [0, -3] }, right: { wall: 3, from: [26.4, -3], to: [26.4, 0] } },
  // without these the game closes the arcade with a wall of its own
  storeys: { 2: [[4.52, 'blind']], 3: [[40.02, 'blind']] },
  plain: [['P', 0, null, -0.8, 5.6, 0, RED], ['N', 26.4, null, -0.8, 5.6, 0, RED], ['A', 0, null, -0.8, 5.6, 0, 0x5f5850], ['left', 0, null, -0.8, 5.6, 0, CONCRETE], ['right', 0, null, -0.8, 5.6, 0, RED]],
  panes: [
    ['A', 1, 5.6, 0.1, 3.4, 0.05, BIG, CAFE, 3], ['A', 7, 12, 0.1, 3.4, 0.05, BIG, CAFE, 3], ['A', 21, 25.5, 0.1, 3.4, 0.05, BIG, CAFE, 3],
  ],
  boxes: [
    ...pillars.map(([f, a, z]) => [f, a, z, -0.8, 4.15, 0, 0.1, RED]),
    ['N', 28.55, 29.55, -0.8, 4.1, 0, 0.06, FRAME],
    ...[[26.85, 28.5], [31.35, 35.75], [36.55, 39.4]].map(([a, z]) => ['N', a, z, -0.8, 0.35, 0, 0.09, 0xb9ada0]), ['P', 0.5, 4.05, -0.8, 0.35, 0, 0.09, 0xb9ada0],
    ...[[26.85, 29.6], [30.3, 35.75], [36.55, 39.4]].map(([a, z]) => ['N', a, z, 4.1, 4.22, 0, 0.09, FRAME]), ['P', 0.5, 4.05, 4.1, 4.22, 0, 0.09, FRAME],
    ['N', 26.2, 40.5, 5.55, 5.9, -0.3, 0.5, DARK], ['P', -0.48, 4.5, 5.56, 5.89, -0.3, 0.48, DARK],
    ...slats.flatMap((y) => [['N', 26.4, 39.9, y, y + 0.13, -0.05, 0.02, WOOD], ['P', 0.1, 4.45, y, y + 0.13, -0.05, 0.02, WOOD]]),
    // the wood rises in a flat arch over the door
    ...[[30.2, 36], [30.7, 35.5], [31.5, 34.7]].map(([a, z], k) => ['N', a, z, 6.85 + 0.18 * k, 6.98 + 0.18 * k, -0.05, 0.02, WOOD]),
    ...[26.4, 30.6, 35.3].map((u) => ['N', u, u + 0.2, 5.9, 6.9, -0.12, 0.05, 0x683019]), ['N', 39.55, 40.05, 5.9, 7.05, -0.45, 0.05, 0x6e341c], ['P', 4.2, 4.5, 5.9, 7.05, -0.3, 0.05, 0x6e341c],
    ['N', 0, 26.2, 4.7, 5.75, -0.3, 0.1, CONCRETE],
    ...[0.1, 5.8, 13.6, 18.4, 23.3].map((u) => ['N', u, u + 0.6, -0.8, 4.7, -0.6, 0, 0x8d857b]),
  ],
  floors: [['N', [[0, 0], [26.4, 0], [26.4, -3.05], [0, -3.05]], 5.5, false, 0x7d766c]],
  rounds: [31.6, 33.8, 36.2, 38.4].map((u) => ['N', u, 0.3, 0.17, 5.2, 5.42, 0x2c2a29]),
  cloths: [['P', -0.35, 4.4, 5.5, 1.5, 2.4, 0x271d18]],
  boards: [
    ...pillars.map(([f, a, z]) => [f, a + 0.01, z - 0.01, 0, 4.14, 0.12, 'stripes']),
    ...[27.6, 29.2, 30.4, 32.8, 34.1, 35.5, 36.8, 38, 39.3].map((u) => ['N', u, u + 0.55, 4.55, 4.88, 0.03, 'vent']),
    ...[[31.35, 33.5], [33.55, 35.7], [36.6, 39.35]].map(([a, z]) => ['N', a, z, 0.36, 1, 0.08, 'cross']), ['P', 0.55, 4, 0.36, 1, 0.08, 'cross'],
    ['N', 26.9, 28.5, 1, 4.1, 0.08, 'glass2', 0.1], ['N', 31.35, 33.5, 1, 4.1, 0.08, 'glass2', 0.1], ['N', 33.55, 35.7, 1, 4.1, 0.08, 'glass2', 0.1], ['N', 36.6, 39.35, 1, 4.1, 0.08, 'glass3', 0.1],
    ['P', 0.55, 4, 1, 4.1, 0.08, 'glass3', 0.1], ['N', 30.35, 31.3, 0, 4.1, 0.08, 'door', 0.05],
    ['A', 14.4, 18.2, 0, 3.6, 0.06, 'bar'],
    ['P', -0.3, 4.35, 3.15, 5.45, 0, 'sign', 0.15, 'cloth'],
  ],
  pictures: { glass2: [200, 290, glass(2)], glass3: [290, 300, glass(3)], door: [90, 380, door], sign: [600, 352, sign], stripes: [50, 390, stripes], vent: [60, 36, vent], cross: [220, 64, cross], bar: [300, 284, bar] },
  rails: [['P', -0.3, 1.3, -0.1, 0.95, 2.3, 'bars', 0x35312e]],
  street: [7, 11.4, 15.8, 20.1, 24.2, 29.5, 32.8].map((u) => ['mulberry', 'N', u, 1.9, 0.8]),
  glows: [['N', 34, 1.2, 3.4, 2.4, 2, 1.1], ['P', 2.3, 1.2, 2.8, 2.4, 2, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '26_21': { 12448: grill } };
