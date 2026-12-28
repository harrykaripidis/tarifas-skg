// Αγίου Μελετίου with 3ης Σεπτεμβρίου. Measured on Mapillary 3437426346513316, 1203665180318208, 250537554276815 and 112846808488420 (June 2023), and on 410254624534257, 470847307890753, 800117987654867,
// 1127067284619304, 808146993886323, 401978061265794 and 1341950519641102 (April 2022) for what trees and cars hid later.
// The map's walls on the north side stand 2 to 3 m behind the real ones: widths there are the photos' stretched to the map's.
import { BIG, CLOTHES, DOOR, MARKET, OFFICE, PHARMACY, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-243, -2751];
const louvre = (leaf, slat, two) => [64, 140, (g, w, h) => { ground(g, w, h, '#e6e4dc'); for (const [x, b] of two ? [[5, 25], [34, 25]] : [[5, 54]]) { (g.fillStyle = leaf), g.fillRect(x, 5, b, h - 8), (g.fillStyle = slat); for (let y = 9; y < h - 6; y += 6) g.fillRect(x + 2, y, b - 4, 2.5); } }];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawl = (g, x, y, w, h, col, seed, thick = 3) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round'), g.beginPath(), g.moveTo(x, y + h / 2); for (let k = 1; k <= 7; k++) g.quadraticCurveTo(x + w * (k / 7 - 0.12 * r()), y + h * r(), x + (w * k) / 7, y + h * r()); g.stroke(); };
const lines = (g, x, y, w, n, step, col, seed) => { const r = dice(seed); g.fillStyle = col; for (let k = 0; k < n; k++) g.fillRect(x, y + k * step, w * (0.5 + 0.5 * r()), step * 0.45); };
const roller = (col, dark, tag) => (g, w, h) => { ground(g, w, h, col); g.fillStyle = dark; for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); if (tag) scrawl(g, w * 0.1, h * 0.35, w * 0.8, h * 0.45, tag, 31, 5), scrawl(g, w * 0.2, h * 0.4, w * 0.6, h * 0.4, tag, 77, 3); };

