// Κηφισίας with Αρκαδίας and Ευρυτανίας in Αμπελόκηποι. Measured on Mapillary 1203477743885784, 5334446686610623, 1312355036176904, 644562743962562, 1362545557835374, 5646481742081978 (August 2022),
// 488678635966783, 918403642181434, 1124529821721451, 514791206875419, 487224969602249, 1624126971282487 (January 2022), 319681080213059 and 4824450934318601 (December 2021).
// The game's pavement on Κηφισίας is about 2.5 m wide, the real one 8: kiosk, telephone box, trees and pillars stand nearer to the walls than in the photographs, or they would be in the road.
// The photographs stand up to 4 m beside the map, so the shops are fitted between the map's corners in their order and proportion.
import { BAKERY, BIG, CAFE, DOOR, OFFICE, PHARMACY, SHOP, SMALL, WINDOW, film, ground, plate, says } from './draw.js';

const AT = [2586, -1519];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const row = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();

// Κηφισίας and Αρκαδίας have the same words on slats, but spaced differently.
const slats = (from, to, a, logo, b) => (g, w, h) => {
  const m = w / (to - from), X = (u) => (u - from) * m; ground(g, w, h, '#2b2523');
  for (let x = 2, k = 0; x < w; x += m * 0.3, k++) (g.fillStyle = k % 9 === 4 ? '#d8d2c8' : k % 2 ? '#7d6253' : '#6d5548'), g.fillRect(x, 4, m * 0.17, h - 12);
  (g.fillStyle = '#1d2a1c'), g.fillRect(0, h - 9, w, 9), (g.fillStyle = '#25211f'), g.fillRect(0, 0, w, 5);
  says(g, 'BOULANGERIE', X((a[0] + a[1]) / 2), h * 0.5, (a[1] - a[0]) * m, 'plain', h * 0.5, '#f0bd1c', 800), says(g, 'PATISSERIE', X((b[0] + b[1]) / 2), h * 0.5, (b[1] - b[0]) * m, 'plain', h * 0.5, '#f0bd1c', 800);
  const x = X(logo[0]), l = (logo[1] - logo[0]) * m; (g.fillStyle = '#c9c4bc'), g.beginPath(), g.roundRect(x, h * 0.2, l, h * 0.56, 8), g.roundRect(x + l * 0.2, h * 0.05, l * 0.6, h * 0.86, 12), g.fill();
  (g.fillStyle = '#35322f'), g.beginPath(), g.roundRect(x + 2, h * 0.22, l - 4, h * 0.52, 7), g.roundRect(x + l * 0.2 + 2, h * 0.07, l * 0.6 - 4, h * 0.82, 11), g.fill();
  says(g, 'Martini', x + l / 2, h * 0.22, l * 0.5, 'plain', h * 0.18, '#f2efe8'), says(g, 'BAKERY', x + l * 0.17, h * 0.48, l * 0.28, 'plain', h * 0.12, '#f2efe8'), says(g, 'PASTRY', x + l * 0.83, h * 0.48, l * 0.28, 'plain', h * 0.12, '#f2efe8');
  says(g, 'm', x + l * 0.44, h * 0.6, l * 0.2, 'brush', h * 0.4, '#f2efe8'), says(g, 'V', x + l * 0.57, h * 0.6, l * 0.2, 'plain', h * 0.36, '#f0bd1c');
};
const gate = (g, w, h) => { ground(g, w, h, '#1f1b19'); for (let k = 0; k < 6; k++) (g.fillStyle = k > 3 ? '#8f8a84' : '#5d5049'), g.fillRect(w * (0.04 + 0.16 * k), h * 0.2, w * 0.14, h * 0.8), (g.fillStyle = '#6f3f27'), g.fillRect(w * (0.1 + 0.16 * k), h * 0.24, 3, h * 0.72); };
const doors = (g, w, h) => { ground(g, w, h, '#b99a6c'), (g.fillStyle = '#211a15'), g.fillRect(w * 0.08, h * 0.12, w * 0.45, h * 0.88), (g.fillStyle = '#b5691c'), g.fillRect(w * 0.55, h * 0.12, w * 0.3, h * 0.88), (g.strokeStyle = '#7c4410'), (g.lineWidth = 3), g.strokeRect(w * 0.59, h * 0.2, w * 0.22, h * 0.72), (g.fillStyle = '#d9b35c'), g.fillRect(w * 0.7, h * 0.52, 5, 14); };
const teal = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#39b7b4'), f.addColorStop(1, '#1f8f98'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = 'rgba(225,250,248,.55)'); const r = dice(7); for (let k = 0; k < 9; k++) { const x = w * r(), y = h * r(), a = 5 + 13 * r(); g.fillRect(x - a, y - a / 3, 2 * a, (2 * a) / 3), g.fillRect(x - a / 3, y - a, (2 * a) / 3, 2 * a); } };
const chemist = (g, w, h) => { ground(g, w, h, '#33373a'), (g.fillStyle = '#35a853'), g.beginPath(), g.arc(h * 0.75, h * 0.5, h * 0.42, 0, 7), g.fill(), (g.fillStyle = '#fff'), g.fillRect(h * 0.47, h * 0.42, h * 0.56, h * 0.16), g.fillRect(h * 0.67, h * 0.22, h * 0.16, h * 0.56), says(g, 'ΦΑΡΜΑΚΕΙΟ', w * 0.58, h * 0.54, w * 0.72, 'plain', h * 0.72, '#f4f4f0'); };
const redPoster = (g, w, h) => { ground(g, w, h, '#a8202c'); g.strokeStyle = 'rgba(255,215,205,.75)'; for (let k = 0; k < 22; k++) { const a = k * 0.2856; g.beginPath(), g.moveTo(w * 0.62, h * 0.58), g.lineTo(w * 0.62 + Math.cos(a) * w * 0.2, h * 0.58 + Math.sin(a) * w * 0.2), g.stroke(); } says(g, 'ROGER & GALLET', w * 0.5, h * 0.14, w * 0.7, 'slab', h * 0.08, '#f4e2dc'); };
const cream = (g, w, h) => { ground(g, w, h, '#dfe3dc'), (g.fillStyle = '#cfc832'), g.fillRect(w * 0.36, h * 0.25, w * 0.14, h * 0.6), (g.fillStyle = '#d19a7c'), g.beginPath(), g.ellipse(w * 0.8, h * 0.7, w * 0.12, h * 0.16, 0.5, 0, 7), g.fill(), (g.fillStyle = '#7f8c88'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.06, h * (0.2 + 0.14 * k), w * 0.22, 4); };
const italy = (g, w, h) => {
  ground(g, w, h, '#eceae6'), (g.fillStyle = '#c2187a'), g.fillRect(w * 0.4, h * 0.03, w * 0.56, h * 0.4), says(g, 'ITALY OUTLET', w * 0.68, h * 0.09, w * 0.5, 'plain', h * 0.055, '#fff');
  ['#2f9a52', '#f4f4f0', '#cf3037'].forEach((c, k) => ((g.fillStyle = c), g.fillRect(w * (0.44 + 0.06 * k), h * 0.16, w * 0.06, h * 0.12))), says(g, '2.99€', w * 0.79, h * 0.23, w * 0.3, 'plain', h * 0.1, '#fff');
  (g.fillStyle = '#b3242c'), g.fillRect(w * 0.12, h * 0.1, w * 0.16, h * 0.15), (g.fillStyle = '#26262a'), g.fillRect(w * 0.13, h * 0.25, w * 0.13, h * 0.17), g.fillRect(w * 0.06, h * 0.46, w * 0.88, h * 0.54);
  const r = dice(5); for (let k = 0; k < 40; k++) (g.fillStyle = ['#d23c93', '#e58bbd', '#8a2d63'][k % 3]), g.fillRect(w * (0.42 + 0.44 * r()), h * (0.5 + 0.42 * r()), 12, 9);
};
const branches = (g, w, h) => { ground(g, w, h, '#cdbfb2'); g.strokeStyle = '#6a4a40'; const r = dice(11); for (let k = 0; k < 12; k++) (g.lineWidth = 2 + 6 * r()), g.beginPath(), g.moveTo(w * r(), h), g.lineTo(w * r(), h * r()), g.stroke(); (g.fillStyle = '#a03a38'), g.fillRect(w * 0.1, h * 0.72, w * 0.4, 5), g.fillRect(w * 0.1, h * 0.82, w * 0.3, 5); };
const laptop = (g, w, h) => { ground(g, w, h, '#1b1d20'), says(g, 'DrLaptop.gr', w * 0.52, h * 0.2, w * 0.86, 'plain', h * 0.17, '#c4353a', 800), says(g, '#RepairExperts', w * 0.64, h * 0.36, w * 0.6, 'plain', h * 0.09, '#e4e4e2'); };
const shutter = (g, w, h) => { ground(g, w, h, '#3c3e40'); (g.fillStyle = '#25272a'); for (let y = 0; y < h; y += 7) g.fillRect(0, y, w, 3); (g.strokeStyle = '#aab4ba'), (g.lineWidth = 3); const r = dice(3); for (let k = 0; k < 7; k++) g.beginPath(), g.arc(w * (0.15 + 0.1 * k), h * (0.4 + 0.08 * r()), 9 + 5 * r(), 0, 4), g.stroke(); };
const led = (g, w, h) => { ground(g, w, h, '#17100f'); const r = dice(9); for (let k = 0; k < 3; k++) for (let x = w * 0.08; x < w * 0.9; x += 13) if (r() > 0.25) (g.fillStyle = '#e02a22'), g.fillRect(x, h * (0.14 + 0.28 * k), 8, h * 0.14 * (0.4 + r() * 0.6)); };
const cross = (g, w, h) => { ground(g, w, h, '#b7272c'), (g.fillStyle = '#0d3b22'), g.fillRect(w * 0.12, h * 0.2, w * 0.76, h * 0.6), says(g, 'ΦΑΡΜΑΚΕΙΟ', w / 2, h * 0.52, w * 0.7, 'plain', h * 0.22, '#46f08a'); };

