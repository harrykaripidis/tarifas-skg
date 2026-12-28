// Καλλιρρόης with Κάλκων, the motorcycle showroom on the corner. Measured on Mapillary 363538699143053, 1206060060127501, 1192478894653781 and 444142500932948 (all July 2022).
// The map has the house 2 m longer up the side street than the photographs, and with six storeys: ring and height are from the photographs.
import { ground, plate, says } from './draw.js';

const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Slats with the windows behind them faintly showing. seen: [from, to] in parts of the width */
const slats = (seen) => (g, w, h) => {
  ground(g, w, h, '#1b1a1a');
  (g.fillStyle = 'rgba(150,145,135,.22)'); for (const [a, b] of seen) g.fillRect(w * a, h * 0.42, w * (b - a), h * 0.34);
  for (let y = 1; y < h; y += 6) (g.fillStyle = '#4c4a47'), g.fillRect(0, y, w, 2), (g.fillStyle = '#302e2d'), g.fillRect(0, y + 2, w, 1);
  (g.strokeStyle = '#6b6864'), (g.lineWidth = 4), g.strokeRect(1, 1, w - 2, h - 2);
};

function logo(g, w, h) {
  ground(g, w, h, '#e9e8e6');
  (g.fillStyle = '#c4202b'), g.beginPath(), g.roundRect(w * 0.04, h * 0.33, w * 0.27, h * 0.3, h * 0.15), g.fill();
  says(g, 'MD', w * 0.175, h * 0.49, w * 0.2, 'plain', h * 0.27, '#f6f3f1', 800);
  // The name leans, and only its 1 is red, so it is set in three pieces.
  g.save(), g.transform(1, 0, -0.22, 1, h * 0.11, 0);
  says(g, 'MOTO', w * 0.455, h * 0.5, w * 0.25, 'plain', h * 0.31, '#1d1d20', 800), says(g, 'D', w * 0.615, h * 0.5, w * 0.07, 'plain', h * 0.31, '#38383c', 800);
  says(g, '1', w * 0.665, h * 0.5, w * 0.05, 'plain', h * 0.31, '#c4202b', 800), says(g, 'RECT', w * 0.79, h * 0.5, w * 0.2, 'plain', h * 0.31, '#38383c', 800), g.restore();
  (g.fillStyle = '#cf9a98'); for (let k = 0; k < 16; k++) g.fillRect(w * (0.45 + 0.03 * k), h * 0.68, w * 0.02, 3);
}

/** Dark glass with motorcycles in a row behind it. */
const bikes = (n, seed) => (g, w, h) => {
  const r = dice(seed), f = g.createLinearGradient(0, 0, w * 0.4, h); f.addColorStop(0, '#1d2224'), f.addColorStop(1, '#0c0e0f'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#77797a'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.08 + 0.24 * k), h * 0.09, w * 0.14, 3);
  (g.fillStyle = '#2b2a28'), g.fillRect(0, h * 0.86, w, h * 0.14);
  for (let k = 0; k < n; k++) {
    const x = (w * (k + 0.5)) / n, s = (w / n) * 0.46, y = h * 0.8, col = ['#263a63', '#6a2628', '#6d6f70', '#25282b'][Math.floor(r() * 4)];
    (g.strokeStyle = '#3c4043'), (g.lineWidth = 6); for (const d of [-0.55, 0.55]) g.beginPath(), g.arc(x + s * d, y, s * 0.31, 0, 7), g.stroke();
    (g.fillStyle = '#34373a'), g.fillRect(x - s * 0.32, y - s * 0.45, s * 0.64, s * 0.5);
    (g.fillStyle = col), g.beginPath(), g.moveTo(x - s * 0.8, y - s * 0.62), g.lineTo(x + s * 0.2, y - s * 0.85), g.lineTo(x + s * 0.55, y - s * 0.7), g.lineTo(x + s * 0.3, y - s * 0.3), g.lineTo(x - s * 0.3, y - s * 0.38), g.fill();
    g.beginPath(), g.moveTo(x + s * 0.55, y), g.lineTo(x + s * 0.28, y - s * 1.05), g.lineTo(x + s * 0.1, y - s * 1.1), g.stroke();
  }
  (g.fillStyle = 'rgba(190,205,210,.05)'), g.beginPath(), g.moveTo(w * 0.12, h), g.lineTo(w * 0.34, 0), g.lineTo(w * 0.52, 0), g.lineTo(w * 0.3, h), g.fill();
  (g.fillStyle = '#191817'), g.fillRect(0, 0, w, 5), g.fillRect(0, h - 5, w, 5), g.fillRect(w * 0.5 - 3, 0, 6, h);
};
function lattice(g, w, h) { ground(g, w, h, '#1b1918'); (g.strokeStyle = '#8b7a6c'), (g.lineWidth = 2), g.beginPath(); for (let x = -h; x < w; x += 12) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); }

