// Βουλής with Ναυάρχου Νικοδήμου. Measured on Mapillary 1508312470277226 and 1950192409180112 (December 2025), and on 355668699924488, 728915931470068, 323093643262338, 167978448943975, 565007788171640 (April 2022)
// and 1110403266203136, 2941347416162998 (March 2022) for what cars and glare hid later.
// The positions of the December photos are some metres off, so widths there were scaled to the walls of the map.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-241, 201];
const glass = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.5, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };

const CREAM = 0xeee2c8, JOINT = '#b19278', TALL = 4.4;
/** Ground floor of the round house: joints all over, and what: [kind, from, to, low, high] in metres. */
const rustic = (wide, what) => (g, w, h) => {
  const m = w / wide, Y = (y) => h - (y / TALL) * h; ground(g, w, h, '#e0d3bb');
  (g.fillStyle = '#d5c6ad'), g.fillRect(0, Y(1.15), w, h);
  (g.fillStyle = JOINT); for (let y = 0.4; y < TALL; y += 0.42) g.fillRect(0, Y(y), w, Math.max(1.6, m * 0.035));
  (g.fillStyle = '#c3aa8a'), g.fillRect(0, Y(1.2), w, m * 0.1);
  for (const [kind, a, z, low, high] of what) {
    const x = a * m, b = (z - a) * m, y = Y(high), t = Y(low) - y;
    if (kind === 'pipe') { (g.fillStyle = '#cdb898'), g.fillRect(x, 0, b, h), (g.fillStyle = '#94795e'), g.fillRect(x + b, 0, 1.5, h); continue; }
    if (kind === 'door') {
      (g.fillStyle = '#8d929a'), g.fillRect(x - m * 0.28, y - m * 0.3, b + m * 0.56, t + m * 0.3), glass(g, x, y, b, t, '#2c211d', '#17110f'), (g.strokeStyle = '#4b3a32'), (g.lineWidth = 2);
      for (const k of [0, 0.5]) for (const q of [0.2, 0.5, 0.78]) g.strokeRect(x + b * k + 5, y + t * q, b / 2 - 10, t * 0.18);
      (g.fillStyle = '#5f6468'), g.fillRect(x + 4, y + 4, b - 8, t * 0.13), (g.fillStyle = '#c9c2b4'), g.fillRect(x - m * 0.4, Y(low), b + m * 0.8, h); continue;
    }
    if (kind === 'cellar') { (g.fillStyle = '#1c1a19'), g.fillRect(x, y, b, t), (g.fillStyle = '#5b4a40'); for (let k = 0; k < b; k += 7) g.fillRect(x + k, y, 2, t); continue; }
    (g.fillStyle = '#efe2c8'), g.fillRect(x - 5, y - 5, b + 10, t + 10), (g.fillStyle = '#8f9c86'), g.fillRect(x, y, b, t);
    if (kind === 'shop') {
      glass(g, x + 5, y + 5, b - 10, t - 10, '#6b3a38', '#2a1b1c'), (g.fillStyle = '#c9c3b6'), g.fillRect(x + 5, y + 5, b - 10, t * 0.17);
      (g.strokeStyle = '#ddd2c4'), (g.lineWidth = 1.4), g.beginPath(); for (const q of [0.36, 0.44, 0.52]) for (let k = 0; k < 9; k++) g.moveTo(x + b * (0.22 + 0.06 * k), y + t * q), g.lineTo(x + b * (0.25 + 0.06 * k), y + t * (q + (k % 2 ? 0.035 : -0.03))); g.stroke();
    } else {
      glass(g, x + 4, y + 4, b - 8, t - 8, '#6c7672', '#262b2b'), (g.fillStyle = '#8f9c86'), g.fillRect(x + b / 2 - 2, y, 4, t), g.fillRect(x, y + t * 0.28, b, 4), g.fillRect(x, y + t * 0.62, b, 2);
    }
    (g.strokeStyle = JOINT), (g.lineWidth = 1.5), g.beginPath(); for (let k = 0; k <= 6; k++) g.moveTo(x + (b * k) / 6, y - 6), g.lineTo(x + b / 2 + (b * (k / 6 - 0.5)) * 1.7, y - m * 0.5); g.stroke();
  }
};
function parking(g, w, h) {
  ground(g, w, h, '#e6e2d6'), says(g, 'PARKING', w * 0.27, h * 0.2, w * 0.44, 'plain', h * 0.25, '#b3262b', 800), says(g, '“O PLATANOS”', w * 0.72, h * 0.2, w * 0.42, 'plain', h * 0.2, '#256b43', 800);
  (g.fillStyle = '#4a4a4c'); for (let r = 0; r < 4; r++) for (let k = 0; k < 9; k++) g.fillRect(w * (0.05 + 0.1 * k), h * (0.44 + 0.13 * r), w * (0.05 + 0.03 * ((k + r) % 2)), h * 0.05);
}
const upright = (g, w, h) => { ground(g, w, h, '#8b8f94'); [...'PARKING'].forEach((c, k) => says(g, c, w / 2, h * (0.1 + 0.135 * k), w, 'plain', h * 0.12, '#b83a3a')); };

