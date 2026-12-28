// Πασιτέλους with Κρησίλα in Παγκράτι. Measured on Mapillary 175258484943429, 192475459811010, 1515772558872967, 185458573921768 and 729621508098938 (May 2022), and on
// 538649657914486, 3110031075924854, 1126139597955969, 317171683922927, 172563808519827, 1582954285433312 and 545456617286066 (February 2022) for what the leaves and vans hid later.
// The map draws the salmon and the cream house up to two metres off from where they stand; they keep to the map so that the pavements stay whole, and only the places along the walls are corrected.
import { WINDOW, ground, says } from './draw.js';

const AT = [984, 914];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const slats = (g, x, y, w, h, col, dark, step = 6) => { box(g, col, x, y, w, h); for (let k = y + 2; k < y + h; k += step) box(g, dark, x, k, w, 2); };
const glass = (g, x, y, w, h, a = '#56636a', b = '#1b2024') => { const f = g.createLinearGradient(x, y, x + w * 0.5, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };

/** Strokes that look like tags from the road and spell nothing. */
const tag = (back, cols, seed) => (g, w, h) => {
  ground(g, w, h, back); const r = dice(seed); (g.lineCap = 'round'), (g.lineJoin = 'round');
  cols.forEach((col, k) => {
    const n = cols.length, a = (w / n) * 0.8, x0 = (w * (k + 0.1)) / n, y0 = h * (0.12 + 0.2 * r()), b = h * 0.55; g.strokeStyle = col;
    for (let i = 0; i < 6; i++) { // one crooked letter after another, each over the edge of the last
      const x = x0 + (a * i) / 6.5, c = a / 5; (g.lineWidth = 2 + 2.5 * r()), g.beginPath(), g.moveTo(x, y0 + b * (0.2 + 0.7 * r()));
      g.bezierCurveTo(x + c * r(), y0 - b * 0.2 * r(), x + c * (0.6 + r()), y0 + b * 0.4 * r(), x + c * r(), y0 + b * (0.4 + 0.4 * r())), g.lineTo(x + c * (0.5 + 0.8 * r()), y0 + b * (0.5 + 0.6 * r())), g.stroke();
    }
    (g.lineWidth = 2), g.beginPath(), g.moveTo(x0, y0 + b * 1.15), g.quadraticCurveTo(x0 + a / 2, y0 + b, x0 + a, y0 + b * 1.2), g.stroke();
  });
};
const window2 = (frame, shut) => (g, w, h) => {
  ground(g, w, h, frame); glass(g, 7, 7, w - 14, h - 14); if (shut) slats(g, 7, 7, w - 14, (h - 14) * shut, '#6b3a30', '#4c2720');
  box(g, frame, w / 2 - 3, 7 + (h - 14) * shut, 6, h);
};
const barred = (back) => (g, w, h) => { ground(g, w, h, '#24272a'); slats(g, 4, 4, w - 8, h - 8, back, '#3a3b3a', 8); for (let x = 3; x < w; x += 11) box(g, '#dedbd2', x, 0, 4, h); box(g, '#dedbd2', 0, 0, w, 4), box(g, '#dedbd2', 0, h * 0.5, w, 4), box(g, '#dedbd2', 0, h - 4, w, 4); };
const plaque = (g, w, h) => { ground(g, w, h, '#2c5a96'); (g.strokeStyle = '#e4e8ee'), (g.lineWidth = 2), g.strokeRect(2, 2, w - 4, h - 4); for (let k = 0; k < 6; k++) box(g, '#e4e8ee', 8 + k * 7, h * 0.35, 4, h * 0.28); };
const breeze = (g, w, h) => { ground(g, w, h, '#cfc7b4'); for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) (g.fillStyle = '#3b3732'), g.beginPath(), g.arc((w * (x + 0.5)) / 4, (h * (y + 0.5)) / 4, w * 0.09, 0, 7), g.fill(); };

