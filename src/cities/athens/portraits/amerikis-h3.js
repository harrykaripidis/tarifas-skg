// Αμερικής, the cream flats with the tie shop. Measured on Mapillary 2084801195017675 (March 2022), 2155832367912918, 507881457544054 and 678270863442304 (April 2022).
// The front in the photographs comes out some two metres longer than the map's wall: all widths are pressed evenly into the map's 14.95 m, so that the neighbours still meet it.
// The pavement climbs some 0.6 m from the garage to the porch, which is why the openings begin at different heights.
import { BIG, OFFICE, ground, plate, says } from './draw.js';

const AT = [105, -358];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const TIES = ['#7d2f2a', '#96602f', '#9c8640', '#34566f', '#4d3a57', '#3d5b45', '#8f5a66', '#a8a292'];

function shop(g, w, h) {
  ground(g, w, h, '#1b1714'); const r = dice(11), X = [0.02, 0.38, 0.66, 0.98];
  for (let k = 0; k < 3; k++) {
    const x = X[k] * w, b = (X[k + 1] - X[k]) * w; shade(g, x, h * 0.03, b, h * 0.95, '#46372a', '#1d1815');
    (g.fillStyle = '#f3dcae'), g.fillRect(x + b * 0.1, h * 0.1, b * 0.8, 3);
    for (let s = 0; s < 4; s++) { (g.fillStyle = '#8a765a'), g.fillRect(x + b * 0.06, h * (0.22 + 0.09 * s), b * 0.88, 3); for (let t = 0; t < 11; t++) (g.fillStyle = TIES[(r() * 8) | 0]), g.fillRect(x + b * (0.08 + 0.078 * t), h * (0.175 + 0.09 * s), b * 0.05, h * 0.045); }
    if (k === 1) { for (let t = 0; t < 9; t++) (g.fillStyle = TIES[(r() * 8) | 0]), g.fillRect(x + b * (0.14 + 0.08 * t), h * 0.58, b * 0.05, h * 0.22); continue; }
    for (let row = 0; row < 5; row++) for (let t = 0; t < 12; t++) (g.fillStyle = TIES[(r() * 8) | 0]), g.beginPath(), g.ellipse(x + b * (0.06 + 0.08 * t), h * (0.53 + 0.045 * row), b * 0.045, h * 0.022, 0, 0, 7), g.fill();
    (g.fillStyle = '#17171a'), g.fillRect(x, h * 0.755, b, h * 0.23), says(g, 'Andrew’s Ties', x + b / 2, h * 0.86, b * 0.62, 'slab', h * 0.05, '#ece9e2');
  }
  (g.fillStyle = 'rgba(220,230,235,.1)'), g.beginPath(), g.moveTo(w * 0.12, h), g.lineTo(w * 0.3, 0), g.lineTo(w * 0.42, 0), g.lineTo(w * 0.24, h), g.fill();
  (g.fillStyle = '#8d8678'); for (const x of X) g.fillRect(x * w - 3, 0, 6, h); g.fillRect(0, 0, w, 6), g.fillRect(0, h - 6, w, 6);
  (g.fillStyle = '#d8d4c8'), g.fillRect(w * 0.62, h * 0.3, 5, h * 0.45);
}
/** Marble porch: it lies some way back in the wall, so its shadows are painted. */
function porch(g, w, h) {
  ground(g, w, h, '#d6cfbf'), shade(g, 0, 0, w * 0.1, h, '#b5ad9c', '#c9c2b2'), shade(g, w * 0.9, 0, w * 0.1, h, '#e2dccd', '#cfc8b8');
  shade(g, w * 0.1, h * 0.03, w * 0.22, h * 0.92, '#1d1e20', '#303133'), (g.fillStyle = '#4a4a4a'), g.fillRect(w * 0.1, h * 0.62, w * 0.22, 3);
  shade(g, w * 0.55, h * 0.03, w * 0.35, h * 0.92, '#23282a', '#1a1c1d'), shade(g, w * 0.6, h * 0.08, w * 0.25, h * 0.66, '#75867a', '#3c4a45');
  g.save(), g.beginPath(), g.rect(w * 0.6, h * 0.08, w * 0.25, h * 0.66), g.clip(), (g.strokeStyle = '#17191a'), (g.lineWidth = 2.5), g.beginPath();
  for (let x = -h; x < w; x += 19) g.moveTo(w * 0.6 + x, h * 0.08), g.lineTo(w * 0.6 + x + h * 0.45, h * 0.74), g.moveTo(w * 0.6 + x + h * 0.45, h * 0.08), g.lineTo(w * 0.6 + x, h * 0.74);
  g.stroke(), g.restore(), (g.fillStyle = 'rgba(40,34,26,.4)'), g.fillRect(0, 0, w, h * 0.05), (g.fillStyle = '#26282a'), g.fillRect(w * 0.94, h * 0.36, w * 0.025, h * 0.07), (g.fillStyle = '#ece7da'), g.fillRect(0, h * 0.95, w, h * 0.05);
}
const garage = (g, w, h) => { ground(g, w, h, '#1e1e21'); (g.fillStyle = '#101012'); for (let y = 3; y < h; y += 6) g.fillRect(0, y, w, 2.5); };
const stones = (g, w, h) => { ground(g, w, h, '#a5a29b'); const r = dice(5); for (let k = 0; k < 6; k++) { (g.fillStyle = ['#aaa79f', '#9b9992', '#b0aca3'][(r() * 3) | 0]), g.fillRect(0, (h * k) / 6, w, h / 6); (g.fillStyle = '#54534f'), g.fillRect(0, (h * k) / 6, w, 3), g.fillRect(k % 2 ? w * 0.3 : w * 0.68, (h * k) / 6, 3, h / 6); } };
const lintel = (g, w, h) => { ground(g, w, h, '#a8a49b'); (g.fillStyle = '#5b5954'); for (const x of [0.13, 0.3, 0.46, 0.55, 0.74, 0.9]) g.fillRect(w * x, 0, 3, h); g.fillRect(0, h - 3, w, 3); };
const slats = (g, w, h) => { ground(g, w, h, '#ddd7c4'); (g.fillStyle = '#bdb7a4'); for (let y = 4; y < h; y += 7) g.fillRect(0, y, w, 2); };

