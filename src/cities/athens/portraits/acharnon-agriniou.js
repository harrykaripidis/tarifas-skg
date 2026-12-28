// Αχαρνών with Αγρινίου and Εφέσου. Measured on Mapillary 551029196397205, 708774910248923, 4810992049023918, 118642987469464, 3187843294828834, 1679808935713260 and 163899089366787 (April 2022).
// The photos lie some two to four metres south of the map: every measure along the fronts is moved back by that.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-585, -3046];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const roller = (g, x, y, w, h, col, dark) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 3; k < y + h; k += 7) g.fillRect(x, k, w, 2); };
/** Strokes that stand for a line nobody can read, or that does not belong here. */
const strokes = (g, x, y, w, h, col, seed = 5) => { const r = dice(seed); g.fillStyle = col; for (let k = x; k < x + w; ) { const a = h * (0.4 + 0.5 * r()); g.fillRect(k, y + h * 0.2 * r(), Math.min(a, x + w - k), h * 0.75), (k += a + h * (r() < 0.2 ? 0.7 : 0.22)); } };
/** Fat loops of a spray can. */
const spray = (g, x, y, w, h, n, line, fill, seed) => {
  const r = dice(seed), a = w / n; g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    const cx = x + a * (k + 0.5), cy = y + h * (0.45 + 0.1 * r()); g.beginPath(), g.ellipse(cx, cy, a * (0.45 + 0.15 * r()), h * (0.34 + 0.12 * r()), r() - 0.5, 0, 7);
    if (fill) (g.fillStyle = fill), g.fill(); (g.strokeStyle = line), (g.lineWidth = Math.max(2, h * 0.035)), g.stroke();
    g.beginPath(), g.moveTo(cx - a * 0.25, cy + h * 0.2 * r()), g.quadraticCurveTo(cx, cy - h * 0.3, cx + a * 0.2, cy + h * 0.2 * r()), g.stroke();
  }
};
const scrawl = (g, x, y, w, h, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = 3), g.beginPath(), g.moveTo(x, y + h / 2); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - 0.5)) / 8 + 10 * r(), y + h * r(), x + (w * k) / 8, y + h * r()); g.stroke(); };
const slant = (g, text, x, y, wide, size, col) => { g.save(), g.transform(1, 0, -0.22, 1, x, y), says(g, text, 0, 0, wide, 'slab', size, col), g.restore(); };
const street = (name) => plate(80, 44, '#1d3f8c', [['ΟΔΟΣ', 0.27, 'plain', 11, '#fff'], [name, 0.66, 'plain', 14, '#fff']]);

// ---- the awning maker

function tentes(g, w, h) {
  ground(g, w, h, '#d9b892'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, 'rgba(120,95,70,.35)'), f.addColorStop(0.4, 'rgba(120,95,70,0)'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#4d7b66'), g.fillRect(0, 0, w, h * 0.09); for (let k = 0; k < 17; k++) g.beginPath(), g.arc((w * (k + 0.5)) / 17, h * 0.09, w / 36, 0, Math.PI), g.fill();
  says(g, 'ΤΕΝΤΕΣ', w / 2, h * 0.5, w * 0.88, 'plain', h * 0.42, '#4f8270', 800), strokes(g, w * 0.1, h * 0.82, w * 0.8, h * 0.09, '#4a4038', 9);
}
const tentesSmall = (g, w, h) => { ground(g, w, h, '#e6e0cf'), says(g, 'ΤΕΝΤΕΣ', w / 2, h * 0.36, w * 0.8, 'plain', h * 0.46, '#5b8f88', 800), strokes(g, w * 0.16, h * 0.7, w * 0.68, h * 0.17, '#4a4540', 3); };
function sweets(g, w, h) {
  ground(g, w, h, '#a9b93c'); (g.fillStyle = '#d8c9c2'), g.fillRect(8, 8, w - 16, h - 16); const r = dice(21);
  for (let k = 0; k < 90; k++) (g.fillStyle = ['#c2426a', '#e3c13a', '#3f8a49', '#d9654a', '#efe6d8', '#a03b86'][k % 6]), g.fillRect(8 + (w * 0.72) * r(), 10 + (h - 42) * r(), 10 + 16 * r(), 8 + 12 * r());
  (g.fillStyle = '#f0f0ea'), g.fillRect(w * 0.76, 10, w * 0.21, h * 0.42), (g.fillStyle = '#2d5fb0'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.76, 12 + k * h * 0.11, w * 0.21, h * 0.055);
  for (let k = 0; k < 4; k++) (g.fillStyle = ['#c23b3b', '#2d4f9e', '#e0b431', '#3f8a49'][k]), g.fillRect(w * (0.55 + 0.11 * k), h * 0.66, w * 0.09, h * 0.24);
}
function mini(g, w, h) {
  ground(g, w, h, '#1c1a1a'); const r = dice(8);
  for (let y = 0; y < 5; y++) { for (let k = 0; k < 22; k++) (g.fillStyle = ['#b64a3c', '#d0b04a', '#5d8a62', '#d8d2c4', '#6a6fa8'][(r() * 5) | 0]), g.fillRect(w * (0.2 + 0.034 * k), h * (0.16 + 0.15 * y), w * 0.024, h * 0.09); (g.fillStyle = '#5a5550'), g.fillRect(w * 0.2, h * (0.26 + 0.15 * y), w * 0.75, 3); }
  (g.fillStyle = '#c9c4c8'), g.fillRect(0, 0, w * 0.16, h), (g.fillStyle = '#a02c5a'); for (let k = 0; k < 5; k++) g.fillRect(w * 0.02, h * (0.05 + 0.17 * k), w * 0.12, h * 0.07);
  (g.fillStyle = '#0c0c0d'), g.fillRect(w * 0.55, h * 0.12, w * 0.24, h * 0.88), (g.fillStyle = '#c4202c'), g.fillRect(w * 0.27, h * 0.58, w * 0.22, h * 0.4), says(g, '♥', w * 0.38, h * 0.76, w * 0.2, 'plain', h * 0.2, '#f3e6e0');
}
const sport = (g, w, h) => { ground(g, w, h, '#b5aea0'), strokes(g, w * 0.05, h * 0.3, w * 0.62, h * 0.42, '#8e877a', 12), (g.fillStyle = '#a8283a'), g.fillRect(w * 0.76, h * 0.2, w * 0.21, h * 0.55), says(g, 'sport', w * 0.865, h * 0.48, w * 0.18, 'plain', h * 0.36, '#f0e8e2'); };
const shutter = (g, w, h) => { roller(g, 0, 0, w, h, '#343c3a', '#232a29'); for (let y = 6; y < h * 0.4; y += 11) for (let x = w * 0.66; x < w * 0.95; x += 13) (g.fillStyle = '#8d7a52'), g.fillRect(x, y, 6, 5); };
const brown = (g, w, h) => { roller(g, 0, 0, w, h, '#5e5a52', '#46423c'); };
function grille(g, w, h) { ground(g, w, h, '#1f2122'); (g.strokeStyle = '#77736a'), (g.lineWidth = 2), g.beginPath(); for (let x = -h; x < w; x += 13) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); (g.strokeStyle = '#7f96a5'), (g.lineWidth = 8), g.strokeRect(0, 0, w, h); }

