// The four corners of Ούλωφ Πάλμε and Παπάγου, measured on panoramas of 2021 to 2023 (Mapillary 549279972747715, 651241359494645, 803667424097336, 1159326577939664, 709264953759901)
// that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are. Of the plates of doctors and offices only the trade is kept, never whose they are.
import { BAKERY, BIG, CAFE, CLOTHES, DOOR, MARKET, OFFICE, PHARMACY, SHOP, SMALL, WINDOW, film, ground, plate, says } from './draw.js';

const AT = [2512, -456], CONCRETE = 0x7c837a;

function mylonas(g, w, h, mid) {
  ground(g, w, h, '#b9a892');
  g.save(), g.translate(mid, h * 0.5), g.transform(1, -0.1, -0.22, 1, 0, 0);
  for (const [dx, dy, col] of [[5, 5, '#2a1210'], [3, 3, '#4a1512'], [0, 0, '#cf2b20']]) {
    says(g, 'Μυλωνάς', dx, dy - 8, 330, 'brush', 108, col);
    g.strokeStyle = col, g.lineWidth = 6, g.lineJoin = 'round', g.strokeText('Μυλωνάς', dx, dy - 8, 330);
    g.strokeStyle = col, g.lineWidth = 9, g.lineCap = 'round';
    g.beginPath(), g.moveTo(-105 + dx, 52 + dy), g.quadraticCurveTo(-50 + dx, 22 + dy, 5 + dx, 44 + dy), g.stroke();
  }
  says(g, 'από το 1965', 86, 58, 140, 'brush', 30, '#f4f1ea'), g.restore();
}
function optician(g, w, h) {
  ground(g, w, h, '#d9a14c');
  g.strokeStyle = '#1d2c5c', g.lineWidth = 5;
  g.beginPath(), g.arc(w / 2, h * 0.32, h * 0.25, 1.22 * Math.PI, 1.78 * Math.PI), g.stroke(), g.beginPath(), g.arc(w / 2, h * 0.17, h * 0.075, 0, 7), (g.fillStyle = '#1d2c5c'), g.fill();
  says(g, 'ANASTASIADIS', w / 2, h * 0.4, w * 0.6, 'plain', h * 0.17, '#1d2c5c'), says(g, 'opticastores', w / 2, h * 0.61, w * 0.6, 'plain', h * 0.17, '#1d2c5c', 400), says(g, 'ΟΠΤΙΚΑ - ΦΑΚΟΙ ΕΠΑΦΗΣ', w / 2, h * 0.83, w * 0.66, 'plain', h * 0.12, '#1d2c5c');
}
/** The letters of a café, set in bulbs. */
function bulbs(g, w, h) {
  ground(g, w, h, '#55131f');
  g.lineCap = 'round', g.lineJoin = 'round', g.setLineDash([0.1, 13]), g.strokeStyle = '#ffe2a6', g.lineWidth = 8;
  const L = [[[0, 0], [0, 0.7], [0.2, 1], [0.45, 1], [0.6, 0.7], [0.6, 0]], [[0, 1], [0, 0], [0.45, 0], [0.6, 0.25], [0.45, 0.5], [0, 0.5], [0.6, 1]], [[0, 0.5], [0.45, 0.5], [0.6, 0.75], [0.45, 1], [0, 1], [0, 0], [0.4, 0], [0.52, 0.25], [0.4, 0.5]], [[0, 1], [0.3, 0], [0.6, 1], [0.5, 0.66], [0.1, 0.66]], [[0, 1], [0, 0], [0.6, 1], [0.6, 0]]];
  L.forEach((l, k) => { g.beginPath(); l.forEach(([x, y], q) => g[q ? 'lineTo' : 'moveTo'](w * 0.1 + k * w * 0.166 + x * h * 0.6, h * 0.22 + y * h * 0.52)); g.stroke(); });
  g.setLineDash([]);
}
function bankMark(g, x, y, r) {
  g.strokeStyle = g.fillStyle = '#ffffff', g.lineWidth = r * 0.16;
  g.beginPath(), g.arc(x, y, r, 0, 7), g.stroke();
  g.lineWidth = r * 0.3, g.beginPath(), g.moveTo(x - r * 0.55, y), g.lineTo(x + r * 0.5, y), g.moveTo(x + r * 0.45, y - r * 0.55), g.lineTo(x - r * 0.1, y), g.lineTo(x + r * 0.45, y + r * 0.6), g.stroke();
  g.beginPath(), g.moveTo(x - r * 0.72, y), g.lineTo(x - r * 0.2, y - r * 0.5), g.lineTo(x - r * 0.2, y + r * 0.5), g.fill();
}
const bank = (at) => (g, w, h) => {
  ground(g, w, h, '#b9bdc1'), (g.fillStyle = '#d2d5d8'), g.fillRect(0, 0, w, h * 0.4);
  (g.fillStyle = '#1c2f5e'), g.fillRect(at, 0, h * 1.25, h), bankMark(g, at + h * 0.62, h * 0.5, h * 0.36), says(g, 'ALPHA BANK', at + h * 1.6 + w * 0.17, h * 0.54, w * 0.34, 'plain', h * 0.62, '#1c2f5e');
};
/** The shop's own photograph over its window: cheeses in heaps, black and white. */
function cheeses(g, w, h) {
  ground(g, w, h, '#26282a');
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 60; k++) (g.fillStyle = `rgba(${70 + 40 * r()},${72 + 40 * r()},${74 + 40 * r()},.35)`), g.beginPath(), g.ellipse(w * r(), h * (0.1 + 0.5 * r()), 30 * r() + 8, 14 * r() + 5, 0, 0, 7), g.fill();
  for (let k = 0; k < 420; k++) { const t = k / 420, x = w * (0.16 + 0.5 * t + (0.14 + 0.5 * t) * (r() - 0.5) + 0.1), y = h * (0.12 + 0.8 * t + 0.14 * (r() - 0.5)), q = 3.5 + 7 * t; (g.fillStyle = '#55585a'), g.beginPath(), g.ellipse(x + 1.5, y + 2.5, q, q * 0.72, 0, 0, 7), g.fill(), (g.fillStyle = ['#e9e8e4', '#d3d2ce', '#bdbdb9'][k % 3]), g.beginPath(), g.ellipse(x, y, q, q * 0.7, 0, 0, 7), g.fill(); }
}
/** What one sees in the windows, drawn after the photographs: the shader's own rooms are of the right trade but never of this very shop. */
function pastry(g, w, h) {
  let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, k = w / 540;
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#15130f'), f.addColorStop(0.45, '#2c241b'), f.addColorStop(1, '#17120d'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let i = 0; i < 22 * k; i++) (g.fillStyle = '#fff4d8'), g.beginPath(), g.ellipse(w * r(), h * (0.05 + 0.13 * r()), 9, 2.6, 0, 0, 7), g.fill();
  for (let i = 0; i < 5 * k; i++) { const x = w * (0.12 + 0.8 * r()); (g.fillStyle = '#f0cd84'), g.beginPath(), g.arc(x, h * 0.25, 11, 0, 7), g.fill(); }
  // sweets in bags behind, trays before them
  for (let i = 0; i < 16 * k; i++) { const x = (i + 0.3) * 34; (g.fillStyle = ['#6e5640', '#5e3a2c', '#75684f', '#4a5c57'][i % 4]), g.fillRect(x, h * 0.41, 26, h * 0.14), (g.fillStyle = '#8d8270'), g.fillRect(x + 5, h * 0.44, 16, h * 0.04); }
  for (const y of [0.6, 0.76, 0.93]) {
    (g.fillStyle = 'rgba(190,215,215,.75)'), g.fillRect(0, h * y, w, 3);
    for (let x = 6; x < w - 14; x += 19 + 8 * r()) (g.fillStyle = ['#d9a24e', '#8a4a24', '#e9d3a4', '#b8412e', '#f1e6cc', '#6b3a1e'][Math.floor(6 * r())]), g.beginPath(), g.ellipse(x + 8, h * y - 5, 9, 6 + 5 * r(), 0, Math.PI, 0), g.fill();
  }
  (g.fillStyle = '#0c0c0d'); for (let i = 1; i < Math.round(k * 2); i++) g.fillRect((w * i) / Math.round(k * 2) - 2, 0, 4, h);
}
function glasses(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#d6d8d4'), f.addColorStop(1, '#8f8c84'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let y = 0.2; y < 0.8; y += 0.15) {
    (g.fillStyle = '#f7f6f0'), g.fillRect(w * 0.03, h * y, w * 0.94, 4);
    for (let x = w * 0.05; x < w * 0.93; x += 21) { g.strokeStyle = ['#24262a', '#6b3d22', '#3b4f78', '#8c2430'][Math.floor(x + y * 40) % 4], g.lineWidth = 2; for (const d of [0, 8]) g.beginPath(), g.arc(x + d, h * y - 5, 3.4, 0, 7), g.stroke(); }
  }
  (g.fillStyle = '#7a4a28'), g.fillRect(w * 0.42, 0, w * 0.27, h), (g.fillStyle = '#c4ccc8'), g.fillRect(w * 0.47, h * 0.18, w * 0.17, h * 0.8);
  (g.fillStyle = '#27424a'), g.fillRect(w * 0.76, h * 0.3, w * 0.13, h * 0.4), (g.fillStyle = '#d8b48c'), g.beginPath(), g.arc(w * 0.825, h * 0.45, w * 0.035, 0, 7), g.fill();
}
function oasisWindow(g, w, h) {
  ground(g, w, h, '#17131a'); let s = 5; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 46; k++) { const x = w * r(), y = h * (0.2 + 0.75 * r()), q = 3 + 7 * r(); (g.fillStyle = ['#e8c06a', '#5f8f86', '#b65f7a', '#cfd6d8', '#7c5aa0'][k % 5]), g.beginPath(), g.ellipse(x, y, q, q * 1.3, 0, 0, 7), g.fill(); }
  (g.fillStyle = 'rgba(255,255,255,.1)'), g.fillRect(w * 0.1, 0, w * 0.18, h);
}
const dim = (g, w, h) => { ground(g, w, h, '#3c3f41'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#6d7173'), f.addColorStop(1, '#1f2122'), (g.fillStyle = f), g.fillRect(0, 0, w, h * 0.9); (g.fillStyle = '#d9d8d3'), g.beginPath(), g.ellipse(w * 0.62, h * 0.7, w * 0.14, w * 0.11, 0, 0, 7), g.fill(); };

const corner = {
  name: 'mylonas', at: AT, seed: 17493, levels: 7, gf: 6, fh: 2.9, back: 2, first: 2, paint: 0xf7f5f0, slab: [0.45, 0xb3a99b],
  ring: [[26.2, 15.6, 0], [22.6, 25.2, 2], [18.7, 23.9, 2], [13.6, 32, 0], [3.2, 26.7, 1], [12.6, 10.4, 1]],
  frames: { N: { wall: 5 }, W: { wall: 4 }, shop: { wall: 4, from: [-0.8, -5], to: [5.7, -5] }, hall: { wall: 4, from: [5.7, -4.2], to: [10.1, -4.2] }, side: { wall: 4, from: [10.1, -4.2], to: [10.1, 0] }, turn: { wall: 5, from: [9.3, 0], to: [9.3, -5.1] } },
  storeys: { 5: [[0.6, 'blind'], [6.1, 'flats'], [12.5, 'flats'], [14.56, 'blind']], 4: [[3.9, 'blind'], [10.1, 'flats'], [10.5, 'blind'], [17, 'flats'], [18.8, 'blind']] },
  plain: [['N', 0, 9.3, -0.8, 6, 0, 0xb9a892], ['turn', 0, null, -0.4, 5.6, 0, 0xb9a892], ['shop', 0, null, -0.4, 5.6, 0, 0xb9a892], ['hall', 0, null, -0.4, 5.6, 0, 0x8c7f70], ['side', 0, null, -0.4, 5.6, 0, 0xa3988a], ['W', 10.1, null, -0.8, 6, 0, 0x6f6a60], ['N', 9.3, null, 5.4, 6, 0, CONCRETE], ['W', 0, 10.1, 5.4, 6, 0, CONCRETE]],
  panes: [['N', 0.65, 6.1, 0.85, 3.12, 0.05, BIG, BAKERY, 2], ['N', 6.75, 9, 0.85, 3.12, 0.05, BIG, BAKERY], ['turn', 1.1, 4.7, 0.1, 3.12, 0.05, SHOP, BAKERY], ['shop', 1.7, 5.2, 0.1, 3.12, 0.05, SHOP, BAKERY], ['hall', 0.5, 3.4, 0, 2.7, 0.05, DOOR],
    ['W', 10.45, 13.95, 0.15, 3.6, 0.04, BIG, OFFICE, 1], ['W', 14.55, 17.85, 0.15, 3.6, 0.04, BIG, OFFICE, 1]],
  boxes: [
    // black marble round the windows of the pastry shop, its two red strips, and the stone it stands on
    ['N', 0.1, 0.65, 0.75, 3.15, 0, 0.1, 0x17181a], ['N', 6.1, 6.75, 0.75, 3.15, 0, 0.1, 0x17181a], ['N', 9, 9.3, 0.75, 3.15, 0, 0.1, 0x17181a], ['N', 0.1, 9.35, -0.8, 0.82, 0, 0.12, 0xc3b299],
    ['N', 0.05, 9.42, 3.15, 3.29, 0, 0.16, 0xa3231c], ['N', 0.05, 9.42, 5.3, 5.42, 0, 0.18, 0xa3231c], ['turn', -0.05, 5.1, 3.15, 3.29, 0, 0.14, 0xa3231c], ['shop', 0, 6.5, 3.15, 3.29, 0, 0.14, 0xa3231c], ['shop', 0, 6.5, 5.3, 5.42, 0, 0.14, 0xa3231c],
    // the pillars
    ...[[0.15, 0.75], [5.5, 6.05], [9.85, 10.4], [14, 14.5], [17.9, 18.6]].map(([a, z]) => ['W', a, z, -0.8, 5.5, -0.55, 0.06, CONCRETE]),
    ['W', 0.8, 5.45, 4.75, 5.35, -0.45, -0.2, 0x6f7274], ['W', 6.1, 9.8, 5, 5.35, -0.4, -0.1, 0x8a5c40], ['W', 10.4, 14, 3.62, 3.72, 0, 0.1, 0x55402e],
    // the frame round the terrace of tables
    ['W', 1, 5.4, 0.98, 1.04, 1.5, 1.54, 0x2c2e30], ...[1, 2.45, 3.9, 5.36].map((u) => ['W', u, u + 0.05, 0, 1.04, 1.5, 1.55, 0x2c2e30]),
  ],
  floors: [['N', [[9.3, 0], [14.56, 0], [14.9, -5.5], [9.3, -5.5]], 5.45, false, 0x8e968e], ['W', [[0, 0], [10.1, 0], [10.1, -5.5], [-1, -5.5]], 5.46, false, 0x8e968e]],
  // the awnings as they hung in the summer of 2022
  cloths: [['W', 4.5, 10, 8.45, 1.9, 1.15, 0xc78a42], ['W', 10.4, 17, 8.45, 1.9, 1.15, 0xc78a42], ['W', 4, 10, 11.35, 1.5, 1.2, 0xc9873e], ['W', 10.5, 17, 11.35, 1.5, 1.2, 0xbf7f3f], ['W', 4, 10, 14.25, 1.5, 1.2, 0xcf9468], ['W', 10.5, 17, 14.25, 1.5, 1.2, 0xc58f55], ['W', 4, 10, 17.1, 0.5, 0.2, 0xb98060], ['W', 10.5, 17, 17.1, 0.5, 0.2, 0xb98060],
    ['N', 6.3, 12.4, 11.35, 1.5, 1.2, 0xc98f38], ['N', 6.3, 12.4, 14.25, 1.5, 1.2, 0xc98f38], ['N', 0.7, 6, 14.25, 1.5, 1.2, 0x7d6a5e]], sun: true,
  // tubes along the edge of the canopy and of the roof
  rails: [['N', 0.2, 14.5, 18.72, 0.6, 1.68, 'ornate', 0x33302e], ['W', 0, 18.6, 18.72, 0.6, 1.68, 'ornate', 0x33302e]],
  hedges: [['W', 0.6, 6.2, 2.1, 0.95], ['W', 9.7, 17.6, 2.1, 0.95]],
  sweeps: [
    { path: [['N', 0.15], ['N'], ['W', 18.65]], col: 0x878a80, profile: [[0, 5.44], [1, 5.48], [1.5, 5.62], [1.85, 5.9], [2.04, 6.3], [2.08, 6.85], [1.95, 6.85], [1.9, 6.15], [0, 6.12]] },
    { path: [['N', 0.15], ['N'], ['W', 18.65]], col: 0xb7afa3, profile: [[0, 17.3], [1.7, 17.42], [1.78, 18.7], [1.62, 18.7], [1.6, 17.75], [0, 17.72]] },
  ],
  boards: [['N', 0.68, 6.08, 0.86, 3.12, 0.07, 'pastry', 0.45], ['N', 6.78, 8.98, 0.86, 3.12, 0.07, 'cakes', 0.45], ['W', 10.45, 13.95, 0.2, 2.86, 0.06, 'glasses', 0.4], ['W', 14.55, 17.85, 0.2, 3.6, 0.06, 'glasses', 0.4],
    ['N', 0.1, 9.32, 3.29, 5.3, 0.07, 'long', 0.12], ['shop', 0.02, 6.48, 3.29, 5.3, 0.07, 'short', 0.12], ['turn', 0.02, 5.08, 3.29, 5.3, 0.07, 'turned', 0.12],
    ['W', 10.42, 13.98, 3.9, 5.42, 0.09, 'optician', 0.2], ['W', 14.52, 17.88, 3.9, 5.42, 0.09, 'optician', 0.2], ['side', 0.7, 3.9, 3.7, 5.3, 0.06, 'optician', 0.1], ['W', 10.9, 14.1, 2.88, 3.62, 0.42, 'blue', 0.7], ['W', 5.2, 9.6, 6.82, 7.3, 1.95, 'valance'], ['W', 11.4, 16, 6.82, 7.3, 1.95, 'valance']],
  pictures: { pastry: [540, 220, pastry], cakes: [220, 220, pastry], glasses: [330, 250, glasses], long: [704, 154, (g, w, h) => mylonas(g, w, h, 340)], short: [500, 154, (g, w, h) => mylonas(g, w, h, 235)], turned: [390, 154, (g, w, h) => mylonas(g, w, h, 195)], optician: [300, 130, optician],
    valance: plate(420, 46, '#c78a42', [['ANASTASIADIS  opticastores', 0.52, 'plain', 27, '#3b3a4c']]), blue: plate(320, 74, '#1f3f9a', [['ANASTASIADIS', 0.34, 'plain', 34, '#fff'], ['ΟΠΤΙΚΑ - ΦΑΚΟΙ ΕΠΑΦΗΣ', 0.76, 'plain', 22, '#fff']]) },
  glows: [['N', 3.5, 1.3, 3.6, 3.2, 2.4, 1.4], ['N', 8, 1.3, 2.6, 3.2, 2.4, 1.4], ['W', 3, -2, 4, 2.6, 2, 1.2], ['W', 13, 1.2, 3, 1.6, 1.7, 1.8]],
};

const URBAN = 0x5a1622;
const urban = {
  name: 'urban', at: AT, seed: 17488, levels: 4, gf: 6.4, fh: 3, back: 0, first: 9, paint: 0xf6efe4,
  ring: [[11.2, 30.7, 2], [7.3, 36.5, 2], [10.8, 43, 2], [13.1, 41.9, 2], [15.9, 46.8, 2], [13.6, 47.9, 2], [16.8, 53.3, 1], [6.9, 58.8, 1], [-4.3, 38.8, 1], [3.2, 26.7, 0]],
  frames: { W: { wall: 8 }, S: { wall: 7 } },
  storeys: { 8: [[14.24, 'blind']], 7: [[22.93, 'blind']] },
  plain: [['W', 0, null, -0.8, 6.4, 0, URBAN], ['S', 0, null, -0.8, 6.4, 0, URBAN]],
  panes: [
    ...[[0.35, 3.45], [4.25, 9], [9.55, 13.3]].map(([a, z]) => ['W', a, z, 0.5, 2.95, 0.04, BIG, CAFE, z - a > 4 ? 2 : 1]), ...[1, 6, 11, 16.5].map((a) => ['S', a, a + 4, 0.5, 2.95, 0.04, BIG, CAFE, 1]),
    ...[6.4, 9.4, 12.4].flatMap((y) => [...[1.5, 5.95, 10.5].map((u) => ['W', u - 1.5, u + 1.5, y, y + 3, 0.03, WINDOW, 0, 1, 1]), ...[2, 6.5, 11, 15.5, 20].map((u) => ['S', u - 1.5, u + 1.5, y, y + 3, 0.03, WINDOW, 0, 1, 1])]),
  ],
  boxes: [
    ...[[0, 0.3], [3.7, 4.05], [9.12, 9.45], [13.8, 14.24]].flatMap(([a, z]) => [['W', a, z, 5.7, 15.6, 0, 0.16, 0xf1ede6], ['W', a, z, -0.8, 5.65, 0, 0.12, 0x84281f]]),
    ['W', 0, 14.24, 5.65, 6.35, 0, 0.14, 0xf1ede6], ['W', 0, 14.24, 14.9, 15.3, 0, 0.2, 0xf1ede6],
  ],
  cloths: [[0.1, 3.6], [4.1, 9.1], [9.5, 13.8]].map(([a, z]) => ['W', a, z, 3.75, 1.1, 0.75, 0x4c101d]),
  rails: [['W', 0, 14.2, 15.5, 1.1, 0.05, 'bars', 0xe9e7e2]], hedges: [['W', 0.4, 13.8, 2.2, 0.9]],
  boards: [['W', 4.1, 9.1, 3.85, 5.6, 0.05, 'bulbs', 1.5], ['W', 0.05, 3.65, 11.75, 12.85, 0.2, 'school', 0], ['W', 4.1, 9.08, 11.75, 12.85, 0.2, 'school', 0], ['W', 9.5, 13.75, 11.75, 12.85, 0.2, 'school', 0], ['W', 0.05, 3.65, 8.75, 9.8, 0.2, 'easy', 0], ['W', 4.1, 9.08, 8.75, 9.8, 0.2, 'easy', 0]],
  pictures: { bulbs: [420, 150, bulbs], school: plate(320, 98, '#4d2352', [['πρότυπο φροντιστήριο', 0.33, 'slab', 34, '#fff'], ['μέσης εκπαίδευσης', 0.7, 'slab', 34, '#fff']]), easy: plate(320, 94, '#c9d3de', [['so easy', 0.52, 'comic', 46, '#33507e']]) },
  glows: [['W', 2, 1.5, 3, 2.6, 1.8, 1], ['W', 6.6, 1.5, 3.6, 2.8, 2, 1.1], ['W', 11.4, 1.5, 3, 2.6, 1.8, 1]],
};

const MOSAIC = 0xc4bbae, WHITE = 0xdad8d0, SLATE = 0x7d8393, MARBLE = 0xc6a992;
const dairy = {
  name: 'dairy', at: AT, seed: 14190, levels: 4, gf: 5.2, fh: 2.9, back: 0, first: 1, paint: 0xb7b0a5, slab: [0.3, 0xbdb5a8],
  ring: [[-43.5, 4.3, 1], [-38, 2.8, 1], [-36.8, 4.4, 1], [-33.7, 2.6, 1], [-27, 15.2, 1], [-36.5, 20.6, 2]],
  frames: { E: { wall: 3 }, S: { wall: 4 } },
  storeys: { 3: [[1.7, 'blind', { tint: MOSAIC }], [6.8, 'flats'], [11.6, 'flats'], [14.27, 'blind', { tint: MOSAIC }]], 4: [[10.93, 'blind', { tint: 0xe6e3dc }]] },
  plain: [['E', 0, 5.8, -0.8, 5.2, 0, WHITE], ['E', 5.8, 8.3, -0.8, 5.2, 0, MARBLE], ['E', 8.3, null, -0.8, 5.2, 0, SLATE], ['S', 0, null, -0.8, 5.2, 0, WHITE]],
  panes: [['E', 0.12, 1.05, 0.45, 2.6, 0.04, SHOP, MARKET], ['E', 1.65, 5.7, 0.2, 2.6, 0.04, BIG, MARKET, 1], ['E', 6.4, 7.5, 0, 2.4, 0.04, DOOR], ['E', 8.5, 10, 0.15, 2.75, 0.04, BIG, CLOTHES], ['E', 10.6, 13.25, 0.15, 2.75, 0.04, BIG, CLOTHES], ['E', 13.55, 14.2, 0.15, 2.75, 0.04, SHOP, CLOTHES], ['E', -2.35, -0.7, 0, 2.5, 0.04, DOOR]],
  boxes: [
    // the low part at its side
    ['E', -2.8, 0, -0.8, 5.2, -6, 0, WHITE], ['E', -2.9, 0, 5.2, 6.1, -6, 0.12, 0xefede7], ['E', -2.45, -0.6, 2.62, 3.3, 0, 0.3, 0xeceae4],
    ['E', -0.45, 0.08, -0.8, 5.15, 0, 0.35, 0xcfc4ae], ['E', 1.1, 1.6, -0.8, 5.15, 0, 0.14, 0xeceae4], ['E', 5.72, 5.95, -0.8, 5.15, 0, 0.12, 0xd9c7b4], ['E', 8.25, 8.5, -0.8, 5.15, 0, 0.16, 0x6f7585], ['E', 10.05, 10.55, -0.8, 5.15, 0, 0.16, 0x6f7585], ['E', 13.28, 13.52, -0.8, 5.15, 0, 0.16, 0x6f7585],
    ['E', 0.05, 5.75, 2.62, 3.02, 0, 0.24, 0xf1efe9],
    ...[0.5, 3, 6.4, 9, 11.8, 13.7].map((u) => ['E', u, u + 0.14, 4.7, 5.05, 0, 0.6, 0x9b9184]),
    ...[1.62, 6.72, 11.55].map((u) => ['E', u, u + 0.22, 5.2, 13.7, 0, 0.3, 0xa9a196]),
  ],
  rails: [['E', -0.9, 15, 14.15, 1, 0.75, 'bars', 0xf0eee8]],
  sweeps: [{ path: [['S', 0], ['S'], ['E', null]], col: 0xbdb5a8, profile: [[0, 13.75], [1, 13.82], [1, 14.15], [0, 14.18]] }],
  hedges: [['E', 7.8, 11.6, 4.2, 0.85], ['E', 7.8, 11.6, 4.8, 0.85]],
  boards: [['E', 1.68, 3.6, 0.25, 2.58, 0.06, 'film', 0.12], ['E', 0.12, 1.05, 3.1, 5.02, 0.05, 'dim'], ['E', 1.65, 5.7, 3.1, 5.02, 0.05, 'cheeses'], ['E', 0.05, 5.75, 2.63, 3.01, 0.26, 'dairy', 0.15], ['E', -2.45, -0.6, 2.64, 3.28, 0.32, 'own', 0.1], ['E', 8.5, 10.03, 2.8, 3.5, 0.08, 'outlet', 0.2], ['E', 10.55, 13.28, 2.8, 3.5, 0.08, 'vardas', 0.2], ['E', 13.52, 14.25, 2.8, 3.5, 0.08, 'plain'],
    ['E', 4, 6.2, 5.5, 6.35, 1.36, 'green'], ['E', 7.6, 11, 5.45, 6.4, 1.36, 'doctor'], ['E', 8.4, 11.4, 11.25, 12.2, 1.36, 'engineers']],
  pictures: { film: [190, 230, film(1, '#c4e3d8', '#2a7f8f')], dim: [96, 192, dim], cheeses: [400, 190, cheeses], dairy: plate(560, 38, '#f1efe9', [['Τυροκομικά Μόρνου', 0.54, 'slab', 34, '#2a2623']]), own: plate(190, 66, '#eceae4', [['παραδοσιακά', 0.22, 'slab', 17, '#3a332c'], ['προϊόντα', 0.5, 'slab', 17, '#3a332c'], ['παραγωγής μας', 0.78, 'slab', 17, '#3a332c']]),
    outlet: plate(150, 70, '#e6e6de', [['OUTLET', 0.54, 'plain', 36, '#22242a']]), vardas: plate(270, 70, '#dfe3d3', [['VARDAS', 0.54, 'thin', 52, '#2a2c33']]), plain: plate(72, 70, '#e6e6de', []),
    green: plate(220, 86, '#1f9a55', [['ΧΕΙΡΟΥΡΓΟΣ ΟΥΡΟΛΟΓΟΣ', 0.32, 'plain', 18, '#fff'], ['ΑΝΔΡΟΛΟΓΟΣ', 0.64, 'plain', 18, '#fff']]), doctor: plate(320, 90, '#ecebe6', [['ΕΝΔΟΚΡΙΝΟΛΟΓΟΣ', 0.32, 'plain', 27, '#33343a'], ['ΔΙΑΒΗΤΟΛΟΓΟΣ', 0.68, 'plain', 27, '#33343a']]), engineers: plate(300, 95, '#232b2c', [['ΣΥΜΒΟΥΛΟΙ ΜΗΧΑΝΙΚΟΙ', 0.3, 'plain', 22, '#fff'], ['ΠΟΛΕΟΔΟΜΙΑ · ΚΤΗΜΑΤΟΛΟΓΙΟ', 0.66, 'plain', 16, '#dfe6dd']]) },
  glows: [['E', 3.6, 1.3, 3.2, 2, 2, 1.9], ['E', 12, 1.3, 2.8, 2, 2, 2]],
};

const SAND = 0xb9a884, DARK = 0x2a2a2b, GROOVE = 0x73674f;
const alpha = {
  name: 'alpha', at: AT, seed: 29595, levels: 6, gf: 5, fh: 2.8, back: 1, first: 1, paint: SAND, slab: [0.35, SAND],
  ring: [[56.8, -12.4, 0], [53.1, -11.6, 2], [52.3, -9.2, 2], [58.1, -6.9, 0], [53.4, 5.3, 1], [33.6, -2.1, 1], [43.4, -18.4, 1], [44.4, -20.1, 2], [53.9, -23.3, 0]],
  frames: { W: { wall: 5 }, S: { wall: 4 } },
  storeys: { 5: [[0.4, 'blind'], [8.8, 'flats', { deep: 1.9 }], [13.9, 'flats', { deep: 1.9 }], [19.02, 'blind']], 4: [[0.35, 'blind'], [8.3, 'flats', { deep: 1.6 }], [9.1, 'blind'], [16.7, 'flats', { deep: 1.6 }], [21.14, 'blind']] },
  plain: [['W', 0, null, -0.8, 5, 0, SAND], ['S', 0, null, -0.8, 5, 0, SAND]],
  panes: [['W', 5.1, 9, 3.62, 4.85, 0.04, BIG, OFFICE], ['W', 9.6, 13.8, 3.62, 4.85, 0.04, BIG, OFFICE], ['S', 0.4, 4.1, 3.6, 4.85, 0.04, BIG, OFFICE], ['S', 4.4, 8.2, 3.6, 4.85, 0.04, BIG, OFFICE], ['S', 0.4, 4.1, 0.15, 2.8, 0.04, BIG, OFFICE], ['S', 4.4, 8.2, 0.15, 2.8, 0.04, BIG, OFFICE],
    ['S', 9.4, 11.6, 0.1, 3.05, 0.04, BIG, CLOTHES], ['S', 12.4, 16.1, 0.1, 3.1, 0.04, BIG, PHARMACY], ['S', 17, 20.8, 0.1, 3.1, 0.04, BIG, SMALL], ['W', 6.2, 9.4, 0.05, 2.8, 0.06, BIG, OFFICE]],
  boxes: [
    ['W', 3, 6.2, -0.4, 2.85, 0, 0.05, DARK], ['W', 9.4, 13.9, -0.4, 2.85, 0, 0.05, DARK], ['W', 2.6, 14, 2.85, 3.58, 0, 0.45, 0xb9bdc1], ['S', 0.05, 8.4, 2.85, 3.55, 0, 0.4, 0xb9bdc1],
    ...[2.8, 3.62, 4.95, 7.75, 10.55, 13.35, 16.15].flatMap((y) => [['W', 13.95, 19.05, y, y + 0.04, 0, 0.02, GROOVE], ['S', -0.02, 0.4, y, y + 0.04, 0, 0.02, GROOVE]]),
    // the last parapet comes out as far as the balconies
    ['W', 0.4, 13.9, 15.95, 17.25, 0, 1.9, SAND], ['S', 0.35, 8.3, 15.95, 17.25, 0, 1.6, SAND], ['S', 9.1, 16.7, 15.95, 17.25, 0, 1.6, SAND],
    ['S', 9.05, 9.4, -0.6, 3.1, 0, 0.12, 0xd8642a], ['S', 11.6, 11.95, -0.6, 3.1, 0, 0.12, 0xd8642a], ['S', 12.1, 16.6, 3.15, 4.8, 0, 0.1, 0x3a3f3d], ['S', 14.12, 14.38, 3.5, 4.5, 0.1, 0.24, 0x2fc46a], ['S', 13.75, 14.75, 3.87, 4.13, 0.1, 0.24, 0x2fc46a],
  ],
  rails: [['W', 2.6, 14, 0, 1, 2.6, 'bars', 0xc9ccce]],
  boards: [['W', 5.12, 8.98, 3.64, 4.84, 0.06, 'glass', 0.12], ['W', 9.62, 13.78, 3.64, 4.84, 0.06, 'glass', 0.12], ['S', 0.42, 4.08, 3.62, 4.84, 0.06, 'glass', 0.12], ['S', 4.42, 8.18, 3.62, 4.84, 0.06, 'glass', 0.12], ['S', 0.42, 4.08, 0.16, 2.8, 0.06, 'office', 0.16], ['S', 4.42, 8.18, 0.16, 2.8, 0.06, 'office', 0.16],
    ['W', 2.6, 14, 2.86, 3.57, 0.47, 'bankLeft', 0.45], ['S', 0.05, 8.4, 2.86, 3.54, 0.42, 'bankRight', 0.45], ['W', 16.6, 18.4, 3.1, 4.9, 0.05, 'mark', 0.6], ['S', 9.05, 11.95, 3.2, 4.45, 0.1, 'kidom', 0.3], ['S', 11.4, 15.2, 5.2, 6.1, 1.66, 'lab']],
  pictures: { glass: [300, 95, film(2, '#a9beb2')], office: [300, 210, film(3, '#8ea39d', '#1c2f5e')], bankLeft: [800, 50, bank(170)], bankRight: [600, 50, bank(150)], mark: [128, 128, (g, w, h) => (ground(g, w, h, '#1c2f5e'), bankMark(g, w / 2, h / 2, w * 0.33))], kidom: plate(220, 95, '#ecebe7', [['KIDOM', 0.52, 'comic', 52, '#2b2c30']]), lab: plate(320, 76, '#efeeea', [['ΜΙΚΡΟΒΙΟΛΟΓΙΚΟ ΕΡΓΑΣΤΗΡΙΟ', 0.5, 'plain', 24, '#a93a33']]) },
  glows: [['S', 4, 1.4, 3.2, 1.8, 2, 2.2], ['S', 14.2, 1.4, 3, 1.4, 2.8, 1.8]],
};

const PURPLE = 0x5b3a78, TEAL = 0x116a72;
const oasis = {
  name: 'oasis', at: AT, seed: 17492, levels: 5, gf: 4.3, fh: 3, back: 0, first: 1, paint: 0xa89f92, slab: [0.18, 0x9d9486],
  ring: [[26.2, 15.6, 1], [37.9, 19.7, 0], [34.3, 29.7, 2], [31.7, 28.8, 2], [30.8, 31.3, 2], [21.6, 28.1, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[7.2, 'flats'], [11.7, 'flats'], [12.4, 'blind']] },
  plain: [['N', 0, 7.7, -0.8, 4.3, 0, 0xb9aa84], ['N', 7.7, null, -0.8, 4.3, 0, 0xb4bcc4]],
  panes: [['N', 6.5, 7.7, 0, 2.7, 0.04, DOOR], ['N', 8.2, 9.2, 0.05, 2.7, 0.04, SHOP, OFFICE], ['N', 9.7, 11.4, 0.4, 2.7, 0.04, BIG, OFFICE]],
  boxes: [['N', 0.35, 6, 2.72, 3.3, 0, 0.28, PURPLE], ['N', 0.35, 0.6, -0.6, 2.72, 0, 0.1, PURPLE], ['N', 2.6, 3.15, -0.6, 2.72, 0, 0.12, PURPLE], ['N', 5.75, 6, -0.6, 2.72, 0, 0.1, PURPLE], ['N', 7.75, 12.1, 2.78, 3.95, 0, 0.5, TEAL]],
  boards: [['N', 0.6, 2.6, 0.2, 2.7, 0.05, 'window', 0.4], ['N', 3.15, 5.75, 0.2, 2.7, 0.05, 'window', 0.4], ['N', 2.65, 3.1, 0.3, 2.6, 0.14, 'down', 0], ['N', 7.77, 12.08, 2.8, 3.93, 0.52, 'hearing', 0.35]],
  pictures: { window: [220, 220, oasisWindow], down: [46, 230, (g, w, h) => { ground(g, w, h, '#5b3a78'); [...'ΟΑΣΙΣ'].forEach((c, k) => says(g, c, w / 2, h * (0.14 + k * 0.18), w, 'didot', 34, '#d9a35c')); }],
    hearing: [430, 113, (g, w, h) => { ground(g, w, h, '#116a72'); says(g, 'ACOUSTIC CARE', w * 0.6, h * 0.42, w * 0.66, 'plain', 38, '#dfe6e6', 500), says(g, 'ακουστικά βαρηκοΐας', w * 0.6, h * 0.72, w * 0.6, 'plain', 25, '#f2f5f5', 500); g.strokeStyle = '#dfe6e6', g.lineWidth = 7, g.beginPath(), g.arc(w * 0.13, h * 0.6, 20, 0, 7), g.stroke(), g.beginPath(), g.arc(w * 0.13, h * 0.42, 27, 1.1 * Math.PI, 0.35 * Math.PI), g.stroke(); }] },
  glows: [['N', 3, 1.3, 2.8, 2.4, 1.7, 1.2], ['N', 10, 1.3, 2.8, 1.8, 2, 2.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '28_25': { 17493: corner, 17488: urban, 29595: alpha, 17492: oasis }, '27_25': { 14190: dairy } };
