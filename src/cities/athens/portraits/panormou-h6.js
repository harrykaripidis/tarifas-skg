// Πανόρμου, the cream house with the lettered arches over the convenience store. Measured on Mapillary 5408543982561625 and 1079868449310432 (July 2022).
// The photographs show the front 10.3 m wide where the map has 8.2 m: they stand too far off by a fifth, so widths and heights are both taken down by that.
import { ground, says } from './draw.js';

const AT = [2677, -1958];
const YELLOW = '#e9b81c';

/** A stretch of the upper floor, from u0 on, 125 px per metre. arches: [u0, u1, blinds?, lines of [text, metres up, size]] */
const arches = (from, wide, tall, piers, list) => [Math.round(wide * 125), Math.round(tall * 125), (g, w, h) => {
  const m = w / wide, X = (u) => (u - from) * m, Y = (y) => h - y * m;
  ground(g, w, h, '#e6cd9c');
  for (const [a, z] of piers) {
    (g.fillStyle = '#eab88a'), g.fillRect(X(a), 0, (z - a) * m, h), (g.fillStyle = '#b98d68');
    for (let y = 0.35; y < tall; y += 0.36) g.fillRect(X(a), Y(y), (z - a) * m, 2.5);
  }
  for (const [a, z, blinds, lines, knauf] of list) {
    const arch = (d) => { g.beginPath(), g.moveTo(X(a + d), Y(0.1 + d * 0.6)), g.lineTo(X(a + d), Y(1.5)), g.quadraticCurveTo(X(a + d), Y(1.72 - d * 0.6), X(a + (z - a) * 0.27), Y(1.86 - d)), g.quadraticCurveTo(X((a + z) / 2), Y(1.99 - d), X(z - (z - a) * 0.27), Y(1.86 - d)), g.quadraticCurveTo(X(z - d), Y(1.72 - d * 0.6), X(z - d), Y(1.5)), g.lineTo(X(z - d), Y(0.1 + d * 0.6)), g.closePath(); };
    arch(0), (g.fillStyle = '#ebe8e4'), g.fill(), arch(0.09), (g.fillStyle = '#a9a7a6'), g.fill();
    g.save(), arch(0.115), g.clip();
    const f = g.createLinearGradient(0, Y(1.9), 0, Y(0.1)); f.addColorStop(0, blinds ? '#8fa6a3' : '#3f4a5c'), f.addColorStop(1, blinds ? '#a9bcb6' : '#5d6c7e'), (g.fillStyle = f), g.fillRect(X(a), 0, (z - a) * m, h);
    if (blinds) { (g.fillStyle = 'rgba(70,95,95,.55)'); for (let u = a + 0.3; u < z; u += 0.25) g.fillRect(X(u), 0, 2, h); }
    else { // plaster samples stand along the sill
      (g.fillStyle = '#d5d8da'); for (let k = 0, u = a + 0.12; u < z - 0.2; k++, u += 0.21) g.beginPath(), g.ellipse(X(u + 0.08), Y(0.17), m * 0.1, m * (0.05 + 0.05 * ((k * 7) % 4)), 0, 0, 7), g.fill();
    }
    if (knauf) (g.fillStyle = '#d9e6ea'), g.fillRect(X(z - 0.82), Y(0.62), 0.66 * m, 0.46 * m), (g.fillStyle = '#5fa3bb'), g.fillRect(X(z - 0.79), Y(0.59), 0.6 * m, 0.4 * m), says(g, 'KNAUF', X(z - 0.49), Y(0.4), 0.52 * m, 'plain', 0.2 * m, '#f2f7f8');
    for (const [text, y, size] of lines || []) says(g, text, X((a + z) / 2), Y(y), (z - a - 0.3) * m, 'slab', size * m, YELLOW, 800);
    g.restore();
  }
}];

