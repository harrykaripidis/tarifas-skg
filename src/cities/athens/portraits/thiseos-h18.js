// Θησέως, the red motorcycle shop. Mapillary 762511278151454, 1577411949345533 and 160281249943275 (August 2022).
// The photographs were taken some 4 m further from the wall than their positions say (two of them cross there): lengths are corrected for it and stretched to the wall of the map.
import { DOOR, WINDOW, ground, says } from './draw.js';

const AT = [-1909, 1435];
const RED = 0xa3121a, OLIVE = 0xb5a888, WHITE = 0xe2ddd0, GREY = 0x62625f;
const GF = 4.7, FH = 3.1, OUT = 1.3, A = 1.1, Z = 16.7;
const floor = (k) => GF + FH * (k - 1);

function shutter(g, w, h) {
  ground(g, w, h, '#520d15');
  for (let y = 0; y < h; y += 6) (g.fillStyle = '#39080f'), g.fillRect(0, y, w, 2), (g.fillStyle = 'rgba(255,170,170,.07)'), g.fillRect(0, y + 3, w, 1);
  for (let y = h * 0.53; y < h * 0.65; y += 6) (g.fillStyle = '#232f4e'), g.fillRect(0, y + 1, w, 4.5);
  (g.fillStyle = '#3f0a11'), g.fillRect(0, h - 6, w, 6);
}
const diamond = (g, x, y, a, b, size) => {
  (g.fillStyle = '#4aa3b0'), g.beginPath(), g.moveTo(x - a, y), g.lineTo(x, y - b), g.lineTo(x + a, y), g.lineTo(x, y + b), g.fill();
  (g.strokeStyle = '#1f5f74'), (g.lineWidth = 3), g.stroke(), says(g, 'STELPET', x, y, a * 1.5, 'plain', size, '#b3161f', 800);
};
function big(g, w, h) {
  ground(g, w, h, '#983134'), says(g, 'ΑΝΤΑΛΛΑΚΤΙΚΑ · ΑΞΕΣΟΥΑΡ ΜΟΤΟ', w / 2, h * 0.09, w * 0.8, 'plain', h * 0.1, '#8b3440');
  diamond(g, w * 0.5, h * 0.53, w * 0.25, h * 0.38, h * 0.3), says(g, 'ACCESSORIES & MOTO PARTS', w * 0.5, h * 0.73, w * 0.2, 'plain', h * 0.06, '#e6dcc8');
  says(g, 'www.stelpet.gr', w * 0.15, h * 0.7, w * 0.24, 'plain', h * 0.1, '#e8cf9c'), says(g, 'www.kranos.gr', w * 0.15, h * 0.85, w * 0.24, 'plain', h * 0.1, '#e8cf9c'), says(g, 'stelpet.gr', w * 0.88, h * 0.82, w * 0.18, 'plain', h * 0.1, '#e8cf9c');
}
function small(g, w, h) {
  ground(g, w, h, '#b8272f'), says(g, 'ΑΞΕΣΟΥΑΡ & ΑΝΤΑΛΛΑΚΤΙΚΑ ΜΟΤΟ', w / 2, h * 0.1, w * 0.92, 'plain', h * 0.09, '#f0dcd2');
  diamond(g, w / 2, h * 0.47, w * 0.4, h * 0.28, h * 0.18), says(g, 'www.stelpet.gr', w / 2, h * 0.9, w * 0.85, 'plain', h * 0.11, '#f3ece4');
}
function shop(g, w, h) {
  ground(g, w, h, '#c3232b'), says(g, 'Το Νο1 e-shop Αξεσουάρ & Ανταλλακτικών ΜΟΤΟ', w / 2, h * 0.19, w * 0.94, 'plain', h * 0.17, '#f6eee8');
  says(g, 'www.stelpet.gr', w / 2, h * 0.62, w * 0.94, 'plain', h * 0.52, '#fbf7f2', 800);
}
/** Brands side by side: [back, colour, word]; where the word cannot be read for certain there is only a mark. */
const brands = (list) => (g, w, h) => {
  ground(g, w, h, '#c3232b'); const b = w / list.length;
  list.forEach(([back, col, word], k) => {
    const x = k * b, m = x + b / 2; (g.fillStyle = back), g.fillRect(x + 2, h * 0.07, b - 4, h * 0.86), (g.fillStyle = col), (g.strokeStyle = col), (g.lineWidth = h * 0.07);
    if (word) says(g, word, m, h * 0.62, b * 0.86, 'plain', h * 0.24, col, 800), g.fillRect(m - b * 0.12, h * 0.26, b * 0.24, h * 0.12);
    else if (k % 3 === 0) g.beginPath(), g.arc(m, h * 0.46, h * 0.24, 0, 7), g.stroke(), g.fillRect(m - b * 0.2, h * 0.43, b * 0.4, h * 0.1);
    else if (k % 3 === 2) g.beginPath(), g.moveTo(m - b * 0.28, h * 0.3), g.lineTo(m + b * 0.28, h * 0.6), g.moveTo(m + b * 0.28, h * 0.3), g.lineTo(m - b * 0.28, h * 0.6), g.stroke();
    else g.beginPath(), g.moveTo(m - b * 0.28, h * 0.28), g.lineTo(m, h * 0.68), g.lineTo(m + b * 0.28, h * 0.28), g.stroke(), g.fillRect(m - b * 0.3, h * 0.74, b * 0.6, h * 0.06);
  });
};
function barred(g, w, h) {
  ground(g, w, h, '#e4e1d8'), (g.fillStyle = '#34383a'), g.fillRect(w * 0.06, h * 0.05, w * 0.88, h * 0.9), (g.fillStyle = '#e4e1d8');
  for (let k = 1; k < 10; k++) g.fillRect(w * (0.06 + 0.088 * k) - 2, h * 0.05, 4, h * 0.9);
  for (const y of [0.3, 0.5, 0.72]) g.fillRect(w * 0.06, h * y, w * 0.88, 4);
}
function fan(g, w, h) { ground(g, w, h, '#d3d1c8'), (g.fillStyle = '#55595a'), g.beginPath(), g.arc(w * 0.42, h * 0.5, h * 0.4, 0, 7), g.fill(), (g.strokeStyle = '#a9aba6'), (g.lineWidth = 2), g.beginPath(), g.arc(w * 0.42, h * 0.5, h * 0.25, 0, 7), g.stroke(); }
function physio(g, w, h) {
  ground(g, w, h, '#e3e6ea'), (g.strokeStyle = '#2c4a8c'), (g.lineWidth = h * 0.1), g.beginPath(), g.moveTo(w * 0.05, h * 0.25), g.lineTo(w * 0.15, h * 0.75), g.moveTo(w * 0.15, h * 0.25), g.lineTo(w * 0.05, h * 0.75), g.stroke();
  says(g, 'ΚΕΝΤΡΟ', w * 0.6, h * 0.2, w * 0.4, 'plain', h * 0.24, '#33456f'), says(g, 'ΦΥΣΙΚΟΘΕΡΑΠΕΙΑΣ', w * 0.6, h * 0.55, w * 0.74, 'plain', h * 0.36, '#263a6b', 800), (g.fillStyle = '#6b7690'), g.fillRect(w * 0.36, h * 0.8, w * 0.48, h * 0.07);
}