const up = [0, 1, 2], F = (k) => 4.7 + 3.3 * k;
// Painted, as the game's own window is a bay of wall with a small window in it, and these are tall and narrow. A few are lit at night.
const sash = (f, a, z, k, o = 0.06) => [f, a - 0.08, z + 0.08, F(k) + 0.8, F(k) + 2.8, o, z - a < 0.7 ? 'slim' : 'sash', (k * 5 + f.length * 3 + Math.round(a * 7)) % 4 ? 0 : 0.2];
const sashes = up.flatMap((k) => [sash('V', 1.25, 2.35, k), sash('R1', 0.4, 1, k), sash('R2', 0.12, 1.3, k), sash('R3', 0.4, 1, k), sash('N', 1.2, 2.1, k), sash('N', 3.6, 4.5, k), sash('N', 6.5, 7.5, k, 0.68), sash('N', 8.1, 9.1, k, 0.68)]);
const wood = (parts) => (g, w, h) => {
  ground(g, w, h, '#f0e6d0'), (g.fillStyle = '#93a08b'), g.fillRect(w * 0.07, h * 0.04, w * 0.86, h * 0.92); const b = (w * 0.8) / parts;
  for (let k = 0; k < parts; k++) for (const [y, t] of [[0.07, 0.2], [0.31, 0.3], [0.63, 0.3]]) glass(g, w * 0.1 + b * k + 3, h * y, b - 6, h * t, '#8c9a9c', '#3a4446');
  (g.fillStyle = '#c9b596'), g.fillRect(0, h * 0.965, w, h);
};
const round = {
  name: 'voulis-nikodimou round', at: AT, seed: 21524, levels: 5, gf: 4.7, fh: 3.3, back: 1, first: 9, paint: CREAM, slab: [0.2, 0xd8c8aa],
  ring: [[-3.94, 7.05, 1], [-3.3, 10.4, 1], [-8.3, 10.2, 2], [-8.2, 9.5, 2], [-18.3, 9.1, 2], [-18, 1.1, 1], [-6.72, 4.08, 1], [-5.43, 4.68, 1], [-4.46, 5.72, 1]],
  frames: { V: { wall: 0 }, P: { wall: 1 }, Q: { wall: 3 }, B: { wall: 4 }, N: { wall: 5 }, R3: { wall: 6 }, R2: { wall: 7 }, R1: { wall: 8 } },
  storeys: { 0: [[3.41, 'blind']], 1: [[4.4, 'blind', { tint: 0x9b8a74, worn: 0.8 }], [5, 'blind']], 2: [[0.71, 'blind', { tint: 0x9b8a74, worn: 0.8 }]], 3: [[10.1, 'blind', { tint: 0x9b8a74, worn: 0.8 }]], 4: [[8.01, 'blind']], 5: [[11.67, 'blind']], 6: [[1.42, 'blind']], 7: [[1.42, 'blind']], 8: [[1.42, 'blind']] },
  plain: [...['V', 'N', 'R1', 'R2', 'R3', 'B'].map((f) => [f, 0, null, -0.8, 4.7, 0, CREAM]), ['P', 0, 4.4, -0.8, 4.7, 0, 0x94836e, 0.9], ['P', 4.4, null, -0.8, 4.7, 0, CREAM], ['Q', 0, null, -0.8, 4.7, 0, 0x94836e, 0.9]],
  panes: [],
  boxes: [
    ['V', 0, 3.41, 4.42, 4.7, 0, 0.25, 0xd8c3a0], ['N', 0, 11.67, 4.42, 4.7, 0, 0.25, 0xd8c3a0], ['V', 0, 3.41, 14.3, 14.6, 0, 0.45, 0xe6dabf], ['N', 0, 11.67, 14.3, 14.6, 0, 0.45, 0xe6dabf],
    ...up.flatMap((k) => [0.45, 1.35, 2.25, 3.1].flatMap((y) => [['V', 0, 3.41, F(k) + y, F(k) + y + 0.03, 0, 0.022, 0xa9866a], ['N', 0, 6, F(k) + y, F(k) + y + 0.03, 0, 0.022, 0xa9866a]])),
    ['N', 6.1, 9.6, 4.95, 14.3, 0, 0.62, 0xe3d5b9], ['N', 6.5, 9.2, 4.7, 4.95, 0, 0.45, 0xd8c3a0], ['V', 0.8, 3, -0.4, 0.2, 0, 0.5, 0xc9c2b4]],
  // The band over the ground floor, the balcony and the cornice run round the corner in one curve
  rounds: [['R2', 0.71, -3.78, 4.1, 4.42, 4.7, 0xd8c3a0, -33, 33], ['R2', 0.71, -3.78, 4.7, 11.2, 11.38, 0xd8c8aa, -33, 33], ['R2', 0.71, -3.78, 4.3, 14.3, 14.6, 0xe6dabf, -33, 33]],
  rails: ['R1', 'R2', 'R3'].map((f) => [f, -0.14, 1.56, 11.38, 0.95, 0.8, 'ornate', 0x2b2a2a]),
  cloths: [['P', 0, 4.3, 3.4, 2.6, 0.4, 0x1f7d5a]],
  boards: [...sashes, ['V', 0, 3.41, 0, TALL, 0.05, 'gate'], ['R1', 0, 1.42, 0, TALL, 0.05, 'slit'], ['R2', 0, 1.42, 0, TALL, 0.05, 'show'], ['R3', 0, 1.42, 0, TALL, 0.05, 'slit'], ['N', 0, 11.67, 0, TALL, 0.05, 'long'], ['P', 0.8, 4, 1.2, 2.3, 0.06, 'parking'], ['P', 4.5, 4.85, 1.2, 3.3, 0.12, 'upright']],
  pictures: {
    gate: [375, 484, rustic(3.41, [['door', 1.2, 2.6, 0.25, 3.5]])], slit: [142, 440, rustic(1.42, [['window', 0.45, 0.95, 1.75, 3.6], ['cellar', 0.35, 1.05, 0.15, 0.75]])], show: [170, 528, rustic(1.42, [['shop', 0.12, 1.3, 1.7, 3.6], ['cellar', 0.15, 1.27, 0.1, 0.8]])],
    long: [700, 264, rustic(11.67, [['pipe', 0.2, 0.32], ['window', 1.2, 2.1, 1.7, 3.6], ['window', 3.6, 4.5, 1.7, 3.6], ['window', 7.3, 8.5, 1.7, 3.6], ['pipe', 11.2, 11.32], ['cellar', 1.2, 2.1, 0.05, 0.95], ['cellar', 3.6, 4.5, 0.05, 0.95]])],
    parking: [320, 110, parking], upright: [40, 240, upright], sash: [100, 170, wood(2)], slim: [64, 170, wood(1)],
  },
  street: [['clear', 'R2', 0.7, 1.5, 4], ['clear', 'V', 1.7, 1.5, 2.5], ['clear', 'N', 6, 1.2, 5], ['cabinet', 'V', 0.35, 0.45], ['bollard', 'V', 2.9, 1.5], ['thicket', 'V', -5.5, 0.3, 0.6], ['thicket', 'V', -7.7, 0.3, 0.65], ['thicket', 'V', -9.9, 0.3, 0.65]],
  glows: [['V', 3.1, 0.5, 2.6, 1.4, 1.6, 1]],
};

