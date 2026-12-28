// Αχαρνών with Σουρμελή. Measured on Mapillary 637268811172876, 1777192445978297, 180971971165785, 770959674181273, 819272246098022, 424773536454973 (August 2022)
// and on 1159115977996287, 5272725172783790, 2401179663358398, 119165183909806 (April 2022), which show the hedges, the bare trees and the shops of Σουρμελή.
import { BIG, CAFE, DOOR, OFFICE, WINDOW, ground, says } from './draw.js';

const AT = [-713, -1517];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** The two ends of a balcony need frames of their own, since a rail runs only along its front. */
const ends = (name, wall, u0, u1, o) => ({ [`${name}l`]: { wall, from: [u0, 0], to: [u0, o] }, [`${name}r`]: { wall, from: [u1, o], to: [u1, 0] } });

// ---- the shut neoclassical house
const CREAM = 0xc8bba3, STONE = 0xbfb39f, IRON = 0x2b2927;
function slats(g, x, y, w, h) {
  for (let k = 0; k < 2; k++) {
    const a = x + (k * w) / 2; (g.fillStyle = '#4b5650'), g.fillRect(a + 1, y, w / 2 - 2, h), (g.fillStyle = '#2b332f');
    for (let v = y + 5; v < y + h - 5; v += 6) g.fillRect(a + 6, v, w / 2 - 12, 2.5);
  }
}
/** Walled up behind its frame; on the cut corner the gable is round. */
const blocked = (round) => (g, w, h) => {
  const r = dice(7), t = h * 0.2; ground(g, w, h, '#c8bba3');
  (g.fillStyle = '#b9a88c'), g.beginPath();
  if (round) g.ellipse(w / 2, t, w * 0.48, t * 0.92, 0, Math.PI, 0); else g.moveTo(w * 0.02, t), g.lineTo(w / 2, h * 0.02), g.lineTo(w * 0.98, t);
  g.closePath(), g.fill(), (g.strokeStyle = '#7d6d56'), (g.lineWidth = 4), g.stroke();
  (g.fillStyle = '#8f7e64'); for (let k = 0; k < 9; k++) g.beginPath(), g.arc(w * (0.32 + 0.045 * k), t * 0.74 - 5 * Math.sin((k / 8) * Math.PI), 4, 0, 7), g.fill();
  (g.fillStyle = '#c9bba2'), g.fillRect(w * 0.08, t, w * 0.84, h - t), (g.fillStyle = '#80705a'), g.fillRect(w * 0.15, t + 8, w * 0.7, h - t);
  slats(g, w * 0.17, t + 12, w * 0.66, h * 0.26);
  const top = t + 12 + h * 0.27, row = 15;
  for (let y = top, k = 0; y < h; y += row, k++) for (let x = w * 0.17 - (k % 2) * 18; x < w * 0.83; x += 36) {
    const a = Math.max(x, w * 0.17), b = Math.min(x + 34, w * 0.83); (g.fillStyle = ['#a68e74', '#b39c82', '#96806a', '#ab9a86'][Math.floor(4 * r())]), b > a && g.fillRect(a, y, b - a, row - 2);
  }
  (g.fillStyle = 'rgba(60,45,30,.22)'), g.fillRect(w * 0.17, t + 8, w * 0.66, 12);
};
function shutter(g, w, h) {
  ground(g, w, h, '#c4b498'), (g.fillStyle = '#8d7c63'), g.fillRect(w * 0.1, h * 0.07, w * 0.8, h * 0.93), (g.fillStyle = '#d0c1a6'), g.fillRect(0, 0, w, h * 0.05);
  slats(g, w * 0.14, h * 0.09, w * 0.72, h * 0.89), (g.fillStyle = '#171a1a'), g.fillRect(w * 0.5, h * 0.36, w * 0.3, h * 0.42);
}
function attic(g, w, h) { ground(g, w, h, '#bfae92'), (g.fillStyle = '#1f2221'), g.fillRect(w * 0.14, h * 0.1, w * 0.72, h * 0.84), slats(g, w * 0.14, h * 0.1, w * 0.4, h * 0.84); }
/** The base with its cellar windows (metres from the left) and the painted letters, which stand for no words. */
const base = (wide, cellars, blobs, seed) => (g, w, h) => {
  const m = w / wide, r = dice(seed); ground(g, w, h, '#bbae98');
  for (let k = 0; k < 40; k++) (g.fillStyle = `rgba(${r() < 0.5 ? '70,60,50' : '225,212,190'},.12)`), g.fillRect(w * r(), h * r(), 50 * r(), 30 * r());
  (g.fillStyle = '#8d7d66'), g.fillRect(0, h * 0.54, w, 3), g.fillRect(0, h - 5, w, 5);
  for (const u of cellars) (g.fillStyle = '#d0c1a7'), g.fillRect((u - 0.85) * m, h * 0.6, 1.7 * m, h * 0.4), (g.fillStyle = '#26231f'), g.beginPath(), g.ellipse(u * m, h * 0.72, 0.6 * m, h * 0.12, 0, Math.PI, 0), g.lineTo((u + 0.6) * m, h), g.lineTo((u - 0.6) * m, h), g.fill();
  g.lineJoin = g.lineCap = 'round';
  for (const [u, a, y0, y1, col] of blobs) {
    const n = Math.max(1, Math.round(a / 0.8)), b = (a * m) / n;
    for (let k = 0; k < n; k++) {
      const x = u * m + k * b, p = Array.from({ length: 4 }, () => [x + b * (0.12 + 0.76 * r()), h * (y0 + (y1 - y0) * r())]); p[0][1] = h * y0, p[3][1] = h * y1;
      for (const [c, l] of [['#1c1b1a', 0.42], [col, 0.29]]) { (g.strokeStyle = c), (g.lineWidth = l * m), g.beginPath(); for (const q of p) g.lineTo(...q); g.stroke(); }
    }
  }
  for (let k = 0; k < 16; k++) { (g.strokeStyle = ['#3a3a3c', '#a33a40', '#3f8f86', '#4a4648'][k % 4]), (g.lineWidth = 1.6), g.beginPath(); let x = w * r(), y = h * (0.06 + 0.4 * r()); for (let i = 0; i < 9; i++) g.lineTo((x += 6), y + 11 * (r() - 0.5)); g.stroke(); }
};
const TEAL = '#2f8d8c', RED = '#b32634', GRASS = '#3aa869', LIME = '#b9bb4a', PINK = '#c08a9a';
const nw = [2.75, 7.6, 12.2, 16.4], ew = [2.75, 7.4, 12.2];
const gable = (f, us, a = 1.1) => us.map((u) => [f, u - a, u + a, 4.68, 4.82, 0, 0.24, STONE]);
const ledge = (f, z, d) => [
  [f, -0.05, z + 0.05, 1.68, 1.86, 0, 0.2, STONE], [f, -0.1, z + 0.1, 5.55 + d, 5.85 + d, 0, 0.26, STONE], [f, -0.15, z + 0.15, 10.55 + d, 10.75 + d, 0, 0.3, STONE], [f, -0.2, z + 0.2, 10.75 + d, 11.05 + d, 0, 0.52, 0x8c7d68],
  [f, -0.15, z + 0.15, 14 + d, 14.18 + d, 0, 0.36, 0x8a6a52],
];
const pilasters = (f, us) => us.flatMap((u) => [[f, u - 0.3, u + 0.3, 1.86, 5.2, 0, 0.13, STONE], [f, u - 0.38, u + 0.38, 5.2, 5.54, 0, 0.2, STONE], [f, u - 0.26, u + 0.26, 5.86, 10.5, 0, 0.09, STONE]]);
const balcony = (f, u0, u1) => [[f, u0, u1, 5.87, 6.05, 0, 1, 0x9c8d78], [f, u0 + 0.3, u0 + 0.55, 5.3, 5.87, 0, 0.8, 0x9c8d78], [f, u1 - 0.55, u1 - 0.3, 5.3, 5.87, 0, 0.8, 0x9c8d78]];
const railed = (f, u0, u1, name) => [[f, u0, u1, 6.05, 0.95, 0.96, 'ornate', IRON], [`${name}l`, 0, 0.96, 6.05, 0.95, 0, 'ornate', IRON], [`${name}r`, 0, 0.96, 6.05, 0.95, 0, 'ornate', IRON]];
const stand = (f, us) => us.flatMap((u) => [[f, u - 1.1, u + 1.1, 1.87, 5.52, 0.05, 'blocked'], [f, u - 0.75, u + 0.75, 6.06, 9.5, 0.05, 'shutter'], [f, u - 0.55, u + 0.55, 11.7, 13.3, 0.05, 'attic']]);
const shut = {
  name: 'acharnon-h1 shut', at: AT, seed: 19229, levels: 3, gf: 5.8, fh: 4.1, back: 0, first: 3, paint: CREAM, worn: 0.6, slab: [0.2, STONE],
  ring: [[-29.5, 5.2, 1], [-9.7, 3.2, 1], [-7.75, 5, 1], [-8.17, 20, 1], [-10.9, 23.2, 1], [-20.9, 24.6, 2], [-20.4, 21.1, 2], [-25.1, 19.5, 2], [-28.8, 16.1, 0]],
  frames: { N: { wall: 0 }, K: { wall: 1 }, E: { wall: 2 }, C: { wall: 3 }, S: { wall: 4 }, ...ends('n', 0, 6, 9.2, 0.96), ...ends('e', 2, 5.6, 9.2, 0.96), ...ends('k', 1, 0.15, 2.5, 0.96) },
  storeys: { 0: [[19.9, 'blind']], 1: [[2.65, 'blind']], 2: [[15.01, 'blind']], 3: [[4.21, 'blind']], 4: [[10.1, 'blind']] },
  plain: ['N', 'K', 'E', 'C', 'S'].map((f) => [f, 0, null, -0.8, 5.8, 0, CREAM, 0.6]),
  boxes: [
    ...ledge('N', 19.9, 0), ...ledge('K', 2.65, 0.012), ...ledge('E', 15, 0), ...ledge('C', 4.2, 0.012), ...ledge('S', 10.1, 0),
    ...pilasters('N', [0.4, 5.15, 9.9, 14.4, 19.2]), ...pilasters('E', [0.4, 5.05, 9.8, 14.6]), ...pilasters('C', [0.4, 3.8]),
    ...gable('N', nw), ...gable('E', ew), ...gable('C', [2.1]), ...gable('K', [1.32]),
    ...balcony('N', 6, 9.2), ...balcony('E', 5.6, 9.2), ...balcony('K', 0.15, 2.5),
    ...['K', 'C', 'S'].map((f, k) => [f, 0, [2.65, 4.2, 10.1][k], -0.8, 1.68, 0, 0.1, STONE]),
  ],
  rails: [...railed('N', 6, 9.2, 'n'), ...railed('E', 5.6, 9.2, 'e'), ...railed('K', 0.15, 2.5, 'k'), ['E', 0.7, 5.3, -0.1, 0.95, 3.8, 'bars', 0x3d3a36]],
  boards: [
    ...stand('N', nw), ...stand('E', ew), ...stand('C', [2.1]), ['K', 0.22, 2.42, 1.87, 5.52, 0.05, 'round'], ['K', 0.57, 2.07, 6.06, 9.5, 0.05, 'shutter'], ['K', 0.77, 1.87, 11.7, 13.3, 0.05, 'attic'],
    ['N', 0, 9.95, -0.25, 1.67, 0.1, 'base1'], ['N', 9.95, 19.9, -0.25, 1.67, 0.1, 'base2'], ['E', 0, 7.5, -0.25, 1.67, 0.1, 'base3'], ['E', 7.5, 15, -0.25, 1.67, 0.1, 'base4'],
  ],
  pictures: {
    blocked: [240, 398, blocked(false)], round: [240, 398, blocked(true)], shutter: [130, 298, shutter], attic: [100, 145, attic],
    base1: [640, 124, base(9.95, [2.75, 7.6], [[0.9, 1, 0.1, 0.9, TEAL], [3.7, 2.7, 0.08, 0.85, TEAL], [8.5, 1.4, 0.05, 0.75, RED]], 11)],
    base2: [640, 124, base(9.95, [2.25, 6.45], [[0.3, 1, 0.05, 0.7, RED], [2.9, 2.8, 0.08, 0.5, GRASS]], 23)],
    base3: [560, 143, base(7.5, [2.75, 7.4], [[3.7, 2.7, 0.1, 0.48, PINK]], 31)],
    base4: [560, 143, base(7.5, [4.7], [[0.6, 2.2, 0.06, 0.5, GRASS], [3, 1.8, 0.1, 0.48, PINK], [4.9, 2, 0.08, 0.5, LIME]], 47)],
  },
  street: [['clear', 'E', 7.9, 3.4, 1.5, 'tree'], ['orange', 'N', 20.6, 1.2, 1.3], ['mulberry', 'S', 9, 2.7, 1.2]],
};

