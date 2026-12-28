// Ηπείρου with Αλκιβιάδου. Measured on Mapillary 155416146942973, 1076372856289302, 359579486119252, 521000526053571, 3338707539694440, 3136957806570393, 328155712791800, 507701407562924, 655344935564425, 388866743088596 and 508477840655495 (April 2022).
// The map draws Ηπείρου narrower than it is: the photographs see the walls one to four metres behind the map's, so lengths are fitted to the map's fronts and only the low house stands back a little.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-779, -1678];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const mesh = (g, x, y, w, h, col, step = 13) => {
  g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1.6), g.beginPath();
  for (let k = -h; k < w; k += step) g.moveTo(x + k, y), g.lineTo(x + k + h, y + h), g.moveTo(x + k + h, y), g.lineTo(x + k, y + h);
  g.stroke(), g.restore();
};
/** A sprayed piece nobody can read: fat loops with an outline. */
const spray = (g, x, y, w, h, fill, line, seed, n = 5) => {
  const r = dice(seed); (g.lineJoin = 'round');
  for (let k = 0; k < n; k++) {
    const a = x + (w * k) / n, b = (w / n) * 1.15; g.beginPath(), g.moveTo(a, y + h * (0.2 + 0.2 * r()));
    g.bezierCurveTo(a + b * r(), y - h * 0.15, a + b, y + h * 0.1, a + b * (0.7 + 0.3 * r()), y + h * 0.5), g.bezierCurveTo(a + b * 1.1, y + h, a + b * 0.3, y + h * 1.1, a + b * 0.1, y + h * 0.8), g.closePath();
    if (fill) (g.fillStyle = fill), g.fill(); (g.strokeStyle = line), (g.lineWidth = Math.max(2, h * 0.06)), g.stroke();
    g.beginPath(), g.moveTo(a + b * 0.3, y + h * 0.45), g.lineTo(a + b * 0.65, y + h * (0.35 + 0.2 * r())), g.stroke();
  }
};
const tag = (g, x, y, w, h, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = 2), g.beginPath(), g.moveTo(x, y + h / 2); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - 0.6)) / 8, y + h * r(), x + (w * k) / 8, y + h * r()); g.stroke(); };
const roller = (col, dark, mark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 2.5); if (mark) spray(g, w * 0.08, h * 0.35, w * 0.84, h * 0.5, null, mark, 77, 4); };

