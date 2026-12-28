// Ιπποδάμου with Αριστοξένου in Παγκράτι: four blocks of flats where the map has old houses. Measured on Mapillary 181701700945718, 1170425873605803 and 726558399072252 (December 2022), 1091523565092030,
// 1208929253275423 and 632264408120360 (July 2022), 506274157906291, 713022236419498 and 732214037918124 (February 2022). See src/world/portrait.js for what the numbers are.
import { DOOR, WINDOW, ground, says } from './draw.js';

const AT = [860, 706];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
/** A window with its roller shutter down so far: 1 is shut. */
const roll = (down, slat, frame) => (g, w, h) => {
  ground(g, w, h, frame), shade(g, 5, 5, w - 10, h - 10, '#5a6468', '#1e2426'), (g.fillStyle = frame), g.fillRect(w / 2 - 3, 5, 6, h - 10);
  (g.fillStyle = slat), g.fillRect(5, 5, w - 10, (h - 10) * down), (g.fillStyle = 'rgba(30,15,8,.35)'); for (let y = 11; y < h * down; y += 6) g.fillRect(5, y, w - 10, 1.6);
};
const grille = (back, bar) => (g, w, h) => { shade(g, 0, 0, w, h, back, '#15171a'), (g.fillStyle = bar); for (let x = 3; x < w; x += 9) g.fillRect(x, 0, 3, h); for (const y of [0, h / 2, h - 4]) g.fillRect(0, y, w, 4); };
const blocks = (g, w, h) => { ground(g, w, h, '#cfcabb'); for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) (g.fillStyle = (x + y) % 3 ? '#34383a' : '#4d5355'), g.fillRect(w * (0.03 + x * 0.162), h * (0.03 + y * 0.195), w * 0.125, h * 0.15); };
/** Sprayed names nobody can read, as thin strokes on the wall: a picture would need a ground of its own, and that shows as a patch wherever the wall lies in shade. */
const spray = (f, u0, u1, y0, y1, seed, col, thick = 0.05) => {
  const r = dice(seed), n = Math.max(3, Math.round((u1 - u0) / (thick * 5))), step = (u1 - u0) / n, out = [];
  for (let k = 0; k < n; k++) {
    const u = u0 + k * step, low = y0 + (y1 - y0) * 0.35 * r(), top = y1 - (y1 - y0) * 0.35 * r(), y = [low, top - thick, (low + top) / 2][Math.floor(r() * 3)];
    out.push([f, u, u + thick, low, top, 0, 0.025, col], [f, u + thick, u + step * (0.6 + 0.4 * r()), y, y + thick, 0, 0.025, col]);
  }
  return out;
};
const INK = 0x2b2d33, BLUE = 0x3a5596, SEA = 0x3c8a78, RED = 0xa5403a;

