// Ποσειδώνος between Αυξεντίου and Μεταμορφώσεως. Measured on Mapillary 1594958317702887, 270777232650172, 326405503540104 and 1090945085370631 (December 2023); 338813695529048 and 3776933309190285 show only what stands before them.
// The map gives these houses more storeys than the photographs show: the high ground floors with their mezzanine were counted twice there.
import { type } from '../../../world/letters.js';
import { BIG, OFFICE, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-2187, 7018];
const up = (n, gf, fh) => Array.from({ length: n }, (_, k) => gf + fh * k);
const blob = (g, x, y, a, b, col, turn = 0) => ((g.fillStyle = col), g.beginPath(), g.ellipse(x, y, a, b, turn, 0, 7), g.fill());

const TEAL = 0x15807f, teal = '#15807f', YELLOW = '#f0ae2e';
/** Letters drawn out to the width they have on the house, which the face alone does not reach. */
const wide = (g, text, x, y, across, size, col, face = 'slab') => { g.font = type(face, size, 900); const k = across / g.measureText(text).width; g.save(), g.translate(x, y), g.scale(k, 1), says(g, text, 0, 0, across / k + 9, face, size, col, 900), g.restore(); };
function petSign(g, w, h) {
  ground(g, w, h, teal); (g.strokeStyle = 'rgba(5,60,62,.55)'), (g.lineWidth = 1.5); g.beginPath(); for (let k = 1; k < 8; k++) g.moveTo((w * k) / 8, 0), g.lineTo((w * k) / 8, h); g.moveTo(0, h * 0.5), g.lineTo(w, h * 0.5), g.stroke();
  for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const s = h * 0.36, x = w * 0.035 + a * s * 1.12, y = h * 0.11 + b * s * 1.12; (g.fillStyle = '#d9b45a'), g.fillRect(x, y, s, s), (g.fillStyle = a === b ? '#1c8c88' : '#c98f2a'), g.fillRect(x + 3, y + 3, s - 6, s - 6), blob(g, x + s * 0.45, y + s * 0.65, s * 0.24, s * 0.2, '#f2d489'), blob(g, x + s * 0.65, y + s * 0.38, s * 0.13, s * 0.14, '#f2d489'); }
  wide(g, 'Pet City', w * 0.6 + 3, h * 0.55 + 3, w * 0.74, h * 0.98, '#7d5a14'), wide(g, 'Pet City', w * 0.6, h * 0.55, w * 0.74, h * 0.98, YELLOW);
}
const paw = (g, x, y, r) => { blob(g, x, y + r * 0.35, r * 0.55, r * 0.45, YELLOW); for (const [a, b] of [[-0.7, -0.1], [-0.27, -0.55], [0.27, -0.55], [0.7, -0.1]]) blob(g, x + a * r, y + b * r, r * 0.22, r * 0.28, YELLOW); };
const petSmall = (g, w, h) => { ground(g, w, h, '#0f6c70'), wide(g, 'Pet City', w * 0.57, h * 0.54, w * 0.64, h * 0.8, YELLOW), paw(g, w * 0.13, h * 0.5, h * 0.3); };
const swell = (g, w, h, col) => { ground(g, w, h, teal), (g.fillStyle = col), g.beginPath(), g.moveTo(w * 0.03, h), g.lineTo(w * 0.03, h * 0.25), g.quadraticCurveTo(w * 0.22, h * 0.02, w * 0.5, h * 0.05), g.quadraticCurveTo(w * 0.8, h * 0.02, w * 0.97, h * 0.3), g.lineTo(w * 0.97, h), g.closePath(), g.save(), g.fill(), g.clip(); };
function dog(g, w, h) {
  swell(g, w, h, '#a9b3b1'); (g.filter = 'blur(1.5px)'), blob(g, w * 0.5, h * 0.7, w * 0.44, h * 0.6, '#4a423b'), blob(g, w * 0.2, h * 0.24, w * 0.1, h * 0.17, '#2b2825', -0.5), blob(g, w * 0.8, h * 0.24, w * 0.1, h * 0.17, '#2b2825', 0.5);
  blob(g, w * 0.5, h * 0.42, w * 0.09, h * 0.34, '#d9d5cd'), blob(g, w * 0.5, h * 0.76, w * 0.27, h * 0.24, '#d9d5cd');
  for (const s of [-1, 1]) blob(g, w * (0.5 + 0.18 * s), h * 0.46, w * 0.055, h * 0.065, '#6b4423'), blob(g, w * (0.5 + 0.18 * s), h * 0.46, w * 0.03, h * 0.04, '#0c0b0a'), blob(g, w * (0.49 + 0.18 * s), h * 0.44, w * 0.01, h * 0.014, '#fff');
  blob(g, w * 0.5, h * 0.65, w * 0.065, h * 0.05, '#151312'), blob(g, w * 0.5, h * 0.89, w * 0.08, h * 0.1, '#c9717a'); g.restore();
}
function cat(g, w, h) {
  swell(g, w, h, '#d8c8b2'); const ear = (s) => { (g.fillStyle = '#d28a4c'), g.beginPath(), g.moveTo(w * (0.5 + 0.21 * s), h * 0.52), g.lineTo(w * (0.5 + 0.19 * s), h * 0.16), g.lineTo(w * (0.5 + 0.04 * s), h * 0.36), g.fill(), (g.fillStyle = '#e9b9a0'), g.beginPath(), g.moveTo(w * (0.5 + 0.18 * s), h * 0.45), g.lineTo(w * (0.5 + 0.175 * s), h * 0.23), g.lineTo(w * (0.5 + 0.08 * s), h * 0.38), g.fill(); };
  (g.filter = 'blur(1.5px)'), blob(g, w * 0.5, h * 0.98, w * 0.27, h * 0.3, '#e6b583'), ear(-1), ear(1), blob(g, w * 0.5, h * 0.55, w * 0.22, h * 0.25, '#dc9c60'), blob(g, w * 0.5, h * 0.67, w * 0.12, h * 0.12, '#f6e9d8');
  (g.strokeStyle = '#b86f33'), (g.lineWidth = 4), g.beginPath(); for (const k of [-0.05, 0, 0.05]) g.moveTo(w * (0.5 + k), h * 0.33), g.lineTo(w * (0.5 + k * 0.8), h * 0.44); g.stroke();
  for (const s of [-1, 1]) blob(g, w * (0.5 + 0.095 * s), h * 0.54, w * 0.04, h * 0.045, '#7d9a72'), blob(g, w * (0.5 + 0.095 * s), h * 0.54, w * 0.016, h * 0.04, '#14120f');
  blob(g, w * 0.5, h * 0.635, w * 0.02, h * 0.02, '#cf7f78'); g.restore();
}