/** Pantopoleio: goods up to the glass. */
function grocery(g, w, h) {
  ground(g, w, h, '#22282a'); const r = dice(9), f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#5b6a68'), f.addColorStop(0.45, '#2c3435'), f.addColorStop(1, '#1b1f20'), (g.fillStyle = f), g.fillRect(4, 4, w - 8, h - 8);
  (g.fillStyle = '#dfe8e4'); for (const x of [0.06, 0.3, 0.74]) g.fillRect(w * x, h * 0.12, w * 0.17, 3);
  for (let k = 0; k < 90; k++) (g.fillStyle = ['#b23a30', '#d8c25a', '#4f8a5a', '#d9d6cc', '#3f6c9c'][k % 5]), g.fillRect(w * (r() < 0.55 ? 0.03 + 0.33 * r() : 0.7 + 0.26 * r()), h * (0.46 + 0.075 * (k % 6)), 11, 13);
  (g.fillStyle = '#0f1213'), g.fillRect(w * 0.42, h * 0.2, w * 0.23, h * 0.8), (g.fillStyle = '#c23a34'), g.fillRect(w * 0.05, h * 0.68, w * 0.12, h * 0.26);
  (g.fillStyle = '#d6dd3a'), g.fillRect(w * 0.72, h * 0.7, w * 0.25, h * 0.26), (g.fillStyle = '#8a4a2c'), g.beginPath(), g.ellipse(w * 0.82, h * 0.82, 12, 20, 0.6, 0, 7), g.fill();
  (g.fillStyle = '#c9cdca'); for (const x of [0, 0.4, 0.66, 0.985]) g.fillRect(w * x, 0, 6, h); g.fillRect(0, 0, w, 6), g.fillRect(w * 0.4, h * 0.18, w * 0.27, 5);
}
/** The hairdresser's board: only the red hair of the picture on it. */
function hairs(g, w, h) {
  ground(g, w, h, '#191516'); for (let k = 0; k < 26; k++) (g.strokeStyle = ['#8e2f1b', '#b8492a', '#6b2013', '#d0683c'][k % 4]), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * (0.13 + 0.004 * k), h * 0.02), g.bezierCurveTo(w * (0.01 + 0.012 * k), h * 0.35, w * (0.12 + 0.012 * k), h * 0.6, w * (0.0 + 0.016 * k), h), g.stroke();
  says(g, 'ΚΟΜΜΩΤΗΡΙΟ', w * 0.7, h * 0.36, w * 0.54, 'slab', h * 0.24, '#f1eeea'), lines(g, w * 0.55, h * 0.6, w * 0.36, 3, h * 0.11, '#b9b4ae', 5);
}
function salon(g, w, h) {
  ground(g, w, h, '#cfc9bf'), (g.fillStyle = '#b8362c'), g.fillRect(0, 0, w, h * 0.09), (g.fillStyle = '#e0a03a'), g.fillRect(w * 0.2, 0, w * 0.3, h * 0.07);
  (g.fillStyle = '#4b4a4c'), g.fillRect(w * 0.1, h * 0.1, w * 0.74, h * 0.86), (g.fillStyle = '#5f4257'), g.fillRect(w * 0.7, h * 0.12, w * 0.13, h * 0.82), (g.fillStyle = '#cbc7bb'), g.fillRect(w * 0.13, h * 0.78, w * 0.34, h * 0.17);
  for (const [x, y, c] of [[0.17, 0.42, '#e6c54c'], [0.32, 0.52, '#ece8e2'], [0.42, 0.54, '#ece8e2'], [0.57, 0.27, '#ece8e2'], [0.74, 0.42, '#e6c54c']]) (g.fillStyle = c), g.beginPath(), g.arc(w * x, h * y, 10, 0, 7), g.fill();
  for (const x of [0.01, 0.87]) for (let k = 0; k < 7; k++) (g.fillStyle = k % 2 ? '#a81e33' : '#e3b9ac'), g.fillRect(w * x, h * (0.1 + 0.125 * k), w * 0.08, h * 0.12);
}
const BARE = 0x5a504a, PINK = 0xcfc3ba;
const flats = {
  name: 'meletiou-septemvriou market', at: AT, seed: 18559, levels: 7, gf: 5.5, fh: 3.05, back: 1, first: 1, sun: true, paint: PINK, slab: [0.24, 0xd8cdc6], flats: { rail: 'bars', iron: 0x553a38, cloth: 0xd3c9bb, stripes: false },
  ring: [[-12.6, -23.4, 2], [-9.8, -23.2, 2], [-9.7, -29.2, 2], [-12.4, -29.2, 0], [-11.9, -37.1, 2], [-4.3, -36.9, 2], [-4.3, -30.2, 2], [-1.5, -30, 2], [-1.5, -28.7, 2], [-0.5, -28.7, 0], [-1.5, -8.5, 1], [-14.1, -10.1, 0]],
  frames: { M: { wall: 10 } },
  storeys: { 10: [[6.3, 'flats'], [12.7, 'flats']] },
  plain: [['M', 0, null, -0.8, 5.5, 0, BARE]],
  panes: [['M', 5.75, 7.2, 3.65, 4.7, 0.05, SHOP, OFFICE, 2], ['M', 5.6, 7.3, 0, 2.7, 0.05, DOOR]],
  boxes: [['M', 4.75, 5.25, -0.8, 5.4, 0, 0.2, 0x47423f], ['M', 7.4, 7.65, -0.8, 5.4, 0, 0.2, 0x47423f], ['M', 5.25, 7.4, 2.85, 3.5, 0, 0.1, 0x6d6660], ['M', 11.95, 12.3, -0.8, 5.4, 0, 0.1, 0xb9b2a8]],
  cloths: [['M', 7.6, 12.1, 3.55, 1.5, 0.8, 0xd9d0bf], ['M', 7, 12.4, 8.4, 1.5, 0.8, 0xcfc4b6]],
  boards: [['M', 0.05, 4.7, 0, 3.5, 0.06, 'grocery', 0.35], ['M', 0.2, 3.3, 3.6, 4.5, 0.16, 'panto', 0.3], ['M', 7.7, 11.9, 0, 3.5, 0.06, 'salon', 0.25], ['M', 7.6, 12.2, 3.65, 5.4, 0.22, 'hairs', 0.15]],
  pictures: { grocery: [376, 280, grocery], panto: plate(330, 96, '#d9dcdc', [['ΠΑΝΤΟΠΩΛΕΙΟ', 0.36, 'plain', 50, '#b3202c'], ['INTERNATIONAL MARKET', 0.8, 'plain', 25, '#27457e']]), hairs: [414, 158, hairs], salon: [336, 280, salon] },
  glows: [['M', 2.4, 1.2, 3, 2.8, 2, 1.4]],
  street: [['mulberry', 'M', 4.4, 3.3, 1], ['clear', 'M', -8.4, 4.3, 2.2, 'tree'], ['mulberry', 'M', -4.6, 2.6, 1], ['mulberry', 'M', -7.3, 2.6, 0.55], ['cabinet', 'M', 6.3, 3.2]],
};