function bread(g, w, h) {
  ground(g, w, h, '#33231d'), (g.fillStyle = '#a8883f'), g.fillRect(0, 0, w, h * 0.09);
  const x = w * 0.05, y = h * 0.13, a = w * 0.9, b = h * 0.24; (g.fillStyle = '#6d2a2a'), g.fillRect(x - 5, y - 5, a + 10, b + 10), (g.fillStyle = '#e2d9be'), g.fillRect(x, y, a, b);
  ['ΨΩΜΙ ΧΩΡΙΑΤΙΚΟ', 'ΓΛΥΚΑ', 'ΑΛΛΑΝΤΙΚΑ', 'ΑΝΑΨΥΚΤΙΚΑ'].forEach((t, k) => says(g, t, x + a * 0.16, y + b * (0.16 + 0.23 * k), a * 0.29, 'plain', b * 0.17, '#a3282a'));
  ['ΜΕ ΠΡΟΖΥΜΙ', 'ΖΥΜΑΡΙΚΑ', 'ΓΑΛΑΚΤΟΚΟΜΙΚΑ'].forEach((t, k) => says(g, t, x + a * 0.84, y + b * (0.16 + 0.23 * k), a * 0.29, 'plain', b * 0.17, '#a3282a'));
  for (const [dx, dy] of [[-0.05, 0.5], [0.05, 0.5], [0, 0.36], [0, 0.58]]) shade(g, 0, 0, 0, 0, '#000', '#000'), (g.fillStyle = dy > 0.45 ? '#b8602a' : '#d08a45'), g.beginPath(), g.ellipse(x + a * (0.5 + dx), y + b * dy, a * 0.055, b * 0.13, dx * 6, 0, 7), g.fill(), (g.strokeStyle = '#7c3a18'), (g.lineWidth = 2), g.stroke();
  [...'ΠΡΑΤΗΡΙΟ ΑΡΤΟΥ'].forEach((c, k) => { const t = Math.PI * (1.08 + 0.84 * (k / 13)); says(g, c, x + a * 0.5 + Math.cos(t) * a * 0.15, y + b * 0.5 + Math.sin(t) * b * 0.37, 30, 'plain', b * 0.14, '#33261d'); });
  says(g, 'ΦΡΕΣΚΟΣ ΕΛΛΗΝΙΚΟΣ', x + a * 0.5, y + b * 0.78, a * 0.4, 'plain', b * 0.12, '#33261d'), says(g, 'ΚΑΦΕΣ', x + a * 0.5, y + b * 0.92, a * 0.3, 'plain', b * 0.12, '#33261d');
  (g.fillStyle = '#2b2a28'), g.fillRect(x, h * 0.4, a, h * 0.09), (g.fillStyle = '#4a4742'); for (let u = x; u < x + a; u += 9) g.fillRect(u, h * 0.4, 4, h * 0.09);
  (g.fillStyle = '#b06a34'), g.fillRect(x, h * 0.5, a, h * 0.018), shade(g, x, h * 0.525, a * 0.62, h * 0.21, '#3a3c3a', '#191a19'), (g.fillStyle = '#a87a4c'), g.fillRect(x, h * 0.735, a * 0.62, h * 0.17);
  shade(g, x + a * 0.65, h * 0.525, a * 0.35, h * 0.38, '#454744', '#222322'); const r = dice(9);
  for (let k = 0; k < 13; k++) (g.fillStyle = ['#d5d0c0', '#bdb7a6', '#cbbf9c'][k % 3]), g.fillRect(x + a * (0.66 + 0.24 * r()), h * (0.55 + 0.27 * r()), a * 0.08, h * 0.055);
}
const sheets = (g, w, h) => { ground(g, w, h, '#a9b3a0'), (g.fillStyle = '#8f9684'); for (let x = 3; x < w; x += 10) g.fillRect(x, 0, 5, h * 0.42); shade(g, 5, h * 0.44, w * 0.58, h * 0.56, '#a9c0b0', '#8fa898'), shade(g, w * 0.64, h * 0.44, w * 0.34, h * 0.56, '#b3bfa9', '#9aa793'), (g.strokeStyle = '#58b59a'), (g.lineWidth = 3), g.beginPath(), g.moveTo(w * 0.12, h * 0.72), g.lineTo(w * 0.22, h * 0.6), g.lineTo(w * 0.27, h * 0.75), g.lineTo(w * 0.42, h * 0.62), g.lineTo(w * 0.5, h * 0.7), g.stroke(); };
function clothes(g, w, h) {
  shade(g, 0, 0, w, h, '#e8c48e', '#a07a52'); for (const x of [0.2, 0.42, 0.68]) (g.fillStyle = '#fff2cf'), g.beginPath(), g.ellipse(w * x, h * 0.08, 6, 4, 0, 0, 7), g.fill();
  for (const [x, col] of [[0.3, '#2f7f9a'], [0.58, '#34363c']]) (g.fillStyle = '#e9e2d4'), g.fillRect(w * x - 3, h * 0.4, 6, h * 0.5), (g.fillStyle = col), g.beginPath(), g.moveTo(w * (x - 0.08), h * 0.48), g.lineTo(w * (x + 0.08), h * 0.48), g.lineTo(w * (x + 0.12), h * 0.78), g.lineTo(w * (x - 0.12), h * 0.78), g.fill();
  (g.strokeStyle = '#dcd8cc'), (g.lineWidth = 9), g.strokeRect(0, 0, w, h);
}
const glazed = (g, w, h) => { ground(g, w, h, '#5b5f60'); for (let k = 0; k < 3; k++) shade(g, (w * k) / 3 + 4, 5, w / 3 - 8, h * 0.93, '#6d7a78', '#22292b'); (g.fillStyle = '#c9c5b8'), g.fillRect(w * 0.72, h * 0.35, w * 0.1, h * 0.16), g.fillRect(w * 0.4, h * 0.55, w * 0.12, h * 0.12); };
const hall = (g, w, h) => { ground(g, w, h, '#c8c2b2'), shade(g, w * 0.05, h * 0.05, w * 0.9, h * 0.22, '#a9aa88', '#6f745f'), shade(g, w * 0.05, h * 0.31, w * 0.42, h * 0.66, '#767d76', '#2c3230'), shade(g, w * 0.53, h * 0.31, w * 0.42, h * 0.66, '#8d928a', '#3a413e'), (g.fillStyle = '#d8d2c2'), g.fillRect(w * 0.49, h * 0.55, 4, h * 0.2); };
const whiteDoor = (g, w, h) => {
  ground(g, w, h, '#e9e9e4'); for (const [x, y, a, b] of [[0.04, 0.03, 0.26, 0.3], [0.33, 0.03, 0.34, 0.3], [0.7, 0.03, 0.26, 0.3], [0.04, 0.36, 0.2, 0.6], [0.76, 0.36, 0.2, 0.6]]) shade(g, w * x, h * y, w * a, h * b, '#8d9a86', '#454d40');
  (g.strokeStyle = '#b9bab5'), (g.lineWidth = 2), g.strokeRect(w * 0.27, h * 0.36, w * 0.46, h * 0.63); for (const x of [0.37, 0.53]) for (const y of [0.55, 0.77]) shade(g, w * x, h * y, w * 0.09, h * 0.16, '#59635a', '#2c332e'); (g.fillStyle = '#59635a'), g.beginPath(), g.moveTo(w * 0.37, h * 0.5), g.lineTo(w * 0.5, h * 0.42), g.lineTo(w * 0.63, h * 0.5), g.fill();
};
const windows = (f, y, storeys, fh, ...mid) => mid.flatMap((u) => storeys.map((s) => [f, u - 1.45, u + 1.45, y + fh * (s - 1), y + fh * s - 0.02, 0.04, WINDOW, 0, 1, s]));

