// Καλλιρρόης, the long block of the motorcycle and tyre shops. Measured on Mapillary 639395223944305, 326935896244466, 1152863765662088, 471106974488338, 1485133415281871 and 4934512366654628 (July 2022).
// The photographs lie about 1.7 m to the left of the map's outline along the avenue: the shops are moved by that much, so that both ends of the house come out right.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-294, 965];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const WHITE = 0xe2ddd0, BLUE = 0x474c5c, SHADE = 0x81776a, GREY = 0x47494c, GREEN = 0x2b6452;
const GF = 5.25, FH = 3.05, floorsAt = [0, 1, 2, 3].map((k) => GF + FH * k);

/** Letters nobody can read, for names that are private or not legible. */
const strokes = (g, x, y, wide, high, col, seed) => { const r = dice(seed); g.fillStyle = col; for (let a = x; a < x + wide - high * 0.6; a += high * 0.8) g.fillRect(a, y, high * 0.16, high), g.fillRect(a, y + high * 0.42 * Math.floor(r() * 3), high * 0.55, high * 0.16); };
const scrawl = (g, w, h, n, seed, cols) => { const r = dice(seed); g.lineCap = 'round'; for (let k = 0; k < n; k++) { let x = w * r(), y = h * (0.25 + 0.55 * r()); (g.strokeStyle = cols[k % cols.length]), (g.lineWidth = 2 + 5 * r()), g.beginPath(), g.moveTo(x, y); for (let i = 0; i < 6; i++) g.quadraticCurveTo(x + 26 * r(), y - 45 + 90 * r(), (x += 6 + 16 * r()), y - 18 + 36 * r()); g.stroke(); } };
const glass = (g, x, y, w, h) => { const f = g.createLinearGradient(x, y, x + w * 0.3, y + h); f.addColorStop(0, '#47525a'), f.addColorStop(0.5, '#23292d'), f.addColorStop(1, '#15181a'), (g.fillStyle = f), g.fillRect(x, y, w, h); };