const SAND = 0xe6d9b0, FRAME = 0xd9d0b8;
function gallery(g, w, h) { // thin bronze figures stand in the window of the shop
  glass(g, 0, 0, w, h, '#33423f', '#121716'), (g.fillStyle = 'rgba(200,225,215,.13)'), g.fillRect(w * 0.55, 0, w * 0.2, h);
  (g.strokeStyle = '#0b0908'), (g.lineCap = 'round');
  for (const [x, t] of [[0.16, 0.5], [0.42, 0.42], [0.8, 0.36]]) {
    const X = w * x, y = h * (0.92 - t), a = h * t; (g.lineWidth = w * 0.016), g.beginPath(), g.moveTo(X, y + a * 0.12), g.lineTo(X, y + a * 0.5), g.lineTo(X - w * 0.03, y + a), g.moveTo(X, y + a * 0.5), g.lineTo(X + w * 0.03, y + a), g.moveTo(X - w * 0.05, y + a * 0.4), g.lineTo(X, y + a * 0.18), g.lineTo(X + w * 0.05, y - a * 0.05), g.stroke(), (g.fillStyle = '#0b0908'), g.beginPath(), g.arc(X, y + a * 0.05, w * 0.017, 0, 7), g.fill();
  }
  (g.fillStyle = '#0d0f0f'), g.fillRect(0, h * 0.92, w, h * 0.08), g.fillRect(0, 0, w, 5), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h), g.fillRect(w * 0.5, 0, 4, h);
}
const floors = [0, 1, 2, 3], G = (k) => 4.1 + 3.1 * k;
const arcade = {
  name: 'voulis-nikodimou arcade', at: AT, seed: 17273, levels: 6, gf: 4.1, fh: 3.1, back: 1, first: 1, paint: SAND, slab: [0.18, 0xded6c2],
  flats: { rail: 'bars', iron: 0xbdb8aa, cloth: false },
  ring: [[-13, -16.6, 0], [-10, -16.4, 0], [-9.9, -21.8, 0], [-4.8, -21.2, 0], [-5, -19.8, 0], [0.5, -19.1, 1], [-1.8, -4.4, 1], [-5.9, -4.9, 1], [-6.3, -1.9, 1], [-14.4, -3.1, 0]],
  frames: { V: { wall: 5 }, S: { wall: 6 }, E: { wall: 7 }, N: { wall: 8 }, A: { wall: 5, from: [0, -3], to: [14.86, -3] }, end: { wall: 5, from: [14.86, -3], to: [14.86, 0] } },
  storeys: { 5: [[0.3, 'blind'], [4.6, 'flats'], [7.7, 'blind'], [14.5, 'flats'], [14.88, 'blind']], 6: [[0.6, 'blind'], [3.6, 'flats', { deep: 0.8 }], [4.13, 'blind']], 7: [[3.03, 'blind']], 8: [[6.6, 'flats'], [8.19, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.1, 0, 0xe8e0cc], ['E', 0, null, -0.8, 4.1, 0, 0xddd2b8], ['S', 0, 1.1, -0.8, 4.1, 0, 0xddd2b8], ['A', 0, null, -0.8, 4.1, 0, 0xbfb194], ['end', 0, null, -0.8, 4.1, 0, 0xcdbf9f]],
  panes: [...floors.flatMap((k) => [['V', 4.65, 7.65, G(k), G(k) + 3.08, 0.04, WINDOW, 0, 1, k + 1], ['E', 0.05, 2.98, G(k), G(k) + 3.08, 0.04, WINDOW, 0, 1, k + 1]]),
    ['A', 0.5, 3.2, 0.1, 3, 0.05, SHOP, SMALL], ['A', 3.7, 5, 0, 2.6, 0.05, DOOR], ['A', 5.6, 9, 0.1, 3, 0.05, SHOP, CLOTHES, 2], ['A', 9.6, 13.9, 0.1, 3, 0.05, SHOP, SMALL, 2]],
  boxes: [...[0, 3.6, 7.3, 10.9, 14.36].map((u) => ['V', u, u + 0.5, -0.8, 4.1, -0.5, 0, 0xddd2b8]), ['V', 0, 14.86, 3.75, 4.1, -0.3, 0, FRAME],
    ['N', 7.65, 8.19, -0.8, 4.1, 0, 0.1, 0xd8c9b4], ['N', 3.2, 3.9, -0.8, 4.1, 0, 0.1, 0xe3d8c4], ['A', 9.6, 13.9, 3.05, 3.65, 0, 0.15, 0xb02c2a]],
  floors: [['V', [[0, 0], [14.86, 0], [14.86, -3.05], [0, -3.05]], 4.08, false, 0xcfc5ac]],
  cloths: [['N', 1.6, 8.1, 3.95, 0.9, 0.35, 0xe2d8c3], ['E', 0.1, 2.9, 3.95, 0.8, 0.35, 0xe2d8c3], ['V', 7.8, 14.4, 10.1, 1.7, 1.5, 0x4fb3c6], ['V', 7.8, 11, 13.2, 1.3, 0.9, 0xd8d3c4]],
  boards: [['N', 4, 7.6, 0.1, 3.3, 0.06, 'gallery', 0.12], ['N', 1.9, 3.1, 0.1, 3.3, 0.06, 'dark', 0.05], ['E', 0.35, 2.75, 0.1, 3.3, 0.06, 'gallery', 0.12], ['N', 0.35, 1.45, 1.9, 3.6, 0.05, 'dancer']],
  pictures: {
    gallery: [380, 338, gallery], dark: [100, 260, (g, w, h) => { glass(g, 0, 0, w, h, '#3a4643', '#151a1a'), (g.fillStyle = '#0c0e0e'), g.fillRect(0, 0, w, 5), g.fillRect(0, h - 8, w, 8), g.fillRect(0, h * 0.7, w, 4); }],
    dancer: [110, 170, (g, w, h) => { ground(g, w, h, '#a0957f'), (g.strokeStyle = '#6d6456'), (g.lineWidth = 5), (g.lineCap = 'round'), g.beginPath(); for (const p of [[50, 32, 52, 88], [50, 45, 22, 30], [22, 30, 20, 10], [50, 45, 82, 58], [82, 58, 94, 36], [52, 88, 84, 98], [84, 98, 66, 126], [52, 88, 34, 122], [34, 122, 44, 158]]) g.moveTo(p[0], p[1]), g.lineTo(p[2], p[3]); g.stroke(), (g.fillStyle = '#6d6456'), g.beginPath(), g.arc(50, 22, 8, 0, 7), g.fill(); }],
  },
  street: [['clear', 'N', 4, 1.5, 4], ['clear', 'E', 1.5, 2, 3], ['clear', 'V', 4, 1.5, 4], ['clear', 'V', 11, 1.5, 4], ['orange', 'V', 0.2, 1, 0.9], ['planter', 'V', 2.2, 0.5], ['bollard', 'N', 1.2, 0.6], ['bollard', 'N', 3.4, 0.6], ['bollard', 'N', 5.6, 0.6]],
  glows: [['N', 5.8, 1.2, 3, 2.4, 1.8, 1.2], ['A', 7.3, 1.2, 3.4, 2.4, 1.9, 1.2]],
};

const WHITE = 0xe6e0d2, STONE = 0x77756f, H = (k) => 6.3 + 3.4 * k;
/** Two faces drawn with a black line on the white wall. */
const face = (long) => (g, w, h) => {
  ground(g, w, h, '#e6e0d2'), (g.strokeStyle = '#1c1b1b'), (g.lineWidth = 3.2); const c = w * 0.5, E = (x, y, a, b) => (g.beginPath(), g.ellipse(x, y, a, b, 0, 0, 7), g.stroke());
  E(c, h * 0.5, w * 0.34, h * (long ? 0.46 : 0.4)), E(c - w * 0.14, h * 0.36, w * 0.09, h * 0.04), E(c + w * 0.14, h * 0.36, w * 0.09, h * 0.04), E(c, h * 0.72, w * 0.15, h * 0.045);
  g.beginPath(), g.moveTo(c, h * 0.34), g.lineTo(c - w * 0.07, h * 0.57), g.lineTo(c + w * 0.06, h * 0.57), g.moveTo(c - w * 0.24, h * 0.28), g.lineTo(c - w * 0.04, h * 0.27), g.moveTo(c + w * 0.05, h * 0.27), g.lineTo(c + w * 0.25, h * 0.28);
  if (long) g.moveTo(c - w * 0.3, h * 0.6), g.quadraticCurveTo(c, h * 0.95, c + w * 0.3, h * 0.6); else for (const s of [-1, 1]) for (let k = 0; k < 4; k++) g.moveTo(c + s * w * 0.34, h * (0.3 + 0.12 * k)), g.arc(c + s * w * 0.38, h * (0.35 + 0.12 * k), w * 0.07, 0, 6); g.stroke();
};
const louvres = (g, w, h) => { glass(g, 0, 0, w, h, '#6a6a68', '#403d3b'), (g.fillStyle = '#1b1817'); for (let x = 0, k = 0; x < w; x += 15, k++) g.fillRect(x, 0, k % 3 ? 4 : 8, h); g.fillRect(0, 0, w, 6), g.fillRect(0, h * 0.78, w, 3), g.fillRect(0, h - 6, w, 6); };
const office = {
  name: 'voulis-nikodimou office', at: AT, seed: 5720, levels: 4, gf: 6.3, fh: 3.4, back: 0, first: 9, paint: WHITE, slab: [0.2, WHITE],
  ring: [[3.8, 6.8, 1], [5.7, 6.9, 1], [6.2, 4.5, 1], [16.3, 5.9, 0], [16.7, 22.7, 1], [7.3, 24.9, 1], [2.7, 10, 1]],
  frames: { L: { wall: 0 }, M: { wall: 1 }, N: { wall: 2 }, K: { wall: 4 }, V: { wall: 5 }, C: { wall: 6 }, A: { wall: 2, from: [0, -2.38], to: [10.2, -2.38] }, end: { wall: 2, from: [0, 0], to: [0, -2.38] } },
  storeys: { 0: [[1.91, 'blind']], 1: [[2.46, 'blind']], 2: [[10.2, 'blind']], 4: [[9.66, 'blind']], 5: [[15.6, 'blind']], 6: [[3.39, 'blind']] },
  plain: [['L', 0, null, -0.8, 6.3, 0, WHITE], ['K', 0, null, -0.8, 6.3, 0, WHITE], ['V', 0, null, -0.8, 6.3, 0, WHITE], ['C', 0, null, -0.8, 6.3, 0, WHITE], ['A', 0, null, -0.8, 6.3, 0, WHITE], ['end', 0, null, -0.8, 6.3, 0, 0xc9c2b2]],
  panes: [...[0, 1, 2].flatMap((k) => [
    ...[0.3, 3.5, 6.7].map((u) => ['N', u, u + 3, H(k) + 0.75, H(k) + 3, 0.05, BIG, OFFICE, 3, k + 1]), ['L', 0.15, 0.55, H(k) + 0.2, H(k) + 3, 0.05, BIG, OFFICE, 1, k + 1], ['C', 0.3, 3.1, H(k) + 0.7, H(k) + 3, 0.65, BIG, OFFICE, 3, k + 1],
    ...[0.4, 4.2, 8, 11.8].map((u) => ['V', u, u + 3.4, H(k) + 0.7, H(k) + 3, 0.65, BIG, OFFICE, 3, k + 1])]),
    ['A', 2.2, 7, 0, 2.7, 0.05, BIG, OFFICE, 4], ['C', 0.4, 2.2, 0, 2.9, 0.05, BIG, SMALL, 2]],
  boxes: [...[0.05, 3.25, 6.45, 9.55].map((u) => ['N', u, u + 0.6, -0.8, 6, -0.6, 0, STONE]), ['N', 0, 10.2, 5.95, 6.6, -0.3, 0.12, WHITE],
    ['C', 0, 3.5, 5.9, 16.5, 0, 0.6, WHITE], ['V', -0.2, 15.6, 5.9, 16.5, 0, 0.6, WHITE], ['A', 0, 8, 2.85, 3.3, 0, 0.7, WHITE], ['L', 0.7, 1.91, 3.35, 5.8, 0, 0.05, 0x9b978e],
    ...[3.3, 6.5].map((u) => ['N', u, u + 0.2, 6.6, 16.5, 0, 0.15, WHITE])],
  floors: [['N', [[0, 0], [10.2, 0], [10.2, -2.45], [0, -2.45]], 6.25, false, 0xcfc8b8]],
  boards: [['A', 7.9, 9.4, 0.4, 2.2, 0.05, 'curls'], ['L', 0.15, 1.65, 0.3, 2.6, 0.05, 'long'], ['A', 0.4, 9.6, 3.5, 5.3, 0.05, 'louvres', 0.03], ['L', 0.02, 0.65, 3.5, 5.7, 0.05, 'slats'], ['C', 0.05, 3.3, 3.5, 5.7, 0.05, 'louvres', 0.03], ['V', 0.05, 7.8, 3.5, 5.7, 0.05, 'louvres', 0.03], ['V', 7.8, 15.55, 3.5, 5.7, 0.05, 'louvres', 0.03], ['L', 0.5, 1.85, 2.8, 3.2, 0.05, 'address']],
  pictures: { curls: [165, 198, face(false)], long: [165, 253, face(true)], louvres: [480, 110, louvres], slats: [48, 160, louvres], address: [160, 47, (g, w, h) => { ground(g, w, h, '#e6e0d2'), says(g, 'ΝΙΚΟΔΗΜΟΥ', w * 0.5, h * 0.3, w * 0.9, 'plain', h * 0.36, '#5a5650'), says(g, '& ΒΟΥΛΗΣ', w * 0.5, h * 0.74, w * 0.9, 'plain', h * 0.36, '#5a5650'); }] },
  street: [['clear', 'N', 5, 1.5, 5], ['clear', 'C', 1.5, 1.5, 3], ['clear', 'V', 4, 1.2, 4], ['clear', 'V', 11, 1.2, 4], ['bollard', 'L', 0.3, 1.8], ['bollard', 'L', 1.8, 1.6], ['bollard', 'V', 1.5, 1.2], ['bollard', 'V', 4, 1.2], ['bollard', 'V', 6.5, 1.2]],
  glows: [['A', 4.6, 1.2, 3, 3, 1.9, 1]],
};

const PINK = 0xd6a08c, TRIM = 0xd9cdb8, J = (k) => 4 + 4 * k;
const iron = (arch) => (g, w, h) => { ground(g, w, h, '#d9cdb8'); const y = h * 0.1; (g.fillStyle = arch ? '#3c4143' : '#6d7a78'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.1, y + h * 0.1), g.quadraticCurveTo(w / 2, y - h * 0.08, w * 0.9, y + h * 0.1), g.lineTo(w * 0.9, h), g.fill(), (g.strokeStyle = arch ? '#c8c6bd' : '#424d4c'), (g.lineWidth = 3);
  for (let k = 1; k < 5; k++) g.beginPath(), g.moveTo(w * (0.1 + 0.16 * k), y + h * 0.08), g.lineTo(w * (0.1 + 0.16 * k), h), g.stroke(); for (const q of [0.4, 0.72]) g.beginPath(), g.moveTo(w * 0.1, h * q), g.lineTo(w * 0.9, h * q), g.stroke(); };
const pink = {
  name: 'voulis-nikodimou pink', at: AT, seed: 5704, levels: 3, gf: 4, fh: 4, back: 0, first: 9, paint: PINK, slab: [0.2, TRIM],
  ring: [[16.3, 5.9, 1], [25.5, 7.2, 0], [26.2, 21.1, 2], [16.7, 22.7, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[9.3, 'blind']] },
  plain: [['N', 0, null, -0.8, 4, 0, PINK]],
  panes: [],
  boxes: [['N', 0, 9.29, -0.8, 0.8, 0, 0.06, 0xc9bda8], ['N', 0, 9.29, 3.75, 4, 0, 0.15, TRIM], ['N', 0, 9.29, 7.8, 8, 0, 0.12, TRIM], ['N', 0, 9.29, 11.5, 12.1, 0, 0.5, TRIM], ['N', 0, 0.45, 0.8, 11.5, 0, 0.05, TRIM], ['N', 8.84, 9.29, 0.8, 11.5, 0, 0.05, TRIM],
    ...[0, 1].flatMap((k) => [2, 6.7].flatMap((u) => [['N', u - 0.25, u + 1.35, J(k), J(k) + 3.15, 0, 0.06, TRIM], ['N', u - 0.4, u + 1.5, J(k) + 3.15, J(k) + 3.35, 0, 0.22, TRIM], ['N', u - 0.4, u + 1.5, J(k) - 0.12, J(k) + 0.06, 0, 0.6, TRIM]]))],
  rails: [0, 1].flatMap((k) => [2, 6.7].map((u) => ['N', u - 0.35, u + 1.45, J(k) + 0.06, 0.95, 0.55, 'ornate', 0x2f2e2e])),
  boards: [...[0, 1].flatMap((k) => [2, 6.7].map((u) => ['N', u, u + 1.1, J(k) + 0.1, J(k) + 2.95, 0.09, 'shutter', k ? 0 : 0.12])), ['N', 1.75, 3.35, 1.1, 3.1, 0.09, 'grille'], ['N', 6.45, 8.05, 1.1, 3.1, 0.09, 'grille'], ['N', 4.1, 5.4, 0, 3.2, 0.1, 'door']],
  pictures: { grille: [160, 200, iron(true)], door: [130, 320, iron(false)], shutter: [90, 230, (g, w, h) => { ground(g, w, h, '#a9a598'), (g.fillStyle = '#7d7a70'); for (let y = h * 0.2; y < h - 6; y += 6) g.fillRect(6, y, w / 2 - 9, 2), g.fillRect(w / 2 + 3, y, w / 2 - 9, 2); glass(g, 6, 6, w - 12, h * 0.15, '#76858a', '#39444a'), (g.fillStyle = '#5f5c54'), g.fillRect(w / 2 - 1, h * 0.18, 2, h); }] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_27': { 17273: arcade, 5720: office, 5704: pink }, '16_27': { 21524: round } };