const strip = (shut) => (g, w, h) => {
  ground(g, w, h, '#2a2624'), (g.fillStyle = '#4a3a31'), g.fillRect(0, 0, w, h * shut); (g.fillStyle = '#382b25'); for (let y = 3; y < h * shut; y += 6) g.fillRect(0, y, w, 2);
  (g.fillStyle = '#6d7f8c'); for (let k = 0; k < 3; k++) if (shut < 0.6) g.fillRect(w * (0.04 + 0.32 * k), h * shut + 4, w * 0.27, h * (0.9 - shut)); (g.fillStyle = '#d9d5cb'), g.fillRect(0, h - 5, w, 5); for (let k = 1; k < 3; k++) g.fillRect((w * k) / 3 - 2, h * shut, 4, h);
};
const cola = (g, w, h) => { ground(g, w, h, '#c4141d'); for (let k = 0; k < Math.round(w / h / 4) || k < 1; k++) { const n = Math.max(1, Math.round(w / h / 4)); says(g, 'Coca-Cola', (w * (k + 0.5)) / n, h * 0.5, (w / n) * 0.7, 'brush', Math.min(h * 0.8, w * 0.2), '#f7efec'); } };
const SAND = 0xdcc290, PALE = 0xb9b4aa, up9877 = (k) => 4.7 + 3 * k;
const chemistHouse = {
  name: 'kifisias-arkadias pharmacy', at: AT, seed: 9877, levels: 7, gf: 4.7, fh: 3, back: 1, first: 1, sun: true, paint: SAND, slab: [0.22, PALE],
  flats: { rail: 'wall', iron: 0xa3a5a2, cloth: 0xb8b1a4 },
  ring: [[26, 13.4, 1], [11.7, 2.5, 1], [21.6, -10.4, 0], [32, -2.4, 2], [28.2, 2.5, 2], [32.1, 5.5, 0]],
  frames: { A: { wall: 0 }, K: { wall: 1 } },
  storeys: { 0: [[4.5, 'blind'], [13.1, 'flats'], [17.98, 'blind']], 1: [[4.5, 'blind'], [8, 'flats'], [12.5, 'blind'], [16.26, 'flats']] },
  plain: [['A', 0, 13.2, -0.8, 4.7, 0, 0xc9c2b4], ['A', 13.2, null, -0.8, 4.7, 0, 0x4a433d], ['K', 0, 6.7, -0.8, 4.7, 0, 0x55565a], ['K', 6.7, null, -0.8, 4.7, 0, 0xb5ada0]],
  panes: [
    ['K', 0.3, 3.2, 0.1, 2.7, 0.05, SHOP, SMALL], ['K', 9.2, 10.5, 0.1, 2.6, 0.05, DOOR], ['K', 11.4, 15.8, 0.1, 2.25, 0.05, BIG, PHARMACY, 3],
  ],
  boxes: [
    ['K', 3.35, 3.6, -0.8, 4.7, 0, 0.12, 0x6d6e70], ['K', 6.65, 6.95, -0.8, 4.7, 0, 0.12, PALE], ['K', 10.75, 11.2, -0.8, 4.7, 0, 0.12, PALE], ['K', 15.9, 16.24, -0.8, 4.7, 0, 0.1, PALE],
    ['A', 0.02, 0.6, -0.8, 4.7, 0, 0.1, PALE], ['A', 4, 4.5, -0.8, 4.7, 0, 0.1, PALE], ['A', 8.9, 9.25, -0.8, 4.7, 0, 0.1, PALE], ['A', 12.2, 13.2, -0.8, 4.7, 0, 0.12, 0xa79f92],
    ['A', 14.6, 15.2, -0.8, 4.7, 0, 0.5, 0x857a6d], ['A', 17.3, 17.96, -0.8, 4.7, 0, 0.5, 0x857a6d], ['A', 13.2, 17.96, 4.1, 4.68, 0, 0.5, 0x91867a],
    // The game's own kiosk is green and white; this one is known by its red.
    ['K', 0.5, 2.9, -0.3, 2.2, 1, 2.1, 0xb8131b], ['K', 0.3, 3.1, 2.2, 2.5, 0.8, 2.35, 0xc4141d], ['K', 0.5, 2.9, 2.5, 2.8, 1, 2.15, 0xd3d3cf],
    ['K', 5.6, 6.6, -0.3, 2, 1.4, 2.1, 0xe2b410], ['K', 5.5, 6.7, 2, 2.15, 1.3, 2.2, 0xc99b08],
  ],
  cloths: [['A', 4.7, 12.9, 7.4, 1.5, 0.9, 0xbdb8b0]],
  boards: [
    ...row(5, (k) => [['K', 0.8, 4.1], ['K', 8.8, 12.1], ['A', 0.9, 4.2], ['A', 13.9, 17.2]].map(([f, u, v], n) => [f, u, v, up9877(k) + 1, up9877(k) + 2.4, 0.05, (k + n) % 3 ? 'strip' : 'strip2'])),
    ['K', 0.1, 3.3, 2.75, 4.5, 0.08, 'laptop', 0.3], ['K', 3.65, 6.6, 2.95, 4.5, 0.06, 'branches'], ['K', 3.65, 6.6, 2.3, 2.92, 0.08, 'marbelle', 0.05], ['K', 3.65, 6.6, 0, 2.28, 0.06, 'shutter'],
    ['K', 7, 10.7, 2.8, 4.4, 0.06, 'branches'], ['K', 7.3, 9, 0, 2.6, 0.06, 'wood'], ['K', 11.25, 15.85, 2.95, 4.45, 0.06, 'teal', 0.2], ['K', 11.25, 15.85, 2.3, 2.92, 0.12, 'chemist', 0.6],
    ['A', 0.65, 2.4, 2.95, 4.35, 0.06, 'teal', 0.2], ['A', 2.45, 3.95, 2.95, 4.35, 0.06, 'louver'], ['A', 0.65, 3.95, 2.35, 2.92, 0.12, 'pharmacy', 0.5], ['A', 0.65, 3.95, 0.1, 2.32, 0.06, 'red', 0.1],
    ['A', 4.55, 8.85, 2.95, 4.45, 0.06, 'teal', 0.2], ['A', 4.55, 8.85, 2.35, 2.92, 0.12, 'chemist', 0.6], ['A', 4.55, 8.85, 0.3, 2.32, 0.06, 'cream', 0.1], ['A', 9.3, 12.15, 0, 4.45, 0.06, 'italy', 0.15],
    ['A', 15.3, 17.2, 2.6, 3.9, 0.08, 'led', 0.7], ['A', 0.04, 0.78, 4.9, 7.6, 0.08, 'banner'], ['K', 15.2, 16.2, 3.7, 4.4, 0.5, 'cross', 0.9],
    ['K', 0.3, 3.1, 2.2, 2.5, 2.38, 'colaBand'], ['K', 0.6, 2.8, 0.2, 2.15, 2.13, 'cola'],
  ],
  pictures: {
    strip: [200, 85, strip(0.35)], strip2: [200, 85, strip(0.8)], colaBand: [330, 35, cola], cola: [220, 195, cola],
    laptop: [320, 175, laptop], branches: [280, 130, branches], marbelle: plate(290, 60, '#4c4d50', [['Marbelle', 0.52, 'plain', 38, '#d6d6d4']]), shutter: [240, 180, shutter], wood: [150, 230, doors], teal: [300, 110, teal], chemist: [460, 62, chemist],
    louver: [120, 110, (g, w, h) => { ground(g, w, h, '#8d9294'), (g.fillStyle = '#3f4446'); for (let y = 3; y < h; y += 9) g.fillRect(3, y, w - 6, 5); }], pharmacy: plate(340, 58, '#4a4c50', [['PHARMACY', 0.54, 'plain', 46, '#f2f2f0']]), red: [280, 188, redPoster], cream: [330, 155, cream], italy: [280, 437, italy], led: [170, 110, led],
    banner: [70, 250, (g, w, h) => { ground(g, w, h, '#dfe2e4'), (g.fillStyle = '#7c8fa8'), g.fillRect(w * 0.3, h * 0.08, w * 0.4, h * 0.1); for (let k = 0; k < 9; k++) g.fillRect(w * 0.15, h * (0.28 + 0.07 * k), w * (0.5 + 0.2 * (k % 2)), 4); }], cross: [110, 78, cross],
  },
  glows: [['K', 13.5, 1.2, 3.2, 3, 2.2, 1.2], ['A', 6.6, 1.2, 3, 2.6, 2, 1]],
  street: [
    ...[-3.2, -0.9, 1, 3.3, 5.6].map((u, k) => ['clear', 'K', u, [11.5, 12.7, 12.6, 11.7, 11.7][k], 1, 'tree']),
    ['plane', 'K', 11, 1.9, 1.2], ['plane', 'A', 14, 1.7, 0.7], ['plane', 'A', 16.6, 1.7, 0.7],
  ],
};