function sign(g, w, h) {
  ground(g, w, h, '#474545'); const m = w / 6.42, x = m * 2.72, y = h * 0.42, r = m * 0.15;
  const half = (s, col) => { g.beginPath(), g.moveTo(x, y + r * 2), g.lineTo(x + s * r * 1.75, y + r * 0.3), g.arc(x + s * r * 0.95, y - r * 0.4, r * 1.05, s > 0 ? 0.6 : Math.PI - 0.6, s > 0 ? Math.PI : 0, s > 0), g.lineTo(x, y - r * 0.4), g.closePath(), (g.fillStyle = col), g.fill(), (g.strokeStyle = '#efeeec'), (g.lineWidth = 2), g.stroke(); };
  half(-1, '#cf2b35'), half(1, '#58b05a');
  says(g, 'KIOSKY’S', m * 4.22, h * 0.36, m * 2.15, 'plain', h * 0.54, '#f5f4f1', 800), says(g, 'CONVENIENCE STORE', m * 4.22, h * 0.8, m * 2.1, 'plain', h * 0.25, '#f5f4f1', 800);
}
const stripes = (g, w, h) => { ground(g, w, h, '#e4dcd5'); const n = 31; (g.fillStyle = '#5a4b48'); for (let k = 0; k < n; k++) g.fillRect((w * k) / n, 0, w / n / 2, h); };

function shop(g, w, h) {
  const m = w / 8.22, Y = (y) => h - y * m; ground(g, w, h, '#24211f');
  const box = (a, z, y0, y1, col) => ((g.fillStyle = col), g.fillRect(a * m, Y(y1), (z - a) * m, (y1 - y0) * m));
  box(0, 0.3, 0, 3.3, '#8d5a49'), box(0.3, 1.2, 0, 2.6, '#1a1817'), box(0.3, 1.2, 2.6, 3.3, '#4b413a'), box(1.2, 1.48, 0, 3.3, '#8a4a3c');
  box(1.75, 3, 0.1, 2.5, '#3a2b28');
  for (let r = 0; r < 6; r++) for (let k = 0; k < 9; k++) box(1.8 + 0.13 * k, 1.9 + 0.13 * k, 0.25 + 0.36 * r, 0.48 + 0.36 * r, ['#a8322c', '#c8a13a', '#b9b2a4', '#4e7550', '#8c3b52'][(k * 3 + r * 2) % 5]);
  box(3.1, 4.05, 0, 2.5, '#121213'), box(4.1, 4.65, 0.1, 2.45, '#8e2024');
  for (let r = 0; r < 5; r++) for (let k = 0; k < 5; k++) box(4.15 + 0.095 * k, 4.22 + 0.095 * k, 0.3 + 0.4 * r, 0.56 + 0.4 * r, ['#d8d2c8', '#c23a30', '#d08a2c'][(k + r) % 3]);
  box(4.7, 5, 0, 2.6, '#2f2d2c'), box(4.78, 4.92, 1.75, 1.95, '#bdb7ad'), box(4.79, 4.91, 1.4, 1.52, '#a9774a');
  box(5.05, 6.85, 1.15, 2.5, '#3b3f3c'), box(5.1, 6.8, 1.2, 2.45, '#1c1f1f');
  for (let k = 0; k < 9; k++) box(5.2 + 0.17 * k, 5.31 + 0.17 * k, 1.2, 1.36 + 0.07 * (k % 3), ['#c9c4b8', '#8f9a95', '#b98548'][k % 3]);
  box(5.25, 6.6, 2.1, 2.16, '#d9c79a'), box(5, 6.9, 0.9, 1.15, '#9c6236'), box(5, 6.9, 0, 0.9, '#33302e');
  box(6.95, 7.8, 0, 2.7, '#1e1f20');
  [['LOVE', 1.95], ['FOR', 1.75], ['COFFEE', 1.55]].forEach(([t, y]) => says(g, t, 7.38 * m, Y(y), 0.7 * m, 'plain', 0.18 * m, '#c9c6bf'));
  box(7.85, 8.22, 0, 3.3, '#393838');
}

