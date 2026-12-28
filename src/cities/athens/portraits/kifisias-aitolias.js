// Κηφισίας with Αιτωλίας in Αμπελόκηποι. Measured on Mapillary 694709594995856, 365540912242817, 477593067407105, 339683741429410, 664002494921592, 251633513841050, 371985858096649, 1019052002024141,
// 957727438282473, 120730097093330, 3000910436829284, 687693179253058 (January 2022) and 473936914324313, 488818436190504 (November 2021).
// The pavement of the avenue is about 2.3 m wide in the game and wider in the photos: kiosks, trees and umbrella stand nearer to the shops here, or they would be in the road.
// Two photos of each wall cross behind the map's line: the supermarket stands 6 m further from the avenue than mapped, no. 23 stands 2 m further, the bakery's side 1.3 m.
import { BIG, CAFE, CLOTHES, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [2427, -1333];
const len = (ring, k) => { const a = ring[k], b = ring[(k + 1) % ring.length]; return Math.hypot(b[0] - a[0], b[1] - a[1]); };
const disc = (g, x, y, r, col) => { (g.fillStyle = col), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(); };
const scrawl = (cols) => (g, w, h) => { cols.forEach((c, k) => { (g.strokeStyle = c), (g.lineWidth = h * 0.045), g.beginPath(); for (let i = 0; i < 26; i++) g.lineTo(w * (0.04 + 0.036 * i), h * (0.5 + 0.34 * Math.sin(i * 1.9 + k * 2) * Math.cos(i * 0.6 + k))); g.stroke(); }); };
const blue = (n, rows) => (g, w, h) => { const f = g.createLinearGradient(0, 0, w * 0.5, h); f.addColorStop(0, '#2f6f9c'), f.addColorStop(1, '#1c4680'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = 'rgba(110,190,205,.25)'), g.fillRect(w * 0.25, 0, w * 0.5, h * 0.5), (g.fillStyle = '#a2abb8'); for (let c = 0; c <= n; c++) g.fillRect((w * c) / n - 1, 0, 2, h); for (let c = 0; c < rows; c++) g.fillRect(0, (h * c) / rows, w, 2); };
const petals = (g, x, y, r, col, n = 5) => { g.fillStyle = col; for (let k = 0; k < n; k++) { const a = (k / n) * 6.283 - 1.57; g.beginPath(), g.ellipse(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.46, r * 0.22, a, 0, 7), g.fill(); } };
const ears = (g, x, y, r) => { disc(g, x, y, r, '#1f8a48'); g.fillStyle = '#d9b05c'; for (const [d, t] of [[-0.45, -0.5], [0, 0], [0.45, 0.5]]) g.beginPath(), g.ellipse(x + d * r, y - r * 0.05, r * 0.16, r * 0.5, t, 0, 7), g.fill(); };
const cells = (y0, fh, n, front, spans) => Array.from({ length: n }, (_, k) => spans.map(([a, b]) => [front, a, b, y0 + fh * k, y0 + fh * (k + 1) - 0.02, 0.04, WINDOW, 0, 1, k + 1])).flat();

const CREAM = 0xcfc4ae, CORAL = 0xb9725c;
const islandRing = [[-7, 27, 1], [7.1, 11.4, 1], [35.9, 37.2, 2], [23.6, 50.8, 0], [13.4, 41.7, 2], [16.5, 38.3, 2], [5.4, 28.4, 2], [3.1, 30.8, 2], [4.5, 32.1, 2], [2, 34.9, 0]];
const island = {
  name: 'kifisias-aitolias island', at: AT, seed: 13631, levels: 7, gf: 4.8, fh: 3.15, back: 1, first: 1, paint: CREAM, slab: [0.2, 0xbfb8a8], worn: 0.2, ring: islandRing,
  flats: { rail: 'bars', iron: 0x55514c, cloth: false },
  frames: { K: { wall: 0 }, L: { wall: 1 } },
  storeys: { 0: [[3.5, 'blind'], [18.6, 'flats', { tint: CORAL, deep: 1.3 }], [len(islandRing, 0), 'blind']], 1: [[1, 'blind'], [12, 'flats'], [16, 'blind'], [24, 'flats'], [31, 'blind'], [34.5, 'flats'], [len(islandRing, 1), 'blind']] },
  plain: [['K', 0, null, -0.8, 4.8, 0, 0xb5ac9c], ['L', 0, null, -0.8, 4.8, 0, 0xb3aa98, 0.45]],
  panes: [
    ['K', 0.45, 3.3, 0.05, 2.75, 0.05, BIG, CLOTHES], ['K', 4, 7.7, 0.05, 2.7, 0.05, BIG, CAFE, 2], ['K', 11.2, 14.3, 0.05, 2.9, 0.05, BIG, CLOTHES], ['K', 15.1, 20.6, 0.05, 2.8, 0.05, BIG, SMALL, 3], ['L', 36, 38.2, 0.2, 2.8, 0.05, SHOP, CLOTHES],
    ...cells(4.8, 3.15, 5, 'K', [[0.6, 3], [18.7, 20.8]]), ...cells(4.8, 3.15, 5, 'L', [[12.6, 15.4], [24.6, 27.2], [27.8, 30.6], [35, 38]]),
    ...[4, 8, 13, 17, 21.5, 27].map((u) => ['L', u, u + 2.6, 1.4, 4.5, 0.04, WINDOW, 0, 1, 1]), ['L', 32, 33.6, 0, 2.5, 0.05, DOOR],
  ],
  boxes: [
    ...[6.5, 10.5, 14.4].map((u) => ['K', u, u + 0.08, 4.8, 20.4, 1.22, 1.3, 0xd9d5cb]), ['K', 3.45, 3.8, -0.8, 4.7, 0, 0.15, 0x3a2c26], ['K', 10.5, 11.1, -0.8, 4.7, 0, 0.12, 0xc3bfb6], ['K', 14.4, 15, -0.8, 4.7, 0, 0.12, 0xc3bfb6], ['K', 0, 3.4, 2.85, 3.5, 0, 0.12, 0x9b978f],
    ['K', 7.4, 9.5, -0.2, 2.5, 1.1, 2.1, 0x24489a], ['K', 7.25, 9.65, 2.5, 2.66, 1.1, 2.2, 0x1f3f8c], ['K', 8, 8.9, 2.66, 3.2, 1.55, 1.95, 0xcfcabd],
    ['K', 17.8, 20.1, -0.2, 2.3, 1.1, 2.1, 0xc22a24], ['K', 17.2, 20.7, 2.3, 2.55, 0.95, 2.35, 0xc9c0ae], ['K', 17.6, 20.3, 2.55, 2.85, 1.05, 2.25, 0xb7ab96],
    ['K', 4.98, 5.03, -0.2, 3.4, 1.65, 1.7, 0x222222],
  ],
  cloths: [['K', 0.2, 3.4, 4, 0.7, 0.4, 0xa39f97], ['K', 3.9, 10.4, 3.2, 1.1, 0.5, 0x1b1a1a], ['K', 11.2, 14.3, 3.9, 0.8, 0.5, 0xa9a69f], ['K', 14.9, 20.9, 3.3, 0.9, 0.5, 0x2a78ad]],
  boards: [
    ['K', 3.8, 10.5, 3.25, 4.45, 0.1, 'kifait fascia', 0.35], ['K', 4.4, 9.8, 2.72, 2.98, 1.14, 'kifait cafe', 0.3], ['K', 8.1, 10.3, 0, 2.7, 0.06, 'kifait wood'], ['K', 14.9, 20.95, 3.35, 4.25, 0.12, 'kifait blue', 0.35],
    ['K', 7.45, 9.45, 0, 2.45, 2.14, 'kifait back'], ['K', 17.85, 20.05, 0, 2.28, 2.14, 'kifait red', 0.1], ['K', 5.03, 5.8, 0.7, 3.4, 1.68, 'kifait flag'], ['L', 5, 11.5, 0.2, 1.3, 0.05, 'kifait scrawl'],
  ],
  pictures: {
    'kifait fascia': [600, 108, (g, w, h) => { ground(g, w, h, '#3a2620'), (g.fillStyle = '#7d4023'), g.fillRect(w * 0.62, 0, w * 0.38, h), petals(g, w * 0.55, h * 0.5, h * 0.42, '#f0a21c'); }],
    'kifait cafe': [520, 26, (g, w, h) => { ground(g, w, h, '#1b1a1a'); for (const x of [0.17, 0.72]) says(g, 'COFFEE ISLAND', w * x, h * 0.54, w * 0.3, 'plain', 20, '#f2efe8'); }],
    'kifait wood': [130, 160, (g, w, h) => { ground(g, w, h, '#8a4524'), (g.fillStyle = '#1d1816'), g.fillRect(w * 0.08, h * 0.06, w * 0.38, h * 0.94), (g.fillStyle = '#6d3319'), g.fillRect(w * 0.72, 0, 3, h); }],
    'kifait blue': [600, 90, (g, w, h) => { ground(g, w, h, '#1c9cc6'), (g.strokeStyle = '#f4f8fa'), (g.lineWidth = 7), g.beginPath(); for (let k = 0; k <= 40; k++) g.lineTo(w * 0.42 + k * 3, h * (0.52 + 0.2 * Math.sin(k * 0.95))); g.stroke(); }],
    'kifait back': [200, 245, (g, w, h) => {
      ground(g, w, h, '#4a3a9c'), (g.fillStyle = '#1fa3b8'), g.beginPath(), g.moveTo(0, h * 0.5), g.lineTo(w, 0), g.lineTo(w, h * 0.55), g.lineTo(0, h), g.fill(), (g.fillStyle = '#e2d43c'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.5, 0), g.lineTo(0, h * 0.35), g.fill();
      (g.strokeStyle = '#d9d8d2'), (g.lineWidth = 9), g.strokeRect(w * 0.1, h * 0.08, w * 0.52, h * 0.9), g.save(), g.translate(w * 0.16, h * 0.3), scrawl(['#eef0f2'])(g, w * 0.4, h * 0.3), g.translate(w * 0.5, 0), scrawl(['#dfe5ea'])(g, w * 0.3, h * 0.45), g.restore();
    }],
    'kifait red': [220, 228, (g, w, h) => { ground(g, w, h, '#c4261f'), says(g, 'ΤΟ', w * 0.5, h * 0.24, w * 0.3, 'slab', 26, '#f1e4d8'), says(g, 'ΑΓΑΠΗΜΕΝΟ ΜΟΥ', w * 0.5, h * 0.4, w * 0.9, 'slab', 26, '#f1e4d8'), says(g, 'ΠΕΡΙΠΤΕΡΟ', w * 0.5, h * 0.56, w * 0.9, 'slab', 34, '#f1e4d8'); }],
    'kifait flag': [77, 270, (g, w, h) => { ground(g, w, h, '#d8d6d2'), petals(g, w / 2, h * 0.2, w * 0.36, '#4a4543'), (g.fillStyle = '#eda023'), g.fillRect(0, h * 0.4, w, h * 0.3), (g.fillStyle = '#8d4a4a'), g.fillRect(0, h * 0.7, w, h * 0.3); }],
    'kifait scrawl': [390, 66, (g, w, h) => { ground(g, w, h, '#aaa190'), scrawl(['#3b3634', '#8c2f2c'])(g, w, h); }],
  },
  street: [['clear', 'K', 5.7, 14.5, 2.5, 'tree'], ['plane', 'K', 6.6, 1.8, 0.95], ['plane', 'K', 12.9, 1.8, 0.95], ['bush', 'K', 11.6, 1.6, 0.6], ['bush', 'K', 14.6, 1.6, 0.6], ['bush', 'K', 16.4, 1.6, 0.6], ...[6, 15.2, 19, 29, 33.5].map((u) => ['mulberry', 'L', u, 1.6, 0.75])],
  glows: [['K', 6, 1.4, 3, 3, 2, 1.2], ['K', 18, 1.4, 3, 3, 2, 1]],
};

const NIGHT = 0x24282d, GREY = 0xa9a59c;
const bakeRing = [[25.3, -6.1, 0], [32.6, 0.4, 2], [31.2, 2, 2], [40.2, 10, 2], [42.8, 7.1, 0], [49.9, 13.4, 1], [41, 26.3, 1], [15.3, 3.2, 1]];
const beneth = {
  name: 'kifisias-aitolias beneth', at: AT, seed: 30239, levels: 6, gf: 5.6, fh: 3.15, back: 0, first: 1, paint: GREY, slab: [0.22, 0xb9b5ac], ring: bakeRing,
  flats: { rail: 'glass', iron: 0xb9bab6, cloth: false },
  frames: { B: { wall: 7 }, C: { wall: 6 }, R: { wall: 5 } },
  storeys: { 7: [[5.8, 'blind'], [12.9, 'flats'], [len(bakeRing, 7), 'blind']], 6: [[1.2, 'blind'], [13.4, 'flats'], [14.2, 'blind'], [19, 'flats'], [19.8, 'blind'], [29.7, 'flats', { rail: 'wall', iron: 0xd9d6ce }], [len(bakeRing, 6), 'blind']] },
  plain: [['B', 0, 1.6, -0.8, 5.6, 0, 0xb5a995], ['B', 1.6, null, -0.8, 5.6, 0, NIGHT], ['C', 0, 12, -0.8, 5.6, 0, 0x33343a], ['C', 12, 18.4, -0.8, 5.6, 0, 0x77736c], ['C', 18.4, null, -0.8, 5.6, 0, 0xd8d3c8], ['R', 0, null, -0.8, 5.6, 0, 0xbdb7aa]],
  panes: [
    ...[0, 1, 2, 3, 4].map((k) => ['B', 2.2, 5.6, 6.75 + 3.15 * k, 8.4 + 3.15 * k, 0.05, BIG, OFFICE, 3]), ['B', 2.6, 5.4, 3.7, 5.1, 0.05, BIG, OFFICE, 3],
    ['B', 2.1, 5.7, 0.05, 2.3, 0.05, BIG, CAFE, 2], ['B', 6.5, 9.2, 0.05, 2.25, 0.05, SHOP, CAFE], ['B', 11.1, 12.7, 0.3, 2.25, 0.05, SHOP, CAFE], ['C', 1, 3.6, 0.5, 2.6, 0.05, SHOP, CAFE], ['C', 13.8, 16.4, 0, 2.7, 0.05, DOOR],
    ...cells(5.6, 3.15, 5, 'C', [[30.6, 33.4]]), ['C', 20, 22.6, 1.4, 4.5, 0.04, WINDOW, 0, 1, 1], ['C', 24, 26.6, 1.4, 4.5, 0.04, WINDOW, 0, 1, 1],
  ],
  boxes: [
    ['B', 1.6, 13.6, 2.95, 3.55, 0, 0.9, NIGHT], ['B', 1.7, 5.9, 2.98, 3.03, 0.9, 0.93, 0xe6e6e2], ['B', 9.2, 13.5, 2.98, 3.03, 0.9, 0.93, 0xe6e6e2], ['B', 5.85, 13.3, 3.55, 5.3, 0, 0.3, 0x2d2a2b], ['B', 13.35, 13.65, 3.7, 5.35, -0.1, 0.75, 0x1f9a4f], ['B', 5.75, 6.3, -0.8, 2.95, 0, 0.2, NIGHT],
    ...[0, 1, 2, 3, 4].map((k) => ['B', 2.2, 5.6, 5.85 + 3.15 * k, 6.7 + 3.15 * k, 0, 0.1, 0x5b554d]), ['B', 5.7, 5.95, 5.6, 21.3, 0, 0.3, 0xb9b5ac],
    ['B', -0.1, 14.6, 21.3, 21.6, 0, 1.3, 0xc6c2b9], ['C', -1.3, 34.4, 21.31, 21.59, 0, 1.5, 0xd8d5cd], ['C', 18.45, 18.9, -0.8, 5.5, 0, 0.12, 0xcac4b6],
  ],
  cloths: [['B', 2.1, 5.7, 8.6, 0.9, 0.6, 0x24408a], ['C', 2, 12.6, 8.55, 1.3, 0.5, 0x2a3c66]],
  rounds: [['B', 3.6, 1.6, 1.15, 2.15, 2.3, 0x1f7a45, 0, 360], ['B', 3.6, 1.6, 0.8, 2.3, 2.5, 0x227f49, 0, 360], ['B', 3.6, 1.6, 0.4, 2.5, 2.7, 0x25854d, 0, 360], ['B', 3.6, 1.6, 0.05, -0.2, 2.2, 0x2a2a2a, 0, 360]],
  boards: [
    ['B', 6.6, 8.9, 3.05, 4.4, 0.95, 'kifait beneth', 0.5], ['B', 6.4, 9.3, 2.3, 2.85, 0.24, 'kifait veneti', 0.4], ['B', 9.35, 11, 0, 2.9, 0.12, 'kifait brick', 0.2], ['B', 11.1, 12.8, 2.3, 2.85, 0.24, 'kifait christiano', 0.4], ['B', 2.6, 5.2, 2.32, 2.85, 0.12, 'kifait meals', 0.4],
    ['B', 5.9, 13.25, 3.6, 5.25, 0.34, 'kifait slats'], ['C', 0.9, 3.7, 3.3, 4.5, 0.08, 'kifait side', 0.5],
  ],
  pictures: {
    'kifait beneth': [253, 148, (g, w, h) => { ground(g, w, h, '#24282d'), ears(g, w / 2, h * 0.34, h * 0.3), says(g, 'BENETH', w / 2, h * 0.8, w * 0.7, 'slab', 34, '#eceae4'); }],
    'kifait side': [280, 120, (g, w, h) => { ground(g, w, h, '#33343a'), says(g, 'BENETH', w / 2, h * 0.55, w * 0.85, 'slab', 58, '#eceae4'); }],
    'kifait veneti': [319, 60, (g, w, h) => { ground(g, w, h, '#17191b'), disc(g, w * 0.2, h / 2, 13, '#c4522c'), says(g, 'Café VENETI', w * 0.57, h * 0.54, w * 0.6, 'slab', 30, '#e9e4da'); }],
    'kifait christiano': [187, 60, (g, w, h) => { ground(g, w, h, '#17191b'), says(g, 'CHRISTIANO', w * 0.46, h * 0.54, w * 0.78, 'slab', 26, '#e9e4da'), disc(g, w * 0.92, h / 2, 9, '#c22f3a'); }],
    'kifait meals': [260, 53, (g, w, h) => { ground(g, w, h, '#17191b'), disc(g, w * 0.26, h / 2, 12, '#b9b6ae'), says(g, 'MEALS', w * 0.58, h * 0.54, w * 0.5, 'slab', 28, '#d8d4ca'); }],
    'kifait brick': [165, 290, (g, w, h) => { ground(g, w, h, '#94502f'); for (let r = 0; r < 29; r++) { (g.fillStyle = '#6e3a22'), g.fillRect(0, r * 10, w, 1.5); for (let c = 0; c < 8; c++) g.fillRect(c * 22 + (r % 2) * 11, r * 10, 1.5, 10); } ears(g, w / 2, h * 0.26, w * 0.4), (g.fillStyle = '#1e5a38'), g.fillRect(w * 0.12, h * 0.52, w * 0.76, h * 0.05); }],
    'kifait slats': [440, 99, (g, w, h) => { ground(g, w, h, '#2f2b2c'), (g.fillStyle = '#1a1819'); for (let y = 0; y < h; y += 5) g.fillRect(0, y, w, 2); for (const x of [0.66, 0.84]) (g.fillStyle = '#0c0c0d'), g.fillRect(w * x, h * 0.3, w * 0.06, h * 0.3); }],
  },
  street: [['clear', 'B', 13.5, 13.4, 2.5, 'tree'], ['mulberry', 'C', 5.5, 2.7, 0.7], ...[12, 18, 22.5, 27, 32].map((u, k) => ['orange', 'C', u, 2.7, k > 1 ? 0.8 : 1.05])],
  glows: [['B', 8, 1.4, 3.2, 3.4, 2, 1.2]],
};

const PALE = 0xe4dac0, IRON = 0x33312f;
const homeRing = [[-9.8, -47.5, 2], [1.4, -36.6, 1], [-13.6, -21.4, 1], [-24.8, -32.3, 0]];
const home = {
  name: 'kifisias-aitolias home', at: AT, seed: 5190, levels: 6, gf: 4.3, fh: 3.2, back: 0, first: 1, paint: PALE, slab: [0.2, 0xe2ddd0], ring: homeRing,
  flats: { rail: 'bars', iron: IRON, cloth: false },
  frames: { G: { wall: 1 }, H: { wall: 2 } },
  storeys: { 1: [[7.2, 'blind'], [15.4, 'flats', { tint: 0xe6e1d5, deep: 1 }], [len(homeRing, 1), 'blind']], 2: [[5.2, 'blind'], [11.7, 'flats', { tint: 0xe6e1d5 }], [len(homeRing, 2), 'blind']] },
  plain: [['G', 0, 7.2, -0.8, 4.3, 0, PALE], ['G', 7.2, 15.4, -0.8, 4.3, 0, 0xd2cabb], ['G', 15.4, null, -0.8, 4.3, 0, PALE], ['H', 0, null, -0.8, 4.3, 0, 0xe2d8c0]],
  panes: [
    ...cells(4.3, 3.2, 5, 'G', [[1.8, 4.4], [18, 20.6]]), ...cells(4.3, 3.2, 5, 'H', [[1.4, 4], [12.2, 14.8]]), ['G', 1.8, 4.4, 1.1, 4.2, 0.04, WINDOW, 0, 1, 1], ['G', 18, 20.6, 1.1, 4.2, 0.04, WINDOW, 0, 1, 1],
  ],
  boxes: [['G', 7.2, 7.45, -0.8, 20.3, 0, 0.12, 0xe6e1d5], ['G', 15.15, 15.4, -0.8, 20.3, 0, 0.12, 0xe6e1d5], ['G', 0, 10.2, -0.4, 0.45, 4.3, 4.6, 0xa08f8c], ['G', 12.9, 21.3, -0.4, 0.45, 4.3, 4.6, 0xa08f8c]],
  rails: [['G', 0, 21.3, 20.6, 0.9, -0.3, 'bars', IRON], ['G', 0, 10.2, 0.45, 0.8, 4.45, 'bars', IRON], ['G', 12.9, 21.3, 0.45, 0.8, 4.45, 'bars', IRON], ['G', 2.5, 15, 0, 0.9, 10.2, 'bars', 0x4a4845]],
  hedges: [['G', 0.6, 10, 3.7, 1.2], ['G', 13.1, 20.8, 3.7, 1.2]],
  boards: [['G', 9, 12.4, 0, 2.95, 0.06, 'kifait door', 0.05], ['G', 13.2, 14.1, 0.8, 2.5, 0.06, 'kifait bells'], ...[0, 1, 2, 3, 4, 5].flatMap((k) => [['G', 5.8, 6.4, 2.6 + 3.2 * k, 3.2 + 3.2 * k, 0.03, 'kifait holes'], ['G', 16.1, 16.7, 2.6 + 3.2 * k, 3.2 + 3.2 * k, 0.03, 'kifait holes']]), ['H', 8.8, 10.8, 0, 1.9, 0.05, 'kifait shutter'], ['H', 12.2, 15.2, 0.2, 2, 0.05, 'kifait tag']],
  pictures: {
    'kifait door': [306, 265, (g, w, h) => { ground(g, w, h, '#1f1f20'), (g.fillStyle = '#39403f'); for (let c = 0; c < 4; c++) g.fillRect(w * (0.03 + 0.245 * c), h * 0.05, w * 0.21, h * 0.24), g.fillRect(w * (0.03 + 0.245 * c), h * 0.34, w * 0.21, h * 0.62); says(g, '23', w * 0.62, h * 0.18, w * 0.2, 'plain', 34, '#cfcabc'); }],
    'kifait bells': [72, 136, (g, w, h) => { ground(g, w, h, '#2a2a2b'), (g.fillStyle = '#d8d5cc'); for (let k = 0; k < 6; k++) g.fillRect(9, 9 + k * 21, w - 18, 15); }],
    'kifait holes': [48, 48, (g, w, h) => { ground(g, w, h, '#d6c9a8'), (g.fillStyle = '#5b5242'); for (let k = 0; k < 16; k++) g.fillRect(4 + (k % 4) * 11, 4 + (k >> 2) * 11, 6, 6); }],
    'kifait shutter': [160, 152, (g, w, h) => { ground(g, w, h, '#8d7259'), (g.fillStyle = '#6a5340'); for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 3); }],
    'kifait tag': [240, 144, (g, w, h) => { ground(g, w, h, '#e2d8c0'), scrawl(['#58b3b3', '#8a7fb5', '#4c9fa8'])(g, w, h); }],
  },
  street: [['clear', 'G', 11.7, 11.2, 2, 'tree'], ['mulberry', 'G', 14, 6.6, 0.45], ['mulberry', 'G', -1, 3, 0.7], ['fan', 'G', 4.6, 2.6, 0.28], ['fan', 'G', 7.8, 2.6, 0.3], ['bush', 'G', 19, 2.6, 1.6], ...[2, 6, 9, 14.6].map((u) => ['thicket', 'G', u, 3, 0.7]), ['bush', 'G', 16.6, 2.4, 0.9], ['orange', 'H', 2.7, 1.5, 1], ['orange', 'H', 6.9, 1.5, 1.15], ['orange', 'H', 11.9, 1.7, 0.75], ['bollard', 'G', 0.2, 10.2], ['bollard', 'G', 1.7, 10.2]],
};

