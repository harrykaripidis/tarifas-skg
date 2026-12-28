// Πανόρμου, the corner block with the play shop. Measured on Mapillary 1767019473651993, 168132295752831, 184387017426158 and 393706652866932 (July 2022), and on 166801742352120 and 1003232843905354 (January 2022) for the side street.
// Every front is 'blind': the balconies differ from storey to storey and turn the corner on the first one only, which the balconies of the game do not do.
import { BIG, DOOR, OFFICE, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [2181, -1726];
const FAN = ['#e2342b', '#ee6a24', '#f6a21d', '#f3cf2a', '#a9c938', '#4fae45', '#1f9a5a', '#1c8fa0', '#1b75bb', '#24539f', '#3b3f8f', '#b32a4a'];
const swirl = (g, x, y, r) => {
  FAN.forEach((col, k) => {
    g.save(), g.translate(x, y), g.rotate((k / FAN.length) * Math.PI * 2), (g.fillStyle = col), g.beginPath(), g.moveTo(r * 0.34, 0);
    g.quadraticCurveTo(r * 0.85, -r * 0.05, r * 0.92, r * 0.5), g.quadraticCurveTo(r * 0.62, r * 0.2, r * 0.34, r * 0.13), g.closePath(), g.fill(), g.restore();
  });
};
const play = (g, x, y, size) => (says(g, 'play', x, y, size * 2.4, 'plain', size, '#1f78bd', 800), says(g, 'οπαπ', x + size * 0.25, y + size * 0.62, size, 'plain', size * 0.24, '#5f7f9c'), swirl(g, x + size * 1.55, y - size * 0.05, size * 0.5));
const PALE = '#dfe3df';
const fascia = (at) => (g, w, h) => { ground(g, w, h, '#d9dad5'), (g.fillStyle = '#aeb0ab'), g.fillRect(0, h - 5, w, 5), play(g, w * at, h * 0.44, h * 0.62); };
const flag = (g, w, h) => { ground(g, w, h, '#d9dad5'), swirl(g, w / 2, h / 2, w * 0.46); };
const poster = (g, w, h) => { ground(g, w, h, PALE), play(g, w * 0.2, h * 0.16, h * 0.15), swirl(g, w * 0.62, h * 0.66, h * 0.33); };
const small = (g, w, h) => { ground(g, w, h, PALE), play(g, w * 0.33, h * 0.22, w * 0.27); };
const upper = (g, w, h) => { ground(g, w, h, '#ccd0c9'), play(g, w * 0.42, h * 0.5, h * 0.5); };
const bare = (g, w, h) => { ground(g, w, h, '#c9ccc5'), (g.fillStyle = 'rgba(90,95,90,.12)'), g.fillRect(0, 0, w, h * 0.16); };
const frame = (g, x, w, h) => ((g.fillStyle = '#8b8d88'), g.fillRect(x - 4, 0, 8, h));
const sideOne = (g, w, h) => { ground(g, w, h, PALE), swirl(g, w * 0.42, h * 0.5, h * 0.42), frame(g, w * 0.78, w, h), frame(g, 2, w, h), frame(g, w - 2, w, h); };
const sideTwo = (g, w, h) => { ground(g, w, h, PALE), swirl(g, w * 0.32, h * 0.5, h * 0.42), play(g, w * 0.68, h * 0.55, h * 0.3); for (const x of [0.14, 0.53, 0.94]) frame(g, w * x, w, h); };
const lattice = (g, w, h) => {
  ground(g, w, h, '#24262a'), (g.fillStyle = '#cfcbbf'); const n = 11, m = 10, a = w / n, b = h / m;
  for (let r = 0; r <= m; r++) g.fillRect(0, r * b - 2.5, w, 5);
  for (let r = 0; r < m; r++) for (let k = 0; k <= n; k++) g.fillRect((k + (r % 2) / 2) * a - 2.5, r * b, 5, b);
};
// The doctors' names and telephones are left out on purpose: the trades alone say what the board is.
const doctors = (g, w, h) => {
  ground(g, w, h, '#eceae8'), (g.fillStyle = '#67748c'), g.fillRect(0, 0, w * 0.18, h), (g.fillStyle = '#d2473f'), g.fillRect(w * 0.025, h * 0.42, w * 0.13, h * 0.16);
  const wedge = (x, col) => ((g.fillStyle = col), g.beginPath(), g.moveTo(x, 0), g.lineTo(x + w * 0.115, 0), g.lineTo(x + w * 0.05, h), g.lineTo(x, h), g.fill());
  wedge(w * 0.18, '#3a2f8c'), wedge(w * 0.595, '#cf2c3c');
  (g.strokeStyle = '#ffffff'), (g.lineWidth = 3); for (const x of [0.225, 0.638]) g.beginPath(), g.arc(w * x, h * 0.34, h * 0.17, 0, 7), g.stroke();
  says(g, 'ΚΑΡΔΙΟΛΟΓΟΣ', w * 0.44, h * 0.5, w * 0.26, 'plain', h * 0.21, '#33306e'), says(g, 'ΝΕΥΡΟΛΟΓΟΣ', w * 0.85, h * 0.5, w * 0.26, 'plain', h * 0.21, '#b52a38');
};
const eopyy = (g, w, h) => { ground(g, w, h, '#2f2f7c'), says(g, 'ΕΟΠΥΥ', w / 2, h * 0.54, w * 0.86, 'plain', h * 0.72, '#c9c8e4'); };
const french = (g, w, h) => { ground(g, w, h, '#eeeeea'); for (const x of [0.09, 0.54]) (g.fillStyle = '#a9bcc0'), g.fillRect(w * x, h * 0.05, w * 0.37, h * 0.2), g.fillRect(w * x, h * 0.29, w * 0.37, h * 0.66), (g.fillStyle = '#d6dfdd'), g.fillRect(w * x, h * 0.34, w * 0.37, h * 0.3); };
const plateBlue = (g, w, h) => { ground(g, w, h, '#23469a'), (g.fillStyle = '#d5dcec'); for (const [y, a] of [[0.24, 0.5], [0.5, 0.74], [0.76, 0.4]]) g.fillRect(w * (0.5 - a / 2), h * y - 2, w * a, 4); };
const panels = (g, w, h) => { ground(g, w, h, '#b9b6ab'), (g.fillStyle = '#85827a'); for (let k = 1; k < 5; k++) g.fillRect(0, (h * k) / 5, w, 3); g.fillRect(w * 0.27, 0, 4, h); };
const grille = (g, w, h) => { ground(g, w, h, '#22231f'), (g.fillStyle = '#c4c1b6'); for (let x = 2; x < w; x += 12) g.fillRect(x, 0, 4, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h - 5, w, 5), g.fillRect(w / 2 - 5, 0, 10, h); };

const GF = 4.8, FH = 3.05, Y = (k) => GF + FH * (k - 1);
// The base of the house is the lowest point of the side street: the pavement before the shop lies this much higher, and all heights below are measured from there.
const LIFT = 0.9;
const lift = (list, ...at) => list.map((one) => one.map((v, k) => (at.includes(k) ? v + LIFT : v)));
const WALL = 0xb9a891, MARBLE = 0xd0cec5, SLAB = 0xcbc5b8, IRON = 0xdedbd1, CREAM = 0xd3cdbf, DARK = 0x57534d;
const corner = {
  name: 'panormou-h5 play', at: AT, seed: 23237, levels: 6, gf: GF + LIFT, fh: FH, back: 1, first: 2, sun: true, paint: WALL, slab: [0.2, SLAB],
  flats: { rail: 'bars', iron: IRON, cloth: false },
  ring: [[-4.6, 6.2, 1], [1.5, -1.8, 1], [13.7, 9.4, 0], [6.4, 16.5, 2], [5.4, 14.9, 0]],
  frames: { P: { wall: 0 }, S: { wall: 1 }, PL: { wall: 0, from: [0.5, 0], to: [0.5, 1.2] }, PR: { wall: 0, from: [9.5, 1.2], to: [9.5, 0] }, SR: { wall: 1, from: [12, 1.2], to: [12, 0] }, P1: { wall: 0, from: [9.9, 1.2], to: [9.9, 0] } },
  storeys: { 0: [[10.07, 'blind']], 1: [[16.51, 'blind']] },
  worn: { S: 0.35 },
  plain: [['P', 0, null, -0.8, GF + LIFT, 0, MARBLE], ['S', 0, null, -0.8, GF + LIFT, 0, 0xb6b3a8]],
  panes: lift([
    ['P', 3.45, 4.9, 0, 2.1, 0.05, DOOR, SMALL], ['P', 7.35, 9.43, 0, 2.35, 0.05, DOOR],
    ['S', 0.4, 2.9, 3.05, 4.5, 0.05, BIG, OFFICE], ['S', 3.9, 6.3, 3.05, 4.5, 0.05, BIG, OFFICE],
    ...[2, 3, 4].flatMap((k) => [['P', 1.3, 4.3, Y(k) + 0.05, Y(k) + 2.35, 0.04, WINDOW, 0, 2, k], ['P', 5.5, 8.5, Y(k) + 0.05, Y(k) + 2.35, 0.04, WINDOW, 0, 2, k]]),
    ...[1, 2, 3, 4].flatMap((k) => [['S', 1, 4, Y(k) + 0.05, Y(k) + 2.35, 0.04, WINDOW, 0, 2, k], ['S', 6.4, 9.4, Y(k) + 0.05, Y(k) + 2.35, 0.04, WINDOW, 0, 2, k], ['S', 14, 15.3, Y(k) + 0.95, Y(k) + 2.35, 0.04, WINDOW, 0, 1, k]]),
  ], 3, 4),
  boxes: lift([
    ['P', -0.2, 6.35, 2.5, 3.2, 0, 0.3, 0xd3d4cf], ['S', 7.8, 16.5, 2.51, 3.19, 0, 0.3, 0xd3d4cf],
    ['P', 6.65, 7.3, -0.8, 2.55, 0, 0.12, 0xbfb9ab], ['P', 9.48, 9.95, -0.8, 2.55, 0, 0.12, 0xbfb9ab], ['P', 6.65, 9.95, 2.38, 2.58, 0, 0.16, 0xa9a294], ['P', 7.35, 9.43, 0.92, 1.02, 0.05, 0.09, 0xa9773f],
    ['P', 2.78, 3.4, -0.8, 2.5, 0, 0.08, MARBLE], ['P', 2.75, 3.25, 3.2, 4.6, 0, 0.12, MARBLE], ['P', 5.8, 6.3, 3.2, 4.6, 0, 0.12, MARBLE],
    ['S', 0, 7.8, 2.4, 2.75, 0, 0.18, 0xc0bdb2], ['S', 3.6, 15.4, 0.38, 0.5, 0, 0.16, 0xc0bdb2], ['S', 6.45, 7.35, 2.8, 3.45, 0.05, 0.4, 0xd8d8d2],
    ['P', -1.2, 9.9, 4.6, 4.82, 0, 1.2, SLAB], ['S', 0, 16.5, 4.61, 4.81, 0, 1.2, SLAB],
    ...[2, 3, 4].flatMap((k) => [['P', 0.5, 9.5, Y(k) - 0.2, Y(k) + 0.02, 0, 1.2, SLAB], ['S', 0, 12, Y(k) - 0.2, Y(k) + 0.02, 0, 1.2, SLAB]]),
    ['P', 9.1, 9.8, 5, 5.65, 0.1, 0.45, 0xd8d8d2],
  ], 3, 4),
  rails: lift([
    ['P', -1.15, 9.9, 4.82, 0.95, 1.15, 'bars', IRON], ['P1', 0, 1.2, 4.82, 0.95, 0, 'bars', IRON], ['S', 11, 17.6, 4.82, 0.95, 1.15, 'bars', IRON], ['S', 0, 11, 4.82, 0.95, 1.15, 'bars', DARK],
    ...[2, 3, 4].flatMap((k) => [['P', 0.5, 9.5, Y(k) + 0.02, 0.95, 1.15, 'bars', IRON], ['PL', 0, 1.2, Y(k) + 0.02, 0.95, 0, 'bars', IRON], ['PR', 0, 1.2, Y(k) + 0.02, 0.95, 0, 'bars', IRON], ['S', 0, 12, Y(k) + 0.02, 0.95, 1.15, 'bars', IRON], ['SR', 0, 1.2, Y(k) + 0.02, 0.95, 0, 'bars', IRON]]),
    ['P', 6.4, 9.6, -0.1, 0.95, 3.7, 'bars', 0x3d5a4a],
  ], 3),
  cloths: lift([
    ...[2, 3].flatMap((k) => [['P', 0.7, 4.9, Y(k + 1) - 0.25, 1.7, 1.4, CREAM], ['P', 5, 9.3, Y(k + 1) - 0.25, 1.7, 1.4, CREAM]]), ['P', 0.7, 9.3, Y(5) - 0.25, 0.9, 0.9, CREAM],
    ['S', 0.3, 5.6, Y(3) - 0.25, 1.6, 1.3, CREAM], ['S', 0.3, 4.6, Y(2) - 0.25, 1.6, 1.2, 0xc99a5c], ['S', 0.3, 11.6, Y(4) - 0.25, 0.7, 0.7, CREAM],
  ], 3),
  boards: lift([
    ['P', 0.3, 6.33, 2.51, 3.19, 0.33, 'fascia', 0.35], ['P', -0.2, 0.28, 2.42, 3.28, 0.35, 'flag', 0.35], ['S', 7.82, 16.45, 2.52, 3.18, 0.33, 'fasciaSide', 0.35],
    ['P', 0.66, 2.74, 0.02, 2.2, 0.06, 'poster', 0.12], ['P', 5.1, 6.1, 0.02, 2.2, 0.06, 'small', 0.12], ['P', 0.65, 2.7, 3.25, 4.2, 0.06, 'upper'], ['P', 3.3, 5.75, 3.25, 4.2, 0.06, 'bare'],
    ...[[1, 2.15], [4, 5.2], [7.4, 8.7]].map(([a, z]) => ['P', a, z, Y(1) + 0.05, Y(1) + 2.35, 0.05, 'french', 0.1]),
    ['P', 7.35, 9.43, 2.6, 4.4, 0.06, 'lattice'], ['P', 0.15, 0.6, 2.05, 2.4, 0.06, 'plate'], ['P', 2.4, 7.7, 4.95, 5.78, 1.24, 'doctors'], ['P', 4.2, 5.4, 4.52, 4.84, 1.24, 'eopyy'],
    ['S', 3.7, 7.4, 0.5, 2.38, 0.06, 'sideOne', 0.08], ['S', 8, 15.3, 0.5, 2.38, 0.06, 'sideTwo', 0.08], ['S', 0.1, 3.5, 0.5, 2.38, 0.06, 'panels'],
    ['S', 0.4, 3.2, -0.6, 0.36, 0.06, 'grille'], ['S', 4, 7.2, -0.6, 0.36, 0.06, 'grille'],
  ], 3, 4),
  pictures: {
    fascia: [640, 72, fascia(0.62)], fasciaSide: [700, 54, fascia(0.62)], flag: [56, 100, flag], poster: [250, 262, poster], small: [120, 262, small], upper: [220, 102, upper], bare: [64, 32, bare], french: [90, 170, french],
    lattice: [230, 200, lattice], plate: [60, 46, plateBlue], doctors: [600, 94, doctors], eopyy: [130, 35, eopyy], sideOne: [330, 168, sideOne], sideTwo: [650, 168, sideTwo], panels: [200, 110, panels], grille: [260, 88, grille],
  },
  street: [['planter', 'P', 5.8, 2.1, 0], ['bush', 'P', 5.8, 2.1, 1.1]],
  glows: [['P', 3.6, 1.2, 3.2, 2.8, 2, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '26_20': { 23237: corner } };
