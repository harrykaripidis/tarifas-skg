// Πλατεία Ελευθερίας with Ψαρομηλίγκου. Measured on Mapillary 670015397420000, 674443003668725, 1164685904287709 and 734076754632417 (8 April 2022),
// 163023149510572, 305321675088750, 5158435477525027, 134738452468556 and 560812422020442 (9 April 2022). See src/world/portrait.js for what the numbers are.
// The map has the corner house with two storeys: the photos show seven.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-1191, -511];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const slats = (g, x, y, w, h, col, dark, step = 7) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 3; k < y + h; k += step) g.fillRect(x, k, w, 2); };
/** Fat sprayed shapes that spell nothing: x, y, w, h in parts of the picture. */
const blobs = (g, w, h, [x, y, a, b], n, fill, edge, seed) => {
  const r = dice(seed), s = (a * w) / n; (g.lineJoin = 'round');
  const forms = [[[0, 0], [0.4, 0.02], [0.55, 0.3], [0.95, 0], [1.05, 0.12], [0.75, 0.5], [1.08, 0.9], [0.9, 1], [0.5, 0.7], [0.15, 1.02], [-0.05, 0.9], [0.28, 0.48]], [[0, 0.05], [0.9, -0.04], [1.05, 0.25], [0.45, 0.28], [0.42, 0.42], [0.95, 0.4], [1, 0.62], [0.45, 0.64], [0.44, 0.76], [1.05, 0.74], [1.02, 1], [0.02, 1]], [[0, 0], [0.75, -0.05], [1.05, 0.2], [1, 0.5], [0.5, 0.62], [0.52, 0.98], [0.02, 1.02], [0.08, 0.5]], [[0.05, 0], [0.42, 0], [0.4, 0.68], [1.02, 0.66], [1.05, 1], [-0.04, 1.02]]];
  for (let k = 0; k < n; k++) {
    const f = forms[(k + seed) % 4].map(([p, q]) => [x * w + s * (k + p * 1.04), h * (y + b * (q * 0.9 + 0.05)) + (r() - 0.5) * h * b * 0.09]), mid = (c, d) => [(c[0] + d[0]) / 2, (c[1] + d[1]) / 2];
    g.beginPath(), g.moveTo(...mid(f[f.length - 1], f[0])); f.forEach((c, i) => g.quadraticCurveTo(...c, ...mid(c, f[(i + 1) % f.length]))); g.closePath();
    (g.fillStyle = fill), g.fill(), (g.strokeStyle = edge), (g.lineWidth = Math.max(3, s * 0.06)), g.stroke();
  }
};
const scrawl = (g, x, y, a, b, col, seed, thick = 2) => {
  const r = dice(seed), n = Math.max(4, Math.round(a / b * 2)); (g.strokeStyle = col), (g.lineWidth = thick), g.beginPath(), g.moveTo(x, y + b * r());
  for (let k = 1; k <= n; k++) g.quadraticCurveTo(x + (a * (k - 0.3 - r())) / n, y + b * r(), x + (a * k) / n, y + b * r()); g.stroke();
};