const PEACH = 0xd8c3a0, DARKRAIL = 0x5b554c;
const tent = {
  name: 'acharnon-agriniou tentes', at: AT, seed: 1483, levels: 6, gf: 5, fh: 3.1, back: 0, first: 1, sun: true, paint: PEACH, slab: [0.2, 0xc3b8a4], worn: 0.35,
  flats: { rail: 'bars', iron: DARKRAIL, cloth: 0x6e6a62, stripes: false },
  ring: [[25.9, -11, 2], [24.9, -7.2, 2], [29.4, -6.3, 0], [27.2, 3.6, 2], [26.7, 4.9, 1], [10.3, 1.3, 1], [13.9, -12.9, 2], [15.4, -12.3, 1], [15.8, -13.1, 0]],
  frames: { G: { wall: 4 }, N: { wall: 5 }, L: { wall: 7 } },
  storeys: { 4: [[3.2, 'blind'], [10, 'flats', { cloth: 0x2d3f57 }], [16.4, 'flats', { cloth: 0x2d3f57 }], [16.83, 'blind']], 5: [[0.2, 'blind'], [5.6, 'flats'], [10, 'flats'], [14.66, 'blind']], 7: [[0.92, 'blind']] },
  plain: [['N', 0, 6.6, -0.8, 5, 0, 0x8b8377], ['N', 6.6, null, -0.8, 5, 0, 0xd3c3a4], ['G', 0, 5.3, -0.8, 5, 0, 0xb8a88c], ['G', 5.3, null, -0.8, 5, 0, 0x8f8a80, 0.5], ['L', 0, null, -0.8, 5, 0, 0x8b8377]],
  panes: [
    ...[1, 2, 3, 4, 5].flatMap((k) => { const y = 5 + 3.1 * (k - 1); return [['N', 11.6, 13.2, y, y + 3.08, 0.04, WINDOW, 0, 1, k], ['G', 0.9, 2.4, y, y + 3.08, 0.04, WINDOW, 0, 1, k]]; }),
    ['N', 7.1, 9.5, 0, 2.7, 0.05, BIG, SMALL, 2], ['N', 10.2, 11.2, 0, 2.3, 0.05, DOOR], ['N', 11.3, 14.4, 0.4, 2.4, 0.05, SHOP, SMALL], ['G', 9.3, 11.6, 0, 3.8, 0.05, DOOR],
  ],
  boxes: [
    ['N', 0, 0.2, -0.8, 5, 0, 0.12, 0xa89e8d], ['N', 3.45, 3.8, -0.8, 5, 0, 0.14, 0xb5aa97], ['N', 6.6, 6.95, -0.8, 5, 0, 0.16, 0xd9c8a4], ['N', 9.75, 9.98, -0.8, 5, 0, 0.16, 0xd9c8a4],
    ['N', 3.8, 6.6, 3.35, 4.8, 0, 0.03, 0x35322e], ['N', 0.8, 3.2, 4.1, 4.8, 0, 0.03, 0x4a4640], ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => ['N', 0.9 + 0.3 * k, 0.96 + 0.3 * k, 4.1, 4.8, 0.03, 0.08, 0xaaa396]),
    ['N', 8.6, 9.5, 2.95, 3.6, 0, 0.35, 0xd5d2c8], ['N', -0.05, 0.6, 3.4, 4, 0.12, 0.45, 0xcfccc2],
    ['G', 9, 9.28, -0.8, 4.6, 0, 0.12, 0x7f9db3], ['G', 11.62, 11.9, -0.8, 4.6, 0, 0.12, 0x7f9db3], ['G', 15.1, 15.5, -0.8, 4.6, 0, 0.12, 0x7f9db3], ['G', 9, 15.5, 4.35, 4.6, 0, 0.13, 0x7f9db3], ['G', 5.3, 8.9, 3.4, 4.6, 0, 0.03, 0x47433c],
    ['N', 0, 14.66, 20.5, 20.75, 0, 0.7, 0xc9bfac], ['G', 0, 16.83, 20.51, 20.74, 0, 0.7, 0xc9bfac],
    ...[1, 5, 9.6].map((u) => ['N', u, u + 0.09, 20.7, 22.7, -0.6, -0.51, 0xe4e2dc]), ['N', 1, 9.7, 22.6, 22.7, -0.6, -0.51, 0xe4e2dc],
  ],
  cloths: [['N', 0.1, 3.4, 2.9, 1.3, 0.6, 0x99958c], ['N', 7.1, 9.6, 2.85, 0.9, 0.5, 0xd9bd72], ['N', 5.8, 9.8, 19.9, 1.4, 1, 0xb5714f]],
  boards: [
    ['N', 10, 14.62, 2.75, 4.95, 0.12, 'aa tentes', 0], ['G', 0.04, 5.2, 2.75, 4.95, 0.12, 'aa tentes', 0], ['N', 6.98, 9.72, 3.95, 4.9, 0.18, 'aa small', 0], ['N', 0.35, 3.42, 2.95, 4.02, 0.16, 'aa sweets', 0.15],
    ['N', 0.35, 3.42, 0, 2.8, 0.06, 'aa mini', 0.35], ['N', 3.82, 6.58, 2.8, 3.35, 0.14, 'aa sport', 0], ['N', 3.82, 6.58, 0, 2.8, 0.06, 'aa shutter', 0], ['G', 5.4, 8.9, 0, 3.35, 0.06, 'aa brown', 0], ['G', 11.95, 15.05, 0.3, 4.3, 0.06, 'aa grille', 0],
  ],
  pictures: { 'aa tentes': [486, 220, tentes], 'aa small': [280, 97, tentesSmall], 'aa sweets': [330, 115, sweets], 'aa mini': [290, 264, mini], 'aa sport': [260, 52, sport], 'aa shutter': [210, 213, shutter], 'aa brown': [120, 115, brown], 'aa grille': [155, 200, grille] },
  glows: [['N', 1.9, 1.3, 2.6, 1.8, 1.9, 1.2]],
  rails: [['N', -1, 13, -0.1, 0.95, 5.2, 'bars', 0x34332f]],
  street: [['clear', 'N', 4.2, 5.9, 3, 'tree'], ['mulberry', 'N', 4, 4.3, 0.75], ['mulberry', 'N', 9.3, 3.6, 0.95]],
};

