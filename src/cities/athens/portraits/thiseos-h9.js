// Θησέως, the old corner house with the souvlaki shop. Measured on Mapillary 757757325311904, 1329098211245869, 188534593663242, 1121656765401502 and 510634437094240 (all August 2022).
// The map has the terrace inside the house: crossing the lines of sight puts the real walls 1 m (W) and 4 m (S) further in, with a balcony of 1.1 m round the corner.
import { WINDOW, ground, says } from './draw.js';

const AT = [-2100, 1489];
const S = 8.46, W = 11.14, OUT = 1.1;
const RED = 0x96332f, WHITE = 0xe4dfd5, PINK = 0xc6a496, PALE = 0xc9c5bb, GREY = 0x8b8983, YELLOW = 0xd8c878, CONCRETE = 0x9a948a;

const pig = (g, x, y, r) => {
  (g.fillStyle = '#dd8f7c'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill();
  for (const s of [-1, 1]) g.beginPath(), g.moveTo(x + s * r * 0.3, y - r * 0.8), g.lineTo(x + s * r, y - r * 1.3), g.lineTo(x + s * r * 0.95, y - r * 0.3), g.fill();
  (g.fillStyle = '#b4594c'), g.beginPath(), g.ellipse(x, y + r * 0.3, r * 0.42, r * 0.28, 0, 0, 7), g.fill();
};
/** Its name is lettered on a bow, above the pigs. */
const bow = (g, text, x, y, step, lift, size, col) => [...text].forEach((c, k) => { const t = k - (text.length - 1) / 2; g.save(), g.translate(x + t * step, y + t * t * lift), g.rotate(t * 0.055), says(g, c, 0, 0, step * 1.5, 'comic', size, col), g.restore(); });
const skewers = (g, x, y, r) => { (g.strokeStyle = '#c98d3a'), (g.lineWidth = r * 0.35); for (const s of [-1, 1]) g.beginPath(), g.moveTo(x - s * r * 2.6, y - r * 0.6), g.lineTo(x + s * r * 1.6, y + r * 1.7), g.stroke(); };

function sign(g, w, h) {
  ground(g, w, h, '#a9aaa8'), (g.fillStyle = '#2f3032'), g.fillRect(5, 5, w - 10, h - 10);
  says(g, 'Σουβλακοπωλείο...', w * 0.15, h * 0.68, w * 0.24, 'comic', h * 0.2, '#ece9e2');
  bow(g, 'Γουρουνάκια', w * 0.52, h * 0.22, w * 0.028, 0.75, h * 0.3, '#ece3d0');
  skewers(g, w * 0.52, h * 0.55, h * 0.09), pig(g, w * 0.506, h * 0.54, h * 0.1), pig(g, w * 0.536, h * 0.54, h * 0.1);
  says(g, 'πιάτσα', w * 0.52, h * 0.82, w * 0.16, 'comic', h * 0.27, '#ece3d0');
  says(g, 'Τηλ.:', w * 0.79, h * 0.68, w * 0.06, 'comic', h * 0.19, '#ece9e2');
  (g.fillStyle = '#d8d5ce'); for (let k = 0; k < 8; k++) g.fillRect(w * (0.83 + 0.016 * k), h * 0.62, w * 0.009, h * 0.12);
}
function stripes(g, w, h) {
  ground(g, w, h, '#ddd3cb'), (g.fillStyle = '#cf9c94'); for (let x = 0; x < w; x += 11) g.fillRect(x, 0, 5, h);
  (g.fillStyle = '#c3bfba'), g.beginPath(), g.ellipse(w * 0.5, h * 0.52, w * 0.13, h * 0.42, 0, 0, 7), g.fill();
  bow(g, 'Γουρουνάκια', w * 0.5, h * 0.24, w * 0.023, 0.7, h * 0.26, '#3d4148'), skewers(g, w * 0.5, h * 0.55, h * 0.07), pig(g, w * 0.488, h * 0.54, h * 0.08), pig(g, w * 0.512, h * 0.54, h * 0.08);
  says(g, 'πιάτσα', w * 0.5, h * 0.82, w * 0.14, 'comic', h * 0.24, '#3d4148');
}
function hem(g, w, h) { ground(g, w, h, '#b3b0a9'); for (const x of [0.2, 0.55, 0.86]) says(g, 'Σουβλακοπωλείο...', w * x, h * 0.5, w * 0.2, 'comic', h * 0.62, '#3b3d40'); }
function shutter(g, w, h) {
  ground(g, w, h, '#4f4c46'); for (const x of [0.07, 0.52]) { (g.fillStyle = '#6f6c64'), g.fillRect(w * x, h * 0.04, w * 0.41, h * 0.94); (g.fillStyle = '#3b3934'); for (let y = h * 0.09; y < h * 0.92; y += 7) if (Math.abs(y - h * 0.5) > 8) g.fillRect(w * (x + 0.06), y, w * 0.29, 3.5); }
}
/** Under the awnings it is dark by day: lit rooms would look like another shop. */
function dim(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#15130f'), f.addColorStop(1, '#2c2620'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#3d2a20'), g.fillRect(w * 0.08, h * 0.62, w * 0.5, h * 0.2), (g.fillStyle = '#4a4338'), g.fillRect(w * 0.62, h * 0.35, w * 0.3, h * 0.25);
  (g.fillStyle = '#c89a55'); for (const x of [0.2, 0.45, 0.78]) g.fillRect(w * x, h * 0.2, 5, 5);
  (g.fillStyle = '#4b1b19'); for (const x of [0, 0.33, 0.66]) g.fillRect(w * x, 0, 5, h); g.fillRect(w - 5, 0, 5, h);
}
function leaf(g, w, h) { ground(g, w, h, '#b9b5a8'), (g.fillStyle = '#8f8b80'); for (let y = h * 0.06; y < h * 0.94; y += 7) g.fillRect(w * 0.16, y, w * 0.68, 3); }
function menu(g, w, h) { ground(g, w, h, '#6f5138'), (g.fillStyle = '#a08c66'), g.fillRect(5, 5, w - 10, h - 10), (g.fillStyle = '#7a5a42'); for (let y = 14; y < h - 12; y += 9) g.fillRect(12, y, w * (0.45 + 0.2 * ((y * 7) % 3) / 3), 3); }

const WOOD = 0xcfcdc4, TOP = 0xe2ded3;
const chair = (f, u, o, s) => [[f, u - 0.2, u + 0.2, 0.42, 0.47, o - 0.2, o + 0.2, WOOD], [f, u + s * 0.2 - 0.02, u + s * 0.2 + 0.02, 0, 0.92, o - 0.2, o - 0.15, WOOD], [f, u + s * 0.2 - 0.02, u + s * 0.2 + 0.02, 0, 0.92, o + 0.15, o + 0.2, WOOD], [f, u + s * 0.2 - 0.015, u + s * 0.2 + 0.015, 0.62, 0.86, o - 0.15, o + 0.15, WOOD], [f, u - s * 0.18 - 0.02, u - s * 0.18 + 0.02, 0, 0.42, o - 0.18, o + 0.18, WOOD]];
const table = (f, u, o) => [[f, u - 0.36, u + 0.36, 0.72, 0.77, o - 0.36, o + 0.36, TOP], [f, u - 0.3, u - 0.24, 0, 0.72, o - 0.3, o + 0.3, WOOD], [f, u + 0.24, u + 0.3, 0, 0.72, o - 0.3, o + 0.3, WOOD], ...chair(f, u - 0.62, o, -1), ...chair(f, u + 0.62, o, 1)];
const bulbs = (f, to, y, o) => [[f, 0, to, y + 0.07, y + 0.085, o, o + 0.015, 0x2a2a2a], ...Array.from({ length: Math.floor(to) }, (_, k) => [f, k + 0.45, k + 0.53, y - 0.04, y + 0.07, o - 0.03, o + 0.05, [0xe9e2c8, 0xd8b848, 0xb9584a][k % 3]])];

const wire = (f, a, z, o) => [[f, a, z, 5.6, 5.63, o, o + 0.03, 0x6d6a64], [f, a, z, 5.2, 5.215, o, o + 0.015, 0x8d8a84], ...Array.from({ length: Math.ceil((z - a) / 1.7) }, (_, k) => [f, a + 1.7 * k, a + 1.7 * k + 0.03, 4.78, 5.6, o, o + 0.03, 0x6d6a64])];

const house = {
  name: 'thiseos-h9 souvlaki', at: AT, seed: 16451, levels: 2, gf: 4.3, fh: 3.05, back: 0, first: 1, sun: true, paint: WHITE, slab: [0.2, PALE], worn: { S: 0.3, W: 0.35 },
  ring: [[0.1, -14.9, 0], [2.37, -4.42, 1], [-5.87, -2.47, 1], [-8.5, -13.3, 0]],
  frames: { S: { wall: 1 }, W: { wall: 2 }, SA: { wall: 1, from: [0, OUT], to: [S, OUT] }, WA: { wall: 2, from: [0, OUT], to: [W, OUT] }, K: { wall: 2, from: [W, OUT], to: [W + OUT, 0] }, SB: { wall: 1, from: [3.6, 3], to: [S, 3] } },
  storeys: { 1: [[S, 'blind']], 2: [[W, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.3, 0, RED], ['W', 0, null, -0.8, 4.3, 0, RED]],
  panes: [
    ['W', 0.6, 1.5, 4.4, 6.5, 0.04, WINDOW, 0, 1, 1], ['W', 2.6, 3.5, 5, 6.5, 0.04, WINDOW, 0, 1, 1], ['W', 0.6, 1.5, 7.5, 9.5, 0.04, WINDOW, 0, 1, 2], ['W', 2.75, 3.6, 8.1, 9.6, 0.04, WINDOW, 0, 1, 2],
  ],
  boxes: [
    // the third storey stands on the left part of the house only
    ['W', 0, 4.1, 7.35, 10.25, -6, 0, PINK], ['W', 0, 2.4, 10.25, 10.45, -6, OUT, CONCRETE], ['W', 2.4, 4.1, 10.25, 10.45, -6, 0.1, CONCRETE],
    ['W', 4.1, 6.5, 10.2, 10.45, -3.5, 0.1, CONCRETE], ['W', 4.12, 6.4, 10.14, 10.2, -3.4, 0, YELLOW], ['W', 4.1, 4.14, 7.4, 10.14, -3.4, -0.02, YELLOW], ['W', 6.2, 6.45, 7.35, 10.2, -0.3, 0, YELLOW], ['W', 4.14, 6.4, 7.35, 8.3, -3.5, -3.4, YELLOW],
    ['W', 5.75, 5.87, 6.6, 10.2, 0.1, 0.22, GREY],
    ['W', 0, 2.4, 7.2, 7.36, 0, OUT, PINK], ['W', 0, 2.4, 7.36, 7.85, OUT - 0.1, OUT, PINK],
    ['W', 6.5, W + OUT, 7.36, 7.58, 0, OUT, PALE], ['S', 0, 4.5, 7.36, 7.58, 0, OUT, PALE], ['S', 4.5, S, 7.2, 7.58, 0, 0.08, PALE], ['W', 4.1, 6.5, 7.2, 7.5, 0, 0.08, PALE],
    ['W', 0, W, 3.95, 4.3, 0, OUT, RED], ['S', 0, S, 3.95, 4.3, 0, OUT, RED], ['W', 0, 4, 4.3, 4.78, OUT - 0.1, OUT, PALE], ['W', 4, W, 4.3, 4.78, OUT - 0.1, OUT, RED], ['S', 0, S, 4.3, 4.78, OUT - 0.1, OUT, RED],
    ['W', 10.0, 10.75, 4.75, 5.3, 0, 0.32, 0xd3d1ca], ['S', 7.1, 7.9, 6.65, 7.15, 0, 0.35, 0xc2bfb6],
    ['W', 1.5, 1.8, 10.45, 14.5, -5, -4.7, 0x9fa3a5],
    ...[1.5, 4.2, 7, 9.6].flatMap((u) => table('W', u, 1.4)), ...[1.3, 3.8, 6.4].flatMap((u) => table('S', u, 1.5)), ...[0.6, 3.1].flatMap((u) => table('S', u, 3.2)),
    ...wire('WA', 4, W, -0.06), ...wire('K', 0, 1.55, 0), ...wire('SA', 0, S, -0.06),
    ...bulbs('WA', W, 3.05, 1.25), ...bulbs('SA', S, 3.05, 1.45),
    ...[3.7, 8.3].map((u) => ['S', u, u + 0.08, 0, 2.5, 4.5, 4.58, 0x77756f]),
  ],
  rounds: [['W', W, 0, OUT, 3.95, 4.78, RED, 0, 90]],
  rails: [['WA', 0.05, 4, 4.78, 0.5, -0.05, 'bars', 0xb9b7b0], ['W', 0.05, 2.35, 7.85, 0.45, OUT - 0.05, 'bars', 0xb9b7b0]],
  cloths: [['WA', 0, W, 3.93, 1.5, 1.2, 0xddd0c8], ['SA', 0, S, 3.93, 1.8, 1.3, 0xddd0c8], ['K', 0.05, 1.5, 3.93, 1.5, 1.1, 0x9b9790], ['SB', 0, S - 3.6, 2.85, 1.6, 0.35, 0x5d5b58], ['W', 0.1, 4, 7.15, 1.3, 0.75, 0x24604e]],
  boards: [
    ...[['S', 0.8, 4], ['S', 4.6, 7.9], ['W', 0.8, 5.1], ['W', 5.8, 10.3]].map((b) => [...b, 0.05, 3.1, 0.05, 'dim', 0.12]),
    ['W', 4.3, 11, 3.8, 4.85, OUT + 0.14, 'sign', 0.25, 0.08], ['S', 0.1, 6.8, 3.8, 4.85, OUT + 0.14, 'sign', 0.25, 0.08],
    ['WA', 0.02, W - 0.02, 2.78, 3.9, 0, 'stripes', 0, 'cloth'], ['SA', 0.02, S - 0.02, 2.68, 3.9, 0, 'stripes', 0, 'cloth'], ['WA', 0, W, 2.42, 2.72, 1.53, 'hem'], ['SA', 0, S, 2.32, 2.62, 1.83, 'hem'],
    ['W', 4.7, 5.8, 4.4, 6.55, 0.05, 'shutter'], ['W', 7.9, 9.1, 4.4, 6.55, 0.05, 'shutter'], ['S', 1.9, 3.1, 4.4, 6.55, 0.05, 'shutter'], ['S', 5, 6.2, 4.4, 6.55, 0.05, 'shutter'], ['S', 7, 8.1, 4.4, 6.55, 0.05, 'shutter'],
    ...[[0.15, 4.4, 6.5], [1.5, 4.4, 6.5], [2.2, 5, 6.5], [3.5, 5, 6.5], [0.15, 7.5, 9.5], [1.5, 7.5, 9.5], [2.45, 8.1, 9.6], [3.6, 8.1, 9.6]].map(([u, a, b]) => ['W', u, u + (u === 2.45 ? 0.3 : 0.4), a, b, 0.07, 'leaf']),
    ['W', 10.45, 11, 1.4, 2.5, 0.05, 'menu'], ['S', 0.12, 0.67, 1.4, 2.5, 0.05, 'menu'],
  ],
  pictures: { dim: [300, 230, dim], sign: [700, 110, sign], stripes: [700, 130, stripes], hem: [600, 20, hem], shutter: [100, 190, shutter], leaf: [36, 150, leaf], menu: [60, 110, menu] },
  glows: [['S', 4, 1.4, 3.4, 3, 2.2, 1.2], ['W', 5.6, 1.4, 3.4, 3, 2.2, 1.2]],
  hedges: [['W', 3.2, 5.1, 2.95, 1.9], ['S', 4.6, 8.3, 6.6, 1.05]],
  street: [['planter', 'S', 1, 6.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '9_32': { 16451: house } };