const MARBLE = 0xe3e0d9, BAND = 0xd3cec5;
// Its two long fronts are cut into pieces, because nothing may lie further than 20 m from a corner of the ring; S and T run on over all of their pieces.
const marketRing = [[-63.6, 13.1, 2], [-72.1, 3.6, 2], [-71.2, 1.3, 2], [-98.3, -24.8, 1], [-83.9, -41.3, 1], [-90.6, -46.7, 1], [-78.5, -59.9, 1], [-77.6, -58.7, 1], [-75.1, -60.9, 1], [-70.8, -57.1, 2], [-69.7, -57.7, 1], [-53.6, -42.1, 1], [-37.4, -26.4, 1], [-21.3, -10.8, 1], [-37.7, 5.9, 1], [-54.1, 22.6, 0]];
const tops = [0, 1, 2, 3, 4].map((k) => 7.2 + 3.3 * k);
const market = {
  name: 'kifisias-aitolias market', at: AT, seed: 5942, levels: 6, gf: 7.2, fh: 3.3, back: 0, first: 9, paint: MARBLE, slab: [0.2, BAND], ring: marketRing,
  frames: { S: { wall: 14 }, T: { wall: 12 }, ...Object.fromEntries([3, 4, 5, 6, 7, 8].map((k) => ['W' + k, { wall: k }])) },
  storeys: Object.fromEntries([3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14].map((k) => [k, [[len(marketRing, k), 'blind']]])),
  plain: [['S', 46.8], ['T', 67.4], ...['W3', 'W4', 'W5', 'W6', 'W7', 'W8'].map((f) => [f, null])].map(([f, to]) => [f, 0, to, -0.8, 7.2, 0, MARBLE]),
  panes: [
    ['S', 1.6, 3.4, 0.2, 6.6, 0.04, BIG, OFFICE], ['S', 41.2, 44.4, 0.2, 6.6, 0.04, BIG, OFFICE],
    ...tops.flatMap((y) => [['T', 1.5, 30, y + 0.6, y + 2.8, 0.04, BIG, OFFICE, 10], ['T', 32, 64, y + 0.6, y + 2.8, 0.04, BIG, OFFICE, 11]]), ['T', 1.5, 30, 0.8, 4.4, 0.04, BIG, MARKET, 8], ['W3', 2, 19, 7.8, 10, 0.04, BIG, OFFICE, 6], ['W5', 2, 16, 7.8, 10, 0.04, BIG, OFFICE, 5],
  ],
  boxes: [
    ['S', 3.6, 40.6, 7, 7.5, 0, 0.45, BAND], ['S', 15.5, 30, 16.5, 17.3, 0, 0.7, BAND], ['S', 15.5, 16.1, 7.5, 16.5, 0, 0.5, MARBLE], ['S', 22.4, 23.1, 7.5, 16.5, 0, 0.4, MARBLE], ['S', 29.4, 30, 7.5, 16.5, 0, 0.5, MARBLE],
    ['S', -0.6, 47.4, 23.7, 24.3, -0.3, 0.9, BAND], ['S', -1, 47.8, 24.3, 24.9, -0.3, 1.3, MARBLE], ['T', 0, 66, 23.71, 24.29, -0.3, 0.6, BAND], ...tops.slice(1).map((y) => ['S', 4, 15.4, y - 0.15, y + 0.1, 0, 0.12, BAND]), ...tops.slice(1).map((y) => ['S', 30.1, 40.4, y - 0.15, y + 0.1, 0, 0.12, BAND]),
    ['S', 17, 31, -0.2, 0.6, 2, 3, 0xb5aa9c],
  ],
  hedges: [['S', 17.1, 30.9, 2.5, 1.1]],
  boards: [
    ...tops.flatMap((y, k) => [[5, 7.3], [8.7, 11.5], [12.1, 15], ...(k > 2 ? [[16.2, 18.9], [19.6, 22.3], [23.2, 26], [26.6, 29.3]] : []), [30.6, 33], [33.6, 36.1], [37.6, 39.8], [41.2, 44.4], [1.6, 3.4]].map(([a, b]) => ['S', a, b, y + 0.5, y + 2.85, 0.05, 'kifait glass'])),
    ...[16.2, 23.2].flatMap((a) => [0, 1, 2].map((k) => ['S', a, a + 6.1, 7.7 + 2.9 * k, 10.6 + 2.9 * k, 0.05, 'kifait hall'])),
    ...Array.from({ length: 10 }, (_, k) => ['S', 5.28 + 3.44 * k, 8.72 + 3.44 * k, 0, 5.7, 0.06, 'kifait arch', 0.12]), ['S', 17.6, 28.2, 5.78, 6.92, 0.12, 'kifait sign', 0.5],
  ],
  pictures: {
    'kifait glass': [120, 100, blue(3, 1)], 'kifait hall': [240, 114, blue(6, 2)],
    'kifait arch': [206, 342, (g, w, h) => {
      ground(g, w, h, '#dedad2'), (g.fillStyle = '#bab4a9'); for (let y = 30; y < h; y += 34) g.fillRect(0, y, w, 2);
      const arch = (r, col) => { (g.fillStyle = col), g.beginPath(), g.moveTo(w / 2 - r, h), g.lineTo(w / 2 - r, h * 0.36), g.arc(w / 2, h * 0.36, r, Math.PI, 0), g.lineTo(w / 2 + r, h), g.fill(); };
      arch(w * 0.42, '#ebe8e1'), arch(w * 0.35, '#1f262d'), (g.fillStyle = '#b9b3a7'), g.fillRect(w * 0.15, h * 0.4, w * 0.7, h * 0.05), (g.fillStyle = '#6b3a2c'), g.fillRect(w * 0.17, h * 0.62, w * 0.66, h * 0.1), (g.fillStyle = '#8b9296'); for (const x of [0.33, 0.5, 0.67]) g.fillRect(w * x - 1, h * 0.17, 2.5, h * 0.83);
    }],
    'kifait sign': [560, 60, (g, w, h) => { ground(g, w, h, '#a9a398'), (g.fillStyle = '#dc4a22'), g.fillRect(8, 6, 48, 48), disc(g, 32, 30, 13, '#f3a12c'), says(g, 'ΣΚΛΑΒΕΝΙΤΗΣ', w * 0.55, h * 0.54, w * 0.84, 'plain', 50, '#fbfaf6'); }],
  },
  street: [['clear', 'S', 5.2, 11.3, 2, 'tree'], ...[24, 28, 35, 38.4].map((u) => ['mulberry', 'S', u, 5.6, 0.45]), ...[13.9, 20.8, 31.2].map((u) => ['cypress', 'S', u, 1.4, 0.45]), ['bush', 'S', 41, 5, 1.2], ['bush', 'S', 43, 5, 1]],
};