const BROWN = 0xb48a66, STEEL = 0x59626e, STONE = 0x7b776f, EDGE = 0xcdc3b2, SLABS = [1, 2, 3, 4].map((f) => 4.2 + 3 * (f - 1));
const baker = {
  name: 'ippodamou baker', at: AT, seed: 15768, levels: 6, gf: 4.2, fh: 3, back: 1, first: 1, paint: BROWN, slab: [0.36, EDGE], sun: true,
  ring: [[-32.1, 1, 1], [-7.6, 4.6, 1], [-10.1, 14.2, 0], [-33.3, 13.3, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[13.1, 'flats', { deep: 1.3 }], [13.9, 'blind'], [24.76, 'flats', { deep: 1.3 }]], 1: [[0.25, 'blind'], [9.92, 'flats', { deep: 1.3 }]] },
  plain: [['N', 0, 8.6, -0.8, 4.2, 0, STONE], ['N', 8.6, null, -0.8, 4.2, 0, 0x9c7a5e], ['E', 0, 6, -0.8, 4.2, 0, 0xaaa698], ['E', 6, null, -0.8, 4.2, 0, 0x4a3029]],
  panes: [['N', 16.7, 18.2, 0, 2.7, 0.04, DOOR]],
  boxes: [
    ...spray('N', 21.8, 23.5, 0.3, 1.1, 16, INK), ...spray('E', 9.32, 9.9, 0.7, 1, 29, BLUE),
    
    // the balconies go on round the corner
    ...SLABS.flatMap((y) => [['N', -1.3, 0.13, y - 0.37, y + 0.15, 0, 1.32, EDGE], ['N', -1.36, 13, y + 0.42, y + 0.86, 1.31, 1.35, STEEL], ['N', 14, 24.6, y + 0.42, y + 0.86, 1.31, 1.35, STEEL], ['E', 0.37, 11.1, y + 0.42, y + 0.86, 1.31, 1.35, STEEL], ['N', -1.36, 13, y + 1.16, y + 1.22, 1.29, 1.35, 0xa9aba9], ['E', 0.37, 11.1, y + 1.16, y + 1.22, 1.29, 1.35, 0xa9aba9]]),
    ['N', -0.05, 0.75, -0.8, 4, 0, 0.1, 0x8b8880], ['E', 9.3, 9.98, -0.8, 4, 0, 0.1, 0x8b8880], ['N', 5.4, 5.85, -0.8, 4, 0, 0.1, 0x8b8880], ['N', 8.1, 8.6, -0.8, 4, 0, 0.1, 0x8b8880], ['E', 5.95, 6.15, -0.8, 4, 0, 0.1, 0x3a2621],
    ['N', 13.15, 13.3, -0.6, 16, 0, 0.14, 0x9b8a76], ['N', 13.62, 13.76, -0.6, 16, 0, 0.14, 0xb0a08a], ['N', 10.7, 13.1, -0.8, 1.35, 0, 0.06, STONE], ['N', 13.8, 16.6, -0.8, 1.5, 0, 0.06, 0x8c877d], ['N', 18.3, 24.7, -0.8, 1.5, 0, 0.06, 0x8c877d],
    ['N', 1.4, 2.4, 2.75, 3.45, 0.02, 0.5, 0xd2cec0], ['N', 10.6, 11.4, 2.7, 3.3, 0.02, 0.4, 0xd2cec0], ['E', 0.2, 3.35, 2.75, 3.6, 0, 0.05, 0xb6b2a5],
  ],
  rails: [['N', 11.1, 12.7, 1.35, 0.85, 0.3, 'bars', 0x2e3032], ['N', 14.5, 15.8, 1.5, 0.75, 0.3, 'bars', 0x2e3032]],
  cloths: [['E', 0, 3.6, 3.75, 1.7, 0.95, 0xa8957a], ['E', 6.1, 9.35, 4, 0.45, 0.25, 0xa8863c], ['E', 0.6, 4.6, 6.95, 1.1, 0.5, 0x4a6a55], ['E', 5, 9, 9.95, 1.1, 0.5, 0x4a6a55], ['N', 14.2, 19.5, 6.95, 1.2, 0.8, 0x4f7a6c], ['N', 19.7, 24.4, 9.95, 1.2, 0.8, 0x4f7a6c], ['N', 5, 9, 9.95, 1.1, 0.6, 0xb7ab93]],
  boards: [['E', 6.17, 9.28, 0.05, 3.85, 0.05, 'bread', 0.05], ['E', 3.5, 5.85, 0, 3.3, 0.05, 'sheets'], ['E', 0.55, 2.95, 0.02, 2.7, 0.07, 'clothes', 0.7], ['N', 0.8, 5.35, 0.15, 3.6, 0.05, 'glazed', 0.05], ['N', 5.9, 8.05, 0, 3.6, 0.05, 'bars'], ['N', 8.8, 10.5, 0, 3.3, 0.05, 'hall', 0.3],
    ['N', 11.15, 12.65, 1.4, 3, 0.05, 'shut'], ['N', 14.6, 15.7, 1.55, 3.2, 0.05, 'pale'], ['N', 15.85, 16.55, 0, 2.2, 0.09, 'pale'], ['N', 18.7, 19.5, 0, 2.2, 0.09, 'pale'], ['N', 20.2, 21.6, 1.6, 3, 0.05, 'shut'], ['N', 22.6, 24, 1.6, 3, 0.05, 'shut'], ],
  pictures: { bread: [400, 488, bread], sheets: [180, 250, sheets], clothes: [190, 210, clothes], glazed: [300, 220, glazed], bars: [140, 230, grille('#3a3d3e', '#17191a')], hall: [130, 250, hall], shut: [110, 120, roll(0.75, '#7c4b33', '#c9c0ae')], pale: [90, 130, grille('#c9c5b6', '#e4e0d3')] },
  glows: [['E', 1.8, 1.3, 2.8, 2.8, 2, 1.2], ['N', 9.6, 1, 2, 1.4, 1.2, 0.8]],
  street: [
    ['orange', 'N', 4, 1.5, 1.1], ['orange', 'E', 0.2, 1.5, 0.9], ['orange', 'E', 8.9, 1.5, 0.85],
  ],
};

