// Σόλωνος, the empty office block with the concrete sunscreen at the Πινδάρου corner. Mapillary 4754345134694528, 782455242716339, 1008102993159533, 312887804319158 and 1349916772140794 (April 2022).
// The map puts the cameras two to three metres off along this house, so the pillars are spaced evenly over the measured fronts instead of taken from one photo.
import { ground, says } from './draw.js';

const AT = [337, -276];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const PLASTER = '#b9a99c', LINE = '#8d7f74';
/** Unreadable on purpose: the real tags are names. */
const scrawl = (g, x, y, w, h, col, seed, thick = 4) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h / 2);
  const n = Math.max(5, Math.round((w / h) * 4));
  for (let k = 1; k <= n; k++) { const c = x + (w * k) / n, a = w / n; g.bezierCurveTo(c - a * 2 * r(), y + h * r() * 0.3, c + a * 1.6 * r(), y + h * (0.7 + 0.3 * r()), c - a * 0.5 * r(), y + h * r()); if (r() < 0.3) g.moveTo(c, y + h * r()); }
  g.stroke();
};
const recess = (g, x, y, w, h) => { (g.fillStyle = '#a99a8e'), g.fillRect(x, y, w, h), (g.fillStyle = '#75695f'), g.fillRect(x, y, w, 5), g.fillRect(x, y, 5, h), (g.fillStyle = '#cdbfb2'), g.fillRect(x, y + h - 4, w, 4), g.fillRect(x + w - 4, y, 4, h), (g.strokeStyle = LINE), (g.lineWidth = 1.5), g.strokeRect(x - 14, y - 14, w + 28, h + 28); };
const foot = (g, w, h) => { const f = g.createLinearGradient(0, h * 0.8, 0, h); f.addColorStop(0, 'rgba(70,58,50,0)'), f.addColorStop(1, 'rgba(70,58,50,.4)'), (g.fillStyle = f), g.fillRect(0, h * 0.8, w, h * 0.2); };