const GREY = 0x77706a, LIGHT = 0xbab5ad;
const martini = {
  name: 'kifisias-arkadias boulangerie', at: AT, seed: 9232, levels: 7, gf: 5.4, fh: 3.05, back: 0, first: 1, sun: true, paint: GREY, slab: [0.42, LIGHT],
  flats: { rail: 'wall', iron: 0x585c66, cloth: false },
  ring: [[7, 36.9, 0], [-2.9, 30.1, 1], [8.8, 13.5, 1], [18.6, 20.3, 0]],
  frames: { K: { wall: 1 }, A: { wall: 2 } },
  storeys: { 1: [[6.8, 'flats'], [13.5, 'flats'], [20.31, 'flats']], 2: [[0.9, 'blind'], [6.4, 'flats'], [11.93, 'flats']] },
  plain: [['K', 0, 11.5, -0.8, 5.4, 0, 0x24201e], ['K', 11.5, null, -0.8, 5.4, 0, 0xbda67f], ['A', 0, 0.9, -0.8, 5.4, 0, 0x9b9287], ['A', 0.9, null, -0.8, 5.4, 0, 0x24201e]],
  panes: [
    ['K', 0.5, 4.8, 0.1, 3.1, 0.05, BIG, CAFE, 3], ['K', 5.3, 8, 0.1, 3.1, 0.05, BIG, CAFE, 2], ['K', 8.4, 11.2, 0.1, 3.1, 0.05, BIG, BAKERY, 2], ['K', 15.1, 17.5, 0.1, 2.9, 0.05, BIG, SMALL, 2], ['K', 18, 20.1, 0.1, 2.7, 0.05, BIG, SMALL, 2],
    ['K', 12, 14.6, 4.1, 5.1, 0.04, WINDOW, 0, 2, 1], ['A', 4.7, 7.4, 0.5, 3.1, 0.05, SHOP, BAKERY], ['A', 8, 10.9, 0.5, 3.1, 0.05, BIG, BAKERY, 2],
  ],
  boxes: [
    ['A', 0.5, 13, 3.3, 5.15, 0, 1.1, 0x2b2523], ['K', 0, 11.4, 3.31, 5.14, 0, 1.08, 0x2b2523], ['K', 11.45, 20.29, 3.45, 3.8, 0, 0.7, LIGHT],
    ['K', 11.5, 11.8, -0.8, 3.45, 0, 0.15, 0xcbb48a], ['K', 14.6, 15, -0.8, 3.45, 0, 0.15, 0xcbb48a], ['K', 17.6, 17.9, -0.8, 3.45, 0, 0.15, 0xcbb48a], ['A', 7.5, 7.9, -0.8, 3.3, 0, 0.2, 0x1b1816], ['K', 4.9, 5.2, -0.8, 3.3, 0, 0.2, 0x1b1816],
  ],
  cloths: [['A', 8.5, 12.9, 3.28, 1.9, 0.5, 0x1d1d20], ['K', 15, 17.8, 3.4, 1.4, 0.5, 0xd8d0c2], ['K', 7, 13.2, 14.4, 1.7, 1, 0x1f7257], ['K', 0.3, 13.2, 20.4, 1.6, 0.6, 0x34465f], ['A', 1.2, 11.7, 23.4, 1.6, 0.4, 0x2a8f8a], ['K', 0.3, 20, 23.4, 1.6, 0.4, 0x2a8f8a]],
  boards: [
    ['A', 0.5, 13, 3.27, 5.17, 1.13, 'signA', 0.3], ['K', -1.05, 11.4, 3.27, 5.17, 1.13, 'signK', 0.3], ['A', 1.1, 4.3, 0, 3, 0.06, 'gate'], ['K', 11.85, 14.55, 0, 3.2, 0.06, 'doors'],
    ['K', 15.2, 17.5, 3.95, 4.75, 0.1, 'optics', 0.25], ['K', 15.4, 16.9, 2.3, 2.75, 0.1, 'neon', 0.7], ['K', 18, 20.1, 2.72, 3.35, 0.1, 'salon', 0.1],
  ],
  pictures: {
    signA: [690, 105, slats(0.5, 13, [2.3, 6.4], [6.7, 8.9], [9.3, 12.8])], signK: [690, 105, slats(-1.05, 11.4, [-0.8, 3.4], [3.8, 6.2], [6.6, 10.8])], gate: [220, 206, gate], doors: [220, 260, doors],
    optics: plate(230, 80, '#d9772b', [['ΟΠΤΙΚΑ', 0.54, 'plain', 48, '#f6efe4']]), neon: plate(150, 45, '#1d1a1a', [['ΟΠΤΙΚΑ', 0.54, 'plain', 32, '#ff3a2e']]),
    salon: [230, 69, (g, w, h) => { ground(g, w, h, '#a99a78'), (g.fillStyle = '#3a332a'), g.beginPath(), g.arc(h * 0.55, h * 0.5, h * 0.3, 0, 7), g.fill(); for (let k = 0; k < 9; k++) g.fillRect(w * (0.34 + 0.065 * k), h * (k % 3 ? 0.42 : 0.28), 7, h * (k % 3 ? 0.26 : 0.4)); }],
  },
  glows: [['K', 3, 1.4, 3.4, 3, 2.2, 1.2], ['K', 9, 1.4, 3.4, 3, 2.2, 1.2], ['A', 7.6, 1.2, 3, 3, 2, 1.2]],
  rails: [['K', 1.5, 5, 0, 0.95, 2.1, 'bars', 0x2a2a2a]],
};