/** Shut for years: dark glass with scribbles. */
const dead = (seed, col) => (g, w, h) => { ground(g, w, h, '#2d3638'), (g.fillStyle = '#3f4a49'), g.fillRect(4, 4, w - 8, h * 0.22), (g.fillStyle = '#8d9494'), g.fillRect(0, h * 0.25, w, 4), g.fillRect(0, 0, 3, h), g.fillRect(w - 3, 0, 3, h); for (let k = 0; k < 3; k++) scrawl(g, w * 0.12, h * (0.36 + 0.17 * k), w * 0.76, h * 0.2, col, seed + k * 13, 3); };
function moved(g, w, h) { ground(g, w, h, '#a9c4bb'), (g.fillStyle = '#23292a'), g.fillRect(w * 0.12, h * 0.22, w * 0.7, h * 0.05), scrawl(g, w * 0.1, h * 0.33, w * 0.8, h * 0.12, '#a5476b', 41, 4), lines(g, w * 0.14, h * 0.5, w * 0.7, 4, h * 0.045, '#5f8a80', 8); }
const GREY = 0xbab5ab, TILE = 0xc9683f, SLATE = 0x737c88;
const grey = {
  name: 'meletiou-septemvriou grey', at: AT, seed: 18558, levels: 3, gf: 5.5, fh: 3.6, back: 0, first: 1, paint: GREY, slab: [0.2, 0xaaa59b], worn: 0.3,
  ring: [[-0.5, -28.7, 2], [7.5, -27.8, 2], [6.9, -7.6, 1], [-1.5, -8.5, 0]],
  frames: { P: { wall: 2 } },
  storeys: { 2: [[8.41, 'blind']] },
  plain: [['P', 0, 5.75, -0.8, 5.5, 0, 0x5b534b], ['P', 5.75, null, -0.8, 5.5, 0, 0xc3c1bc, 0.4]],
  panes: [['P', 6.1, 7.5, 3.6, 4.4, 0.05, SHOP, OFFICE], ...[0, 1].flatMap((k) => [['P', 1.1, 1.9, 6.4 + 3.6 * k, 8.3 + 3.6 * k, 0.04, SHOP, OFFICE, 1, k + 1], ...[3.5, 5.4, 7.3].map((u) => ['P', u - 0.5, u + 0.5, 5.75 + 3.6 * k, 8.3 + 3.6 * k, 0.04, SHOP, OFFICE, 1, k + 1])])],
  boxes: [
    ['P', 0, 0.4, -0.8, 5, 0, 0.16, TILE], ['P', 5.3, 5.75, -0.8, 5, 0, 0.16, TILE], ['P', 0, 5.75, 5, 5.5, 0, 0.18, TILE], ['P', 1.15, 1.7, -0.8, 3.7, 0, 0.12, SLATE], ['P', 3.15, 3.75, -0.8, 3.7, 0, 0.12, SLATE], ['P', 1.3, 3.8, 3.7, 4.95, 0, 0.14, 0xb4b6b5],
    ['P', 1.5, 3.6, 4.1, 4.14, 0.14, 0.18, 0x6e7070], ['P', 1.5, 3.6, 4.45, 4.49, 0.14, 0.18, 0x6e7070], ['P', 0, 8.41, 5.5, 5.72, 0, 0.14, 0xcac5bb], ['P', 0, 8.41, 9.1, 9.28, 0, 0.12, 0xcac5bb],
    ...[0, 1].flatMap((k) => [['P', 2.6, 7.95, 5.72 + 3.56 * k, 5.94 + 3.56 * k, 0, 1.1, 0xaaa59b], ...[2.65, 4.45, 6.35, 8].map((u) => ['P', u, u + 0.24, 6 + 3.6 * k, 8.75 + 3.6 * k, 0, 0.1, 0xcfcac0])]),
    ['P', 0, 8.41, 12.35, 12.75, 0, 0.5, 0xc6c1b7], ['P', 0, 8.41, 12.75, 13.3, 0, 0.8, 0xb3aea4],
  ],
  rails: [0, 1].map((k) => ['P', 2.65, 7.9, 5.94 + 3.56 * k, 0.95, 1.05, 'ornate', 0x33302e]),
  boards: [['P', 0.42, 1.13, 0, 3.7, 0.06, 'tagA'], ['P', 1.72, 3.13, 0, 3.7, 0.06, 'tagB'], ['P', 3.77, 5.28, 0, 3.7, 0.06, 'moved'], ['P', 0.42, 1.3, 3.72, 5, 0.06, 'grille'], ['P', 3.8, 5.28, 3.72, 5, 0.06, 'grille'], ['P', 6, 7.6, 0, 2.9, 0.06, 'wood'], ['P', 1.1, 1.9, 6.4, 8.3, 0.08, 'louvre'], ...[3.5, 5.4, 7.3].map((u) => ['P', u - 0.5, u + 0.5, 5.96, 8.3, 0.08, 'louvre'])],
  pictures: { louvre: louvre('#d4d3cc', '#8f8f8a', true), tagA: [64, 300, dead(5, '#7fc0ae')], tagB: [120, 300, dead(23, '#dfe3e2')], moved: [124, 300, moved], grille: [100, 100, roller('#5d4b40', '#352a24')], wood: [130, 232, (g, w, h) => { ground(g, w, h, '#7a5236'), (g.fillStyle = '#4a3020'); for (const x of [0.06, 0.55]) g.fillRect(w * x, h * 0.05, w * 0.39, h * 0.9); (g.fillStyle = '#8a6040'); for (const x of [0.11, 0.6]) g.fillRect(w * x, h * 0.5, w * 0.29, h * 0.4); scrawl(g, w * 0.08, h * 0.25, w * 0.5, h * 0.4, '#3f86b0', 63, 4); }] },
  street: [['clear', 'P', 4, 3.5, 3.5, 'tree']],
};

