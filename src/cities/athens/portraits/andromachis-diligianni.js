// Ανδρομάχης with Θεόδωρου Δηληγιάννη and Σιδηροδρόμων. Measured on Mapillary 1139296609967822, 1057099328228964, 122937500206271 and 357068293185778 (February 2022); the sign shop also on 794661941843730 and 443902447806335 (August 2022).
// Two photographs agree that the party wall of the two houses stands 1.7 m further east than on the map and that the lower one is 10 m wide, with a car park beside it: the rings are corrected to that.
import { DOOR, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-1316, -1354];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const WHITE = 0xf6f5f1, DADO = 0x5d5f66, NAVY = 0x222a3e, SLAB = 0x85827d, CLOTH = 0xbcb4a6;

function smooth(g, w, h) {
  ground(g, w, h, '#2a2a2c'), (g.fillStyle = '#e9e9ea'), g.fillRect(4, 4, w - 8, h - 8);
  const word = [['S', '#3f8a4a'], ['M', '#e07b34'], ['O', '#b8433a'], ['O', '#c9d23c'], ['T', '#3f8a4a'], ['H', '#e07b34']];
  word.forEach(([c, col], k) => says(g, c, w * (0.17 + 0.132 * k), h * 0.5, w * 0.14, 'plain', h * 0.27, col, 500));
  (g.fillStyle = '#6fae3e'), g.beginPath(), g.ellipse(w * 0.46, h * 0.31, w * 0.045, h * 0.03, 0.6, 0, 7), g.fill();
  says(g, 'Fit Food • Salad Bar', w * 0.5, h * 0.72, w * 0.66, 'plain', h * 0.1, '#4a4c4e', 500);
}
const glass = (bars, bits) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#59636a'), f.addColorStop(1, '#23282c'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const r = dice(7); for (let k = 0; k < bits; k++) (g.fillStyle = ['#9a6a38', '#8c9296', '#4b5f58'][k % 3]), g.fillRect(w * (0.08 + 0.8 * r()), h * (0.58 + 0.2 * r()), w * 0.09, h * 0.2);
  (g.fillStyle = '#4c5260'); for (let k = 0; k <= bars; k++) g.fillRect((w * k) / bars - 4, 0, 8, h); g.fillRect(0, 0, w, 7), g.fillRect(0, h - 9, w, 9);
};
function louvres(g, w, h) {
  ground(g, w, h, '#dddbd6'); const n = 6, b = w / n;
  for (let k = 0; k < n; k++) { (g.fillStyle = '#33343a'), g.fillRect(k * b + 5, 6, b - 10, h - 12), (g.fillStyle = '#d4d2cd'); for (let y = 10; y < h - 10; y += 11) g.fillRect(k * b + 5, y, b - 10, 5); }
}
function hatch(g, w, h) {
  ground(g, w, h, '#23272c'), (g.fillStyle = '#59636a'), g.fillRect(w * 0.06, h * 0.05, w * 0.4, h * 0.44), g.fillRect(w * 0.53, h * 0.05, w * 0.4, h * 0.44);
  (g.fillStyle = '#b5742c'), g.fillRect(w * 0.05, h * 0.54, w * 0.9, h * 0.4), (g.fillStyle = '#6b431b'); for (const x of [0.33, 0.64]) g.fillRect(w * x, h * 0.54, 4, h * 0.4);
}

const GOLD = '#b9975f';
function barber(g, w, h) {
  ground(g, w, h, '#2f374d'), (g.strokeStyle = GOLD), (g.lineWidth = 3), g.strokeRect(12, 10, w - 24, h - 20), g.strokeRect(20, 17, w - 40, h - 34);
  says(g, 'HAIR NAILS & BARBER', w * 0.48, h * 0.37, w * 0.6, 'slab', h * 0.27, GOLD), says(g, 'INTER NOS', w * 0.48, h * 0.68, w * 0.36, 'slab', h * 0.25, GOLD);
}
const hexagon = (g, w, h) => {
  ground(g, w, h, '#161a22'), (g.fillStyle = 'rgba(150,170,185,.18)'), g.fillRect(w * 0.1, 0, w * 0.22, h);
  (g.strokeStyle = '#d2ab55'), (g.lineWidth = 4), g.beginPath(); for (const [x, y] of [[0.5, 0.2], [0.82, 0.34], [0.82, 0.62], [0.5, 0.76], [0.18, 0.62], [0.18, 0.34]]) g.lineTo(w * x, h * y); g.closePath(), g.stroke();
  says(g, 'INTER NOS', w * 0.5, h * 0.48, w * 0.54, 'slab', h * 0.12, '#d2ab55');
};