const CREAM = 0xd9caa2, WHITE = 0xe3dfd6, SOFFIT = 0x7a1f22, HIGH = [5.6, 8.6, 11.6];
const leaves = (g, w, h) => { ground(g, w, h, '#33492a'); const r = dice(77); for (let k = 0; k < 420; k++) (g.fillStyle = ['#4c6b38', '#2a3d22', '#5f7f45', '#3d5a30', '#b03a72'][k % 9 ? k % 4 : 4]), g.beginPath(), g.ellipse(w * r(), h * r(), 5, 3, 3 * r(), 0, 7), g.fill(); };
const red = {
  name: 'ippodamou red', at: AT, seed: 20363, levels: 4, gf: 5.6, fh: 3, back: 0, first: 1, paint: CREAM, slab: [0.55, WHITE], sun: true,
  ring: [[-0.7, 22.3, 1], [0.9, 5.8, 1], [16.2, 7.9, 0], [14.9, 17, 2], [13.7, 16.9, 2], [12.8, 24.1, 0]],
  frames: { W: { wall: 0 }, N: { wall: 1 }, R: { wall: 0, from: [0.4, -1.3], to: [12, -1.3] }, a: { wall: 0, from: [0.4, 0], to: [0.4, -1.3] }, z: { wall: 0, from: [12, -1.3], to: [12, 0] } },
  storeys: { 0: [[12, 'flats', { deep: 1.6 }], [16.58, 'blind', { tint: 0x958674 }]], 1: [[12.2, 'flats', { deep: 1.3 }], [15.44, 'blind']] },
  plain: [['W', 0, 0.4, -0.8, 5.6, 0, CREAM], ['W', 12, null, -0.8, 5.6, 0, 0x8f806e], ['R', 0, null, -0.8, 5.6, 0, CREAM], ['a', 0, null, -0.8, 5.6, 0, CREAM], ['z', 0, null, -0.8, 5.6, 0, 0x8f806e], ['N', 0, null, -0.8, 5.6, 0, CREAM]],
  panes: [['R', 0.3, 11.3, 3.04, 5.55, 0.04, WINDOW, 0, 4, 1]],
  boxes: [
    ...spray('N', 11.7, 12.9, 1.2, 1.75, 42, BLUE), ...spray('N', 13.3, 14.7, 0.95, 1.5, 55, INK),
    
    ['W', 0.4, 12, 2.4, 3.04, -1.28, 0.9, WHITE], ...[[0.4, 0.8], [4.4, 4.85], [8.3, 8.8], [11.6, 12]].map(([a, z]) => ['W', a, z, -0.8, 5.55, -0.45, -0.02, WHITE]),
    // the blank end of the side wall has the balconies before it as well
    ...HIGH.flatMap((y) => [['N', 12, 15.5, y - 0.56, y + 0.15, 0, 1.31, WHITE], ['W', -1.33, 0.13, y - 0.56, y + 0.15, 0, 1.61, WHITE]]),
    ['W', -1.5, 12.2, 14.62, 14.85, -0.3, 1.8, WHITE], ['N', -0.2, 15.6, 14.63, 14.84, -0.3, 1.5, WHITE], ['W', 11.95, 12.1, -0.5, 14.5, 0, 0.13, 0xb9b0a0], ['N', 15.2, 15.34, -0.6, 5, 0, 0.12, 0xe6e2d8], ['W', 0.9, 1.8, 1.85, 2.45, -1.28, -0.95, 0xd9d6cc], ['W', 12.4, 14.3, 1.35, 1.95, 0.4, 0.46, 0xb5aa9c], ['W', 12.4, 14.3, 1.2, 1.35, 0, 0.46, 0xa39888],
  ],
  // the brown house next door begins under the same number of the map
  floors: [...HIGH.flatMap((y) => [['W', [[-1.3, 0], [11.88, 0], [11.88, 1.6], [-1.3, 1.6]], y - 0.58, false, SOFFIT], ['N', [[0.13, 0], [15.44, 0], [15.44, 1.3], [0.13, 1.3]], y - 0.6, false, SOFFIT]]),
    ['W', [[0.4, -1.3], [12, -1.3], [12, 0], [0.4, 0]], 5.56, false, SOFFIT], ['W', [[-1.4, 0], [12.1, 0], [12.1, 1.75], [-1.4, 1.75]], 14.6, false, SOFFIT], ['N', [[0, 0], [15.5, 0], [15.5, 1.45], [0, 1.45]], 14.6, false, SOFFIT]],
  rails: [['W', 0.4, 12, 3.04, 0.8, 0.86, 'bars', 0x6b4a3c], ...HIGH.flatMap((y) => [['N', 12.05, 16.9, y + 0.16, 1, 1.26, 'bars', 0xd6d2c8], ['W', -1.3, 0.12, y + 0.16, 1, 1.56, 'bars', 0xd6d2c8]])],
  cloths: [['W', -1, 5.6, 8.3, 1.75, 1, 0xcf7a2f], ['W', 5.8, 11.8, 8.3, 1.75, 1, 0xc8732c], ['W', -1, 11.8, 11.3, 1.75, 0.8, 0xc9a860], ['W', 2, 8, 14.3, 1.75, 0.7, 0xc9b78e]],
  hedges: [['W', 5.3, 8, 0.4, 0.5]],
  boards: [['W', -1.2, 2.6, 8.72, 9.6, 1.68, 'leaves'], ['W', -1.2, 1.8, 11.8, 12.6, 1.68, 'leaves'], ['W', 7.6, 11.6, 3.3, 3.95, 0.95, 'leaves'], ['R', 0.5, 3.8, 1, 1.75, 0.05, 'low'], ['R', 4.6, 7.7, 0, 2.6, 0.05, 'entry', 0.15], ['R', 8.6, 11.1, 0, 2.6, 0.05, 'shop'], ['N', 10.4, 11.5, 2.3, 3.4, 0.05, 'blocks'], ['N', 7.6, 8.8, 1.7, 2.9, 0.05, 'dark'], ['N', 5.8, 7, 1.7, 2.9, 0.05, 'dark'], ['N', 4.6, 5.4, 0, 2.2, 0.05, 'dark'], ['N', 1.5, 2.7, 1.7, 2.9, 0.05, 'dark'], ['N', 12.2, 14, 0.2, 0.75, 0.05, 'blocks'],
    ['W', 12.6, 13.7, 2.1, 3.2, 0.05, 'half'], ['W', 12.5, 14.2, 0, 0.95, 0.05, 'teal'], ['W', 14.7, 16.3, 0, 3, 0.05, 'hallway', 0.05], ['W', 13.2, 14.8, 3.4, 4.8, 0.05, 'half'], ['W', 13.2, 14.8, 6.7, 8.1, 0.05, 'half'], ['W', 13.2, 14.8, 9.7, 11.1, 0.05, 'half'], ['W', 13.2, 14.8, 12.7, 14, 0.05, 'half']],
  pictures: { leaves: [240, 60, leaves], teal: [170, 95, grille('#1f7f8c', '#4fb0b5')], hallway: [130, 240, grille('#4a4a44', '#2a2825')], low: [250, 60, grille('#8d8a7e', '#d6d1c2')], entry: [250, 210, (g, w, h) => { shade(g, 0, 0, w, h, '#6a655a', '#2a2926'), (g.fillStyle = '#d8d6cd'), g.fillRect(w * 0.62, h * 0.4, w * 0.13, h * 0.6), shade(g, w * 0.12, h * 0.12, w * 0.4, h * 0.88, '#3d4442', '#191c1c'), (g.fillStyle = '#b9b4a6'), g.fillRect(w * 0.31, h * 0.12, 3, h * 0.88); }], shop: [200, 210, grille('#2b2e30', '#0d0e10')], blocks: [120, 110, blocks], dark: [120, 120, grille('#3c3330', '#1f1a1a')], half: [120, 110, roll(0.35, '#8a6a4e', '#d5cebd')] },
  glows: [['R', 6, 0.8, 2.4, 1.6, 1.3, 0.8]],
  street: [
    ['orange', 'N', 10, 1.4, 0.9], ['orange', 'N', 5, 1.4, 0.9], ['orange', 'N', 0.6, 1.4, 0.9],
  ],
};