/** Courses of split stone, honey to pink. */
const stones = (g, w, h, m, seed) => {
  ground(g, w, h, '#8f6d4e'); const r = dice(seed), cols = ['#b98a5f', '#a97a54', '#c49a70', '#b07c5c', '#9d7350', '#c7a57e'], t = m * 0.13;
  for (let y = 0; y < h; y += t) for (let x = -m * 0.4 * r(); x < w; ) { const a = m * (0.2 + 0.4 * r()); box(g, cols[(r() * 6) | 0], x + 1, y + 1, a - 1.5, t - 1.5), (x += a); }
};
const gate = (g, x, y, w, h) => { (g.strokeStyle = '#8b9092'), (g.lineWidth = 3), g.strokeRect(x, y, w, h); const n = Math.max(2, Math.round(w / h / 0.9)), b = w / n; g.lineWidth = 2; g.beginPath(); for (let k = 0; k < n; k++) g.moveTo(x + k * b, y), g.lineTo(x + k * b + b, y + h), g.moveTo(x + k * b + b, y), g.lineTo(x + k * b, y + h), g.moveTo(x + k * b, y), g.lineTo(x + k * b, y + h); g.stroke(); };
const parking = (g, x, y, w, h) => { glass(g, x, y, w, h, '#2b2723', '#15130f'); box(g, '#5a4636', x + w * 0.12, y, w * 0.08, h), box(g, '#4f4a40', x + w * 0.55, y + h * 0.18, w * 0.2, h * 0.2), box(g, '#3a3f46', x + w * 0.3, y + h * 0.55, w * 0.5, h * 0.3); };
const leaves = (g, x, y, w, h, seed) => { const r = dice(seed); box(g, '#1f2b1b', x, y, w, h); for (let k = 0; k < 160; k++) box(g, ['#2f4527', '#3d5a30', '#26371f'][k % 3], x + (w - 6) * r(), y + (h - 5) * r(), 6, 5); };
function garage(g, w, h) { // u 0 to 10
  const m = w / 10; stones(g, w, h, m, 5); box(g, '#a84f43', m * 9.55, 0, m * 0.45, h);
  slats(g, m * 3.1, h - m * 3, m * 2.45, m * 3, '#c9bd98', '#a89c7a', 7); box(g, '#d3c9a8', m * 3.1, h - m * 3.25, m * 2.45, m * 0.27);
  (g.strokeStyle = '#2f2f2c'), (g.lineWidth = 4), g.beginPath(), g.moveTo(m * 3.5, h - m * 1.1); for (let k = 0; k < 7; k++) g.quadraticCurveTo(m * (3.6 + 0.24 * k), h - m * (k % 2 ? 1 : 1.9), m * (3.75 + 0.24 * k), h - m * (k % 2 ? 1.7 : 1.1)); g.stroke();
  parking(g, m * 5.75, h - m * 3.1, m * 3.75, m * 3.1); box(g, '#9a9b98', m * 7.6, h - m * 3.1, m * 0.12, m * 3.1); gate(g, m * 5.8, h - m * 1.35, m * 1.75, m * 1.2), gate(g, m * 7.75, h - m * 1.35, m * 1.7, m * 1.2);
  for (const u of [6.7, 8.6]) box(g, '#eceae4', m * u, h - m, m * 0.24, m * 0.3), box(g, '#c33a33', m * (u + 0.05), h - m * 0.93, m * 0.14, m * 0.14);
}
function porch(g, w, h) { const m = w / 6.06; stones(g, w, h, m, 9); parking(g, m * 0.45, h - m * 3.1, m * 2.8, m * 1.6), leaves(g, m * 0.45, h - m * 2.45, m * 2.6, m * 0.95, 3); }
function entry(g, w, h) { const m = w / 4.75; stones(g, w, h, m, 13); parking(g, m * 1.2, h - m * 3.1, m * 3.2, m * 3.1); gate(g, m * 1.25, h - m * 1.35, m * 2, m * 1.2), gate(g, m * 3.4, h - m * 1.35, m * 0.95, m * 1.2); box(g, '#9a9b98', m * 3.28, h - m * 3.1, m * 0.08, m * 3.1); box(g, '#eceae4', m * 1.9, h - m, m * 0.26, m * 0.34); }