const PANEL = 0x272322, PILLAR = 0x372e2b, SLAT = 0x343130, SEAM = 0x1d1b1a;
const showroom = {
  name: 'kallirois-h10 showroom', at: [-707, 1346], seed: 15903, levels: 2, gf: 4, fh: 4.6, back: 0, first: 9, paint: PANEL, slab: [0.2, PANEL],
  ring: [[1.2, 14.1, 0], [-6.4, 5.7, 1], [0.5, -0.8, 1], [10.42, 9.65, 1], [9.8, 18.8, 0]],
  frames: { K: { wall: 1 }, M: { wall: 2 }, S: { wall: 3 } },
  storeys: { 1: [[9.48, 'blind']], 2: [[14.41, 'blind']], 3: [[9.17, 'blind']] },
  plain: [['K', 0, null, -0.8, 4, 0, PANEL], ['M', 0, null, -0.8, 4, 0, PANEL], ['S', 0, null, -0.8, 4, 0, PANEL]],
  boxes: [
    ['M', 3.2, 15.6, 3.95, 8.75, 0, 1.2, SLAT], ['K', -1.15, 8.2, 3.97, 8.73, 0, 1.17, SLAT],
    ['M', 0, 3.2, 3.95, 4.5, 0, 1.1, PANEL], ['M', 0, 3.2, 8.2, 8.7, 0, 1.1, PANEL], ['K', 8.2, 9.45, 3.95, 4.25, 0, 1.1, PANEL], ['K', 8.2, 9.45, 8.2, 8.7, 0, 1.1, PANEL],
    ['K', 0, 0.6, -0.8, 3.95, 0, 0.12, PILLAR], ['K', 3.7, 4.2, -0.8, 2.3, 0, 0.12, PANEL], ['K', 7.6, 8.9, -0.8, 3.95, 0, 0.12, PANEL],
    ...[1.9, 4.6, 7.4, 10.4].map((u) => ['M', u, u + 0.6, -0.8, 2.3, 0, 0.12, PILLAR]), ['M', 13.2, 14.41, -0.8, 3.95, 0, 0.12, PILLAR],
    ...[1.6, 2.65, 3.7, 4.75, 5.8, 6.85].map((u) => ['K', u, u + 0.03, 2.35, 3.95, 0, 0.03, SEAM]), ...[1, 2.2, 3.4, 4.6, 5.8, 7, 8.2, 9.4, 10.6, 11.8].map((u) => ['M', u, u + 0.03, 2.35, 3.95, 0, 0.03, SEAM]),
    ...[1, 4, 7].map((u) => ['K', u, u + 0.16, 3.72, 3.95, 0.5, 0.66, 0x8a8783]), ...[2, 5.4, 9, 12.4].map((u) => ['M', u, u + 0.16, 3.72, 3.95, 0.5, 0.66, 0x8a8783]),
  ],
  rails: [['M', 0, 3.2, 4.5, 0.7, 1.05, 'bars', 0x2a2827], ['M', 0, 3.2, 8.7, 0.5, 1.05, 'bars', 0x5a5755], ['K', 8.25, 9.45, 4.25, 0.95, 1.05, 'bars', 0x4a4a4b], ['M', 12.7, 13.7, -0.1, 0.95, 1.4, 'bars', 0x3a3533]],
  boards: [
    ['M', 3.2, 15.6, 3.95, 8.75, 1.23, 'long'], ['K', -1.15, 8.2, 3.97, 8.73, 1.2, 'short'],
    ['M', 11.7, 15.2, 6.95, 8.3, 1.3, 'logo', 0.12], ['K', -0.9, 2.3, 6.95, 8.3, 1.27, 'logo', 0.12],
    ['K', 0.62, 3.68, 0.05, 2.3, 0.05, 'four', 0.15], ['K', 4.22, 7.58, 0.05, 2.3, 0.05, 'four', 0.15], ['K', 8.92, 9.45, 0.05, 3.6, 0.05, 'glass'],
    ['M', 2.52, 4.58, 0.05, 2.3, 0.05, 'two', 0.12], ['M', 5.22, 7.38, 0.05, 2.3, 0.05, 'two', 0.12], ['M', 8.02, 10.38, 0.05, 2.3, 0.05, 'two', 0.12], ['M', 11.02, 13.18, 0.05, 2.3, 0.05, 'two', 0.12],
    ['M', 0.3, 1.88, 0.05, 2.3, 0.05, 'lattice'], ['M', 1.9, 3.1, 4.6, 7, 0.05, 'blind'], ['K', 0.04, 0.56, 2.15, 2.5, 0.15, 'name'],
  ],
  pictures: {
    long: [680, 264, slats([[0.16, 0.24], [0.26, 0.28], [0.44, 0.54], [0.74, 0.83]])], short: [514, 264, slats([[0.55, 0.66]])], logo: [430, 166, logo],
    four: [330, 226, bikes(4, 7)], two: [226, 226, bikes(2, 31)], glass: [54, 200, (g, w, h) => { ground(g, w, h, '#1d2224'), (g.fillStyle = '#3a4345'), g.fillRect(5, h * 0.36, w - 10, h * 0.2); }],
    lattice: [160, 226, lattice], blind: [80, 160, (g, w, h) => { ground(g, w, h, '#5d3b31'), (g.fillStyle = '#4a2e27'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); }],
    name: plate(76, 50, '#1f4a94', [['ΟΔΟΣ', 0.27, 'plain', 13, '#f0f2f5'], ['ΚΑΛΛΙΡΡΟΗΣ', 0.62, 'plain', 14, '#f0f2f5']]),
  },
  street: [['clear', 'K', 10.8, 5.4, 1.5, 'tree'], ['plane', 'K', 9.8, 5.4, 1.2], ['bush', 'K', 4.6, 5.4, 1]],
  glows: [['K', 4, 1.3, 3.2, 3, 1.9, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_32': { 15903: showroom } };
