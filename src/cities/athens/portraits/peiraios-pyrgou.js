// Πειραιώς with Πύργου. Measured on Mapillary 1938808139990962, 174720205196279 and 226185600037362 (January 2023), and on 192949453610924, 789275876098764 and 1255780725046151 (December 2022).
// The petrol station is no house on the map: it hangs on the small tiled house beside it. The yard of white tanks on the west corner has no house within reach.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-4301, 1860];

const TAN = 0xcbb9a0, IRON = 0x59615e;
/** Blue glass in a grid, with the sky in it. */
const glass = (n) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#5f93bd'), f.addColorStop(1, '#a9c3d2'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(240,244,246,.3)'); for (let k = 0; k < n; k += 3) g.beginPath(), g.ellipse((w * (k + 0.7)) / n, h * 0.72, w / n, h * 0.12, 0, 0, 7), g.fill();
  (g.fillStyle = '#2b3338'); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 1.5, 0, 3, h), g.fillRect((w * (k + 0.5)) / n - 1, h * 0.2, 2, h * 0.56);
  for (const y of [0, 0.19, 0.76, 0.98]) g.fillRect(0, h * y, w, 3);
};
const aade = {
  name: 'peiraios-pyrgou aade', at: AT, seed: 8109, levels: 3, gf: 3.6, fh: 4.3, back: 0, paint: TAN, slab: [0.2, TAN],
  ring: [[60.2, 2.1, 2], [76.5, 67.9, 2], [45.4, 71.1, 2], [45.4, 74, 2], [23.6, 75.8, 1], [21.73, 57.07, 1], [19.87, 38.33, 1], [18, 19.6, 1], [39.1, 10.85, 1]],
  // Both fronts are cut into shorter walls, since whatever hangs on a house must be within 20 m of a corner of its ring.
  frames: { P: { wall: 8, from: [0, 0], to: [45.66, 0] }, W: { wall: 6, from: [0, 0], to: [56.5, 0] } },
  storeys: { 4: [[18.82, 'blind']], 5: [[18.83, 'blind']], 6: [[18.82, 'blind']], 7: [[22.84, 'blind']], 8: [[22.84, 'blind']] },
  plain: [['P', 0, null, -0.8, 3.6, 0, TAN], ['W', 0, null, -0.8, 3.6, 0, TAN]],
  panes: [['P', 3.2, 42.6, 0.4, 2.7, 0.04, BIG, OFFICE, 12], ['W', 3, 53, 0.6, 2.6, 0.04, BIG, OFFICE, 14]],
  boxes: [['P', 0, 45.66, 12.3, 13.3, -0.3, 0.06, TAN], ['W', 0, 56.5, 12.31, 13.29, -0.3, 0.05, TAN], ['P', 0, 45.66, 13.3, 13.5, -0.3, 0.1, 0x6f8ba3], ['W', 0, 56.5, 13.31, 13.49, -0.3, 0.09, 0x6f8ba3],
    ['P', 0, 45.5, -0.4, 0.7, 10.4, 10.65, 0xc9c4b8], ['W', -8, 24, -0.4, 0.7, 3.4, 3.65, 0xc9c4b8]],
  rails: [['P', 0, 45.5, 0.7, 1.7, 10.5, 'bars', IRON], ['W', -8, 24, 0.7, 1.7, 3.5, 'bars', IRON]],
  boards: [['P', 3.2, 22.9, 3.9, 7.4, 0.05, 'band'], ['P', 22.9, 42.6, 3.9, 7.4, 0.05, 'band'], ['P', 3.2, 22.9, 8.2, 11.7, 0.05, 'band'], ['P', 22.9, 42.6, 8.2, 11.7, 0.05, 'band'],
    ...[3.9, 8.2].flatMap((y) => [['P', 0.2, 2, y, y + 3.4, 0.05, 'slits'], ['P', 43.4, 45.3, y, y + 3.4, 0.05, 'slits'], ...[0.8, 14.5, 30, 45].map((u) => ['W', u, u + 1.9, y, y + 2.8, 0.05, 'slits']), ...[4, 8.6, 19, 24, 35, 40, 50].map((u) => ['W', u, u + 3.2, y, y + 2.8, 0.05, 'three'])]),
    ['P', 0.2, 18, 11.85, 13.15, 0.09, 'name']],
  pictures: { band: [640, 114, glass(10)], three: [120, 104, glass(2)],
    slits: [76, 136, (g, w, h) => { ground(g, w, h, '#cbb9a0'); for (const x of [0.08, 0.6]) (g.fillStyle = '#4d6f8c'), g.fillRect(w * x, 0, w * 0.27, h), (g.fillStyle = '#28323a'), g.fillRect(w * x, h * 0.6, w * 0.27, 3); }],
    name: [700, 51, (g, w, h) => { ground(g, w, h, '#cbb9a0'), says(g, 'ΑΑΔΕ', w * 0.11, h * 0.54, w * 0.21, 'plain', 50, '#2d3a63', 800), says(g, 'Ανεξάρτητη Αρχή Δημοσίων Εσόδων', w * 0.62, h * 0.56, w * 0.72, 'plain', 29, '#2d3a63'); }] },
  street: [['plane', 'P', 29.6, 9.2, 1.4], ['plane', 'P', 43.3, 9.2, 1.7], ...[6, 12, 18, 24, 35, 40].map((u) => ['thicket', 'P', u, 9.3, 0.45])],
};

