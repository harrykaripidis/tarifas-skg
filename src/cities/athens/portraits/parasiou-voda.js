// Παρασίου with Μιχαήλ Βόδα. Measured on Mapillary 622261609272757, 1158922108310762, 809249783836921, 181900587658217, 858257185557788, 873079190327344 and 1149915332599944 (August 2022), 669869627644476,
// 963607681011136, 523556382504002, 185852257101722 and 662932464782321 (April 2022) and 395257288665393 (February 2022). See src/world/portrait.js for what the numbers are.
// Two photos from different places each put the two southern houses 2 to 3 m behind the line the map has along Παρασίου: their rings are cut back by that.
import { BIG, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-826, -2216];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const oval = (g, x, y, a, b, col) => ((g.fillStyle = col), g.beginPath(), g.ellipse(x, y, a, b, 0, 0, 7), g.fill());
const strokes = (g, x, y, w, h, col, seed = 5) => { const r = dice(seed); for (let a = x; a < x + w; ) { const b = 3 + 9 * r(); box(g, a, y, Math.min(b, x + w - a), h, col), (a += b + 3); } };
const bars = (back, col, n, cross) => (g, w, h) => { ground(g, w, h, back); for (let k = 0; k <= n; k++) box(g, (k * (w - 4)) / n, 0, 4, h, col); for (const y of cross) box(g, 0, h * y, w, 5, col); };
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); for (let y = 3; y < h; y += 7) box(g, 0, y, w, 2, dark); };
// Upright blocks side by side read as books from the cab: hence tubs, bottles and piles with gaps, and the shade under each shelf.
const goods = (g, x, y, w, h, rows, cols, seed) => {
  const r = dice(seed), q = h / rows;
  for (let k = 0; k < rows; k++) {
    const foot = y + q * (k + 1) - 3;
    for (let a = x + 3 * r(); a < x + w - 8; ) {
      const kind = Math.floor(4 * r()), col = cols[Math.floor(r() * cols.length)], b = Math.min([9, 20, 16, 13][kind] * (0.7 + 0.7 * r()), x + w - a), t = q * [0.7, 0.3, 0.5, 0.36][kind] * (0.8 + 0.35 * r());
      if (kind === 0) box(g, a, foot - t * 0.7, b, t * 0.7, col), box(g, a + b * 0.3, foot - t, b * 0.4, t * 0.32, '#c9c8c0');
      else if (kind === 1) for (let n = 0; n < 2; n++) box(g, a + 2 * n, foot - (t + 1) * (n + 1), b - 3 * n, t, n ? '#b9b5a8' : col);
      else if (kind === 2) box(g, a, foot - t, b, t, col), box(g, a + b * 0.2, foot - t * 0.7, b * 0.6, t * 0.35, '#d5d3ca');
      else oval(g, a + b / 2, foot - t / 2, b / 2, t / 2, col);
      a += b + 1 + 7 * r() * r();
    }
    const f = g.createLinearGradient(0, foot - q, 0, foot); f.addColorStop(0, 'rgba(14,14,14,.75)'), f.addColorStop(1, 'rgba(14,14,14,.18)'), (g.fillStyle = f), g.fillRect(x, foot - q + 3, w, q - 3), box(g, x, foot, w, 3, '#85847e');
  }
};