const DARK = '#36403d', LINE = '#222a29';
const garish = (g, w, h) => {
  slats(g, 0, 0, w, h, DARK, LINE), (g.fillStyle = '#7d2a20'), g.fillRect(w * 0.03, h * 0.07, w * 0.94, h * 0.84);
  blobs(g, w, h, [0.07, 0.16, 0.86, 0.66], 3, '#8c3a22', '#c9c03a', 5), scrawl(g, w * 0.2, h * 0.92, w * 0.5, h * 0.06, '#8fa59a', 3);
};
const silver = (g, w, h) => {
  slats(g, 0, 0, w, h, DARK, LINE), scrawl(g, w * 0.2, h * 0.41, w * 0.5, h * 0.055, '#3fae90', 11, 4), scrawl(g, w * 0.14, h * 0.51, w * 0.7, h * 0.045, '#9aa39f', 21, 3);
  (g.fillStyle = '#8e2c4c'), g.fillRect(0, h * 0.62, w * 0.96, h * 0.34), (g.fillStyle = '#2f6f58'), g.fillRect(w * 0.03, h * 0.6, w * 0.5, h * 0.3), blobs(g, w, h, [0.05, 0.62, 0.9, 0.3], 3, '#a9adac', '#1c2021', 31);
};
const bubble = (g, w, h) => { slats(g, 0, 0, w, h, DARK, LINE), scrawl(g, w * 0.08, h * 0.61, w * 0.45, h * 0.05, '#b98f2c', 9, 4), scrawl(g, w * 0.76, h * 0.63, w * 0.2, h * 0.07, '#b98f2c', 19, 3), blobs(g, w, h, [0.08, 0.7, 0.86, 0.25], 4, '#a6a8a8', '#e0dfdf', 17); };
const wine = (g, w, h) => { slats(g, 0, 0, w, h, DARK, LINE), (g.fillStyle = '#6d2230'), g.fillRect(w * 0.06, h * 0.62, w * 0.88, h * 0.33), blobs(g, w, h, [0.1, 0.64, 0.8, 0.27], 2, '#6d2230', '#b9a7a8', 7), scrawl(g, w * 0.1, h * 0.56, w * 0.6, h * 0.035, '#8d9693', 5); };
const lime = (g, w, h) => { slats(g, 0, 0, w, h, '#3f5a4c', '#2a3f35'), blobs(g, w, h, [0.05, 0.56, 0.9, 0.38], 2, '#a9c722', '#38502a', 12); };
const teal = (g, w, h) => { slats(g, 0, 0, w, h, '#41594f', '#2b3f37'), blobs(g, w, h, [0.03, 0.12, 0.94, 0.62], 4, '#39b9a4', '#c9687c', 13), scrawl(g, w * 0.3, h * 0.82, w * 0.4, h * 0.1, '#1d2422', 4); };
const acid = (g, w, h) => { slats(g, 0, 0, w, h, '#41594f', '#2b3f37'), blobs(g, w, h, [0.08, 0.1, 0.84, 0.78], 2, '#b9cf27', '#75a9b5', 23); };
const chalk = (g, w, h) => { slats(g, 0, 0, w, h, '#33413c', '#222e2a'); for (let k = 0; k < 4; k++) scrawl(g, w * 0.4, h * (0.12 + 0.18 * k), w * 0.55, h * 0.24, '#d8dbd6', 40 + k, 5); (g.fillStyle = '#d9d2d0'), g.fillRect(0, 0, w * 0.36, h * 0.72); };
const gate = (g, w, h) => {
  ground(g, w, h, '#2b2325'), (g.fillStyle = '#4a4a4c'), g.fillRect(w * 0.12, h * 0.3, w * 0.76, h * 0.45), (g.fillStyle = '#17171a'), g.fillRect(0, 0, w, h * 0.2);
  (g.fillStyle = '#121214'); for (let k = 0; k <= 14; k++) g.fillRect((w * k) / 14 - 2, h * 0.24, 4, h * 0.76); for (const y of [0.24, 0.55, 0.96]) g.fillRect(0, h * y, w, 6); g.fillRect(w * 0.48, h * 0.24, 8, h * 0.76);
};
/** Rails of clothes behind the glass, in the magenta frame of the shop. */
const clothes = (g, w, h) => {
  ground(g, w, h, '#241c22'); const r = dice(8); (g.fillStyle = '#7d2348'), g.fillRect(0, 0, w * 0.05, h), g.fillRect(w * 0.95, 0, w * 0.05, h);
  (g.fillStyle = '#e8e4d6'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.1 + 0.14 * k), h * 0.07, w * 0.07, 4);
  for (const [y, b, tones] of [[0.2, 0.26, ['#6d3540', '#8d5560', '#4c3b52', '#b08a86']], [0.52, 0.34, ['#d8d2cd', '#c98795', '#e6e2dc', '#9b4158', '#b8b3ad']]]) {
    (g.fillStyle = '#b6b6b4'), g.fillRect(w * 0.07, h * y - 3, w * 0.86, 3);
    for (let k = 0; k < 19; k++) { const x = w * (0.08 + 0.043 * k + 0.012 * r()), a = w * 0.05, z = h * (y + b * (0.62 + 0.38 * r())); (g.fillStyle = tones[Math.floor(r() * tones.length)]), g.beginPath(), g.moveTo(x + a * 0.4, h * y), g.lineTo(x + a, h * (y + 0.05)), g.lineTo(x + a * (0.95 + 0.25 * r()), z), g.lineTo(x - a * 0.15, z - 4 * r()), g.lineTo(x, h * (y + 0.05)), g.fill(), (g.fillStyle = 'rgba(20,14,20,.35)'), g.fillRect(x + a * 0.7, h * (y + 0.04), a * 0.25, z - h * (y + 0.05)); }
  }
  (g.fillStyle = 'rgba(25,20,28,.3)'), g.fillRect(0, 0, w, h * 0.5), (g.fillStyle = '#c4c62f'), g.fillRect(w * 0.3, h * 0.9, w * 0.14, h * 0.07), (g.fillStyle = '#d44d6d'), g.fillRect(w * 0.46, h * 0.9, w * 0.16, h * 0.07);
};