const DARK = 0x3a3634, WARM = 0x54443d;
const arzinos = {
  name: 'peiraios-pyrgou arzinos', at: AT, seed: 17200, levels: 2, gf: 5.9, fh: 4.3, back: 0, paint: WARM, slab: [0.3, DARK],
  ring: [[-16.1, 47.3, 1], [-11.8, 45, 2], [-16.2, 34.6, 1], [-0.4, 28.3, 1], [3, 60.6, 0], [-4.5, 61.1, 2], [-5.6, 52.8, 2], [-13.5, 53.6, 0]],
  frames: { N: { wall: 2 }, E: { wall: 3 }, S: { wall: 0 } },
  storeys: { 0: [[4.88, 'blind']], 1: [[11.22, 'blind']], 2: [[17.02, 'blind']], 3: [[32.46, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.9, 0, WARM], ['E', 0, null, -0.8, 5.9, 0, WARM], ['S', 0, null, -0.8, 5.9, 0, WARM]],
  panes: [['N', 0.4, 6.8, 0.1, 2.7, 0.04, BIG, CAFE, 3], ['N', 7.6, 12.2, 0.1, 2.7, 0.04, BIG, CAFE, 2], ['N', 13, 16.4, 0.1, 2.7, 0.04, SHOP, CAFE], ['N', 0.2, 12.4, 6.3, 8.7, 0.04, BIG, SMALL, 4], ['E', 21.4, 32.2, 6.3, 8.7, 0.04, BIG, SMALL, 4], ['E', 22, 31.6, 0.1, 2.7, 0.04, BIG, CAFE, 4], ['E', 15, 17.5, 0, 2.6, 0.04, DOOR]],
  boxes: [['N', -0.6, 15.4, 5.7, 6.15, 0, 1.6, DARK], ['E', 20.5, 32.46, 5.71, 6.14, 0, 1, DARK], ['N', -0.6, 15.2, 9.9, 10.3, 0, 1.4, DARK], ['E', 20.5, 32.46, 9.91, 10.29, 0, 1, DARK],
    ['N', 0, 14.6, 10.3, 12.7, -0.4, 0.9, 0xd9d5cb], ['E', 20.5, 32.4, 10.3, 12.69, -0.4, 0.6, 0xd9d5cb], ['N', 0.1, 16.9, 2.85, 3.15, 0, 3, 0x4a4240], ...[0.2, 5.6, 11, 16.6].map((u) => ['N', u, u + 0.12, -0.4, 2.85, 2.8, 2.92, DARK])],
  boards: [['N', 0.05, 14.55, 10.35, 12.65, 0.95, 'roof', 0.3], ['E', 20.6, 32.3, 10.35, 12.65, 0.65, 'long', 0.3], ['N', 0.1, 12.5, 8.8, 9.6, 0.06, 'goods'], ['N', 12.6, 13.9, 6.3, 9.6, 0.06, 'arrow'], ['N', 4, 7.2, 3.6, 5.2, 0.06, 'cafe', 0.7]],
  pictures: {
    roof: [700, 111, (g, w, h) => { ground(g, w, h, '#ddd9cf'), (g.fillStyle = '#6f8f3c'), g.beginPath(), g.ellipse(w * 0.05, h * 0.42, 20, 11, -0.5, 0, 7), g.fill(), says(g, 'ARZINOS', w * 0.31, h * 0.42, w * 0.42, 'plain', 66, '#55555a', 800), says(g, 'ΕΞΟΠΛΙΣΜΟΙ ΚΑΤΑΣΤΗΜΑΤΩΝ ΜΑΖΙΚΗΣ ΕΣΤΙΑΣΗΣ', w * 0.31, h * 0.82, w * 0.52, 'plain', 14, '#55555a'), says(g, 'ΠΥΡΓΟΥ 15 & ΠΕΙΡΑΙΩΣ 70', w * 0.8, h * 0.3, w * 0.34, 'plain', 20, '#3c3c40'), says(g, 'www.arzinos.gr', w * 0.8, h * 0.68, w * 0.34, 'plain', 28, '#3c3c40'); }],
    long: plate(500, 98, '#ddd9cf', [['ARZINOS', 0.5, 'plain', 66, '#55555a']]),
    goods: plate(690, 45, '#cfcac0', [['ΜΗΧΑΝΕΣ - ΚΑΦΕΤΙΕΡΕΣ - ΠΑΓΟΜΗΧΑΝΕΣ - ΨΥΓΕΙΑ - ΚΟΥΖΙΝΕΣ', 0.28, 'plain', 18, '#4c4a4a'], ['ΠΛΥΝΤΗΡΙΑ ΠΙΑΤΩΝ - ΑΝΟΞΕΙΔΩΤΕΣ ΚΑΤΑΣΚΕΥΕΣ ΠΑΝΤΟΣ ΤΥΠΟΥ', 0.76, 'plain', 18, '#4c4a4a']]),
    arrow: [90, 228, (g, w, h) => { ground(g, w, h, '#d6d1c7'), says(g, 'ΠΕΙΡΑΙΩΣ', w / 2, h * 0.1, w * 0.86, 'plain', 16, '#4a4848'), says(g, '70', w / 2, h * 0.22, w, 'plain', 28, '#4a4848'), says(g, 'ΕΙΣΟΔΟΣ', w / 2, h * 0.52, w * 0.9, 'plain', 20, '#b3322f'), (g.strokeStyle = '#b3322f'), (g.lineWidth = 11), g.beginPath(), g.moveTo(w * 0.2, h * 0.63), g.lineTo(w * 0.65, h * 0.8), g.stroke(), (g.fillStyle = '#b3322f'), g.beginPath(), g.moveTo(w * 0.88, h * 0.89), g.lineTo(w * 0.42, h * 0.85), g.lineTo(w * 0.76, h * 0.7), g.fill(); }],
    cafe: [300, 150, (g, w, h) => { ground(g, w, h, '#54443d'), says(g, 'Γρηγόρης', w / 2, h / 2, w * 0.94, 'brush', 84, '#86c440'); }],
  },
  street: [['planter', 'N', 2.4, 3.6], ['planter', 'N', 8.4, 3.6], ['planter', 'N', 13.8, 3.6]],
  glows: [['N', 6, 1.8, 6, 2.6, 1.9, 1.2]],
};

const WHITE = 0xe4e0d6, ELIN = 0x2c4f95;
const totem = (g, w, h) => {
  ground(g, w, h, '#eef0f0'), (g.fillStyle = '#2c4f95'), g.beginPath(), g.moveTo(0, h * 0.62), g.quadraticCurveTo(w * 0.5, h * 0.5, w, h * 0.54), g.lineTo(w, h), g.lineTo(0, h), g.fill();
  says(g, 'ΕΛΙΝ', w / 2, h * 0.065, w * 0.8, 'plain', 50, '#2c4f95', 800);
  (g.strokeStyle = '#2c4f95'), (g.lineWidth = 10), g.beginPath(), g.arc(w / 2, h * 0.24, w * 0.27, 0, 7), g.stroke(), (g.strokeStyle = '#38a3d6'), (g.lineWidth = 14), g.beginPath(), g.moveTo(w * 0.36, h * 0.23), g.lineTo(w * 0.48, h * 0.27), g.lineTo(w * 0.72, h * 0.19), g.stroke();
  says(g, 'ΔΕΣΜΕΥΣΗ', w / 2, h * 0.39, w * 0.86, 'plain', 28, '#2c4f95'), says(g, 'ΠΟΙΟΤΗΤΑΣ', w / 2, h * 0.435, w * 0.86, 'plain', 28, '#2c4f95');
  for (let k = 0; k < 5; k++) (g.fillStyle = '#14181f'), g.fillRect(w * 0.3, h * (0.6 + 0.06 * k), w * 0.5, h * 0.045), says(g, '1.8' + (3 + k), w * 0.55, h * (0.624 + 0.06 * k), w * 0.4, 'plain', 24, '#f2f2ea');
};
const tiles = (g, w, h) => { ground(g, w, h, '#b5633f'); for (let x = 0; x < w; x += 7) (g.fillStyle = x % 3 ? '#8f4a30' : '#c9805a'), g.fillRect(x, 0, 2.5, h); (g.fillStyle = 'rgba(70,40,30,.3)'); for (let y = 0; y < h; y += 14) g.fillRect(0, y, w, 2); };
const small = {
  // The game puts a parapet of 0.7 m on every flat roof: the walls end lower than the real ones, or it would hide the tiles.
  name: 'peiraios-pyrgou elin', at: AT, seed: 16921, levels: 1, gf: 2.6, fh: 3, back: 0, paint: WHITE, slab: [0.15, WHITE],
  ring: [[24.5, -33.2, 2], [27.2, -26.9, 1], [18.2, -23.1, 1], [15.5, -29.4, 2]],
  frames: { P: { wall: 1 }, W: { wall: 2 } },
  storeys: { 1: [[9.77, 'blind']], 2: [[6.86, 'blind']] },
  panes: [],
  plain: [['P', 0, null, -0.8, 2.6, 0, WHITE], ['W', 0, null, -0.8, 2.6, 0, WHITE]],
  boxes: [
    ...[0, 1, 2, 3, 4].map((k) => ['W', 0.7 * k, 6.87 - 0.7 * k, 3.2 + 0.27 * k, 3.5 + 0.27 * k, -9.7, 0.01, WHITE]),
    ['P', 0, 9.77, 3, 3.45, 0, 0.35, 0xefebe2], ['W', 2.7, 4.8, -0.4, 7.4, 4, 4.6, ELIN],
    ['W', -14, -4, 4.5, 5.3, 3, 11, 0xe9ebec], ['W', -14.02, -3.98, 4.55, 4.95, 2.98, 11.02, ELIN], ...[-12.5, -6].flatMap((u) => [[u, 5], [u, 9]].map(([a, o]) => ['W', a, a + 0.4, -0.4, 4.5, o, o + 0.4, 0x3b3f44])),
    ...[-12.3, -5.8].map((u) => ['W', u - 0.4, u + 0.8, -0.2, 1.8, 6.6, 7.3, 0xdfe3e6]),
    ['W', -14, -4, -0.8, 3.9, -3, 0.6, 0x4a4d4b],
  ],
  rounds: [...[0.4, 1.7, 5.8].map((u) => ['W', u, 5.6, 0.05, -0.2, 7.5, 0xd7dadb])],
  boards: [['P', -0.1, 9.8, 3.42, 4.75, 0.36, 'tiles', 0, 3.4], ['P', 1.4, 2.8, 0.9, 2.2, 0.05, 'grille'], ['P', 4.2, 5.4, 0, 2.2, 0.05, 'door'], ['P', 6.4, 7.6, 0.9, 2.2, 0.05, 'grille'],
    ['W', 2.75, 4.75, 0, 7.35, 4.65, 'totem', 0.35], ['W', -13.6, -4.4, 0.1, 3.5, 0.65, 'kiosk', 0.15], ['W', -9.4, -5, 4.56, 5.24, 11.07, 'elin', 0.5],
    ...[0.45, 1.75].map((u) => ['W', u, u + 0.8, 4.5, 7.4, 5.62, 'flag'])],
  hedges: [['W', 0.3, 6.6, 1.5, 1]],
  pictures: {
    totem: [220, 808, totem], tiles: [500, 90, tiles], elin: plate(220, 34, '#e9ebec', [['ΕΛΙΝ', 0.54, 'plain', 32, '#2c4f95']]),
    grille: [110, 100, (g, w, h) => { ground(g, w, h, '#a86f3a'), (g.fillStyle = '#4a3b2e'), g.fillRect(8, 8, w - 16, h - 16), (g.fillStyle = '#d9c9a4'); for (let x = 12; x < w - 8; x += 11) g.fillRect(x, 8, 3, h - 16); }],
    door: [90, 165, (g, w, h) => { ground(g, w, h, '#8a5a34'), (g.fillStyle = '#5c3b22'), g.fillRect(8, 10, w - 16, h * 0.42), g.fillRect(8, h * 0.54, w - 16, h * 0.4); }],
    kiosk: [500, 185, (g, w, h) => { ground(g, w, h, '#2f3436'); for (let k = 0; k < 6; k++) (g.fillStyle = k % 2 ? '#7e97a3' : '#93a8ae'), g.fillRect((w * k) / 6 + 5, h * 0.22, w / 6 - 10, h * 0.74); (g.fillStyle = '#2c4f95'), g.fillRect(0, 0, w, h * 0.16); }],
    flag: [80, 300, (g, w, h) => { ground(g, w, h, '#e8ecee'), (g.fillStyle = '#2c4f95'), g.fillRect(0, h * 0.8, w, h * 0.2), (g.fillStyle = '#d9a52c'), g.fillRect(0, h * 0.76, w, h * 0.04), g.save(), g.translate(w / 2, h * 0.4), g.rotate(-Math.PI / 2), says(g, 'Crystal', 0, 0, h * 0.66, 'plain', 52, '#2c4f95'), g.restore(); }],
  },
  street: [['clear', 'W', 20.9, 25.8, 36, 'tree']],
  glows: [['W', -9, 7, 8, 5, 4, 1.3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '0_34': { 8109: aade, 17200: arzinos, 16921: small } };
