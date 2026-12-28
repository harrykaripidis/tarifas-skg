// Αχαρνών with Λάρνακος. Measured on Mapillary 515597243426814, 518581653166187, 705506987266600, 398231821818990, 380186353991132, 5065780883502641, 382201400480366, 682444286376392 and 1147806209379324 (all February 2022).
// The cameras stand about 2 m further west than their GPS says, so lengths read off a straightened wall are put right by two photos each.
// The house of the pharmacy begins 3.6 m further south than on the map: there Λάρνακος opens towards the church.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, film, ground, plate, says } from './draw.js';

const AT = [-522, -3275];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const strokes = (g, x, y, w, h, col, seed, n = 6, thick = 4) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick); for (let k = 0; k < n; k++) { const a = x + (w * k) / n, b = w / n; g.beginPath(), g.moveTo(a, y + h * r()), g.bezierCurveTo(a + b * r(), y, a + b, y + h * r(), a + b * 0.8, y + h), g.stroke(); } };
/** A lit shop window with goods on shelves. */
const goods = (seed, back, cols, rows) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, back); (g.fillStyle = '#fbf7e6'); for (let k = 0; k < 3; k++) g.fillRect(w * (0.08 + 0.31 * k), h * 0.05, w * 0.22, 4);
  for (let j = 0; j < rows; j++) { const y = h * (0.2 + (0.76 * (j + 1)) / rows); for (let x = w * 0.04; x < w * 0.93; ) { const b = 6 + 14 * r(), t = (h * 0.6 * (0.4 + 0.6 * r())) / rows; (g.fillStyle = cols[Math.floor(r() * cols.length)]), g.fillRect(x, y - t, b, t), (x += b + 3); } (g.fillStyle = '#8d8a84'), g.fillRect(w * 0.03, y, w * 0.94, 3); }
  (g.strokeStyle = '#c9cac8'), (g.lineWidth = 7), g.strokeRect(0, 0, w, h);
};
const roller = (col, dark, seed) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); if (seed) strokes(g, w * 0.08, h * 0.3, w * 0.84, h * 0.4, '#17181a', seed, 5, 9), strokes(g, w * 0.1, h * 0.33, w * 0.8, h * 0.34, '#b9b9b5', seed + 3, 5, 3); };

function regina(g, w, h) {
  ground(g, w, h, '#1d3f9e'), (g.strokeStyle = '#e8ecf4'), (g.lineWidth = 5), g.strokeRect(5, 5, w - 10, h - 10);
  for (const [t, x, y, a, s] of [['Regina', 0.47, 0.42, 0.84, 0.66], ['Stores', 0.72, 0.8, 0.42, 0.3]]) says(g, t, w * x + 3, h * y + 3, w * a, 'brush', h * s, '#f1ecec'), says(g, t, w * x, h * y, w * a, 'brush', h * s, '#c22a38');
}
function squares(g, w, h) { ground(g, w, h, '#d9dcdf'); (g.fillStyle = '#2a3f9a'); for (let j = 0; j < 5; j++) for (let k = 0; k < 4; k++) g.fillRect(w * (0.13 + 0.2 * k), h * (0.05 + 0.18 * j), w * 0.15, h * 0.13); }
function market(g, w, h) {
  ground(g, w, h, '#4d4e50'), (g.fillStyle = '#d8232a'), g.fillRect(w * 0.13, h * 0.76, w * 0.86, h * 0.12), says(g, 'MARKET IN', w * 0.36, h * 0.42, w * 0.44, 'plain', h * 0.62, '#e3262c', 900);
  (g.fillStyle = '#2453a6'), g.fillRect(w * 0.62, h * 0.26, w * 0.36, h * 0.36), (g.fillStyle = '#e6eaf2'), g.fillRect(w * 0.64, h * 0.4, w * 0.31, h * 0.08);
  (g.fillStyle = '#f0ece2'), g.beginPath(), g.arc(w * 0.065, h * 0.5, h * 0.44, 0, 7), g.fill(), (g.strokeStyle = '#b98a34'), (g.lineWidth = 5), g.stroke(), says(g, 'M', w * 0.065, h * 0.52, h * 0.6, 'plain', h * 0.5, '#c9252b', 900);
}
function marketFront(g, w, h) {
  ground(g, w, h, '#2c2e30'); for (let k = 0; k < 4; k++) { const x = w * (0.02 + 0.245 * k); (g.fillStyle = '#6b7275'), g.fillRect(x, h * 0.05, w * 0.225, h * 0.9); for (let j = 0; j < 2; j++) (g.fillStyle = '#eceae4'), g.fillRect(x + w * (0.03 + 0.09 * j), h * 0.2, w * 0.07, h * 0.24), (g.fillStyle = '#cc3a35'), g.fillRect(x + w * (0.04 + 0.09 * j), h * 0.24, w * 0.05, h * 0.08); }
  const r = dice(9); for (let k = 0; k < 46; k++) (g.fillStyle = ['#d8882b', '#6c9a3a', '#c8412f', '#e2c244'][k % 4]), g.beginPath(), g.arc(w * (0.76 + 0.21 * r()), h * (0.68 + 0.22 * r()), 8, 0, 7), g.fill();
}
function orange(g, w, h) { ground(g, w, h, '#cfd6cf'); (g.fillStyle = '#e8a52a'), g.beginPath(), g.arc(w * 0.5, h * 0.36, w * 0.2, 0, 7), g.fill(), (g.fillStyle = '#f3d679'), g.beginPath(), g.arc(w * 0.5, h * 0.36, w * 0.14, 0, 7), g.fill(), (g.fillStyle = '#9dbb3c'), g.fillRect(w * 0.42, h * 0.62, w * 0.2, h * 0.3); }
function lines(back, ink, n) { return (g, w, h) => { ground(g, w, h, back); (g.fillStyle = ink); for (let k = 0; k < n; k++) g.fillRect(w * 0.12, h * (0.16 + (0.7 * k) / n), w * (0.7 - 0.13 * (k % 3)), h * 0.045); }; }

