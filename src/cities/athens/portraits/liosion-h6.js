// Λιοσίων 205, the music hall Gagarin 205, an old cinema. Mapillary 765282688129619, 425152072974011, 385520663531610 (July 2022), 551076423207015, 3235635710002379, 985010962203837 (February 2022).
// The photographs are placed about 4.4 m too far south along Λιοσίων: the hall is as wide as the wall of the map, so the map is kept and what was measured on them is moved by as much.
import { ground, says } from './draw.js';

const AT = [-1141, -3119];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const INK = '#17151a', PAPER = '#cfc8a8', LIME = '#b9d6a4';

/** Three torn stripes, the mark of the drink. */
const claws = (g, x, y, w, h, col) => {
  g.fillStyle = col;
  for (const [a, top, low] of [[0, 0.06, 0.78], [0.37, 0, 1], [0.74, 0.06, 0.8]]) {
    const l = x + w * a, b = w * 0.24; g.beginPath(), g.moveTo(l - b * 0.35, y + h * top), g.lineTo(l + b, y + h * (top + 0.03));
    for (let k = 1; k <= 6; k++) g.lineTo(l + b * (k % 2 ? 0.78 : 1), y + h * (top + (low - top) * k / 7));
    g.lineTo(l + b * 0.55, y + h * low); for (let k = 6; k >= 1; k--) g.lineTo(l + b * (k % 2 ? 0.3 : 0.08), y + h * (top + (low - top) * k / 7)); g.fill();
  }
};
const drink = (g, x, y, w, h) => (says(g, 'MONSTER', x, y, w, 'slab', h, '#e4e6df', 800), says(g, 'ENERGY', x, y + h * 0.88, w * 0.6, 'plain', h * 0.42, LIME));

/** The painted band is one picture 12 m long, hung as two halves. */
const mural = (half) => (g, w, h) => {
  ground(g, w, h, PAPER); g.save(), g.translate(-half * w, 0); const W = w * 2, r = dice(29);
  for (let k = 0; k < 9; k++) (g.fillStyle = k % 2 ? 'rgba(140,175,95,.4)' : 'rgba(235,230,205,.5)'), g.beginPath(), g.ellipse(W * r(), h * 0.3 * r(), W * 0.09, h * 0.24, 0, 0, 7), g.fill();
  (g.strokeStyle = 'rgba(40,38,40,.6)'), (g.lineWidth = 1.5); for (let k = 0; k < 8; k++) g.beginPath(), g.arc(W * (0.3 + 0.6 * r()), h * (0.5 + 0.5 * r()), h * (0.3 + 0.5 * r()), 3.5, 5.6), g.stroke();
  g.fillStyle = INK; for (let x = 0; x < W;) { const b = 9 + 22 * r(), t = h * (0.14 + 0.45 * r()); g.fillRect(x, h - t, b, t); if (r() > 0.7) g.fillRect(x + b / 2 - 1, h - t - h * 0.13, 2, h * 0.13); x += b * (0.8 + 0.6 * r()); }
  for (const c of [0.29, 0.92]) {
    g.fillStyle = INK; g.fillRect(W * c - h * 0.42, h * 0.08, h * 0.84, h * 0.86); for (let k = 0; k < 46; k++) { const a = r() * 6.3; g.beginPath(), g.arc(W * c + Math.cos(a) * h * 0.43, h * 0.51 + Math.sin(a) * h * 0.43, 3 + 7 * r(), 0, 7), g.fill(); }
    claws(g, W * c - h * 0.27, h * 0.14, h * 0.56, h * 0.68, PAPER);
  }
  // the helicopter over the roofs
  (g.fillStyle = INK), g.beginPath(), g.ellipse(W * 0.62, h * 0.38, h * 0.17, h * 0.09, 0.2, 0, 7), g.fill(), g.fillRect(W * 0.62, h * 0.35, h * 0.42, h * 0.05), g.fillRect(W * 0.62 - h * 0.32, h * 0.22, h * 0.66, 3), g.fillRect(W * 0.62 - 1, h * 0.22, 3, h * 0.1);
  (g.strokeStyle = '#e6e2cf'), (g.lineWidth = 4), g.beginPath(); for (let k = 0; k < 9; k++) g.lineTo(W * (0.78 + 0.009 * k), h * (k % 2 ? 0.72 : 0.92)); g.stroke();
  g.restore();
};

