// Εμπεδοκλέους with Αιδεσίου. Measured on Mapillary 303284262015995, 977335152856683, 1033996087240551, 300039589004053, 1543330376068863, 401336198545030, 539882184256381,
// 1208954236536912, 5149455618471912 and 738294150513037 (February 2022). The street trees are evergreen in February: that is why orange trees, grown large, stand for them.
import { BIG, CAFE, DOOR, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [812, 1178];
const louvre = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let k = 0; k < 4; k++) for (let y = 8; y < h - 8; y += 6) if (Math.abs(y - h * 0.6) > 6) g.fillRect((w * k) / 4 + 4, y, w / 4 - 8, 3); for (let k = 0; k <= 4; k++) g.fillRect((w * k) / 4 - 1, 0, 2, h); };
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 6) g.fillRect(0, y, w, 2); };
const lattice = (back, col) => (g, w, h) => { ground(g, w, h, back); (g.strokeStyle = col), (g.lineWidth = 3), g.strokeRect(2, 2, w - 4, h - 4), g.beginPath(); for (let x = -h; x < w; x += 14) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); };
const grille = (g, w, h) => { ground(g, w, h, '#ece7da'); (g.fillStyle = '#4c4a48'); for (let r = 0; r < 3; r++) for (let k = 0; k < 7; k++) g.fillRect(5 + ((w - 8) * k) / 7, 5 + ((h - 6) * r) / 3, (w - 8) / 7 - 4, h / 3 - 6); };
const stripes = (n, a, b) => (g, w, h) => { ground(g, w, h, a); (g.fillStyle = b); for (let k = 0; k < n; k++) g.fillRect((w * k) / n, 0, w / n / 2, h); };
const scribble = (back, inks) => (g, w, h) => { ground(g, w, h, back); inks.forEach((ink, k) => { (g.strokeStyle = ink), (g.lineWidth = 3), g.beginPath(); for (let i = 0; i < 26; i++) g.lineTo(w * (0.05 + (0.9 * i) / 26), h * (0.28 + 0.45 * (k / inks.length) + 0.2 * Math.sin(i * 2.3 + k * 1.7) * Math.cos(i * 0.9 + k))); g.stroke(); }); };
const plaque = (g, w, h) => { ground(g, w, h, '#2f4f8c'); (g.fillStyle = '#dfe5ee'), g.fillRect(w * 0.15, h * 0.28, w * 0.7, h * 0.14), g.fillRect(w * 0.25, h * 0.6, w * 0.5, h * 0.12); };
const LOUVRE = louvre('#d3cfc6', '#8f8b84');