function white(g, w, h) {
  ground(g, w, h, '#e9e6de'); const m = w / 10.2, Y = (y) => h - y * m;
  spray(g, 6.1 * m, Y(9.6), 2.9 * m, 1.7 * m, '#4fc3cf', '#15323a', 11), spray(g, 6 * m, Y(7.5), 3.2 * m, 1.1 * m, '#f0a3a6', '#d9565f', 23, 6);
  tag(g, 4.2 * m, Y(7.2), 1.6 * m, 0.8 * m, '#55545a', 5), tag(g, 4.6 * m, Y(5.9), 1.4 * m, 0.7 * m, '#55545a', 9);
  spray(g, 0.5 * m, Y(5), 3.2 * m, 0.9 * m, '#ef9298', '#cf4a55', 31, 6), spray(g, 0.8 * m, Y(4), 2.7 * m, 0.9 * m, '#f5f4f0', '#2c2c30', 41);
  spray(g, 6 * m, Y(4.3), 1.7 * m, 1 * m, '#58d34e', '#1b6a2b', 51, 3);
  (g.fillStyle = '#2faa3c'); for (const [x, y] of [[8.6, 4], [8.95, 3.65], [8.25, 3.65]]) g.beginPath(), g.arc(x * m, Y(y), 0.27 * m, 0, 7), g.fill(); g.fillRect(8.55 * m, Y(3.6), 0.1 * m, 0.5 * m);
  spray(g, 0.3 * m, Y(2.9), 3.6 * m, 1.8 * m, '#d5d2ca', '#4c4a4c', 61, 4); (g.fillStyle = '#a5a5a3'), g.fillRect(4.3 * m, Y(2.8), 5.1 * m, 2.5 * m), spray(g, 4.5 * m, Y(2.6), 4.7 * m, 1.8 * m, '#b9b9b8', '#26262a', 71, 5);
}
function moto(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2d6f86'), f.addColorStop(0.5, '#1d4a5c'), f.addColorStop(1, '#0e2630'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  says(g, 'MOTO CORNER', w / 2 + 3, h * 0.55 + 3, w * 0.86, 'plain', h * 0.66, '#0a171d', 800), says(g, 'MOTO CORNER', w / 2, h * 0.53, w * 0.86, 'plain', h * 0.66, '#d9dee0', 800);
}
const upright = (word, back, col, mark) => (g, w, h) => { ground(g, w, h, back); (g.fillStyle = mark), g.beginPath(), g.arc(w / 2, w * 0.48, w * 0.4, 0, 7), g.fill(); [...word].forEach((c, k) => says(g, c, w / 2, w * 1.15 + ((h - w * 1.2) * (k + 0.5)) / word.length, w, 'plain', ((h - w) / word.length) * 0.92, col)); };
/** A motorcycle shop behind its grille: tyres in the dark. */
function bikes(g, w, h) {
  ground(g, w, h, '#1c2023'); const r = dice(7); (g.fillStyle = '#39424a'), g.fillRect(0, h * 0.08, w, h * 0.3);
  for (let k = 0; k < 5; k++) (g.strokeStyle = '#6a7076'), (g.lineWidth = 5), g.beginPath(), g.arc(w * (0.12 + 0.19 * k), h * (0.62 + 0.12 * r()), h * 0.13, 0, 7), g.stroke();
  (g.fillStyle = '#c9b52e'), g.fillRect(w * 0.1, h * 0.7, w * 0.3, h * 0.16), (g.fillStyle = '#2c6a3b'), g.fillRect(w * 0.13, h * 0.73, w * 0.24, h * 0.1); mesh(g, 0, 0, w, h, 'rgba(170,172,170,.38)', 10);
}
/** Doors and windows for sale: a green film over the panes, white frames, grille. */
function green(g, w, h) {
  ground(g, w, h, '#a9b1ab'), (g.fillStyle = '#d3d6d0'), g.fillRect(w * 0.2, h * 0.45, w * 0.25, h * 0.4), g.fillRect(w * 0.55, h * 0.36, w * 0.3, h * 0.55), (g.fillStyle = '#7e8983'), g.fillRect(w * 0.24, h * 0.5, w * 0.17, h * 0.3), g.fillRect(w * 0.6, h * 0.42, w * 0.2, h * 0.42);
  (g.fillStyle = '#5e8f3c'), g.fillRect(0, 0, w, h * 0.21); mesh(g, 0, 0, w, h, 'rgba(66,68,66,.75)', 15); (g.fillStyle = '#5b5c59'), g.fillRect(0, h * 0.2, w, 4), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h);
}
function dark(g, w, h) {
  ground(g, w, h, '#23272a'), (g.fillStyle = '#3b4247'), g.fillRect(w * 0.08, h * 0.28, w * 0.38, h * 0.6), g.fillRect(w * 0.54, h * 0.28, w * 0.38, h * 0.6), (g.fillStyle = '#c9cbc5'), g.fillRect(w * 0.2, h * 0.4, w * 0.14, h * 0.13);
  mesh(g, 0, 0, w, h, 'rgba(185,187,182,.5)', 14); (g.fillStyle = '#6e6d68'), g.fillRect(0, 0, w, 5), g.fillRect(0, h * 0.24, w, 6), g.fillRect(w / 2 - 3, 0, 6, h);
}
function europa(g, w, h) { ground(g, w, h, '#cbc6b9'), says(g, 'Europa', w * 0.77, h * 0.36, w * 0.36, 'plain', h * 0.52, '#77797b', 800), g.save(), g.beginPath(), g.rect(w * 0.77 + Math.min(w * 0.36, g.measureText('Europa').width) * (0.5 - g.measureText('pa').width / g.measureText('Europa').width), 0, w, h * 0.65), g.clip(), says(g, 'Europa', w * 0.77, h * 0.36, w * 0.36, 'plain', h * 0.52, '#b43a34', 800), g.restore(), says(g, 'ΠΟΡΤΕΣ  ΠΑΡΑΘΥΡΑ', w * 0.29, h * 0.8, w * 0.54, 'slab', h * 0.27, '#3b3a37'); }
function pcs(g, w, h) { ground(g, w, h, '#232a3a'), says(g, 'pc.service01', w * 0.36, h * 0.3, w * 0.6, 'plain', h * 0.34, '#aeb8d0'); (g.fillStyle = '#6b7690'); for (let k = 0; k < 3; k++) g.fillRect(w * 0.07, h * (0.54 + 0.13 * k), w * (0.55 - 0.08 * k), 3); (g.fillStyle = '#3f5a93'), g.fillRect(w * 0.72, h * 0.14, w * 0.22, h * 0.7); }