// ---- the grey office house
const GREY = 0xb3b5b5, DARK = 0x7b7d7e, CORN = 0x5f6464, OCHRE = '#a8842f';
function lattice(g, x, y, w, h, nx, ny) {
  (g.fillStyle = OCHRE), g.fillRect(x, y, w, h); const a = w / nx, b = h / ny;
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) (g.fillStyle = (i + j) % 3 ? '#7f7d5e' : '#6d6c54'), g.fillRect(x + i * a + 4, y + j * b + 4, a - 7, b - 7);
}
const SILL = '#a19f99';
function tallwin(g, w, h) { ground(g, w, h, '#7b7d7e'), lattice(g, w * 0.08, h * 0.03, w * 0.84, h * 0.19, 5, 2), (g.fillStyle = SILL), g.fillRect(w * 0.04, h * 0.25, w * 0.92, h * 0.08), lattice(g, w * 0.08, h * 0.35, w * 0.84, h * 0.43, 4, 4), g.fillRect(0, h * 0.78, w, 0), (g.fillStyle = '#d3d0c8'), g.fillRect(w * 0.04, h * 0.785, w * 0.92, 7), (g.fillStyle = SILL), g.fillRect(w * 0.04, h * 0.82, w * 0.92, h * 0.18); }
function leaf(g, x, y, w, h, rows, disc) {
  (g.fillStyle = OCHRE), g.fillRect(x, y, w, h), (g.strokeStyle = '#80611c'), (g.lineWidth = 2.5);
  for (let i = 0; i < 2; i++) for (let j = 0; j < rows; j++) { const a = x + (i * w) / 2 + 6, b = y + (j * h) / rows + 6, c = w / 2 - 12, d = h / rows - 12; g.strokeRect(a, b, c, d); if (disc) g.beginPath(), g.arc(a + c / 2, b + d / 2, 9, 0, 7), g.stroke(); }
}
function gate(g, w, h) { ground(g, w, h, '#d8d2c6'), (g.strokeStyle = '#a9a294'), (g.lineWidth = 3), g.strokeRect(5, 5, w - 10, h), leaf(g, w * 0.13, h * 0.07, w * 0.74, h * 0.93, 4, true); }
function garage(g, w, h) { ground(g, w, h, '#7b7d7e'), lattice(g, w * 0.08, h * 0.03, w * 0.84, h * 0.16, 5, 2), (g.fillStyle = SILL), g.fillRect(w * 0.04, h * 0.22, w * 0.92, h * 0.11), leaf(g, w * 0.05, h * 0.35, w * 0.9, h * 0.65, 6, false); }
function lunette(g, w, h) { ground(g, w, h, '#a3a29d'), (g.fillStyle = '#66696a'), g.beginPath(), g.ellipse(w / 2, h, w * 0.5, h * 0.98, 0, Math.PI, 0), g.fill(), (g.fillStyle = '#4c5a62'), g.beginPath(), g.ellipse(w / 2, h, w * 0.4, h * 0.8, 0, Math.PI, 0), g.fill(), (g.fillStyle = '#cfc199'), g.fillRect(w / 2 - 3, h * 0.2, 6, h * 0.8), g.fillRect(w * 0.1, h - 4, w * 0.8, 4); }
// Painted, since the windows the game makes have roller shutters and this house has none.
function casement(g, w, h) { ground(g, w, h, '#66696a'), (g.fillStyle = '#cfc199'), g.fillRect(w * 0.1, h * 0.03, w * 0.8, h * 0.94), (g.fillStyle = '#46545c'); for (const x of [0.16, 0.54]) g.fillRect(w * x, h * 0.07, w * 0.3, h * 0.22), g.fillRect(w * x, h * 0.34, w * 0.3, h * 0.58); (g.fillStyle = 'rgba(205,220,228,.3)'), g.fillRect(w * 0.16, h * 0.34, w * 0.3, h * 0.25); }
/** A front of n bays: from the first pilaster's axis, a pitch apart. */
const bays = (f, wide, from, pitch, n, d) => {
  const axes = Array.from({ length: n + 1 }, (_, k) => from + pitch * k), mids = axes.slice(0, n).map((u) => u + pitch / 2);
  return {
    mids,
    boxes: [
      ...axes.flatMap((u, k) => { const a = k ? u - 0.45 : 0, z = k === n ? wide : u + 0.45; return [[f, a, z, 0.75, 5.75, 0, 0.3, GREY], [f, a, z, 6.65, 17.1, 0, 0.3, GREY], [f, a, z, 18.5, 21.4, 0, 0.25, GREY], ...(k && k < n ? [[f, a - 0.06, z + 0.06, 16.3, 17, 0, 0.36, 0xa09f99]] : [])]; }),
      ...mids.flatMap((u) => [[f, u - 0.62, u + 0.62, 8.95, 10.45, 0, 0.1, 0xa3a29d], [f, u - 0.62, u + 0.62, 12.35, 13.75, 0, 0.1, 0xa3a29d], ...[7.05, 10.45, 13.75, 18.75].map((y) => [f, u - 0.7, u + 0.7, y, y + 0.14, 0, 0.18, 0xcfccc4])]),
      [f, 0, wide, -0.8, 0.62, 0, 0.36, 0xcdc3b0], [f, 0, wide, 0.62, 0.76, 0, 0.4, 0x8f979c], [f, 0, wide, 5.75, 6.2 + d, 0, 0.32, GREY], [f, -0.1, wide + 0.1, 6.2 + d, 6.5 + d, 0, 0.6, CORN], [f, 0, wide, 6.5 + d, 6.66 + d, 0, 0.32, GREY],
      [f, 0, wide, 17.1, 17.8 + d, 0, 0.32, GREY], [f, -0.1, wide + 0.1, 17.8 + d, 18.25 + d, 0, 0.75, CORN], [f, 0, wide, 18.25 + d, 18.5 + d, 0, 0.27, GREY], [f, 0, wide, 21.4, 21.9 + d, 0, 0.27, GREY], [f, -0.1, wide + 0.1, 21.9 + d, 22.3 + d, 0, 0.7, CORN],
    ],
    sashes: mids.flatMap((u) => [[7.19, 8.95], [10.59, 12.35], [13.89, 15.4], [18.89, 20.7]].map(([a, b]) => [f, u - 0.62, u + 0.62, a, b, 0.05, 'casement'])),
    arches: mids.map((u) => [f, u - 0.62, u + 0.62, 15.4, 16.05, 0.05, 'lunette']),
  };
};
const east = bays('E', 24.13, 0.69, 3.25, 7, 0), south = bays('S', 15.5, 0.45, 2.92, 5, 0.012);
const grey = {
  name: 'acharnon-h1 grey', at: AT, seed: 23719, levels: 5, gf: 6.2, fh: 4, back: 0, first: 5, paint: DARK, slab: [0.2, GREY],
  ring: [[-22.3, -17.6, 2], [-20.4, -18.4, 2], [-20.3, -35.4, 0], [-5, -35.2, 1], [-6.3, -11.1, 1], [-21.6, -8.6, 0]],
  frames: { E: { wall: 3 }, S: { wall: 4 } },
  storeys: { 3: [[24.13, 'blind']], 4: [[15.5, 'blind']] },
  plain: [['E', 0, null, -0.8, 6.2, 0, DARK], ['S', 0, null, -0.8, 6.2, 0, DARK]],
  boxes: [...east.boxes, ...south.boxes, ['E', east.mids[3] - 1.1, east.mids[3] + 1.1, 3.75, 5.7, 0, 0.08, 0xa58f88], ['E', east.mids[3] - 0.9, east.mids[3] + 0.9, -0.5, 0.45, 0, 0.75, 0xd8d2c6], ['S', south.mids[4] - 0.9, south.mids[4] + 0.9, -0.5, 0.45, 0, 0.75, 0xd8d2c6], ['S', south.mids[4] - 0.85, south.mids[4] + 0.85, 3.82, 4.12, 0, 0.16, 0xc9ccd0]],
  rails: [['E', 0, 24.1, 22.3, 0.95, 0.4, 'bars', 0xc9c6bd], ['S', 0, 15.5, 22.31, 0.95, 0.4, 'bars', 0xc9c6bd], ['E', 6.1, 18.9, -0.1, 0.8, 4, 'bars', 0x3d3a36]],
  hedges: [['E', 6.1, 9.2, 3.5, 0.9], ['E', 10.9, 13.9, 3.5, 0.9], ['E', 14.9, 18.9, 3.5, 0.9]],
  boards: [
    ...east.mids.filter((_, k) => k !== 3).map((u) => ['E', u - 1.1, u + 1.1, 0.77, 5.7, 0.05, 'tallwin']), ['E', east.mids[3] - 0.9, east.mids[3] + 0.9, 0.45, 3.75, 0.42, 'gate'],
    ...south.mids.slice(1, 4).map((u) => ['S', u - 1, u + 1, 0.77, 5.7, 0.05, 'tallwin']), ['S', south.mids[4] - 0.9, south.mids[4] + 0.9, 0.45, 3.75, 0.42, 'gate'], ['S', south.mids[4] - 1, south.mids[4] + 1, 4.2, 5.7, 0.05, 'fan'],
    ['S', south.mids[0] - 1, south.mids[0] + 1, -0.05, 5.7, 0.42, 'garage'], ...east.sashes, ...south.sashes, ...east.arches, ...south.arches,
  ],
  pictures: { casement: [110, 156, casement], tallwin: [200, 448, tallwin], gate: [170, 312, gate], garage: [180, 517, garage], lunette: [110, 58, lunette], fan: [180, 135, (g, w, h) => { ground(g, w, h, '#7b7d7e'), lattice(g, w * 0.08, h * 0.1, w * 0.84, h * 0.6, 5, 2); }] },
  street: [['bollard', 'E', 1.6, 3.5], ['bollard', 'E', 3, 3.5]],
};