const PEARL = 0xdfd3b2, PINK = 0xc2a48b, TAN = '#8f7450';
// The photographs have small trees before this house, before the long front of the red one and before the short one of the linen one: the map leaves no pavement there, they would stand in the road.
const cream = {
  name: 'ippodamou cream', at: AT, seed: 30419, levels: 4, gf: 4.2, fh: 3.05, back: 0, first: 1, paint: PEARL, slab: [0.28, 0xd8cdb0], sun: true,
  ring: [[13.5, -16.6, 2], [12.9, -12.1, 2], [17.9, -11.1, 0], [16.6, 0.7, 1], [1.8, -1.1, 1], [4.1, -18.4, 0]],
  frames: { S: { wall: 3 }, W: { wall: 4 } },
  storeys: { 4: [[0.2, 'blind'], [8.8, 'flats', { deep: 1.4 }], [12.9, 'blind'], [17.45, 'blind']], 3: [[3.4, 'blind'], [8.8, 'flats', { deep: 1.2 }], [11.4, 'blind'], [14.91, 'flats', { deep: 1.2 }]] },
  plain: [['W', 0, 13, -0.8, 4.2, 0, PINK], ['W', 13, null, -0.8, 4.2, 0, PEARL], ['S', 0, 8.8, -0.8, 4.2, 0, PEARL], ['S', 8.8, null, -0.8, 4.2, 0, PINK]],
  panes: [...windows('W', 4.2, [1, 2, 3], 3.05, 10.85), ...windows('S', 4.2, [1, 2, 3], 3.05, 1.75, 10.1)],
  boxes: [
    ...spray('W', 13.9, 15.7, 0.85, 1.5, 68, SEA), ...spray('W', 10.9, 12.1, 0.5, 1.1, 81, INK), ...spray('S', 0.3, 2, 1, 1.55, 94, INK), ...spray('S', 2.8, 3.9, 0.7, 1.2, 107, RED),
    
    ['W', 7.75, 8.15, -0.8, 3.75, 0, 0.16, 0x4b4d4f], ['W', 10.3, 10.7, -0.8, 3.75, 0, 0.16, 0x4b4d4f], ['W', 7.6, 10.85, 3.75, 4, 0, 0.4, 0x55575a],
    ['W', 4.9, 7.2, 1.3, 1.45, 0, 0.55, 0xd8cdb0], ['W', 0.7, 3.2, 1.3, 1.45, 0, 0.55, 0xd8cdb0], ['W', 11, 12.9, 1.28, 1.4, 0, 0.2, 0xd8cdb0], ['S', 6.4, 8.4, 1.3, 1.45, 0, 0.5, 0xd8cdb0],
    // the balconies at the corner are open, and the game would glaze them; the first has a wall in place of a rail
    ...[4.2, 7.25, 10.3].map((y) => ['W', 12.95, 17.15, y - 0.16, y + 0.1, 0, 1.15, 0xd8cdb0]),
    ['W', 13, 17.1, 4.3, 5.35, 1.1, 1.17, PEARL], ['W', 12.95, 17.15, 5.35, 5.43, 1.04, 1.22, 0xcfc4a6], ['W', 11, 11.8, 3.2, 3.8, 0.02, 0.4, 0xd9d6cc], ['W', 16.3, 17.1, 3.3, 3.9, 0.02, 0.4, 0xd9d6cc],
    ['W', -0.1, 17.5, 13.32, 13.55, -0.2, 1.5, 0xd5cab0], ['S', -0.1, 14.9, 13.33, 13.54, -0.2, 1.3, 0xd5cab0], ['W', 0.02, 0.15, -0.6, 13, 0, 0.13, 0xb9ae98], ['W', 12.95, 13.08, -0.6, 4, 0, 0.13, 0xb9ae98],
  ],
  rails: [...[7.35, 10.4].map((y) => ['W', 13, 17.1, y, 1, 1.1, 'bars', 0xb9b3a4]), ['W', 4.95, 7.15, 1.45, 0.9, 0.52, 'bars', 0x55402e], ['W', 0.75, 3.15, 1.45, 0.9, 0.52, 'bars', 0x55402e], ['W', 11.05, 12.85, 1.4, 0.8, 0.18, 'bars', 0x8c8878], ['S', 6.45, 8.35, 1.45, 0.9, 0.47, 'bars', 0x55402e]],
  cloths: [['W', 0.5, 8.6, 7, 1.3, 0.7, 0xc9bd9c], ['W', 10, 11.7, 6.95, 0.7, 0.7, 0xb7a98a], ['S', 0.9, 2.6, 6.95, 0.7, 0.7, 0xc9bd9c], ['S', 3.7, 8.6, 10, 1.2, 0.6, 0x4f7f66]],
  boards: [...[4.3, 7.35, 10.4].map((y) => ['W', 14.1, 16, y, y + 2.25, 0.05, 'shut']), ['W', 8.17, 10.28, 0, 3.7, 0.05, 'door', 0.1], ['W', 5.4, 6.7, 1.46, 3.4, 0.05, 'shut'], ['W', 1.3, 2.6, 1.46, 3.4, 0.05, 'shut'], ['W', 11.25, 12.65, 1.45, 3.05, 0.05, 'shut'], ['W', 14.3, 16.1, 1.6, 3.1, 0.05, 'shut'], ['W', 13.35, 13.85, 0.5, 1.4, 0.05, 'blocks'], ['W', 13.35, 13.85, 2.2, 3.1, 0.05, 'blocks'], ['W', 5.3, 6.9, 0.05, 0.95, 0.05, 'low'], ['W', 1.2, 2.8, 0.05, 0.95, 0.05, 'low'], ['W', 14.5, 15.8, 0.05, 0.7, 0.05, 'low'],
    ['S', 0.8, 2.6, 1.6, 3.1, 0.05, 'shut'], ['S', 4, 5.6, 1.6, 3.1, 0.05, 'shut'], ['S', 6.8, 8, 1.46, 3.4, 0.05, 'shut'], ['S', 9.3, 10.5, 0, 2.6, 0.05, 'low'], ['S', 11.6, 13.2, 1.6, 3.1, 0.05, 'shut'], ['S', 0.9, 2.5, 0.1, 0.85, 0.05, 'low'], ['S', 4.1, 5.5, 0.1, 0.85, 0.05, 'low'],
    ],
  pictures: { door: [230, 400, whiteDoor], shut: [120, 130, roll(0.96, TAN, '#b3a994')], blocks: [60, 90, blocks], low: [120, 80, grille('#6f6b60', '#aba594')] },
  glows: [['W', 9.2, 1.2, 2.4, 1.8, 1.5, 0.9]],
};