function rent(g, w, h) {
  ground(g, w, h, PLASTER), recess(g, w * 0.06, h * 0.13, w * 0.88, h * 0.66);
  const x = w * 0.09, y = h * 0.17, a = w * 0.76, b = h * 0.31; (g.fillStyle = '#e3b51c'), g.fillRect(x, y, a, b);
  (g.fillStyle = '#3a2f1c'); for (const [k, t] of [[0, 0.3], [1, 0.45], [2, 0.36]]) g.fillRect(x + a * (0.07 + 0.035 * k), y + b * (0.62 - t), a * 0.028, b * t);
  g.fillRect(x + a * 0.04, y + b * 0.7, a * 0.16, b * 0.06);
  says(g, 'FOR RENT', x + a * 0.6, y + b * 0.17, a * 0.5, 'plain', b * 0.27, '#c22a1c', 800);
  (g.fillStyle = '#2a2417'); for (let k = 0; k < 10; k++) g.fillRect(x + a * (0.31 + 0.058 * k), y + b * 0.36, a * 0.042, b * 0.2);
  for (let k = 0; k < 12; k++) g.fillRect(x + a * (0.38 + 0.037 * k), y + b * 0.67, a * 0.026, b * 0.1);
  says(g, 'BUILDING 2.016 sq.m', x + a * 0.6, y + b * 0.9, a * 0.56, 'plain', b * 0.14, '#c22a1c');
  scrawl(g, w * 0.09, h * 0.52, w * 0.42, h * 0.2, '#1d1a1a', 7, 5), scrawl(g, w * 0.42, h * 0.55, w * 0.48, h * 0.2, '#1d1a1a', 31, 5), foot(g, w, h);
}
function doors(g, w, h) {
  ground(g, w, h, PLASTER); (g.fillStyle = '#c4b6aa'), g.fillRect(w * 0.12, h * 0.08, w * 0.8, h * 0.9);
  (g.strokeStyle = LINE), (g.lineWidth = 2.5); for (let k = 0; k < 4; k++) g.strokeRect(w * (0.12 + 0.2 * k), h * 0.3, w * 0.2, h * 0.68), g.strokeRect(w * (0.12 + 0.2 * k), h * 0.08, w * 0.2, h * 0.22);
  scrawl(g, w * 0.13, h * 0.34, w * 0.19, h * 0.13, '#b3202c', 11, 6), scrawl(g, w * 0.14, h * 0.54, w * 0.17, h * 0.12, '#1f1c1c', 5), scrawl(g, w * 0.4, h * 0.62, w * 0.12, h * 0.1, '#5b9a78', 13, 3), scrawl(g, w * 0.6, h * 0.35, w * 0.25, h * 0.2, '#1f1c1c', 23, 7), foot(g, w, h);
}
function panel(g, w, h) {
  ground(g, w, h, PLASTER), recess(g, w * 0.12, h * 0.16, w * 0.76, h * 0.62);
  scrawl(g, w * 0.16, h * 0.24, w * 0.6, h * 0.13, '#6d7a80', 3, 3), scrawl(g, w * 0.3, h * 0.4, w * 0.45, h * 0.12, '#6d7a80', 19, 3), scrawl(g, w * 0.1, h * 0.58, w * 0.5, h * 0.17, '#a8323c', 29, 6), foot(g, w, h);
}
function north(g, w, h) {
  ground(g, w, h, '#c3b5a7'); const m = w / 8.5; recess(g, 0.8 * m, h * 0.2, 3.2 * m, h * 0.54), recess(g, 5.2 * m, h * 0.2, 1 * m, h * 0.5);
  scrawl(g, 2.5 * m, h * 0.42, 1.1 * m, h * 0.15, '#26221f', 9, 4);
  (g.fillStyle = '#8b7d72'), g.fillRect(7 * m, h * 0.28, 1.3 * m, h * 0.2), (g.fillStyle = '#4d443d'); for (let y = 0.29; y < 0.47; y += 0.024) g.fillRect(7.04 * m, h * y, 1.22 * m, h * 0.011);
  (g.strokeStyle = LINE), (g.lineWidth = 2), g.strokeRect(6.9 * m, h * 0.52, 0.75 * m, h * 0.48), g.strokeRect(7.65 * m, h * 0.52, 0.75 * m, h * 0.48), foot(g, w, h);
}
/** Glass is left only under the slab, and in many bays that is shut as well. */
function strip(g, w, h) {
  ground(g, w, h, '#74665f'); const n = 10, b = w / n;
  for (let k = 0; k < n; k++) if (![2, 5, 8].includes(k)) (g.fillStyle = k % 3 ? '#2a2b33' : '#353a48'), g.fillRect(k * b, h * 0.08, b, h * 0.84), (g.fillStyle = '#5c5552'), g.fillRect(k * b + b / 2 - 1, 0, 3, h);
}

const CONCRETE = 0xbfbab0, PALE = 0xcfcbc3, BAND = 0xa69a90, PANEL = 0xb9aaa0, PILLAR = 0xd0cac1, SOFFIT = 0x2f2b28, SLAT = 0x7d756d;
const GF = 7, FH = 3.35, TOP = GF + 3 * FH;
const crate = (f, long, bays) => [
  ...[0, 1, 2, 3].map((k) => [f, 0, long, GF + FH * k - 0.1, GF + FH * k + 0.95, 0, 0.8, PALE]),
  ...Array.from({ length: bays + 1 }, (_, k) => { const u = (k * (long - 0.16)) / bays; return [f, u, u + 0.16, GF - 0.05, TOP + 1.15, 0, 1, CONCRETE]; }),
];
const band = (f, long) => [[f, 0, long, 4.5, GF - 0.1, -0.3, 0, BAND], [f, 0, long, 4.5, 4.72, 0, 0.1, BAND]];
const pillars = (f, at) => at.map((u) => [f, u, u + 0.7, -0.8, 4.52, -1.15, -0.05, PILLAR]);

const slats = (f, from, long, deep) => Array.from({ length: Math.floor((long - from) / 0.42) }, (_, k) => [f, from + 0.42 * k, from + 0.42 * k + 0.3, 4.42, 4.48, -deep, -0.32, SLAT]);
const KERB = [2, 4, 6, 8, 10, 11.8, 13.4, 15.4, 17.5];