const CONCRETE = 0xb9b8b2, STEEL = 0x8f9498, RED = 0x8c1b2c;
const curtain = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w * 0.4, h); f.addColorStop(0, '#33466f'), f.addColorStop(0.5, '#5f83bd'), f.addColorStop(1, '#7c9fd0'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const r = dice(23); for (let x = 0; x < 15; x++) for (let y = 0; y < 8; y++) (g.fillStyle = `rgba(${r() > 0.5 ? '20,30,60' : '190,215,245'},${0.16 * r()})`), g.fillRect((x * w) / 15, (y * h) / 8, w / 15, h / 8);
  g.fillStyle = '#1c2436'; for (let k = 0; k <= 15; k++) g.fillRect((k * w) / 15 - 1.5, 0, 3, h); for (let k = 0; k <= 8; k++) g.fillRect(0, (k * h) / 8 - 1.5, w, 3);
};
const holes = (g, w, h) => { ground(g, w, h, '#c3c2bc'), (g.fillStyle = '#3d3f42'); for (let x = 12; x < w; x += 24) if (Math.floor(x / 160) % 2 === 0) g.fillRect(x, h * 0.25, 9, 9), g.fillRect(x, h * 0.6, 9, 9); };
const carpet = (g, w, h) => { ground(g, w, h, '#a07c4e'), (g.strokeStyle = '#5c3b26'), (g.lineWidth = 5), g.strokeRect(6, 6, w - 12, h - 12), (g.lineWidth = 2); for (let y = 22; y < h - 12; y += 20) for (let x = 20; x < w - 10; x += 20) g.strokeRect(x - 6, y - 6, 12, 12); };
const office = {
  name: 'kifisias-arkadias glass', at: AT, seed: 9871, levels: 6, gf: 6, fh: 3.2, back: 0, first: 4, paint: 0xa9aaa6, slab: [0.25, CONCRETE],
  ring: [[21.6, -10.4, 1], [32.7, -24.8, 0], [43.1, -16.8, 2], [32, -2.4, 0]],
  frames: { K: { wall: 0 } },
  storeys: { 0: [[18.18, 'blind']] },
  plain: [['K', 0, null, -0.8, 6, 0, 0x4d5050]],
  panes: [
    ['K', 0.2, 4.1, 3.4, 5.6, 0.05, BIG, OFFICE, 2], ['K', 9.4, 13, 0.1, 5.6, 0.05, BIG, SMALL, 2], ['K', 15.3, 16.8, 0.1, 5.6, 0.05, SHOP, SMALL], ['K', 4.6, 8.4, 3.5, 5.6, 0.05, BIG, OFFICE, 2],
    ['K', 0.3, 17.9, 16.9, 18.4, 0.04, WINDOW, 0, 8, 4], ['K', 0.3, 17.9, 20.1, 21.6, 0.04, WINDOW, 0, 8, 5],
  ],
  boxes: [
    ['K', 8.45, 9.3, -0.8, 6, 0, 0.35, RED], ['K', 16.9, 18.16, -0.8, 6, 0, 0.35, RED], ['K', 13.1, 15.2, -0.8, 6, 0, 0.25, 0xa6abad], ['K', 0, 18.16, 5.65, 6.05, 0, 0.3, CONCRETE], ['K', 4.4, 8.4, 2.75, 3.3, 0, 0.9, 0xa9adae],
    ['K', 4.4, 9, 8.6, 9.7, 0, 0.9, CONCRETE], ['K', 4.4, 9, 12.6, 13.7, 0, 0.9, CONCRETE], ['K', 4.4, 4.9, 9.7, 12.6, 0, 0.88, CONCRETE], ['K', 8.5, 9, 9.7, 12.6, 0, 0.88, CONCRETE],
    ['K', 0, 18.16, 15.6, 16.9, 0, 1.6, CONCRETE], ['K', 0, 18.16, 18.8, 20.1, 0, 1.6, CONCRETE], ['K', 0, 18.16, 21.9, 22.3, 0, 1.6, CONCRETE],
  ],
  rounds: [0.2, 4.1, 8.3, 13.2, 17.8].map((u) => ['K', u, 1.3, 0.19, -0.4, 3.1, 0xa9adb0]),
  rails: [['K', 0.2, 17.8, 3.1, 0.55, 1.3, 'bars', STEEL], ['K', 0.2, 17.8, 3.1, 0.55, 1.05, 'bars', STEEL]],
  boards: [
    ['K', 0.05, 18.13, 6.08, 15.58, 0.05, 'curtain'], ['K', 0.05, 18.13, 15.62, 16.88, 1.63, 'holes'], ['K', 0.05, 18.13, 18.82, 20.08, 1.63, 'holes'],
    ['K', 0.2, 4.1, 0.1, 3.35, 0.06, 'green', 0.05], ['K', 0.2, 4.1, 2.9, 3.35, 0.1, 'stripe'], ['K', 5, 6.1, 0, 2.6, 0.06, 'door'], ['K', 6.4, 8.2, 0, 2.7, 0.06, 'panel'], ['K', 10.1, 11.9, 0.4, 2.7, 0.1, 'carpet'], ['K', 13.8, 14.8, 0, 2.3, 0.28, 'dark'], ['K', 13.15, 15.15, 4.4, 5.5, 0.28, 'darius', 0.1],
  ],
  pictures: {
    curtain: [570, 300, curtain], holes: [690, 48, holes], green: [230, 190, film(2, '#55704f', '#c8413a')], stripe: plate(230, 28, '#1f9c86', []), door: plate(60, 140, '#b0601d', []), carpet: [180, 230, carpet], dark: plate(50, 110, '#17191b', []),
    panel: [150, 225, (g, w, h) => { ground(g, w, h, '#6b4132'), (g.fillStyle = '#d8d3c4'); for (let k = 0; k < 6; k++) g.fillRect(w * 0.2, h * (0.12 + 0.1 * k), w * 0.6, h * 0.08); }], darius: plate(220, 120, '#a6abad', [['DARIUS', 0.3, 'plain', 42, '#f4f4f2'], ['CARPETS', 0.7, 'plain', 42, '#f4f4f2']]),
  },
  glows: [['K', 11.2, 1.3, 3, 2.4, 2, 1]],
  street: [...[[0.4, 12.5], [8.7, 12.8], [13, 13], [15, 11.5], [17.3, 12.7], [19.2, 12.6], [21.5, 11.7]].map(([u, o]) => ['clear', 'K', u, o, 1, 'tree']), ['plane', 'K', 15.6, 1.9, 1]],
};