function total(g, w, h) {
  ground(g, w, h, '#e3e4e4'), box(g, 0, 0, w * 0.32, h * 0.42, '#8f2230'), box(g, w * 0.6, 0, w * 0.4, h * 0.42, '#2b3560'), strokes(g, w * 0.03, h * 0.14, w * 0.24, 6, '#e8c9cc'), strokes(g, w * 0.66, h * 0.16, w * 0.3, 6, '#cfd5e6', 9);
  oval(g, w * 0.46, h * 0.4, w * 0.12, h * 0.36, '#7fa3c4'), box(g, w * 0.33, h * 0.46, w * 0.27, h * 0.4, '#e3e4e4'); for (let k = 0; k < 5; k++) box(g, w * (0.39 + 0.03 * k), h * (0.24 - 0.05 * (k % 2)), w * 0.022, h * 0.24, '#dbe5ee');
  says(g, 'TOTAL CLEAN EUROPE', w * 0.5, h * 0.62, w * 0.8, 'plain', h * 0.27, '#22305c', 800), says(g, 'ΕΤΑΙΡΕΙΑ ΕΞΥΠΗΡΕΤΗΣΗΣ ΚΤΙΡΙΩΝ', w * 0.5, h * 0.87, w * 0.74, 'plain', h * 0.17, '#a33b46');
}
function pay(g, w, h) {
  ground(g, w, h, '#e9eceb'), box(g, 0, h * 0.86, w, h * 0.14, '#1f8d7d'), (g.fillStyle = '#1f8d7d'), g.beginPath(), g.moveTo(w * 0.12, h * 0.26), g.lineTo(w * 0.5, h * 0.56), g.lineTo(w * 0.88, h * 0.26), g.fill(), oval(g, w * 0.5, h * 0.22, w * 0.41, h * 0.17, '#1f8d7d');
  box(g, w * 0.28, h * 0.09, w * 0.44, h * 0.06, '#e6d63a'), says(g, 'Pay', w * 0.5, h * 0.21, w * 0.6, 'plain', h * 0.085, '#ffffff'), says(g, 'Spot', w * 0.5, h * 0.3, w * 0.6, 'plain', h * 0.085, '#ffffff');
  for (const y of [0.62, 0.67, 0.72]) strokes(g, w * 0.12, h * y, w * 0.6, 4, '#4c5a5a', 30 * y + 2);
}
const frosted = (g, w, h) => { ground(g, w, h, '#8d9699'), box(g, 0, h * 0.06, w, h * 0.12, '#3b4346'), box(g, w * 0.4, 0, 7, h, '#d5d6d4'), says(g, 'TOTAL CLEAN EUROPE', w * 0.71, h * 0.66, w * 0.5, 'plain', h * 0.07, '#e9eef0'), strokes(g, w * 0.46, h * 0.82, w * 0.48, 5, '#d9dfe1'); for (let k = 0; k < 6; k++) box(g, w * (0.55 + 0.05 * k), h * (0.4 + 0.04 * (k % 3)), w * 0.035, h * 0.16, '#b9c2c5'); };
function bakery(g, w, h) {
  ground(g, w, h, '#1b1613'), box(g, w * 0.05, h * 0.1, w * 0.55, h * 0.78, '#33261c'), goods(g, w * 0.06, h * 0.42, w * 0.53, h * 0.34, 3, ['#c58a3e', '#e0b060', '#8c4a26', '#d9c79a'], 12), box(g, w * 0.04, h * 0.78, w * 0.57, h * 0.11, '#a8211f');
  for (const [x, y] of [[0.09, 0.14], [0.5, 0.14], [0.09, 0.82], [0.32, 0.82], [0.55, 0.82]]) oval(g, w * x, h * y, 8, 9, '#d8b048'), oval(g, w * x, h * y, 4, 5, '#a8211f');
  box(g, w * 0.17, h * 0.13, w * 0.24, h * 0.07, '#dfe6ee'), strokes(g, w * 0.19, h * 0.15, w * 0.2, 6, '#20252c');
  for (const x of [0, 0.61, 0.66, 0.965]) box(g, w * x, 0, w * 0.025, h, '#d9d4c8'); box(g, 0, 0, w, 6, '#d9d4c8'), box(g, w * 0.7, h * 0.12, w * 0.25, h * 0.84, '#0e0c0b');
}
function nan(g, w, h) {
  ground(g, w, h, '#1a1614'), box(g, w * 0.29, h * 0.06, w * 0.66, h * 0.36, '#3a322a'), goods(g, w * 0.32, h * 0.08, w * 0.6, h * 0.32, 2, ['#5a4a3a', '#c9a062', '#8a8276'], 8), box(g, w * 0.29, h * 0.42, w * 0.68, h * 0.1, '#c9c6bd'), box(g, w * 0.29, h * 0.53, w * 0.68, h * 0.42, '#c2231d');
  (g.fillStyle = '#e58a24'), g.beginPath(), g.moveTo(w * 0.29, h * 0.53), g.lineTo(w * 0.6, h * 0.53), g.lineTo(w * 0.45, h * 0.95), g.lineTo(w * 0.29, h * 0.95), g.fill(), oval(g, w * 0.42, h * 0.74, w * 0.1, h * 0.09, '#dcae6b'), oval(g, w * 0.48, h * 0.79, w * 0.09, h * 0.07, '#efcf94');
  says(g, 'نانوایی', w * 0.8, h * 0.79, w * 0.28, 'plain', h * 0.16, '#ffffff'), says(g, 'پرشین', w * 0.72, h * 0.64, w * 0.28, 'plain', h * 0.15, '#ffffff'); for (const x of [0, 0.26, 0.965]) box(g, w * x, 0, w * 0.03, h, '#d9d4c8');
}
const breads = (g, w, h) => { ground(g, w, h, '#17120f'); [...'PERSIAN'].forEach((c, k) => says(g, c, w * 0.5, h * (0.08 + 0.135 * k), w * 0.3, 'slab', h * 0.1, '#e5b93c')); for (let k = 0; k < 6; k++) for (const x of [0.17, 0.83]) oval(g, w * x, h * (0.24 + 0.13 * k), w * 0.14, h * 0.045, ['#c98d43', '#a2562c', '#dfc07c'][k % 3]); };

