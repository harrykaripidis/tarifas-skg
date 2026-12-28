// The office block with the metal panels on Λεωφόρος Πανόρμου. Measured on Mapillary 184907917252236 and 5462962613796151 (July 2022); 3446715378986533 and 3306215329623119 for the view along the street.
// Its back walls stay as the game makes them: no photo shows them.
import { BIG, OFFICE, ground } from './draw.js';

const AT = [2039, -1343];
const PLASTER = 0xc6bfb1, WHITE = 0xe4e1d9, FRAME = 0xd4d4cf, DARK = 0x55504a;
const L = 0.9, BAY = 1.14, R = L + 10 * BAY, GF = 5.3, FH = 3.1;
const at = (k) => L + BAY * k;

/** A sheet of metal pressed to a flat pyramid: four facets, each in its own light. */
const pyramid = (top, right, foot, left, edge, vent) => (g, w, h) => {
  const c = [w / 2, h / 2], p = [[0, 0], [w, 0], [w, h], [0, h]];
  [top, right, foot, left].forEach((col, k) => { g.fillStyle = col; g.beginPath(); g.moveTo(...p[k]); g.lineTo(...p[(k + 1) % 4]); g.lineTo(...c); g.fill(); });
  g.strokeStyle = edge; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, h); g.moveTo(w, 0); g.lineTo(0, h); g.stroke();
  g.lineWidth = 5; g.strokeRect(0, 0, w, h);
  if (!vent) return;
  g.fillStyle = '#c9cac8'; g.fillRect(w * 0.38, h * 0.39, w * 0.24, h * 0.22);
  g.fillStyle = '#5d5e5e'; for (let k = 0; k < 5; k++) g.fillRect(w * 0.4, h * (0.405 + 0.041 * k), w * 0.2, h * 0.02);
  // rain has drawn the soot down from the vents
  const f = g.createLinearGradient(0, h * 0.6, 0, h); f.addColorStop(0, 'rgba(95,88,78,.35)'); f.addColorStop(1, 'rgba(95,88,78,0)'); g.fillStyle = f; g.fillRect(w * 0.4, h * 0.61, w * 0.2, h * 0.39);
};
function apron(g, w, h) {
  ground(g, w, h, '#a9aaa8'); const b = w / 10;
  for (let k = 0; k < 10; k++) {
    g.fillStyle = '#d3d4d1'; g.beginPath(); g.moveTo(k * b, h); g.lineTo((k + 0.5) * b, h * 0.15); g.lineTo((k + 1) * b, h); g.fill();
    g.fillStyle = '#8b8b88'; g.fillRect(k * b - 1, 0, 3, h);
  }
}
const slats = (g, w, h, col, dark) => { ground(g, w, h, col); g.fillStyle = dark; for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 2.5); };
const shutter = (paint) => (g, w, h) => { slats(g, w, h, '#a29d94', '#7b766e'); g.lineJoin = g.lineCap = 'round'; paint?.(g, w, h); g.fillStyle = '#77736c'; g.fillRect(0, h - 7, w, 7); };
const stroke = (g, col, wide, pts) => { g.strokeStyle = col; g.lineWidth = wide; g.beginPath(); pts.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
const zigzag = (g, col, wide, x, y, w, h, n) => stroke(g, col, wide, Array.from({ length: n }, (_, k) => [x + (w * k) / (n - 1), y + h * (k % 2 ? 0.1 + 0.2 * ((k * 7) % 3) / 2 : 0.75 + 0.25 * ((k * 5) % 3) / 2)]));
function tag(g, w, h) { zigzag(g, '#3b3158', 8, w * 0.16, h * 0.4, w * 0.66, h * 0.28, 14); zigzag(g, '#3b3158', 6, w * 0.22, h * 0.46, w * 0.6, h * 0.16, 11); zigzag(g, '#3b3158', 5, w * 0.3, h * 0.68, w * 0.4, h * 0.13, 7); }
function outline(g, w, h) {
  for (const [x, y, a, b] of [[0.24, 0.62, 0.05, 0.17], [0.33, 0.58, 0.05, 0.13], [0.43, 0.6, 0.06, 0.16], [0.54, 0.57, 0.05, 0.14]]) { g.strokeStyle = '#4a4654'; g.lineWidth = 5; g.beginPath(); g.ellipse(w * x, h * y, w * a, h * b, 0.2, 0, 7); g.stroke(); }
  zigzag(g, '#2f8f86', 4, w * 0.44, h * 0.24, w * 0.4, h * 0.1, 9); zigzag(g, '#4a4654', 3, w * 0.68, h * 0.8, w * 0.27, h * 0.09, 9);
}
/** Fat letters that touch each other, as on the photo, but none that can be read. */
function fat(g, w, h) {
  const b = w * 0.155, top = h * 0.36, tall = h * 0.52;
  for (const [col, wide] of [['#a8466f', 54], ['#2e2a5c', 45], ['#8d8aae', 20]]) for (let k = 0; k < 6; k++) {
    const x = w * 0.075 + k * b, y = top + (k % 2) * h * 0.03, a = b * 0.62;
    stroke(g, col, wide, [[[x + a, y], [x, y + tall * 0.2], [x + a, y + tall * 0.55], [x, y + tall * 0.9]], [[x, y + tall * 0.9], [x + a * 0.1, y], [x + a, y + tall * 0.3], [x + a * 0.8, y + tall * 0.9]], [[x + a, y + tall * 0.1], [x + a * 0.1, y + tall * 0.45], [x + a, y + tall * 0.9]]][(k * 2) % 3]);
  }
}

const upper = [1, 2, 3].map((k) => GF + FH * k);
const METAL = [1, 2, 4, 5, 7, 8], RUST = [0, 3, 6, 9];
const office = {
  name: 'panormou-h8 metal panels', at: AT, seed: 9390, levels: 6, gf: GF, fh: FH, back: 0, first: 1, paint: PLASTER, slab: [0.2, 0xc9c4b9],
  ring: [[-2.2, 9.4, 1], [0.9, -3.2, 0], [13.6, 0.4, 2], [14.7, -3.2, 2], [22.6, -1.2, 2], [19.6, 12.3, 2], [18.3, 13.5, 2], [16.7, 14, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[12.97, 'blind']] },
  plain: [['N', 0, null, -0.8, GF, 0, PLASTER]],
  panes: [GF, ...upper].map((y, k) => ['N', L, R, y + 1.75, y + 2.95, 0.04, BIG, OFFICE, 10, k + 1]),
  boxes: [
    ['N', 0.6, 12.1, 3.2, 3.6, 0, 0.6, 0xd9d6ce],
    ['N', 0.6, 12.3, 5.02, 5.28, 0, 0.5, WHITE],
    ['N', 0.6, 0.96, -0.8, 3.2, 0, 0.12, WHITE], ['N', 3.04, 3.16, -0.8, 3.2, 0, 0.1, WHITE], ['N', 7.42, 7.66, -0.8, 3.2, 0, 0.12, WHITE], ['N', 11.72, 12, -0.8, 3.2, 0, 0.12, WHITE],
    ['N', 12.42, 12.54, -0.8, 20.6, 0, 0.12, 0xb5ae9f],
    ['N', L, R, 5.3, 7.0, 0, 0.42, 0x8d8d89],
    ...upper.flatMap((y) => [['N', L, R, y - 0.08, y + 0.04, 0, 0.55, FRAME], ['N', L, R, y + 0.05, y + 0.3, 0, 0.05, DARK], ...[1, 4, 7].map((k) => ['N', at(k) + 0.03, at(k + 2) - 0.03, y + 0.3, y + 1.75, 0, 0.42, 0x8d8d89])]),
    ['N', L - 0.1, R + 0.1, GF + 4 * FH + 0.14, GF + 5 * FH + 0.3, 0, 0.3, 0xf0eee8],
    // the thin posts that carry the panels run through all four storeys
    ...Array.from({ length: 11 }, (_, k) => ['N', at(k) - 0.03, at(k) + 0.03, 5.3, GF + 4 * FH, 0, 0.53, FRAME]),
    ['N', L - 0.1, R + 0.1, GF + 4 * FH, GF + 4 * FH + 0.14, 0, 0.6, 0x77736c],
  ],
  rails: [['N', L, R, GF + 5 * FH + 0.3, 0.9, 0.15, 'bars', 0x8a6a55]],
  boards: [
    ['N', 0.97, 3.03, 0, 3.18, 0.05, 'tag'], ['N', 3.17, 7.41, 0, 3.18, 0.05, 'outline'], ['N', 7.67, 11.71, 0, 3.18, 0.05, 'fat'],
    ...[[0.7, 3.8], [3.92, 6.1], [6.22, 8.4], [8.52, 11.9]].map(([a, z]) => ['N', a, z, 3.65, 4.98, 0.05, 'slats']),
    ['N', L, R, 5.3, 5.72, 0.45, 'apron'],
    ...Array.from({ length: 10 }, (_, k) => ['N', at(k) + 0.03, at(k + 1) - 0.03, 5.74, 7.05, 0.47, 'metal']),
    ...upper.flatMap((y) => [...METAL.map((k) => ['N', at(k) + 0.03, at(k + 1) - 0.03, y + 0.3, y + 1.75, 0.46, 'metal']), ...RUST.map((k) => ['N', at(k) + 0.03, at(k + 1) - 0.03, y + 0.3, y + 1.75, 0.08, 'rust'])]),
  ],
  pictures: {
    tag: [206, 318, shutter(tag)], outline: [424, 318, shutter(outline)], fat: [404, 318, shutter(fat)], slats: [220, 110, shutter()],
    apron: [680, 26, apron], metal: [110, 140, pyramid('#e3e5e4', '#c3c6c6', '#aeb0af', '#d2d5d5', '#8f9190', true)], rust: [90, 120, pyramid('#8a5a40', '#774c36', '#66402e', '#80533b', '#4c3125', false)],
  },
  street: [['clear', 'N', 9.8, 1.8, 1.8, 'pole'], ['clear', 'N', 5, 1.5, 2.2, 'stuff'], ['orange', 'N', 3, 1.3, 0.6], ['orange', 'N', 7.2, 1.3, 0.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '26_21': { 9390: office } };