function hall(g, w, h) { // the entrance of the brown house: white marble round dark glass
  ground(g, w, h, '#dad6cc'); box(g, '#4a4338', w * 0.09, h * 0.06, w * 0.82, h * 0.2); for (let k = 0; k < 26; k++) box(g, '#6d6352', w * (0.1 + 0.031 * k), h * 0.08, 3, h * 0.16);
  glass(g, w * 0.09, h * 0.27, w * 0.82, h * 0.7, '#3e4344', '#141617'); for (const x of [0.09, 0.36, 0.63, 0.89]) box(g, '#201d1a', w * x, h * 0.26, 6, h * 0.72);
}
function grid(g, w, h) { glass(g, 0, 0, w, h, '#4b565b', '#15191b'); for (let k = 0; k <= 4; k++) box(g, '#17181a', (w - 7) * (k / 4), 0, 7, h); for (let k = 0; k <= 5; k++) box(g, '#17181a', 0, (h - 7) * (k / 5), w, 7); box(g, 'rgba(210,222,226,.3)', w * 0.78, h * 0.05, w * 0.18, h * 0.12); }
function loggia(g, w, h) { glass(g, 0, 0, w, h, '#a9a79f', '#87857e'); box(g, '#4d3a30', w * 0.66, h * 0.16, w * 0.24, h); slats(g, w * 0.67, h * 0.17, w * 0.22, h * 0.45, '#6b4a3a', '#4b3227'); box(g, '#e3e2dc', w * 0.16, h * 0.1, w * 0.26, h * 0.24), box(g, '#6d6f6e', w * 0.2, h * 0.13, w * 0.12, h * 0.18); box(g, 'rgba(0,0,0,.25)', 0, 0, w, h * 0.06); }
function peach(g, w, h) {
  ground(g, w, h, '#cf9f78'); (g.fillStyle = '#a97f60'); for (let y = 0.12; y < 1; y += 0.08) g.fillRect(0, h * y, w, 1.5);
  box(g, '#a67a5d', w * 0.17, h * 0.13, w * 0.66, h * 0.87), box(g, '#8f6750', w * 0.17, h * 0.13, w * 0.66, h * 0.08); box(g, '#e6d9c4', w * 0.4, h * 0.155, w * 0.18, h * 0.02);
  box(g, '#4b4f50', w * 0.36, h * 0.21, w * 0.45, h * 0.72); (g.strokeStyle = '#a5a7a0'), (g.lineWidth = 1.5); for (const x of [0.39, 0.61]) { g.strokeRect(w * x, h * 0.3, w * 0.17, h * 0.55); for (let k = 0; k < 9; k++) g.beginPath(), g.ellipse(w * (x + 0.085), h * (0.33 + 0.06 * k), w * 0.055, h * 0.026, 0, 0, 7), g.stroke(); }
  box(g, '#d8d3c8', w * 0.1, h * 0.93, w * 0.84, h * 0.07);
}
function pinkShop(g, w, h) { // empty, u 0 to 6.3
  const m = w / 6.3, Y = (y) => h - y * m; ground(g, w, h, '#a9b1b0');
  const lattice = (x, y, a, b) => { box(g, '#4c5254', x, y, a, b); (g.strokeStyle = '#b98a9c'), (g.lineWidth = 1.2), g.save(), g.beginPath(), g.rect(x, y, a, b), g.clip(), g.beginPath(); for (let k = -b; k < a; k += 9) g.moveTo(x + k, y), g.lineTo(x + k + b, y + b), g.moveTo(x + k + b, y), g.lineTo(x + k, y + b); g.stroke(), g.restore(); };
  const pane = (u, a, low) => { box(g, '#7f1f40', m * u, Y(3.05), m * a, m * (3.05 - low)); glass(g, m * u + 5, Y(2.6), m * a - 10, m * (2.6 - low) - 6, '#7d8886', '#4b5453'); lattice(m * u + 4, Y(3.02), m * a - 8, m * 0.4); };
  lattice(0, Y(3.05), m * 0.85, m * 1.6), box(g, '#3a3c3d', m * 0.2, Y(1.15), m * 0.4, m * 0.6); pane(0.9, 1.05, 0.7), pane(1.97, 0.7, 0.1), pane(3.3, 0.95, 0.1), pane(4.27, 1.75, 0.75);
  box(g, '#bb7f95', 0, 0, m * 1.28, Y(3.1)), box(g, '#cfc7a6', m * 1.28, 0, m * 2.87, Y(3.1) - 2), box(g, '#bb7f95', m * 4.2, 0, m * 2.1, Y(3.1));
}
function salon(g, w, h) { // u 8.9 to 13.86
  const m = w / 4.96, Y = (y) => h - y * m; ground(g, w, h, '#62626e'); (g.fillStyle = '#52525d'); for (let y = 0.5; y < 4; y += 0.5) g.fillRect(0, Y(y), w, 2);
  box(g, '#a3a6a5', m * 0.2, Y(3.05), m * 1, m * 2.6); box(g, '#b2b4b2', m * 1.75, Y(3.05), m * 2.75, m * 2.95); box(g, '#8f9291', m * 2.55, Y(2.4), 2, m * 2.2), box(g, '#8f9291', m * 2.55, Y(2.4), m * 1.1, 2);
  (g.strokeStyle = '#d9dadb'), (g.lineWidth = 5); g.beginPath(); for (let k = 0; k < 8; k++) g.moveTo(m * (2.2 + 0.24 * k), Y(3.55)), g.lineTo(m * (2.28 + 0.24 * k), Y(3.8)); g.stroke(); says(g, 'ΚΟΜΜΩΤΗΡΙΟ', m * 3.1, Y(3.28), m * 2, 'plain', m * 0.26, '#d9dadb');
}
function mural(g, w, h) { // the painted front of a kindergarten: meadow, mushrooms round the windows, a cloud on the balcony, a wooden hut for a gate
  ground(g, w, h, '#e6d58c'); const m = w / 5.36, disc = (x, y, r, col) => ((g.fillStyle = col), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill());
  disc(m * 1.6, h * 0.17, m * 0.42, '#f0b03c'); for (const [x, c] of [[0.3, '#7fa9c9'], [1.9, '#7fa9c9']]) box(g, '#f2ead0', m * x, h * 0.13, m * 0.95, h * 0.2), glass(g, m * x + 5, h * 0.14, m * 0.95 - 10, h * 0.18), (g.fillStyle = c), g.beginPath(), g.arc(m * (x + 0.47), h * 0.14, m * 0.56, Math.PI, 0), g.fill();
  for (let k = 0; k < 11; k++) disc(m * (1.2 + 0.24 * k), h * (0.38 + 0.025 * (k % 3)), m * 0.3, k % 2 ? '#a9cbe0' : '#e9eef0');
  g.fillStyle = '#86b04e'; g.beginPath(), g.moveTo(0, h), g.lineTo(0, h * 0.8), g.quadraticCurveTo(m * 0.9, h * 0.66, m * 1.9, h * 0.8), g.quadraticCurveTo(m * 2.7, h * 0.7, m * 3.6, h * 0.82), g.lineTo(w, h), g.fill(); g.strokeStyle = '#5f8c3a', g.lineWidth = 3; for (let k = 0; k < 4; k++) g.beginPath(), g.arc(m * (0.5 + 0.9 * k), h * 1.02, m * 0.8, Math.PI * 1.15, Math.PI * 1.85), g.stroke();
  for (const x of [0.45, 1.65]) box(g, '#f2ead0', m * x, h * 0.58, m * 0.75, h * 0.16), glass(g, m * x + 6, h * 0.59, m * 0.75 - 12, h * 0.14), (g.fillStyle = '#c03a2c'), g.beginPath(), g.ellipse(m * (x + 0.37), h * 0.59, m * 0.56, h * 0.075, 0, Math.PI, 0), g.fill(), [0.1, 0.38, 0.64].forEach((d) => disc(m * (x + d), h * 0.56, m * 0.07, '#f2ead0'));
  box(g, '#a8642a', m * 3.1, h * 0.62, w, h * 0.38); g.fillStyle = '#7c4519'; for (let x = 3.1; x < 5.4; x += 0.23) g.fillRect(m * x, h * 0.62, 3, h); (g.fillStyle = '#c88235'), g.beginPath(), g.moveTo(m * 2.95, h * 0.63), g.lineTo(m * 4.2, h * 0.46), g.lineTo(m * 5.36, h * 0.63), g.fill(); disc(m * 4.2, h * 0.58, m * 0.17, '#f0d27a');
}
const redDoor = (g, w, h) => { ground(g, w, h, '#d8d2c2'); box(g, '#3d2219', w * 0.08, h * 0.06, w * 0.84, h * 0.94); for (const x of [0.13, 0.54]) for (const y of [0.1, 0.4, 0.7]) glass(g, w * x, h * y, w * 0.33, h * 0.26, '#5b4b44', '#1d1614'); };