const dummy = (g, x, foot, tall, shirt, legs) => {
  const s = tall / 8; (g.fillStyle = '#dfe3e0'), g.beginPath(), g.ellipse(x, foot - tall + s * 0.6, s * 0.42, s * 0.6, 0, 0, 7), g.fill(), g.fillRect(x - s * 0.15, foot - tall + s, s * 0.3, s * 0.5);
  g.fillRect(x - s * 1.25, foot - tall + s * 2.4, s * 0.4, s * 2.2), g.fillRect(x + s * 0.85, foot - tall + s * 2.4, s * 0.4, s * 2.2);
  (g.fillStyle = shirt), g.beginPath(), g.moveTo(x - s * 1.3, foot - tall + s * 1.6), g.lineTo(x + s * 1.3, foot - tall + s * 1.6), g.lineTo(x + s * 1.3, foot - tall + s * 2.7), g.lineTo(x + s * 0.8, foot - tall + s * 2.7), g.lineTo(x + s * 0.8, foot - tall + s * 4.4), g.lineTo(x - s * 0.8, foot - tall + s * 4.4), g.lineTo(x - s * 0.8, foot - tall + s * 2.7), g.lineTo(x - s * 1.3, foot - tall + s * 2.7), g.fill();
  (g.fillStyle = legs), g.fillRect(x - s * 0.75, foot - tall + s * 4.4, s * 0.66, s * 3.5), g.fillRect(x + s * 0.1, foot - tall + s * 4.4, s * 0.66, s * 3.5);
};
const frames = (g, w, h, n) => { (g.fillStyle = '#2c6a50'); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 3, 0, 6, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h - 5, w, 5); };
const pale = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2b3432'), f.addColorStop(1, '#161c1c'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const tones = ['#c9d3cf', '#8fa7a2', '#e4e6e1', '#5f7f7a', '#a9b7b0', '#d5d8d2', '#48605d', '#c3cfc9', '#7d9692']; for (let k = 0; k < 9; k++) dummy(g, w * (0.06 + 0.11 * k), h * 0.96, h * 0.72, tones[k], ['#9fb0ac', '#3a4a4a', '#c5cbc6'][k % 3]); frames(g, w, h, 4);
};
const bright = (g, w, h) => {
  ground(g, w, h, '#23282b'), (g.fillStyle = '#eef1ec'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.3 + 0.13 * k), h * (0.06 + 0.03 * (k % 2)), w * 0.1, 3);
  (g.fillStyle = '#0f1315'), g.fillRect(w * 0.23, h * 0.1, w * 0.16, h * 0.84);
  dummy(g, w * 0.08, h * 0.93, h * 0.74, '#b3202c', '#33343a'), dummy(g, w * 0.17, h * 0.93, h * 0.7, '#a5222c', '#8b2a30');
  [['#c2202e', '#3b4a70'], ['#e0a824', '#2f3a52'], ['#1f8a5a', '#d9dcda'], ['#7fa3cc', '#40557f']].forEach(([a, b], k) => dummy(g, w * (0.46 + 0.125 * k), h * 0.93, h * 0.76, a, b));
  (g.fillStyle = '#d2417c'), g.fillRect(w * 0.92, h * 0.68, w * 0.06, h * 0.26), frames(g, w, h, 3), (g.fillStyle = '#b3262b'), g.fillRect(0, h * 0.94, w, h * 0.06);
};
/** The firm on the awning carries a surname: only the hand of the lettering is kept. */
const script = (g, w, h) => {
  ground(g, w, h, '#3f7a60'), (g.strokeStyle = '#e3d3a0'), (g.lineWidth = 4), g.beginPath(); for (let k = 0; k < 8; k++) g.moveTo(h * 0.5, h * 0.5), g.lineTo(h * (0.5 + 0.42 * Math.cos(k * 0.785)), h * (0.5 + 0.42 * Math.sin(k * 0.785))); g.stroke();
  const r = dice(77); for (let k = 0; k < 14; k++) if (k !== 4) { const x = h * 1.5 + ((w - h * 1.7) * k) / 14; g.beginPath(), g.moveTo(x + 7, h * 0.18), g.lineTo(x, h * 0.82), g.moveTo(x + 5, h * (0.2 + 0.3 * r())), g.quadraticCurveTo(x + 24, h * (0.2 + 0.4 * r()), x + 15, h * (0.6 + 0.2 * r())), g.stroke(); }
};
const accessories = (g, w, h) => { ground(g, w, h, '#a9adb2'), says(g, 'Cosa', w * 0.2, h * 0.42, w * 0.24, 'brush', h * 0.5, '#1f2226'), says(g, 'Accessories', w * 0.63, h * 0.52, w * 0.56, 'brush', h * 0.46, '#1f2226'); };
const violet = (g, w, h) => {
  slats(g, 0, 0, w, h, '#a7a7a4', '#7d7d7b'), (g.fillStyle = '#5a3f96'), g.fillRect(w * 0.03, h * 0.5, w * 0.94, h * 0.46), (g.strokeStyle = '#d3d3d6'), (g.lineWidth = w * 0.055), g.beginPath();
  for (const [a, b, c, d] of [[0.1, 0.58, 0.32, 0.55], [0.1, 0.58, 0.12, 0.9], [0.11, 0.74, 0.3, 0.72], [0.12, 0.9, 0.34, 0.88], [0.42, 0.57, 0.6, 0.55], [0.42, 0.57, 0.6, 0.86], [0.6, 0.86, 0.4, 0.9], [0.68, 0.9, 0.76, 0.56], [0.76, 0.56, 0.92, 0.9]]) g.moveTo(w * a, h * b), g.lineTo(w * c, h * d); g.stroke();
};
const first = (g, w, h) => { ground(g, w, h, '#cfc9c4'), says(g, 'The First', w * 0.42, h * 0.52, w * 0.6, 'serif', h * 0.72, '#2c3566'); };
const rust = (g, w, h) => { slats(g, 0, 0, w, h, '#5c2a2a', '#3f1d1e'), blobs(g, w, h, [0.05, 0.2, 0.9, 0.62], 4, '#6d2f30', '#d9cfc8', 53); };
const olive = (g, w, h) => { slats(g, 0, 0, w, h, '#4b5046', '#33372f'), scrawl(g, w * 0.1, h * 0.25, w * 0.75, h * 0.16, '#a9aca2', 61, 3), scrawl(g, w * 0.15, h * 0.7, w * 0.7, h * 0.1, '#a9aca2', 62, 3); };