const BROWN = 0x957c6c, TRIM = 0x84705f;
const old = {
  name: 'empedokleous-aidesiou old', at: AT, seed: 5583, levels: 2, gf: 5.2, fh: 3.8, back: 0, first: 9, paint: BROWN, slab: [0.2, TRIM], worn: 0.45,
  ring: [[21.9, 2.9, 2], [19.2, 5.2, 2], [21.4, 7.8, 0], [15.5, 11.8, 1], [7.5, -0.1, 1], [7.5, -3.6, 1], [14.4, -7.7, 0]],
  frames: { S: { wall: 3 }, C: { wall: 4 }, E: { wall: 5 } },
  storeys: { 3: [[14.34, 'blind']], 4: [[3.5, 'blind']], 5: [[8.03, 'blind']] },
  plain: [['S', 0, 10.5, -0.8, 5.2, 0, BROWN, 0.5], ['S', 10.5, null, -0.8, 5.2, 0, 0xa29a8b, 0.5], ['C', 0, null, -0.8, 5.2, 0, BROWN, 0.4], ['E', 0, null, -0.8, 5.2, 0, BROWN, 0.5]],
  panes: [['E', 3.8, 4.8, -0.2, 1.8, 0.04, DOOR], ['S', 8, 9, 0, 2.5, 0.04, DOOR]],
  boxes: [
    ['S', -0.1, 14.36, 4.95, 5.2, 0, 0.16, TRIM], ['C', -0.05, 3.55, 4.94, 5.19, 0, 0.17, TRIM], ['E', 0, 8.12, 4.95, 5.2, 0, 0.16, TRIM],
    ['S', -0.2, 14.36, 8.72, 9.05, 0, 0.38, TRIM], ['C', -0.1, 3.6, 8.71, 9.04, 0, 0.39, TRIM], ['E', 0, 8.2, 8.72, 9.05, 0, 0.38, TRIM],
    ['S', 0, 10.4, -0.8, 0.75, 0, 0.06, TRIM], ['E', 0, 3.7, -0.8, 0.75, 0, 0.06, TRIM], ['E', 4.9, 8.05, -0.8, 0.75, 0, 0.06, TRIM],
    ['C', 0.5, 3, -0.8, 0.2, 0, 1.5, 0xb9b3a8], ['C', 0.5, 3, 0.2, 0.42, 0, 1.15, 0xb9b3a8], ['C', 0.5, 3, 0.42, 0.64, 0, 0.8, 0xb9b3a8], ['C', 0.5, 3, 0.64, 0.86, 0, 0.45, 0xb9b3a8],
    ['C', 0.75, 1, 0.86, 3.7, 0, 0.14, 0xa18d7d], ['C', 2.5, 2.75, 0.86, 3.7, 0, 0.14, 0xa18d7d],
    ['C', 0.4, 3.1, 5.2, 5.4, 0, 0.95, TRIM],
    ['E', 0.75, 2.45, 2.28, 2.44, 0, 0.7, 0xa08b7c], ['E', 3.45, 5.15, 2.28, 2.44, 0, 0.7, 0xa08b7c], ['S', 3, 4.7, 2.28, 2.44, 0, 0.5, 0xa08b7c],
    ['S', 10.44, 10.56, -0.3, 8.7, 0, 0.13, 0x9b9a96],
  ],
  rails: [['E', 0.8, 2.4, 2.44, 0.85, 0.65, 'bars', 0xa39a90], ['E', 3.5, 5.1, 2.44, 0.85, 0.65, 'bars', 0xa39a90], ['S', 3.05, 4.65, 2.44, 0.8, 0.45, 'bars', 0x5a5550], ['C', 0.45, 3.05, 5.4, 0.85, 0.9, 'bars', 0x6b635b]],
  cloths: [['C', 0.5, 3, 4.25, 0.75, 0.4, 0x9a4a3a]],
  boards: [
    ['C', 1, 2.5, 0.86, 3.4, 0.05, 'iron'], ['C', 1.15, 2.35, 5.4, 7.8, 0.05, 'louvre'],
    ['E', 1, 2.2, 2.45, 4.7, 0.05, 'louvre'], ['E', 3.7, 4.9, 2.45, 4.7, 0.05, 'louvre'], ['E', 1.05, 2.15, 6.2, 7.9, 0.05, 'louvre'], ['E', 3.75, 4.85, 6.2, 7.9, 0.05, 'louvre'],
    ['S', 3.3, 4.4, 2.45, 4.5, 0.05, 'louvre'], ...[3.35, 7.4, 11.5, 13].map((u) => ['S', u, u + 1, 6.2, 7.8, 0.05, 'louvre']), ['S', 13, 14, 2.6, 4.2, 0.05, 'louvre'],
    ['S', 11.1, 12.4, 0, 2.4, 0.05, 'garage'], ['S', 1.3, 3.9, 0.85, 2, 0.05, 'marks'], ['E', 0.3, 3.3, 0.85, 2.1, 0.05, 'marks'], ['E', 6.4, 7.05, 3, 3.3, 0.05, 'plaque'],
  ],
  pictures: { louvre: [80, 150, LOUVRE], iron: [150, 254, lattice('#3f3a37', '#c9c4ba')], garage: [100, 180, roller('#6d6660', '#4b4642')], marks: [260, 110, scribble('#8f7768', ['#3a3638', '#4b3f5a', '#6a3a3a'])], plaque: [70, 32, plaque] },
  street: [['clear', 'S', 11.1, 1.4, 1.5, 'tree'], ...[1.7, 5.9, 9.8, 14].map((u) => ['orange', 'S', u, 2, 1.5])],
};