// ---- the white house with the round bays
const WHITE = 0xf1efe9, SHELL = 0xddd3ab, BLACK = 0x23262a;
const BAYS = [['a', 0, 'A', 5], ['b', 4, 'S', 6.3], ['c', 4, 'S', 13.6]], TOP = 13.5;
/** The balcony over a bay is round, and rails are straight: five chords. */
const chords = BAYS.flatMap(([name, wall, , u]) => Array.from({ length: 5 }, (_, k) => {
  const at = (i) => { const t = ((-60 + 24 * i) * Math.PI) / 180; return [u + 2.25 * Math.sin(t), -1 + 2.25 * Math.cos(t)]; };
  return [`${name}${k}`, { wall, from: at(k), to: at(k + 1) }];
}));
const column = (wide, cols, half) => [...cols.flatMap((u) => [[u - half, 'blind'], [u + half, 'flats']]), [wide, 'blind']];
const three = (wide, wall) => ({ [wall]: column(wide, wall ? [2.6, 10, 17] : [1.7, 8.3], 1.25) });
function erbil(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#a9cfdf'), f.addColorStop(0.4, '#dfe0b0'), f.addColorStop(0.55, '#a9bd55'), f.addColorStop(1, '#6f9a3c'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#c9ae72'); for (let k = 0; k < 26; k++) g.fillRect(w * (0.05 + 0.035 * k), h * (0.34 - 0.04 * (k % 3)), w * 0.03, h * 0.24);
  says(g, 'ΕΣΤΙΑΤΟΡΙΟ ΨΗΤΟΠΩΛΕΙΟ ΑΡΜΠΙΛ', w * 0.52, h * 0.17, w * 0.62, 'plain', h * 0.2, '#2b2a24');
  says(g, 'مطعم اربيل', w * 0.2, h * 0.7, w * 0.32, 'plain', h * 0.36, '#1d2418'), says(g, 'چیشتخانەی هەولێر', w * 0.72, h * 0.74, w * 0.46, 'plain', h * 0.34, '#1d2418');
}
function grill(g, w, h) {
  ground(g, w, h, '#3d86b4'), (g.fillStyle = '#c9a05a'); for (let k = 0; k < 12; k++) g.fillRect(w * (0.3 + 0.056 * k), h * (0.5 - 0.07 * (k % 3)), w * 0.05, h * 0.42);
  (g.fillStyle = '#8f3c28'), g.fillRect(0, 0, w * 0.28, h), says(g, 'GRILL', w * 0.14, h * 0.3, w * 0.25, 'plain', h * 0.24, '#f0c24a'), (g.fillStyle = '#d98b3a'), g.fillRect(w * 0.06, h * 0.55, w * 0.16, h * 0.3);
  says(g, 'ΕΣΤΙΑΤΟΡΙΟ ΨΗΤΟΠΩΛΕΙΟ', w * 0.64, h * 0.17, w * 0.66, 'plain', h * 0.17, '#f4efe0');
}
function blue(g, w, h) { ground(g, w, h, '#2f86bd'), (g.fillStyle = '#cfa763'); for (let k = 0; k < 5; k++) g.fillRect(w * 0.2 * k, h * (0.76 - 0.05 * (k % 2)), w * 0.18, h * 0.3); says(g, 'مطعم', w / 2, h * 0.25, w * 0.8, 'plain', h * 0.26, '#f6f1dc'), says(g, 'اربيل', w / 2, h * 0.53, w * 0.8, 'plain', h * 0.26, '#f3cf57'); }
function dishes(g, w, h) { ground(g, w, h, '#2a1b19'); for (let k = 0; k < 8; k++) (g.fillStyle = '#e9e4d8'), g.beginPath(), g.arc(w * (0.28 + 0.44 * (k % 2)), h * (0.12 + 0.2 * Math.floor(k / 2)), w * 0.17, 0, 7), g.fill(), (g.fillStyle = ['#c0702c', '#a33d25', '#d2a548'][k % 3]), g.beginPath(), g.arc(w * (0.28 + 0.44 * (k % 2)), h * (0.12 + 0.2 * Math.floor(k / 2)), w * 0.11, 0, 7), g.fill(); (g.fillStyle = '#b21f26'), g.fillRect(0, h * 0.86, w, h * 0.14); }
function kebab(g, w, h) { ground(g, w, h, '#dcd8cd'), (g.fillStyle = '#b9692c'), g.beginPath(), g.moveTo(w * 0.2, h * 0.1), g.lineTo(w * 0.8, h * 0.1), g.lineTo(w * 0.62, h * 0.8), g.lineTo(w * 0.38, h * 0.8), g.fill(), (g.fillStyle = '#7f3d1b'); for (let k = 0; k < 8; k++) g.fillRect(w * (0.24 + 0.02 * k), h * (0.15 + 0.08 * k), w * (0.52 - 0.04 * k), 4); (g.fillStyle = '#77736c'), g.fillRect(w * 0.47, h * 0.03, w * 0.06, h * 0.94); }
function barred(g, w, h) { ground(g, w, h, '#8a8c88'), (g.fillStyle = '#23272a'), g.fillRect(6, 6, w - 12, h * 0.2), (g.fillStyle = '#4d5355'), g.fillRect(6, h * 0.23, w - 12, h * 0.47), (g.fillStyle = '#b9bcb6'); for (let x = 12; x < w - 8; x += 15) g.fillRect(x, h * 0.23, 4, h * 0.47); g.fillRect(6, h * 0.45, w - 12, 5), (g.fillStyle = '#2d2c2a'), g.fillRect(0, h * 0.71, w, h * 0.29); }
function glassdoor(g, w, h) { ground(g, w, h, '#4b4e4d'), (g.fillStyle = '#1c2224'), g.fillRect(8, 8, w * 0.5 - 12, h - 20), g.fillRect(w * 0.5 + 4, 8, w * 0.5 - 12, h - 20), (g.fillStyle = 'rgba(190,210,215,.14)'), g.fillRect(w * 0.6, 8, w * 0.16, h - 20), (g.fillStyle = '#b3232b'), g.fillRect(w * 0.24, h * 0.07, w * 0.52, h * 0.07), g.fillRect(w * 0.24, h * 0.58, w * 0.52, h * 0.07); }
function red(g, w, h) { ground(g, w, h, '#9e2a26'), (g.fillStyle = '#d9b77a'), g.fillRect(6, 6, w - 12, 3), g.fillRect(6, h - 9, w - 12, 3); for (let k = 0; k < 7; k++) for (const s of [0.04, 0.72]) (g.fillStyle = k % 2 ? '#e8d9b8' : '#c98436'), g.beginPath(), g.arc(w * (s + 0.036 * k), h * 0.5, h * 0.2, 0, 7), g.fill(); says(g, 'مطعم', w * 0.5, h * 0.33, w * 0.3, 'plain', h * 0.42, '#f5e6c0'), says(g, 'ΕΣΤΙΑΤΟΡΙΟ', w * 0.5, h * 0.72, w * 0.32, 'plain', h * 0.26, '#f5e6c0'); }
const white = {
  name: 'acharnon-h1 white', at: AT, seed: 13134, levels: 4, gf: 5.7, fh: 3.9, back: 0, first: 1, paint: WHITE, slab: [0.2, 0xe9e6dd], worn: 0,
  flats: { rail: 'ornate', iron: BLACK, cloth: false },
  ring: [[11.4, 14.8, 1], [11.8, 4.9, 1], [12.14, 3.93, 1], [12.93, 3.14, 1], [14.25, 2.9, 1], [33.5, 6.1, 2], [31.4, 15.9, 0]],
  frames: { A: { wall: 0 }, P: { wall: 1 }, Q: { wall: 2 }, R: { wall: 3 }, S: { wall: 4 }, ...Object.fromEntries(chords) },
  storeys: { ...three(9.91, 0), 1: [[1.03, 'blind']], 2: [[1.12, 'blind']], 3: [[1.35, 'blind']], ...three(19.52, 4) },
  plain: ['A', 'P', 'Q', 'R', 'S'].map((f) => [f, 0, null, -0.8, 5.7, 0, WHITE, 0.1]),
  rounds: [
    ...BAYS.flatMap(([, , f, u]) => [
      [f, u, -1, 1.35, 4.75, 5.15, SHELL, -42, 42], [f, u, -1, 1.7, 5.15, 5.6, SHELL, -53, 53], [f, u, -1, 2, 5.6, TOP - 0.16, WHITE, -60, 60], [f, u, -1, 2.35, TOP - 0.16, TOP, 0xe9e6dd, -64, 64],
      [f, u, -1, 2.03, 6.7, 8.8, 0, -46, 46, BIG, 3, OFFICE, 1], [f, u, -1, 2.03, 10.5, 12.6, 0, -46, 46, BIG, 3, OFFICE, 2], [f, u, -1, 2.1, 9.35, 9.55, 0xd6d2c6, -60, 60],
    ]),
    ['Q', 0.56, -2.08, 3.35, 17.4, 17.72, 0xdedbd2, -57, 47],
  ],
  panes: [
    ...BAYS.map(([, , f, u]) => [f, u - 0.8, u + 0.8, TOP + 0.02, 16.3, 0.05, WINDOW, 0, 1, 3]),
    ['A', 0.5, 2.4, 3.65, 4.6, 0.05, WINDOW, 0, 1, 0], ['A', 0.7, 3, 0.7, 2.7, 0.05, BIG, CAFE], ['A', 4.3, 6.1, 0, 2.7, 0.05, DOOR], ['A', 6.6, 8.6, 0.9, 2.6, 0.05, BIG, CAFE],
    ['S', 3.7, 5.6, 0.5, 2.7, 0.05, BIG, CAFE], ['S', 6.5, 8, 0, 2.7, 0.05, DOOR], ['S', 0.8, 2.8, 0.5, 2.7, 0.05, BIG, CAFE], ['S', 10, 11.6, 0, 4.4, 0.05, DOOR],
  ],
  boxes: [
    ['A', 0, 9.91, 17.4, 17.7, 0, 1.25, 0xdedbd2], ['S', 0, 19.52, 17.4, 17.71, 0, 1.25, 0xdedbd2],
    ...[['A', 9.91], ['S', 19.52]].map(([f, z]) => [f, 0, z, -0.8, 0.5, 0, 0.07, 0xd2cec3]), ['A', 9, 9.8, 0.2, 0.85, 0, 0.35, 0xd6d6d0],
    ...[0.2, 9.35].map((u) => ['S', u, u + 0.09, -0.2, 2.65, 2.2, 2.29, 0xa3252c]), ['S', 11.9, 12.6, 0, 5, 0, 0.08, 0xefece4],
  ],
  cloths: [['A', 0.1, 5.1, 3.4, 1.9, 1.1, 0xc99a83, 0.25], ['A', 5.15, 9.85, 3.4, 1.9, 1.2, 0xc99a83, 0.25], ['S', 0.2, 9.4, 3.4, 2.3, 0.7, 0x7d1c24, 0.3]],
  boards: [
    ['A', 3.4, 9.6, 3.45, 4.65, 0.08, 'erbil', 0.25], ['S', 15.2, 18.6, 3.4, 4.65, 0.1, 'grill', 0.25], ['S', 1.7, 9.2, 3.45, 4.3, 0.12, 'red', 0.25],
    ['Q', 0.02, 1.1, 3.4, 4.8, 0.06, 'blue', 0.25], ['R', 0.1, 1.25, 3.4, 4.8, 0.06, 'blue', 0.25],
    ['Q', 0.08, 1.04, 1.2, 3.2, 0.05, 'dishes', 0.15], ['R', 0.25, 1.1, 1, 3.3, 0.05, 'kebab'],
    ['S', 13, 15, 0.1, 4.35, 0.06, 'barred'], ['S', 15.9, 17.7, 0, 2.95, 0.06, 'glassdoor', 0.1],
  ],
  rails: chords.map(([f]) => [f, 0, 0.935, TOP, 0.95, 0, 'ornate', BLACK]),
  pictures: { erbil: [640, 124, erbil], grill: [340, 125, grill], red: [660, 75, red], blue: [110, 143, blue], dishes: [96, 200, dishes], kebab: [85, 230, kebab], barred: [170, 361, barred], glassdoor: [170, 279, glassdoor] },
  street: [['mulberry', 'S', 11, 3.7, 1], ['mulberry', 'S', 5.5, 3.7, 1], ['planter', 'S', 9.6, 1.6], ['planter', 'S', 12.4, 0.8]],
  glows: [['A', 5, 1.4, 3.4, 2.6, 2.2, 1.2], ['S', 6, 1.6, 3.2, 2.8, 2, 1], ['S', 16.8, 1.2, 2.4, 1.8, 2.2, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_20': { 13134: white, 23719: grey }, '15_21': { 19229: shut } };