const YELLOW = '#e3cf1f';
function phones(g, w, h) {
  ground(g, w, h, YELLOW), says(g, 'K-MOBILES', w / 2, h * 0.05, w * 0.92, 'plain', 21, '#1b1b1b'), (g.fillStyle = '#75688f'), g.fillRect(w * 0.18, h * 0.1, w * 0.3, h * 0.27), (g.fillStyle = '#b493a8'), g.fillRect(w * 0.52, h * 0.1, w * 0.3, h * 0.27);
  (g.fillStyle = '#1b1b1f'); for (const x of [0.22, 0.56]) g.fillRect(w * x, h * 0.12, w * 0.09, h * 0.07);
  (g.fillStyle = '#c0272d'), g.fillRect(0, h * 0.4, w, h * 0.12), says(g, 'ΕΠΙΣΚΕΥΕΣ', w / 2, h * 0.435, w * 0.92, 'plain', 18, '#fff'), says(g, 'Mobile Service', w / 2, h * 0.485, w * 0.9, 'plain', 14, '#f4e04a');
  const r = dice(3); g.fillStyle = '#26262a'; for (let k = 0; k < 12; k++) g.beginPath(), g.arc(w * (0.18 + 0.32 * (k % 3)), h * (0.6 + 0.1 * Math.floor(k / 3)), 5 + 7 * r(), 0, 7), g.fill();
}
function shelves(g, w, h) { ground(g, w, h, '#17181a'); const r = dice(12); (g.fillStyle = '#9aa0a0'), g.fillRect(0, h * 0.08, w * 0.5, h * 0.9); for (let k = 0; k < 84; k++) (g.fillStyle = ['#23272b', '#4a5560', '#d6d8d6', '#7e4a52'][Math.floor(r() * 4)]), g.fillRect(4 + (k % 7) * 10, h * 0.1 + Math.floor(k / 7) * h * 0.072, 7, h * 0.055); (g.fillStyle = '#6f5a86'), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h), g.fillRect(0, 0, w, 6); }
function barber(g, w, h) {
  ground(g, w, h, '#6a5a78'), (g.fillStyle = '#26292c'), g.fillRect(w * 0.2, h * 0.02, w * 0.6, h * 0.93); (g.fillStyle = 'rgba(190,205,205,.22)'), g.fillRect(w * 0.55, h * 0.04, w * 0.16, h * 0.85);
  for (const x of [0.02, 0.82]) (g.fillStyle = '#23263f'), g.fillRect(w * x, h * 0.05, w * 0.16, h * 0.75), (g.fillStyle = '#d79a35'), g.beginPath(), g.arc(w * (x + 0.08), h * 0.62, 11, 0, 7), g.fill(), lines(g, w * (x + 0.02), h * 0.42, w * 0.12, 3, 9, '#d79a35', 4);
  (g.fillStyle = '#2b2350'), g.fillRect(w * 0.36, h * 0.12, w * 0.17, h * 0.2), says(g, '5€', w * 0.445, h * 0.24, w * 0.14, 'plain', 22, '#f2efe8'), (g.fillStyle = '#e9e7e0'), g.fillRect(w * 0.38, h * 0.36, w * 0.19, h * 0.13), (g.fillStyle = '#2f9bb5'), g.fillRect(w * 0.26, h * 0.78, w * 0.5, h * 0.15), (g.fillStyle = '#c8433a'), g.fillRect(w * 0.4, h * 0.81, w * 0.12, h * 0.1);
}
function cafe(g, w, h) {
  ground(g, w, h, '#1d1e20'), says(g, 'Café Lana', w / 2, h * 0.07, w * 0.7, 'slab', 30, '#e9e8e4'); (g.fillStyle = '#ecebe8'), g.beginPath(), g.moveTo(w * 0.42, h * 0.135), g.lineTo(w * 0.62, h * 0.135), g.lineTo(w * 0.52, h * 0.23), g.fill();
  (g.fillStyle = '#34383a'), g.fillRect(w * 0.14, h * 0.24, w * 0.72, h * 0.74), (g.fillStyle = '#0e0f10'), g.fillRect(w * 0.16, h * 0.25, w * 0.28, h * 0.73), (g.fillStyle = '#5a6263'), g.fillRect(w * 0.6, h * 0.3, w * 0.12, h * 0.6);
  (g.fillStyle = '#dfe9e2'), g.fillRect(w * 0.47, h * 0.33, w * 0.11, h * 0.17), (g.fillStyle = '#3f9a72'), g.beginPath(), g.arc(w * 0.525, h * 0.385, 8, 0, 7), g.fill(), (g.fillStyle = '#8b8f8f'), g.fillRect(w * 0.445, h * 0.24, 4, h * 0.74);
}
const books = (g, w, h) => { ground(g, w, h, '#e4e4e0'), g.save(), g.translate(w * 0.24, h * 0.55), g.rotate(-Math.PI / 2), says(g, 'λογιστικά', 0, 0, h * 0.8, 'plain', 34, '#2c2f33'), g.restore(), ['εκδόσεις', 'σφραγίδες', 'κλειδιά'].forEach((t, k) => says(g, t, w * 0.69, h * (0.56 + 0.12 * k), w * 0.54, 'plain', 14, '#3a3d41')), lines(g, w * 0.46, h * 0.14, w * 0.44, 4, h * 0.09, '#6d7175', 6); };
const chalk = (g, w, h) => { ground(g, w, h, '#1e2022'), lines(g, w * 0.1, h * 0.06, w * 0.55, 13, h * 0.07, '#c9c9c4', 14), lines(g, w * 0.74, h * 0.06, w * 0.18, 13, h * 0.07, '#c9c9c4', 15); };
const PEACH = 0xe8cbbb, TRIM = 0xdad5cb, CHALK = 0xd9dadb, AXES = [2.65, 6.7, 11];
const peach = {
  name: 'meletiou-septemvriou peach', at: AT, seed: 18557, levels: 3, gf: 4.1, fh: 3.95, back: 0, first: 1, paint: PEACH, slab: [0.2, TRIM], worn: 0.15,
  ring: [[22.1, -18, 2], [20.8, -5.5, 1], [7.7, -7.5, 2], [8.4, -19.5, 0]],
  frames: { L: { wall: 1 }, S: { wall: 0 } },
  storeys: { 1: [[13.25, 'blind']] },
  plain: [['L', 0, null, -0.8, 4.1, 0, CHALK], ['S', 0, null, -0.8, 4.1, 0, CHALK]],
  panes: [0, 1].flatMap((k) => AXES.map((u, i) => ['L', u - 0.55, u + 0.55, (i % 2 === k ? 4.3 : 5) + 3.95 * k, 7.1 + 3.95 * k, 0.04, SHOP, OFFICE, 1, k + 1])),
  boxes: [
    ['L', 0, 13.25, 3.95, 4.2, 0, 0.16, TRIM], ['L', 0, 13.25, 7.9, 8.1, 0, 0.16, TRIM], ['L', 0, 13.25, 11.4, 11.75, 0, 0.4, 0x3d7189], ['L', -0.1, 13.35, 11.75, 12, 0, 0.75, 0xd6cfc3], ['L', -0.1, 13.35, 12, 12.25, -0.6, 0.85, 0x7c3a30],
    ...[0, 1].flatMap((k) => AXES.flatMap((u) => [['L', u - 0.8, u - 0.57, 4.25 + 3.95 * k, 7.15 + 3.95 * k, 0, 0.1, TRIM], ['L', u + 0.57, u + 0.8, 4.25 + 3.95 * k, 7.15 + 3.95 * k, 0, 0.1, TRIM], ['L', u - 0.9, u + 0.9, 7.15 + 3.95 * k, 7.38 + 3.95 * k, 0, 0.2, TRIM]])),
    ...[[AXES[0], 4.12], [AXES[2], 4.12], [AXES[1], 8.02]].map(([u, y]) => ['L', u - 1.1, u + 1.1, y, y + 0.2, 0, 0.9, TRIM]),
    ...[0.7, 1.35, 2, 2.65, 3.3].flatMap((y) => [['L', 7.75, 9.15, y, y + 0.04, 0, 0.02, 0xa9abac], ['L', 11.85, 13.25, y, y + 0.04, 0, 0.02, 0xa9abac]]), ['L', 7.7, 8.4, 2.95, 3.65, 0, 0.4, 0xd5d6d2],
  ],
  rails: [[AXES[0], 4.32], [AXES[2], 4.32], [AXES[1], 8.22]].map(([u, y]) => ['L', u - 1.05, u + 1.05, y, 0.95, 0.85, 'ornate', 0x26262a]),
  cloths: [['L', 0, 5.05, 3.85, 1.5, 0.9, 0xd23a25], ['L', 5.2, 8.3, 3.85, 1.5, 0.7, 0xe0d9c8]],
  boards: [['L', 0.05, 1.45, 0, 3.1, 0.06, 'phones', 0.12], ['L', 1.95, 3.75, 0, 3.1, 0.06, 'shelves', 0.3], ['L', 3.8, 5.1, 0, 3.1, 0.06, 'phones', 0.12], ['L', 5.15, 7.65, 0, 3, 0.06, 'barber', 0.2], ['L', 5.4, 7.5, 3.02, 3.32, 0.06, 'cut', 0.15], ['L', 9.2, 11.8, 0, 3.8, 0.06, 'cafe', 0.3], ['L', 12.05, 12.95, 0.9, 2.5, 0.06, 'chalk'], ['L', 3.95, 5.15, 4.6, 6.9, 0.06, 'books'], ['L', 6.15, 7.25, 5, 7.1, 0.08, 'blind'], ['L', 10.45, 11.55, 8.95, 11.05, 0.08, 'blind'], ['L', 10.45, 11.55, 6.2, 7.1, 0.08, 'blind']],
  pictures: { blind: louvre('#dcdbd6', '#b5b4ae', false), phones: [122, 270, phones], shelves: [144, 248, shelves], barber: [200, 240, barber], cut: plate(230, 33, '#2c2a28', [['ΚΟΜΜΩΤΗΡΙΟ - BARBER SHOP', 0.54, 'plain', 18, '#d9a648']]), cafe: [221, 323, cafe], chalk: [90, 160, chalk], books: [108, 207, books] },
  glows: [['L', 2.9, 1.2, 3, 2.4, 2, 1.4], ['L', 10.5, 1.2, 2.6, 2.4, 1.9, 1]],
  street: [['clear', 'L', 6, 3.8, 6.5, 'tree'], ['mulberry', 'L', 3.8, 3.6, 0.65], ['basket', 'L', 1.8, 3.2]],
};