function vitex(g, w, h) {
  ground(g, w, h, '#2f5277'), box(g, 0, h * 0.5, w, h * 0.5, '#22272a'); for (let k = 0; k < 9; k++) (g.fillStyle = ['#d8412f', '#e8842c', '#edc53a', '#8fb545', '#3f9b6a', '#3a86b8', '#6b5aa3', '#b54a8a', '#e6d9c0'][k]), g.beginPath(), g.moveTo(w * 0.72, h * 0.02), g.arc(w * 0.72, h * 0.02, w * 0.27, 0.2 + 0.3 * k, 0.5 + 0.3 * k), g.fill();
  oval(g, w * 0.25, h * 0.15, w * 0.2, h * 0.1, '#c9282d'), oval(g, w * 0.25, h * 0.15, w * 0.185, h * 0.085, '#f2f3f1'), says(g, 'vitex', w * 0.25, h * 0.148, w * 0.3, 'plain', h * 0.1, '#1d2430', 800), box(g, w * 0.71, h * 0.33, w * 0.26, h * 0.1, '#e8ebea'), says(g, 'Global', w * 0.84, h * 0.38, w * 0.22, 'plain', h * 0.058, '#c9282d'), strokes(g, w * 0.07, h * 0.36, w * 0.28, 7, '#dfe6ec'), strokes(g, w * 0.07, h * 0.41, w * 0.2, 5, '#dfe6ec', 8);
  const r = dice(7); for (let q = 0; q < 6; q++) for (let k = 0; k < 11; k++) if (r() < 0.8 + q * 0.05) { const x = w * (0.03 + 0.087 * k), y = h * (0.52 + 0.069 * q); box(g, x, y, w * 0.076, h * 0.058, '#e2e3de'), box(g, x, y + h * 0.016, w * 0.076, h * 0.026, ['#3f8f86', '#b9c4c4', '#54789b', '#2f6f5d', '#8fb0a8'][Math.floor(5 * r())]); }
  box(g, 0, h * 0.94, w, h * 0.06, '#c42027'); for (const x of [0.17, 0.5, 0.83]) says(g, 'ROLLEX', w * x, h * 0.972, w * 0.24, 'plain', h * 0.04, '#ffffff', 800);
}
function chroma(g, w, h) { // the photograph on it shows a woman painting: here there are only the field and the brush
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#27517f'), f.addColorStop(1, '#5b93b4'), (g.fillStyle = f), g.fillRect(0, 0, w, h), oval(g, w * 0.3, h * 0.12, w * 0.24, h * 0.08, '#c9282d'), oval(g, w * 0.3, h * 0.12, w * 0.22, h * 0.067, '#e9eceb'), says(g, 'Χρωτέχ', w * 0.3, h * 0.12, w * 0.36, 'brush', h * 0.08, '#b3242b');
  (g.strokeStyle = '#e8c23a'), (g.lineWidth = w * 0.06), g.beginPath(), g.moveTo(w * 0.2, h * 0.62), g.quadraticCurveTo(w * 0.4, h * 0.3, w * 0.72, h * 0.34), g.stroke(), box(g, w * 0.7, h * 0.29, w * 0.1, h * 0.09, '#d9d3c4'), says(g, 'CHROMASTIC', w * 0.67, h * 0.53, w * 0.56, 'plain', h * 0.06, '#f0f2f2', 800);
  box(g, 0, h * 0.86, w, h * 0.14, '#4f7f3e'); for (let k = 0; k < 9; k++) oval(g, w * (0.06 + 0.11 * k), h * (0.83 + 0.05 * (k % 2)), w * 0.052, h * 0.045, '#ecb92c'), oval(g, w * (0.06 + 0.11 * k), h * (0.83 + 0.05 * (k % 2)), w * 0.022, h * 0.02, '#5a3a1c');
}
function electric(g, w, h) { ground(g, w, h, '#2c3b45'), box(g, 0, h * 0.27, w, h * 0.6, '#d5762a'), says(g, 'ΗΛΕΚΤΡΟΛΟΓΙΚΕΣ ΕΓΚΑΤΑΣΤΑΣΕΙΣ', w * 0.5, h * 0.15, w * 0.94, 'plain', h * 0.2, '#e4e8e8'), says(g, 'ΠΙΣΤΟΠΟΙΗΤΙΚΑ ΔΕΗ', w * 0.42, h * 0.44, w * 0.7, 'plain', h * 0.23, '#3a2216'), says(g, 'ΜΕΛΕΤΕΣ', w * 0.42, h * 0.7, w * 0.4, 'plain', h * 0.23, '#3a2216'), oval(g, w * 0.92, h * 0.57, h * 0.22, h * 0.22, '#ece6dc'), says(g, 'ΔΕΗ', w * 0.92, h * 0.58, h * 0.36, 'plain', h * 0.2, '#333333'); }
const bench = (g, w, h) => { ground(g, w, h, '#1c1a19'), box(g, w * 0.03, 0, w * 0.24, h, '#8a4c20'), box(g, w * 0.07, h * 0.1, w * 0.07, h * 0.8, '#2a1c14'), box(g, w * 0.17, h * 0.1, w * 0.07, h * 0.8, '#2a1c14'), box(g, w * 0.32, h * 0.52, w * 0.6, h * 0.05, '#4d4540'), box(g, w * 0.29, h * 0.84, w * 0.71, h * 0.16, '#777a78'), says(g, 'ΠΙΣΤΟΠΟΙΗΤΙΚΑ ΔΕΗ', w * 0.64, h * 0.92, w * 0.6, 'plain', h * 0.07, '#33383a'), oval(g, w * 0.6, h * 0.12, 4, 4, '#ffd98a'); };
const pots = (g, w, h) => { ground(g, w, h, '#3b3a37'); for (let k = 0; k < 12; k++) box(g, w * (0.03 + 0.08 * k), h * 0.22, 4, h * 0.36, '#1c1c1b'); const r = dice(3); for (let k = 0; k < 40; k++) oval(g, w * (0.05 + 0.6 * r()), h * (0.08 + 0.18 * r()), 8, 6, ['#6a5138', '#7d6a45', '#4c5a34'][k % 3]); for (const [x, a] of [[0, 0.62], [0.68, 0.32]]) { box(g, w * x, h * 0.4, w * a, h * 0.24, '#d6d1c2'); for (let k = 0; k < 3; k++) strokes(g, w * (x + 0.04), h * (0.45 + 0.055 * k), w * a * 0.75, 5, k ? '#7b6f66' : '#a04a3c', k + 4); } for (let k = 0; k < 7; k++) box(g, (w * k) / 7, h * 0.68, 5, h * 0.32, '#8c8b86'); };