const unit = (f, u, y) => [f, u, u + 0.8, y, y + 0.58, 0.02, 0.34, 0xd9d8d2];
const ups = (gf, fh, n) => Array.from({ length: n }, (_, k) => [gf + fh * k, gf + fh * (k + 1) - 0.03, k + 1]);

const BROWN = 0x9a8a74;
const brown = {
  name: 'pasitelous-krisila brown', at: AT, seed: 23207, levels: 5, gf: 4.6, fh: 3.05, back: 1, first: 1, sun: true, paint: 0xa8947f, slab: [0.24, 0xc4bbaa], flats: { rail: 'bars', iron: 0x8a8175, cloth: 0x2f6c9e, stripes: false },
  ring: [[14.3, -14.9, 1], [1.5, -5.7, 1], [-8.9, -18.3, 0], [-0.5, -24.3, 2], [2.2, -20.5, 2], [7.5, -24.3, 0]],
  frames: { K: { wall: 0 }, P: { wall: 1 } },
  storeys: { 0: [[15.7, 'flats']], 1: [[16.3, 'flats']] },
  plain: [['K', 0, null, -0.8, 4.6, 0, BROWN, 0.35], ['P', 0, null, -0.8, 4.6, 0, BROWN, 0.35]],
  // A tag shows as a patch on `plain`, which takes the light otherwise than a picture: hence the thin box under them, here and on the cream house.
  boxes: [['K', 0, 15.7, -0.8, 4.55, 0, 0.03, BROWN], ['P', 0, 16.25, -0.8, 4.55, 0, 0.03, BROWN], ['K', 9.3, 12.3, 3.15, 3.3, 0, 0.7, 0xd5d0c4], ['K', 3.0, 4.7, 2.2, 2.34, 0, 0.55, 0xd8d3c7], ['K', 11.9, 13.7, 2.75, 2.88, 0, 0.45, 0xd8d3c7], unit('K', 2.1, 3), unit('K', 13, 2.1), unit('K', 14, 2.1)],
  rails: [['K', 3.05, 4.65, 2.34, 0.75, 0.5, 'ornate', 0xe0dcd0], ['K', 11.95, 13.65, 2.88, 0.7, 0.4, 'ornate', 0xe0dcd0]],
  cloths: [['K', 0.4, 7.6, 7.48, 1.9, 1.4, 0x2f6c9e], ['K', 7.8, 15.3, 7.48, 1.9, 1.4, 0x3a78a8], ['P', 0.4, 8, 7.48, 1.9, 1.4, 0x2f6c9e], ['P', 8.2, 15.9, 7.48, 1.9, 1.4, 0x2b6494]],
  boards: [['K', 3.3, 4.5, 2.35, 3.95, 0.05, 'pkWhite'], ['K', 6.2, 7.5, 2.8, 4.05, 0.05, 'pkWhite'], ['K', 9.3, 10.6, 3.35, 4.3, 0.05, 'pkWhite'], ['K', 12.2, 13.4, 2.9, 4.05, 0.05, 'pkWhite'],
    ['K', 3.4, 4.8, 0.6, 1.8, 0.05, 'pkBars'], ['K', 6.4, 8, 0.6, 1.8, 0.05, 'pkBars'], ['K', 12.7, 14.1, 0.6, 1.8, 0.05, 'pkBars'], ['K', 9.4, 12.2, 0, 3.13, 0.05, 'pkHall', 0.05], ['K', 1.1, 3.1, 0.7, 1.9, 0.06, 'pkTagBrown'], ['K', 0.7, 1.2, 2.9, 3.2, 0.05, 'pkPlaque'],
    ...[1.6, 5.2, 8.8, 13.7].map((u) => ['P', u, u + 1.2, 2.9, 4.1, 0.05, 'pkWhite']), ...[1.6, 5.2, 11].map((u) => ['P', u, u + 1.2, 0.7, 1.8, 0.05, 'pkBars']), ['P', 13.7, 14.9, 0.5, 1.7, 0.05, 'pkShut'], ['P', 12.3, 13.6, 1.8, 2.7, 0.06, 'pkTagBrown']],
  pictures: { pkWhite: [120, 120, window2('#d9d5ca', 0)], pkBars: [130, 110, barred('#5f6263')], pkShut: [100, 100, (g, w, h) => slats(g, 0, 0, w, h, '#8a8d8c', '#6c6f6e')], pkHall: [250, 280, hall], pkTagBrown: [200, 120, tag('#9a8a74', ['#2c2a28', '#3a3633', '#2c2a28'], 7)], pkPlaque: [60, 38, plaque] },
  street: [['orange', 'K', 3.9, 1.5, 0.6], ['mulberry', 'K', 8.9, 1.5, 0.45], ['mulberry', 'K', 14.4, 1.5, 0.4], ['orange', 'P', 13.2, 1.5, 0.7], ['orange', 'P', 7, 1.5, 0.6]],
};