// ---- the barber's

const barber = (g, w, h) => { ground(g, w, h, '#15151a'), says(g, 'ΚΟΥΡΕΙΟ', w / 2, h * 0.4, w * 0.72, 'slab', h * 0.5, '#8d8d86', 400), scrawl(g, w * 0.4, h * 0.68, w * 0.2, h * 0.22, '#b9b9b2', 14); };
const gas = (g, w, h) => { ground(g, w, h, '#dfe3e2'), strokes(g, w * 0.08, h * 0.08, w * 0.84, h * 0.2, '#3a56a0', 4), says(g, 'ΠΕΤΡΟΓΚΑΖ', w / 2, h * 0.52, w * 0.74, 'plain', h * 0.32, '#23459c', 800), strokes(g, w * 0.2, h * 0.77, w * 0.6, h * 0.13, '#3a56a0', 6); };
const bottle = (g, w, h) => { ground(g, w, h, '#dce4ea'), (g.fillStyle = '#1e5a9c'), g.fillRect(0, 0, w, h * 0.2), g.beginPath(), g.ellipse(w / 2, h * 0.62, w * 0.3, h * 0.27, 0, 0, 7), g.fill(), g.fillRect(w * 0.38, h * 0.28, w * 0.24, h * 0.14); };
function purple(g, w, h) {
  ground(g, w, h, '#2c2670'); strokes(g, w * 0.2, h * 0.05, w * 0.72, h * 0.08, '#d9d6ee', 31), says(g, '8', w * 0.1, h * 0.1, w * 0.1, 'plain', h * 0.17, '#f0eef8', 800), strokes(g, w * 0.2, h * 0.16, w * 0.5, h * 0.04, '#9f98d8', 7);
  for (let k = 0; k < 9; k++) strokes(g, w * 0.03, h * (0.28 + 0.075 * k), w * 0.14, h * 0.03, '#cfcaf0', 40 + k);
  const pane = (x, a) => { const f = g.createLinearGradient(x, 0, x + a, h); f.addColorStop(0, '#4d6470'), f.addColorStop(1, '#1b2329'), (g.fillStyle = f), g.fillRect(x, h * 0.24, a, h * 0.72); };
  pane(w * 0.2, w * 0.4), pane(w * 0.66, w * 0.24); (g.fillStyle = '#c3dcea'), g.fillRect(w * 0.24, h * 0.64, w * 0.32, h * 0.26), (g.fillStyle = '#3f8fbd'), g.fillRect(w * 0.24, h * 0.76, w * 0.32, h * 0.14), (g.fillStyle = '#d7dbe0'), g.beginPath(), g.ellipse(w * 0.4, h * 0.4, w * 0.12, h * 0.035, -0.1, 0, 7), g.fill();
  (g.fillStyle = '#1f6fae'), g.fillRect(w * 0.61, h * 0.24, w * 0.045, h * 0.76), g.fillRect(w * 0.91, h * 0.24, w * 0.09, h * 0.76);
}
function iron(g, w, h) { ground(g, w, h, '#8f8c84'), (g.fillStyle = '#2b2b2a'), g.fillRect(6, 6, w - 12, h * 0.66); (g.strokeStyle = '#b9b5aa'), (g.lineWidth = 3); for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) g.strokeRect(9 + (x * (w - 18)) / 6, 9 + (y * h * 0.64) / 6, (w - 18) / 9, h * 0.07); g.fillStyle = '#8f8c84'; g.fillRect(w / 2 - 3, 0, 6, h); }
function tiles(g, w, h) { ground(g, w, h, '#85868c'); (g.strokeStyle = '#4c4d58'), (g.lineWidth = 3); for (let y = 0; y < h; y += w / 2) for (let x = 0; x < w; x += w / 2) g.beginPath(), g.arc(x + w / 4, y + w / 4, w / 6, 0, 7), g.stroke(); }