function wheels(g, w, h) {
  ground(g, w, h, '#53575a'), glass(g, 6, 6, w - 12, h * 0.17), glass(g, 6, h * 0.2, w - 12, h * 0.77);
  for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) {
    const x = w * (0.2 + 0.3 * k), y = h * (0.36 + 0.21 * j), r = w * 0.135;
    (g.strokeStyle = '#8f9496'), (g.lineWidth = 3), g.beginPath(), g.arc(x, y, r, 0, 7), g.stroke(), (g.lineWidth = 2), g.beginPath();
    for (let a = 0; a < 5; a++) g.moveTo(x, y), g.lineTo(x + r * Math.cos(a * 1.257 + k), y + r * Math.sin(a * 1.257 + k)); g.stroke();
    (g.fillStyle = '#5f6467'), g.fillRect(x - r, y + r + 3, r * 2, 3);
  }
}
function grille(g, w, h) {
  ground(g, w, h, '#53575a'), glass(g, 6, 6, w - 12, h * 0.17), glass(g, 6, h * 0.2, w - 12, h * 0.79);
  g.fillStyle = '#7b8184'; for (let y = h * 0.22; y < h * 0.97; y += 13) g.fillRect(8, y, w - 16, 2);
  (g.fillStyle = '#e4e4de'), g.fillRect(w * 0.62, h * 0.3, w * 0.14, h * 0.07), g.fillRect(w * 0.42, h * 0.62, w * 0.1, h * 0.06);
}
function michelin(g, w, h) {
  ground(g, w, h, '#1f2f6b'), (g.strokeStyle = '#c9ccd2'), (g.lineWidth = 3), g.strokeRect(1, 1, w - 2, h - 2);
  g.fillStyle = '#f1f1ee'; for (const [x, y, r] of [[0.09, 0.27, 0.13], [0.09, 0.5, 0.19], [0.09, 0.74, 0.21], [0.055, 0.42, 0.1], [0.135, 0.5, 0.1]]) g.beginPath(), g.arc(w * x, h * y, h * r, 0, 7), g.fill();
  (g.fillStyle = '#1f2f6b'), g.fillRect(w * 0.08, h * 0.24, 3, 4), g.fillRect(w * 0.095, h * 0.24, 3, 4);
  says(g, 'MICHELIN', w * 0.57, h * 0.54, w * 0.74, 'plain', h * 0.68, '#f4f4f1', 800);
}
const badge = (back, text, col, extra) => (g, w, h) => { ground(g, w, h, back), text && says(g, text, w / 2, h * 0.55, w * 0.88, 'plain', h * 0.62, col, 800), extra && extra(g, w, h); };
function tecno(g, w, h) {
  ground(g, w, h, '#2b2b2c'); for (let k = 0; k < 3; k++) glass(g, (w * k) / 3 + 4, 4, w / 3 - 8, h * 0.72);
  g.lineJoin = 'round'; const m = h * 0.4;
  says(g, 'TECNO MOTO', w * 0.5 + 3, h * 0.5 + 3, w * 0.9, 'plain', m, '#120b0c', 800), says(g, 'TECNO MOTO', w * 0.5, h * 0.5, w * 0.9, 'plain', m, '#8e2029', 800);
  says(g, 'performance', w * 0.51, h * 0.84, w * 0.52, 'plain', h * 0.24, '#eceae6', 800);
}
function bikes(g, w, h) {
  ground(g, w, h, '#3a3c3e'); for (let k = 0; k < 3; k++) glass(g, (w * k) / 3 + 4, h * 0.17, w / 3 - 8, h * 0.8);
  for (const [x, a, c, t, tc] of [[0.03, 0.15, '#2a2466', 'DNA', '#d8452e'], [0.18, 0.13, '#25221e', '', ''], [0.35, 0.3, '#2a1719', '', ''], [0.81, 0.17, '#a92730', 'TITAX', '#f3efe9']]) {
    const y = x > 0.8 ? 0.2 : 0.02; (g.fillStyle = c), g.fillRect(w * x, h * y, w * a, h * 0.12); if (t) says(g, t, w * (x + a / 2), h * (y + 0.065), w * a * 0.8, 'plain', h * 0.09, tc, 800); else strokes(g, w * (x + 0.015), h * (y + 0.035), w * a * 0.8, h * 0.05, '#c9a33a', 5);
  }
  g.fillStyle = '#5c6063'; g.fillRect(4, h * 0.2, w * 0.075, h * 0.78); for (let k = 0; k < 4; k++) strokes(g, 9, h * (0.26 + 0.17 * k), w * 0.06, h * 0.035, '#e8e8e4', k + 3);
  for (const [x, c] of [[0.2, '#1f3a40'], [0.43, '#22305a'], [0.6, '#4a2022'], [0.76, '#2e3133']]) { (g.strokeStyle = '#0c0d0e'), (g.lineWidth = 7); for (const d of [-0.05, 0.05]) g.beginPath(), g.arc(w * (x + d), h * 0.86, h * 0.075, 0, 7), g.stroke(); (g.fillStyle = c), g.beginPath(), g.moveTo(w * (x - 0.07), h * 0.7), g.lineTo(w * (x - 0.01), h * 0.74), g.lineTo(w * (x + 0.03), h * 0.66), g.lineTo(w * (x + 0.05), h * 0.78), g.lineTo(w * (x + 0.01), h * 0.88), g.lineTo(w * (x - 0.03), h * 0.87), g.fill(); }
}
function petSign(g, w, h) {
  ground(g, w, h, '#23994f'), (g.fillStyle = '#b8562c'), g.fillRect(w * 0.2, h * 0.9, w * 0.8, h * 0.1);
  (g.fillStyle = '#17201b'), g.beginPath(), g.arc(w * 0.12, h * 0.4, h * 0.13, 0, 7), g.fill();
  says(g, 'Pet Boutique', w * 0.5, h * 0.27, w * 0.52, 'slab', h * 0.25, '#a4502a'), strokes(g, w * 0.23, h * 0.52, w * 0.55, h * 0.1, '#a4502a', 9), strokes(g, w * 0.05, h * 0.63, w * 0.13, h * 0.06, '#a4502a', 4), strokes(g, w * 0.05, h * 0.75, w * 0.13, h * 0.06, '#a4502a', 6);
  (g.fillStyle = '#c25a2a'), g.beginPath(), g.moveTo(w * 0.8, h * 0.2), g.lineTo(w * 0.92, h * 0.12), g.lineTo(w * 0.88, h * 0.8), g.fill();
}
function petShop(g, w, h) {
  ground(g, w, h, '#4a4f4d'), glass(g, 4, h * 0.2, w * 0.64, h * 0.78), glass(g, w * 0.67, h * 0.2, w * 0.32, h * 0.78);
  (g.fillStyle = '#7dbb3d'), g.fillRect(0, 0, w, h * 0.2);
  for (const [x, c] of [[0.07, '#c79a63'], [0.23, '#3b2d25'], [0.38, '#e9e4da'], [0.62, '#6d5543'], [0.86, '#a99bb0']]) { (g.fillStyle = c), g.beginPath(), g.arc(w * x, h * 0.1, h * 0.065, 0, 7), g.fill(), g.beginPath(), g.ellipse(w * x, h * 0.18, h * 0.075, h * 0.05, 0, 0, 7), g.fill(); g.fillRect(w * x - h * 0.065, h * 0.02, h * 0.035, h * 0.07), g.fillRect(w * x + h * 0.03, h * 0.02, h * 0.035, h * 0.07); }
  const r = dice(23); for (let j = 0; j < 3; j++) { (g.fillStyle = '#b9b7ae'), g.fillRect(w * 0.03, h * (0.52 + 0.15 * j), w * 0.6, 4); for (let k = 0; k < 13; k++) (g.fillStyle = ['#a9a294', '#7c4a58', '#5d7f86', '#cfc8b8'][k % 4]), g.fillRect(w * (0.04 + 0.045 * k), h * (0.45 + 0.15 * j) + 8 * r(), w * 0.03, h * 0.05); }
  (g.fillStyle = '#8b8273'), g.fillRect(w * 0.74, h * 0.52, w * 0.14, 7), g.fillRect(w * 0.8, h * 0.52, 7, h * 0.4), g.fillRect(w * 0.72, h * 0.72, w * 0.2, 7);
}
function brands(g, w, h) {
  ground(g, w, h, '#4a4c4f'); const p = [['#7f8581', '#b9413a'], ['#8b8a80', '#d9b12f'], ['#81806f', '#d08a2a'], ['#e3e2dc', '#b3272d']];
  p.forEach(([back, col], k) => { const x = w * (0.02 + 0.25 * k); (g.fillStyle = back), g.fillRect(x, 3, w * 0.2, h - 6); strokes(g, x + w * 0.03, h * 0.34, w * 0.14, h * 0.3, col, k + 2); });
}
const ribs = (g, w, h) => { ground(g, w, h, '#4c4e52'); g.fillStyle = '#36383b'; for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 3, h); };
const wing = (g, w, h) => { ground(g, w, h, '#b22a30'), (g.fillStyle = '#e9e7e2'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.49, 0, 7), g.fill(), (g.fillStyle = '#c0272d'); for (let k = 0; k < 4; k++) g.beginPath(), g.moveTo(w * 0.24, h * (0.34 + 0.08 * k)), g.lineTo(w * (0.74 - 0.05 * k), h * (0.44 + 0.07 * k)), g.lineTo(w * 0.42, h * (0.42 + 0.08 * k)), g.fill(); };
function vents(g, w, h) {
  ground(g, w, h, '#5f5e5a'); g.fillStyle = '#3f3e3b'; for (let y = 4; y < h; y += 7) g.fillRect(5, y, w - 10, 3); g.fillRect(w / 2 - 2, 0, 4, h), scrawl(g, w, h, 7, 31, ['#26262a', '#4a5f8c', '#7d6a96']);
}
function murals(g, w, h) {
  ground(g, w, h, '#d9d4c8'); const r = dice(77);
  for (const [x, a, c, d] of [[0.02, 0.2, '#c9c5bd', '#8c8a88'], [0.27, 0.23, '#cf8fa8', '#8c4a68'], [0.68, 0.3, '#58ab9c', '#6d62a0']]) for (let k = 0; k < 5; k++) { (g.fillStyle = k % 2 ? d : c), (g.strokeStyle = '#33323a'), (g.lineWidth = 4), g.beginPath(); const u = w * (x + (a * k) / 5); g.moveTo(u, h * 0.95), g.quadraticCurveTo(u - 8, h * (0.3 + 0.2 * r()), u + w * a * 0.12, h * (0.35 + 0.1 * r())), g.quadraticCurveTo(u + w * a * 0.3, h * 0.6, u + w * a * 0.2, h * 0.95), g.closePath(), g.fill(), g.stroke(); }
  scrawl(g, w, h * 0.7, 12, 41, ['#2d2c30', '#4d8a72', '#6f7fa8', '#2d2c30']);
}