const MARBLE = 0x5a5a5b, PALE = 0xf0ede4, GREEN = 0x1f7a5e;
const CROCKS = ['#d9d3c5', '#8f6a52', '#7d8a86', '#e9e4d8', '#7c4a35', '#c9a45a'], PACKS = ['#6db7c9', '#e7eef0', '#7cc3b4', '#e0d25a', '#d88aa0'];
const up = [0, 1, 2, 3].map((k) => 5.1 + 3.15 * (k + 1) - 0.1);
const reginaHouse = {
  name: 'acharnon-larnakos regina', at: AT, seed: 22930, levels: 6, gf: 5.1, fh: 3.15, back: 1, first: 1, sun: true, paint: 0xada698, slab: [0.3, PALE],
  flats: { rail: 'bars', iron: 0xebe8de, cloth: GREEN, stripes: false },
  ring: [[-36.4, -26.9, 2], [-18.1, -24, 2], [-18.2, -54.4, 2], [-16.2, -63.8, 1], [3.8, -59.2, 1], [-10.1, -10.9, 1], [-38.5, -17.6, 0]],
  frames: { B: { wall: 3 }, R: { wall: 4 }, L: { wall: 5 } },
  storeys: { 4: [[5.6, 'flats'], [6.2, 'blind'], [15.4, 'flats'], [30.9, 'flats'], [39.5, 'flats'], [50.26, 'flats']], 5: [[9.5, 'flats'], [19.5, 'flats'], [21.2, 'blind'], [29.18, 'flats']] },
  plain: [['R', 0, null, -0.8, 5.1, 0, MARBLE], ['L', 0, null, -0.8, 5.1, 0, MARBLE], ['B', 0, null, -0.8, 5.1, 0, 0x8f897d]],
  panes: [['R', 21.7, 24.3, 0, 3.1, 0.05, DOOR], ['R', 25, 27.5, 0, 3.1, 0.05, DOOR], ['R', 21.7, 27.5, 3.5, 4.7, 0.05, BIG, OFFICE, 4], ['L', 7.4, 10.2, 4.5, 5, 0.05, BIG, SMALL], ['L', 11, 13.5, 4.5, 5, 0.05, BIG, SMALL]],
  boxes: [
    ...[0, 3.35, 6.6, 9.95, 13.35, 17, 20.95, 24.4, 27.6, 31.5, 34.3, 37.5, 40.15, 46.8, 49.7].map((u) => ['R', u, u + 0.5, -0.8, 5.05, 0, 0.14, 0x6a6a6b]),
    ...[6.4, 10.3, 13.6, 16.3, 22.6, 28.65].map((u) => ['L', u, u + 0.5, -0.8, 5.05, 0, 0.14, 0x636364]),
    ['R', 0.4, 10.2, 3.5, 4.42, 0.14, 0.26, 0xe4e2dc], ['R', 10.25, 17.1, 3.2, 5, 0.14, 0.4, 0x1d3f9e], ['R', 17.15, 20.9, 3.4, 4.3, 0.14, 0.26, 0xe4e2dc], ['R', 38.6, 46.7, 3.3, 4.4, 0.14, 0.4, 0x4d4e50],
    ['L', 6.2, 21.2, 3.5, 4.42, 0.14, 0.26, 0xe4e2dc], ['L', 21.3, 28.4, 3.2, 5, 0.14, 0.4, 0x1d3f9e],
  ],
  cloths: up.flatMap((y) => [['R', 0.2, 2.75, y, 1.5, 1.5, GREEN], ['R', 2.85, 5.4, y, 1.5, 1.5, GREEN], ['L', 22, 28.6, y, 1.5, 1.3, 0x23805f]]),
  boards: [
    ['R', 0.45, 10.15, 3.52, 4.4, 0.29, 'eidi', 0.35], ['R', 10.3, 17.05, 3.22, 4.98, 0.43, 'regina', 0.45], ['R', 17.9, 20.2, 3.5, 4.2, 0.29, 'kato', 0.35], ['R', 38.65, 46.65, 3.32, 4.38, 0.43, 'market', 0.5],
    ['L', 6.3, 21.1, 3.52, 4.4, 0.29, 'xart', 0.2], ['L', 21.35, 28.35, 3.22, 4.98, 0.43, 'regina', 0.35],
    ['R', 0.55, 3.3, 0.15, 3.45, 0.06, 'crocks', 0.55], ['R', 3.9, 6.55, 0.15, 3.45, 0.06, 'crocks', 0.55], ['R', 7.15, 9.9, 0.15, 3.45, 0.06, 'crocks', 0.55], ['R', 10.5, 13.3, 0.15, 3.15, 0.06, 'packs', 0.55], ['R', 13.9, 16.95, 0.15, 3.15, 0.06, 'packs', 0.55], ['R', 17.55, 20.9, 0.02, 3.35, 0.06, 'packs', 0.6],
    ...[[0.55, 3.3], [3.9, 6.55], [7.15, 9.9]].map(([a, z]) => ['R', a, z, 4.45, 5.02, 0.06, 'loft', 0.4]),
    ['R', 28.2, 31.4, 0, 3.4, 0.06, 'tagged'], ['R', 32.1, 34.2, 0.3, 3.2, 0.06, 'paper'], ['R', 34.9, 37.4, 0.3, 3.2, 0.06, 'orange', 0.1], ['R', 38.1, 40.1, 0.2, 3.1, 0.06, 'blue', 0.1], ['R', 40.75, 46.7, 0.1, 3.1, 0.06, 'marketFront', 0.35], ['R', 47.4, 49.6, 0, 3, 0.06, 'shut'],
    ['L', 24.9, 28.4, 0.15, 3.15, 0.06, 'crocks', 0.5], ['L', 17.6, 21.3, 0.1, 3.4, 0.06, 'squares'], ['L', 7.1, 10.2, 0.4, 3.4, 0.06, 'white', 0.05], ['L', 11, 13.5, 0.4, 3.4, 0.06, 'white', 0.05], ['L', 14.3, 16, 0.4, 3.4, 0.06, 'white', 0.05], ['B', 3, 6, 0, 3, 0.06, 'shut'], ['B', 12, 15, 0, 3, 0.06, 'shut'],
  ],
  pictures: {
    regina: [640, 168, regina], eidi: plate(690, 64, '#e4e2dc', [['ΕΙΔΗ  ΓΙΑ  ΤΟ  ΣΠΙΤΙ', 0.54, 'slab', 52, '#8e2230']]), xart: plate(700, 44, '#d6d5d0', [['ΧΑΡΤΙΚΑ • ΑΠΟΡΡΥΠΑΝΤΙΚΑ', 0.54, 'slab', 38, '#7c2530']]),
    kato: plate(230, 70, '#23479f', [['Κατάστημα', 0.3, 'plain', 27, '#eef1f6'], ['Κάτω Πατήσια', 0.72, 'plain', 27, '#eef1f6']]), market: [660, 90, market], marketFront: [420, 210, marketFront],
    crocks: [240, 280, goods(5, '#968b7a', CROCKS, 5)], packs: [240, 260, goods(8, '#cfdcd8', PACKS, 5)], loft: [160, 34, (g, w, h) => { ground(g, w, h, '#a9a794'), (g.fillStyle = '#f4f0dc'), g.fillRect(w * 0.1, h * 0.3, w * 0.3, 4), g.fillRect(w * 0.55, h * 0.3, w * 0.3, 4); }],
    tagged: [240, 250, roller('#5d5e60', '#47484a', 21)], shut: [100, 130, roller('#6b6a66', '#4e4d4a')], paper: [120, 160, lines('#c9ced1', '#7c98ad', 5)], orange: [140, 160, orange], blue: [120, 170, lines('#1f78b8', '#dbe9f3', 6)], squares: [190, 170, squares], white: [130, 130, film(1, '#c3cac9')],
  },
  glows: [['R', 5, 1.3, 9, 2.8, 2, 1.3], ['R', 15.5, 1.3, 9, 2.8, 2, 1.3], ['R', 43, 1.2, 6, 2.4, 2, 1]],
  street: [['clear', 'R', 8.8, 7.9, 2.5, 'tree'], ['clear', 'R', 46.8, 7.7, 2.5, 'tree'], ...[13.1, 19.4, 25.3, 31.5, 36.9, 43].map((u) => ['mulberry', 'R', u, 6.6, 1.3])],
};