const GREY = 0xa49d91, BLACK = 0x1b1b20;
const kour = {
  name: 'acharnon-agriniou barber', at: AT, seed: 1895, levels: 6, gf: 4, fh: 3.05, back: 0, first: 1, sun: true, paint: GREY, slab: [0.17, 0x9a9387], worn: 0.5,
  flats: { rail: 'ornate', iron: 0x4b4843, cloth: 0x2c6b55, stripes: false },
  ring: [[22.2, 20.1, 2], [19.9, 19.7, 2], [18.8, 24.6, 0], [6.1, 22, 1], [9.4, 7.3, 1], [24.2, 10.4, 0]],
  frames: { N: { wall: 3 }, G: { wall: 4 } },
  storeys: { 3: [[1.2, 'blind'], [5, 'flats'], [8.1, 'blind'], [13.4, 'flats'], [15.03, 'blind']], 4: [[0.4, 'blind'], [5.6, 'flats', { rail: 'wall', iron: 0xb2ada2, cloth: 0x8b8a84 }], [7, 'blind'], [9.6, 'flats', { cloth: false }], [12, 'blind'], [14.6, 'flats', { cloth: false }], [15.16, 'blind']] },
  plain: [['N', 0, 4.3, -0.8, 4, 0, BLACK], ['N', 4.3, 10.2, -0.8, 4, 0, 0xb3ab9a], ['N', 10.2, null, -0.8, 4, 0, 0x2c2670], ['G', 0, 11.6, -0.8, 4, 0, 0x7c766c, 0.7], ['G', 11.6, null, -0.8, 4, 0, BLACK]],
  panes: [
    ...[1, 2, 3, 4, 5].flatMap((k) => { const y = 4 + 3.05 * (k - 1); return [['N', 5.8, 7.3, y, y + 3.03, 0.04, WINDOW, 0, 1, k], ['N', 13.6, 14.8, y, y + 3.03, 0.04, WINDOW, 0, 1, k], ['G', 10.1, 11.5, y, y + 3.03, 0.04, WINDOW, 0, 1, k]]; }),
    ['N', 1.3, 3.5, 0.15, 2.8, 0.05, BIG, SMALL, 2], ['N', 5, 6.9, 0.05, 2.9, 0.05, BIG, SMALL, 2], ['G', 12, 14, 0.9, 2.6, 0.05, SHOP, SMALL], ['G', 7.2, 8.2, 1.3, 2.3, 0.05, SHOP, OFFICE], ['G', 9.2, 10.2, 1.3, 2.3, 0.05, SHOP, OFFICE], ['G', 1.2, 2.8, 0, 2.6, 0.05, DOOR],
  ],
  boxes: [
    ['N', 0, 1.28, -0.8, 0.6, 0, 0.06, 0xcac8c2], ['N', 3.55, 4.3, -0.8, 0.6, 0, 0.06, 0xcac8c2], ['G', 11.6, 15.1, -0.8, 0.6, 0, 0.06, 0xbdbab3],
    ...[[1.2, 1.3], [3.5, 3.6]].map(([a, z]) => ['N', a, z, 0.1, 2.85, 0, 0.1, 0xd9d9d6]), ['G', 11.9, 14.1, 2.6, 2.7, 0, 0.09, 0xd9d9d6], ['G', 11.9, 14.1, 0.8, 0.9, 0, 0.09, 0xd9d9d6],
    ['G', 14.2, 14.95, 2.5, 3.05, 0, 0.35, 0xcfcdc5], ['N', 0, 15.03, 19.25, 19.45, 0, 0.45, 0xa89f90], ['G', 0, 15.16, 19.26, 19.44, 0, 0.45, 0xa89f90], ['N', 0.8, 4.3, 0, 0.12, 0.06, 0.5, 0xd2d0ca],
  ],
  cloths: [['N', 1.4, 4.9, 9.75, 1.4, 0.7, 0x2f7d63], ['N', 8.3, 13.2, 9.75, 1.4, 0.9, 0x2a604f]],
  boards: [
    ['N', 0.72, 4.28, 2.87, 3.75, 0.14, 'aa barber', 0.12], ['N', 4.98, 6.95, 2.98, 3.68, 0.1, 'aa gas', 0.12], ['N', 4.36, 4.92, 1, 2.2, 0.07, 'aa bottle', 0], ['N', 6.98, 7.5, 1, 2.2, 0.07, 'aa bottle', 0],
    ['N', 7.7, 9.3, 0, 2.45, 0.06, 'aa iron', 0], ['N', 10.3, 14.95, 0, 3.7, 0.07, 'aa purple', 0.2], ['N', 0.04, 0.68, 0.6, 2.9, 0.05, 'aa tiles', 0], ['N', 0.08, 0.64, 3.05, 3.38, 0.06, 'aa acharnon', 0], ['G', 13.6, 14.15, 3.1, 3.42, 0.06, 'aa agriniou', 0],
  ],
  pictures: { 'aa barber': [380, 94, barber], 'aa gas': [226, 80, gas], 'aa bottle': [56, 120, bottle], 'aa iron': [120, 184, iron], 'aa purple': [395, 314, purple], 'aa tiles': [48, 172, tiles], 'aa acharnon': street('ΑΧΑΡΝΩΝ'), 'aa agriniou': street('ΑΓΡΙΝΙΟΥ') },
  glows: [['N', 2.4, 1.2, 2.4, 1.6, 1.9, 1.1], ['N', 12.4, 1.2, 2.8, 2, 1.9, 1.1]],
  street: [['mulberry', 'N', 14, 2.8, 1], ['bollard', 'N', 1.2, 2.6], ['bollard', 'N', 3.2, 2.6], ['planter', 'N', 7.3, 0.7]],
};

