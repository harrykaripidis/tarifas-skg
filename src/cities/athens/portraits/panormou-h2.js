// The church on Πανόρμου. Measured on Mapillary 3177411072481702 and 750588166221011 (July 2022), 395988235418118 (April 2022), 682132142834349 (March 2022, the north side) and 271290515027151 (January 2022, the south side).
// Nothing may rise more than 5 m above the ring, so the dome is lower than the real one (18 m) and the bell tower (23 m) is missing: both are whole in with-tower.mjs beside the draft.
import { ground } from './draw.js';

const AT = [2086, -1491];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const STONE = 0xab9580, TILE = 0x9a5a40, CREAM = 0xc9b48c, MARBLE = 0xd9d6cd;

const stones = (g, x, y, w, h, m, seed = 7) => {
  const r = dice(seed), row = m * 0.26; g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.fillStyle = '#94836f'), g.fillRect(x, y, w, h);
  for (let b = y; b < y + h; b += row) for (let a = x - m * 0.5 * r(); a < x + w;) { const l = m * (0.28 + 0.45 * r()); (g.fillStyle = ['#bd9c86', '#b08c78', '#c9b69c', '#c2a78e', '#a58673', '#d3c4ab', '#b09c86'][Math.floor(r() * 7)]), g.fillRect(a, b, l - 1.2, row - 1.2), (a += l); }
  g.restore();
};
/** Windows side by side under round arches of brick; each: [left, width, foot, top of the arch] in metres. */
const arched = (g, m, H, list, glass = '#23282b') => {
  const Y = (y) => (H - y) * m, form = (u, a, y0, y1, e) => { g.beginPath(), g.moveTo((u - e) * m, Y(y0)), g.lineTo((u - e) * m, Y(y1 - a / 2)), g.arc((u + a / 2) * m, Y(y1 - a / 2), (a / 2 + e) * m, Math.PI, 0), g.lineTo((u + a + e) * m, Y(y0)), g.closePath(); };
  for (const [u, a, , y1] of list) {
    const c = (u + a / 2) * m, b = Y(y1 - a / 2);
    for (let k = 0; k < 11; k++) (g.strokeStyle = k % 2 ? '#d9bd86' : '#8e4937'), (g.lineWidth = 0.27 * m), g.beginPath(), g.arc(c, b, (a / 2 + 0.17) * m, Math.PI * (1 + k / 11), Math.PI * (1 + (k + 1) / 11)), g.stroke();
  }
  for (const [u, a, y0, y1] of list) { form(u, a, y0, y1, 0), (g.fillStyle = glass), g.fill(), (g.strokeStyle = '#ddd5c4'), (g.lineWidth = Math.max(1.2, 0.07 * m)), g.stroke(), (g.fillStyle = '#d9d2c3'), g.fillRect((u - 0.1) * m, Y(y0), (a + 0.2) * m, 0.12 * m); }
};
const wall = (wide, H, what) => (g, w, h) => { const m = w / wide; stones(g, 0, 0, w, h, m, 11 + Math.round(wide)), what && what(g, m, H, w, h); };
const base = (g, m, H, w, high) => ((g.fillStyle = '#d6d3ca'), g.fillRect(0, (H - high) * m, w, high * m + 2));