const PALE = 0xdbd5c9, SLAB = 0xd9d4c9, GREEN = 0x1f8a68;
function tents(g, w, h) {
  ground(g, w, h, '#eceae4');
  for (let k = 0; k < 5; k++) (g.fillStyle = k % 2 ? '#c5312c' : '#1f8a50'), g.beginPath(), g.moveTo(w * (0.05 + 0.03 * k), h * 0.2), g.lineTo(w * (0.07 + 0.03 * k), h * 0.2), g.lineTo(w * (0.055 + 0.03 * k), h * 0.82), g.lineTo(w * (0.03 + 0.03 * k), h * 0.82), g.fill();
  says(g, 'ΤΕΝΤΕΣ', w * 0.43, h * 0.48, w * 0.44, 'plain', h * 0.72, '#c5251f', 800);
  ['ΑΥΤΟΜΑΤΕΣ', 'ΜΕΤΑΛΛΙΚΕΣ', 'ΥΦΑΣΜΑΤΑ', 'ΕΠΙΣΚΕΥΕΣ'].forEach((t, k) => says(g, t, w * 0.84, h * (0.17 + 0.22 * k), w * 0.26, 'plain', h * 0.2, '#2a2d38'));
}
const barred = (g, w, h) => {
  ground(g, w, h, '#c9c6bd'); (g.fillStyle = '#c23a34'), g.fillRect(0, h * 0.1, w, h * 0.13); for (let x = 0; x < w; x += 16) g.beginPath(), g.arc(x + 8, h * 0.23, 8, 0, Math.PI), g.fill();
  (g.fillStyle = '#f0eee8'); for (let x = 0; x < w; x += 15) g.fillRect(x, 0, 3, h); g.fillRect(0, h * 0.5, w, 4), g.fillRect(0, 0, w, 5), g.fillRect(0, h - 5, w, 5);
};
const poster = (g, w, h) => { ground(g, w, h, '#ddd9cf'); (g.fillStyle = '#4aa3c4'), g.beginPath(), g.ellipse(w * 0.45, h * 0.16, w * 0.3, h * 0.07, -0.5, 0, 7), g.fill(); (g.fillStyle = '#7c2e2a'), g.fillRect(w * 0.15, h * 0.36, w * 0.65, h * 0.2), (g.fillStyle = '#38302f'), g.fillRect(w * 0.3, h * 0.52, w * 0.5, h * 0.24); };
const floor = (k) => 5.5 + 3.2 * k;
const awnings = {
  name: 'empedokleous-aidesiou awnings', at: AT, seed: 2543, levels: 5, gf: 5.5, fh: 3.2, back: 0, first: 1, paint: PALE, slab: [0.24, SLAB], flats: { rail: 'bars', iron: 0x4a4d50, cloth: GREEN },
  ring: [[-15.9, -8.6, 1], [-8.6, 0.6, 1], [-28.7, 15.9, 0], [-41.7, 6.4, 2], [-40.1, 3.9, 2], [-43.7, 1.4, 2], [-46.2, 3.4, 0], [-51.1, 0.4, 2], [-48.2, -3.7, 2], [-39.5, 0.5, 2], [-38.7, -0.8, 2], [-37.1, 0.5, 2], [-35.1, -2, 0], [-29.1, -0.6, 0]],
  frames: { N: { wall: 0 }, W: { wall: 1 } },
  storeys: { 0: [[8.6, 'flats', { cloth: false }], [11.74, 'blind']], 1: [[0.4, 'blind'], [8.6, 'flats'], [16.8, 'flats'], [25.26, 'flats']] },
  plain: [['N', 0, null, -0.8, 5.5, 0, PALE, 0.15], ['W', 0, null, -0.8, 5.5, 0, PALE, 0.2]],
  panes: [['N', 8.2, 11.1, 0.1, 2.3, 0.05, SHOP, SMALL, 2], ['N', 5.5, 6.7, 2.95, 5, 0.04, SHOP, SMALL], ...[0, 1, 2, 3].map((k) => ['N', 9.2, 10.5, floor(k) + 0.6, floor(k) + 2.75, 0.04, SHOP, SMALL, 1, k + 1]), ...[3, 8, 13, 18, 22].map((u) => ['W', u, u + 1.6, 2.95, 4.9, 0.04, WINDOW, 0, 1, 1])],
  boxes: [
    ['N', 0, 11.74, -0.8, 0.45, 0, 0.05, 0xb3aea4], ['N', -0.9, 8.6, 5.26, 5.5, 0, 1.2, SLAB], ['N', -1, 8.7, 18.3, 18.55, 0, 1.4, SLAB], ['W', 0, 26.3, 18.29, 18.54, 0, 1.3, SLAB],
    ['N', 7.05, 7.75, 3.9, 4.4, 0, 0.32, 0xd4d3cd], ['N', 8, 8.65, 4, 4.45, 0, 0.32, 0xd4d3cd], ['N', 5.2, 7, 2.72, 2.88, 0, 0.6, SLAB],
  ],
  rails: [['N', 5.25, 6.95, 2.88, 0.8, 0.55, 'bars', 0x8c8c88], ...[0, 1, 2, 3].map((k) => ['N', 9.2, 10.5, floor(k) + 0.6, 0.5, 0.12, 'bars', 0x8593a5])],
  cloths: [['N', 7.5, 11.5, 2.85, 1.4, 0.5, 0xc2302c, 0.25], ['N', 0, 8.5, 8.45, 1.5, 1.05, GREEN], ['N', 0, 8.5, 11.65, 1.5, 1.05, GREEN], ['N', 9.1, 10.7, 11.5, 0.7, 0.7, GREEN], ['N', 9.1, 10.7, 14.7, 0.7, 0.6, GREEN]],
  boards: [
    ['N', 1, 4.9, 2.22, 2.74, 0.08, 'tents', 0.1], ['N', 1.1, 4, 0.5, 2.18, 0.05, 'barred'], ['N', 5.4, 7.3, 0.5, 2.18, 0.05, 'barred'], ['N', 0.25, 0.9, 0.7, 2.7, 0.05, 'poster'],
    ['N', 1.6, 2.9, 2.95, 4.85, 0.05, 'shut'], ['N', 8.75, 10, 2.95, 4.85, 0.05, 'shut'], ['N', 0.35, 0.95, 3.5, 3.85, 0.05, 'plaque'], ['W', 20.6, 23.6, 0, 2.4, 0.05, 'shutter'], ['W', 14.5, 17.5, 0, 2.4, 0.05, 'shutter'], ['N', 7.5, 11.5, 2.4, 2.83, 0, 'blue', 0, 'cloth'],
  ],
  pictures: { tents: [468, 62, tents], barred: [260, 150, barred], shutter: [180, 144, roller('#8d8a84', '#6c6964')], poster: [60, 180, poster], shut: [80, 110, roller('#50312a', '#3e241f')], plaque: [70, 38, plaque], blue: [360, 60, stripes(16, '#dfe2e4', '#3f689c')] },
  glows: [['N', 9.6, 1, 2.4, 2.2, 1.6, 1]],
  street: [['orange', 'N', 4.5, 2, 1.6], ['orange', 'N', 9.9, 2, 1.5]],
};

