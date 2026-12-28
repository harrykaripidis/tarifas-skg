// Houses along Ούλωφ Πάλμε between Παπάγου and Ταξίλου, measured on panoramas of November 2021 and July 2022 (Mapillary 635893497680019, 593285202347709, 430855929072048, 1164655000781219,
// 678723239920898, 553301252292261, 538974954251854, 521739625944810, 5302337943227510, 3190440667860741, 172534465288005, 446289553858291, 787261112307429). Those of 2024 were taken at night: they only told which signs are still lit.
import { BAKERY, BIG, CAFE, CLOTHES, DOOR, MARKET, OFFICE, PHARMACY, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

/** A parapet that swells out of a front between two places, `out` at its middle. */
const swell = (f, a, z, y0, y1, out, col) => { const half = (z - a) / 2, r = (half * half + out * out) / (2 * out), turn = (Math.asin(half / r) * 180) / Math.PI; return [f, a + half, out - r, r, y0, y1, col, -turn, turn]; };
/** The shops of an arcade stand back behind its pillars: the frames of the wall behind and of its two ends. */
const recess = (wall, a, z, deep) => ({ back: { wall, from: [a, -deep], to: [z, -deep] }, near: { wall, from: [a, 0], to: [a, -deep] }, far: { wall, from: [z, -deep], to: [z, 0] } });
/** Balconies by hand for houses that are not of the style of flats, though they are flats: a die thrown with their numbers puts a scaffold before those. */
const byHand = (f, bays, floors, col, cloth) => {
  const each = (make) => floors.flatMap((y, k) => bays.map(([a, z], j) => make(a, z, y, j, k)));
  return {
    panes: each((a, z, y, j, k) => [f, a + 0.3, z - 0.3, y + 0.05, y + 2.3, 0.04, WINDOW, 0, Math.max(1, Math.round((z - a) / 2.6)), k + 1]),
    boxes: each((a, z, y) => [f, a, z, y - 0.3, y + 0.8, 0, 1.25, col]),
    // not one awning like the next: some are half drawn up, some away
    cloths: each((a, z, y, j, k) => [f, a + 0.1, z - 0.1, y + 2.5, [1.5, 1.35, 0.9][(j * 5 + k * 3) % 3], [1.25, 0.9, 0.45][(j * 5 + k * 3) % 3], cloth, (j * 7 + k * 5) % 6]).filter((c) => c.pop() !== 4),
    rails: each((a, z, y) => [f, a, z, y + 0.8, 0.25, 1.22, 'bars', 0x8a8277]),
  };
};
const slats = (g, w, h) => { ground(g, w, h, '#8f9193'); for (let y = 0; y < h; y += 7) (g.fillStyle = '#74777a'), g.fillRect(0, y, w, 2); (g.fillStyle = 'rgba(60,55,50,.18)'), g.fillRect(0, h * 0.8, w, h * 0.2); };

// ---- by Παπάγου

function carpet(g, w, h) {
  ground(g, w, h, '#d4502c');
  g.save(), g.translate(w * 0.5, h * 0.92), g.rotate(-0.62);
  for (let k = 0; k < 7; k++) (g.fillStyle = ['#8d2a24', '#c98d5c', '#a5392c', '#7a2320', '#d9a878', '#93302a', '#b8543a'][k]), g.fillRect(-w * 0.75 + k * 4, -h * 0.02 + k * 6, w * 1.3, 7);
  g.fillStyle = '#e4bf94'; for (let x = -w * 0.7; x < w * 0.5; x += 13) g.fillRect(x, h * 0.03, 6, 6), g.fillRect(x + 5, h * 0.15, 5, 5);
  g.restore(), (g.fillStyle = '#e8772f'), g.fillRect(0, h * 0.91, w, h * 0.09);
  says(g, 'Χαλιά', w * 0.6, h * 0.12, w * 0.6, 'plain', h * 0.15, '#fff'), says(g, 'Μοκέτες', w * 0.6, h * 0.28, w * 0.7, 'plain', h * 0.15, '#fff'), says(g, 'Χειροποίητα Χαλιά', w * 0.66, h * 0.46, w * 0.58, 'slab', h * 0.07, '#ffe9a0');
}
function desir(g, w, h) {
  ground(g, w, h, '#d8d3c8'); for (let x = 0; x < w; x += 46) (g.fillStyle = 'rgba(120,112,100,.10)'), g.fillRect(x, 0, 3, h);
  (g.fillStyle = '#c4beb2'), g.fillRect(0, h * 0.93, w, h * 0.07);
  says(g, 'DéSiR', w * 0.5, h * 0.55, w * 0.5, 'thin', h * 0.32, '#6d6a66', 400), (g.fillStyle = '#6d6a66'), g.fillRect(w * 0.03, h * 0.53, w * 0.2, 3), g.fillRect(w * 0.77, h * 0.53, w * 0.2, 3);
}
function chemist(g, w, h) {
  ground(g, w, h, '#cfd6d2'), says(g, 'φαρμακείο', w * 0.58, h * 0.48, w * 0.72, 'soft', h * 0.56, '#1f6b45');
  g.strokeStyle = '#1f6b45', g.lineWidth = h * 0.09, g.beginPath(), g.moveTo(w * 0.05, h * 0.36), g.quadraticCurveTo(w * 0.1, h * 0.75, w * 0.17, h * 0.3), g.moveTo(w * 0.06, h * 0.72), g.lineTo(w * 0.15, h * 0.72), g.stroke();
}
const greyCross = (g, w, h) => { ground(g, w, h, '#dcdad3'), (g.fillStyle = '#a3a19b'), g.fillRect(w * 0.44, h * 0.18, w * 0.12, h * 0.6), g.fillRect(w * 0.5 - h * 0.3, h * 0.36, h * 0.6, h * 0.22); };

const PALE = 0xd2cdc2, POST = 0x8b8b88, SHADE = 0x6f6d69, CUP = [5.7, 8.7, 11.7, 14.7, 17.7];
const west = byHand('W', [[0.2, 6.9], [7.2, 12], [12.3, 18], [18.3, 23.6]], CUP, PALE, 0xd9d4c8), north = byHand('N', [[0.4, 7], [7.4, 14.2]], CUP, PALE, 0xd9d4c8);
const carpets = {
  name: 'odos-olof-palme-carpets', at: [2490, -400], seed: 3155, style: 2, levels: 6, gf: 5.4, fh: 3, back: 0, first: 9, paint: 0xd9d3c7, slab: [0.3, PALE], worn: 0.25,
  ring: [[9.5, 21.9, 0], [7.1, 30.6, 2], [5.6, 29.9, 2], [4.3, 32.2, 2], [1.2, 30.2, 1], [-5.8, 42, 0], [-14.1, 39.2, 1], [-4.1, 17.6, 1]],
  frames: { W: { wall: 6 }, N: { wall: 7 } },
  storeys: { 6: [[23.79, 'blind']], 7: [[14.26, 'blind']] },
  plain: [['W', 0, null, -0.8, 5.4, 0, SHADE], ['N', 0, null, -0.8, 5.4, 0, SHADE]],
  panes: [...west.panes, ...north.panes, ['W', 0.7, 2.8, 0.1, 2.5, 0.04, BIG, SMALL], ['W', 3.4, 6.8, 0.1, 2.5, 0.04, BIG, SMALL], ['W', 7.7, 11.5, 2.85, 5, 0.04, BIG, OFFICE, 2], ['W', 8.4, 10.8, 0, 2.6, 0.04, DOOR], ['W', 12.4, 17.4, 0.1, 2.45, 0.04, BIG, CLOTHES, 2], ['W', 18.2, 22, 0.1, 2.45, 0.04, BIG, PHARMACY], ['N', 9.6, 13.7, 0.1, 2.5, 0.04, BIG, SMALL]],
  cloths: [...west.cloths, ...north.cloths], rails: [...west.rails, ...north.rails],
  boxes: [...west.boxes, ...north.boxes, ...[0.05, 2.9, 7.05, 11.75, 17.6, 22.3].map((u) => ['W', u, u + 0.5, -0.8, 5.4, 0, 0.5, POST]), ['N', 13.7, 14.2, -0.8, 5.4, 0, 0.5, POST], ['N', 8.9, 9.4, -0.8, 5.4, 0, 0.5, POST], ['W', 7.55, 11.75, 2.6, 2.85, 0, 0.12, 0x7b6a58], ['W', 18.1, 22.3, 2.5, 3.6, 0.1, 0.52, 0xc3cac6]],
  boards: [['W', 3.42, 7.03, 2.55, 5.3, 0.3, 'carpet', 0.15], ['W', 0.57, 2.88, 2.55, 5.3, 0.3, 'carpet', 0.15], ['N', 9.42, 13.68, 2.55, 5.3, 0.3, 'carpet', 0.15], ['W', 0.6, 2.86, 0.25, 0.85, 0.08, 'net', 0.1], ['W', 3.42, 6.95, 0.25, 0.85, 0.08, 'net', 0.1],
    ['W', 12.28, 17.58, 2.5, 5.3, 0.62, 'desir', 0, 0.5], ['W', 18.12, 22.28, 3.62, 5.3, 0.3, 'cross'], ['W', 18.1, 22.3, 2.5, 3.6, 0.54, 'chemist', 0.35]],
  pictures: { carpet: [230, 174, carpet], net: plate(260, 46, '#c9282d', [['e-carpet', 0.5, 'brush', 34, '#fff']]), desir: [300, 158, desir], cross: [110, 45, greyCross], chemist: [380, 100, chemist] },
  glows: [['W', 5, 1.2, 2.6, 2.4, 2, 1.5], ['W', 15, 1.2, 3, 2.4, 2, 1.5], ['W', 20.2, 1.2, 2.8, 2, 2.4, 2]],
};

const ORANGE = 0xe2502a;
const books = {
  name: 'odos-olof-palme-public', at: [2470, -352], seed: 3153, levels: 7, gf: 5.1, fh: 3, back: 1, first: 1, paint: 0xd6d0c4, slab: [0.35, 0xdad5ca], flats: { rail: 'wall', iron: 0xdad5ca, cloth: 0xcdc8bc, stripes: false }, worn: 0.2,
  ring: [[15.5, -3.4, 2], [17.7, -8.5, 2], [30.1, -4.9, 1], [27.8, 1.5, 1], [30.8, 2.2, 1], [27.4, 12.2, 0], [16.2, 9, 2], [19.6, 0.1, 2], [13.7, -1.7, 2], [10.6, 6.9, 0], [-0.4, 3.1, 1], [4.5, -6.6, 0]],
  frames: { W: { wall: 10 } }, storeys: { 10: [[0.4, 'blind'], [9.9, 'flats'], [10.87, 'blind']] },
  plain: [['W', 0, null, -0.8, 5.1, 0, 0x4c4b4e]],
  panes: [['W', 0.6, 3.3, 0.1, 3.3, 0.04, BIG, SMALL], ['W', 4, 5.2, 0, 3.3, 0.04, DOOR], ['W', 5.3, 7.2, 0.1, 3.3, 0.04, BIG, MARKET], ['W', 7.9, 10.3, 0.1, 3.3, 0.04, BIG, SMALL]],
  boxes: [...[0.05, 3.4, 7.3, 10.4].map((u) => ['W', u, u + 0.45, -0.8, 3.5, 0, 0.35, 0x58585c]), ['W', 0.02, 10.85, 3.5, 4.9, 0, 0.6, ORANGE], ['W', 10.5, 10.62, 2.55, 3.15, 0.35, 1.35, ORANGE]],
  boards: [['W', 0.02, 10.85, 3.5, 4.9, 0.62, 'public', 0.55], ['W', 0.62, 3.28, 0.3, 1.1, 0.07, 'strip', 0.1], ['W', 7.92, 10.28, 0.3, 1.1, 0.07, 'strip', 0.1]],
  pictures: { public: [700, 90, (g, w, h) => { ground(g, w, h, '#e2502a'), says(g, 'Public', w * 0.42, h * 0.52, w * 0.4, 'soft', h * 0.72, '#fff'); }], strip: plate(200, 60, '#c8322a', []) },
  glows: [['W', 3, 1.3, 3, 3, 1.6, 1], ['W', 8, 1.3, 3, 3, 1.6, 1]],
};

// ---- the sports shop, and the grill that begins before it: the map has both on one piece of ground

const METAL = 0xb9bdc2, WHITE = 0xe4e2dd;
function dash(g, x, y, k, col) { // a runner in full stride, as a shadow
  g.strokeStyle = g.fillStyle = col, g.lineCap = g.lineJoin = 'round', g.lineWidth = 9 * k;
  const line = (...p) => { g.beginPath(), p.forEach(([a, b], n) => g[n ? 'lineTo' : 'moveTo'](x + a * k, y + b * k)), g.stroke(); };
  g.beginPath(), g.arc(x + 14 * k, y - 46 * k, 8 * k, 0, 7), g.fill(), line([8, -34], [0, -8]), g.lineWidth = 6 * k, line([8, -32], [24, -22], [34, -34]), line([6, -32], [-14, -26], [-20, -12]), line([0, -8], [22, -2], [20, 20]), line([0, -8], [-14, 12], [-36, 8]);
}
function runners(g, w, h) {
  ground(g, w, h, '#dfe1e2'); g.strokeStyle = '#c3c6c8', g.lineWidth = 2; for (const x of [0.25, 0.5, 0.75]) g.beginPath(), g.moveTo(w * x, 0), g.lineTo(w * x, h), g.stroke();
  g.save(), g.globalAlpha = 0.45, g.transform(1, 0, -0.7, 0.45, w * 0.44, h * 0.38), dash(g, w * 0.2, h * 0.72, 1.15, '#7f8bb0'), dash(g, w * 0.5, h * 0.72, 1.15, '#7f8bb0'), g.restore();
  (g.fillStyle = '#cf3a34'), g.beginPath(), g.moveTo(w * 0.12, h * 0.52), g.lineTo(w * 0.94, h * 0.68), g.lineTo(w * 0.2, h * 0.63), g.fill();
  dash(g, w * 0.24, h * 0.42, 1.15, '#4d5876'), dash(g, w * 0.48, h * 0.4, 1.15, '#5a6582'), dash(g, w * 0.73, h * 0.34, 1.15, '#4d5876');
}
const sport = (back) => (g, w, h) => {
  ground(g, w, h, back), (g.fillStyle = '#d2332e'), g.beginPath(), g.arc(w * 0.045, h * 0.3, h * 0.15, 0, 7), g.fill();
  (g.fillStyle = '#25306e'), g.beginPath(), g.moveTo(w * 0.03, h * 0.62), g.quadraticCurveTo(w * 0.075, h * 0.8, w * 0.14, h * 0.18), g.quadraticCurveTo(w * 0.12, h * 0.98, w * 0.055, h * 0.9), g.fill();
  says(g, '', 0, 0, w, 'fat', h * 0.86, '#d2332e'), (g.textAlign = 'right'), g.fillText('INTER', w * 0.56, h * 0.54, w * 0.4), (g.textAlign = 'left'), (g.fillStyle = '#25306e'), g.fillText('SPORT', w * 0.565, h * 0.54, w * 0.42);
};
function pita(g, w, h) {
  ground(g, w, h, '#8f1f1f'), (g.fillStyle = '#c22a26'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.3, h * 0.46, 0, 0, 7), g.fill(), g.strokeStyle = '#f1dfb6', g.lineWidth = 4, g.stroke();
  says(g, 'Η πίτα', w / 2, h * 0.32, w * 0.4, 'comic', h * 0.26, '#f6ead0'), says(g, 'του παππού', w / 2, h * 0.62, w * 0.5, 'comic', h * 0.26, '#f6ead0');
}
const E0 = 5.6, S1 = 24.72, FLOORS = [0, 1, 2, 3, 4].map((k) => 7.7 + 2.9 * k);
const intersport = {
  name: 'odos-olof-palme-intersport', at: [2452, -298], seed: 6106, levels: 6, gf: 7.7, fh: 2.9, back: 1, first: 1, paint: 0xd3d2ce, slab: [0.3, WHITE], flats: { rail: 'bars', iron: 0xc9ccd0, cloth: false },
  ring: [[13.5, -12, 2], [11.5, -7.3, 2], [13.9, -6.3, 2], [11.7, -1.1, 1], [16.2, 0.8, 0], [11.4, 13.7, 1], [-7.3, 6.1, 1], [0.8, -17.3, 0]],
  frames: { W: { wall: 6 }, S: { wall: 5 } },
  storeys: { 6: [[E0, 'flats', { rail: 'ornate', iron: 0xe7e0d0, cloth: 0xe2d6bd, tint: 0xddd2bb }], [17.6, 'blind', { tint: 0xc9cbce }], [S1 - 0.4, 'flats'], [24.76, 'blind']], 5: [[0.5, 'blind'], [6.6, 'flats'], [13, 'flats'], [20.18, 'blind']] },
  plain: [['W', 0, E0, -0.8, 7.7, 0, 0xcfc4ad], ['W', E0, null, -0.8, 7.7, 0, 0xa9adb2], ['S', 0, null, -0.8, 7.7, 0, 0xa9adb2]],
  panes: [['W', 0.7, 4.9, 0.1, 2.6, 0.04, BIG, CAFE, 2], ['W', 15.5, 19.9, 0.1, 3.5, 0.04, BIG, CLOTHES, 2], ['W', 20.6, 23.8, 0, 2.55, 0.04, DOOR], ['W', 0.6, 5, 4.7, 7, 0.04, WINDOW, 0, 2, 1],
    ...FLOORS.slice(0, 4).flatMap((y, k) => [['W', E0 + 1, 11.8, y + 0.05, y + 2.35, 0.04, BIG, OFFICE, 3, k + 1], ['W', 12.6, 17.2, y + 0.05, y + 2.35, 0.04, BIG, OFFICE, 2, k + 1]])],
  boxes: [
    ['W', 0.05, 0.6, -0.8, 4.5, 0, 0.5, 0xd9cfbb], ['W', 5, 5.55, -0.8, 7.7, 0, 0.5, 0xd9cfbb], ['W', 0, E0, 4.3, 4.62, 0, 1.2, 0xddd3bf],
    ['W', E0 + 0.05, S1, 4.5, 4.56, 0, 0.03, 0x83878c], ['W', E0 + 0.05, S1, 6.2, 6.26, 0, 0.03, 0x83878c], ...[7.6, 9.8, 12, 14.4, 17, 19.6, 22.2].map((u) => ['W', u, u + 0.05, 4.5, 7.6, 0, 0.03, 0x83878c]),
    ['W', E0 + 0.1, E0 + 0.75, -0.8, 4.5, 0, 0.45, 0x9ca0a5], ['W', 13.4, 14.1, -0.8, 5, 0.9, 1.4, 0x9ca0a5], ['W', 20, 20.5, -0.8, 4.5, 0, 0.16, 0x94989d], ['W', 23.9, 24.6, -0.8, 4.5, 0, 0.16, 0x94989d],
    // the canopy; its round end is among the rounds
    ['W', 12.6, S1 - 1.5, 4.95, 6.15, 0, 1.5, METAL], ['W', 20.7, 23.7, 2.62, 3.3, 0, 0.45, 0xd8dadc],
    ...[4.5, 5.6].map((y) => ['S', 0, 13, y, y + 0.06, 0, 0.03, 0x83878c]),
  ],
  rounds: [['W', S1 - 1.5, 0, 1.5, 4.95, 6.15, METAL, 0, 90], ...FLOORS.slice(0, 4).flatMap((y) => [swell('W', E0 + 0.6, 12.1, y - 0.25, y + 0.95, 1.5, WHITE), swell('W', 12.3, 17.5, y - 0.25, y + 0.95, 1.2, WHITE)])],
  cloths: [['W', 0.2, 5, 4.25, 1.5, 0.8, 0xe3d8c0]],
  boards: [['W', 0.65, 4.95, 2.6, 3.4, 0.08, 'pita', 0.5], ['W', 8.6, 12.9, 0.85, 4.1, 0.06, 'runners'], ['W', 12.7, 21, 5.05, 6.05, 1.53, 'name', 0.5], ['W', 20.75, 23.65, 2.68, 3.24, 0.47, 'name', 0.5], ['S', 0.5, 6, 4.75, 5.55, 0.06, 'name', 0.4], ['S', 1, 5, 0.9, 3.7, 0.06, 'blue', 0.1]],
  pictures: { pita: [330, 90, pita], runners: [300, 225, runners], name: [660, 82, sport('#b9bdc2')], blue: [200, 140, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#1b4f9c'), f.addColorStop(1, '#58a7dd'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#cf3a34'), g.beginPath(), g.moveTo(0, h * 0.7), g.lineTo(w, h * 0.45), g.lineTo(w, h * 0.55), g.lineTo(0, h * 0.85), g.fill(), dash(g, w * 0.5, h * 0.52, 1, '#dfe9f4'); }] },
  glows: [['W', 2.8, 1.4, 2.8, 2.8, 1.9, 1.1], ['W', 17.7, 1.6, 3.2, 2.2, 2.2, 2.2], ['W', 22.2, 1.6, 2.6, 2.2, 2.2, 2.2]],
};

// ---- the long arcade and the house with the mattresses

const CREAM = 0xcdc3b3, STONE = 0xb4ab9d, BAND = 0x8a8b8f;
function square(g, x, y, r) { // the shop's mark: an orange square turned upon itself
  (g.fillStyle = '#ef7a1f'), g.beginPath(), g.roundRect(x - r, y - r, 2 * r, 2 * r, r * 0.5), g.fill();
  g.strokeStyle = '#c9302a', g.lineWidth = r * 0.34, g.beginPath(), g.arc(x, y, r * 0.52, 0.2 * Math.PI, 1.25 * Math.PI), g.stroke(), g.beginPath(), g.moveTo(x - r * 0.3, y - r * 0.45), g.lineTo(x + r * 0.95, y - r * 0.45), g.moveTo(x - r * 0.95, y + r * 0.42), g.lineTo(x + r * 0.3, y + r * 0.42), g.stroke();
}
const grey = (g, w, h) => ground(g, w, h, '#8a8b8f');
function fruit(g, w, h) {
  ground(g, w, h, '#e9efe2');
  for (const [x, y, r, a, b] of [[0.22, 0.68, 0.3, '#ef8a22', '#f7b04a'], [0.5, 0.35, 0.26, '#6fae3a', '#a4d160'], [0.76, 0.66, 0.3, '#f2a02c', '#ffd27a'], [0.86, 0.2, 0.2, '#d5392f', '#f07a5c'], [0.1, 0.2, 0.2, '#8dbb3f', '#c4e07a']]) (g.fillStyle = a), g.beginPath(), g.arc(w * x, h * y, h * r, 0, 7), g.fill(), (g.fillStyle = b), g.beginPath(), g.arc(w * x, h * y, h * r * 0.72, 0, 7), g.fill();
}
const L8 = 34.77, COLS = [0.9, 5.1, 10.6, 16.2, 21.8, 27.4, 33.9];
const MUP = [0, 1, 2, 3, 4, 5].map((k) => 5.9 + 2.95 * k), row = byHand('W', [[0.4, 5.4], [5.8, 11], [11.4, 16.6], [17, 22.2], [22.6, 28.3], [28.7, 34.4]], MUP, CREAM, 0xdccfbf), round = byHand('N', [[0.6, 6.4], [6.8, 12.6]], MUP, CREAM, 0xdccfbf);
const market = {
  name: 'odos-olof-palme-market', at: [2360, -140], seed: 1808, style: 2, levels: 7, gf: 5.6, fh: 2.95, back: 0, first: 9, paint: 0xc7bdae, slab: [0.35, CREAM], worn: 0.25,
  ring: [[-4.3, 30.3, 1], [10, -1.4, 1], [27.4, 5.8, 2], [22.6, 17.2, 2], [15.5, 14.3, 2], [6.8, 34.9, 0]],
  frames: { W: { wall: 0 }, N: { wall: 1 }, ...recess(0, 0.4, 34.3, 3) },
  storeys: { 0: [[L8, 'blind']], 1: [[18.83, 'blind']] },
  plain: [['back', 0, null, -0.6, 4.4, 0, 0x7d756b], ['near', 0, null, -0.6, 4.4, 0, 0x8f877b], ['far', 0, null, -0.6, 4.4, 0, 0x8f877b], ['W', 0, null, 4.2, 5.6, 0, BAND], ['N', 0, null, -0.8, 5.6, 0, 0x9b9386]],
  panes: [...row.panes, ...round.panes, ['back', 0.6, 4.2, 0.4, 2.5, 0.04, BIG, MARKET], ['back', 5.2, 9.7, 0.4, 2.5, 0.04, BIG, MARKET, 2], ['back', 10.6, 15.3, 0.1, 2.7, 0.04, BIG, SMALL, 2], ['back', 16.2, 21, 0.4, 2.5, 0.04, BIG, MARKET, 2], ['back', 21.8, 26.6, 0.1, 2.5, 0.04, BIG, MARKET, 2], ['back', 27.4, 32.8, 0.4, 2.5, 0.04, BIG, MARKET, 2], ['back', 0.6, 33, 2.95, 4, 0.04, BIG, OFFICE, 11],
    ['N', 1.2, 4.2, 0.4, 2.8, 0.04, BIG, SMALL], ['N', 5.4, 8.4, 0.4, 2.8, 0.04, BIG, SMALL], ['N', 9.6, 11.2, 0, 2.5, 0.04, DOOR]],
  cloths: [...row.cloths, ...round.cloths], rails: [...row.rails, ...round.rails],
  boxes: [...row.boxes, ...round.boxes, ...COLS.map((u) => ['W', u - 0.4, u + 0.4, -0.8, 4.25, -0.65, 0.05, STONE]), ['W', 0, L8, 4.25, 5.35, 0, 0.35, BAND], ['back', 0.1, 33.8, 2.6, 2.85, 0, 0.1, 0x5d5a57], ...[5.6, 11.2, 16.8, 22.4, 28.5].map((u) => ['W', u - 0.12, u + 0.12, 5.6, 22.5, 0, 0.25, 0x9d9486])],
  floors: [['W', [[0.4, 0], [34.3, 0], [34.3, -3], [0.4, -3]], 4.22, false, 0xa39b8e]],
  boards: [['W', 1, 5.6, 4.3, 5.3, 0.37, 'plainName', 0.5], ['W', 19, 28.8, 4.3, 5.3, 0.37, 'name', 0.55], ['W', 29.4, 34, 4.3, 5.3, 0.37, 'plainName', 0.5], ['back', 5.3, 9.6, 0.45, 2.45, 0.07, 'fruit', 0.25], ['back', 16.3, 20.9, 0.45, 2.45, 0.07, 'fruit', 0.25], ['back', 27.5, 32.7, 0.45, 2.45, 0.07, 'fruit', 0.25], ['back', 10.7, 15.2, 2.9, 3.5, 0.08, 'club', 0.5]],
  pictures: { name: [700, 72, (g, w, h) => { grey(g, w, h), square(g, h * 0.6, h * 0.5, h * 0.36), says(g, 'ΣΚΛΑΒΕΝΙΤΗΣ', w * 0.57, h * 0.54, w * 0.8, 'fat', h * 0.72, '#f6f5f1'); }], plainName: [340, 74, (g, w, h) => { grey(g, w, h), square(g, h * 0.7, h * 0.5, h * 0.38), says(g, 'super market', w * 0.62, h * 0.52, w * 0.62, 'soft', h * 0.46, '#c9302a'); }], fruit: [260, 120, fruit], club: plate(280, 38, '#17181f', [['HAIR CLUB', 0.54, 'tech', 28, '#4a63ff']]) },
  hedges: [['W', 11.4, 15.4, 0.75, 0.6], ['W', 17, 21.2, 0.75, 0.6]],
  glows: [['back', 7.5, 1.4, 3.4, 2.6, 2.3, 1.7], ['back', 13, 1.4, 3, 1.8, 2.1, 2.6], ['back', 18.6, 1.4, 3.4, 2.6, 2.3, 1.7], ['back', 24.2, 1.4, 3.4, 2.6, 2.3, 1.7]],
};

function strom(g, w, h) {
  ground(g, w, h, '#e9e8e6');
  for (const [d, col] of [[4, '#5c1418'], [0, '#c0232c']]) says(g, 'MEDIA', w * 0.36 + d, h * 0.3 + d, w * 0.6, 'fat', h * 0.36, col), says(g, 'STROM', w * 0.56 + d, h * 0.7 + d, w * 0.6, 'fat', h * 0.36, col);
}
const SOOT = 0x8d857a, LOW = 9.3;
const mattresses = {
  name: 'odos-olof-palme-stroma', at: [2360, -140], seed: 1810, levels: 6, gf: 6, fh: 3, back: 0, first: 1, paint: 0xc3b9ab, slab: [0.4, CREAM], flats: { rail: 'wall', iron: CREAM, cloth: 0xc9bcad, stripes: false }, worn: 0.35,
  ring: [[-3.9, 65.6, 1], [-12, 62.2, 1], [-10.5, 58.8, 1], [-15.4, 56.7, 1], [-7.9, 38.87, 0], [3.2, 43.47, 2], [-1, 53.5, 2], [0.9, 54.3, 0]],
  frames: { W: { wall: 3 }, S: { wall: 2 }, T: { wall: 1 }, U: { wall: 0 } },
  storeys: { 3: [[0.3, 'blind'], [9.2, 'flats'], [19, 'flats'], [19.34, 'blind']], 2: [[5.33, 'blind']], 0: [[8.78, 'flats']] },
  plain: [['W', 0, null, -0.8, 6, 0, SOOT], ['S', 0, null, -0.8, 6, 0, 0x6f706e], ['U', 0, null, -0.8, 6, 0, 0x6f706e]],
  panes: [
    ['W', -8.7, -7, 0.1, 2.6, 0.04, BIG, SMALL], ['W', -5.1, -2.9, 0.15, 2.5, 0.04, BIG, SMALL], ['W', -2.7, -0.3, 0, 2.45, 0.04, BIG, SMALL], ['W', -5.1, -2.9, 2.85, 4.2, 0.04, BIG, OFFICE],
    ['W', 1.2, 4, 0.15, 2.5, 0.04, BIG, SMALL], ['W', 1.2, 4, 2.85, 4.2, 0.04, BIG, OFFICE, 2], ['W', 4.6, 7.8, 0.1, 2.4, 0.04, BIG, SMALL], ['W', 4.6, 7.8, 3.5, 4.4, 0.04, BIG, OFFICE, 2], ['W', 9.7, 14.6, 2.7, 4.2, 0.04, BIG, OFFICE, 4], ['W', 9.7, 14.6, 0.4, 2.3, 0.04, BIG, SMALL, 3],
    ['S', 0.8, 4.6, 0.3, 2.8, 0.04, BIG, OFFICE, 2], ['U', 0.6, 4.2, 0.3, 2.8, 0.04, BIG, OFFICE, 2],
  ],
  boxes: [
    // the first shop has only a terrace above it
    ['W', -LOW, 0, -0.8, 6, -11.5, 0, SOOT], ['W', -LOW, 0, 5.4, 6.9, 0, 1.3, CREAM], ['W', -LOW, 0, 5.98, 6.02, -11.5, 0, 0xa39b8e],
    ...[[-8.3, -7.4], [0.1, 0.9], [8.4, 9.3], [16.4, 17.8]].map(([a, z]) => ['W', a, z, -0.8, 5.4, 0.1, 0.8, STONE]),
    ['W', -2.85, 0, 2.6, 4.4, 0.05, 0.6, 0xdedcd8], ['W', 0.4, 0.6, 2.4, 5.2, 0.8, 1.4, 0xe9e8e6], ['W', 4.4, 8, 2.45, 3.45, 0, 0.35, 0xc9d3c0], ['W', 4.35, 8.05, 3.5, 4.4, 0, 0.5, 0x2c2a29], ['W', 9.05, 9.2, 3.2, 4.4, 0.8, 2, 0xf0efec],
    ['W', 4.7, 7.7, 0.25, 0.32, 0.7, 1.3, 0x6b4a33], ['W', 4.7, 7.7, 0.8, 0.87, 0.55, 0.9, 0x6b4a33],
  ],
  hedges: [['W', 4.8, 7.7, 1, 0.75]],
  boards: [['W', -2.85, 0, 2.6, 4.4, 0.62, 'strom', 0.4], ['W', -2.05, -0.95, 0, 2.4, 0.08, 'red', 0.05], ['W', 4.42, 7.98, 2.47, 3.43, 0.37, 'flowers', 0.15], ['W', -8.6, -7.1, 2.7, 3.5, 0.06, 'mark', 0.15], ['S', 0.8, 2.4, 3, 3.8, 0.06, 'lessons', 0.1]],
  pictures: { strom: [330, 200, strom], red: [90, 190, (g, w, h) => { ground(g, w, h, '#c0232c'), (g.fillStyle = '#2a2526'), g.beginPath(), g.arc(w * 0.85, h * 0.45, w * 0.42, 0, 7), g.fill(), (g.fillStyle = '#8f161d'), g.fillRect(w * 0.48, 0, 3, h); }], flowers: plate(340, 90, '#c9d3c0', [['Stathis flowers', 0.54, 'lady', 42, '#2b2f2a']]), mark: [110, 60, (g, w, h) => { ground(g, w, h, '#3a3a3c'), square(g, w / 2, h / 2, h * 0.34); }], lessons: plate(160, 80, '#5b1420', [['Ρυθμός', 0.52, 'soft', 38, '#f3b63c']]) },
  glows: [['W', -2.6, 1.6, 3, 2.6, 2.2, 1.7], ['W', 2.6, 1.6, 2.8, 2.6, 2.2, 1.7], ['W', 6.2, 1.6, 2.4, 2.4, 2.3, 1.6]],
};

// ---- the crossing with Αυξεντίου

function flask(g, x, y, k, col) { // the red mark of the laboratory
  g.strokeStyle = col, g.lineWidth = 7 * k, g.beginPath(), g.arc(x, y + 10 * k, 15 * k, -0.33 * Math.PI, 1.33 * Math.PI), g.moveTo(x - 7 * k, y - 4 * k), g.lineTo(x - 7 * k, y - 32 * k), g.moveTo(x + 7 * k, y - 4 * k), g.lineTo(x + 7 * k, y - 32 * k), g.moveTo(x + 20 * k, y - 32 * k), g.lineTo(x + 20 * k, y + 22 * k), g.stroke();
  g.strokeStyle = '#a9adac', g.lineWidth = 5 * k, g.beginPath(), g.ellipse(x - 2 * k, y + 24 * k, 30 * k, 12 * k, 0, 0.1 * Math.PI, 1.1 * Math.PI), g.stroke();
}
const lab = (back, dark) => (g, w, h) => {
  ground(g, w, h, back); if (dark) (g.fillStyle = '#3f4643'), g.fillRect(w * 0.24, h * 0.66, w * 0.76, h * 0.34);
  flask(g, h * 0.52, h * 0.5, h / 95, '#cf2f33'), says(g, 'ΒΙΟΤΥΠΟΣ', w * 0.62, h * 0.38, w * 0.7, 'fat', h * 0.42, '#cf2f33'), says(g, 'ΙΑΤΡΙΚΟ ΔΙΑΓΝΩΣΤΙΚΟ ΚΕΝΤΡΟ', w * 0.62, h * 0.82, w * 0.7, 'plain', h * 0.17, dark ? '#f2f4f2' : '#333');
};
const milky = (lower) => (g, w, h) => {
  ground(g, w, h, '#a9c9bd'); (g.fillStyle = 'rgba(70,120,105,.55)'); for (let k = 0; k < 11; k++) g.fillRect(0, h * (0.03 + 0.042 * k), w, h * (0.028 - 0.002 * k));
  if (lower) flask(g, w * 0.5, h * 0.7, h / 210, '#d6e8e0'); (g.fillStyle = '#6f8f85'); for (const x of [0, 0.5, 1]) g.fillRect(w * x - 2, 0, 4, h);
};
const physio = (g, w, h) => {
  ground(g, w, h, '#24408e'), (g.fillStyle = '#cf2438'), g.fillRect(0, h * 0.7, w, h * 0.3);
  says(g, 'ΣΥΓΧΡΟΝΗ', w * 0.13, h * 0.38, w * 0.18, 'soft', h * 0.34, '#fff'), says(g, 'ΦΥΣΙΚΟΘΕΡΑΠΕΙΑ', w * 0.41, h * 0.38, w * 0.34, 'fat', h * 0.42, '#fff'), says(g, 'athens physio center', w * 0.82, h * 0.42, w * 0.28, 'soft', h * 0.28, '#f3df7a');
  g.strokeStyle = '#fff', g.lineWidth = h * 0.06, g.beginPath(), g.arc(w * 0.625, h * 0.2, h * 0.05, 0, 7), g.moveTo(w * 0.612, h * 0.32), g.lineTo(w * 0.632, h * 0.45), g.lineTo(w * 0.622, h * 0.62), g.moveTo(w * 0.616, h * 0.36), g.lineTo(w * 0.645, h * 0.3), g.stroke();
};
const MILK = 0x9dbcb1;
const biotypos = {
  name: 'odos-olof-palme-biotypos', at: [2325, -76], seed: 14655, levels: 5, gf: 6.8, fh: 3.05, back: 0, first: 1, paint: 0xe3dfd4, slab: [0.4, 0xe9e7e1], flats: { rail: 'wall', iron: 0xe9e7e1, cloth: 0xd3cbbd, stripes: false },
  ring: [[-19.1, -32.8, 2], [-16.5, -38.4, 2], [-14, -37.3, 2], [-11, -43.8, 2], [-15.1, -45.7, 2], [-11.1, -54.4, 0], [1.3, -48.7, 1], [-1.6, -24.8, 0]],
  frames: { E: { wall: 6 } },
  storeys: { 6: [[2.4, 'blind', { tint: 0xdcd0b6 }], [7.6, 'flats'], [12.8, 'flats'], [18.2, 'flats'], [23.2, 'flats'], [24.08, 'blind']] },
  plain: [['E', 0, null, -0.8, 6.8, 0, 0xb9b8b1]],
  panes: [['E', 9.2, 11.6, 0, 2.7, 0.07, BIG, OFFICE, 2], ['E', 18.7, 22.9, 2.9, 5, 0.04, BIG, OFFICE, 2], ['E', 18.7, 20.6, 0, 2.4, 0.04, DOOR]],
  boxes: [['E', 1.9, 2.4, -0.8, 6.8, 0, 0.9, 0xd9d7d0], ['E', 2.4, 17.8, -0.8, 5.3, 0, 0.03, MILK], ['E', 7.7, 8, -0.8, 5.3, 0, 0.3, 0xc9ccc8], ['E', 17.6, 18.1, -0.8, 5.3, 0, 0.5, 0xd9d7d0], ['E', 1.9, 18.2, 5.3, 6.75, 0, 1.3, 0x24408e], ['E', 18.4, 23.4, 5.3, 6.6, 0, 1, 0xeceae6], ['E', 3, 5.2, -0.2, 0.42, 1.2, 1.75, 0xdedad0]],
  cloths: [['E', 8.2, 17.4, 3.35, 1.9, 0.5, 0xcfc2a6]],
  boards: [['E', 2.45, 7.65, 0.1, 5.25, 0.05, 'left', 0.12], ['E', 2.7, 7.4, 3.6, 4.9, 0.09, 'sign', 0.3], ['E', 11.7, 17.55, 0.1, 5.25, 0.05, 'left', 0.12], ['E', 8.05, 17.55, 3.5, 5.2, 0.14, 'sign', 0.5], ['E', 1.95, 18.15, 5.32, 6.73, 1.33, 'physio', 0.35], ['E', 18.45, 23.35, 5.35, 6.55, 1.03, 'white', 0.45], ['E', 3.1, 3.9, 2.4, 3.4, 0.09, 'fund']],
  pictures: { left: [170, 170, milky(true)], sign: [460, 85, lab('#a9c9bd', true)], physio: [700, 62, physio], white: [380, 92, lab('#eceae6', false)], fund: [64, 80, (g, w, h) => { ground(g, w, h, '#eceae6'), (g.fillStyle = '#c9302a'), g.fillRect(0, 0, w * 0.2, h), g.strokeStyle = '#d2532c', g.lineWidth = 5, g.beginPath(), g.moveTo(w * 0.28, h * 0.32), g.lineTo(w * 0.6, h * 0.16), g.lineTo(w * 0.94, h * 0.32), g.stroke(), (g.fillStyle = '#28303a'); for (const x of [0.34, 0.49, 0.64, 0.79]) g.fillRect(w * x, h * 0.4, w * 0.08, h * 0.32); }] },
  glows: [['E', 5, 1.5, 3, 1.9, 2.5, 2.2], ['E', 10.4, 1.5, 3, 2.2, 2.5, 2.2], ['E', 14.6, 1.5, 3, 1.9, 2.5, 2.2]],
};

const COAL = 0x3d3e41, BLACK = 0x222325, YELLOW = 0xf0ac1c;
const pure = {
  name: 'odos-olof-palme-pure', at: [2325, -76], seed: 14656, levels: 2, gf: 4, fh: 2.2, back: 0, first: 9, paint: COAL,
  ring: [[-14.5, -30.7, 0], [-1.6, -24.8, 1], [1.5, -23.7, 1], [-2.7, -14.7, 1], [-18.6, -22.7, 0]],
  frames: { E: { wall: 2 }, C: { wall: 1 }, S: { wall: 3 } },
  storeys: { 2: [[9.93, 'blind', { tint: COAL }]], 1: [[3.29, 'blind', { tint: COAL }]], 3: [[17.8, 'blind', { tint: 0x8d8a83 }]] },
  plain: [['E', 0, null, -0.8, 4, 0, COAL], ['C', 0, null, -0.8, 4, 0, COAL], ['S', 0, 8, -0.8, 4, 0, COAL], ['S', 8, null, -0.8, 4, 0, 0x8d8a83, 0.4]],
  panes: [['E', 0.6, 3.4, 0.5, 2.5, 0.04, BIG, BAKERY], ['E', 4, 6.2, 0, 2.6, 0.04, BIG, BAKERY, 2], ['E', 6.7, 9.4, 0.9, 2.5, 0.04, BIG, BAKERY], ['S', 0.6, 3.6, 0.5, 2.5, 0.04, BIG, CAFE], ['S', 4.4, 7.4, 0.5, 2.5, 0.04, BIG, CAFE],
    ...[0.35, 2.75, 5.15, 7.55].map((u) => ['E', u, u + 2.1, 4.3, 5.75, 0.04, BIG, CAFE, 1, 1]), ...[0.35, 2.85, 5.35].map((u) => ['S', u, u + 2.2, 4.3, 5.75, 0.04, BIG, CAFE, 1, 1])],
  boxes: [
    ['E', -0.1, 9.93, 3.1, 4.15, 0, 0.3, BLACK], ['S', 0, 8, 3.1, 4.15, 0, 0.3, BLACK], ['E', -0.1, 9.93, 5.85, 6.05, 0, 0.35, YELLOW], ['S', 0, 8, 5.85, 6.05, 0, 0.35, YELLOW], ['E', 0, 9.93, 6.05, 6.75, 0, 0.12, 0x55565a],
    ...[0.1, 2.5, 4.9, 7.3, 9.7].map((u) => ['E', u, u + 0.2, 4.15, 5.85, 0, 0.14, 0xe6e5e1]), ...[0.1, 2.6, 5.1, 7.6].map((u) => ['S', u, u + 0.2, 4.15, 5.85, 0, 0.14, 0xe6e5e1]), ['E', 2.9, 7, 6, 6.95, 0.12, 0.42, 0xefeeea],
    // high tables on the pavement
    ...[1.2, 3.4, 7, 8.9].flatMap((u) => [['E', u - 0.35, u + 0.35, 0.98, 1.04, 2, 2.6, 0xb98a4e], ['E', u - 0.04, u + 0.04, 0, 0.98, 2.26, 2.34, 0x2a2a2c]]),
  ],
  cloths: [['E', 0, 9.9, 3.08, 2.6, 0.35, 0x2b2c2e, 0.3], ['S', 0, 8, 3.08, 1.8, 0.35, 0x2b2c2e, 0.3]],
  boards: [['E', 0.4, 9.5, 3.25, 4, 0.32, 'words', 0.7], ['E', 2.9, 7, 6, 6.95, 0.44, 'pure', 0.7], ['S', 1, 7.4, 3.25, 4, 0.32, 'words', 0.6]],
  pictures: { words: [620, 52, (g, w, h) => { ground(g, w, h, '#222325'); for (const [t, x] of [['BREAD', 0.17], ['SWEET', 0.5], ['COFFEE', 0.83]]) says(g, t, w * x, h * 0.54, w * 0.24, 'fat', h * 0.62, '#f4f3ef'); }], pure: plate(330, 76, '#efeeea', [['THE PURE', 0.54, 'fat', 62, '#eda512']]) },
  glows: [['E', 2, 1.6, 3, 2.8, 2.2, 1.4], ['E', 7.6, 1.6, 3, 2.8, 2.2, 1.4], ['S', 4, 1.5, 3, 2.6, 2, 1.3]],
};

const STUCCO = 0xe9e7e3, SAND = 0xe8dcbb, BLUE = 0x2c5c9a;
function blueGlass(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#173468'), f.addColorStop(0.35, '#1d4684'), f.addColorStop(1, '#5f92c9'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(210,228,245,.35)'), g.fillRect(w * 0.13, h * 0.35, w * 0.1, h * 0.65), g.fillRect(w * 0.63, h * 0.35, w * 0.12, h * 0.65);
  (g.fillStyle = '#14305f'); for (let k = 0; k <= 4; k++) g.fillRect((w * k) / 4 - 2, 0, 4, h); g.fillRect(0, h * 0.32, w, 4);
}
const ilisia = (g, w, h) => { ground(g, w, h, '#f0cf2e'), (g.fillStyle = '#a8842a'), g.beginPath(), g.arc(w / 2, h * 0.09, w * 0.28, 0, 7), g.fill(), (g.fillStyle = '#f7ecb8'), g.beginPath(), g.arc(w / 2, h * 0.09, w * 0.16, 0, 7), g.fill(); [...'ILISIA CARE'].forEach((c, k) => says(g, c, w / 2, h * (0.21 + k * 0.073), w, 'slab', w * 0.46, '#4a3a1c')); };
const BAYS = [[0.25, 4.3], [4.9, 9], [9.6, 13.9], [14.5, 19.1]], UP = [9.1, 12.2, 15.3];
const bankWall = 19.35;
const bank = {
  name: 'odos-olof-palme-bank', at: [2325, -76], seed: 6846, levels: 5, gf: 6, fh: 3.1, back: 0, first: 9, paint: SAND,
  ring: [[-30.3, 13, 2], [-25.7, 3.4, 2], [-30.4, 1, 0], [-27.8, -4.5, 1], [-22.8, -1.8, 2], [-19.9, -7.9, 1], [-11.7, -4, 1], [-13.3, -0.6, 1], [-9.8, 1.3, 1], [-17.6, 19, 0]],
  frames: { E: { wall: 8 }, A: { wall: 7 }, B: { wall: 6 }, N: { wall: 5 }, ...recess(8, 0.3, 19, 3) },
  storeys: { 8: [[bankWall, 'blind', { tint: STUCCO }]], 7: [[3.98, 'blind', { tint: SAND }]], 6: [[3.76, 'blind', { tint: SAND }]], 5: [[9.08, 'blind', { tint: STUCCO }]] },
  plain: [['back', 0, null, -0.6, 5.3, 0, 0xd5d1c7], ['near', 0, null, -0.6, 5.3, 0, 0xd5d1c7], ['far', 0, null, -0.6, 5.3, 0, 0xd5d1c7], ['E', 0, null, 5.2, 6, 0, STUCCO], ['A', 0, null, -0.8, 6, 0, 0xcfccc4], ['B', 0, null, -0.8, 6, 0, 0xcfccc4], ['N', 0, null, -0.8, 6, 0, 0xcfccc4]],
  panes: [['back', 0.6, 3.6, 0, 3.6, 0.04, BIG, OFFICE, 2], ['back', 5.6, 17.6, 3.75, 4.5, 0.04, BIG, OFFICE, 5], ['N', 0.7, 3.9, 4.2, 4.9, 0.04, BIG, OFFICE, 2], ['N', 6.1, 7.7, 4.2, 4.9, 0.04, BIG, OFFICE]],
  boxes: [
    ...[1.5, 5.4, 9.3, 13.4, 18].flatMap((u) => [['E', u - 0.3, u + 0.3, -0.8, 5.25, -0.55, 0.05, STUCCO], ['E', u - 0.45, u + 0.45, 4.85, 5.25, -0.7, 0.2, 0xdcd9d3], ['E', u - 0.32, u + 0.32, -0.8, 0.9, -0.57, 0.07, 0xb5b0a8]]),
    ['E', -0.1, bankWall, 5.55, 5.95, 0, 1.15, STUCCO], ['N', 0, 9.05, 5.55, 5.95, 0, 0.9, STUCCO],
    // each storey is a row of four white boxes with the glass at their back
    ...UP.flatMap((y) => BAYS.flatMap(([a, z]) => [['E', a - 0.15, z + 0.15, y - 0.35, y + 0.15, 0, 1.1, STUCCO], ['E', a - 0.15, a + 0.05, y + 0.15, y + 2.75, 0, 1.1, STUCCO], ['E', z - 0.05, z + 0.15, y + 0.15, y + 2.75, 0, 1.1, STUCCO]])),
    ...BAYS.map(([a, z]) => ['E', a - 0.15, z + 0.15, 18.05, 18.9, 0, 1.1, STUCCO]),
    ...UP.flatMap((y) => [['N', 0, 9.05, y - 0.35, y + 0.15, 0, 0.9, STUCCO], ...[0, 5.7, 8.85].map((u) => ['N', u, u + 0.2, y + 0.15, y + 2.75, 0, 0.9, STUCCO])]), ['N', 0, 9.05, 18.05, 18.9, 0, 0.9, STUCCO],
    ['back', 4.9, 17.8, 3.15, 3.5, 0, 0.14, 0xe9e6de], ['back', 4.9, 17.8, 3.24, 3.42, 0.14, 0.17, YELLOW], ['N', 0.3, 9, 3.2, 3.75, 0, 0.14, 0xd9d6ce], ['N', 0.3, 9, 3.38, 3.58, 0.14, 0.17, YELLOW], ['back', 3.8, 4.6, 0.2, 2.4, 0, 0.2, YELLOW],
    ...[8.4, 11.5, 14.6].flatMap((y) => [['A', 0, 3.9, y, y + 0.05, 0, 0.02, 0x8f8874], ['B', 0, 3.7, y, y + 0.05, 0, 0.02, 0x8f8874]]),
  ],
  floors: [['E', [[0.3, 0], [19, 0], [19, -3], [0.3, -3]], 5.22, false, 0xdcd9d3]],
  rails: [['E', 0, 19.3, 5.95, 0.95, 1.1, 'ornate', BLUE], ['N', 0, 9, 5.95, 0.95, 0.85, 'ornate', BLUE], ...UP.flatMap((y) => [...BAYS.map(([a, z]) => ['E', a, z, y + 0.15, 0.85, 1.04, 'ornate', BLUE]), ['N', 0.2, 5.7, y + 0.15, 0.85, 0.84, 'ornate', BLUE], ['N', 5.9, 8.85, y + 0.15, 0.85, 0.84, 'ornate', BLUE]])],
  boards: [
    ...[0.5, 5.2, 9.8, 14.4].map((u) => ['E', u, u + 4.55, 6.05, 8.6, 0.05, 'glass']), ...UP.flatMap((y) => BAYS.map(([a, z]) => ['E', a + 0.1, z - 0.1, y + 0.16, y + 2.4, 0.05, 'glass'])), ...[6.05, ...UP.map((y) => y + 0.16)].flatMap((y) => [['N', 0.25, 5.65, y, y + 2.25, 0.05, 'glass'], ['N', 5.95, 8.8, y, y + 2.25, 0.05, 'glass']]),
    ...[[5, 6.4], [6.8, 9], [10, 12.7], [14, 16.2]].map(([a, z]) => ['back', a, z, -0.1, 3.05, 0.05, 'slats']), ['N', 0.6, 3.6, -0.1, 3.1, 0.05, 'slats'], ['N', 5.8, 7.9, -0.1, 3.1, 0.05, 'slats'],
    ['back', 10.3, 12.3, 2.9, 3.95, 0.22, 'bank', 0.5], ['N', 5.2, 6.9, 2.9, 3.95, 0.24, 'bank', 0.5], ['E', 7, 11.6, 5.95, 7, 1.18, 'iris', 0.5], ['A', 1.6, 2.5, 8.2, 14.4, 0.12, 'care', 0.1], ['B', 0.8, 1.7, 8.2, 14.4, 0.12, 'care', 0.1],
  ],
  pictures: { glass: [180, 98, blueGlass], slats: [100, 120, slats], bank: [170, 88, (g, w, h) => { ground(g, w, h, '#f0ac1c'), says(g, 'ΤΡΑΠΕΖΑ ΠΕΙΡΑΙΩΣ', w / 2, h * 0.2, w * 0.92, 'plain', h * 0.17, '#1c2a55'), (g.fillStyle = '#1c2a55'), g.fillRect(w * 0.34, h * 0.4, w * 0.32, h * 0.44), g.strokeStyle = '#f0ac1c', g.lineWidth = 3; for (const k of [0, 1, 2]) g.beginPath(), g.moveTo(w * 0.38, h * (0.53 + 0.1 * k)), g.quadraticCurveTo(w * 0.5, h * (0.42 + 0.1 * k), w * 0.62, h * (0.53 + 0.1 * k)), g.stroke(); }],
    iris: [420, 96, (g, w, h) => { ground(g, w, h, '#1a9fd6'), says(g, 'Ίριδα', w * 0.4, h * 0.46, w * 0.36, 'lady', h * 0.62, '#fff'), says(g, 'Μονάδα Φροντίδας', w * 0.45, h * 0.86, w * 0.4, 'soft', h * 0.14, '#fff'), g.strokeStyle = '#fff', g.lineWidth = 7, g.beginPath(), g.moveTo(w * 0.65, h * 0.72), g.bezierCurveTo(w * 0.54, h * 0.3, w * 0.62, h * 0.1, w * 0.65, h * 0.32), g.bezierCurveTo(w * 0.69, h * 0.08, w * 0.77, h * 0.32, w * 0.65, h * 0.72), g.stroke(); }], care: [70, 480, ilisia] },
  glows: [['back', 11.4, 1.4, 3, 2.6, 2.1, 1]],
};

const RUST = 0x74362b, PEACH = 0xd8c0a4;
const kioskys = {
  name: 'odos-olof-palme-kioskys', at: [2325, -76], seed: 26748, levels: 7, gf: 7.6, fh: 2.8, back: 1, first: 1, paint: 0xe0d6c4, slab: [0.3, 0xe4dccb], flats: { rail: 'wall', iron: 0xe4dccb, cloth: 0xb9b0a6, stripes: false }, worn: 0.15,
  ring: [[28.1, 22.1, 1], [31.9, 23.7, 2], [29.9, 28, 1], [33.3, 29.7, 2], [29.5, 37.1, 0], [4.7, 24.63, 1], [9.9, 13.8, 0]],
  frames: { W: { wall: 5 } }, storeys: { 5: [[0.6, 'blind'], [6.2, 'flats'], [11.6, 'flats'], [12.01, 'blind']] },
  plain: [['W', 0, 5.2, -0.8, 7.6, 0, PEACH], ['W', 5.2, null, -0.8, 7.6, 0, 0x2b2a2c]],
  panes: [['W', 0.5, 4.7, 0.2, 2.4, 0.04, BIG, CAFE, 2], ['W', 5.6, 9.8, 0.1, 2.5, 0.04, BIG, MARKET, 2], ...[1.2, 2.3, 3.4].map((u) => ['W', u, u + 0.9, 3.4, 4.3, 0.04, WINDOW, 0, 1])],
  boxes: [
    // where the flats end there is only the porch, with a terrace on it
    ['W', 12, 16.6, -0.8, 7.6, -20, -1.2, RUST], ['W', 10.2, 12.2, -0.8, 5.8, 0, 0.06, 0x6d3027], ['W', 14.4, 16.6, -0.8, 5.8, -1.2, 1.4, RUST],
    ['W', -0.3, 16.6, 5.8, 7.5, 0, 1.8, 0xd9cbb6], ['W', 12, 16.6, 5.8, 7.6, -1.3, 0, 0xd9cbb6], ['W', 0, 16.6, 5.6, 5.8, 0, 1.75, RUST],
    ['W', -0.1, 0.4, -0.8, 5.6, 0.9, 1.5, 0xcdbfa9], ['W', 0.4, 4.9, 2.5, 2.75, 0, 0.5, 0x4a3c33], ['W', 5.2, 10, 2.75, 5.5, 0, 0.35, 0x1d1c1e], ['W', 10.4, 14.3, 2.9, 3.5, 0.06, 0.2, 0xdad6cd],
  ],
  cloths: [['W', 5.3, 9.9, 2.85, 1.3, 0.45, 0xcac5ba, 0.36]],
  boards: [['W', 5.2, 10, 2.9, 5.45, 0.37, 'kiosky', 0.6], ['W', -0.2, 4.4, 6, 7.35, 1.83, 'care', 0.15], ['W', 8.4, 15.9, 6.35, 7.15, 1.83, 'bare'], ['W', 10.42, 14.28, 2.92, 3.48, 0.22, 'notice']],
  pictures: {
    kiosky: [330, 172, (g, w, h) => { ground(g, w, h, '#1d1c1e'), (g.fillStyle = '#d23a3a'), g.beginPath(), g.moveTo(w * 0.17, h * 0.6), g.bezierCurveTo(w * 0.05, h * 0.42, w * 0.13, h * 0.3, w * 0.17, h * 0.4), g.lineTo(w * 0.17, h * 0.6), g.fill(), (g.fillStyle = '#3f9a55'), g.beginPath(), g.moveTo(w * 0.17, h * 0.6), g.bezierCurveTo(w * 0.29, h * 0.42, w * 0.21, h * 0.3, w * 0.17, h * 0.4), g.fill(), says(g, "KIOSKY'S", w * 0.6, h * 0.43, w * 0.66, 'fat', h * 0.22, '#f4f1ea'), says(g, 'CONVENIENCE STORE', w * 0.6, h * 0.58, w * 0.64, 'plain', h * 0.085, '#f4f1ea'); }],
    care: [400, 118, (g, w, h) => { ground(g, w, h, '#8cc152'), (g.fillStyle = '#e6f0d6'), g.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? h * 0.24 : h * 0.62, a = (k * Math.PI) / 5 - 0.4; g[k ? 'lineTo' : 'moveTo'](w * 0.1 + r * Math.cos(a), h * 0.5 + r * Math.sin(a)); } g.fill(), says(g, 'ΦΡΟΝΤΙΖΩ', w * 0.58, h * 0.5, w * 0.6, 'comic', h * 0.4, '#23421c'); }],
    bare: [300, 40, (g, w, h) => { ground(g, w, h, '#aaa79f'), (g.fillStyle = '#7b786f'); for (let x = 6; x < w; x += 24) g.fillRect(x, 4, 14, h - 8); }], notice: [200, 36, (g, w, h) => { ground(g, w, h, '#dad6cd'), (g.fillStyle = '#a5645a'), g.fillRect(12, 9, w - 24, 5), g.fillRect(12, 21, w - 60, 5); }],
  },
  hedges: [['W', 0.2, 5, 2.6, 0.8]],
  glows: [['W', 2.6, 1.5, 2.6, 2.6, 1.9, 1.2], ['W', 7.7, 1.5, 3, 2.8, 2.2, 1.5]],
};

const TAN = 0xb5a184;
const panasonic = {
  name: 'odos-olof-palme-panasonic', at: [2284, 4], seed: 6875, levels: 5, gf: 5.1, fh: 3, back: 0, first: 1, paint: 0xe2d2b0, slab: [0.45, TAN], flats: { rail: 'wall', iron: TAN, cloth: 0xe0cfb4, stripes: false }, worn: 0.3,
  ring: [[-19.4, 2.9, 2], [-9.3, -17.6, 0], [-1.5, -13.3, 1], [-11.4, 6.7, 0]],
  frames: { E: { wall: 2 } }, storeys: { 2: [[1.5, 'blind'], [10.9, 'flats', { tint: 0xa9977d }], [12.5, 'blind', { tint: 0xc7b596 }], [21.4, 'flats', { tint: 0xa9977d }], [22.32, 'blind']] },
  plain: [['E', 0, null, -0.8, 5.1, 0, 0xc9bda6]],
  panes: [['E', 1.5, 4.6, 0.1, 2.5, 0.04, SHOP, SMALL], ['E', 5.1, 8.6, 0.1, 2.5, 0.04, SHOP, SMALL], ['E', 9.3, 12, 0, 2.6, 0.04, DOOR], ['E', 9.3, 12, 2.85, 4.4, 0.04, BIG, OFFICE, 2], ['E', 12.8, 14.9, 0.1, 2.6, 0.04, BIG, SMALL], ['E', 15, 17, 0.1, 2.6, 0.04, BIG, SMALL], ['E', 12.8, 17, 3, 4.3, 0.04, BIG, OFFICE, 4], ['E', 17.9, 20.7, 0.1, 2.5, 0.04, BIG, OFFICE, 2], ['E', 17.9, 20.7, 2.9, 4.1, 0.04, BIG, OFFICE, 2]],
  boxes: [...[0.9, 4.6, 8.65, 12.2, 17.1, 20.8].map((u) => ['E', u, u + 0.6, -0.8, 5.1, 0, 0.5, 0xd8cfbf]), ['E', 1.3, 9.1, 3.55, 4.75, 0.5, 0.75, 0xdcdedf], ['E', 12.8, 17, 2.62, 2.95, 0, 0.12, 0x55534f], ['E', 9.3, 12, 2.62, 2.85, 0, 0.1, 0x8a6a4c],
    ...[0, 1, 2, 3].map((k) => ['E', 11, 12.4, 5.5 + 3 * k, 6.1 + 3 * k, 0, 0.5, TAN])],
  cloths: [['E', 1.5, 4.7, 3.5, 0.9, 0.95, 0xd9bfa4, 0.5], ['E', 5.2, 8.7, 3.5, 0.9, 0.95, 0xd9bfa4, 0.5]],
  boards: [['E', 1.3, 9.1, 3.55, 4.75, 0.77, 'panasonic', 0.12], ['E', 1.55, 3.4, -0.1, 2.5, 0.07, 'slats'], ['E', 5.15, 6.6, -0.1, 2.5, 0.07, 'slats'], ['E', 20.3, 22.2, 2.5, 3.2, 0.6, 'parts'], ['E', 12.85, 16.95, 2.64, 2.93, 0.14, 'trade']],
  pictures: { panasonic: [600, 92, (g, w, h) => { ground(g, w, h, '#dcdedf'), says(g, 'Panasonic', w * 0.36, h * 0.52, w * 0.66, 'fat', h * 0.8, '#1d63a8'), says(g, 'Τηλεπικοινωνίες', w * 0.85, h * 0.36, w * 0.26, 'plain', h * 0.2, '#3a3d42', 500), says(g, 'Αυτοματισμός Γραφείου', w * 0.85, h * 0.68, w * 0.27, 'plain', h * 0.2, '#3a3d42', 500); }], slats: [100, 120, slats], parts: plate(190, 70, '#d9d9d6', [['ΗΛΕΚΤΡΟΝΙΚΑ', 0.3, 'plain', 22, '#8a3a34'], ['ΕΞΑΡΤΗΜΑΤΑ', 0.7, 'plain', 22, '#3a4a70']]), trade: plate(400, 28, '#55534f', [['ΗΛΕΚΤΡΟΝΙΚΗ ΤΕΧΝΟΛΟΓΙΑ', 0.54, 'plain', 17, '#dddad2']]) },
  glows: [['E', 7.6, 1.3, 2.4, 2, 1.8, 1.4], ['E', 14.8, 1.3, 2.6, 2, 2, 1.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = {
  '27_25': { 3155: carpets, 3153: books, 6106: intersport },
  '27_26': { 1808: market, 1810: mattresses, 14655: biotypos, 14656: pure, 6846: bank, 26748: kioskys, 6875: panasonic },
};