// ---- the chemist's, shut for years

const chemist = (g, w, h) => { ground(g, w, h, '#dcdcda'), says(g, 'ΦΑΡΜΑΚΕΙΟ', w * 0.5, h * 0.52, w * 0.92, 'plain', h * 0.58, '#3a9c9c', 400); (g.strokeStyle = '#3a9c9c'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.08, h * 0.5, h * 0.4, 2.2, 4.9), g.stroke(), g.beginPath(), g.arc(w * 0.9, h * 0.5, h * 0.42, -1.8, 0.9), g.stroke(); };
const chemistSide = plate(240, 60, '#dcdcda', [['Φαρμακείο', 0.52, 'plain', 38, '#2f8f6a']]);
function wild(g, w, h) { roller(g, 0, 0, w, h, '#2c2b2c', '#1c1b1c'), spray(g, w * 0.05, h * 0.05, w * 0.42, h * 0.4, 5, '#8a3a40', '#5c2a2e', 11), spray(g, w * 0.5, h * 0.08, w * 0.45, h * 0.4, 5, '#77726e', '#3a3436', 19), spray(g, w * 0.03, h * 0.3, w * 0.92, h * 0.62, 7, '#c4c1bc', '#141317', 33); (g.fillStyle = '#5b7a55'), g.fillRect(0, 0, 6, h), g.fillRect(w - 6, 0, 6, h); }
function tagged(g, w, h) { roller(g, 0, 0, w, h, '#6a7566', '#566152'), (g.fillStyle = '#4c6e4c'), g.fillRect(0, h * 0.88, w, h * 0.12), spray(g, w * 0.06, h * 0.24, w * 0.88, h * 0.62, 5, '#3f4442', '#8b8f8a', 27), scrawl(g, w * 0.12, h * 0.04, w * 0.75, h * 0.14, '#b9c0b6', 16); }
const post = (g, w, h) => { ground(g, w, h, '#cfcdc8'), scrawl(g, 4, h * 0.05, w - 8, h * 0.3, '#1c1c1e', 5), scrawl(g, 4, h * 0.35, w - 8, h * 0.3, '#1c1c1e', 71), scrawl(g, 4, h * 0.62, w - 8, h * 0.25, '#1c1c1e', 23); };
const cross = (g, w, h) => { ground(g, w, h, '#dcdcda'), (g.fillStyle = '#1f9e78'), g.fillRect(w * 0.34, 0, w * 0.32, h), g.fillRect(0, h * 0.34, w, h * 0.32); };