const LILAC = 0xc0c2cf, GREY = 0x9c9ba8, WHITE = 0xe8e5de, SHUT = 0x2f3a37, up = [0, 1, 2, 3, 4].map((k) => 5.4 + 3.05 * k);
const corner = {
  name: 'eleytherias-psaromiligkou corner', at: AT, seed: 3546, levels: 7, gf: 5.4, fh: 3.05, back: 1, first: 1, paint: WHITE, slab: [0.3, 0xefece6],
  ring: [[-17.7, 14.4, 1], [-1.4, 5.7, 1], [4, 16.6, 0], [-6.4, 22.2, 2], [-7.5, 19.8, 2], [-13.2, 22.8, 0]],
  frames: { W: { wall: 0 }, E: { wall: 1 } }, flats: { rail: 'bars', iron: 0x6f7378, cloth: false },
  storeys: { 0: [[9.3, 'blind'], [18.48, 'flats']], 1: [[2.9, 'flats'], [6.2, 'blind'], [12.16, 'flats']] },
  plain: [['W', 0, null, -0.8, 5.4, 0, 0xcfc8be, 0.3], ['E', 0, null, -0.8, 5.4, 0, 0xd9d3c8, 0.4], ['W', 0, 4.4, 5.4, 20.65, 0.02, LILAC]],
  panes: up.flatMap((y, k) => [['W', 1.6, 2.9, y + 1, y + 2.4, 0.06, BIG, 0, 2, k + 1], ['W', 5.95, 7.25, y + 1, y + 2.4, 0.3, BIG, 0, 2, k + 1], ['E', 3.95, 5.05, y + 1, y + 2.4, 0.3, BIG, 0, 2, k + 1]]).concat([['E', 6.35, 8.4, 0, 2.75, 0.05, SHOP, CLOTHES]]),
  boxes: [
    ['W', 4.4, 8.9, 5.4, 20.65, 0, 0.24, GREY], ['E', 3, 6.1, 5.4, 20.65, 0, 0.24, GREY],
    ...up.flatMap((y) => [['W', 1.4, 3.1, y + 0.8, y + 2.6, 0.02, 0.04, WHITE], ['W', 5.75, 7.45, y + 0.8, y + 2.6, 0.24, 0.28, WHITE], ['E', 3.75, 5.25, y + 0.8, y + 2.6, 0.24, 0.28, WHITE], ['W', 0, 9.1, y - 0.12, y + 0.14, 0, 0.34, WHITE], ['E', 2.95, 6.15, y - 0.12, y + 0.14, 0, 0.34, WHITE]]),
    ['W', 0, 0.75, -0.8, 5.25, 0, 0.12, 0xd6cfc4], ...[[4.4, 5], [8.58, 9.1], [11.88, 12.4], [14.6, 15.6], [17.85, 18.4]].map(([a, z]) => ['W', a, z, -0.8, 5.25, 0, 0.12, 0xd6cfc4]),
    ...[[0, 0.38], [2.62, 3.22], [5.68, 6.28], [8.47, 8.98], [11.22, 12.1]].map(([a, z]) => ['E', a, z, -0.8, 5.25, 0, 0.12, 0xe0dbd0]),
    ['W', 0.8, 4.35, 2.95, 3.25, 0, 0.1, 0xd9cdb9], ['W', 12.2, 14.8, 3.35, 3.75, 0, 0.18, 0xd9d2c6], ['W', 12.45, 14.55, 3.8, 5.25, 0, 0.06, SHUT],
    ...[[0.4, 2.6], [3.25, 5.65], [6.3, 8.45], [9, 11.2]].map(([a, z]) => ['E', a, z, 4.95, 5.35, 0, 0.3, 0x2f5a48]),
    ['W', 0.8, 4.35, 5.2, 5.38, 0, 0.3, 0x2c4540], ['W', 5.02, 8.55, 5.2, 5.38, 0, 0.3, 0x2c4540], ['W', 9.12, 11.86, 5.2, 5.38, 0, 0.3, 0x2c4540],
    ...[4.7, 8.84, 12.14, 15.1].map((u) => ['W', u - 0.08, u + 0.08, 4.1, 4.35, 0.12, 0.26, 0x55565a]),
  ],
  boards: [
    ['W', 0.8, 4.35, 3.27, 5.18, 0.06, 'garish'], ['W', 0.8, 4.35, 0.4, 2.93, 0.06, 'clothes', 0.25], ['W', 5.02, 8.55, 0.35, 5.18, 0.06, 'silver'], ['W', 9.12, 11.86, 0.35, 5.18, 0.06, 'bubble'], ['W', 12.45, 14.55, 0, 3.33, 0.06, 'gate'], ['W', 15.62, 17.83, 0.05, 5.2, 0.06, 'wine'],
    ['E', 0.4, 2.6, 0.05, 4.93, 0.06, 'lime'], ['E', 3.25, 5.65, 2.85, 4.93, 0.06, 'teal'], ['E', 6.3, 8.45, 2.85, 4.93, 0.06, 'acid'], ['E', 9, 11.2, 2.85, 4.93, 0.06, 'chalk'], ['E', 3.25, 5.65, 0.35, 2.8, 0.06, 'clothes', 0.25], ['E', 9, 11.2, 0.35, 2.8, 0.06, 'clothes', 0.25],
  ],
  pictures: { garish: [360, 190, garish], clothes: [290, 204, clothes], silver: [240, 330, silver], bubble: [190, 334, bubble], gate: [160, 250, gate], wine: [140, 326, wine], lime: [150, 332, lime], teal: [200, 174, teal], acid: [180, 174, acid], chalk: [180, 170, chalk] },
  glows: [['E', 7.4, 1.2, 3, 2.6, 1.8, 1]],
  street: [['clear', 'E', -1.2, 8, 1.5, 'tree'], ['mulberry', 'E', 0.8, 1.9, 0.8], ['mulberry', 'E', 6.5, 1.9, 0.85], ['mulberry', 'E', 12, 1.9, 0.8], ['scooter', 'E', 1.9, 1.9, 90], ['bollard', 'W', 8.6, 2.3], ['clear', 'W', 5, 3.5, 3.5]],
};