const CREAM = 0xd8c49e, EDGE = 0xe6ddcb, SMOKE = 0x43484a;
const petUp = up(4, 5, 3.1);
const pet = {
  name: 'posidonos-h2 pet', at: AT, seed: 14207, levels: 5, gf: 5, fh: 3.1, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.22, EDGE],
  flats: { rail: 'wall', iron: 0xd8c49e, cloth: false },
  ring: [[13, -21.3, 0], [19.6, -14.3, 1], [2, 2.4, 1], [-4.7, -4.6, 1]],
  frames: { R: { wall: 1 }, P: { wall: 2 }, L: { wall: 3 } },
  storeys: { 1: [[3.2, 'blind'], [6, 'flats', { rail: 'none' }], [11, 'blind'], [17, 'flats'], [24.31, 'blind']], 2: [[9.69, 'blind']], 3: [[2, 'blind'], [8, 'flats'], [11, 'blind'], [16, 'flats'], [18.5, 'blind'], [21.5, 'flats', { rail: 'none' }], [24.33, 'blind']] },
  plain: [['P', 0, null, -0.8, 5, 0, TEAL], ['R', 0, 4.6, -0.8, 5, 0, TEAL], ['R', 4.6, null, -0.8, 5, 0, 0xd2b98b], ['L', 0, 19.6, -0.8, 5, 0, 0xd2b98b], ['L', 19.6, null, -0.8, 5, 0, TEAL]],
  panes: [['P', 3.85, 5.75, 0, 2.5, 0.05, BIG, SMALL, 2], ['L', 15.4, 18.4, 2.6, 4.2, 0.05, WINDOW, 0, 2, 0], ...petUp.map((y, k) => ['P', 0.5, 9.2, y + 0.05, y + 2.5, 0.04, WINDOW, 0, 4, k + 1])],
  boxes: [
    ['P', 2.5, 7.1, 2.62, 3.3, 0, 0.75, 0x0f6c70], ['P', -0.1, 9.8, 3.4, 4.72, 0, 0.18, TEAL], ['R', -0.1, 4.6, 3.4, 4.72, 0, 0.12, TEAL], ['L', 19.6, 24.4, 3.4, 4.72, 0, 0.12, TEAL],
    ...petUp.flatMap((y) => [['P', -0.7, 10.4, y - 0.24, y, 0.01, 2, EDGE], ['P', -0.6, 10.3, y, y + 0.25, 1.75, 1.9, CREAM],
      ['P', -1, 2.1, y + 0.2, y + 1.05, 1.3, 2.2, 0xe7cd9b], ['P', 7.6, 10.7, y + 0.2, y + 1.05, 1.3, 2.2, 0xe7cd9b],
      ['P', -0.9, -0.03, y - 0.23, y + 0.95, -2.6, 1.3, CREAM], ['P', 9.72, 10.6, y - 0.23, y + 0.95, -2.6, 1.3, CREAM]]),
    ['P', -0.9, 10.6, 17.4, 17.72, -3, 2.1, CREAM],
  ],
  rails: [...petUp.map((y) => ['P', 2.1, 7.6, y + 0.25, 0.75, 1.82, 'glass', SMOKE]), ['L', 1, 20, 17.5, 1, -0.4, 'bars', 0x4b4740]],
  cloths: [['P', 0.2, 9.5, 7.85, 1.9, 0.45, 0xe4dfd2], ['P', 0.2, 9.5, 14.05, 1.9, 0.45, 0xe4dfd2]],
  boards: [['P', -0.08, 9.78, 3.42, 4.7, 0.2, 'posidonos-h2 petsign', 0.35], ['P', 2.52, 7.08, 2.64, 3.28, 0.77, 'posidonos-h2 petsmall', 0.35], ['P', 0.15, 3.6, 0.05, 2.6, 0.05, 'posidonos-h2 dog', 0.1], ['P', 6, 9.5, 0.05, 2.6, 0.05, 'posidonos-h2 cat', 0.1],
    ['R', 0.3, 4.4, 3.6, 4.5, 0.14, 'posidonos-h2 petsmall', 0.2], ['L', 19.9, 24, 3.6, 4.5, 0.14, 'posidonos-h2 petsmall', 0.2], ['R', 0.6, 4, 0.05, 2.6, 0.05, 'posidonos-h2 cat', 0.05]],
  pictures: { 'posidonos-h2 petsign': [700, 92, petSign], 'posidonos-h2 petsmall': [420, 62, petSmall], 'posidonos-h2 dog': [340, 250, dog], 'posidonos-h2 cat': [340, 250, cat] },
  glows: [['P', 4.8, 1.4, 3.4, 2.4, 2.2, 1.6]],
  street: [
    ['orange', 'P', -2.6, 0.2], ['bush', 'P', -4.4, -0.6], ['bush', 'P', -6, -1], ['bush', 'P', -7.8, -0.6], ['bush', 'P', -1.4, -1.8],
    ['bush', 'P', 11.6, 3.4],
  ],
};
pet.rails.push(['P', -9.4, -1.6, -0.1, 0.95, 1.2, 'bars', 0x1d4a34]);