const dishes = (g, x, y, w, h, n, seed) => { const r = dice(seed), b = w / n; for (let k = 0; k < n; k++) (g.fillStyle = '#7d3a27'), g.fillRect(x + b * k + 2, y, b - 4, h), (g.fillStyle = '#ece5d6'), g.beginPath(), g.ellipse(x + b * (k + 0.5), y + h / 2, b * 0.4, h * 0.42, 0, 0, 7), g.fill(), (g.fillStyle = ['#b8571f', '#8c2f1c', '#c79a35', '#6d7b32'][Math.floor(r() * 4)]), g.beginPath(), g.ellipse(x + b * (k + 0.5), y + h / 2, b * 0.29, h * 0.3, 0, 0, 7), g.fill(); };
function madin(g, w, h) { ground(g, w, h, '#eadfc4'), says(g, 'MADINA RESTAURANT', w * 0.29, h * 0.2, w * 0.5, 'slab', h * 0.24, '#b3261f'), says(g, 'مدینہ ریسٹورنٹ', w * 0.77, h * 0.2, w * 0.36, 'plain', h * 0.25, '#b3261f'), dishes(g, w * 0.02, h * 0.38, w * 0.96, h * 0.27, 12, 3), dishes(g, w * 0.02, h * 0.69, w * 0.96, h * 0.27, 12, 8); }
function platters(g, w, h) { ground(g, w, h, '#ebe3cf'), dishes(g, w * 0.02, h * 0.55, w * 0.96, h * 0.4, 9, 13), (g.fillStyle = '#a8743c'), g.beginPath(), g.ellipse(w * 0.14, h * 0.28, w * 0.05, h * 0.13, 0, 0, 7), g.ellipse(w * 0.86, h * 0.28, w * 0.05, h * 0.13, 0, 0, 7), g.fill(), says(g, 'MADINA', w * 0.5, h * 0.17, w * 0.3, 'slab', h * 0.2, '#b3261f'), says(g, 'RESTAURANT', w * 0.5, h * 0.39, w * 0.34, 'slab', h * 0.19, '#b3261f'); }
const rayan = (a, b, words) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  says(g, 'RAYAN SHOPPING CENTRE', w * 0.29, h * 0.2, w * 0.54, 'plain', h * 0.25, words, 800), says(g, 'ریان شاپنگ سینٹر', w * 0.78, h * 0.2, w * 0.38, 'plain', h * 0.25, words);
  (g.strokeStyle = '#23282a'), (g.lineWidth = 2.5); for (let k = 0; k < 7; k++) { const x = w * (0.07 + 0.135 * k), y = h * 0.74, r = h * 0.11; g.beginPath(), g.arc(x, y, r, 0, 7), g.moveTo(x + r * 3.5, y), g.arc(x + r * 2.5, y, r, 0, 7), g.moveTo(x, y), g.lineTo(x + r * 0.9, y - r * 1.6), g.lineTo(x + r * 2.1, y - r * 1.6), g.lineTo(x + r * 2.5, y), g.moveTo(x + r * 0.9, y - r * 1.6), g.lineTo(x + r * 1.3, y), g.lineTo(x + r * 2.1, y - r * 1.6), g.stroke(); }
};
const goods = (back, cols, seed) => (g, w, h) => { ground(g, w, h, back); const r = dice(seed); for (let y = 0; y < 2; y++) for (let k = 0; k < 11; k++) { const x = w * (0.03 + 0.088 * k), t = h * (0.1 + 0.45 * y); (g.fillStyle = cols[Math.floor(r() * cols.length)]), g.fillRect(x + w * 0.015, t, w * 0.035, h * 0.36), g.fillRect(x, t, w * 0.065, h * 0.13); } };
/** Bags and clothes hang from the awning's edge to the pavement. */
function wear(g, w, h) {
  ground(g, w, h, '#1f1d1f'); const r = dice(29), C = ['#8e1f28', '#2b3550', '#b5b0a6', '#3d3b3e', '#6d2a3c', '#a8763a', '#3c6a70', '#23222a'];
  for (let k = 0; k < 6; k++) (g.fillStyle = k % 2 ? '#55706f' : '#7d8583'), g.fillRect(w * (0.02 + 0.165 * k), h * 0.36, w * 0.14, h * 0.5), (g.fillStyle = '#d6d6d0'), g.fillRect(w * (0.165 * k), h * 0.22, 6, h * 0.76);
  for (let k = 0; k < 90; k++) (g.fillStyle = C[Math.floor(r() * 8)]), g.fillRect(w * r(), h * (0.45 + 0.4 * r()), 7 + 9 * r(), h * 0.09);
  for (let k = 0; k < 44; k++) (g.fillStyle = C[Math.floor(r() * 8)]), g.beginPath(), g.roundRect((w * k) / 44, h * 0.05, w / 47, h * (0.17 + 0.09 * r()), 5), g.fill();
  for (const x of [0.13, 0.31, 0.5, 0.67, 0.86]) (g.fillStyle = C[Math.floor(r() * 8)]), g.beginPath(), g.moveTo(w * x, h * 0.3), g.lineTo(w * (x + 0.05), h * 0.3), g.lineTo(w * (x + 0.065), h * 0.85), g.lineTo(w * (x - 0.012), h * 0.85), g.fill();
  (g.fillStyle = 'rgba(22,19,22,.38)'), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#d9d8d2'), g.fillRect(0, 0, w, h * 0.045), (g.fillStyle = '#5a3a30'), g.fillRect(0, h * 0.95, w, h * 0.05);
}
/** The gutted house next door: brick through the plaster, a balcony door, boarded shops. */
function ruin(g, w, h) {
  ground(g, w, h, '#a58d74'); const r = dice(91), m = w / 3.1, Y = (y) => h - y * m;
  for (let y = 0; y < h; y += 6) (g.fillStyle = r() > 0.5 ? 'rgba(120,78,56,.45)' : 'rgba(190,170,140,.3)'), g.fillRect(w * r() * 0.5, y, w * (0.2 + 0.6 * r()), 4);
  for (let k = 0; k < 14; k++) (g.fillStyle = 'rgba(203,188,160,.55)'), g.beginPath(), g.ellipse(w * r(), h * 0.6 * r(), 26 * r() + 8, 22 * r() + 8, r(), 0, 7), g.fill();
  for (const y of [4.8, 8]) (g.fillStyle = '#c1b294'), g.fillRect(0.85 * m, Y(y + 2.45), 1.4 * m, 2.5 * m), (g.fillStyle = '#2a2422'), g.fillRect(1.05 * m, Y(y + 2.25), m, 2.25 * m); (g.fillStyle = '#c1b294'), g.fillRect(0, Y(10.4), w, 0.3 * m);
  spray(g, 0.05 * m, Y(6.5), 0.85 * m, 1.1 * m, '#e8e6e2', '#b32f36', 17, 2); (g.fillStyle = '#4a3a34'), g.fillRect(0, Y(3.6), w, 3.6 * m), (g.fillStyle = '#7a5b3c'), g.fillRect(0.25 * m, Y(2.9), 2.6 * m, 2.7 * m), spray(g, 0.35 * m, Y(2.6), 2.4 * m, 1.9 * m, '#3aa9b5', '#1a2c33', 19, 4);
}
const stripes = (g, w, h) => { ground(g, w, h, '#d5d6d6'); (g.fillStyle = '#39424f'); for (let x = 0; x < w; x += 16) g.fillRect(x, 0, 8, h); };
const slats = (g, w, h) => { ground(g, w, h, '#54585a'); (g.fillStyle = '#c6c7c2'); for (let x = 3; x < w; x += 9) g.fillRect(x, 0, 4, h); g.fillRect(0, 0, w, 4), g.fillRect(0, h / 2, w, 4), g.fillRect(0, h - 4, w, 4); };
const brown = (g, w, h) => { ground(g, w, h, '#86705a'); (g.fillStyle = '#66543f'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); (g.strokeStyle = '#cfc8b8'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h); };