function bakery(g, w, h) {
  ground(g, w, h, '#2a2422'); (g.fillStyle = '#a8713f'); for (const [x, a] of [[0.1, 0.5], [0.2, 0.3], [0.31, 0.4], [0.42, 0.2]]) g.beginPath(), g.ellipse(w * x, h * 0.78, w * 0.07, h * 0.15, a, 0, 7), g.fill();
  says(g, 'ΦΟΥΡΝΟΣ-ΖΑΧΑΡΟΠΛΑΣΤΕΙΟ', w * 0.5, h * 0.24, w * 0.92, 'plain', h * 0.34, '#eee9e2'), says(g, 'ΔΙΔΥΜΕΣ', w * 0.52, h * 0.66, w * 0.3, 'plain', h * 0.36, '#eee9e2'), says(g, 'ΑΧΑΡΝΩΝ 221', w * 0.83, h * 0.78, w * 0.27, 'plain', h * 0.2, '#eee9e2');
}
function bakeryFront(g, w, h) { ground(g, w, h, '#2b2927'); (g.fillStyle = '#55483a'), g.fillRect(w * 0.03, h * 0.1, w * 0.38, h * 0.8), g.fillRect(w * 0.56, h * 0.1, w * 0.41, h * 0.8), (g.fillStyle = '#17181a'), g.fillRect(w * 0.43, h * 0.08, w * 0.11, h * 0.92); const r = dice(12); for (let j = 0; j < 3; j++) for (let k = 0; k < 11; k++) (g.fillStyle = ['#c08a4c', '#e0c791', '#8a5a34'][k % 3]), g.fillRect(w * (0.58 + 0.034 * k), h * (0.42 + 0.17 * j), w * 0.026, h * (0.04 + 0.04 * r())); (g.fillStyle = '#f2b04a'); for (let j = 0; j < 7; j++) g.fillRect(w * 0.12, h * (0.2 + 0.09 * j), 5, 6), g.fillRect(w * 0.27, h * (0.2 + 0.09 * j), 5, 6); }
function moto(g, w, h) { const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#e06a1c'), f.addColorStop(0.55, '#b62a18'), f.addColorStop(1, '#e59a26'), (g.fillStyle = f), g.fillRect(0, 0, w, h), strokes(g, w * 0.04, h * 0.12, w * 0.5, h * 0.4, '#f6d23c', 31, 9, 5), says(g, 'MOTORCYCLE RACING TEAM', w * 0.5, h * 0.78, w * 0.6, 'plain', h * 0.34, '#f7ead0'); (g.fillStyle = '#f2d9a0'), g.fillRect(w * 0.78, h * 0.14, w * 0.09, h * 0.5), g.fillRect(w * 0.89, h * 0.14, w * 0.09, h * 0.5); }
function motoFront(g, w, h) {
  ground(g, w, h, '#57432f'); (g.fillStyle = '#f7e3a4'), g.fillRect(w * 0.05, h * 0.08, w * 0.35, 4), g.fillRect(w * 0.6, h * 0.08, w * 0.3, 4); (g.fillStyle = '#b3202a'), g.fillRect(w * 0.6, h * 0.14, w * 0.2, h * 0.62), g.fillRect(w * 0.1, h * 0.2, w * 0.14, h * 0.35); (g.fillStyle = '#d9d3c8'), g.fillRect(w * 0.63, h * 0.2, w * 0.13, h * 0.1);
  (g.fillStyle = '#17171a'), g.fillRect(w * 0.44, 0, w * 0.1, h); (g.fillStyle = '#d3a62a'); for (let y = h * 0.06; y < h; y += h * 0.13) g.fillRect(w * 0.455, y, w * 0.07, h * 0.05);
  for (let k = 0; k < 4; k++) (g.strokeStyle = '#141416'), (g.lineWidth = 7), g.beginPath(), g.arc(w * (0.12 + 0.25 * k), h * 0.86, h * 0.11, 0, 7), g.stroke();
}
function bikes(g, w, h) {
  ground(g, w, h, '#23272a'); (g.fillStyle = '#39423f'), g.fillRect(w * 0.02, h * 0.06, w * 0.96, h * 0.86); (g.fillStyle = '#f0ead2'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.1 + 0.2 * k), h * 0.12, w * 0.08, 3);
  for (const x of [0.02, 0.2, 0.36]) (g.fillStyle = '#d9bb1e'), g.fillRect(w * x, 0, w * 0.018, h); (g.strokeStyle = '#dfe2e0'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.6, h * 0.4, h * 0.17, 0, 7), g.stroke(); (g.fillStyle = '#121315'), g.fillRect(w * 0.86, 0, w * 0.13, h), (g.fillStyle = '#b8b4a8'); for (let k = 0; k < 6; k++) g.fillRect(w * 0.88, h * (0.12 + 0.12 * k), w * (0.06 + 0.02 * (k % 3)), h * 0.04);
}
const bakeryHouse = {
  name: 'acharnon-larnakos bakery', at: AT, seed: 30546, levels: 5, gf: 4.6, fh: 3, back: 0, first: 1, sun: true, paint: 0xc6bfb2, slab: [0.3, 0xe2ded4],
  flats: { rail: 'bars', iron: 0x59616b, cloth: 0x2b6f5e, stripes: false },
  ring: [[-27.7, 20.7, 2], [-26.2, 15.3, 2], [-32.9, 13.6, 2], [-31.2, 5.6, 2], [-35.7, 3.7, 0], [-33.3, -7.5, 1], [-12.5, -3.4, 1], [-20, 22.5, 0]],
  frames: { L: { wall: 5 }, A: { wall: 6 } },
  storeys: { 5: [[12, 'flats'], [21.2, 'flats']], 6: [[1.2, 'blind'], [12.2, 'flats'], [15.8, 'blind'], [26.96, 'flats']] },
  plain: [['A', 0, null, -0.8, 4.6, 0, 0x9d968a, 0.3], ['L', 0, null, -0.8, 4.6, 0, 0x9d968a, 0.4]],
  panes: [...[0, 1, 2, 3].map((k) => ['A', 12.9, 15, 5.2 + 3 * k, 7.1 + 3 * k, 0.04, WINDOW, 0, 1, k + 1]), ...[2, 5.6, 14, 19.8].map((u) => ['A', u, u + 0.9, 3.55, 4.2, 0.04, SHOP, OFFICE]), ['A', 0.6, 5.4, 0.1, 2.5, 0.05, BIG, SMALL, 3], ['L', 0.6, 5, 0.2, 2.5, 0.05, BIG, SMALL, 3]],
  boxes: [['A', 0, 26.96, 2.65, 3.25, 0, 1.6, 0xe0ddd5], ...[7, 13, 21].map((u) => ['A', u, u + 0.8, 3.4, 4, 0, 0.4, 0xd2d1cb]), ...[0, 5.55, 12.05, 18, 26.4].map((u) => ['A', u, u + 0.5, -0.8, 2.65, 0, 0.12, 0x77736b])],
  cloths: [['A', 6.1, 12, 2.62, 3, 0.65, 0xa9abaa], ['A', 9.2, 12, 7.45, 1.4, 1.4, 0x1f7a68], ['A', 17, 26, 7.45, 1.4, 1.2, GREEN], ['A', 1.6, 8, 16.4, 1.4, 0.5, 0xb4a48c]],
  boards: [['A', 7.6, 12.2, 2.55, 3.5, 1.65, 'bakery', 0.3], ['A', 6.1, 12, 0.02, 2.6, 0.06, 'bakeryFront', 0.35], ['A', 12.6, 17.9, 2, 2.6, 0.3, 'moto', 0.55], ['A', 12.6, 17.9, 0.02, 2, 0.06, 'motoFront', 0.55], ['A', 18.6, 26.3, 0.02, 2.62, 0.06, 'bikes', 0.3], ['A', 25.1, 26.9, 2.68, 3.24, 1.65, 'grenade', 0.2], ['L', 12, 15, 0, 2.7, 0.06, 'shut'], ['L', 16, 19, 0, 2.7, 0.06, 'shut']],
  pictures: { bakery: [520, 107, bakery], bakeryFront: [330, 144, bakeryFront], moto: [530, 60, moto], motoFront: [330, 126, motoFront], bikes: [430, 146, bikes], grenade: plate(200, 62, '#2b2d2f', [['GRENADE', 0.54, 'plain', 32, '#d5d3cc']]), shut: [100, 130, roller('#6b6a66', '#4e4d4a')] },
  glows: [['A', 15.2, 1.4, 5, 2.4, 1.8, 1.4], ['A', 9, 1.4, 5, 2.4, 1.8, 0.8]],
  street: [['clear', 'A', -3.8, 8.5, 2.5, 'tree'], ['clear', 'A', 15.2, 8.4, 2.5, 'tree'], ['mulberry', 'A', 2.6, 6.8, 1.3], ['orange', 'A', 15, 6.8, 1.6], ['orange', 'A', 18, 6.6, 1.7], ['mulberry', 'A', 20.6, 6.8, 1.3], ['orange', 'A', 8.4, 6.9, 0.6], ...[13.2, 16.4, 17.2, 19.4, 21.8, 22.7, 23.6, 24.5].map((u) => ['scooter', 'A', u, 7.9, 0])],
};