const CREAM = 0xdccfb2, BAND = 0xe6dcc6, SHUT = 0x5c2f29;
const flank = (F, u, w, y, k) => [[F, u - w / 2 - 0.42, u - w / 2 - 0.02, y, y + 1.55, 0, 0.07, SHUT], [F, u + w / 2 + 0.02, u + w / 2 + 0.42, y, y + 1.55, 0, 0.07, SHUT]];
/** A balcony with a solid front and round ends. */
const bow = (F, a, z, y) => ({ box: [F, a + 1.3, z - 1.3, y, y + 1.2, 0, 1.3, BAND], ends: [[F, a + 1.3, 0, 1.3, y, y + 1.2, BAND, -90, 0], [F, z - 1.3, 0, 1.3, y, y + 1.2, BAND, 0, 90]] });
const bows = [bow('A', 3.6, 10, 4.7), bow('A', 3.6, 10, 8.1), bow('B', 3.6, 14.9, 4.7), bow('B', 3.6, 14.9, 8.1)];
const lights = [['A', 1.9, 1], ['A', 6.7, 2.6], ['A', 10.9, 1], ['B', 1.6, 1.1], ['B', 7.6, 1.8], ['B', 11.4, 1.8], ['B', 17.1, 1.3]];
function racks(g, w, h) { ground(g, w, h, '#2a2523'); const r = dice(21); for (let x = 0; x < w; x += 7) (g.fillStyle = ['#7a2430', '#26304a', '#b9b2a6', '#1d1d20', '#8f3f58', '#3d5a4c'][Math.floor(r() * 6)]), g.fillRect(x, 4, 6, h * (0.75 + 0.25 * r())); (g.fillStyle = '#b9bcbc'), g.fillRect(0, 0, w, 4); }
const bowed = {
  name: 'meletiou-septemvriou bowed', at: AT, seed: 20791, levels: 3, gf: 4.9, fh: 3.4, back: 0, first: 1, paint: CREAM, slab: [0.2, BAND], worn: 0.3,
  ring: [[-23.9, 5.6, 1], [-11.6, 8, 1], [-15.4, 26.8, 0], [-27.6, 24.4, 0]],
  frames: { A: { wall: 0 }, B: { wall: 1 } },
  storeys: { 0: [[12.5, 'blind']], 1: [[19.18, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.9, 0, 0xc9ad8b, 0.35], ['B', 0, null, -0.8, 4.9, 0, 0xcfc0a2, 0.4]],
  panes: [
    ['A', 2.35, 4.8, 0.6, 3.6, 0.05, BIG, CLOTHES], ['A', 5.4, 8.1, 0, 3.6, 0.05, BIG, CLOTHES, 3], ['A', 9.25, 11.4, 0.7, 3.6, 0.05, BIG, CLOTHES], ['B', 15.4, 18, 0.5, 3.6, 0.05, BIG, CLOTHES], ['B', 11.7, 14.4, 0.4, 3.6, 0.05, BIG, CLOTHES], ['B', 8.6, 10.1, 0, 3.2, 0.05, DOOR],
    ...lights.flatMap(([F, u, w]) => [0, 1].map((k) => [F, u - w / 2, u + w / 2, 5.95 + 3.4 * k, 7.5 + 3.4 * k, 0.04, SHOP, OFFICE, w > 1.5 ? 2 : 1, k + 1])),
  ],
  rounds: bows.flatMap((b) => b.ends),
  boxes: [
    ...bows.map((b) => b.box), ...lights.flatMap(([F, u, w]) => [0, 1].flatMap((k) => flank(F, u, w, 5.95 + 3.4 * k))),
    ['A', 0, 12.5, 11.7, 12.9, -0.3, 0.03, CREAM], ['B', 0, 19.18, 11.7, 12.9, -0.3, 0.03, CREAM], ['A', 4.2, 9.1, 11.6, 14.1, -4, 0.12, CREAM], ['B', 5.7, 13.8, 11.6, 14.1, -4, 0.12, CREAM], ['A', 4.1, 9.2, 14.1, 14.25, -4.1, 0.22, BAND], ['B', 5.6, 13.9, 14.1, 14.25, -4.1, 0.22, BAND],
    ['A', 0, 12.5, 8.28, 8.4, 0, 0.08, BAND], ['B', 0, 19.18, 8.28, 8.4, 0, 0.08, BAND],
    ['A', -0.9, 2.7, 3.9, 4.1, 0, 0.9, BAND], ['A', 9, 12.5, 3.9, 4.1, 0, 0.9, BAND], ['B', 14.8, 19.18, 3.9, 4.1, 0, 0.9, BAND], ['B', 0, 4.4, 3.8, 3.95, 0, 0.9, 0x8d877b],
    ['A', 5.3, 7.9, 4.15, 4.22, 0, 1, 0x5d6864], ['B', 11.6, 14.4, 4.15, 4.22, 0, 1, 0x5d6864], ['B', 7.6, 8.45, -0.8, 3.8, 0, 0.12, 0xcfcac0], ['B', 10.25, 11.1, -0.8, 3.8, 0, 0.12, 0xcfcac0],
    ['A', 8.6, 12.4, 0, 0.36, 0.3, 0.7, 0xd9b91e], ['A', 11.4, 12.1, 4.12, 4.75, 0.1, 0.5, 0xcfcdc5],
  ],
  boards: [['A', 2.4, 4.9, 0.35, 1.4, 0.75, 'racks'], ['B', 16.3, 17.4, 1.55, 2.35, 0.09, 'sale', 0.1], ['B', 0.2, 3.3, 0, 3.4, 0.06, 'shut'], ['B', 4, 6.9, 0, 3.2, 0.06, 'gate'], ['B', 15.6, 18.3, 4.25, 5.6, 0.05, 'tag']],
  pictures: { racks: [230, 96, racks], sale: plate(121, 88, '#eceae4', [['ΚΛΕΙΝΟΥΜΕ', 0.32, 'plain', 20, '#a82632'], ['ΟΛΑ -50%', 0.7, 'plain', 25, '#a82632']]), shut: [190, 208, roller('#3a3a38', '#252524', '#8b9490')], gate: [174, 192, (g, w, h) => { ground(g, w, h, '#4a2f25'), (g.fillStyle = '#33201a'); for (let k = 0; k < 4; k++) g.fillRect((w * k) / 4 + 4, h * 0.05, w / 4 - 8, h * 0.42), g.fillRect((w * k) / 4 + 4, h * 0.52, w / 4 - 8, h * 0.44); }], tag: [216, 108, (g, w, h) => { ground(g, w, h, '#dccfb2'), scrawl(g, w * 0.08, h * 0.12, w * 0.84, h * 0.76, '#4b4d55', 52, 30), scrawl(g, w * 0.08, h * 0.12, w * 0.84, h * 0.76, '#b9bcc4', 52, 20); }] },
  glows: [['A', 6.7, 1.2, 3.4, 2.6, 2, 1.2]],
  street: [['clear', 'B', 4.5, 5.7, 2, 'tree'], ['clear', 'B', 14, 5.6, 2, 'tree'], ['mulberry', 'B', 1.5, 3.6, 1.05], ['mulberry', 'B', 8.2, 3.6, 0.8], ['plane', 'A', 5.4, 3.2, 0.75], ['cabinet', 'A', 1.3, 1.5], ['cabinet', 'A', 2.2, 1.5], ...[12, 14, 16, 18].map((u) => ['bollard', 'B', u, 3.7])],
};

// One house on the map, two in truth: at the east end stands a taller one, which is a box here.
const R = 5, SAND = 0xdcc9a4, EDGE = 0xe7dcc4, PIPE = 0x7a4f45, RED = 0x8c1f22, LEN = 35.87;
const arc = (deg, r) => [Math.sin((deg * Math.PI) / 180) * r, -R + Math.cos((deg * Math.PI) / 180) * r];
const PILLARS = [5.2, 8.3, 12.9, 17, 22.9];
const bays = [['N', 10, 12.9], ['C', 14.9, 18.9], ['C', 29.6, 33.4]];
const ledges = [['N', 4.2, 10], ['N', 12.9, 26.34 - R], ['C', R, 14.9], ['C', 18.9, 29.6], ['C', 33.4, LEN]];
const doors = [['N', 5.4], ['N', 8.5], ['N', 14.5], ['N', 17.2], ['N', 20.3], ['C', 6.6], ['C', 9.4], ['C', 12.4], ['C', 21], ['C', 24.2], ['C', 27.4], ['C', 34.7]];
const curve = {
  name: 'meletiou-septemvriou curve', at: AT, seed: 18469, levels: 3, gf: 4.5, fh: 3.25, back: 0, first: 1, paint: SAND, slab: [0.2, EDGE], worn: 0.15,
  ring: [[32.8, 12.2, 0], [28.5, 34.5, 2], [33.1, 35.4, 2], [32.1, 40.6, 2], [30, 40.2, 2], [28.4, 48.3, 0], [0, 42.8, 1], [5.94, 12.51, 1], [11.82, 8.47, 1]],
  frames: { C: { wall: 6, from: [-R, 0], to: [LEN - R, 0] }, N: { wall: 8 }, ...Object.fromEntries([0, 1, 2].map((k) => ['K' + k, { wall: 6, from: arc(-90 + 30 * k, R + 1.05), to: arc(-60 + 30 * k, R + 1.05) }])) },
  storeys: { 6: [[LEN - R, 'blind']], 7: [[7.1, 'blind']], 8: [[21.3, 'blind']] },
  plain: [['C', R, null, -0.8, 4.5, 0, SAND], ['N', 0, 21.3, -0.8, 4.5, 0, SAND]],
  rounds: [
    ['C', R, -R, R, -0.8, 11.9, SAND, -90, 0], ['C', R, -R, R + 0.04, 0.3, 3, 0, -86, -4, BIG, 4, CLOTHES, 0], ['C', R, -R, R + 0.06, 3, 4.1, RED, -90, 0],
    ...[4.5, 7.75, 11].map((y, k) => ['C', R, -R, R + 1.15, y, y + (k === 1 ? 0.5 : 0.25), EDGE, -90, 0]), ...[-60, -30].map((a) => ['C', R + arc(a, R)[0], arc(a, R)[1], 0.34, -0.8, 4.5, EDGE]),
    ...[0, 1].flatMap((k) => [-75, -45, -15].map((a) => ['C', R, -R, R + 0.04, 4.95 + 3.3 * k, 7.1 + 3.25 * k, 0, a - 6, a + 6, SHOP, 1, OFFICE, k + 1])),
  ],
  panes: [
    ...[[5.95, 8.3], [9.1, 12.9], [13.7, 17]].map(([a, z]) => ['C', a, z, 0.3, 3, 0.05, BIG, CLOTHES, 2]), ['C', 17.9, 22.9, 0.1, 3.6, 0.05, BIG, SMALL, 3], ['C', 24, 25.4, 0, 2.6, 0.05, DOOR], ['C', 26.2, 29.4, 0.6, 2.9, 0.05, BIG, MARKET, 2], ['C', 30.6, 34.6, 0.3, 3.1, 0.05, BIG, SMALL, 2],
    ['N', 9.6, 12.2, 0, 2.9, 0.05, DOOR], ['N', 12.7, 15.7, 0.3, 2.6, 0.08, BIG, PHARMACY, 2], ['N', 16.8, 20.8, 0.3, 3, 0.05, BIG, CLOTHES, 2],
    ...doors.flatMap(([F, u]) => [0, 1].map((k) => [F, u - 0.55, u + 0.55, 4.8 + 3.3 * k, 7.1 + 3.25 * k, 0.04, SHOP, OFFICE, 1, k + 1])), ...bays.flatMap(([F, a, z]) => [0, 1].map((k) => [F, (a + z) / 2 - 0.7, (a + z) / 2 + 0.7, 5.5 + 3.25 * k, 7.1 + 3.25 * k, 0.54, SHOP, OFFICE, 1, k + 1])),
    ...[1, 2, 3, 4].map((k) => ['N', 1.6, 2.7, 1.4 + 2.95 * k, 3.5 + 2.95 * k, 0.07, SHOP, OFFICE, 1, k]),
  ],
  boxes: [
    ...ledges.flatMap(([F, a, z]) => [[F, a, z, 4.5, 4.75, 0, 1.15, EDGE], [F, a, z, 7.75, 8.25, 0, 1.15, EDGE], [F, a, z, 11, 11.25, 0, 1.15, EDGE], [F, a, z, 11.25, 11.9, -0.3, 0.03, SAND]]),
    ...bays.map(([F, a, z]) => [F, a, z, 4.5, 12.4, -0.3, 0.5, SAND]), ...bays.flatMap(([F, a, z]) => [0, 1].map((k) => [F, (a + z) / 2 - 1, (a + z) / 2 + 1, 5.3 + 3.25 * k, 5.45 + 3.25 * k, 0.5, 0.75, EDGE])),
    ...PILLARS.map((u) => ['C', u, u + 0.75, -0.8, 4.5, 0, 0.35, EDGE]), ...[23.4, 30, 35].map((u) => ['C', u, u + 0.5, -0.8, 4.5, 0, 0.12, EDGE]), ['C', 17.9, 22.9, 3.6, 4.4, 0, 0.1, 0x2c2523],
    ['N', 0.02, 4.15, -0.8, 15.45, -13, 0.03, 0xd8cdb0], ['N', 0.02, 4.2, 15.45, 15.7, -13, 0.6, 0xbfb498], ...[1, 2, 3, 4].map((k) => ['N', 1.2, 3.1, 1.2 + 2.95 * k, 1.38 + 2.95 * k, 0.03, 0.8, 0xc9bea2]), ['N', 12.5, 15.9, 2.6, 4, 0, 0.18, 0x1c2321],
    ['N', 12.45, 12.7, -0.8, 2.6, 0, 0.15, 0x1c2321], ['N', 15.7, 15.95, -0.8, 2.6, 0, 0.15, 0x1c2321],
  ],
  rails: [
    ...ledges.flatMap(([F, a, z]) => [[F, a, z, 4.75, 0.85, 1.05, 'bars', PIPE], [F, a, z, 8.25, 0.5, 1.05, 'bars', PIPE]]), ...[0, 1, 2].flatMap((k) => [['K' + k, 0, 3.13, 4.75, 0.85, 0, 'bars', PIPE], ['K' + k, 0, 3.13, 8.25, 0.5, 0, 'bars', PIPE]]),
    ...[1, 2, 3, 4].map((k) => ['N', 1.25, 3.05, 1.38 + 2.95 * k, 0.9, 0.76, 'ornate', 0x2b2a2a]),
  ],
  cloths: [['C', 5.5, 19, 4.42, 1.5, 0.35, 0x9a1f27], ['C', 20.2, 30, 4.42, 1.6, 0.6, 0xcfc4b0]],
  boards: [['C', 5.97, 8.28, 3, 4.1, 0.07, 'katrin', 0.12], ['C', 9.07, 12.88, 3, 4.1, 0.07, 'katrin2', 0.12], ['C', 13.67, 16.98, 3, 4.1, 0.07, 'katrin2', 0.12], ['C', 20.4, 29.8, 3.85, 4.3, 1.62, 'faded'], ['N', 4.3, 8.9, 3.3, 4.25, 0.12, 'byz', 0.1], ['N', 4.3, 8.9, 0, 3.3, 0.06, 'roll'], ['N', 0.3, 3.9, 0, 3.4, 0.08, 'roll'], ['N', 12.55, 15.85, 2.7, 3.9, 0.21, 'chemist', 0.5],
    ...doors.flatMap(([F, u], i) => [0, 1].filter((k) => (i + k) % 3).map((k) => [F, u - 0.55, u + 0.55, 4.8 + 3.45 * k, 7.1 + 3.25 * k, 0.08, 'louvre'])), ...bays.map(([F, a, z]) => [F, (a + z) / 2 - 0.7, (a + z) / 2 + 0.7, 5.5, 7.1, 0.58, 'louvre'])],
  pictures: {
    louvre: louvre('#a9a698', '#77756a', true), katrin: plate(208, 99, '#8c1f22', [['KATRIN', 0.72, 'slab', 18, '#d8b071']]), katrin2: plate(300, 88, '#7d1c1f', [['KATRIN', 0.72, 'slab', 17, '#d8b071']]), byz: plate(414, 86, '#3a433f', [['BYZANTION', 0.54, 'slab', 48, '#c9c4b4']]), chemist: plate(330, 120, '#141a18', [['Φαρμακείο', 0.48, 'slab', 58, '#eef0ec']]),
    roll: [180, 130, roller('#4c4a46', '#33312e')], faded: [470, 24, (g, w, h) => { ground(g, w, h, '#cbbfa9'); for (let k = 0; k < 3; k++) scrawl(g, w * (0.06 + 0.32 * k), 6, w * 0.2, 12, '#8d6a5a', 90 + k, 4); }],
  },
  glows: [['C', 11, 1.2, 3.4, 3.4, 2, 1.2], ['N', 14.2, 1.2, 3, 1.6, 2.6, 1.8]],
  street: [['clear', 'C', 18.7, 3.9, 2, 'tree'], ['clear', 'C', 28.2, 3.9, 2, 'tree'], ['kiosk', 'N', 18, 2.7, 2.6], ['mulberry', 'N', 8.4, 3.3, 0.75], ['mulberry', 'N', 12.6, 3.3, 0.7], ['mulberry', 'N', 15.2, 3.3, 0.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_15': { 18559: flats, 18558: grey, 18557: peach }, '16_16': { 20791: bowed }, '17_16': { 18469: curve } };