const front = wall(20.2, 9.3, (g, m, H, w) => {
  base(g, m, H, w, 0.75), arched(g, m, H, [[1.75, 0.68, 6.2, 7.9], [2.6, 0.68, 6.2, 7.9]]), arched(g, m, H, [[16.65, 0.68, 6.2, 7.9], [17.5, 0.68, 6.2, 7.9]]), arched(g, m, H, [[2.35, 0.75, 1.8, 3.5]]), arched(g, m, H, [[17.3, 0.75, 1.8, 3.5]]);
});
const triple = wall(3.8, 4.4, (g, m, H) => arched(g, m, H, [[0.6, 0.72, 0.4, 2.55], [2.45, 0.72, 0.4, 2.55], [1.5, 0.8, 0.4, 3.75]]));
const PORCH = 10.3, BAYS = [[1.05, 2.3], [3.95, 2.3], [6.9, 2.3]];
const arches = (g, w, h) => {
  const m = w / PORCH; stones(g, 0, 0, w, h, m, 5); (g.fillStyle = 'rgba(120,92,72,.45)'), g.fillRect(0, 0, w, h);
  for (const [u, a] of BAYS) {
    const c = (u + a / 2) * m, R = (a / 2) * m, y = h - 0.55 * m;
    for (let k = 0; k < 21; k++) (g.strokeStyle = k % 2 ? '#d6b27e' : '#96513d'), (g.lineWidth = 0.36 * m), g.beginPath(), g.arc(c, y, R + 0.17 * m, Math.PI * (1 + k / 21), Math.PI * (1 + (k + 1) / 21)), g.stroke();
    g.beginPath(), g.arc(c, y, R, Math.PI, 0), g.lineTo(c + R, h), g.lineTo(c - R, h), g.closePath(), (g.fillStyle = '#2c2620'), g.fill();
    (g.fillStyle = '#5b4a2e'), g.beginPath(), g.arc(c, h, R * 0.82, Math.PI, 0), g.fill(), (g.fillStyle = '#4a3528'), g.beginPath(), g.ellipse(c, h, R * 0.3, R * 0.55, 0, Math.PI, 0), g.fill();
  }
  (g.fillStyle = '#dcd8cf'); for (const u of [3.65, 6.57]) g.fillRect((u - 0.33) * m, h - 0.5 * m, 0.66 * m, 0.5 * m);
};
const inner = (g, w, h) => {
  const m = w / 8.5; ground(g, w, h, '#cfccc4');
  for (const [u, a, col] of [[0.6, 1.25, '#6e2a20'], [3.45, 1.55, '#1b1513'], [6.3, 1.2, '#6e2a20']]) (g.fillStyle = '#b9b3a6'), g.fillRect((u - 0.1) * m, 0, (a + 0.2) * m, h), (g.fillStyle = col), g.fillRect(u * m, 0.1 * m, a * m, h);
  (g.fillStyle = '#6e2a20'), g.fillRect(3.45 * m, 0.1 * m, 0.4 * m, h);
  for (const u of [2.35, 5.45, 7.75]) (g.fillStyle = '#5a3a24'), g.fillRect(u * m, 0.75 * m, 0.5 * m, 0.62 * m), (g.fillStyle = '#d8c79c'), g.fillRect((u + 0.08) * m, 0.83 * m, 0.34 * m, 0.46 * m);
};
const north = wall(29.8, 9.3, (g, m, H, w) => {
  base(g, m, H, w, 0.35);
  for (const [u, y] of [[6, 5], [19.4, 4.9], [24.2, 6.3]]) arched(g, m, H, [[u, 0.62, y, y + 1.55], [u + 0.8, 0.62, y, y + 1.55]]);
  for (const u of [6.5, 19.8, 24.4]) arched(g, m, H, [[u, 0.65, 1.9, 3.4]]);
  const c = 13.5 * m, Y = (y) => (H - y) * m;
  (g.fillStyle = '#9a5a40'), g.beginPath(), g.moveTo(c - 2 * m, Y(5)), g.lineTo(c, Y(5.95)), g.lineTo(c + 2 * m, Y(5)), g.lineTo(c + 2 * m, Y(4.8)), g.lineTo(c - 2 * m, Y(4.8)), g.fill();
  arched(g, m, H, [[12.35, 2.3, 3.2, 4.75]], '#b08a35'), (g.fillStyle = '#4b3a30'), g.beginPath(), g.ellipse(c, Y(3.3), 0.4 * m, 0.9 * m, 0, Math.PI, 0), g.fill();
  (g.fillStyle = '#d9d6cd'), g.fillRect(c - 1.5 * m, Y(3.3), 3 * m, 3 * m), (g.fillStyle = '#4e211a'), g.fillRect(c - 0.95 * m, Y(3.05), 1.9 * m, 2.7 * m);
  (g.fillStyle = '#d9d6cd'), g.fillRect(2.4 * m, Y(3.4), 1.2 * m, 2.4 * m), (g.fillStyle = '#3a2620'), g.fillRect(2.6 * m, Y(3.2), 0.8 * m, 2.2 * m);
});
const south = wall(9.6, 9.3, (g, m, H, w) => { base(g, m, H, w, 1.2), arched(g, m, H, [[1.4, 2, 1.2, 4.9], [4, 2, 1.2, 4.9], [6.6, 2, 1.2, 4.9]], '#4a3326'); (g.fillStyle = '#7d4a2c'); for (const u of [1.8, 4.4, 7]) g.fillRect(u * m, (H - 3.4) * m, 1.2 * m, 2.2 * m); });
const greek = (g, w, h) => { for (let k = 0; k < 9; k++) (g.fillStyle = k % 2 ? '#e8ebee' : '#1f55a5'), g.fillRect((w * k) / 9, 0, w / 9 + 1, h); (g.fillStyle = '#1f55a5'), g.fillRect(0, 0, w * 0.55, h * 0.4), (g.fillStyle = '#e8ebee'), g.fillRect(w * 0.22, 0, w * 0.11, h * 0.4), g.fillRect(0, h * 0.17, w * 0.55, h * 0.06); };