const up = (n, gf, fh, make) => Array.from({ length: n }, (_, k) => make(gf + fh * k, k + 1)).flat();

const GREY = 0x8d8a85, SAND = 0xc2ab82;
const motor = {
  name: 'ipeirou-alkiviadou moto', at: AT, seed: 20239, levels: 7, gf: 6.1, fh: 3.1, back: 2, first: 1, paint: 0x9b968e, slab: [0.25, 0xa9a49a],
  ring: [[-12.3, -16, 2], [-12, -20.2, 0], [-2.4, -19.4, 1], [-3.6, -4.9, 1], [-19.3, -6.2, 2], [-18.5, -16.5, 2]],
  frames: { E: { wall: 2 }, S: { wall: 3 }, W: { wall: 4 }, back: { wall: 5 }, rear: { wall: 0 } },
  flats: { rail: 'wall', iron: 0xa39e95, cloth: 0xc3bba8, stripes: false },
  storeys: { 2: [[8.4, 'flats'], [14.55, 'flats', { tint: SAND, rail: 'bars', iron: 0x7b4a42 }]], 3: [[7.9, 'flats'], [15.77, 'flats']], 4: [[10.29, 'blind', { tint: 0xe6e2d8 }]] },
  plain: [['S', 0, null, -0.8, 6.1, 0, GREY], ['E', 0, 5.25, -0.8, 6.1, 0, GREY], ['E', 5.25, null, -0.8, 6.1, 0, SAND, 0.3], ...['W', 'back', 'rear'].map((f) => [f, 0, null, -0.8, 6.1, 0, 0xe6e2d8])],
  panes: [['S', 4.5, 9.5, 4.45, 5.95, 0.05, SHOP, OFFICE, 2], ['S', 10.9, 13.4, 4.45, 5.95, 0.05, SHOP, SMALL], ['E', 0.3, 4.5, 4.45, 5.95, 0.05, SHOP, SMALL, 2], ['E', 7, 7.8, 0, 2.4, 0.05, DOOR], ['E', 9.3, 12.1, 3.5, 4.8, 0.05, BIG, SMALL, 3]],
  boxes: [['S', -0.05, 3.1, 3.05, 3.3, 0, 0.5, 0x8f908d], ['S', 3.15, 3.45, -0.8, 6.1, 0, 0.12, 0x7a7772], ['S', 9.75, 10.6, -0.8, 6.1, 0, 0.1, 0x9a9791], ['S', 13.4, 14.3, 0, 2, 0, 0.35, 0x9c9a94],
    ['E', 4.6, 5.2, -0.8, 6.1, 0, 0.15, 0x8f867c], ['E', 5.25, 8.9, -0.8, 3, 0, 0.05, 0xb09a80], ['E', 6.8, 8.2, 2.5, 2.62, 0, 0.6, 0xd8d3c8], ['E', 9.2, 12.2, 3.1, 3.45, 0, 0.1, 0xd9d6cd]],
  boards: [['S', 0.2, 3, 0, 3, 0.06, 'shutter'], ['S', 0.2, 3, 3.4, 5.95, 0.06, 'slats'], ['S', 4.3, 9.7, 3.5, 4.35, 0.22, 'moto', 0.12], ['E', 0.05, 4.5, 3.5, 4.35, 0.22, 'moto', 0.12], ['S', 10.7, 13.5, 3.5, 4.3, 0.22, 'owner', 0.12],
    ['S', 4.5, 7.6, 3, 3.4, 0.12, 'kawa', 0.12], ['S', 7.7, 9.5, 3, 3.4, 0.12, 'parts', 0.12], ['S', 10.9, 13.3, 3, 3.4, 0.12, 'yama', 0.12], ['E', 0.2, 2.9, 3, 3.4, 0.12, 'yama', 0.12], ['E', 3, 4.5, 3, 3.4, 0.12, 'parts', 0.12],
    ['S', 4.5, 7.6, 0.2, 2.98, 0.06, 'bikes', 0.08], ['S', 7.7, 9.5, 0.05, 2.98, 0.06, 'bikes', 0.08], ['S', 10.9, 13.3, 0.2, 2.98, 0.06, 'bikes', 0.08], ['E', 0.2, 2.9, 0.2, 2.98, 0.06, 'bikes', 0.08], ['E', 3, 4.5, 0.05, 2.98, 0.06, 'dark'],
    ['S', 3.6, 4.15, 3.1, 4.95, 0.2, 'kup', 0.1], ['S', 9.9, 10.4, 2.9, 5.1, 0.2, 'yup', 0.1], ['S', 14.4, 15.1, 3.5, 3.85, 0.05, 'street'], ['E', 5.5, 6.2, 3.7, 4.05, 0.05, 'street2'],
    ['E', 9.3, 12.1, 0.1, 3.08, 0.06, 'dark'], ['E', 12.8, 14.4, 0, 3.3, 0.06, 'shutter'], ['E', 5.4, 6.9, 1, 2.2, 0.08, 'tag'], ['W', 0.05, 10.24, 0, 10, 0.05, 'white']],
  pictures: { shutter: [160, 168, roller('#a9aca9', '#82868a', '#3f7f93')], slats: [150, 136, slats], moto: [470, 74, moto], owner: plate(280, 80, '#1d4a5c', [['ΜΟΥΡΕΛΑΤΟΣ', 0.54, 'plain', 46, '#d9dee0']]), kawa: plate(320, 72, '#c23a2a', [['Kawasaki', 0.54, 'plain', 56, '#f4efe9']]), parts: plate(240, 72, '#c23a2a', [['ΑΝΤΑΛΛΑΚΤΙΚΑ', 0.54, 'plain', 42, '#f4efe9']]), yama: plate(300, 72, '#c23a2a', [['Yamaha', 0.54, 'plain', 56, '#f4efe9']]),
    bikes: [200, 185, bikes], dark: [180, 210, dark], kup: [55, 185, upright('KAWASAKI', '#c9c8c4', '#c4302b', '#c4302b')], yup: [50, 220, upright('YAMAHA', '#b9b8b4', '#c4302b', '#c4302b')],
    street: plate(150, 74, '#2456a0', [['ΗΠΕΙΡΟΥ', 0.52, 'plain', 30, '#f0f2f4']]), street2: plate(150, 74, '#2456a0', [['ΑΛΚΙΒΙΑΔΟΥ', 0.52, 'plain', 25, '#f0f2f4']]), tag: [150, 120, (g, w, h) => { ground(g, w, h, '#b09a80'), tag(g, 8, 10, w - 16, h - 20, '#1f1d1e', 3), tag(g, 14, 24, w - 30, h - 50, '#1f1d1e', 8); }], white: [260, 255, white] },
  rails: [['S', -16, -0.3, 0, 1.3, 0.2, 'bars', 0xa5a8a6]],
  street: [['clear', 'S', 1.7, 1.3, 1.5, 'tree'], ['clear', 'W', 11.7, 5.8, 1.5, 'tree'], ['clear', 'S', -11, 1, 3, 'tree'], ['mulberry', 'S', 4, 1.5, 0.85], ['mulberry', 'S', 10.1, 1.5, 1.05], ...[1.6, 6.2, 8.2, 11.8, 13.6].map((u) => ['bollard', 'S', u, 1.8])],
  glows: [['S', 7, 1.2, 3, 2.8, 1.8, 0.7]],
};

