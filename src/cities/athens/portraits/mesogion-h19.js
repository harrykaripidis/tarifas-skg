// Μεσογείων, the SPONDYLOS clinic at the green triangle. Measured on Mapillary 1108170806609627, 720877749298475, 993834491514307, 485265936620080 (December 2021), 481310310049313, 951107595545973, 656471642093616 and 710864893237926 (November 2021).
// The storeys above stand on two pillars over the pavement, while the shop front runs straight on beneath them: hence the frame S, longer than the wall it lies on.
import { BIG, DOOR, OFFICE, ground, says } from './draw.js';

const AT = [2885, -1424];
const WHITE = 0xe6e5e1, BEIGE = 0xcbbca2, GROOVE = 0xaba79d, STONE = '#e6e5e1';
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** The mark of the clinic: a spine as one swinging stroke, with a head. */
function spine(g, x, y, h, col) {
  (g.fillStyle = col), g.beginPath(), g.arc(x, y - h * 0.44, h * 0.055, 0, 7), g.fill();
  (g.strokeStyle = col), (g.lineCap = 'round');
  for (const [dx, wide] of [[0, 0.075], [0.05, 0.03]]) (g.lineWidth = h * wide), g.beginPath(), g.moveTo(x + h * (0.02 + dx), y - h * 0.33), g.bezierCurveTo(x - h * (0.24 - dx), y - h * 0.12, x + h * (0.3 + dx), y - h * 0.02, x + h * (0.06 + dx), y + h * 0.18), g.quadraticCurveTo(x - h * 0.08, y + h * 0.28, x + h * dx, y + h * 0.45), g.stroke();
}
function purple(g, w, h) {
  const f = g.createLinearGradient(0, 0, w * 0.5, h); f.addColorStop(0, '#35295c'), f.addColorStop(0.55, '#443470'), f.addColorStop(1, '#54417f'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  spine(g, w * 0.5, h * 0.4, h * 0.6, '#cfc5e4');
  says(g, 'SPONDYLOS', w * 0.5, h * 0.88, w * 0.92, 'plain', h * 0.115, '#d9d1ea', 400);
  g.fillStyle = '#2c2349'; for (let k = 0; k <= 5; k++) g.fillRect((w * k) / 5 - 1.5, 0, 3, h); for (let k = 0; k <= 6; k++) g.fillRect(0, (h * k) / 6 - 1.5, w, 3);
}
function sign(g, w, h) {
  ground(g, w, h, STONE); (g.fillStyle = '#aba79d'), g.fillRect(0, h * 0.5, w, 2);
  spine(g, w * 0.075, h * 0.5, h * 0.94, '#34343c'), says(g, 'SPONDYLOS', w * 0.57, h * 0.36, w * 0.8, 'plain', h * 0.46, '#34343c', 600);
  (g.fillStyle = '#34343c'), g.fillRect(w * 0.18, h * 0.62, w * 0.8, 3), says(g, 'LASER SPINE LAB', w * 0.7, h * 0.8, w * 0.55, 'plain', h * 0.22, '#5a5590', 600);
}
/** Behind the glass: a pale lit wall with spots, exercise things and a dark screen. The figures in the photographs are left out. */
const display = (screen) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#d9bd7c'), f.addColorStop(0.22, '#b3c3c6'), f.addColorStop(1, '#6f8c9b'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(110,125,185,.35)', g.fillRect(w * 0.3, h * 0.2, w * 0.36, h * 0.6);
  for (let k = 0; k < 6; k++) (g.fillStyle = '#fff6d2'), g.beginPath(), g.arc(w * (0.1 + 0.16 * k), h * 0.07, 5, 0, 7), g.fill();
  const r = dice(screen ? 5 : 9); for (let k = 0; k < 9; k++) (g.fillStyle = ['#4f8fa8', '#e6ecec', '#6c62a0', '#38424c'][k % 4]), g.beginPath(), g.arc(w * (0.08 + 0.84 * r()), h * (0.72 + 0.12 * r()), 6 + 9 * r(), 0, 7), g.fill();
  if (screen) (g.fillStyle = '#17191c'), g.fillRect(w * 0.42, h * 0.68, w * 0.25, h * 0.22);
  (g.fillStyle = '#e2e0da'), g.fillRect(0, h * 0.92, w, h * 0.08), (g.fillStyle = '#4b4e50'), g.fillRect(0, 0, w, 4), g.fillRect(0, h - 4, w, 4), g.fillRect(0, 0, 4, h), g.fillRect(w - 4, 0, 4, h);
};
/** Painted wall behind the parked cars; the words on it are only strokes here. */
function graffiti(g, w, h) {
  ground(g, w, h, STONE); g.fillStyle = '#aba79d'; for (const k of [0.2, 0.4, 0.6, 0.8]) g.fillRect(0, h * k, w, 2);
  (g.fillStyle = '#27365c'), g.fillRect(0, h * 0.1, w * 0.3, h * 0.9); (g.strokeStyle = '#c8502c'), (g.lineWidth = 13), g.lineJoin = 'round';
  g.beginPath(); for (let k = 0; k < 8; k++) g.lineTo(w * (0.02 + 0.045 * k), h * (k % 2 ? 0.2 : 0.95)); g.stroke();
  (g.lineWidth = 3), g.beginPath(); for (let k = 0; k < 40; k++) g.lineTo(w * (0.02 + 0.007 * k), h * (0.55 + 0.25 * Math.sin(k * 2.3))); g.stroke();
  const curve = (x, y, ...c) => { g.beginPath(), g.moveTo(w * x, h * y); for (const [a, b, d, e] of c) g.quadraticCurveTo(w * a, h * b, w * d, h * e); };
  curve(0.31, 0.72, [0.4, 0.5, 0.41, 0.2], [0.47, 0, 0.56, 0.1], [0.62, 0.3, 0.72, 0.28], [0.86, 0.36, 0.98, 0.66], [0.95, 0.8, 0.93, 1.05], [0.7, 0.95, 0.4, 1.05], [0.37, 0.8, 0.31, 0.72]), (g.fillStyle = '#96989c'), g.fill(), (g.strokeStyle = '#17181a'), (g.lineWidth = 9), g.stroke();
  for (const [wide, ...c] of [[22, 0.4, 0.98, [0.42, 0.4, 0.5, 0.18]], [26, 0.5, 0.2, [0.44, 0.6, 0.57, 0.98]], [16, 0.57, 0.3, [0.56, 0.7, 0.66, 0.92]], [20, 0.67, 0.36, [0.62, 0.66, 0.74, 0.96]], [15, 0.7, 0.4, [0.8, 0.5, 0.92, 0.74]], [11, 0.74, 0.66, [0.82, 0.7, 0.88, 0.95]]]) (g.lineWidth = wide), curve(...c), g.stroke();
  (g.strokeStyle = '#e6e5e1'), (g.lineWidth = 3), curve(0.44, 0.9, [0.45, 0.4, 0.53, 0.22]), g.stroke(), curve(0.6, 0.4, [0.6, 0.7, 0.7, 0.9]), g.stroke(), (g.strokeStyle = '#17181a');
  (g.lineWidth = 4), g.beginPath(); for (let k = 0; k < 24; k++) g.lineTo(w * (0.7 + 0.006 * k), h * (0.14 + 0.05 * Math.sin(k * 1.7))); g.stroke();
  (g.fillStyle = '#d07a2a'), g.fillRect(w * 0.87, h * 0.2, w * 0.11, h * 0.2), (g.strokeStyle = '#2a1a10'), (g.lineWidth = 5), g.beginPath(); for (let k = 0; k < 7; k++) g.lineTo(w * (0.88 + 0.015 * k), h * (k % 2 ? 0.23 : 0.37)); g.stroke();
}
const roller = (g, w, h) => { ground(g, w, h, '#c9c6bd'); g.fillStyle = '#9d9a92'; for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); };
const street = (g, w, h) => { ground(g, w, h, '#1f6fae'); g.fillStyle = '#dfe9f0'; for (const [x, y, a] of [[0.3, 0.2, 0.4], [0.18, 0.45, 0.64], [0.26, 0.7, 0.48]]) for (let k = 0; k < 6; k++) g.fillRect(w * (x + (a * k) / 6), h * y, w * a * 0.11, h * 0.14); };