// Cloths only fall away from a frame, so a ridge that runs into the house needs two frames back to back along it.
const frames = {}, boxes = [], cloths = [], boards = [];
const gable = (id, on, n, c, half, y, rise, back, out = 0.35) => {
  frames[`${id}l`] = { wall: n, from: [c, back], to: [c, out] }, frames[`${id}r`] = { wall: n, from: [c, out], to: [c, back] };
  const long = out - back, over = half + 0.3, fall = (rise * over) / half;
  for (const s of ['l', 'r']) cloths.push([id + s, 0, long, y + rise + 0.16, over, fall, TILE], [id + s, 0, long, y + rise + 0.04, over - 0.05, fall, CREAM]);
  const rows = Math.max(2, Math.round(rise / 0.22)), high = rise / rows;
  for (let k = 0; k < rows; k++) { const a = half * (1 - (k + 0.75) / rows); boxes.push([on, c - a, c + a, y + k * high, y + (k + 1) * high, out - 0.7, out - 0.35, STONE]), boards.push([on, c - a, c + a, y + k * high, y + (k + 1) * high, out - 0.3, 'panh course']); }
};
gable('nave', 'W', 5, 9.75, 5.15, 11, 2, -29);
gable('cross', 'N', 6, 13.5, 4.95, 11.2, 1.5, -19);
gable('west', 'N', 6, 25.6, 4.2, 9.3, 1.1, -4.6);
[[6.8, 1.8], [10.1, 1.5], [13.45, 1.85]].forEach(([c, half], k) => gable(`bay${k}`, 'W', 5, c, half, 5.55, 0.5, 0, 2.85));

