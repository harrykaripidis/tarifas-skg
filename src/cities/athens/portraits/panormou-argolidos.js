// Πανόρμου with Αργολίδος in Αμπελόκηποι. Measured on Mapillary 751371352756143, 155275790428033, 200699028956306, 5886349131398791, 178980724628902, 482242623732340, 184788513988540, 446579817396693, 1021397178572069 (July 2022),
// 1417834578721298, 3327643654180113, 470392934898488 (July 2022), 437732044411752 (June 2022), 5120552624739125 and 290782479918132 (April 2022, when the mulberries were bare and showed the shops).
// 290782479918132 stands some 3 m off its place: widths on the front of 10754 are a mean of it and 5120552624739125.
import { BIG, CAFE, DOOR, OFFICE, PHARMACY, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [2233, -1811];
const five = [0, 1, 2, 3, 4], four = [0, 1, 2, 3];
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const bars = (g, col, x, y, w, h, step, t = 3) => { for (let a = x; a <= x + w; a += step) box(g, col, a, y, t, h); };
const scrawl = (g, col, x, y, w, h, n) => { (g.strokeStyle = col), (g.lineWidth = 3), g.beginPath(), g.moveTo(x, y + h / 2); for (let k = 1; k <= n; k++) g.lineTo(x + (w * k) / n, y + (h * ((k * 7) % 5)) / 5); g.stroke(); };
const glass = (g, x, y, w, h, a = '#39444a', b = '#15191c') => { const f = g.createLinearGradient(x, y, x + w * 0.5, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };

const chromo = (g, w, h) => {
  ground(g, w, h, '#f1f1ee');
  const oval = (rx, ry, col) => { (g.fillStyle = col), g.beginPath(), g.ellipse(w * 0.5, h * 0.33, w * rx, h * ry, 0, 0, 7), g.fill(); };
  oval(0.45, 0.25, '#55637c'), oval(0.41, 0.2, '#f4f4f2');
  says(g, 'ΧΡΩΜΟΚΙΝΗΣΗ', w * 0.505, h * 0.345, w * 0.86, 'plain', h * 0.17, '#5b2320', 800), says(g, 'ΧΡΩΜΟΚΙΝΗΣΗ', w * 0.5, h * 0.33, w * 0.86, 'plain', h * 0.17, '#dc4a35', 800);
  says(g, 'Οικοδομικά', w * 0.2, h * 0.68, w * 0.32, 'plain', h * 0.075, '#33363c'), says(g, 'Διακοσμητικά', w * 0.79, h * 0.68, w * 0.36, 'plain', h * 0.075, '#33363c');
  says(g, 'Βερνίκια - Μονωτικά - Οικολογικά χρώματα - Εργαλεία', w * 0.5, h * 0.9, w * 0.94, 'plain', h * 0.07, '#33363c');
};
const panormouGlass = (g, w, h) => {
  ground(g, w, h, '#a9c9b9'), box(g, '#dbe9e0', 8, 8, w - 16, h - 16), box(g, '#7fa89a', w * 0.8, 14, w * 0.17, h - 28), box(g, '#d8d2bd', w * 0.82, h * 0.5, w * 0.13, h * 0.3);
  box(g, '#d9443a', w * 0.05, h * 0.14, 20, 20), box(g, '#e4b93a', w * 0.1, h * 0.14, 20, 20), box(g, '#d9443a', w * 0.69, h * 0.14, 20, 20), box(g, '#e4b93a', w * 0.74, h * 0.14, 20, 20);
  says(g, 'ΠΑΝΟΡΜΟΥ', w * 0.46, h * 0.17, w * 0.3, 'plain', h * 0.16, '#3d6f60'), says(g, 'GLass', w * 0.4, h * 0.47, w * 0.4, 'plain', h * 0.5, '#d9503f', 800);
  says(g, 'ΤΖΑΜΙΑ - ΚΑΘΡΕΠΤΕΣ - ΥΑΛΟΤΟΥΒΛΑ - ΚΡΥΣΤΑΛΛΑ', w * 0.4, h * 0.83, w * 0.74, 'plain', h * 0.14, '#2d5b4e');
};
const blocks = (g, w, h) => { ground(g, w, h, '#e6b62e'); [...'ΥΑΛΟΤΟΥΒΛΑ'].forEach((c, k) => says(g, c, w / 2, h * (0.06 + 0.098 * k), w, 'plain', h * 0.085, '#7a2a1c', 800)); };
const vechro = (g, w, h) => {
  ground(g, w, h, '#4c5a50'); const b = w / 4;
  for (const k of four) {
    const x = k * b + 4; box(g, '#e6e8e0', x, 4, b - 8, h - 8), box(g, '#7db548', x, h * 0.88, b - 8, h * 0.08), box(g, '#a8b7a2', x + 8, h * 0.14, b - 24, 4), box(g, '#a8b7a2', x + 8, h * 0.22, b - 30, 4), box(g, '#a8b7a2', x + 8, h * 0.3, b - 26, 4);
    (g.strokeStyle = '#4b5f8f'), (g.lineWidth = 5), g.beginPath(), g.moveTo(x + b * 0.12, h * 0.6), g.lineTo(x + b * 0.42, h * 0.45), g.lineTo(x + b * 0.78, h * 0.6), g.stroke(), says(g, 'VECHRO', x + b * 0.46, h * 0.67, b * 0.76, 'plain', h * 0.1, '#c9662d', 800);
  }
};
const paints = (g, w, h) => {
  ground(g, w, h, '#26282a'), glass(g, 6, 6, w * 0.6, h - 12); for (let k = 0; k < 18; k++) box(g, ['#d8d3c5', '#5f9a4d', '#c9762f', '#4d7fae'][k % 4], w * (0.05 + 0.09 * (k % 6)), h * (0.45 + 0.17 * Math.floor(k / 6)), w * 0.06, h * 0.12);
  box(g, '#e4e4e0', w * 0.64, 6, w * 0.33, h - 12), box(g, '#3c4a55', w * 0.66, h * 0.08, w * 0.29, h * 0.2), says(g, 'Vivechrom', w * 0.805, h * 0.18, w * 0.27, 'plain', h * 0.08, '#f0f0ee');
};
const glazier = (g, w, h) => { ground(g, w, h, '#d8d8d2'), glass(g, 5, 5, w - 10, h - 5, '#4d5a5c', '#1c2123'), box(g, '#b9beba', w * 0.33, 5, 5, h), box(g, '#b9beba', w * 0.66, 5, 5, h); box(g, 'rgba(190,215,210,.35)', w * 0.06, h * 0.4, w * 0.2, h * 0.5), box(g, 'rgba(190,215,210,.25)', w * 0.72, h * 0.35, w * 0.2, h * 0.55); };
const grid = (g, w, h) => { ground(g, w, h, '#6b6f69'), glass(g, 4, 4, w - 8, h - 8, '#a8aa9c', '#7d8278'), bars(g, '#3f5450', 4, 0, w - 8, h, w / 22, 4); };
const scribble = (g, w, h) => { ground(g, w, h, '#a8776a'), scrawl(g, '#d9d4cc', 8, h * 0.1, w * 0.4, h * 0.8, 17), scrawl(g, '#d9d4cc', 12, h * 0.2, w * 0.36, h * 0.6, 11), scrawl(g, '#8c2d4c', w * 0.5, h * 0.1, w * 0.45, h * 0.3, 19), scrawl(g, '#39302e', w * 0.5, h * 0.6, w * 0.47, h * 0.3, 23); };

const BRICK = 0xb06f45, PINK = 0xb98275, WHITE = 0xe9e7e0;
const paint = {
  name: 'panormou-argolidos chromokinisi', at: AT, seed: 19643, levels: 6, gf: 5.9, fh: 3, back: 0, first: 1, sun: true, paint: WHITE, slab: [0.24, 0xe4e1d8],
  flats: { rail: 'bars', iron: 0xc9c9c3, cloth: false },
  ring: [[-32.2, -19.9, 1], [-19.5, -28.4, 1], [-8.5, -9.8, 1], [-19.4, -2.0, 0]],
  frames: { B: { wall: 0 }, R: { wall: 1 }, P: { wall: 2 } },
  storeys: { 0: [[7.2, 'flats'], [9, 'blind', { tint: BRICK }], [14.3, 'flats'], [15.26, 'blind']], 1: [[2.9, 'flats'], [8.5, 'blind', { tint: BRICK }], [20.6, 'flats'], [21.61, 'blind']], 2: [[0.6, 'blind'], [13.4, 'flats']] },
  plain: [['P', 0, null, -1.9, 5.9, 0, WHITE], ['R', 0, null, -0.8, 5.9, 0, PINK], ['B', 0, null, -0.8, 5.9, 0, 0xa8776a]],
  panes: [['P', 6, 7.5, -0.7, 2.45, 0.05, DOOR], ['P', 7.7, 9.6, -0.7, 2.45, 0.05, SHOP, SMALL], ['P', 1.2, 5.6, 4.1, 5.5, 0.04, WINDOW, 0, 2, 1], ['P', 6.7, 8.7, 3.6, 5.5, 0.04, WINDOW, 0, 1, 1], ['P', 9.1, 10.1, 2.95, 5.4, 0.04, DOOR],
    ['R', 11.2, 15.7, 3.6, 5.6, 0.04, WINDOW, 0, 3, 1], ['R', 16.6, 20.6, 3.6, 5.6, 0.04, WINDOW, 0, 2, 1], ['B', 3.7, 5.6, 2.2, 3.6, 0.04, WINDOW, 0, 1, 1], ['B', 9, 10.4, 2, 3.8, 0.04, WINDOW, 0, 1, 1], ['B', 11.3, 12.7, 2, 3.8, 0.04, WINDOW, 0, 1, 1]],
  boxes: [
    ['P', 0.3, 14.5, 2.5, 2.78, 0, 1.15, 0xe2dfd6], ['R', 0, 3.6, 2.5, 2.78, 0, 1.12, 0xe2dfd6], ['P', 10.4, 14.3, 2.8, 4.95, 0, 0.9, 0xeeeeea], ['R', 0, 2.45, 2.82, 4.93, 0, 0.88, 0xeeeeea],
    ['P', 5.65, 5.95, -1.9, 2.5, 0, 0.15, WHITE], ['P', 9.8, 10.2, -1.9, 2.5, 0, 0.2, 0xa58d80], ['R', 1.8, 2.4, -0.8, 2.5, 0, 0.5, 0xb5a496], ['P', 6.6, 7.4, 3, 3.5, 0, 0.35, 0xdededa], ['P', 0, 0.35, -1.9, 5.9, 0, 0.3, WHITE],
    ['P', 10.4, 13.4, -1.9, 0.1, 0, 0.7, 0xb9a288], ['B', 2.3, 3, 2.1, 2.7, 0, 0.35, 0xd6d6d0], ['B', 0, 15.2, 3.95, 4.1, 0, 0.06, 0xcfc4b4],
  ],
  cloths: [...[1, 2, 3, 4].flatMap((k) => [['P', 0.9, 6.6, 8.75 + 3 * k, 1.6, 1 + 0.2 * (k % 3), k === 2 ? 0x9c6a50 : 0xc27a3c], ['P', 7.2, 13, 8.75 + 3 * k, 1.6, 1.3 - 0.3 * (k % 2), k === 1 ? 0x9c6a50 : 0xb97038]]),
    ...[1, 2, 3].flatMap((k) => [['B', 1, 6.8, 8.75 + 3 * k, 1.4, 0.7, 0xc07f36], ['B', 9.4, 13.8, 8.75 + 3 * k, 1.4, 0.5, 0xb9783a]]), ['B', 1, 6.8, 8.75, 1.4, 0.9, 0xc88a38], ['R', 9, 14.4, 8.75, 1.4, 1.1, 0x8f7462], ['R', 9, 14.4, 14.75, 1.4, 0.6, 0x8f7462], ['R', 14.9, 20.2, 11.75, 1.4, 0.8, 0xa9764c]],
  rails: [['P', 10.2, 14.2, 0, 0.85, 1.9, 'bars', 0x3b3b3d]],
  boards: [['P', 0.9, 5.75, 2.95, 4.05, 0.35, 'glass', 0.2], ['P', 0.6, 5.9, 2.48, 2.84, 1.19, 'strip', 0.1], ['P', 1.2, 4.6, -0.7, 2.45, 0.06, 'glazier', 0.12], ['P', 4.75, 5.25, 0, 2.45, 0.1, 'blocks', 0.05], ['P', 10.5, 14.2, 2.88, 4.88, 0.94, 'chromo', 0.25], ['P', 10.4, 13.2, 0.1, 2.45, 0.06, 'paints', 0.15],
    ['R', 1.25, 2.4, 2.88, 4.88, 0.93, 'no1', 0.05], ['R', 2.8, 6.4, 3.75, 5.75, 0.06, 'vechro'], ['R', 7.1, 10.7, 3.75, 5.75, 0.06, 'vechro'], ['R', 2.7, 6.1, 1.2, 2.3, 0.06, 'grid'], ['R', 6.9, 8.4, 1.7, 2.2, 0.06, 'grid'], ['B', 0.6, 5.2, 0.7, 1.7, 0.05, 'scribble']],
  pictures: {
    glass: [560, 128, panormouGlass], strip: plate(530, 36, '#cf2f35', [['www.panormouglass.gr', 0.54, 'plain', 25, '#f6eeea']]), glazier: [300, 278, glazier], blocks: [50, 245, blocks], chromo: [440, 238, chromo], paints: [320, 270, paints], grid: [280, 90, grid], vechro: [400, 222, vechro], scribble: [320, 70, scribble],
    no1: plate(130, 226, '#79b43c', [['No 1', 0.13, 'plain', 34, '#f3f7ea'], ['ΣΕ ΠΩΛΗΣΕΙΣ', 0.3, 'plain', 14, '#f3f7ea'], ['ΚΑΙ', 0.39, 'plain', 14, '#f3f7ea'], ['ΠΙΣΤΟΠΟΙΗΣΕΙΣ', 0.48, 'plain', 14, '#f3f7ea'], ['ΟΙΚΟΛΟΓΙΚΩΝ', 0.57, 'plain', 14, '#f3f7ea'], ['ΧΡΩΜΑΤΩΝ', 0.66, 'plain', 14, '#f3f7ea']]),
  },
  street: [['clear', 'P', 6.4, 5, 2.5, 'tree'], ['clear', 'P', -3, 6.6, 2.5, 'tree']],
  glows: [['P', 3, 1.2, 3, 2.4, 1.8, 1.2], ['P', 12, 1.4, 2.8, 2.4, 1.8, 1.2]],
};

const BLUE = '#3f6f9f';
const flags = (g, w, h) => {
  ground(g, w, h, '#4b5052'), glass(g, 5, 5, w - 10, h - 10, '#6c7374', '#33383a'), glass(g, w * 0.66, 8, w * 0.3, h * 0.66, '#5d7fae', '#2c4668');
  const flag = (x, cols) => { box(g, '#dfe2e0', x, h * 0.02, 4, h * 0.96); cols.forEach((c, k) => box(g, c, x + 4 + k * 9, h * (0.05 + 0.03 * k), 9, h * (0.62 - 0.05 * k))); };
  flag(w * 0.1, ['#3d62b5', '#3d62b5', '#c8434b', '#c8434b']), flag(w * 0.34, ['#f0f2f4', '#3b7cc4', '#f0f2f4', '#3b7cc4', '#f0f2f4']), flag(w * 0.57, ['#2f3f96', '#2f3f96', '#c9b04a', '#2f3f96']);
};
const gate = (g, w, h) => {
  ground(g, w, h, '#d5d3cc'), glass(g, w * 0.5, 0, w * 0.27, h, '#3a3f42', '#1d2022'), glass(g, w * 0.22, 0, w * 0.28, h, '#7d8a90', '#4d565b');
  for (const x of [0, 0.22, 0.49]) box(g, '#4d74ab', w * x, 0, 8, h); box(g, '#4d74ab', 0, 0, w, 9), bars(g, '#5b7fb3', 6, 0, w * 0.47, h, 13, 2); for (const y of [0.33, 0.62, 0.93]) box(g, '#5b7fb3', 0, h * y, w * 0.49, 3);
  box(g, '#e9e7dd', w * 0.26, h * 0.25, 28, 42), box(g, '#e9e7dd', w * 0.38, h * 0.4, 26, 40), box(g, '#cfe3e4', w * 0.32, h * 0.66, 32, 60), bars(g, '#383a3d', w * 0.8, 6, w * 0.18, h - 12, 8, 3), box(g, '#383a3d', w * 0.79, h * 0.33, w * 0.2, 5), box(g, '#383a3d', w * 0.79, h * 0.6, w * 0.2, 5);
};
// Of the lettering over the door only the last word is legible on any photo.
const centre = (g, w, h) => { ground(g, w, h, '#e8e7e2'), (g.strokeStyle = '#8f8a6c'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.16, h * 0.34, h * 0.17, 0, 7), g.stroke(), says(g, 'ΚΕΝΤΡΟ', w * 0.78, h * 0.78, w * 0.32, 'plain', h * 0.2, '#b3aea2'); for (let k = 0; k < 10; k++) box(g, '#c9c5bb', w * (0.23 + 0.036 * k), h * 0.7, 6, h * 0.15); };
const sashes = (g, w, h) => { ground(g, w, h, BLUE); for (const k of four) box(g, '#ddd6bd', w * (0.02 + 0.245 * k), h * 0.08, w * 0.215, h * 0.82), box(g, 'rgba(90,90,80,.25)', w * (0.02 + 0.245 * k), h * 0.08, w * 0.215, h * 0.12); };
const curtain = (cols, rows) => (g, w, h) => { glass(g, 0, 0, w, h, '#7f9bd0', '#4a68a6'); for (let k = 0; k <= rows; k++) box(g, '#2d3b58', 0, (h * k) / rows - 1, w, 3); for (let k = 0; k <= cols; k++) box(g, '#2d3b58', (w * k) / cols - 1, 0, 3, h); };
const niche = (g, w, h) => { ground(g, w, h, '#d3d2cd'), glass(g, w * 0.3, h * 0.1, w * 0.7, h * 0.9, '#565b60', '#2b2f33'), (g.fillStyle = '#c4c3be'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w, h * 0.2), g.lineTo(w, 0), g.fill(), box(g, '#e6e6e2', w * 0.12, h * 0.62, w * 0.17, h * 0.3), (g.fillStyle = '#74787a'), g.beginPath(), g.arc(w * 0.2, h * 0.77, w * 0.06, 0, 7), g.fill(); };
const BONE = 0xecebe6;
const public_ = {
  name: 'panormou-argolidos kentro', at: AT, seed: 19646, levels: 6, gf: 4, fh: 3.4, back: 0, first: 1, sun: true, paint: BONE, slab: [0.2, BONE],
  ring: [[-44.0, -12.0, 1], [-32.2, -19.9, 0], [-19.4, -2.0, 1], [-27.6, 5.3, 0], [-36.7, -2.9, 0]],
  frames: { K: { wall: 0 }, P: { wall: 2 } },
  storeys: { 0: [[14.19, 'blind']], 2: [[10.98, 'blind']] },
  plain: [['P', 0, null, -1.9, 4, 0, BONE], ['K', 0, null, -0.8, 4, 0, 0xc9c8c2]],
  panes: [...five.map((k) => ['K', 1, 13, 4.7 + 3.4 * k, 6.6 + 3.4 * k, 0.04, BIG, OFFICE, 5, k + 1]), ['K', 1, 9, 0.8, 3.2, 0.04, BIG, OFFICE, 3], ['K', 10, 13, 0, 3, 0.04, DOOR]],
  boxes: [
    ['P', 0, 3.3, 21, 22.3, -3.5, 0, BONE], ['P', 3.6, 7.1, -1.9, 0.3, 0, 1.5, 0xcfc4ae], ['P', 3.6, 7.1, 0.3, 0.6, 0, 1.15, 0xcfc4ae], ['P', 3.6, 7.1, 0.6, 0.88, 0, 0.8, 0xcfc4ae],
    ...[10.35, 13.2, 16.05].map((y) => ['P', 3.8, 6.85, y, y + 0.75, 0, 0.28, BONE]), ['P', 3.6, 6.9, 3.35, 4.1, 0, 0.12, BONE], ['P', 9.9, 10.7, 1.3, 1.9, 0, 0.35, 0xd8d8d2], ['P', 8.8, 10.8, -0.8, 0.4, 0, 0.03, 0x2b2c2e],
    ...[7.15, 7.35, 8.6, 10.05, 10.25].map((u) => ['P', u, u + 0.05, 4.2, 10.4, 0, 0.03, 0xb7b6b0]),
  ],
  rails: [['P', 2.7, 3.6, 0, 1, 1.5, 'bars', 0x3f5f95], ['P', 7.1, 7.5, 0, 1, 1.5, 'bars', 0x3f5f95]],
  boards: [['P', 1.6, 2.7, 0.8, 22.1, 0.05, 'strip'], ['P', 6.9, 9.7, 10.6, 19.1, 0.05, 'sky'], ['P', 10.3, 10.9, 10.6, 19.1, 0.05, 'strip2'], ['P', 7.7, 8.3, 7.3, 9.8, 0.05, 'slit'], ...[10.6, 13.45, 16.3].map((y) => ['P', 3.85, 6.85, y, y + 2.75, 0.04, 'niche']),
    ['P', 3.85, 6.85, 4.12, 6.5, 0.05, 'flags'], ['P', 3.7, 6.8, 0.9, 3.33, 0.05, 'gate'], ['P', 3.7, 6.8, 3.37, 4.08, 0.15, 'centre'], ['P', 7.5, 10.9, 2, 3.3, 0.05, 'sashes', 0.08]],
  pictures: { strip: [36, 620, curtain(1, 17)], strip2: [36, 300, curtain(1, 9)], slit: [30, 120, curtain(1, 2)], sky: [140, 420, curtain(2, 9)], niche: [150, 138, niche], flags: [300, 238, flags], gate: [340, 266, gate], centre: [340, 78, centre], sashes: [340, 130, sashes] },
  street: [['clear', 'P', 7.3, 6.2, 2.5, 'tree'], ['bush', 'P', 0.2, 1.4, 1]],
};

const GREEN = 0x1f8f45, GREY = 0xa5a49f, DARK = 0x2d2f33;
const chemist = (g, w, h) => {
  ground(g, w, h, '#8d9290'), glass(g, 6, 6, w - 12, h - 12, '#6d7a78', '#2e3536'); const f = g.createLinearGradient(0, h * 0.25, w * 0.25, h); ['#6d3f97', '#d5457a', '#e9b93c', '#4fa36a'].forEach((c, k) => f.addColorStop(k / 3, c));
  (g.fillStyle = f), g.fillRect(w * 0.05, h * 0.25, w * 0.32, h * 0.7), box(g, '#eef0ee', w * 0.12, h * 0.42, w * 0.18, h * 0.2), box(g, '#eef0ee', w * 0.45, h * 0.32, w * 0.22, h * 0.1), box(g, '#e6e8e4', w * 0.45, h * 0.5, w * 0.16, h * 0.18), box(g, '#e6e8e4', w * 0.5, h * 0.74, w * 0.15, h * 0.17), box(g, '#7cbccb', w * 0.75, h * 0.5, w * 0.18, h * 0.36);
  box(g, '#c4c8c6', w * 0.4, 0, 6, h), box(g, '#c4c8c6', w * 0.7, 0, 6, h);
};
const cross = (g, w, h) => { ground(g, w, h, '#14301f'), box(g, '#35e06a', w * 0.36, h * 0.08, w * 0.28, h * 0.84), box(g, '#35e06a', w * 0.08, h * 0.36, w * 0.84, h * 0.28); };
const patini = (g, w, h) => {
  ground(g, w, h, '#26282c'); for (let y = 6; y < h * 0.3; y += 11) box(g, '#1b1c1f', 0, y, w, 4); says(g, 'E-PATINI', w * 0.36, h * 0.13, w * 0.42, 'plain', h * 0.13, '#eceeee', 800), says(g, 'happy ride', w * 0.83, h * 0.15, w * 0.24, 'brush', h * 0.11, '#58b7ad');
  glass(g, w * 0.05, h * 0.36, w * 0.56, h * 0.6, '#5a6264', '#1e2224'), glass(g, w * 0.72, h * 0.36, w * 0.25, h * 0.6, '#5a6264', '#1e2224'), (g.strokeStyle = '#aab0b0'), (g.lineWidth = 3);
  for (const x of [0.14, 0.24, 0.34, 0.45, 0.78, 0.86]) g.beginPath(), g.arc(w * x, h * 0.9, 7, 0, 7), g.moveTo(w * x, h * 0.86), g.lineTo(w * (x + 0.02), h * 0.62), g.lineTo(w * (x - 0.015), h * 0.61), g.stroke();
};
const barber = (g, w, h) => {
  ground(g, w, h, '#a3a19c'); (g.strokeStyle = '#ecebe6'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.06, h * 0.05), g.lineTo(w * 0.2, h * 0.05), g.lineTo(w * 0.19, h * 0.17), g.lineTo(w * 0.13, h * 0.22), g.lineTo(w * 0.07, h * 0.17), g.closePath(), g.stroke();
  g.beginPath(), g.moveTo(w * 0.1, h * 0.08), g.lineTo(w * 0.16, h * 0.17), g.moveTo(w * 0.16, h * 0.08), g.lineTo(w * 0.1, h * 0.17), g.stroke();
  glass(g, w * 0.04, h * 0.42, w * 0.24, h * 0.58, '#4b4440', '#1b1a1a'), box(g, '#2b2b2c', w * 0.31, h * 0.5, w * 0.08, h * 0.3), glass(g, w * 0.41, h * 0.28, w * 0.57, h * 0.7, '#5d5650', '#24211f'), box(g, '#d9d8d2', w * 0.8, h * 0.55, w * 0.15, h * 0.4), box(g, '#c04b42', w * 0.82, h * 0.62, w * 0.11, 8), box(g, '#bdbcb6', w * 0.77, h * 0.28, 5, h * 0.7), box(g, '#6d6c68', w * 0.41, 0, w * 0.57, h * 0.13);
};
const toLet = (g, w, h) => {
  ground(g, w, h, '#b0ada6'), glass(g, w * 0.02, h * 0.27, w * 0.25, h * 0.7, '#5c5350', '#2b2726'), glass(g, w * 0.37, h * 0.27, w * 0.59, h * 0.7, '#5c5350', '#2b2726'), box(g, '#d5d3cc', w * 0.55, h * 0.27, 5, h * 0.7);
  box(g, '#f0d42c', w * 0.59, h * 0.36, w * 0.34, h * 0.19), says(g, 'ΕΝΟΙΚΙΑΖΕΤΑΙ', w * 0.76, h * 0.43, w * 0.32, 'plain', h * 0.1, '#c22d25', 800), box(g, '#5a4c1c', w * 0.68, h * 0.505, w * 0.2, 4), box(g, '#f0d42c', w * 0.05, h * 0.48, w * 0.19, h * 0.08), says(g, 'ΕΝΟΙΚΙΑΖΕΤΑΙ', w * 0.145, h * 0.52, w * 0.18, 'plain', h * 0.05, '#c22d25', 800);
};
const cage = (g, w, h) => { ground(g, w, h, '#33413b'), bars(g, '#d5d3ca', 2, 0, w - 4, h, 13, 5), box(g, '#d5d3ca', 0, 0, w, 6), box(g, '#d5d3ca', 0, h * 0.5, w, 5), box(g, '#d5d3ca', 0, h - 7, w, 7); };
const SAND = 0xcdb189;
const pharmacy = {
  name: 'panormou-argolidos farmakeio', at: AT, seed: 22612, levels: 6, gf: 4.8, fh: 3.1, back: 1, first: 1, sun: true, paint: SAND, slab: [0.26, 0xd6cbb6],
  flats: { rail: 'bars', iron: 0x3b3631, cloth: false },
  ring: [[-13.5, 39.1, 1], [1.2, 22.4, 1], [6.4, 22.5, 1], [12.3, 37.7, 0], [2.0, 41.5, 2], [1.0, 39.5, 0], [-6.7, 46.2, 0]],
  frames: { P: { wall: 0 }, C: { wall: 1 }, R: { wall: 2 } },
  storeys: { 0: [[3.9, 'flats'], [8.8, 'blind'], [17.4, 'flats'], [22.26, 'blind']], 1: [[5.2, 'flats']], 2: [[1.6, 'blind'], [7.2, 'flats'], [10, 'blind'], [16.31, 'flats']] },
  plain: [['P', 0, 5.4, -0.8, 4.8, 0, GREEN], ['P', 5.4, 12.1, -0.8, 4.8, 0, DARK], ['P', 12.1, null, -0.8, 4.8, 0, GREY], ['C', 0, null, -0.8, 4.8, 0, GREEN], ['R', 0, 8.2, -0.8, 4.8, 0, SAND], ['R', 8.2, null, -0.8, 4.8, 0, 0xa7adb0]],
  panes: [...four.flatMap((k) => [['P', 6.2, 7.9, 5.7 + 3.1 * k, 7.2 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1], ['P', 18.2, 20, 5.7 + 3.1 * k, 7.2 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1], ['R', 8, 9.4, 5.7 + 3.1 * k, 7.2 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1]]),
    ['R', 4.4, 7.6, -0.1, 2.7, 0.05, DOOR], ['R', 0.9, 2, 3.05, 4.7, 0.04, WINDOW, 0, 1, 1], ['R', 5, 6.4, 3.05, 4.7, 0.04, WINDOW, 0, 1, 1], ['R', 12.6, 15.5, 0.2, 3.1, 0.05, SHOP, PHARMACY]],
  boxes: [
    ['C', 0, 0.55, -0.8, 4.2, 0, 0.12, 0xb9bfc6], ['C', 4.35, 5.2, -0.8, 4.2, 0, 0.14, GREEN], ['P', 0, 0.5, -0.8, 4.2, 0, 0.14, GREEN], ['P', 4.85, 5.4, -0.8, 4.2, 0, 0.14, 0xb9bfc6], ['P', 14.1, 18, 3.55, 3.75, 0, 0.7, 0x8c8b87], ['P', 12, 22.2, 4.45, 4.8, 0, 0.1, 0xb8b5ae],
    ['R', 0, 8.1, 2.82, 3.02, 0, 1, 0xcfc0a4], ['R', 0, 8.1, 3.02, 3.8, 0.9, 1, 0xcdb795], ['R', 2.3, 3, 3.9, 4.45, 0, 0.35, 0xd8d8d2], ['R', 8.2, 8.7, -0.8, 4.8, 0, 0.2, 0xc3c7c9],
  ],
  cloths: [...four.flatMap((k) => [['C', 0.5, 4.7, 7.7 + 3.1 * k, 1.7, 1.8 - 0.3 * (k % 2), k % 2 ? 0x1c7457 : 0x23805f], ['P', 0.5, 3.6, 7.7 + 3.1 * k, 1.7, 1.7, 0x1f7a5c], ['P', 9.1, 12.9, 7.7 + 3.1 * k, 1.7, 1.4 + 0.4 * (k % 2), 0x1d7658], ['P', 13.1, 17, 7.7 + 3.1 * k, 1.7, 1.8 - 0.4 * (k % 2), 0x237f60], ['R', 10.6, 15.8, 7.7 + 3.1 * k, 1.7, 1.6, 0x1f7a5c]]),
    ['R', 2, 6.8, 7.7, 1.4, 0.9, 0x1d7658], ['R', 4.4, 6.8, 13.9, 1.4, 0.6, 0x237f60]],
  boards: [['C', 0.6, 4.3, 0.1, 3.15, 0.06, 'chemist', 0.35], ['C', 0.6, 4.3, 3.2, 4.1, 0.16, 'sign', 0.35], ['P', 0.55, 4.8, 0.1, 3.15, 0.06, 'chemist', 0.35], ['P', 0.7, 4.7, 3.2, 4.1, 0.16, 'sign', 0.35], ['P', 0.03, 0.47, 4.22, 4.74, 0.18, 'cross', 0.9],
    ['P', 5.5, 12, 0, 4.4, 0.06, 'patini', 0.18], ['P', 12.2, 16.8, 0, 4.4, 0.06, 'barber', 0.18], ['P', 16.9, 21.9, 0, 4.4, 0.06, 'toLet'], ['R', 0.1, 3.9, 0, 2.3, 0.06, 'cage']],
  pictures: { chemist: [380, 280, chemist], sign: plate(400, 90, '#1f8f45', [['ΦΑΡΜΑΚΕΙΟ', 0.54, 'plain', 66, '#8ff0ae']]), cross: [80, 100, cross], patini: [600, 400, patini], barber: [360, 344, barber], toLet: [400, 352, toLet], cage: [280, 170, cage] },
  street: [['clear', 'P', 1.7, 6.9, 2.5, 'tree'], ['mulberry', 'P', 2.8, 6, 1], ['mulberry', 'P', 7.6, 6, 1.05], ['orange', 'R', 3.9, 2.6, 1.1], ['orange', 'R', 7.2, 2.6, 1], ['orange', 'R', 10.6, 2.6, 1.15]],
  glows: [['P', 2.7, 1.3, 3.2, 2.8, 2, 1.3], ['C', 2.5, 1.3, 3.2, 2.8, 2, 1.3], ['P', 14.6, 1.2, 2.8, 2, 1.8, 1]],
};

const stone = '#77787a';
const greyShop = (g, w, h) => { ground(g, w, h, stone), glass(g, w * 0.03, h * 0.05, w * 0.6, h * 0.92, '#9db4ae', '#4c5f5b'), glass(g, w * 0.68, h * 0.4, w * 0.29, h * 0.57, '#4b5554', '#1f2424'), glass(g, w * 0.68, h * 0.05, w * 0.29, h * 0.3, '#9db4ae', '#5f716d'); for (const y of [0.62, 0.74, 0.86]) box(g, '#d3ded9', w * 0.05, h * y, w * 0.55, 4); box(g, '#57a79a', w * 0.07, h * 0.66, w * 0.5, 7); };
const redDoor = (g, w, h) => { ground(g, w, h, '#5a2a22'); for (const [x, a] of [[0.05, 0.25], [0.7, 0.25]]) for (const y of [0.04, 0.36, 0.68]) glass(g, w * x, h * y, w * a, h * 0.28, '#6d4a42', '#2c1a17'); box(g, '#8e3f2c', w * 0.34, h * 0.4, w * 0.32, h * 0.58), glass(g, w * 0.34, h * 0.04, w * 0.32, h * 0.32, '#6d4a42', '#2c1a17'); };
const offers = (g, w, h) => { ground(g, w, h, stone), glass(g, w * 0.02, h * 0.04, w * 0.96, h * 0.93, '#a9b9b2', '#4d5956'), box(g, '#d6d8cf', w * 0.02, h * 0.04, w * 0.96, h * 0.33), box(g, '#b82f33', w * 0.1, h * 0.42, w * 0.6, h * 0.08), box(g, '#f0dedc', w * 0.14, h * 0.45, w * 0.52, 4), box(g, stone, w * 0.75, 0, 9, h); };
const build = (g, w, h) => {
  ground(g, w, h, '#232428'), says(g, 'BUILDPLAN', w * 0.52, h * 0.08, w * 0.6, 'plain', h * 0.09, '#e9e7e2', 800), box(g, '#c23b33', w * 0.14, h * 0.045, 20, 20); for (const [x, y, a] of [[0.08, 0.17, 0.36], [0.08, 0.215, 0.3], [0.55, 0.17, 0.36], [0.55, 0.215, 0.3]]) box(g, '#a9a9a6', w * x, h * y, w * a, 4);
  glass(g, w * 0.03, h * 0.29, w * 0.94, h * 0.69, '#59635f', '#1f2424'), box(g, '#dfe6e6', w * 0.08, h * 0.33, w * 0.2, h * 0.08), box(g, '#b52b36', w * 0.62, h * 0.45, w * 0.1, h * 0.45), box(g, '#e8e6e0', w * 0.08, h * 0.5, w * 0.24, h * 0.44), box(g, '#33363a', w * 0.48, h * 0.29, 7, h * 0.69);
};
const virginia = (g, w, h) => {
  ground(g, w, h, '#1f2023'), says(g, 'VIRGINIA', w * 0.22, h * 0.1, w * 0.32, 'slab', h * 0.085, '#e4e2dc'), says(g, 'CONSTANTINE', w * 0.75, h * 0.1, w * 0.42, 'slab', h * 0.085, '#e4e2dc'), box(g, '#a62a38', w * 0.42, h * 0.03, w * 0.09, h * 0.12);
  glass(g, w * 0.03, h * 0.23, w * 0.94, h * 0.75, '#4a5250', '#181b1c'), box(g, '#e4e4de', w * 0.1, h * 0.52, w * 0.17, h * 0.44); for (let k = 0; k < 4; k++) box(g, '#a88f94', w * 0.12, h * (0.56 + 0.1 * k), w * 0.13, h * 0.05); box(g, '#0f1011', w * 0.42, h * 0.23, 8, h * 0.75), box(g, '#0f1011', w * 0.72, h * 0.23, 8, h * 0.75);
};
const cafe = (g, w, h) => { ground(g, w, h, '#25282a'), glass(g, 6, h * 0.04, w - 12, h * 0.92, '#6e7672', '#1c2020'); for (const x of [0.17, 0.34, 0.5, 0.67, 0.84]) box(g, '#23262a', w * x, 0, 8, h); box(g, '#23262a', 0, h * 0.4, w, 10); for (const x of [0.12, 0.42, 0.74]) (g.fillStyle = '#ead9a8'), g.beginPath(), g.arc(w * x, h * 0.52, 9, 0, 7), g.fill(); };
const feather = (word, col) => (g, w, h) => { ground(g, w, h, '#e7e6e2'), g.save(), g.translate(w / 2, h / 2), g.rotate(-Math.PI / 2), says(g, word, 0, 0, h * 0.86, 'plain', w * 0.6, col, 800), g.restore(); };
const CREAM = 0xd8cfbd, SLATE = 0x77787a;
const long = {
  name: 'panormou-argolidos virginia', at: AT, seed: 10754, levels: 6, gf: 4.5, fh: 3.1, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.24, 0xdedace],
  flats: { rail: 'bars', iron: 0xb4b5b1, cloth: 0xbf9f86, stripes: false },
  ring: [[17.9, 33.0, 1], [9.4, 13.9, 1], [37.9, -10.2, 0], [44.8, 10.9, 2], [34.4, 14.7, 2], [38.5, 24.3, 0]],
  frames: { R: { wall: 0 }, P: { wall: 1 } },
  storeys: { 0: [[8.6, 'blind'], [19.9, 'flats'], [20.91, 'blind']], 1: [[0.5, 'blind'], [9.2, 'flats', { rail: 'bars', iron: 0x3a3835, cloth: false }], [11.8, 'blind', { tint: 0xa9a59c }], [36.6, 'flats'], [37.33, 'blind']] },
  plain: [['P', 0, null, -0.8, 4.5, 0, SLATE], ['R', 0, null, -0.8, 4.5, 0, 0x6f6e6c]],
  panes: [...four.flatMap((k) => [['R', 2, 3.6, 5.4 + 3.1 * k, 6.9 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1], ['R', 5.4, 7, 5.4 + 3.1 * k, 6.9 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1]]), ['P', 34.6, 36.8, 0.2, 3.9, 0.05, SHOP, CAFE], ['R', 0.6, 4, 0.2, 3.6, 0.05, BIG, CAFE, 2], ['R', 11, 13, 0, 2.7, 0.05, DOOR]],
  boxes: [...[0.1, 8.6, 12.6, 26.9, 33.4].map((u) => ['P', u, u + 0.6, -0.8, 4.3, 0, 0.22, SLATE]), ['P', 36.85, 37.33, -0.8, 4.3, 0, 0.22, SLATE], ['P', 12.2, 37.33, 4.1, 4.4, 0, 0.5, 0xc9c6bc]],
  cloths: [['P', 1, 8.8, 7.5, 1.4, 0.9, 0xdba62b], ['P', 1, 8.8, 13.7, 1.3, 0.3, 0xa97c4c], ['P', 24.4, 36, 7.5, 1.5, 1, 0x9b6f63], ['P', 12.6, 18, 10.6, 1.4, 0.8, 0xd39a35], ['P', 12.6, 24, 16.8, 1.5, 0.4, 0xc9c1b0]],
  boards: [['P', 1.2, 8.2, 0, 4.1, 0.06, 'greyShop', 0.12], ['P', 9.5, 12.2, 0, 4.2, 0.06, 'redDoor'], ['P', 13.5, 18, 0, 4, 0.06, 'offers', 0.15], ['P', 18.2, 22.2, 0, 4, 0.06, 'build', 0.18], ['P', 22.4, 26.8, 0, 4, 0.06, 'virginia', 0.25], ['P', 27.6, 33.3, 0, 4, 0.06, 'cafe', 0.35], ['P', 17.3, 17.9, 0.95, 3.6, 1.3, 'feather', 0], ['P', 21.9, 22.5, 0.95, 3.6, 1.3, 'feather2', 0]],
  pictures: { greyShop: [420, 246, greyShop], redDoor: [180, 280, redDoor], offers: [270, 240, offers], build: [360, 360, build], virginia: [396, 360, virginia], cafe: [400, 280, cafe], feather: [60, 270, feather('Gdplus', '#8c3a44')], feather2: [60, 270, feather('ΑΝΑΚΑΙΝΙΣΕΙΣ', '#c5303c')] },
  street: [['clear', 'P', 9.4, 7.2, 2.5, 'tree'], ['clear', 'P', 28.3, 6.8, 2.5, 'tree'], ...[13.5, 19.5, 25, 30, 34.8].map((u, k) => ['mulberry', 'P', u, 5.3, 0.85 + 0.07 * (k % 3)]), ['bush', 'P', 27.4, 2.6, 0.9], ['bush', 'P', 33.6, 2.6, 0.9], ['planter', 'P', 29.4, 2.8], ['planter', 'P', 31.6, 2.8]],
  glows: [['P', 24.6, 1.2, 3, 2.4, 1.9, 1.1], ['P', 30.4, 1.4, 4, 3, 2, 1.2]],
};

const PEACH = 0xd3b083;
const garden = {
  name: 'panormou-argolidos kipos', at: AT, seed: 17472, levels: 6, gf: 3, fh: 3, back: 0, first: 1, sun: true, paint: PEACH, slab: [0.22, 0xd9cfbd],
  flats: { rail: 'bars', iron: 0x4b443c, cloth: 0x6f9f9d, stripes: false },
  ring: [[0.1, -37.5, 2], [0.8, -36.8, 1], [13.5, -47.1, 0], [22.4, -36.1, 1], [-3.0, -15.6, 1], [-13.0, -28.6, 0]],
  frames: { P: { wall: 3 }, R: { wall: 4 } },
  storeys: { 3: [[1.2, 'blind'], [14.3, 'flats'], [21.8, 'blind'], [31.6, 'flats'], [32.63, 'blind']], 4: [[1, 'blind'], [10.8, 'flats', { rail: 'bars', iron: 0x4b443c, cloth: 0x4a78ab }], [16.42, 'blind']] },
  plain: [['P', 0, null, -1.9, 3, 0, 0xc7a377], ['R', 0, null, -0.8, 3, 0, 0xcbaa80]],
  panes: [...five.flatMap((k) => [['P', 15.2, 16.4, 3.9 + 3 * k, 5.4 + 3 * k, 0.04, WINDOW, 0, 1, k + 1], ['P', 20, 21.2, 3.9 + 3 * k, 5.4 + 3 * k, 0.04, WINDOW, 0, 1, k + 1], ['R', 11.4, 12.9, 3.6 + 3 * k, 5.4 + 3 * k, 0.04, WINDOW, 0, 1, k + 1]]),
    ['P', 17.7, 19.7, 0.9, 2.9, 0.05, DOOR], ...[3, 7, 11.5, 14.3, 23, 26, 29].map((u) => ['P', u, u + 1.3, 0.5, 2.3, 0.04, WINDOW, 0, 1, 1]), ...[2, 4.6, 7.8, 11.4].map((u) => ['R', u, u + 1.5, 0.3, 2.2, 0.04, WINDOW, 0, 1, 1])],
  boxes: [['P', 17.5, 19.9, -1.9, 0.3, 0, 1.9, 0xd9d3c5], ['P', 17.5, 19.9, 0.3, 0.6, 0, 1.4, 0xd9d3c5], ['P', 17.5, 19.9, 0.6, 0.88, 0, 0.9, 0xd9d3c5], ['P', 0.3, 17.3, -1.9, 0.2, 2.5, 2.7, 0xb39a7c], ['P', 20.1, 32.4, -1.9, 0.2, 2.5, 2.7, 0xb39a7c]],
  rails: [['P', 0.3, 17.3, 0.2, 0.8, 2.6, 'bars', 0x3e5a4a], ['P', 20.1, 32.4, 0.2, 0.8, 2.6, 'bars', 0x3e5a4a]],
  boards: [],
  pictures: {},
  street: [['clear', 'P', 15.7, 4.7, 2.5, 'tree'], ['plane', 'P', 7.2, 3.8, 1.15], ['plane', 'P', 12.5, 3.8, 1.2], ['plane', 'P', 17.1, 3.9, 1.3], ['mulberry', 'P', 1.8, 3.8, 1], ['mulberry', 'P', 29, 3.8, 1.1], ['palm', 'P', 7, 1.4, 0.7], ['palm', 'P', 23.8, 1.5, 0.75], ['bush', 'P', 14.8, 1.6, 0.9], ['bush', 'P', 20.8, 1.7, 0.9], ['bush', 'P', 22.2, 1.7, 1], ['bush', 'P', 27, 1.6, 1.1], ['bush', 'P', 10, 1.6, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '26_19': { 19643: paint, 19646: public_, 22612: pharmacy, 17472: garden }, '27_19': { 10754: long } };
