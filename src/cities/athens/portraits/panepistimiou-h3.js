// Πανεπιστημίου, the red office slab of the Στοά Πεσμαζόγλου and the yellow palace beside it. Measured on Mapillary 570812731041938 and 1672352033152084 (9 April 2022, shops open),
// 534318818108660, 565060938224590, 386237950026771, 946958312650344 and 977835069540442 (2 April 2022, shops shut).
// The shops of the slab lie some 5 m behind its front: two cameras agree on it, and that is why they stand on a frame of their own.
import { BIG, CAFE, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [-224, -560];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const five = [0, 1, 2, 3, 4], RIB = (k) => 0.05 + 6.44 * k;

/** Two panels of a bay with the dark joint and the black handle in the middle of each. */
function rust(g, w, h) {
  ground(g, w, h, '#a4503c');
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, 'rgba(255,190,150,.12)'), f.addColorStop(1, 'rgba(40,10,5,.22)'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#2b211e'), g.fillRect(w / 2 - 2, 0, 4, h), g.fillRect(0, 0, w, 3), g.fillRect(0, h - 3, w, 3);
  for (const x of [0.25, 0.75]) (g.fillStyle = '#171413'), g.fillRect(w * x - 15, h * 0.52, 30, 5);
}
const stoa = plate(440, 130, '#2b2a2a', [['ΣΤΟΑ ΠΕΣΜΑΖΟΓΛΟΥ', 0.32, 'plain', 42, '#a58d72'], ['39', 0.76, 'plain', 30, '#a9a49c']]);
/** The arcade seen into: dark, with its row of lamps running to the back. */
function passage(g, w, h) {
  ground(g, w, h, '#0d0c0a'); (g.fillStyle = '#2f2925'), g.beginPath(), g.moveTo(0, h), g.lineTo(w * 0.36, h * 0.72), g.lineTo(w * 0.7, h * 0.72), g.lineTo(w, h), g.fill();
  (g.fillStyle = '#2a241e'), g.fillRect(w * 0.36, h * 0.4, w * 0.34, h * 0.32); (g.fillStyle = '#e9dcc0'); for (let k = 0; k < 7; k++) g.fillRect(w * (0.62 - 0.012 * k), h * (0.14 + 0.036 * k), w * (0.16 - 0.017 * k), 4 - k * 0.35);
  for (let k = 0; k < 4; k++) (g.fillStyle = ['#40362a', '#2e3638'][k % 2]), g.fillRect(w * (0.04 + 0.085 * k), h * (0.4 + 0.03 * k), w * 0.06, h * (0.42 - 0.07 * k));
  (g.fillStyle = '#a9a59d'), g.fillRect(0, 0, w, h * 0.07); (g.fillStyle = '#77736c'); for (let y = 4; y < h * 0.07; y += 5) g.fillRect(0, y, w, 1.5);
}
function cosmote(g, w, h) {
  ground(g, w, h, '#eceeed'); (g.fillStyle = '#7fae3a'), g.beginPath(), g.moveTo(w * 0.83, h), g.quadraticCurveTo(w * 0.87, h * 0.1, w * 0.97, 0), g.lineTo(w, 0), g.lineTo(w, h), g.fill();
  (g.fillStyle = '#1e6a5a'), g.beginPath(), g.moveTo(w * 0.92, h), g.quadraticCurveTo(w * 0.94, h * 0.4, w, h * 0.1), g.lineTo(w, h), g.fill();
  const x = w * 0.355, y = h / 2, r = h * 0.3; (g.lineWidth = h * 0.15), (g.strokeStyle = '#1f4e9c'), g.beginPath(), g.arc(x, y, r, 1.9, 4.9), g.stroke(), (g.strokeStyle = '#5aa63c'), g.beginPath(), g.arc(x, y, r, 5.2, 7.9), g.stroke();
  says(g, 'COSM', w * 0.455, h * 0.54, w * 0.14, 'plain', h * 0.72, '#2d62a8', 800), says(g, 'OTE', w * 0.575, h * 0.54, w * 0.1, 'plain', h * 0.72, '#4f9f45', 800);
}
function coffee(g, w, h) {
  ground(g, w, h, '#2c2a29'); (g.fillStyle = '#e8962c'); for (let k = 0; k < 6; k++) { g.save(), g.translate(w * 0.17, h * 0.5), g.rotate((k * Math.PI) / 3), g.beginPath(), g.ellipse(0, -h * 0.2, h * 0.09, h * 0.19, 0, 0, 7), g.fill(), g.restore(); }
  says(g, 'COFFEE', w * 0.58, h * 0.3, w * 0.4, 'plain', h * 0.36, '#f1efea', 800), says(g, 'ISLAND', w * 0.68, h * 0.7, w * 0.42, 'plain', h * 0.36, '#f1efea', 800), g.fillRect(w * 0.34, h * 0.6, w * 0.11, h * 0.2);
}
function styl(g, w, h) {
  ground(g, w, h, '#c02634'); (g.fillStyle = '#ebe8e6'), g.fillRect(w * 0.02, h * 0.05, w * 0.5, h * 0.4), says(g, 'Styl·optic', w * 0.27, h * 0.26, w * 0.4, 'plain', h * 0.27, '#b3303c', 500);
  (g.fillStyle = '#131313'), g.fillRect(0, h * 0.5, w * 0.92, h * 0.5), (g.fillStyle = '#dfe6ec'); for (let x = w * 0.06; x < w * 0.88; x += 11) g.fillRect(x, h * 0.68, 7, h * 0.15);
  (g.fillStyle = '#f3e9e6'); for (let k = 0; k < 6; k++) g.fillRect(w * 0.945, h * (0.08 + 0.15 * k), w * 0.03, h * 0.09);
}
const optics = plate(280, 92, '#4a4847', [['Οπτικά', 0.52, 'plain', 56, '#f0eeea']]);
function smart(g, w, h) {
  ground(g, w, h, '#a39c92'); (g.fillStyle = '#e3a51f'), g.beginPath(), g.moveTo(w * 0.26, h / 2), g.lineTo(w * 0.47, h * 0.06), g.lineTo(w * 0.68, h / 2), g.lineTo(w * 0.47, h * 0.94), g.fill(), says(g, 'SMART', w * 0.47, h * 0.52, w * 0.26, 'plain', h * 0.24, '#4a3413', 800);
}
const vents = (g, w, h) => { ground(g, w, h, '#2e2b29'); (g.fillStyle = '#171514'); for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 4); };

