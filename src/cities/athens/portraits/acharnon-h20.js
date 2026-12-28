// Αχαρνών, first house after the big junction (children's clothes shop in a red frame). Measured on Mapillary 538548934318961, 705140300519031, 547404360329085, 720146909433015 and 5291802564196121 (February 2022).
// Two photographs from different places put the shop front 1.2 m behind the wall of the map and 2.5 m short of its left end: hence the ring.
import { ground, says } from './draw.js';

const AT = [-298, -5538];
const RED = 0xc8190f, DARK = 0x3b3f44, CREAM = 0xd8cfb4, OCHRE = 0xd49a35, PALE = 0xcfcbb8, IRON = 0x6d4b43;

function name(g, w, h) {
  ground(g, w, h, '#c8190f');
  for (const [d, col] of [[5, '#7d0d08'], [0, '#f4f0ea']]) {
    (g.strokeStyle = col), (g.lineWidth = 7), (g.lineJoin = 'round');
    says(g, 'ORCHESTRA', w * 0.5 + d, h * 0.32 + d, w * 0.74, 'plain', h * 0.46, col, 900), g.strokeText('ORCHESTRA', w * 0.5 + d, h * 0.32 + d, w * 0.74);
    says(g, 'STOCK', w * 0.72 + d, h * 0.75 + d, w * 0.3, 'plain', h * 0.34, col, 900), g.strokeText('STOCK', w * 0.72 + d, h * 0.75 + d, w * 0.3);
    (g.fillStyle = col), g.fillRect(w * 0.13 + d, h * 0.71 + d, w * 0.4, h * 0.07);
  }
}
function icons(g, w, h) {
  ground(g, w, h, '#3b3f44');
  ['#c8231b', '#e07a22', '#6b7075'].forEach((col, k) => {
    const x = w * (0.04 + 0.33 * k), a = h * 0.8, y = h * 0.1; (g.fillStyle = '#f0eeea'), g.fillRect(x, y, a, a), (g.fillStyle = col), g.fillRect(x + 4, y + 4, a - 8, a - 8), (g.fillStyle = '#f0eeea');
    if (k === 0) g.fillRect(x + a * 0.33, y + a * 0.27, a * 0.34, a * 0.5), g.fillRect(x + a * 0.2, y + a * 0.27, a * 0.6, a * 0.18);
    else if (k === 1) g.beginPath(), g.ellipse(x + a / 2, y + a / 2, a * 0.27, a * 0.13, -0.7, 0, 7), g.fill();
    else (g.strokeStyle = '#f0eeea'), (g.lineWidth = 4), g.beginPath(), g.arc(x + a / 2, y + a / 2, a * 0.22, 0, 7), g.stroke();
  });
}
function club(g, w, h) {
  ground(g, w, h, '#3b3f44'), says(g, 'Club Orchestra', w * 0.74, h * 0.3, w * 0.46, 'plain', h * 0.32, '#eceae6', 500);
  says(g, '24h/24h', w * 0.2, h * 0.72, w * 0.27, 'plain', h * 0.28, '#eceae6'), says(g, 'www.shop-orchestra.com', w * 0.67, h * 0.72, w * 0.61, 'plain', h * 0.24, '#eceae6', 500);
}
function cut(g, x, y, w, h) {
  (g.fillStyle = '#b3182a'), g.fillRect(x, y, w, h), (g.fillStyle = '#efe9e4'), g.fillRect(x + w * 0.2, y + h * 0.14, w * 0.6, h * 0.34), g.fillRect(x + w * 0.2, y + h * 0.53, w * 0.6, h * 0.34);
  says(g, '-70', x + w / 2, y + h * 0.31, w * 0.5, 'plain', h * 0.18, '#b3182a'), says(g, '-50', x + w / 2, y + h * 0.7, w * 0.5, 'plain', h * 0.18, '#b3182a');
}
// By day the glass is nearly black in the photographs, and the lit rooms of the game are far too bright for it: so the windows are painted.
function glass(g, w, h, n) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#6d7a7e'), f.addColorStop(0.16, '#59656a'), f.addColorStop(0.17, '#22282a'), f.addColorStop(0.75, '#2c3132'), f.addColorStop(1, '#5d6260'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#c9ccc8'), g.fillRect(w * 0.04, h * 0.5, w * 0.92, 2); for (let k = 0; k < 9; k++) g.fillRect(w * (0.07 + 0.105 * k), h * 0.5, 4, 6);
  (g.fillStyle = '#a9b0b0'); for (let k = 1; k < n; k++) g.fillRect((w * k) / n - 1, 0, 3, h); g.fillRect(0, h - 5, w, 5);
}
const show = (posters, cot) => (g, w, h) => {
  glass(g, w, h, 2), (g.fillStyle = '#a7b2b0'), g.fillRect(cot ? w * 0.96 : 0, h * 0.1, w * 0.04, h * 0.9);
  for (const x of posters) cut(g, w * x, h * 0.51, 66, 104);
  if (cot) {
    (g.fillStyle = '#dcdcd6'), g.fillRect(w * 0.03, h * 0.65, w * 0.14, h * 0.32), g.beginPath(), g.moveTo(w * 0.37, h * 0.72), g.lineTo(w * 0.5, h * 0.86), g.lineTo(w * 0.24, h * 0.86), g.fill();
    for (let k = 0; k < 9; k++) g.fillRect(w * (0.25 + 0.03 * k), h * 0.85, 4, h * 0.12); (g.fillStyle = '#9a6d3f'), g.fillRect(w * 0.6, h * 0.82, w * 0.2, h * 0.15), (g.fillStyle = '#e4e2da'), g.fillRect(w * 0.6, h * 0.8, w * 0.2, h * 0.03);
    (g.strokeStyle = '#e4e2da'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.84, h * 0.81), g.lineTo(w * 0.93, h * 0.97), g.moveTo(w * 0.93, h * 0.81), g.lineTo(w * 0.84, h * 0.97), g.stroke();
  } else (g.fillStyle = '#35b08c'), g.beginPath(), g.ellipse(w * 0.27, h * 0.86, w * 0.09, h * 0.06, 0.8, 0, 7), g.fill(), (g.fillStyle = '#dcdcd6'), g.fillRect(w * 0.62, h * 0.84, w * 0.27, h * 0.13);
};
function entry(g, w, h) {
  glass(g, w, h, 4); const cols = ['#7e2f35', '#8a8f94', '#40506a', '#b9a58c', '#a34a63'];
  for (let k = 0; k < 26; k++) (g.fillStyle = cols[k % 5]), g.fillRect(w * (0.24 + 0.02 * k), h * (0.56 + 0.05 * (k % 3)), 7, h * 0.13); (g.fillStyle = '#d5d6d1'), g.fillRect(w * 0.27, h * 0.76, w * 0.07, h * 0.2), g.fillRect(w * 0.66, h * 0.76, w * 0.07, h * 0.2);
}
/** The strip of office windows over the shop, with hanging blinds behind them. */
const strip = (n) => (g, w, h) => {
  ground(g, w, h, '#77766f'); const b = w / n;
  for (let k = 0; k < n; k++) { (g.fillStyle = k % 3 === 1 ? '#5f6260' : '#85847c'), g.fillRect(k * b, 0, b, h), (g.fillStyle = 'rgba(40,42,42,.3)'); for (let x = 4; x < b; x += 7) g.fillRect(k * b + x, 0, 2, h); }
  (g.fillStyle = '#c8c5b8'); for (let k = 0; k <= n; k++) g.fillRect(k * b - 2, 0, 4, h); g.fillRect(0, 0, w, 3), g.fillRect(0, h - 4, w, 4);
};
const sale = (g, w, h) => { ground(g, w, h, '#a3151d'); ['SALE', 'SOLDES', 'SALDI', 'ΕΚΠΤΩΣΕΙΣ', 'REBAIXES'].forEach((t, k) => says(g, t, w / 2, h * (0.14 + 0.18 * k), w * 0.86, 'plain', h * 0.12, '#f1ebe6')); };
// The photographs on the side wall show children: here only their clothes, in the same colours.
function wear(g, w, h) {
  ground(g, w, h, '#eceae4'); const b = w / 3;
  [['#2467a6', '#d9e2e6', '#3d4f74'], ['#cf3f8e', '#e9c9d6', '#8b8db4'], ['#1d2b52', '#2b8f98', '#1a2340']].forEach(([coat, shirt, legs], k) => {
    const x = b * (k + 0.5), form = (...p) => { g.beginPath(); for (const [dx, y] of p) g.lineTo(x + b * dx, h * y); g.closePath(), g.fill(); };
    (g.fillStyle = legs), form([-0.19, 0.6], [0.19, 0.6], [0.2, 0.97], [0.04, 0.97], [0, 0.7], [-0.04, 0.97], [-0.2, 0.97]);
    (g.fillStyle = coat); for (const s of [-1, 1]) form([0.2 * s, 0.32], [0.29 * s, 0.35], [0.36 * s, 0.6], [0.27 * s, 0.61], [0.2 * s, 0.44]);
    form([-0.12, 0.3], [0.12, 0.3], [0.25, 0.34], [0.23, 0.64], [-0.23, 0.64], [-0.25, 0.34]), (g.fillStyle = shirt), form([-0.08, 0.3], [0.08, 0.3], [0.05, 0.64], [-0.05, 0.64]);
    (g.fillStyle = 'rgba(255,255,255,.75)'); for (let n = 0; n < 8; n++) g.fillRect(x + b * (n % 2 ? 0.13 : -0.17), h * (0.36 + 0.035 * n), 4, 4);
  });
  (g.fillStyle = '#2f3337'); for (const x of [0, b - 3, 2 * b - 3, w - 5]) g.fillRect(x, 0, 6, h); g.fillRect(0, h * 0.37, w, 4);
}