const TOP = 21.3, rows = [0.55, 1.1, 1.65, 2.2, 2.75, 3.3, 3.85, 4.4, 4.95, 5.5], grooves = (f, a, z) => rows.map((y) => [f, a, z, y, y + 0.03, 0, 0.02, GROOVE]);
/** The open frame of stone on the roof: posts and one beam. */
const crown = (f, a, z, n) => [[f, a, z, 23.1, 23.6, -0.5, 0, WHITE], ...Array.from({ length: n + 1 }, (_, k) => { const u = a + ((z - a - 0.5) * k) / n; return [f, u, u + 0.5, TOP, 23.1, -0.49, -0.01, WHITE]; })];
const glazing = (f, a, z, n) => [0, 1, 2, 3, 4, 5].map((k) => [f, a, z, 7.8 + 1.55 * k, 9.35 + 1.55 * k, 0.64, BIG, OFFICE, n, 1 + (k >> 1)]);

const spondylos = {
  name: 'mesogion-h19 spondylos', at: AT, seed: 8809, levels: 5, gf: 6.1, fh: 3.8, back: 0, first: 9, paint: WHITE, slab: [0.2, WHITE],
  ring: [[-0.4, 0.2, 1], [-3.4, -3.4, 1], [3.1, -8.0, 0], [8.9, 1.1, 1], [-0.4, 6.6, 1], [-4.1, 2.6, 1]],
  frames: { O: { wall: 0 }, M: { wall: 1 }, B: { wall: 3 }, K: { wall: 4 }, U: { wall: 5 }, S: { wall: 5, from: [-7.37, 0], to: [4.33, 0] }, end: { wall: 1, from: [0, 0], to: [0.24, -5] } },
  storeys: { 0: [[4.68, 'blind']], 1: [[7.94, 'blind']], 3: [[10.82, 'blind']], 4: [[5.39, 'blind']], 5: [[4.33, 'blind']] },
  plain: [['S', 0, null, -0.8, 6.1, 0, WHITE], ['B', 0, null, -0.8, 6.1, 0, WHITE], ['K', 0, null, -0.8, 6.1, 0, WHITE], ['end', 0, null, -0.8, 6.1, 0, 0x8d877c]],
  panes: [
    ...[2.85, 4.62, 6.39, 8.16, 9.93].map((u) => ['S', u - 0.52, u + 0.52, 4.3, 5.45, 0.04, BIG, OFFICE, 1, 0]), ['S', 2.1, 3.25, 0, 2.35, 0.04, DOOR],
    ...[2.3, 4.6, 6.9, 9.2].map((u) => ['B', u - 0.6, u + 0.6, 4.3, 5.5, 0.04, BIG, OFFICE, 1, 0]), ...[1.1, 4.1].map((u) => ['K', u - 0.5, u + 0.5, 4.3, 5.45, 0.04, BIG, OFFICE, 1, 0]),
    ['K', 0.4, 2.3, 0.7, 2.7, 0.04, BIG, OFFICE],
    ...[0, 1, 2, 3].map((k) => ['U', 1.7, 3.1, 7.7 + 3.75 * k, 9.1 + 3.75 * k, 0.04, BIG, OFFICE, 1, k + 1]), ...[0, 1, 2].map((k) => ['B', 8.9, 9.9, 7.8 + 3.75 * k, 9 + 3.75 * k, 0.04, BIG, OFFICE, 1, k + 1]),
    ...[1.6, 3.95, 6.3].map((u) => ['M', u - 0.75, u + 0.75, 18.9, 20.3, 0.04, BIG, OFFICE, 1, 4]), ...[1.6, 4, 6.4].map((u) => ['B', u - 0.75, u + 0.75, 18.9, 20.3, 0.04, BIG, OFFICE, 1, 4]), ['K', 2.2, 3.2, 18.9, 20.3, 0.04, BIG, OFFICE, 1, 4],
    ...glazing('B', 0.9, 7.4, 5), ...glazing('K', 1, 4.6, 3),
  ],
  boxes: [
    ['M', 0.04, 0.72, -0.8, 6.1, -0.7, -0.02, WHITE], ['M', 7.2, 7.9, -0.8, 6.1, -0.7, -0.02, WHITE], ...[0.04, 7.2].flatMap((u) => [1.1, 2.2, 3.3, 4.4, 5.5].map((y) => ['M', u - 0.01, u + 0.71, y, y + 0.03, -0.71, -0.005, GROOVE])),
    ['M', 0, 7.94, 6.1, 7.8, 0, 0.25, BEIGE], ['M', 0, 7.94, 17.1, 18.2, 0, 0.25, BEIGE], ['M', 0, 0.9, 7.8, 17.1, 0, 0.25, BEIGE], ['M', 7.1, 7.94, 7.8, 17.1, 0, 0.25, BEIGE], ['O', 0, 0.8, 6.1, 18.2, 0, 0.03, BEIGE],
    ['B', -0.486, 8.2, 6.35, 18, 0, 0.6, BEIGE], ['K', 0, 5.876, 6.36, 17.99, 0, 0.6, BEIGE], ['U', 3.45, 4.33, 6.35, 18, 0, 0.03, BEIGE],
    ['U', 0, 4.33, 6.05, 6.2, 0, 0.1, WHITE], ['K', 0, 5.39, 6.05, 6.2, 0, 0.1, WHITE], ['B', 0, 10.5, 6.05, 6.2, 0, 0.1, WHITE],
    ...grooves('S', 0, 11.7), ...grooves('B', 0, 10.5), ...grooves('K', 0, 5.39),
    ...crown('M', 0, 7.94, 2), ...crown('O', 0, 4.68, 1), ...crown('U', 0, 4.33, 1), ...crown('K', 0, 5.39, 1), ...crown('B', 0, 8.4, 3),
  ],
  floors: [['M', [[0, 0], [7.94, 0], [7.6, -4.67], [0.24, -5]], 6.08, false, 0xb3aea3]],
  boards: [['M', 0.9, 7.1, 7.8, 17.1, 0.05, 'purple', 0.12], ['S', 5.35, 8.85, 3.05, 4.15, 0.06, 'sign'], ['S', 3.8, 7.2, 0.35, 2.6, 0.06, 'gym', 0.5], ['S', 7.8, 11.05, 0.35, 2.7, 0.06, 'screen', 0.5],
    ['B', 1, 10.1, 0, 2.7, 0.05, 'graffiti'], ['K', 3.5, 5, 0, 2.4, 0.05, 'roller'], ['M', 7.25, 7.85, 2.9, 3.3, 0.03, 'street']],
  pictures: { purple: [460, 690, purple], sign: [420, 132, sign], gym: [340, 225, display(false)], screen: [325, 235, display(true)], graffiti: [700, 208, graffiti], roller: [150, 240, roller], street: [72, 48, street] },
  glows: [['S', 5.5, 1.2, 2.8, 2.2, 1.9, 1.2], ['S', 9.4, 1.2, 2.8, 2.2, 1.9, 1.2]],
  street: [['clear', 'M', 7.5, 2.5, 4, 'stuff'], ...[2.1, 5.4, 8.1, 11.3].map((u) => ['bollard', 'M', u, 2.5]), ['bush', 'K', 2.5, 6.2], ['bush', 'K', 0.8, 6.6], ['orange', 'K', -1.9, 11.4, 1.6], ['orange', 'K', 1.5, 9.5, 1.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '29_21': { 8809: spondylos } };