const WHITE = 0xd3cfc4;
const white = {
  name: 'pasitelous-krisila white', at: AT, seed: 18130, levels: 5, gf: 4.2, fh: 3.1, back: 1, first: 1, sun: true, paint: 0xd8d4ca, slab: [0.3, 0xdad6cb], flats: { rail: 'bars', iron: 0xd6d3ca, cloth: 0xcdc6b4, stripes: false },
  ring: [[-25.3, 0.1, 0], [-28.7, 2.6, 2], [-35.1, -5.4, 2], [-30.4, -9.1, 0], [-31.3, -14.4, 0], [-21.8, -20.2, 1], [-7, 0.6, 1], [-18.9, 8.8, 0]],
  frames: { P: { wall: 5 }, K: { wall: 6 } },
  storeys: { 5: [[7.6, 'flats'], [11, 'blind'], [25.53, 'flats']], 6: [[14.4, 'flats']] },
  plain: [['P', 0, null, -0.8, 4.2, 0, WHITE, 0.2], ['K', 0, null, -0.8, 4.2, 0, 0xd6ceb8, 0.2]],
  panes: ups(4.2, 3.1, 3).map(([a, b, k]) => ['P', 8.2, 10.4, a, b, 0.04, WINDOW, 0, 1, k]),
  boxes: [['P', 7.75, 8.05, -0.8, 4.15, 0, 0.1, 0xa9a59a], ['P', 16, 16.2, -0.8, 4.1, 0, 0.35, 0xc9c5ba], ['P', 19.65, 19.85, -0.8, 4.1, 0, 0.35, 0xc9c5ba], ['P', 16, 19.85, 3.9, 4.1, 0, 0.35, 0xc9c5ba], ['P', 16.2, 19.65, -0.8, 0.18, 0, 0.5, 0xcfccc3], unit('P', 25, 2.3).map((v, k) => (k === 1 ? 24.6 : k === 2 ? 25.4 : v))],
  rails: [['P', 11.9, 15.3, 1.75, 0.85, 0.12, 'bars', 0xdedbd2], ['P', 20.1, 23.4, 1.75, 0.85, 0.12, 'bars', 0xdedbd2], ['K', 0.3, 5.6, 0.9, 0.9, 0.12, 'bars', 0xdedbd2]],
  cloths: [['P', 11.4, 25, 7.13, 1.9, 1.1, 0xcdc6b4], ['K', 0.4, 7, 7.13, 1.9, 1.2, 0xd8d3c6], ['K', 7.3, 14, 7.13, 1.9, 0.8, 0xd8d3c6]],
  boards: [['P', 0.9, 2.1, 2.1, 3.5, 0.05, 'pkRoll'], ['P', 4.5, 5.8, 2.1, 3.5, 0.05, 'pkHalf'], ['P', 8.8, 10.1, 2.1, 3.5, 0.05, 'pkHalf'], ['P', 23.6, 24.6, 2.9, 3.9, 0.05, 'pkRoll'], ['P', 11.9, 15.3, 1.75, 3.95, 0.05, 'pkLoggia'], ['P', 20.1, 23.4, 1.75, 3.95, 0.05, 'pkLoggia'], ['P', 16.2, 19.65, 0.18, 3.9, 0.05, 'pkGrid', 0.08],
    ['K', 0.5, 5.4, 0.9, 2.9, 0.05, 'pkRollWide'], ...[6.8, 9.4, 11.9].map((u) => ['K', u, u + 1.2, 1.2, 2.7, 0.05, 'pkHalf'])],
  pictures: { pkRoll: [110, 120, window2('#cfc9bb', 0.98)], pkHalf: [110, 124, window2('#cfc9bb', 0.35)], pkLoggia: [220, 142, loggia], pkGrid: [240, 260, grid], pkRollWide: [200, 90, (g, w, h) => slats(g, 0, 0, w, h, '#7d5238', '#5b3a27')] },
  // The game had hung a scaffold on this house, close to the wall; the circles stay small so that the poles at the kerb keep their cables.
  street: [...Array.from({ length: 16 }, (_, k) => ['clear', 'P', 0.8 + 1.6 * k, 0.7, 1.3]), ...Array.from({ length: 9 }, (_, k) => ['clear', 'K', 0.8 + 1.6 * k, 0.7, 1.3]), ...[1, 5, 9, 13].flatMap((u) => [['clear', 'K', u, 1.7, 2.5, 'stuff'], ['clear', 'K', u, 1.7, 2.5, 'fence']]), ['orange', 'P', 4, 1.5, 1], ['mulberry', 'P', 11.3, 1.5, 0.45], ['mulberry', 'P', 20.4, 1.5, 0.45], ['orange', 'K', 3.3, 1.5, 0.8], ['orange', 'K', 8.6, 1.5, 0.5], ['orange', 'K', 12.6, 1.5, 0.75]],
};