const WHITE = 0xe0ddd6, SAND = 0xcbb58f, BLACK = 0x2d2b2a;
const slab = {
  name: 'panepistimiou-h3 slab', at: AT, seed: 23322, levels: 8, gf: 6.4, fh: 3.1, back: 0, first: 1, paint: 0xbdb7ac, slab: [0.2, WHITE],
  ring: [[5.7, -9, 2], [1.7, -14.8, 2], [-4.3, -10.8, 2], [-0.4, -5, 0], [-6.5, -0.9, 2], [-7.6, -2.5, 2], [-10.8, -0.3, 2], [-6.1, 6.7, 2], [-20.4, 16.2, 2], [-34.7, -4.6, 2], [-40.9, -14.2, 2], [-27, -23.6, 2], [-24.2, -19.2, 2], [-21.7, -20.8, 2], [-19.3, -17.3, 2], [-12.5, -21.9, 2], [-19, -31.9, 0], [-1.4, -43.7, 1], [16.9, -16.5, 0]],
  frames: { F: { wall: 17 }, A: { wall: 17, from: [0, -5], to: [32.78, -5] }, L: { wall: 17, from: [0, 0], to: [0, -5] }, R: { wall: 17, from: [32.78, -5], to: [32.78, 0] } },
  storeys: { 17: [[32.78, 'blind']] },
  plain: [['A', 0, null, -0.8, 6.4, 0, BLACK], ['L', 0, null, -0.8, 6.4, 0, 0xd9cdbf], ['R', 0, null, -0.8, 6.4, 0, 0xe3b995]],
  panes: [
    ...five.flatMap((b) => [0, 1, 2, 3, 4, 5, 6].map((k) => ['F', RIB(b) + 0.55, RIB(b) + 6.4, 6.45 + 3.1 * k, (k === 6 ? 7.75 : 8.2) + 3.1 * k, 0.04, BIG, OFFICE, 4, k + 1])),
    ['A', 0.4, 4.1, 0, 3, 0.05, BIG, CAFE, 2], ['A', 4.4, 7, 0.1, 3, 0.05, BIG, SMALL, 2], ['A', 7.4, 10, 0.2, 2.8, 0.05, BIG, SMALL], ['A', 10.3, 13.2, 0, 2.9, 0.05, BIG, CAFE, 2], ['A', 19.4, 29.3, 0.1, 3.2, 0.05, BIG, SMALL, 4], ['A', 19.4, 29.3, 4.15, 4.6, 0.05, BIG, OFFICE, 4],
  ],
  boxes: [
    ...[...five, 5].flatMap((k) => [['F', RIB(k), RIB(k) + 0.5, 5.3, 28.9, 0, 0.9, WHITE], ['F', RIB(k), RIB(k) + 0.5, 5.2, 5.94, -4.95, 0, SAND]]),
    ...five.flatMap((b) => [1, 2, 3].map((k) => ['F', RIB(b) + 0.5 + 1.485 * k - 0.05, RIB(b) + 0.5 + 1.485 * k + 0.05, 6.4, 26.4, 0.02, 0.24, 0x4b403a])),
    ['F', 0, 32.78, 5.95, 6.42, -0.3, 0.12, SAND], ['F', 0, 32.78, 26.4, 28.3, 0, 0.55, 0xd9d8d2],
    ['A', 13.3, 13.65, -0.8, 5.9, 0, 0.2, 0x3a3837], ['A', 18, 19.1, -0.8, 5.9, 0, 0.2, 0x3a3837], ['A', 19.2, 29.5, 4.62, 4.8, 0, 0.12, 0xbdbab3], ['A', 7.25, 10.1, 2.8, 3.05, 0, 0.16, 0xe4e1db],
    ['F', 5.9, 6.5, 0.15, 1.3, 2, 2.5, 0xd9a91c], ['F', 6.65, 7.25, 0.15, 1.3, 2, 2.5, 0xd9a91c],
    ['F', 0.3, 13, -0.2, 0.18, 5.15, 6.6, 0x7d3f3a], ['F', 17.2, 25.5, -0.2, 0.18, 5.15, 6.6, 0x7d3f3a],
  ],
  floors: [['F', [[0, 0], [32.78, 0], [32.78, -5.05], [0, -5.05]], 5.95, false, SAND]],
  hedges: [['F', 0.7, 12.6, 5.9, 1.1], ['F', 17.6, 25.1, 5.9, 1.1]],
  boards: [
    ...five.flatMap((b) => [0, 1, 2, 3, 4, 5].map((k) => ['F', RIB(b) + 0.52, RIB(b) + 6.42, 8.2 + 3.1 * k, 9.52 + 3.1 * k, 0.07, 'rust'])),
    ['A', 0.3, 4.1, 3.1, 4.05, 0.12, 'smart', 0.15], ['A', 4.3, 7.1, 3.1, 4.05, 0.12, 'optics', 0.2], ['A', 7.25, 10.1, 3.1, 4.1, 0.16, 'styl', 0.4], ['A', 10.2, 13.25, 3, 4.1, 0.14, 'coffee', 0.3],
    ['A', 13.65, 18, 0, 4.1, 0.05, 'passage', 0.25], ['A', 13.65, 18, 4.3, 5.6, 0.1, 'stoa', 0.1], ['A', 19.2, 29.5, 3.25, 4.12, 0.14, 'cosmote', 0.5], ['A', 0.3, 13.2, 4.4, 5.5, 0.05, 'vents'], ['A', 19.2, 32.5, 4.9, 5.8, 0.05, 'vents'],
  ],
  pictures: { rust: [300, 68, rust], stoa, passage: [350, 330, passage], cosmote: [690, 58, cosmote], coffee: [310, 112, coffee], styl: [290, 100, styl], optics, smart: [300, 75, smart], vents: [128, 64, vents] },
  glows: [['A', 11.7, 1.4, 3.2, 2.6, 1.9, 1.3], ['A', 24.3, 1.4, 6, 2.6, 1.9, 1.3], ['A', 15.8, 1.4, 3, 2.6, 1.6, 1]],
  street: [['clear', 'F', 9.6, 7, 1.8, 'tree'], ['clear', 'F', 6.2, 7, 1.8, 'tree'], ['clear', 'F', 25.3, 7.1, 1.8, 'tree'], ['plane', 'F', 3.6, 3.9, 0.7], ['plane', 'F', 11.4, 4, 0.7], ['kiosk', 'F', 29.4, 2, 2.8], ['scooter', 'F', 15, 5.6], ['scooter', 'F', 17.6, 0.7]],
};