const LINEN = 0xd9d0b8, CLOTH = 0x2f7d66, SIX = [2.6, 7.2, 11.8, 16.4, 21.1, 25.8];
const long = {
  name: 'ippodamou linen', at: AT, seed: 15762, levels: 5, gf: 4.9, fh: 3, back: 1, first: 1, paint: LINEN, slab: [0.25, 0xd2c9b3], sun: true,
  ring: [[-21.2, -20.8, 2], [-15.7, -20.1, 2], [-14.4, -31, 0], [-3.3, -29.6, 1], [-6.8, -2, 1], [-23.3, -4, 0]],
  frames: { E: { wall: 3 }, S: { wall: 4 } },
  storeys: { 3: [[5.8, 'blind'], [24, 'flats', { deep: 1.4 }], [27.82, 'blind']], 4: [[0.3, 'blind'], [8.4, 'flats', { deep: 1.3 }], [16.62, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.9, 0, LINEN], ['S', 0, null, -0.8, 4.9, 0, LINEN]],
  panes: [...windows('E', 4.9, [1, 2, 3], 3, 2.6, 25.8), ...windows('S', 4.9, [1, 2, 3], 3, 10.4, 14.5)],
  boxes: [
    ...spray('E', 0.4, 2, 1.55, 2.15, 120, RED), ...spray('E', 3.8, 5.2, 1.5, 2.1, 133, INK), ...spray('E', 8.6, 10.6, 0.3, 1.3, 146, INK, 0.13), ...spray('E', 12.9, 14.9, 1.6, 2.3, 159, RED), ...spray('E', 18, 19.6, 1, 1.6, 172, SEA), ...spray('S', 11.7, 13.3, 1.3, 2, 185, INK),
    ['E', -1.2, 27.9, 13.92, 14.15, -0.2, 1.2, 0xd6cdb8], ['S', 0, 17.7, 13.93, 14.14, -0.2, 1.2, 0xd6cdb8], ['E', 6, 23.8, 13.9, 14.16, 1.2, 1.75, 0xd6cdb8], ['E', 5.72, 5.86, -0.6, 13.8, 0, 0.13, 0xbdb39b], ['E', 24.1, 24.24, -0.6, 13.8, 0, 0.13, 0xbdb39b], ['E', 5.1, 5.65, 3.6, 4.15, 0.02, 0.4, 0xd9d6cc], ['S', 11.9, 12.7, 6.9, 7.5, 0.05, 0.4, 0xd9d6cc],
    ['E', 6, 20.4, 5.08, 6.02, 1.41, 1.45, 0x3a8c6f], ...SIX.map((u) => ['E', u - 0.85, u + 0.85, 2.55, 2.65, 0, 0.12, 0xc9bfa8]), ...[2.2, 6, 10.4, 14.5].map((u) => ['S', u - 0.85, u + 0.85, 2.55, 2.65, 0, 0.12, 0xc9bfa8])],
  cloths: [['E', 6.1, 14.8, 7.72, 1.6, 1, CLOTH], ['E', 15, 20.5, 7.72, 1.6, 1, 0x2a745f], ['E', 6.1, 14.8, 10.72, 1.6, 1, 0x3f7a72], ['E', 15, 23.8, 10.72, 1.6, 1, 0x386f68], ['E', 7, 22, 13.7, 1.6, 0.4, 0xb7a184], ['S', 0.6, 8.2, 7.72, 1.5, 0.9, CLOTH], ['S', 0.6, 8.2, 10.72, 1.5, 0.9, 0x3f7a72], ...[10.4, 14.5].flatMap((u) => [['S', u - 0.8, u + 0.8, 7.35, 0.6, 0.7, 0x7a6a50], ['S', u - 0.8, u + 0.8, 10.35, 0.6, 0.7, 0x7a6a50]])],
  boards: [...SIX.map((u, k) => ['E', u - 0.75, u + 0.75, 2.65, 4.15, 0.05, k % 2 ? 'shut' : 'half']), ...SIX.map((u, k) => k === 3 ? ['E', u - 0.6, u + 0.6, 0, 2.2, 0.05, 'door'] : ['E', u - 0.75, u + 0.75, 0.3, 1.4, 0.05, 'low']), ...[2.2, 6, 10.4, 14.5].map((u, k) => ['S', u - 0.75, u + 0.75, 2.65, 4.15, 0.05, k % 2 ? 'half' : 'shut']), ['S', 7.7, 9.1, 0, 2.6, 0.05, 'door'], ...[2.2, 5.6, 14.5].map((u) => ['S', u - 0.75, u + 0.75, 0.3, 1.4, 0.05, 'low']),
    ['S', 15.4, 16.5, 0, 1.3, 0.12, 'cabinet']],
  pictures: { shut: [110, 110, roll(0.85, '#6b4433', '#aea795')], half: [110, 110, roll(0.3, '#74523d', '#aea795')], low: [110, 80, roll(0.97, '#5c4033', '#9d9582')], door: [90, 160, (g, w, h) => (ground(g, w, h, '#6b4a34'), shade(g, w * 0.12, h * 0.08, w * 0.76, h * 0.4, '#5d6560', '#23282a'), shade(g, w * 0.12, h * 0.53, w * 0.76, h * 0.4, '#5d3f2d', '#4a3122'))],
    cabinet: [90, 110, (g, w, h) => { ground(g, w, h, '#b4b0a2'), (g.strokeStyle = '#7f7b70'), (g.lineWidth = 3), g.strokeRect(4, 4, w / 2 - 5, h - 8), g.strokeRect(w / 2 + 1, 4, w / 2 - 5, h - 8); }] },
  glows: [['E', 16.4, 1, 1.8, 1.3, 1.1, 0.7]],
  street: [
    ['orange', 'E', 14.2, 1.6, 0.5], ['bush', 'E', 4.4, 1.6, 1], ['bush', 'E', 2.4, 1.6, 0.9],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '21_29': { 15768: baker, 20363: red, 30419: cream, 15762: long } };