const WHITE = 0xdcd9d3, YELLOW = 0xd9a23c, FRAME = 0x55585a;
const grill = {
  name: 'empedokleous-aidesiou restaurant', at: AT, seed: 2559, levels: 6, gf: 5.9, fh: 3.1, back: 1, first: 1, paint: 0xd2cdc3, slab: [0.24, 0xe6e4df], flats: { rail: 'wall', iron: 0xe2e0da, cloth: YELLOW },
  ring: [[-2.2, 26.4, 2], [-6.5, 19.5, 2], [-12.9, 24.3, 2], [-17.4, 17.9, 1], [-3.5, 7.9, 1], [5.7, 20.6, 0]],
  frames: { R: { wall: 3 }, A: { wall: 4 } },
  storeys: { 3: [[8.5, 'flats'], [17.08, 'flats']], 4: [[7.8, 'flats'], [15.65, 'flats']] },
  plain: [['A', 0, null, -0.8, 5.9, 0, WHITE], ['R', 0, null, -0.8, 5.9, 0, WHITE]],
  panes: [['A', 0.9, 11.6, 0.15, 2.8, 0.05, BIG, CAFE, 4], ['A', 12, 13.6, 0, 2.7, 0.05, DOOR], ['R', 1, 5, 0.15, 2.8, 0.05, BIG, CAFE, 2], ...[0.6, 4, 7.1, 10.5].map((u) => ['A', u, u + 2.8, 3.95, 5.45, 0.06, SHOP, CAFE]), ['R', 1, 3.8, 3.95, 5.45, 0.06, SHOP, CAFE]],
  boxes: [
    ...[0.6, 4, 7.1, 10.5].flatMap((u) => [['A', u - 0.1, u + 2.9, 3.83, 3.95, 0, 0.12, FRAME], ['A', u - 0.1, u + 2.9, 5.45, 5.57, 0, 0.12, FRAME], ['A', u + 1.36, u + 1.44, 3.95, 5.45, 0, 0.1, FRAME], ['A', u - 0.1, u, 3.95, 5.45, 0, 0.12, FRAME], ['A', u + 2.8, u + 2.9, 3.95, 5.45, 0, 0.12, FRAME]]),
    ['A', 0.9, 11.8, 0.42, 0.62, 1.78, 1.84, 0xe9e7e2], ...[0.9, 6.3, 11.74].map((u) => ['A', u, u + 0.07, -0.2, 2.62, 1.76, 1.83, 0xe9e7e2]),
    ['A', 12.1, 12.22, -0.2, 2.35, 1.6, 1.75, 0xeeece8], ['A', 13.4, 13.52, -0.2, 2.35, 1.6, 1.75, 0xeeece8], ['A', 12.1, 13.52, 2.35, 2.48, 1.6, 1.75, 0xeeece8],
  ],
  cloths: [['A', 0.2, 15.5, 3.6, 1.95, 0.85, 0xd9d8d6, 0.22], ['R', 0.3, 5.4, 3.6, 1.4, 0.85, 0xd9d8d6, 0.22], ['A', 0.3, 7.6, 8.85, 1.5, 0.7, YELLOW], ['A', 8, 15.4, 11.95, 1.5, 0.6, YELLOW], ['A', 0.3, 7.6, 15.05, 1.3, 0.35, 0xc99a4a], ['A', 8, 15.4, 18.15, 1.4, 0.4, 0xd0a65a]],
  hedges: [['A', 1.1, 11.6, 1.5, 0.5]],
  boards: [['A', 0.2, 15.5, 2.8, 3.57, 0, 'grey', 0, 'cloth'], ['R', 0.3, 5.4, 2.8, 3.57, 0, 'grey2', 0, 'cloth'], ['A', 14.4, 14.95, 4.1, 4.4, 0.05, 'plaque']],
  pictures: { grey: [700, 40, stripes(48, '#dedddb', '#85868c')], grey2: [240, 40, stripes(16, '#dedddb', '#85868c')], plaque: [70, 38, plaque] },
  glows: [['A', 3.5, 1.2, 2.8, 3, 2.2, 1.6], ['A', 9, 1.2, 2.8, 3, 2.2, 1.6]],
  street: [['orange', 'A', 1, 2.4, 1.5], ['orange', 'A', 13.9, 2.4, 1.6]],
};