const shutter = (g, w, h) => { ground(g, w, h, '#8f8b84'); (g.fillStyle = '#69655f'); for (let y = 3; y < h; y += 6) g.fillRect(0, y, w, 2); (g.fillStyle = 'rgba(60,45,35,.18)'), g.fillRect(0, h * 0.8, w, h * 0.2); };
const bank = (g, w, h) => { ground(g, w, h, '#252845'); says(g, 'EUROBANK', w * 0.45, h * 0.55, w * 0.7, 'plain', h * 0.46, '#e6e6ea', 800); (g.strokeStyle = '#c8323c'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.92, h * 0.5, h * 0.24, 0, 7), g.stroke(); };
/** The shut iron door in its stone frame: scrollwork behind glass, a bare panel above. */
function gate(g, w, h) {
  ground(g, w, h, '#cfc5b8'); (g.fillStyle = '#b3a99d'), g.fillRect(w * 0.04, h * 0.03, w * 0.92, h * 0.08), (g.fillStyle = '#beb4a8'), g.fillRect(w * 0.1, h * 0.14, w * 0.8, h * 0.26);
  (g.fillStyle = '#ddd5ca'), g.fillRect(w * 0.16, h * 0.42, w * 0.68, h * 0.58), (g.fillStyle = '#4d4a47'), g.fillRect(w * 0.22, h * 0.45, w * 0.56, h * 0.42), (g.strokeStyle = '#b9b2a8'), (g.lineWidth = 1.6);
  for (let y = h * 0.47; y < h * 0.86; y += 13) for (let x = w * 0.25; x < w * 0.77; x += 13) g.beginPath(), g.arc(x, y, 5, 0, 7), g.stroke();
  (g.fillStyle = '#b9b2a8'), g.fillRect(w * 0.485, h * 0.44, w * 0.03, h * 0.55), g.fillRect(w * 0.22, h * 0.87, w * 0.56, h * 0.12), (g.fillStyle = '#5d3a2c'), g.fillRect(w * 0.26, h * 0.68, w * 0.16, h * 0.03);
}
const bolts = (g, w, h) => { ground(g, w, h, '#ddd3c7'); for (let k = 0; k < 6; k++) (g.fillStyle = '#6f675f'), g.beginPath(), g.arc(w / 2, h * (0.08 + 0.165 * k), w * 0.2, 0, 7), g.fill(), (g.fillStyle = '#a89f95'), g.beginPath(), g.arc(w * 0.45, h * (0.075 + 0.165 * k), w * 0.1, 0, 7), g.fill(); };
const books = (g, w, h) => { ground(g, w, h, '#b9761c'); says(g, 'BOOKS+', w * 0.52, h * 0.54, w * 0.42, 'plain', h * 1.05, '#f7f3ea', 800); };
function strip(g, w, h) { ground(g, w, h, '#7e2430'); const r = dice(9); for (let k = 0; k < 9; k++) (g.fillStyle = ['#e9e3d8', '#5e9aa8', '#d8a7a0'][k % 3]), g.fillRect(w * (0.18 + 0.1 * r()), h * (0.1 + 0.035 * k), w * 0.55, h * 0.022); (g.fillStyle = '#d9a35c'); for (let k = 0; k < 5; k++) g.fillRect(w * 0.25, h * (0.62 + 0.05 * k), w * 0.5, 4); }
const small = (g, w, h) => { ground(g, w, h, '#ece8e1'); (g.fillStyle = '#d2432f'), g.save(), g.translate(w * 0.2, h / 2), g.rotate(0.5), g.fillRect(-h * 0.2, -h * 0.2, h * 0.4, h * 0.4), g.restore(), (g.fillStyle = '#a9a39b'), g.fillRect(w * 0.38, h * 0.4, w * 0.5, h * 0.2); };
/** Tags without a word in them. The ground is the paint of the wall, for pictures have no holes. */
function tags(g, w, h) {
  ground(g, w, h, '#eadfd4'); const r = dice(31); g.translate(0, h * 0.4), (h *= 0.55);
  for (const [x, y, s, col, thick] of [[0.62, 0.12, 0.09, '#2b2a2c', 3], [0.6, 0.34, 0.07, '#3b393c', 2.5], [0.42, 0.52, 0.1, '#5c3f5f', 4], [0.28, 0.76, 0.17, '#6a4a70', 6], [0.8, 0.74, 0.07, '#3a3838', 2]]) {
    (g.strokeStyle = col), (g.lineWidth = thick), g.beginPath(), g.moveTo(w * (x - 0.2), h * y); for (let k = 0; k < 9; k++) g.quadraticCurveTo(w * (x - 0.2 + 0.05 * k), h * (y + s * (r() * 2 - 1)), w * (x - 0.17 + 0.05 * k), h * (y + s * (r() - 0.5))); g.stroke();
  }
}
const balusters = (g, w, h) => { ground(g, w, h, '#d8c48e'); (g.fillStyle = '#6d5f40'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.08 + 0.235 * k), h * 0.2, w * 0.14, h * 0.6); };