const bottles = (g, x, y, w, h, n, seed) => { const r = dice(seed); for (let k = 0; k < n; k++) { const c = ['#d0427c', '#3b7fc0', '#e08a2e', '#3f9f6c', '#c93a37', '#7a57a8'][k % 6], a = x + (w * k) / n, t = h * (0.55 + 0.45 * r()); box(g, a, y + h - t, (w / n) * 0.55, t, c), box(g, a + (w / n) * 0.14, y + h - t - 5, (w / n) * 0.26, 6, '#f1f1ee'), box(g, a, y + h - t * 0.6, (w / n) * 0.55, t * 0.25, '#f1f1ee'); } };
const mint = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#e3efe9'), f.addColorStop(1, '#8fd0bd'), (g.fillStyle = f), g.fillRect(0, 0, w, h); };
const endless = (g, x, y, a) => { (g.save(), g.translate(x, y), g.rotate(-0.12)), oval(g, 0, 0, a * 0.55, a * 0.17, '#1f3f86'), says(g, 'Endless', 0, 0, a, 'brush', a * 0.27, '#ffffff'), g.restore(); };
const paper = (g, w, h) => { mint(g, w, h), says(g, 'ΧΑΡΤΙΚΑ', w * 0.24, h * 0.13, w * 0.2, 'plain', h * 0.13, '#33443f'), says(g, 'ΑΠΟΡΡΥΠΑΝΤΙΚΑ', w * 0.64, h * 0.36, w * 0.27, 'plain', h * 0.13, '#33443f'), endless(g, w * 0.13, h * 0.7, w * 0.19), bottles(g, w * 0.27, h * 0.42, w * 0.2, h * 0.38, 6, 5), bottles(g, w * 0.55, h * 0.52, w * 0.4, h * 0.34, 11, 9), oval(g, w * 0.07, h * 0.24, 20, 16, '#d56a9b'), oval(g, w * 0.92, h * 0.2, 24, 15, '#7fb7d8'), box(g, w * 0.495, 0, 5, h, '#d3d6d2'); };
const dollo = (g, w, h) => { mint(g, w, h), says(g, 'ΕΙΔΗ ΠΡΟΣΩΠΙΚΗΣ ΥΓΙΕΙΝΗΣ', w * 0.28, h * 0.09, w * 0.42, 'plain', h * 0.095, '#33443f'), bottles(g, w * 0.06, h * 0.24, w * 0.58, h * 0.32, 14, 3), says(g, 'Dollo', w * 0.86, h * 0.16, w * 0.24, 'slab', h * 0.22, '#3a3488', 800); box(g, w * 0.77, h * 0.32, w * 0.19, h * 0.36, '#c9372c'), box(g, w * 0.78, h * 0.34, w * 0.17, h * 0.32, '#f0e4d4'); ['ΣΤΑΘΕΡΑ', 'ΧΑΜΗΛΕΣ', 'ΤΙΜΕΣ'].forEach((t, k) => says(g, t, w * 0.865, h * (0.41 + 0.095 * k), w * 0.15, 'plain', h * 0.085, '#b32d25')); says(g, 'Η Ολοκληρωμένη Πρόταση', w * 0.27, h * 0.72, w * 0.42, 'plain', h * 0.1, '#2f6e5f'), says(g, 'στον Χώρο της Καθαριότητας', w * 0.27, h * 0.86, w * 0.42, 'plain', h * 0.1, '#2f6e5f'), says(g, 'ΧΑΡΤΙΚΑ', w * 0.72, h * 0.86, w * 0.2, 'plain', h * 0.12, '#33443f'), oval(g, w * 0.92, h * 0.8, 17, 11, '#dd7a35'); };
const small = (g, w, h) => { mint(g, w, h), says(g, 'ΧΑΡΤΙΚΑ', w * 0.55, h * 0.12, w * 0.5, 'plain', h * 0.12, '#33443f'), bottles(g, w * 0.3, h * 0.28, w * 0.62, h * 0.24, 9, 11), oval(g, w * 0.14, h * 0.3, 20, 17, '#d56a9b'), says(g, 'ΑΠΟΡΡΥΠΑΝΤΙΚΑ', w * 0.33, h * 0.68, w * 0.56, 'plain', h * 0.1, '#33443f'), endless(g, w * 0.78, h * 0.78, w * 0.38); };
const shelves = (g, w, h) => { ground(g, w, h, '#2b2d2b'), box(g, 0, 0, w, h * 0.14, '#c9b27e'), goods(g, 6, h * 0.12, w - 12, h * 0.8, 5, ['#d9dbd8', '#c23a34', '#4f8f6a', '#3d6fa3', '#d9b44a', '#8a8d8a', '#eceae2', '#b8607e'], 21), box(g, 0, h * 0.44, w, 5, '#b5302b'), box(g, 0, h * 0.62, w, 5, '#b5302b'); for (const x of [0, 0.33, 0.66, 0.985]) box(g, w * x, 0, 6, h, '#b9bbb8'); (g.fillStyle = 'rgba(215,225,225,.12)'), g.beginPath(), g.moveTo(w * 0.4, h), g.lineTo(w * 0.55, 0), g.lineTo(w * 0.64, 0), g.lineTo(w * 0.49, h), g.fill(); };
const market = (g, w, h) => { ground(g, w, h, '#1f8a62'), box(g, w * 0.07, h * 0.05, w * 0.86, h * 0.9, '#1f1d1b'), goods(g, w * 0.08, h * 0.08, w * 0.84, h * 0.84, 5, ['#c23a34', '#d9b44a', '#3d6fa3', '#e6e2d6', '#4f8f6a', '#d0427c'], 33), box(g, w * 0.36, h * 0.3, w * 0.24, h * 0.65, '#121110'); };

function pets(g, w, h) {
  ground(g, w, h, '#1b4f38'), box(g, w * 0.02, h * 0.04, w * 0.35, h * 0.9, '#23302a'), box(g, w * 0.4, h * 0.04, w * 0.58, h * 0.9, '#28332f'), goods(g, w * 0.42, h * 0.13, w * 0.54, h * 0.79, 5, ['#a88f48', '#a9aba6', '#94513a', '#47707a', '#647a48', '#b8b5aa'], 41);
  for (let k = 0; k <= 8; k++) box(g, w * (0.03 + 0.041 * k), h * 0.16, 3, h * 0.78, '#cbb13e'); box(g, w * 0.03, h * 0.16, w * 0.33, 4, '#cbb13e'), box(g, w * 0.03, h * 0.6, w * 0.33, 4, '#cbb13e'); for (let x = 0.4; x < 0.98; x += 0.03) box(g, w * x, h * 0.02, w * 0.016, h * 0.09, '#d9b92e');
}
const upright = (g, w, h) => { ground(g, w, h, '#dfe4e2'), box(g, 0, 0, w, h * 0.05, '#2f7fb0'), [...'PETSHOP'].forEach((c, k) => says(g, c, w / 2, h * (0.13 + 0.125 * k), w * 0.7, 'plain', h * 0.125, '#1f5c50', 800)); };
const clothes = (g, w, h) => { ground(g, w, h, '#1c1b1c'); const r = dice(9), c = ['#c5342f', '#e6e4de', '#d9a02e', '#3a6fa6', '#4a8a5a', '#a04a86']; for (const [x, k] of [[0.18, 1], [0.48, 0], [0.76, 1]]) box(g, w * x, h * 0.13, w * 0.15, h * 0.23, ['#1f8f86', '#c9c7c0'][k]), box(g, w * (x - 0.05), h * 0.14, w * 0.25, h * 0.08, ['#1f8f86', '#c9c7c0'][k]); for (let k = 0; k < 22; k++) box(g, w * (0.05 + 0.041 * k), h * 0.55, w * 0.034, h * (0.2 + 0.1 * r()), c[Math.floor(6 * r())]); box(g, w * 0.03, h * 0.54, w * 0.94, 4, '#a9a9a6'); };
const window2 = (g, w, h) => { ground(g, w, h, '#24292a'), goods(g, 6, h * 0.45, w * 0.9, h * 0.5, 2, ['#d9d6cf', '#c98a9a', '#6d7f8f', '#b9a88a'], 17), box(g, w * 0.6, h * 0.36, w * 0.26, h * 0.1, '#c4262b'), box(g, w * 0.4, h * 0.05, w * 0.18, h * 0.16, '#d2d4d2'), box(g, 0, 0, 6, h, '#a9abaa'), box(g, w - 6, 0, 6, h, '#a9abaa'), box(g, 0, h * 0.94, w, h * 0.06, '#8f908d'); };
const cross = (g, w, h) => { ground(g, w, h, '#2a2e2f'), box(g, w * 0.36, h * 0.08, w * 0.28, h * 0.84, '#2fae67'), box(g, w * 0.08, h * 0.36, w * 0.84, h * 0.28, '#2fae67'); };
const leaves = (g, w, h) => { ground(g, w, h, '#8c8f88'); for (let k = 0; k < 3; k++) box(g, w * (0.04 + 0.33 * k), h * 0.03, w * 0.27, h * 0.94, '#a3a69e'); for (let y = 8; y < h; y += 8) box(g, 0, y, w, 2, '#70736c'); };