const PINK = 0xc9ac9a, WHITE = 0xe0d8ca, upRose = (k) => 4.7 + 3 * k;
const lattice = (g, w, h) => { ground(g, w, h, '#e6e0d4'), (g.fillStyle = '#5c534c'); for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) g.beginPath(), g.arc(w * (0.22 + 0.28 * x), h * (0.2 + 0.3 * y), w * 0.1, 0, 7), g.fill(); };
const garage = (g, w, h) => { ground(g, w, h, '#cdbda4'), (g.fillStyle = '#5a4f45'); for (let k = 0; k < 14; k++) g.fillRect(w * (0.05 + 0.066 * k), h * 0.05, 6, h * 0.14); says(g, 'ΑΠΑΓΟΡΕΥΕΤΑΙ', w / 2, h * 0.3, w * 0.6, 'plain', h * 0.07, '#6b6a78'), says(g, 'Η ΣΤΑΘΜΕΥΣΗ', w / 2, h * 0.39, w * 0.6, 'plain', h * 0.07, '#6b6a78'), says(g, 'P', w / 2, h * 0.62, w * 0.3, 'plain', h * 0.24, '#2c2c30'), (g.strokeStyle = '#b06a5c'), (g.lineWidth = 7), g.beginPath(), g.arc(w / 2, h * 0.62, h * 0.17, 0, 7), g.moveTo(w / 2 - h * 0.12, h * 0.5), g.lineTo(w / 2 + h * 0.12, h * 0.74), g.stroke(); };
const rose = {
  name: 'kifisias-arkadias rose', at: AT, seed: 29304, levels: 8, gf: 4.7, fh: 3, back: 0, first: 1, sun: true, paint: PINK, slab: [0.25, 0xd8c3a8],
  flats: { rail: 'bars', iron: 0xb5a798, cloth: false },
  ring: [[-9.2, -25.6, 1], [-15.6, -17.1, 1], [-29.4, -26.7, 0], [-23.4, -35.5, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[3.7, 'flats'], [7.7, 'blind'], [10.64, 'flats']], 1: [[4.6, 'flats'], [11.3, 'blind'], [16.81, 'flats']] },
  plain: [['N', 0, null, -0.8, 4.7, 0, 0xb59c8d], ['E', 0, null, -0.8, 4.7, 0, 0xc6a696]],
  panes: [
    ['N', 1.6, 3.1, 1.7, 4.1, 0.05, WINDOW, 0, 1, 1], ['N', 7.9, 9.3, 1.7, 4.1, 0.05, WINDOW, 0, 1, 1], ['N', 4.8, 6.5, 1.5, 4.2, 0.05, DOOR], ['E', 2.4, 4, 2.9, 4.6, 0.04, WINDOW, 0, 1, 1], ['E', 6.6, 11, 3.1, 4.5, 0.04, WINDOW, 0, 2, 1], ['E', 13.6, 15.2, 2.9, 4.6, 0.04, WINDOW, 0, 1, 1],
    ['E', 7, 8.2, 0.9, 2.2, 0.04, WINDOW, 0, 1, 1], ['E', 13.2, 15, 0.9, 2.2, 0.04, WINDOW, 0, 1, 1], ['E', 11, 11.8, 0, 2.1, 0.05, DOOR], ['E', 5.7, 6.6, 0, 2.1, 0.05, DOOR],
    ...row(7, (k) => [['N', 4.9, 6.6, upRose(k) + 0.9, upRose(k) + 2.4, 0.04, WINDOW, 0, 1, k + 1], ['E', 5.7, 10.9, upRose(k) + 0.9, upRose(k) + 2.4, 0.04, WINDOW, 0, 2, k + 1]]),
  ],
  boxes: [
    ['N', 4.55, 4.8, 1.5, 4.4, 0, 0.12, WHITE], ['N', 6.5, 6.75, 1.5, 4.4, 0, 0.12, WHITE], ['N', 4.55, 6.75, 4.2, 4.45, 0, 0.14, WHITE],
    ['N', 0, 4.2, 1.25, 1.5, 0, 1.4, WHITE], ['N', 7.1, 10.62, 1.25, 1.5, 0, 1.4, WHITE], ...row(5, (k) => [['N', 4.2, 7.1, -0.4, 1.5 - 0.3 * k, k ? 1 + 0.35 * k : 0, 1.35 + 0.35 * k, 0xd9d2c6]]),
    ['E', 0.8, 5.2, 2.55, 2.78, 0, 0.9, 0xd8c3a8], ['E', 12.8, 16.79, 2.55, 2.78, 0, 0.9, 0xd8c3a8], ['E', 5.2, 12.8, 2.56, 2.77, 0, 0.3, 0xd8c3a8], ['E', 8.7, 9.5, 2, 2.5, 0, 0.35, 0xd6d4ce],
  ],
  rails: [
    ['N', 0, 4.2, 1.5, 0.85, 1.36, 'bars', WHITE], ['N', 7.1, 10.6, 1.5, 0.85, 1.36, 'bars', WHITE], ['E', 0.8, 5.2, 2.78, 0.8, 0.86, 'bars', WHITE], ['E', 12.8, 16.75, 2.78, 0.8, 0.86, 'bars', WHITE],
    ['N', 0.3, 3.8, 0, 1, 4.2, 'bars', 0xe4e2dc], ['N', 7.4, 10.6, 0, 1, 4.2, 'bars', 0xe4e2dc], ['N', 0.5, 5.5, 0, 0.95, 7.6, 'bars', 0x2a2a2a],
  ],
  boards: [['N', 3.7, 4.3, 2.6, 3.7, 0.06, 'lattice'], ['N', 6.95, 7.55, 2.6, 3.7, 0.06, 'lattice'], ['E', 1.6, 4.5, 0, 2.45, 0.06, 'garage']],
  pictures: { lattice: [60, 110, lattice], garage: [290, 245, garage] },
  // The house next door keeps the game's front, but its palms are what one sees of it from the road.
  street: [
    ['clear', 'N', 25.2, 8.5, 2, 'tree'], ['plane', 'N', 2.6, 6, 1.2], ['mulberry', 'N', 8.4, 6, 0.8], ['orange', 'N', 3.3, 3, 0.9], ['orange', 'N', 8.2, 3, 0.9], ['bush', 'N', 9.6, 2.8, 1], ['bush', 'N', 1, 3.2, 0.7],
    ['palm', 'N', 15.9, 4, 1], ['palm', 'N', 26.2, 3, 1], ['mulberry', 'N', 17.8, 6.8, 0.8], ['mulberry', 'N', 22.7, 6.8, 0.8],
  ],
};

export const PORTRAITS = { '28_20': { 9877: chemistHouse, 9871: office, 29304: rose }, '28_21': { 9232: martini } };