const SALMON = 0xbf6153, TOWER = 0xdccfae;
const salmon = {
  name: 'pasitelous-krisila salmon', at: AT, seed: 23203, levels: 5, gf: 3.9, fh: 3.05, back: 1, first: 1, sun: false, paint: SALMON, slab: [0.55, 0xc9c5bf], flats: { rail: 'bars', iron: 0x85888a, cloth: false },
  ring: [[-1.5, 15.9, 0], [-5.1, 12, 1], [1, 7.2, 1], [10.1, 20.4, 2], [7, 22.4, 0]],
  frames: { K: { wall: 1 }, P: { wall: 2 } },
  storeys: { 1: [[4.75, 'flats'], [7.79, 'blind']], 2: [[2.6, 'blind'], [9.6, 'flats'], [11.2, 'blind'], [16.05, 'flats']] },
  plain: [['K', 0, null, -0.8, 3.9, 0, 0xa87c58], ['P', 0, null, -0.8, 3.9, 0, 0xa87c58]],
  panes: ups(3.9, 3.05, 3).map(([a, b, k]) => ['P', 9.65, 11.15, a, b, 0.04, WINDOW, 0, 1, k]),
  boxes: [['K', 4.85, 7.75, -0.8, 18.2, 0, 0.45, TOWER], ...[3.4, 6.4, 9.4, 12.4, 15.4].map((y) => ['K', 5.75, 6.5, y, y + 1, 0.45, 0.5, 0xb9705f]), ['P', 0, 16.05, 3.55, 3.68, 0, 0.12, 0xc9a43c], ['P', 1.5, 2.5, 0.2, 2.5, 0, 0.35, 0xb9bcb8], ['P', 0, 1.4, -0.8, 1.2, 0, 0.5, 0xa87c58],
    ...[2.8, 4.4, 6, 7.6, 9.2, 11.4, 13, 14.6, 15.8].map((u) => ['P', u, u + 0.18, 18.6, 18.85, -3, 0.9, 0xd8d4cc]), ['P', 2.7, 9.5, 18.4, 18.6, 0.6, 0.85, 0xd8d4cc], ['P', 11.3, 16, 18.4, 18.6, 0.6, 0.85, 0xd8d4cc]],
  hedges: [['P', 0.1, 1.4, 0.25, 1.9]],
  boards: [['P', 0, 10, 0, 3.5, 0.05, 'pkGarage'], ['P', 10, 16.05, 0, 3.5, 0.05, 'pkPorch'], ['K', 0, 4.75, 0, 3.6, 0.05, 'pkEntry'], ...[3.5, 6.5, 9.5, 12.5, 15.5].map((y) => ['K', 5.88, 6.37, y, y + 0.8, 0.53, 'pkSlit']), ['K', 5.2, 7.4, 0.7, 1.9, 0.48, 'pkTagCream']],
  pictures: { pkGarage: [600, 210, garage], pkPorch: [460, 266, porch], pkEntry: [380, 288, entry], pkSlit: [40, 64, window2('#d8d4c8', 0)], pkTagCream: [220, 120, tag('#dccfae', ['#2c2a28', '#35322e'], 21)] },
  street: [...[2, 6, 10, 14].flatMap((u) => [['clear', 'P', u, 1.7, 2.2, 'stuff'], ['clear', 'P', u, 1.7, 2.2, 'fence']]), ...[1, 5, 9, 13, 17].flatMap((u) => [['clear', 'K', u, 1.7, 2.8, 'stuff'], ['clear', 'K', u, 1.7, 2.8, 'fence']])],
};