const DUST = 0xb3a793, STONE = 0xd2bc9b;
const clean = {
  name: 'parasiou-voda clean', at: AT, seed: 17176, levels: 5, gf: 5.2, fh: 3.05, back: 0, first: 1, sun: true, paint: DUST, slab: [0.3, 0xb8b0a0], worn: 0.35, flats: { rail: 'wall', iron: 0xaea593, cloth: 0xb96c32, stripes: false },
  ring: [[18.2, 8.5, 0], [17.7, 18.6, 0], [3.9, 17.9, 1], [4.4, 7.8, 1]],
  frames: { W: { wall: 2 }, N: { wall: 3 } },
  storeys: { 2: [[7.3, 'flats'], [10.11, 'blind']], 3: [[0.4, 'blind'], [6.9, 'flats'], [13.82, 'flats']] },
  plain: [['W', 0, null, -0.8, 5.2, 0, 0xa69e90, 0.4], ['N', 0, null, -0.8, 5.2, 0, STONE, 0.3]],
  panes: [['W', 1.3, 3.5, 3.4, 4.6, 0.04, WINDOW, 0, 2, 1], ['W', 4, 6.9, 3.4, 4.6, 0.04, WINDOW, 0, 2, 1], ['W', 7.8, 9.7, 0, 2.7, 0.05, DOOR], ['W', 7.8, 9.7, 3.5, 4.6, 0.04, WINDOW, 0, 1, 1], ['N', 10.6, 12.6, 3.4, 4.6, 0.04, WINDOW, 0, 2, 1],
    ...[1, 2, 3, 4].map((k) => ['W', 8, 9.5, 3.25 + 3.05 * k, 4.4 + 3.05 * k, 0.04, WINDOW, 0, 1, k])],
  boxes: [['W', 3.75, 7.35, 2.45, 3.25, 0, 0.12, 0xb5b0a5], ['W', 7.45, 7.75, -0.8, 5.2, 0, 0.2, 0xa39b8c], ['W', 3.65, 4.05, 1.85, 2.4, 0, 0.35, 0xc9c8c2], ['W', 7.75, 9.9, 2.8, 3.3, 0, 0.25, 0xa39b8c],
    ['N', 0.95, 4.5, 2.75, 4.5, 0, 0.1, 0x6b6a66], ['N', 5.4, 9.1, 3.1, 4.6, 0, 0.08, 0xe0d2a4], ['N', 5.3, 9.2, 2.45, 3.05, 0, 0.5, 0x5f5e5b], ['N', 0, 0.8, -0.8, 5.2, 0, 0.12, 0x9b9488], ['N', 0.1, 0.75, 2.7, 3.4, 0.12, 0.45, 0xc9c8c2], ['N', 9.3, 9.75, -0.8, 5.2, 0, 0.12, 0xa8a296]],
  boards: [['W', 0.05, 3.65, 2.45, 3.25, 0.08, 'total', 0.12], ['W', 0.1, 1.1, 0.05, 2.35, 0.06, 'pay', 0.12], ['W', 1.35, 3.55, 0.05, 2.35, 0.06, 'gate'], ['W', 4.1, 6.5, 0.05, 2.4, 0.06, 'white'], ['W', 6.6, 7.4, 0.05, 2.4, 0.06, 'gate'],
    ['N', 1, 4.45, 0.05, 2.72, 0.06, 'bakery', 0.3], ['N', 4.55, 5.35, 0.1, 2.75, 0.07, 'breads', 0.15], ['N', 5.45, 9.1, 0.05, 2.4, 0.06, 'nan', 0.3], ['N', 0.95, 4.5, 2.76, 4.48, 0.12, 'roller'], ['N', 9.85, 13.7, 2.5, 3.3, 0.1, 'total', 0.12], ['N', 9.95, 13.4, 0.05, 2.45, 0.06, 'frosted']],
  cloths: [['N', 7.3, 13.4, 8.0, 1.7, 0.9, 0xcf8232], ['W', 0.4, 7, 8.0, 1.7, 1.2, 0xa8653c], ['N', 7.3, 13.4, 17.2, 1.5, 0.5, 0x4c8f7c]],
  street: [['clear', 'W', 9.3, 1.7, 1.8, 'tree'], ['mulberry', 'W', 2.8, 1.6, 1], ['mulberry', 'N', 9.3, 2.2, 1], ['mulberry', 'N', 1.1, 2.2, 1], ['cabinet', 'N', 5.2, 1.6, 0], ['scooter', 'N', 3.6, 2.6, 80]],
  pictures: { total: [400, 88, total], pay: [110, 250, pay], gate: [220, 220, bars('#34373a', '#a9aaa6', 15, [0.02, 0.45, 0.97])], white: [48, 48, (g, w, h) => ground(g, w, h, '#c3c5c8')], bakery: [320, 248, bakery], nan: [320, 206, nan], breads: [88, 290, breads], roller: [160, 100, roller('#77756f', '#55534e')], frosted: [320, 222, frosted] },
  glows: [['N', 2.7, 1.2, 3, 2.4, 1.9, 1.1], ['N', 7.2, 1.2, 3, 2.2, 1.8, 1]],
};