const CREAM = 0xdccda4, GREEN = 0x3f7a60, STONE = 0xc9bd9d, F = (k) => 4.9 + 3.2 * k;
const long = {
  name: 'eleytherias-psaromiligkou long', at: AT, seed: 25684, levels: 7, gf: 4.9, fh: 3.2, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.36, 0xe6e0d0],
  ring: [[-19.1, -21.9, 1], [-8.1, -2.3, 1], [-31.1, 10.5, 0], [-38.3, -2.4, 2], [-29.2, -7.5, 2], [-33, -14.1, 0]],
  frames: { L: { wall: 0 }, S: { wall: 1 } }, flats: { rail: 'bars', iron: 0x3a3d48, cloth: false },
  storeys: { 0: [[7.5, 'flats'], [15, 'flats'], [22.47, 'flats']], 1: [[8, 'flats'], [12.5, 'blind'], [19.4, 'flats'], [26.32, 'flats']] },
  plain: [['L', 0, null, -0.8, 4.9, 0, STONE, 0.4], ['S', 0, 4.6, -0.8, 4.9, 0, 0x9d948a, 0.5], ['S', 4.6, null, -0.8, 4.9, 0, 0xcdb48c, 0.4]],
  panes: [
    ['L', 6.7, 8.8, 0, 3, 0.05, SHOP, CLOTHES], ['L', 15.7, 17.4, 0, 2.6, 0.05, DOOR], ['L', 15.4, 17.45, 3.1, 4.6, 0.04, BIG, OFFICE],
    ['S', 5.7, 7.8, 0.3, 3.4, 0.05, BIG, OFFICE], ['S', 9.1, 10.6, 0, 2.25, 0.05, DOOR], ['S', 11.3, 13.3, 0.3, 2.9, 0.05, BIG, SMALL], ['S', 14.1, 15, 0, 2.3, 0.05, DOOR], ['S', 14.1, 20.8, 2.9, 3.9, 0.05, BIG, OFFICE, 4], ['S', 15.6, 20.8, 0.4, 2.3, 0.05, BIG, SMALL, 3], ['S', 21.3, 22.85, 2.35, 3.5, 0.05, BIG, SMALL], ['S', 23.45, 25.85, 2.5, 3.5, 0.05, BIG, SMALL],
    ['S', 9.6, 10.8, F(0) + 1, F(0) + 2.3, 0.04, WINDOW, 0, 1, 1], ['S', 9.6, 10.8, F(1) + 1, F(1) + 2.3, 0.04, WINDOW, 0, 1, 2], ['S', 9.6, 10.8, F(2) + 1, F(2) + 2.3, 0.04, WINDOW, 0, 1, 3], ['S', 9.6, 10.8, F(3) + 1, F(3) + 2.3, 0.04, WINDOW, 0, 1, 4], ['S', 9.6, 10.8, F(4) + 1, F(4) + 2.3, 0.04, WINDOW, 0, 1, 5],
  ],
  boxes: [
    ...[[0, 0.45], [8.85, 9.2], [14.65, 15.3], [17.5, 18.15]].map(([a, z]) => ['L', a, z, -0.8, 4.7, 0, 0.14, 0xd3c6a4]), ['L', 9.25, 14.6, 2.6, 3.05, 0, 0.12, 0xb7b1a1], ['L', 15.3, 17.5, 2.65, 3.05, 0, 0.08, 0xc9ab82],
    ...[[4.65, 5.65], [13.4, 14], [20.85, 21.25], [22.9, 23.4], [25.9, 26.3]].map(([a, z]) => ['S', a, z, -0.8, 4.7, 0, 0.14, 0xcdb78f]), ['S', 5.65, 13.4, 3.9, 4.7, 0, 0.14, 0xcdb78f], ['S', 1.6, 3.4, 0.9, 2.5, 0, 0.05, 0x4c4742],
    ['S', 21.3, 22.85, 2.15, 2.35, 0, 0.12, 0x34403b], ['S', 23.45, 25.85, 2.25, 2.48, 0, 0.12, 0x34403b],
    ['S', 14.2, 15.1, 2.45, 3.3, 0.06, 0.45, 0xd8d6d0], ['S', 15.5, 16.4, 2.4, 3, 0.06, 0.4, 0xd8d6d0], ['S', 18, 18.9, 2.6, 3.3, 0.06, 0.42, 0xd2d0c8],
  ],
  rails: [['L', 15.42, 17.43, 3.1, 1.5, 0.1, 'bars', 0x2e2c2a], ['S', 1.6, 3.4, 0.9, 1.6, 0.12, 'bars', 0x77706a]],
  rounds: [['L', 20.4, 3.5, 0.17, -0.4, 3.3, 0x7d6b55]],
  cloths: [
    ['L', 0.1, 6.15, 4.75, 1.6, 1.4, GREEN], ['L', 6.3, 14.6, 4.75, 1.6, 1.4, GREEN], ['S', 16.2, 26.1, 4.5, 1.1, 0.8, 0x35604f],
    ['L', 9.2, 22, F(1) - 0.35, 1.7, 0.9, 0xd9d1bb], ['L', 0.3, 2.6, F(2) - 0.35, 1.7, 1.2, 0xd08a3c], ['L', 2.8, 8, F(2) - 0.35, 1.7, 1.2, 0xcb8436], ['L', 8.3, 13.7, F(2) - 0.35, 1.7, 1.3, 0xdfd6be], ['L', 13.9, 19.2, F(2) - 0.35, 1.7, 1.3, 0xdbd2ba],
    ['L', 0.3, 7.6, F(3) - 0.35, 1.6, 0.8, 0xc9885a], ['L', 7.8, 13.6, F(3) - 0.35, 1.6, 0.9, 0xe0d8c4], ['L', 13.8, 19.2, F(3) - 0.35, 1.6, 0.9, 0xe0d8c4], ['L', 8.2, 14.6, F(4) - 0.35, 1.4, 0.4, 0xd6d0c0],
    ['S', 19.6, 26, F(1) - 0.35, 1.6, 0.8, 0xd9c9a4], ['S', 14.6, 25.6, F(2) - 0.35, 1.6, 0.7, 0xd9a552], ['S', 19.6, 26, F(3) - 0.35, 1.6, 0.8, 0xcf9348],
  ],
  boards: [
    ['L', 0.5, 6.5, 0.25, 3.05, 0.06, 'pale', 0.3], ['L', 9.25, 14.6, 0.05, 2.58, 0.06, 'bright', 0.45], ['L', 18.2, 22.4, 4.02, 4.85, 0.16, 'cosa', 0.1], ['L', 18.2, 22.4, 0, 4, 0.06, 'violet'],
    ['L', 0.5, 5.7, 3.95, 4.5, 0, 'script', 0, 'cloth'], ['L', 7.4, 12.6, 3.95, 4.5, 0, 'script', 0, 'cloth'],
    ['S', 6.75, 11.3, 2.35, 2.95, 0.2, 'first', 0.1], ['S', 21.3, 22.85, 0, 2.13, 0.06, 'olive'], ['S', 23.45, 25.85, 0, 2.23, 0.06, 'rust'],
  ],
  pictures: { pale: [500, 233, pale], bright: [420, 198, bright], cosa: [492, 98, accessories], violet: [280, 266, violet], script: [500, 53, script], first: [460, 60, first], olive: [140, 192, olive], rust: [225, 209, rust] },
  glows: [['L', 12, 1.3, 3.2, 3, 2, 1.2], ['L', 3.6, 1.2, 3, 2.6, 1.8, 0.8]],
  street: [
    // The map's scaffold hides the whole front, and the photos have none.
    ['clear', 'L', 1, 1.5, 3], ['clear', 'L', 5.5, 1.5, 3], ['clear', 'L', 10, 1.5, 3], ['clear', 'L', 14.5, 1.5, 3], ['clear', 'L', 19, 1.5, 3], ['clear', 'L', 22, 1.5, 3], ['clear', 'S', 1, 1.5, 3], ['clear', 'S', 5.5, 1.5, 3], ['clear', 'S', 10, 1.5, 3], ['clear', 'S', 14.5, 1.5, 3], ['clear', 'S', 19, 1.5, 3], ['clear', 'S', 23.5, 1.5, 3], ['clear', 'S', 26, 1.5, 3],
    ['clear', 'L', 1.4, 9.3, 1.5, 'tree'], ['clear', 'L', 1.5, 2.1, 1.5, 'tree'], ['mulberry', 'L', 3.5, 3.5, 1], ['orange', 'L', 9.2, 3.6, 1], ['mulberry', 'L', 15.1, 3.5, 0.9], ['scooter', 'L', 11, 3.2, 20], ['scooter', 'L', 7.4, 3.2, 20],
    ['orange', 'S', 3, 1.2, 1], ['orange', 'S', 12.3, 1.2, 1.1], ['orange', 'S', 19, 1.2, 1], ['pine', 'L', 2, 15.5, 1.1], ['pine', 'L', -5.7, 15.6, 1.1],
  ],
};