const CREAM = 0xcfc5b0;
const cream = {
  name: 'pasitelous-krisila cream', at: AT, seed: 23736, levels: 5, gf: 4.7, fh: 3.05, back: 1, first: 1, sun: true, paint: 0xcfc7b6, slab: [0.28, 0xd2ccbf], flats: { rail: 'wall', iron: 0x2f3b54, cloth: 0x3a7a58, stripes: false },
  // The map makes one house of this one and the low kindergarten beside it: the ring ends where the tall house does, and the low one is a box with its painting on it.
  ring: [[17.1, -3.1, 0], [25, 7.3, 2], [15.3, 14.4, 1], [7.4, 3.7, 1]],
  frames: { P: { wall: 2 }, K: { wall: 3 } },
  storeys: { 2: [[3.2, 'flats'], [4.7, 'blind'], [8.3, 'flats'], [9.8, 'blind'], [13.3, 'flats']], 3: [[3.8, 'flats'], [6.4, 'blind'], [11.8, 'flats']] },
  plain: [['P', 0, null, -0.8, 4.7, 0, CREAM, 0.3], ['K', 0, null, -0.8, 4.7, 0, CREAM, 0.3]],
  panes: ups(4.7, 3.05, 3).flatMap(([a, b, k]) => [['P', 3.25, 4.65, a, b, 0.04, WINDOW, 0, 1, k], ['P', 8.35, 9.75, a, b, 0.04, WINDOW, 0, 1, k], ['K', 4.1, 6.1, a, b, 0.04, WINDOW, 0, 1, k]]),
  boxes: [['P', 0, 13.3, -0.8, 2.15, 0, 0.03, CREAM], ['K', 0, 11.83, -0.8, 2.15, 0, 0.03, CREAM], ['P', 13.32, 18.64, -0.8, 6.3, -12, 0, 0xddcb86], unit('K', 3.7, 2.7), ['K', 2.2, 3.6, 2.5, 2.62, 0, 0.4, 0xcfc8b8], ['K', 6.8, 8.3, 2.5, 2.62, 0, 0.4, 0xcfc8b8], ['P', 0.7, 2, 2.4, 2.52, 0, 0.35, 0xcfc8b8], ['P', 6.9, 8.2, 2.4, 2.52, 0, 0.35, 0xcfc8b8], ['P', 9.4, 12.9, 1.5, 1.65, 0, 0.5, 0xcfc8b8], ['P', 3.35, 4.65, 2.3, 3.35, 0.2, 0.26, 0xd9cfd0]],
  rails: [['K', 2.25, 3.55, 2.62, 0.85, 0.36, 'bars', 0x9b978c], ['K', 6.85, 8.25, 2.62, 0.85, 0.36, 'bars', 0x9b978c], ['P', 0.75, 1.95, 2.52, 0.85, 0.31, 'bars', 0x9b978c], ['P', 6.95, 8.15, 2.52, 0.85, 0.31, 'bars', 0x5b2f28], ['P', 9.45, 12.85, 1.65, 0.85, 0.46, 'bars', 0x5b2f28]],
  cloths: [['P', 0.2, 3, 7.58, 1.9, 1.3, 0x3a7a58], ['P', 4.9, 8.1, 7.58, 1.9, 1.3, 0x3a7a58], ['P', 10, 13.1, 7.58, 1.9, 1.1, 0x55666b]],
  boards: [['K', 2.35, 3.45, 2.62, 4.4, 0.05, 'pkRed'], ['K', 6.95, 8.1, 2.62, 4.4, 0.05, 'pkRed'], ['K', 5, 5.7, 3.5, 4.2, 0.05, 'pkBreeze'], ['K', 0.8, 2.4, 0, 2.35, 0.06, 'pkRedDoor', 0.05], ['K', 6.9, 8.1, 0.4, 1.8, 0.05, 'pkGrate'], ['K', 4.4, 6.6, 0.8, 2, 0.06, 'pkTagMix'], ['K', 8.6, 10.8, 0.8, 2, 0.06, 'pkTagMix2'], ['K', 10.2, 10.8, 3, 3.4, 0.05, 'pkPlaque'],
    ['P', 0.8, 1.9, 2.52, 4.2, 0.05, 'pkRed'], ['P', 3.5, 4.5, 2.4, 4.2, 0.05, 'pkRed'], ['P', 7, 8.1, 2.52, 4.2, 0.05, 'pkRed'], ['P', 2.5, 3, 3.3, 4.1, 0.05, 'pkBreeze'], ['P', 1, 1.9, 0.3, 1.7, 0.05, 'pkGrate'], ['P', 3.6, 4.6, 0.3, 1.7, 0.05, 'pkGrate'], ['P', 9.8, 12.6, 1.65, 3.9, 0.05, 'pkRedWide'], ['P', 0.1, 0.65, 3, 3.35, 0.05, 'pkPlaque'], ['P', 4.9, 6.8, 0.9, 2, 0.06, 'pkTagMix'], ['P', 2, 3.5, 0.9, 1.8, 0.06, 'pkTagMix2'], ['P', 13.32, 18.64, 0, 6.3, 0.05, 'pkMural']],
  pictures: { pkRed: [90, 140, window2('#bfb6a4', 0.98)], pkRedWide: [170, 130, window2('#bfb6a4', 0.6)], pkBreeze: [64, 64, breeze], pkRedDoor: [140, 200, redDoor], pkGrate: [100, 120, barred('#74787a')], pkTagMix: [210, 120, tag('#cfc5b0', ['#2f8f80', '#3aa090', '#8fae3a'], 31)], pkTagMix2: [210, 120, tag('#cfc5b0', ['#8e3a34', '#26343a'], 47)], pkPlaque: [60, 38, plaque], pkMural: [400, 470, mural] },
  street: [...[2, 6, 10, 14].flatMap((u) => [['clear', 'P', u, 1.7, 2.2, 'stuff'], ['clear', 'P', u, 1.7, 2.2, 'fence']]), ['orange', 'P', 5.4, 1.5, 0.6], ['mulberry', 'P', 10.4, 1.5, 0.55], ['orange', 'P', 14.6, 1.5, 0.55]],
};