const CREAM = 0xd9c4a0;
const paperShop = {
  name: 'parasiou-voda paper', at: AT, seed: 19436, levels: 6, gf: 4.9, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xd3bfa2, slab: [0.34, 0xe2dfd6], flats: { rail: 'wall', iron: 0x2c2d33, cloth: 0xcfc9ba, stripes: false },
  ring: [[-19, 19.7, 2], [-18.8, 13.8, 2], [-23.5, 13.6, 0], [-23.2, 5.8, 1], [-7.9, 6.9, 1], [-8.8, 20.2, 0]],
  frames: { N: { wall: 3 }, D: { wall: 4 } },
  storeys: { 3: [[7.6, 'flats'], [15.34, 'flats']], 4: [[6.6, 'flats'], [13.33, 'flats']] },
  plain: [['N', 0, null, -0.8, 4.9, 0, CREAM, 0.2], ['D', 0, null, -0.8, 4.9, 0, CREAM, 0.15]],
  panes: [['N', 7.1, 9, 0, 2.7, 0.05, DOOR], ['N', 7, 9.6, 3.1, 4.4, 0.05, BIG, OFFICE, 2]],
  boxes: [...[[0.9, 1.5], [7.05, 7.7], [12.5, 13.32]].map(([a, z]) => ['D', a, z, -0.8, 4.9, 0, 0.15, CREAM]), ['N', 0, 1.1, -0.8, 4.9, 0, 0.15, CREAM], ['N', 3.95, 4.8, -0.8, 4.9, 0, 0.12, CREAM], ['N', 4.05, 4.75, 2.9, 3.6, 0.12, 0.5, 0xcbcac4], ['N', 12.65, 13, -0.8, 4.9, 0, 0.12, CREAM]],
  boards: [['D', 1.55, 7, 2.95, 4.65, 0.08, 'paper', 0.15], ['D', 7.75, 12.45, 2.95, 4.65, 0.08, 'dollo', 0.15], ['D', 1.55, 7, 0.1, 2.93, 0.06, 'shelves', 0.3], ['D', 7.75, 12.45, 0.1, 2.93, 0.06, 'shelves', 0.3], ['D', 0.02, 0.85, 0, 3.3, 0.06, 'mesh'], ['D', 0.05, 0.85, 3.4, 4.2, 0.08, 'cross', 0.5],
    ['N', 1.15, 3.9, 2.9, 4.6, 0.08, 'small', 0.15], ['N', 1.15, 3.9, 0.1, 2.88, 0.06, 'shelves', 0.3], ['N', 4.9, 6.5, 0.7, 2.7, 0.06, 'pale'], ['N', 10.2, 12.6, 0, 2.6, 0.06, 'market', 0.25], ['N', 10.2, 12.6, 2.65, 3.25, 0.1, 'mini', 0.2], ['N', 10.2, 12.6, 3.35, 4.5, 0.06, 'mesh'], ['N', 13.2, 15.2, 0, 3, 0.06, 'blue']],
  cloths: [['D', 0.9, 13.2, 4.88, 1.1, 0.35, 0xdcd8cc], ['D', 0.8, 6.2, 7.6, 1.6, 0.9, 0xc9c4b8], ['D', 7, 12.8, 10.65, 1.6, 0.7, 0xd6d2c6], ['N', 0.8, 7.2, 7.6, 1.6, 0.8, 0xb9ab92], ['N', 8, 14.8, 10.65, 1.6, 0.6, 0xcfc9ba]],
  street: [['clear', 'D', 11.3, 3.5, 1.8, 'tree'], ['mulberry', 'D', 8, 2, 1], ['mulberry', 'D', 2.2, 2, 0.9], ['mulberry', 'N', 11.4, 2, 1]],
  pictures: { paper: [580, 181, paper], dollo: [500, 181, dollo], small: [280, 173, small], shelves: [440, 228, shelves], mesh: [90, 180, bars('#2b2d2d', '#6b6e6c', 10, [0.2, 0.4, 0.6, 0.8])], cross: [70, 70, cross], pale: [80, 80, (g, w, h) => { ground(g, w, h, '#9dbcb8'), box(g, w * 0.48, 0, 4, h, '#d9d9d4'), box(g, 0, h * 0.6, w, h * 0.4, '#b9cdc8'); }], market: [240, 260, market], mini: plate(240, 60, '#d9cdb2', [['MINI MARKET', 0.54, 'plain', 32, '#a3322b']]), blue: [120, 160, roller('#3c4b63', '#2b374b')] },
  glows: [['D', 4.3, 1.4, 3.4, 3, 2.2, 1.2], ['D', 10, 1.4, 3.4, 3, 2.2, 1.2], ['N', 2.5, 1.3, 2.8, 2.2, 1.9, 1]],
};