function chemist(g, w, h) { ground(g, w, h, '#17382f'), (g.strokeStyle = '#c9bf94'), (g.lineWidth = 3), g.strokeRect(5, 5, w - 10, h - 10); (g.fillStyle = '#d9cfa6'), g.fillRect(w * 0.075, h * 0.2, h * 0.2, h * 0.6), g.fillRect(w * 0.075 - h * 0.2, h * 0.4, h * 0.6, h * 0.2), says(g, 'Φ Α Ρ Μ Α Κ Ε Ι Ο', w * 0.57, h * 0.54, w * 0.78, 'slab', h * 0.62, '#e4dcb8'); }
function chemistFront(g, w, h) {
  goods(14, '#8b8f86', ['#e8e6de', '#9fc3bd', '#d8a08e', '#6f8aa0', '#cfd3cf'], 6)(g, w, h); (g.fillStyle = '#6f6f70'), g.fillRect(w * 0.46, 0, w * 0.07, h), (g.fillStyle = '#1d1f20'), g.fillRect(w * 0.34, h * 0.1, w * 0.12, h * 0.9);
  (g.fillStyle = '#e6e3d9'), g.fillRect(w * 0.1, h * 0.42, w * 0.09, h * 0.42), (g.fillStyle = '#7fa46a'), g.fillRect(w * 0.11, h * 0.6, w * 0.07, h * 0.2), (g.fillStyle = '#a5252c'), g.fillRect(w * 0.55, h * 0.56, w * 0.09, h * 0.36), (g.fillStyle = '#1f5fa8'), g.fillRect(w * 0.88, h * 0.12, w * 0.1, h * 0.8), (g.fillStyle = '#e4b04a'), g.beginPath(), g.arc(w * 0.93, h * 0.42, w * 0.03, 0, 7), g.fill();
}
function phone(g, w, h) {
  ground(g, w, h, '#17161a'); (g.fillStyle = '#d9dc2f'), g.beginPath(), g.ellipse(w * 0.14, h * 0.24, w * 0.11, h * 0.18, 0, 0, 7), g.fill(), says(g, '238', w * 0.14, h * 0.26, w * 0.12, 'plain', h * 0.17, '#1b1b1b'), says(g, 'Mr.', w * 0.43, h * 0.2, w * 0.1, 'plain', h * 0.2, '#f1f1f1');
  ['#e2568c', '#8f63d6', '#4aa7e0', '#58c07a', '#e6c63b'].forEach((c, k) => says(g, 'PHONE'[k], w * (0.42 + 0.075 * k), h * 0.5, w * 0.08, 'plain', h * 0.44, c, 900)); for (let k = 0; k < 7; k++) (g.fillStyle = ['#4c86c9', '#c94c6a', '#d8d8da'][k % 3]), g.fillRect(w * (k < 4 ? 0.06 + 0.07 * k : 0.55 + 0.07 * k), h * 0.46, w * 0.04, h * 0.22);
  (g.fillStyle = '#e8e8e6'), g.fillRect(w * 0.03, h * 0.8, w * 0.94, h * 0.12);
}
function torn(g, w, h) { const r = dice(41); ground(g, w, h, '#a5a49f'); for (let k = 0; k < 46; k++) (g.fillStyle = ['#dcdad4', '#c5c2ba', '#8f9091', '#b9554f', '#e6e4de', '#5d6468'][k % 6]), g.fillRect(w * r(), h * r(), 10 + 28 * r(), 8 + 26 * r()); strokes(g, w * 0.1, h * 0.15, w * 0.8, h * 0.35, '#2a2b2d', 6, 5, 4); }
function grid(g, w, h) { ground(g, w, h, '#e2c01f'); (g.fillStyle = '#94801c'); for (let k = 0; k <= 5; k++) g.fillRect((w * k) / 5 - 1, 0, 3, h); for (let k = 0; k <= 5; k++) g.fillRect(0, (h * k) / 5 - 1, w, 3); }
function cafe(g, w, h) { ground(g, w, h, '#1fa7a0'); (g.fillStyle = '#20282a'), g.fillRect(w * 0.05, h * 0.03, w * 0.9, h * 0.24), g.fillRect(w * 0.05, h * 0.45, w * 0.52, h * 0.5), g.fillRect(w * 0.63, h * 0.45, w * 0.3, h * 0.55); (g.fillStyle = '#e8e6e0'), g.fillRect(w * 0.08, h * 0.3, w * 0.4, h * 0.11), (g.fillStyle = '#b52a30'), g.beginPath(), g.arc(w * 0.28, h * 0.355, h * 0.045, 0, 7), g.fill(), (g.fillStyle = '#1fa7a0'), g.fillRect(w * 0.48, 0, 5, h * 0.28), (g.fillStyle = '#c99a5a'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.1 + 0.11 * k), h * 0.6, w * 0.05, 5); }
function scrawl(g, w, h) { ground(g, w, h, '#a29c90'); const r = dice(77); for (let k = 0; k < 8; k++) strokes(g, w * (0.01 + 0.123 * k), h * (0.2 + 0.3 * r()), w * 0.1, h * 0.36, ['#26282b', '#3f6f9c', '#e4e2dc', '#5b4a78'][k % 4], 50 + k * 7, 4, k % 3 ? 4 : 7); }