const BUTTER = 0xe2d09a, BASE = 0xa1a6ac, ROOF = 0xe4ddcb;
const butter = {
  name: 'empedokleous-aidesiou yellow', at: AT, seed: 5152, levels: 2, gf: 4.1, fh: 3.3, back: 0, first: 9, paint: 0xe5d8b0, slab: [0.2, ROOF],
  ring: [[3.3, -23.2, 2], [4.4, -21.5, 2], [7.2, -23.4, 1], [11.5, -17.3, 1], [1.6, -10.6, 1], [-0.4, -10.7, 1], [-5.1, -17.4, 0]],
  frames: { G: { wall: 2 }, E: { wall: 3 }, C: { wall: 4 }, W: { wall: 5 } },
  storeys: { 2: [[7.4, 'blind']], 3: [[11.9, 'blind']], 4: [[1.95, 'blind']], 5: [[8.1, 'blind']] },
  plain: ['G', 'E', 'C', 'W'].flatMap((f) => [[f, 0, null, -0.8, 1.1, 0, BASE, 0.2], [f, 0, null, 1.1, 4.1, 0, BUTTER, 0.15]]),
  panes: [['E', 9.3, 11.6, 4.3, 6.7, 0.04, BIG, SMALL, 2], ],
  boxes: [
    ['E', 0, 7.4, 3.92, 4.12, 0, 1, ROOF], ['C', 0.1, 1.9, 3.93, 4.11, 0, 0.7, ROOF], ['E', 8.9, 11.8, 3.92, 4.12, 0, 1.1, ROOF],
    ['E', -0.2, 11.95, 7.3, 7.52, 0, 0.8, ROOF], ['C', -0.2, 2.1, 7.31, 7.51, 0, 0.7, ROOF], ['W', 0, 8.3, 7.3, 7.52, 0, 0.6, ROOF],
    ['C', 0.7, 1.4, 2.35, 2.85, 0, 0.32, 0xd8d8d2], ['E', 3.6, 4.4, 4.2, 4.8, 0, 0.35, 0xd8d8d2], ['E', 1, 1.75, 4.2, 4.8, 0, 0.35, 0xd8d8d2],
    ['W', 2.35, 4.3, 2.5, 2.65, 0, 0.35, 0x9a8b78],
  ],
  rails: [['E', 0.05, 7.35, 4.12, 0.9, 0.95, 'bars', 0xd8d4ca], ['C', 0.15, 1.85, 4.12, 0.9, 0.65, 'bars', 0xd8d4ca], ['E', 8.95, 11.75, 4.12, 0.9, 1.05, 'bars', 0xd8d4ca]],
  boards: [
    ['E', 2, 3.1, 1.25, 3.2, 0.05, 'louvre'], ['E', 7.3, 8.4, 1.25, 3.2, 0.05, 'louvre'], ['E', 4.5, 5.6, 0, 2.4, 0.05, 'wood'], ['E', 10, 10.95, 0, 2.4, 0.05, 'wood'],
    ['E', 4.4, 5.7, 2.5, 3.3, 0.05, 'grille'], ['E', 9.95, 11, 2.5, 3.3, 0.05, 'grille'], ['W', 2.45, 4.2, 0, 2.45, 0.05, 'garage'], ['W', 5.3, 6.3, 1.4, 3.2, 0.05, 'louvre'], ['E', 2.1, 3.3, 4.15, 6.5, 0.05, 'louvre'], ['E', 5, 6.2, 4.15, 6.5, 0.05, 'louvre'], ['C', 0.5, 1.5, 4.9, 6.5, 0.05, 'louvre'], ['W', 2, 3.2, 4.9, 6.5, 0.05, 'louvre'], ['W', 5.2, 6.4, 4.9, 6.5, 0.05, 'louvre'], ['C', 0.15, 0.6, 3.2, 3.45, 0.05, 'plaque'], ['E', 0.35, 0.9, 3, 3.3, 0.05, 'plaque'],
  ],
  pictures: { louvre: [80, 150, LOUVRE], wood: [80, 170, louvre('#46261f', '#331a15')], grille: [120, 72, grille], garage: [170, 230, (g, w, h) => { scribble('#8b8f94', [])(g, w, h), roller('#8b8f94', '#6f7378')(g, w, h); (g.strokeStyle = '#7d3b40'), (g.lineWidth = 4), g.beginPath(); for (let i = 0; i < 20; i++) g.lineTo(w * (0.1 + 0.04 * i), h * (0.5 + 0.1 * Math.sin(i * 2.1))); g.stroke(); }], plaque: [70, 38, plaque] },
  street: [['clear', 'W', 7.6, 1.8, 2, 'tree'], ['clear', 'C', 1, 1.8, 2, 'tree'], ['orange', 'W', 1.3, 1.9, 1.5], ['orange', 'W', 4.6, 1.9, 1.4], ['orange', 'W', 7.4, 1.9, 1.5]],
};