const PALE = 0xd6d1c4, GREEN = 0x2f8066;
const petshop = {
  name: 'parasiou-voda pets', at: AT, seed: 19548, levels: 7, gf: 4.3, fh: 3.05, back: 0, first: 1, sun: true, paint: PALE, slab: [0.24, 0xe0dcd1], worn: 0.2, flats: { rail: 'bars', iron: 0xc6c2b8, cloth: GREEN, stripes: false },
  ring: [[14.7, -21.4, 2], [14.5, -18.1, 2], [20.6, -17.7, 2], [20.8, -21.0, 0], [27.0, -20.6, 1], [25.8, -3.2, 1], [6.0, -4.4, 1], [7.1, -21.9, 0]],
  frames: { E: { wall: 4 }, S: { wall: 5 }, P: { wall: 6 } },
  storeys: { 4: [[2, 'blind'], [9.6, 'flats'], [17.44, 'flats']], 5: [[7.4, 'flats'], [10.3, 'blind'], [17.4, 'flats'], [19.84, 'blind']], 6: [[2.5, 'blind'], [10, 'flats'], [17.53, 'flats']] },
  plain: [['P', 0, 2.5, -0.8, 4.3, 0, 0xd9c690, 0.4], ['P', 2.5, null, -0.8, 4.3, 0, 0xc4beb0, 0.3], ['S', 0, null, -0.8, 4.3, 0, 0xd2cdc1, 0.2], ['E', 0, null, -0.8, 4.3, 0, 0xcdb98a, 0.4]],
  panes: [['P', 5.6, 7.5, 0, 2.6, 0.05, DOOR], ['S', 6.9, 9.4, 0, 2.7, 0.05, DOOR], ['S', 4.6, 6.5, 0.1, 3.6, 0.05, BIG, SMALL], ...[1, 2, 3, 4, 5, 6].map((k) => ['S', 8.1, 9.6, 2.15 + 3.05 * k, 3.5 + 3.05 * k, 0.04, WINDOW, 0, 1, k])],
  boxes: [['P', 15.7, 16.5, -0.8, 4.3, 0, 0.3, 0xc9c5ba], ['P', 10, 10.45, -0.8, 4.3, 0, 0.12, 0xb9b3a5], ['P', 2.45, 2.9, -0.8, 4.3, 0, 0.15, 0x9a9488], ['P', 3.1, 5.1, 2.75, 3.5, 0, 0.5, 0xd3d0c6], ['P', 5.3, 7.8, 2.75, 3.25, 0, 0.1, 0x9b9688],
    ['S', 6.7, 9.6, 2.85, 3.1, 0, 1, 0xe3e0d8], ['S', 8.2, 9.5, 3.3, 4.1, 0.2, 0.35, 0xdfe6ea], ['S', 9.8, 10.15, -0.8, 4.3, 0, 0.15, 0xc9c4b8], ['S', 15.9, 17.2, -0.8, 4.3, 0, 0.15, 0xc9c4b8], ['E', 0, 0.6, -0.8, 4.3, 0, 0.12, 0x8c8c88], ['E', 3.1, 4, -0.8, 4.3, 0, 0.12, 0xdedacf]],
  boards: [['P', 10.5, 15.6, 0.1, 3.1, 0.06, 'pets', 0.25], ['P', 15.8, 16.4, 0.5, 3.1, 0.33, 'upright', 0.15], ['P', 8, 9.95, 0, 3, 0.06, 'grid'], ['P', 3.2, 5, 0, 2.7, 0.06, 'grid'], ['P', 0.7, 1.9, 1.7, 3.5, 0.06, 'leaves'], ['P', 5.4, 7.7, 2.8, 3.2, 0.12, 'letters'],
    ['S', 0.7, 4.3, 0.1, 3.1, 0.06, 'pets', 0.25], ['S', 10.2, 12.95, 0.1, 3.5, 0.06, 'fancy', 0.15], ['S', 13.1, 15.85, 0.1, 3.5, 0.06, 'fancy', 0.15], ['S', 17.4, 19.7, 0, 2.7, 0.06, 'grid'], ['S', 8.25, 9.45, 3.35, 4.05, 0.38, 'letters', 0.1], ['E', 0.65, 3.05, 0, 3, 0.06, 'clothes', 0.2]],
  cloths: [['P', 7.9, 17.45, 4.2, 2.2, 1.3, 0xbdb7a8], ['S', 0.1, 4.4, 4.2, 1.9, 1.2, 0xcbc5b6], ['S', 10.6, 17, 10.35, 1.5, 0.7, GREEN], ['S', 0.4, 7.1, 13.4, 1.5, 0.6, 0x3b8d72], ['S', 10.6, 17, 7.3, 1.5, 0.6, 0x4fa386], ['P', 10.4, 17, 7.3, 1.6, 1.1, GREEN], ['P', 3, 9.6, 10.35, 1.6, 0.8, 0x3b8d72]],
  rails: [['E', 4.2, 17.3, 0, 1.7, 1.2, 'bars', 0xd8d5cb]],
  street: [['clear', 'P', 6.5, 2, 1.8, 'tree'], ['mulberry', 'P', 13.8, 2.1, 1], ['mulberry', 'P', 8, 2.1, 0.9], ['mulberry', 'S', 3.8, 1.9, 0.8], ['mulberry', 'S', 9.8, 1.9, 0.8], ['mulberry', 'S', 17.6, 1.9, 0.9], ['scooter', 'P', 10.6, 1.9, 70], ['scooter', 'P', 11.5, 1.9, 75]],
  pictures: { pets: [400, 236, pets], upright: [66, 280, upright], grid: [160, 200, bars('#24211c', '#7e7452', 14, [0.02, 0.5, 0.96])], leaves: [110, 160, leaves], letters: [200, 40, (g, w, h) => { ground(g, w, h, '#d3d6d4'), strokes(g, 10, 12, w - 20, 16, '#3a62a0', 13); }], fancy: [240, 290, window2], clothes: [220, 270, clothes] },
  glows: [['P', 13, 1.3, 3.2, 3, 1.9, 1.1], ['S', 2.5, 1.3, 3, 2.4, 1.9, 1.1], ['S', 13, 1.3, 3.2, 3, 2, 1.1]],
};