const RED = '#cf2a20', SHELL = 0xe2d8c5;
const oval = (g, x, y, a, b) => { (g.fillStyle = '#f3eee6'), g.beginPath(), g.ellipse(x, y, a, b, 0, 0, 7), g.fill(), wide(g, 'EXALCO', x, y + b * 0.08, a * 1.62, b * 1.6, '#a5201a', 'plain'), (g.fillStyle = '#a5201a'), g.fillRect(x - a, y - 2, a * 0.1, 4), g.fillRect(x + a * 0.9, y - 2, a * 0.1, 4); };
function exalco(g, w, h) { // the name of the dealer is that of a person: only strokes of it are kept
  ground(g, w, h, RED); (g.strokeStyle = '#f3e4dc'), (g.lineWidth = 2.5), g.beginPath(); for (let k = 0; k < 16; k++) if (k !== 5) { const x = w * (0.08 + 0.0175 * k), t = h * (k === 0 || k === 6 ? 0.34 : 0.46), b = h * 0.64; g.moveTo(x, b), g.lineTo(x, t); if (k % 3) g.lineTo(x + 7, t), g.lineTo(x + 7, b); if (k % 3 !== 1) g.moveTo(x, b), g.lineTo(x + 7, b); } g.stroke();
  oval(g, w * 0.77, h * 0.5, w * 0.205, h * 0.42);
}
const exalcoSide = (g, w, h) => { ground(g, w, h, RED), oval(g, w * 0.5, h * 0.5, w * 0.42, h * 0.34); };
const pale = (n) => (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#aeb5a8'), f.addColorStop(1, '#d5d8cb'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#4b4a44'), g.fillRect(0, h * 0.88, w, h * 0.05); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 2, 0, 4, h); g.fillRect(0, 0, w, 4); };
const exUp = up(4, 5.4, 3.05);
const ex = {
  name: 'posidonos-h2 exalco', at: AT, seed: 14182, levels: 5, gf: 5.4, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xd6cdbc, slab: [0.22, SHELL],
  flats: { rail: 'wall', iron: 0xe2d8c5, cloth: false },
  ring: [[26.5, -5.6, 0], [33.6, 1.9, 1], [18.5, 16.3, 1], [11.4, 8.8, 1]],
  frames: { R: { wall: 1 }, E: { wall: 2 }, L: { wall: 3 } },
  storeys: { 1: [[4, 'blind'], [10, 'flats'], [12, 'blind'], [18.5, 'flats'], [20.87, 'blind']], 2: [[10.33, 'blind']], 3: [[3, 'blind'], [9, 'flats'], [13, 'blind'], [16, 'flats', { rail: 'none' }], [20.88, 'blind']] },
  plain: [['E', 0, null, -0.8, 5.4, 0, 0xe9e4da], ['R', 0, null, -0.8, 5.4, 0, 0xe0dacd], ['L', 0, null, -0.8, 5.4, 0, 0xe0dacd]],
  panes: [['E', 0.6, 3.2, 0.05, 2.6, 0.05, BIG, OFFICE, 2], ['E', 3.85, 9.6, 0.05, 2.6, 0.05, BIG, OFFICE, 4], ['R', 0.7, 5.5, 0.05, 2.6, 0.05, BIG, OFFICE, 3], ['L', 17, 20.2, 0.05, 2.6, 0.05, BIG, OFFICE, 2],
    ...exUp.map((y, k) => ['E', 0.4, 9.9, y + 0.05, y + 2.5, 0.04, WINDOW, 0, 4, k + 1])],
  boxes: [
    ['E', -0.35, 10.68, 2.65, 3.8, 0, 0.35, 0xcf2a20], ['L', 16.6, 20.9, 2.65, 3.8, 0, 0.3, 0xcf2a20], ['R', 0, 6, 2.65, 3.8, 0, 0.3, 0xcf2a20],
    ['E', -0.1, 10.43, 4.98, 5.16, 0, 0.14, 0xcf2a20], ['L', 16.6, 20.9, 4.98, 5.16, 0, 0.1, 0xcf2a20], ['R', 0, 6, 4.98, 5.16, 0, 0.1, 0xcf2a20],
    ...[[0, 0.5], [3.3, 3.75], [9.75, 10.33]].map(([a, z]) => ['E', a, z, -0.8, 4.96, 0, 0.12, 0xf0ece3]),
    ...exUp.flatMap((y, k) => { const a = k ? -0.9 : -1.5, z = k ? 11 : 11.6, o = k ? 1.9 : 2.2; return [['E', a, z, y - 0.23, y, 0.01, o, 0x8e8778], ['E', a, z, y - 0.25, y + 0.95, o, o + 0.14, SHELL], ['E', a - 0.12, a, y - 0.25, y + 0.95, -3, o + 0.13, SHELL], ['E', z, z + 0.12, y - 0.25, y + 0.95, -3, o + 0.13, SHELL], ['E', a, -0.02, y - 0.22, y, -3, 0.01, 0x8e8778], ['E', 10.35, z, y - 0.22, y, -3, 0.01, 0x8e8778]]; }),
    ['E', -0.4, 10.7, 17.6, 18.15, -3, 1.6, SHELL],
  ],
  rails: [['E', -1.5, 11.6, 6.35, 0.28, 2.27, 'bars', 0xe4e2dc], ...exUp.slice(1).map((y) => ['E', -0.9, 11, y + 0.95, 0.15, 1.97, 'bars', 0x5b564d])],
  hedges: [['E', 4.6, 9.8, 3, 0.5]],
  boards: [['E', -0.33, 10.66, 2.67, 3.78, 0.37, 'posidonos-h2 exalco', 0.4], ['L', 17, 20.8, 2.67, 3.78, 0.32, 'posidonos-h2 exside', 0.3], ['R', 0.2, 4, 2.67, 3.78, 0.32, 'posidonos-h2 exside', 0.3], ['E', 0.6, 3.2, 3.85, 4.95, 0.05, 'posidonos-h2 pale1', 0.05], ['E', 3.85, 9.6, 3.85, 4.95, 0.05, 'posidonos-h2 pale3', 0.05]],
  pictures: { 'posidonos-h2 exalco': [700, 71, exalco], 'posidonos-h2 exside': [300, 88, exalcoSide], 'posidonos-h2 pale1': [130, 55, pale(1)], 'posidonos-h2 pale3': [290, 55, pale(3)] },
  glows: [['E', 6.5, 1.4, 3.6, 2.8, 2.2, 1.4]],
  street: [
    ['clear', 'E', -0.75, 13.2, 1.5, 'tree'], ['clear', 'E', 7.4, 5, 2.5, 'tree'], // the photographs were taken from there, and nothing stood in the way
    ['orange', 'E', -4.2, 1], ['bush', 'E', -3.4, 2.6], ['bush', 'E', -5.6, 0], ['bush', 'E', -6.8, 0], ['bush', 'E', -2.2, 0.6],
    ...[-1.2, 1.4, 4].map((u) => ['bollard', 'E', u, 4.2]), ...[-7, -5.2, -3.4].map((u) => ['bollard', 'E', u, 5.4]),
  ],
};

const OCHRE = 0xc2a467, TILE = 0xc7ae88, NAVY = '#20222f';
const mark = (g, x, y, r) => { blob(g, x, y, r, r, '#d8232e'), (g.strokeStyle = '#20222f'), (g.lineWidth = r * 0.22), g.beginPath(), g.moveTo(x - r * 0.5, y + r * 0.45), g.lineTo(x + r * 0.05, y - r * 0.6), g.lineTo(x + r * 0.5, y + r * 0.45), g.moveTo(x - r * 0.2, y + r * 0.45), g.lineTo(x + r * 0.15, y - r * 0.1), g.stroke(); };
function bank(g, w, h) { ground(g, w, h, NAVY), says(g, 'EUROBANK', w * 0.47, h * 0.5, w * 0.2, 'plain', h * 0.48, '#eceae6', 800), mark(g, w * 0.025, h * 0.46, h * 0.29), mark(g, w * 0.975, h * 0.46, h * 0.29), (g.fillStyle = '#c3272d'), g.fillRect(0, h * 0.93, w, h * 0.07); }
function atm(g, w, h) {
  ground(g, w, h, '#2a2c3c'); (g.fillStyle = '#b3262c'), g.fillRect(0, 0, w, 5), g.fillRect(0, 0, 5, h), g.fillRect(w * 0.47, 0, 5, h);
  says(g, 'EUROBANK', w * 0.24, h * 0.07, w * 0.36, 'plain', h * 0.06, '#e8e6e2'); (g.fillStyle = '#c9ccd0'), g.fillRect(w * 0.08, h * 0.16, w * 0.33, h * 0.62), (g.fillStyle = '#2c5f8e'), g.fillRect(w * 0.13, h * 0.3, w * 0.17, h * 0.16), (g.fillStyle = '#3b3e44'), g.fillRect(w * 0.13, h * 0.5, w * 0.23, h * 0.05), g.fillRect(w * 0.15, h * 0.6, w * 0.14, h * 0.12);
  (g.fillStyle = '#dfe6e2'), g.fillRect(w * 0.56, h * 0.12, w * 0.36, h * 0.68), (g.fillStyle = '#9dbcb4'), g.fillRect(w * 0.6, h * 0.17, w * 0.28, h * 0.36), (g.fillStyle = '#7b8587'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.61, h * (0.58 + 0.045 * k), w * (0.25 - 0.04 * (k % 2)), 3);
}
function doors(g, w, h) {
  ground(g, w, h, '#d9d2c2'); for (let k = 0; k < 4; k++) { const x = w * (0.03 + 0.24 * k); (g.fillStyle = k % 3 ? '#39443f' : '#56635b'), g.fillRect(x, h * 0.05, w * 0.21, h * 0.9), (g.fillStyle = 'rgba(210,225,215,.16)'), g.fillRect(x + w * 0.03, h * 0.05, w * 0.06, h * 0.9); }
  (g.fillStyle = '#eeece6'); for (const [x, y] of [[0.3, 0.3], [0.32, 0.44], [0.6, 0.28], [0.61, 0.42], [0.08, 0.34]]) g.fillRect(w * x, h * y, w * 0.08, h * 0.1); (g.fillStyle = '#8d2430'), g.fillRect(w * 0.45, h * 0.45, w * 0.03, h * 0.2), g.fillRect(w * 0.52, h * 0.45, w * 0.03, h * 0.2);
}
const euUp = up(5, 4.9, 3.05);
const euro = {
  name: 'posidonos-h2 eurobank', at: AT, seed: 14194, levels: 6, gf: 4.9, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xa8977a, slab: [0.22, OCHRE],
  flats: { rail: 'wall', iron: 0xb99c62, cloth: false },
  ring: [[5.5, -28.9, 1], [-12.3, -12.1, 1], [-18.5, -19.9, 1], [-2.1, -36.9, 0]],
  frames: { R: { wall: 0 }, B: { wall: 1 }, L: { wall: 2 } },
  storeys: { 0: [[9, 'blind'], [14.5, 'flats'], [17.5, 'blind'], [23.4, 'flats'], [24.47, 'blind']], 1: [[9.96, 'blind']], 2: [[1, 'blind'], [8, 'flats'], [15, 'flats'], [23.62, 'blind']] },
  plain: [['B', 0, null, -0.8, 4.9, 0, TILE], ['R', 0, null, -0.8, 4.9, 0, 0xa8977a], ['L', 0, null, -0.8, 4.9, 0, TILE]],
  panes: [['L', 17, 22.4, 0.4, 2.5, 0.05, BIG, OFFICE, 3], ...euUp.map((y, k) => ['B', 0.5, 9.5, y + 0.05, y + 2.5, 0.04, WINDOW, 0, 4, k + 1])],
  boxes: [
    ['B', -0.8, 10.7, 2.65, 3.55, 0, 0.65, 0x20222f], ...[[0, 0.95], [4.55, 5.45], [9.05, 9.96]].map(([a, z]) => ['B', a, z, -0.8, 4.68, 0, 0.1, 0xd2b98f]),
    ['R', 5.5, 6.5, 4.9, 20.1, 0, 0.05, 0x7d7a62],
    ...euUp.flatMap((y) => [['B', -1, 10.9, y - 0.22, y, 0.01, 1.75, 0x9a8458], ['B', -1, 10.9, y - 0.25, y + 0.62, 1.75, 1.9, OCHRE], ['B', -1.14, -1, y - 0.25, y + 0.95, -1.2, 1.92, 0xb59a6c], ['B', 10.9, 11.04, y - 0.25, y + 0.95, -1.2, 1.92, 0xb59a6c], ['B', -1, -0.02, y - 0.21, y, -1.2, 0.01, 0x9a8458], ['B', 9.98, 10.9, y - 0.21, y, -1.2, 0.01, 0x9a8458]]),
    ['B', -0.9, 10.8, 20.15, 20.6, -2, 1.5, OCHRE],
  ],
  rails: euUp.map((y) => ['B', -1, 10.9, y + 0.62, 0.45, 1.82, 'bars', 0x3b332c]),
  cloths: [['B', 0.3, 9.6, 7.7, 1.8, 0.6, 0xb79c74]],
  boards: [['B', -0.78, 10.68, 2.67, 3.53, 0.67, 'posidonos-h2 bank', 0.5], ['B', 1, 4.5, 0.05, 2.6, 0.05, 'posidonos-h2 atm', 0.35], ['B', 5.5, 9, 0.05, 2.6, 0.05, 'posidonos-h2 doors', 0.2], ['B', 1.1, 4.4, 3.65, 4.65, 0.05, 'posidonos-h2 pale2', 0.05], ['B', 5.6, 8.9, 3.65, 4.65, 0.05, 'posidonos-h2 pale2', 0.05]],
  pictures: { 'posidonos-h2 bank': [700, 53, bank], 'posidonos-h2 atm': [350, 255, atm], 'posidonos-h2 doors': [350, 255, doors], 'posidonos-h2 pale2': [180, 55, pale(2)] },
  glows: [['B', 5, 1.4, 3.4, 2.6, 2.1, 1.2]],
  street: [['orange', 'B', -1.6, 2.4], ['orange', 'B', -2.4, 0.2], ['bush', 'B', -1.2, 0.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '9_55': { 14207: pet, 14182: ex }, '9_54': { 14194: euro } };