const LIME = 0xf3f1ea;
const sprayed = (a, b, seed) => (g, w, h) => { slats(g, 0, 0, w, h, '#a19c98', '#77726f'), blobs(g, w, h, [0.1, 0.28, 0.8, 0.5], 2, a, b, seed), scrawl(g, w * 0.1, h * 0.84, w * 0.8, h * 0.09, '#2a2a2c', seed + 1, 3); };
const orangey = (g, w, h) => { slats(g, 0, 0, w, h, '#8d8078', '#67594f'); for (let k = 0; k < 6; k++) scrawl(g, w * 0.06, h * (0.16 + 0.12 * k), w * 0.88, h * 0.15, '#b0703f', 70 + k, 3); scrawl(g, w * 0.1, h * 0.88, w * 0.8, h * 0.08, '#2a2a2c', 81, 3); };
const louvre = (g, w, h) => { slats(g, 0, 0, w, h, '#c9c6bc', '#8d8a80', 6), (g.fillStyle = '#dedbd1'), g.fillRect(0, 0, 4, h), g.fillRect(w - 4, 0, 4, h), g.fillRect(w / 2 - 4, 0, 8, h), g.fillRect(0, h * 0.48, w, 6), g.fillRect(0, 0, w, 5); };
const iron = (g, w, h) => { ground(g, w, h, '#2b2826'), (g.strokeStyle = '#6c6761'), (g.lineWidth = 1.2); for (const x of [0.06, 0.54]) { g.strokeRect(w * x, h * 0.05, w * 0.4, h * 0.55), g.strokeRect(w * x, h * 0.66, w * 0.4, h * 0.28); for (let k = 0; k < 4; k++) g.beginPath(), g.arc(w * (x + 0.2), h * (0.12 + 0.13 * k), w * 0.12, 0, 7), g.stroke(); } };
const poster = (g, w, h) => { ground(g, w, h, '#8d7fc4'), (g.fillStyle = '#5fa3c9'), g.fillRect(w * 0.3, h * 0.12, w * 0.4, h * 0.5), scrawl(g, w * 0.1, h * 0.72, w * 0.8, h * 0.08, '#e9e4f2', 5, 3), scrawl(g, w * 0.16, h * 0.86, w * 0.68, h * 0.05, '#e9e4f2', 6, 2); };
const tags = (g, w, h) => { ground(g, w, h, '#efece4'); for (let k = 0; k < 6; k++) scrawl(g, w * 0.08, h * (0.04 + 0.16 * k), w * 0.84, h * 0.1, ['#26262a', '#26262a', '#b5506a', '#26262a', '#5fb0b5', '#3a3a40'][k], 90 + k, 3); };
const old = {
  name: 'eleytherias-psaromiligkou old', at: AT, seed: 3542, levels: 2, gf: 3.6, fh: 4, back: 0, first: 9, paint: LIME, slab: [0.2, 0xe4e0d6],
  ring: [[4, 16.6, 1], [9, 25.7, 1], [-5.7, 33.7, 2], [-9.4, 26.9, 2], [-5.1, 24.6, 2], [-6.4, 22.2, 0]],
  frames: { O: { wall: 0 } }, worn: { O: 0.12 }, storeys: { 0: [[10.38, 'blind']], 1: [[16.74, 'blind']] },
  plain: [['O', 0, null, -0.8, 3.6, 0, LIME, 0.15]],
  panes: [['O', 5.45, 5.95, 5, 7, 0.05, WINDOW, 0, 1, 1], ['O', 6.25, 6.75, 5, 7, 0.05, WINDOW, 0, 1, 1]],
  boxes: [
    ['O', 0, 10.38, 7.2, 7.4, 0, 0.18, 0xdedad0], ['O', 0, 10.38, 7.4, 7.68, 0, 0.42, 0xe6e2d8], ['O', 0, 10.38, 7.68, 7.76, -0.1, 0.5, 0xa8674a], ['O', 0, 10.38, 7.76, 8.45, -0.25, 0, LIME], ...[0, 4.9, 9.9].map((u) => ['O', u, u + 0.48, 7.76, 8.75, -0.27, 0.05, 0xe6e2d8]),
    ['O', 0, 10.38, 3.35, 3.6, 0, 0.08, 0xdedad0], ['O', 0, 0.5, -0.8, 7.2, 0, 0.1, LIME], ['O', 1.9, 4.6, 3.6, 3.78, 0, 0.8, 0xdedad0], ['O', 7.6, 10.2, 3.6, 3.78, 0, 0.8, 0xdedad0],
    ...[2.2, 4.1, 7.9, 9.8].map((u) => ['O', u, u + 0.2, 3.25, 3.6, 0.08, 0.55, 0xdedad0]), ['O', 5.2, 5.48, -0.8, 4.7, 0, 0.14, 0xdedad0], ['O', 6.72, 7, -0.8, 4.7, 0, 0.14, 0xdedad0], ['O', 5.2, 7, 4.7, 4.88, 0, 0.24, 0xdedad0],
    ['O', 5.1, 7.1, -0.4, 0.35, 0, 0.7, 0xd3cec2], ['O', 5.25, 6.95, 0.35, 0.7, 0, 0.35, 0xd3cec2],
  ],
  rails: [['O', 1.95, 4.55, 3.78, 0.95, 0.76, 'ornate', 0x4a4a4c], ['O', 7.65, 10.15, 3.78, 0.95, 0.76, 'ornate', 0x4a4a4c]],
  boards: [['O', 2.4, 4.1, 0, 2.9, 0.06, 'blue'], ['O', 8.1, 9.8, 0, 2.9, 0.06, 'orangey'], ['O', 5.5, 6.7, 0.7, 3.5, 0.06, 'iron'], ['O', 5.5, 6.7, 3.65, 4.65, 0.08, 'poster'], ['O', 2.6, 3.9, 3.8, 6.9, 0.06, 'louvre'], ['O', 8.3, 9.6, 3.8, 6.9, 0.06, 'louvre'], ['O', 0.8, 2.1, 0.2, 2.8, 0.05, 'tags'], ['O', 7.05, 8, 0.2, 2.8, 0.05, 'tags']],
  pictures: { blue: [130, 222, sprayed('#5fb3cf', '#e0e6ea', 33)], orangey: [130, 222, orangey], iron: [96, 224, iron], poster: [110, 92, poster], louvre: [70, 160, louvre], tags: [100, 200, tags] },
  street: [['clear', 'O', 8.9, 8, 1.5, 'tree']],
};