/** Little road and door signs in rows, as the sign shop hangs them. */
const signs = (cols, rows, seed) => (g, w, h) => {
  ground(g, w, h, '#77736c'); const r = dice(seed), a = w / cols, b = h / rows;
  for (let j = 0; j < rows; j++) for (let k = 0; k < cols; k++) {
    const x = k * a + 2, y = j * b + 2, kind = Math.floor(r() * 5); (g.fillStyle = ['#234a94', '#e6e6e2', '#e6e6e2', '#2d59a6', '#c8bf4c'][kind]), g.fillRect(x, y, a - 4, b - 4);
    if (kind === 1) (g.strokeStyle = '#bd2a2c'), (g.lineWidth = 4), g.beginPath(), g.arc(x + a / 2 - 2, y + b / 2 - 2, Math.min(a, b) * 0.3, 0, 7), g.stroke();
    else (g.fillStyle = ['#dfe5ee', '', '#b32b2d', '#dfe5ee', '#3a3a34'][kind]), g.fillRect(x + a * 0.14, y + b * 0.28, a * 0.6, b * 0.1), g.fillRect(x + a * 0.2, y + b * 0.52, a * 0.48, b * 0.1);
  }
};
function stamp(g, x, y, s) {
  (g.fillStyle = '#3d3a33'), g.beginPath(), g.ellipse(x, y, s * 0.42, s * 0.2, -0.2, 0, 7), g.fill(), (g.fillStyle = '#b9a573'), g.beginPath(), g.ellipse(x, y - s * 0.05, s * 0.36, s * 0.13, -0.2, 0, 7), g.fill();
  (g.strokeStyle = '#3d3a33'), (g.lineWidth = s * 0.12), g.beginPath(), g.moveTo(x, y - s * 0.1), g.lineTo(x - s * 0.1, y - s * 0.62), g.stroke(), (g.fillStyle = '#4f6b35'), g.beginPath(), g.arc(x - s * 0.12, y - s * 0.72, s * 0.17, 0, 7), g.fill();
}
function stamps(g, w, h) {
  ground(g, w, h, '#dcdad8'); const RED = '#b3262e', BLUE = '#27408c';
  says(g, 'ΣΦΡΑΓΙΔΕΣ', w * 0.6, h * 0.075, w * 0.74, 'plain', h * 0.12, RED, 800), says(g, 'ΔΕΚΤΕΣ ΠΑΡΑΓΓΕΛΙΕΣ', w * 0.6, h * 0.2, w * 0.72, 'plain', h * 0.075, BLUE), says(g, 'ΣΤΟ FAX', w * 0.66, h * 0.29, w * 0.5, 'plain', h * 0.07, RED);
  // where the shop has its telephone number there are strokes only
  (g.fillStyle = BLUE); for (let k = 0; k < 6; k++) g.fillRect(w * (0.42 + 0.09 * k), h * 0.36, w * 0.055, h * 0.055);
  stamp(g, w * 0.17, h * 0.38, w * 0.3), (g.fillStyle = '#77736c'), g.fillRect(0, h * 0.455, w, 4), says(g, 'ΠΙΝΑΚΙΔΕΣ', w * 0.5, h * 0.54, w * 0.92, 'plain', h * 0.13, RED, 800);
  for (let k = 0; k < 6; k++) for (const j of [0, 1]) {
    const x = w * (0.1 + 0.16 * k), y = h * (0.69 + 0.14 * j), s = w * 0.06, kind = (k + 2 * j) % 4;
    (g.fillStyle = ['#c2343a', '#27509f', '#d8b93a', '#2f8a55'][kind]), g.beginPath(); if (kind === 0) g.arc(x, y, s, 0, 7); else if (kind === 2) g.moveTo(x, y - s), g.lineTo(x + s, y + s), g.lineTo(x - s, y + s); else g.rect(x - s, y - s, 2 * s, 2 * s); g.fill(), (g.fillStyle = '#eceae6'), g.fillRect(x - s * 0.5, y, s, s * 0.35);
  }
  (g.fillStyle = '#8f8d8a'), g.fillRect(0, h * 0.915, w, h * 0.085), says(g, 'ΤΥΠΟΓΡΑΦΕΙΟ', w * 0.5, h * 0.96, w * 0.9, 'plain', h * 0.07, '#e3e1dc');
}
function cave(g, w, h) {
  ground(g, w, h, '#1b1817'); const r = dice(11);
  for (let k = 0; k < 60; k++) (g.fillStyle = ['#a33a30', '#c9c4b8', '#34549a', '#c9a23c'][k % 4]), g.fillRect(w * r(), h * (0.15 + 0.8 * r()), w * 0.07, h * 0.06);
  (g.fillStyle = '#0f0d0d'), g.fillRect(w * 0.36, h * 0.12, w * 0.28, h * 0.88);
}
/** The grille with the painted swirls behind it. */
function swirls(g, w, h) {
  ground(g, w, h, '#5f6d64'), (g.strokeStyle = '#a9b4a2'), (g.lineWidth = 7), g.beginPath();
  for (let k = 0; k < 5; k++) g.moveTo(w * (0.12 + 0.17 * k), h * 0.86), g.bezierCurveTo(w * (0.02 + 0.17 * k), h * 0.3, w * (0.32 + 0.17 * k), h * 0.2, w * (0.2 + 0.17 * k), h * 0.62); g.stroke();
  (g.fillStyle = '#d5d5cf'); for (const y of [0.3, 0.52, 0.7, 0.95]) g.fillRect(0, h * y, w, 5); for (const x of [0, 0.5, 0.985]) g.fillRect(w * x, h * 0.3, 6, h * 0.7);
}
function parking(g, w, h) {
  ground(g, w, h, '#d9d8d2'), says(g, 'PARKING', w * 0.5, h * 0.17, w * 0.8, 'plain', h * 0.2, '#5f8fae', 800), says(g, 'PRIVÉ', w * 0.5, h * 0.62, w * 0.7, 'plain', h * 0.3, '#26262a', 800);
  // the line between the two words cannot be read, and below them is a telephone number
  (g.fillStyle = '#3a3a3e'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.34 + 0.07 * k), h * 0.33, w * 0.045, h * 0.08);
  g.fillRect(w * 0.42, h * 0.88, w * 0.22, 6), g.beginPath(), g.moveTo(w * 0.36, h * 0.89), g.lineTo(w * 0.43, h * 0.83), g.lineTo(w * 0.43, h * 0.95), g.fill();
}
const ribs = (a, b) => (g, w, h) => { ground(g, w, h, a); (g.fillStyle = b); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };

const corner = {
  name: 'andromachis-diligianni corner', at: AT, seed: 12386, levels: 6, gf: 4.9, fh: 2.93, back: 0, first: 1, sun: true, paint: 0xd3c8b4, slab: [0.24, SLAB], worn: 0.3,
  ring: [[3.4, 8.9, 1], [18.4, 7.95, 1], [27.7, 24.4, 2], [26.2, 25.7, 2], [10.3, 25.8, 2], [9.8, 19.5, 2], [7.2, 19.6, 2], [7.1, 17.4, 2], [3.6, 17.7, 0]],
  frames: { D: { wall: 0 }, S: { wall: 1 } },
  flats: { rail: 'bars', iron: 0x4a4d57, cloth: false },
  storeys: { 0: [[7.5, 'flats'], [15.03, 'flats']], 1: [[6.3, 'flats'], [12.6, 'flats'], [18.9, 'flats']] },
  plain: [['D', 0, 8.46, -0.8, 4.9, 0, WHITE, 0], ['D', 8.46, null, -0.8, 4.9, 0, 0x6f675f, 0.6], ['S', 0, 10.3, -0.8, 4.9, 0, NAVY, 0.05], ['S', 10.3, null, -0.8, 4.9, 0, WHITE, 0]],
  panes: [['S', 3.9, 5.3, 0.4, 2.6, 0.05, SHOP, SMALL], ['S', 5.5, 7, 0.05, 2.6, 0.05, DOOR]],
  boxes: [
    ['D', 0, 0.87, -0.8, 0.85, 0, 0.05, DADO], ['D', 3.58, 4.34, -0.8, 0.85, 0, 0.05, DADO], ['D', 8.1, 8.46, -0.8, 0.85, 0, 0.05, DADO],
    ['S', 10.35, 11, -0.8, 0.85, 0, 0.05, DADO], ['S', 13, 13.6, -0.8, 0.85, 0, 0.05, DADO], ['S', 17.95, 18.89, -0.8, 0.85, 0, 0.05, DADO],
    ['S', 10.7, 18.4, 2.2, 2.34, 0, 0.7, 0x8a2530], ['S', 9.65, 10.25, 3.15, 3.85, 0, 0.35, 0xcfcdc6],
    ['D', 11.8, 14.9, 2.2, 2.95, 0, 0.12, 0x2b2623],
    ['D', 0, 15.03, 19.55, 19.8, 0, 1.2, SLAB], ['S', 0, 18.9, 19.56, 19.79, 0, 1.2, SLAB],
  ],
  rails: [['D', 0, 15.03, 19.8, 0.95, 1.1, 'bars', 0x6a6b6e], ['S', 0, 18.9, 19.8, 0.95, 1.1, 'bars', 0x6a6b6e]],
  cloths: [['S', 0.1, 3.1, 2.95, 1.2, 0.6, 0x26365f], ['S', 3.8, 9.4, 2.95, 1.2, 0.6, 0x26365f], ['D', 1, 14.6, 13.5, 1.5, 1, CLOTH], ['S', 0.6, 11.6, 16.4, 1.5, 1.1, CLOTH], ['S', 12.8, 18.4, 13.5, 1.5, 1.1, CLOTH]],
  boards: [
    ['D', 0.9, 3.58, 2.35, 4.2, 0.16, 'smooth', 0.35], ['S', 14.5, 17.4, 2.5, 4.3, 0.16, 'smooth', 0.35],
    ['D', 0.87, 3.58, 0.08, 2.05, 0.06, 'glass'], ['D', 4.34, 8.1, 0.08, 2.05, 0.06, 'glassD'], ['S', 13.6, 17.95, 0.08, 2.15, 0.06, 'glass'], ['S', 11, 13, 0.05, 2.15, 0.06, 'hatch'],
    ['D', 4.34, 8.1, 2.5, 3.9, 0.06, 'louvres'], ['S', 11.1, 12.9, 3.35, 3.95, 0.06, 'grille'],
    ['S', 0.1, 9.5, 3.05, 4.1, 0.1, 'barber', 0.15], ['S', 0.4, 2.8, 0.7, 2.5, 0.06, 'hexagon', 0.1], ['S', 7.2, 9.2, 0.7, 2.5, 0.06, 'hexagon', 0.1],
    ['D', 8.9, 11.65, 1.75, 4.45, 0.1, 'stamps'], ['D', 8.9, 11.65, 0, 1.73, 0.06, 'cave', 0.2], ['D', 11.8, 14.9, 0.1, 2.15, 0.08, 'signsA'], ['D', 12, 13.9, 3.1, 4.3, 0.06, 'glass'],
    ['D', 4.6, 6, 0, 1.05, 0.7, 'epigrafes', 0, 0.3], ['D', 6.4, 8, 0, 0.75, 0.75, 'signsB', 0, 0.3], ['D', 8.4, 9.7, 0, 0.9, 0.9, 'signsB', 0, 0.3], ['D', 11.5, 14.9, 0, 0.95, 0.95, 'signsB', 0, 0.35],
  ],
  pictures: {
    smooth: [340, 224, smooth], glass: [300, 220, glass(4, 7)], glassD: [380, 200, glass(3, 12)], hatch: [200, 210, hatch], louvres: [340, 130, louvres], grille: [120, 40, ribs('#cfcdc8', '#8e8d8a')],
    barber: [690, 80, barber], hexagon: [200, 160, hexagon], stamps: [340, 334, stamps], cave: [240, 150, cave], signsA: [320, 220, signs(8, 7, 5)], signsB: [260, 90, signs(6, 2, 23)],
    epigrafes: plate(160, 120, '#e4e0da', [['ΑΥΤΟΚΟΛΛΗΤΑ', 0.16, 'plain', 18, '#b3262e'], ['ΓΡΑΜΜΑΤΑ', 0.36, 'plain', 20, '#b3262e'], ['ΕΠΙΓΡΑΦΕΣ', 0.68, 'plain', 34, '#b3262e']]),
  },
  glows: [['D', 2.2, 1.2, 2.6, 2.4, 1.8, 1.1], ['S', 15.8, 1.2, 3, 2.4, 1.9, 1.1], ['S', 6, 1.2, 3, 2.4, 1.9, 1.1]],
  // the square across Δηληγιάννη is thick with broad old trees in the photographs, where the game had a palm on a lawn
  street: [['clear', 'D', 31, 18, 12, 'tree'], ['plane', 'D', 28, 11.5, 1.2], ['plane', 'D', 25, 20, 1.2], ['plane', 'D', 30.5, 16.5, 1.2], ['plane', 'D', 29, 23, 1.2], ['plane', 'D', 36.5, 18, 1.2], ['plane', 'D', 36, 25, 1.1], ['plane', 'D', 42, 19, 1.2]],
};

