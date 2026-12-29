// Εγνατία between Τάττη and Χαραλάμπους Κυπρίου, north side at Σωκράτους, measured on panoramas of 11 August and 4 May 2026 (mapillary 1079019788110510, 2282710275864222, 954118654127404, 26830749846537431, 2013063169245263, 4286126408199489).
import { BAKERY, BIG, CAFE, OFFICE, SMALL, ground, says } from './draw.js';

/** A sign of which only the colours are certain. */
const strokes = (w, h, back, ink) => [w, h, (g) => { ground(g, w, h, back), (g.fillStyle = ink); for (let k = 0; k < 3; k++) g.fillRect(w * (0.12 + 0.05 * k), h * (0.25 + 0.2 * k), w * (0.72 - 0.13 * k), h * 0.09); }];

// ---- the low stone house under tiles, behind its wall: the map has a block of flats here
const STONE = 0xbda988, EAVES = 4.7;
const stone = {
  name: 'egnatia-tatti-kypriou-n stone', at: [664, -137], seed: 14948, levels: 2, gf: 2.4, fh: EAVES - 2.4, back: 0, first: 9, paint: STONE, worn: 0.4, tiles: true,
  ring: [[-3.7, -21.8, 1], [4.5, -15.6, 1], [-4, -3.4, 1], [-12.1, -8.9, 2]], frames: { S: { wall: 2 }, E: { wall: 1 }, N: { wall: 0 } }, storeys: { 2: [[9.79, 'blind']], 1: [[14.88, 'blind']], 0: [[10.28, 'blind']] },
  plain: [['S', 0, null, -0.8, 2.4, 0, STONE], ['E', 0, null, -0.8, 2.4, 0, STONE], ['N', 0, null, -0.8, 2.4, 0, STONE]],
  boxes: [['S', -0.4, 9.9, -0.8, 1.05, 1.1, 1.4, 0xa79a84], ['S', -0.45, 9.95, 1.05, 1.15, 1.05, 1.45, 0xc4b9a4], ['S', 0, 9.79, EAVES - 0.12, EAVES + 0.06, 0, 0.4, 0xa8573a], ['E', 0, 14.88, EAVES - 0.12, EAVES + 0.06, 0, 0.4, 0xa8573a]],
  boards: [['S', 0, 9.79, 0, EAVES - 0.15, 0.03, 'masonry'], ['E', 0, 14.88, 0, EAVES - 0.15, 0.03, 'masonry'], ...[1.2, 4.4, 7.6].map((u) => ['S', u, u + 0.95, 2.7, 3.95, 0.06, 'window']), ...[2, 6.4, 10.8].map((u) => ['E', u, u + 0.95, 2.7, 3.95, 0.06, 'window']), ['S', 0.4, 9.6, -0.1, 0.98, 1.42, 'bills']],
  pictures: {
    masonry: [300, 140, (g, w, h) => { ground(g, w, h, '#bda988'); for (let y = 0, r = 0; y < h; y += 10, r++) for (let x = -(r % 3) * 8; x < w; x += 24) (g.fillStyle = ['#b39d7b', '#c6b494', '#a99373', '#bfa988'][(x * 7 + r * 5) & 3]), g.fillRect(x + 1, y + 1, 21, 8); }],
    window: [76, 100, (g, w, h) => { ground(g, w, h, '#e3dccb'), (g.fillStyle = '#3a2c26'), g.fillRect(12, 12, 52, 76), (g.fillStyle = '#7a3f30'), g.fillRect(35, 12, 6, 76), g.fillRect(12, 46, 52, 6); }],
    bills: [460, 54, (g, w, h) => { ground(g, w, h, '#958c7a'); for (let k = 0; k < 46; k++) (g.fillStyle = ['#cfc8b8', '#8d958f', '#b99c96', '#b4b8ac', '#7b756a'][(k * 7) % 5]), g.fillRect((k * 47) % w, 6 + ((k * 13) % 18), 18, 26); (g.strokeStyle = '#4a4744'), (g.lineWidth = 2); for (let k = 0; k < 30; k++) g.beginPath(), g.moveTo(8 + k * 15, 44 - (k % 4) * 5), g.lineTo(14 + k * 15, 14 + (k % 3) * 7), g.lineTo(20 + k * 15, 40 - (k % 5) * 4), g.stroke(); }],
  },
};
// ---- the white corner of Σωκράτους
const G2 = 4.1, F2 = 2.95, WHITE = 0xf1ece0;
const kodi = {
  name: 'egnatia-tatti-kypriou-n kodi', at: [664, -137], seed: 14128, levels: 8, gf: G2, fh: F2, back: 0, first: 1, paint: WHITE, slab: [0.24, 0xe9e4d8], flats: { rail: 'bars', iron: 0xcfcac0, cloth: 0xe0cfae },
  ring: [[21.9, -23.1, 0], [34.5, -14.6, 2], [30.4, -8.5, 2], [26.9, -10.7, 2], [23, -4.9, 0], [13.7, 9.9, 1], [4.3, 3.7, 1]], frames: { S: { wall: 5 }, W: { wall: 6 } }, storeys: { 5: [[3.9, 'flats'], [5.2, 'blind'], [10.4, 'flats'], [11.26, 'blind']], 6: [[9.5, 'flats'], [11, 'blind'], [20, 'flats'], [21.5, 'blind'], [30.4, 'flats'], [32.06, 'blind']] },
  plain: [['S', 0, null, -0.8, G2, 0, 0xcfc8b9], ['W', 0, null, -0.8, G2, 0, 0xd6d0c4]],
  panes: [['S', 0.6, 3.6, 0.2, 2.75, 0.05, BIG, BAKERY, 3], ['S', 4, 6.8, 0, 2.75, 0.05, BIG, BAKERY, 2], ['S', 7.9, 10.6, 0, 2.05, 0.05, BIG, SMALL, 3], ['W', 28, 31.5, 0.2, 2.75, 0.05, BIG, BAKERY, 2], ...[[23, 27.2, CAFE], [17.6, 22, SMALL], [12, 16.6, SMALL], [6.4, 11, OFFICE], [1, 5.4, SMALL]].map(([a, z, room]) => ['W', a, z, 0.2, 2.75, 0.05, BIG, room, 3])],
  boxes: [['S', 0, 7.4, 2.85, 3.75, 0, 0.35, 0x2f2b29], ['W', 27.5, 32.41, 2.85, 3.75, 0, 0.35, 0x2f2b29], ['S', 7.4, 11.1, 2.1, 3.75, 0, 0.3, 0x1f56ae], ['S', 7.4, 7.8, -0.8, 2.1, 0, 0.3, 0x1f56ae], ['S', 10.7, 11.1, -0.8, 2.1, 0, 0.3, 0x1f56ae], ['S', 0, 11.26, 3.8, 4, 0, 1.1, 0xd8d3c8], ['W', 0, 32.06, 3.8, 4, 0, 1.1, 0xd8d3c8], ['W', 0, 27.4, 2.9, 3.6, 0, 0.15, 0xe6e2d8], ['S', 0, 10.4, G2 + 7 * F2 + 2.2, G2 + 7 * F2 + 2.4, -3, 1, 0xd0a870], ...[0.2, 5, 10].map((u) => ['S', u, u + 0.15, G2 + 7 * F2, G2 + 7 * F2 + 2.2, 0.6, 0.75, 0xcfc6b6])],
  cloths: [['W', 17.4, 22.2, 3.6, 1.4, 0.7, 0xe9e4da]],
  boards: [['S', 0.8, 5.4, 2.9, 3.7, 0.37, 'long', 0.8], ['W', 27.8, 32.2, 2.9, 3.7, 0.37, 'long', 0.8], ['S', 7.9, 10.6, 2.15, 3.7, 0.32, 'ear', 0.8], ['W', 12.4, 16, 3, 3.5, 0.17, 'pale', 0.2], ['W', 6.8, 10.2, 3, 3.5, 0.17, 'pale', 0.2]],
  pictures: {
    long: [400, 72, (g, w, h) => { ground(g, w, h, '#2f2b29'), says(g, 'BAKERY & COFFEE', w * 0.34, h / 2, w * 0.56, 'plain', 28, '#d9d2c4'), says(g, 'KODI', w * 0.82, h / 2, w * 0.3, 'fat', 46, '#f1ece2'); }],
    ear: [230, 155, (g, w, h) => { ground(g, w, h, '#1f56ae'), says(g, 'ear health', w * 0.58, 28, w * 0.7, 'round', 36, '#ffffff'), (g.strokeStyle = '#8fc4ee'), (g.lineWidth = 6), g.beginPath(), g.arc(30, 28, 14, 0.6, 5), g.stroke(), says(g, 'ΑΚΟΥΣΤΙΚΑ ΒΑΡΗΚΟΪΑΣ', w / 2, 78, w * 0.92, 'plain', 22, '#dfeafa'), (g.fillStyle = '#17171c'), g.fillRect(10, 106, w - 20, 36), (g.fillStyle = '#e8342e'); for (let k = 0; k < 9; k++) g.fillRect(18 + k * 22, 114, 15, 8), g.fillRect(18 + k * 22, 128, 11, 6); }],
    pale: strokes(170, 26, '#e3ded2', '#8a8f92'),
  },
  glows: [['S', 3.6, 1.4, 3.6, 2.5, 2, 1.3], ['S', 9.2, 1.4, 2.2, 1.8, 2, 2.5], ['W', 29.6, 1.4, 3, 2.5, 2, 1.3]],
};
export const PORTRAITS = { '23_26': { 14948: stone, 14128: kodi } };