const WHITE = 0xe3dfd9, PEACH = 0xe9b488;
const kiosky = {
  name: 'panormou-h6 arches', at: AT, seed: 3914, levels: 2, gf: 4.1, fh: 2.85, back: 0, first: 9, paint: 0xe6cd9c, slab: [0.15, WHITE],
  ring: [[-1.7, -3.3, 1], [2.5, 3.8, 0], [-3.9, 7.7, 2], [-6.3, 3.3, 0]],
  frames: { N: { wall: 0 }, B: { wall: 2 } },
  storeys: { 0: [[8.22, 'blind']], 2: [[4.92, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.1, 0, 0x3a3735], ['B', 0, null, -0.8, 4.1, 0, 0xd8c19a]],
  boxes: [
    ['N', 0, 8.2, 4.02, 4.18, 0, 0.14, WHITE],
    ['N', 0, 8.2, 6.33, 6.5, 0, 0.1, WHITE], ['N', 0, 8.2, 6.5, 6.75, 0, 0.18, 0xd8d3cc], ['N', 0, 8.2, 6.75, 6.92, 0, 0.36, WHITE],
    ...Array.from({ length: 20 }, (_, k) => ['N', 0.12 + 0.41 * k, 0.26 + 0.41 * k, 6.64, 6.75, 0.18, 0.3, WHITE]),
    ['N', 0, 8.2, 6.92, 7.5, -0.2, 0.06, PEACH],
    ['N', 0, 1.55, 3.3, 3.4, 0, 0.75, 0x6b6660],
  ],
  cloths: [['N', 1.6, 7.8, 3.28, 1.7, 0.75, 0xe4dcd5]],
  boards: [
    ['N', 0.02, 3.88, 4.18, 6.33, 0.05, 'panormou-h6 left'], ['N', 3.88, 8.2, 4.18, 6.33, 0.05, 'panormou-h6 right'],
    ['N', 1.6, 8.02, 3.32, 4.02, 0.12, 'panormou-h6 sign', 0.25],
    ['N', 0, 8.2, 0, 3.3, 0.05, 'panormou-h6 shop', 0.3],
    ['N', 1.6, 7.8, 2.56, 3.25, 0, 'panormou-h6 stripes', 0, 'cloth'], ['N', 1.6, 7.8, 2.28, 2.54, 1.72, 'panormou-h6 stripes'],
  ],
  pictures: {
    'panormou-h6 left': arches(0.02, 3.86, 2.15, [[0.02, 0.33], [3.5, 3.88]], [[0.41, 1.87, true], [2, 3.47, false, [['ΨΕΥΔΟΡΟΦΕΣ', 1.4, 0.25], ['ΧΩΡΙΣΜΑΤΑ', 1.02, 0.25]]]]),
    'panormou-h6 right': arches(3.88, 4.32, 2.15, [[7.84, 8.2]], [[3.95, 5.82, false, [['ΓΥΨΟΣΑΝΙΔΕΣ', 1.4, 0.27], ['Ο Ρ Ο Φ Ε Σ', 1.07, 0.24], ['ΟΡΥΚΤΩΝ ΙΝΩΝ', 0.76, 0.25]]], [5.94, 7.81, false, [['ΓΥΨΙΝΑ', 1.3, 0.44]], true]]),
    'panormou-h6 sign': [690, 75, sign], 'panormou-h6 shop': [700, 281, shop], 'panormou-h6 stripes': [620, 24, stripes],
  },
  street: [['thicket', 'N', 2.6, 7.8, 0.35], ['thicket', 'N', 1.3, 7.9, 0.38], ['thicket', 'N', 0, 8, 0.35]],
  glows: [['N', 5, 1.4, 3.2, 2.6, 1.9, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '28_19': { 3914: kiosky } };