const GREY = 0x8d8782, PALE = 0xb1aca4;
const lower = {
  name: 'andromachis-diligianni lower', at: AT, seed: 12387, levels: 5, gf: 3.9, fh: 2.75, back: 0, first: 1, sun: true, paint: GREY, slab: [0.3, PALE], worn: 0.5,
  ring: [[3.4, 16.3, 2], [-4, 16.4, 2], [-3.8, 20.9, 2], [1.8, 20.8, 2], [2, 28.3, 2], [-6.7, 28.5, 2], [-6.9, 9.3, 1], [3.4, 8.9, 0]],
  frames: { L: { wall: 6 }, P: { wall: 6, from: [10.31, -1.6], to: [23.3, -1.6] } },
  flats: { rail: 'bars', iron: 0x77736e, cloth: false },
  storeys: { 5: [[19.2, 'blind']], 6: [[1.4, 'blind'], [9.7, 'flats'], [10.31, 'blind']] },
  plain: [['L', 0, null, -0.8, 3.9, 0, 0x7d766e, 0.6]],
  panes: [['L', 5.7, 6.7, 0.05, 2.7, 0.05, DOOR]],
  boxes: [
    ['L', 0, 5.3, 2.95, 3.5, 0, 0.25, 0x5e4a40], ['L', 5.3, 5.6, -0.8, 3.6, 0, 0.15, 0x99928a], ['L', 7, 7.4, -0.8, 3.6, 0, 0.15, 0x99928a],
    ['L', 0.2, 10.3, 16.75, 16.9, -4.5, 0.5, 0xa7a49d], ...[0.6, 3.6, 6.6, 9.8].map((u) => ['L', u, u + 0.2, 14.9, 16.75, -0.5, -0.3, 0xc9c6be]),
    ['P', 0, 6.8, -0.8, 3, -0.15, 0, 0x54504c], ['P', 6.8, 13, -0.8, 2.5, -0.15, 0, 0x2c2a2a], ['P', 6.8, 13, 2.5, 5.1, -0.15, 0.1, 0xbdbbb4],
  ],
  rails: [['L', 0.1, 10.2, 14.9, 0.9, 0.05, 'bars', 0x77736e]],
  cloths: [['L', 1.7, 5.6, 9.2, 1.6, 1.3, 0xb5b3a4], ['L', 5.7, 9.6, 9.2, 1.6, 1.3, 0xb5b3a4], ['L', 1.7, 9.6, 14.7, 1.4, 0.6, 0x9b9a92]],
  street: [['clear', 'L', 8.5, 2.5, 3.5, 'tree']],
  boards: [['L', 0.4, 5.2, 0.3, 2.9, 0.06, 'swirls'], ['L', 7.6, 9.6, 1.9, 3.4, 0.08, 'pinakides'], ['L', 7.6, 9.6, 0, 1.88, 0.07, 'signsC'], ['L', 0.3, 1.5, 0, 0.9, 0.8, 'signsC', 0, 0.3], ['L', 1.9, 4.4, 0, 0.8, 0.85, 'signsD', 0, 0.35], ['P', 6.85, 12.95, 2.55, 5.05, 0.12, 'parking'], ['P', 6.9, 12.9, 0, 2.45, 0.03, 'gate']],
  pictures: { swirls: [380, 206, swirls], pinakides: [220, 165, (g, w, h) => { signs(6, 4, 31)(g, w, h), (g.fillStyle = '#d9d7d2'), g.fillRect(0, 0, w, h * 0.42), says(g, 'ΠΙΝΑΚΙΔΕΣ', w / 2, h * 0.2, w * 0.9, 'plain', h * 0.25, '#27408c', 800); }], signsC: [200, 180, signs(5, 6, 47)], signsD: [240, 80, signs(3, 1, 9)], parking: [560, 230, parking], gate: [200, 90, ribs('#33312f', '#211f1e')] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '12_21': { 12386: corner, 12387: lower } };
