// Ευριπίδου with Μενάνδρου and Αριστοφάνους. Measured on Mapillary 672388867322873, 354955489935502, 3229954147233095, 1115177662391431, 150847967440967, 1031524877786675 (9 April 2022)
// and 370605434830408, 126017813366790, 1348394875641364 (8 April 2022). The panoramas stand where their own list has them, not where the straightened sheets put them.
// Phone numbers and addresses on the signs are left out on purpose.
import { BIG, DOOR, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-931, -535];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (g, w, h, col, dark, step = 7) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 2; y < h; y += step) g.fillRect(0, y, w, 2); };
/** Fat letters that mean nothing, as they stand on every shutter here. */
const throwUp = (g, x, y, wide, high, fill, line, seed, n = 4) => {
  const r = dice(seed * 7919), b = wide / n; (g.lineJoin = 'round'), (g.lineCap = 'round');
  for (let k = 0; k < n; k++) {
    const a = x + b * (k + 0.5), t = y + high * (0.5 + 0.08 * (r() - 0.5)), lean = (r() - 0.5) * 0.4; g.save(), g.translate(a, t), g.rotate(lean), (g.strokeStyle = line), (g.fillStyle = fill), (g.lineWidth = Math.max(3, high * 0.045));
    g.beginPath(), g.roundRect(-b * 0.56, -high * 0.46, b * 1.12, high * 0.92, Math.min(b, high) * 0.34), g.fill(), g.stroke();
    const kind = Math.floor(r() * 3); (g.lineWidth = Math.max(4, high * 0.07)), g.beginPath();
    if (kind === 0) g.moveTo(-b * 0.12, -high * 0.2), g.lineTo(b * 0.12, -high * 0.17), g.moveTo(-b * 0.1, high * 0.14), g.lineTo(b * 0.14, high * 0.12); else if (kind === 1) g.moveTo(b * 0.5, -high * 0.12), g.lineTo(-b * 0.05, -high * 0.1), g.moveTo(-b * 0.5, high * 0.16), g.lineTo(b * 0.08, high * 0.14); else g.moveTo(0, high * 0.42), g.lineTo(b * 0.02, high * 0.12), g.moveTo(0, -high * 0.2), g.lineTo(0, -high * 0.08);
    g.stroke(), g.restore();
  }
};
const tags = (g, w, h, seed, n, cols) => { const r = dice(seed); for (let k = 0; k < n; k++) { let x = w * r() * 0.8, y = h * (0.15 + 0.75 * r()); (g.strokeStyle = cols[k % cols.length]), (g.lineWidth = 2.5), g.beginPath(), g.moveTo(x, y); for (let j = 0; j < 7; j++) (x += w * 0.035), g.lineTo(x, y + (r() - 0.5) * h * 0.12); g.stroke(); } };
const shutter = (col, dark, seed, fill, line, scribble = ['#222']) => (g, w, h) => { slats(g, w, h, col, dark); if (fill) throwUp(g, w * 0.06, h * 0.4, w * 0.84, h * 0.5, fill, line, seed); tags(g, w, h, seed + 3, 4, scribble); };
const lattice = (g, x, y, w, h, col, a = 14) => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1.2), g.beginPath(); for (let k = -h; k < w + h; k += a) g.moveTo(x + k, y), g.lineTo(x + k + h, y + h), g.moveTo(x + k + h, y), g.lineTo(x + k, y + h); g.stroke(), g.restore(); };
const shoe = (g, x, y, s, col, sole) => { (g.fillStyle = sole), g.fillRect(x, y + s * 0.42, s * 1.3, s * 0.12), (g.fillStyle = col), g.beginPath(), g.moveTo(x, y), g.lineTo(x + s * 0.45, y), g.lineTo(x + s * 0.8, y + s * 0.24), g.quadraticCurveTo(x + s * 1.3, y + s * 0.26, x + s * 1.28, y + s * 0.44), g.lineTo(x, y + s * 0.44), g.fill(); };

