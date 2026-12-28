// The tower at the head of Μεσογείων with its podium. Measured on Mapillary 537430811460571 and 2319390498219398 (May 2022), 402235335140214, 1036086780395320, 120791014034461, 171511558775328 and 3693548927558571 (July 2022), 123558110215521 (December 2021).
// The tower itself is a landmark of the game (towers in tools/famous.mjs), 103 m over the whole ring of the map. This is only a skin 0.35 m before its lower floors, ending under its white band at 9.8 m.
// Two photographs crossed put the real north wall 7.4 m further back and the tower on the western part alone: the bays here are stretched to the landmark's walls instead.
import { BIG, OFFICE, ground, plate, says } from './draw.js';

const AT = [2284, -1028];
const PIER = 0xd3cec4, BAND = 0x8f8d90, FRIEZE = 0x625f6a, PANEL = 0x5a5152, WHITE = 0xdcdad6, STEEL = 0xb4b7bd;
const GF = 9, FH = 0.7, ROOF = 9.7, N = 21.1;

const roller = (g, w, h) => { ground(g, w, h, '#77727a'); g.fillStyle = '#59555d'; for (let y = 3; y < h; y += 6) g.fillRect(0, y, w, 2); g.fillStyle = '#a5a2a8'; g.fillRect(w / 2 - 4, 0, 8, h); };
const glass = (g, x, y, w, h, a = '#4a5560', b = '#1d2329') => { const f = g.createLinearGradient(x, y, x + w * 0.5, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
function bank(g, w, h) {
  ground(g, w, h, '#a9a8ad');
  for (const [x, b, note] of [[0.02, 0.2, '#e8ecef'], [0.24, 0.16, 0], [0.42, 0.16, 0], [0.61, 0.37, '#2c5fa0']]) {
    glass(g, w * x, h * 0.05, w * b, h * 0.9);
    if (note) (g.fillStyle = note), g.fillRect(w * (x + b * 0.2), h * 0.22, w * b * 0.55, h * 0.42), (g.fillStyle = '#b9c6d2'), g.fillRect(w * (x + b * 0.25), h * 0.5, w * b * 0.45, h * 0.05);
  }
  g.fillStyle = '#d5d6d8'; g.fillRect(w * 0.405, h * 0.05, 5, h * 0.95), g.fillRect(w * 0.385, h * 0.45, 4, h * 0.2), g.fillRect(w * 0.43, h * 0.45, 4, h * 0.2);
}
function cafe(g, w, h) {
  ground(g, w, h, '#1f1b1a'); for (let k = 0; k < 4; k++) glass(g, w * (0.015 + 0.247 * k), h * 0.05, w * 0.23, h * 0.9, '#4b3c30', '#15120f');
  g.fillStyle = '#e8b873'; for (let k = 0; k < 7; k++) g.beginPath(), g.arc(w * (0.1 + 0.13 * k), h * 0.2, 5, 0, 7), g.fill();
  g.fillStyle = '#6d4a30'; g.fillRect(w * 0.3, h * 0.6, w * 0.6, h * 0.12);
}
function redband(g, w, h) {
  ground(g, w, h, '#c3221f'); g.fillStyle = '#e6b52c'; g.fillRect(0, h - 4, w, 4);
  says(g, 'DISCOUNT', w * 0.23, h * 0.5, w * 0.34, 'plain', h * 0.6, '#f0b92f', 800), says(g, 'SUPER MARKET', w * 0.73, h * 0.5, w * 0.44, 'plain', h * 0.62, '#f7f3ee', 800);
}
function market(g, w, h) {
  ground(g, w, h, '#2f7f5c'); const b = w / 6;
  for (let k = 0; k < 6; k++) {
    const x = k * b + 5, a = b - 10;
    if (k === 2) { // the way in
      glass(g, x, h * 0.04, a, h * 0.96, '#6f8280', '#20292a'); g.fillStyle = '#cfd6d2'; g.fillRect(x + a / 2 - 3, h * 0.04, 6, h); continue;
    }
    if (k === 0 || k === 3) {
      g.fillStyle = k ? '#e9ece6' : '#138a4e'; g.fillRect(x, h * 0.06, a, h * 0.88);
      for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) (g.fillStyle = k ? ['#c8372d', '#3d9a55', '#e2b13a'][(r + c) % 3] : '#e8efe6'), g.fillRect(x + a * (0.12 + 0.42 * c), h * (0.14 + 0.2 * r), a * 0.32, h * (k ? 0.12 : 0.05));
      continue;
    }
    g.fillStyle = '#5fae3c'; g.fillRect(x, h * 0.06, a, h * 0.88);
    for (let q = 0; q < 6; q++) (g.fillStyle = ['#d8402f', '#e9c93d', '#e98a2b', '#2f7f35'][(q + k) % 4]), g.beginPath(), g.ellipse(x + a * (0.28 + 0.42 * (q % 2)), h * (0.3 + 0.2 * (q >> 1)), a * 0.2, h * 0.09, 0.5 * q, 0, 7), g.fill();
  }
}
const lightbox = (g, w, h) => { ground(g, w, h, '#e7b92f'); g.fillStyle = '#16854b'; g.fillRect(w * 0.09, h * 0.09, w * 0.82, h * 0.82); says(g, 'B', w / 2, h * 0.42, w * 0.6, 'plain', h * 0.55, '#f4f3ea', 800), says(g, 'BAZAAR', w / 2, h * 0.78, w * 0.7, 'plain', h * 0.17, '#f4f3ea', 800); };
function chemist(g, w, h) {
  ground(g, w, h, '#2d3033'); for (let k = 0; k < 5; k++) glass(g, w * (0.01 + 0.2 * k), h * 0.03, w * 0.18, h * 0.94, '#53616a', '#191d20');
  for (let k = 0; k < 14; k++) (g.fillStyle = ['#2d8fc4', '#e6e8e8', '#c98a8a'][k % 3]), g.fillRect(w * (0.03 + 0.068 * k), h * (0.25 + 0.17 * (k % 3)), w * 0.035, h * 0.13);
}
function toys(g, w, h) { // its name cannot be read for certain
  ground(g, w, h, '#4d2a78'); for (let k = 0; k < 11; k++) (g.strokeStyle = ['#ef8a2a', '#e2476b', '#49a7dc', '#f0c738'][k % 4]), (g.lineWidth = 6), g.beginPath(), g.arc(w * (0.12 + 0.075 * k), h * 0.5, h * 0.22, 0.6 * k, 0.6 * k + 4.6), g.stroke();
}
function posterDark(g, w, h) {
  ground(g, w, h, '#1d1a1c'), says(g, 'FILORGA', w / 2, h * 0.2, w * 0.6, 'plain', h * 0.13, '#e9e6e2');
  for (let k = 0; k < 6; k++) (g.fillStyle = k % 2 ? '#8f8b8c' : '#d9d5d2'), g.fillRect(w * (0.3 + 0.07 * k), h * (0.52 + 0.05 * (k % 3)), w * 0.05, h * (0.36 - 0.05 * (k % 3)));
}
function posterPale(g, w, h) { // the photograph shows a face: here only its colours
  const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#2b2426'), f.addColorStop(0.4, '#6d5550'), f.addColorStop(0.65, '#d8b5a4'), f.addColorStop(1, '#4a3733'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  g.fillStyle = '#e8e2de'; g.fillRect(w * 0.08, h * 0.3, w * 0.2, h * 0.05), g.fillRect(w * 0.08, h * 0.5, w * 0.16, h * 0.03), g.fillRect(w * 0.08, h * 0.58, w * 0.18, h * 0.03);
}
function louvre(g, w, h) { ground(g, w, h, '#47464a'); g.fillStyle = '#b9b8b6'; for (let y = 2; y < h; y += 7) g.fillRect(0, y, w, 3.5); g.fillStyle = '#d5d5d3'; for (let k = 0; k <= 3; k++) g.fillRect((w * k) / 3 - 3, 0, 6, h); }
const greenish = (g, w, h) => { glass(g, 0, 0, w, h, '#6f9a8c', '#2c4a45'); g.fillStyle = 'rgba(225,240,232,.45)'; for (const y of [0.3, 0.55, 0.8]) g.fillRect(0, h * y, w, h * 0.07); };
const cross = (g, w, h) => { ground(g, w, h, '#101512'); g.fillStyle = '#25c45c'; g.fillRect(w * 0.33, h * 0.04, w * 0.34, h * 0.92), g.fillRect(w * 0.04, h * 0.33, w * 0.92, h * 0.34); g.fillStyle = '#10261a'; g.fillRect(w * 0.4, h * 0.11, w * 0.2, h * 0.78), g.fillRect(w * 0.11, h * 0.4, w * 0.78, h * 0.2); };

const pitch = (N - 1) / 3;
/** The bays under the tower: [front, from, to]. */
const feet = [0, 1, 2].map((k) => ['N', 1 + pitch * k, pitch * (k + 1)]).concat([['E', 0.9, 6.9], ['E', 7.9, 13.86]]);
const piers = [0, 1, 2, 3].map((k) => ['N', pitch * k, pitch * k + 1]).concat([['E', 0, 0.9], ['E', 6.9, 7.9], ['E', 13.86, 14.84]]).map(([f, a, b]) => [f, a, b, -0.8, ROOF, 0, 0.45, PIER]);
const foot = feet.flatMap(([f, a, b]) => [
  [f, a, b, 2.1, 3, 0, 0.55, BAND], [f, a, b, 4.5, 5.8, 0, 0.12, PANEL], [f, a, b, 7.3, 8.2, 0, 0.12, PANEL], [f, a, b, 8.2, 9.4, 0, 0.4, FRIEZE],
  [f, (a + b) / 2 - 0.06, (a + b) / 2 + 0.06, 3, 8.2, 0, 0.16, STEEL], [f, a, b, 5.8, 5.88, 0, 0.18, STEEL],
]);

/** The podium: frame, length, distance of its uprights. */
const low = [['P2', 8.19, 2.73], ['P3', 43.4, 3.29], ['P4', 29.3, 3.25], ['P5', 58.4, 3.24]];
const podium = low.flatMap(([f, wide, d]) => {
  const out = [[f, 0, wide, 5, 6.1, 0, 0.08, PANEL], [f, 0, wide, 7.9, 9.35, 0, 0.08, PANEL], [f, 0, wide, 9.35, 9.45, 0, 0.16, WHITE], [f, 0, wide, 6.1, 6.18, 0, 0.13, WHITE]];
  for (let u = 0; u <= wide + 0.1; u += d) { const c = Math.min(Math.max(u, 0.08), wide - 0.08); out.push([f, c - 0.07, c + 0.07, -0.8, 9.4, 0, 0.22, STEEL]); }
  return out;
});

// Panes of a second storey came out as bare wall, and the photographs show pale blinds behind this glass anyway: so it is painted.
const blind = (g, w, h) => { for (let k = 0; k < 2; k++) { const x = (w * k) / 2; glass(g, x, 0, w / 2, h, '#a3aeab', '#6b7776'); g.fillStyle = 'rgba(222,226,220,.35)'; g.fillRect(x, 0, w / 2, h * (k ? 0.45 : 0.62)); g.fillStyle = 'rgba(40,48,50,.25)'; for (let y = 5; y < h * 0.6; y += 8) g.fillRect(x, y, w / 2, 1.5); } g.fillStyle = '#b4b7bd'; g.fillRect(w / 2 - 3, 0, 6, h); };
const blinds = [...feet.map(([f, a, b]) => [f, a, b, 5.88, 7.3, 0.06, 'blind']), ...[['P2', 2.73, 3], ['P3', 3.29, 13]].flatMap(([f, d, n]) => Array.from({ length: n }, (_, k) => [f, d * k + 0.05, d * (k + 1) - 0.05, 6.18, 7.9, 0.06, 'blind']))];

// The tests want every part within 20 m of a corner of the ring: so the two longest walls have one more point in their middle, and P3 and P5 run on over both halves.
const RING = [[-25.07, -4.77, 1], [-5.93, -13.77, 1], [0.47, -0.37, 1], [7.87, -3.87, 1], [17.22, 15.8, 1], [26.57, 35.47, 2], [0.03, 47.97, 2], [-12.52, 21.6, 2]];
const whole = (k) => { const half = Math.hypot(RING[k + 1][0] - RING[k][0], RING[k + 1][1] - RING[k][1]); return { wall: k, from: [-half, 0], to: [half, 0] }; }; // u begins at the later point of the ring
const tower = {
  name: 'mesogion-h12 tower', at: AT, seed: 3060, levels: 2, gf: GF, fh: FH, back: 0, first: 99, paint: PANEL, slab: [0.2, 0xb8b2a8],
  ring: RING,
  frames: { N: { wall: 0 }, E: { wall: 1 }, P2: { wall: 2 }, P3: whole(3), P4: { wall: 5 }, P5: whole(6) },
  storeys: Object.fromEntries(RING.map(([x, z], k) => { const [p, q] = RING[(k + 1) % RING.length]; return [k, [[Math.hypot(p - x, q - z), 'blind']]]; })),
  plain: [['N', 0, null, -0.8, GF, 0, 0x2c282b], ['E', 0, null, -0.8, GF, 0, 0x2c282b], ...low.map(([f]) => [f, 0, null, -0.8, GF, 0, 0x5f5559])],
  panes: [
    ...feet.flatMap(([f, a, b]) => [[f, a, b, 3, 4.5, 0.05, BIG, OFFICE, 2, 1]]),
    ['P3', 0, 9.87, 0.1, 5, 0.05, BIG, OFFICE, 3, 1],
    ...[['P4', 29.25, 9], ['P5', 58.3, 18]].flatMap(([f, z, n]) => [[f, 0, z, 6.1, 7.9, 0.05, BIG, OFFICE, n, 1], [f, 0, z, 0.3, 5, 0.05, BIG, OFFICE, n, 1]]),
  ],
  boxes: [
    ...piers, ...foot, ...podium,
    ['P2', 0.02, 8.17, 2.6, 3.3, 0, 0.4, 0xb8201d], ['P3', 23.03, 43.3, 2.6, 3.3, 0, 0.4, 0xb8201d], ['P3', 16.45, 23.03, 2.6, 3.3, 0, 0.35, 0x34403c], ['P3', 9.87, 16.45, 2.6, 3.3, 0, 0.35, 0x4d2a78],
    ['P2', 1.7, 3.1, 3.7, 5.1, 0.42, 0.62, 0xe7b92f], ['P3', 20.1, 20.2, 0, 4.9, 6.05, 6.15, 0x3a3d3f],
  ],
  cloths: [['N', 14.6, 19.9, 2.95, 1.3, 0.35, 0xa8683a]],
  boards: [
    ['N', 1.05, pitch - 0.05, 0, 2.1, 0.06, 'bank', 0.25], ['N', 1.05 + pitch, pitch * 2 - 0.05, 0, 2.1, 0.06, 'bank', 0.25], ['N', 1.05 + pitch * 2, pitch * 3 - 0.05, 0, 2.1, 0.06, 'cafe', 0.35],
    ['N', 1.05, pitch - 0.05, 2.14, 2.96, 0.57, 'alpha', 0.12], ...feet.map(([f, a, b], k) => [f, a, b, 8.2, 9.4, 0.42, k === 1 || k === 3 ? 'frieze' : 'friezeBare']), ['E', 0.95, 6.85, 0, 2.1, 0.06, 'roller'], ['E', 7.95, 13.8, 0, 2.1, 0.06, 'roller'],
    ['P2', 0.1, 8.1, 7.92, 9.33, 0.24, 'friezeWide'],
    ...blinds,
    ['P2', 0.2, 8, 2.62, 3.28, 0.42, 'redband', 0.6], ['P3', 34.7, 42.6, 2.62, 3.28, 0.42, 'redband', 0.6], ['P3', 24.6, 32.5, 2.62, 3.28, 0.42, 'redband', 0.6], ['P2', 1.7, 3.1, 3.7, 5.1, 0.64, 'lightbox', 0.7],
    ['P2', 0.1, 8.1, 0, 2.58, 0.24, 'market', 0.35], ['P3', 34.6, 42.7, 0, 2.58, 0.24, 'market', 0.35], ['P3', 26.4, 34.5, 0, 2.58, 0.24, 'market', 0.35], ['P3', 23.1, 26.3, 0, 2.58, 0.24, 'roller'],
    ['P2', 0.1, 8.1, 3.32, 4.98, 0.06, 'greenish', 0.08], ['P3', 16.55, 22.95, 0, 2.58, 0.24, 'chemist', 0.4], ['P3', 16.5, 23, 2.63, 3.27, 0.37, 'chemistSign', 0.6], ['P3', 9.95, 16.35, 2.63, 3.27, 0.37, 'toys', 0.4], ['P3', 9.95, 16.35, 0, 2.58, 0.24, 'cafe', 0.2],
    ['P3', 16.55, 19.65, 3.32, 4.98, 0.24, 'posterDark'], ['P3', 19.85, 22.95, 3.32, 4.98, 0.24, 'posterPale'],
    ...[9.9, 13.2, 23.1, 26.4, 29.7, 33].map((u) => ['P3', u, u + 3.15, 3.32, 4.98, 0.06, 'louvre']), ['P3', 36.3, 42.7, 3.32, 4.98, 0.06, 'greenish', 0.08],
    ['P3', 19.65, 20.65, 3.7, 4.7, 6.18, 'cross', 0.9],
  ],
  pictures: {
    bank: [540, 210, bank], cafe: [540, 210, cafe], roller: [270, 105, roller], redband: [700, 60, redband], market: [700, 226, market], lightbox: [140, 140, lightbox], chemist: [500, 200, chemist], toys: [500, 50, toys],
    posterDark: [280, 150, posterDark], posterPale: [200, 107, posterPale], louvre: [220, 116, louvre], greenish: [300, 64, greenish], cross: [100, 100, cross],
    alpha: plate(540, 82, '#a5a2aa', [['ALPHA BANK', 0.54, 'plain', 50, '#2f3f66']]), blind: [300, 80, blind], friezeBare: plate(40, 10, '#625f6a', []),
    frieze: plate(460, 96, '#625f6a', [['ALPHA BANK', 0.54, 'plain', 56, '#34426a']]), friezeWide: plate(460, 81, '#625f6a', [['ALPHA BANK', 0.54, 'plain', 46, '#34426a']]), chemistSign: plate(650, 64, '#34403c', [['✚ Φαρμακείο', 0.54, 'plain', 46, '#38c76c']]),
  },
  glows: [['P2', 4, 1.4, 4, 2.6, 2, 1.2], ['P3', 34, 1.4, 5, 2.6, 2, 1.2], ['P3', 19.8, 1.3, 3.4, 1.6, 2.6, 1.8], ['N', 17, 1.4, 3, 2.6, 1.9, 1.2]],
  street: [
    ['clear', 'P2', -3.8, 12.1, 1.5, 'tree'], ['clear', 'P3', 7.5, 6.4, 1.5, 'tree'],
    ['cypress', 'P3', 41.2, 4.2, 0.65], ['mulberry', 'P3', 18.9, 4.5, 1], ['palm', 'P3', 28.4, 3.5, 0.6], ['bush', 'P3', 7.5, 5.5, 1.2], ['bush', 'P3', 12.5, 5, 1.1],
    ['thicket', 'P3', 32, 6, 1], ['thicket', 'P3', 34.5, 6, 1], ['thicket', 'P3', 37, 6, 1], ['thicket', 'P3', 39.5, 6, 1],
    ...[3, 7, 11, 15].map((u) => ['bush', 'N', u, 3, 0.9]), ...[2, 4, 6, 8, 10, 12, 14, 16].map((u) => ['bollard', 'N', u, 4.2]),
  ],
};

export const PORTRAITS = { '27_22': { 3060: tower } };