const GREY = 0xa39b8f, L0 = 5.05;
const chemistHouse = {
  name: 'acharnon-larnakos chemist', at: AT, seed: 28230, levels: 6, gf: L0, fh: 3.05, back: 0, first: 1, sun: true, paint: GREY, slab: [0.24, 0xc6c0b4],
  flats: { rail: 'bars', iron: 0x6c6a64, cloth: 0x1f8a5f, stripes: false },
  ring: [[36.7, 20, 0], [35.8, 24.5, 2], [33.9, 27.5, 2], [34.9, 27.8, 0], [34, 32.6, 2], [29.3, 34.8, 2], [26.3, 37.5, 2], [13.4, 36.5, 2], [4.4, 34.4, 1], [9.4, 14.3, 1]],
  frames: { F: { wall: 8 }, L: { wall: 9 } },
  storeys: { 8: [[9.6, 'flats'], [17.2, 'blind'], [20.71, 'flats']], 9: [[10, 'flats'], [20, 'flats'], [27.88, 'blind']] },
  plain: [['F', 0, null, -0.8, L0, 0, 0x8d8a88], ['L', 0, null, -0.8, L0, 0, 0xa29c90, 0.4]],
  panes: [...[0, 1, 2, 3, 4].flatMap((k) => [['F', 11.4, 12.9, L0 + 0.9 + 3.05 * k, L0 + 2.4 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['F', 13.4, 14.9, L0 + 0.9 + 3.05 * k, L0 + 2.4 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['L', 24.2, 25.4, L0 + 1 + 3.05 * k, L0 + 2.3 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]]),
    ...[2.5, 6.5, 11, 14.5].map((u) => ['L', u, u + 1.6, 1.3, 3.1, 0.07, WINDOW, 0, 1, 0]), ['L', 20.5, 23.2, 0.2, 2.75, 0.05, BIG, OFFICE, 2], ['L', 23.6, 26.4, 0.2, 2.75, 0.05, BIG, OFFICE, 2], ['L', 20.5, 26.4, 3.65, 4.8, 0.05, BIG, OFFICE, 4]],
  boxes: [...[0, 3.4, 7, 13.05, 17.15, 20.2].map((u) => ['F', u, u + 0.4, -0.8, L0, 0, 0.16, 0x9a9da3]), ...[20, 23.2, 26.5, 27.48].map((u) => ['L', u, u + 0.4, -0.8, L0, 0, 0.14, 0x74787d]),
    ['F', 7.45, 13, 3.6, 4.85, 0, 0.08, 0xc2ad78], ['F', 9.3, 9.42, 3.6, 4.85, 0.08, 0.12, 0x7d705a], ['F', 11.2, 11.32, 3.6, 4.85, 0.08, 0.12, 0x7d705a], ['F', 8, 8.8, 3.75, 4.35, 0.1, 0.5, 0xd2d1cb], ['F', 14.6, 15.4, 3.75, 4.3, 0, 0.4, 0xd2d1cb],
    // the café's tent on the pavement
    ['F', 2.6, 7.4, 2.45, 2.62, 2.2, 5.4, 0x5b544b], ['F', 3.6, 6.4, 2.62, 2.85, 2.9, 4.7, 0x5b544b], ...[[2.65, 2.25], [7.25, 2.25], [2.65, 5.25], [7.25, 5.25]].map(([u, o]) => ['F', u, u + 0.1, -0.2, 2.45, o, o + 0.1, 0x2c2b29])],
  rails: [['F', 2.7, 7.3, 0, 1.1, 5.3, 'glass', 0xb9c2bd], ['F', 8.6, 19.6, -0.1, 0.95, 9.6, 'bars', 0x35322e], ['F', -1, 7.4, -0.1, 0.95, 9.6, 'bars', 0x35322e]],
  cloths: [['F', 0.5, 9, 8, 1.4, 1.3, 0x1d8a5c], ['F', 5, 9.2, 11.05, 1.4, 1.2, 0x1f7f58], ['L', 10.5, 14, 8, 1.4, 1, 0x1d8a5c], ['L', 1, 5, 8, 1.4, 1.2, 0x1d8a5c], ['L', 15, 19.6, 17.1, 1.4, 1.2, 0x23946a]],
  boards: [['F', 0.45, 3.35, 2.8, 3.5, 0.2, 'funky', 0.1], ['F', 0.45, 3.35, 0, 2.75, 0.06, 'tagged'], ['F', 3.85, 6.95, 0, 4.9, 0.06, 'cafe', 0.12], ['F', 7.2, 13.1, 2.75, 3.55, 0.2, 'chemist', 0.3], ['F', 7.45, 13, 0.1, 2.72, 0.06, 'chemistFront', 0.45], ['F', 13.3, 17.2, 2.6, 3.6, 0.2, 'phone', 0.4], ['F', 13.5, 17.1, 0.05, 2.58, 0.06, 'phoneFront', 0.5], ['F', 17.6, 20.15, 2.5, 4.85, 0.06, 'grid'], ['F', 17.6, 20.15, 0, 2.48, 0.06, 'torn'],
    ['L', 20.5, 26.4, 2.8, 3.55, 0.2, 'tills', 0.05], ['L', 0.5, 19.8, 0.1, 1.25, 0.05, 'scrawl']],
  pictures: { funky: plate(290, 70, '#d9d6cf', [['FUNKY', 0.54, 'plain', 54, '#b3262e']]), tagged: [240, 250, roller('#5d5e60', '#47484a', 21)], cafe: [210, 330, cafe], chemist: [640, 86, chemist], chemistFront: [440, 208, chemistFront], phone: [430, 110, phone], phoneFront: [290, 204, goods(23, '#b9c2c4', ['#2b2e36', '#4f79b0', '#c9ced2', '#b0506a', '#5b9a83'], 6)], grid: [130, 120, grid], torn: [190, 184, torn], tills: plate(560, 70, '#dedcd6', [['ΤΑΜΕΙΑΚΕΣ  ΜΗΧΑΝΕΣ', 0.54, 'plain', 44, '#b3262e']]), scrawl: [690, 42, scrawl] },
  glows: [['F', 10.2, 1.3, 5, 2.4, 1.9, 1.2], ['F', 15.3, 1.3, 3.6, 2.4, 1.9, 1.2]],
  street: [['clear', 'F', 0.7, 8.4, 2.5, 'tree'], ['clear', 'F', 10.2, 8.5, 2.5, 'tree'], ['clear', 'F', 19.7, 9, 2.5, 'tree'], ['mulberry', 'F', 0.9, 8.5, 1.5], ['mulberry', 'F', 8.1, 8.5, 1.3], ['mulberry', 'F', 14.1, 8.5, 1.3], ['bush', 'F', 2, 4.8, 0.6], ['planter', 'F', 7.9, 3.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_13': { 22930: reginaHouse, 30546: bakeryHouse }, '16_14': { 28230: chemistHouse } };