// ---- Giru: arcade with a cut corner
function giruSign(g, w, h) {
  ground(g, w, h, '#cf2f23'); (g.strokeStyle = '#f3ddd0'), (g.lineWidth = 3), g.strokeRect(3, 3, w - 6, h - 6);
  for (const x of [0.02, 0.88]) (g.fillStyle = '#e9d3b4'), g.fillRect(w * x, h * 0.1, w * 0.1, h * 0.8), (g.fillStyle = '#a4582c'), g.fillRect(w * (x + 0.03), h * 0.2, w * 0.04, h * 0.6);
  says(g, 'GIRU RESTAURANT', w / 2, h * 0.53, w * 0.7, 'slab', h * 0.56, '#fbf3ea');
}
function giruShop(g, w, h) {
  ground(g, w, h, '#a81d1c'); const r = dice(9); (g.fillStyle = '#c9281f'), g.fillRect(0, 0, w, h * 0.17), says(g, 'GIRU RESTAURANT', w / 2, h * 0.085, w * 0.7, 'slab', h * 0.09, '#f6ded0');
  (g.fillStyle = '#1b1716'), g.fillRect(w * 0.13, h * 0.2, w * 0.74, h * 0.8), (g.fillStyle = '#ffd9a0'), g.fillRect(w * 0.18, h * 0.25, w * 0.64, h * 0.05);
  (g.fillStyle = '#8c9094'), g.fillRect(w * 0.18, h * 0.6, w * 0.45, h * 0.1); for (let k = 0; k < 14; k++) (g.fillStyle = ['#b4632c', '#d2a04c', '#7d3b20', '#6f8a3c'][k % 4]), g.fillRect(w * (0.19 + 0.43 * r()), h * 0.56, w * 0.03, h * 0.045);
  for (const x of [0.01, 0.89]) for (let k = 0; k < 6; k++) (g.fillStyle = '#e8dcc8'), g.fillRect(w * x, h * (0.2 + 0.13 * k), w * 0.1, h * 0.11), (g.fillStyle = ['#b0552a', '#d09a3c', '#8f2f22'][k % 3]), g.beginPath(), g.arc(w * (x + 0.05), h * (0.255 + 0.13 * k), h * 0.035, 0, 7), g.fill();
}
const cream = (g, w, h) => { ground(g, w, h, '#d9c98f'); throwUp(g, w * 0.1, h * 0.55, w * 0.6, h * 0.3, '#4a4a3e', '#23231f', 31, 3); tags(g, w, h, 12, 5, ['#2b2b2b', '#a8415a']); };
const LIME = 0xd5cfc3, FIN = 0xe4dfd4, FOOT = 0xdcd5c2;
const up = [0, 1, 2, 3].map((k) => 4.3 + 3.1 * k);
const giru = {
  name: 'eyripidou-aristofanous giru', at: AT, seed: 30090, levels: 5, gf: 4.3, fh: 3.1, back: 0, first: 1, paint: LIME, slab: [0.2, 0xe4dfd4], worn: 0.3,
  ring: [[9.8, -18.8, 0], [26.5, -12.9, 2], [26.5, 0.8, 1], [11, -2.55, 1], [7.7, -7, 1]],
  frames: { S: { wall: 2 }, C: { wall: 3 }, W: { wall: 4 }, A: { wall: 2, from: [1.13, -3], to: [15.86, -3] }, B: { wall: 3, from: [1.29, -3], to: [4.41, -3] }, D: { wall: 4, from: [0, -3], to: [10.69, -3] }, e1: { wall: 2, from: [15.86, -3], to: [15.86, 0] }, e2: { wall: 4, from: [0, 0], to: [0, -3] } },
  storeys: { 2: [[15.86, 'blind']], 3: [[5.54, 'blind']], 4: [[11.99, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.3, 0, 0x8d887e], ['B', 0, null, -0.8, 4.3, 0, 0x8f1f1c], ['D', 0, null, -0.8, 4.3, 0, 0xcbbd8c], ['e1', 0, null, -0.8, 4.3, 0, FOOT], ['e2', 0, null, -0.8, 4.3, 0, 0xd9c98f]],
  panes: [['A', 4.7, 7, 0, 2.9, 0.05, DOOR], ['A', 11.2, 14.2, 0.2, 2.8, 0.05, BIG, SMALL], ['D', 5.2, 7.2, 0, 2.8, 0.05, DOOR], ['D', 1, 4.6, 0.3, 2.9, 0.05, SHOP, SMALL],
    ...up.flatMap((y, k) => [['S', 0.9, 4.1, y + 0.16, y + 2.98, 0.04, WINDOW, 0, 1, k + 1], ['S', 5.28, 15.5, y + 0.16, y + 2.98, 0.04, WINDOW, 0, 4, k + 1], ['C', 0.5, 2.9, y + 0.16, y + 2.98, 0.04, WINDOW, 0, 1, k + 1], ['W', 0.38, 11.6, y + 0.16, y + 2.98, 0.04, WINDOW, 0, 4, k + 1]])],
  boxes: [
    ...[0, 5.1, 10.2, 15.25].map((u) => ['S', u, u + 0.6, -0.8, 4.3, -0.6, 0, FOOT]), ['C', 0, 0.55, -0.8, 4.3, -0.55, 0, FOOT], ['C', 4.98, 5.53, -0.8, 4.3, -0.55, 0, FOOT], ...[0.05, 5.6].map((u) => ['W', u, u + 0.6, -0.8, 4.3, -0.6, 0, FOOT]),
    ['S', 0, 15.86, 4.12, 4.42, 0, 0.35, FIN], ['C', 0, 5.54, 4.12, 4.42, 0, 0.34, FIN], ['W', 0, 11.99, 4.12, 4.42, 0, 0.35, FIN],
    ...[5, 7.55, 10.1, 12.65, 15.5].map((u) => ['S', u, u + 0.28, 4.42, 16.7, 0, 0.22, FIN]), ...[0.1, 3.0, 5.85, 8.7, 11.6].map((u) => ['W', u, u + 0.28, 4.42, 16.7, 0, 0.22, FIN]),
    ...up.slice(1).flatMap((y) => [['S', 5.28, 15.5, y - 0.1, y + 0.14, 0, 0.16, FIN], ['W', 0.38, 11.6, y - 0.1, y + 0.14, 0, 0.16, FIN]]),
    ...up.slice(1, 3).map((y) => ['S', 0.5, 4.7, y - 0.16, y + 0.04, 0, 1.15, 0x9c5347]), ['C', 3.1, 3.32, 4.42, 16.7, 0, 0.2, 0xb9bab8],
    ['S', 0, 15.86, 16.6, 16.85, 0, 0.55, FIN], ['C', 0, 5.54, 16.61, 16.84, 0, 0.5, FIN], ['W', 0, 11.99, 16.6, 16.85, 0, 0.55, FIN],
  ],
  floors: [['S', [[0, 0], [15.86, 0], [15.86, -3.05], [1.13, -3.05]], 4.28, false, 0xb9b3a5], ['C', [[0, 0], [5.54, 0], [4.4, -3.05], [1.3, -3.05]], 4.28, false, 0xb9b3a5], ['W', [[0, 0], [11.99, 0], [10.68, -3.05], [0, -3.05]], 4.28, false, 0xb9b3a5]],
  rails: up.slice(1, 3).map((y) => ['S', 0.52, 4.68, y + 0.04, 0.95, 1.1, 'bars', 0xe9e4da]),
  cloths: [['S', 0.7, 5, 4.1, 0.45, 1.3, 0x2c2d30], ['W', 6.3, 11.6, 4.1, 0.45, 1.3, 0x2c2d30], ['S', 1, 4, 6.85, 0.8, 0.6, 0xa69b88], ['S', 5.4, 7.4, 6.85, 0.7, 0.7, 0x8d857a], ['S', 7.95, 9.95, 6.85, 0.8, 0.5, 0xb3a894], ['W', 3.4, 5.7, 6.85, 0.8, 0.6, 0xb3a894], ['W', 9.1, 11.4, 9.95, 0.8, 0.6, 0xa69b88]],
  boards: [['C', 0.3, 5.25, 3.25, 4.4, 0.4, 'giruSign', 0.45], ['B', 0.02, 3.1, 0, 3.4, 0.06, 'giruShop', 0.45], ['A', 0.05, 4.3, 0, 3.4, 0.06, 'giruShop', 0.45], ['A', 7.6, 10.7, 0, 3.1, 0.06, 'grey'], ['A', 11, 14.4, 2.85, 3.4, 0.08, 'strip', 0.1], ['D', 7.6, 10.6, 0, 3, 0.06, 'cream'], ['S', 5.12, 5.68, 0, 2.2, 0.03, 'foot'], ['C', 0.02, 0.53, 0, 2.2, 0.03, 'foot'], ['C', 5, 5.51, 0, 2.2, 0.03, 'foot']],
  pictures: {
    giruSign: [520, 122, giruSign], giruShop: [400, 340, giruShop], cream: [220, 220, cream], grey: [230, 230, shutter('#77756f', '#5a5852', 5, '#d8d8d4', '#1d1d1d')], strip: [300, 48, (g, w, h) => { ground(g, w, h, '#d8c52c'); (g.fillStyle = '#27305e'); for (let k = 0; k < 11; k++) g.fillRect(14 + 25 * k, 15, 9 + 5 * (k % 3), 18); }],
    foot: [60, 220, (g, w, h) => { ground(g, w, h, '#ded7c6'); for (let k = 0; k < 4; k++) (g.fillStyle = ['#b0552a', '#c8973e', '#9b2f24', '#6f8440'][k]), g.fillRect(7, 8 + k * 38, w - 14, 32); tags(g, w, h, 21, 5, ['#5a3f8a', '#333', '#b3466a']); }],
  },
  glows: [['A', 2.2, 1.4, 3, 3, 2, 1.4], ['B', 1.5, 1.4, 3, 2.4, 2, 1.4]],
  street: [['orange', 'S', 2.3, 1.9, 1.1], ['orange', 'S', 7.1, 1.9, 1.1], ['orange', 'S', 13, 1.9, 1], ['planter', 'C', 0.9, 0.9], ['planter', 'C', 4.4, 0.9], ['bush', 'C', 1.9, 0.9, 0.7], ['bollard', 'W', 4, 1.9], ['bollard', 'W', 6, 1.9], ['bollard', 'W', 8, 1.9], ['bollard', 'W', 10, 1.9]],
};

// ---- the green corner
const GREEN = 0x79b592, MINT = 0x3f9e6a;
function western(g, w, h) {
  ground(g, w, h, '#f0cf1d'); (g.fillStyle = '#2c2a28'), g.fillRect(0, 0, w * 0.4, h); g.textAlign = 'left';
  says(g, 'ALPHA FOTOS', w * 0.2, h * 0.17, w * 0.34, 'plain', h * 0.16, '#e9c83a'); ['ΕΚΤΥΠΩΣΕΙΣ', 'ΦΩΤΟΓΡΑΦΙΕΣ', 'ΤΗΛΕΦΩΝΙΚΟΙ ΘΑΛΑΜΟΙ'].forEach((t, k) => says(g, '• ' + t, w * 0.2, h * (0.4 + 0.2 * k), w * 0.36, 'plain', h * 0.13, '#eceae4'));
  (g.fillStyle = '#1d1c1a'), g.fillRect(w * 0.42, h * 0.1, w * 0.56, h * 0.55), says(g, 'WESTERN', w * 0.65, h * 0.24, w * 0.4, 'plain', h * 0.27, '#f0cf1d', 900), says(g, 'UNION', w * 0.72, h * 0.5, w * 0.3, 'plain', h * 0.27, '#f0cf1d', 900), says(g, 'ΜΕΤΑΦΟΡΑ ΧΡΗΜΑΤΩΝ', w * 0.7, h * 0.82, w * 0.54, 'plain', h * 0.17, '#1d1c1a');
}
function fuji(g, w, h) {
  ground(g, w, h, '#1c8f57'); (g.fillStyle = '#e8ebe6'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.2, 0), g.lineTo(w * 0.1, h), g.lineTo(0, h), g.fill(); (g.fillStyle = '#29307a'), g.beginPath(), g.moveTo(w * 0.12, h), g.lineTo(w * 0.18, h * 0.62), g.lineTo(w, h * 0.62), g.lineTo(w, h), g.fill();
  says(g, 'FUJIFILM', w * 0.44, h * 0.34, w * 0.44, 'plain', h * 0.5, '#f4f6f2', 900), says(g, 'DIGITAL PRINT SHOP', w * 0.46, h * 0.82, w * 0.5, 'plain', h * 0.26, '#eef0f4');
  [['#2a9d9a', 0.14], ['#cf3a2b', 0.36], ['#27418f', 0.56]].forEach(([c, y]) => ((g.fillStyle = c), g.beginPath(), g.ellipse(w * 0.85, h * y, w * 0.13, h * 0.1, 0, 0, 7), g.fill()));
}
function alpha(g, w, h) {
  ground(g, w, h, '#17a06a'); says(g, 'ALPHA FOTOS & MONEY TRANSFER', w * 0.5, h * 0.24, w * 0.9, 'plain', h * 0.3, '#d9362c', 900);
  for (let k = 0; k < 5; k++) (g.fillStyle = ['#23272a', '#c9d3d6', '#8e2f38', '#d6a24a', '#2b3037'][k]), g.fillRect(w * (0.1 + 0.18 * k), h * 0.56, w * 0.08, h * 0.28); (g.fillStyle = '#e6eee8'), g.fillRect(0, 0, w, 4), g.fillRect(0, h - 4, w, 4);
}
function vitrine(g, w, h) {
  ground(g, w, h, '#a9c4b0'); (g.fillStyle = '#26302f'), g.fillRect(8, 8, w - 16, h - 16); (g.fillStyle = 'rgba(190,215,205,.25)'); for (let k = 0; k < 4; k++) g.fillRect(8, h * (0.5 + 0.12 * k), w - 16, 5);
  [[0.12, '#e8ece9'], [0.3, '#4c9fb4'], [0.45, '#e8ece9'], [0.7, '#2f6fae']].forEach(([x, c]) => ((g.fillStyle = c), g.fillRect(w * x, h * 0.38, w * 0.11, h * 0.12)));
  (g.fillStyle = '#b52a2a'), g.fillRect(w * 0.06, h * 0.08, w * 0.4, h * 0.2), (g.fillStyle = '#b23f9c'), g.fillRect(w * 0.62, h * 0.24, w * 0.28, h * 0.08), (g.fillStyle = '#8fb39b'), g.fillRect(w * 0.6, 8, 7, h - 16);
}
function poster(g, w, h) {
  ground(g, w, h, '#e9ebe4'); (g.fillStyle = '#4fae50'), g.fillRect(0, 0, w, h * 0.06), g.fillRect(0, h * 0.62, w, h * 0.05); const r = dice(44);
  for (let k = 0; k < 9; k++) (g.fillStyle = ['#c8303a', '#3a4348', '#7c2f38'][k % 3]), g.beginPath(), g.arc(w * (0.15 + 0.7 * r()), h * (0.1 + 0.48 * r()), w * 0.08, 0, 7), g.fill(); (g.fillStyle = '#b9b6ac'), g.fillRect(0, h * 0.68, w, h * 0.32), throwUp(g, 6, h * 0.75, w * 0.8, h * 0.2, '#b9b6ac', '#1f7a4c', 8, 3), tags(g, w, h * 0.9, 13, 6, ['#222', '#111']);
}
function mohin(g, w, h) {
  ground(g, w, h, '#1187b8'); (g.fillStyle = '#eef3f4'), g.beginPath(), g.arc(w * 0.07, h * 0.3, h * 0.19, 0, 7), g.fill(), says(g, 'M', w * 0.07, h * 0.31, w, 'plain', h * 0.24, '#2b3a83', 900);
  says(g, 'MOHIN TELECOM', w * 0.49, h * 0.2, w * 0.7, 'plain', h * 0.27, '#e23a8e', 900), says(g, 'Mobile Hardware & Software Repairing', w * 0.5, h * 0.42, w * 0.7, 'plain', h * 0.13, '#f1f5f5'), says(g, 'Photo, Photocopy, Laminating, CD+DVD Writing', w * 0.47, h * 0.62, w * 0.72, 'plain', h * 0.11, '#f3e9a5');
  (g.fillStyle = '#e8edee'), g.fillRect(0, h * 0.73, w, h * 0.14); for (let k = 0; k < 9; k++) (g.fillStyle = ['#2b4d9b', '#333', '#c0392b'][k % 3]), g.fillRect(w * (0.03 + 0.108 * k), h * 0.77, w * 0.07, h * 0.06); (g.fillStyle = '#20242c'), g.fillRect(w * 0.87, h * 0.08, w * 0.05, h * 0.36), (g.fillStyle = '#e8a23a'), g.fillRect(w * 0.93, h * 0.08, w * 0.05, h * 0.36);
}
const makkah = (g, w, h) => { ground(g, w, h, '#e4dfd2'); says(g, 'مکہ شاپنگ سنٹر', w / 2, h * 0.24, w * 0.86, 'plain', h * 0.3, '#c0442c'), says(g, 'ΕΙΔΗ ΤΑΞΕΙΔΙΟΥ', w / 2, h * 0.57, w * 0.9, 'plain', h * 0.17, '#2a63a0'), says(g, 'ΗΛΕΚΤΡΙΚΑ ΕΙΔΗ', w / 2, h * 0.76, w * 0.9, 'plain', h * 0.17, '#b5342c'), says(g, 'ΛΕΥΚΑ ΕΙΔΗ   ΡΟΛΟΓΙΑ', w / 2, h * 0.92, w * 0.7, 'plain', h * 0.09, '#333'); };
const friends = (g, w, h) => { ground(g, w, h, '#6d2a1c'); const r = dice(6); for (let k = 0; k < 70; k++) (g.fillStyle = ['#c23b25', '#d98a2b', '#5f8a35', '#e4c24a'][k % 4]), g.beginPath(), g.arc(w * (0.45 + 0.55 * r()), h * r(), 6 + 7 * r(), 0, 7), g.fill(); (g.fillStyle = '#e9c62e'), g.fillRect(0, 0, w * 0.5, h * 0.72), says(g, 'Friends Store', w * 0.25, h * 0.35, w * 0.46, 'slab', h * 0.34, '#8a2119'); };
const eye = (g, w, h) => { ground(g, w, h, '#3f9e6a'); (g.fillStyle = '#e6c23a'), g.beginPath(), g.ellipse(w / 2, h * 0.55, w * 0.42, h * 0.08, 0, 0, 7), g.fill(), (g.strokeStyle = '#c0322b'), (g.lineWidth = 5), g.stroke(), (g.fillStyle = '#2b2b2b'), g.beginPath(), g.arc(w / 2, h * 0.55, w * 0.14, 0, 7), g.fill(), tags(g, w, h, 19, 5, ['#2a2350', '#1d1d1d', '#c0322b']); };
const jamb = (g, w, h) => { ground(g, w, h, '#c22a83'); (g.fillStyle = '#1a6fa6'), g.fillRect(0, h * 0.4, w, h * 0.6); (g.fillStyle = 'rgba(255,255,255,.75)'); for (let k = 0; k < 14; k++) g.fillRect(w * 0.15, h * (0.05 + 0.06 * k), w * (0.4 + 0.08 * (k % 4)), 4); (g.fillStyle = '#e0c22d'), g.fillRect(0, h * 0.86, w, h * 0.1); };
const HONEY = 0xe0cda3, EDGE = 0xe6dfd0, high = [5.4, 8.6, 11.8, 15];
const green = {
  name: 'eyripidou-aristofanous green', at: AT, seed: 15833, levels: 4, gf: 5.4, fh: 3.2, back: 0, first: 1, paint: HONEY, slab: [0.24, EDGE], worn: 0.3,
  ring: [[16.2, 17.1, 0], [6.4, 16.7, 1], [6.2, 14, 1], [2.9, 13.4, 1], [1.4, 6.2, 1], [4.7, 4.8, 1], [12.6, 5.9, 2], [12.7, 7.8, 1], [17, 9, 0]],
  frames: { P: { wall: 1 }, Q: { wall: 2 }, W: { wall: 3 }, F: { wall: 4 }, N: { wall: 5 }, J: { wall: 6 }, K: { wall: 7 } },
  storeys: { 1: [[2.71, 'blind']], 2: [[3.35, 'blind']], 3: [[7.35, 'blind']], 4: [[3.58, 'blind']], 5: [[7.98, 'blind']], 6: [[1.9, 'blind']], 7: [[4.46, 'blind']] },
  plain: [['W', 0, null, -0.8, 5.4, 0, GREEN, 0.5], ['F', 0, null, -0.8, 5.4, 0, GREEN, 0.4], ['N', 0, null, -0.8, 5.4, 0, 0xa8a49b, 0.5], ['K', 0, null, -0.8, 5.4, 0, 0x34332f], ['J', 0, null, -0.8, 5.4, 0, MINT], ['P', 0, null, -0.8, 5.4, 0, 0xb9b1a0, 0.6], ['Q', 0, null, -0.8, 5.4, 0, 0xb9b1a0, 0.6]],
  panes: high.slice(0, 3).flatMap((y, k) => [['W', 0.9, 6.5, y + 0.1, y + 2.4, 0.04, WINDOW, 0, 3, k + 1], ['F', 0.7, 2.9, y + 0.1, y + 2.4, 0.04, WINDOW, 0, 1, k + 1], ['N', 0.7, 7.3, y + 0.1, y + 2.4, 0.04, WINDOW, 0, 3, k + 1], ['K', 1, 3.4, y + 0.14, y + 3.08, 0.04, WINDOW, 0, 1, k + 1]]),
  boxes: [
    // the three fronts meet at open angles, so each slab runs on a little to close the gap at the corner
    ...high.flatMap((y, k) => [['W', -0.25, 7.3, y - 0.12, y + 0.12, 0, 1.2, EDGE], ['F', -0.2, 3.95, y - 0.11, y + 0.11, 0, 1.2, EDGE], ['N', 0.05, 8.1, y - 0.1, y + 0.1, 0, 1.2, EDGE]]),
    ['W', 6.7, 7.25, -0.8, 5.28, 0, 0.12, GREEN], ['F', 0, 0.25, -0.8, 5.28, 0, 0.1, GREEN], ['N', 2.2, 2.72, -0.8, 4.1, 0, 0.14, MINT], ['K', 3.35, 4.4, -0.8, 4.6, 0, 0.1, MINT],
    ['W', 4.6, 5.6, 3.35, 4.1, 0.05, 0.45, 0xdad9d2], ['N', 7.0, 7.8, 4.4, 5, 0, 0.35, 0xd6d5ce],
  ],
  rails: [...high.slice(0, 3).flatMap((y) => [['W', -0.2, 7.25, y + 0.12, 0.95, 1.14, 'ornate', 0x2c2a28], ['F', -0.15, 3.9, y + 0.11, 0.95, 1.14, 'ornate', 0x2c2a28], ['N', 0.1, 8.05, y + 0.1, 0.95, 1.14, 'ornate', 0x2c2a28]])],
  boards: [
    ['W', 0.5, 3.4, 0.1, 2.7, 0.05, 'vitrine', 0.35], ['W', 0.15, 4.3, 2.72, 3.4, 0.2, 'alpha', 0.3], ['W', 0.15, 4, 3.44, 4.2, 0.18, 'western', 0.35], ['W', 3.45, 4.35, 0, 2.68, 0.07, 'poster'], ['W', 4.45, 6.65, 0, 2.75, 0.05, 'aye'], ['W', 0.5, 3.9, 4.3, 5.2, 0.05, 'grille'], ['W', 4.7, 6.4, 4.3, 5.2, 0.05, 'grille'],
    ['F', 0.3, 2.9, 0, 2.75, 0.05, 'fujiShut'], ['F', 0.1, 3.5, 2.78, 3.48, 0.2, 'fuji', 0.35], ['F', 0.1, 3.5, 3.5, 4.3, 0.22, 'western', 0.4], ['F', 0.4, 3.2, 4.4, 5.2, 0.05, 'grille'], ['F', 2.95, 3.5, 0, 2.7, 0.06, 'silver'],
    ['N', 0.05, 2.15, 0, 2.7, 0.05, 'nine'], ['N', 0.02, 2.18, 2.75, 3.75, 0.16, 'friends', 0.12], ['N', 2.75, 5.65, 2.75, 3.95, 0.2, 'mohin', 0.2], ['N', 2.75, 3.25, 0, 2.7, 0.07, 'jamb'], ['N', 3.27, 5.35, 0, 2.7, 0.05, 'inse'], ['N', 5.37, 5.65, 0, 2.7, 0.07, 'jamb'],
    ['N', 5.72, 7.94, 2.75, 4.35, 0.18, 'makkah', 0.12], ['N', 5.8, 7.2, 0, 2.6, 0.05, 'inse'], ['N', 0.6, 5, 4.4, 5.2, 0.05, 'grille'],
    ['K', 0.4, 3.1, 0, 3.1, 0.05, 'orbs'], ['K', 3.37, 4.38, 0, 3, 0.12, 'eye'], ['K', 0.05, 3.3, 3.2, 4.4, 0.14, 'black'],
  ],
  pictures: {
    western: [460, 100, western], fuji: [400, 84, fuji], alpha: [460, 76, alpha], vitrine: [300, 270, vitrine], poster: [110, 300, poster], mohin: [350, 145, mohin], makkah: [270, 190, makkah], friends: [230, 108, friends], eye: [110, 300, eye], jamb: [55, 280, jamb],
    aye: [230, 280, (g, w, h) => { slats(g, w, h, '#b7b3aa', '#8b877e'); throwUp(g, w * 0.04, h * 0.45, w * 0.86, h * 0.5, '#8e8a86', '#191919', 77, 3); (g.fillStyle = 'rgba(200,110,180,.6)'), g.fillRect(w * 0.6, h * 0.62, w * 0.14, h * 0.25), tags(g, w, h * 0.45, 5, 3, ['#b0508f', '#333']); }],
    fujiShut: [270, 280, (g, w, h) => { slats(g, w, h, '#a9a49c', '#7e7a73'); (g.fillStyle = '#c9354a'); for (const [x, y] of [[0.2, 0.5], [0.8, 0.55], [0.55, 0.48]]) g.beginPath(), g.arc(w * x, h * y, w * 0.09, 0, 7), g.fill(); throwUp(g, w * 0.03, h * 0.5, w * 0.9, h * 0.38, '#5d4fa3', '#1c1a2c', 23, 4), (g.fillStyle = '#e0a52c'), g.fillRect(0, h * 0.92, w, h * 0.08), tags(g, w, h * 0.45, 9, 4, ['#1c7a45', '#24407f']); }],
    silver: [60, 280, (g, w, h) => { ground(g, w, h, '#a3a09b'); (g.fillStyle = '#b8323a'); for (let k = 0; k < 6; k++) g.fillRect(w * 0.2, 30 + 24 * k, w * 0.18, 14), g.fillRect(w * 0.6, 30 + 24 * k, w * 0.18, 14); (g.fillStyle = '#dedcd3'), g.fillRect(6, h * 0.62, w * 0.6, 40); }],
    nine: [220, 270, (g, w, h) => { slats(g, w, h, '#6c5d5a', '#4b403f'); (g.strokeStyle = '#3aa06f'), (g.lineWidth = 12), g.strokeRect(8, h * 0.2, w - 16, h * 0.7), throwUp(g, w * 0.06, h * 0.3, w * 0.84, h * 0.5, '#8d8583', '#1c1c20', 41, 3); }],
    inse: [210, 270, (g, w, h) => { slats(g, w, h, '#8f8580', '#6a615d'); tags(g, w, h * 0.35, 3, 4, ['#1e1e1e']), throwUp(g, w * 0.05, h * 0.36, w * 0.86, h * 0.48, '#d9d9d6', '#3a3a3a', 15, 4); }],
    orbs: [250, 290, (g, w, h) => { slats(g, w, h, '#4c4744', '#33302e'); (g.fillStyle = '#7d2b27'), g.fillRect(0, h * 0.42, w, h * 0.4), throwUp(g, w * 0.04, h * 0.45, w * 0.86, h * 0.36, '#17171a', '#c9c7c2', 27, 4); }],
    black: [300, 110, (g, w, h) => { slats(g, w, h, '#1f1e1d', '#0f0f0f', 12); (g.fillStyle = '#e0a51f'); for (let k = 0; k < 7; k++) g.fillRect(w * (0.08 + 0.12 * k), h * 0.3, w * 0.07, h * 0.12), g.fillRect(w * (0.08 + 0.12 * k), h * 0.62, w * 0.09, h * 0.1); }],
    grille: [240, 70, (g, w, h) => { ground(g, w, h, '#4c4a44'); (g.fillStyle = '#8a7f6e'); for (let x = 2; x < w; x += 10) g.fillRect(x, 0, 3, h); g.fillRect(0, h * 0.33, w, 3), g.fillRect(0, h * 0.66, w, 3); }],
  },
  glows: [['W', 2, 1.4, 2.6, 2.4, 1.9, 1]],
};

// ---- the block with the barred mezzanine
const PALE = 0xe9dcc2, YOLK = 0xd9bf8a, tops = [0, 1, 2, 3, 4].map((k) => 5.9 + 3.05 * k);
const balcony = (f, a, z) => tops.slice(1).flatMap((y) => [[f, a, z, y - 0.18, y + 0.02, 0, 1.1, YOLK]]);
const cindy = (g, w, h) => { ground(g, w, h, '#c63a4c'); (g.fillStyle = '#d8cfc0'), g.fillRect(0, 0, w, h * 0.55), (g.fillStyle = '#c0392b'), g.beginPath(), g.arc(w * 0.09, h * 0.28, h * 0.17, 0, 7), g.fill(), says(g, '亚乐进出口贸易公司', w * 0.57, h * 0.2, w * 0.76, 'plain', h * 0.25, '#a32c2c'), says(g, 'CINDY LIN TRADING COMPANY', w * 0.57, h * 0.44, w * 0.76, 'plain', h * 0.13, '#7d2a2a'); (g.fillStyle = 'rgba(255,225,215,.6)'), g.fillRect(w * 0.1, h * 0.68, w * 0.8, h * 0.06), g.fillRect(w * 0.2, h * 0.82, w * 0.6, h * 0.05); };
const barred = (g, w, h) => { ground(g, w, h, '#5e5a52'); (g.fillStyle = '#2e2f30'), g.fillRect(6, 5, w - 12, h - 10), (g.fillStyle = '#b9b1a0'); for (let x = 8; x < w; x += 12) g.fillRect(x, 4, 2.5, h - 8); for (const y of [0.3, 0.6]) g.fillRect(4, h * y, w - 8, 2.5); };
const mezz = {
  name: 'eyripidou-aristofanous mezzanine', at: AT, seed: 7177, levels: 6, gf: 5.9, fh: 3.05, back: 0, first: 1, paint: PALE, slab: [0.2, YOLK], worn: { S: 0.2, E: 0.2 },
  ring: [[-16.3, -21.3, 0], [-2.5, -18.6, 1], [-5.5, -5.8, 1], [-18.6, -8.5, 0]],
  frames: { E: { wall: 1 }, S: { wall: 2 } },
  storeys: { 1: [[13.15, 'blind']], 2: [[13.38, 'blind']] },
  plain: [['E', 0, null, -0.8, 5.9, 0, 0xd0c1ab, 0.15], ['S', 0, null, -0.8, 5.9, 0, 0xd0c1ab, 0.15]],
  panes: [['E', 7.9, 10.6, 0, 2.9, 0.05, DOOR], ['E', 11.4, 13, 0.4, 2.9, 0.05, SHOP, SMALL],
    ...tops.flatMap((y, k) => [['E', 1.1, 3.5, y + 0.03, y + 2.95, 0.04, WINDOW, 0, 1, k + 1], ['E', 5.4, 7.4, y + 0.03, y + 2.95, 0.04, WINDOW, 0, 1, k + 1], ['E', 9.3, 11.9, y + 0.03, y + 2.95, 0.04, WINDOW, 0, 1, k + 1], ['S', 0.6, 2.7, y + 0.03, y + 2.95, 0.04, WINDOW, 0, 1, k + 1], ['S', 4.2, 6.1, y + 0.03, y + 2.95, 0.04, WINDOW, 0, 1, k + 1], ['S', 6.9, 8.8, y + 0.03, y + 2.95, 0.04, WINDOW, 0, 1, k + 1], ['S', 10.1, 12.5, y + 0.03, y + 2.95, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [
    ['E', -0.3, 13.15, 3.98, 4.2, 0, 1.5, 0xa9a59c], ['S', 0, 13.7, 3.99, 4.19, 0, 1.5, 0xa9a59c], ['E', 0, 13.15, 5.7, 5.92, 0, 0.3, PALE], ['S', 0, 13.38, 5.71, 5.91, 0, 0.29, PALE],
    ...balcony('E', 0.8, 3.9), ...balcony('E', 9, 12.4), ...balcony('S', 0.4, 2.9), ...balcony('S', 9.8, 12.8), ['E', 0, 13.15, 21, 21.25, 0, 0.45, PALE], ['S', 0, 13.38, 21.01, 21.24, 0, 0.44, PALE],
    ['S', 11, 11.9, 4.25, 4.85, 0.06, 0.45, 0xdbdad3],
  ],
  rails: [...tops.slice(1).flatMap((y) => [['E', 0.82, 3.88, y + 0.02, 0.9, 1.04, 'bars', 0xefe6d2], ['E', 9.02, 12.38, y + 0.02, 0.9, 1.04, 'bars', 0xefe6d2], ['S', 0.42, 2.88, y + 0.02, 0.9, 1.04, 'bars', 0xefe6d2], ['S', 9.82, 12.78, y + 0.02, 0.9, 1.04, 'bars', 0xefe6d2]])],
  boards: [
    ['S', 0.4, 2.5, 0, 3.1, 0.05, 'plainShut'], ['S', 3.3, 5.9, 0, 2.95, 0.05, 'blue'], ['S', 2.7, 6.3, 3, 3.95, 0.16, 'cindy', 0.12], ['S', 6.7, 9.3, 0, 3.1, 0.05, 'plainShut'], ['S', 10, 12.7, 0, 3.1, 0.05, 'white'],
    ['E', 0.5, 3.5, 0, 3.1, 0.05, 'red'], ['E', 4.4, 7, 0, 2.7, 0.05, 'doors', 0.25],
    ...[0.6, 3.7, 6.8, 10].map((u) => ['S', u, u + 2.4, 4.4, 5.5, 0.05, 'barred']), ...[0.9, 4, 7.1, 10.2].map((u) => ['E', u, u + 2.4, 4.4, 5.5, 0.05, 'barred']),
  ],
  pictures: {
    cindy: [400, 106, cindy], barred: [220, 100, barred], white: [270, 300, shutter('#8b857b', '#6a645b', 61, '#dcdad4', '#2a2a2a', ['#a4433a', '#222'])], plainShut: [220, 300, shutter('#8d8376', '#6b6258', 71, null, null, ['#1f1f1f', '#2b2b2b'])], red: [280, 300, shutter('#98908a', '#746c66', 81, null, null, ['#b5353c', '#1f1f1f', '#252525'])],
    blue: [250, 290, (g, w, h) => { slats(g, w, h, '#33475a', '#222f3d'); (g.fillStyle = '#d6d4cd'); for (let k = 0; k < 4; k++) g.beginPath(), g.ellipse(w * 0.5, h * (0.42 + 0.14 * k), w * (0.09 + 0.02 * k), h * 0.065, 0, 0, 7), g.fill(); (g.strokeStyle = '#d58a35'), (g.lineWidth = 5), g.beginPath(); for (let x = 0; x <= w; x += 20) g.lineTo(x, h * (0.72 + 0.03 * Math.sin(x))); g.stroke(); }],
    doors: [260, 270, (g, w, h) => { ground(g, w, h, '#dedbd2'); for (let k = 0; k < 4; k++) (g.fillStyle = '#4b5755'), g.fillRect(8 + (k * (w - 8)) / 4, 34, w / 4 - 14, h - 48), (g.fillStyle = '#eceae2'), g.fillRect(16 + (k * (w - 8)) / 4, 90 + 14 * (k % 2), 26, 34); }],
  },
};

// ---- the shoe shop
const LILAC = 0xb2acad, MARBLE = 0x8b4a42, SAND = 0xa78a70;
const rising = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#e8a53a'), f.addColorStop(0.3, '#d2552e'), f.addColorStop(1, '#b92a2b'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#ffe49a'), g.beginPath(), g.arc(w * 0.13, h * 0.35, h * 0.2, 0, 7), g.fill();
  says(g, '新旭日进出口贸易公司', w * 0.47, h * 0.36, w * 0.42, 'plain', h * 0.24, '#f0c74a'); (g.fillStyle = 'rgba(90,20,20,.6)'), g.fillRect(w * 0.3, h * 0.6, w * 0.32, h * 0.06), g.fillRect(w * 0.34, h * 0.74, w * 0.24, h * 0.06);
  for (let k = 0; k < 8; k++) (g.fillStyle = '#e9e4da'), g.fillRect(w * (0.7 + 0.07 * (k % 4)), h * (k < 4 ? 0.12 : 0.52), w * 0.06, h * 0.33), shoe(g, w * (0.71 + 0.07 * (k % 4)), h * (k < 4 ? 0.2 : 0.6), h * 0.17, ['#2f5f9c', '#333', '#8a4b2c', '#a33'][k % 4], '#222'); tags(g, w * 0.6, h, 14, 3, ['#241a1a']);
};
const glass = (back, word, col) => (g, w, h) => { ground(g, w, h, '#77736d'); (g.fillStyle = back), g.fillRect(7, 7, w - 14, h - 14), shoe(g, w * 0.22, h * 0.42, w * 0.42, col, '#c9c9c9'); if (word) says(g, word, w * 0.5, h * 0.78, w * 0.85, 'plain', h * 0.085, '#5a4a4a'); lattice(g, 0, 0, w, h, 'rgba(70,66,62,.75)'); };
const aqua = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#5fb8c9'), f.addColorStop(1, '#2f8ca6'), (g.fillStyle = f), g.fillRect(0, 0, w, h), shoe(g, w * 0.38, h * 0.28, h * 0.58, '#b5682c', '#6b4a2c'); for (const [x, y] of [[0.75, 0.2], [0.85, 0.4], [0.2, 0.55]]) (g.fillStyle = '#e9c25a'), g.beginPath(), g.arc(w * x, h * y, 6, 0, 7), g.fill(); (g.strokeStyle = '#5b2f3c'), (g.lineWidth = 3), g.beginPath(); for (let k = 0; k < 12; k++) g.lineTo(w * (0.05 + 0.025 * k), h * (0.2 + 0.07 * (k % 2))); g.stroke(); };
const shoes = {
  name: 'eyripidou-aristofanous shoes', at: AT, seed: 2881, levels: 4, gf: 4.4, fh: 3, back: 0, first: 1, paint: LILAC, slab: [0.2, 0xd9d6d0], worn: 0.2,
  ring: [[-14.9, 11, 0], [-21.7, -1.1, 1], [-8.8, 1.3, 1], [-6.2, 7.6, 0]],
  frames: { N: { wall: 1 }, E: { wall: 2 } },
  storeys: { 1: [[13.12, 'blind']], 2: [[6.82, 'blind']] },
  plain: [['N', 0, 7.7, -0.8, 4.4, 0, MARBLE], ['N', 7.7, null, -0.8, 4.4, 0, SAND, 0.5], ['E', 0, null, -0.8, 4.4, 0, MARBLE]],
  panes: [['N', 1, 2.4, 4.45, 7.28, 0.05, WINDOW, 0, 1, 1], ['N', 4.2, 5.6, 4.45, 7.28, 0.05, WINDOW, 0, 1, 1], ['N', 8.3, 11.4, 4.45, 7.28, 0.05, WINDOW, 0, 2, 1], ['E', 1.2, 2.4, 4.45, 7.28, 0.05, WINDOW, 0, 1, 1], ['E', 4.2, 5.5, 4.45, 7.28, 0.05, WINDOW, 0, 1, 1],
    ...[7.4, 10.4].flatMap((y, k) => [['N', 7.8, 11.6, y + 0.05, y + 2.3, 0.04, WINDOW, 0, 2, k + 2], ['E', 3.6, 6.2, y + 0.05, y + 2.3, 0.04, WINDOW, 0, 1, k + 2]])],
  boxes: [
    ['N', -0.3, 13.1, 4.22, 4.42, 0, 1.4, 0xd9d6d0], ['E', 0, 7.1, 4.23, 4.41, 0, 1.3, 0xd9d6d0], ['N', 0.5, 6.6, 7.4, 13.3, 0, 0.9, LILAC], ['E', 0.1, 3, 7.4, 13.3, 0, 0.6, LILAC],
    ...[7.4, 10.4].flatMap((y) => [['N', 6.62, 12.2, y - 0.1, y + 0.1, 0, 1.3, 0xd9d6d0], ['E', 3.02, 6.8, y - 0.1, y + 0.1, 0, 1.2, 0xd9d6d0]]),
    ['N', 7.75, 8.45, -0.8, 4.2, 0, 0.12, SAND], ['N', 11.95, 13.1, -0.8, 4.2, 0, 0.12, SAND], ['N', 6.9, 7.8, 3.4, 4, 0.05, 0.45, 0xd8d7d0], ['N', 5, 7, -0.8, 1, 0, 0.1, 0x9a5a50],
    ['N', 0, 13.1, 13.3, 13.55, 0, 1, 0xd9d6d0], ['E', 0, 6.8, 13.31, 13.54, 0, 0.7, 0xd9d6d0],
  ],
  rails: [...[7.5, 10.5].flatMap((y) => [['N', 6.65, 12.18, y, 0.95, 1.24, 'ornate', 0x2d3432], ['E', 3.05, 6.78, y, 0.95, 1.14, 'ornate', 0x2d3432]]),
    ...[[1, 2.4], [4.2, 5.6], [8.3, 11.4]].map(([a, z]) => ['N', a, z, 5.2, 1.5, 0.12, 'bars', 0xe6e4df]), ...[[1.2, 2.4], [4.2, 5.5]].map(([a, z]) => ['E', a, z, 5.2, 1.5, 0.12, 'bars', 0xe6e4df])],
  boards: [
    ...[8.2, 11.2].flatMap((y) => [['N', 1.6, 5.4, y, y + 1.5, 0.95, 'bay'], ['E', 0.8, 2.4, y, y + 1.5, 0.65, 'bayEnd']]),
    ['N', 0.1, 6.7, 3, 4.15, 0.2, 'rising', 0.2], ['E', 0.5, 6.7, 3, 4.15, 0.2, 'rising', 0.2], ['N', 0.6, 2.5, 0, 2.95, 0.05, 'words', 0.08], ['N', 2.9, 4.9, 0, 2.95, 0.05, 'home', 0.08], ['N', 5.05, 6.9, 1, 2.95, 0.05, 'home', 0.08], ['N', 4.95, 7.6, -0.05, 1.1, 0.13, 'orange'],
    ['N', 8.6, 11.8, 2.75, 4, 0.1, 'aqua', 0.12], ['N', 8.6, 11.8, 0, 2.7, 0.05, 'graf'], ['E', 0.9, 2.1, 0, 2.95, 0.05, 'sky', 0.08], ['E', 2.4, 3.5, 0, 2.95, 0.05, 'mauve', 0.08], ['E', 3.8, 5.4, 0, 2.95, 0.05, 'home', 0.08], ['E', 5.5, 6.6, 0, 2.7, 0.05, 'inside', 0.45],
  ],
  pictures: {
    bay: [260, 103, barred], bayEnd: [120, 112, barred], rising: [620, 112, rising], words: [190, 290, glass('#dcd6cc', 'NEW SHOES', '#c9b79a')], home: [200, 290, glass('#cfd2d6', 'HOME FASHION', '#2f5f9c')], sky: [120, 280, glass('#3f8fc0', '', '#e9eef0')], mauve: [110, 280, glass('#a98fb8', '', '#e9e2ee')], aqua: [350, 138, aqua],
    orange: [270, 116, (g, w, h) => { ground(g, w, h, '#8f534a'); throwUp(g, w * 0.04, h * 0.08, w * 0.86, h * 0.85, '#dd6a35', '#f0e2d6', 52, 4); }], graf: [320, 270, (g, w, h) => { slats(g, w, h, '#a8a29c', '#7d7772'); (g.fillStyle = '#3d8a5e'), g.fillRect(0, 0, w, h * 0.12), throwUp(g, w * 0.03, h * 0.16, w * 0.88, h * 0.76, '#b9b3ad', '#17171a', 88, 3); }],
    inside: [120, 280, (g, w, h) => { ground(g, w, h, '#2b2522'); const r = dice(3); for (let y = 0; y < 6; y++) { (g.fillStyle = '#c9ad84'), g.fillRect(8, 40 + y * 28, w - 16, 4); for (let k = 0; k < 6; k++) (g.fillStyle = ['#7a2e2c', '#d8d0c4', '#2d4668', '#a8763c'][Math.floor(r() * 4)]), g.fillRect(10 + k * 17, 28 + y * 28, 13, 12); } (g.fillStyle = '#e8dcc0'), g.fillRect(8, 10, w - 16, 6); }],
  },
  glows: [['E', 6, 1.2, 2.4, 1.8, 1.9, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_24': { 30090: giru, 15833: green, 7177: mezz, 2881: shoes } };
