// Σόλωνος, the flats with the arcade between Σίνα and Ομήρου. Mapillary 1949691005238425 and 1134557420719608 (April 2022), 663672888241416 (August 2022).
// The ochre car park is NOT this house: it fills the gap in the map south-west of it, where the map has no house. The photographs put the marble corner pillar on the corner of 8176.
import { BIG, DOOR, PHARMACY, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [182, -541];
const PLASTER = 0xdccfb9, SLAB = 0xe0d6c3, MARBLE = 0x77746f, WHITE = 0xdcd9d0;

function shutters(g, w, h) {
  ground(g, w, h, '#57504b'); (g.fillStyle = '#3e3936'); for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 3);
  (g.fillStyle = '#8d8578'); for (const x of [0, 0.33, 0.66, 0.985]) g.fillRect(w * x, 0, w * 0.018, h);
  (g.strokeStyle = 'rgba(205,200,190,.35)'), (g.lineWidth = 2); for (const x of [0.48]) { g.beginPath(), g.moveTo(w * x, h * 0.72); for (let k = 1; k < 8; k++) g.lineTo(w * (x + 0.017 * k), h * (0.72 + (k % 2 ? -0.07 : 0.05))); g.stroke(); }
}
function post(g, w, h) {
  ground(g, w, h, '#1c3f86'), says(g, 'Ελληνικά Ταχυδρομεία', w * 0.36, h * 0.54, w * 0.62, 'plain', h * 0.5, '#e9edf3');
  (g.fillStyle = '#f0b429'), g.fillRect(w * 0.86, h * 0.14, h * 0.72, h * 0.72);
}
function chemist(g, w, h) {
  ground(g, w, h, '#e6e8e2'), (g.fillStyle = '#2f8a4c'), g.fillRect(w * 0.18, h * 0.62, w * 0.82, h * 0.38);
  (g.fillStyle = '#d9532c'); for (const [x, y] of [[0.05, 0.3], [0.1, 0.5], [0.05, 0.7], [0.13, 0.22], [0.13, 0.78]]) g.beginPath(), g.arc(w * x, h * y, h * 0.11, 0, 7), g.fill();
  says(g, 'φαρμακείο', w * 0.44, h * 0.33, w * 0.42, 'plain', h * 0.44, '#d9532c'), (g.fillStyle = 'rgba(240,245,240,.8)'), g.fillRect(w * 0.24, h * 0.78, w * 0.66, h * 0.06);
}
function cross(g, w, h) {
  ground(g, w, h, '#0d1512'), (g.fillStyle = '#35e07a');
  for (const y of [0.2, 0.8]) g.fillRect(w * 0.4, h * (y - 0.15), w * 0.2, h * 0.3), g.fillRect(w * 0.18, h * (y - 0.055), w * 0.64, h * 0.11);
  says(g, 'PHARMACY', w / 2, h * 0.5, w * 0.92, 'plain', h * 0.13, '#35e07a');
}
// The name on it cannot be read for certain
const hanging = (g, w, h) => { ground(g, w, h, '#17181a'); (g.fillStyle = '#dcdcd8'), g.beginPath(), g.ellipse(w / 2, h * 0.3, w * 0.09, h * 0.1, 0, 0, 7), g.fill(); for (let k = 0; k < 9; k++) g.fillRect(w * (0.14 + 0.082 * k), h * 0.52, w * 0.05, h * 0.13); g.fillRect(w * 0.3, h * 0.75, w * 0.4, h * 0.05); };
const marble = (notes) => (g, w, h) => {
  ground(g, w, h, '#73757a'); let s = 7 + notes; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 26; k++) (g.strokeStyle = k % 2 ? 'rgba(200,198,192,.35)' : 'rgba(50,48,46,.35)'), (g.lineWidth = 1 + 3 * r()), g.beginPath(), g.moveTo(w * r(), h * r()), g.lineTo(w * r(), h * r()), g.stroke();
  (g.fillStyle = 'rgba(45,43,41,.6)'); for (const y of [0.3, 0.6]) g.fillRect(0, h * y, w, 2);
  for (let k = 0; k < notes; k++) { const x = w * (0.1 + 0.3 * r()), y = h * (0.5 + 0.09 * k); (g.fillStyle = ['#e4e1d8', '#d8b23a', '#d5d9dc'][k % 3]), g.fillRect(x, y, w * 0.5, h * 0.07), (g.fillStyle = '#6a6762'); for (let j = 1; j < 4; j++) g.fillRect(x + 4, y + h * 0.017 * j, w * 0.38, 2); }
};