const ROSY = 0xc6b19b, MARBLE = 0xb9aa9c;
const paints = {
  name: 'parasiou-voda paints', at: AT, seed: 21783, levels: 7, gf: 4.6, fh: 3, back: 0, first: 1, sun: true, paint: ROSY, slab: [0.22, 0xcfc5b6], worn: 0.25, flats: { rail: 'bars', iron: 0xb9b3a8, cloth: 0x2f7d66, stripes: false },
  ring: [[-4.0, -29.4, 1], [-5.5, -5.7, 1], [-22.2, -6.7, 0], [-21.2, -21.8, 2], [-17.1, -21.5, 2], [-16.5, -30.2, 0]],
  frames: { E: { wall: 0 }, S: { wall: 1 } },
  storeys: { 0: [[4.2, 'flats'], [6, 'blind'], [11.8, 'flats'], [13.6, 'blind'], [19.4, 'flats'], [23.75, 'blind']], 1: [[12.1, 'blind'], [16.73, 'flats']] },
  plain: [['S', 0, 3.4, -0.8, 4.6, 0, 0xa89f92, 0.5], ['S', 3.4, null, -0.8, 4.6, 0, MARBLE], ['E', 0, 6.2, -0.8, 4.6, 0, MARBLE], ['E', 6.2, null, -0.8, 4.6, 0, 0xc9b28f, 0.4]],
  panes: [...[1, 2, 3, 4, 5, 6].flatMap((k) => [['S', 9.6, 11, 2.5 + 3 * k, 4 + 3 * k, 0.04, WINDOW, 0, 1, k], ['S', 4.2, 5.8, 2.5 + 3 * k, 4 + 3 * k, 0.04, WINDOW, 0, 1, k], ['E', 4.4, 5.8, 2.5 + 3 * k, 4 + 3 * k, 0.04, WINDOW, 0, 1, k], ['E', 12, 13.4, 2.5 + 3 * k, 4 + 3 * k, 0.04, WINDOW, 0, 1, k], ['E', 20.4, 21.8, 2.5 + 3 * k, 4 + 3 * k, 0.04, WINDOW, 0, 1, k]]),
    ['E', 3.6, 5.9, 0.2, 4, 0.05, BIG, SMALL], ['E', 1.6, 3, 0.2, 4, 0.05, SHOP, MARKET], ['E', 8.6, 10, 1.2, 3.4, 0.04, WINDOW, 0, 1, 1], ['E', 13.6, 15, 1.2, 3.4, 0.04, WINDOW, 0, 1, 1], ['E', 18.6, 20.4, 0, 2.7, 0.05, DOOR]],
  boxes: [...[[7.4, 8], [11.4, 12], [15.6, 16.7]].map(([a, z]) => ['S', a, z, -0.8, 4.6, 0, 0.15, 0xc9b8aa]), ['E', 0, 0.45, -0.8, 4.6, 0, 0.15, 0xc9b8aa], ['E', 3.05, 3.5, -0.8, 4.6, 0, 0.15, 0xc9b8aa], ['E', 5.95, 6.4, -0.8, 4.6, 0, 0.15, 0xc9b8aa], ['S', 2.5, 3.3, 2.4, 3, 0, 0.35, 0xcbcac4], ['E', 8.3, 10.3, 0.95, 1.12, 0, 0.5, 0xc6bdaf]],
  rails: [['E', 8.3, 10.3, 1.12, 0.9, 0.48, 'bars', 0x3b3a37]],
  boards: [['S', 8.05, 11.35, 0.2, 4.15, 0.06, 'vitex', 0.15], ['S', 12.05, 15.55, 0.2, 4.15, 0.06, 'chroma', 0.1], ['E', 0.5, 1.55, 0.2, 4.15, 0.06, 'cans', 0.15], ['S', 3.55, 7.35, 2.95, 3.85, 0.09, 'electric', 0.15], ['S', 3.55, 7.35, 0, 2.93, 0.06, 'bench', 0.15], ['S', 0.2, 2.4, 0, 3.6, 0.06, 'pots']],
  cloths: [['S', 3.5, 7.4, 4.5, 1, 0.6, 0xc9b19c], ['S', 12.4, 16.5, 10.5, 1.5, 1.1, 0x2c7460], ['S', 12.4, 16.5, 22.4, 1.4, 0.8, 0x2f7d66], ['E', 0.3, 4, 10.5, 1.5, 0.8, 0x5fae92], ['E', 6.3, 11.6, 13.5, 1.5, 0.8, 0xd9d6cc], ['E', 0.3, 4, 22.4, 1.4, 0.5, 0x2f7d66]],
  street: [['clear', 'E', 10.7, 2.3, 1.8, 'tree'], ['clear', 'E', 25.7, 2.8, 1.8, 'tree'], ['mulberry', 'S', 11.7, 2, 1], ['mulberry', 'S', 3.2, 2, 1], ['mulberry', 'E', 1.4, 2.4, 0.9], ['mulberry', 'E', 6.2, 2.4, 1], ['mulberry', 'E', 11.6, 2.4, 1], ['mulberry', 'E', 16.6, 2.4, 1]],
  pictures: { vitex: [310, 371, vitex], chroma: [290, 327, chroma], electric: [400, 95, electric], bench: [270, 208, bench], pots: [190, 311, pots], cans: [100, 376, (g, w, h) => { ground(g, w, h, '#2f5277'), goods(g, 4, h * 0.45, w - 8, h * 0.5, 6, ['#e2e3de', '#3f8f86', '#b9c4c4', '#54789b'], 6), box(g, 0, h * 0.95, w, h * 0.05, '#c42027'); }] },
  glows: [['S', 9.7, 1.3, 3.2, 2.6, 2, 1.1], ['S', 5.5, 1.2, 2.8, 2, 1.9, 0.9]],
};

const GREY = 0xa8a093;
const grey = {
  name: 'parasiou-voda grey', at: AT, seed: 17175, levels: 6, gf: 4.1, fh: 3.05, back: 0, first: 1, sun: true, paint: GREY, slab: [0.24, 0xb5ada0], worn: 0.45, flats: { rail: 'bars', iron: 0x55524d, cloth: 0xaab0ae, stripes: false },
  ring: [[17.7, 18.6, 0], [17.1, 30.3, 1], [3.3, 29.7, 1], [3.9, 17.9, 0]],
  frames: { B: { wall: 1 }, W: { wall: 2 } },
  storeys: { 2: [[2.7, 'blind'], [10.3, 'flats'], [11.81, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.1, 0, 0x9d9588, 0.5], ['B', 0, null, -0.8, 4.1, 0, 0x9d9588, 0.5]],
  panes: [['W', 5.8, 7.6, 0, 2.5, 0.05, DOOR], ['W', 8.7, 9.9, 1.3, 2.9, 0.04, WINDOW, 0, 1, 1], ...[1, 2, 3, 4, 5].map((k) => ['W', 0.5, 2.2, 2.35 + 3.05 * k, 3.1 + 3.05 * k, 0.04, WINDOW, 0, 1, k])],
  boxes: [['W', 8.6, 10, 0.2, 1, 0, 0.05, 0xc4c1b8], ['W', 8.5, 10.1, 1.1, 1.25, 0, 0.15, 0xb5ada0], ['W', 5.35, 5.7, -0.8, 4.1, 0, 0.12, GREY], ['W', 2.5, 2.85, -0.8, 4.1, 0, 0.12, GREY]],
  boards: [['W', 0.5, 2.2, 0.1, 2.1, 0.06, 'shut'], ['W', 2.9, 5.3, 0, 3.3, 0.06, 'dark']],
  street: [['clear', 'W', 6.7, 1.8, 1.6, 'tree'], ['mulberry', 'W', 2.8, 1.6, 0.9], ['mulberry', 'W', 7.9, 1.6, 0.9]],
  pictures: { shut: [140, 160, leaves], dark: [60, 80, (g, w, h) => { ground(g, w, h, '#1b1a19'), box(g, 0, 0, w, h * 0.1, '#33312e'); }] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_18': { 17176: clean, 19436: paperShop, 19548: petshop, 21783: paints, 17175: grey } };
