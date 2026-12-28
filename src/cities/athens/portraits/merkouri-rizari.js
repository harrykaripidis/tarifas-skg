// Σπύρου Μερκούρη with Ριζάρη and Καλλιμάχου. Measured on Mapillary 518970840032234, 601011134830974, 135379345808782, 1753603601704701 (May 2022), 722425632233347, 751017699409717, 358128499540672, 405865924886866 (February 2022)
// and 945235639686108, 477750297223819, 1099390297564982, 1348617225565735 (November 2021). The photos lie up to 3 m off the map, differently for each: every front was moved by its own corner.
import { BIG, DOOR, PHARMACY, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [1123, 443];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const slats = (g, x, y, w, h, col, dark, step = 7) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 3; k < y + h; k += step) g.fillRect(x, k, w, 1.8); };
/** Strokes that look like writing and say nothing. */
const strokes = (g, x, y, w, h, col, rows, seed) => { const r = dice(seed); g.fillStyle = col; for (let k = 0; k < rows; k++) for (let a = x; a < x + w * (0.7 + 0.3 * r()); ) { const b = 3 + 7 * r(); g.fillRect(a, y + (h * k) / rows, b, (h / rows) * 0.5), (a += b + 3); } };
const scrawl = (g, x, y, w, h, col, seed, n = 9) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = Math.max(2, h * 0.07)), (g.lineJoin = 'round'), g.beginPath(); for (let k = 0; k < n; k++) { const a = x + (w * k) / n; g.moveTo(a, y + h * r()), g.quadraticCurveTo(a + (w / n) * 1.3 * r(), y + h * r(), a + w / n, y + h * r()), g.lineTo(a + (w / n) * 0.4, y + h * r()); } g.stroke(); };

const shutter = (col, dark, frame) => (g, w, h) => { ground(g, w, h, frame), slats(g, w * 0.08, h * 0.06, w * 0.84, h * 0.88, col, dark); };
const barred = (g, w, h) => { ground(g, w, h, '#c9c5bb'), (g.fillStyle = '#23262a'), g.fillRect(w * 0.07, h * 0.07, w * 0.86, h * 0.86), (g.fillStyle = '#77756f'); for (let k = 1; k < 12; k++) g.fillRect(w * (0.07 + 0.072 * k), h * 0.05, 2, h * 0.9); g.fillRect(0, h * 0.3, w, 2), g.fillRect(0, h * 0.7, w, 2); };
const sash = (g, w, h) => { ground(g, w, h, '#d9d7d0'); for (const x of [0.07, 0.53]) shade(g, w * x, h * 0.07, w * 0.4, h * 0.86, '#5b666b', '#22282c'); };
const street = (a, b) => plate(150, 72, '#24477f', [['ΟΔΟΣ', 0.2, 'plain', 13, '#e8ecf2'], [a, 0.5, 'plain', 20, '#f2f4f7'], [b, 0.8, 'plain', 14, '#e8ecf2']]);