const PALE = 0xd9d5cb, BLUE = 0x66748a, OCHRE = 0xb98a4e;
const farm = {
  name: 'acharnon-agriniou chemist', at: AT, seed: 14725, levels: 7, gf: 4.8, fh: 3.05, back: 1, first: 1, sun: true, paint: PALE, slab: [0.5, 0xdedcd5],
  flats: { rail: 'wall', iron: BLUE, cloth: OCHRE, stripes: false },
  ring: [[-29, 11.8, 0], [-26.1, -2.3, 1], [-25.2, -2.1, 2], [-24.9, -3.2, 1], [-14.8, -1.3, 1], [-17.6, 13.1, 2], [-19, 12.8, 2], [-19.2, 13.7, 0]],
  frames: { W: { wall: 1 }, E: { wall: 3 }, N: { wall: 4 } },
  storeys: { 1: [[1, 'blind']], 3: [[10.35, 'flats']], 4: [[5.4, 'flats', { cloth: 0xc9c5ba }], [14.63, 'flats']] },
  plain: [['N', 0, null, -0.8, 4.8, 0, 0xcfccc4, 0.4], ['E', 0, null, -0.8, 4.8, 0, 0xc6c2b9, 0.4], ['W', 0, null, -0.8, 4.8, 0, 0xc6c2b9]],
  panes: [['E', 7.6, 9.4, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ['N', 0, 15.7, 3, 4.55, 0, 1.25, 0xdcdcda], ['E', 0, 8.6, 3.01, 4.54, 0, 1.05, 0xdcdcda],
    ['N', 6.4, 6.8, -0.8, 3, 0, 0.12, 0xd6d4ce], ['N', 10.35, 10.75, -0.8, 3, 0, 0.12, 0xd6d4ce], ['N', 1, 14, 2.55, 2.85, 0, 0.35, 0x9f9c94],
    ...[5, 9.4, 13.8].map((u) => ['N', u, u + 0.28, 4.6, 4.8, 1.25, 1.6, 0x2a2b2c]),
  ],
  cloths: [['N', 0.8, 14.1, 2.95, 1.2, 0.35, 0xb5b1a8], ['N', 6, 13.3, 7.6, 1.6, 0.9, OCHRE], ['N', 0.4, 5, 7.6, 1.4, 0.8, 0xbdb9ae], ['N', 0.4, 5, 10.65, 1.5, 0.9, 0xb27a4c], ['N', 6, 13.3, 13.7, 1.5, 0.9, 0xc09a55], ['N', 0.4, 5.2, 19.8, 1.5, 1, 0xcfcbc0], ['N', 5.6, 9.4, 19.8, 1.5, 1, 0xcfcbc0], ['N', 9.8, 13, 19.8, 1.5, 1, 0xcfcbc0]],
  boards: [
    ['N', 5.2, 10.6, 3.15, 4.4, 1.3, 'aa chemist', 0], ['E', 1.2, 4.2, 3.4, 4.15, 1.1, 'aa chemist side', 0], ['N', 14.55, 15.35, 3.4, 4.2, 1.32, 'aa cross', 0.6],
    ['N', 1.7, 6.38, 0, 2.55, 0.07, 'aa wild', 0], ['N', 6.82, 10.33, 0, 2.55, 0.07, 'aa tagged', 0], ['N', 10.77, 14, 0, 2.55, 0.07, 'aa tagged', 0], ['N', 14.05, 14.6, 0.2, 2, 0.05, 'aa post', 0], ['N', 0.9, 1.65, 0.1, 2.2, 0.05, 'aa post', 0],
    ['N', 14.03, 14.6, 2.1, 2.42, 0.06, 'aa acharnon2', 0], ['E', 0.4, 3.4, 0, 2.8, 0.06, 'aa blind', 0], ['E', 3.8, 7, 0, 2.8, 0.06, 'aa blind', 0],
  ],
  pictures: { 'aa chemist': [540, 125, chemist], 'aa chemist side': chemistSide, 'aa cross': [80, 80, cross], 'aa wild': [420, 228, wild], 'aa tagged': [310, 225, tagged], 'aa post': [55, 180, post], 'aa acharnon2': street('ΑΧΑΡΝΩΝ'), 'aa blind': [120, 112, (g, w, h) => roller(g, 0, 0, w, h, '#a09c93', '#857f76')] },
  rails: [['N', 6, 14, -0.1, 0.95, 9.6, 'bars', 0x34332f]],
  street: [['clear', 'N', 7.8, 10.6, 3, 'tree'], ['mulberry', 'N', 9.6, 8.6, 0.65]],
};

// ---- the market

function baltika(g, w, h) { ground(g, w, h, '#c9ccd2'), slant(g, 'BALTIKA', w * 0.5, h * 0.36, w * 0.88, h * 0.62, '#27284e'), slant(g, 'MARKET', w * 0.26, h * 0.82, w * 0.4, h * 0.27, '#a5283a'), (g.fillStyle = '#a82a36'), g.fillRect(w * 0.84, h * 0.66, w * 0.14, h * 0.3), says(g, 'ΑΧΑΡΝΩΝ', w * 0.91, h * 0.76, w * 0.12, 'plain', h * 0.13, '#f2e6e2'), strokes(g, w * 0.88, h * 0.85, w * 0.06, h * 0.08, '#f2e6e2', 3); }
const blob = (g, x, y, a, b, col) => { (g.fillStyle = '#ece9e4'), g.fillRect(x - a * 1.25, y - b * 0.7, a * 2.5, b * 2), (g.fillStyle = col), g.beginPath(), g.ellipse(x, y, a, b, 0, 0, 7), g.fill(), (g.fillStyle = 'rgba(255,240,230,.75)'), g.beginPath(), g.ellipse(x - a * 0.1, y - b * 0.2, a * 0.5, b * 0.3, 0.3, 0, 7), g.fill(); };
function shelves(g, w, h) {
  ground(g, w, h, '#4a4338'); const r = dice(77);
  for (let y = 0; y < 6; y++) for (let k = 0; k < 40; k++) (g.fillStyle = ['#c79a4a', '#a8402f', '#d8cfb8', '#6b7f4d', '#8c5a34', '#c9b27a'][(r() * 6) | 0]), g.fillRect((w * k) / 40, h * (0.05 + 0.12 * y), w / 50, h * 0.08);
  (g.fillStyle = '#dcd8cf'), g.fillRect(w * 0.2, 0, w * 0.2, h * 0.75), (g.fillStyle = '#a7382e'), g.fillRect(w * 0.02, h * 0.1, w * 0.13, h * 0.55);
  blob(g, w * 0.12, h * 0.82, w * 0.09, h * 0.13, '#c02a26'), blob(g, w * 0.43, h * 0.84, w * 0.05, h * 0.1, '#c02a26'), blob(g, w * 0.72, h * 0.84, w * 0.07, h * 0.11, '#c4525a');
  (g.fillStyle = '#d5d5d2'); for (const x of [0, 0.395, 0.6, 0.985]) g.fillRect(w * x, 0, w * 0.015, h); g.fillRect(0, 0, w, 4);
}
function entrance(g, w, h) {
  ground(g, w, h, '#1d1f22'); (g.fillStyle = '#a3b8b2'), g.fillRect(0, 0, w * 0.33, h), says(g, 'ГАСТРОНОМ', w * 0.165, h * 0.09, w * 0.3, 'slab', h * 0.1, '#f2f2ee'), says(g, 'SPOŻYWCZY', w * 0.165, h * 0.23, w * 0.3, 'slab', h * 0.1, '#f2f2ee'), blob(g, w * 0.17, h * 0.8, w * 0.11, h * 0.12, '#4fa05a'), (g.fillStyle = '#c0322c'), g.beginPath(), g.arc(w * 0.17, h * 0.68, h * 0.06, 0, 7), g.fill();
  const r = dice(5); for (let k = 0; k < 40; k++) (g.fillStyle = ['#7a5a3a', '#8c3a2c', '#8a8a70'][k % 3]), g.fillRect(w * (0.37 + 0.18 * r()), h * (0.15 + 0.5 * r()), 9, 8);
  (g.fillStyle = '#5e8f93'), g.fillRect(w * 0.68, 0, w * 0.32, h), (g.fillStyle = 'rgba(20,30,34,.6)'), g.fillRect(w * 0.7, h * 0.1, w * 0.18, h * 0.86), (g.fillStyle = '#e6e6e2'); for (const x of [0, 0.33, 0.58, 0.66, 0.98]) g.fillRect(w * x, 0, w * 0.02, h); g.fillRect(0, 0, w, 4);
}
const teal = (marks) => (g, w, h) => { ground(g, w, h, '#6fa9a6'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, 'rgba(255,255,255,.12)'), f.addColorStop(1, 'rgba(20,50,60,.18)'), (g.fillStyle = f), g.fillRect(0, 0, w, h); if (marks === 1) scrawl(g, w * 0.15, h * 0.28, w * 0.5, h * 0.5, '#15171a', 9), scrawl(g, w * 0.25, h * 0.3, w * 0.45, h * 0.4, '#15171a', 29); if (marks === 2) scrawl(g, w * 0.03, h * 0.05, w * 0.5, h * 0.16, '#26407e', 9), scrawl(g, w * 0.6, h * 0.03, w * 0.34, h * 0.18, '#1b1c20', 13), scrawl(g, w * 0.2, h * 0.3, w * 0.5, h * 0.14, '#4a7f8a', 50), scrawl(g, w * 0.55, h * 0.55, w * 0.35, h * 0.12, '#3c5f86', 41); if (marks === 3) scrawl(g, w * 0.07, h * 0.3, w * 0.13, h * 0.1, '#2b3436', 3); (g.strokeStyle = '#c9c9c4'), (g.lineWidth = 8), g.strokeRect(0, 0, w, h); };

const IVORY = 0xd3ccbd, WHITE = 0xd9d8d3, BEIGE = 0xb9ab96;
const market = {
  name: 'acharnon-agriniou baltika', at: AT, seed: 12303, levels: 6, gf: 4.8, fh: 2.95, back: 0, first: 1, sun: true, paint: IVORY, slab: [0.26, 0xd2cdc2], worn: 0.25,
  flats: { rail: 'bars', iron: 0x99958b, cloth: BEIGE, stripes: false },
  ring: [[-29.4, -23.4, 2], [-21.5, -21.8, 2], [-20.8, -23.3, 0], [-10.4, -21.1, 2], [-10.6, -19.1, 2], [-9.4, -18.7, 1], [-12.6, -8.5, 1], [-31.2, -12.2, 0]],
  frames: { N: { wall: 5 }, E: { wall: 6 } },
  storeys: { 5: [[9.9, 'flats'], [10.69, 'blind']], 6: [[0.3, 'blind'], [9.8, 'flats'], [18.96, 'flats']] },
  panes: [],
  plain: [['N', 0, null, -0.8, 4.8, 0, WHITE], ['E', 0, null, -0.8, 4.8, 0, 0xc9c8c4, 0.3]],
  boxes: [
    ['N', -1.25, 10.55, 2.95, 4.55, 0, 1.3, 0xdddcd8], ['E', 10.3, 18.9, 2.96, 4.54, 0, 1.25, 0xdddcd8],
    ['N', 0.8, 5.35, 2.25, 2.7, 0, 0.3, 0xa9a69e], ['N', 6.05, 10.05, 2.25, 2.7, 0, 0.3, 0xa9a69e], ['N', 0.8, 10.05, -0.8, 0.12, 0, 0.1, 0xbab7b0],
    ['E', 10.4, 18.6, 2.72, 2.95, 0, 0.08, 0x8b8a86], ['E', 5.1, 10, 3.55, 4.7, 0, 0.05, 0xb9b9b4], ['E', 0.9, 4, 3.55, 4.7, 0, 0.05, 0xb9b9b4], ['E', 5.1, 10, 2.85, 3.5, 0, 0.05, 0xa7adb5], ['E', 0.9, 4, 2.85, 3.5, 0, 0.05, 0x96968f],
    ['E', 4.1, 5, -0.8, 4.8, 0, 0.12, 0xd0cfcb], ['E', 10.05, 10.3, -0.8, 4.8, 0, 0.12, 0xd0cfcb], ['E', 13.75, 14.6, -0.8, 2.95, 0, 0.12, 0xd0cfcb], ['E', 10.3, 11, -0.8, 2.95, 0, 0.12, 0xd0cfcb],
    ['E', 9.15, 10.15, 3.1, 4.5, 0.15, 0.6, 0xd9d8d2], ['E', 4.05, 4.95, 3.9, 4.55, 0.12, 0.5, 0xc6c4bd],
    ['N', 0, 10.69, 19.55, 19.8, 0, 1.1, 0xd2cdc2], ['E', 0, 18.96, 19.56, 19.79, 0, 1.1, 0xd2cdc2],
  ],
  rails: [['N', 0, 10.6, 19.8, 0.9, 1.05, 'bars', 0x99958b], ['N', 3, 14, -0.1, 0.95, 7.3, 'bars', 0x34332f]],
  hedges: [['E', 2.5, 7.5, 13.7, 1.1], ['E', 13.5, 15.5, 10.75, 0.9]],
  cloths: [['N', 0.8, 9.2, 7.5, 1.5, 0.35, 0xc9c4b8], ['E', 10.4, 14, 7.5, 1.5, 0.5, BEIGE], ['E', 14.8, 18.6, 7.5, 1.5, 0.5, BEIGE], ['E', 0.6, 9.4, 7.5, 1.3, 0.8, 0x3b4a45], ['N', 0.6, 9.4, 16.35, 1.3, 0.8, 0xd5d2ca], ['E', 0.6, 13, 16.35, 1.3, 0.7, 0xcac6bc]],
  boards: [
    ['N', 2.35, 7.75, 3.2, 4.25, 1.35, 'aa baltika', 0.1], ['N', 0.82, 5.33, 0.12, 2.25, 0.07, 'aa shelves', 0.45], ['N', 6.07, 10.03, 0, 2.25, 0.12, 'aa entrance', 0.35],
    ['E', 14.65, 18.2, 0.1, 2.72, 0.07, 'aa teal two', 0], ['E', 11.05, 13.7, 0.1, 2.72, 0.07, 'aa teal one', 0], ['E', 5.1, 10, 0.1, 2.8, 0.07, 'aa teal wide', 0], ['E', 0.9, 4, 0.1, 2.8, 0.07, 'aa pale', 0], ['E', 18.25, 18.85, 2.3, 2.63, 0.06, 'aa efesou', 0],
  ],
  pictures: { 'aa baltika': [600, 117, baltika], 'aa shelves': [430, 203, shelves], 'aa entrance': [390, 222, entrance], 'aa teal one': [190, 188, teal(1)], 'aa teal two': [250, 185, teal(2)], 'aa teal wide': [200, 110, teal(3)], 'aa pale': [40, 36, (g, w, h) => ground(g, w, h, '#9db3b0')], 'aa efesou': street('ΕΦΕΣΟΥ') },
  glows: [['N', 3, 1.2, 3, 2.4, 1.7, 1.2], ['N', 8, 1.2, 3, 2, 1.7, 1.2]],
  street: [['clear', 'N', 7, 9.8, 3, 'tree'], ['mulberry', 'N', 8.4, 5, 1.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_14': { 1483: tent, 1895: kour, 14725: farm, 12303: market } };