const Y = [0, 1, 2, 3].map((k) => 5.2 + 3.1 * k);
const pillars = [[0, 0.85], [3.5, 4.3], [7.1, 7.9], [12.2, 13], [15.6, 16.4], [18.85, 19.58]];
const flats = {
  name: 'solonos-h1 arcade', at: AT, seed: 8176, levels: 5, gf: 5.2, fh: 3.1, back: 0, first: 1, sun: true, paint: PLASTER, slab: [0.24, SLAB], worn: 0.3,
  flats: { rail: 'bars', iron: WHITE, cloth: false },
  ring: [[10.1, -18.1, 0], [17.2, -7.4, 2], [13.7, -5.1, 2], [17.4, 0.5, 0], [5.6, 8.2, 1], [-5.2, -8.1, 1]],
  frames: { S: { wall: 4 }, W: { wall: 5 }, A: { wall: 4, from: [0, -3.4], to: [19.6, -3.4] }, end: { wall: 4, from: [19.58, -3.4], to: [19.58, 0] },
    c1: { wall: 4, from: [12.55, 0.1], to: [12.55, 1] }, c2: { wall: 4, from: [12.5, 1], to: [12.5, 0.1] }, h1: { wall: 4, from: [0.35, 0.1], to: [0.35, 1.2] }, h2: { wall: 4, from: [0.3, 1.2], to: [0.3, 0.1] } },
  storeys: { 4: [[3, 'blind'], [16.6, 'flats'], [19.6, 'blind']], 5: [[13.4, 'blind'], [16.4, 'flats'], [18.26, 'blind']] },
  plain: [['W', 0, 14.86, -0.8, 5.2, 0, 0xc4b49b], ['A', 0, null, -0.8, 5.2, 0, 0x6f675d], ['end', 0, null, -0.8, 5.2, 0, 0x8a8173]],
  panes: [
    ...Y.flatMap((y, k) => [['S', 0.8, 2.3, y + 1, y + 2.4, 0.04, WINDOW, 0, 1, k + 1], ['S', 17.3, 18.8, y + 1, y + 2.4, 0.04, WINDOW, 0, 1, k + 1]]),
    ['A', 9.2, 11.7, 0, 2.7, 0.05, DOOR], ['A', 12.3, 16.6, 0.1, 2.6, 0.05, BIG, PHARMACY, 2], ['A', 12.3, 16.6, 3.3, 4.5, 0.05, BIG, PHARMACY, 2], ['A', 17.1, 19.4, 0.1, 2.6, 0.05, BIG, SMALL],
  ],
  boxes: [
    ...pillars.map(([a, z]) => ['S', a, z, -0.8, 5.2, -0.8, -0.02, MARBLE]),
    ['S', 0, 19.6, 4.75, 5.2, -0.35, 0, PLASTER], ['W', 14.86, 18.26, 4.76, 5.2, -0.35, 0, PLASTER],
    ['W', 0, 14.86, -0.8, 0.7, 0, 0.05, 0x8c4a3c],
    ['S', -0.1, 19.6, 17.45, 17.75, 0, 0.5, SLAB], ['W', 0, 18.3, 17.46, 17.74, 0, 0.4, SLAB],
    ['A', 2.7, 3.9, -0.4, 1.35, 1.2, 2.1, 0x3c4a40], ['A', 1.2, 2.4, -0.4, 1.3, 1.2, 2.1, 0x8b8d8b], ['A', 4.5, 5.2, -0.4, 1.25, 0.1, 0.6, 0xe0a528],
  ],
  floors: [['S', [[0, 0], [19.6, 0], [19.6, -3.45], [0, -3.45]], 5.18, false, 0xb5a78f]],
  cloths: [['S', 3.2, 16.4, 17.4, 1.5, 0.5, 0xcfc8b8]],
  boards: [
    ...pillars.map(([a, z], k) => ['S', a + 0.01, z - 0.01, 0, 4.74, 0.01, k % 2 ? 'solonos-h1 marble a' : 'solonos-h1 marble b']),
    ['A', 2.7, 8.7, 0, 2.75, 0.06, 'solonos-h1 shutters'], ['A', 2.7, 8.7, 2.8, 3.4, 0.12, 'solonos-h1 post', 0.15],
    ['W', 10.6, 14.2, 0, 3, 0.07, 'solonos-h1 shutters'],
    ['A', 12.2, 16.7, 2.65, 3.25, 0.12, 'solonos-h1 chemist', 0.5], ['A', 16.95, 19.5, 2.65, 3.4, 0.12, 'solonos-h1 books', 0.1],
    ['c1', 0, 0.9, 3.5, 4.7, 0, 'solonos-h1 cross', 0.9], ['c2', 0, 0.9, 3.5, 4.7, 0, 'solonos-h1 cross', 0.9],
    ['h1', 0, 1.1, 3.9, 4.65, 0, 'solonos-h1 hanging', 0.1], ['h2', 0, 1.1, 3.9, 4.65, 0, 'solonos-h1 hanging', 0.1],
  ],
  pictures: {
    'solonos-h1 marble a': [80, 420, marble(1)], 'solonos-h1 marble b': [80, 420, marble(2)], 'solonos-h1 shutters': [540, 250, shutters], 'solonos-h1 post': [660, 66, post],
    'solonos-h1 chemist': [500, 66, chemist], 'solonos-h1 books': plate(300, 88, '#c9c0ac', [['ΕΚΔΟΣΕΙΣ', 0.52, 'slab', 40, '#4b443a']]), 'solonos-h1 cross': [110, 146, cross], 'solonos-h1 hanging': [130, 90, hanging],
  },
  street: [1.2, 3.8, 6.4, 9, 11.6, 14.2, 16.8].map((u) => ['bollard', 'S', u, 2]),
  glows: [['A', 14.4, 1.4, 3.4, 3, 2.3, 1.3]],
};

export const PORTRAITS = { '18_24': { 8176: flats } };