const CREAM = 0xd8d0bd, PALE = 0xc9c2b2, TURQ = 0x1fa3b0;
const bars = [[0, 4], [6.8, 10.3], [13.3, 16.1]], doors = [1.5, 7.9, 14];
const low = {
  name: 'ipeirou-alkiviadou low', at: AT, seed: 19674, levels: 2, gf: 4.6, fh: 3.4, back: 0, first: 9, paint: CREAM, slab: [0.2, 0xcfc9bb], worn: 0.35,
  ring: [[21.5, -16.6, 0], [21.03, -3.3, 1], [4.83, -3.9, 1], [5.4, -17.3, 0]],
  frames: { S: { wall: 1 }, W: { wall: 2 } },
  storeys: { 1: [[16.2, 'blind']], 2: [[13.4, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.6, 0, PALE, 0.4], ['W', 0, null, -0.8, 4.6, 0, PALE, 0.4]],
  panes: [['S', 7.8, 9.1, 0, 2.7, 0.05, DOOR]],
  boxes: [['S', -0.9, 16.2, 4.35, 4.6, 0, 1.05, 0xcfc9bb], ['W', 0, 13.4, 4.36, 4.59, 0, 0.95, 0xcfc9bb], ...bars.map(([a, z]) => ['S', a, z, 7.75, 7.98, 0, 1, 0xcfc9bb]), ['W', 9, 13.4, 7.76, 7.97, 0, 0.9, 0xcfc9bb],
    ['S', 12.9, 13.45, -0.8, 3.4, 0, 0.12, TURQ], ['S', 15.8, 16.2, -0.8, 3.4, 0, 0.12, TURQ], ['S', 7.1, 7.75, 0, 3.2, 0, 0.06, 0x8d8375], ['S', 9.15, 9.8, 0, 3.2, 0, 0.06, 0x8d8375]],
  rails: [...bars.flatMap(([a, z]) => [['S', a, z, 4.6, 0.95, 1, 'bars', 0xd9d6cc], ['S', a, z, 7.98, 0.95, 0.95, 'bars', 0xd9d6cc]]), ['W', 8.2, 13.4, 4.6, 0.95, 0.9, 'bars', 0xd9d6cc], ['W', 9, 13.4, 7.98, 0.95, 0.85, 'bars', 0xd9d6cc]],
  boards: [['S', 0.1, 3.9, 3.42, 4.17, 0.1, 'europa'], ['W', 9.4, 13.3, 3.42, 4.17, 0.1, 'europa'], ['S', 13.4, 16.2, 3.42, 4.17, 0.14, 'pcs', 0.06], ['S', 0.85, 3.5, 0.1, 3.4, 0.06, 'green'], ['S', 4.1, 6.6, 0.1, 3.4, 0.06, 'green'], ['W', 9.9, 12.7, 0.1, 3.4, 0.06, 'green'],
    ['S', 10.25, 12.85, 0.1, 3.4, 0.06, 'grille'], ['S', 13.5, 15.75, 0.05, 3.4, 0.06, 'grille'], ['W', 1, 4.4, 0, 3.3, 0.06, 'rust'], ['W', 4.9, 7.4, 0, 3.3, 0.06, 'rust'], ['W', 7.8, 9.4, 0, 2.7, 0.06, 'panel'],
    ...doors.map((u) => ['S', u, u + 1.25, 4.62, 7, 0.05, 'brown']), ['S', 4.5, 6, 5.5, 7, 0.05, 'brown'], ['S', 10.9, 12.6, 5.5, 7, 0.05, 'brown'], ['W', 10.6, 11.8, 4.62, 7, 0.05, 'brown'], ['W', 6, 7.5, 5.5, 7, 0.05, 'brown'], ['W', 2, 3.5, 5.5, 7, 0.05, 'brown']],
  pictures: { europa: [380, 75, europa], pcs: [280, 75, pcs], green: [210, 258, green], grille: [180, 210, dark], brown: [100, 140, brown], panel: plate(60, 96, '#bdb6a5', []), rust: [170, 170, (g, w, h) => { ground(g, w, h, '#5b4336'), mesh(g, 0, 0, w, h, 'rgba(150,120,100,.7)', 12), tag(g, 20, h * 0.4, w * 0.7, h * 0.35, '#3d6fa8', 6); }] },
  street: [['mulberry', 'S', 1.9, 2.1, 1.05], ['mulberry', 'S', 6.9, 2.1, 0.85], ['mulberry', 'S', 16, 2.1, 0.8], ...[4.4, 9.4, 11.8, 14.2].map((u) => ['bollard', 'S', u, 2.5])],
};

const MUD = 0x9c9382, PANEL = 0xb8af9b;
const corner = {
  name: 'ipeirou-alkiviadou stripes', at: AT, seed: 24484, levels: 6, gf: 4.4, fh: 3.05, back: 0, first: 1, paint: MUD, slab: [0.2, 0xc4beb0],
  ring: [[17.5, 6.5, 0], [17.2, 20.2, 2], [14, 20.2, 2], [13.9, 22.6, 2], [17.1, 22.7, 0], [16.9, 30.1, 2], [10.9, 29.9, 2], [10.8, 32.9, 0], [1.6, 32.6, 1], [3.5, 6.1, 1]],
  frames: { W: { wall: 8 }, N: { wall: 9 }, y1: { wall: 1 }, y2: { wall: 2 }, y3: { wall: 3 }, y5: { wall: 5 }, y6: { wall: 6 } },
  flats: { rail: 'bars', iron: 0xc9c6bc, cloth: 0x2f7d66, stripes: false },
  storeys: { 8: [[4.75, 'blind', { tint: PANEL }], [8.4, 'blind'], [14.9, 'flats'], [16.2, 'blind'], [23, 'flats'], [24.3, 'blind'], [26.55, 'flats']], 9: [[3.8, 'blind'], [10, 'flats'], [14, 'blind', { tint: PANEL }]] },
  plain: [['W', 0, 12, -0.8, 4.4, 0, 0x6d6a63], ['W', 12, null, -0.8, 4.4, 0, 0xc9bb9d, 0.3], ['N', 0, null, -0.8, 4.4, 0, 0x77736b], ...['y1', 'y2', 'y3', 'y5', 'y6'].map((f) => [f, 0, null, -0.8, 4.4, 0, MUD])],
  panes: [...up(5, 4.4, 3.05, (y, n) => [['W', 5.6, 7.2, y + 1, y + 2.4, 0.04, WINDOW, 0, 1, n], ['N', 1.6, 3, y + 1, y + 2.4, 0.04, WINDOW, 0, 1, n], ['N', 11.2, 12.7, y + 0.8, y + 2.4, 0.04, WINDOW, 0, 1, n]]),
    ['N', 7.6, 9.8, 0, 3, 0.05, DOOR], ['N', 10.4, 13.6, 0.2, 2.8, 0.05, SHOP, SMALL, 2], ['W', 9.3, 10.6, 0.9, 2.3, 0.05, BIG, SMALL], ...[13, 18, 21.6].map((u) => ['W', u, u + 1.1, 2.8, 4, 0.04, WINDOW, 0, 1, 1])],
  boxes: [...[8.4, 15.6, 23.6].map((u) => ['W', u, u + 0.25, 4.4, 19.65, 0, 1, 0x8e8574]), ['W', 0, 26.55, 19.6, 19.85, 0, 1.1, 0xb3ab9b], ['N', 0, 14, 19.61, 19.84, 0, 0.6, 0xb3ab9b], ...[0.02, 4.2, 8.4].map((u) => ['W', u, u + 0.35, -0.8, 4.4, 0, 0.12, 0x85817a]), ...[1.4, 4.45, 7.15, 9.95, 13.65].map((u) => ['N', u, u + 0.32, -0.8, 4.4, 0, 0.12, 0x85817a]),
    ['W', 13.5, 14.3, 2, 2.6, 0, 0.35, 0xd3d1ca], ['N', 7.6, 8.4, 3.3, 3.9, 0, 0.35, 0xd3d1ca], ['N', 9.1, 9.9, 3.3, 3.9, 0, 0.35, 0xd3d1ca]],
  cloths: [['W', 0.2, 10.7, 3.3, 1.4, 0.85, 0xb9bbbc], ['N', 10.1, 13.8, 3.3, 1.3, 0.85, 0xb9bbbc], ['W', 16.4, 20.9, 2.9, 0.8, 0.5, 0xb7a98f], ['W', 21.7, 26, 2.9, 0.8, 0.5, 0xb7a98f]],
  boards: [['W', 0.3, 10.6, 2.5, 3.25, 0, 'stripes', 0, 'cloth'], ['N', 10.15, 13.75, 2.5, 3.25, 0, 'stripes', 0, 'cloth'], ['W', 0.45, 4.1, 0.1, 3.2, 0.06, 'net'], ['W', 4.65, 8.3, 0.1, 3.2, 0.06, 'net'], ['W', 0.45, 8.3, 3.4, 4.35, 0.06, 'slats'], ['N', 1.8, 7.1, 3.4, 4.2, 0.06, 'slats'], ['N', 10.3, 13.6, 3.4, 4.35, 0.06, 'slats'],
    ['N', 1.8, 4.4, 2.5, 3.32, 0.16, 'guard', 0.15], ['N', 4.8, 7.1, 2.55, 3.25, 0.16, 'toys', 0.1], ['N', 1.8, 4.4, 0.1, 2.48, 0.06, 'net'], ['N', 4.8, 7.1, 0.1, 2.48, 0.06, 'net'], ...[[16.75, 17.75], [19.3, 20.7], [22, 22.9], [24.4, 25.8]].map(([a, z]) => ['W', a, z, 0, 2.2, 0.06, 'turq'])],
  pictures: { stripes: [256, 72, stripes], net: [180, 210, dark], slats: [150, 136, slats], guard: [260, 82, (g, w, h) => { ground(g, w, h, '#e9e7e2'), (g.fillStyle = '#b92a2c'), g.fillRect(6, 6, w - 12, h * 0.55), says(g, 'ΚΑΡΑΓΙΑΝΝΗΣ', w / 2, h * 0.36, w * 0.86, 'plain', h * 0.4, '#f6f2ee', 800), says(g, 'security', w * 0.6, h * 0.8, w * 0.5, 'plain', h * 0.3, '#2a2a2c'); }],
    toys: [230, 70, (g, w, h) => { ground(g, w, h, '#ece9e2'); ['#d8493d', '#e2a52c', '#4a9a58', '#3b7fb8', '#a14b93'].forEach((c, k) => ((g.fillStyle = c), g.beginPath(), g.arc(w * (0.14 + 0.18 * k), h * 0.5, h * 0.2, 0, 7), g.fill())); }], turq: [110, 180, (g, w, h) => { ground(g, w, h, '#2a9c98'); (g.strokeStyle = '#1b6f6d'), (g.lineWidth = 5), g.strokeRect(6, 6, w - 12, h - 12), mesh(g, 14, 14, w - 28, h * 0.45, '#1b6f6d', 12); }] },
  street: [['mulberry', 'N', 1, 1.4, 0.8], ['mulberry', 'N', 6.2, 1.4, 0.95], ['mulberry', 'N', 12.3, 1.5, 0.95], ...[1.4, 3.8, 6.2].map((u) => ['bollard', 'W', u, 1.3])],
  glows: [['N', 12, 1.2, 2.6, 2.6, 1.8, 1]],
};

const EARTH = 0xa08c80;
const bazaar = {
  name: 'ipeirou-alkiviadou bazaar', at: AT, seed: 26989, levels: 7, gf: 4.6, fh: 3, back: 1, first: 1, paint: EARTH, slab: [0.22, 0xbcb3a6],
  ring: [[-19, 22.1, 2], [-18.99, 3.74, 1], [-4.7, 4.4, 1], [-6.2, 33.2, 2], [-19.6, 32.5, 2]],
  frames: { N: { wall: 1 }, E: { wall: 2 }, lot: { wall: 3 }, yard: { wall: 4 }, side: { wall: 0 } },
  flats: { rail: 'bars', iron: 0xbdbcb4, cloth: 0x2f7a62, stripes: false },
  storeys: { 1: [[7.1, 'flats'], [14.3, 'flats']], 2: [[7.2, 'flats'], [14.4, 'flats'], [21.6, 'flats'], [28.84, 'flats']], 3: [[13.4, 'blind', { tint: 0xe6c99c }]] },
  plain: [['N', 0, null, -0.8, 4.6, 0, 0x5e544d], ['E', 0, 11.1, -0.8, 4.6, 0, 0x8d7768], ['E', 11.1, null, -0.8, 4.6, 0, 0x5e544d], ['lot', 0, null, -0.8, 4.6, 0, 0xe6c99c, 0.3], ...['yard', 'side'].map((f) => [f, 0, null, -0.8, 4.6, 0, EARTH])],
  panes: [['E', 9.4, 10.9, 0, 2.9, 0.05, DOOR], ['E', 11.4, 13.2, 0.2, 2.6, 0.05, BIG, SMALL]],
  boxes: [['N', 14.32, 17.3, -0.8, 10.5, -14, 0, 0x9d846c], ['N', 14.34, 17.3, 3.6, 3.8, 0, 1.1, 0x6d5f54], ['N', 14.9, 16.9, 7.75, 7.95, 0, 0.8, 0x9d8f7c]],
  rails: [['N', 14.9, 16.9, 7.95, 0.95, 0.76, 'bars', 0x2f2b2a], ['E', 14.6, 16, 0, 0.8, 1.3, 'bars', 0xd8d8d4], ['E', 18, 19.4, 0, 0.8, 1.3, 'bars', 0xd8d8d4], ['E', 21, 22.4, 0, 0.8, 1.3, 'bars', 0xd8d8d4]],
  boards: [['N', 0.02, 5.5, 2.95, 4.35, 0.2, 'rayan', 0.3], ['N', 5.55, 8.6, 2.95, 4.35, 0.2, 'platters', 0.3], ['N', 8.65, 14.2, 2.95, 4.35, 0.2, 'platters', 0.3], ['N', 0.05, 7.1, 0, 2.93, 0.08, 'wear', 0.25], ['N', 7.12, 14.2, 0, 2.93, 0.08, 'wear', 0.25],
    ['E', 21.5, 28.82, 2.95, 4.35, 0.2, 'madin', 0.3], ['E', 15.7, 21.4, 2.95, 4.35, 0.2, 'blue', 0.25], ['E', 11.2, 15.6, 2.95, 4.2, 0.2, 'pink', 0.1], ['E', 0.4, 6.9, 3.05, 4.3, 0.2, 'tees', 0.08], ['E', 0.6, 6.7, 0, 3, 0.06, 'steel'], ['E', 13.4, 15.4, 0, 2.9, 0.06, 'steel'],
    ['E', 21.6, 28.8, 0, 2.93, 0.08, 'wear', 0.25], ['E', 15.7, 21.4, 0, 2.93, 0.08, 'wear', 0.2], ['N', 14.35, 17.28, 0, 10.45, 0.04, 'ruin']],
  pictures: { rayan: [450, 114, rayan('#b9cf4a', '#6fb04a', '#b3261f')], blue: [440, 108, rayan('#3b86b5', '#6fa7b8', '#f0e27a')], platters: [290, 132, platters], madin: [600, 115, madin], pink: [300, 85, goods('#c98a94', ['#a8324a', '#e8dcd6', '#4a5a86', '#d8b04a'], 5)], tees: [380, 73, goods('#c9d04a', ['#2f3a3c', '#a8324a', '#3c6a8a', '#e8e4da'], 9)], wear: [440, 180, wear], steel: [220, 110, roller('#8f8e8a', '#6b6a67', '#3c3b3e')], ruin: [124, 442, ruin] },
  street: [['clear', 'N', 20.9, 8.7, 1.5, 'tree'], ['clear', 'N', 26.3, 1.4, 2.5, 'tree'], ['mulberry', 'N', 26.3, 1.4, 1], ['mulberry', 'N', 1.3, 1.4, 0.8], ['mulberry', 'N', 7.5, 1.4, 1], ['mulberry', 'N', 14.6, 1.4, 1], ...[0.2, 3.4, 5.4, 10, 12.4, 16.4].map((u) => ['bollard', 'N', u, 1.7])],
  glows: [['N', 4, 1.3, 3.4, 3, 2, 1.2], ['N', 10.5, 1.3, 3.4, 3, 2, 1.1], ['E', 25, 1.3, 3.4, 3, 2, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_20': { 20239: motor, 19674: low, 24484: corner, 26989: bazaar } };