// The balconies are one band from end to end, which the ones the game makes for single flats never give.
const band = (f, a, z, out, y) => [[f, a, z, y - 0.3, y + 0.18, 0, out, WHITE], [f, a + 0.02, z - 0.02, y + 0.18, y + 0.98, out - 0.09, out - 0.03, BLUE], [f, a, z, y + 0.98, y + 1.04, out - 0.1, out, WHITE]];
const posts = (f, a, z, n, out) => Array.from({ length: n + 1 }, (_, k) => { const u = a + ((z - a - 0.1) * k) / n; return [f, u, u + 0.1, GF - 0.3, GF + FH * 4, out, out + 0.08, WHITE]; });
const row = (f, a, z, n, wide, low, high) => floorsAt.flatMap((y, s) => Array.from({ length: n }, (_, k) => { const m = a + ((z - a) * (k + 0.5)) / n; return [f, m - wide / 2, m + wide / 2, y + low, y + high, 0.04, WINDOW, 0, 1, s + 1]; }));
const block = {
  name: 'kallirois-h8 block', at: AT, seed: 8543, levels: 6, gf: GF, fh: FH, back: 1, first: 1, sun: true, paint: WHITE, slab: [0.24, WHITE],
  ring: [[23.6, -14.6, 1], [-22.1, 13.1, 1], [-26.3, 8.6, 1], [-13.9, -24.3, 0], [-0.7, -20.6, 2], [-3.6, -12, 2], [-2.5, -11.6, 2], [10.5, -19.5, 2], [9.3, -21.4, 2], [10.8, -22.3, 2], [9.5, -24.6, 2], [15.4, -28.2, 0]],
  frames: { K: { wall: 0 }, C: { wall: 1 }, L: { wall: 2 } },
  storeys: { 0: [[15.3, 'blind', { tint: SHADE }], [26.6, 'blind'], [52.3, 'blind', { tint: SHADE }], [53.46, 'blind']], 1: [[1, 'blind'], [6.18, 'blind', { tint: SHADE }]], 2: [[21.8, 'blind', { tint: SHADE }], [35.16, 'blind']] },
  plain: [['K', 0, 22.6, -0.8, GF, 0, GREY], ['K', 22.6, 26.3, -0.8, GF, 0, 0x5d5b58], ['K', 26.3, 52.15, -0.8, GF, 0, 0x55585b], ['K', 52.15, null, -0.8, GF, 0, WHITE], ['C', 0, null, -0.8, GF, 0, GREY], ['L', 0, 21.8, -0.8, GF, 0, 0x66645f, 0.6], ['L', 21.8, null, -0.8, GF, 0, WHITE, 0.4]],
  panes: [
    ['K', 0.4, 7.2, 0.4, 3.6, 0.05, BIG, OFFICE, 3], ['K', 8.6, 14.8, 0.05, 3, 0.05, BIG, OFFICE, 3], ['K', 15.9, 22.4, 0.4, 3.6, 0.05, BIG, OFFICE, 3], ['K', 23.6, 25.6, 0, 2.7, 0.05, DOOR], ['K', 26.5, 39.2, 4.52, 5, 0.05, BIG, OFFICE, 6],
    ['C', 0.3, 5.9, 0.6, 3.6, 0.05, BIG, OFFICE, 3], ['L', 7, 9.4, 0, 2.7, 0.05, DOOR],
    // A window pane carries the wall round its window with it: less than a storey high, the window shrinks to a hatch.
    ...row('K', 0.2, 15.3, 5, 2.8, 0, 3.03), ...row('K', 26.8, 52.2, 8, 2.9, 0, 3.03), ...row('K', 16.6, 25.4, 2, 2.9, 0, 3.03), ...row('C', 1.6, 6, 1, 3, 0, 3.03), ...row('L', 0.4, 21.6, 6, 2.9, 0, 3.03),
    ...row('L', 21.9, 24.5, 1, 2.5, 0, 3.03), ...row('L', 24.8, 27.4, 1, 2.5, 0, 3.03), ...row('L', 29.6, 32, 1, 2.4, 0, 3.03), ...row('L', 32.2, 33.9, 1, 1.6, 0, 3.03),
  ],
  boxes: [
    ...floorsAt.flatMap((y) => [...band('K', 0, 15.3, 1.3, y), ...band('K', 26.6, 52.3, 1.3, y), ...band('C', 1, 7.44, 0.28, y), ...band('L', 0, 21.8, 1.1, y), ['L', 22.1, 27, y + 0.1, y + 0.93, 0, 0.05, 0x7c785c], ['L', 29.9, 33.6, y + 0.1, y + 0.93, 0, 0.05, 0x7c785c]]),
    ...posts('K', 0, 15.3, 5, 1.3), ...posts('K', 26.6, 52.3, 8, 1.3),
    ['K', 0, 15.3, 17.15, 17.5, 0, 1.4, WHITE], ['K', 26.6, 52.3, 17.15, 17.5, 0, 1.4, WHITE], ['C', 1, 7.44, 17.16, 17.49, 0, 0.28, WHITE], ['L', 0, 21.8, 17.15, 17.5, 0, 1.2, WHITE],
    ['K', 7.3, 8.4, -0.4, 3.7, 0, 0.9, 0xb01f2c], ['K', 14.9, 15.8, -0.4, 3.7, 0, 0.9, 0xb01f2c], ['K', 8.4, 14.9, 3, 3.7, 0, 0.9, 0xb01f2c],
    ['K', 4, 20.6, 3.9, 4.5, 0, 0.2, 0xd5d7d6], ['K', 26.3, 39.36, 3.75, 4.5, 0, 0.15, 0xd9d8d2], ['K', 26.3, 39.36, 3.42, 3.75, 0, 0.12, 0x62666a],
    ['K', 22.45, 22.75, -0.8, GF - 0.3, 0, 0.2, 0xa9a7a0], ['K', 39.3, 39.5, -0.8, GF - 0.3, 0, 0.14, 0x3a3c3e], ['K', 46.05, 46.25, -0.8, GF - 0.3, 0, 0.14, 0x3a3c3e],
    ['K', 0, 7.3, -0.8, 0.4, 0, 0.1, 0x33353a], ['C', 0, 6.18, -0.8, 0.55, 0, 0.1, 0x33353a],
  ],
  rails: [['K', 0, 15.3, 17.5, 0.9, 1.3, 'glass', 0x9fb0b6], ['K', 26.6, 52.3, 17.5, 0.9, 1.3, 'glass', 0x9fb0b6], ['K', 42.6, 44.2, 0, 0.75, 3.2, 'bars', 0x8b8f90]],
  cloths: [['K', 26.4, 39.3, 5.0, 0.7, 0.3, 0x263f7a], ['K', 33.1, 39.3, 8.1, 1.9, 0.8, GREEN], ['K', 39.6, 52.2, 14.2, 2, 0.6, 0x4d8570], ['K', 26.7, 32.9, 14.2, 1.8, 0.5, GREEN], ['K', 26.7, 52.2, 17.1, 1.9, 0.5, 0x356b58], ['K', 0.2, 15.2, 17.1, 2.1, 0.6, 0x7d847f], ['C', 1.1, 6, 17.1, 1.4, 0.5, 0x5d8f7c]],
  boards: [
    ['K', 9, 15.4, 4.55, 4.92, 0.06, 'brands'], ['K', 9.6, 12.8, 3.15, 3.55, 0.93, 'portal'], ['K', 16.6, 19.8, 4.02, 4.38, 0.23, 'owner'], ['K', 18.6, 19.7, 1.8, 2.9, 0.09, 'wing'],
    ['K', 26.7, 28.4, 3.88, 4.4, 0.18, 'kleber', 0.2], ['K', 29.1, 33.2, 3.85, 4.42, 0.18, 'michelin', 0.3], ['K', 33.9, 36.2, 3.85, 4.4, 0.18, 'tyres', 0.2], ['K', 36.9, 38.9, 3.88, 4.38, 0.18, 'bfg', 0.2], ['K', 28.8, 33.6, 3.46, 3.71, 0.15, 'trade'],
    ...[[26.4, 28.1, 'wheels'], [28.15, 30.55, 'grille'], [30.6, 32.6, 'wheels'], [32.65, 34.8, 'wheels'], [34.85, 37.15, 'grille'], [37.2, 39.28, 'wheels']].map(([a, z, n]) => ['K', a, z, 0.3, 3.4, 0.06, n, 0.12]),
    ['K', 39.52, 46.03, 3.2, 4.95, 0.06, 'tecno', 0.25], ['K', 39.52, 46.03, 0.1, 3.18, 0.06, 'bikes', 0.2], ['K', 46.27, 52.13, 3.25, 4.95, 0.08, 'petSign', 0.2], ['K', 46.27, 52.13, 0.1, 3.23, 0.06, 'petShop', 0.2],
    ['C', 0.02, 6.16, 3.65, 4.94, 0.05, 'ribs'], ['K', 0.02, 3.9, 3.65, 4.94, 0.05, 'ribs'], ['C', 1, 2.1, 4.25, 4.7, 0.3, 'plateA'], ['C', 3.6, 4.7, 4.25, 4.7, 0.3, 'plateB'],
    ['L', 0.8, 3.1, 0, 2.7, 0.05, 'vents'], ['L', 3.4, 6.4, 0, 2.9, 0.05, 'vents'], ['L', 10.2, 12.6, 0, 2.9, 0.05, 'vents'], ['L', 13, 14.4, 0, 2.6, 0.05, 'vents'], ['L', 17.2, 21, 0, 2.9, 0.05, 'vents'], ['L', 7.8, 8.7, 3.2, 3.9, 0.05, 'nineteen'], ['L', 24, 35.2, 0, 3.1, 0.05, 'murals'],
  ],
  pictures: {
    wheels: [220, 330, wheels], grille: [240, 320, grille], michelin: [430, 60, michelin], tecno: [650, 175, tecno], bikes: [650, 308, bikes], petSign: [586, 170, petSign], petShop: [586, 313, petShop], brands: [512, 30, brands],
    portal: [320, 40, (g, w, h) => { ground(g, w, h, '#b01f2c'), strokes(g, 14, 6, w - 28, 26, '#c9c6c4', 12); }], owner: [256, 29, (g, w, h) => { ground(g, w, h, '#d5d7d6'), strokes(g, 6, 4, w - 12, 20, '#6e7f93', 15); }],
    kleber: [180, 55, badge('#d3cfc3', 'Kleber', '#2c2d33')], tyres: [230, 55, badge('#e9e7d8', '', '', (g, w, h) => { (g.strokeStyle = '#4c7a45'), (g.lineWidth = 4), g.strokeRect(2, 2, w - 4, h - 4), strokes(g, 52, 16, w - 70, 24, '#2f3b57', 8); })], bfg: [210, 52, badge('#cfcabf', 'BFGoodrich', '#a5282f')],
    trade: [480, 25, badge('#62666a', 'ΕΛΑΣΤΙΚΑ - ΖΑΝΤΕΣ - ΑΜΟΡΤΙΣΕΡ', '#e6e6e2')], wing: [110, 110, wing], ribs: [400, 84, ribs], plateA: [110, 45, badge('#cfcdc4', '', '', (g, w) => strokes(g, 12, 13, w - 24, 18, '#7a5a44', 3))], plateB: [110, 45, badge('#5b5c5d', 'UMA', '#d8d6cf')],
    vents: [200, 240, vents], nineteen: [80, 62, badge('#6f6c66', '19', '#c0a45c')], murals: [670, 186, murals],
  },
  glows: [['K', 32.8, 1.4, 3.4, 5, 2, 1.1], ['K', 42.8, 1.4, 3.2, 3, 2, 1.1], ['K', 11.8, 1.6, 3.2, 3, 2, 1.1]],
  street: [
    ['clear', 'K', 29.7, 11.3, 2, 'tree'], ['clear', 'K', 39.1, 9.7, 2, 'tree'], ['clear', 'K', 48.4, 8.1, 2, 'tree'],
    ['mulberry', 'K', 3, 4.2, 1], ['mulberry', 'K', 16.4, 4.2, 1.15], ['mulberry', 'K', 26, 3.9, 1.25], ['mulberry', 'K', 48.5, 4, 1.1],
    ['bush', 'K', 15.2, 4.6, 0.6], ['bush', 'K', 27.3, 4.1, 0.6], ['bush', 'K', 24.8, 4.1, 0.5],
    ...[5.2, 6.6, 12.2, 17.6, 19, 20.6, 41.2].map((u, k) => ['scooter', 'K', u, 2.4, k % 2 ? 20 : -15]),
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_30': { 8543: block } };