const GREEN = '#249a50';
const vape = (logo, left, right) => (g, w, h) => {
  ground(g, w, h, GREEN), (g.fillStyle = '#eef3ee'), g.beginPath(), g.ellipse(w * logo, h * 0.52, h * 1.55, h * 0.46, -0.05, 0, 7), g.fill(), (g.fillStyle = '#1c8544'), g.beginPath(), g.ellipse(w * logo, h * 0.52, h * 1.42, h * 0.37, -0.05, 0, 7), g.fill();
  (g.fillStyle = '#f3f6f1'), g.fillRect(w * logo - h * 1.22, h * 0.3, h * 2.44, h * 0.46), says(g, 'VapeLand', w * logo - h * 0.14, h * 0.54, h * 2, 'plain', h * 0.38, '#27352c', 800), says(g, '.gr', w * logo + h * 1.04, h * 0.6, h * 0.4, 'plain', h * 0.22, '#249a50');
  for (const [k, t] of ['ο κόσμος του', 'ηλεκτρονικού', 'τσιγάρου'].entries()) says(g, t, w * left, h * (0.22 + 0.28 * k), h * 1.9, 'plain', h * 0.21, '#eaf5ec');
  says(g, 'Ordinary shops', w * right, h * 0.34, h * 1.8, 'plain', h * 0.19, '#eaf5ec'), says(g, 'Extraordinary brands', w * right, h * 0.64, h * 1.8, 'plain', h * 0.19, '#eaf5ec');
};
function mural(g, w, h) { // clouds of vapour on green film
  shade(g, 0, 0, w, h, '#2ba058', '#1b6e3c'); const r = dice(8);
  for (let k = 0; k < 26; k++) (g.fillStyle = `rgba(${k % 2 ? '150,215,170' : '20,80,45'},.13)`), g.beginPath(), g.ellipse(w * r(), h * (0.35 + 0.5 * r()), 30 + 50 * r(), 8 + 16 * r(), 0, 0, 7), g.fill();
  (g.fillStyle = '#15211b'), g.beginPath(), g.arc(w * 0.83, h * 0.5, w * 0.065, Math.PI, 0), g.lineTo(w * 0.895, h), g.lineTo(w * 0.765, h), g.fill();
}
function grille(g, w, h) { ground(g, w, h, '#8a9792'), shade(g, 6, 6, w - 12, h - 12, '#2c3a36', '#161d1c'), (g.strokeStyle = 'rgba(165,178,172,.45)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 9) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); (g.fillStyle = '#dfe6e2'), g.fillRect(w * 0.2, h * 0.6, 22, 28); }
function flasks(g, w, h) { ground(g, w, h, '#d6dad6'), shade(g, 6, 6, w - 12, h - 12, '#4b625c', '#1c2826'); const r = dice(3); (g.fillStyle = '#dfe9e4'); for (let k = 0; k < 13; k++) { const b = 10 + 12 * r(), y = h * (0.62 + 0.1 * r()); g.fillRect(w * (0.05 + 0.068 * k), y, b, h * 0.9 - y); } g.fillRect(w * 0.55, 0, 5, h), (g.fillStyle = 'rgba(120,200,150,.35)'), g.fillRect(6, h * 0.89, w - 12, h * 0.08); }
function brands(g, w, h) { ground(g, w, h, '#eceff0'); for (let k = 0; k < 5; k++) (g.fillStyle = ['#3a62a0', '#8a4a9a', '#2f2f35', '#a5434a', '#3a8a5a'][k]), g.beginPath(), g.ellipse(w / 2, h * (0.2 + 0.15 * k), w * 0.3, h * 0.028, 0, 0, 7), g.fill(); }
function posters(g, w, h) {
  ground(g, w, h, '#b8bbb8'), (g.fillStyle = '#1f2428'), g.fillRect(4, 0, w - 8, h * 0.98), (g.fillStyle = '#eceeed'), g.fillRect(6, h * 0.12, w - 12, h * 0.26), strokes(g, 14, h * 0.15, w * 0.8, h * 0.2, '#4a5470', 3, 5);
  (g.fillStyle = '#c93b3b'), g.fillRect(12, h * 0.15, 10, 14); const r = dice(9);
  for (let k = 0; k < 8; k++) { const x = 8 + ((w - 16) / 4) * (k % 4), y = h * (0.5 + 0.2 * (k >> 2)); (g.fillStyle = ['#d8a83a', '#c8602f', '#d7a9bb', '#e5e2dc'][(k * 3) % 4]), g.fillRect(x, y, w * 0.2, h * 0.17), strokes(g, x + 4, y + 5, w * 0.13, h * 0.13, '#3a3340', 3, 11 + k); }
}
function patched(g, w, h) { ground(g, w, h, '#d8d6cd'); (g.fillStyle = '#a5a68f'); for (let k = 0; k < 6; k++) g.fillRect(w * 0.12, h * (0.05 + 0.155 * k), w * 0.76, h * 0.115); }
function tagged(g, w, h) { ground(g, w, h, '#dfe0dc'), slats(g, 4, h * 0.2, w - 8, h * 0.8, '#6d6a66', '#4c4946'), strokes(g, w * 0.1, h * 0.05, w * 0.8, h * 0.12, '#4c5665', 2, 21), scrawl(g, w * 0.08, h * 0.45, w * 0.8, h * 0.3, '#b23a3c', 6), scrawl(g, w * 0.1, h * 0.5, w * 0.8, h * 0.3, '#d9d2cc', 13); }
function purple(g, w, h) { ground(g, w, h, '#e4e1e6'), shade(g, 5, h * 0.2, w - 10, h * 0.78, '#50505c', '#1f2127'), (g.fillStyle = '#6a3a8c'), g.fillRect(0, 0, w, h * 0.2), strokes(g, w * 0.12, h * 0.05, w * 0.7, h * 0.12, '#eadff0', 2, 31), (g.fillStyle = '#e9e4ec'), g.fillRect(w * 0.5, h * 0.2, 5, h * 0.8); }
const poster = (g, w, h) => { ground(g, w, h, '#e6d5e2'), (g.strokeStyle = '#8c4a90'), (g.lineWidth = 5), g.strokeRect(3, 3, w - 6, h - 6), strokes(g, w * 0.18, h * 0.14, w * 0.6, h * 0.7, '#8c4a90', 6, 41); };

const PALE = 0xe2ded4;
const vapeland = {
  name: 'merkouri vapeland', at: AT, seed: 38, levels: 6, gf: 3.95, fh: 3.05, back: 1, first: 1, sun: true, paint: PALE, slab: [0.22, 0xcfcdc5], flats: { rail: 'bars', iron: 0x7f8894, cloth: false, stripes: false },
  ring: [[-37.5, 25.4, 1], [-30.2, 22.1, 1], [-12.6, 24.7, 1], [-15.2, 46.5, 0], [-28.1, 44.3, 2], [-27.5, 38.7, 0]],
  frames: { L: { wall: 0 }, K: { wall: 1 }, V: { wall: 2 } },
  storeys: { 0: [[7.97, 'flats']], 1: [[8.7, 'flats'], [17.8, 'blind']], 2: [[3, 'blind'], [18.2, 'flats'], [22.02, 'blind']] },
  plain: [['L', 0, null, -0.8, 3.95, 0, PALE], ['K', 0, null, -0.8, 3.95, 0, 0xcfccc2], ['V', 0, 15.4, -0.8, 3.95, 0, 0xbfbcb3, 0.4], ['V', 15.4, null, -0.8, 3.95, 0, 0xd7dad6]],
  panes: [['V', 9.2, 10.8, 0, 2.7, 0.05, DOOR], ['L', 1, 3.4, 0.2, 2.6, 0.05, SHOP, SMALL], ['L', 4.4, 6.8, 0.2, 2.6, 0.05, SHOP, SMALL],
    ...[0, 1, 2, 3].flatMap((k) => [['V', 0.2, 3, 3.95 + 3.05 * k, 6.98 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['V', 18.4, 21.2, 3.95 + 3.05 * k, 6.98 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['K', 9, 11.9, 3.95 + 3.05 * k, 6.98 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['K', 12.8, 15.8, 3.95 + 3.05 * k, 6.98 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [['V', 14.8, 22.1, 2.6, 3.6, 0, 0.16, 0x249a50], ['K', -0.1, 13.1, 2.6, 3.6, 0, 0.16, 0x249a50], ['V', 0, 22.02, 16, 16.2, 0, 0.45, 0xcfcdc5], ['K', 0, 17.8, 16.01, 16.19, 0, 0.45, 0xcfcdc5]],
  rails: [['V', 0.2, 21.9, 16.2, 0.95, 0.35, 'bars', 0x8d949c], ['K', 0.2, 17.6, 16.2, 0.95, 0.35, 'bars', 0x8d949c]],
  cloths: [['V', 3.2, 6.6, 12.95, 1.6, 1.3, 0xb5813f], ['V', 3.2, 6.6, 9.9, 1.6, 1, 0xb98848], ['V', 6.4, 12.4, 6.85, 1.6, 0.9, 0xb0793c], ['V', 12.7, 17.8, 6.85, 1.6, 1, 0xb58344], ['V', 6.8, 12.6, 16, 1.5, 0.4, 0x7d6257]],
  boards: [['V', 14.85, 22, 2.62, 3.58, 0.19, 'vape', 0.7], ['K', 0, 13, 2.62, 3.58, 0.19, 'vape long', 0.6], ['K', 5, 13, 0, 2.6, 0.06, 'mural', 0.1], ['K', 0.6, 2.7, 0.3, 2.5, 0.06, 'flasks', 0.25], ['K', 2.8, 4.9, 0.3, 2.5, 0.06, 'flasks', 0.25],
    ['V', 15.6, 17.9, 0.05, 2.6, 0.06, 'grille', 0.1], ['V', 18.4, 21.2, 0.2, 2.6, 0.06, 'flasks', 0.35], ['V', 21.35, 21.95, 0.1, 2.6, 0.06, 'brands'], ['V', 13.65, 15.4, 0.1, 2.6, 0.05, 'patched'], ['V', 11.8, 13.6, 0.1, 2.9, 0.06, 'posters', 0.1],
    ['V', 2.1, 4.8, 0, 3, 0.06, 'tagged'], ['V', 5.1, 6.9, 0, 3, 0.06, 'purple', 0.15], ['V', 7.2, 8.3, 0.9, 2.6, 0.06, 'poster']],
  pictures: { vape: [700, 94, vape(0.5, 0.13, 0.86)], 'vape long': [700, 52, vape(0.5, 0.1, 0.92)], mural: [480, 156, mural], flasks: [250, 220, flasks], grille: [200, 220, grille], brands: [50, 200, brands], patched: [120, 170, patched], posters: [190, 290, posters], tagged: [230, 256, tagged], purple: [180, 300, purple], poster: [90, 140, poster] },
  glows: [['V', 19.8, 1.2, 3, 2.6, 1.8, 1.2], ['K', 3, 1.2, 3, 2.6, 1.8, 1.2]],
  street: [['clear', 'V', 11, 2.5, 13, 'tree'], ['mulberry', 'V', 7.3, 2.4, 0.95], ['mulberry', 'V', 11.4, 2.4, 0.9], ['mulberry', 'V', 15.6, 2.4, 0.85], ['cabinet', 'V', 5.7, 2.3], ['bush', 'K', 2, 2.2, 1], ['bush', 'K', 4.2, 2.3, 1.2], ['bush', 'K', 9.6, 2.2, 1.1]],
};

const LIME = 0xbfbcb4;
function graffiti(g, w, h) { ground(g, w, h, '#bfbcb4'); (g.fillStyle = '#c6c3bc'), g.fillRect(w * 0.55, 6, w * 0.4, h * 0.3), scrawl(g, 8, h * 0.08, w * 0.6, h * 0.36, '#26262a', 5, 6), scrawl(g, 14, h * 0.55, w * 0.55, h * 0.26, '#26262a', 23, 5), scrawl(g, w * 0.68, h * 0.62, w * 0.28, h * 0.22, '#4b9a66', 7, 6); }
function hall(g, w, h) { // the door of number 36 in its surround of pale marble
  ground(g, w, h, '#cfcdc6'), (g.fillStyle = '#bdbab2'), g.fillRect(w * 0.1, h * 0.1, w * 0.8, h * 0.9), (g.fillStyle = '#c6c4bd'), g.fillRect(w * 0.12, h * 0.12, w * 0.76, h * 0.88);
  shade(g, w * 0.24, h * 0.3, w * 0.45, h * 0.7, '#3a4144', '#1c2022'), (g.fillStyle = '#aeb0ad'), g.fillRect(w * 0.24, h * 0.3, w * 0.45, 4), g.fillRect(w * 0.455, h * 0.3, 5, h * 0.7), g.fillRect(w * 0.24, h * 0.84, w * 0.45, 3);
  for (const x of [0.17, 0.79]) (g.fillStyle = '#2a2826'), g.fillRect(w * x, h * 0.32, 9, 18), (g.fillStyle = '#9c6a3a'), g.fillRect(w * x - 5, h * 0.46, 22, 14), g.fillRect(w * x - 5, h * 0.54, 22, 14);
}
const grey = {
  name: 'merkouri grey', at: AT, seed: 28331, levels: 6, gf: 4.4, fh: 3.1, back: 1, first: 1, sun: true, paint: LIME, slab: [0.36, 0xc3bfb5], flats: { rail: 'ornate', iron: 0x85837d, cloth: 0xb9b2a4, stripes: false },
  ring: [[9.2, -0.4, 1], [10.8, -13.7, 0], [30, -11.5, 2], [28.4, 1.8, 0]],
  frames: { G: { wall: 0 } },
  storeys: { 0: [[0.7, 'blind'], [5.2, 'flats'], [8.6, 'blind'], [13.39, 'flats', { iron: 0x4a4541 }]] },
  plain: [['G', 0, null, -0.8, 4.4, 0, LIME, 0.6]],
  panes: [0, 1, 2, 3].map((k) => ['G', 5.4, 8.4, 4.4 + 3.1 * k, 7.48 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1]),
  boxes: [['G', 0, 13.39, -0.8, 0.75, 0, 0.05, 0x9d9c98], ['G', 2, 4.2, 0.72, 0.88, 0, 0.3, 0xc3bfb5], ['G', 10.1, 12.3, 0.72, 0.88, 0, 0.3, 0xc3bfb5], ['G', 0.2, 13.39, 16.78, 17.1, 0, 1.2, 0xc3bfb5]],
  rails: [['G', 2, 4.2, 0.88, 0.75, 0.27, 'ornate', 0x6f6d68], ['G', 10.1, 12.3, 0.88, 0.75, 0.27, 'ornate', 0x6f6d68], ['G', 0.3, 13.3, 17.1, 0.9, 1.1, 'ornate', 0x6f6d68]],
  cloths: [['G', 8.9, 13.2, 7.2, 1.7, 1.8, 0xc2b19b], ['G', 0.9, 5, 7.2, 1.3, 0.3, 0x74736c], ['G', 0.9, 5, 10.3, 1.4, 0.4, 0x3c4654], ['G', 8.9, 13.2, 10.3, 1.4, 0.4, 0x3a4660], ['G', 0.9, 5, 13.4, 1.4, 0.5, 0xc5c1b7], ['G', 8.9, 13.2, 13.4, 1.4, 0.4, 0x34466a], ['G', 0.9, 11, 19.6, 1.5, 0.4, 0xa89a8c]],
  boards: [['G', 0.15, 2, 0.9, 2.6, 0.06, 'graffiti'], ['G', 2.3, 3.9, 0.88, 3.05, 0.06, 'shut'], ['G', 10.4, 12, 0.88, 3.05, 0.06, 'shut'], ['G', 4.95, 8.8, 0, 3.4, 0.07, 'hall', 0.06]],
  pictures: { graffiti: [200, 184, graffiti], shut: [120, 160, shutter('#bfbab0', '#94908a', '#a7a49c')], hall: [385, 340, hall] },
  street: [['clear', 'G', 6.7, 3, 8, 'tree'], ['mulberry', 'G', 8.9, 3.2, 0.85], ['mulberry', 'G', 13, 3.2, 0.8], ...[0.9, 2.4, 3.9, 5.4].map((u) => ['bollard', 'G', u, 3.7])],
};

const SAND = 0xd3c1a8, SANDS = '#d3c1a8';
/** Clay blocks with a hole each, laid by turns upright and flat. */
function lattice(g, w, h) { ground(g, w, h, '#3b3630'); const s = w / 9; for (let r = 0; r * s < h; r++) for (let k = 0; k < 9; k++) { (g.fillStyle = '#d6cdbd'); if ((k + r) % 2) g.fillRect(k * s, r * s + s * 0.12, s, s * 0.32), g.fillRect(k * s, r * s + s * 0.62, s, s * 0.26); else g.fillRect(k * s + s * 0.06, r * s - s * 0.1, s * 0.3, s * 1.2), g.fillRect(k * s + s * 0.62, r * s - s * 0.1, s * 0.3, s * 1.2); } }
function glazed(g, w, h) { // number 34: brown metal, the glass nearly two storeys high
  ground(g, w, h, '#8a5f38'); const X = [0.02, 0.33, 0.66, 0.98], Y = [0.02, 0.2, 0.47, 0.98];
  for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) shade(g, w * X[a] + 4, h * Y[b] + 4, w * (X[a + 1] - X[a]) - 8, h * (Y[b + 1] - Y[b]) - 8, b ? '#4d5557' : '#6a7376', '#20262a');
  (g.fillStyle = '#8a5f38'), g.fillRect(0, h * 0.74, w * 0.33, h * 0.26), (g.fillStyle = '#e8e6e0'), g.fillRect(w * 0.72, h * 0.62, 18, 24), (g.fillStyle = '#c9a15e'), g.fillRect(w * 0.4, h * 0.66, 4, 40);
}
const niche = (glass) => (g, w, h) => { ground(g, w, h, '#a9977f'), (g.fillStyle = '#c2af95'), g.fillRect(w * 0.06, h * 0.1, w * 0.88, h * 0.9), (g.fillStyle = 'rgba(60,45,35,.35)'), g.fillRect(0, 0, w, h * 0.12), g.fillRect(0, 0, w * 0.06, h); if (glass) (g.fillStyle = '#e2ded4'), g.fillRect(w * 0.36, h * 0.2, w * 0.46, h * 0.8), shade(g, w * 0.4, h * 0.23, w * 0.17, h * 0.77, '#59646a', '#262c31'), shade(g, w * 0.61, h * 0.23, w * 0.17, h * 0.77, '#59646a', '#262c31'); else slats(g, w * 0.36, h * 0.2, w * 0.44, h * 0.8, '#54392f', '#3a2620'); };
const cellar = (g, w, h) => { ground(g, w, h, '#b7a48b'), (g.fillStyle = '#201d1c'), g.fillRect(4, 4, w - 8, h - 8), (g.strokeStyle = '#8b8276'), (g.lineWidth = 1.5), g.beginPath(); for (let x = 0; x < w; x += 24) g.moveTo(x, 4), g.lineTo(x + 24, h - 4), g.moveTo(x + 24, 4), g.lineTo(x, h - 4); g.stroke(); };
const AMBER = 0xd19a45;
const sand = {
  name: 'merkouri lattice', at: AT, seed: 28336, levels: 6, gf: 5.2, fh: 3.1, back: 1, first: 1, sun: true, paint: SAND, slab: [0.4, 0xd8d2c4], flats: { rail: 'bars', iron: 0x37322f, cloth: AMBER, stripes: false },
  ring: [[24.5, 16.2, 1], [7.6, 14.3, 1], [9.2, -0.4, 0], [21.2, 0.9, 2], [20.7, 5.3, 2], [25.7, 5.9, 0]],
  frames: { R: { wall: 0 }, W: { wall: 1 } },
  storeys: { 0: [[17, 'flats']], 1: [[14.78, 'flats']] },
  plain: [['W', 0, null, -0.8, 5.2, 0, SAND], ['R', 0, null, -0.8, 5.2, 0, 0xc9b79e, 0.25]],
  boxes: [['W', 4.85, 5.1, -0.8, 4.95, 0, 0.14, 0xdccdb6], ['W', 8.2, 8.5, -0.8, 4.95, 0, 0.14, 0xdccdb6], ['W', 5.1, 8.2, 4.5, 4.95, 0, 0.14, 0xdccdb6], ['W', 0, 14.78, -0.8, 0.2, 0, 0.05, 0xb5a893], ['R', 10.5, 11.5, 3.4, 4.1, 0, 0.4, 0xd5d3cc], ['R', 7.4, 8.4, 0.6, 1.3, 0.05, 0.4, 0xd5d3cc],
    ['W', 0, 14.78, 17.3, 17.62, 0, 1.3, 0xd8d2c4], ['R', 0, 17, 17.31, 17.61, 0, 1.3, 0xd8d2c4]],
  rails: [['W', 0.3, 2.95, 2.55, 0.85, 0.08, 'bars', 0x37322f], ['W', 10.4, 13.2, 2.55, 0.85, 0.08, 'bars', 0x37322f], ['W', 0.1, 14.7, 17.62, 0.85, 1.2, 'bars', 0x37322f], ['R', 0.1, 16.9, 17.62, 0.85, 1.2, 'bars', 0x37322f]],
  cloths: [['W', 7, 14.5, 8.1, 1.7, 0.8, 0xdb9a3a], ['W', 0.3, 7, 14.3, 1.7, 0.6, AMBER], ['W', 7.2, 14.5, 14.3, 1.7, 0.7, 0xd6a14e], ['W', 0.3, 14.5, 11.2, 1.4, 0.3, 0xb98a5c], ['R', 0.3, 5.6, 8.1, 1.4, 0.4, 0xc9b9a0], ['R', 0.3, 5.8, 11.2, 1.7, 0.6, 0xd89a40], ['R', 11.5, 16.7, 11.2, 1.7, 0.7, 0x8c3f3c], ['R', 0.3, 16.7, 14.3, 1.7, 0.6, 0xd9a23a], ['W', 1.5, 13, 20.6, 1.6, 0.4, 0xd6cdbb]],
  boards: [['W', 3.3, 4.83, 0.2, 4.95, 0.06, 'lattice'], ['W', 8.52, 10.05, 0.2, 4.95, 0.06, 'lattice'], ['W', 5.12, 8.18, 0, 4.48, 0.06, 'glazed', 0.12], ['W', 0.3, 2.95, 2.55, 4.95, 0.05, 'niche'], ['W', 10.4, 13.2, 2.55, 4.95, 0.05, 'niche glass'], ['W', 0.9, 2.1, 0.4, 1.55, 0.06, 'dark'], ['W', 11.2, 12.4, 0.4, 1.55, 0.06, 'dark'], ['W', 13.5, 14.5, 3.2, 3.68, 0.06, 'plate'],
    ['R', 1.8, 3.5, 2.6, 4.4, 0.06, 'blind'], ['R', 5.9, 7.5, 2.9, 4.3, 0.06, 'sash'], ['R', 12.4, 13.9, 2.7, 4.3, 0.06, 'sash'], ['R', 8.8, 10, 2.5, 4.4, 0.06, 'lattice low'], ['R', 1, 2.8, 0.3, 1.3, 0.06, 'cellar'], ['R', 5.3, 8.7, 0.3, 1.4, 0.05, 'cellar'], ['R', 15.4, 16.8, 0.4, 1.4, 0.06, 'cellar'], ['R', 0.1, 0.8, 0.4, 2, 0.05, 'tag']],
  pictures: { sash: [140, 130, sash], lattice: [153, 475, lattice], 'lattice low': [120, 190, lattice], glazed: [306, 440, glazed], niche: [230, 210, niche(false)], 'niche glass': [240, 210, niche(true)], dark: [110, 105, shutter('#4c3730', '#33241f', '#b7a48b')], blind: [150, 160, shutter('#b19c85', '#8e7a66', '#c9b8a0')], cellar: [190, 100, cellar], plate: street('ΣΠΥΡΟΥ', 'ΜΕΡΚΟΥΡΗ'), tag: [70, 160, (g, w, h) => { ground(g, w, h, SANDS), scrawl(g, 6, 8, w - 14, h * 0.35, '#2c2a2b', 3, 3), scrawl(g, 6, h * 0.6, w - 14, h * 0.25, '#2c2a2b', 8, 4); }] },
  glows: [['W', 6.6, 1.2, 3, 2.2, 1.8, 0.8]],
  street: [['clear', 'W', 7.4, 3, 8, 'tree'], ['clear', 'R', 8.5, 2.2, 8, 'tree'], ['mulberry', 'W', 4.4, 3.2, 0.85], ['mulberry', 'W', 10.6, 3.2, 0.9], ['orange', 'R', 5.5, 2.2, 0.9], ['orange', 'R', 11.3, 2.2, 1.1], ['orange', 'R', 15.8, 2.2, 1.1], ...[7, 8.6, 13].map((u) => ['bollard', 'W', u, 3.7])],
};

function lizard(g, w, h) { ground(g, w, h, '#c4511f'); g.save(), g.rotate(-0.06); for (let r = 0; r < 7; r++) for (let k = 0; k < 3; k++) says(g, k % 2 ? 'TATTOO' : 'LIZARD', w * (0.1 + 0.42 * k + 0.12 * (r % 2)), h * (0.1 + 0.15 * r), w * 0.38, 'plain', h * 0.07, r % 2 ? '#8f3a17' : '#6f2c12'); g.restore(), (g.fillStyle = '#dcd8d0'), g.fillRect(0, h * 0.2, w, 7), g.fillRect(0, 0, w, 6), g.fillRect(0, 0, 6, h), g.fillRect(w - 6, 0, 6, h), g.fillRect(0, h - 6, w, 6); }
const tattoo = (name) => (g, w, h) => { // red steel furniture behind dark glass
  ground(g, w, h, '#16181a'), shade(g, 6, 6, w - 12, h - 12, '#3b4543', '#15191a'), (g.fillStyle = '#b8401c'); if (name) g.fillRect(w * 0.7, h * 0.36, w * 0.16, h * 0.56); else g.fillRect(w * 0.12, h * 0.76, w * 0.74, h * 0.16);
  (g.fillStyle = 'rgba(215,225,220,.12)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.4, 0), g.lineTo(w * 0.6, 0), g.lineTo(w * 0.3, h), g.fill(); if (name) says(g, 'TATTOO', w * 0.36, h * 0.13, w * 0.5, 'slab', h * 0.06, '#aeb8b2'), says(g, 'LIZARD', w * 0.36, h * 0.2, w * 0.5, 'slab', h * 0.06, '#aeb8b2');
};
function organic(g, w, h) { ground(g, w, h, '#ecebe6'), scrawl(g, w * 0.12, h * 0.18, w * 0.72, h * 0.36, '#2b4f9e', 15, 4), (g.fillStyle = '#b13a4a'), g.fillRect(w * 0.12, h * 0.6, w * 0.76, 3), strokes(g, w * 0.14, h * 0.7, w * 0.7, h * 0.24, '#a03a48', 1, 19); }
const pink = (g, w, h) => { ground(g, w, h, '#c72a68'), strokes(g, w * 0.14, h * 0.1, w * 0.7, h * 0.36, '#f4dfe7', 1, 4), strokes(g, w * 0.14, h * 0.5, w * 0.7, h * 0.4, '#e9a9c2', 5, 14); };
const BLUE = 0x25479b, CHALK = 0xd8d4ca;
const blue = {
  name: 'merkouri lizard', at: AT, seed: 10219, levels: 5, gf: 5, fh: 2.95, back: 0, first: 1, sun: true, paint: CHALK, slab: [0.24, 0xd5d2c9], flats: { rail: 'bars', iron: 0xd2d0c8, cloth: false, stripes: false },
  ring: [[-17.4, 1.8, 1], [-36.8, 15, 0], [-45.2, 2.9, 2], [-33.8, -5, 2], [-34.8, -7.8, 2], [-31, -10.9, 1], [-28, -7.2, 2], [-20.7, -9.4, 1]],
  frames: { S: { wall: 0 }, Y: { wall: 5 }, E: { wall: 7 } },
  storeys: { 0: [[2.5, 'blind'], [13.3, 'flats'], [16.4, 'blind'], [23.46, 'flats']], 5: [[4.76, 'blind']], 7: [[8.8, 'flats'], [11.67, 'blind']] },
  plain: [['S', 0, null, -0.8, 5, 0, CHALK, 0.3], ['Y', 0, null, -0.8, 5, 0, 0xb5aca6, 0.6], ['E', 0, null, -0.8, 5, 0, 0xbdb8ad]],
  panes: [['E', 2.9, 5.2, 0, 3.1, 0.05, DOOR], ['E', 6.9, 9.3, 0.1, 3.2, 0.05, BIG, PHARMACY], ...[0, 1, 2, 3].map((k) => ['S', 13.5, 16.3, 5 + 2.95 * k, 7.93 + 2.95 * k, 0.04, WINDOW, 0, 1, k + 1])],
  boxes: [['S', 2.6, 13.4, 2.8, 3.02, 0, 1.15, 0xd5d2c9], ['S', 16.62, 17.05, -0.8, 5, 0, 0.12, 0xb8b4aa], ['S', 19.72, 20.15, -0.8, 5, 0, 0.12, 0xb8b4aa], ['S', 16.4, 17.2, 1.2, 2, 0.12, 0.5, 0xd8d6cf],
    ['E', 5.3, 5.75, -0.8, 3.9, 0, 0.12, BLUE], ['E', 5.75, 6.8, -0.8, 0.5, 0, 0.1, BLUE], ['E', 9.35, 10.3, -0.8, 4.2, 0, 0.14, BLUE], ['E', 6.8, 9.35, 3.3, 4.2, 0, 0.1, BLUE], ['E', 2.4, 2.85, -0.8, 5, 0, 0.12, 0xa9a59b],
    ['S', 0, 23.46, 16.6, 16.85, 0, 0.9, 0xd5d2c9], ['E', 0, 11.67, 16.61, 16.84, 0, 0.6, 0xd5d2c9]],
  rails: [['S', 2.65, 13.35, 3.02, 0.95, 1.1, 'bars', 0xd2d0c8], ...[3.6, 7.3, 10.4].map((u) => ['S', u, u + 1.9, 0.2, 0.85, 0.35, 'bars', 0xb9b7b0]), ['S', 16.6, 23.3, 16.85, 0.9, 0.8, 'bars', 0xd2d0c8]],
  cloths: [['S', 2.8, 13, 10.7, 1.7, 1.1, 0xd6d3ca], ['S', 16.7, 23.2, 10.7, 1.7, 1.2, 0xd8d3c6], ['S', 2.8, 13, 13.65, 1.7, 0.6, 0x3c8a6a], ['S', 16.7, 23.2, 13.65, 1.7, 0.6, 0x2f7d5e], ['S', 5, 11, 16.55, 1.3, 0.4, 0x1f4a3b], ['E', 2.2, 8.4, 7.8, 1.4, 0.5, 0x3a7a62], ['E', 3, 8.4, 16.55, 1.4, 0.6, 0xc9c5bb]],
  boards: [...[3.7, 7.4, 10.5].map((u) => ['S', u, u + 1.7, 0.2, 2.5, 0.05, 'sash']), ['S', 13.7, 16.5, 1.2, 4.8, 0.06, 'lizard', 0.12], ['S', 17.1, 19.7, 0.9, 4.8, 0.06, 'glass', 0.12], ['S', 20.2, 23.1, 0.9, 4.8, 0.06, 'glass', 0.12], ['S', 14, 16.5, 0.2, 0.95, 0.05, 'red'], ['S', 18.2, 20.6, 0.15, 0.8, 0.14, 'black'], ...[4.6, 8.4, 11].map((u) => ['S', u, u + 1.2, 3.05, 4.95, 0.05, 'brown']),
    ['E', 0.35, 2.3, 0.2, 3.3, 0.06, 'name', 0.15], ['E', 5.8, 6.75, 0.5, 3.1, 0.06, 'milk'], ['E', 7.3, 9.2, 3.35, 4.3, 0.14, 'organic', 0.4], ['E', 8.4, 9.15, 0.8, 1.9, 0.09, 'pink', 0.1], ['S', 22.2, 23.2, 4.28, 4.76, 0.14, 'plate']],
  pictures: { sash: [140, 130, sash], lizard: [290, 370, lizard], glass: [220, 310, tattoo(false)], name: [195, 310, tattoo(true)], organic: [200, 100, organic], pink: [80, 116, pink], brown: [90, 145, shutter('#6a4a3d', '#4a322a', '#cfcac0')], milk: plate(80, 200, '#b9c0c0', []), red: [230, 70, (g, w, h) => { ground(g, w, h, '#c5c1b7'), scrawl(g, 8, 10, w - 30, h - 24, '#a5423f', 9, 6); }], black: [220, 60, (g, w, h) => { ground(g, w, h, '#c0bcb2'), scrawl(g, 8, 8, w - 30, h - 22, '#2b2a2c', 12, 9); }], plate: street('ΚΑΛΛΙΜΑΧΟΥ', '') },
  glows: [['E', 8.1, 1.2, 3, 2.4, 1.8, 1], ['S', 20, 1.2, 3, 3, 2, 0.8]],
  street: [['clear', 'E', 6, 2.2, 7, 'tree'], ['mulberry', 'E', 2.4, 2.1, 0.8], ['mulberry', 'E', 7, 2.1, 1], ['mulberry', 'E', 11.2, 2.1, 0.75]],
};

const PEACH = 0xd0ab7c, CLAY = 0xbfae98;
function oak(g, w, h) { // number 32
  ground(g, w, h, '#8f4a22'), shade(g, w * 0.06, h * 0.03, w * 0.88, h * 0.95, '#2b3230', '#15191a'), (g.fillStyle = '#8f4a22'), g.fillRect(w * 0.24, 0, 8, h), g.fillRect(w * 0.72, 0, 8, h), g.fillRect(0, h * 0.34, w, 9), (g.fillStyle = '#b0592a'), g.fillRect(w * 0.27, h * 0.38, w * 0.45, h * 0.6), (g.strokeStyle = '#8f4a22'), (g.lineWidth = 2), g.strokeRect(w * 0.32, h * 0.43, w * 0.35, h * 0.5);
  (g.strokeStyle = '#d8d8d2'), g.beginPath(), g.arc(w * 0.5, h * 0.18, w * 0.09, 0, 7), g.stroke(), says(g, '32', w * 0.5, h * 0.185, w * 0.14, 'plain', w * 0.09, '#d8d8d2'), (g.fillStyle = '#e0ddd5'), g.fillRect(w * 0.64, h * 0.66, 6, 8);
}
function english(g, w, h) { ground(g, w, h, '#dcdedd'); for (const [x, c] of [[0.045, '#3b8fc0'], [0.1, '#c8393c']]) (g.fillStyle = c), g.beginPath(), g.arc(w * x, h * 0.5, h * 0.4, 0, 7), g.fill(); says(g, 'English', w * 0.24, h * 0.4, w * 0.2, 'plain', h * 0.5, '#5a6670'), says(g, 'Tutoring Centre', w * 0.25, h * 0.8, w * 0.2, 'plain', h * 0.22, '#5a6670'), strokes(g, w * 0.56, h * 0.16, w * 0.36, h * 0.3, '#4aa0b0', 1, 17), says(g, 'ΕΓΓΡΑΦΗ ΔΩΡΕΑΝ', w * 0.74, h * 0.72, w * 0.36, 'plain', h * 0.3, '#c0504c'); }
const TEAL = 0x2b8a72;
const peach = {
  name: 'merkouri peach', at: AT, seed: 10163, levels: 6, gf: 4.85, fh: 3, back: 1, first: 1, sun: true, paint: 0xd2bda0, slab: [0.28, 0xc9c1b3], flats: { rail: 'bars', iron: 0x9a9088, cloth: TEAL, stripes: false },
  ring: [[6.2, 22.7, 1], [19.6, 24.1, 0], [17.5, 42.8, 2], [3.9, 41.2, 1]],
  frames: { J: { wall: 0 }, P: { wall: 3 } },
  storeys: { 0: [[2, 'blind'], [11, 'flats'], [13.47, 'blind']], 3: [[0.6, 'blind'], [6.8, 'flats'], [10.6, 'blind'], [17, 'flats'], [18.64, 'blind']] },
  plain: [['P', 0, null, 2.75, 4.85, 0, CLAY, 0.3], ['P', 0, null, 1.6, 2.75, 0, PEACH, 0.3], ['P', 0, null, -0.8, 1.6, 0, 0x8d929b, 0.3], ['J', 0, null, 2.75, 4.85, 0, CLAY, 0.3], ['J', 0, null, 1.6, 2.75, 0, PEACH, 0.3], ['J', 0, null, -0.8, 1.6, 0, 0x8d929b, 0.3]],
  panes: [...[0, 1, 2, 3].map((k) => ['P', 7.2, 10.2, 4.85 + 3 * k, 7.83 + 3 * k, 0.04, WINDOW, 0, 1, k + 1])],
  boxes: [['P', 7.4, 7.95, -0.8, 4.2, 0, 0.14, 0xc6c8c9], ['P', 10.15, 10.7, -0.8, 4.2, 0, 0.14, 0xc6c8c9], ['P', 7.3, 10.8, 4.2, 4.45, 0, 0.22, 0xc6c8c9], ['P', 7.95, 10.15, 3.8, 4.2, 0, 0.14, 0xc6c8c9], ['P', 10.9, 11.5, 1, 1.6, 0, 0.18, 0xd8d8d4], ['P', 10.95, 11.7, -0.2, 0.95, 0, 0.12, 0x77766f], ['P', 16.5, 17.3, 3.7, 4.3, 0, 0.4, 0xd5d3cc],
    ['P', 0, 18.64, 16.85, 17.1, 0, 1.2, 0xc9c1b3], ['J', 0, 13.47, 16.86, 17.09, 0, 1.2, 0xc9c1b3]],
  cloths: [['P', 0.8, 6.6, 16.8, 1.7, 0.8, 0x2a7a6a], ['P', 0.8, 6.6, 13.75, 1.7, 0.8, TEAL], ['P', 10.8, 16.8, 16.8, 1.5, 0.5, 0x2f7f6c], ['P', 10.8, 16.8, 10.75, 1.7, 0.8, 0x2c8f70], ['P', 10.8, 17.4, 19.8, 1.6, 0.4, TEAL]],
  rails: [['P', 0.2, 18.4, 17.1, 0.85, 1.1, 'bars', 0x9a9088]],
  boards: [['P', 2, 3.35, 2.75, 4.3, 0.06, 'dark'], ['P', 4.8, 6.2, 2.75, 4.3, 0.06, 'dark'], ['P', 2.05, 3.35, 0.25, 1.55, 0.06, 'dark'], ['P', 4.85, 6.2, 0.25, 1.55, 0.06, 'dark'], ['P', 12, 13.3, 3.2, 4.6, 0.06, 'sash'], ['P', 15.1, 16.4, 3.2, 4.6, 0.06, 'sash'], ['P', 7.97, 10.13, 0.05, 3.8, 0.06, 'oak', 0.06], ['P', 12, 13.3, 0.25, 1.65, 0.06, 'barred'], ['P', 15.1, 16.4, 0.25, 1.65, 0.06, 'barred'], ['P', 11.6, 16.7, 2.62, 3.12, 0.08, 'english', 0.1], ['P', 14, 16.6, 1.95, 2.5, 0.05, 'tag'], ['P', 0.15, 1.1, 3.1, 3.56, 0.06, 'plate'],
    ...[2, 5.6, 9.4].flatMap((u) => [['J', u, u + 1.35, 2.75, 4.3, 0.06, 'dark'], ['J', u, u + 1.3, 0.25, 1.55, 0.06, 'dark']])],
  pictures: { sash: [140, 130, sash], dark: [130, 145, shutter('#5f564f', '#443c37', '#cfcac0')], oak: [220, 380, oak], barred: [130, 140, barred], english: [560, 56, english], tag: [240, 52, (g, w, h) => { ground(g, w, h, '#d0ab7c'), scrawl(g, 30, 8, w - 70, h - 18, '#77706a', 10, 7); }], plate: street('ΣΠΥΡΟΥ', 'ΜΕΡΚΟΥΡΗ') },
  street: [['clear', 'P', 9, 3, 10, 'tree'], ['mulberry', 'P', 6.6, 3.4, 1], ['mulberry', 'P', 11.3, 3.4, 1], ...[4.3, 8.9, 13.2, 14.7].map((u) => ['bollard', 'P', u, 3.9])],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '22_28': { 38: vapeland, 28331: grey, 28336: sand, 10219: blue, 10163: peach } };