const church = {
  name: 'panormou-h2 church', at: AT, seed: 25136, levels: 3, gf: 4.5, fh: 2.4, back: 0, first: 9, sun: false, paint: STONE, slab: [0.15, CREAM],
  ring: [[26.6, 11.8, 1], [18.2, 9.9, 2], [17.7, 12.1, 1], [8.4, 10, 2], [9, 7.1, 1], [-1.4, 4.8, 1], [3.1, -14.9, 1], [32.1, -7.7, 1], [31.3, -4.1, 2], [30.3, -4.3, 1], [29.7, -1.6, 2], [30.7, -1.2, 2], [31.5, -0.2, 1], [31.8, 0.9, 1], [31.8, 2.4, 1], [31.5, 3.4, 1], [30.6, 4.3, 2], [29.3, 4.7, 2], [28.3, 4.6, 1]],
  frames: { W: { wall: 5 }, N: { wall: 6 }, S0: { wall: 0 }, S2: { wall: 2 }, S4: { wall: 4 }, E7: { wall: 7 }, E18: { wall: 18 },
    PN: { wall: 5, from: [5, 0], to: [5, 2.5] }, PS: { wall: 5, from: [15.3, 2.5], to: [15.3, 0] },
    aisle: { wall: 5, from: [0, -4.1], to: [20.2, -4.1] }, ...frames },
  storeys: { 0: [[8.57, 'blind']], 1: [[2.26, 'blind']], 2: [[9.62, 'blind']], 3: [[2.99, 'blind']], 4: [[10.64, 'blind']], 5: [[20.21, 'blind']], 6: [[29.82, 'blind']], 7: [[3.71, 'blind']], 9: [[2.79, 'blind']], 12: [[1.13, 'blind']], 13: [[1.52, 'blind']], 14: [[1.07, 'blind']], 15: [[1.19, 'blind']], 18: [[7.47, 'blind']] },
  plain: ['W', 'N', 'S0', 'S2', 'S4', 'E7', 'E18'].map((f) => [f, 0, null, -0.8, 4.5, 0, STONE]),
  boxes: [
    ['W', 4.6, 14.9, 9.3, 11, -28.5, 0, STONE], ['N', 8.55, 18.45, 9.3, 11.2, -18.5, 0, STONE],
    ['W', 5, 15.3, -0.8, 1, 0, 2.7, MARBLE], ['W', 5, 5.95, 1, 3.2, 0, 2.5, STONE], ['W', 14.35, 15.3, 1, 3.2, 0, 2.5, STONE], ['W', 5, 15.3, 3.2, 5.55, 0, 2.5, STONE],
    ...[0, 1, 2, 3, 4].map((k) => ['W', 5.5, 14.8, -0.8, 0.83 - 0.167 * k, 2.7 + 0.4 * k, 3.1 + 0.4 * k, k % 2 ? 0xcfccc3 : 0xdedbd2]),
    ...[5, 14.8].flatMap((u) => [['W', u, u + 0.5, -0.8, 1.35, 2.7, 3.7, MARBLE], ['W', u, u + 0.5, -0.8, 0.85, 3.7, 4.9, MARBLE]]),
    ['W', 9.69, 9.81, 13.1, 14.1, 0.1, 0.2, 0xe4e0d6], ['W', 9.42, 10.08, 13.65, 13.77, 0.1, 0.2, 0xe4e0d6],
    ...boxes,
  ],
  rounds: [
    ['W', 9.75, -16.2, 4.7, 11, 13.1, STONE], ['W', 9.75, -16.2, 5, 13.1, 13.3, TILE], ['W', 9.75, -16.2, 4.2, 13.3, 13.65, TILE], ['W', 9.75, -16.2, 3, 13.65, 13.95, TILE], ['W', 9.75, -16.2, 1.5, 13.95, 14.15, TILE],
    ...[8.65, 11.57].flatMap((u) => [['W', u, 2.2, 0.19, 1, 2.95, 0xe2dfd7], ['W', u, 2.2, 0.3, 2.85, 3.2, 0xe2dfd7], ['W', u, 2.2, 0.27, 1, 1.15, 0xe2dfd7]]),
    ['W', 5.3, 5.4, 0.05, 0, 6.6, 0xb9bbb9],
  ],
  cloths: [
    ['aisle', -0.3, 4.6, 10.4, 4.5, 1.05, TILE], ['aisle', 14.9, 20.5, 10.4, 4.5, 1.05, TILE],
    ['N', 0, 8.5, 9.62, 0.4, 0.2, TILE], ['N', 18.5, 21.6, 9.62, 0.4, 0.2, TILE], ['S2', 0, 9.6, 9.62, 0.4, 0.2, TILE], ['S0', 0, 8.5, 9.62, 0.4, 0.2, TILE], ['S4', 0, 10.6, 9.62, 0.4, 0.2, TILE],
    ...cloths,
  ],
  boards: [
    ['W', 0, 20.2, 0, 9.3, 0.04, 'panh front'], ['W', 4.6, 14.9, 9.3, 11, 0.04, 'panh stone'], ['W', 7.9, 11.7, 7.1, 11.5, 0.07, 'panh triple'],
    ['W', 5, 15.3, 3.2, 5.6, 2.55, 'panh arches'], ['W', 5.95, 14.35, 1, 3.2, 0.09, 'panh inner'], ['W', 5, 5.95, 1, 3.2, 2.55, 'panh pier'], ['W', 14.35, 15.3, 1, 3.2, 2.55, 'panh pier'],
    ['N', 0, 29.8, 0, 9.3, 0.04, 'panh north'], ['N', 8.55, 18.45, 9.3, 11.2, 0.04, 'panh stone'], ['N', 11.7, 15.3, 6.9, 11.1, 0.07, 'panh triple'],
    ['S0', 0, 8.57, 0, 9.3, 0.04, 'panh wall'], ['S2', 0, 9.62, 0, 9.3, 0.04, 'panh south'], ['S4', 0, 10.64, 0, 9.3, 0.04, 'panh wall'], ['E18', 0, 7.47, 0, 9.3, 0.04, 'panh wall'],
    ['W', 5.36, 5.8, 4.4, 5.9, 5.47, 'panh greek'],
    ...['PN', 'PS'].flatMap((f) => [[f, 0, 1.25, 1, 3.3, 0.04, 'panh pier'], [f, 1.25, 2.5, 1, 3.3, 0.04, 'panh pier'], [f, 0, 1.25, 3.3, 5.55, 0.04, 'panh pier'], [f, 1.25, 2.5, 3.3, 5.55, 0.04, 'panh pier']]),
    ...boards,
  ],
  pictures: {
    'panh front': [690, 318, front], 'panh stone': [350, 60, wall(10.3, 1.7)], 'panh triple': [228, 264, triple], 'panh course': [360, 9, wall(10, 0.25)], 'panh arches': [515, 120, arches], 'panh inner': [420, 110, inner], 'panh pier': [48, 110, wall(0.95, 2.2)],
    'panh north': [690, 215, north], 'panh wall': [258, 279, wall(8.6, 9.3)], 'panh south': [336, 326, south], 'panh greek': [40, 130, greek],
  },
  street: [
    ['clear', 'W', 15.9, 11.2, 1.5, 'tree'], ['clear', 'N', 3.9, 9.6, 1.5, 'tree'],
    ['orange', 'W', 23.3, 0.9, 1.1], ['orange', 'W', 24.8, 6.6, 1.2], ['plane', 'W', 30.5, 7.6, 1.1], ['plane', 'W', 38, 7.6, 1.1], ['orange', 'W', -1.8, 1.6, 1], ['mulberry', 'N', 3.5, 6.5, 1.1],
    ['planter', 'W', 2.4, 1], ['bush', 'W', 3.9, 1.6, 0.8], ['bush', 'W', 16.4, 1.3, 0.7], ['bench', 'W', 31, -2.4],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '26_21': { 25136: church } };