const bays = [[1.1, 3.8, 1.8, 3.3], [5.2, 7.7, 5.6, 7.1], [9.4, 12, 9.8, 11.4], [14, 16.7, 14.4, 16]];
const cool = [[1, 4.2], [1, 12.6], [2, 8.2], [2, 12.1], [2, 13.1], [3, 4.4], [3, 8.3], [4, 12.5]];
const red = {
  name: 'thiseos-h18 red', at: AT, seed: 12852, levels: 6, gf: GF, fh: FH, back: 1, first: 1, paint: OLIVE, slab: [0.2, WHITE], worn: 0.2,
  ring: [[-14.7, -12.2, 2], [-1.9, -15.5, 0], [3, -0.6, 1], [-14.3, 4.5, 1], [-14.6, 0.4, 0]],
  frames: { N: { wall: 2 }, L: { wall: 3 }, west: { wall: 2, from: [0, 1.5], to: [0, 3.3] }, east: { wall: 2, from: [0.1, 3.3], to: [0.1, 1.5] } },
  storeys: { 2: [[18.04, 'blind']], 3: [[4.11, 'blind']] },
  plain: [['N', 0, 13.9, -0.8, GF, 0, RED], ['N', 13.9, null, -0.8, GF, 0, WHITE], ['L', 0, null, -0.8, GF, 0, RED], ...bays.map(([a, z]) => ['N', a, z, GF, floor(5) - 0.2, 0.02, WHITE])],
  panes: [['N', 14.5, 16.6, 0.5, 2.95, 0.05, DOOR], ...[2, 3, 4].flatMap((k) => bays.map(([, , a, z]) => ['N', a, z, floor(k) + 0.02, floor(k) + 2.35, 0.05, WINDOW, 0, 1, k]))],
  boxes: [
    ...[[0, 0.25], [4.5, 4.9], [9.35, 9.8], [13.65, 13.95]].map(([a, z]) => ['N', a, z, -0.8, 4.1, 0, 0.16, RED]), ['N', 0, 13.95, 4.05, GF - 0.1, 0, 0.18, RED],
    ['L', 0, 0.4, -0.8, 4.1, 0, 0.14, RED], ['L', 3.8, 4.1, -0.8, 4.1, 0, 0.14, RED],
    ['N', 17.45, 18.04, -0.8, GF - 0.1, 0, 0.2, WHITE], ['N', 14.2, 17, 3.1, 3.25, 0, 0.35, WHITE],
    ['N', 13.98, 17.44, -0.4, 0.16, 0, 1.5, 0xc9c4b8], ['N', 13.98, 17.44, 0.16, 0.32, 0, 1.15, 0xc9c4b8], ['N', 13.98, 17.44, 0.32, 0.48, 0, 0.8, 0xc9c4b8],
    ['N', -0.5, 18, GF - 0.12, GF + 0.16, 0, 1.42, WHITE], ['L', 0, 4.1, GF - 0.11, GF + 0.15, 0, 0.5, WHITE],
    ['N', 0.9, 16.85, GF + 0.17, GF + 1.35, OUT, OUT + 0.06, 0x8e2028],
    ...[2, 3, 4, 5].flatMap((k) => [['N', A, Z, floor(k) - 0.22, floor(k), 0, OUT, WHITE], ['N', A + 0.04, Z - 0.04, floor(k), floor(k) + 0.9, OUT - 0.05, OUT - 0.01, GREY], ['N', A, A + 0.04, floor(k), floor(k) + 0.9, 0, OUT, GREY], ['N', Z - 0.04, Z, floor(k), floor(k) + 0.9, 0, OUT, GREY]]),
    ['N', 4.3, 10.5, 3.05, 4.5, 0.85, 1.05, 0xa63d40],
    ...cool.map(([k, u]) => ['N', u, u + 0.85, floor(k) + 1.65, floor(k) + 2.25, 0.02, 0.36, 0xd3d1c8]),
    ['N', 5.55, 7.15, floor(3) + 1, floor(3) + 2.38, 0.02, 0.09, 0x6b5144], ['N', 9.75, 11.45, floor(4) + 0.9, floor(4) + 2.38, 0.02, 0.09, 0x6b5144],
    ['N', -0.1, 0.1, -0.4, 4.4, 3.3, 3.5, 0x6d6f6e], ['west', 0, 1.8, 2.9, 4.35, -0.1, 0, 0x8e2028],
  ],
  cloths: [['N', 9.4, 12.95, floor(4) - 0.25, 1.45, 1.75, 0xd0935a], ['N', 13.1, 16.6, floor(4) - 0.25, 1.45, 1.75, 0xd0935a]],
  boards: [
    ['N', 0.25, 4.5, 0, 4.05, 0.06, 'shutter'], ['N', 4.9, 9.35, 0, 4.05, 0.06, 'shutter'], ['N', 9.8, 13.65, 0, 4.05, 0.06, 'shutter'], ['L', 0.4, 3.8, 0, 4.05, 0.06, 'shutter'],
    ['N', 0.9, 4.5, GF + 0.17, GF + 1.35, OUT + 0.09, 'left'], ['N', 4.5, 9.7, GF + 0.17, GF + 1.35, OUT + 0.09, 'shop'], ['N', 9.7, 16.85, GF + 0.17, GF + 1.35, OUT + 0.09, 'right'],
    ['N', 4.3, 10.5, 3.05, 4.5, 1.08, 'big'], ['N', 5.7, 10.1, floor(2) + 0.02, floor(2) + 1.12, OUT + 0.05, 'physio'],
    ['west', 0, 1.8, 2.9, 4.35, 0.03, 'small'], ['east', 0, 1.8, 2.9, 4.35, 0.03, 'small'],
    ...bays.map(([, , a, z]) => ['N', a, z, GF + 0.2, GF + 2.4, 0.06, 'barred']), ...cool.map(([k, u]) => ['N', u, u + 0.85, floor(k) + 1.65, floor(k) + 2.25, 0.39, 'fan']),
  ],
  pictures: {
    shutter: [260, 240, shutter], big: [620, 145, big], small: [200, 160, small], shop: [540, 122, shop], barred: [120, 170, barred], fan: [64, 46, fan], physio: [400, 100, physio],
    left: [380, 124, brands([['#ecebe6', '#1c1c1e', 'AXXIS'], ['#1d1b1f', '#c9303a'], ['#ecebe6', '#1c1c1e', 'chaft'], ['#1d1b1f', '#e8e4de'], ['#ecebe6', '#b8272f']])],
    right: [690, 114, brands([['#1d1b1f', '#ecebe6', 'KOVIX'], ['#ecebe6', '#a3262d'], ['#c3232b', '#22191b'], ['#ecebe6', '#2a2a2c', 'print'], ['#c3232b', '#f3ece4', 'ASPIRA'], ['#ecebe6', '#c3232b'], ['#1d1b1f', '#d9702c'], ['#ecebe6', '#1c1c1e', 'HARISSON']])],
  },
  street: [['palm', 'N', 17.5, 15.8, 0.8], ['palm', 'N', 9.5, 15.8, 0.8], ...[3.2, 5.6, 7, 9.4, 10.6].map((u) => ['scooter', 'N', u, 2.7])],
};

export const PORTRAITS = { '10_32': { 12852: red } };