function gagarin(g, w, h) {
  const RUST = '#a8604c', LINE = '#4a4340'; ground(g, w, h, '#cdbfa3'); (g.fillStyle = '#bd8268'), g.beginPath(), g.moveTo(w * 0.5, h * 0.5), g.lineTo(w, h * 0.12), g.lineTo(w, h * 0.55), g.fill();
  const x = w * 0.33, y = h * 0.54, R = h * 0.21; g.fillStyle = RUST; g.beginPath(); for (let k = 0; k < 18; k++) { const a = -1.2 + k * 0.16, q = k % 2 ? R * 1.05 : R * 1.75; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.lineTo(x, y), g.fill();
  const ring = (rx, ry, fill, dx = 0) => (g.beginPath(), g.ellipse(x + dx, y, rx, ry, -0.2, 0, 7), (g.fillStyle = fill), g.fill(), (g.strokeStyle = LINE), (g.lineWidth = 5), g.stroke());
  ring(R, R, '#d9ceb4'), ring(R * 0.78, R * 0.72, '#b9ab90', R * 0.08), ring(R * 0.52, R * 0.6, '#dccfb3', R * 0.12);
  g.lineWidth = 3; for (const d of [-0.1, 0.32]) g.beginPath(), g.arc(x + R * d, y - R * 0.1, R * 0.08, 0, 7), g.stroke(); g.beginPath(), g.arc(x + R * 0.12, y + R * 0.16, R * 0.2, 0.3, 2.8), g.stroke(), g.beginPath(), g.arc(x, y + R * 0.3, R * 1.05, 0.7, 2.6), g.stroke();
  says(g, 'GAGAЯIN', w * 0.5, h * 0.15, w * 0.9, 'slab', h * 0.27, LINE, 800), says(g, '205', w * 0.8, h * 0.38, w * 0.34, 'slab', h * 0.26, LINE, 800), says(g, 'Live music space', w * 0.5, h * 0.91, w * 0.95, 'slab', h * 0.19, '#a03f34', 800);
}
const banner = (g, w, h) => (ground(g, w, h, '#1b1a26'), claws(g, w * 0.27, h * 0.14, w * 0.52, h * 0.5, LIME), drink(g, w / 2, h * 0.77, w * 0.9, h * 0.13));
const fascia = (g, w, h) => { ground(g, w, h, '#1d1719'); for (const x of [0.25, 0.75]) drink(g, w * x, h * 0.38, w * 0.4, h * 0.5); (g.fillStyle = '#5b5250'), g.fillRect(w / 2 - 2, 0, 4, h), g.fillRect(0, 0, w, 4); };
function doors(g, w, h) {
  ground(g, w, h, '#131013'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2b1c1e'), f.addColorStop(1, '#0f0d0f'); for (let k = 0; k < 4; k++) (g.fillStyle = f), g.fillRect(w * (k / 4) + 4, 8, w / 4 - 8, h - 14), (g.fillStyle = '#6a5a55'), g.fillRect(w * ((k + (k % 2 ? 0.12 : 0.82)) / 4), h * 0.48, 4, h * 0.16);
}
const poster = (g, w, h) => { ground(g, w, h, '#3a2620'); const f = g.createRadialGradient(w * 0.45, h * 0.6, 2, w * 0.45, h * 0.6, w * 0.45); f.addColorStop(0, '#d8c48c'), f.addColorStop(0.35, '#7c5f38'), f.addColorStop(1, '#1f1a18'), (g.fillStyle = f), g.fillRect(9, 9, w - 18, h - 18); };
/** Tags nobody can read, on the colour of the wall. */
const tags = (seed, back, cols, n) => (g, w, h) => {
  ground(g, w, h, back); const r = dice(seed);
  for (let k = 0; k < n; k++) { let x = w * (0.03 + 0.8 * r()), y = h * (0.15 + 0.7 * r()); const s = 7 + 11 * r(); (g.strokeStyle = cols[k % cols.length]), (g.lineWidth = 1.5 + 2 * r()), g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 7; q++) g.quadraticCurveTo(x + s * (r() - 0.2), y - s * 2 * r(), (x += s * 0.75), y + s * (r() - 0.5)); g.stroke(); }
};
const pink = (g, w, h) => { tags(83, '#84858d', ['#2f2d38', '#4b4a55'], 9)(g, w, h); g.strokeStyle = '#c06a92'; g.lineWidth = h * 0.13; g.lineJoin = 'round'; for (const x of [0.3, 0.5, 0.7]) g.beginPath(), g.moveTo(w * (x + 0.07), h * 0.3), g.lineTo(w * (x - 0.05), h * 0.36), g.lineTo(w * (x + 0.05), h * 0.6), g.lineTo(w * (x - 0.05), h * 0.8), g.stroke(); };
const shut = (g, w, h) => { tags(7, '#4a4a50', ['#d5d5d2', '#8f9096'], 5)(g, w, h); (g.strokeStyle = '#2c2c30'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h); };
const street = (g, w, h) => { ground(g, w, h, '#2f4a94'); (g.fillStyle = '#e8eaf0'); for (const [y, a] of [[0.25, 0.6], [0.5, 0.8], [0.74, 0.5]]) g.fillRect(w * (0.5 - a / 2), h * y, w * a, h * 0.1); };

const GREY = 0x9697a0, EDGE = 0x77777d, RED = 0x7e1a22, LEDGE = 0xa9a9ae;
const EAVE = 7.8, RIDGE = 9.5, L = 17.25, TOP = 6.6;
const hall = {
  name: 'liosion-h6 gagarin', at: AT, seed: 29793, levels: 2, gf: 3.3, fh: 3.3, back: 0, first: 9, sun: false, paint: GREY, slab: [0.1, GREY], worn: 0.3,
  ring: [[-26.1, -15, 1], [1.2, -10.4, 1], [-1.6, 6.7, 2], [-28.9, 2.6, 0]],
  // g and r run from the back to the street under the northern eaves, so that the gable can be drawn along them
  frames: { N: { wall: 0 }, E: { wall: 1 }, S: { wall: 2 }, g: { wall: 0, from: [27.6, 0], to: [-0.03, 0] }, r: { wall: 0, from: [27.6, 0], to: [-0.22, 0] } },
  storeys: { 0: [[27.74, 'blind']], 1: [[L, 'blind']], 2: [[27.58, 'blind']] },
  plain: [['N', 0, null, -0.8, 3.3, 0, GREY], ['E', 0, null, -0.8, 3.3, 0, GREY], ['S', 0, null, -0.8, 3.3, 0, GREY]],
  // The game puts a parapet on every flat roof: the walls end below the eaves and the gable hides it.
  sweeps: [
    { path: [['g', 0], ['g']], col: GREY, profile: [[-0.03, TOP - 0.1], [L + 0.03, TOP - 0.1], [L + 0.03, EAVE], [L / 2, RIDGE], [-0.03, EAVE], [-0.03, TOP - 0.1]] },
    { path: [['r', 0], ['r']], col: EDGE, profile: [[-0.25, EAVE - 0.03], [L / 2, RIDGE + 0.02], [L + 0.25, EAVE - 0.03], [L + 0.25, EAVE + 0.13], [L / 2, RIDGE + 0.18], [-0.25, EAVE + 0.13], [-0.25, EAVE - 0.03]] },
  ],
  boxes: [
    ['E', 6.05, 12.4, 2.45, 3.12, 0, 0.9, 0x1d1719], ['E', 5, 17.2, 3.13, 3.2, 0, 0.12, LEDGE],
    ['E', 6.7, 7.35, -0.4, 2.45, 0, 0.14, RED], ['E', 7.35, 8, -0.4, 2.45, 0, 0.06, 0x4c2529], ['E', 10.95, 11.6, -0.4, 2.45, 0, 0.14, RED],
    ['E', 15.55, 17.2, 2.4, 2.48, 0, 0.06, LEDGE], ['N', 0, 27.7, 2.42, 2.5, 0, 0.07, LEDGE], ['N', 0.05, 0.17, -0.4, EAVE - 0.1, 0.03, 0.15, 0xa3a4aa], ['N', 0, 27.6, EAVE - 0.16, EAVE - 0.04, 0.03, 0.2, 0xc3c3c4],
    ...[0.9, 4.2, 7.6, 11, 14.4].map((u) => ['N', u, u + 0.45, 6.95, 7.08, 0.03, 0.6, 0x55565c]), ['E', 14.2, 14.65, 6.95, 7.08, 0.03, 0.6, 0x55565c],
    // the bins at the corner
    ['N', 0.5, 1.9, 0.1, 1.2, 0.9, 1.9, 0x26332c], ['N', 0.45, 1.95, 1.2, 1.32, 0.85, 1.95, 0x1c2621],
  ],
  rounds: [['E', 3.9, 1.7, 0.07, -0.4, 5, 0x2f4d92]],
  boards: [
    ['E', 5, 10.95, 3.2, 4.8, 0.08, 'muralA'], ['E', 10.95, 16.9, 3.2, 4.8, 0.08, 'muralB'], ['E', 6.4, 11.75, 4.9, 7.6, 0.08, 'gagarin'], ['E', 6.1, 12.35, 2.48, 3.1, 0.93, 'fascia', 0.35],
    ['E', 8, 10.95, 0, 2.45, 0.05, 'doors'], ['E', 12.3, 14.25, 1.2, 2.25, 0.1, 'poster', 0.1], ['E', 4.75, 5.95, 1.2, 2.2, 0.1, 'poster', 0.1], ['E', 11.05, 11.5, 1.6, 2.1, 0.17, 'poster'], ['E', 16.4, 16.95, 2.6, 2.95, 0.05, 'street'],
    ['E', 12.3, 15.4, 0.1, 1.15, 0.04, 'blue'], ['E', 15.6, 17.15, 0.1, 2.35, 0.04, 'corner'], ['E', 0.6, 4.4, 0.3, 2.1, 0.04, 'mauve'],
    ['N', 0.25, 2.35, 3.35, 6.5, 0.08, 'banner'], ['N', 2.6, 6.4, 0.3, 2.3, 0.04, 'pink'], ['N', 8, 9.3, 0, 2.3, 0.05, 'shut'], ['N', 12.2, 13.4, 0.8, 2.2, 0.05, 'shut'], ['N', 17.2, 17.9, 0.3, 2.3, 0.05, 'shut'],
  ],
  pictures: {
    muralA: [600, 161, mural(0)], muralB: [600, 161, mural(1)], gagarin: [535, 270, gagarin], fascia: [600, 60, fascia], doors: [240, 200, doors], poster: [180, 97, poster], street: [66, 42, street], banner: [210, 315, banner],
    blue: [310, 105, tags(41, '#84858d', ['#4a4c9c', '#33323c', '#5b5cab'], 10)], corner: [155, 225, tags(59, '#7e7f87', ['#4a4c9c', '#33323c', '#3f7f80'], 15)], mauve: [340, 161, tags(23, '#84858d', ['#a866a8', '#33323c'], 10)], pink: [340, 179, pink], shut: [120, 200, shut],
  },
  glows: [['E', 9.4, 1.2, 3, 2, 1.8, 1]],
  street: [['clear', 'E', 5.2, 4.2, 1.5, 'tree'], ['clear', 'E', 13.7, 3.8, 1.5, 'tree'], ['mulberry', 'E', 2.3, 1.7, 0.9], ['mulberry', 'E', 5.2, 1.7, 0.7]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_14': { 29793: hall } };