const office = {
  name: 'solonos-h8 sunscreen', at: AT, seed: 21918, levels: 4, gf: GF, fh: FH, back: 0, first: 9, paint: PANEL, slab: [0.2, CONCRETE],
  ring: [[-9.8, 5.4, 1], [-0.5, -0.7, 1], [0.9, 1.4, 1], [3.3, -0.2, 1], [13.6, 16, 0], [7, 20.3, 2], [4.5, 16.5, 2], [-0.4, 19.7, 0]],
  frames: { N: { wall: 0 }, K: { wall: 1 }, L: { wall: 2 }, E: { wall: 3 }, A: { wall: 3, from: [0, -5.5], to: [19.1, -5.5] }, B: { wall: 0, from: [2.6, -2.6], to: [11.13, -2.6] }, endE: { wall: 3, from: [0, 0], to: [0, -5.5] }, endN: { wall: 0, from: [11.13, -2.6], to: [11.13, 0] } },
  storeys: { 0: [[11.13, 'blind']], 1: [[2.5, 'blind']], 2: [[2.89, 'blind']], 3: [[19.26, 'blind']] },
  worn: { N: 0.3, E: 0.4 },
  plain: [['A', 0, null, -0.8, 4.55, 0, 0xb9a99c], ['B', 0, null, -0.8, 4.55, 0, 0xc3b5a7], ['endE', 0, null, -0.8, 4.55, 0, 0xb9a99c], ['endN', 0, null, -0.8, 4.55, 0, 0xc3b5a7]],
  boxes: [
    ...crate('N', 11.13, 6), ...crate('E', 19.26, 10), ...band('N', 11.13), ...band('E', 19.26), ...band('K', 2.5), ...band('L', 2.89),
    ...pillars('N', [0.02, 5.2, 10.4]), ...pillars('E', [0.02, 6.2, 12.4, 18.52]),
    ...slats('E', 0.1, 19.1, 5.45), ...slats('N', 0.1, 11, 2.45),
    ['A', 4, 13.2, 4.1, 4.28, 0, 0.35, 0xa3958a], ['N', 4.2, 5.5, -0.3, 1.45, 0.1, 0.6, 0xb4b5b0],
  ],
  floors: [['E', [[0, 0], [19.26, 0], [19.26, -5.55], [0, -5.55]], 4.49, false, SOFFIT], ['N', [[0, 0], [11.13, 0], [11.13, -2.65], [0, -2.65]], 4.51, false, SOFFIT]],
  boards: [
    ['A', 13.3, 19, 0, 4.2, 0.05, 'solonos-h8 rent'], ['A', 5, 13.2, 0, 4.1, 0.05, 'solonos-h8 doors'], ['A', 0.8, 4.6, 0, 4.1, 0.05, 'solonos-h8 panel'], ['B', 0.02, 8.5, 0, 4.4, 0.05, 'solonos-h8 north'],
    ...[1, 2, 3].flatMap((k) => [['N', 0.1, 11, GF + FH * k - 0.95, GF + FH * k - 0.1, 0.04, 'solonos-h8 strip'], ['E', 0.1, 19.1, GF + FH * k - 0.95, GF + FH * k - 0.1, 0.04, 'solonos-h8 strip']]),
  ],
  pictures: { 'solonos-h8 rent': [600, 442, rent], 'solonos-h8 doors': [600, 300, doors], 'solonos-h8 panel': [300, 324, panel], 'solonos-h8 north': [680, 353, north], 'solonos-h8 strip': [512, 32, strip] },
  // the bollards of the game are black, these are striped in yellow
  rounds: KERB.flatMap((u) => [['E', u, 2.4, 0.07, -0.4, 0.6, 0xc9c6bd], ['E', u, 2.4, 0.075, 0.6, 0.72, 0xd9a520], ['E', u, 2.4, 0.07, 0.72, 0.8, 0xc9c6bd], ['E', u, 2.4, 0.075, 0.8, 0.92, 0xd9a520]]),
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '19_25': { 21918: office } };