const OCHRE = 0xd6c18a, TRIM = 0xc9b27a, BASE = 0xeadfd4, NAVY = 0x252845, LEDGE = 0xb5a490;
/** One front of the palace above its base: columns of windows between pilasters. n = how many, from u on, step apart. */
const palace = (F, long, n, from, step) => {
  const at = [...Array(n).keys()].map((k) => from + step * k), rows = [[8.2, 10.3, 1], [11.9, 14, 2], [15.4, 17.4, 3], [19.7, 20.9, 4]];
  return {
    panes: at.flatMap((u) => rows.map(([a, z, s]) => [F, u - 0.65, u + 0.65, a, z, 0.04, BIG, OFFICE, 2, s])),
    boxes: [
      ...at.flatMap((u, k) => rows.slice(0, 3).flatMap(([a, z], s) => [[F, u - 0.65, u + 0.65, z - [0.6, 0.9, 0.75][(k + s) % 3], z, 0.05, 0.11, 0x4f3d31], ...((k * 5 + s * 3) % 4 === 0 ? [[F, u - 0.1, u + 0.65, a, a + 0.5, 0.05, 0.42, 0xd9d6cd]] : [])])),
      ...[...at, from + step * n].map((u) => [F, u - step / 2 - 0.4, u - step / 2 + 0.4, 7.5, 17.6, 0, 0.22, OCHRE]),
      [F, 0, long, 7, 7.45, 0, 0.3, 0xd9cfbf], [F, 0, long, 17.6, 18.05, 0, 0.4, TRIM], [F, -0.2, long, 18.05, 18.45, 0, 1.2, TRIM], [F, 0, long, 21.6, 22.15, 0, 0.35, TRIM],
    ],
    boards: at.flatMap((u) => [7.55, 14.75].map((y) => [F, u - 0.65, u + 0.65, y, y + 0.55, 0.06, 'balusters'])),
  };
};
const north = palace('Y', 43.29, 13, 3.7, 2.96), side = palace('Z', 20.77, 6, 3.1, 2.92);
const SHUT = [[3.9, 6.1], [7.2, 9.1], [9.9, 11.8], [12.5, 14.6], [15.4, 17.5]];
const yellow = {
  name: 'panepistimiou-h3 yellow', at: AT, seed: 23321, levels: 5, gf: 7.2, fh: 3.7, back: 0, first: 1, paint: OCHRE, slab: [0.2, TRIM], worn: 0.2,
  ring: [[-5.2, -1.8, 0], [16.9, -16.5, 1], [29, 1.45, 1], [41.1, 19.4, 1], [23.8, 30.9, 0], [14.2, 16.6, 0], [-2.7, 27.9, 0], [-8.8, 18.9, 2], [3.3, 10.8, 2], [1.1, 7.5, 2], [5.3, 4.7, 2], [1.6, -0.8, 2], [-2.6, 2, 2]],
  // The long front has a point of the ring in its middle, on the straight line: the test for floating things measures from the points of the ring, and 43 m is too long for it.
  frames: { Y: { wall: 2, from: [0, 0], to: [43.29, 0] }, Z: { wall: 3 } },
  storeys: { 1: [[21.65, 'blind']], 2: [[21.65, 'blind']], 3: [[20.77, 'blind']] },
  plain: [['Y', 0, null, -0.8, 7.2, 0, BASE, 0.12], ['Z', 0, null, -0.8, 7.2, 0, BASE, 0.12]],
  panes: [...north.panes, ...side.panes,
    ['Y', 30.2, 31.3, 0.2, 2.95, 0.05, BIG, SMALL], ['Y', 32.2, 36.9, 0.1, 3.05, 0.05, BIG, SMALL, 3], ['Y', 37.8, 38.9, 0.2, 2.95, 0.05, BIG, SMALL], ['Y', 30.2, 31.3, 3.95, 5.7, 0.05, BIG, SMALL, 1, 1], ['Y', 32.2, 36.9, 3.95, 5.7, 0.05, BIG, SMALL, 3, 1], ['Y', 37.8, 38.9, 3.95, 5.7, 0.05, BIG, SMALL, 1, 1]],
  boxes: [...north.boxes, ...side.boxes,
    ...[...SHUT, [18.9, 24.7]].map(([a, z]) => ['Y', a - 0.05, z + 0.05, 5.15, 5.8, 0, 0.22, NAVY]), ['Y', 21.7, 21.9, -0.8, 5.15, 0, 0.14, 0x77736c],
    ['Y', 26, 26.6, -0.8, 6, 0, 0.3, 0xddd3c7], ['Y', 28.5, 29.1, -0.8, 6, 0, 0.3, 0xddd3c7], ['Y', 25.8, 29.3, 6, 6.35, 0, 0.55, 0xcfc4b6], ['Y', 25.8, 29.3, -0.8, 0.17, 0, 0.6, 0xcfc4b6],
    ['Y', 30, 39.1, 5.8, 6.4, 0, 0.3, LEDGE], ['Y', 30.1, 31.35, 3.65, 3.92, 0, 0.28, LEDGE], ['Y', 32.1, 37, 3.65, 3.92, 0, 0.28, LEDGE], ['Y', 37.7, 39, 3.65, 3.92, 0, 0.28, LEDGE],
    ['Y', 9.5, 17.7, -0.2, 0.18, 5.15, 6.6, 0x7d3f3a], ['Y', 19.1, 25.4, -0.2, 0.18, 5.15, 6.6, 0x7d3f3a]],
  hedges: [['Y', 9.9, 17.4, 5.9, 1.1], ['Y', 19.5, 25.1, 5.9, 1.1]],
  boards: [...north.boards, ...side.boards,
    ...SHUT.map(([a, z]) => ['Y', a, z, 0, 5.15, 0.05, 'shutter']), ['Y', 18.9, 21.7, 0, 5.15, 0.05, 'shutter'], ['Y', 21.9, 24.7, 0, 5.15, 0.05, 'shutter'],
    ['Y', 9.95, 11.75, 5.27, 5.68, 0.25, 'bank', 0.1], ['Y', 20.8, 22.8, 5.25, 5.7, 0.25, 'bank', 0.1],
    ['Y', 26.6, 28.5, 0.17, 6, 0.05, 'gate'], ['Y', 26.12, 26.48, 0.3, 5.8, 0.33, 'bolts'], ['Y', 28.62, 28.98, 0.3, 5.8, 0.33, 'bolts'],
    ['Y', 32.2, 36.9, 3.12, 3.6, 0.12, 'books', 0.3], ['Y', 31.4, 32.1, 0, 3.6, 0.1, 'strip'], ['Y', 37, 37.7, 0, 3.6, 0.1, 'strip'], ['Y', 30.2, 31.35, 3.05, 3.55, 0.12, 'small', 0.2], ['Y', 37.75, 38.9, 3.05, 3.55, 0.12, 'small', 0.2],
    ['Y', 39.15, 43.25, 0, 6.95, 0.04, 'tags']],
  pictures: { shutter: [120, 300, shutter], bank: [220, 50, bank], gate: [190, 560, gate], bolts: [30, 440, bolts], books: [470, 48, books], strip: [60, 300, strip], small: [115, 50, small], tags: [260, 440, tags], balusters: [80, 34, balusters] },
  glows: [['Y', 34.5, 1.3, 5, 2.8, 2, 1.2]],
  street: [['clear', 'Y', 2.1, 6.9, 1.8, 'tree'], ['clear', 'Y', 40.1, 6.9, 1.8, 'tree'], ['plane', 'Y', 13.5, 3.4, 0.7], ['plane', 'Y', 23.4, 3.3, 0.7], ['plane', 'Y', 36.4, 3.4, 0.7], ['kiosk', 'Y', 6.5, 4.4, 2.8], ['bush', 'Y', 18.4, 5.9], ['cabinet', 'Y', 41.6, 0.7]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_24': { 23322: slab, 23321: yellow } };