const PINK = 0xc78f90;
const bag = (g, x, y, s, col) => { (g.fillStyle = col), g.fillRect(x, y, s, s * 0.8), (g.strokeStyle = col), (g.lineWidth = 2), g.beginPath(), g.arc(x + s / 2, y, s * 0.3, Math.PI, 0), g.stroke(); };
// The letters of the game have no Chinese ones: these are drawn, each on a field of ten by ten.
const HAN = ['5 0 4 2|2 2 8 2 8 10 2 10 2 2|2 5 8 5|2 7.5 8 7.5', '3 0 0 4|2 3 2 10|6 0 7 1|4 2 10 2|5 4 9 4|5 6 9 6|5 8 9 8 9 10 5 10 5 8', '1 1 9 1 9 10 1 10 1 1|3 3 7 3|3 5 7 5|3 8 7 8|5 3 5 8', '1 0 1 10|1 1 4 1 2 4 4 6 2 7|5 1 9 1|4 4 10 4|7 4 7 10 6 9|5 6 4 9|9 6 10 9', '4 0 1 1 1 4 4 3|5 1 9 1 8 4 7 4|7 1 5 4|2 5 8 5 8 8|2 5 2 8|5 6 5 8 1 10|6 8 9 10', '2 0 8 0 8 4 2 4 2 0|2 2 8 2|3 4 0 7|2 6 9 6 8 10 7 9|5 6 2 9|7 6 4 10', '4 0 0 5|6 0 10 5|5 5 2 9 8 9|7 7 9 10', '1 1 9 1 9 10 7 9|1 3 7 3|2 5 6 5 6 8 2 8 2 5'];
const han = (g, x, y, size, col) => {
  (g.strokeStyle = col), (g.lineWidth = size * 0.1), g.beginPath();
  HAN.forEach((sign, k) => sign.split('|').forEach((line) => { const n = line.split(' ').map(Number); for (let i = 0; i < n.length; i += 2) g[i ? 'lineTo' : 'moveTo'](x + size * (k * 1.18 + n[i] / 10), y + (size * n[i + 1]) / 10); })); g.stroke();
};
const trade = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#cda86a'), f.addColorStop(0.5, '#e0c078'), f.addColorStop(1, '#d39a4c'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  says(g, 'ΧΟΝΔΡΙΚΗ-ΛΙΑΝΙΚΗ', w * 0.175, h * 0.2, w * 0.15, 'serif', h * 0.2, '#3a2a22'); ['#2a2a2e', '#2f2b30', '#a5262b', '#33343a', '#b8502e'].forEach((c, k) => bag(g, w * (0.105 + 0.034 * k), h * 0.48, h * 0.3, c)); bag(g, w * 0.015, h * 0.3, h * 0.5, '#26262a');
  han(g, w * 0.49 - h * 0.47 * 4.63, h * 0.08, h * 0.47, '#b3202a'), says(g, 'ZI XIN INTERNATIONAL TRADE COMPANY', w * 0.49, h * 0.74, w * 0.37, 'serif', h * 0.22, '#a5262b');
  ['#27407a', '#5f7f9a', '#b9a183', '#c0434a', '#cbb79a'].forEach((c, k) => bag(g, w * (0.7 + 0.036 * k), h * (0.36 + 0.14 * (k % 2)), h * 0.32, c));
};
const plum = (g, w, h) => { slats(g, 0, 0, w, h, '#96807f', '#735f60'), blobs(g, w, h, [0.02, 0.4, 0.94, 0.42], 2, '#4b3f86', '#a9a3c6', 14), scrawl(g, w * 0.12, h * 0.16, w * 0.7, h * 0.1, '#3a3032', 15, 3); };
const drips = (g, w, h) => { ground(g, w, h, '#c78f90'); for (let k = 0; k < 4; k++) scrawl(g, w * 0.2, h * (0.08 + 0.23 * k), w * 0.6, h * 0.18, k ? '#4a3f8c' : '#58a58e', 100 + k, 6); };
const lattice = (g, w, h) => { ground(g, w, h, '#8a7c7a'), (g.fillStyle = '#3a3436'); for (const x of [0.1, 0.55]) for (let a = 0; a < 3; a++) for (let b = 0; b < 5; b++) g.fillRect(w * (x + 0.12 * a), h * (0.05 + 0.1 * b), w * 0.1, h * 0.085); (g.fillStyle = '#5f5553'), g.fillRect(w * 0.49, 0, 4, h); };
const traders = {
  name: 'eleytherias-psaromiligkou trade', at: AT, seed: 3532, levels: 3, gf: 4.3, fh: 3.3, back: 0, first: 1, paint: 0xd8c591, slab: [0.24, 0xcf9d96],
  ring: [[-26.8, 19.9, 1], [-17.7, 14.4, 0], [-11.8, 25.4, 2], [-21.1, 30.5, 0]],
  frames: { T: { wall: 0 } }, flats: { rail: 'bars', iron: 0xb9b0a6, cloth: false }, storeys: { 0: [[1.6, 'blind'], [10.63, 'flats']] },
  plain: [['T', 0, null, -0.8, 4.3, 0, PINK, 0.3]],
  panes: [['T', 2.15, 3.25, 0, 2.3, 0.05, DOOR], ['T', 3.3, 5, 0.15, 2.7, 0.05, SHOP, SMALL], ['T', 5.6, 8.5, 0.15, 2.7, 0.05, SHOP, SMALL, 2]],
  boxes: [['T', 0, 10.63, 4.06, 4.3, 0, 0.9, 0xcf9d96], ['T', 8.85, 10.45, 2.35, 2.7, 0, 0.25, 0xc9a5a0]],
  cloths: [['T', 2, 5.8, 10.6, 1.4, 1, 0xb9b4ab], ['T', 6, 10.2, 10.6, 1.4, 0.5, 0xb3aea6]],
  boards: [['T', 0.05, 10.5, 2.8, 3.85, 0.12, 'trade', 0.1], ['T', 0.2, 1.65, 0, 2.7, 0.06, 'plum'], ['T', 1.68, 2.12, 0.1, 2.6, 0.05, 'drips'], ['T', 5.05, 5.55, 0.1, 2.6, 0.05, 'drips'], ['T', 9, 10.3, 0, 2.3, 0.06, 'lattice']],
  pictures: { trade: [700, 70, trade], plum: [120, 223, plum], drips: [44, 220, drips], lattice: [110, 195, lattice] },
  glows: [['T', 5, 1.2, 2.8, 2.4, 1.8, 0.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_25': { 3546: corner, 3542: old, 3532: traders }, '13_24': { 25684: long } };