const shops = {
  name: 'pasitelous-krisila shops', at: AT, seed: 23735, levels: 4, gf: 4.5, fh: 3.3, back: 0, first: 1, sun: true, paint: 0xd3a288, slab: [0.24, 0xb8695e], flats: { rail: 'ornate', iron: 0x2e2a29, cloth: 0xc3b8a3, stripes: false },
  ring: [[17.1, -3.1, 1], [28.5, -11.1, 0], [34.5, -2.8, 2], [23.4, 5.3, 0]],
  frames: { K: { wall: 0 } },
  storeys: { 0: [[6.6, 'flats'], [10.8, 'blind'], [13.85, 'flats']] },
  plain: [['K', 0, 6.35, -0.8, 4.5, 0, 0xa9b1b0], ['K', 6.35, 8.9, -0.8, 4.5, 0, 0xa9b1b0], ['K', 8.9, null, -0.8, 4.5, 0, 0x62626e]],
  panes: ups(4.5, 3.3, 3).map(([a, b, k]) => ['K', 7.6, 9.8, a, b, 0.04, WINDOW, 0, 1, k]),
  boxes: [['K', 6.6, 10.8, 4.27, 4.49, 0, 1.15, 0xb8695e], ['K', 0, 13.85, 14.4, 14.65, 0, 0.5, 0xb8695e], ['K', 5.2, 6.4, 7, 8, 1.3, 1.36, 0xdedbd4]],
  rails: [['K', 6.6, 10.8, 4.5, 0.95, 1.1, 'ornate', 0x2e2a29]],
  boards: [['K', 0, 6.3, 0, 3.75, 0.05, 'pkPink'], ['K', 6.35, 8.88, 0, 4.1, 0.06, 'pkPeach', 0.05], ['K', 8.92, 13.86, 0, 4.1, 0.05, 'pkSalon']],
  pictures: { pkPink: [600, 357, pinkShop], pkPeach: [210, 340, peach], pkSalon: [420, 349, salon] },
  street: [...[1, 5, 9, 13].map((u) => ['clear', 'K', u, 1.7, 2.5, 'stuff']), ['mulberry', 'K', 11.9, 1.5, 0.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '21_30': { 23207: brown, 18130: white, 23203: salmon }, '22_30': { 23736: cream, 23735: shops } };