const CREAM = 0xeee4c0, TRIM = 0xeeeade, MARBLE = 0xdad5c8, GF = 4.5, FH = 3.5;
const floor = (k) => GF + FH * (k - 1);
const framed = (a, z, y0, y1) => [['N', a - 0.18, a, y0, y1, 0, 0.1, TRIM], ['N', z, z + 0.18, y0, y1, 0, 0.1, TRIM], ['N', a - 0.18, z + 0.18, y1, y1 + 0.18, 0, 0.1, TRIM], ['N', a - 0.28, z + 0.28, y0 - 0.14, y0, 0, 0.2, TRIM]];
/** White casements: n leaves between a and z. */
const leaves = (a, z, y0, y1, n) => [...Array.from({ length: n + 1 }, (_, k) => { const x = a + 0.04 + ((z - a - 0.08) * k) / n; return ['N', x - 0.05, x + 0.05, y0, y1, 0, 0.07, TRIM]; }), ['N', a, z, y0, y0 + 0.08, 0, 0.065, TRIM], ['N', a, z, y1 - 0.08, y1, 0, 0.065, TRIM]];
const balcony = (y) => [
  ['N', 5.6, 9.4, y - 0.22, y + 0.2, 0, 1, TRIM], ['N', 6, 9, y - 0.32, y - 0.22, 0, 0.75, TRIM],
  ['N', 5.6, 9.4, y + 0.86, y + 1, 0.84, 1, TRIM], ['N', 5.6, 5.76, y + 0.86, y + 1, 0, 0.84, TRIM], ['N', 9.24, 9.4, y + 0.86, y + 1, 0, 0.84, TRIM],
  ...[0, 1, 2, 3, 4, 5].map((k) => ['N', 5.6 + 0.728 * k, 5.76 + 0.728 * k, y + 0.2, y + 0.86, 0.84, 1, TRIM]),
];
const flats = {
  name: 'amerikis-h3 cream', at: AT, seed: 30390, levels: 5, gf: GF, fh: FH, back: 0, first: 2, sun: true, paint: CREAM, slab: [0.2, TRIM],
  ring: [[6.3, -4.3, 1], [-6.1, 3.9, 0], [-21.3, -18.7, 2], [-13.5, -23.8, 2], [-14.3, -25, 2], [-9.6, -28.1, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[14.95, 'blind']] },
  plain: [['N', 0, null, -0.8, GF, 0, CREAM]],
  panes: [1, 2, 3, 4].flatMap((k) => { const y = floor(k); return [
    ['N', 1.55, 3.75, y + 0.7, y + 2.5, 0.04, BIG, OFFICE, 1, k],
    k === 1 ? ['N', 6.1, 8.9, y + 0.7, y + 2.5, 0.04, BIG, OFFICE, 1, k] : ['N', 6.3, 8.7, y + 0.2, y + 2.5, 0.04, BIG, OFFICE, 1, k],
    ...(k === 4 ? [] : [['N', 11.7, 13.6, y + 0.7, y + 2.5, 0.04, BIG, OFFICE, 1, k]])]; }),
  boxes: [
    ...[1, 2, 3, 4].flatMap((k) => [...framed(1.55, 3.75, floor(k) + 0.7, floor(k) + 2.5), ...framed(11.7, 13.6, floor(k) + 0.7, floor(k) + 2.5)]), ...framed(6.1, 8.9, GF + 0.7, GF + 2.5),
    ...[1, 2, 3, 4].flatMap((k) => [...leaves(1.55, 3.75, floor(k) + 0.7, floor(k) + 2.5, 3), ...(k === 4 ? [] : leaves(11.7, 13.6, floor(k) + 0.7, floor(k) + 2.5, 3))]), ...leaves(6.1, 8.9, GF + 0.7, GF + 2.5, 4),
    ...[2, 3, 4].flatMap((k) => [...balcony(floor(k)), ...leaves(6.3, 8.7, floor(k) + 0.2, floor(k) + 2.5, 4)]),
    ['N', 0.7, 1.15, -0.8, 3.95, 0, 0.16, MARBLE], ['N', 3.95, 4.4, -0.8, 3.95, 0, 0.16, MARBLE], ['N', 1.15, 3.95, 3.45, 3.95, 0, 0.16, MARBLE], ['N', 0.6, 4.5, 3.95, 4.05, 0, 0.24, MARBLE],
    ['N', 5.2, 9.75, 3.9, 4.4, 0, 0.95, 0x8f8b85], ['N', 5.3, 9.65, 3.32, 3.9, 0, 0.3, 0x1b1b1d],
    ['N', 9.76, 14.95, 3.9, 4.08, 0, 0.14, 0xd6d1c3], ['N', 14.76, 14.88, -0.5, 18.3, 0, 0.12, 0xd9d0ae],
    ['N', 0, 14.95, 18.3, 18.55, 0, 0.45, TRIM], ['N', 0, 14.95, 18.55, 18.8, 0, 0.75, TRIM],
  ],
  rails: [2, 3, 4].map((k) => ['N', 5.7, 9.3, floor(k) + 0.2, 0.66, 0.9, 'ornate', 0x35332f]),
  boards: [
    ['N', 1.15, 3.95, 0, 3.45, 0.05, 'garage'], ['N', 5.65, 9.25, 0.55, 3.3, 0.06, 'shop', 0.3], ['N', 5.7, 9.25, 3.36, 3.86, 0.32, 'sign', 0.12], ['N', 10.6, 14.35, 0.75, 3.4, 0.05, 'porch'],
    ['N', 0, 0.68, 0, 3.95, 0.04, 'stones'], ['N', 4.42, 5.28, 0, 3.9, 0.04, 'stones'], ['N', 9.67, 10.58, 0, 3.4, 0.04, 'stones'], ['N', 14.37, 14.75, 0, 3.4, 0.04, 'stones'], ['N', 9.67, 14.75, 3.4, 3.9, 0.04, 'lintel'],
    ['N', 11.7, 13.6, floor(4) + 0.7, floor(4) + 2.5, 0.05, 'slats'], ['N', 1.55, 3.75, floor(4) + 1.7, floor(4) + 2.5, 0.09, 'slats'],
  ],
  pictures: { shop: [468, 357, shop], porch: [375, 265, porch], garage: [168, 207, garage], stones: [90, 330, stones], lintel: [400, 40, lintel], slats: [150, 140, slats], sign: plate(426, 58, '#1b1b1d', [['Andrew’s Ties', 0.54, 'slab', 44, '#98948a']]) },
  glows: [['N', 7.45, 1.2, 3.2, 2.6, 2.3, 1]],
  street: [10.4, 11.7, 13, 14.3].map((u) => ['bollard', 'N', u, 1.8]),
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_25': { 30390: flats } };