const LILAC = 0x8f96b4;
const hondosRing = [[-18.8, 39.5, 1], [-7, 27, 0], [2, 34.9, 2], [3.4, 36, 2], [1.2, 38.5, 2], [5.3, 41.5, 0], [1.1, 47.1, 0], [3.3, 48.7, 2], [-1.5, 54.3, 0]];
const hondos = {
  name: 'kifisias-aitolias hondos', at: AT, seed: 13644, levels: 6, gf: 6.4, fh: 3.2, back: 0, first: 9, paint: LILAC, slab: [0.2, LILAC], ring: hondosRing,
  frames: { Q: { wall: 0 } },
  storeys: { 0: [[len(hondosRing, 0), 'blind']] },
  plain: [['Q', 0, null, -0.8, 6.4, 0, 0xc2bdb4]],
  panes: [['Q', 0.95, 2.7, 0.3, 2.8, 0.05, SHOP, CLOTHES], ['Q', 4.9, 8.6, 0, 2.75, 0.05, BIG, SMALL, 3], ['Q', 13.3, 16.5, 0, 3.1, 0.05, BIG, OFFICE, 3], ['Q', 13.3, 16.5, 4.2, 5.4, 0.05, BIG, OFFICE, 2]],
  boxes: [['Q', 0, 17.2, 5.5, 6.5, 0, 0.6, 0xc6c1b7], ['Q', 12.6, 17.2, 3.2, 4, 0, 0.8, 0xc9c8c4], ['Q', 0, 0.8, -0.8, 5.5, 0, 0.2, 0xb4b0a8], ['Q', 12.4, 13, -0.8, 5.5, 0, 0.2, 0xc3c0b8], ['Q', 16.6, 17.2, -0.8, 5.5, 0, 0.2, 0xc3c0b8], ['Q', 4, 9.3, 2.85, 3.55, 0, 0.42, 0xddd2bf],
    ...[[0, 0.4], [3.9, 4.35], [8.15, 8.6], [12.4, 12.85], [16.7, 17.2]].map(([a, b]) => ['Q', a, b, 6.5, 22.4, 0, 0.3, LILAC]), ['Q', 0, 17.2, 22.3, 23.3, -0.3, 0.3, 0x9aa0ba]],
  cloths: [['Q', 0.7, 12.5, 5.45, 0.9, 0.4, 0xb9b0a0]],
  boards: [...[0, 1, 2, 3, 4].flatMap((k) => [[0.4, 3.9], [4.35, 8.15], [8.6, 12.4], [12.85, 16.7]].map(([a, b]) => ['Q', a, b, 6.5 + 3.16 * k, 9.66 + 3.16 * k, 0.06, 'kifait sky'])),
    ['Q', 1, 12.3, 3.6, 4.95, 0.08, 'kifait posters', 0.15], ['Q', 4.02, 9.28, 2.87, 3.53, 0.46, 'kifait hondos', 0.6], ['Q', 2.85, 4.6, 0, 2.8, 0.07, 'kifait frame', 0.1], ['Q', 8.85, 12.3, 0, 2.9, 0.07, 'kifait dior', 0.2], ['Q', 13.8, 16.5, 3.22, 3.98, 0.84, 'kifait regus', 0.5]],
  pictures: {
    'kifait sky': [150, 126, blue(4, 2)],
    'kifait posters': [680, 81, (g, w, h) => {
      ground(g, w, h, '#b9b3aa'), (g.fillStyle = '#6e3a2e'), g.fillRect(0, 0, w * 0.3, h), (g.fillStyle = '#a5533c'), g.fillRect(w * 0.12, h * 0.1, w * 0.07, h * 0.9), g.fillRect(w * 0.22, h * 0.2, w * 0.05, h * 0.8), (g.fillStyle = '#4a2f22'), g.fillRect(w * 0.33, 0, w * 0.31, h);
      for (let k = 0; k < 9; k++) disc(g, w * (0.35 + 0.018 * k), h * (0.4 + 0.25 * (k % 3)), 8, k % 2 ? '#b98a4a' : '#7a5230'); says(g, 'DIOR', w * 0.58, h * 0.5, w * 0.1, 'slab', 26, '#e9dcc6');
      (g.fillStyle = '#ead9da'), g.fillRect(w * 0.67, 0, w * 0.33, h), (g.fillStyle = '#c98d78'), g.fillRect(w * 0.68, h * 0.15, w * 0.05, h * 0.6), disc(g, w * 0.975, h * 0.2, 11, '#1d2c6b'), (g.fillStyle = '#7b7f96'); for (const y of [0.2, 0.42, 0.64]) g.fillRect(w * 0.78, h * y, w * 0.12, 6);
    }],
    'kifait hondos': [526, 66, (g, w, h) => { ground(g, w, h, '#e3d8c6'), says(g, 'Hondos Center', w / 2, h * 0.54, w * 0.86, 'slab', 52, '#a3243a'); }],
    'kifait frame': [140, 224, (g, w, h) => { ground(g, w, h, '#17171a'), (g.strokeStyle = '#8d8a86'), (g.lineWidth = 2), g.strokeRect(9, 9, w - 18, h - 18), (g.fillStyle = '#57504d'), g.fillRect(w * 0.18, h * 0.16, w * 0.64, h * 0.74); }],
    'kifait dior': [345, 290, (g, w, h) => {
      ground(g, w, h, '#121214'), (g.fillStyle = '#ddd6cf'), g.fillRect(w * 0.05, h * 0.14, w * 0.42, h * 0.76), (g.fillStyle = '#b9c4dc'), g.fillRect(w * 0.1, h * 0.17, w * 0.32, h * 0.62), says(g, '20%', w * 0.26, h * 0.32, w * 0.26, 'plain', 42, '#7a2b8c'), says(g, 'bonus', w * 0.26, h * 0.53, w * 0.26, 'plain', 32, '#4a5160');
      (g.fillStyle = '#3f3a33'), g.fillRect(w * 0.56, h * 0.14, w * 0.38, h * 0.76), (g.fillStyle = '#b08a45'), g.fillRect(w * 0.62, h * 0.45, w * 0.12, h * 0.25), g.fillRect(w * 0.78, h * 0.35, w * 0.1, h * 0.35), says(g, 'DIOR', w * 0.75, h * 0.075, w * 0.3, 'slab', 24, '#efeae0');
    }],
    'kifait regus': [270, 76, (g, w, h) => { ground(g, w, h, '#2c2e33'), says(g, 'Regus', w * 0.36, h * 0.56, w * 0.55, 'plain', 48, '#f3f2ef'), (g.fillStyle = '#c94a45'), g.fillRect(w * 0.33, h * 0.08, 9, 9), (g.fillStyle = '#b9bac0'), g.fillRect(w * 0.7, h * 0.42, w * 0.18, 5), g.fillRect(w * 0.7, h * 0.58, w * 0.22, 5); }],
  },
  street: [['bush', 'Q', 3, 1.8, 0.7], ['bush', 'Q', 12.6, 1.9, 1], ['bush', 'Q', 16.6, 1.9, 1]],
  glows: [['Q', 6.8, 1.5, 3.4, 3.4, 2, 1.2]],
};

export const PORTRAITS = { '27_21': { 13631: island, 30239: beneth, 5190: home, 5942: market, 13644: hondos } };