const CLAY = 0xa78a70, NAVY = 0x2b3150;
const blue = {
  name: 'empedokleous-aidesiou blue', at: AT, seed: 5570, levels: 6, gf: 3.3, fh: 3.05, back: 0, first: 2, paint: 0xb7986c, slab: [0.24, 0xd5cfc2], flats: { rail: 'wall', iron: NAVY, cloth: false },
  ring: [[14.4, -7.7, 1], [20.3, -11.9, 1], [34.9, -7.6, 0], [31.4, 0.3, 2], [27, -1, 2], [25.2, 3.2, 2], [21.9, 2.9, 0]],
  frames: { E: { wall: 0 }, F: { wall: 1 }, bare: { wall: 6 } },
  storeys: { 0: [[5.4, 'flats'], [7.24, 'blind', { tint: 0xd5ccbb }]], 1: [[7.6, 'flats'], [15.2, 'flats']] },
  plain: [['E', 0, null, -0.8, 3.3, 0, CLAY, 0.3], ['F', 0, null, -0.8, 3.3, 0, CLAY, 0.3],
    // the game paints murals on tall party walls, and this one is bare in the photographs
    ['bare', 0, null, 9.2, 18.4, 0.1, 0xd5ccbb, 0.2]],
  boxes: [['E', 0, 7.24, 3.12, 3.34, 0, 0.35, 0xc9bfae], ['E', 5.5, 5.62, -0.3, 18.4, 0, 0.13, 0xb5aea3], ['E', 2.55, 4.95, 3.34, 4.25, 0.35, 0.55, NAVY], ['E', 0.45, 1.75, 2.5, 2.62, 0, 0.12, 0xc9bfae], ['E', 2.75, 4.75, 0.85, 0.97, 0, 0.12, 0xc9bfae]],
  boards: [['E', 0.6, 1.6, 0, 2.5, 0.05, 'iron'], ['E', 2.9, 4.6, 1, 2.6, 0.05, 'shut']],
  pictures: { iron: [100, 250, lattice('#5c3a34', '#e6e2d8')], shut: [120, 110, roller('#8c7468', '#6e594f')] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '21_31': { 5583: old, 2543: awnings, 2559: grill, 5152: butter, 5570: blue } };