const stops = [0.5, 2.6, 4.7, 9.3, 12.6, 15.2];
const orchestra = {
  name: 'acharnon-h20 orchestra', at: AT, seed: 4962, levels: 5, gf: 10, fh: 3.3, back: 1, first: 1, paint: 0xd3c39c, slab: [0.36, CREAM],
  flats: { rail: 'bars', iron: IRON, cloth: false },
  ring: [[29.5, 9, 1], [17.9, 25, 1], [-2.33, 10.73, 1], [3.39, -7.19, 1]],
  frames: { E: { wall: 0 }, S: { wall: 1 }, W: { wall: 2 }, N: { wall: 3 } },
  storeys: {
    0: [[6.5, 'flats'], [13, 'flats'], [19.76, 'flats']], 1: [[6.2, 'flats', { deep: 1.5 }], [12.4, 'flats', { deep: 1.5 }], [18.6, 'flats'], [24.76, 'flats']],
    2: [[6.2, 'flats', { deep: 1.5, tint: 0xb99c7c }], [12.5, 'flats', { deep: 1.5, tint: 0xb99c7c }], [18.81, 'flats', { deep: 1.5, tint: 0xb99c7c }]], 3: [[7.6, 'flats'], [15.3, 'flats'], [23, 'flats'], [30.73, 'flats']],
  },
  plain: [
    ['W', 0, 5.6, -0.8, 6.4, 0, DARK], ['W', 11.35, null, -0.8, 6.4, 0, DARK], ['W', 5.6, 11.35, 4.45, 6.4, 0, DARK], ['W', 5.6, 11.35, -0.8, 4.45, -1.2, DARK], ['W', 0, null, 6.4, 10, 0, CREAM],
    ['S', 0, 11, -0.8, 6.4, 0, DARK], ['S', 11, null, -0.8, 6.4, 0, 0xb9ae96], ['S', 0, null, 6.4, 10, 0, CREAM],
    ['N', 0, 26, -0.8, 10, 0, 0xc4b999], ['N', 26, null, -0.8, 6.4, 0, DARK], ['N', 26, null, 6.4, 10, 0, CREAM], ['E', 0, null, -0.8, 10, 0, 0xc4b999],
  ],
  boxes: [
    ['W', 4.46, 5.6, -0.8, 6.65, -1.2, 0.3, RED], ['W', 11.35, 12.57, -0.8, 6.65, -1.2, 0.3, RED], ['W', 5.6, 11.35, 4.45, 6.65, -1.2, 0.3, RED],
    ['W', 0, 4.46, 5.1, 6.45, 0, 0.14, DARK], ['W', 12.57, 18.81, 5.1, 6.45, 0, 0.14, DARK], ['W', 0, 0.6, -0.8, 5.1, 0, 0.14, DARK], ['W', 18.15, 18.81, -0.8, 5.1, 0, 0.14, DARK],
    ...stops.map((u) => ['W', u, u + 1.7, -0.1, 0.12, 0.7, 0.86, 0x2a2825]),
    ...[0.2, 4.9, 9.6, 14.2].map((u) => ['W', u, u + 4.4, 17.75, 19.6, 1.6, 1.64, PALE]),
  ],
  floors: [['W', [[5.6, 0], [11.35, 0], [11.35, -1.2], [5.6, -1.2]], 0.03, true, 0x8d8a84]],
  // They hang from the edge of the balcony above, and steeply: a flatter one is seen edge on from the road and vanishes.
  cloths: [
    ['W', 0.3, 5.7, 12.9, 0.75, 1.3, OCHRE, 0.85], ['W', 6, 12, 12.9, 0.75, 1.3, 0xb9b3a4, 0.85], ['W', 12.4, 18.5, 12.9, 0.75, 1.3, 0x6d5648, 0.85],
    ['W', 0.3, 6, 16.2, 0.75, 1.3, OCHRE, 0.85], ['W', 6.3, 12.2, 16.2, 0.75, 1.3, 0xcf9c42, 0.85], ['W', 12.5, 18.5, 16.2, 0.75, 1.3, OCHRE, 0.85], ['S', 2.4, 10.4, 16.2, 0.75, 1.3, OCHRE, 0.85],
  ],
  boards: [
    ['W', 4.5, 12.53, 4.55, 6.6, 0.33, 'name', 0.45], ['W', 0.5, 2.9, 5.42, 6.2, 0.17, 'icons', 0.3], ['W', 13.7, 18.6, 5.2, 6.35, 0.17, 'club', 0.3],
    ['W', 0.62, 4.44, 0.08, 5.08, 0.06, 'left', 0.12], ['W', 12.6, 18.13, 0.08, 5.08, 0.06, 'right', 0.12], ['W', 5.62, 11.33, 0.05, 4.43, -1.15, 'entry', 0.2],
    ['W', 0.5, 18.4, 6.55, 9.15, 0.05, 'strip'], ['S', 0.8, 5.2, 6.55, 9.15, 0.05, 'few'], ['S', 6.6, 11, 6.55, 9.15, 0.05, 'few'],
    ['W', 5.75, 6.75, 0.3, 2.5, -1.11, 'sale', 0.15], ['W', 10.2, 11.2, 0.3, 2.5, -1.11, 'sale', 0.15],
    ['S', 1, 7.5, 0.4, 5.8, 0.06, 'wear', 0.15],
  ],
  pictures: { name: [690, 176, name], icons: [240, 78, icons], club: [490, 115, club], left: [286, 375, show([0.2, 0.6])], right: [414, 375, show([0.16, 0.66], true)], entry: [400, 306, entry], strip: [640, 93, strip(10)], few: [160, 93, strip(4)], sale: [100, 220, sale], wear: [585, 486, wear] },
  glows: [['W', 8.5, 1.5, 4, 3, 2.6, 1.4], ['W', 15.3, 1.3, 3.4, 2.4, 2, 1]],
  street: [['clear', 'W', -1.3, 9.3, 2, 'tree'], ['clear', 'W', 8.2, 8.8, 2, 'tree']],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_4': { 4962: orchestra } };
